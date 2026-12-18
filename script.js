const $ = id => document.getElementById(id);

// Pixel navigation icons
const icons = { home: 'M2 7H4V5H6V3H8V5H10V7H12V13H8V9H6V13H2Z', about: 'M5 1H9V2H10V6H9V7H5V6H4V2H5ZM4 9H10V10H12V14H2V10H4Z', rules: 'M3 1H12V13H3ZM5 3V5H10V3ZM5 6V8H10V6ZM5 9V11H8V9Z', qa: 'M3 2H11V3H12V7H10V8H8V10H6V7H8V6H10V4H5V6H2V3H3ZM6 12H8V14H6Z', decks: 'M1 4H3V13H10V15H1ZM5 1H13V12H5ZM7 4V6H11V4ZM7 8V10H11V8Z', history: 'M2 3H4V1H6V3H9V1H11V3H13V14H2ZM4 6V12H11V6ZM5 7H7V9H5ZM8 9H10V11H8Z', hall: 'M1 2H13V6H11V8H9V11H11V14H3V11H5V8H3V6H1ZM3 4V6H5V4ZM9 4V6H11V4Z', community: 'M2 2H6V6H2ZM8 2H12V6H8ZM1 8H6V13H0V9H1ZM8 8H13V9H14V13H8Z', changelog: 'M2 1H12V14H2ZM4 3V5H10V3ZM4 7V9H10V7ZM4 11V12H8V11Z' };
function icon(k) { return `<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path d="${icons[k]}" fill="currentColor" fill-rule="evenodd"/></svg>`; }

// Page definitions
const pages = { home: ['HOME', ''], about: ['ABOUT ME', ''], rules: ['OFFICIAL RULES', 'The official rules and guidelines of the GiveUpCycle challenge.'], qa: ['Q&A', 'Frequently asked questions about GiveUpCycle.'], decks: ['DECK EVOLUTION', 'Explore the history and evolution of GiveUpCycle decks.'], history: ['HISTORY & MILESTONES', 'Discover important milestones throughout the GiveUpCycle journey.'], hall: ['HALL OF FAME', 'Celebrating the players who managed to make GiveUpCycle win.'], community: ['COMMUNITY CORNER', 'The communities and players behind the GiveUpCycle project.'], changelog: ['CHANGELOG', 'Follow the development and evolution of the GiveUpCycle website.'] };

// Build navigation
Object.entries(pages).forEach(([k, v]) => { const b = document.createElement('button'); b.className = 'nav-link'; b.dataset.page = k; b.innerHTML = `<span class="nav-icon">${icon(k)}</span>${v[0]}`; b.onclick = () => showPage(k); $('nav').append(b); });

// Menu controls
function openMenu() { $('sidebar').inert = false; $('sidebar').classList.add('active'); $('overlay').classList.add('active'); $('menuButton').setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-open'); $('mainContainer').inert = true; $('topbar').inert = true; $('closeButton').focus(); }
function closeMenu(restore = true) { $('sidebar').classList.remove('active'); $('overlay').classList.remove('active'); $('sidebar').inert = true; $('menuButton').setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); $('mainContainer').inert = false; $('topbar').inert = false; if (restore)
    $('menuButton').focus(); }

// Page switching
function showPage(k) { if (!Object.hasOwn(pages, k))
    k = 'home'; $('homePage').hidden = k !== 'home'; $('aboutPage').hidden = k !== 'about'; $('contentPage').hidden = k === 'home' || k === 'about'; if (k !== 'home' && k !== 'about') {
    $('pageTitle').textContent = pages[k][0];
    $('pageIcon').innerHTML = icon(k);
    $('pageDescription').textContent = pages[k][1];
} document.title = 'GiveUpCycle | ' + (k === 'home' ? 'Road to 20K' : pages[k][0]); document.querySelectorAll('.nav-link').forEach(b => { const active = b.dataset.page === k; b.classList.toggle('active', active); if (active)
    b.setAttribute('aria-current', 'page');
else
    b.removeAttribute('aria-current'); }); closeMenu(false); window.scrollTo(0, 0); $(k === 'home' ? 'menuButton' : k === 'about' ? 'aboutTitle' : 'pageTitle').focus({ preventScroll: true }); }

// Keyboard accessibility
document.addEventListener('keydown', e => { if (!$('sidebar').classList.contains('active'))
    return; if (e.key === 'Escape')
    closeMenu(); if (e.key === 'Tab') {
    const b = $('sidebar').querySelectorAll('button');
    if (e.shiftKey && document.activeElement === b[0]) {
        e.preventDefault();
        b[b.length - 1].focus();
    }
    else if (!e.shiftKey && document.activeElement === b[b.length - 1]) {
        e.preventDefault();
        b[0].focus();
    }
} });

// Live API, cache and counter
const goal = 20000, cacheKey = 'giveupcycle-v3-stats', apiURL = 'https://giveupcycle-api.zombieiscool398.workers.dev';
let losses = null, lastUpdated = null, fetching = false;
function validStats(d) { return d && Number.isInteger(d.losses) && d.losses >= 0; }
function setStatus(t, c = '') { $('status').textContent = t; $('status').className = c; }
function formatDate(v) { if (v == null)
    return 'UNKNOWN'; const d = new Date(v); return Number.isNaN(d.getTime()) ? 'UNKNOWN' : d.toLocaleString(); }
function updateCounter() { if (losses === null)
    return; const p = losses / goal * 100; $('losses').textContent = losses.toLocaleString(); $('remaining').textContent = Math.max(0, goal - losses).toLocaleString(); $('percentage').textContent = p.toFixed(2) + '%'; $('bar').style.width = Math.min(p, 100) + '%'; }
function loadCache() { try {
    const d = JSON.parse(localStorage.getItem(cacheKey));
    if (!validStats(d))
        return;
    losses = d.losses;
    lastUpdated = d.updated ?? null;
    updateCounter();
    setStatus('SAVED STATISTICS - REFRESHING...');
}
catch (e) {
    console.warn('Unable to load saved statistics.');
} }
async function fetchStats() { if (fetching)
    return; fetching = true; const c = new AbortController(), t = setTimeout(() => c.abort(), 10000); setStatus(losses === null ? 'CONNECTING TO LIVE STATISTICS...' : 'REFRESHING STATISTICS...'); try {
    const r = await fetch(apiURL, { cache: 'no-store', signal: c.signal });
    if (!r.ok)
        throw Error('API unavailable');
    const d = await r.json();
    if (!validStats(d))
        throw Error('Invalid statistics');
    losses = d.losses;
    lastUpdated = d.updated ?? null;
    updateCounter();
    try {
        localStorage.setItem(cacheKey, JSON.stringify({ losses, updated: lastUpdated }));
    }
    catch (e) { }
    setStatus('LAST UPDATED: ' + formatDate(lastUpdated), 'success');
}
catch (e) {
    setStatus(losses === null ? 'CONNECTION UNAVAILABLE - WAITING TO RETRY' : 'OFFLINE - SHOWING LAST KNOWN COUNT | ' + formatDate(lastUpdated), 'error');
}
finally {
    clearTimeout(t);
    fetching = false;
} }
document.querySelector('[data-page="home"]').classList.add('active');
document.querySelector('[data-page="home"]').setAttribute('aria-current', 'page');
loadCache();
fetchStats();
setInterval(fetchStats, 300000);
