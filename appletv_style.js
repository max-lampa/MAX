// Apple TV Style for Lampa — свой плагин (ES5, совместим со старыми ТВ)
(function () {
  'use strict';
  if (window.atv_style_loaded) return;
  window.atv_style_loaded = true;

  var LANG = 'ru';
  var PROVIDERS = [
    { name: 'NETFLIX',      cls: 'p-netflix', net: 213,  prov: 8 },
    { name: 'prime video',  cls: 'p-prime',   net: 1024, prov: 9 },
    { name: 'Disney+',      cls: 'p-disney',  net: 2739, prov: 337 },
    { name: 'HBO max',      cls: 'p-hbo',     net: 49,   prov: 384 },
    { name: 'hulu',         cls: 'p-hulu',    net: 453,  prov: 15 },
    { name: 'Paramount+',   cls: 'p-para',    net: 4330, prov: 531 }
  ];

  /* ---------------------------------------------------------- CSS */
  var css = '\
body{background:#0b0b0d !important}\
.menu{display:none !important}\
.head{position:fixed;top:0;left:0;right:0;z-index:50;display:flex !important;align-items:center;justify-content:space-between;padding:1.1em 2.4em !important;background:linear-gradient(#000a,transparent) !important;height:auto !important}\
.head > *:not(.atv-logo):not(.atv-nav):not(.atv-right){display:none !important}\
.atv-logo{width:3em;height:3em;border-radius:.7em;background:#111;display:flex;align-items:center;justify-content:center;font-size:.8em;font-weight:700;color:#fff;border:1px solid #fff2}\
.atv-nav,.atv-right{display:flex;align-items:center;gap:.3em;padding:.35em .6em;border-radius:2em;background:rgba(30,30,34,.72);border:1px solid #ffffff1f;backdrop-filter:blur(18px)}\
.atv-nav .atv-i{padding:.55em 1em;border-radius:2em;font-weight:600;font-size:1.05em;color:#fff;white-space:nowrap}\
.atv-nav .atv-i.focus,.atv-right .atv-i.focus{background:#fff;color:#000}\
.atv-right .atv-i{padding:.5em .9em;border-radius:2em;font-weight:700;color:#fff}\
.atv-i svg{width:1.1em;height:1.1em;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:2}\
\
.atv-hero{position:relative;height:34em;margin:-0em 0 1.5em;border-radius:0;overflow:hidden;background:#000}\
.atv-hero__bg{position:absolute;inset:0;background-size:cover;background-position:center 20%;transition:opacity .8s}\
.atv-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000c 0%,transparent 60%),linear-gradient(0deg,#0b0b0d 0%,transparent 45%)}\
.atv-hero__body{position:absolute;left:3.5em;bottom:4.2em;z-index:2;max-width:34em}\
.atv-hero__logo{max-width:20em;max-height:7em;margin-bottom:1em;display:block}\
.atv-hero__title{font-size:3em;font-weight:700;letter-spacing:.04em;margin-bottom:.4em;color:#e8c98a;text-transform:uppercase}\
.atv-hero__meta{font-size:.95em;opacity:.8;margin-bottom:.7em}\
.atv-hero__meta b{color:#f5c518}\
.atv-hero__text{font-size:1.1em;line-height:1.45;opacity:.9;margin-bottom:1.3em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\
.atv-btns{display:flex;gap:.8em;align-items:center}\
.atv-btn{padding:.8em 2em;border-radius:2em;background:rgba(40,40,44,.8);border:1px solid #fff2;font-weight:700;color:#fff;backdrop-filter:blur(10px)}\
.atv-btn.main{background:#fff;color:#000;padding:.8em 2.4em}\
.atv-btn.focus{background:#fff;color:#000;transform:scale(1.05)}\
.atv-dots{position:absolute;right:3.5em;bottom:4.5em;z-index:2;display:flex;gap:.5em;align-items:center}\
.atv-dots i{width:2.2em;height:.25em;border-radius:1em;background:#fff4}\
.atv-dots i.on{width:4em;background:#fff}\
\
.atv-prov{margin:0 3.5em 1.5em;padding:1em 1.2em;border-radius:1.4em;background:rgba(30,30,34,.6);border:1px solid #ffffff1a;display:flex;gap:1em;overflow:hidden}\
.atv-prov .atv-p{flex:0 0 14.5em;height:6.4em;border-radius:1em;background:#26262a;display:flex;align-items:center;justify-content:center;font-size:1.9em;font-weight:800;color:#fff}\
.atv-prov .atv-p.focus{background:#3a3a40;box-shadow:0 0 0 .15em #fff}\
.p-netflix{color:#e50914 !important;letter-spacing:.04em}\
.p-prime{font-size:1.5em !important}.p-disney{font-style:italic;font-weight:600 !important}\
.p-hbo{letter-spacing:-.02em}.p-hulu{color:#1ce783 !important;font-size:2.4em !important}\
.p-para{font-style:italic;font-weight:600 !important;font-size:1.6em !important}\
\
.card{border-radius:1em !important}.card__view{border-radius:1em !important;overflow:hidden}\
.card.focus .card__view:after,.card.hover .card__view:after{border-radius:1em !important;border-color:#fff !important}\
\
.atv-info{position:absolute;right:3.5em;bottom:3em;width:25em;padding:1.2em 1.5em;border-radius:1.6em;background:rgba(18,18,22,.78);border:1px solid #ffffff22;backdrop-filter:blur(22px);z-index:5;font-size:.95em}\
.atv-info div{display:flex;justify-content:space-between;gap:1.5em;padding:.8em 0;border-bottom:1px solid #ffffff14}\
.atv-info div:last-child{border:0}.atv-info span{opacity:.55}.atv-info b{font-weight:500;text-align:right}\
.full-start-new__buttons .full-start__button,.full-start__button{border-radius:2em !important}\
.full-start-new__buttons .full-start__button.focus,.full-start__button.focus{background:#fff !important;color:#000 !important}\
.activity__body{padding-top:5.6em}\
';
  $('<style id="atv-style">').text(css).appendTo('head');

  /* -------------------------------------------------------- helpers */
  function go(obj) { Lampa.Activity.push(obj); }
  function home() { go({ url: '', title: 'Главная', component: 'main', source: 'tmdb', page: 1 }); }
  function icon(path) { return '<svg viewBox="0 0 24 24">' + path + '</svg>'; }
  function api(path) {
    return Lampa.TMDB.api(path + (path.indexOf('?') > -1 ? '&' : '?') + 'language=' + LANG + '&api_key=' + Lampa.TMDB.key());
  }
  function get(url, ok) {
    var r = new Lampa.Reguest();
    r.silent(url, ok, function () {});
  }
  function img(p, size) { return Lampa.TMDB.image('t/p/' + (size || 'original') + p); }

  /* ------------------------------------------------------ top nav */
  function buildNav() {
    var head = $('.head');
    if (!head.length || head.find('.atv-nav').length) return;

    var logo = $('<div class="atv-logo">Lampa</div>');
    var nav = $('<div class="atv-nav"></div>');
    var items = [
      { html: icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), fn: function () { Lampa.Search.open(); } },
      { html: 'Главная',    fn: home },
      { html: 'Фильмы',     fn: function () { go({ url: 'movie', title: 'Фильмы', component: 'category', source: 'tmdb', page: 1 }); } },
      { html: 'Мультфильмы', fn: function () { go({ url: 'discover/movie?with_genres=16', title: 'Мультфильмы', component: 'category_full', source: 'tmdb', page: 1 }); } },
      { html: 'Сериалы',    fn: function () { go({ url: 'tv', title: 'Сериалы', component: 'category', source: 'tmdb', page: 1 }); } },
      { html: icon('<path d="M6 3h12v18l-6-4-6 4z"/>'), fn: function () { go({ url: '', title: 'Закладки', component: 'bookmarks', page: 1 }); } }
    ];
    items.forEach(function (it) {
      var el = $('<div class="atv-i selector">' + it.html + '</div>');
      el.on('hover:enter', it.fn);
      nav.append(el);
    });

    var right = $('<div class="atv-right"></div>');
    var clock = $('<div class="atv-i" style="font-size:1.05em"></div>');
    var prof = $('<div class="atv-i selector">' + icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>') + '</div>');
    prof.on('hover:enter', function () { Lampa.Settings.open(); });
    right.append(clock).append(prof);

    function tick() {
      var d = new Date();
      clock.text(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2));
    }
    tick(); setInterval(tick, 20000);

    head.append(logo).append(nav).append(right);
  }

  /* --------------------------------------------------------- hero */
  function buildHero(host) {
    if (host.find('.atv-hero').length) return;
    var hero = $('<div class="atv-hero"><div class="atv-hero__bg"></div><div class="atv-hero__body"></div><div class="atv-dots"></div></div>');
    var prov = $('<div class="atv-prov"></div>');
    PROVIDERS.forEach(function (p) {
      var el = $('<div class="atv-p selector ' + p.cls + '">' + p.name + '</div>');
      el.on('hover:enter', function () {
        go({
          url: 'discover/tv?with_networks=' + p.net,
          title: p.name, component: 'category_full', source: 'tmdb', page: 1
        });
      });
      prov.append(el);
    });
    host.prepend(prov).prepend(hero);

    get(api('trending/all/week'), function (data) {
      var list = (data.results || []).filter(function (x) { return x.backdrop_path; }).slice(0, 5);
      if (!list.length) return;
      var idx = 0, paused = false, timer;
      var dots = hero.find('.atv-dots');
      var pauseBtn = $('<span style="margin-right:.8em;font-weight:700">II</span>');
      dots.append(pauseBtn);
      list.forEach(function () { dots.append('<i></i>'); });

      function show(i) {
        var m = list[i], isTv = m.media_type === 'tv' || !!m.name;
        var title = m.title || m.name;
        var year = ((m.release_date || m.first_air_date || '') + '').slice(0, 4);
        hero.find('.atv-hero__bg').css('background-image', 'url(' + img(m.backdrop_path) + ')');
        dots.find('i').removeClass('on').eq(i).addClass('on');

        var body = hero.find('.atv-hero__body').empty();
        var logoWrap = $('<div></div>');
        logoWrap.append('<div class="atv-hero__title">' + title + '</div>');
        body.append(logoWrap);
        body.append('<div class="atv-hero__meta"><b>★ ' + (m.vote_average || 0).toFixed(1) + '</b> &nbsp;·&nbsp; ' + year + ' &nbsp;·&nbsp; 4K</div>');
        body.append('<div class="atv-hero__text">' + (m.overview || '') + '</div>');

        var btns = $('<div class="atv-btns"></div>');
        var watch = $('<div class="atv-btn main selector">▶ &nbsp;СМОТРЕТЬ</div>');
        var more = $('<div class="atv-btn selector">+ &nbsp;|&nbsp; ⓘ</div>');
        function open() {
          go({ url: '', component: 'full', id: m.id, method: isTv ? 'tv' : 'movie', card: m, source: 'tmdb' });
        }
        watch.on('hover:enter', open);
        more.on('hover:enter', open);
        btns.append(watch).append(more);
        body.append(btns);

        // логотип названия
        get(api((isTv ? 'tv/' : 'movie/') + m.id + '/images?include_image_language=ru,en,null'), function (im) {
          var lg = (im.logos || [])[0];
          if (lg && idx === i) logoWrap.html('<img class="atv-hero__logo" src="' + img(lg.file_path, 'w500') + '">');
        });
      }
      function next() { if (!paused) { idx = (idx + 1) % list.length; show(idx); } }
      pauseBtn.on('click', function () { paused = !paused; pauseBtn.text(paused ? '▶' : 'II'); });
      show(0);
      timer = setInterval(function () {
        if (!document.body.contains(hero[0])) { clearInterval(timer); return; }
        next();
      }, 8000);
    });
  }

  /* ---------------------------------------------- full card info */
  function buildInfo(e) {
    try {
      var movie = e.data.movie, root = e.object.activity.render();
      if (root.find('.atv-info').length) return;
      var genres = (movie.genres || []).map(function (g) { return g.name; }).join(', ');
      var cast = ((e.data.persons && e.data.persons.cast) || []).slice(0, 4).map(function (c) { return c.name; }).join(', ');
      var date = movie.release_date || movie.first_air_date || '';
      var rows = [
        ['Тип', movie.name ? 'Сериал' : 'Фильм'],
        ['Выпущено', date],
        ['Жанры', genres],
        ['Рейтинг', (movie.vote_average || 0).toFixed(1) + ' / 10']
      ];
      if (cast) rows.push(['В ролях', cast]);
      var box = $('<div class="atv-info"></div>');
      rows.forEach(function (r) { box.append('<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'); });
      root.find('.full-start-new, .full-start').first().append(box);
    } catch (err) {}
  }

  /* ----------------------------------------------------- bootstrap */
  function start() {
    buildNav();

    Lampa.Listener.follow('activity', function (e) {
      if (e.type === 'start' && e.component === 'main') {
        setTimeout(function () {
          var host = e.object && e.object.activity ? e.object.activity.render().find('.scroll__body').first() : $();
          if (host.length) buildHero(host);
        }, 400);
      }
    });
    Lampa.Listener.follow('full', function (e) { if (e.type === 'complite') buildInfo(e); });
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') start(); });
})();
