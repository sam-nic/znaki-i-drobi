/* ================= Learn the times tables: see it, find the trick, look at the table, remember, check =================
   The easy tables come first (2, 10, 5), every next one is built from them. New facts come three at a time among known ones,
   there is no timer. A fact is stored once: 3 × 4 and 4 × 3 are the same. */
var T_ORDER=[2,10,5,4,8,3,6,9,7,11,12],T_KS=[2,10,5,3,4,9,6,8,7,11,12];
var TRICK={
2:['Double the number.','Удвой число: прибавь его к самому себе.'],
10:['Ten times bigger: write 0 at the end.','В десять раз больше: допиши в конце 0.'],
5:['Find ten times. Then take half.','Умножь на 10 и возьми половину. Ответ всегда кончается на 0 или 5.'],
4:['Double the number. Then double again.','Удвой, потом удвой ещё раз.'],
8:['Double, double again, and double once more.','Удвой три раза подряд.'],
3:['Double the number. Then add it once more.','Удвой и прибавь это число ещё раз.'],
6:['Find three times. Then double it.','Умножь на 3 и удвой.'],
9:['Find ten times. Then take the number away once.','Умножь на 10 и отними это число один раз.'],
7:['Find five times and two times. Then add.','Умножь на 5, умножь на 2 и сложи.'],
11:['Find ten times. Then add the number once more.','Умножь на 10 и прибавь это число ещё раз.'],
12:['Find ten times and two times. Then add.','Умножь на 10, умножь на 2 и сложи.']};
var T_SPLIT={2:[1,1],10:[10],5:[5],4:[2,2],8:[4,4],3:[2,1],6:[3,3],9:[9],7:[5,2],11:[10,1],12:[10,2]};
var T_STEPS=['See it','The trick','The table','Remember','Check'];
var TM=readJ(LS+'_tb',{f:{},done:{}});
function tbSave(){writeJ(LS+'_tb',TM)}
function fid(a,b){return Math.min(a,b)+'x'+Math.max(a,b)}
function fbox(a,b){var x=TM.f[fid(a,b)];return x?x.b:0}
function setBox(a,b,v){TM.f[fid(a,b)]={b:Math.max(0,Math.min(5,v)),ts:Date.now()};tbSave()}
/* a right answer moves the fact up once a day at most, so it comes back after 1, 2, 4, 7 and 14 days */
var T_DAYS=[0,1,2,4,7,14];
function isDue(x){return x.b>0&&Date.now()-x.ts>(T_DAYS[x.b]-.35)*864e5}
function dueFacts(){return Object.keys(TM.f).filter(function(k){return isDue(TM.f[k])}).sort(function(a,b){return TM.f[a].b-TM.f[b].b}).slice(0,10).map(function(k){return k.split('x').map(Number)})}
function tbKnown(t){return T_KS.filter(function(k){return fbox(k,t)>0}).length}
function tbDone(){return T_ORDER.filter(function(t){return TM.done[t]}).length}
function tbNext(){return T_ORDER.filter(function(t){return !TM.done[t]})[0]||null}

