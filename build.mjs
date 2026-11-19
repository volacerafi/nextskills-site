// Generates every page of the NextSkills site. Run: node build.mjs
// Edit content here, re-run, refresh. Anything in [square brackets] is a placeholder waiting for real details.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = dirname(fileURLToPath(import.meta.url));

const PHONE = '07414753528', WA = 'https://wa.me/447414753528';
const ph = (t) => `<span class="ph">[${t}]</span>`;

/* ---------- icons (Lucide paths) ---------- */
const P = {
  check: 'M20 6 9 17l-5-5', pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20',
  list: 'M9 3h6v4H9zM15 5h4v16H5V5h4M9 14l2 2 4-4',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01',
  plus: 'M12 5v14M5 12h14', arrow: 'M5 12h14M12 5l7 7-7 7',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2', menu: 'M4 6h16M4 12h16M4 18h16', download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- navigation (matches the sitemap) ---------- */
const NAV = [
  { k: 'home', l: 'Home', h: 'index.html', sub: [] },
  { k: 'seru', l: 'TfL PHV SERU', h: 'seru-courses.html', sub: [['SERU Courses', 'seru-courses.html'], ['Mock Tests', 'seru-mock-tests.html']] },
  { k: 'topo', l: 'Topographical Test', h: 'topographical-map-training.html', sub: [['Map Training', 'topographical-map-training.html'], ['Mock Tests', 'topographical-mock-tests.html']] },
  { k: 'cit', l: 'British Citizenship Tests', h: 'life-in-the-uk-test.html', sub: [['Life in the UK Test', 'life-in-the-uk-test.html'], ['Mock Tests', 'life-in-the-uk-mock-tests.html']] },
  { k: 'b1', l: 'B1 Speaking & Listening', h: 'b1-tfl-phv.html', sub: [['TfL PHV B1', 'b1-tfl-phv.html'], ['Citizenship ESOL B1', 'b1-citizenship-esol.html']] },
  { k: 'info', l: 'Useful Information', h: 'useful-information.html', sub: [['Guidance Articles', 'useful-information.html#guides'], ['Contact Form', 'contact.html']] }
];
const POLICIES = [['Privacy Policy', 'privacy.html'], ['Cookie Policy', 'cookies.html'], ['Terms & Conditions', 'terms.html'], ['Refund & Cancellation', 'refunds.html'], ['Equality & Safeguarding', 'equality-safeguarding.html'], ['Accessibility', 'accessibility.html'], ['Complaints', 'complaints.html']];

const shell = ({ file, title, desc, group, body }) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · NextSkills Training UK</title>
<meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Noto+Sans+Bengali:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500&family=Noto+Nastaliq+Urdu&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap"><span class="hide-m">Independent training centre · Whitechapel &amp; Manor Park, London</span><span class="links"><a href="tel:${PHONE}">${ico('phone')}${PHONE}</a><a href="contact.html">${ico('mail')}${ph('email address')}</a></span></div></div>
<header class="site">
<div class="wrap">
<a class="brand" href="index.html" aria-label="NextSkills Training UK, home"><span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V5l14 14V5"/></svg></span><span>NextSkills<small>Training UK</small></span></a>
<nav class="main" aria-label="Main"><ul>
${NAV.map((n) => `<li><a class="top" href="${n.h}"${n.k === group ? ' aria-current="page"' : ''}>${n.l}</a>${n.sub.length ? `<div class="sub">${n.sub.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div>` : ''}</li>`).join('\n')}
</ul></nav>
<a class="btn btn-primary hide-m2" href="contact.html">Book a course</a>
<button class="menu-btn" aria-label="Menu" aria-expanded="false"><svg class="ico" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="${P.menu}"/></svg></button>
</div>
<div class="mobile">
${NAV.map((n) => `<div class="grp"><a href="${n.h}">${n.l}</a>${n.sub.length ? `<div>${n.sub.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div>` : ''}</div>`).join('\n')}
<a class="btn btn-primary btn-block" href="contact.html">Book a course</a>
</div>
</header>
<main id="main">
${body}
</main>
<footer class="site"><div class="wrap">
<div class="cols">
<div><a class="brand" href="index.html"><span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V5l14 14V5"/></svg></span><span>NextSkills<small>Training UK</small></span></a>
<p>Whitechapel &amp; Manor Park, London<br>${PHONE}<br>${ph('email address')}</p></div>
<div><h4>Courses</h4><ul>${NAV.slice(1, 5).map((n) => `<li><a href="${n.h}">${n.l}</a></li>`).join('')}</ul></div>
<div><h4>Policies</h4><ul>${POLICIES.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
<div><h4>Contact</h4><ul><li><a href="${WA}">WhatsApp</a></li><li><a href="useful-information.html">Useful Information</a></li><li><a href="contact.html">Enquiry form</a></li></ul></div>
</div>
<div class="legal"><p>NextSkills Training UK is an independent training provider, not TfL, the Home Office or any government body.</p>
<p>${ph('Trading name and sole-trader legal name')} · ${ph('Registered address')} · ${ph('VAT number, or: not VAT-registered')}</p>
<p>© NextSkills Training UK</p></div>
</div></footer>
<a class="wa-float" href="${WA}">${ico('chat')}WhatsApp</a>
<div class="cookie" role="dialog" aria-label="Cookies" hidden><p>We use cookies to run this site. Read our <a href="cookies.html" style="text-decoration:underline">Cookie Policy</a>.</p><div class="acts"><button class="btn btn-primary" data-choice="accept">Accept</button><button class="btn btn-line" data-choice="decline">Decline</button></div></div>
<script src="site.js"></script>
</body>
</html>
`;

const closing = (h = 'Questions? Talk to us', p = `Call ${PHONE}, message us on WhatsApp or send an enquiry.`) => `<section class="closing"><div class="wrap"><div class="box dark">
<div><h2>${h}</h2><p>${p}</p></div>
<div class="acts"><a class="btn btn-primary btn-lg" href="contact.html">Send an enquiry</a><a class="btn btn-line btn-lg" href="${WA}">WhatsApp us</a></div>
</div></div></section>`;

const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}${ico('plus')}</summary><p>${a}</p></details>`).join('')}</div>`;

/* ---------- small illustrations for cards (code-drawn, no photos needed) ---------- */
const art = {
  seru: '<rect x="108" y="30" width="104" height="104" rx="10" fill="#fff" stroke="#0E2347" stroke-width="2"/><path d="M128 62l8 8 14-16M128 98l8 8 14-16" stroke="#0E2347" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M162 62h32M162 98h32M162 72h20M162 108h20" stroke="#0E2347" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>',
  topo: '<path d="M20 120C80 80 110 124 170 84S270 56 300 36" stroke="#F5A524" stroke-width="3" stroke-dasharray="8 8" fill="none"/><g fill="#0E2347"><path d="M60 52c0-12 20-12 20 0 0 10-10 20-10 20S60 62 60 52z"/><path d="M240 100c0-12 20-12 20 0 0 10-10 20-10 20S240 110 240 100z"/></g><circle cx="70" cy="52" r="3.5" fill="#fff"/><circle cx="250" cy="100" r="3.5" fill="#fff"/><path d="M20 140h280M20 20h280" stroke="#0E2347" stroke-width="1" opacity=".15"/>',
  life: '<path d="M110 36h88a6 6 0 0 1 6 6v92H116a6 6 0 0 1-6-6z" fill="#fff" stroke="#0E2347" stroke-width="2"/><path d="M110 128a6 6 0 0 1 6-6h88" fill="none" stroke="#0E2347" stroke-width="2"/><text x="157" y="92" font-family="Hanken Grotesk,sans-serif" font-size="30" font-weight="600" fill="#0E2347" text-anchor="middle">24</text><path d="M136 104h42" stroke="#F5A524" stroke-width="3" stroke-linecap="round"/>',
  b1: '<path d="M70 44h110a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8h-60l-22 18V100h-28a8 8 0 0 1-8-8V52a8 8 0 0 1 8-8z" fill="#fff" stroke="#0E2347" stroke-width="2"/><path d="M200 80h50a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-6v14l-18-14h-26" fill="#0E2347" opacity=".9"/><path d="M80 68h80M80 82h50" stroke="#0E2347" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>',
  esol: '<path d="M60 40h100a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8h-52l-20 16V92H60a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8z" fill="#fff" stroke="#0E2347" stroke-width="2"/><circle cx="238" cy="104" r="26" fill="#F5A524"/><path d="M226 104l9 9 16-18" stroke="#0E2347" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 64h70M76 78h44" stroke="#0E2347" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>',
  info: '<rect x="96" y="40" width="96" height="100" rx="8" fill="#fff" stroke="#0E2347" stroke-width="2" opacity=".5" transform="rotate(-6 144 90)"/><rect x="118" y="30" width="96" height="100" rx="8" fill="#fff" stroke="#0E2347" stroke-width="2"/><path d="M136 58h56M136 74h56M136 90h34" stroke="#0E2347" stroke-width="2.5" stroke-linecap="round" opacity=".5"/><circle cx="196" cy="108" r="6" fill="#F5A524"/>'
};
const artSvg = (k) => `<svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[k]}</svg>`;

/* ---------- pages ---------- */
const pages = [];
const add = (p) => pages.push(p);

/* HOME */
const cards = [
  ['seru', 'phv', 'TfL PHV SERU', 'Safety, equality, regulation and understanding for the TfL private hire assessment.', [['Course', 'seru-courses.html'], ['Mock tests', 'seru-mock-tests.html']]],
  ['topo', 'phv', 'Topographical Test', 'Map reading, route planning and London locations for the topographical assessment.', [['Map training', 'topographical-map-training.html'], ['Mock tests', 'topographical-mock-tests.html']]],
  ['life', 'cit', 'British Citizenship Tests', 'History, values and everyday life for the Life in the UK test, with full mock papers.', [['Life in the UK', 'life-in-the-uk-test.html'], ['Mock tests', 'life-in-the-uk-mock-tests.html']]],
  ['b1', 'eng phv', 'B1 English for TfL', 'Speaking and listening practice for the English requirement of a PHV licence.', [['Course', 'b1-tfl-phv.html']]],
  ['esol', 'eng cit', 'B1 ESOL for Citizenship', 'Speaking and listening practice for citizenship and settlement applications.', [['Course', 'b1-citizenship-esol.html']]],
  ['info', 'all-only', 'Useful Information', 'Guides, frequently asked questions and downloadable checklists in one place.', [['Read the guides', 'useful-information.html']]]
];
add({
  file: 'index.html', title: 'Prepare for your TfL and citizenship tests', group: 'home',
  desc: 'Independent training centre in London for TfL PHV SERU, Topographical, Life in the UK and B1 English tests. Classroom and online, with mock tests.',
  body: `<section class="hero"><div class="wrap">
<p class="eyebrow">Independent training centre · Whitechapel &amp; Manor Park, London</p>
<h1>Prepare for your TfL and citizenship tests</h1>
<p class="lead">Classroom and online training with mock tests in the real format, and lessons explained in Bangla, Urdu and Hindi.</p>
<div class="actions"><a class="btn btn-primary btn-lg" href="contact.html">Book a course</a><a class="btn btn-line btn-lg" href="${WA}">WhatsApp us</a></div>
<div class="tiles">
<div class="tile map"><svg viewBox="0 0 240 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-10 220C50 160 90 210 130 150S210 90 260 50" stroke="#0A1B38" stroke-width="40" fill="none"/><path d="M-10 220C50 160 90 210 130 150S210 90 260 50" stroke="#F5A524" stroke-width="2.5" stroke-dasharray="8 10" fill="none"/><g fill="#F5A524"><path d="M186 60c0-10 16-10 16 0 0 9-8 17-8 17s-8-8-8-17z"/><path d="M40 168c0-10 16-10 16 0 0 9-8 17-8 17s-8-8-8-17z"/></g><g fill="#0E2347"><circle cx="194" cy="60" r="3"/><circle cx="48" cy="168" r="3"/></g></svg><div class="cap">Whitechapel to Manor Park</div></div>
<button class="tile video" type="button" aria-label="Play the centre introduction video"><svg class="scene" viewBox="0 0 480 384" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 300h480" stroke="#2B4A82" stroke-width="1"/><g fill="#1E3B6E"><rect x="40" y="170" width="56" height="130"/><rect x="104" y="130" width="64" height="170"/><rect x="176" y="200" width="48" height="100"/><rect x="262" y="150" width="60" height="150"/><rect x="330" y="190" width="52" height="110"/><rect x="390" y="120" width="56" height="180"/></g></svg><span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></span><span class="cap">Meet the centre ${''}· introduction video</span></button>
<div class="tile score"><div><div class="muted small">Life in the UK mock test</div><div class="big num" style="margin-top:8px">75%</div><div class="bar"><i style="width:75%"></i></div><div class="small muted">Pass mark</div></div><div class="small num">24 questions · 45 minutes<br>Instant scoring with feedback</div></div>
</div></div></section>

<section class="section" id="courses"><div class="wrap">
<div class="head"><div><h2>Choose your course</h2><p>Preparation for the assessments you need to take.</p></div>
<div class="chips" role="group" aria-label="Filter courses"><button class="chip" data-filter="all" aria-pressed="true">All</button><button class="chip" data-filter="phv" aria-pressed="false">TfL PHV</button><button class="chip" data-filter="cit" aria-pressed="false">Citizenship</button><button class="chip" data-filter="eng" aria-pressed="false">English</button></div></div>
<div class="grid c3">
${cards.map(([k, tag, t, d, links]) => `<article class="card" data-tag="${tag}"><div class="art">${artSvg(k)}</div><div class="body"><h3>${t}</h3><p>${d}</p><div class="links">${links.map(([l, h]) => `<a class="link" href="${h}">${l}${ico('arrow')}</a>`).join('')}</div></div></article>`).join('\n')}
</div>
<div class="combo"><div><h3>Taking all three TfL tests?</h3><p>Combined training for SERU, Topographical and B1 Speaking &amp; Listening, booked and priced together. ${ph('Combined prices and lengths')}</p></div><a class="btn btn-primary" href="contact.html">Ask about combined training</a></div>
</div></section>

<section class="section band"><div class="wrap split">
<div><div class="kicker">About us</div><h2>An independent centre, close to where you live</h2>
<p style="margin-top:16px;color:var(--ink-2)">NextSkills Training UK is an independent training centre in London with classrooms in Whitechapel and Manor Park. ${ph('About us: founding year, team, experience')}</p>
<div class="quote"><b>Our mission</b>${ph('Mission statement: helping London PHV applicants and prospective British citizens pass their official assessments')}</div></div>
<ul class="facts"><li>${ico('users')}Classroom, online and one-to-one</li><li>${ico('list')}Mock tests in the real format</li><li>${ico('globe')}Lessons in Bangla, Urdu and Hindi</li><li>${ico('pin')}Two centres in London</li></ul>
</div></section>

<section class="section"><div class="wrap">
<h2 style="margin-bottom:40px">How it works</h2>
<div class="steps">
<div class="step"><div class="n">01</div><h3>Choose your course</h3><p>Pick the assessment you need to prepare for.</p></div>
<div class="step"><div class="n">02</div><h3>Book classroom or online</h3><p>Attend at Whitechapel or Manor Park, or learn online.</p></div>
<div class="step"><div class="n">03</div><h3>Take mock tests and pass</h3><p>Practise in the real format until you are ready.</p></div>
</div></div></section>
${closing()}`
});

/* COURSE PAGES */
// Official facts below were checked on tfl.gov.uk and gov.uk in November 2026. Re-check fees before launch.
const SRC = {
  seru: ['TfL: SERU for private hire drivers', 'https://tfl.gov.uk/info-for/taxis-and-private-hire/licensing/SERU-for-private-hire-drivers'],
  topo: ['TfL: Topographical assessment', 'https://tfl.gov.uk/info-for/taxis-and-private-hire/licensing/topographical-assessment'],
  topoG: ['TfL: Topographical assessment guidelines', 'https://content.tfl.gov.uk/topographical-assessment-guidelines.pdf'],
  elr: ['TfL: English language requirement', 'https://tfl.gov.uk/info-for/taxis-and-private-hire/english-language-requirement'],
  liuk: ['GOV.UK: Life in the UK Test', 'https://www.gov.uk/life-in-the-uk-test'],
  selt: ['GOV.UK: Approved English language tests', 'https://www.gov.uk/government/publications/guidance-on-applying-for-uk-visa-approved-english-language-tests']
};
const sources = (keys) => `<p class="small muted src">Source: ${keys.map((k) => `<a href="${SRC[k][1]}" rel="noopener" target="_blank">${SRC[k][0]}</a>`).join(', ')}. Checked November 2026.</p>`;
const official = (o) => !o ? '' : `<section class="section tight"><div class="wrap"><h2 style="margin-bottom:32px">${o.title || 'The official test'}</h2>
<div class="stats">${o.items.map(([v, l]) => `<div class="stat"><div class="v${String(v).replace(/<[^>]+>/g, '').length > 6 ? ' sm' : ''}">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
${o.note ? `<p style="margin-top:24px;color:var(--ink-2);max-width:72ch">${o.note}</p>` : ''}${sources(o.src)}</div></section>`;
const optionRows = (title, intro, rows, verb = 'Book') => `<section class="section band"><div class="wrap"><div class="head"><div><h2>${title}</h2><p>${intro}</p></div></div>
<div class="rows">${rows.map(([n, d]) => `<div class="row"><b>${n}</b><span class="muted">${d}</span><span class="price num">£XX</span><a class="btn btn-line" href="contact.html">${verb}</a></div>`).join('')}</div>
<p class="small muted" style="margin-top:16px">${ph('NextSkills prices, dates and session times to be confirmed')}</p></div></section>`;
const LANG_Q = (en) => ['Is the assessment in my language?', `No. ${en} Our tutors explain the material in Bangla, Urdu and Hindi.`];
const ONLINE_Q = ['Can I learn online?', 'Yes. You can learn in the classroom at Whitechapel or Manor Park, online, or one-to-one. ' + ph('Online platform details') + '.'];

const course = (o) => add({
  file: o.file, title: o.title, group: o.group, desc: o.desc,
  body: `<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / <a href="${o.groupHref}">${o.groupName}</a> / <span>${o.crumb}</span></div>
<div class="grid2"><div><h1>${o.title}</h1><p class="lead">${o.lead}</p>
<div class="actions"><a class="btn btn-primary btn-lg" href="contact.html">Book this course</a><a class="btn btn-line btn-lg" href="${WA}">WhatsApp us</a></div></div>
<div class="meta"><dl>${[['Format', 'Classroom, online or one-to-one'], ['Course length', o.length || ph('duration')], ['Price', ph('from £XX')], ['Taught in', 'English, Bangla, Urdu, Hindi'], ...o.meta].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></div></div></section>

<section class="section tight"><div class="wrap"><div class="notice">${ico('info')}<span>${o.notice}</span></div></div></section>
${official(o.official)}
<section class="section tight"><div class="wrap"><h2 style="margin-bottom:32px">${o.learnTitle}</h2>
<ul class="list2">${o.learn.map((l) => `<li>${ico('check')}<span>${l}</span></li>`).join('')}</ul></div></section>
${o.extra || ''}
<div style="height:32px"></div>
${optionRows(o.optTitle || 'Ways to learn', o.optIntro || 'Choose how you want to study.', o.options)}

<section class="section"><div class="wrap grid c2" style="gap:48px;align-items:start">
<div class="tutor"><div class="avatar">${ico('user')}</div><div><div class="kicker" style="margin-bottom:4px">Your tutor</div><h3>${ph('Tutor name')}</h3><p class="muted" style="margin-top:4px">${ph('Qualifications, years of experience, pass-rate record')}</p></div></div>
<div><h3>Learn in your language</h3>
<div class="seg" role="group" aria-label="Choose a language"><button data-lang data-name="Bangla" aria-pressed="true" lang="bn">বাংলা</button><button data-lang data-name="Urdu" aria-pressed="false" lang="ur">اردو</button><button data-lang data-name="Hindi" aria-pressed="false" lang="hi">हिन्दी</button></div>
<p id="lang-text" class="muted">Lessons and notes explained in Bangla by ${ph('tutor name')}. ${ph('Which sessions, materials and times')}</p></div>
</div></section>

<section class="section band"><div class="wrap"><h2 style="text-align:center;margin-bottom:40px">Frequently asked questions</h2>${faq(o.faq)}
<p class="small muted" style="text-align:center;margin-top:24px">${o.footnote}</p></div></section>
<section class="section tight" style="padding-bottom:0"><div class="wrap"><a class="link" href="${o.otherHref}">${o.otherLabel}${ico('arrow')}</a></div></section>
<div style="height:64px"></div>
${closing('Ready to book?', 'Send an enquiry and we will confirm dates, format and price.')}`
});

const SERU_SECTIONS = ['Driver licensing', 'PHV requirements', 'PHV journeys', 'Staying safe', 'Driver behaviour', 'Parking in London', 'Safer driving', 'Disability', 'Safeguarding', 'Ridesharing'];
course({
  file: 'seru-courses.html', group: 'seru', groupHref: 'seru-courses.html', groupName: 'TfL PHV SERU', crumb: 'SERU Courses',
  title: 'TfL PHV SERU course', desc: 'Prepare for the TfL SERU assessment for a London private hire driver licence. Courses from 1 to 10 days, by English level.',
  lead: 'Prepare for the Safety, Equality and Regulatory Understanding assessment that every London private hire driver must pass.',
  length: '1 to 10 days, by level', meta: [['Official test fee', '£40, resit £30']],
  notice: 'The official SERU assessment is taken in English only. Our lessons help you understand the handbook and prepare for it.',
  official: { items: [['£40', 'First attempt, £30 resit'], ['On computer', 'At TfL offices'], ['2 question types', 'Multiple choice and missing words'], ['10', 'Handbook sections']],
    note: 'The assessment is based on TfL’s PHV Driver’s Handbook. TfL expects you to complete its online Safeguarding Awareness training before you sit it.', src: ['seru'] },
  learnTitle: 'What the assessment covers',
  learn: ['Your duties under the PHV (London) Act 1998 and the Equality Act 2010', 'TfL policies and guidance for London PHV drivers', 'Passengers’ needs, including those linked to protected characteristics', 'Safeguarding children and adults at risk', 'Passenger and driver safety', 'Road and vehicle safety'],
  extra: `<section class="section tight"><div class="wrap"><h3 style="margin-bottom:20px">The 10 handbook sections we teach</h3><ol class="secs">${SERU_SECTIONS.map((s) => `<li>${s}</li>`).join('')}</ol></div></section>`,
  optTitle: 'Choose your level', optIntro: 'Course length depends on how confident you are in English.',
  options: [['Fast track · 1 day', 'Handbook overview and mock tests, for confident English speakers'], ['Standard · 3 days', 'Handbook overview plus grammar for missing-word questions'], ['Step by step · 5 days', 'Two handbook sections a day with practice questions'], ['Full course · 10 days', 'One handbook section a day with grammar, for basic English'], ['Grammar day', 'Focused practice on missing-word questions']],
  faq: [['How much is the official SERU assessment?', '£40 for the first attempt and £30 for a resit, paid to TfL. Our course fees are separate.'],
    ['Which level should I choose?', 'If you read English comfortably, a short course is usually enough. If missing-word questions are hard for you, choose a longer course with grammar practice. Ask us and we will suggest one.'],
    ['What should I do before the assessment?', 'Read the PHV Driver’s Handbook and complete TfL’s online Safeguarding Awareness training.'],
    LANG_Q('The official SERU assessment is in English only.'), ONLINE_Q],
  footnote: 'Course pages are explained in English and community languages; the official SERU assessment is in English only.',
  otherHref: 'seru-mock-tests.html', otherLabel: 'Practise with SERU mock tests'
});
course({
  file: 'topographical-map-training.html', group: 'topo', groupHref: 'topographical-map-training.html', groupName: 'Topographical Test', crumb: 'Map Training',
  title: 'Topographical map training', desc: 'Route planning and map reading for the TfL topographical assessment: 66 marks for routes, 34 for multiple choice, 60% to pass.',
  lead: 'Learn to plan routes on a digital map and answer map-reading questions for TfL’s topographical assessment.',
  meta: [['Official test fee', '£40, resit £30']],
  notice: 'The official topographical assessment is in English only. Our lessons are explained in English and community languages.',
  official: { items: [['100', 'Marks in total'], ['66', 'Marks for three route plans'], ['34', 'Marks for multiple choice'], ['60%', 'Pass mark']],
    note: 'The assessment is on computer at TfL’s Pier Walk assessment centre, using an on-screen map, so you will need to use a mouse. It costs £40 the first time and £30 for a resit.', src: ['topo', 'topoG'] },
  learnTitle: 'What the test covers',
  learn: ['A short route between two points', 'A short route with a road closure', 'A long route', 'Map symbols and the map reference page', 'Finding places of interest and specific streets', 'Road numbers, compass points and directions'],
  options: [['One-to-one', 'Just you and the trainer, at your pace'], ['Shared session', 'Two learners with one trainer'], ['Self-practice', 'Exam-style map tools at our centre, with a trainer nearby'], ['Online', 'Live sessions from home']],
  faq: [['How much is the official topographical assessment?', '£40 for the first attempt and £30 for a resit, paid to TfL.'],
    ['What is the pass mark?', '60% or above. The three route plans carry 66 of the 100 marks, so route planning matters most.'],
    ['Do I need to know how to use a computer?', 'You need basic mouse skills, because routes are drawn on an on-screen map. We practise this in class.'],
    LANG_Q('The official topographical assessment is in English only.'), ONLINE_Q],
  footnote: 'Course pages are explained in English and community languages; the official topographical assessment is in English only.',
  otherHref: 'topographical-mock-tests.html', otherLabel: 'Practise with topographical mock tests'
});
course({
  file: 'life-in-the-uk-test.html', group: 'cit', groupHref: 'life-in-the-uk-test.html', groupName: 'British Citizenship Tests', crumb: 'Life in the UK Test',
  title: 'Life in the UK test course', desc: 'Prepare for the Life in the UK test: 24 questions in 45 minutes, 18 correct to pass. Online, classroom or one-to-one.',
  lead: 'Study the official handbook topics, from British history to how public services work, and practise under test conditions.',
  meta: [['Official test fee', '£50']],
  notice: 'The official Life in the UK Test is in English (Welsh is available in Wales). Our lessons are explained in English and community languages.',
  official: { items: [['24', 'Questions'], ['45 min', 'Time allowed'], ['18', 'Correct answers to pass (75%)'], ['£50', 'Test fee']],
    note: 'You book the test online at least 3 days before. If you do not pass, you can book again as many times as you need, paying each time.', src: ['liuk'] },
  learnTitle: 'What you’ll study',
  learn: ['Values and principles of the UK', 'British history from early times to today', 'Government, Parliament and the law', 'Society, culture, sport and traditions', 'Public services: the NHS, schools, housing and councils', 'Exam technique and timed practice'],
  options: [['Online course', 'Study at your own pace with practice questions'], ['Classroom', ph('number') + ' days at our centre'], ['One-to-one', 'A tutor for you alone']],
  faq: [['How do I book the official test?', 'Online on GOV.UK, at least 3 days in advance. It costs £50.'],
    ['What is the pass mark?', '18 correct answers out of 24, which is 75%.'],
    LANG_Q('The official Life in the UK Test is in English (Welsh is available in Wales).'), ONLINE_Q],
  footnote: 'Course pages are explained in English and community languages; the official Life in the UK Test is in English (Welsh in Wales).',
  otherHref: 'life-in-the-uk-mock-tests.html', otherLabel: 'Practise with Life in the UK mock tests'
});
course({
  file: 'b1-tfl-phv.html', group: 'b1', groupHref: 'b1-tfl-phv.html', groupName: 'B1 Speaking & Listening', crumb: 'TfL PHV B1',
  title: 'B1 English for TfL private hire', desc: 'Prepare for TfL’s English speaking and listening test for PHV drivers: a 15 to 20 minute conversation with PeopleCert.',
  lead: 'Prepare for the speaking and listening test that TfL requires for a private hire driver licence.',
  meta: [['Official test fee', '£40, resit £30']],
  notice: 'The speaking and listening test is in English only. Our lessons explain the material in English and community languages.',
  official: { items: [['15–20 min', 'Conversation'], ['PeopleCert', 'TfL’s test provider'], ['£40', 'First attempt, £30 resit'], ['Video or phone', 'From a TfL assessment centre']],
    note: 'Anyone applying for a new PHV driver licence since 1 April 2023 must pass this test and the SERU assessment. TfL uses SERU to check reading and writing.', src: ['elr'] },
  learnTitle: 'What you’ll practise',
  learn: ['Everyday conversation at B1 level', 'Talking about yourself and your work', 'Giving opinions and reasons', 'Listening for key details', 'Recorded mock interviews to practise with', 'A full mock test with feedback'],
  options: [['Mock interview pack', 'Recorded interviews with transcripts to practise from'], ['Mock test with feedback', 'One-to-one, in the real test format'], ['Classroom course', ph('number') + ' sessions at our centre'], ['One-to-one lessons', 'A tutor for you alone']],
  faq: [['How long is the TfL speaking and listening test?', 'A 15 to 20 minute conversation, by video or phone link from a TfL assessment centre.'],
    ['How much does it cost?', '£40 for the first attempt and £30 for a resit, paid to TfL.'],
    LANG_Q('The speaking and listening test is in English only.'), ONLINE_Q],
  footnote: 'Course pages are explained in English and community languages; the test is assessed entirely in English.',
  otherHref: 'b1-citizenship-esol.html', otherLabel: 'See B1 ESOL for citizenship'
});
const SELT = [['Trinity College London', 'GESE Grade 5', 'Face to face with an examiner'], ['IELTS', 'Life Skills B1', 'Taken with one other candidate'], ['LanguageCert', 'ESOL SELT B1', 'One-to-one with an examiner'], ['Pearson', 'PTE Home B1', 'On computer, with spoken tasks']];
course({
  file: 'b1-citizenship-esol.html', group: 'b1', groupHref: 'b1-tfl-phv.html', groupName: 'B1 Speaking & Listening', crumb: 'Citizenship ESOL B1',
  title: 'B1 ESOL for citizenship', desc: 'Prepare for a Home Office approved B1 speaking and listening test for citizenship or settlement.',
  lead: 'Prepare for the B1 speaking and listening test you need for citizenship or settlement, whichever approved provider you choose.',
  meta: [['Official test', 'Home Office approved provider']],
  notice: 'All approved B1 tests are taken in English only. Our lessons explain the material in English and community languages.',
  learnTitle: 'What you’ll practise',
  learn: ['Talking about everyday topics', 'Giving opinions and explaining choices', 'Taking part in a discussion', 'Listening for main ideas and details', 'Choosing the right test provider for you', 'A mock test with feedback'],
  extra: `<section class="section tight"><div class="wrap"><h2 style="margin-bottom:8px">Approved B1 tests</h2><p class="muted" style="margin-bottom:24px">All four test speaking and listening at B1 level. The format is what differs.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Provider</th><th>Test</th><th>Format</th></tr></thead><tbody>${SELT.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p class="small muted" style="margin-top:16px">Check the current list, fees and test centres with the Home Office and the provider before booking.</p>${sources(['selt'])}</div></section>`,
  options: [['Online course', 'Practice tasks and recordings, at your own pace'], ['Online course with mock interview', 'Includes a one-to-one mock test with feedback'], ['Classroom programme', ph('number') + ' weekly lessons at our centre'], ['One-to-one', 'A tutor for you alone']],
  faq: [['Which B1 test should I take?', 'Any Home Office approved B1 speaking and listening test is accepted. The choice comes down to format: face to face, with another candidate, or on computer. We can help you choose.'],
    ['Do I need this if I have an English degree?', ph('Answer, with link to GOV.UK exemptions') + '.'],
    LANG_Q('All approved B1 tests are taken in English only.'), ONLINE_Q],
  footnote: 'Course pages are explained in English and community languages; the B1 qualification is assessed entirely in English.',
  otherHref: 'b1-tfl-phv.html', otherLabel: 'See B1 English for TfL'
});

/* MOCK PAGES */
const mock = (o) => add({
  file: o.file, title: o.title, group: o.group, desc: o.desc,
  body: `<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / <a href="${o.groupHref}">${o.groupName}</a> / <span>Mock Tests</span></div>
<h1>${o.title}</h1><p class="lead">${o.lead}</p></div></section>
<section class="section"><div class="wrap"><h2 style="margin-bottom:8px">Test format</h2><p class="muted" style="margin-bottom:32px">${o.formatNote}</p>
<div class="stats">${o.stats.map(([v, l]) => `<div class="stat"><div class="v${String(v).replace(/<[^>]+>/g, '').length > 6 ? ' sm' : ''}">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
<p class="small muted" style="margin-top:24px">Instant results with feedback on weak areas. ${ph('Number of mock tests included')}</p>${sources(o.src)}</div></section>
${o.quiz ? `<section class="section band"><div class="wrap split" style="align-items:start"><div><h2>Try a sample question</h2><p class="muted" style="margin-top:12px">Choose an answer to see how feedback works in the mock test.</p></div>
<div class="quiz"><div class="qn">Question 1 of 24</div><div class="q">How many questions are in the Life in the UK test?</div><div class="opts">${['20', '24', '30', '45'].map((v, i) => `<button class="opt num" data-correct="${i === 1 ? 1 : 0}">${v}</button>`).join('')}</div><div class="result" hidden></div></div></div></section>` : ''}
${optionRows('Get access', o.accessIntro, o.access, o.cta)}
<section class="section tight"><div class="wrap"><p class="small muted">${o.footnote}</p><p style="margin-top:16px"><a class="link" href="${o.courseHref}">${o.courseLabel}${ico('arrow')}</a></p></div></section>
${closing()}`
});
mock({ file: 'seru-mock-tests.html', group: 'seru', groupHref: 'seru-courses.html', groupName: 'TfL PHV SERU', title: 'SERU mock tests', desc: 'SERU practice tests with multiple-choice and missing-word questions, based on the PHV Driver’s Handbook.',
  lead: 'Practise with the two question types in the real SERU assessment and see which handbook sections need more work.',
  formatNote: 'Mock tests follow the real assessment: multiple-choice questions and sentences you complete with missing words.',
  stats: [['2 types', 'Multiple choice and missing words'], ['10', 'Handbook sections covered'], [ph('number'), 'Mock tests included'], ['Instant', 'Results and feedback']], src: ['seru'],
  accessIntro: 'Unlimited attempts for the length of your access.', access: [['2 weeks', 'Online mock tests'], ['1 month', 'Online mock tests'], ['2 months', 'Online mock tests']], cta: 'Buy access',
  footnote: 'The official SERU assessment is in English only.', courseHref: 'seru-courses.html', courseLabel: 'Take the SERU course' });
mock({ file: 'topographical-mock-tests.html', group: 'topo', groupHref: 'topographical-map-training.html', groupName: 'Topographical Test', title: 'Topographical mock tests', desc: 'Topographical practice with route planning and on-screen map questions, marked like the real assessment.',
  lead: 'Practise route planning and map questions on screen, marked the way TfL marks them.',
  formatNote: 'Mock tests use an on-screen map, like the real assessment.',
  stats: [['3 routes', '66 marks'], ['Multiple choice', '34 marks'], ['60%', 'Pass mark'], [ph('number'), 'Mock tests included']], src: ['topoG'],
  accessIntro: 'Practise the multiple-choice section on its own, or sit a full mock.', access: [['Multiple-choice pack', ph('number') + ' tests with on-screen maps'], ['Full mock test', 'Route plans and multiple choice, marked with feedback'], ['Home practice access', 'Map practice from home, ' + ph('access length')]], cta: 'Book',
  footnote: 'The official topographical assessment is in English only.', courseHref: 'topographical-map-training.html', courseLabel: 'Take the map training course' });
mock({ file: 'life-in-the-uk-mock-tests.html', group: 'cit', groupHref: 'life-in-the-uk-test.html', groupName: 'British Citizenship Tests', title: 'Life in the UK mock tests', desc: 'Timed Life in the UK practice tests: 24 questions in 45 minutes, 18 correct to pass.',
  lead: 'Practise in the same format as the real test and see where you stand before the day.', formatNote: 'Timed practice tests that match the real exam.',
  stats: [['24', 'Questions'], ['45 min', 'Time allowed'], ['18', 'Correct to pass (75%)'], [ph('number'), 'Tests included']], src: ['liuk'], quiz: true,
  accessIntro: 'Unlimited attempts for the length of your access.', access: [['1 month', 'Online mock tests'], ['3 months', 'Online mock tests'], ['6 months', 'Online mock tests'], ['12 months', 'Online mock tests']], cta: 'Buy access',
  footnote: 'The official Life in the UK Test is in English (Welsh in Wales). Scoring comes with topic-by-topic feedback.', courseHref: 'life-in-the-uk-test.html', courseLabel: 'Take the Life in the UK course' });

/* INFO */
add({
  file: 'useful-information.html', title: 'Useful information', group: 'info', desc: 'Guides, answers and checklists for private hire drivers and citizenship applicants.',
  body: `<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / <span>Useful Information</span></div><h1>Useful information</h1><p class="lead">Guides, answers and checklists for PHV drivers and citizenship applicants.</p></div></section>
<section class="section" id="guides"><div class="wrap"><h2 style="margin-bottom:32px">Guides for learners</h2>
<div class="grid c2">
<article class="card pad" style="gap:12px"><h3>Becoming a licensed London PHV driver</h3><p class="muted" style="flex:1">A step-by-step guide. ${ph('Guide summary')}</p><a class="link" style="align-self:flex-start" href="#">Read guide${ico('arrow')}</a></article>
<article class="card pad" style="gap:12px"><h3>The British citizenship application journey</h3><p class="muted" style="flex:1">A step-by-step guide. ${ph('Guide summary')}</p><a class="link" style="align-self:flex-start" href="#">Read guide${ico('arrow')}</a></article>
</div><p style="margin-top:24px;color:var(--ink-2)">${ph('How NextSkills can help at each stage')}</p></div></section>
<section class="section band"><div class="wrap"><h2 style="text-align:center;margin-bottom:40px">Frequently asked questions</h2>${faq([
    ['What do I need to pass for a London PHV licence?', 'New applicants must pass three TfL assessments: SERU, the topographical assessment and the English speaking and listening test, alongside TfL’s other licensing checks. ' + ph('Link to the PHV guide') + '.'],
    ['How much do the TfL assessments cost?', 'Each costs £40 for the first attempt and £30 for a resit, paid to TfL. Check TfL’s website for the latest fees.'],
    ['What is the pass mark for the topographical assessment?', '60% or above. Three route plans carry 66 of the 100 marks and multiple-choice questions carry 34.'],
    ['What is the Life in the UK test?', '24 questions in 45 minutes. You need 18 correct (75%) to pass. It costs £50 and you book online at least 3 days ahead.'],
    ['Which B1 test should I take for citizenship?', 'Any Home Office approved B1 speaking and listening test: Trinity College London, IELTS Life Skills, LanguageCert or Pearson PTE Home. We can help you choose.'],
    ['Do you offer refunds?', ph('Summary') + '. See the <a href="refunds.html" style="text-decoration:underline">Refund and Cancellation policy</a>.']])}</div></section>
<section class="section"><div class="wrap"><h2 style="margin-bottom:32px">Downloadable checklists</h2>
<div class="grid c3">${['PHV driver licence application checklist', 'Citizenship application checklist', 'Checklist title to be added'].map((t, i) => `<article class="card pad" style="gap:12px"><h3>${i === 2 ? ph(t) : t}</h3><p class="small muted" style="flex:1">PDF · ${ph('file size')}</p><a class="btn btn-line btn-block" href="#">${ico('download')}Download</a></article>`).join('')}</div></div></section>
${closing()}`
});

/* CONTACT */
const MAP = `<svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" aria-label="Map placeholder showing the two centres"><path d="M0 100H800M0 230H800M180 0V320M500 0V320M650 0V320" stroke="#fff" stroke-width="14"/><path d="M0 300C240 220 500 250 800 40" stroke="#fff" stroke-width="18" fill="none"/><path d="M200 130C340 170 420 130 560 190" stroke="#F5A524" stroke-width="3" stroke-dasharray="9 10" fill="none"/><g fill="#0E2347"><path d="M170 112c0-18 28-18 28 0 0 15-14 30-14 30s-14-15-14-30z"/><path d="M546 172c0-18 28-18 28 0 0 15-14 30-14 30s-14-15-14-30z"/></g><g fill="#fff"><circle cx="184" cy="112" r="5"/><circle cx="560" cy="172" r="5"/></g></svg>`;
add({
  file: 'contact.html', title: 'Contact us', group: 'info', desc: 'Send an enquiry or message NextSkills Training UK on WhatsApp. Whitechapel and Manor Park, London.',
  body: `<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / <span>Contact</span></div><h1>Contact us</h1><p class="lead">Send an enquiry or message us on WhatsApp. ${ph('Typical reply time')}</p></div></section>
<section class="section"><div class="wrap grid c2" style="gap:48px;align-items:start;grid-template-columns:1.2fr 1fr">
<div class="card pad"><div id="sent" class="sent" tabindex="-1" hidden>Thank you. ${ph('Confirmation message')}</div>
<form class="f">
<label class="field">Full name<input name="name" autocomplete="name" required></label>
<label class="field">Email<input name="email" type="email" autocomplete="email" required></label>
<label class="field">Phone<input name="phone" type="tel" autocomplete="tel" required></label>
<label class="field">Preferred course<select name="course"><option>TfL PHV SERU</option><option>Topographical Skills</option><option>Life in the UK</option><option>B1 English for TfL</option><option>B1 ESOL for Citizenship</option><option>Not sure yet</option></select></label>
<label class="field">Message<textarea name="message" rows="4"></textarea></label>
<label class="consent"><input type="checkbox" required><span>I agree to NextSkills Training UK storing my details to reply to this enquiry, as described in the <a href="privacy.html">Privacy Policy</a>.</span></label>
<button class="btn btn-primary btn-lg" type="submit">Send enquiry</button>
</form></div>
<div style="display:grid;gap:16px">
<a class="btn btn-line btn-lg btn-block" href="${WA}">${ico('chat')}WhatsApp ${PHONE}</a>
<div class="card pad"><div class="loc">${ico('clock')}<div><h3>Opening hours</h3><p class="muted" style="margin-top:8px">${ph('Monday to Friday')}<br>${ph('Saturday')}<br>${ph('Sunday')}</p></div></div></div>
<div class="card pad"><div class="loc">${ico('phone')}<div><h3>Call or email</h3><p class="muted" style="margin-top:8px">${PHONE}<br>${ph('email address')}</p></div></div></div>
</div></div></section>
<section class="section band"><div class="wrap"><h2 style="margin-bottom:32px">Our two centres</h2>
<div class="mapbox" style="margin-bottom:24px">${MAP}</div>
<div class="grid c2">${['Whitechapel', 'Manor Park'].map((c) => `<div class="card pad"><div class="loc">${ico('pin')}<div><h3>${c}</h3><p class="muted" style="margin-top:8px">${ph('Street address, postcode')}<br>${ph('Nearest station and bus routes')}<br>${PHONE}</p></div></div></div>`).join('')}</div>
<p class="small muted" style="margin-top:16px">${ph('Embedded map to be added')}</p></div></section>`
});

/* POLICIES */
const POL = {
  'privacy.html': ['Privacy Policy', 'How we collect and use your personal data, in line with UK GDPR and the Data Protection Act 2018.'],
  'cookies.html': ['Cookie Policy', 'How this site uses cookies, in line with the Privacy and Electronic Communications Regulations.'],
  'terms.html': ['Terms & Conditions', 'Enrolment, course delivery and cancellations.'],
  'refunds.html': ['Refund & Cancellation Policy', 'Cancellation rights for services booked online, under the Consumer Contracts Regulations 2013.'],
  'equality-safeguarding.html': ['Equality & Safeguarding', 'Our commitments under the Equality Act 2010.'],
  'accessibility.html': ['Accessibility statement', 'How we aim to make this site and our courses accessible.'],
  'complaints.html': ['Complaints procedure', 'How to raise a complaint and what happens next.']
};
for (const [file, [t, d]] of Object.entries(POL)) add({
  file, title: t, group: '', desc: d,
  body: `<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / <span>${t}</span></div><h1>${t}</h1><p class="lead">${d}</p></div></section>
<section class="section"><div class="wrap prose"><p>${ph('Policy wording to be supplied')}</p><p>NextSkills Training UK is an independent training provider, not TfL, the Home Office or any government body.</p></div></section>`
});

for (const p of pages) writeFileSync(join(OUT, p.file), shell(p));
console.log(`Wrote ${pages.length} pages`);
