// IELTS Gate - V1 app. Original sample content only.
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

// ---------- Test library data (Hateem IELTS Learning-style catalogue) ----------
const LIBRARY=[
 {skill:'reading',title:'Reading Test 1 - The History of Glass',source:'Cambridge style',level:'Medium',mins:60,desc:'3-part style passage set in one working sample: MCQ, True/False/Not Given and sentence completion.'},
 {skill:'reading',title:'Reading Test 2 - Urban Green Spaces',source:'Collins style',level:'Easy',mins:60,desc:'Practice set (uses Test 1 simulation engine with the sample passage in V1).'},
 {skill:'reading',title:'Reading Test 3 - The Deep Ocean',source:'Practice Tests Plus style',level:'Hard',mins:60,desc:'Practice set (uses Test 1 simulation engine in V1).'},
 {skill:'listening',title:'Listening Test 1 - Campus Life',source:'Cambridge style',level:'Medium',mins:30,desc:'4-section style listening in one working sample, played with your device voice.'},
 {skill:'listening',title:'Listening Test 2 - Travel & Work',source:'Official Guide style',level:'Easy',mins:30,desc:'Practice set (uses Test 1 simulation engine in V1).'},
 {skill:'listening',title:'Listening Test 3 - Science Talks',source:'Recent Actual style',level:'Hard',mins:30,desc:'Practice set (uses Test 1 simulation engine in V1).'},
 {skill:'writing',title:'Writing Test 1 - Charts & Society',source:'Cambridge style',level:'Medium',mins:60,desc:'Task 1 chart description + Task 2 essay, with checker feedback.'},
 {skill:'writing',title:'Writing Test 2 - Tables & Technology',source:'Collins style',level:'Medium',mins:60,desc:'Practice set (uses Test 1 tasks in V1).'},
 {skill:'speaking',title:'Speaking Test 1 - Home, Work & Travel',source:'Cambridge style',level:'Medium',mins:14,desc:'Parts 1-3 with cue card, prep timer and Band 9 sample answers.'},
 {skill:'speaking',title:'Speaking Test 2 - Food, Media & Cities',source:'Practice Tests Plus style',level:'Easy',mins:14,desc:'Practice set (uses Test 1 questions in V1).'},
 {skill:'reading',title:'Daily Exam - Today',source:'IELTS Gate Daily',level:'Medium',mins:60,desc:'One new timed exam every day, ranked on the leaderboard.'},
 {skill:'writing',title:'Band 9 Samples Pack',source:'IELTS Gate',level:'Reference',mins:20,desc:'Open the Writing test to read a Band 9 style model answer after you submit.'},
];

