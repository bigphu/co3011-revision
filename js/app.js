'use strict';
(() => {
/* ---------- content and helpers ---------- */
const C = window.CONTENT, LABS = window.LABS, $ = s => document.querySelector(s), view = $('#view');
const Q = new Map(C.questions.map(q => [q.id, q])), CARD = new Map(C.cards.map(c => [c.id, c]));
const DRILL = new Map(C.drills.map(d => [d.id, d])), NOTE = new Map(C.notes.map(n => [n.topic, n]));
const chOf = x => x.topic.split('.')[0], chapters = C.chapters.filter(c => c.id !== 'L'), CH = new Map(C.chapters.map(c => [c.id, c]));
const chName = id => (/^\d/.test(id) ? id + ' ' : '') + CH.get(id).title;
const DAY = 864e5, LET = 'ABCD', plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const clock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const topicCmp = (a, b) => { const k = t => { const [c, n] = t.split('.'); return C.chapters.findIndex(x => x.id === c) * 100 + +n; }; return k(a) - k(b); };

/* ---------- pages: one panel per chapter plus the exam panel ---------- */
const pid = c => c === 'A' ? 'agile' : 'ch' + c, cid = p => p === 'agile' ? 'A' : p.slice(2);
const SUBS = [['theory', 'Theory'], ['cheat', 'Cheat sheet'], ['lab', 'Try it'], ['practice', 'Practice']];
const XSUBS = [['format', 'Format & strategy'], ['quiz', 'Slide quiz'], ['paperA', 'Paper A'], ['paperB', 'Paper B'], ['mock', 'Exam simulator'], ['cards', 'Flashcards'], ['lookup', 'Lookup tables'], ['progress', 'Progress']];
const PANELS = [...chapters.map(c => pid(c.id)), 'exam'], subsOf = p => p === 'exam' ? XSUBS : SUBS;

/* ---------- text rendering: small markup + KaTeX ---------- */
const tex = (t, d) => { try { return window.katex.renderToString(t, { displayMode: d, throwOnError: true }); } catch (e) { console.error('Formula: ' + t, e); return '<code>' + esc(t) + '</code>'; } };
const eq = m => m.split('\\qquad').map(x => `<span>${tex(x.trim(), true)}</span>`).join('');
function inline(s) {
  const keep = [], put = h => '\u0001' + (keep.push(h) - 1) + '\u0002';
  s = String(s).replace(/\\\$/g, () => put('$'));
  s = s.replace(/`([^`]+)`/g, (_, c) => put('<code>' + esc(c) + '</code>'));
  s = s.replace(/\$\$([^$]+)\$\$/g, (_, m) => put('<span class="eq">' + eq(m) + '</span>'));
  s = s.replace(/\$([^$]+)\$/g, (_, m) => put(tex(m, false)));
  let open = false;
  s = s.replace(/"/g, () => (open = !open) ? '“' : '”').replace(/(\w)'/g, '$1’');
  s = s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&lt;(\/?(?:sub|sup|br))&gt;/g, '<$1>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*?)\*/g, '<i>$1</i>').replace(/\^([^^\s]+)\^/g, '<sup>$1</sup>');
  return s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
}
const box = (cls, head, body) => `<div class="note ${cls}"><div class="note-h">${head}</div>${body}</div>`;
const figure = k => { const f = C.figures[k]; return `<figure class="dg ${f.size}"><div class="figw">${f.svg}</div><figcaption><span class="fig-no">Figure ${f.no}</span> ${inline(f.caption)}</figcaption></figure>`; };
function group(g) { // text between {{ and }}: a worked example or a self-test
  while (g.length && !g[0].trim()) g = g.slice(1);
  if (/^\*\*Self-test/.test(g[0] || '')) {
    const k = g.findIndex(l => /^\*\*Answers?/.test(l)), a = [g[0].replace(/^\*\*Self-test\.?\*\*\s*/, ''), ...g.slice(1, k < 0 ? g.length : k)];
    return box('tip', 'Self-test', md(a) + (k < 0 ? '' : `<details><summary>Show the answers</summary>${md([g[k].replace(/^\*\*Answers?\.?\*\*\s*/, ''), ...g.slice(k + 1)])}</details>`));
  }
  const i = g.findIndex(l => /^e\.g\. /.test(l));
  if (i < 0) return md(g);
  const b = g.slice(i); b[0] = b[0].slice(5);
  return md(g.slice(0, i)) + box('ex', 'Worked example', md(b));
}
function md(lines) {
  if (!Array.isArray(lines)) lines = String(lines).split('\n');
  let h = '', i = 0; const at = (re, k = i) => k < lines.length && re.test(lines[k]);
  while (i < lines.length) {
    const l = lines[i].trim(); let m;
    if (!l) { i++; continue; }
    if (l === '{{') { const g = []; i++; while (i < lines.length && lines[i].trim() !== '}}') g.push(lines[i++]); i++; h += group(g); continue; }
    if (l[0] === '|') {
      const rows = []; while (at(/^\s*\|/)) rows.push(lines[i++].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      const num = rows[0].map((_, j) => j > 0 && rows.slice(1).every(r => /^(\*\*)?[−+]?[\d.,]*[%∞–]?(\*\*)?$/.test(r[j] || ''))), topic = rows[0].map(c => c === 'Topic');
      const dt = rows[0].length > 2 && num.slice(1).every(Boolean) && !topic.some(Boolean);
      const cell = (t, r) => r.map((c, j) => { const go = t === 'td' && topic[j] && (c.match(/^(?:\d+|A)\.\d+/) || [])[0]; return `<${t}${num[j] && !dt && !topic[j] ? ' class="n"' : ''}>${go && NOTE.has(go) ? `<button class="linkb" type="button" data-act="note" data-v="${go}">${esc(c)}</button>` : inline(c)}</${t}>`; }).join('');
      h += `<div class="tbl"><table class="${dt ? 'dt' : 'cmp'}"><thead><tr>${cell('th', rows[0])}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${cell('td', r)}</tr>`).join('')}</tbody></table></div>`; continue;
    }
    if (at(/^\d+\. /)) { h += '<ol class="steps">'; while (at(/^\d+\. /)) h += `<li>${inline(lines[i++].replace(/^\d+\. /, ''))}</li>`; h += '</ol>'; continue; }
    if (at(/^- /)) { h += '<ul>'; while (at(/^- /)) h += `<li>${inline(lines[i++].slice(2))}</li>`; h += '</ul>'; continue; }
    i++;
    if (m = l.match(/^\$\$ (.*) \$\$$/)) h += `<div class="eq">${eq(m[1])}</div>`;
    else if (m = l.match(/^@@fig:(\w+)/)) h += figure(m[1]);
    else if (/^e\.g\. /.test(l)) { const g = [l.slice(5)]; while (at(/^[^|!{@$\s\d-]/) && !at(/^(\*\*[^*]+:\*\*$|e\.g\. )/)) g.push(lines[i++]); h += box('ex', 'Example', md(g)); }
    else if (/^! /.test(l)) h += box('warn', 'Watch out', `<p>${inline(l.slice(2))}</p>`);
    else if (m = l.match(/^\*\*([^*]+?):?\*\*:?$/)) h += `<h4 class="tt">${inline(m[1])}</h4>`;
    else if (/^[A-Z][^.]*:$/.test(l) && l.length < 70 && at(/^\d+\. /)) h += `<p class="stepname">${inline(l.slice(0, -1))}</p>`;
    else h += `<p>${inline(l)}</p>`;
  }
  return h;
}

