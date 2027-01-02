/* ================= Fast facts: a race of five with a ghost, flash, the speed map =================
   The aim is to remember, not to count. The time runs from the question to the first digit, so typing does not matter.
   A race is compared only with the best race of the same table; a record needs five right answers.
   maths_y3_v1_sp: f = the last three times of every fact in ms, rec = the best race {ms, sp: five times}, last = clean races. */
/* the level is the time for one answer; the map and Flash follow it, the records are the same on every level */
var SP_LV=[['Easy',10],['Medium',6],['Fast',3]],SP_WRONG=60000,SP_TYPE=1200;
var SP=readJ(LS+'_sp',{f:{},rec:{},last:{}}),F=null;
if(SP.lv===undefined){SP.lv=0;Object.keys(SP.f).forEach(function(k){SP.f[k]=SP.f[k].map(function(x){return x===9000?SP_WRONG:x})})} /* 9000 was the mark of a mistake before the levels */
function spLim(l){return SP_LV[l===undefined?SP.lv:l][1]*1000}
function spSave(){writeJ(LS+'_sp',SP)}
function spNow(){return typeof performance!=='undefined'?performance.now():Date.now()}
function spPut(k,t,ms){var id=fid(k,t);SP.f[id]=(SP.f[id]||[]).concat(Math.round(ms)).slice(-3);spSave()}
/* the middle of the last three, the slower one of two: one lucky answer does not hide a slow fact */
function spOf(k,t){var l=SP.f[fid(k,t)];return l?l.slice().sort(function(a,b){return a-b})[Math.floor(l.length/2)]:0}
function spCls(ms){return !ms?'':ms<=spLim()?'fast':ms<=2*spLim()?'mid':'slow'}
function spGreen(){var n=0;for(var i=2;i<=12;i++)for(var j=i;j<=12;j++)if(spCls(spOf(i,j))==='fast')n++;return n}
function sec(ms){return (Math.round(ms/100)/10).toFixed(1)}
function secs(ms){return '<span class="nw">'+sec(ms)+' s</span>'}
/* the next race: the first table in the learning order that is not all green */
function spNext(){return T_ORDER.filter(function(t){return T_KS.some(function(k){return spCls(spOf(k,t))!=='fast'})})[0]||7}

/* ---------- Questions ---------- */
/* one fact from every group, so all the races of a table are equally hard */
var SP_GROUPS=[[2,10],[3,5,11],[4,9],[6,8],[7,12]];
function raceSet(t){return shuffle(SP_GROUPS.map(pick)).map(function(k){return {k:k,t:t,turn:Math.random()<.5}})}
function flashPool(t){
  var l=[],seen={},ts=t?[t]:T_ORDER;
  ts.forEach(function(x){T_KS.forEach(function(k){var id=fid(k,x);if(!seen[id]){seen[id]=1;l.push({k:k,t:x,ms:spOf(k,x)})}})});return l;
}
/* four facts to remember: slow ones first, then new ones of this or the next table */
function flashTargets(t){
  var slow=shuffle(flashPool(t)).filter(function(x){return x.ms>spLim()}).sort(function(a,b){return b.ms-a.ms}),o=slow.slice(0,4);
  if(o.length<4)shuffle(flashPool(t||spNext())).filter(function(x){return !x.ms}).concat(shuffle(flashPool(t||spNext())).filter(function(x){return x.ms&&x.ms<=spLim()})).forEach(function(x){if(o.length<4&&!o.some(function(y){return fid(y.k,y.t)===fid(x.k,x.t)}))o.push(x)});
  return o;
}
function slowCount(){return flashPool(0).filter(function(x){return x.ms>spLim()}).length}
/* never the same fact twice in a row, unless it is the only one left */
function flashNext(){
  var id=F.cur?fid(F.cur.k,F.cur.t):'',not=function(x){return fid(x.k,x.t)!==id},l=F.q.filter(not).sort(function(a,b){return a.at-b.at}),e=F.easy.filter(not);
  return l[0]&&l[0].at<=F.n?l[0]:e.length?e[F.n%e.length]:l[0]||F.q[0];
}

