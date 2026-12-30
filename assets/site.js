// Shared Navigation, Theme Toggle, Live Utility Bar, Persistent Unlisted CTA Band, and Office-Connected Ask Chris Modal for gotehaleh.com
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
  const OFFICE_LEAD_API = 'https://office.ranchpnw.com/api/public/guides/tehaleh/lead';
  const OFFICE_TELEMETRY_API = 'https://office.ranchpnw.com/api/public/telemetry';
  const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=13168785543785810551';
  const ZILLOW_URL = 'https://www.zillow.com/profile/chrisranch';

  function trackEvent(eventType, eventLabel) {
    try {
      const sp = new URLSearchParams(location.search);
      const payload = JSON.stringify({
        site_host: location.hostname || 'gotehaleh.com',
        path: (location.pathname || '/').replace(/\/index\.html$/, '/'),
        event_type: eventType || 'pageview',
        event_label: String(eventLabel || '').slice(0, 120),
        referrer: document.referrer || '',
        utm_source: sp.get('utm_source') || '',
        utm_medium: sp.get('utm_medium') || '',
        utm_campaign: sp.get('utm_campaign') || ''
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(OFFICE_TELEMETRY_API, new Blob([payload], { type: 'text/plain' }));
      } else {
        fetch(OFFICE_TELEMETRY_API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: payload, keepalive: true }).catch(() => {});
      }
    } catch {}
  }
  window.GOTEHALEH_TRACK = trackEvent;

  async function submitTehalehLead({ name, email, phone, intent, message, website = '', source = '' }) {
    const res = await fetch(OFFICE_LEAD_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: String(name || '').trim(),
        email: String(email || '').trim(),
        phone: String(phone || '').trim(),
        intent: String(intent || 'Tehaleh Inquiry').trim(),
        message: String(message || '').trim(),
        website: String(website || ''),
        source: source || ('gotehaleh.com' + (location.pathname || '/'))
      })
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.ok) throw new Error(j.error || 'Could not send right now.');
    trackEvent('lead_submit', intent || 'Tehaleh Inquiry');
    return j;
  }
  window.GOTEHALEH_SUBMIT_LEAD = submitTehalehLead;

  function getActiveRoute() {
    const p = (location.pathname || '/').replace(/\/index\.html$/, '/');
    if (p.startsWith('/map')) return 'map';
    if (p.startsWith('/developments')) return 'developments';
    if (p.startsWith('/unlisted')) return 'unlisted';
    if (p.startsWith('/events')) return 'events';
    if (p.startsWith('/market-update')) return 'market';
    if (p.startsWith('/neighborhoods')) return 'neighborhoods';
    if (p.startsWith('/ownership')) return 'ownership';
    if (p.startsWith('/guides')) return 'guides';
    if (p.startsWith('/about')) return 'about';
    return 'today';
  }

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
              <a class="nav-a${route === 'unlisted' ? ' active' : ''}" href="/unlisted/">Unlisted</a>
              <a class="nav-a${route === 'market' ? ' active' : ''}" href="/market-update/">Market</a>
            </nav>
            <div class="hdr-acts">
              <button type="button" class="pill sm" id="gt-theme-btn" title="Switch theme">Theme · Auto</button>
              <button type="button" class="pill sm dark" data-open-ask data-ask-intent="Unlisted / Before-Market Access">Ask Chris</button>
              <button type="button" class="pill sm" id="gt-more-btn" aria-haspopup="dialog">Explore more ▾</button>
            </div>
          </div>
        </header>
        <div class="util-bar" aria-label="Live Tehaleh status">
          <div class="util-bar-in">
            <span class="util-item"><span class="util-dot"></span><strong id="util-weather">Bonney Lake · Loading weather…</strong></span>
            <span class="util-item">Sunset: <strong id="util-sunset">—</strong></span>
            <a class="util-item" href="/unlisted/">Unlisted Vault: <strong>Before-market Tehaleh access →</strong></a>
            <a class="util-item" href="/developments/#retreat-glacier-pointe">The Retreat: <strong>Opening 2027 →</strong></a>
            <a class="util-item" href="/map/">Trails &amp; Parks: <strong>40+ mi · 18 parks →</strong></a>
          </div>
        </div>
      `;
    }

    const footMount = document.getElementById('site-footer');
    if (footMount) {
      const unlistedCtaBand = route === 'unlisted'
        ? ''
        : `
        <section class="band" style="padding:36px 0">
          <div class="wrap">
            <div style="background:#16191B;color:#F7F5F1;border-radius:22px;padding:clamp(26px,4vw,42px);display:grid;gap:22px;border:1px solid rgba(255,255,255,.1)">
              <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:18px;flex-wrap:wrap">
                <div style="max-width:640px">
                  <p class="eb" style="color:#C9A877;margin:0">Unlisted &amp; Before-Market Access · ${AGENT.team}</p>
                  <h2 style="margin:8px 0 8px;color:#fff;font-size:clamp(24px,3.2vw,36px)">Regional brokerage reach. Boutique accountability.</h2>
                  <p style="margin:0;font-size:15px;color:#CFC9C0;line-height:1.6">Backed by 9+ family-owned Puget Sound offices (600+ agents) and 5.0 ★ across 85+ Google Reviews. Get early access to unlisted &amp; coming-soon Tehaleh homes, or request a private, data-backed market analysis directly from Chris Ranch.</p>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap">
                  <button type="button" class="pill gold" data-open-ask data-ask-intent="Unlisted / Before-Market Access" data-ask-topic="Unlisted Tehaleh Homes">Request Unlisted Access →</button>
                  <button type="button" class="pill" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.26)" data-open-ask data-ask-intent="Private Tehaleh Market Analysis" data-ask-topic="Tehaleh Home Valuation">What’s My Home Worth?</button>
                  <a class="pill" style="background:transparent;color:#E7D7BF;border-color:rgba(231,215,191,.35)" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">5.0 ★ · 85+ Google Reviews ↗</a>
                </div>
              </div>
            </div>
          </div>
        </section>`;

      footMount.innerHTML = `
        ${unlistedCtaBand}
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
                <p style="margin:0 0 12px;max-width:340px">Written from firsthand experience living in Tehaleh — honest neighborhood notes, parks, trails, development tracking, unlisted access, and real estate guidance for Bonney Lake (98391).</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <a class="pill sm dark" href="${AGENT.phoneHref}">Call ${AGENT.phoneDisplay}</a>
                  <a class="pill sm" href="${AGENT.smsHref}">Text Chris</a>
                  <a class="pill sm" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Google Reviews ↗</a>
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
                <a href="/unlisted/">Unlisted &amp; Before-Market Access</a>
                <a href="/ownership/">Before You Buy (HOA &amp; Schools)</a>
                <a href="/guides/tehaleh-vs-lake-tapps-vs-bonney-lake/">Tehaleh vs. Lake Tapps vs. Bonney Lake</a>
                <a href="/guides/trilogy-at-tehaleh-55-plus/">Trilogy at Tehaleh (55+) Guide</a>
                <a href="/guides/selling-a-home-in-tehaleh/">Selling: Resale vs. New Construction</a>
              </div>
              <div class="foot-col">
                <h4>Work with Chris</h4>
                <a href="/unlisted/#quiet-sale">Explore a quiet / off-market sale</a>
                <a href="/about/">Meet Chris Ranch &amp; Sources</a>
                <a href="${ZILLOW_URL}" target="_blank" rel="noopener">Zillow Profile ↗</a>
                <a href="https://ranchpnw.com" target="_blank" rel="noopener">The Ranch Real Estate Group ↗</a>
                <a href="https://myfoxisland.com" target="_blank" rel="noopener">Sister Guide: MyFoxIsland.com ↗</a>
              </div>
            </div>
            <div class="foot-bottom">
              <span><strong>${AGENT.name}</strong> · ${AGENT.team} · ${AGENT.brokerage} · 9+ Family-Owned Puget Sound Locations · Equal Housing Opportunity.</span>
              <span>Independent local resource — not affiliated with Brookfield Properties or the Tehaleh HOA.</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('gt-drawer')) {
      const overlay = document.createElement('div');
      overlay.innerHTML = `
        <div class="drawer-back" id="gt-drawer" aria-hidden="true">
          <div class="drawer-card" role="dialog" aria-modal="true" aria-label="Explore Go Tehaleh">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
              <strong style="font-size:15px">Explore Go Tehaleh</strong>
              <button type="button" class="pill sm" id="gt-drawer-close">Close</button>
            </div>
            <div class="drawer-links">
              <a href="/"><strong>Today in Tehaleh</strong><span>Live weather, villages, price guide</span></a>
              <a href="/unlisted/"><strong>Unlisted &amp; Before-Market Access</strong><span>Off-market buyer alerts &amp; quiet sales</span></a>
              <a href="/map/"><strong>Interactive Map</strong><span>15 parks, trails, dog parks &amp; schools</span></a>
              <a href="/developments/"><strong>Development Tracker</strong><span>The Retreat 2027, new middle school, roads</span></a>
              <a href="/neighborhoods/"><strong>Villages &amp; Micro-Areas</strong><span>Discovery Park, Glacier Pointe, Trilogy 55+</span></a>
              <a href="/ownership/"><strong>Before You Buy</strong><span>Master + sub-HOA dues table, schools, commute</span></a>
              <a href="/guides/tehaleh-vs-lake-tapps-vs-bonney-lake/"><strong>Tehaleh vs. Lake Tapps vs. Bonney Lake</strong><span>Side-by-side lifestyle, lots &amp; prices</span></a>
              <a href="/guides/trilogy-at-tehaleh-55-plus/"><strong>Trilogy at Tehaleh (55+)</strong><span>Seven Summits Lodge, HOA fees, pros &amp; cons</span></a>
              <a href="/guides/selling-a-home-in-tehaleh/"><strong>Selling in Tehaleh</strong><span>Resale vs. new-construction builders playbook</span></a>
              <a href="/market-update/"><strong>Tehaleh Market Update</strong><span>Buying &amp; selling strategy by price band</span></a>
              <a href="/events/"><strong>Community Calendar</strong><span>Post &amp; Pour, concerts, seasonal events</span></a>
              <a href="/about/"><strong>Meet Chris Ranch &amp; Sources</strong><span>5.0 ★ · 85+ Google Reviews · (253) 335-5630</span></a>
            </div>
          </div>
        </div>
        <div class="modal-back" id="gt-ask-modal" aria-hidden="true">
          <div class="modal-card" role="dialog" aria-modal="true" aria-label="Message Chris Ranch">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div>
                <div class="eb" style="margin:0">Direct to Chris Ranch · 5.0 ★ (84+ Reviews)</div>
                <strong style="font-size:18px;font-family:var(--serif)">Get straight Tehaleh answers or Unlisted access.</strong>
              </div>
              <button type="button" class="pill sm" id="gt-ask-close">Close</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="pill dark" href="${AGENT.phoneHref}">Call ${AGENT.phoneDisplay}</a>
              <a class="pill gold" href="${AGENT.smsHref}">Text Chris</a>
            </div>
            <form id="gt-ask-form" style="display:grid;gap:9px;padding-top:10px;border-top:1px solid var(--line)">
              <input type="text" name="website" autocomplete="off" tabindex="-1" style="position:absolute;left:-9999px;width:1px;height:1px" aria-hidden="true">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input class="inp" name="name" required placeholder="Your name">
                <input class="inp" name="phone" type="tel" placeholder="Phone / text">
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input class="inp" name="email" type="email" required placeholder="Email address">
                <select class="inp" name="intent" id="gt-ask-intent">
                  <option value="Unlisted / Before-Market Access">Unlisted &amp; Coming Soon Homes</option>
                  <option value="Private / Off-Market Sale">Sell Quietly Off-Market</option>
                  <option value="Private Tehaleh Market Analysis">What’s My Tehaleh Home Worth?</option>
                  <option value="Relocation & Buying in Tehaleh">Buying / Moving to Tehaleh</option>
                  <option value="Tehaleh Question">HOA, Schools, or Local Question</option>
                </select>
              </div>
              <textarea class="inp" name="message" rows="3" required placeholder="Tell Chris what you’re looking for (village, budget, timeline, or address)…"></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <span id="gt-ask-status" role="status" style="font-size:12.5px;color:var(--brass)">Goes straight to Chris — never shared or sold.</span>
                <button type="submit" class="pill dark" id="gt-ask-btn">Send Directly to Chris →</button>
              </div>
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
        const intent = b.dataset.askIntent || '';
        const topic = b.dataset.askTopic || '';
        const iSel = document.getElementById('gt-ask-intent');
        if (iSel && intent) {
          const match = [...iSel.options].find((o) => o.value === intent);
          if (match) iSel.value = intent;
        }
        const mTa = askModal.querySelector('textarea[name="message"]');
        if (mTa && topic && !mTa.value) mTa.placeholder = 'Tell Chris about: ' + topic + '…';
        askModal.classList.add('open');
        askModal.setAttribute('aria-hidden', 'false');
      };
    });
    if (askClose && askModal) askClose.onclick = () => { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); };
    if (askModal) askModal.onclick = (e) => { if (e.target === askModal) { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); } };

    const askForm = document.getElementById('gt-ask-form');
    if (askForm) {
      askForm.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById('gt-ask-btn');
        const st = document.getElementById('gt-ask-status');
        const payload = {
          name: (askForm.name?.value || '').trim(),
          email: (askForm.email?.value || '').trim(),
          phone: (askForm.phone?.value || '').trim(),
          intent: (askForm.intent?.value || 'Tehaleh Inquiry').trim(),
          message: (askForm.message?.value || '').trim(),
          website: askForm.website ? askForm.website.value : ''
        };
        if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
        if (st) st.textContent = 'Sending directly to Chris…';
        try {
          await submitTehalehLead(payload);
          askForm.reset();
          if (st) st.textContent = 'Sent! Chris will reach out personally.';
          if (btn) btn.textContent = 'Sent ✓';
          setTimeout(() => { if (btn) { btn.disabled = false; btn.textContent = 'Send Directly to Chris →'; } }, 2500);
        } catch {
          if (st) st.textContent = 'Opening email app as backup…';
          if (btn) { btn.disabled = false; btn.textContent = 'Send Directly to Chris →'; }
          location.href = 'mailto:' + encodeURIComponent(AGENT.email) + '?subject=' + encodeURIComponent('[GoTehaleh] ' + payload.intent) + '&body=' + encodeURIComponent(payload.name + ' (' + (payload.phone || payload.email) + ')\n\n' + payload.message);
        }
      };
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (drawer) { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
        if (askModal) { askModal.classList.remove('open'); askModal.setAttribute('aria-hidden', 'true'); }
      }
    });
  }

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

  document.addEventListener('DOMContentLoaded', () => {
    renderHeaderAndFooter();
    applyTheme();
    loadLiveConditions();
    trackEvent('pageview', getActiveRoute());
    document.addEventListener('click', (ev) => {
      const el = ev.target && ev.target.closest ? ev.target.closest('a,button') : null;
      if (!el) return;
      if (el.hasAttribute('data-open-ask')) {
        return trackEvent('cta_click', el.dataset.askIntent || 'ask_chris');
      }
      const href = el.getAttribute('href') || '';
      if (href.startsWith('tel:') || href.startsWith('sms:')) {
        return trackEvent('phone_click', href.startsWith('sms:') ? 'sms' : 'tel');
      }
      if (href.includes('google.com/maps')) {
        return trackEvent('reviews_click', 'google_reviews');
      }
      if (href.startsWith('/unlisted')) {
        return trackEvent('cta_click', 'nav_unlisted');
      }
      if (href.startsWith('http') && !href.includes('gotehaleh.com')) {
        return trackEvent('outbound_click', href.slice(0, 120));
      }
    });
  });
})();