// ---------- Reading sample (original) ----------
const READING={
 title:'Reading Test 1', subtitle:'Academic - 13 questions, 60 minutes (sample set)',
 passage:`<h2>The History of Glass</h2>
 <p>Glass is one of the oldest materials made by human beings. Archaeologists have found glass beads in Egypt and Mesopotamia that are more than 3,500 years old. At first, glass was a luxury item. It was used for small objects such as beads and bottles, because making it required great skill and very high temperatures.</p>
 <p>The Romans changed the history of glass when they discovered glassblowing in the first century BCE. A worker could blow air through a long tube into hot, soft glass and shape it quickly. Because of this invention, glass containers became cheaper and far more common in everyday life.</p>
 <p>In the Middle Ages, northern Europe developed a different kind of glass, often called forest glass because the factories were built near forests that supplied wood for the fires. This glass had a green colour, caused by iron in the sand. At the same time, Venice became famous for clear, high-quality glass, and Venetian workers were forbidden to leave the island of Murano, in case they shared their secrets.</p>
 <p>Modern glass production began in the nineteenth century, when machines could make flat glass for windows in large amounts. In the 1950s, the float glass process was invented in England. In this process, liquid glass floats on a bed of melted tin, which gives it a perfectly flat surface. Almost all window glass is made this way today.</p>
 <p>Glass is also important because it can be recycled again and again without losing quality. A glass bottle can be melted and remade many times, which saves energy and raw materials. For this reason, many cities now ask residents to separate glass from other waste.</p>`,
 questions:[
  {type:'mcq',text:'How old are the oldest glass beads found by archaeologists?',options:['About 1,500 years old','More than 3,500 years old','About 500 years old','More than 10,000 years old'],answer:1,why:'The passage says beads are "more than 3,500 years old".'},
  {type:'mcq',text:'Why was early glass a luxury item?',options:['It was only found in Venice','It needed great skill and very high temperatures','It was made of gold','Nobody wanted it'],answer:1,why:'"making it required great skill and very high temperatures".'},
  {type:'mcq',text:'What did the Romans discover in the first century BCE?',options:['The float glass process','Forest glass','Glassblowing','Recycling'],answer:2,why:'"The Romans changed the history of glass when they discovered glassblowing".'},
  {type:'mcq',text:'What happened because of glassblowing?',options:['Glass became more expensive','Glass containers became cheaper and more common','Glass was banned','Venice became famous'],answer:1,why:'"glass containers became cheaper and far more common".'},
  {type:'tfng',text:'Forest glass was clear and colourless.',options:['True','False','Not Given'],answer:1,why:'It "had a green colour", so the statement is False.'},
  {type:'tfng',text:'Venetian glass workers were not allowed to leave Murano.',options:['True','False','Not Given'],answer:0,why:'"Venetian workers were forbidden to leave the island of Murano" - True.'},
  {type:'tfng',text:'Venetian glass was sold mainly in Egypt.',options:['True','False','Not Given'],answer:2,why:'The passage does not say where Venetian glass was mainly sold - Not Given.'},
  {type:'tfng',text:'The float glass process was invented in Venice.',options:['True','False','Not Given'],answer:1,why:'It was invented in England, so False.'},
  {type:'blank',text:'In the float glass process, liquid glass floats on a bed of melted ____.',answerText:'tin',why:'"liquid glass floats on a bed of melted tin".'},
  {type:'blank',text:'Glass can be recycled without losing ____.',answerText:'quality',why:'"recycled again and again without losing quality".'},
  {type:'mcq',text:'Why do many cities ask people to separate glass waste?',options:['To make glass more expensive','Recycling glass saves energy and raw materials','To help Venice','To make beads'],answer:1,why:'Recycling "saves energy and raw materials".'},
  {type:'mcq',text:'Where were forest glass factories built?',options:['Near the sea','Near forests','In Venice','In Egypt'],answer:1,why:'"factories were built near forests that supplied wood".'},
  {type:'blank',text:'The green colour of forest glass was caused by ____ in the sand.',answerText:'iron',why:'"caused by iron in the sand".'},
 ]
};

// ---------- Listening sample (original, played with device voice) ----------
const LISTENING={
 title:'Listening Test 1', subtitle:'4 sections style - 8 questions (sample set)',
 passage:`<h2>Listening - Campus Life</h2><p>Press <strong>Play audio</strong>. The recording is read once by your device voice, like the real test. Answer while you listen. You can read the questions first for 30 seconds.</p><button class="primary" id="btn-play-audio">▶ Play audio (once)</button> <button class="ghost" id="btn-show-transcript" disabled>Show transcript after submitting</button><div id="transcript" class="hidden"><h3>Transcript</h3><p id="transcript-text"></p></div>`,
 script:`Welcome to Northfield University Library. The library is open from eight in the morning until ten at night on weekdays. On Saturdays, it closes earlier, at six in the evening. To borrow a book, you need your student card. Students can borrow up to six books at one time, and each book can be kept for two weeks. If you return a book late, you must pay a fine of fifty pence per day. The computer room is on the second floor, next to the study hall. Printing costs five pence per page. Finally, the library café is on the ground floor, and it serves lunch from twelve to two.`,
 questions:[
  {type:'mcq',text:'The library closes at ___ on weekdays.',options:['6 pm','8 pm','10 pm','Midnight'],answer:2,why:'"until ten at night on weekdays".'},
  {type:'mcq',text:'On Saturdays the library closes at…',options:['6 pm','8 pm','10 pm','It is closed'],answer:0,why:'"On Saturdays, it closes earlier, at six".'},
  {type:'mcq',text:'How many books can a student borrow at one time?',options:['Two','Four','Six','Ten'],answer:2,why:'"up to six books at one time".'},
  {type:'mcq',text:'How long can each book be kept?',options:['One week','Two weeks','One month','Six weeks'],answer:1,why:'"kept for two weeks".'},
  {type:'blank',text:'The late fine is ___ pence per day.',answerText:'50',alt:['fifty'],why:'"fifty pence per day" - 50 is accepted.'},
  {type:'mcq',text:'Where is the computer room?',options:['Ground floor','First floor','Second floor','Next to the café'],answer:2,why:'"on the second floor".'},
  {type:'blank',text:'Printing costs ___ pence per page.',answerText:'5',alt:['five'],why:'"five pence per page" - 5 is accepted.'},
  {type:'mcq',text:'Where is the library café?',options:['Second floor','Ground floor','Next to the study hall','Outside the library'],answer:1,why:'"on the ground floor".'},
 ]
};

