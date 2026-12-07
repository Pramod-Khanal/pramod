(function(){
  let lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch(e){}
  const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
  const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
  const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  function render(){
    const T = I18N[lang];
    document.documentElement.lang = lang;
    $("#lang").textContent = lang==="en" ? "नेपाली" : "English";
    $$("[data-i18n]").forEach(e=>e.textContent = T[e.dataset.i18n].replace("{name}", CONFIG.name[lang]));
    $$("[data-name]").forEach(e=>e.textContent = CONFIG.name[lang]);
    $("#year").textContent = new Date().getFullYear();
    $("#facts").innerHTML = T.facts.map((f,i)=>`<li>${i===0?CONFIG.years+" ":""}${esc(f)}</li>`).join("");
    $("#services-grid").innerHTML = T.services.map((s,i)=>
      `<article class="card"><span class="g" aria-hidden="true">${GLYPHS[i]}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>
       <a class="ask" target="_blank" rel="noopener" href="${wa(T.wa_service.replace("{s}",s[0]))}">${esc(T.ask)}</a></article>`).join("");
    $("#steps").innerHTML = T.steps.map(s=>`<li><strong>${esc(s[0])}</strong>${esc(s[1])}</li>`).join("");
    $("#need").innerHTML = T.need.map(n=>`<li>${esc(n)}</li>`).join("");
    $("#testi").innerHTML = T.testi.map(t=>`<blockquote class="card q"><p>${esc(t[0])}</p><em>${esc(t[1])}</em></blockquote>`).join("");
    $("#faq-list").innerHTML = T.faq.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");
    const cur = $("#f-service").selectedIndex;
    $("#f-service").innerHTML = T.services.map(s=>`<option>${esc(s[0])}</option>`).join("");
    $("#f-service").selectedIndex = Math.max(cur,0);
    $("#info").innerHTML =
      `<li>${esc(T.phone)}: <a href="tel:+${CONFIG.whatsapp}">${esc(CONFIG.phoneDisplay)}</a></li>
       <li>${esc(T.loc)}: ${CONFIG.mapLink?`<a target="_blank" rel="noopener" href="${esc(CONFIG.mapLink)}">${esc(CONFIG.location[lang])}</a>`:esc(CONFIG.location[lang])}</li>
       <li>${esc(T.hrs)}: ${esc(CONFIG.hours[lang])}</li>`;
    $$("[data-wa=general]").forEach(a=>a.href = wa(T.wa_general));
  }

  // Photo: shows images/astrologer.jpg if it exists, otherwise keeps the placeholder
  (function(){
    const box = $("#photo"), img = new Image();
    img.alt = CONFIG.name.en;
    img.onload = () => { box.appendChild(img); box.classList.add("has-img"); };
    img.src = CONFIG.photo;
  })();

  $("#lang").addEventListener("click",()=>{ lang = lang==="en"?"ne":"en"; try{localStorage.setItem("lang",lang);}catch(e){} render(); });
  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click",()=>{ const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded",o); });
  menu.addEventListener("click",e=>{ if(e.target.tagName==="A"){ menu.classList.remove("open"); burger.setAttribute("aria-expanded",false);} });

  $("#bookform").addEventListener("submit",e=>{
    e.preventDefault();
    const T = I18N[lang], f = e.target, v = n => (f.elements[n].value||"").trim() || "-";
    if(!f.elements.name.value.trim()){ const er=$("#err"); er.textContent=T.err_name; er.hidden=false; f.elements.name.focus(); return; }
    $("#err").hidden = true;
    const msg = T.wa_form.replace("{name}",v("name")).replace("{service}",v("service")).replace("{dob}",v("dob")).replace("{tob}",v("tob")).replace("{pob}",v("pob")).replace("{msg}",v("msg"));
    window.open(wa(msg),"_blank","noopener");
  });
  render();
})();
