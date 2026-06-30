/* ============================================================
   DM.MEDIA — интерактив и рендер
   ============================================================ */
(function(){
  "use strict";
  var DM = window.DM || {};

  /* ---------- Иконки (простые линейные) ---------- */
  var I = {
    mark:"M4 18V6l8 7 8-7v12",
    building:"M3 21h18M5 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16M14 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3",
    dumbbell:"m6.5 6.5 11 11M21 21l-1-1M3 3l1 1M18 22l4-4M2 6l4-4M3 10l7-7",
    family:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    sparkle:"M12 3l1.9 5.1L19 11l-5.1 1.9L12 18l-1.9-5.1L5 11l5.1-1.9zM19 3v3M20.5 4.5h-3",
    coffee:"M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2",
    home:"M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5",
    eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
    repeat:"M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3",
    clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3.5 2",
    zap:"M13 2 4 14h7l-1 8 9-12h-7l1-8z",
    play:"M6 4v16l13-8z",
    camera:"M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h0a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7",
    layers:"M12 2 2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
    sliders:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    percent:"M19 5 5 19M6.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
    refresh:"M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5",
    target:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
    billboard:"M3 4h18v11H3zM8.5 20 10 15M15.5 20 14 15M9 20h6",
    monitor:"M3 4h18v12H3zM9 20h6M12 16v4",
    check:"M5 13l4 4 10-12",
    x:"M6 6l12 12M18 6 6 18",
    arrow:"M5 12h14M13 6l6 6-6 6",
    phone:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z",
    send:"M22 2 11 13M22 2l-7 20-4-9-9-4z",
    whatsapp:"M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.3A8.5 8.5 0 1 1 21 11.5z",
    mapPin:"M12 21s-7-6.5-7-11a7 7 0 1 1 14 0c0 4.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
    menu:"M4 7h16M4 12h16M4 17h16",
    sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M12 1v3M12 20v3M4 12H1M23 12h-3M5 5 3 3M21 21l-2-2M19 5l2-2M3 21l2-2",
    wallet:"M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M21 12h-6a2 2 0 0 0 0 4h6v-4zM16 14h.01",
    bag:"M6 2 3 6.5V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.5L18 2zM3 6.5h18M16 10a4 4 0 0 1-8 0",
    briefcase:"M3 8h18v12H3zM8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18",
    calendar:"M3 5h18v16H3zM3 9h18M8 2v4M16 2v4",
    car:"M5 13l1.6-4.8A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.2L19 13M5 13h14v5H5zM7 18v2M17 18v2M7.5 15.5h.01M16.5 15.5h.01"
  };
  function svg(name, extra){
    var d = I[name] || "";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '+
      'stroke-linecap="round" stroke-linejoin="round" '+(extra||"")+'>'+
      '<path d="'+d+'"/></svg>';
  }
  window.DMicon = svg;

  function ready(fn){ if(document.readyState!=="loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  function el(id){ return document.getElementById(id); }

  ready(function(){
    renderFeatures();
    renderLocations();
    renderPackages();
    renderSteps();
    renderIncludes();
    renderAudience();
    fillContacts();
    initHeader();
    initMobileNav();
    initReveal();
    initForm();
    initLeadModal();
    initTopButton();
  });

  /* ---------- Преимущества ---------- */
  function renderFeatures(){
    var c = el("features"); if(!c) return;
    c.innerHTML = DM.features.map(function(f){
      return '<div class="fcard reveal"><div class="ico">'+svg(f.icon)+'</div>'+
        '<h3>'+f.title+'</h3><p>'+f.text+'</p></div>';
    }).join("");
  }

  /* ---------- Локации ---------- */
  function renderLocations(){
    var c = el("locations"); if(!c) return;
    
    // Фото для каждой категории (пустые массивы будут заполнены позже)
    var locPhotos = {
      "Бизнес-центры": [
        "uploads/БЦ Академ парк + люди.png",
        "uploads/БЦ Время + люди.jpeg",
        "uploads/БЦ Инвест парк + люди.jpeg",
        "uploads/БЦ Н7 + люди.jpeg",
        "uploads/БЦ Нова парк + люди.png",
        "uploads/БЦ Форум + люди.png",
      ],
      "Фитнес-клуб": [
        "uploads/Х-фит + люди.jpeg",
      ],
      "Семейные пространства": [
        "uploads/ХАХА Флагман + люди.png",
        "uploads/ХАХА Аврора + люди.png",
        "uploads/%D0%A5%D0%90%D0%A5%D0%90%20%D0%AF%D1%80%D0%BA%D0%B8%D0%B8%CC%86%20+%20%D0%BB%D1%8E%D0%B4%D0%B8.png",
        "uploads/ХАХА Берша + люди.png",
      ],
      "Beauty и салоны": [
        "uploads/Барбершоп СМЕНА + люди.png",
      ],
      "Кафе и рестораны": [
        "uploads/БОРЩ Европа + люди.jpeg",
        "uploads/БОРЩ Депо + люди.jpeg",
        "uploads/БОРЩ Автовокзал + человек.jpeg",
        "uploads/БОРЩ_ул.Орджоникидзе.jpg",
      ],
      "Коттеджные посёлки + АН": [
        "uploads/image (2)-922f50e1.jpeg",
        "uploads/КП Ближняя усадьба.jpg",
        "uploads/image (2).jpeg",
      ],
    };
    
    c.innerHTML = DM.locations.map(function(l, locIdx){
      var photos = locPhotos[l.title] || [];
      var hasPhotos = photos.length > 0;
      var carouselId = "locCarousel-" + locIdx;
      
      var html = '<article class="loc reveal" data-loc-type="'+l.title+'">';
      
      if(hasPhotos){
        // Карусель со слайдами
        html += '<div class="loc__carousel" id="'+carouselId+'">';
        html += '<div class="carousel__track">';
        photos.forEach(function(photo){
          html += '<img class="carousel__slide" src="'+photo+'" alt="'+l.title+'" />';
        });
        html += '</div>';
        html += '<button class="carousel__nav carousel__nav--prev" data-carousel="'+carouselId+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>';
        html += '<button class="carousel__nav carousel__nav--next" data-carousel="'+carouselId+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg></button>';
        html += '<div class="carousel__dots" data-carousel="'+carouselId+'-dots">';
        photos.forEach(function(_, i){
          html += '<button class="carousel__dot'+(i===0 ? ' active' : '')+'" data-slide="'+i+'"></button>';
        });
        html += '</div>';
        html += '</div>';
      } else {
        // Плейсхолдер
        html += '<div class="loc__img ph" data-label="фото · '+l.title.toLowerCase()+'"></div>';
      }
      
      html += '<div class="loc__body">'+
        '<div class="loc__head"><span class="ico">'+svg(l.icon)+'</span><h3>'+l.title+'</h3></div>'+
        '<p>'+l.audience+'</p>'+
        '<div class="loc__meta">'+
          '<div><b>'+l.reach+'</b>контактов / мес.</div>'+
          '<div><b>'+l.count+'</b>'+l.places+'</div>'+
        '</div>'+
      '</div></article>';
      
      return html;
    }).join("");
    
    // Инициализируем карусели
    initLocCarousels();
  }
  
  function initLocCarousels(){
    document.querySelectorAll(".loc__carousel").forEach(function(carousel){
      var id = carousel.id;
      var slides = carousel.querySelectorAll(".carousel__slide");
      var dots = document.querySelectorAll("[data-carousel='"+id+"-dots'] .carousel__dot");
      var prevBtn = document.querySelector("[data-carousel='"+id+"'].carousel__nav--prev");
      var nextBtn = document.querySelector("[data-carousel='"+id+"'].carousel__nav--next");
      
      if(slides.length === 0) return;
      
      var currentIndex = 0;
      
      function goToSlide(index){
        slides.forEach(function(s){ s.classList.remove("active"); });
        dots.forEach(function(d){ d.classList.remove("active"); });
        
        currentIndex = (index + slides.length) % slides.length;
        slides[currentIndex].classList.add("active");
        if(dots[currentIndex]) dots[currentIndex].classList.add("active");
        
        try{ localStorage.setItem("carousel-"+id, currentIndex); }catch(_){}
      }
      
      function nextSlide(){
        goToSlide(currentIndex + 1);
      }
      
      function prevSlide(){
        goToSlide(currentIndex - 1);
      }
      
      if(nextBtn) nextBtn.addEventListener("click", nextSlide);
      if(prevBtn) prevBtn.addEventListener("click", prevSlide);
      
      dots.forEach(function(dot, i){
        dot.addEventListener("click", function(){
          goToSlide(i);
        });
      });
      
      // Восстановление из localStorage
      try{
        var saved = parseInt(localStorage.getItem("carousel-"+id), 10);
        if(!isNaN(saved) && saved >= 0 && saved < slides.length){
          goToSlide(saved);
        } else {
          goToSlide(0);
        }
      }catch(_){
        goToSlide(0);
      }
    });
  }

  /* ---------- Пакеты ---------- */
  function renderPackages(){
    var c = el("packages"); if(!c) return;
    c.innerHTML = DM.packages.map(function(p){
      return '<article class="pkg reveal'+(p.feat?" feat":"")+'">'+
        '<div class="pkg__name">'+p.name+'</div>'+
        (p.feat?'<div class="pkg__disc">Максимальный охват</div>':'<div class="pkg__disc">Скидка пакета 15%</div>')+
        '<p class="pkg__compose">'+p.compose+'</p>'+
        '<div class="pkg__for"><b>Кому подходит</b>'+p.forWho+'</div>'+
        '<div class="pkg__reach"><b>'+p.reach+'</b><span>контактов в месяц</span></div>'+
        '<button class="btn btn-primary btn-arrow js-pick" data-pkg="'+p.id+'">Узнать цену '+svg("arrow",'class="ic"')+'</button>'+
      '</article>';
    }).join("");
    c.querySelectorAll(".js-pick").forEach(function(b){
      b.addEventListener("click", function(){
        var p = DM.packages.filter(function(x){return x.id===b.dataset.pkg})[0];
        prefillAndScroll(p ? ("Интересует пакет «"+p.name+"»") : "");
      });
    });
  }

  /* ---------- Шаги ---------- */
  function renderSteps(){
    var c = el("steps"); if(!c) return;
    c.innerHTML = DM.steps.map(function(s,i){
      return '<div class="step reveal"><div class="step__n">'+(i+1)+'</div>'+
        '<h3>'+s.t+'</h3><p>'+s.d+'</p></div>';
    }).join("");
  }

  /* ---------- Что входит ---------- */
  function renderIncludes(){
    var c = el("includes"); if(!c) return;
    c.innerHTML = DM.includes.map(function(x){
      return '<li class="reveal"><span class="ico">'+svg(x.icon)+'</span>'+
        '<span><b>'+x.title+'</b><span>'+x.text+'</span></span></li>';
    }).join("");
  }

  /* ---------- Фильтр аудитории ---------- */
  function parseReach(s){ return parseInt(String(s).replace(/\D/g,""),10) || 0; }
  function fmt(n){ return n.toLocaleString("ru-RU"); }

  var audState = { gender:"all", income:"all" };

  function renderAudience(){
    var wrap = el("aud-filters"), res = el("aud-result");
    if(!wrap || !res) return;

    function segGroup(key, icon, title){
      var opts = DM.audFilters[key];
      return '<div class="aud-group"><div class="aud-group__label">'+svg(icon)+title+'</div>'+
        '<div class="seg" data-key="'+key+'">'+
        opts.map(function(o){
          return '<button data-v="'+o.v+'"'+(audState[key]===o.v?' class="on"':'')+'>'+o.label+'</button>';
        }).join("")+'</div></div>';
    }
    wrap.innerHTML =
      segGroup("gender","users","Пол / состав") +
      segGroup("income","wallet","Достаток");

    wrap.querySelectorAll(".seg").forEach(function(seg){
      var key = seg.getAttribute("data-key");
      seg.querySelectorAll("button").forEach(function(b){
        b.addEventListener("click", function(){
          audState[key] = b.getAttribute("data-v");
          seg.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});
          b.classList.add("on");
          paintAudience();
        });
      });
    });
    paintAudience();
  }

  function paintAudience(){
    var res = el("aud-result"); if(!res) return;
    var sum = el("aud-summary");
    var g = audState.gender, inc = audState.income;
    var matched = DM.locations.filter(function(l){
      return (g==="all" || l.gender.indexOf(g)>-1) && (inc==="all" || l.income.indexOf(inc)>-1);
    });

    if(!matched.length){
      if(sum) sum.innerHTML = "";
      res.innerHTML =
        '<div class="result__glow"></div>'+
        '<div class="aud-empty fade-swap">'+svg("target")+
        '<div>Под такое сочетание прямых локаций нет.<br>Подберём комбинацию вручную — оставьте заявку.</div>'+
        '<button class="btn btn-ghost btn-sm js-aud-cta">Подобрать вручную '+svg("arrow",'class="ic"')+'</button>'+
        '</div>';
      bindAudCta(res, descFor(g,inc));
      return;
    }

    var allSelected = (g==="all" && inc==="all");
    var totalReach = matched.reduce(function(s,l){ return s + parseReach(l.reach); }, 0);
    if(allSelected) totalReach = 813600;
    var reachLabel = fmt(totalReach);
    var daily = Math.round(totalReach/30);

    // union of markers (preserve order of definition)
    var mk = [];
    matched.forEach(function(l){ l.markers.forEach(function(m){ if(mk.indexOf(m)<0) mk.push(m); }); });
    mk = mk.slice(0,6);

    // recommended package
    var pkgs = [];
    matched.forEach(function(l){ if(pkgs.indexOf(l.pkg)<0) pkgs.push(l.pkg); });
    var recName;
    if(allSelected){ recName = "Все объекты — 35 экранов"; }
    else if(pkgs.length===1){ var p=byPkg(pkgs[0]); recName = p ? ("пакет «"+p.name+"»") : null; }
    else { recName = "комбинация локаций под вашу аудиторию"; }

    // ----- Left column: сводка + ценность аудитории -----
    if(sum){
      sum.innerHTML =
        '<div class="aud-summary fade-swap">'+
          '<div class="aud-stats">'+
            '<div class="aud-stat"><b>'+reachLabel+'</b><span>контактов в месяц</span></div>'+
            '<div class="aud-stat"><b>~'+fmt(daily)+'</b><span>контактов в день</span></div>'+
            '<div class="aud-stat"><b>'+matched.length+' / 6</b><span>типов локаций</span></div>'+
            '<div class="aud-stat"><b>от 0,13 ₽</b><span>за контакт</span></div>'+
          '</div>'+
          (mk.length ?
            '<div class="aud-value">'+
              '<div class="aud-group__label">'+svg("sparkle")+'Чем ценна эта аудитория</div>'+
              '<div class="aud-markers">'+mk.map(function(k){
                var m = DM.audMarkers[k]; return '<span class="aud-mark">'+svg(m.icon)+m.label+'</span>';
              }).join("")+'</div>'+
            '</div>' : '')+
        '</div>';
    }

    res.innerHTML =
      '<div class="result__glow"></div>'+
      '<div class="fade-swap">'+
        '<div class="eyebrow" style="margin-bottom:14px">'+(allSelected?"Вся сеть ДМ.МЕДИА":audTitle(g,inc))+'</div>'+
        '<div class="aud-head"><span class="aud-reach">'+reachLabel+'</span></div>'+
        '<div class="aud-sub">контактов в месяц · '+matched.length+' из 6 типов локаций · контакт от 0,13 ₽</div>'+
        '<div class="aud-locs">'+matched.map(function(l){
          return '<div class="aud-loc"><span class="ico">'+svg(l.icon)+'</span>'+
            '<span class="aud-loc__t"><b>'+l.title+'</b><span>'+l.count+'</span></span>'+
            '<span class="aud-loc__r">'+l.reach+'</span></div>';
        }).join("")+'</div>'+
        (recName?'<p class="aud-rec">Рекомендуем: <b>'+recName+'</b></p>':'')+
        '<button class="btn btn-primary btn-arrow js-aud-cta">Получить расчёт по этой аудитории '+svg("arrow",'class="ic"')+'</button>'+
      '</div>';
    bindAudCta(res, descFor(g,inc));
  }

  function byPkg(id){ return DM.packages.filter(function(p){return p.id===id})[0]; }
  function lbl(key,v){ var o=DM.audFilters[key].filter(function(x){return x.v===v})[0]; return o?o.label:""; }
  function audTitle(g,inc){
    var parts=[];
    if(g!=="all") parts.push(lbl("gender",g));
    if(inc!=="all") parts.push(lbl("income",inc).toLowerCase()+" достаток");
    return "Аудитория: "+(parts.join(" · ")||"любая");
  }
  function descFor(g,inc){
    var parts=[];
    if(g!=="all") parts.push("пол/состав — "+lbl("gender",g).toLowerCase());
    if(inc!=="all") parts.push("достаток — "+lbl("income",inc).toLowerCase());
    return parts.length ? ("Интересует аудитория: "+parts.join(", ")+".") : "Интересует охват всей сети — 35 экранов.";
  }
  function bindAudCta(res, text){
    var btn = res.querySelector(".js-aud-cta");
    if(btn) btn.addEventListener("click", function(){ prefillAndScroll(text); });
  }

  function prefillAndScroll(text){
    if(DM.openLead){ DM.openLead(text || ""); return; }
    var ta = el("f-niche");
    if(ta && text){ ta.value = text; }
    var form = el("lead");
    if(form){
      var y = form.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top:y, behavior:"smooth" });
      setTimeout(function(){ var nm = el("f-name"); if(nm) nm.focus({preventScroll:true}); }, 600);
    }
  }

  /* ---------- Контакты в разметке ---------- */
  function fillContacts(){
    var k = DM.contacts;
    document.querySelectorAll("[data-c]").forEach(function(node){
      var key = node.getAttribute("data-c");
      if(key==="phoneText"){ node.textContent = k.phoneText; }
      else if(node.tagName==="A"){ node.setAttribute("href", key==="email" ? ("mailto:"+k.email) : k[key]); }
      else { node.textContent = k[key]; }
    });
    // messenger buttons content
    var msgs = [
      {cls:"msg-tg", href:k.telegram, icon:"send", label:"Telegram"},
      {cls:"msg-wa", href:k.whatsapp, icon:"whatsapp", label:"WhatsApp"},
      {cls:"msg-max",href:k.max, icon:"mark", label:"MAX"},
      {cls:"msg-call",href:k.phone, icon:"phone", label:"Позвонить"}
    ];
    document.querySelectorAll("[data-msgrow]").forEach(function(row){
      row.innerHTML = msgs.map(function(m){
        return '<a class="msg-btn '+m.cls+'" href="'+m.href+'" target="_blank" rel="noopener">'+
          '<span class="ico">'+svg(m.icon)+'</span>'+m.label+'</a>';
      }).join("");
    });
    // fab
    var fab = el("fab");
    if(fab){ fab.innerHTML =
      '<a class="f-tg" href="'+k.telegram+'" target="_blank" rel="noopener" aria-label="Telegram">'+svg("send")+'</a>'+
      '<a class="f-wa" href="'+k.whatsapp+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+svg("whatsapp")+'</a>';
    }
  }

  /* ---------- Header scroll ---------- */
  function initHeader(){
    var h = el("header"); if(!h) return;
    var on = function(){ h.classList.toggle("scrolled", window.pageYOffset > 12); };
    on(); window.addEventListener("scroll", on, {passive:true});
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav(){
    var nav = el("mnav"), open = el("burger"), close = el("mnav-close");
    if(!nav) return;
    function set(o){ nav.classList.toggle("open", o); document.body.style.overflow = o?"hidden":""; }
    if(open) open.addEventListener("click", function(){ set(true); });
    if(close) close.addEventListener("click", function(){ set(false); });
    nav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ set(false); }); });
  }

  /* ---------- Reveal ---------- */
  function initReveal(){
    var els = document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window)){ els.forEach(function(e){e.classList.add("in")}); return; }
    var io = new IntersectionObserver(function(ents){
      ents.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold:0.12, rootMargin:"0px 0px -8% 0px" });
    els.forEach(function(e){ io.observe(e); });
  }

  /* ---------- Лиды: отправка (Telegram + email) ---------- */
  function leadSend(data){
    var botToken = "8900477372:AAHPCUGhWdCKIHh4JpDwgrv1XOrCB3fKG-E";
    var chatId = "311913112";
    var msg = "📩 <b>Новая заявка с сайта</b>\n\n" +
      "👤 <b>Имя:</b> " + data.name + "\n" +
      "📞 <b>Телефон:</b> " + data.phone + "\n" +
      "📝 <b>Сфера:</b> " + (data.about || "не указано") + "\n" +
      "📍 <b>Источник:</b> " + (data.source || "сайт") + "\n" +
      "🕐 <b>Время:</b> " + new Date(data.ts).toLocaleString("ru-RU");
    fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: msg, parse_mode: "HTML" })
    }).catch(function(e){ try{ console.error("Telegram error:", e); }catch(_){} });
    // Email (отправка требует backend — пока логируем для подключения сервиса)
    try{ console.log("LEAD → email dm.media.izh@gmail.com", data); }catch(_){}
  }

  function formatPhoneField(phone){
    phone.addEventListener("input", function(){
      var d = phone.value.replace(/\D/g,"");
      if(d[0]==="8") d = "7"+d.slice(1);
      if(d[0]!=="7" && d.length) d = "7"+d;
      d = d.slice(0,11);
      var out = "";
      if(d.length){ out="+7"; if(d.length>1)out+=" "+d.slice(1,4); if(d.length>=5)out+=" "+d.slice(4,7); if(d.length>=8)out+="-"+d.slice(7,9); if(d.length>=10)out+="-"+d.slice(9,11); }
      phone.value = out;
    });
  }

  /* ---------- Формы заявок (нижняя + всплывающая) ---------- */
  function wireLeadForm(form, source){
    if(!form) return;
    var name = form.querySelector('input[autocomplete="name"]');
    var phone = form.querySelector('input[type="tel"]');
    var consent = form.querySelector('.consent input[type="checkbox"]');
    var niche = form.querySelector('textarea');
    if(!name || !phone || !consent) return;

    formatPhoneField(phone);
    function setErr(field, on){ field.closest(".field").classList.toggle("err", on); }

    form.addEventListener("submit", function(e){
      e.preventDefault();
      var ok = true;
      if(!name.value.trim()){ setErr(name,true); ok=false; } else setErr(name,false);
      var digits = phone.value.replace(/\D/g,"");
      if(digits.length<11){ setErr(phone,true); ok=false; } else setErr(phone,false);
      if(!consent.checked){ consent.closest(".consent").style.color="#e0566b"; ok=false; } else consent.closest(".consent").style.color="";
      if(!ok) return;
      leadSend({
        name: name.value.trim(),
        phone: phone.value.trim(),
        about: niche ? niche.value : "",
        source: source || "сайт DM.MEDIA",
        ts: new Date().toISOString()
      });
      form.classList.add("done");
    });
  }

  function initForm(){
    wireLeadForm(el("lead"), "сайт DM.MEDIA · нижняя форма");
    wireLeadForm(el("modal-lead"), "сайт DM.MEDIA · всплывающая форма");
  }

  /* ---------- Модальное окно заявки ---------- */
  var modalLastFocus = null;
  function openLeadModal(prefill){
    var m = el("lead-modal"); if(!m) return;
    var form = el("modal-lead");
    if(form){
      form.classList.remove("done");
      var ta = form.querySelector('textarea');
      if(ta){ ta.value = prefill || ""; }
    }
    modalLastFocus = document.activeElement;
    m.classList.add("open");
    m.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    setTimeout(function(){ var f = el("m-name"); if(f) f.focus({preventScroll:true}); }, 90);
  }
  function closeLeadModal(){
    var m = el("lead-modal"); if(!m) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if(modalLastFocus && modalLastFocus.focus){ modalLastFocus.focus({preventScroll:true}); }
  }
  function initLeadModal(){
    var m = el("lead-modal"); if(!m) return;
    document.querySelectorAll(".js-lead-open").forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.preventDefault();
        openLeadModal("");
      });
    });
    m.querySelectorAll("[data-modal-close]").forEach(function(c){
      c.addEventListener("click", closeLeadModal);
    });
    document.addEventListener("keydown", function(e){
      if(e.key==="Escape" && m.classList.contains("open")) closeLeadModal();
    });
    DM.openLead = openLeadModal;
  }

  /* ---------- Location Carousel ---------- */
  function initCarousel(){
    var carousel = document.getElementById("locCarousel");
    if(!carousel) return;
    
    var slides = carousel.querySelectorAll(".carousel__slide");
    var dotsContainer = document.getElementById("carouselDots");
    var prevBtn = carousel.querySelector(".carousel__btn--prev");
    var nextBtn = carousel.querySelector(".carousel__btn--next");
    
    if(slides.length === 0) return;
    
    var currentIndex = 0;
    
    // Создание точек
    slides.forEach(function(_, i){
      var dot = document.createElement("button");
      dot.className = "carousel__dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Слайд " + (i + 1));
      dot.addEventListener("click", function(){ goToSlide(i); });
      dotsContainer.appendChild(dot);
    });
    
    var dots = carousel.querySelectorAll(".carousel__dot");
    
    function goToSlide(index){
      // Убираем активный класс со всех
      slides.forEach(function(s){ s.classList.remove("active"); });
      dots.forEach(function(d){ d.classList.remove("active"); });
      
      // Добавляем активный класс
      currentIndex = index;
      slides[currentIndex].classList.add("active");
      dots[currentIndex].classList.add("active");
      
      // Сохраняем в localStorage для восстановления при перезагрузке
      try{ localStorage.setItem("carouselIndex", currentIndex); }catch(_){}
    }
    
    function nextSlide(){
      goToSlide((currentIndex + 1) % slides.length);
    }
    
    function prevSlide(){
      goToSlide((currentIndex - 1 + slides.length) % slides.length);
    }
    
    // События кнопок
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
    
    // Автопрокрутка каждые 6 секунд
    setInterval(nextSlide, 6000);
    
    // Восстановление позиции из localStorage
    try{
      var saved = parseInt(localStorage.getItem("carouselIndex"), 10);
      if(!isNaN(saved) && saved >= 0 && saved < slides.length){
        goToSlide(saved);
      } else {
        slides[0].classList.add("active");
      }
    }catch(_){
      slides[0].classList.add("active");
    }
  }

  /* ---------- Back to top ---------- */
  function initTopButton(){
    var b = el("totop"); if(!b) return;
    var on = function(){ b.classList.toggle("show", window.pageYOffset > 700); };
    on(); window.addEventListener("scroll", on, {passive:true});
    b.addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); });
  }

  /* ---------- Init all ---------- */
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", function(){
      initCarousel();
      initTopButton();
    });
  } else {
    initCarousel();
    initTopButton();
  }

})();
