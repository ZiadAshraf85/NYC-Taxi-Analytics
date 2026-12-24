import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, Cell
} from "recharts";
import "./dashboard.css";

const PAGES = [
  ["executive", "Executive Overview", "01"],
  ["time", "Time & Demand Analysis", "02"],
  ["geographic", "Geographic Analysis", "03"],
  ["revenue", "Revenue & Fare Analysis", "04"],
  ["behavior", "Trip Behavior & Operations", "05"],
];
const DATA = {
  trips: 19822790, averageFare: 12.22, totalAmount: 290003286.70,
  averageDailyTrips: 27154.51, weeklyTrips: 190081.55, averageDailyAmount: 397264.78,
  busiestDay: "Saturday", quietestDay: "Monday", peakRevenueHour: "18:00",
  sameBoroughTrips: 16942312, sameBoroughShare: 85.47,
};
const MONTHLY = [
  { month: "Jan", y2017: 13.929, y2018: 10.685 }, { month: "Feb", y2017: 13.483, y2018: 10.500 },
  { month: "Mar", y2017: 15.278, y2018: 12.015 }, { month: "Apr", y2017: 14.583, y2018: 11.942 },
  { month: "May", y2017: 14.526, y2018: 12.336 }, { month: "Jun", y2017: 13.507, y2018: 11.551 },
  { month: "Jul", y2017: 12.621, y2018: 10.530 }, { month: "Aug", y2017: 11.998, y2018: 10.059 },
  { month: "Sep", y2017: 12.512, y2018: 10.193 }, { month: "Oct", y2017: 12.909, y2018: 10.828 },
  { month: "Nov", y2017: 12.027, y2018: 9.958 }, { month: "Dec", y2017: 12.285, y2018: 9.750 },
];
const WEEKDAYS = [
  { day: "Monday", trips: 2482946 }, { day: "Tuesday", trips: 2573685 },
  { day: "Wednesday", trips: 2693244 }, { day: "Thursday", trips: 2826064 },
  { day: "Friday", trips: 3164819 }, { day: "Saturday", trips: 3306687 },
  { day: "Sunday", trips: 2775345 },
];
const BOROUGHS = [
  { borough: "Brooklyn", amount: 108.903, avgFare: null },
  { borough: "Manhattan", amount: 83.612, avgFare: null },
  { borough: "Queens", amount: 81.971, avgFare: null },
  { borough: "Bronx", amount: 15.151, avgFare: null },
  { borough: "Unknown", amount: 0.240, avgFare: null },
  { borough: "Staten Island", amount: 0.123, avgFare: null },
  { borough: "EWR", amount: 0.002, avgFare: null },
];
const fmt = new Intl.NumberFormat("en-US");
const money = n => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const shortMoney = n => `$${Number(n).toFixed(3)}M`;
const months = ["All months", ...MONTHLY.map(x => x.month)];
const boroughs = ["All boroughs", ...BOROUGHS.map(x => x.borough)];

