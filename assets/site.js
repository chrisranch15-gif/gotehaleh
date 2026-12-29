// Shared Navigation, Theme Toggle, Live Utility Bar, and Ask Chris Modal for gotehaleh.com
(function () {
  const DATA = window.GOTEHALEH_DATA || {};
  const AGENT = DATA.agent || {
    name: 'Chris Ranch',
    team: 'The Ranch Real Estate Group',
    brokerage: 'Keller Williams Realty Puget Sound',
    phoneDisplay: '(253) 335-5630',
    phoneHref: 'tel:+12533355630',
    smsHref: 'sms:+12533355630',
    email: 'chrisranch@kw.com'
  };

  function getActiveRoute() {
    const p = (location.pathname || '/').replace(/\/index\.html$/, '/');
    if (p.startsWith('/map')) return 'map';
    if (p.startsWith('/developments')) return 'developments';
    if (p.startsWith('/events')) return 'events';
    if (p.startsWith('/market-update')) return 'market';
    if (p.startsWith('/neighborhoods')) return 'neighborhoods';
    if (p.startsWith('/ownership')) return 'ownership';
    if (p.startsWith('/about')) return 'about';
    return 'today';
  }

  // Theme management (auto / light / dark)
  function applyTheme(mode) {
    const m = mode || localStorage.getItem('gt_theme') || 'auto';
    let effective = m;
    if (m === 'auto') {
      effective = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', effective);
    const btn = document.getElementById('gt-theme-btn');
    if (btn) btn.textContent = m === 'auto' ? 'Theme · Auto' : (m === 'dark' ? 'Theme · Dark' : 'Theme · Light');
  }
  function cycleTheme() {
    const cur = localStorage.getItem('gt_theme') || 'auto';
    const next = cur === 'auto' ? 'light' : (cur === 'light' ? 'dark' : 'auto');
    localStorage.setItem('gt_theme', next);
    applyTheme(next);
  }

  function renderHeaderAndFooter() {
    const route = getActiveRoute();
    const hdrMount = document.getElementById('site-header');
    if (hdrMount) {
      hdrMount.innerHTML = `
        <header class="site-hdr">
          <div class="site-hdr-in">
            <a class="brand-link" href="/">
              <span class="brand-mark" aria-hidden="true">T</span>
              <span>
                <span class="brand-name">Go Tehaleh</span>
                <span class="brand-sub">By ${AGENT.team}</span>
              </span>
            </a>
            <nav class="main-nav" aria-label="Main navigation">
              <a class="nav-a${route === 'today' ? ' active' : ''}" href="/">Today</a>
              <a class="nav-a${route === 'map' ? ' active' : ''}" href="/map/">Explore</a>
              <a class="nav-a${route === 'developments' ? ' active' : ''}" href="/developments/">Developments</a>
              <a class="nav-a${route === 'events' ? ' active' : ''}" href="/events/">Calendar</a>
              <a class="nav-a${route === 'market' ? ' active' : ''}" href="/market-update/">Market</a>
            </nav>
            <div class="hdr-acts">
              <button type="button" class="pill sm" id="gt-theme-btn" title="Switch theme">Theme · Auto</button>
              <button type="button" class="pill sm dark" data-open-ask>Ask Chris</button>
              <button type="button" class="pill sm" id="gt-more-btn" aria-haspopup="dialog">Explore more ▾</button>
            </div>
          </div>
        </header>
        <div class="util-bar" aria-label="Live Tehaleh status">
          <div class="util-bar-in">
            <span class="util-item"><span class="util-dot"></span><strong id="util-weather">Bonney Lake · Loading weather…</strong></span>
            <span class="util-item">Sunset: <strong id="util-sunset">—</strong></span>
            <a class="util-item" href="/developments/#retreat-glacier-pointe">The Retreat: <strong>Opening 2027 →</strong></a>
            <a class="util-item" href="/developments/#rhodes-lake-corridor">Roads: <strong>Rhodes Lake / SR-410 →</strong></a>
            <a class="util-item" href="/map/">Trails &amp; Parks: <strong>40+ mi · 18 parks →</strong></a>
          </div>
        </div>
      `;
    }

    const footMount = document.getElementById('site-footer');
    if (footMount) {
      footMount.innerHTML = `
        <footer class="site-foot">
          <div class="wrap">
            <div class="foot-grid">
              <div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                  <span class="brand-mark" aria-hidden="true">T</span>
                  <div>
                    <div class="brand-name" style="color:var(--ink)">Go Tehaleh</div>
                    <div class="brand-sub">An independent local guide by ${AGENT.team}</div>
                  </div>
                </div>
                <p style="margin:0 0 12px;max-width:340px">Written from firsthand experience living in Tehaleh — honest neighborhood notes, parks, trails, development tracking, and real estate guidance for Bonney Lake (98391).</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <a class="pill sm dark" href="${AGENT.phoneHref}">Call ${AGENT.phoneDisplay}</a>
                  <a class="pill sm" href="${AGENT.smsHref}">Text Chris</a>
                </div>
              </div>
              <div class="foot-col">
                <h4>Explore Tehaleh</h4>
                <a href="/">Today in Tehaleh</a>
                <a href="/map/">Interactive Tehaleh Map</a>
                <a href="/developments/">Development Tracker</a>
                <a href="/events/">Community Calendar</a>
              </div>
              <div class="foot-col">
                <h4>Moving &amp; Ownership</h4>
                <a href="/neighborhoods/">Villages &amp; Micro-Areas</a>
                <a href="/ownership/">Before You Buy (HOA &amp; Schools)</a>
                <a href="/market-update/">Tehaleh Market Update</a>
                <a href="/about/">Meet Chris Ranch &amp; Sources</a>
              </div>
              <div class="foot-col">
                <h4>Work with Chris</h4>
                <a href="/market-update/#home-worth">What’s my Tehaleh home worth?</a>
                <a href="/market-update/#off-market">Off-market Tehaleh search</a>
                <a href="https://ranchpnw.com" target="_blank" rel="noopener">The Ranch Real Estate Group ↗</a>
                <a href="https://myfoxisland.com" target="_blank" rel="noopener">Sister Guide: MyFoxIsland.com ↗</a>
              </div>
            </div>
            <div class="foot-bottom">
              <span><strong>${AGENT.name}</strong> · ${AGENT.team} · ${AGENT.brokerage} · Equal Housing Opportunity.</span>
              <span>Independent local resource — not affiliated with Brookfield Properties or the Tehaleh HOA.</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Shared Explore More Drawer + Ask Chris Modal
    if (!document.getElementById('gt-drawer')) {
      const overlay = document.createElement('div');
      overlay.innerHTML = `
        <div class="drawer-back" id="gt-drawer" aria-hidden="true">
          <div class="drawer-card" role="dialog" aria-modal="true" aria-label="Explore Go Tehaleh">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <div><p class="eb" style="margin:0">Directory</p><h2 style="font-size:26px">Explore Go Tehaleh</h2></div>
              <button type="button" class="pill sm" id="gt-drawer-close">Close</button>
            </div>
            <div class="drawer-cols">
              <div class="drawer-col">
                <h4>Tehaleh Life</h4>
                <a href="/">Today in Tehaleh</a>
                <a href="/map/">Interactive Tehaleh Map</a>
                <a href="/events/">Community Calendar</a>
                <a href="/developments/">Development Tracker</a>
                <a href="/developments/#retreat-glacier-pointe">The Retreat (Opening 2027)</a>
              </div>
              <div class="drawer-col">
                <h4>Moving &amp; Ownership</h4>
                <a href="/neighborhoods/">Villages &amp; Micro-Areas</a>
                <a href="/ownership/">Before You Buy</a>
                <a href="/ownership/#hoa-dues">Master HOA vs. Townhome Dues</a>
                <a href="/ownership/#schools">Sumner-Bonney Lake vs. Orting Schools</a>
                <a href="/ownership/#commute">Commute &amp; Drive Times</a>
              </div>
              <div class="drawer-col">
                <h4>Market &amp; Chris Ranch</h4>
                <a href="/market-update/">Tehaleh Market Update</a>
                <a href="/market-update/#home-worth">What’s my home worth?</a>
                <a href="/market-update/#off-market">Off-market search</a>
                <a href="/about/">Meet Chris Ranch &amp; Sources</a>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-back" id="gt-ask-modal" aria-hidden="true">
          <div class="modal-card" role="dialog" aria-modal="true" aria-label="Ask Chris Ranch">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <div><p class="eb" style="margin:0">Direct to Chris Ranch</p><h2 style="font-size:26px">Ask a Tehaleh question</h2></div>
              <button type="button" class="pill sm" id="gt-ask-close">Close</button>
            </div>
            <p style="margin:0;color:var(--muted);font-size:14.5px">Buying, selling, checking school boundaries, or curious what a specific village or townhome is really worth? Reach Chris directly — no call centers or automated spam.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="pill dark" href="${AGENT.phoneHref}">Call ${AGENT.phoneDisplay}</a>
              <a class="pill gold" href="${AGENT.smsHref}">Text Chris</a>
            </div>
            <form id="gt-ask-form" style="display:grid;gap:10px;padding-top:10px;border-top:1px solid var(--line)">
              <input class="inp" name="topic" placeholder="Topic (e.g., Selling in Discovery Park, Moving to Tehaleh, Retreat updates)">
              <textarea class="inp" name="message" rows="3" required placeholder="What can I help you figure out?"></textarea>
              <button type="submit" class="pill dark">Open Email to Chris (${AGENT.email}) ↗</button>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const themeBtn = document.getElementById('gt-theme-btn');
    if (themeBtn) themeBtn.onclick = cycleTheme;

    const drawer = document.getElementById('gt-drawer');
    const moreBtn = document.getElementById('gt-more-btn');
    const drawerClose = document.getElementById('gt-drawer-close');
    if (moreBtn && drawer) moreBtn.onclick = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); };
    if (drawerClose && drawer) drawerClose.onclick = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); };
    if (drawer) drawer.onclick = (e) => { if (e.target === drawer) { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); } };

    const askModal = document.getElementById('gt-ask-modal');
    const askClose = document.getElementById('gt-ask-close');
    document.querySelectorAll('[data-open-ask]').forEach((b) => {
      b.onclick = () => {
        if (!askModal) return;
        const topic = b.dataset.askTopic || '';
        const tInp = askModal.querySelector('input[name="topic"]');
        if (tInp && topic) tInp.value = topic;
        askModal.classList.add('open');
        askModal.setAttribute('aria-hidden', 'false');
      };
    });
    if (askClose && askModal) askClose.onclick = () => { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); };
    if (askModal) askModal.onclick = (e) => { if (e.target === askModal) { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); } };

    const askForm = document.getElementById('gt-ask-form');
    if (askForm) {
      askForm.onsubmit = (e) => {
        e.preventDefault();
        const topic = (askForm.topic.value || 'Tehaleh question from GoTehaleh.com').trim();
        const msg = (askForm.message.value || '').trim();
        location.href = 'mailto:' + encodeURIComponent(AGENT.email) + '?subject=' + encodeURIComponent('[GoTehaleh] ' + topic) + '&body=' + encodeURIComponent(msg);
      };
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (drawer) { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
        if (askModal) { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); }
      }
    });
  }

  // Live weather & sunset for Tehaleh plateau (47.1437, -122.1804) via free Open-Meteo API
  async function loadLiveConditions() {
    const wEl = document.getElementById('util-weather');
    const sEl = document.getElementById('util-sunset');
    if (!wEl && !sEl) return;
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=47.1437&longitude=-122.1804&current=temperature_2m,weather_code&daily=sunrise,sunset&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles');
      if (!r.ok) throw new Error('weather');
      const j = await r.json();
      const temp = Math.round(Number(j?.current?.temperature_2m));
      const code = Number(j?.current?.weather_code || 0);
      const cond = code <= 1 ? 'Clear (Mountain likely out)' : code <= 3 ? 'Partly cloudy' : code <= 48 ? 'Foggy' : code <= 67 ? 'Rain' : code <= 77 ? 'Snow' : 'Showers';
      if (wEl && Number.isFinite(temp)) wEl.textContent = `Tehaleh ${temp}°F · ${cond}`;
      const rawSunset = j?.daily?.sunset?.[0];
      if (sEl && rawSunset) {
        const dt = new Date(rawSunset);
        if (!Number.isNaN(dt.getTime())) {
          sEl.textContent = dt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        }
      }
    } catch {
      if (wEl) wEl.textContent = 'Tehaleh · Bonney Lake, WA 98391';
      if (sEl) sEl.textContent = 'Pacific Time';
    }
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded', function () {
    renderHeaderAndFooter();
    applyTheme();
    loadLiveConditions();
  });
})();
