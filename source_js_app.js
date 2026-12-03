const $ = (s) => document.querySelector(s);
let activeChapter = 0;
let activePart = "All";
const symbols = ["∑","▦","sin","╱","→","π","↗","ƒ′","∂","∫","∫","△","dy","P(x)","nCr"];

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({top:0, behavior:"smooth"});
}
document.querySelectorAll("[data-screen]").forEach(b => b.addEventListener("click", () => showScreen(b.dataset.screen)));
$("#enterHub").addEventListener("click", () => showScreen("dashboard-chapters"));
$("#brandHome").addEventListener("click", e => {e.preventDefault();showScreen("dashboard-home");});
$("#themeToggle").addEventListener("click", () => document.body.classList.toggle("light"));
$("#homeButton").addEventListener("click", () => showScreen("dashboard-home"));

function chapterCard(c, index){
  const no = String(index + 1).padStart(2,"0");
  const topicCount = c.topics.reduce((n,t) => n + t[1].length, 0);
  return `<button class="chapter-card" style="--chapter-color:${c.color}" data-chapter="${index}">
    <div class="chapter-number">${c.part.toUpperCase()} · CHAPTER ${no}</div>
    <h3>${escapeHtml(c.name)}</h3>
    <div class="chapter-card-foot"><span>${topicCount} FORMULA NOTES</span><b>↗</b></div>
  </button>`;
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function renderChapters(){
  const q = $("#chapterSearch").value.trim().toLowerCase();
  const visible = chapters.map((c,i)=>({...c,index:i})).filter(c =>
    (activePart === "All" || c.part === activePart) &&
    (c.name.toLowerCase().includes(q) || c.topics.some(t => t[0].toLowerCase().includes(q) || t[1].some(x=>x.toLowerCase().includes(q))))
  );
  const first = visible.filter(c=>c.part==="Part 1");
  const second = visible.filter(c=>c.part==="Part 2");
  $("#partOneGrid").innerHTML = first.length ? first.map(c=>chapterCard(c,c.index)).join("") : `<div class="empty-state">No Part I chapters match your search.</div>`;
  $("#partTwoGrid").innerHTML = second.length ? second.map(c=>chapterCard(c,c.index)).join("") : `<div class="empty-state">No Part II chapters match your search.</div>`;
  document.querySelectorAll("[data-chapter]").forEach(b=>b.addEventListener("click",()=>openChapter(Number(b.dataset.chapter))));
  document.querySelectorAll(".part-heading,.part-two-heading").forEach(el=>el.hidden = activePart==="Part 2" ? el.classList.contains("part-heading") && !el.classList.contains("part-two-heading") : activePart==="Part 1" ? el.classList.contains("part-two-heading") : false);
}
document.querySelectorAll(".part-tab").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".part-tab").forEach(x=>x.classList.remove("active"));
  b.classList.add("active"); activePart=b.dataset.part; renderChapters();
}));
$("#chapterSearch").addEventListener("input",renderChapters);

function openChapter(index){
  activeChapter=index;
  const c=chapters[index];
  $("#chapterPartLabel").textContent=`${c.part.toUpperCase()} · CHAPTER ${String(index+1).padStart(2,"0")}`;
  $("#formulaChapterTitle").textContent=c.name;
  $("#chapterSymbol").textContent=symbols[index] || "∑";
  $("#formulaSearch").value="";
  renderFormulas();
  $("#previousChapter").disabled=index===0;
  $("#nextChapter").disabled=index===chapters.length-1;
  showScreen("dashboard-formulas");
}
function renderFormulas(){
  const c=chapters[activeChapter], q=$("#formulaSearch").value.trim().toLowerCase();
  let total=0, html="";
  c.topics.forEach(([title,items],i)=>{
    const matches=items.filter(x=>x.toLowerCase().includes(q));
    total+=matches.length;
    if(matches.length) html+=`<section class="formula-section"><h3>${escapeHtml(title)}</h3>${matches.map(item=>`<div class="formula-item"><p>${escapeHtml(item)}</p></div>`).join("")}</section>`;
  });
  $("#formulaSections").innerHTML=html || `<div class="empty-state">No matching formula notes found in this chapter.</div>`;
  $("#formulaTotal").textContent=`${total} FORMULA NOTES`;
  $("#progressText").textContent=`${c.topics.length} TOPIC SECTIONS`;
}
$("#formulaSearch").addEventListener("input",renderFormulas);
$("#previousChapter").addEventListener("click",()=>{if(activeChapter>0)openChapter(activeChapter-1);});
$("#nextChapter").addEventListener("click",()=>{if(activeChapter<chapters.length-1)openChapter(activeChapter+1);});

renderChapters();
