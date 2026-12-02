/* Kuelga · código compartido por todas las páginas del pitch */
(() => {
  const WA_USER = "xstalinsalazar";
  const CATS = {
    todos:{name:"Todos", k:"var(--plum)", f:"#fff"},
    personalizados:{name:"Personalizados", k:"var(--pink)", f:"#fff"},
    jaen:{name:"Edición Jaén", k:"var(--orange)", f:"#fff"},
    regalos:{name:"Para regalar", k:"var(--violet)", f:"#fff"},
    colegio:{name:"Colegio", k:"var(--yellow)", f:"var(--plum)"}
  };
  const PRODUCTS = [
    {id:"nombre", img:"img/nombre.webp", c:"#FF2E88", name:"Tu nombre", cat:"personalizados", price:8, desc:"Placa con el nombre que quieras, hasta 10 letras."},
    {id:"inicial", img:"img/inicial.webp", c:"#8A2BFF", name:"Inicial brillante", cat:"personalizados", price:8, desc:"Tu inicial en un círculo lleno de brillos."},
    {id:"grano", img:"img/grano.webp", c:"#FF6A13", name:"Grano de Jaén", cat:"jaen", price:9, desc:"Un grano de café, porque Jaén es tierra cafetalera.", badge:"Favorito"},
    {id:"bracamoros", img:"img/jaen.webp", c:"#00BFA8", name:"Jaén de Bracamoros", cat:"jaen", price:8, desc:"El nombre de nuestra ciudad, para llevar Jaén a donde vayas."},
    {id:"corazones", img:"img/corazones.webp", c:"#2B59FF", name:"Corazón compartido", cat:"regalos", price:14, unit:"el par", desc:"Dos corazones iguales: uno para ti y otro para tu mejor amigo o amiga."},
    {id:"estrella", img:"img/estrella.webp", c:"#FFD400", f:"#1E0A3C", name:"Estrella con borla", cat:"regalos", price:10, desc:"Una estrella con borla arcoíris que se mueve con la mochila."},
    {id:"promo", img:"img/promo.webp", c:"#8A2BFF", name:"Promo 2027", cat:"colegio", price:7, desc:"Para la promoción que egresa el próximo año. Pregunta por pedidos del salón.", badge:"Nuevo"},
    {id:"salon", img:"img/salon.webp", c:"#FF2E88", name:"Tu salón", cat:"colegio", price:10, desc:"Grado y sección en una placa con borla, para reconocer tu mochila."}
  ];

  const $ = (s, r=document) => r.querySelector(s);
  const money = n => "S/ " + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function lum(hex){
    const n = parseInt(hex.slice(1), 16);
    const ch = [(n>>16)&255, (n>>8)&255, n&255].map(v => { v/=255; return v<=.03928 ? v/12.92 : Math.pow((v+.055)/1.055, 2.4); });
    return .2126*ch[0] + .7152*ch[1] + .0722*ch[2];
  }
  const inkOn = hex => lum(hex) > .36 ? "#1E0A3C" : "#FFFFFF";
  function rng(seed){ let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
  function hash(str){ let h = 7; for (const c of str) h = (h*31 + c.charCodeAt(0)) >>> 0; return h || 1; }

  /* ===== Llaveros dibujados en SVG ===== */
  function starPts(cx, cy, R, r){
    const p = [];
    for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + i*Math.PI/5, rad = i%2 ? r : R; p.push((cx + rad*Math.cos(a)).toFixed(1) + "," + (cy + rad*Math.sin(a)).toFixed(1)); }
    return p.join(" ");
  }
  const STAR = starPts(60, 114, 54, 25);
  const GEO = {
    circulo: {attach:62, bottom:152, cy:108, maxW:66, maxF:30, hole:true,  el:(f,x="") => `<circle cx="60" cy="108" r="44" fill="${f}" ${x}/>`},
    placa:   {attach:60, bottom:162, cy:112, maxW:56, maxF:28, hole:true, vertical:true, el:(f,x="") => `<rect x="24" y="62" width="72" height="100" rx="18" fill="${f}" ${x}/>`},
    corazon: {attach:74, bottom:150, cy:104, maxW:52, maxF:25, hole:true,  el:(f,x="") => `<path d="M60 150 C 22 124, 12 98, 22 82 C 32 64, 54 64, 60 80 C 66 64, 88 64, 98 82 C 108 98, 98 124, 60 150 Z" fill="${f}" ${x}/>`},
    estrella:{attach:57, bottom:136, cy:116, maxW:30, maxF:18, hole:false, el:(f,x="") => `<polygon points="${STAR}" stroke-linejoin="round" fill="${f}" ${x}/>`},
    grano:   {attach:60, bottom:158, cy:110, maxW:48, maxF:22, hole:true,  el:(f,x="") => `<ellipse cx="60" cy="110" rx="38" ry="48" fill="${f}" ${x}/>`}
  };
  let uid = 0;
  function charm(o, opt = {}){
    const g = GEO[o.shape] || GEO.circulo, color = o.color, id = "ch" + (++uid), tc = inkOn(color);
    let s = `<circle cx="60" cy="20" r="14" fill="none" stroke="url(#metal)" stroke-width="4.5"/><circle cx="60" cy="20" r="14" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".8"/>`;
    for (let y = 39, i = 0; y < g.attach - 6; y += 8, i++){
      s += i % 2 ? `<ellipse cx="60" cy="${y}" rx="1.7" ry="5.2" fill="#A3A8B5"/>` : `<ellipse cx="60" cy="${y}" rx="3.8" ry="5.4" fill="none" stroke="url(#metal)" stroke-width="2.2"/>`;
    }
    s += g.el(color, `stroke="#1E0A3C" stroke-width="2.5"`);
    s += g.el("url(#sheen)");
    if (o.shape === "grano") s += `<path d="M60 64 C 44 92, 78 124, 60 156" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>`;
    if (o.glitter){
      const r = rng(hash(o.shape + color + (o.text||"")));
      s += `<clipPath id="${id}g">${g.el("#000")}</clipPath><g clip-path="url(#${id}g)">`;
      for (let k = 0; k < 34; k++){
        const x = 16 + r()*88, y = 58 + r()*106, rr = .7 + r()*1.7, c = r() > .55 ? "#FFFFFF" : (r() > .5 ? "#FFE58A" : "#FFC9E0");
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${c}" opacity="${(.55 + r()*.45).toFixed(2)}"/>`;
      }
      s += `</g>`;
    }
    if (g.hole) s += `<circle cx="60" cy="${g.attach+9}" r="3.4" fill="#000" fill-opacity=".3"/>`;
    const t = (o.text || "").toUpperCase().slice(0, 10);
    if (t){
      const vertical = g.vertical && t.length > 4, maxW = vertical ? 88 : g.maxW;
      const fs = Math.min(g.maxF, maxW / (t.length * .66));
      s += `<text x="60" y="${g.cy}" text-anchor="middle" dominant-baseline="central" font-family="Bricolage Grotesque, Figtree, sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" fill="${tc}" ${vertical ? `transform="rotate(-90 60 ${g.cy})"` : ""}>${esc(t)}</text>`;
    }
    if (o.borla){
      const b = g.bottom, cols = ["#FF2E88","#FF6A13","#FFD400","#00BFA8","#2B59FF","#8A2BFF"];
      s += `<circle cx="60" cy="${b+4}" r="5" fill="none" stroke="url(#metal)" stroke-width="2.4"/>`;
      for (let k = -7; k <= 7; k++) s += `<line x1="${60 + k*.7}" y1="${b+15}" x2="${60 + k*1.9}" y2="${b+48}" stroke="${cols[(k+7)%6]}" stroke-width="1.9" stroke-linecap="round"/>`;
      s += `<path d="M54 ${b+16} Q60 ${b+6} 66 ${b+16} Z" fill="#FFD400"/><rect x="54.5" y="${b+17}" width="11" height="3.2" rx="1.2" fill="url(#metal)"/>`;
    }
    s += `<circle cx="60" cy="${g.attach+3}" r="7" fill="none" stroke="url(#metal)" stroke-width="3"/>`;
    return `<svg class="charm ${opt.cls||""}" viewBox="0 0 120 210" aria-hidden="true">${s}</svg>`;
  }
  function boing(svg){
    if (!svg) return;
    svg.classList.remove("swing", "boing"); void svg.getBoundingClientRect(); svg.classList.add("boing");
  }
  document.addEventListener("animationend", e => {
    const el = e.target;
    if (el.classList && el.classList.contains("boing")){ el.classList.remove("boing"); if (el.dataset.swing) el.classList.add("swing"); }
  });
  function hang(container, o, pos){
    if (!container) return;
    const d = document.createElement("div");
    d.className = "hang";
    d.style.cssText = `--x:${pos.x}; --y:${pos.y}px; --w:${pos.w}px`;
    if (pos.hideSm) d.dataset.hideSm = "";
    d.innerHTML = `<button class="charm-btn" type="button" aria-label="${esc(pos.label)}">${charm(o, {cls:"swing"})}</button>`;
    const svg = d.querySelector("svg");
    svg.dataset.swing = "1";
    svg.style.cssText = `--a:${pos.a}deg; --d:${pos.d}s; --dl:${pos.dl||0}s`;
    d.querySelector("button").addEventListener("click", () => boing(svg));
    d.addEventListener("mouseenter", () => { if (!svg.classList.contains("boing")) boing(svg); });
    container.appendChild(d);
  }

  /* ===== Pedido (se guarda en este navegador y se comparte entre páginas) ===== */
  const KEY = "kuelga-pedido-v2";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]"); if (!Array.isArray(cart)) cart = []; cart = cart.filter(c => c && c.img && c.qty > 0); } catch { cart = []; }
  cart.forEach(c => { const p = PRODUCTS.find(x => x.id === c.key); if (p) c.img = p.img; });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
  const count = () => cart.reduce((a, c) => a + c.qty, 0);
  const total = () => cart.reduce((a, c) => a + c.price * c.qty, 0);
  function updateCount(){ document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count()); }
  function addToCart(p){
    const ex = cart.find(c => c.key === p.id);
    if (ex) ex.qty++; else cart.push({key:p.id, name:p.name, detail:p.unit ? "Precio " + p.unit : CATS[p.cat].name, price:p.price, qty:1, img:p.img});
    save(); updateCount();
    const cb = $("#cartBtn"); if (cb){ cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump"); }
    toast(`${p.name} añadido a tu pedido`, true);
  }
  let tt;
  function toast(t, link){
    const el = $("#toast"); if (!el) return;
    el.innerHTML = `<span>${esc(t)}</span>${link ? `<a href="pedido.html">Ver pedido</a>` : ""}`;
    el.classList.add("on");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2800);
  }
  function copy(text, btn, label, fallbackEl){
    const done = ok => { btn.textContent = ok ? "¡Copiado!" : "Selecciónalo y cópialo"; setTimeout(() => btn.textContent = label, 2000); };
    const fallback = () => {
      if (fallbackEl.select){ fallbackEl.focus(); fallbackEl.select(); }
      else { const r = document.createRange(); r.selectNodeContents(fallbackEl); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      done(false);
    };
    try { navigator.clipboard.writeText(text).then(() => done(true), fallback); } catch { fallback(); }
  }

  /* ===== Menú de capítulos (móvil) ===== */
  const menuBtn = $("#menuBtn"), menu = $("#menu");
  if (menuBtn && menu){
    menuBtn.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden){ menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); } });
  }

  /* ===== Portada ===== */
  const rack = $("#rack");
  if (rack){
    [
      [{shape:"placa", color:"#FFD400", text:"Junior"}, {x:"13%", y:30, w:112, a:4, d:3.4, label:"Llavero amarillo con el nombre Junior"}],
      [{shape:"estrella", color:"#2B59FF", borla:true}, {x:"32%", y:150, w:100, a:-5, d:2.9, dl:-.6, label:"Llavero estrella azul con borla arcoíris", hideSm:true}],
      [{shape:"grano", color:"#7A3E1D", text:"Jaén"}, {x:"51%", y:52, w:120, a:3, d:3.8, dl:-1.2, label:"Llavero grano de café con la palabra Jaén"}],
      [{shape:"corazon", color:"#8A2BFF", glitter:true}, {x:"70%", y:150, w:108, a:-4, d:3.1, dl:-.3, label:"Llavero corazón lila con brillos"}],
      [{shape:"placa", color:"#00BFA8", text:"Jampier"}, {x:"88%", y:22, w:112, a:5, d:3.6, dl:-2, label:"Llavero turquesa con el nombre Jampier"}]
    ].forEach(([o, p]) => hang(rack, o, p));
  }
  const t1 = $("#track1"), t2 = $("#track2");
  if (t1 && t2){
    const w1 = ["Hecho a mano", "Desde Jaén", "Con tu nombre", "Para tu promo", "Regalos bonitos"];
    const w2 = ["Tierra de café", "Colores que se notan", "Para tu mochila", "Para tus llaves", "Kuelga"];
    t1.innerHTML = Array(4).fill(w1).flat().map(w => `<span>${w}</span>`).join("");
    t2.innerHTML = Array(4).fill(w2).flat().map(w => `<span>${w}</span>`).join("");
  }

  /* ===== Catálogo ===== */
  const chips = $("#chips"), grid = $("#grid");
  if (chips && grid){
    let filter = "todos";
    chips.innerHTML = Object.entries(CATS).map(([k, v]) => `<button class="chip" type="button" data-cat="${k}" style="--k:${v.k}; --kf:${v.f}" aria-pressed="${k === filter}">${v.name}</button>`).join("");
    chips.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      filter = b.dataset.cat;
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.cat === filter));
      grid.querySelectorAll(".item").forEach(it => { it.hidden = !(filter === "todos" || it.dataset.cat === filter); });
    });
    grid.innerHTML = PRODUCTS.map(p => `
      <article class="item" data-cat="${p.cat}">
        <div class="tagbody" style="--c:${p.c}; --f:${p.f || "#fff"}">
          <div class="tag-visual">
            ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
            <img src="${p.img}" alt="Foto del llavero ${esc(p.name)}" width="640" height="640" decoding="async">
            <span class="price-dot"><span><b>S/${p.price}</b><small>${p.unit || "c/u"}</small></span></span>
          </div>
          <div class="tag-info">
            <span class="tag-cat">${CATS[p.cat].name}</span>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.desc)}</p>
            <button class="addbtn" type="button" data-add="${p.id}" aria-label="Añadir ${esc(p.name)} al pedido">
              <svg viewBox="0 0 14 14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg>Añadir
            </button>
          </div>
        </div>
      </article>`).join("");
    grid.addEventListener("click", e => {
      const add = e.target.closest("[data-add]"); if (!add) return;
      addToCart(PRODUCTS.find(x => x.id === add.dataset.add));
    });
  }

  /* ===== Equipo ===== */
  hang($("#boardJunior"), {shape:"circulo", color:"#FF2E88", text:"JD"}, {x:"50%", y:16, w:116, a:4, d:3.3, label:"Llavero con las iniciales de Junior Diaz"});
  hang($("#boardJampier"), {shape:"circulo", color:"#2B59FF", text:"JB", glitter:true}, {x:"50%", y:16, w:116, a:-4, d:3.7, dl:-1, label:"Llavero con las iniciales de Jampier Banda"});

  /* ===== Página de pedido ===== */
  const list = $("#cartList");
  if (list){
    const nameIn = $("#c-name"), msg = $("#c-msg");
    try { nameIn.value = sessionStorage.getItem("kuelga-nombre") || ""; } catch {}
    const message = () => {
      const name = nameIn.value.trim();
      const lines = cart.map(c => `• ${c.qty} × ${c.name}${c.detail.startsWith("Precio") ? " (" + c.detail.toLowerCase() + ")" : ""}: ${money(c.price * c.qty)}`);
      return `¡Hola, Kuelga! Quiero hacer este pedido:\n${lines.join("\n")}\nTotal: ${money(total())}${name ? `\nMi nombre: ${name}` : ""}`;
    };
    const render = () => {
      updateCount();
      $("#cartTotalHead").textContent = money(total());
      if (!cart.length){
        list.innerHTML = `<div class="empty">${charm({shape:"placa", color:"#FFD400", text:"?"})}<h3>Tu pedido está vacío</h3><p>Añade tus favoritos desde el catálogo y vuelve aquí.</p><a class="btn yellow" href="producto.html">Ir al catálogo</a></div>`;
        $("#cartForm").hidden = true; return;
      }
      $("#cartForm").hidden = false;
      list.innerHTML = cart.map((c, i) => `
        <div class="line">
          <div class="thumb"><img src="${c.img}" alt="" width="60" height="60"></div>
          <div class="line-txt"><b>${esc(c.name)}</b><span>${esc(c.detail)} · ${money(c.price)}</span></div>
          <div class="line-r">
            <span class="money">${money(c.price * c.qty)}</span>
            <div class="mini" role="group" aria-label="Cantidad de ${esc(c.name)}">
              <button type="button" data-dec="${i}" aria-label="${c.qty === 1 ? "Quitar del pedido" : "Uno menos"}">${c.qty === 1 ? "×" : "−"}</button>
              <output>${c.qty}</output>
              <button type="button" data-inc="${i}" aria-label="Uno más">+</button>
            </div>
          </div>
        </div>`).join("");
      $("#cartTotal").textContent = money(total());
      msg.value = message();
    };
    list.addEventListener("click", e => {
      const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
      if (inc) cart[+inc.dataset.inc].qty++;
      else if (dec){ const i = +dec.dataset.dec; if (cart[i].qty > 1) cart[i].qty--; else cart.splice(i, 1); }
      else return;
      save(); render();
    });
    nameIn.addEventListener("input", () => { msg.value = message(); try { sessionStorage.setItem("kuelga-nombre", nameIn.value); } catch {} });
    $("#copyMsg").addEventListener("click", e => copy(msg.value, e.currentTarget, "Copiar pedido", msg));
    render();
  }
  const ch = $("#copyHandle");
  if (ch) ch.addEventListener("click", e => copy("@" + WA_USER, e.currentTarget, "Copiar usuario", $("#handleText")));

  updateCount();
})();
