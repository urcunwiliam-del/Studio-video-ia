const $ = (id) => document.getElementById(id);
const toast = (message) => { const el=$("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),3600); };
let mode="text";
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");mode=tab.dataset.mode; $("prompt").placeholder=mode==="text"?"Décrivez la scène que vous imaginez…":"Décrivez comment vous souhaitez animer votre image…";}));
$("ratio").addEventListener("change",e=>$("formatMeta").textContent=e.target.value);
$("duration").addEventListener("change",e=>$("durationMeta").textContent=e.target.value+" s");
$("newProject").addEventListener("click",()=>{$("prompt").value="";$("prompt").focus();toast("Nouveau projet prêt à être décrit.");});
$("generate").addEventListener("click",async()=>{
 const prompt=$("prompt").value.trim();
 if(!prompt){toast("Décris d'abord la vidéo que tu souhaites créer.");return;}
 $("generate").disabled=true;$("generate").textContent="Vérification du moteur vidéo…";
 try{
  const response=await fetch("/api/generations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt,mode,aspectRatio:$("ratio").value,duration:Number($("duration").value),quality:$("quality").value})});
  const data=await response.json();
  toast(data.message||data.error||"La génération n'est pas encore disponible.");
 }catch{toast("Impossible de joindre le serveur. Réessaie dans un instant.");}
 finally{$("generate").disabled=false;$("generate").innerHTML='✦ Préparer ma génération <span>→</span>';}
});
fetch("/api/health").then(r=>r.json()).then(d=>{$("health").textContent=d.ok?"Serveur opérationnel":"Serveur indisponible";}).catch(()=>$("health").textContent="Serveur non vérifié");
