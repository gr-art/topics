// Google Form-ийн URL-ийг энд оруулна уу.
const CONFIG = {
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe58FP1T1oe4i4_BdkNa-bAijyxe4Xg0YJw9PLH3gLj0-jAew/viewform"
};
let allTopics = [];
const $ = s => document.querySelector(s);
function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function formLink() { return CONFIG.googleFormUrl; }
function render() {
  const q = $("#search").value.toLowerCase().trim();
  const area = $("#areaFilter").value;
  const level = $("#levelFilter").value;
  const filtered = allTopics.filter(t =>
    (!area || t.area === area) && (!level || (t.level || "").includes(level)) &&
    (t.title + " " + t.area + " " + t.technology + " " + t.description).toLowerCase().includes(q)
  );
  $("#resultCount").textContent = filtered.length + " сэдэв";
  $("#topics").innerHTML = filtered.length ? filtered.map(t => `
    <article class="card">
      <div class="art"><span>СУДАЛГААНЫ СЭДЭВ · ${String(t.id).padStart(2,"0")}</span>${t.revision === "expanded" ? '<span class="updated-tag">Дэлгэрүүлсэн</span>' : ''}</div>
      <div class="cardbody">
        <div class="tag">${escapeHtml(t.area)}</div>
        <h3>${escapeHtml(t.title)}</h3>
        <p class="tech">${escapeHtml(t.technology)}</p>
        <p class="card-summary">${escapeHtml(t.description)}</p>
        <div class="cardbottom"><span class="small">№ ${t.id} · Бакалавр / Магистр</span>
        <button class="linkbtn" data-id="${t.id}">Дэлгэрэнгүй →</button></div>
      </div>
    </article>`).join("") : `<div class="empty">Тохирох сэдэв олдсонгүй.</div>`;
  document.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => showDetail(+b.dataset.id)));
}
function showDetail(id) {
  const t = allTopics.find(x => x.id === id); if (!t) return;
  const link = formLink();
  const objectives = Array.isArray(t.objectives) && t.objectives.length
    ? `<ul>${t.objectives.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>` : "";
  const video = t.video
    ? `<a class="resource-link" href="${escapeHtml(t.video)}" target="_blank" rel="noopener">${escapeHtml(t.videoTitle || "Видео / сургалтын материал үзэх")} ↗</a><small class="resource-source">Эх сурвалж: ${escapeHtml(t.videoSource || "")}${t.videoType === "video" ? " · Видео" : " · Сургалтын материал"}</small>`
    : `<p class="no-video">Энэ сэдвийн видео холбоосыг одоогоор баталгаажуулаагүй. Буруу эсвэл хамааралгүй холбоос оруулахаас зайлсхийв.</p>`;
  $("#detailContent").innerHTML = `
    <div class="detail-label">${escapeHtml(t.area)} · СЭДЭВ №${t.id}</div>
    <h2 class="detail-title">${escapeHtml(t.title)}</h2>
    <div class="detail-section"><h4>Судалгааны асуудал, зорилго, арга зүй</h4><p>${escapeHtml(t.description)}</p></div>
    ${objectives ? `<div class="detail-section"><h4>Судалгааны үндсэн зорилтууд</h4>${objectives}</div>` : ""}
    <div class="detail-section"><h4>Ашиглах технологи</h4><p>${escapeHtml(t.technology)}</p></div>
    ${t.expectedOutcome ? `<div class="detail-section"><h4>Хүлээгдэж буй үр дүн</h4><p>${escapeHtml(t.expectedOutcome)}</p></div>` : ""}
    <div class="detail-section"><h4>Сургалтын видео, материал</h4>${video}</div>
    <div class="detail-section"><h4>Сургалтын түвшин</h4><p>Бакалавр болон магистрын түвшинд тохируулан өгөгдөл, алгоритмын гүнзгийрэл, туршилтын цар хүрээг удирдагч багштай тодорхойлно.</p></div>
    <div class="detail-actions">${link.startsWith("http") ? `<a class="button" href="${escapeHtml(link)}" target="_blank" rel="noopener">Энэ сэдвээр хүсэлт илгээх ↗</a>` : `<span class="small">Google Form-ийн холбоос тохируулаагүй байна.</span>`}</div>`;
  $("#detail").showModal();
}
async function init() {
  try {
    const r = await fetch("topics.json"); if (!r.ok) throw new Error("topics.json татаж чадсангүй");
    allTopics = await r.json();
    const areas = [...new Set(allTopics.map(t => t.area))];
    $("#areaFilter").innerHTML = '<option value="">Бүх чиглэл</option>' + areas.map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
    $("#topicCount").textContent = allTopics.length; $("#areaCount").textContent = areas.length;
    $("#applyAll").href = CONFIG.googleFormUrl.startsWith("http") ? CONFIG.googleFormUrl : "#";
    $("#applyAll").addEventListener("click", e => { if (!CONFIG.googleFormUrl.startsWith("http")) { e.preventDefault(); alert("Эхлээд app.js файлд Google Form-ийн URL-ийг оруулна уу."); } });
    render();
  } catch (e) { $("#topics").innerHTML = '<div class="empty">Сэдвийн мэдээлэл ачаалж чадсангүй. topics.json файлыг шалгана уу.</div>'; }
}
$("#search").addEventListener("input", render);
$("#areaFilter").addEventListener("change", render);
$("#levelFilter").addEventListener("change", render);
$("#close").addEventListener("click", () => $("#detail").close());
$("#detail").addEventListener("click", e => { if (e.target === $("#detail")) $("#detail").close(); });
init();
