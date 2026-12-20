const DATA_URL = "data/services.json";
const categoryGrid = document.getElementById("categoryGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const clearSearch = document.getElementById("clearSearch");
let categories = [];
let activeFilter = "all";
let query = "";
let favorites = new Set(JSON.parse(localStorage.getItem("rahنما:favorites") || "[]"));
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const searchUrl = term => "https://www.google.com/search?q=" + encodeURIComponent(term);
function render(){
  const q = query.trim().toLocaleLowerCase("fa");
  let total = 0;
  const html = categories.map(category => {
    const services = category.services.filter(([name,icon,keywords]) => {
      const match = !q || (name+" "+keywords+" "+category.title).toLocaleLowerCase("fa").includes(q);
      return match && (activeFilter !== "favorites" || favorites.has(category.id+":"+name));
    });
    if(!services.length) return "";
    total += services.length;
    return `<section class="category-card" aria-labelledby="cat-${escapeHtml(category.id)}">
      <header class="category-head" style="background:${category.color}"><span class="category-icon">${escapeHtml(category.icon)}</span><h2 id="cat-${escapeHtml(category.id)}">${escapeHtml(category.title)}</h2><small>${services.length} خدمت</small></header>
      <div class="service-list">${services.map(([name,icon,keywords]) => {
        const key=category.id+":"+name, saved=favorites.has(key);
        return `<article class="service-item"><span class="service-icon" aria-hidden="true">${escapeHtml(icon)}</span><span class="service-name">${escapeHtml(name)}</span><div class="service-actions"><a class="open-link" href="${searchUrl(keywords)}" target="_blank" rel="noopener noreferrer" aria-label="جست‌وجوی ${escapeHtml(name)}">باز کردن ↗</a><button class="favorite ${saved?"active":""}" data-favorite="${escapeHtml(key)}" aria-label="${saved?"حذف از":"افزودن به"} نشان‌شده‌ها" aria-pressed="${saved}">${saved?"★":"☆"}</button></div></article>`;
      }).join("")}</div></section>`;
  }).join("");
  categoryGrid.innerHTML=html;
  emptyState.hidden=total!==0;
  resultCount.textContent = `${total.toLocaleString("fa-IR")} خدمت نمایش داده می‌شود`;
}
categoryGrid.addEventListener("click",event=>{
 const button=event.target.closest("[data-favorite]"); if(!button)return;
 const key=button.dataset.favorite;
 favorites.has(key)?favorites.delete(key):favorites.add(key);
 localStorage.setItem("rahنما:favorites",JSON.stringify([...favorites])); render();
});
searchInput.addEventListener("input",()=>{query=searchInput.value;render()});
clearSearch.addEventListener("click",()=>{searchInput.value="";query="";render();searchInput.focus()});
document.getElementById("resetSearch").addEventListener("click",()=>{searchInput.value="";query="";activeFilter="all";document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));render()});
document.getElementById("quickFilters").addEventListener("click",event=>{
 const button=event.target.closest("[data-filter]");if(!button)return;
 activeFilter=button.dataset.filter;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b===button));render();
});
document.getElementById("themeToggle").addEventListener("click",()=>{
 document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");
 localStorage.setItem("rahنما:theme",dark?"dark":"light");document.getElementById("themeToggle").textContent=dark?"☀":"☾";
});
if(localStorage.getItem("rahنما:theme")==="dark"){document.body.classList.add("dark");document.getElementById("themeToggle").textContent="☀"}
document.addEventListener("keydown",event=>{if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){event.preventDefault();searchInput.focus()}if(event.key==="Escape"&&document.activeElement===searchInput){searchInput.value="";query="";render();searchInput.blur()}});
document.getElementById("year").textContent=new Date().getFullYear().toLocaleString("fa-IR");
fetch(DATA_URL).then(r=>{if(!r.ok)throw Error("Could not load directory data");return r.json()}).then(data=>{categories=data.categories||[];render()}).catch(()=>{resultCount.textContent="بارگذاری فهرست با خطا روبه‌رو شد. لطفاً صفحه را تازه‌سازی کنید."});