/* ---------- saved state ---------- */
const KEY = 'co3011-revision-v1', allCh = () => chapters.map(c => c.id);
const fresh = () => ({ app: KEY, panel: PANELS[0], subs: {}, theme: '', hc: false, set: { n: 20, chs: allCh(), timer: true, mins: 0, sq: true, so: true }, cardSet: { chs: allCh(), wrong: false }, exam: null, q: {}, marks: {}, cards: {}, drills: {}, history: [] });
let saveOk = true;
function clean(d) { // accept only what the app knows, so old or edited files cannot break it
  const s = fresh(), obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, chs = a => Array.isArray(a) ? a.filter(c => allCh().includes(c)) : allCh(), int = (x, d = 0) => Number.isFinite(+x) ? Math.max(0, Math.round(+x)) : d;
  d = obj(d);
  if (PANELS.includes(d.panel)) s.panel = d.panel;
  for (const [k, v] of Object.entries(obj(d.subs))) if (PANELS.includes(k) && subsOf(k).some(x => x[0] === v)) s.subs[k] = v;
  if (['light', 'dark'].includes(d.theme)) s.theme = d.theme;
  s.hc = d.hc === true;
  const e = obj(d.set); s.set = { n: [10, 20, 40, 60].includes(e.n) || e.n === 'all' ? e.n : 20, chs: chs(e.chs), timer: e.timer !== false, mins: int(e.mins), sq: e.sq !== false, so: e.so !== false };
  const c = obj(d.cardSet); s.cardSet = { chs: chs(c.chs), wrong: !!c.wrong };
  for (const [k, v] of Object.entries(obj(d.q))) if (Q.has(k) && v) s.q[k] = { n: int(v.n), ok: int(v.ok), last: v.last ? 1 : 0, t: int(v.t) };
  for (const [k, v] of Object.entries(obj(d.cards))) if (CARD.has(k) && v) s.cards[k] = { b: Math.min(5, Math.max(1, int(v.b, 1))), d: int(v.d), w: !!v.w };
  for (const [k, v] of Object.entries(obj(d.drills))) if (DRILL.has(k) && v) { s.drills[k] = { step: Math.min(int(v.step), DRILL.get(k).steps.length) }; if (v.res === 'ok') s.marks[k] = 'got'; if (v.res === 'slip') s.marks[k] = 'rev'; } // res: first version of the app
  for (const [k, v] of Object.entries(obj(d.marks))) if ((Q.has(k) || DRILL.has(k)) && ['got', 'rev'].includes(v)) s.marks[k] = v;
  s.history = (Array.isArray(d.history) ? d.history : []).filter(Boolean).slice(-30).map(h => ({ t: int(h.t), n: int(h.n), ok: int(h.ok), s: int(h.s), name: String(h.name || '').slice(0, 40) }));
  const perm = o => Array.isArray(o) && o.length === 4 && [0, 1, 2, 3].every(i => o.includes(i)), ans = x => [0, 1, 2, 3].includes(x) ? x : null, x = d.exam;
  if (x && Array.isArray(x.ids) && x.ids.length && x.ids.every(i => Q.has(i)) && Array.isArray(x.ord) && x.ord.length === x.ids.length && x.ord.every(perm) && Array.isArray(x.ans)) s.exam = { name: String(x.name || 'Mock exam').slice(0, 40), ids: x.ids, ord: x.ord, ans: x.ids.map((_, i) => ans(x.ans[i])), flag: x.ids.map((_, i) => Array.isArray(x.flag) && !!x.flag[i]), cur: Math.min(int(x.cur), x.ids.length - 1), start: int(x.start), limit: int(x.limit), done: !!x.done, used: int(x.used) };
  return s;
}
let S; try { S = clean(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; } catch (e) { saveOk = false; } }
function record(id, ok) { const r = S.q[id] || (S.q[id] = { n: 0, ok: 0, last: 0, t: 0 }); r.n++; if (ok) r.ok++; r.last = ok ? 1 : 0; r.t = Date.now(); }
const sub = () => S.subs[S.panel] || subsOf(S.panel)[0][0], here = (p, s) => S.panel === p && sub() === s;

