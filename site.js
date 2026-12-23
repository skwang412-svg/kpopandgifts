{
const H = {
  "overland-park": {name:"Overland Park", days:[["09:00","19:00"],["10:00","20:00"],["10:00","20:00"],["10:00","20:00"],["10:00","20:00"],["10:00","20:00"],["09:00","20:00"]]},
  "leawood":       {name:"Leawood",       days:[["12:00","17:00"],["11:00","19:00"],["11:00","19:00"],["11:00","19:00"],["11:00","19:00"],["11:00","19:00"],["10:00","20:00"]]}
};
const parts = new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
const get = t => parts.find(p => p.type === t)?.value;
const dow = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(get("weekday"));
const mins = (+get("hour")) * 60 + (+get("minute"));
const toM = s => { const [h,m] = s.split(":").map(Number); return h*60+m; };
const fmt = s => { let [h,m] = s.split(":").map(Number); const ap = h>=12?"PM":"AM"; h = h%12||12; return m ? `${h}:${String(m).padStart(2,"0")} ${ap}` : `${h} ${ap}`; };
function status(key){
  const d = H[key].days, [o,c] = d[dow];
  if (mins >= toM(o) && mins < toM(c)) return {open:true, text:`Open now · until ${fmt(c)}`};
  if (mins < toM(o)) return {open:false, text:`Closed · opens ${fmt(o)} today`};
  const n = d[(dow+1)%7];
  return {open:false, text:`Closed · opens ${fmt(n[0])} tomorrow`};
}
document.querySelectorAll("[data-status]").forEach(el => {
  const s = status(el.dataset.status);
  el.textContent = el.dataset.prefix ? `${el.dataset.prefix} ${s.text}` : s.text;
  el.classList.add(s.open ? "open" : "closed");
});
document.querySelectorAll("[data-today]").forEach(el => {
  const [o,c] = H[el.dataset.today].days[dow];
  el.textContent = `${fmt(o)} – ${fmt(c)}`;
});
document.querySelectorAll("table.hrs").forEach(t => {
  const row = t.querySelector(`tr[data-d="${dow}"]`);
  if (row) row.classList.add("now");
});
const y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
}