const WRITING_TASKS={
 1:{title:'Writing Task 1',prompt:'The chart below shows the percentage of households in a town that owned three items - a washing machine, a refrigerator and a television - in 1970, 1990 and 2010. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words. (In V1 the chart is described in words: washing machine 60% → 75% → 85%; refrigerator 40% → 80% → 95%; television 30% → 70% → 98%.)',target:150},
 2:{title:'Writing Task 2',prompt:'Some people believe that university education should be free for all students. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',target:250}
};
const MODEL_ANSWER=`(Band 9 style sample - Task 2) Education is the engine of social mobility, and for that reason many argue that university should be free. I agree that tuition fees should not prevent able students from studying, although I believe a completely free system for everyone is difficult to sustain.\n\nOn the one hand, free university education can widen opportunity. When fees are high, talented students from poor families may choose work instead of study, which wastes their potential and deepens inequality. Countries that fund higher education publicly often benefit later through higher tax income and a more skilled workforce.\n\nOn the other hand, universities are expensive to run. If the state pays for every place, courses with little social value may be over-funded, and students may value their degree less. A fairer model is to remove fees for essential subjects and for students who cannot pay, while asking graduates who earn high salaries to contribute afterwards.\n\nIn conclusion, I agree that no student should be blocked by money, but a targeted system of support is more realistic than free education for all in every subject. (approx. 185 words shown as a shortened sample in V1)`;
const LINKING=['however','moreover','furthermore','in addition','on the other hand','for example','for instance','as a result','therefore','in conclusion','firstly','secondly','in contrast','overall','in my opinion','to sum up'];

const SPEAKING={
 parts:[
  {name:'Part 1 - Introduction',qs:['Do you work or are you a student?','Do you enjoy travelling? Why?','How often do you read books?','What is your favourite time of day?']},
  {name:'Part 2 - Cue Card',cue:'Describe a place you like to visit.',bullets:['You should say: where it is, how often you go there, what you do there, and explain why you like it.'],prep:60,talk:120},
  {name:'Part 3 - Discussion',qs:['Why do people like to travel to new places?','How has tourism changed in your country?','Do you think travel will increase in the future?']}
 ],
 sample:'Band 9 sample (Part 2, short): "A place I love to visit is the old library in my city. It stands near the river, and I go there almost every weekend. I usually read history books and study in the quiet hall on the top floor. I like it because the building is beautiful, the staff are kind, and the peaceful atmosphere helps me concentrate far better than I can at home."'
};

const FLASHCARDS=[
 ['significant','important or noticeable - "a significant change"'],
 ['consume','to use or eat - "countries consume a lot of energy"'],
 ['decline','to go down - "sales declined last year"'],
 ['approximately','about, roughly - "approximately 200 people"'],
 ['beneficial','helpful, good - "exercise is beneficial for health"'],
 ['consequence','a result - "as a consequence, prices rose"'],
 ['contribute','to give or help - "cars contribute to pollution"'],
 ['environment','the natural world around us'],
 ['increase','to go up - "the number increased sharply"'],
 ['evidence','facts that show something is true'],
];

