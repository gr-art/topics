// Тохиргоо: Google Form-ийн URL-ийг энд оруулна уу.
const CONFIG = {
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe58FP1T1oe4i4_BdkNa-bAijyxe4Xg0YJw9PLH3gLj0-jAew/viewform"
};
let allTopics=[];
const $=s=>document.querySelector(s);
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function formLink(topic){
  // Google Form-ийн эцсийн холбоосыг CONFIG.googleFormUrl-д тохируулна.
  // Хэрэв урьдчилан бөглөсөн холбоос ашиглавал Form-оос авсан entry ID-г тохируулах шаардлагатай.
  return CONFIG.googleFormUrl;
}
function render(){
  const q=$("#search").value.toLowerCase().trim(), area=$("#areaFilter").value, level=$("#levelFilter").value;
  const filtered=allTopics.filter(t=>(!area||t.area===area)&&(!level||t.level.includes(level))&&
    (t.title+" "+t.area+" "+t.technology+" "+t.description).toLowerCase().includes(q));
  $("#resultCount").textContent=filtered.length+" сэдэв";
  $("#topics").innerHTML=filtered.length?filtered.map(t=>`
    <article class="card">
      <div class="art">RESEARCH TOPIC · ${String(t.id).padStart(2,"0")}</div>
      <div class="cardbody">
        <div class="tag">${escapeHtml(t.area)}</div>
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.technology)}</p>
        <div class="cardbottom"><span class="small">№ ${t.id} · BA / MA</span>
        <button class="linkbtn" data-id="${t.id}">Дэлгэрэнгүй →</button></div>
      </div>
    </article>`).join(""):`<div class="empty">Тохирох сэдэв олдсонгүй.</div>`;
  document.querySelectorAll("[data-id]").forEach(b=>b.addEventListener("click",()=>showDetail(+b.dataset.id)));
}
function showDetail(id){
  const t=allTopics.find(x=>x.id===id);if(!t)return;
  const link=formLink(t);
  $("#detailContent").innerHTML=`
    <div class="detail-label">${escapeHtml(t.area)} · СЭДЭВ №${t.id}</div>
    <h2 class="detail-title">${escapeHtml(t.title)}</h2>
    <div class="detail-section"><h4>Судалгааны товч агуулга</h4><p>${escapeHtml(t.description)}</p></div>
    <div class="detail-section"><h4>Ашиглах технологи</h4><p>${escapeHtml(t.technology)}</p></div>
    <div class="detail-section"><h4>Түвшин</h4><p>Бакалавр болон магистрын түвшинд тохируулан судалгааны ажлын цар хүрээг тодорхойлно.</p></div>
    <div class="detail-section"><h4>Танилцуулга видео</h4><p>${t.video?`<a href="${escapeHtml(t.video)}" target="_blank" rel="noopener">Видео үзэх ↗</a>`:"Видео холбоос хараахан нэмээгүй."}</p></div>
    <div class="detail-actions">${link.startsWith("http")?`<a class="button" href="${escapeHtml(link)}" target="_blank" rel="noopener">Энэ сэдвээр хүсэлт илгээх ↗</a>`:`<span class="small">Google Form-ийн холбоос тохируулаагүй байна.</span>`}</div>`;
  $("#detail").showModal();
}
async function init(){
  try{
    const r=await fetch("topics.json");allTopics=await r.json();
    const areas=[...new Set(allTopics.map(t=>t.area))];
    $("#areaFilter").innerHTML='<option value="">Бүх чиглэл</option>'+areas.map(a=>`<option>${escapeHtml(a)}</option>`).join("");
    $("#topicCount").textContent=allTopics.length;$("#areaCount").textContent=areas.length;
    $("#applyAll").href=CONFIG.googleFormUrl.startsWith("http")?CONFIG.googleFormUrl:"#";
    $("#applyAll").addEventListener("click",e=>{if(!CONFIG.googleFormUrl.startsWith("http")){e.preventDefault();alert("Эхлээд app.js файлд Google Form-ийн URL-ийг оруулна уу.");}});
    render();
  }catch(e){$("#topics").innerHTML='<div class="empty">Сэдвийн мэдээлэл ачаалж чадсангүй. topics.json файлыг шалгана уу.</div>';}
}
$("#search").addEventListener("input",render);$("#areaFilter").addEventListener("change",render);$("#levelFilter").addEventListener("change",render);
$("#close").addEventListener("click",()=>$("#detail").close());
$("#detail").addEventListener("click",e=>{if(e.target===$("#detail"))$("#detail").close();});
init();
