// Content check. Run from the repository root: node tools/check.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {createRequire} from 'module';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
globalThis.window={};(0,eval)(fs.readFileSync(path.join(root,'data/content.js'),'utf8'));const C=window.CONTENT;
const katex=createRequire(import.meta.url)(path.join(root,'vendor/katex/katex.min.js'));
const err=[],warn=[];const topics=new Set(C.notes.map(n=>n.topic)),ids=new Set();let formulas=0,calcs=0;
const math=(where,s)=>{for(const m of String(s).replace(/\\\$/g,'').matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g)){formulas++;try{katex.renderToString(m[1]||m[2],{throwOnError:true,strict:'error'})}catch(e){err.push(`${where}: formula ${m[0]} ${e.message}`)}}};
const base=(x)=>{if(ids.has(x.id))err.push('duplicate id '+x.id);ids.add(x.id);if(!topics.has(x.topic))err.push(`${x.id}: no note for topic ${x.topic}`)};
let longest=0;
for(const q of C.questions){base(q);const o=q.options;
 if(o.length!==4||q.why.length!==4)err.push(q.id+': needs 4 options and 4 reasons');
 if(!(q.answer>=0&&q.answer<4))err.push(q.id+': answer must be 0-3');
 if(new Set(o.map(s=>s.toLowerCase())).size!==4)err.push(q.id+': two options are equal');
 if(o.some(s=>/(all|none) of (the above|these)/i.test(s)))err.push(q.id+': all/none of the above');
 if(!['easy','medium','hard'].includes(q.level))err.push(q.id+': level');
 if(!q.hint)warn.push(q.id+': no hint');
 const L=o.map(s=>s.length),g=L[q.answer],w=Math.max(...L.filter((_,i)=>i!==q.answer));if(g>w)longest++;if(g>w*1.3&&g-w>8)warn.push(`${q.id}: correct option is clearly longer (${g} / ${w}): ${o[q.answer]}`);
 [q.question,q.hint,...o,...q.why].forEach(s=>math(q.id,s));
 for(const [e,v] of q.checks||[]){calcs++;const got=eval(e),d=(String(v).split('.')[1]||'').length;if(Math.abs(got-v)>.5000001*10**-d)err.push(`${q.id}: ${e} = ${got}, not ${v}`)}
 if(q.type==='calc'&&!(q.checks||[]).length)warn.push(q.id+': calculation without a check')}
for(const c of C.cards){base(c);[c.front,c.back,c.why].forEach(s=>math(c.id,s))}
for(const d of C.drills){base(d);[...d.question,...d.steps.flat(),...d.markScheme].forEach(s=>math(d.id,s))}
for(const n of C.notes)[...n.body,n.why||''].forEach(s=>{math(n.topic,s);const f=String(s).match(/^@@fig:(\w+)/);if(f&&!C.figures[f[1]])err.push(`${n.topic}: no figure ${f[1]}`)});
for(const s of C.strategy)s.body.forEach(x=>math(s.title,x));
for(const s of C.sheet)[s.title,s.main,s.symbols,s.from,s.watch,s.example].filter(Boolean).forEach(x=>math('sheet '+s.title,x));
for(const w of C.which)w.rows.flat().forEach(x=>math(w.title,x));
const inA=new Set(C.papers[0].questions);for(const p of C.papers){if(p.questions.length!==C.meta.examQuestions||new Set(p.questions).size!==p.questions.length)err.push('paper '+p.id+': wrong number of questions');p.questions.forEach(i=>{if(!C.questions.some(q=>q.id===i))err.push('paper '+p.id+': unknown question '+i)})}
if(C.papers[1].questions.some(i=>inA.has(i)))err.push('papers A and B share a question');
(0,eval)(fs.readFileSync(path.join(root,'js/labs.js'),'utf8'));let labs=0;for(const [c,l] of Object.entries(window.LABS))for(const t of l){labs++;if(t.sort)t.sort.forEach(x=>{if(!t.opts.includes(x[1]))err.push(`lab ${c}/${t.id}: ${x[1]} is not an option`)});else{const out=t.run(Object.fromEntries(t.fields.map(f=>[f.id,f.value])));if(/NaN|undefined|Infinity/.test(out))err.push(`lab ${c}/${t.id}: bad output`)}}
const by=(a)=>a.reduce((m,x)=>{const c=x.topic.split('.')[0];m[c]=(m[c]||0)+1;return m},{}),q=by(C.questions),c=by(C.cards),d=by(C.drills);
console.table(C.chapters.filter(x=>q[x.id]).map(x=>({chapter:x.id+' '+x.short,questions:q[x.id]||0,cards:c[x.id]||0,drills:d[x.id]||0,figures:Object.values(C.figures).filter(f=>f.no.split('.')[0]===x.id).length,sheet:C.sheet.filter(s=>s.chapter===x.id).length,tools:window.LABS[x.id].length})));
const t={};C.questions.forEach(x=>{t[x.type]=(t[x.type]||0)+1;t[x.level]=(t[x.level]||0)+1});
console.log(`Total: ${C.questions.length} questions, ${C.cards.length} cards, ${C.drills.length} drills, ${C.notes.length} notes, ${Object.keys(C.figures).length} figures, ${C.sheet.length} cheat-sheet cards, ${labs} tools`);
console.log('Types and levels:',t);console.log('Answer positions:',[0,1,2,3].map(i=>C.questions.filter(x=>x.answer===i).length).join(' / '),`· correct option is the longest in ${Math.round(longest/C.questions.length*100)}%`);
console.log(`${formulas} formulas rendered, ${calcs} calculations recomputed`);
warn.forEach(w=>console.log('note:',w));err.forEach(e=>console.log('ERROR:',e));console.log(err.length?`${err.length} errors`:'No errors');process.exit(err.length?1:0);