/* ---------- dialogs ---------- */
const say = t => { $('#say').textContent = t; };
function ask(title, text, buttons) {
  const d = $('#ask'); d.innerHTML = `<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}" type="button">${esc(b.t)}</button>`).join('')}</div>`;
  d.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; d.close(); const f = buttons[+b.dataset.i].f; if (f) f(); };
  d.showModal();
}
const strip = s => s.replace(/\$\$[^$]*\$\$|\$[^$]*\$/g, '…').replace(/@@\w+:\w+|[*`{}|]|e\.g\. /g, ' ').replace(/\\\$/g, '$').replace(/\s+/g, ' ');
const plain = new Map(C.notes.map(n => [n.topic, strip(n.body.join(' ') + ' ' + (n.why || ''))]));
function searchBox() {
  const d = $('#search'); d.innerHTML = `<h2>Search the notes</h2><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="For example: free float" autocomplete="off"><div id="hits"></div><div class="row"><button class="btn" type="button" data-x="close">Close</button></div>`;
  const run = () => {
    const w = $('#q').value.toLowerCase().split(/\s+/).filter(Boolean), out = $('#hits'); if (!w.length) { out.innerHTML = '<p class="small">Topics that contain all your words appear here.</p>'; return; }
    const rank = n => { const t = n.title.toLowerCase(); return w.every(x => t.includes(x)) ? 0 : plain.get(n.topic).toLowerCase().includes(w.join(' ')) ? 1 : 2; };
    const r = C.notes.filter(n => { const t = (n.topic + ' ' + n.title + ' ' + plain.get(n.topic)).toLowerCase(); return w.every(x => t.includes(x)); }).map(n => [rank(n), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const re = new RegExp('(' + w.map(x => esc(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    out.innerHTML = `<p class="small" role="status">${r.length ? plural(r.length, 'topic') + ' found' + (r.length > 15 ? ', first 15 shown' : '') : 'Nothing found. Try one shorter word.'}</p><ul class="hits">${r.slice(0, 15).map(n => { const t = plain.get(n.topic), l = t.toLowerCase(); let i = l.indexOf(w.join(' ')); if (i < 0) i = Math.max(0, l.indexOf(w[0])); const a = Math.max(0, i - 60); return `<li><button type="button" data-t="${n.topic}"><b>${n.topic} ${inline(n.title)}</b><span>${a ? '… ' : ''}${esc(t.slice(a, a + 170)).replace(re, '<mark>$1</mark>')} …</span></button></li>`; }).join('')}</ul>`;
  };
  d.oninput = run; d.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'q') { const b = d.querySelector('[data-t]'); if (b) b.click(); } };
  d.onclick = e => { const b = e.target.closest('[data-t]'); if (b) { d.close(); goNote(b.dataset.t); } else if (e.target === d || e.target.dataset.x) d.close(); };
  run(); d.showModal(); $('#q').focus();
}

/* ---------- shared pieces ---------- */
const noteBtn = t => `<button class="linkb" type="button" data-act="note" data-v="${t}">Theory ${t}: ${inline(NOTE.get(t).title)}</button>`;
const bar = (label, ok, n) => `<div><span>${label}</span><span class="track" aria-hidden="true"><i style="width:${pct(ok, n)}%"></i></span><span class="v">${ok}/${n} · ${pct(ok, n)}%</span></div>`;
const chips = (name, sel, count) => `<div class="chips">${chapters.map(c => `<label class="pick"><input type="checkbox" data-chs="${name}" value="${c.id}" ${sel.includes(c.id) ? 'checked' : ''}>${/^\d/.test(c.id) ? c.id + ' ' : ''}${esc(c.short)} <small>${count(c.id)}</small></label>`).join('')}</div><div class="row"><button class="btn" type="button" data-act="chall" data-v="${name}">Select all</button><button class="btn" type="button" data-act="chnone" data-v="${name}">Clear</button></div>`;
const chSet = { set: () => S.set, cardSet: () => S.cardSet };
const order = on => on ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
const markBtns = id => `<div class="mark"><button type="button" class="got" data-act="mark" data-v="${id}|got" aria-pressed="${S.marks[id] === 'got'}">✓ Got it</button><button type="button" class="rev" data-act="mark" data-v="${id}|rev" aria-pressed="${S.marks[id] === 'rev'}">↻ Review</button></div>`;
const markCls = id => S.marks[id] === 'got' ? ' is-got' : S.marks[id] === 'rev' ? ' is-rev' : '';
// options after answering: every option says why it is right or wrong
const solved = (q, ord, a) => `<div class="opts">${ord.map((o, i) => { const right = o === q.answer, mine = o === a; return `<button type="button" disabled class="${right ? 'right' : mine ? 'wrong' : ''}"><span class="ol">${LET[i]}</span><span class="ot">${right || mine ? `<span class="tag">${right ? mine ? 'Your answer, correct' : 'Correct answer' : 'Your answer, wrong'}</span>` : ''}${inline(q.options[o])}<span class="ow">${inline(q.why[o])}</span></span></button>`; }).join('')}</div>`;

/* ---------- practice lists (chapters, slide quiz, papers, weak topics) ---------- */
let picks = {}, hints = {}, showAll = false, filt = 'all', custom = null;
const ORD = [0, 1, 2, 3];
function qItem(q, no, tag) {
  const a = q.id in picks ? picks[q.id] : null, open = a === null && !showAll;
  return `<div class="q-item mcq${markCls(q.id)}" id="i-${q.id}" data-q="${q.id}" data-no="${no}" ${tag ? 'data-tag="1"' : ''} tabindex="-1"><div class="q"><span class="qn">${no}</span><div class="qt">${md(q.question)}</div>${tag ? `<span class="qtag">${esc(CH.get(chOf(q)).short)}</span>` : ''}</div>
  ${open ? `<div class="opts">${ORD.map(i => `<button type="button" data-act="pick" data-v="${q.id}|${i}"><span class="ol">${LET[i]}</span><span class="ot">${inline(q.options[i])}</span></button>`).join('')}</div>${hints[q.id] ? `<p class="hint"><b>Hint.</b> ${inline(q.hint)}</p>` : ''}`
    : `${solved(q, ORD, a)}<div class="sol"><b>Answer: ${LET[q.answer]}.</b> ${a === null ? '' : a === q.answer ? 'You were right.' : 'Read why your option is wrong above.'}${q.source ? ` <span class="small">Source: ${esc(q.source)}</span>` : ''}</div>`}
  <div class="q-foot">${open ? (q.hint && !hints[q.id] ? `<button class="linkb" type="button" data-act="hint" data-v="${q.id}">Hint</button>` : '') : `${noteBtn(q.topic)}${a !== null ? `<button class="linkb" type="button" data-act="again" data-v="${q.id}">Try again</button>` : ''}`}${markBtns(q.id)}</div></div>`;
}
function dItem(d, no) {
  const n = d.steps.length, st = showAll ? n : (S.drills[d.id] || { step: 0 }).step;
  return `<div class="q-item wq${markCls(d.id)}" id="i-${d.id}" data-d="${d.id}" data-no="${no}" tabindex="-1"><div class="q"><span class="qn">${no}</span><div class="qt"><h4 class="wt">${esc(d.title)}</h4>${md(d.question)}</div><span class="qtag">${/variant/i.test(d.source) ? 'new numbers' : 'from the slides'}</span></div>
  ${st ? `<div class="sol"><ol class="steps">${d.steps.slice(0, st).map(s => `<li>${md(s)}</li>`).join('')}</ol>${st === n ? box('warn', 'Where marks are lost', `<ul>${d.markScheme.map(s => `<li>${inline(s)}</li>`).join('')}</ul>`) + `<p class="small">Source: ${esc(d.source)}</p>` : ''}</div>` : ''}
  ${showAll ? '' : `<div class="row">${st < n ? `<button class="btn primary" type="button" data-act="step" data-v="${d.id}">${st ? `Show next step (${st + 1} of ${n})` : 'Show first step'}</button><button class="btn" type="button" data-act="steps" data-v="${d.id}">Show solution</button>` : ''}${st ? `<button class="btn" type="button" data-act="unstep" data-v="${d.id}">Hide solution</button>` : ''}</div>`}
  <div class="q-foot">${st === n ? noteBtn(d.topic) : ''}${markBtns(d.id)}</div></div>`;
}
const FILT = [['all', 'All questions'], ['rev', '↻ To review'], ['got', '✓ Got it'], ['none', 'Unmarked'], ['new', 'Not answered yet'], ['wrong', 'Answered wrong before']];
const passes = x => filt === 'all' || (filt === 'none' ? !S.marks[x.id] : filt === 'new' ? !S.q[x.id] && !(S.drills[x.id] || {}).step : filt === 'wrong' ? S.q[x.id] && S.q[x.id].ok < S.q[x.id].n : S.marks[x.id] === filt);
const progText = all => `${all.filter(x => S.marks[x.id] === 'got').length} got it · ${all.filter(x => S.marks[x.id] === 'rev').length} to review · ${all.length} total`;
let shown = [];
function practice(groups, tag) { // groups: [heading, items]
  shown = groups.flatMap(g => g[1]); let no = 0, any = false;
  const body = groups.map(([h, items]) => { const r = items.map(x => { no++; return passes(x) ? (x.options ? qItem(x, no, tag) : dItem(x, no)) : ''; }).join(''); if (r) any = true; return r ? `<h3>${h}</h3>${r}` : ''; }).join('');
  return `<div class="pbar"><label class="switch"><input type="checkbox" data-showall ${showAll ? 'checked' : ''}> Show all solutions</label><label>Filter <select data-filter>${FILT.map(([v, t]) => `<option value="${v}" ${filt === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><span class="grow"></span><span class="prog">${progText(shown)}</span></div>
  <p class="keys"><span class="kbd">A</span>–<span class="kbd">D</span> or <span class="kbd">1</span>–<span class="kbd">4</span> answer the question on screen · <span class="kbd">Enter</span> next question or next step</p>${any ? body : '<p class="empty">No question matches this filter.</p>'}`;
}
function redo(id) { const el = document.getElementById('i-' + id); if (!el) return; const t = document.createElement('div'); t.innerHTML = Q.has(id) ? qItem(Q.get(id), el.dataset.no, el.dataset.tag) : dItem(DRILL.get(id), el.dataset.no); const n = t.firstElementChild; el.replaceWith(n); fit(); const p = $('.prog'); if (p) p.textContent = progText(shown); return n; }
function pick(id, i) { if (id in picks || showAll) return; picks[id] = i; record(id, i === Q.get(id).answer); save(); const n = redo(id); n.focus({ preventScroll: true }); say(i === Q.get(id).answer ? 'Correct' : 'Wrong. The answer is ' + LET[Q.get(id).answer]); }

/* ---------- chapter pages ---------- */
function vTheory(c) {
  return C.notes.filter(n => chOf(n) === c.id).map(n => {
    const b = md(n.body), k = b.search(/<div class="note (ex|tip|warn)"/), why = n.why ? `<div class="why"><div class="why-h">Why it works</div><p>${inline(n.why)}</p></div>` : '';
    return `<h3 id="t-${n.topic.replace('.', '-')}"><span class="tno">${n.topic}</span>${inline(n.title)}</h3>${k < 0 ? b + why : b.slice(0, k) + why + b.slice(k)}`;
  }).join('');
}
function vCheat(c) {
  const rows = [['symbols', 'Symbols'], ['from', 'Comes from'], ['watch', 'Watch out'], ['example', 'Example']];
  return `<h3>${esc(c.short)} at a glance</h3><div class="fgrid">${C.sheet.filter(s => s.chapter === c.id).map(s => `<div class="fcard"><h4>${inline(s.title)}</h4><div class="fx-main">${inline(s.main)}</div><dl class="fx">${rows.filter(r => s[r[0]]).map(r => `<dt>${r[1]}</dt><dd>${inline(s[r[0]])}</dd>`).join('')}</dl></div>`).join('')}</div>`
    + C.which.filter(w => w.chapter === c.id).map(w => `<h3>${esc(w.title)}</h3><div class="tbl"><table class="cmp"><thead><tr>${w.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${w.rows.map(r => `<tr>${r.map(x => `<td>${inline(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
}
const labOf = (c, id) => LABS[c].find(l => l.id === id);
function vLab(c) {
  return LABS[c.id].map(l => {
    const id = `lab-${c.id}-${l.id}`, field = f => { const a = `id="${id}-${f.id}" data-f="${f.id}"`; return `<label class="f-${f.type}">${f.label}${f.type === 'area' ? `<textarea ${a} rows="${Math.min(9, f.value.split('\n').length + 1)}" spellcheck="false">${esc(f.value)}</textarea>` : f.type === 'sel' ? `<select ${a}>${f.opts.map(o => `<option ${o === f.value ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<input ${a} type="${f.type === 'num' ? 'number' : 'text'}" ${f.type === 'num' ? 'step="any" inputmode="decimal"' : ''} value="${esc(f.value)}">`}</label>`; };
    return `<h3>${esc(l.title)}</h3><div class="lab" id="${id}" data-lab="${c.id}|${l.id}"><h4>${esc(l.sub)}</h4>${l.sort
      ? `<div class="sort">${shuffle(l.sort.map((_, i) => i)).map(i => `<label class="s-row" data-i="${i}"><span>${esc(l.sort[i][0])}</span><select><option value="">Choose …</option>${l.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}</div><div class="row"><button class="btn primary" type="button" data-act="check">Check</button><button class="btn" type="button" data-act="resort">Start again</button></div><div class="out" role="status"></div>`
      : `<div class="row">${l.fields.map(field).join('')}</div><button class="btn primary" type="button" data-act="calc">Calculate</button><div class="out" aria-live="polite"></div>`}</div>`;
  }).join('');
}
function calc(el) {
  const [c, id] = el.dataset.lab.split('|'), l = labOf(c, id), out = el.querySelector('.out'), v = {};
  try {
    for (const f of l.fields) { const x = el.querySelector(`[data-f="${f.id}"]`).value; v[f.id] = f.type === 'num' ? (x.trim() === '' ? NaN : +x) : x; if (f.type === 'num' && !Number.isFinite(v[f.id])) throw new Error(`Enter a number for “${f.label}”.`); }
    out.innerHTML = l.run(v);
  } catch (e) { out.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
}
function check(el) {
  const [c, id] = el.dataset.lab.split('|'), l = labOf(c, id); let ok = 0;
  el.querySelectorAll('.s-row').forEach(r => { const a = l.sort[+r.dataset.i][1], s = r.querySelector('select').value, good = s === a; if (good) ok++; r.classList.toggle('ok', good); r.classList.toggle('no', !good); const f = r.querySelector('.fb'); if (f) f.remove(); if (!good) r.insertAdjacentHTML('beforeend', `<span class="fb">Right answer: ${esc(a)}</span>`); });
  el.querySelector('.out').innerHTML = `<p><b>${ok} of ${l.sort.length} correct.</b></p>`;
}
function vChapter(c, s) {
  if (s === 'theory') return vTheory(c); if (s === 'cheat') return vCheat(c); if (s === 'lab') return vLab(c);
  const q = C.questions.filter(x => chOf(x) === c.id), d = C.drills.filter(x => chOf(x) === c.id), k = C.cards.filter(x => chOf(x) === c.id && isDue(x)).length;
  return practice([['Concept check', q], ...(d.length ? [['Written problems', d]] : [])]) + `<h3>Flashcards</h3><p>${k ? `${plural(k, 'card')} of this chapter ${k === 1 ? 'is' : 'are'} due.` : 'No card of this chapter is due now.'}</p><button class="btn" type="button" data-act="chcards" data-v="${c.id}">Open the flashcards of this chapter</button>`;
}

/* ---------- exam panel: format, papers ---------- */
const share = ids => chapters.map(c => [c, ids.filter(i => chOf(Q.get(i)) === c.id).length]);
const mins60 = C.meta.examQuestions * C.meta.secondsPerQuestion / 60;
function vFormat() {
  const pa = share(C.papers[0].questions);
  return `<p class="ch-intro">The final is a <b>multiple-choice exam with ${C.meta.examQuestions} questions</b>. Printed and written material is allowed without a limit. So practise finding things fast: know where each table is, and do the calculations by hand at least once.</p>
  <h3>Exam facts</h3><div class="tbl"><table class="cmp"><thead><tr><th>Item</th><th>Detail</th></tr></thead><tbody><tr><td>Course</td><td>${esc(C.meta.course)} (${C.meta.code})</td></tr><tr><td>Format</td><td>${C.meta.examQuestions} multiple-choice questions</td></tr><tr><td>Allowed</td><td>Unlimited printed or written material</td></tr><tr><td>Coverage here</td><td>All 13 chapters and the Agile and Scrum deck</td></tr></tbody></table></div>
  ${box('warn', 'What is assumed', `<p>The exam time was not given. This site uses ${C.meta.secondsPerQuestion} seconds per question, which is ${mins60} minutes for ${C.meta.examQuestions} questions. You can change it in the Exam simulator. The number of questions per chapter was not given either. The papers follow the size of each chapter in the question bank. Check whether a calculator is allowed.</p>`)}
  <h4 class="tt">Questions per chapter in Papers A and B</h4><div class="tbl"><table class="dt"><thead><tr><th>Chapter</th>${pa.map(([c]) => `<th>${c.id}</th>`).join('')}</tr></thead><tbody><tr><td>Questions</td>${pa.map(x => `<td>${x[1]}</td>`).join('')}</tr></tbody></table></div>
  <h3>What a typical question asks</h3><div class="grid2">
  <div class="card"><h4>Term from a clue</h4><p>One word in the text points to one term: “workshop” → JAD, “third party keeps the code” → escrow. Use the <b>Which …?</b> table at the end of each cheat sheet.</p></div>
  <div class="card"><h4>Look-alike terms</h4><p>Two options are nearly the same: monitoring or controlling, enlargement or enrichment, review or retrospective. Read the “Watch out” boxes.</p></div>
  <div class="card"><h4>Short calculation</h4><p>Float, NPV, function points, z value, earned value, velocity. The wrong options are the usual mistakes, so write the formula first.</p></div>
  <div class="card"><h4>What should … do next?</h4><p>Mostly Agile questions about roles. Decide first who is responsible: Product Owner, Scrum Master or Development Team.</p></div></div>
  <h3>Bring on paper</h3><ul><li>The printed cheat sheet, with tabs on 5.8 (COCOMO II), 6.4 (network), 7.6 (z value) and 9.4 (earned value).</li><li>The lookup tables: formulas, clue words, names, numbers.</li><li>Squared paper for networks and running totals.</li></ul>
  ${C.strategy.slice().reverse().map(s => `<h3>${inline(s.title)}</h3>${md(s.body)}`).join('')}`;
}
function vPaper(id) {
  const p = C.papers.find(x => x.id === id), ids = p.questions.map(i => Q.get(i));
  return `<p class="ch-intro">${ids.length} questions, ordered by chapter. ${id === 'A' ? 'No question of this paper is in Paper B.' : 'No question of this paper is in Paper A.'} Answer here with instant feedback, or sit the paper against the clock.</p><div class="row"><button class="btn primary big" type="button" data-act="sit" data-v="${id}">Sit Paper ${id} under exam conditions</button></div>` + practice(chapters.map(c => [chName(c.id), ids.filter(q => chOf(q) === c.id)]).filter(g => g[1].length));
}
function vQuiz() {
  const q = C.questions.filter(x => /^Slide quiz/.test(x.source || '')), d = C.drills.filter(x => /^Slide/.test(x.source));
  return `<p class="ch-intro">The questions that the slides themselves ask: the quiz in the Agile and Scrum deck, and the worked examples and exercises of the chapters.</p>` + practice([['Quiz in the Agile and Scrum slides', q], ['Exercises and examples in the chapters', d]], true);
}

/* ---------- exam simulator ---------- */
const poolOf = chs => C.questions.filter(q => chs.includes(chOf(q)));
const examN = () => { const p = poolOf(S.set.chs).length; return S.set.n === 'all' ? p : Math.min(S.set.n, p); };
const autoMins = (n = examN()) => Math.max(1, Math.round(n * C.meta.secondsPerQuestion / 60));
function sample(chs, n) { // keep every chapter in proportion to its share of the bank
  const pool = poolOf(chs); if (n >= pool.length) return pool.map(q => q.id);
  const g = chs.map(c => ({ ids: shuffle(pool.filter(q => chOf(q) === c).map(q => q.id)) })).filter(x => x.ids.length);
  g.forEach(x => { const e = x.ids.length * n / pool.length; x.k = Math.floor(e); x.r = e - x.k + Math.random() * 1e-3; });
  let left = n - g.reduce((a, x) => a + x.k, 0); g.slice().sort((a, b) => b.r - a.r).forEach(x => { if (left > 0 && x.k < x.ids.length) { x.k++; left--; } });
  const pick = new Set(g.flatMap(x => x.ids.slice(0, x.k))); return pool.filter(q => pick.has(q.id)).map(q => q.id);
}
function startExam(ids, mins, name) {
  const go = () => { const l = S.set.sq ? shuffle(ids) : ids; S.exam = { name, ids: l, ord: l.map(() => order(S.set.so)), ans: l.map(() => null), flag: l.map(() => false), cur: 0, start: Date.now(), limit: S.set.timer ? mins * 60 : 0, done: false, used: 0 }; nav('exam', 'mock', true); };
  if (S.exam && !S.exam.done) ask('Start a new exam?', `“${S.exam.name}” is still running. A new exam deletes its answers.`, [{ t: 'Continue the running exam', f: () => nav('exam', 'mock', true) }, { t: 'Start the new exam', cls: 'danger', f: go }]); else go();
}
let reviewFilter = 'all';
function finishExam(late) {
  const x = S.exam; if (!x || x.done) return; x.done = true; x.used = Math.round((Date.now() - x.start) / 1000); if (x.limit) x.used = Math.min(x.used, x.limit);
  let ok = 0; x.ids.forEach((id, i) => { if (x.ans[i] === null) return; const r = x.ans[i] === Q.get(id).answer; if (r) ok++; record(id, r); });
  S.history.push({ t: Date.now(), n: x.ids.length, ok, s: x.used, name: x.name }); S.history = S.history.slice(-30); reviewFilter = 'all';
  document.querySelectorAll('dialog[open]').forEach(d => d.close()); nav('exam', 'mock', true); say(late ? 'Time is up. The exam was submitted.' : 'Exam submitted.');
}
function trySubmit() {
  const x = S.exam, open = x.ans.filter(a => a === null).length, fl = x.flag.filter(Boolean).length;
  const t = (open ? `${plural(open, 'question')} without an answer. ` : 'Every question has an answer. ') + (fl ? `${plural(fl, 'question')} marked for review. ` : '') + 'You cannot change answers after submitting.';
  ask('Submit the exam?', t, [{ t: 'Keep working', f: () => { if (open) { x.cur = x.ans.indexOf(null); save(); render(); } } }, { t: open ? `Submit with ${open} unanswered` : 'Submit', cls: open ? 'danger' : 'primary', f: () => finishExam() }]);
}
function vMock() {
  const x = S.exam;
  if (!x) {
    const n = examN(), p = poolOf(S.set.chs).length;
    return `<p class="ch-intro">A new selection of questions every time, one per screen, with a clock and no feedback until you submit.</p><h3>Set up the exam</h3>
    <fieldset><legend>Number of questions</legend><div class="chips">${[10, 20, 40, 60, 'all'].map(v => `<label class="pick"><input type="radio" name="n" data-set="n" value="${v}" ${S.set.n === v ? 'checked' : ''}>${v === 'all' ? `All ${p}` : v === 60 ? '60 (real exam)' : v}</label>`).join('')}</div></fieldset>
    <fieldset><legend>Chapters</legend>${chips('set', S.set.chs, c => poolOf([c]).length)}</fieldset>
    <fieldset><legend>Options</legend><div class="chips"><label class="pick"><input type="checkbox" data-set="timer" ${S.set.timer ? 'checked' : ''}>Timer</label>${S.set.timer ? `<label class="row" style="margin:0"><input class="num" id="mins" type="number" min="1" max="300" inputmode="numeric" data-set="mins" value="${S.set.mins || autoMins()}"> minutes</label>` : ''}<label class="pick"><input type="checkbox" data-set="sq" ${S.set.sq ? 'checked' : ''}>Shuffle questions</label><label class="pick"><input type="checkbox" data-set="so" ${S.set.so ? 'checked' : ''}>Shuffle answer options</label></div>${S.set.timer ? `<p class="small">Preset: ${C.meta.secondsPerQuestion} seconds per question. This is an assumption; type your real time if you know it.</p>` : ''}</fieldset>
    ${n && S.set.n !== 'all' && n < S.set.n ? `<p>Only ${n} questions are available in these chapters.</p>` : ''}
    <button class="btn primary big" type="button" data-act="exstart" ${n ? '' : 'disabled'}>${n ? `Start exam with ${plural(n, 'question')}` : 'Choose at least one chapter'}</button>`;
  }
  if (!x.done) {
    const i = x.cur, q = Q.get(x.ids[i]), ord = x.ord[i], left = x.ans.filter(a => a === null).length, fl = x.flag.filter(Boolean).length;
    return `<div class="pbar exam-bar"><b>${esc(x.name)}</b><span>${x.ids.length - left} answered · ${left} open${fl ? ` · ${fl} marked` : ''}</span><span class="grow"></span><span class="clock" data-clock></span><button class="btn" type="button" data-act="exsubmit">Submit exam</button></div>
    <div class="exam-grid"><div class="q-item" data-exam><div class="q"><span class="qn"><span class="sr">Question </span>${i + 1}</span><div class="qt">${md(q.question)}</div><button class="btn" type="button" data-act="flag" aria-pressed="${x.flag[i]}">${x.flag[i] ? '⚑ Marked' : '⚐ Mark for review'}</button></div>
    <div class="opts" role="radiogroup" aria-label="Answer options">${ord.map((o, k) => `<button type="button" role="radio" aria-checked="${x.ans[i] === o}" class="${x.ans[i] === o ? 'sel' : ''}" data-act="exans" data-v="${o}"><span class="ol">${LET[k]}</span><span class="ot">${inline(q.options[o])}</span></button>`).join('')}</div>
    <div class="row"><button class="btn" type="button" data-act="exgo" data-v="${i - 1}" ${i ? '' : 'disabled'}>← Previous</button>${i < x.ids.length - 1 ? `<button class="btn primary" type="button" data-act="exgo" data-v="${i + 1}">Next →</button>` : '<button class="btn primary" type="button" data-act="exsubmit">Submit exam</button>'}<span class="small">${i + 1} of ${x.ids.length}</span></div>
    <p class="keys"><span class="kbd">A</span>–<span class="kbd">D</span> or <span class="kbd">1</span>–<span class="kbd">4</span> choose · <span class="kbd">Enter</span> next · <span class="kbd">F</span> mark for review</p></div>
    <div class="navg" role="group" aria-label="Question navigator">${x.ids.map((_, k) => `<button type="button" data-act="exgo" data-v="${k}" class="${x.ans[k] !== null ? 'done' : ''} ${x.flag[k] ? 'flag' : ''} ${k === i ? 'cur' : ''}" aria-label="Question ${k + 1}, ${x.ans[k] !== null ? 'answered' : 'open'}${x.flag[k] ? ', marked' : ''}" ${k === i ? 'aria-current="true"' : ''}>${k + 1}</button>`).join('')}</div></div>`;
  }
  const res = x.ids.map((id, i) => ({ q: Q.get(id), i, a: x.ans[i], ok: x.ans[i] === Q.get(id).answer })), ok = res.filter(r => r.ok).length, open = res.filter(r => r.a === null).length, bad = res.length - ok;
  const show = res.filter(r => reviewFilter === 'all' || (reviewFilter === 'wrong' ? !r.ok : x.flag[r.i]));
  return `<h3>Result: ${esc(x.name)}</h3><div class="pbar"><span class="score">${ok} / ${res.length} correct → <span class="big">${pct(ok, res.length)}%</span></span><span>Time ${clock(x.used)}${x.limit ? ` of ${clock(x.limit)}` : ''}</span>${open ? `<span>${open} not answered</span>` : ''}</div>
  ${open ? '<p class="small">Unanswered questions count as wrong in this score, but they are not added to your progress.</p>' : ''}
  <div class="row">${bad ? `<button class="btn primary" type="button" data-act="exretry">Retry only my ${plural(bad, 'wrong answer')}</button>` : ''}<button class="btn ${bad ? '' : 'primary'}" type="button" data-act="exnew">New exam</button></div>
  <h3>Score per chapter</h3><div class="bars">${chapters.map(c => { const r = res.filter(r => chOf(r.q) === c.id); return r.length ? bar(esc(chName(c.id)), r.filter(r => r.ok).length, r.length) : ''; }).join('')}</div>
  <h3>Review</h3><div class="chips">${[['all', `All ${res.length}`], ['wrong', `Wrong ${bad}`], ['flag', `Marked ${x.flag.filter(Boolean).length}`]].map(([v, t]) => `<label class="pick"><input type="radio" name="rf" data-rf value="${v}" ${reviewFilter === v ? 'checked' : ''}>${t}</label>`).join('')}</div>
  ${show.map(r => `<div class="q-item mcq${markCls(r.q.id)}" data-res="${r.q.id}"><div class="q"><span class="qn">${r.i + 1}</span><div class="qt">${md(r.q.question)}</div><span class="qtag">${r.a === null ? 'not answered' : esc(CH.get(chOf(r.q)).short)}</span></div>${solved(r.q, x.ord[r.i], r.a)}<div class="q-foot">${noteBtn(r.q.topic)}${markBtns(r.q.id)}</div></div>`).join('') || '<p class="empty">No questions here.</p>'}`;
}

/* ---------- flashcards (Leitner) ---------- */
const GAP = [0, 1, 3, 7, 14, 30]; // days until the next look for boxes 1-5
let deck = null;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const isDue = c => !S.cards[c.id] || S.cards[c.id].d <= Date.now();
const cardPool = () => C.cards.filter(c => S.cardSet.chs.includes(chOf(c)) && (!S.cardSet.wrong || (S.cards[c.id] || {}).w));
const boxOf = (id, v) => { const b = (S.cards[id] || { b: 1 }).b; return v === 1 ? 1 : v === 2 ? b : Math.min(5, b + v - 2); };
const gap = (id, v) => v === 1 ? 'this round' : v === 2 ? '1 day' : plural(GAP[boxOf(id, v)], 'day');
function startDeck(all) { const p = cardPool().filter(c => all || isDue(c)); if (!p.length) return; deck = { ids: shuffle(p.map(c => c.id)), i: 0, up: false, n: 0, total: p.length }; render(); }
function rate(v) {
  const id = deck.ids[deck.i], b = boxOf(id, v), old = S.cards[id] || {};
  S.cards[id] = { b, d: v === 1 ? Date.now() : today() + DAY * (v === 2 ? 1 : GAP[b]), w: v === 1 ? true : !!old.w && b < 3 };
  if (v === 1) deck.ids.push(id); else deck.n++;
  deck.i++; deck.up = false; save(); render();
}
function vCards() {
  if (deck && deck.i >= deck.ids.length) { const n = deck.n, due = C.cards.filter(isDue).length; deck = null; return `<h3>Round finished</h3><p>You learned ${plural(n, 'card')}. ${due ? `${due} more are due in all chapters.` : 'Nothing else is due today.'}</p><button class="btn primary" type="button" data-act="cdback">Back to the cards</button>`; }
  if (deck) { const c = CARD.get(deck.ids[deck.i]); return `<div class="pbar"><span>${deck.n} of ${deck.total} learned</span><span>${esc(chName(chOf(c)))} · box ${(S.cards[c.id] || { b: 1 }).b}</span><span class="grow"></span><button class="btn" type="button" data-act="cdback">End round</button></div>
    <button class="flip" id="flip" type="button" data-act="flip" aria-live="polite"><span class="side">${deck.up ? 'Answer' : 'Question'}</span>${deck.up ? `<span>${inline(c.back)}</span><span class="whyline">${inline(c.why)}</span>` : `<span>${inline(c.front)}</span>`}</button>
    ${deck.up ? `<div class="rate">${['Again', 'Hard', 'Good', 'Easy'].map((t, i) => `<button class="btn" type="button" data-act="rate" data-v="${i + 1}">${t}<small>${gap(c.id, i + 1)}</small></button>`).join('')}</div>${noteBtn(c.topic)}` : '<div class="row"><button class="btn primary big" type="button" data-act="flip">Show answer</button></div>'}
    <p class="keys"><span class="kbd">Space</span> flip${deck.up ? ' · <span class="kbd">1</span>–<span class="kbd">4</span> rate' : ''}</p>`; }
  const p = cardPool(), due = p.filter(isDue).length;
  return `<p class="ch-intro">Cards you know move to a higher box and come back later (after ${GAP.slice(1, 5).join(', ')} or ${GAP[5]} days). “Again” sends a card back to box 1.</p><h3>Choose cards</h3>
  <fieldset><legend>Chapters</legend>${chips('cardSet', S.cardSet.chs, c => C.cards.filter(k => chOf(k) === c && isDue(k)).length + ' due')}</fieldset>
  <label class="pick"><input type="checkbox" data-wrongcards ${S.cardSet.wrong ? 'checked' : ''}>Only cards I got wrong</label><p class="small">These are cards you rated “Again” that are not yet back in box 3.</p>
  <div class="row"><button class="btn primary big" type="button" data-act="cdstart" ${due ? '' : 'disabled'}>${due ? `Study ${plural(due, 'due card')}` : p.length ? 'Nothing is due' : 'No cards match'}</button>${p.length > due ? `<button class="btn" type="button" data-act="cdall">Study all ${p.length}</button>` : ''}</div>`;
}

/* ---------- lookup and progress ---------- */
const vLookup = () => `<p class="ch-intro">${inline(CH.get('L').intro)} The last table lists where the slides disagree with the maths.</p>` + C.notes.filter(n => chOf(n) === 'L').map(n => `<h3 id="t-${n.topic.replace('.', '-')}">${inline(n.title)}</h3>${md(n.body)}`).join('');
let topicsAll = false;
const acc = f => { let n = 0, ok = 0; for (const [id, r] of Object.entries(S.q)) if (f(Q.get(id))) { n += r.n; ok += r.ok; } return { n, ok }; };
const topicStats = () => [...new Set(Object.keys(S.q).map(id => Q.get(id).topic))].map(t => ({ t, ...acc(q => q.topic === t) })).sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n || topicCmp(a.t, b.t));
const weak = () => topicStats().filter(x => x.ok / x.n < .8).slice(0, 6);
function vProgress() {
  if (custom) return `<button class="linkb" type="button" data-act="uncustom">← Back to my progress</button>` + practice([[custom.name, custom.ids.map(i => Q.get(i))]], true);
  const all = acc(() => true), seen = Object.keys(S.q).length, ts = topicStats(), wk = weak(), wrong = Object.entries(S.q).filter(([, r]) => r.ok < r.n).sort((a, b) => a[1].last - b[1].last || b[1].t - a[1].t), rev = Object.keys(S.marks).filter(k => S.marks[k] === 'rev' && Q.has(k));
  const wq = wk.length ? C.questions.filter(q => wk.some(x => x.t === q.topic)).length : 0;
  return `${saveOk ? '' : box('warn', 'Not saved', '<p>Your browser does not allow saving. Export your progress before you leave.</p>')}<h3>At a glance</h3>
  <div class="tbl"><table class="cmp"><thead><tr><th>Answers correct</th><th>Questions seen</th><th>Cards due</th><th>Written problems got</th></tr></thead><tbody><tr><td>${all.n ? pct(all.ok, all.n) + '%' : '–'}</td><td>${seen} of ${C.questions.length}</td><td>${C.cards.filter(isDue).length}</td><td>${C.drills.filter(d => S.marks[d.id] === 'got').length} of ${C.drills.length}</td></tr></tbody></table></div>
  <div class="row"><button class="btn primary" type="button" data-act="weak" ${wq ? '' : 'disabled'}>Drill my weak topics${wq ? ` (${plural(wq, 'question')})` : ''}</button><button class="btn" type="button" data-act="wrongs" ${wrong.length ? '' : 'disabled'}>Practise my mistakes (${wrong.length})</button><button class="btn" type="button" data-act="revs" ${rev.length ? '' : 'disabled'}>Practise “↻ Review” questions (${rev.length})</button></div>
  <p class="small">${wq ? `Weak now: ${wk.map(x => x.t).join(', ')} (below 80% correct).` : seen ? 'No topic is below 80% at the moment.' : 'Answer some questions first. Then your weak topics appear here.'}</p>
  ${ts.length ? `<h3>Topics, weakest first</h3><div class="bars">${ts.slice(0, topicsAll ? 999 : 10).map(x => bar(`<button class="linkb" type="button" data-act="note" data-v="${x.t}">${x.t} ${inline(NOTE.get(x.t).title)}</button>`, x.ok, x.n)).join('')}</div>${ts.length > 10 ? `<button class="linkb" type="button" data-act="tall">${topicsAll ? 'Show only the 10 weakest' : `Show all ${ts.length} topics`}</button>` : ''}
  <h3>Chapters</h3><div class="bars">${chapters.map(c => ({ c, ...acc(q => chOf(q) === c.id) })).filter(x => x.n).map(x => bar(esc(chName(x.c.id)), x.ok, x.n)).join('')}</div>` : ''}
  <h3>Questions I got wrong (${wrong.length})</h3>${wrong.length ? `<ul class="hits">${wrong.map(([id, r]) => { const q = Q.get(id); return `<li><button type="button" data-act="one" data-v="${id}">${inline(q.question.split('\n')[0])}<span class="small">${q.topic} · wrong ${r.n - r.ok} of ${r.n} · ${r.last ? 'last time correct' : 'still wrong'}</span></button></li>`; }).join('')}</ul>` : '<p class="empty">None so far.</p>'}
  ${S.history.length ? `<h3>Exams taken</h3><div class="tbl"><table class="cmp"><thead><tr><th>Date</th><th>Exam</th><th class="n">Score</th><th class="n">Correct</th><th class="n">Time</th></tr></thead><tbody>${S.history.slice().reverse().map(h => `<tr><td>${new Date(h.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td><td>${esc(h.name || 'Mock exam')}</td><td class="n">${pct(h.ok, h.n)}%</td><td class="n">${h.ok}/${h.n}</td><td class="n">${clock(h.s)}</td></tr>`).join('')}</tbody></table></div>` : ''}
  <h3>Move or reset my progress</h3><p class="small">Progress is stored only in this browser. Export it to use it on another device.</p>
  <div class="row"><button class="btn" type="button" data-act="export">Export</button><button class="btn" type="button" data-act="import">Import</button><button class="btn danger" type="button" data-act="reset">Reset progress</button></div>`;
}
function exportBox() {
  const d = $('#ask'), data = JSON.stringify(S); d.innerHTML = `<h2>Export progress</h2><p>Download the file, or copy the text and save it yourself.</p><div class="lab"><textarea id="exp" readonly rows="6" aria-label="Progress as JSON">${esc(data)}</textarea></div><div class="row"><a class="btn primary" id="dl" style="text-decoration:none" download="co3011-progress.json">Download file</a><button class="btn" type="button" data-x="copy">Copy text</button><button class="btn" type="button" data-x="close">Close</button></div><p id="expmsg" role="status"></p>`;
  const url = URL.createObjectURL(new Blob([data], { type: 'application/json' })); $('#dl').href = url; d.addEventListener('close', () => URL.revokeObjectURL(url), { once: true });
  d.onclick = async e => { const x = e.target.dataset.x; if (e.target === d || x === 'close') d.close(); if (x === 'copy') { try { await navigator.clipboard.writeText(data); $('#expmsg').textContent = 'Copied.'; } catch (err) { $('#exp').select(); $('#expmsg').textContent = 'Press Ctrl+C (or Cmd+C) to copy the selected text.'; } } };
  d.showModal();
}
function restart(s) { const t = S.theme, h = S.hc; S = s; S.theme = t; S.hc = h; deck = null; custom = null; picks = {}; hints = {}; nav('exam', 'progress', true); }
function importBox() {
  const d = $('#ask'); d.innerHTML = `<h2>Import progress</h2><p>Choose an exported file or paste its text. It replaces the progress in this browser.</p><p><input type="file" id="impf" accept=".json,application/json" aria-label="Progress file"></p><div class="lab"><textarea id="impt" rows="6" aria-label="Exported text" placeholder="Paste the exported text here"></textarea></div><div class="row"><button class="btn primary" type="button" data-x="ok">Replace my progress</button><button class="btn" type="button" data-x="close">Cancel</button></div><p id="impmsg" role="alert"></p>`;
  $('#impf').onchange = async e => { const f = e.target.files[0]; if (f) $('#impt').value = await f.text(); };
  d.onclick = e => { const x = e.target.dataset.x; if (e.target === d || x === 'close') d.close(); if (x === 'ok') { let v; try { v = JSON.parse($('#impt').value); } catch (err) { v = null; } if (!v || v.app !== KEY) { $('#impmsg').textContent = 'This is not a progress file from this site. Nothing was changed.'; return; } d.close(); restart(clean(v)); say('Progress imported.'); } };
  d.showModal();
}

/* ---------- page frame ---------- */
const XV = { format: vFormat, quiz: vQuiz, paperA: () => vPaper('A'), paperB: () => vPaper('B'), mock: vMock, cards: vCards, lookup: vLookup, progress: vProgress };
$('#tabs .wrap').innerHTML = '<div class="chtabs">' + chapters.map(c => `<button class="tab" type="button" role="tab" id="tab-${pid(c.id)}" data-tab="${pid(c.id)}">${/^\d/.test(c.id) ? `<span class="n">${c.id}</span>` : ''}${esc(c.short)}</button>`).join('') + '</div><button class="tab exam" type="button" role="tab" id="tab-exam" data-tab="exam">★ Final Exam<span class="long"> Practice</span></button>';
const fit = () => document.querySelectorAll('.eq').forEach(f => { f.style.fontSize = ''; const w = Math.max(0, ...[...f.children].map(c => c.scrollWidth)); if (f.clientWidth && w > f.clientWidth) f.style.fontSize = Math.max(.7, 1.12 * f.clientWidth / w * .97) + 'em'; });
function measure() { const r = document.documentElement.style; r.setProperty('--tabs-h', $('#tabs').offsetHeight + 'px'); const s = $('.subtabs'); if (s) { r.setProperty('--sub-h', s.offsetHeight + 'px'); r.scrollPaddingTop = $('#tabs').offsetHeight + s.offsetHeight + 14 + 'px'; } }
function render() {
  const p = S.panel, s = sub(), c = p === 'exam' ? null : CH.get(cid(p));
  document.querySelectorAll('#tabs [data-tab]').forEach(b => { const on = b.dataset.tab === p; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  const head = c ? `<div class="kicker">${/^\d/.test(c.id) ? 'Chapter ' + c.id : 'Agile deck'}</div><h2>${esc(c.title)}</h2><p class="lede">${inline(c.intro)}</p>` : '<div class="kicker">Final exam</div><h2>Final Exam Practice</h2><p class="lede">The exam format, the quiz from the slides, two papers of 60 questions each, a timed simulator, flashcards and your progress.</p>';
  view.innerHTML = `<section class="panel on"><div class="wrap"><div class="ch-head">${head}</div><div class="subtabs" role="tablist" aria-label="Parts">${subsOf(p).map(([k, t]) => `<button type="button" class="stab" role="tab" data-sub="${k}" aria-selected="${k === s}" tabindex="${k === s ? 0 : -1}">${t}</button>`).join('')}</div><div class="layout"><nav class="toc" aria-label="On this page"></nav><div class="content"><div class="sub on" role="tabpanel">${c ? vChapter(c, s) : XV[s]()}</div></div></div></div></section>`;
  let k = 0; const hs = [...view.querySelectorAll('.sub h3, .sub > h4.tt')]; hs.forEach(h => { if (!h.id) h.id = 's-' + ++k; });
  $('.toc').innerHTML = hs.length ? '<div class="toc-h">On this page</div>' + hs.map(h => { const t = h.cloneNode(true); t.querySelectorAll('.tno,.katex-mathml').forEach(x => x.remove()); return `<a href="#${h.id}" data-to="${h.id}" class="${h.tagName === 'H4' ? 'l2' : ''}">${t.innerHTML}</a>`; }).join('') : '';
  $('.layout').classList.toggle('one', !hs.length);
  view.querySelectorAll('.lab[data-lab]').forEach(l => { if (l.querySelector('[data-f]')) calc(l); });
  measure(); fit(); tick(); spy();
}
function spy() {
  const t = $('.toc'); if (!t || !t.offsetParent) return; const line = $('#tabs').offsetHeight + ($('.subtabs') || { offsetHeight: 0 }).offsetHeight + 40, a = [...t.querySelectorAll('a')]; let on = a[0];
  for (const x of a) { const h = document.getElementById(x.dataset.to); if (h && h.getBoundingClientRect().top <= line) on = x; }
  if (a.length && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) { const last = document.getElementById(a[a.length - 1].dataset.to); if (last && last.getBoundingClientRect().top < innerHeight && scrollY > 0) on = a[a.length - 1]; }
  if (on && !on.classList.contains('on')) { a.forEach(x => x.classList.toggle('on', x === on)); const r = on.offsetTop - t.offsetTop; if (r < t.scrollTop || r > t.scrollTop + t.clientHeight - 40) t.scrollTop = r - t.clientHeight / 2; }
}
const setHash = h => { try { history.replaceState(null, '', h); } catch (e) { /* not allowed in some frames */ } };
function nav(p, s, top) {
  const same = S.panel === p, y0 = scrollY; if (!same || (s && s !== sub())) { showAll = false; filt = 'all'; picks = {}; hints = {}; custom = null; }
  S.panel = p; if (s) S.subs[p] = s; save(); render(); setHash(`#${p}-${sub()}`);
  const y = view.querySelector('.ch-head').getBoundingClientRect().bottom + scrollY - $('#tabs').offsetHeight + 14; // the part tabs reach the sticky bar here
  scrollTo(0, top ? y : same ? Math.min(y0, y) : 0);
  const w = $('.chtabs'), t = $(`#tab-${p}`); if (p !== 'exam' && w.scrollWidth > w.clientWidth) { const l = t.offsetLeft - w.offsetLeft; if (l < w.scrollLeft || l + t.offsetWidth > w.scrollLeft + w.clientWidth) w.scrollLeft = l - w.clientWidth / 3; }
  const b = $('.subtabs'), k = b.querySelector('[aria-selected=true]'); if (b.scrollWidth > b.clientWidth) b.scrollLeft = k.offsetLeft - b.offsetLeft - b.clientWidth / 3;
  spy();
}
function goNote(topic) {
  const c = topic.split('.')[0]; if (!NOTE.has(topic)) return; if (c === 'L') nav('exam', 'lookup'); else nav(pid(c), 'theory');
  const h = document.getElementById('t-' + topic.replace('.', '-')); if (h) { h.tabIndex = -1; h.scrollIntoView(); h.focus({ preventScroll: true }); spy(); }
}
function theme() {
  const r = document.documentElement, auto = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light', t = S.theme || r.dataset.host || auto; r.dataset.theme = t;
  $('#themeBtn').textContent = t === 'dark' ? '☀ Light' : '☾ Dark'; if (S.hc) r.dataset.contrast = 'high'; else delete r.dataset.contrast; $('#hcBtn').setAttribute('aria-pressed', S.hc);
}
function tick() {
  const x = S.exam, on = x && !x.done, el = $('#clock'), left = on && x.limit ? x.limit - (Date.now() - x.start) / 1000 : 0; if (on && x.limit && left <= 0) return finishExam(true);
  const t = on ? (x.limit ? clock(left) : clock((Date.now() - x.start) / 1000)) : ''; el.hidden = !on || here('exam', 'mock'); el.textContent = on ? `⏱ ${t} Back to the exam` : '';
  const c = $('[data-clock]'); if (c && on) { c.textContent = t; c.classList.toggle('low', !!x.limit && left < 60); c.setAttribute('aria-label', x.limit ? 'Time left' : 'Time used'); }
}

/* ---------- actions ---------- */
const setExam = f => { f(S.exam); save(); const y = scrollY; render(); scrollTo(0, y); };
const list = (name, ids) => { custom = { name, ids }; showAll = false; filt = 'all'; picks = {}; hints = {}; render(); scrollTo(0, 0); };
const setStep = (id, n) => { S.drills[id] = { step: n }; save(); return redo(id); };
const act = {
  note: goNote, chall: v => { chSet[v]().chs = allCh(); save(); keepY(); }, chnone: v => { chSet[v]().chs = []; save(); keepY(); },
  pick: v => { const [id, i] = v.split('|'); pick(id, +i); }, hint: v => { hints[v] = 1; redo(v).focus({ preventScroll: true }); }, again: v => { delete picks[v]; redo(v).focus({ preventScroll: true }); },
  mark: (v, b) => { const [id, m] = v.split('|'); if (S.marks[id] === m) delete S.marks[id]; else S.marks[id] = m; save(); const it = b.closest('.q-item'), n = it.dataset.res ? null : redo(id); if (n) n.querySelector('.mark .' + m).focus({ preventScroll: true }); else { it.className = 'q-item mcq' + markCls(id); it.querySelectorAll('.mark button').forEach(x => x.setAttribute('aria-pressed', x.classList.contains(S.marks[id] || '-'))); } },
  step: v => { const n = setStep(v, ((S.drills[v] || { step: 0 }).step) + 1); n.focus({ preventScroll: true }); }, steps: v => setStep(v, DRILL.get(v).steps.length).focus({ preventScroll: true }), unstep: v => { const n = setStep(v, 0); n.focus({ preventScroll: true }); if (n.getBoundingClientRect().top < 100) n.scrollIntoView(); },
  calc: (v, b) => calc(b.closest('.lab')), check: (v, b) => check(b.closest('.lab')), resort: (v, b) => { const el = b.closest('.lab'); el.querySelectorAll('.s-row').forEach(r => { r.classList.remove('ok', 'no'); r.querySelector('select').value = ''; const f = r.querySelector('.fb'); if (f) f.remove(); }); el.querySelector('.out').innerHTML = ''; },
  chcards: v => { S.cardSet.chs = [v]; S.cardSet.wrong = false; deck = null; nav('exam', 'cards', true); },
  sit: v => startExam(C.papers.find(p => p.id === v).questions, autoMins(C.meta.examQuestions), 'Paper ' + v),
  exstart: () => startExam(sample(S.set.chs, examN()), S.set.mins || autoMins(), 'Mock exam'),
  exans: v => { setExam(x => { x.ans[x.cur] = x.ans[x.cur] === +v ? null : +v; }); const b = view.querySelector(`[data-act=exans][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); }, flag: (v, b) => { setExam(x => { x.flag[x.cur] = !x.flag[x.cur]; }); if (b) $('[data-act=flag]').focus({ preventScroll: true }); },
  exgo: v => { if (+v >= 0 && +v < S.exam.ids.length) { setExam(x => { x.cur = +v; }); const t = $('[data-exam]'), top = t.getBoundingClientRect().top, line = $('#tabs').offsetHeight + $('.subtabs').offsetHeight + $('.exam-bar').offsetHeight; if (top < line || top > innerHeight * .7) scrollBy(0, top - line - 24); } }, exsubmit: trySubmit,
  exnew: () => { S.exam = null; nav('exam', 'mock', true); }, exretry: () => { const x = S.exam, ids = x.ids.filter((id, i) => x.ans[i] !== Q.get(id).answer); startExam(ids, autoMins(ids.length), 'My wrong answers'); },
  cdstart: () => startDeck(false), cdall: () => startDeck(true), cdback: () => { deck = null; render(); }, flip: () => { deck.up = !deck.up; const y = scrollY; render(); scrollTo(0, y); $('#flip').focus({ preventScroll: true }); }, rate: v => { const y = scrollY; rate(+v); scrollTo(0, y); },
  weak: () => { const w = weak().map(x => x.t); list('My weak topics', C.questions.filter(q => w.includes(q.topic)).map(q => q.id)); }, wrongs: () => list('My mistakes', C.questions.filter(q => S.q[q.id] && S.q[q.id].ok < S.q[q.id].n).map(q => q.id)), revs: () => list('Marked for review', C.questions.filter(q => S.marks[q.id] === 'rev').map(q => q.id)), one: v => list('One question', [v]), uncustom: () => { custom = null; render(); scrollTo(0, 0); },
  tall: () => { topicsAll = !topicsAll; keepY(); }, export: exportBox, import: importBox,
  reset: () => ask('Reset all progress?', 'This deletes your answers, marks, mistakes, flashcard boxes and exam results in this browser. It cannot be undone. Export first if you want a copy.', [{ t: 'Keep my progress' }, { t: 'Delete everything', cls: 'danger', f: () => { restart(fresh()); say('Progress was reset.'); } }])
};
function keepY() { const y = scrollY; render(); scrollTo(0, y); }
view.addEventListener('click', e => {
  const s = e.target.closest('[data-sub]'); if (s) { nav(S.panel, s.dataset.sub); $(`[data-sub="${s.dataset.sub}"]`).focus({ preventScroll: true }); return; }
  const a = e.target.closest('[data-to]'); if (a) { e.preventDefault(); document.getElementById(a.dataset.to).scrollIntoView(); spy(); return; }
  const b = e.target.closest('[data-act]'); if (b && !b.disabled) act[b.dataset.act](b.dataset.v, b);
});
view.addEventListener('change', e => {
  const t = e.target, d = t.dataset;
  if ('showall' in d) { showAll = t.checked; keepY(); $('[data-showall]').focus({ preventScroll: true }); return; }
  if ('filter' in d) { filt = t.value; keepY(); $('[data-filter]').focus({ preventScroll: true }); return; }
  if (d.f) { calc(t.closest('.lab')); return; }
  if (d.chs) { const o = chSet[d.chs](); o.chs = t.checked ? allCh().filter(c => c === t.value || o.chs.includes(c)) : o.chs.filter(c => c !== t.value); }
  else if (d.set === 'n') { S.set.n = t.value === 'all' ? 'all' : +t.value; S.set.mins = 0; }
  else if (d.set === 'mins') S.set.mins = Math.min(300, Math.max(1, Math.round(+t.value) || autoMins()));
  else if (d.set) S.set[d.set] = t.checked;
  else if ('wrongcards' in d) S.cardSet.wrong = t.checked; else if ('rf' in d) reviewFilter = t.value; else return;
  if (d.chs === 'set') S.set.mins = 0;
  const sel = t.id ? '#' + t.id : d.chs ? `[data-chs="${d.chs}"][value="${t.value}"]` : t.name ? `[name="${t.name}"][value="${t.value}"]` : d.set ? `[data-set="${d.set}"]` : '[data-wrongcards]';
  save(); keepY(); const n = view.querySelector(sel); if (n) n.focus({ preventScroll: true });
});
const arrows = (root, attr, go) => root.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], b = e.target.closest(`[${attr}]`); if (!d || !b) return; e.preventDefault(); const l = [...b.closest('[role=tablist]').querySelectorAll(`[${attr}]`)], n = l[(l.indexOf(b) + d + l.length) % l.length].getAttribute(attr); go(n); const x = document.querySelector(`[${attr}="${n}"]`); if (x) x.focus({ preventScroll: true }); });
arrows($('#tabs'), 'data-tab', k => nav(k)); arrows(view, 'data-sub', k => nav(S.panel, k));
$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) nav(b.dataset.tab); });
$('#clock').addEventListener('click', () => nav('exam', 'mock', true)); $('#searchBtn').addEventListener('click', searchBox);
$('#hcBtn').addEventListener('click', () => { S.hc = !S.hc; save(); theme(); });
$('#themeBtn').addEventListener('click', () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); theme(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

// the question that the keyboard acts on: the focused one, or the first one below the sticky bars
function current() { const f = document.activeElement && document.activeElement.closest('.q-item[id]'); if (f) return f; const line = $('#tabs').offsetHeight + $('.subtabs').offsetHeight + 20; return [...view.querySelectorAll('.q-item[id]')].find(x => x.getBoundingClientRect().bottom > line + 60); }
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return;
  const a = document.activeElement; if (a && a.matches('input:not([type=checkbox]):not([type=radio]),select,textarea')) return;
  const ctl = a && a.matches('button,a,summary,input'), key = e.key.toLowerCase(), i = '1234'.indexOf(key) >= 0 ? +key - 1 : 'abcd'.indexOf(key), letter = key.length === 1 && i >= 0;
  const go = (n, v) => { e.preventDefault(); act[n](v); };
  if (key === '/') { e.preventDefault(); searchBox(); return; }
  if (here('exam', 'mock') && S.exam && !S.exam.done) { const x = S.exam; if (letter) go('exans', x.ord[x.cur][i]); else if (key === 'f') go('flag'); else if (key === 'enter' && (!ctl || a.matches('.opts button'))) x.cur < x.ids.length - 1 ? go('exgo', x.cur + 1) : go('exsubmit'); }
  else if (here('exam', 'cards') && deck && deck.i < deck.ids.length) { if (key === ' ' && (!ctl || a.id === 'flip')) go('flip'); else if (deck.up && '1234'.includes(key)) go('rate', +key); }
  else if ($('.q-item[id]')) {
    const it = current(); if (!it) return;
    if (letter && it.dataset.q && !(it.dataset.q in picks) && !showAll) { e.preventDefault(); pick(it.dataset.q, i); }
    else if (key === 'enter' && !ctl) { e.preventDefault(); const d = it.dataset.d; if (d && !showAll && (S.drills[d] || { step: 0 }).step < DRILL.get(d).steps.length) act.step(d); else { let n = it.nextElementSibling; while (n && !n.matches('.q-item')) n = n.nextElementSibling; if (n) { n.scrollIntoView(); n.focus({ preventScroll: true }); } } }
  }
});
function fromHash() { // #ch5-practice, #exam-cards, #note-5-4
  const h = location.hash.slice(1); let m;
  if (m = h.match(/^(?:note|t)-(\w+)-(\d+)$/)) { const t = m[1].toUpperCase() + '.' + m[2]; if (NOTE.has(t)) { goNote(t); return true; } }
  const [p, s] = h.split('-'); if (!PANELS.includes(p)) return false; nav(p, subsOf(p).some(x => x[0] === s) ? s : null); return true;
}
// a second browser tab saved something: take it over, so that two open tabs do not overwrite each other
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; try { const n = clean(JSON.parse(e.newValue)); n.panel = S.panel; n.subs = S.subs; const redraw = here('exam', 'mock') || here('exam', 'progress'); S = n; theme(); if (redraw) keepY(); } catch (x) { /* unreadable: keep the state of this tab */ } });
addEventListener('hashchange', fromHash); addEventListener('visibilitychange', tick); setInterval(tick, 1000);
let raf; addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true });
addEventListener('resize', () => { measure(); fit(); spy(); }); if (document.fonts) document.fonts.ready.then(() => { measure(); fit(); });
document.documentElement.dataset.host = document.documentElement.dataset.theme || ''; theme(); if (!fromHash()) nav(S.panel);
})();