/* ---------- The game ---------- */
function startRace(t){F={kind:'race',t:t,l:raceSet(t),i:0,sp:[],bad:[],best:SP.rec[t]||null,phase:'count',c:3,x:''};fastOpen();countDown()}
function startFlash(t,ids){
  var q=ids&&ids.length?ids.slice(0,4).map(function(id){var p=id.split('x').map(Number),b=T_ORDER.indexOf(p[1])>=0?p:[p[1],p[0]];return {k:b[0],t:b[1]}}):flashTargets(t);
  var has=function(x){return q.some(function(y){return fid(y.k,y.t)===fid(x.k,x.t)})},easy=shuffle(flashPool(0)).filter(function(x){return !has(x)&&spCls(x.ms)==='fast'}).slice(0,6);
  if(easy.length<3)easy=easy.concat(shuffle(flashPool(2).concat(flashPool(10))).filter(function(x){return !has(x)&&!easy.some(function(y){return fid(x.k,x.t)===fid(y.k,y.t)})}).slice(0,4));
  F={kind:'flash',t:t||0,q:q.map(function(x,i){return {k:x.k,t:x.t,at:i*2,hit:0,goal:true}}),easy:easy.map(function(x){return {k:x.k,t:x.t}}),all:q.length,got:[],n:0,phase:'count',c:3,x:''};fastOpen();countDown();
}
function fastOpen(){spoken=null;go('fast')}
function later(ms,f){var me=F;setTimeout(function(){if(F===me&&st.view==='fast')f()},ms)}
function countDown(){fastDraw();if(!F.c){F.phase='ask';return ask()}fastSound('beep');later(700,function(){F.c--;countDown()})}
function ask(){
  F.cur=F.kind==='race'?F.l[F.i]:flashNext();if(F.kind==='flash')F.cur.turn=Math.random()<.5;
  F.x='';F.first=0;F.fix=false;F.phase='ask';F.t0=spNow();fastDraw();fastTick();
}
function fastSum(){return F.sp.reduce(function(a,b){return a+b},0)}
function fastTick(){
  var me=F,at=F.t0;
  (function step(){
    if(F!==me||st.view!=='fast'||F.phase!=='ask'||F.t0!==at)return;
    var e=(F.first||spNow())-F.t0;
    if(F.kind==='race'){fastGhost(fastSum()+e);var c=document.getElementById('clock');if(c)c.textContent=sec(fastSum()+e)}
    else{var b=document.getElementById('left');if(b)b.style.transform='scaleX('+Math.max(0,1-e/spLim())+')';if(!F.first&&e>=spLim())return flashShow(spLim()*1.5)}
    if(typeof requestAnimationFrame!=='undefined')requestAnimationFrame(step);
  })();
}
/* where the ghost of the best race is after ms of thinking */
function ghostAt(sp,ms){for(var i=0;i<sp.length;i++){if(ms<sp[i])return (i+ms/sp[i])/sp.length;ms-=sp[i]}return 1}
function fastGhost(ms){var g=document.getElementById('ghost');if(g&&F.best)g.style.left=f2(ghostAt(F.best.sp,ms)*100)+'%'}
function f2(v){return Math.round(v*100)/100}
function press(k){
  if(!F||st.view!=='fast'||F.phase!=='ask'&&F.phase!=='copy')return;
  var need=String(F.cur.k*F.cur.t);
  if(k==='⌫'){F.x=F.x.slice(0,-1);F.fix=true;return fastDraw()}
  if(k==='✓'){if(F.x)give();return}
  if(!F.x&&!F.first)F.first=spNow();
  F.x+=k;fastDraw();if(F.x.length>=need.length)give();
}
function give(){
  var c=F.cur,ok=+F.x===c.k*c.t;
  if(F.phase==='copy'){if(ok){F.phase='ok';fastDraw();later(450,flashStep)}else{F.x='';F.shake=true;fastDraw();F.shake=false}return}
  var end=spNow(),ms=F.fix||end-F.first>SP_TYPE?end-F.t0:F.first-F.t0;
  if(F.kind==='race'){
    F.sp.push(ms);spPut(c.k,c.t,ok?ms:SP_WRONG);if(!ok)F.bad.push(fid(c.k,c.t));
    F.phase=ok?'ok':'no';F.i++;fastDraw();fastSound(ok?'pop':'bonk');later(ok?420:SP.lv?2000:3500,function(){if(F.i<F.l.length)ask();else raceEnd()});return;
  }
  if(!ok)return flashShow(SP_WRONG);
  if(ms>spLim())return flashShow(spLim()*1.5);
  spPut(c.k,c.t,ms);F.top=Math.max(F.top||0,ms);F.phase='ok';fastDraw();fastSound('pop');
  if(c.goal&&++c.hit>=2){F.q=F.q.filter(function(x){return x!==c});F.got.push(fid(c.k,c.t))}else if(c.goal)c.at=F.n+4;
  later(420,flashStep);
}
/* too late or wrong: the answer is shown and heard, the child types it, the fact comes back after two others */
function flashShow(ms){
  var c=F.cur;spPut(c.k,c.t,ms);
  if(!c.goal){c={k:c.k,t:c.t,goal:true,turn:c.turn};F.easy=F.easy.filter(function(x){return fid(x.k,x.t)!==fid(c.k,c.t)});F.q.push(c);F.all++;F.cur=c}
  c.hit=0;c.at=F.n+3;F.wrong=ms===SP_WRONG;F.phase='copy';F.x='';fastDraw();speak(sayFact(c.turn?c.t:c.k,c.turn?c.k:c.t));
}
function flashStep(){F.n++;if(!F.q.length||F.n>=24){F.phase='end';return fastFinish()}ask()}
function raceEnd(){
  var ms=fastSum(),t=F.t,old=F.best;F.ms=ms;F.phase='end';F.clean=!F.bad.length;
  F.record=F.clean&&(!old||Math.round(ms/100)<Math.round(old.ms/100));
  if(F.clean){SP.last[t]=(SP.last[t]||[]).concat(Math.round(ms)).slice(-5)}
  if(F.record)SP.rec[t]={ms:Math.round(ms),sp:F.sp.map(Math.round),ts:Date.now()};
  spSave();fastFinish();
}
function fastFinish(){render();window.scrollTo(0,0);if(F.kind==='race'?F.record:!F.q.length){burst();fastSound('tada')}}
function fastSound(n){if(typeof sound==='function')sound(n)}