/* ---------- Pictures and words ---------- */
function rowsOf(k,t){return k+(k===1?' row':' rows')+' of '+t}
function sumOf(k,t){return Array(k+1).join('+'+t).slice(1).split('+').join(' + ')}
/* k rows with t dots; the total grows at the end of every row; two colours show the parts of the trick */
function dots(k,t,split,small){
  var u=24,parts=split?T_SPLIT[t]:[t],s='',i,j,W=t*u+(split&&t===9?u:0)+(small?4:56);
  for(i=0;i<k;i++){
    for(j=0;j<t;j++)s+='<circle cx="'+(j*u+14)+'" cy="'+(i*u+13)+'" r="8.5" '+(j<parts[0]?'fill="var(--pen)"':'fill="var(--paper)" stroke="var(--pen)" stroke-width="3"')+'/>';
    if(split&&t===9)s+='<path d="M'+(9*u+8)+' '+(i*u+7)+'l12 12m0-12l-12 12" stroke="var(--ink-soft)" stroke-width="2.5"/>';
    if(!small)s+='<text x="'+(W-4)+'" y="'+(i*u+19)+'" text-anchor="end" font-size="17" font-weight="'+(i===k-1?700:400)+'" fill="currentColor">'+(i+1)*t+'</text>';
  }
  return '<svg class="dots" style="--w:'+W+';--h:'+(k*u+2)+'" viewBox="0 0 '+W+' '+(k*u+2)+'" role="img" aria-label="'+rowsOf(k,t)+' dots">'+s+'</svg>';
}
/* 2 rows and 10 rows of anything have their own easy trick */
function trickOf(k,t){return TRICK[k===2||k===10?k:t]}
function trickSteps(k,t,full){
  if(k===1)return ['1 row of '+t+' is '+B(t)];
  if(t===2)return ['Double '+k+': '+k+' + '+k+' = '+B(2*k)];
  if(k===2&&!full)return ['Double '+t+': '+t+' + '+t+' = '+B(2*t)];
  if(t===10||k===10&&!full){var n=t===10?k:t;return [n+' × 10 = '+B(n*10)]}
  return times(k,t);
}
function sayFact(k,t){return k+' times '+t+' equals '+k*t+'.'}
function saySee(k,t){return rowsOf(k,t)+'. '+(k>1&&k<7?sumOf(k,t).replace(/\+/g,'plus')+' equals '+k*t+'. ':'')+sayFact(k,t)}
function nw(s){return s.replace(/\d+( [+−×÷] \d+)+ = (<b>)?\d+(<\/b>)?/g,'<span class="nw">$&</span>')}