function Metric({ label, value, note }) {
  return <section className="phase6-metric"><div className="phase6-metric-label">{label}</div><div className="phase6-metric-value">{value}</div>{note && <div className="phase6-metric-note">{note}</div>}</section>;
}
function Panel({ title, subtitle, children, className = "" }) {
  return <section className={`phase6-panel ${className}`}><div className="phase6-panel-head"><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{children}</section>;
}
function ChartTooltip({ active, payload, label, moneyValue = false }) {
  if (!active || !payload?.length) return null;
  return <div className="phase6-tooltip"><strong>{label}</strong>{payload.map((p, i) => <div key={i}><span>{p.name || p.dataKey}</span><b>{moneyValue ? shortMoney(p.value) : fmt.format(p.value)}</b></div>)}</div>;
}
function DataNotice({ children }) {
  return <div className="phase6-notice"><strong>Data availability:</strong> {children}</div>;
}
function MonthlyChart({ year, month, onMonth }) {
  const rows = useMemo(() => MONTHLY.filter(x => month === "All months" || x.month === month).map(x => ({
    ...x, ...(year === "All years" ? {} : { [year]: x[year === "2017" ? "y2017" : "y2018"] })
  })), [year, month]);
  const bars = year === "All years" ? ["y2017", "y2018"] : [year];
  return <div className="phase6-chart-wrap"><ResponsiveContainer width="100%" height={270}>
    <BarChart data={rows} margin={{top:8,right:12,left:0,bottom:4}} onClick={e => { if (e?.activeLabel) onMonth(e.activeLabel); }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8EBEF"/>
      <XAxis dataKey="month" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
      <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v}M`} width={55}/>
      <Tooltip content={<ChartTooltip moneyValue/>}/><Legend/>
      {bars.includes("2017") || bars.includes("y2017") ? <Bar dataKey="y2017" name="2017" fill="#14213D" radius={[4,4,0,0]} cursor="pointer"/> : null}
      {bars.includes("2018") || bars.includes("y2018") ? <Bar dataKey="y2018" name="2018" fill="#F7C600" radius={[4,4,0,0]} cursor="pointer"/> : null}
    </BarChart>
  </ResponsiveContainer><p className="phase6-chart-hint">Tip: click a month to select it. Click the selected month again or choose “All months” to clear.</p></div>;
}
function WeekdayChart({ selected, onSelect }) {
  return <div className="phase6-chart-wrap"><ResponsiveContainer width="100%" height={270}>
    <BarChart data={WEEKDAYS} margin={{top:8,right:12,left:0,bottom:4}} onClick={e=>{if(e?.activeLabel)onSelect(e.activeLabel);}}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8EBEF"/>
      <XAxis dataKey="day" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
      <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>(v/1000000).toFixed(1)+"M"} width={45}/>
      <Tooltip content={<ChartTooltip/>}/>
      <Bar dataKey="trips" name="Trips" radius={[5,5,0,0]} cursor="pointer">{WEEKDAYS.map(d=><Cell key={d.day} fill={selected===d.day?"#2E8B57":"#F7C600"}/>)}</Bar>
    </BarChart>
  </ResponsiveContainer><p className="phase6-chart-hint">Click a weekday to highlight it and inspect its trip count.</p></div>;
}
function BoroughChart({ selected, onSelect }) {
  return <div className="phase6-chart-wrap"><ResponsiveContainer width="100%" height={285}>
    <BarChart data={BOROUGHS} layout="vertical" margin={{top:4,right:22,left:12,bottom:4}} onClick={e=>{if(e?.activeLabel)onSelect(e.activeLabel);}}>
      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E8EBEF"/>
      <XAxis type="number" tick={{fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v}M`}/>
      <YAxis type="category" dataKey="borough" width={95} tick={{fontSize:11}} axisLine={false} tickLine={false}/>
      <Tooltip content={<ChartTooltip moneyValue/>}/>
      <Bar dataKey="amount" name="Trip amount" radius={[0,5,5,0]} cursor="pointer">{BOROUGHS.map(d=><Cell key={d.borough} fill={selected===d.borough?"#2E8B57":"#14213D"}/>)}</Bar>
    </BarChart>
  </ResponsiveContainer><p className="phase6-chart-hint">Click a borough to select it across borough-based panels.</p></div>;
}
function FilterBar({year,setYear,month,setMonth,borough,setBorough,reset,hasSelection}) {
  return <div className="phase6-filterbar">
    <label>Year<select value={year} onChange={e=>setYear(e.target.value)}><option>All years</option><option>2017</option><option>2018</option></select></label>
    <label>Month<select value={month} onChange={e=>setMonth(e.target.value)}>{months.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Borough<select value={borough} onChange={e=>setBorough(e.target.value)}>{boroughs.map(x=><option key={x}>{x}</option>)}</select></label>
    <button className="phase6-reset" onClick={reset} disabled={!hasSelection}>Reset filters</button>
    <span className="phase6-filter-caption">Saved Phase 6 results · no live Fabric connection</span>
  </div>;
}
function Executive({year,month,setMonth,borough,setBorough,selectedDay,setSelectedDay}) {
  const selectedB = BOROUGHS.find(x=>x.borough===borough);
  return <>
    <div className="taxi-metric-grid phase6-metrics">
      <Metric label="Total trip records" value={fmt.format(DATA.trips)} note="2017–2018 combined; not split by year in saved summary"/>
      <Metric label="Total trip amount" value="$290.00M" note="Documented total: $290,003,286.70"/>
      <Metric label="Average base fare" value={money(DATA.averageFare)}/>
      <Metric label="Average daily trips" value={fmt.format(Math.round(DATA.averageDailyTrips))} note="27,154.51 exact average"/>
    </div>
    <div className="phase6-insight-grid">
      <Panel title="Demand at a glance">
        <div className="phase6-highlight"><span>Estimated weekly trips</span><strong>{fmt.format(Math.round(DATA.weeklyTrips))}</strong></div>
        <div className="phase6-highlight"><span>Average daily trip amount</span><strong>{money(DATA.averageDailyAmount)}</strong></div>
        <div className="phase6-highlight"><span>Busiest weekday</span><strong>{DATA.busiestDay}</strong></div>
        <div className="phase6-highlight"><span>Quietest weekday</span><strong>{DATA.quietestDay}</strong></div>
      </Panel>
      <Panel title="Selected business finding">
        <div className="phase6-highlight"><span>Selected borough</span><strong>{borough==="All boroughs"?"All boroughs":borough}</strong></div>
        {selectedB && <div className="phase6-highlight"><span>Trip amount</span><strong>{shortMoney(selectedB.amount)}</strong></div>}
        <div className="phase6-highlight"><span>Peak revenue hour</span><strong>{DATA.peakRevenueHour}</strong></div>
        <div className="phase6-highlight"><span>Selected weekday</span><strong>{selectedDay||"None"}</strong></div>
      </Panel>
    </div>
    <Panel title="Monthly trip amount" subtitle="USD millions · click a month to select it"><MonthlyChart year={year} month={month} onMonth={setMonth}/></Panel>
    <Panel title="Trip amount by borough" subtitle="USD millions · click a bar to select a borough"><BoroughChart selected={borough==="All boroughs"?"":borough} onSelect={setBorough}/></Panel>
  </>;
}
function TimePage({year,month,setMonth,selectedDay,setSelectedDay}) {
  const day = WEEKDAYS.find(x=>x.day===selectedDay);
  return <>
    <div className="taxi-metric-grid phase6-metrics"><Metric label="Average daily trips" value="27,154.51"/><Metric label="Estimated weekly trips" value="190,081.55"/><Metric label="Busiest weekday" value="Saturday"/><Metric label="Peak revenue hour" value="18:00"/></div>
    {day && <div className="phase6-selection"><span>Selected weekday: <strong>{day.day}</strong> · {fmt.format(day.trips)} trips</span><button onClick={()=>setSelectedDay("")}>Clear selection</button></div>}
    <Panel title="Trips by weekday" subtitle="Recorded trip counts across 2017–2018 · click a bar to select"><WeekdayChart selected={selectedDay} onSelect={d=>setSelectedDay(selectedDay===d?"":d)}/></Panel>
    <Panel title="Monthly trip amount" subtitle="USD millions · use the month and year filters above"><MonthlyChart year={year} month={month} onMonth={setMonth}/></Panel>
    <DataNotice>Saved Phase 6 summary includes weekday totals and the peak revenue hour, but not a daily time series or hourly distribution.</DataNotice>
  </>;
}
function Geographic({borough,setBorough}) {
  const selected = BOROUGHS.find(x=>x.borough===borough);
  return <>
    <div className="taxi-metric-grid phase6-metrics"><Metric label="Top pickup zone" value="East Harlem North"/><Metric label="Top drop-off zone" value="East Harlem North"/><Metric label="Top route" value="Astoria → Astoria"/><Metric label="Same-borough trips" value={fmt.format(DATA.sameBoroughTrips)} note={`${DATA.sameBoroughShare}% of all trips`}/></div>
    {selected && <div className="phase6-selection"><span>Selected borough: <strong>{borough}</strong> · trip amount <strong>{shortMoney(selected.amount)}</strong></span><button onClick={()=>setBorough("All boroughs")}>Clear selection</button></div>}
    <Panel title="Trip amount by borough" subtitle="USD millions · click a bar to select"><BoroughChart selected={borough==="All boroughs"?"":borough} onSelect={setBorough}/></Panel>
    <DataNotice>Saved results support borough revenue totals and the listed top zones/route. Detailed zone-level and origin-destination rows are not present, so no map or zone ranking is fabricated.</DataNotice>
  </>;
}
function Revenue({year,month,setMonth,borough,setBorough}) {
  const selected = BOROUGHS.find(x=>x.borough===borough);
  return <>
    <div className="taxi-metric-grid phase6-metrics"><Metric label="Total trip amount" value="$290.00M"/><Metric label="Average base fare" value="$12.22"/><Metric label="Highest revenue borough" value="Brooklyn"/><Metric label="Highest average fare borough" value="Bronx"/></div>
    {selected && <div className="phase6-selection"><span>Selected borough: <strong>{borough}</strong> · {shortMoney(selected.amount)}</span><button onClick={()=>setBorough("All boroughs")}>Clear selection</button></div>}
    <Panel title="Monthly trip amount" subtitle="USD millions · click a month to select"><MonthlyChart year={year} month={month} onMonth={setMonth}/></Panel>
    <Panel title="Trip amount by borough" subtitle="USD millions · click a bar to select"><BoroughChart selected={borough==="All boroughs"?"":borough} onSelect={setBorough}/></Panel>
    <DataNotice>Payment-type breakdowns and fare distributions by category are not included in the saved Phase 6 summary.</DataNotice>
  </>;
}
function Behavior({selectedDay,setSelectedDay}) {
  const day=WEEKDAYS.find(x=>x.day===selectedDay);
  return <>
    <div className="taxi-metric-grid phase6-metrics"><Metric label="Same-borough trips" value={fmt.format(DATA.sameBoroughTrips)}/><Metric label="Same-borough share" value={`${DATA.sameBoroughShare}%`}/><Metric label="Peak revenue hour" value="18:00"/><Metric label="Top route" value="Astoria → Astoria"/></div>
    {day && <div className="phase6-selection"><span>Selected weekday: <strong>{day.day}</strong> · {fmt.format(day.trips)} trips</span><button onClick={()=>setSelectedDay("")}>Clear selection</button></div>}
    <Panel title="Trips by weekday" subtitle="Click a bar to select or clear a weekday"><WeekdayChart selected={selectedDay} onSelect={d=>setSelectedDay(selectedDay===d?"":d)}/></Panel>
    <DataNotice>The saved Phase 6 summary does not contain passenger-count, rate-code, trip-type, or store-and-forward distributions.</DataNotice>
  </>;
}
export function DashboardContent() {
  const [activePage,setActivePage]=useState("executive");
  const [mobileNavOpen,setMobileNavOpen]=useState(false);
  const [year,setYear]=useState("All years");
  const [month,setMonth]=useState("All months");
  const [borough,setBorough]=useState("All boroughs");
  const [selectedDay,setSelectedDay]=useState("");
  const page=PAGES.find(p=>p[0]===activePage)||PAGES[0];
  const reset=()=>{setYear("All years");setMonth("All months");setBorough("All boroughs");setSelectedDay("");};
  const hasSelection=year!=="All years"||month!=="All months"||borough!=="All boroughs"||!!selectedDay;
  const props={year,month,setMonth,borough,setBorough,selectedDay,setSelectedDay};
  const content={
    executive:<Executive {...props}/>,
    time:<TimePage {...props}/>,
    geographic:<Geographic {...props}/>,
    revenue:<Revenue {...props}/>,
    behavior:<Behavior {...props}/>,
  };
  return <div className="taxi-dashboard phase6-dashboard">
    <aside className={`taxi-sidebar ${mobileNavOpen?"is-open":""}`}>
      <div className="taxi-brand"><span className="taxi-brand-mark">NYC</span><span>Taxi Analytics</span></div>
      <nav className="taxi-navigation" aria-label="Dashboard pages">{PAGES.map(([id,label,index])=><button key={id} className={`taxi-nav-item ${activePage===id?"is-active":""}`} onClick={()=>{setActivePage(id);setMobileNavOpen(false);}}><span className="taxi-nav-index">{index}</span><span>{label}</span></button>)}</nav>
      <div className="taxi-sidebar-footer"><strong>PHASE 6 RESULTS</strong><br/>NYC TAXI · 2017–2018<br/>DOCUMENTED SUMMARY</div>
    </aside>
    <div className="taxi-main">
      <header className="taxi-page-header"><button className="taxi-mobile-menu" onClick={()=>setMobileNavOpen(v=>!v)} aria-label="Toggle navigation">☰</button><div><p className="taxi-kicker">NYC TAXI ANALYTICS / PHASE 6</p><h1>{page[1]}</h1></div><div className="taxi-header-actions"><span className="phase6-scope">Dataset scope: 2017–2018</span></div></header>
      <FilterBar year={year} setYear={setYear} month={month} setMonth={setMonth} borough={borough} setBorough={setBorough} reset={reset} hasSelection={hasSelection}/>
      <div className="taxi-source-note"><strong>Source:</strong> saved Phase 6 business KPI results. Filters affect only dimensions supported by the saved summary; combined KPIs remain combined where yearly splits are unavailable.</div>
      <div className="taxi-page-content">{content[activePage]}</div>
    </div>
  </div>;
}
