// ============ Shorten Link ============
const shortenBtn = document.getElementById("shortenBtn");

if(shortenBtn){
  shortenBtn.onclick = async () => {
    const url = document.getElementById("urlInput").value.trim();
    const alias = document.getElementById("aliasInput").value.trim();
    const error = document.getElementById("inputError");

    if(!url){ error.innerText="اكتب لينك"; return; }
    error.innerText="";

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({url, alias})
      });
      const data = await res.json();
      if(data.error){ error.innerText = data.error; return; }

      document.getElementById("resultCard").classList.add("show");
      document.getElementById("resultUrl").innerText = data.short;
      document.getElementById("resultOriginal").innerText = data.original;
      document.getElementById("openBtn").href = data.original;

      document.getElementById("urlInput").value="";
      document.getElementById("aliasInput").value="";
    } catch(err){ error.innerText="حصل خطأ 😢"; }
  };
}

// copy
const copyBtn = document.getElementById("copyBtn");
if(copyBtn){
  copyBtn.onclick = () => {
    const text = document.getElementById("resultUrl").innerText;
    navigator.clipboard.writeText(text);
    alert("اتنسخ 🔥");
  };
}

// new
const btnNew = document.getElementById("btnNew");
if(btnNew){
  btnNew.onclick = () => document.getElementById("resultCard").classList.remove("show");
}

// ================= DASHBOARD =================
async function renderLinks() {
  const list = document.getElementById("linksList");
  if(!list) return;

  const res = await fetch("/api/links");
  const links = await res.json();
  list.innerHTML = "";

  if(links.length===0){
    list.innerHTML = "<p>مفيش لينكات دلوقتي</p>";
    return;
  }

  links.forEach(link=>{
    const item = document.createElement("div");
    item.className="link-item";
    item.innerHTML=`
      <div class="link-short">${link.short}</div>
      <div class="link-original">${link.original}</div>
      <div class="link-clicks">Clicks: ${link.clicks}</div>
      <button class="la-open">Open ↗</button>
    `;
    item.querySelector(".la-open").onclick = ()=> window.open(link.original,"_blank");
    list.appendChild(item);
  });
}

if(document.getElementById("linksList")) renderLinks();