/* ---------- Questions ---------- */
function factTask(k,t,op,turn){
  var N=k*t,a=turn?t:k,b=turn?k:t,q=op==='/'?E(N+' ÷ '+t)+' = ?':op==='?'?'Find the missing number: '+E('? × '+t+' = '+N):E(a+' × '+b)+' = ?';
  var x=num('m5',q,op?k:N,sayFact(k,t),trickOf(k,t)[1]);x.fact={k:k,t:t,op:op||'',turn:!!turn};return x;
}
function factHow(t){
  var f=t.fact,k=f.k,T=f.t,l=[];
  if(f.op){l.push('Think: what number × '+T+' = '+k*T+'?');l=l.concat(trickSteps(k,T));l.push('So the answer is '+B(k))}
  else{if(f.turn&&k!==T)l.push(T+' × '+k+' is the same as '+k+' × '+T+'.');l=l.concat(trickSteps(k,T))}
  if(!f.op&&k>1&&k<6&&T!==2)l.push('Check by adding: '+sumOf(k,T)+' = '+k*T);
  return {rule:trickOf(k,T)[0],ru:trickOf(k,T)[1],steps:l,pic:k<=10&&T<=10?dots(k,T,trickOf(k,T)===TRICK[T],true):''};
}
/* new facts a, b, c among known ones: each comes back after a longer and longer gap */
function learnSet(t){
  var fresh=T_KS.filter(function(k){return !fbox(k,t)}).slice(0,3),old=[],l=[],n=0;
  Object.keys(TM.f).forEach(function(id){var p=id.split('x').map(Number);if(TM.f[id].b>0&&p[1]<=12)old.push(p)});
  old=shuffle(old);[[1,t],[1,2],[1,10]].forEach(function(p){if(old.length<3)old.push(p)});
  if(!fresh.length){ /* everything has been met: the weakest facts of this table */
    return shuffle(T_KS.slice().sort(function(a,b){return fbox(a,t)-fbox(b,t)}).slice(0,8)).map(function(k,i){return factTask(k,t,i%4===3?'?':'',i%2===1)})}
  'Aa.aBba.bCcab.cbac'.split('').forEach(function(c){
    if(c==='.'){var p=old[n++%old.length],o=T_ORDER.indexOf(p[1])>=0?p:[p[1],p[0]];if(T_ORDER.indexOf(o[1])>=0)l.push(factTask(o[0],o[1],'',false));return}
    var k=fresh['abc'.indexOf(c.toLowerCase())];if(k===undefined)return;
    if(c<'a'){var x=factTask(k,t);x.learn=true;l.push(x);return}
    if(l.length&&l[l.length-1].learn)return; /* the card itself asks the first time */
    l.push(factTask(k,t,'',l.filter(function(y){return y.fact.k===k&&y.fact.t===t}).length%2===1))});
  /* the same question never stands twice in a row */
  return l.filter(function(x,i){return !i||x.q!==l[i-1].q});
}
function checkSet(t){var k=shuffle(T_KS).slice(0,10);return k.map(function(x,i){return factTask(x,t,i===4||i===7?'/':i===2||i===8?'?':'',i%2===1)})}
function reviewSet(){return shuffle(dueFacts()).map(function(p){var t=T_ORDER.indexOf(p[1])>=0?p[1]:p[0],k=t===p[1]?p[0]:p[1];return factTask(k,t,'',Math.random()<.5)})}
/* practice at any time: the whole table (t) or a mix of the tables already started, the weakest facts first */
function practiseSet(t){
  var ts=t?[t]:T_ORDER.filter(function(x){return TM.done[x]||tbKnown(x)>=4}),l=[],seen={};if(!ts.length)ts=[2,10,5];
  ts.forEach(function(x){T_KS.forEach(function(k){if(!seen[fid(k,x)]){seen[fid(k,x)]=1;l.push([k,x,fbox(k,x)+Math.random()*3])}})});
  return shuffle(l.sort(function(a,b){return a[2]-b[2]}).slice(0,10)).map(function(p,i){return factTask(p[0],p[1],i%5===3?'?':i%5===4?'/':'',i%2===1)});
}
function tbRun(kind,t){
  var l=kind==='practise'?practiseSet(t):kind==='review'?reviewSet():kind==='check'?checkSet(t):learnSet(t);if(!l.length)return;
  st.run={v:PAGE.format,kind:'tb'+kind,tb:kind,t:t,mod:'m5',tasks:l,i:0,done:0,phase:l[0].learn?'learn':'ask',fb:null,input:'',picked:null,picks:[],results:[],missed:{}};
  st.view='run';st.ru=false;spoken=null;render();window.scrollTo(0,0);
}
function tbTitle(r){return r.tb==='review'?'Times tables: review':r.tb==='practise'?(r.t?'× '+r.t:'Times tables')+': practice':'× '+r.t+(r.tb==='check'?': check':': remember')}
/* called for every answer; after a mistake the fact comes back at once and then after two more questions */
function tbAnswer(r,t,ok){
  var f=t.fact,id=fid(f.k,f.t),x=TM.f[id];
  if(!ok){r.missed[id]=1;setBox(f.k,f.t,0);
    if(r.tb!=='check'){var a=factTask(f.k,f.t,'',f.turn),b=factTask(f.k,f.t,'',!f.turn);a.retry=b.retry=true;r.tasks.splice(r.i+1,0,a);if(!t.retry)r.tasks.splice(Math.min(r.tasks.length,r.i+4),0,b)}return}
  if(r.tb==='check'){if(!r.missed[id])setBox(f.k,f.t,Math.max(2,x?x.b:0));return}
  /* in a lesson the box is given at the end, when the last answer about this fact is right */
  if(r.tb==='review'&&!r.missed[id])setBox(f.k,f.t,(x?x.b:0)+1);
  else if(!r.tasks.slice(r.i+1).some(function(y){return fid(y.fact.k,y.fact.t)===id})&&(!x||!x.b||isDue(x))&&f.k>1)setBox(f.k,f.t,r.missed[id]?1:(x?x.b:0)+1);
}
function tbFinish(r){
  var ok=r.results.filter(function(x){return x.ok}).length,max=r.results.length;
  var ev={kind:r.tb==='check'?'module':'table',mod:'',title:tbTitle(r),score:ok,max:max,ts:Date.now(),need:[]};
  if(r.tb==='check'){ev.passed=max-ok<=MISS_MAX;if(ev.passed){TM.done[r.t]=Date.now();tbSave()}}
  r.ev=ev;st.events.push(ev);st.events=st.events.slice(-300);writeJ(LS,st.events);st.view='summary';render();window.scrollTo(0,0);
}