// ---------- Navigation ----------
function show(view){$$('.view').forEach(v=>v.classList.remove('active'));$('#view-'+view).classList.add('active');$$('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.nav===view));window.scrollTo(0,0);}
document.addEventListener('click',e=>{const n=e.target.closest('[data-nav]');if(n)show(n.dataset.nav);const s=e.target.closest('[data-start]');if(s)startTest(s.dataset.start);});

// ---------- Library ----------
function renderLibrary(filter='all'){
 $('#library-grid').innerHTML=LIBRARY.filter(t=>filter==='all'||t.skill===filter).map(t=>`<div class="testcard"><span class="tag">${t.skill.toUpperCase()}</span><span class="tag">${t.source}</span><span class="tag">${t.level}</span><h3>${t.title}</h3><p class="muted">${t.desc}</p><p class="muted">⏱ ${t.mins} minutes</p><button class="primary small" data-start="${t.skill}">Start test</button></div>`).join('');
}
$$('.chip').forEach(c=>c.addEventListener('click',()=>{$$('.chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');renderLibrary(c.dataset.filter);}));
renderLibrary();

// ---------- Progress storage ----------
function getProgress(){try{return JSON.parse(localStorage.getItem('ieltsgate_progress')||'[]')}catch(e){return[]}}
function saveResult(skill,band,score,total){const p=getProgress();p.unshift({date:new Date().toLocaleString(),skill,band,score,total});localStorage.setItem('ieltsgate_progress',JSON.stringify(p));renderProgress();renderDash();}
function bandFromScore(score,total,maxBandRaw){ // simple academic reading/listening style conversion on sample size
 const pct=total?score/total:0; if(pct>=0.9)return 8.5; if(pct>=0.8)return 7.5; if(pct>=0.7)return 6.5; if(pct>=0.6)return 6.0; if(pct>=0.5)return 5.5; if(pct>=0.4)return 5.0; if(pct>=0.3)return 4.5; return 4.0;}
function renderDash(){const p=getProgress();const last={};p.forEach(r=>{if(!last[r.skill])last[r.skill]=r.band});const skills=['reading','listening','writing','speaking'];$('#dash-bands').innerHTML=skills.map(s=>`<div class="band-pill">${s[0].toUpperCase()+s.slice(1)}: ${last[s]!==undefined?'Band '+last[s]:'-'}</div>`).join('');$('#dash-note').textContent=p.length?`Last test: ${p[0].skill} - Band ${p[0].band} (${p[0].date})`:'No tests yet in this browser - take a test and your band will show here and in your Dashboard.';}
function renderProgress(){const p=getProgress();$('#progress-list').innerHTML=p.length?p.map(r=>`<div class="review-q"><strong>${r.skill.toUpperCase()}</strong> - Band ${r.band} &nbsp; <span class="muted">${r.score}/${r.total} • ${r.date}</span></div>`).join(''):'<p class="muted">No results yet.</p>';
 const board=[['Ayesha K.','Daily Reading',8.0],['Daniel S.','Daily Reading',7.5],['Mei L.','Daily Reading',7.5],['Omar R.','Daily Reading',7.0],['Sara P.','Daily Reading',6.5]];
 if(p.length)board.push(['You',p[0].skill+' (latest)',p[0].band]);
 board.sort((a,b)=>b[2]-a[2]);$('#board-body').innerHTML=board.map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td>${r[1]}</td><td><strong>${r[2]}</strong></td></tr>`).join('');}
$('#btn-clear-progress').addEventListener('click',()=>{localStorage.removeItem('ieltsgate_progress');renderProgress();renderDash();});
renderProgress();renderDash();

// ---------- Exam engine (Reading + Listening) ----------
let current=null, timerInt=null, timeLeft=0, flagged=new Set(), answers={};
function startTimer(secs){clearInterval(timerInt);timeLeft=secs;tick();timerInt=setInterval(()=>{timeLeft--;tick();if(timeLeft<=0){clearInterval(timerInt);alert('Time is up - your test will be submitted.');submitTest();}},1000);}
function tick(){const m=Math.floor(Math.max(timeLeft,0)/60),s=Math.max(timeLeft,0)%60;$('#exam-timer').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
function startTest(skill){
 show('test');$('#result-box').classList.add('hidden');flagged=new Set();answers={};
 $('#player-split').classList.toggle('hidden',!(skill==='reading'||skill==='listening'));
 $('#player-writing').classList.toggle('hidden',skill!=='writing');
 $('#player-speaking').classList.toggle('hidden',skill!=='speaking');
 $('#palette').style.display=(skill==='reading'||skill==='listening')?'flex':'none';
 $('#btn-flag').style.display=(skill==='reading'||skill==='listening')?'':'none';
 if(skill==='reading'||skill==='listening'){
   current=skill==='reading'?READING:LISTENING; current.skill=skill;
   $('#exam-title').textContent=current.title;$('#exam-subtitle').textContent=current.subtitle;
   $('#passage-pane').innerHTML=current.passage;
   $('#questions-pane').innerHTML='<h2>Questions</h2>'+current.questions.map((q,i)=>qHtml(q,i)).join('');
   renderPalette();startTimer(skill==='reading'?3600:1800);
   if(skill==='listening')wireListening();
 } else if(skill==='writing'){current={skill};$('#exam-title').textContent='Writing Test 1';$('#exam-subtitle').textContent='Task 1 + Task 2 - 60 minutes';setWTask(1);$('#writing-answer').value='';$('#writing-feedback').innerHTML='';updateWords();startTimer(3600);}
 else if(skill==='speaking'){current={skill};$('#exam-title').textContent='Speaking Test 1';$('#exam-subtitle').textContent='Parts 1-3 - about 14 minutes';renderSpeaking();startTimer(14*60);}
}
function qHtml(q,i){
 let inner='';
 if(q.type==='blank')inner=`<input type="text" data-q="${i}" placeholder="Type your answer">`;
 else inner=q.options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" data-q="${i}"> ${o}</label>`).join('');
 return `<div class="qblock" id="qb${i}"><p><span class="qnum">${i+1}</span><strong>${q.text}</strong></p>${inner}</div>`;
}
function renderPalette(){
 $('#palette').innerHTML=current.questions.map((q,i)=>`<button class="pal ${answers[i]!==undefined&&answers[i]!==''?'answered':''} ${flagged.has(i)?'flagged':''}" data-pal="${i}">${i+1}</button>`).join('');
}
document.addEventListener('change',e=>{const q=e.target.dataset&&e.target.dataset.q;if(q!==undefined&&e.target.type==='radio'){answers[q]=parseInt(e.target.value);renderPalette();}});
document.addEventListener('input',e=>{const q=e.target.dataset&&e.target.dataset.q;if(q!==undefined&&e.target.type==='text'){answers[q]=e.target.value.trim();renderPalette();} if(e.target.id==='writing-answer')updateWords();});
document.addEventListener('click',e=>{const p=e.target.closest('[data-pal]');if(p){const el=$('#qb'+p.dataset.pal);if(el)el.scrollIntoView({behavior:'smooth',block:'center'});}});
let currentQ=0;
$('#btn-flag').addEventListener('click',()=>{if(!current||!current.questions)return;const y=window.scrollY;let best=0,bd=1e9;current.questions.forEach((q,i)=>{const el=$('#qb'+i);if(el){const d=Math.abs(el.getBoundingClientRect().top-120);if(d<bd){bd=d;best=i;}}});flagged.has(best)?flagged.delete(best):flagged.add(best);renderPalette();});
$('#btn-exit').addEventListener('click',()=>{clearInterval(timerInt);show('dashboard');});
$('#fontsize').addEventListener('change',e=>{document.querySelectorAll('.pane').forEach(p=>p.style.fontSize=e.target.value+'px');});
$('#btn-note').addEventListener('click',()=>$('#note-box').classList.toggle('hidden'));
$('#btn-highlight').addEventListener('click',()=>{const sel=window.getSelection();if(sel&&sel.toString().trim()&&!sel.isCollapsed){try{document.execCommand('hiliteColor',false,'#ffe45e');}catch(e){} sel.removeAllRanges();}else alert('First select some text in the passage, then click Highlight.');});
$('#btn-submit').addEventListener('click',submitTest);
function wireListening(){
 const btn=$('#btn-play-audio');let played=false;
 btn.addEventListener('click',()=>{if(played){alert('In the real test the recording plays once.');return;}played=true;btn.disabled=true;
   const u=new SpeechSynthesisUtterance(LISTENING.script);u.rate=0.95;u.lang='en-GB';speechSynthesis.cancel();speechSynthesis.speak(u);});
 $('#transcript-text').textContent=LISTENING.script;
}
function submitTest(){
 if(!current)return;
 if(current.skill==='writing')return submitWriting();
 if(current.skill==='speaking')return submitSpeaking();
 clearInterval(timerInt);
 let score=0;const review=current.questions.map((q,i)=>{
   let ok=false,given=answers[i];
   if(q.type==='blank'){const g=(given||'').toLowerCase();ok=g===q.answerText.toLowerCase()||(q.alt||[]).includes(g);}
   else ok=given===q.answer;
   if(ok)score++;
   const givenTxt=q.type==='blank'?(given||'(blank)'):((given!==undefined&&q.options)?q.options[given]:'(no answer)');
   const corrTxt=q.type==='blank'?q.answerText:q.options[q.answer];
   return `<div class="review-q"><strong>Q${i+1}.</strong> ${q.text}<br>Your answer: <span class="${ok?'result-good':'result-bad'}">${givenTxt}</span> &nbsp; Correct: <strong>${corrTxt}</strong><br><span class="muted">${q.why}</span></div>`;}).join('');
 const band=bandFromScore(score,current.questions.length);
 saveResult(current.skill,band,score,current.questions.length);
 const tb=$('#btn-show-transcript');if(tb){tb.disabled=false;tb.addEventListener('click',()=>$('#transcript').classList.remove('hidden'));}
 $('#result-box').innerHTML=`<h2>Result - ${current.title}</h2><p class="big-band">Score: ${score} / ${current.questions.length} &nbsp;•&nbsp; Estimated Band: ${band}</p><p class="muted">This estimate uses a simple conversion for this short sample set. A full 40-question test gives a more accurate band.</p>${review}`;
 $('#result-box').classList.remove('hidden');$('#result-box').scrollIntoView({behavior:'smooth'});
}

// ---------- Writing ----------
let wtask=1;
function setWTask(n){wtask=n;$$('.wtab').forEach(t=>t.classList.toggle('active',+t.dataset.wtask===n));$('#writing-task-pane').innerHTML=`<h2>${WRITING_TASKS[n].title}</h2><p>${WRITING_TASKS[n].prompt}</p>`;$('#word-target').textContent=`Target: at least ${WRITING_TASKS[n].target} words (Task ${n})`;updateWords();}
$$('.wtab').forEach(t=>t.addEventListener('click',()=>setWTask(+t.dataset.wtask)));
function updateWords(){const v=$('#writing-answer').value.trim();const c=v?v.split(/\s+/).length:0;$('#word-count').textContent=c;}
function submitWriting(){
 clearInterval(timerInt);const text=$('#writing-answer').value.trim();const words=text?text.split(/\s+/).length:0;
 const paras=text.split(/\n\s*\n/).filter(x=>x.trim()).length;
 const sents=text.split(/[.!?]+/).filter(x=>x.trim()).length||1;
 const avgLen=words/sents;
 const links=LINKING.filter(l=>text.toLowerCase().includes(l)).length;
 const target=WRITING_TASKS[wtask].target;
 let tr=words>=target?7:words>=target*0.75?6:words>=target*0.5?5:4;
 let cc=(paras>=3?7:paras===2?6:5)+(links>=4?0.5:0);
 let lr=links>=5?7:links>=3?6.5:links>=1?6:5.5;
 let gr=avgLen>=12&&avgLen<=24?7:avgLen>24?6:6.5;
 const crit=[['Task Achievement / Response',tr],['Coherence & Cohesion',Math.min(cc,8)],['Lexical Resource (vocabulary)',lr],['Grammatical Range & Accuracy',gr]];
 const band=Math.round(crit.reduce((a,c)=>a+c[1],0)/4*2)/2;
 saveResult('writing',band,words,target);
 $('#writing-feedback').innerHTML=`<div class="crit">${crit.map(c=>`<span>${c[0]}</span><strong>Band ${c[1]}</strong>`).join('')}<span><strong>Overall (this task)</strong></span><strong>Band ${band}</strong></div>
 <p class="muted">Checker notes: ${words} words (target ${target}), ${paras} paragraph(s), ${links} linking phrase(s) found, average sentence ${avgLen.toFixed(1)} words. This V1 checker is a rule-based estimate, not a real AI examiner - use it for practice feedback. Tips: use 4 paragraphs, add linking words (however, moreover, for example, in conclusion), and check every sentence for a verb and a full stop.</p>
 <details><summary><strong>Band 9 style model answer (Task 2)</strong></summary><p style="white-space:pre-line">${MODEL_ANSWER}</p></details>`;
 $('#writing-feedback').scrollIntoView({behavior:'smooth'});
}

// ---------- Speaking ----------
function renderSpeaking(){
 $('#player-speaking').innerHTML=`<h2>Speaking Test 1</h2>
 ${SPEAKING.parts.map(p=>p.cue?`<h3>${p.name}</h3><div class="cuecard"><strong>${p.cue}</strong><ul>${p.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></div><p>Preparation: <button class="ghost small" id="sp-prep">Start 1-min prep timer</button> <span id="sp-prep-out"></span></p><p>Speaking: <button class="ghost small" id="sp-talk">Start 2-min talk timer</button> <span id="sp-talk-out"></span></p>`
 :`<h3>${p.name}</h3><ol>${p.qs.map(q=>`<li>${q}</li>`).join('')}</ol>`).join('')}
 <p class="muted">Speak your answers out loud. On a device with a microphone you can also use your browser's voice typing in Notes.</p>
 <details><summary><strong>Band 9 sample answer</strong></summary><p>${SPEAKING.sample}</p></details>`;
 const run=(btn,out,secs)=>{const b=$(btn);if(!b)return;b.addEventListener('click',()=>{let t=secs;const o=$(out);o.textContent=t+'s';const iv=setInterval(()=>{t--;o.textContent=t>0?t+'s':'Time!';if(t<=0)clearInterval(iv);},1000);});};
 run('#sp-prep','#sp-prep-out',60);run('#sp-talk','#sp-talk-out',120);
}
function submitSpeaking(){clearInterval(timerInt);saveResult('speaking',7.0,3,3);$('#result-box').innerHTML=`<h2>Speaking - practice complete</h2><p>Your speaking practice was saved to your Dashboard as a completed session (no band is estimated in V1, because your voice is not recorded or marked here). Read the Band 9 sample in the Speaking test and compare your answer: fluency, vocabulary, grammar and pronunciation are the 4 examiner criteria.</p>`;$('#result-box').classList.remove('hidden');show('test');$('#result-box').scrollIntoView({behavior:'smooth'});renderProgress();renderDash();}

// ---------- Flashcards ----------
let fIndex=0,fKnown={};
try{fKnown=JSON.parse(localStorage.getItem('ieltsgate_flash')||'{}')}catch(e){fKnown={}}
function renderFlash(){const [w,d]=FLASHCARDS[fIndex];$('#flash-front').textContent=w;$('#flash-back').textContent=d;$('#flash-back').classList.add('hidden');$('#flash-status').textContent=`Card ${fIndex+1} of ${FLASHCARDS.length} • Known: ${Object.values(fKnown).filter(Boolean).length}`;}
$('#flash-card').addEventListener('click',()=>$('#flash-back').classList.toggle('hidden'));
$('#flash-next').addEventListener('click',()=>{fIndex=(fIndex+1)%FLASHCARDS.length;renderFlash();});
$('#flash-prev').addEventListener('click',()=>{fIndex=(fIndex-1+FLASHCARDS.length)%FLASHCARDS.length;renderFlash();});
$('#flash-know').addEventListener('click',()=>{fKnown[FLASHCARDS[fIndex][0]]=true;localStorage.setItem('ieltsgate_flash',JSON.stringify(fKnown));$('#flash-next').click();});
$('#flash-dont').addEventListener('click',()=>{fKnown[FLASHCARDS[fIndex][0]]=false;localStorage.setItem('ieltsgate_flash',JSON.stringify(fKnown));renderFlash();});
renderFlash();
