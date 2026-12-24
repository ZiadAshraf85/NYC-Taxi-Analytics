import { createReadStream, writeFileSync, statSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const sourceRoot = join(projectRoot, '..', 'taxi_trip_data');
const inputs = [join(sourceRoot, 'taxi_trips', '2017_taxi_trips.csv'), join(sourceRoot, 'taxi_trips', '2018_taxi_trips.csv')];
const zonePath = join(sourceRoot, 'taxi_zones.csv');
const outPath = process.argv[2] ?? join(projectRoot, 'src', 'data.json');
let existingSnapshot = null;
try { existingSnapshot = JSON.parse(readFileSync(outPath, 'utf8')); } catch { existingSnapshot = null; }
const expected = ['VendorID','lpep_pickup_datetime','lpep_dropoff_datetime','store_and_fwd_flag','RatecodeID','PULocationID','DOLocationID','passenger_count','trip_distance','fare_amount','extra','mta_tax','tip_amount','tolls_amount','improvement_surcharge','total_amount','payment_type','trip_type'];
function csv(line) {
  const values = []; let current = ''; let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { current += '"'; i++; }
      else if (c === '"') quoted = false;
      else current += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { values.push(current); current = ''; }
    else if (c !== '\r') current += c;
  }
  values.push(current); return values;
}
function nullableNumber(v) { if (v == null || v.trim() === '') return null; const n = Number(v); return Number.isFinite(n) ? n : null; }
function keyOf(values) { return JSON.stringify(values); }
function addStats(map, dims, row) {
  const k = keyOf(dims); let a = map.get(k);
  if (!a) { a = { ...row.dims }; for (const f of ['trips','totalAmountSum','totalAmountCount','fareSum','fareCount','distanceSum','distanceCount','passengerSum','passengerCount']) a[f] = 0; map.set(k, a); }
  a.trips++;
  for (const [value, sum, count] of [[row.totalAmount,'totalAmountSum','totalAmountCount'],[row.fare,'fareSum','fareCount'],[row.distance,'distanceSum','distanceCount'],[row.passengers,'passengerSum','passengerCount']]) if (value != null) { a[sum] += value; a[count]++; }
}
function rows(map) { return [...map.values()]; }
function categoryRows(map, dimension, extra = {}) { return rows(map).map(r => ({ ...r, [dimension]: r[dimension] ?? null, ...extra })); }
const zoneMap = new Map();
{
  const rl = createInterface({ input: createReadStream(zonePath, { encoding: 'utf8' }), crlfDelay: Infinity }); let first = true;
  for await (const line of rl) { if (first) { first = false; continue; } if (!line) continue; const v=csv(line); const id=nullableNumber(v[0]); if (id != null) zoneMap.set(String(id), { borough: v[1] || null, pickupZone: v[2] || null, serviceZone: v[3] || null }); }
}
const periods = new Map(), daily = new Map(), zones = new Map(), payments = new Map(), passengers = new Map(), rates = new Map(), tripTypes = new Map(), storeFlags = new Map();
const totalRowsByFile = {}; let malformedRows = 0, rowsWithInvalidPickupDate = 0, minDate = null, maxDate = null;
for (const inputPath of inputs) {
  const rl = createInterface({ input: createReadStream(inputPath, { encoding: 'utf8', highWaterMark: 1024 * 1024 }), crlfDelay: Infinity });
  let header = null, count = 0;
  for await (const line of rl) {
    if (!header) { header = csv(line); if (JSON.stringify(header) !== JSON.stringify(expected)) throw new Error(`Unexpected schema in ${inputPath}: ${header.join(',')}`); continue; }
    if (!line) continue;
    const v = csv(line); if (v.length !== expected.length) { malformedRows++; continue; }
    count++;
    const rawPickup = v[1];
    const validDate = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?$/.test(rawPickup);
    if (!validDate) { rowsWithInvalidPickupDate++; continue; }
    const date = rawPickup.slice(0,10), year=date.slice(0,4), month=date.slice(5,7);
    if (minDate == null || date < minDate) minDate = date; if (maxDate == null || date > maxDate) maxDate = date;
    const locId = v[5] || null, location = locId == null ? null : zoneMap.get(locId) ?? { borough: null, pickupZone: `Unmapped location ID ${locId}`, serviceZone: null };
    const borough = location?.borough ?? null;
    const rec = { dims: { year, month, period: `${year}-${month}`, borough }, totalAmount: nullableNumber(v[15]), fare: nullableNumber(v[9]), distance: nullableNumber(v[8]), passengers: nullableNumber(v[7]) };
    addStats(periods, [year, month, borough], rec);
    addStats(daily, [year, month, borough, date], { ...rec, dims: { year, month, period: `${year}-${month}`, borough, date } });
    const dimRows = [
      [zones, [year,month,borough,locId,location?.pickupZone,location?.serviceZone], {year,month,period:`${year}-${month}`,borough,locationId:locId == null ? null : Number(locId),pickupZone:location?.pickupZone ?? null,serviceZone:location?.serviceZone ?? null}],
      [payments, [year,month,borough,v[16] || null], {year,month,period:`${year}-${month}`,borough,paymentType:nullableNumber(v[16])}],
      [passengers, [year,month,borough,v[7] || null], {year,month,period:`${year}-${month}`,borough,passengerCount:nullableNumber(v[7])}],
      [rates, [year,month,borough,v[4] || null], {year,month,period:`${year}-${month}`,borough,rateCode:nullableNumber(v[4])}],
      [tripTypes, [year,month,borough,v[17] || null], {year,month,period:`${year}-${month}`,borough,tripType:nullableNumber(v[17])}],
      [storeFlags, [year,month,borough,v[3] || null], {year,month,period:`${year}-${month}`,borough,storeForwardFlag:v[3] || null}],
    ];
    for (const [map,dims,displayDims] of dimRows) addStats(map,dims,{...rec,dims:displayDims});
  }
  totalRowsByFile[basename(inputPath)] = count;
}
if (malformedRows) throw new Error(`Encountered ${malformedRows} rows with an unexpected column count; refusing to omit them silently.`);
const generatedAt = new Date().toISOString();
const fileMetadata = [...inputs, zonePath].map(path => { const s=statSync(path); return { path, sizeBytes:s.size, lastModified:s.mtime.toISOString() }; });
const querySource = (label, files, components, definition) => ({ label, files, classification: 'actual local source data; raw and not cleaned', coverage: { start: minDate, end: maxDate }, generatedAt, evidenceFlow: [ { title: 'Source files', detail: `Read-only streaming scan of ${files.map(f=>basename(f)).join(', ')}; original files were not changed.` }, { title: 'Preparation', detail: definition }, { title: 'Scope', detail: '2017 and 2018 taxi trips only. No transformations or data cleaning were applied; aggregates are for dashboard display.' } ], metricDefinitions: [{ label, definition, componentIds: components, sourceLineage: [{ files }] }] });
const allTripFiles = inputs;
const allQueries = ['kpis','monthly','daily','zones','payments','passengers','rates','tripTypes','storeFlags'];
const snapshot = {
  id: existingSnapshot?.id ?? 'nyc-taxi-local-dashboard', title: 'NYC Taxi Analytics', generatedAt, status: 'reviewed', surface: 'dashboard', buildStatus: existingSnapshot ? 'updating' : 'creating',
  filters: [
    { id:'year', label:'Year', field:'year', multiple:true, defaultValue:['2017','2018'], queryIds:allQueries },
    { id:'month', label:'Month', field:'month', defaultValue:'all', queryIds:allQueries },
    { id:'borough', label:'Pickup borough', field:'borough', defaultValue:'all', queryIds:allQueries },
    { id:'date', label:'Pickup date', field:'date', mode:'through', defaultValue:'2017-01-01..2018-12-31', queryIds:['daily'] },
  ],
  queries: {
    kpis: { rows: rows(periods), source: querySource('Trip-level KPI aggregates',allTripFiles,['total-trips','total-amount','average-fare','average-distance'],'Grouped by pickup year, pickup month, and pickup borough; averages are recalculated from sums and non-null counts.') },
    monthly: { rows: rows(periods).map(r=>({...r})), source: querySource('Monthly trip and amount aggregates',allTripFiles,['monthly-amount','monthly-trips'],'Grouped by pickup year, pickup month, and pickup borough; monthly metrics are summed from locally scanned raw rows.') },
    daily: { rows: rows(daily).map(r=>({year:r.year,month:r.month,period:r.period,borough:r.borough,date:r.date,trips:r.trips,totalAmountSum:r.totalAmountSum})), source: querySource('Daily trip aggregates',allTripFiles,['daily-trips','weekday-trips'],'Grouped by pickup date and pickup borough.') },
    zones: { rows: categoryRows(zones,'pickupZone'), source: querySource('Pickup zone aggregates', [...allTripFiles,zonePath],['pickup-zone-table'],'Pickup LocationID was matched to the locally supplied taxi_zones.csv; unmatched identifiers are retained with an explicit label.') },
    payments: { rows: categoryRows(payments,'paymentType'), source: querySource('Payment type aggregates',allTripFiles,['payment-type-amount'],'Grouped by pickup year, month, borough, and raw payment_type value. Code meanings are not inferred.') },
    passengers: { rows: categoryRows(passengers,'passengerCount'), source: querySource('Passenger count aggregates',allTripFiles,['passenger-distribution','distance-by-passengers'],'Grouped by the raw passenger_count value; averages use non-null trip_distance counts.') },
    rates: { rows: categoryRows(rates,'rateCode'), source: querySource('Rate code aggregates',allTripFiles,['rate-code-distribution'],'Grouped by raw RatecodeID values; code meanings are not inferred.') },
    tripTypes: { rows: categoryRows(tripTypes,'tripType'), source: querySource('Trip type aggregates',allTripFiles,['trip-type-distribution'],'Grouped by raw trip_type values; code meanings are not inferred.') },
    storeFlags: { rows: categoryRows(storeFlags,'storeForwardFlag'), source: querySource('Store and forward aggregates',allTripFiles,['store-forward-distribution'],'Grouped by raw store_and_fwd_flag values.') },
  },
  localScan: { recordCounts: totalRowsByFile, malformedRows, rowsWithInvalidPickupDate, coverage: { start:minDate,end:maxDate }, taxiZoneLookupRows: zoneMap.size, files:fileMetadata, sourceRoot, noDataCleaningApplied:true }
};
writeFileSync(outPath, JSON.stringify(snapshot));
const summary = { output:outPath, generatedAt, rows:totalRowsByFile, queryRows:Object.fromEntries(Object.entries(snapshot.queries).map(([k,v])=>[k,v.rows.length])), sourceFileBytes:Object.fromEntries(fileMetadata.map(f=>[basename(f.path),f.sizeBytes])), invalidPickupDateRows:rowsWithInvalidPickupDate, malformedRows, coverage:snapshot.localScan.coverage, zoneLookupRows:zoneMap.size };
console.log(JSON.stringify(summary,null,2));