/* ---------- Screens ---------- */
function tbCard(r,t){
  var f=t.fact,k=f.k,T=f.t;
  app.innerHTML='<div class="top"><div class="brand">'+tbTitle(r)+'</div><button class="btn sm" id="quit">Exit</button></div><section class="sheet"><span class="meta">New fact</span><div class="tsee"><div class="tpic">'+dots(k,T,trickOf(k,T)===TRICK[T])+'</div><div class="ttxt"><div class="row between"><p class="tbig">'+k+' × '+T+' = <b>'+k*T+'</b></p>'+speaker(sayFact(k,T),'Listen')+'</div><p class="rl"><span>Trick</span> '+trickOf(k,T)[0]+'</p><ol>'+trickSteps(k,T).map(function(s){return '<li>'+nw(s)+'</li>'}).join('')+'</ol><p class="note">Say it aloud: '+k+' times '+T+' equals '+k*T+'.</p>'+(k!==T?'<p>Turn it: <span class="nw">'+T+' × '+k+' = '+k*T+'</span></p>':'')+'<p class="note" lang="ru">'+trickOf(k,T)[1]+' Скажи пример вслух и закрой глаза: помнишь ответ?</p></div></div><div class="row"><button class="btn main" id="nxt">I remember. Ask me</button></div></section>';
  document.getElementById('quit').onclick=function(){go('tb')};
  document.getElementById('nxt').onclick=function(){r.phase='ask';spoken=null;render();window.scrollTo(0,0)};
  if(spoken!==t){spoken=t;speak(sayFact(k,T)+' '+trickOf(k,T)[0])}
}
function openTable(t,step){st.tb={t:t,step:step||0,k:3,turn:false,hide:false,open:0};go('tb')}
function tbHomeCard(){
  var n=tbNext(),d=dueFacts().length;
  return '<section class="sheet tcard"><div class="row between"><h2>× Times tables</h2><b>★ '+tbDone()+' of '+T_ORDER.length+'</b></div><p class="note" lang="ru">Таблица умножения: учи по шагам, тренируйся или ставь рекорды в Race.</p><div class="row"><button class="btn '+(tbDone()?'':'main')+'" data-tables="1">'+(n?tbDone()||Object.keys(TM.f).length?'Go on: × '+n:'Start':'Open the tables')+'</button><button class="btn" data-tpractise="0">Practise</button><button class="btn" data-speed="1">⚡ Race</button>'+(d?'<button class="btn main" data-treview="1">Review today: '+d+'</button>':'')+'</div></section>';
}
function renderTables(){
  var n=tbNext(),d=dueFacts().length,i,j,q=st.sq,h='<div class="top"><div class="brand">Times tables</div><button class="btn sm" id="back">All topics</button></div>';
  if(d)h+='<section class="sheet"><h3>Review today</h3><p>'+d+(d===1?' fact is':' facts are')+' waiting. Short and easy.</p><p class="note" lang="ru">Повторение через 1, 2, 4 и 7 дней: так таблица остаётся в памяти.</p><div class="row"><button class="btn main" data-treview="1">Review</button></div></section>';
  h+='<section class="sheet"><div class="row between"><h2>⚡ Fast facts</h2><b>'+spGreen()+' of 66 green</b></div><p class="note" lang="ru">Считаешь верно, но долго? Здесь учатся вспоминать сразу: гонка на пять примеров, Flash и карта скорости. Есть три уровня.</p><div class="row"><button class="btn main" data-speed="1">Race and flash</button></div></section>';
  h+='<section class="sheet"><div class="row between"><h2>Choose a table</h2><button type="button" class="btn" data-tpractise="0">Practise: mixed</button></div><p class="note" lang="ru">Иди по порядку: сначала лёгкие, из них собираются остальные.</p><div class="tpath">'+T_ORDER.map(function(t){var k=tbKnown(t);return '<button type="button" class="tt'+(TM.done[t]?' done':'')+(t===n?' now':'')+'" data-table="'+t+'" aria-label="Table of '+t+'"><b>× '+t+'</b><span>'+(TM.done[t]?'★ done':k?k+' of '+T_KS.length:t===n?'start here':'&nbsp;')+'</span></button>'}).join('')+'</div></section>';
  h+='<section class="sheet"><h2 lang="ru">Как учить</h2><ol class="tway" lang="ru"><li><b>See it.</b> Смотри на ряды точек: 3 × 4 — это 3 ряда по 4. Проверь сложением: <span class="nw">4 + 4 + 4 = 12</span>.</li><li><b>The trick.</b> У каждой таблицы свой приём: например, × 4 — удвой два раза.</li><li><b>The table.</b> Посмотри всю таблицу, закрой ответы и вспоминай.</li><li><b>Remember.</b> Три новых примера за раз, вперемешку со знакомыми. <span class="nw">Без таймера.</span></li><li><b>Check.</b> Десять вопросов, одна ошибка — не страшно.</li></ol><p class="note" lang="ru">Лучше 10 минут каждый день, чем час раз в неделю.</p></section>';
  h+='<section class="sheet"><h2>My square</h2><p class="note" lang="ru">Цветные клетки ты уже помнишь. Нажми на любую.</p><div class="tsq" role="group" aria-label="Multiplication square"><span class="hd">×</span>';
  for(j=1;j<=12;j++)h+='<span class="hd'+(q&&q[1]===j?' on':'')+'">'+j+'</span>';
  for(i=1;i<=12;i++){h+='<span class="hd'+(q&&q[0]===i?' on':'')+'">'+i+'</span>';for(j=1;j<=12;j++){var b=i===1||j===1?0:fbox(i,j);h+='<button type="button" class="b'+Math.min(3,b)+(q&&(q[0]===i&&j<=q[1]||q[1]===j&&i<=q[0])?' on':'')+'" data-sq="'+i+'x'+j+'" aria-label="'+i+' times '+j+'">'+i*j+'</button>'}}
  h+='</div>'+(q?tbFactBox(q[0],q[1]):'')+'</section>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){go('home')};
}
function tbFactBox(a,b){
  var k=a,t=b;if(!TRICK[t]||(TRICK[k]&&T_ORDER.indexOf(k)<T_ORDER.indexOf(t))){k=b;t=a}
  if(!TRICK[t])return '<div class="box tfact"><p class="tbig">1 × 1 = <b>1</b></p></div>';
  return '<div class="box tfact"><p class="tbig">'+a+' × '+b+' = <b>'+a*b+'</b></p><ol>'+trickSteps(k,t).map(function(s){return '<li>'+nw(s)+'</li>'}).join('')+'</ol></div>';
}
function renderTable(){
  var s=st.tb;if(!s){st.view='tables';return renderTables()}
  var t=s.t,k=s.k,h='<div class="top"><div class="brand">Table of '+t+'</div><button class="btn sm" id="back">All tables</button></div><section class="sheet"><div class="tsteps" role="tablist">'+T_STEPS.map(function(x,i){return '<button type="button" role="tab" aria-selected="'+(i===s.step)+'" data-tstep="'+i+'"><i>'+(i+1)+'</i><span>'+x+'</span></button>'}).join('')+'</div>',say='',a=s.turn?t:k,b=s.turn?k:t;
  var ctl='<div class="row tctl"><button type="button" class="btn" data-tk="-1" aria-label="One row less"'+(k<2?' disabled':'')+'>−</button><b>'+rowsOf(a,b)+'</b><button type="button" class="btn" data-tk="1" aria-label="One more row"'+(k>11?' disabled':'')+'>+</button></div>';
  if(s.step===0){
    say=saySee(a,b);
    h+='<div class="tsee"><div class="tpic">'+dots(a,b)+'</div><div class="ttxt">'+ctl+'<div class="row between"><p class="tbig">'+a+' × '+b+' = <b>'+a*b+'</b></p>'+speaker(say,'Listen')+'</div><p class="tsum">'+(a>1?'Check by adding:<br><span>'+sumOf(a,b)+' = '+a*b+'</span>':'One row: '+b)+'</p>'+(s.turn?'<p>'+k+' × '+t+' and '+t+' × '+k+': the same dots, the same answer.</p>':'')+'<button type="button" class="btn sm" id="turn">Turn it: '+b+' × '+a+'</button><p class="note" lang="ru">'+(s.turn?'Картинку повернули, а точек столько же. Поэтому '+k+' × '+t+' и '+t+' × '+k+' — один и тот же пример.':'Нажимай + и добавляй по ряду. Справа видно, сколько точек стало: каждый раз на '+t+' больше.')+'</p></div></div>';
  }else if(s.step===1){
    say=TRICK[t][0]+' '+sayFact(k,t);
    h+='<div class="tsee"><div class="tpic">'+dots(k,t,true)+'</div><div class="ttxt"><div class="row between"><p class="tbig">'+TRICK[t][0]+'</p>'+speaker(say,'Listen')+'</div>'+ctl+'<p>'+k+' × '+t+' = ?</p><ol>'+trickSteps(k,t,true).map(function(x){return '<li>'+nw(x)+'</li>'}).join('')+'</ol><p class="note" lang="ru">'+TRICK[t][1]+(T_SPLIT[t].length>1?' На картинке две части — двух видов точек.':t===9?' Крестики — лишний столбик, который отнимаем.':'')+'</p></div></div>';
  }else if(s.step===2){
    var pos=T_ORDER.indexOf(t),old=function(x){return x===1||T_ORDER.indexOf(x)<pos&&T_ORDER.indexOf(x)>=0},nn=[1,2,3,4,5,6,7,8,9,10,11,12].filter(function(x){return !old(x)}).length;
    say=pos?'You know some facts from the other tables.':'Count in twos.';
    h+='<p>'+(nn<12?'<b>'+(12-nn)+'</b> '+(nn===11?'fact is':'facts are')+' easy or from the tables before. New: <b>'+nn+'</b>.':'')+'</p><div class="tlist">';
    for(var i=1;i<=12;i++)h+='<button type="button" class="'+(old(i)?'old':'')+(s.open===i?' on':'')+'" data-tf="'+i+'"><span class="nw">'+i+' × '+t+' =</span> <b>'+(s.hide&&s.open!==i?'?':i*t)+'</b></button>';
    h+='</div><div class="row"><button type="button" class="btn sm" id="hide" aria-pressed="'+s.hide+'">'+(s.hide?'Show the answers':'Hide the answers')+'</button></div>'+(s.open?tbFactBox(s.open,t):'')+'<p class="note" lang="ru">Ответы растут на '+t+'. Светлые примеры ты уже встречал в других таблицах. Закрой ответы, вспомни и нажми, чтобы проверить себя.</p>';
  }else if(s.step===3){
    var kn=tbKnown(t),left=T_KS.filter(function(x){return !fbox(x,t)}).slice(0,3);
    h+='<h3>'+(left.length?'New now: '+left.map(function(x){return '<span class="nw">'+x+' × '+t+'</span>'}).join(', '):'You have met all the facts. Practise the hardest ones')+'</h3><p>You remember '+kn+' of '+T_KS.length+'.</p>'+bar(kn,T_KS.length)+'<p class="note" lang="ru">'+(left.length?'Сначала увидишь пример с приёмом, потом он вернётся несколько раз среди знакомых. Времени сколько угодно. Устал — продолжишь завтра.':'Все примеры уже были. Повтори самые трудные и иди на проверку.')+'</p><div class="row"><button class="btn main" id="tgo">Start</button><button class="btn" data-tpractise="'+t+'">Practise the whole table</button></div>';
  }else{
    h+='<h3>'+(TM.done[t]?'★ Table of '+t+' is done':'Ten questions about the table of '+t)+'</h3><p>One mistake is OK. Take your time.</p><p class="note" lang="ru">Если уже знаешь таблицу, начни сразу с проверки. Примеры с ошибкой вернутся в шаг Remember.</p><div class="row"><button class="btn main" id="tgo">'+(TM.done[t]?'Check again':'Check')+'</button><button class="btn" data-race="'+t+'">⚡ Race × '+t+'</button><button class="btn" data-tpractise="'+t+'">Practise the whole table</button></div>';
  }
  if(s.step<3)h+='<div class="row end"><button class="btn main" data-tstep="'+(s.step+1)+'">Next: '+T_STEPS[s.step+1]+'</button></div>';
  app.innerHTML=h+'</section>';
  document.getElementById('back').onclick=function(){go('tables')};
  var g=document.getElementById('tgo');if(g)g.onclick=function(){tbRun(s.step===3?'learn':'check',t)};
  var u=document.getElementById('turn');if(u)u.onclick=function(){s.turn=!s.turn;render()};
  var y=document.getElementById('hide');if(y)y.onclick=function(){s.hide=!s.hide;s.open=0;render()};
  if(s.step===2&&s.open)say=sayFact(s.open,t);else if(s.step===2&&s.hide)say='';
  if(say)speak(say);
}
function tbSummary(r){
  var ev=r.ev,t=r.t,ms=Object.keys(r.missed),n=tbNext(),left=t?T_KS.filter(function(k){return !fbox(k,t)}).length:0,h='<div class="top"><div class="brand">'+ev.title+'</div></div><section class="sheet"><div class="meta">Result</div><div class="score"><span class="big">'+ev.score+'<span class="of"> / '+ev.max+'</span></span></div>';
  if(r.tb==='check')h+=ev.passed?'<p><b>Table of '+t+' done! ★</b></p>':'<p>Almost. Practise these facts and come back.</p>';
  else if(r.tb==='learn')h+='<p>You remember '+tbKnown(t)+' of '+T_KS.length+' facts of this table.</p>'+bar(tbKnown(t),T_KS.length)+'<p class="note" lang="ru">'+(left?'Хорошее место для перерыва. Следующие примеры можно взять сейчас или завтра.':'Вся таблица пройдена. Теперь проверка.')+'</p>';
  else if(r.tb==='practise')h+='<p>Practice done. You can practise again at any time.</p>';
  else h+='<p>Review done. See you tomorrow!</p>';
  if(ms.length)h+='<div class="box"><b>Look again</b><ul class="tmiss">'+ms.map(function(id){var p=id.split('x').map(Number);return '<li class="nw">'+p[0]+' × '+p[1]+' = '+p[0]*p[1]+'</li>'}).join('')+'</ul></div>';
  h+='<div class="row">'+(r.tb==='review'?'':r.tb==='practise'?'<button class="btn main" data-tpractise="'+(t||0)+'">Practise again</button>'+(t?'<button class="btn" data-race="'+t+'">⚡ Race × '+t+'</button>':''):r.tb==='check'?ev.passed?n?'<button class="btn main" data-table="'+n+'">Next: × '+n+'</button>':'':'<button class="btn main" id="tmore">Remember</button>':left?'<button class="btn main" id="tmore">More facts</button>':'<button class="btn main" id="tchk">Check</button>')+'<button class="btn" data-tables="1">All tables</button></div>';
  h+='<div class="box"><div class="h" lang="ru">Результат для папы</div><div class="row"><a class="btn sm lnk" target="_blank" rel="noopener noreferrer" lang="ru" href="https://t.me/share/url?url='+encodeURIComponent(location.href.split('#')[0])+'&text='+encodeURIComponent(reportText(ev))+'">Отправить в Telegram</a></div></div></section>';
  app.innerHTML=h;
  var a=document.getElementById('tmore'),b=document.getElementById('tchk');if(a)a.onclick=function(){tbRun('learn',t)};if(b)b.onclick=function(){tbRun('check',t)};
}
document.addEventListener('click',function(e){
  var c=function(s){return e.target&&e.target.closest?e.target.closest(s):null},b,y=window.scrollY;
  if(c('[data-tables]'))go('tables');
  else if(c('[data-treview]'))tbRun('review');
  else if(b=c('[data-tpractise]'))tbRun('practise',+b.getAttribute('data-tpractise'));
  else if(b=c('[data-table]'))openTable(+b.getAttribute('data-table'));
  else if(b=c('[data-tstep]')){st.tb.step=+b.getAttribute('data-tstep');st.tb.turn=false;st.tb.open=0;go('tb')}
  else if(b=c('[data-tk]')){st.tb.k=Math.max(1,Math.min(12,st.tb.k+ +b.getAttribute('data-tk')));render();window.scrollTo(0,y)}
  else if(b=c('[data-tf]')){st.tb.open=+b.getAttribute('data-tf');render();window.scrollTo(0,y)}
  else if(b=c('[data-sq]')){st.sq=b.getAttribute('data-sq').split('x').map(Number);render();window.scrollTo(0,y);speak(sayFact(st.sq[0],st.sq[1]))}
});
/* maths-y3.html#tables opens the tables at once */
if(location.hash==='#tables')st.view='tables';