/* ---------- Screens ---------- */
function toonOf(){var k=typeof who==='function'&&typeof CAST!=='undefined'?who():'classic';return k!=='classic'&&CAST[k]?toonSVG(k):'<svg class="toon-svg" viewBox="0 0 200 230" aria-hidden="true"><circle cx="100" cy="150" r="60" fill="var(--pen)"/></svg>'}
function fastTitle(){return F.kind==='race'?'Race: × '+F.t:'Flash'+(F.t?': × '+F.t:'')}
function renderFast(){
  if(!F){st.view='speed';return renderSpeed()}
  if(F.phase==='end')return F.kind==='race'?raceSummary():flashSummary();
  var r=F.kind==='race',h='<div class="top"><div class="brand">'+fastTitle()+'</div><button class="btn sm" id="quit">Exit</button></div><section class="sheet fgame"><div class="fside">';
  if(r)h+='<div class="row between"><span class="meta" id="fn"></span><b class="clk"><span id="clock">0.0</span> s</b></div><div class="track" aria-hidden="true">'+(F.best?'<div class="lane gh"><div id="ghost" class="rn">'+toonOf()+'</div></div>':'')+'<div class="lane"><div id="me" class="rn">'+toonOf()+'</div></div></div><p class="note" lang="ru">'+(F.best?'Тень — твой рекорд: '+secs(F.best.ms).replace(' s',' с')+'. Обгони её.':'Первый забег: поставь рекорд.')+'</p>';
  else h+='<span class="meta" id="fn"></span><div class="left"><i id="left"></i></div><p class="note" id="ft" lang="ru"></p>';
  h+='<div class="fq" id="fq" aria-live="polite"></div></div><div class="fside"><div class="pad p3">'+['1','2','3','4','5','6','7','8','9','⌫','0','✓'].map(function(k){return '<button type="button" data-fk="'+k+'"'+(k==='⌫'?' class="fn" aria-label="Delete"':k==='✓'?' class="fn" aria-label="OK"':'')+'>'+k+'</button>'}).join('')+'</div></div></section>';
  app.innerHTML=h;
  document.getElementById('quit').onclick=function(){F=null;go('speed')};
  /* the digit counts when the finger touches it; a click without a touch comes from a keyboard or a screen reader */
  app.querySelectorAll('[data-fk]').forEach(function(b){var p=0,k=b.getAttribute('data-fk');b.onpointerdown=function(e){e.preventDefault();p=1;press(k)};b.onclick=function(){if(p){p=0;return}press(k)}});
  fastDraw();
}
/* only the changing parts are redrawn: the keys stay in place under the fingers */
function fastDraw(){
  var q=document.getElementById('fq');if(!q||!F)return;
  var c=F.cur,p=F.phase,r=F.kind==='race',n=document.getElementById('fn'),N;
  if(p==='count'){q.className='fq cnt';q.innerHTML='<b>'+(F.c||'Go!')+'</b>'}
  else{
    N=c.k*c.t;q.className='fq '+p+(F.shake?' shake':'');
    q.innerHTML='<span class="nw">'+(c.turn?c.t+' × '+c.k:c.k+' × '+c.t)+' =</span> <b class="fa">'+(p==='no'?N:F.x||'?')+'</b>'+(p==='copy'?'<p class="fs">'+(F.wrong?'Look':'Time!')+' <b>'+N+'</b></p>':p==='no'?'<p class="fs">You wrote '+esc(F.x)+'</p>':'');
  }
  if(n)n.textContent=r?'Fact '+Math.min(5,F.i+(p==='ok'||p==='no'?0:1))+' of 5':'Fast: '+F.got.length+' of '+F.all;
  if(r){var m=document.getElementById('me');if(m)m.style.left=F.i*20+'%'}
  else{var f=document.getElementById('ft');if(f)f.textContent=p==='copy'?'Посмотри, послушай и введи ответ. Пример скоро вернётся.':'Не считай, а вспомни. Не успел — подскажу.'}
}
/* the next level is offered when every answer was already quick enough for it, an easier one when Flash was too fast */
function lvBtn(l,text){return '<button class="btn" data-lv="'+l+'">'+text+': '+SP_LV[l][1]+' s</button>'}
function lvUp(ms){var l=SP.lv+1;return l<SP_LV.length&&ms<=spLim(l)?lvBtn(l,'Level up! '+SP_LV[l][0]):''}
function lvBox(){return '<section class="sheet"><h2>Level</h2><div class="splv" role="group" aria-label="Level">'+SP_LV.map(function(x,i){return '<button type="button" class="tt'+(i===SP.lv?' now':'')+'" data-lv="'+i+'" aria-pressed="'+(i===SP.lv)+'"><b>'+x[0]+'</b><span class="nw">'+x[1]+' s</span></button>'}).join('')+'</div><p class="note" lang="ru">Столько секунд даётся на один ответ. Начни с&nbsp;Easy. Рекорды при смене уровня остаются.</p></section>'}
function spList(l){return '<ul class="splist">'+l.map(function(x){return '<li class="'+x[2]+'"><span class="nw">'+x[0]+'</span><b class="nw">'+x[1]+'</b></li>'}).join('')+'</ul>'}
function fastBuddy(happy){
  if(typeof who!=='function'||typeof CAST==='undefined'||!CAST[who()])return;
  var k=who(),b=el(mascot(k,lineOf(k,happy?'good':'start'),''));app.insertBefore(b,app.children[1]||null);animate(b,k,happy?pickOne(CHEER):MOOD.wave);
}
function raceSummary(){
  var t=F.t,o=F.best,d=o?F.ms-o.ms:0,slow=[],h='<div class="top"><div class="brand">'+fastTitle()+'</div><button class="btn sm" data-speed="1">All races</button></div><section class="sheet"><div class="score"><span class="big">'+sec(F.ms)+'<span class="of"> s</span></span></div>';
  if(F.record)h+='<div class="fb ok"><b>'+(o?'New record! '+sec(o.ms-F.ms)+' s faster':'Your first record!')+'</b></div>';
  else if(!F.clean)h+='<p><b>'+(5-F.bad.length)+' of 5 right.</b> A record needs all five.</p><p class="note" lang="ru">Для рекорда нужны пять верных ответов.</p>';
  else h+='<p>All five right! '+(Math.round(d/100)>0?'The record is '+secs(o.ms)+', only '+secs(d)+' away.':'The same time as the record!')+'</p>';
  F.l.forEach(function(c,i){var id=fid(c.k,c.t);if(F.bad.indexOf(id)>=0||F.sp[i]>spLim())slow.push(id)});
  h+=spList(F.l.map(function(c,i){var no=F.bad.indexOf(fid(c.k,c.t))>=0;return [(c.turn?c.t+' × '+c.k:c.k+' × '+c.t)+' = '+c.k*c.t,no?'look again':sec(F.sp[i])+' s',no?'slow':spCls(F.sp[i])]}));
  if(slow.length)h+='<p class="note" lang="ru">Flash поможет запомнить примеры, которые заняли больше '+SP_LV[SP.lv][1]+' с или были с ошибкой.</p>';
  h+='<div class="row"><button class="btn main" data-race="'+t+'">Race again</button>'+(slow.length?'<button class="btn" id="fl">Flash: '+slow.length+(slow.length===1?' fact':' facts')+'</button>':'')+(F.clean?lvUp(Math.max.apply(null,F.sp)):'')+'</div>';
  var l=SP.last[t]||[];if(l.length>1)h+='<p class="note">Last races: <span>'+l.map(secs).join(', ')+'</span></p>';
  app.innerHTML=h+'</section>';fastBuddy(F.clean);
  var b=document.getElementById('fl');if(b)b.onclick=function(){startFlash(t,slow)};
}
function flashSummary(){
  var t=F.t,left=F.q.length,h='<div class="top"><div class="brand">'+fastTitle()+'</div><button class="btn sm" data-speed="1">All races</button></div><section class="sheet"><div class="score"><span class="big">'+F.got.length+'<span class="of"> / '+F.all+'</span></span></div><div class="fb '+(left?'form':'ok')+'"><b>'+(left?'Good work! The others come back next time.':'All the facts are fast now!')+'</b></div>';
  h+=spList(F.got.map(function(id){return [id,'fast']}).concat(F.q.map(function(x){return [fid(x.k,x.t),'mid']})).map(function(x){var p=x[0].split('x').map(Number);return [p[0]+' × '+p[1]+' = '+p[0]*p[1],x[1]==='fast'?'fast':'again',x[1]]}));
  h+='<div class="row">'+(t?'<button class="btn main" data-race="'+t+'">Race × '+t+'</button>':'<button class="btn main" data-race="'+spNext()+'">Race × '+spNext()+'</button>')+'<button class="btn" data-flash="'+t+'">Flash again</button>'+(!left?lvUp(F.top):SP.lv?lvBtn(SP.lv-1,'Easier'):'')+'</div><p class="note" lang="ru">Устал — остановись. Завтра эти примеры вспомнятся легче.</p></section>';
  app.innerHTML=h;fastBuddy(true);
}
function spText(){return PAGE.title+'. Times tables.\nFast facts: '+spGreen()+' of 66 ('+SP_LV[SP.lv][0]+', '+SP_LV[SP.lv][1]+' s).'+T_ORDER.filter(function(t){return SP.rec[t]}).map(function(t){return '\n× '+t+': '+sec(SP.rec[t].ms)+' s'}).join('')}
function renderSpeed(){
  var L=SP_LV[SP.lv][1],g=spGreen(),n=spNext(),s=slowCount(),q=st.sm,i,j,ms,h='<div class="top"><div class="brand">Fast facts</div><button class="btn sm" id="back">All tables</button></div>';
  h+=lvBox()+'<section class="sheet"><h2>Race: five facts</h2><p class="note" lang="ru">Пять примеров на время. Все пять верны — засчитываем рекорд. Потом обгоняй свою тень.</p><div class="tpath">'+T_ORDER.map(function(t){var r=SP.rec[t];return '<button type="button" class="tt'+(r?' done':'')+(t===n?' now':'')+'" data-race="'+t+'" aria-label="Race: table of '+t+'"><b>× '+t+'</b><span>'+(r?'★ '+secs(r.ms):t===n?'start here':'&nbsp;')+'</span></button>'}).join('')+'</div></section>';
  h+='<section class="sheet"><h2>Flash: '+L+' seconds</h2><p class="note" lang="ru">Вспомни ответ за '+L+' секунд'+(L===3?'ы':'')+'. Не успел — увидишь его, введёшь, и пример скоро вернётся.</p><div class="row"><button class="btn main" data-flash="0">'+(s?'Start: '+s+' slow '+(s===1?'fact':'facts'):'Start')+'</button></div></section>';
  h+='<section class="sheet"><div class="row between"><h2>Speed map</h2><b>'+g+' of 66 green</b></div>'+bar(g,66)+'<div class="spkey" lang="ru"><span><i class="fast"></i>до '+L+' с: успеваешь</span><span><i class="mid"></i>'+L+'–'+2*L+' с: почти</span><span><i class="slow"></i>дольше или с ошибкой</span><span><i></i>ещё не было</span></div><div class="tsq spm" role="group" aria-label="Speed map"><span class="hd">×</span>';
  for(j=2;j<=12;j++)h+='<span class="hd'+(q&&q[1]===j?' on':'')+'">'+j+'</span>';
  for(i=2;i<=12;i++){h+='<span class="hd'+(q&&q[0]===i?' on':'')+'">'+i+'</span>';for(j=2;j<=12;j++){ms=spOf(i,j);h+='<button type="button" class="b0 '+spCls(ms)+(q&&q[0]===i&&q[1]===j?' on':'')+'" data-sm="'+i+'x'+j+'" aria-label="'+i+' times '+j+(ms?', '+({fast:'fast',mid:'almost',slow:'slow'})[spCls(ms)]:'')+'">'+i*j+'</button>'}}
  h+='</div>'+(q?tbFactBox(q[0],q[1]):'')+'</section>';
  if(g||s)h+='<section class="sheet"><div class="row between"><b lang="ru">Результат для папы</b><a class="btn sm lnk" target="_blank" rel="noopener noreferrer" lang="ru" href="https://t.me/share/url?url='+encodeURIComponent(location.href.split('#')[0])+'&text='+encodeURIComponent(spText())+'">Отправить в Telegram</a></div></section>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){go('tables')};
}
document.addEventListener('click',function(e){
  var c=function(s){return e.target&&e.target.closest?e.target.closest(s):null},b,y=window.scrollY;
  if(b=c('[data-lv]')){SP.lv=+b.getAttribute('data-lv');spSave();if(st.view==='speed'){render();window.scrollTo(0,y)}else{F=null;go('speed')}}
  else if(c('[data-speed]')){F=null;go('speed')}
  else if(b=c('[data-race]'))startRace(+b.getAttribute('data-race'));
  else if(b=c('[data-flash]'))startFlash(+b.getAttribute('data-flash'));
  else if(b=c('[data-sm]')){st.sm=b.getAttribute('data-sm').split('x').map(Number);render();window.scrollTo(0,y);speak(sayFact(st.sm[0],st.sm[1]))}
});
document.addEventListener('keydown',function(e){
  if(st.view!=='fast'||!F||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  var k=/^\d$/.test(e.key)?e.key:e.key==='Backspace'?'⌫':e.key==='Enter'&&!(e.target&&e.target.tagName==='BUTTON')?'✓':'';
  if(k&&F.phase!=='end'){e.preventDefault();press(k)}
});
/* the page was hidden in the middle of a race: that race does not count */
document.addEventListener('visibilitychange',function(){if(document.hidden&&st.view==='fast'&&F&&F.phase!=='end'){F=null;go('speed')}});
if(location.hash==='#speed')st.view='speed';
