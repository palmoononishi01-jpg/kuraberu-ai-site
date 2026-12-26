// 料金計算。選んだプランをドル建て・円建てに分けて合計する（送信しない）。
const data = JSON.parse(document.getElementById("simdata").textContent);
const tx = JSON.parse(document.getElementById("simtext").textContent);
const picks = document.getElementById("picks"), fx = document.getElementById("fx");
let cat = "";
data.forEach((s, i) => {
  if (!s.plans.length) return;
  if (s.cat !== cat) { cat = s.cat; const h = document.createElement("h2"); h.textContent = cat; picks.append(h); }
  const row = document.createElement("div"); row.className = "pick";
  const label = document.createElement("label"); label.htmlFor = "p" + i; label.textContent = s.name;
  const sel = document.createElement("select"); sel.id = "p" + i;
  sel.add(new Option(tx.sim_none, ""));
  s.plans.forEach((p, j) => sel.add(new Option(`${p.name} (${p.priceText})`, j)));
  sel.onchange = calc; sel.dataset.i = i;
  row.append(label, sel); picks.append(row);
});
function calc() {
  let usd = 0, jpy = 0;
  picks.querySelectorAll("select").forEach(sel => {
    if (sel.value === "") return;
    const p = data[sel.dataset.i].plans[sel.value];
    usd += p.usdMonthly || 0; jpy += p.jpyMonthly || 0;
  });
  document.getElementById("usd").textContent = "$" + usd.toLocaleString("en-US", { maximumFractionDigits: 2 });
  document.getElementById("jpy").textContent = "¥" + jpy.toLocaleString("en-US");
  const rate = parseFloat(fx.value);
  document.getElementById("all").textContent = rate > 0
    ? tx.sim_conv.replace("{v}", Math.round(jpy + usd * rate).toLocaleString("en-US")).replace("{r}", rate) : "";
}
fx.oninput = calc;
