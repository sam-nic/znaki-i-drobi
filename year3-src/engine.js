/* ================= Engine for the Year 3 pages: topics, practice, check ================= */
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function mixed(a){var b,n=0;do{b=shuffle(a)}while(b.join('|')===a.join('|')&&++n<30);return b}
function plu(n,one,few,many){var a=n%100,b=n%10;return n+' '+(a>10&&a<15?many:b===1?one:b>1&&b<5?few:many)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
/* tasks are plain data: a started practice is stored and continued later */
function ch(mod,q,right,wrong,why,ru){var o=shuffle([right].concat(wrong.filter(function(x,i){return x!==right&&wrong.indexOf(x)===i})));return {mod:mod,q:q,choice:{opts:o,correct:o.indexOf(right)},steps:why,ru:ru}}
function num(mod,q,ans,why,ru){return {mod:mod,q:q,ans:String(ans),num:true,steps:why,ru:ru}}
function typed(mod,q,ans,why,ru){return {mod:mod,q:q,ans:ans,steps:why,ru:ru}}
function words(mod,q,s,why,ru){var end=/[?.!]$/.test(s)?s.slice(-1):'',l=s.replace(/[?.!]$/,'').replace('Tom and Anna','Tom_and_Anna').split(' ').map(function(x){return x.replace(/_/g,' ')});return {mod:mod,q:q,ans:l.join(' '),tiles:mixed(l),end:end,steps:'<b>'+s+'</b><br>'+why,ru:ru}}

var LS=PAGE.key,VERSION=PAGE.version;
var TRAIN_N=12,UNLOCK_N=6,CHECK_N=8,MISS_MAX=1,DAILY_N=5;
var app=document.getElementById('app');
var st={view:'home',tab:'play',mod:null,run:null,ru:false,events:[]};
function readJ(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function writeJ(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
st.events=readJ(LS,[]);
function modOf(id){return MODS.filter(function(m){return m.id===id})[0]}

/* ---------- Progress ---------- */
function progress(){var p={};MODS.forEach(function(m){p[m.id]={passed:false,failed:0,trained:0}});
  st.events.forEach(function(e){var x=p[e.mod];if(!x)return;if(e.kind==='module'){if(e.passed){x.passed=true;x.failed=0}else x.failed=e.ts;x.best=Math.max(x.best||0,e.score)}else if(e.kind==='train')x.trained=e.ts});return p}
function halfDone(id){var r=savedRun('train',id);return r?r.done:0}
/* after a failed check the topic check opens again when half of a practice is done */
function locked(id){var x=progress()[id];return !!x.failed&&!(x.trained>=x.failed)&&halfDone(id)<UNLOCK_N}
/* the check can be started from the beginning once half of a practice has been done */
function canRestart(id){return !locked(id)&&(progress()[id].trained>0||halfDone(id)>=UNLOCK_N)}
function againBtn(mod,text){return '<button type="button" class="btn sm" data-again="'+mod+'">'+text+'</button>'}
/* two mistakes: the check cannot be passed any more, so the new start is at hand */
function againTop(r){return r.kind==='check'&&!r.tb&&r.results.concat(r.vocab||[]).filter(function(x){return !x.ok}).length>MISS_MAX&&canRestart(r.mod)?againBtn(r.mod,'Start again'):''}
function nextMod(){var p=progress();return MODS.filter(function(m){return p[m.id].failed})[0]||MODS.filter(function(m){return !p[m.id].passed})[0]||null}

/* ---------- Unfinished runs ---------- */
function runsRead(){return readJ(LS+'_runs',{})}
function keepRun(){var r=st.run;if(!r||r.ev||r.tb)return;var m=runsRead();r.ts=Date.now();m[r.kind+':'+(r.mod||'')]=r;writeJ(LS+'_runs',m)}
function dropRun(kind,mod){var m=runsRead();delete m[kind+':'+(mod||'')];writeJ(LS+'_runs',m)}
function savedRun(kind,mod){var r=runsRead()[kind+':'+(mod||'')];return r&&r.v===PAGE.format&&r.tasks&&r.tasks[r.i]&&(!r.mod||modOf(r.mod))?r:null}
function lastRunSaved(){var m=runsRead();return Object.keys(m).map(function(k){var a=k.split(':');return savedRun(a[0],a[1])}).filter(Boolean).sort(function(a,b){return b.ts-a.ts})[0]||null}

/* ---------- Building tasks ---------- */
function sig(t){return (t.v?JSON.stringify(t.v):'')+t.q+'|'+(t.choice?t.choice.opts[t.choice.correct]:t.ans)}
function make(id,lv,g,word){var m=modOf(id),t=m.lv[lv][g](id,word);t.g=[lv,g];return t}
function vocTask(id,i){var W=modOf(id).W,w=W[i],o=[],all=[];MODS.forEach(function(m){(m.W||[]).forEach(function(x){if(x[0]!==w[0]&&x[2]!==w[2]&&all.indexOf(x[0])<0)all.push(x[0])})});
  var own=shuffle(W.filter(function(x){return x!==w}).map(function(x){return x[0]})).slice(0,2);o=own;while(o.length<2){var z=pick(all);if(o.indexOf(z)<0)o.push(z)}
  var t=ch(id,'Which word means: <b>'+w[1]+'</b>?',w[0],o,'<b>'+w[0]+'</b> = '+w[1]+'. '+w[2]+'.','Какое слово подходит к объяснению? По-русски это «'+w[2]+'».');t.voc=i;return t}
function fresh(f,seen){var t,n=0;do{t=f()}while(seen[sig(t)]&&++n<40);seen[sig(t)]=1;return t}
function taskSet(id,n){
  if(modOf(id).story)return storySet(id,n);
  var m=modOf(id),l=[],seen={},v=m.W?2:0,w=m.L.words?shuffle(m.L.words.map(function(x){return x[0]})):null;
  if(v)shuffle(m.W.map(function(x,i){return i})).slice(0,v).forEach(function(i){l.push(vocTask(id,i))});
  for(var i=0;i<n-v;i++)(function(i){var lv=Math.min(2,Math.floor(i*3/(n-v))),g=i%m.lv[lv].length;l.push(fresh(function(){return make(id,lv,g,w?w[i%w.length]:undefined)},seen))})(i);
  return l;
}
function similar(t){
  if(t.v)return storySimilar(t);
  if(t.voc!==undefined)return vocTask(t.mod,t.voc);
  if(t.word)return make(t.mod,t.g[0],t.g[1],t.word);
  var s={};s[sig(t)]=1;return fresh(function(){return make(t.mod,t.g[0],t.g[1])},s);
}
function dailyMods(){var p=progress(),l=MODS.filter(function(m){return !m.story&&(p[m.id].passed||p[m.id].trained||p[m.id].failed)});return l}
function dayOf(ts){var d=new Date(ts);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}
function dailyDone(){return st.events.some(function(e){return e.kind==='daily'&&dayOf(e.ts)===dayOf(Date.now())})}
function dailySet(){var l=shuffle(dailyMods()),o=[],seen={};for(var i=0;i<DAILY_N;i++)(function(m,lv){lv=Math.min(topLv(m.id),Math.max(lv,lvOf(m.id)-(i<2?1:0)));o.push(fresh(function(){return make(m.id,lv,ri(0,m.lv[lv].length-1))},seen))})(l[i%l.length],i<2?0:i<4?1:2);return o}
/* ---------- Difficulty follows the answers: two right in a row, one level up; after a mistake it takes three;
   two mistakes in a row, one level down. The next practice starts one level lower, to warm up ---------- */
var LV=readJ(LS+'_lvl',{});
function topLv(mod){return modOf(mod).lv.length-1}
function lvOf(mod){return Math.max(0,Math.min(topLv(mod),LV[mod]||0))}
function setLv(mod,l){LV[mod]=l;writeJ(LS+'_lvl',LV)}
function adapt(r,t,ok){
  if(r.kind!=='train'||r.lv===undefined||t.voc!==undefined)return 0;
  var was=r.lv;
  if(ok){r.bad=0;if(++r.hot>=2){r.hot=0;r.lv=Math.min(topLv(r.mod),r.lv+1)}}
  else{r.hot=-1;if(++r.bad>=2){r.bad=0;r.lv=Math.max(0,r.lv-1)}}
  if(r.lv!==was)setLv(r.mod,r.lv);
  return r.lv-was;
}
/* the next unseen question is made again for the level of the moment */
function refit(r,i){
  var t=r.tasks[i],lv=r.lv;if(r.kind!=='train'||lv===undefined||!t||t.retry||t.voc!==undefined)return;
  var seen={};r.tasks.slice(0,i).forEach(function(x){seen[sig(x)]=1});
  if(t.v){var Q=STORIES[t.mod].f(t.v).q,V=JSON.stringify(t.v),best=null; /* the nearest level that still has unseen questions about this text */
    Q.forEach(function(q,a){var d=Math.abs(a-lv)*2+(a>lv?1:0),free=q.map(function(x,k){return k}).filter(function(k){return !r.tasks.slice(0,i).some(function(x){return x.k&&x.k[0]===a&&x.k[1]===k&&JSON.stringify(x.v)===V})});if(free.length&&(!best||d<best.d))best={d:d,a:a,free:free}});
    if(best)r.tasks[i]=storyTask(t.mod,t.v,best.a,pick(best.free));return}
  var gs=modOf(t.mod).lv[lv];
  r.tasks[i]=fresh(function(){return make(t.mod,lv,i%gs.length,t.word)},seen);
}
function stars(r){if(r.kind!=='train'||r.lv===undefined)return '';var n=topLv(r.mod)+1,s='';for(var i=0;i<n;i++)s+=i<=r.lv?'★':'☆';return '<span class="lvl" title="Level '+(r.lv+1)+' of '+n+'">'+(r.lv===3?'Challenge ':'Level ')+s+'</span>'}
function startRun(kind,mod,again){
  if(kind==='check'&&locked(mod))return;
  var old=again?null:savedRun(kind,mod);
  if(old){st.run=old}
  else st.run={v:PAGE.format,kind:kind,mod:mod||null,tasks:kind==='daily'?dailySet():taskSet(mod,kind==='check'?CHECK_N:TRAIN_N),i:0,done:0,phase:'ask',fb:null,input:'',picked:null,picks:[],results:[]};
  if(!old&&kind==='train'){var R=st.run;R.lv=Math.max(0,lvOf(mod)-1);R.hot=0;R.bad=0;for(var q=0;q<R.tasks.length;q++)refit(R,q)}
  st.view='run';st.ru=false;spoken=null;keepRun();render();window.scrollTo(0,0);
}
function planned(r){return r.tasks.filter(function(t){return !t.retry}).length}

/* ---------- Voice ---------- */
var VOICE=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
/* the best voice of the device: neural first, then clear British ones; toy voices never win */
function voiceRank(v){var n=v.name,s=0;if(!/^en/i.test(v.lang))return -1;if(/Eddy|Flo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Kathy|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|compact|espeak/i.test(n))return 0;
  if(/natural|neural/i.test(n))s+=60;else if(/premium/i.test(n))s+=55;else if(/enhanced|siri/i.test(n))s+=45;else if(/google/i.test(n))s+=35;else s+=10;
  if(/^en[-_]GB/i.test(v.lang))s+=20;else if(/^en[-_]US/i.test(v.lang))s+=5;return s}
function voices(){try{return speechSynthesis.getVoices().filter(function(v){return voiceRank(v)>0}).sort(function(a,b){return voiceRank(b)-voiceRank(a)})}catch(e){return []}}
function myVoice(){var l=voices(),n='';try{n=localStorage.getItem('y3_voice')}catch(e){}return l.filter(function(v){return v.name===n})[0]||l[0]||null}
function voiceBox(){if(PAGE.recorded)return '';var l=VOICE?voices().slice(0,8):[],m=myVoice();return l.length<2?'':'<section class="sheet" id="vb"><label for="vs"><b>Voice</b></label><div class="row"><select id="vs">'+l.map(function(v){return '<option'+(v===m?' selected':'')+' value="'+esc(v.name)+'">'+esc(v.name)+'</option>'}).join('')+'</select>'+speaker('Hello! Let us read and learn together.','Listen to the voice')+'</div></section>'}
function phrases(s){return s.replace(/([.!?]”?)\s+(?=[“…A-Z0-9])/g,'$1\n').split('\n').map(function(x){return x.trim()}).filter(function(x){return /[a-z0-9]/i.test(x)&&!/[а-яё]/i.test(x)})} /* Russian is only shown, never spoken */
/* recorded phrases: year3-audio/<hash>.m4a, the list of hashes comes with the page; what is not recorded is read by the device */
function hashOf(s){var h=5381,g=52711,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);h=(h*33^c)>>>0;g=(g*31+c)>>>0}return ('000000'+(h%2176782336).toString(36)).slice(-6)+('00'+(g%1296).toString(36)).slice(-2)}
var REC={},player=null,queueNo=0,blobs={},heard=[];
(typeof AUDIO==='undefined'?'':AUDIO).replace(/.{8}/g,function(x){REC[x]=1});
/* a phrase with changing numbers is put together from recorded parts, the longest first; "~" marks a part that goes on */
function clipParts(x){
  if(clip(x))return [clip(x)];
  var w=x.split(' ');
  return (function from(i){if(i>=w.length)return [];for(var j=w.length;j>i;j--){var s=w.slice(i,j).join(' '),u=j===w.length?clip(s)||clip(s.replace(/[.?!]$/,'')+'.'):clip(s+'~'),r=u&&from(j);if(r)return [u].concat(r)}return null})(0);
}
function clip(x){var h=hashOf(x);return REC[h]?'year3-audio/'+h+'.m4a':''}
/* the next clips are fetched in advance, so there is no gap between sentences */
function warm(u){if(!u||blobs[u]||typeof fetch==='undefined'||location.protocol==='file:')return;blobs[u]=u;fetch(u).then(function(r){return r.ok?r.blob():null}).then(function(b){if(b){blobs[u]=URL.createObjectURL(b);heard.push(u);if(heard.length>60){var o=heard.shift();URL.revokeObjectURL(blobs[o]);delete blobs[o]}}}).catch(function(){})}
function hush(){queueNo++;if(player)try{player.pause()}catch(e){}if(VOICE)try{speechSynthesis.cancel()}catch(e){}}
function speak(s){
  hush();var l=phrases(s),n=queueNo,i=0;
  if(PAGE.recorded&&typeof Audio!=='undefined'){player=player||new Audio();l.slice(0,3).forEach(function(x,a){(clipParts(x)||[]).forEach(function(u,b){if(a||b)warm(u)})})}
  (function step(){
    if(n!==queueNo||i>=l.length)return;var x=l[i++],u=player?clipParts(x):null,done=false,k=0;
    function nextOne(){if(!done){done=true;step()}}
    if(l[i])(clipParts(l[i])||[]).forEach(warm);
    if(!u)return synth(x,nextOne);
    player.onended=function(){if(n===queueNo&&!done&&++k<u.length)put();else nextOne()};player.onerror=function(){if(!done&&n===queueNo){done=true;synth(x,step)}};
    function put(){player.src=blobs[u[k]]&&blobs[u[k]]||u[k];var p=player.play();if(p&&p.catch)p.catch(function(){})}
    put();
  })();
}
function synth(x,end){if(!VOICE)return end();try{var v=myVoice(),u=new SpeechSynthesisUtterance(x);u.lang=v?v.lang:'en-GB';u.rate=.88;if(v)u.voice=v;u.onend=end;keepU=u;speechSynthesis.speak(u)}catch(e){}}
var keepU=null; /* some browsers drop an utterance that nothing refers to */
function plain(h){return h.replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<span class="fr"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,' $1 over $2 ').replace(/<span class="(?:sign|week)"[\s\S]*?<\/span>/g,' ').replace(/<span class="gap"><\/span>/g,' … ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/ × /g,' times ').replace(/ ÷ /g,' divided by ').replace(/ − /g,' minus ').replace(/ = \?\s*$/,' equals what?').replace(/\?(?=\s*[+×÷=])/g,'what number').replace(/\s+/g,' ').replace(/([a-z0-9…])\s+([.,!?])(?=\s|$)/gi,'$1$2').trim()}
/* after the answer the right word or sentence is heard */
function sayAnswer(t){
  if(t.word)return t.word;if(t.tiles)return t.ans+t.end;if(modOf(t.mod).ch!=='en')return '';
  var a=answerText(t);
  if(t.q.indexOf('class="gap"')>=0)return plain(t.q.replace('<span class="gap"></span>',a==='—'?'':a)).replace(/\([^)]*\)/g,'').replace(/^Write [^:]*: /,'').replace(/ Write the missing word\./,'').replace(/\s+/g,' ').trim();
  return /^Which sentence|^<span class="sign"/.test(t.q)?plain(a):'';
}
function tell(m,h){return m.ch==='ma'?mathSpeech(plain(h)):m.L.say&&h===m.L.rule?m.L.say:plain(h).replace(/ = …$/,'.')}
function sayOf(t){return t.word||tell(modOf(t.mod),t.q)}
function speaker(s,label){return VOICE||PAGE.recorded?'<button type="button" class="btn sm spk" data-say="'+esc(s)+'" aria-label="'+(label||'Listen')+'">🔊</button>':''}

/* ---------- Checking ---------- */
function norm(s){return String(s).trim().toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g,' ')}
function judge(t,input){
  var r=st.run;
  if(t.choice)return {res:r.picked===null?'invalid':r.picked===t.choice.correct?'ok':'wrong'};
  if(t.tiles){if(r.picks.length<t.tiles.length)return {res:'invalid'};var s=r.picks.map(function(i){return t.tiles[i]}).join(t.letters?'':' ');return {res:s===(t.letters?t.ans.replace(/ /g,''):t.ans)?'ok':'wrong'}}
  var v=norm(input);if(!v)return {res:'invalid'};
  if(t.num){v=v.replace(/(\d)[ ,](?=\d{3}\b)/g,'$1');if(!/^\d+$/.test(v))return {res:'invalid'};return {res:Number(v)===Number(t.ans)?'ok':'wrong'}}
  return {res:v===norm(t.ans)?'ok':'wrong'};
}
function submit(){
  var r=st.run,t=r.tasks[r.i];if(r.phase!=='ask')return;
  var fb=judge(t,r.input);
  if(fb.res==='invalid'){r.fb=fb;render();return}
  r.fb=fb;r.phase='fb';var ok=fb.res==='ok';fb.step=adapt(r,t,ok);
  if(!t.retry){r.results.push({mod:t.mod,ok:ok});}
  if(ok)r.done++;
  if(r.tb)tbAnswer(r,t,ok);
  else if(!ok){var n=similar(t);if(fb.step<0&&!t.word&&!t.v){var gs=modOf(t.mod).lv[r.lv];n=make(t.mod,r.lv,r.i%gs.length)}n.retry=true;r.tasks.splice(r.i+1,0,n)}
  keepRun();render();
  if(ok)burst();var said=sayAnswer(t),w=!ok&&typeof howTo!=='undefined'?howTo(t):null;if(w)said=mathSpeech(plain(w.rule));if(said)speak(said);
}
function next(){
  var r=st.run;if(r.phase!=='fb')return;
  if(r.i===r.tasks.length-1)return r.tb?tbFinish(r):finishRun();
  r.i++;refit(r,r.i);r.phase=r.tasks[r.i].learn?'learn':'ask';r.fb=null;r.input='';r.picked=null;r.picks=[];st.ru=false;keepRun();render();window.scrollTo(0,0);
  /* the same text goes on: show the next question, the text stays right above it */
  var a=r.tasks[r.i-1],b=r.tasks[r.i],q=app.querySelector('.qrow');if(innerWidth<900&&b.v&&a.v&&JSON.stringify(a.v)===JSON.stringify(b.v)&&q&&q.scrollIntoView)q.scrollIntoView({block:narrow()?'start':'center'});
}
function finishRun(){
  var r=st.run,score=r.results.filter(function(x){return x.ok}).length,max=r.results.length;
  var ev={kind:r.kind==='check'?'module':r.kind,mod:r.mod||'',title:runTitle(r),score:score,max:max,ts:Date.now()};
  if(r.kind==='check'){ev.passed=max-score<=MISS_MAX;if(score===max)setLv(r.mod,topLv(r.mod));else if(ev.passed)setLv(r.mod,Math.max(lvOf(r.mod),2))}
  ev.need=r.results.filter(function(x){return !x.ok}).map(function(x){return x.mod}).filter(function(x,i,a){return a.indexOf(x)===i});
  r.ev=ev;dropRun(r.kind,r.mod);if(r.kind==='check'&&!ev.passed)dropRun('train',r.mod);
  st.events.push(ev);st.events=st.events.slice(-300);writeJ(LS,st.events);
  st.view='summary';render();window.scrollTo(0,0);
}

/* ---------- Screens ---------- */
function runTitle(r){return r.tb?tbTitle(r):r.kind==='daily'?'Five for today':modOf(r.mod).title+(r.kind==='check'?': check':': practice')}
function render(){if(st.view!=='run')hush();({home:renderHome,tables:typeof renderTables==='undefined'?0:renderTables,tb:typeof renderTable==='undefined'?0:renderTable,speed:typeof renderSpeed==='undefined'?0:renderSpeed,fast:typeof renderFast==='undefined'?0:renderFast,lesson:renderLesson,run:renderRun,summary:renderSummary})[st.view]()}
function go(view,mod){st.view=view;if(mod)st.mod=mod;render();window.scrollTo(0,0)}
function bar(n,of){return '<div class="bar" role="progressbar" aria-valuenow="'+n+'" aria-valuemax="'+of+'"><i style="width:'+Math.round(n/of*100)+'%"></i></div>'}
function chip(id,p){var x=p[id];return x.passed?'<span class="chip ok">★ done</span>':x.failed?'<span class="chip need">practise</span>':savedRun('train',id)||savedRun('check',id)?'<span class="chip key">started</span>':''}
/* ---------- Version: shown at the start; what is new stays until OK; a newer published version offers a button ---------- */
var newer='';
function seenVersion(){try{return localStorage.getItem(LS+'_seen')}catch(e){return VERSION}}
function newsBox(){
  if(newer)return '<section class="sheet news"><h3>New version: '+newer+'</h3><p lang="ru">Вышло обновление. Сейчас открыта '+VERSION+'.</p><div class="row"><button class="btn main" id="upd">Update</button></div></section>';
  if(seenVersion()===VERSION)return '';
  return '<section class="sheet news"><h3>New version: '+VERSION+'</h3><ul lang="ru">'+PAGE.news.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><div class="row"><button class="btn main" id="seen">OK</button></div></section>';
}
function askVersion(){
  if(typeof fetch==='undefined'||location.protocol==='file:')return;
  fetch('year3-version.txt?'+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(v){v=v.trim();if(/^v\.\d{6}\.\d+$/.test(v)&&v!==VERSION&&v!==newer){newer=v;if(st.view==='home')render()}}).catch(function(){});
}
function renderHome(){
  var p=progress(),n=nextMod(),s=lastRunSaved(),done=MODS.filter(function(m){return p[m.id].passed}).length;
  var h='<div class="top"><div class="brand">'+PAGE.title+' <span class="ver">'+VERSION+'</span></div><a class="btn sm lnk" href="'+PAGE.other[0]+'">'+PAGE.other[1]+'</a></div>';
  h+=newsBox();
  if(PAGE.maths)h+=tbHomeCard();
  if(s)h+='<section class="sheet goon"><div class="meta">You stopped here</div><h3>'+runTitle(s)+'</h3><p>Question '+(s.tasks.slice(0,s.i+1).filter(function(t){return !t.retry}).length)+' of '+planned(s)+'</p><div class="row"><button class="btn pen" data-go-on="'+s.kind+':'+(s.mod||'')+'">Continue</button>'+(s.kind==='check'&&canRestart(s.mod)?againBtn(s.mod,'Start the check again'):'')+'</div></section>';
  h+='<section class="sheet"><div class="row between"><h2>'+(n?'Next: '+n.title:'All topics done!')+'</h2><b>★ '+done+' of '+MODS.length+'</b></div>'+bar(done,MODS.length)+(n?'<div class="row"><button class="btn main" data-open="'+n.id+'">Let\'s go</button></div>':'')+'</section>';
  if(dailyMods().length)h+='<section class="sheet"><h3>Five for today</h3>'+(dailyDone()?'<p>Done! Come back tomorrow.</p>':'<p>Five questions from the topics you know.</p><div class="row"><button class="btn" id="daily">Start</button></div>')+'</section>';
  PAGE.groups.forEach(function(g){
    h+='<section class="sheet"><h2>'+g[1]+'</h2>'+(g[2]?'<p class="note">'+g[2]+'</p>':'')+'<div class="mods">';
    MODS.filter(g[0]).forEach(function(m){h+='<button class="mod" data-open="'+m.id+'"><span class="n">'+(MODS.indexOf(m)+1)+'</span><span class="t"><b>'+m.title+'</b><span>'+m.sub+'</span></span>'+chip(m.id,p)+'</button>'});
    h+='</div></section>'});
  app.innerHTML=h+voiceBox();
  var vs=document.getElementById('vs');if(vs)vs.onchange=function(){try{localStorage.setItem('y3_voice',vs.value)}catch(e){}speak('Hello! Let us read and learn together.')};
  var o=document.getElementById('seen');if(o)o.onclick=function(){try{localStorage.setItem(LS+'_seen',VERSION)}catch(e){}render()};
  var up=document.getElementById('upd');if(up)up.onclick=function(){location.replace(location.pathname+'?'+newer)};
  var d=document.getElementById('daily');if(d)d.onclick=function(){startRun('daily')};
}
function renderLesson(){
  var m=modOf(st.mod),L=m.L,x=progress()[m.id],lk=locked(m.id),tr=savedRun('train',m.id),ck=savedRun('check',m.id),d=halfDone(m.id);
  var h='<div class="top"><div class="brand">'+m.title+'</div><div class="row">'+(PAGE.maths?'<button class="btn sm" data-tables="1">× Tables</button>':'')+'<button class="btn sm" id="back">All topics</button></div></div><section class="sheet">';
  h+='<div class="box rule"><div class="row between"><div class="h">Rule</div>'+speaker(tell(m,L.rule),'Listen to the rule')+'</div><p class="big">'+L.rule+'</p></div>';
  if(m.story)h+=storyBox(m.id,st.sample&&st.sample[0]===m.id?st.sample[1]:(st.sample=[m.id,STORIES[m.id].v()])[1]);
  if(L.ex)h+='<div class="box"><div class="h">Examples</div>'+L.ex.map(function(e){return '<div class="exr">'+(m.ch==='en'?speaker(e[0]):'')+'<span><b>'+e[0]+'</b> <span class="soft">'+e[1]+'</span></span></div>'}).join('')+'</div>';
  if(L.words)h+='<div class="box"><div class="h">Words: tap and listen</div><div class="wl">'+L.words.map(function(w){return '<button type="button" class="wd" data-say="'+esc(w[0])+'"><span class="sign">'+w[2]+'</span><b>'+w[0]+'</b><span lang="ru">'+w[1]+'</span></button>'}).join('')+'</div></div>';
  if(m.W)h+='<div class="box"><div class="h">Key words: tap and listen</div>'+wordList(m.W)+'</div>';
  h+='<div class="box warn"><div class="h">Be careful</div><p>'+L.trap+'</p></div>';
  h+='<details class="box"><summary lang="ru">По-русски</summary><p lang="ru">'+L.ru+'</p></details>';
  if(lk)h+='<div class="box warn"><b>First practise, then check</b><p>Answer '+UNLOCK_N+' of '+TRAIN_N+' practice questions. Done: '+d+' of '+UNLOCK_N+'.</p>'+bar(d,UNLOCK_N)+'<p lang="ru" class="note">Сначала реши половину практики, потом откроется проверка.</p></div>';
  if(m.id==='m5'||m.id==='m6')h+='<div class="box"><b>Do you know the tables?</b><p lang="ru" class="note">Если таблица ещё не запомнилась, сначала выучи её здесь.</p><div class="row"><button class="btn" data-tables="1">Learn the times tables</button></div></div>';
  h+='<div class="row"><button class="btn '+(x.trained&&!lk?'':'main')+'" id="tr">'+(tr?'Continue practice':'Practice')+'</button><button class="btn '+(x.trained&&!lk?'main':'')+'" id="ck"'+(lk?' disabled':'')+'>'+(ck?'Continue the check':'Check')+'</button>'+(ck&&canRestart(m.id)?againBtn(m.id,'Start the check again'):'')+'</div><p class="note">Check: '+CHECK_N+' questions, one mistake is OK.</p></section>';
  app.innerHTML=h;
  speak(m.story?storySay(m.id,st.sample[1]):tell(m,L.rule));
  document.getElementById('back').onclick=function(){go('home')};
  document.getElementById('tr').onclick=function(){startRun('train',m.id)};
  document.getElementById('ck').onclick=function(){startRun('check',m.id)};
}
var COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
var PRAISE=['Correct!','Excellent!','Super!','Well done!','Great!','Yes!'],spoken=null;
function narrow(){return innerWidth<560}
function storySay(id,v){var s=STORIES[id].f(v);return s.t+(/[.!?]$/.test(s.t)?' ':'. ')+plain(s.p.join(' '))}
function storyBox(id,v){var s=STORIES[id].f(v);return '<article class="box story"><div class="row between"><div class="h">Read</div>'+speaker(storySay(id,v),'Listen to the text')+'</div>'+storyHTML(s)+'</article>'}
function wordList(W){return '<div class="wl">'+W.map(function(w){return '<button type="button" class="wd" data-say="'+esc(PAGE.maths?mathSpeech(w[0]+'. '+w[1]):w[0]+'. '+w[1])+'"><b>'+w[0]+'</b><span>'+w[1]+'</span><span lang="ru">'+w[2]+'</span></button>'}).join('')+'</div>'}
function slots(t,r,lock){
  var h='<div class="line'+(t.letters?' letters':'')+(lock?(r.fb.res==='ok'?' ok':' bad'):'')+'" aria-label="Your answer">';
  if(t.letters){var k=0;h+=t.ans.split(' ').map(function(w){return '<span class="grp" style="--n:'+w.length+'">'+w.split('').map(function(){var i=r.picks[k],s=i===undefined?'<span class="slot"></span>':'<button type="button" class="tile" data-un="'+k+'"'+(lock?' disabled':'')+'>'+esc(t.tiles[i])+'</button>';k++;return s}).join('')+'</span>'}).join('')}
  else h+=r.picks.map(function(i,k){return '<button type="button" class="tile" data-un="'+k+'"'+(lock?' disabled':'')+'>'+esc(t.tiles[i])+'</button>'}).join('')+'<span class="end">'+t.end+'</span>';
  return h+'</div>';
}
function answerText(t){return t.choice?t.choice.opts[t.choice.correct]:t.tiles&&!t.letters?t.ans+t.end:t.ans}
/* after a mistake: the rule and the same question step by step (maths), the rule of the topic (grammar) */
function solution(t){
  var w=typeof howTo==='undefined'?null:howTo(t),m=modOf(t.mod);
  if(w)return '<p class="rl"><span>Rule</span> '+w.rule+'</p><div class="work">'+w.pic+'<ol>'+w.steps.map(function(s){return '<li>'+s.replace(/\d+( [+−×÷] \d+)+( [a-z]+)? = (<b>)?[£\d]+p?(<\/b>)?[.,]?/g,'<span class="nw">$&</span>')+'</li>'}).join('')+'</ol></div>';
  return '<div class="sol">'+t.steps+'</div>'+(m.ch==='en'&&t.voc===undefined?'<p class="rl"><span>Rule</span> '+m.L.rule+'</p>':'');
}
function renderRun(){
  if(st.run.phase==='learn')return tbCard(st.run,st.run.tasks[st.run.i]);
  var r=st.run,t=r.tasks[r.i],lock=r.phase==='fb',n=r.tasks.slice(0,r.i+1).filter(function(x){return !x.retry}).length,max=planned(r);
  var h='<div class="top"><div class="brand">'+runTitle(r)+'</div>'+againTop(r)+'<button class="btn sm" id="quit">Exit</button></div><section class="sheet">';
  h+='<span class="meta">'+(t.retry?'Try again':'Question '+n+' of '+max)+stars(r)+'</span>'+bar(n-1+(lock&&r.fb.res==='ok'?1:0),max);
  /* wide screens: the text or the picture on the left, the answer on the right */
  var split=t.v||(t.choice&&/&nbsp;/.test(t.choice.opts[0]))||(t.num&&COARSE)||/<svg class="(pic|fbar)|class="pict/.test(t.q);h+='<div class="cols'+(split?' two':'')+(lock?' lock':'')+'"><div class="side">';
  if(t.v)h+=storyBox(t.mod,t.v)+'<details class="box"><summary>Words</summary>'+wordList(modOf(t.mod).W)+'</details></div><div class="side">';
  h+='<div class="qrow"><div class="q">'+t.q+'</div>'+speaker(sayOf(t),'Listen')+'</div>';
  if(!t.v)h+='</div><div class="side">';
  if(t.choice){
    h+='<div class="opts'+(t.choice.opts.some(function(o){return plain(o).length>16||narrow()&&plain(o).replace(' over ','').length>7})?' long':'')+'">'+t.choice.opts.map(function(o,k){return '<button class="opt'+(lock?k===t.choice.correct?' right':k===r.picked?' wrong':'':'')+'" data-opt="'+k+'"'+(lock?' disabled':'')+'>'+o+'</button>'}).join('')+'</div>';
  }else if(t.tiles){
    h+=slots(t,r,lock);
    if(!lock)h+='<div class="tiles">'+t.tiles.map(function(x,i){var u=r.picks.indexOf(i)>=0;return '<button type="button" class="tile'+(u?' used':'')+'" data-tile="'+i+'"'+(u?' disabled':'')+'>'+esc(x)+'</button>'}).join('')+'</div>'+(t.letters?'':'<p class="note">The first word has a capital letter.</p>');
  }else{
    h+='<div class="ans"><input id="in" class="'+(lock?r.fb.res==='ok'?'ok':'bad':'')+'" type="text" inputmode="'+(t.num?COARSE?'none':'numeric':'text')+'" enterkeyhint="done" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="?" value="'+esc(r.input)+'"'+(lock?' disabled':'')+'></div>';
    if(!lock&&t.num&&COARSE)h+='<div class="pad p3">'+['1','2','3','4','5','6','7','8','9','⌫','0'].map(function(k){return '<button data-k="'+k+'"'+(k==='⌫'?' class="fn" aria-label="Delete"':'')+'>'+k+'</button>'}).join('')+'</div>';
  }
  if(lock)h+=r.fb.res==='ok'?'<div class="fb ok"><b>'+(r.fb.txt=r.fb.txt||pick(PRAISE))+(r.fb.step>0?' Level up! ★':'')+'</b></div>':'<div class="fb bad"><b>Not quite. The answer: '+answerText(t)+'</b>'+solution(t)+'<p class="note nxl">'+(r.tb==='check'?'':'Now try '+(r.tb?'it again.':'one more like this.'))+'</p></div>';
  else if(r.fb)h+='<div class="fb form"><b>'+(t.tiles?'Use all the '+(t.letters?'letters':'words')+'.':t.num?'Write a number.':'Write your answer.')+'</b></div>';
  if(st.ru){var hw=lock&&r.fb.res!=='ok'&&typeof howTo!=='undefined'?howTo(t):null;h+='<div class="box ru" lang="ru">'+(hw?hw.ru:t.ru)+'</div>'}
  h+='<div class="row between">'+(lock?'<button class="btn main" id="nxt">'+(r.i===r.tasks.length-1?'Finish':'Next')+'</button>':t.choice?'<span></span>':'<button class="btn main" id="go">Check</button>')+'<button type="button" class="btn sm" id="ru" lang="ru" aria-pressed="'+st.ru+'">По-русски</button></div></div></div></section>';
  app.innerHTML=h;
  document.getElementById('quit').onclick=function(){keepRun();spoken=null;if(r.tb)go(r.t?'tb':'tables');else if(r.mod)go('lesson',r.mod);else go('home')};
  document.getElementById('ru').onclick=function(){st.ru=!st.ru;render()};
  bindRun(r,t,lock);
  /* every new question is read aloud at once, a new text is read before its first question; the button repeats */
  if(!lock&&spoken!==t){var p=r.tasks[r.i-1],first=t.v&&!(p&&p.v&&spoken&&JSON.stringify(p.v)===JSON.stringify(t.v));spoken=t;speak((first?storySay(t.mod,t.v)+' ':'')+sayOf(t))}
}
function bindRun(r,t,lock){
  var inp=document.getElementById('in'),g=document.getElementById('go'),nx=document.getElementById('nxt');
  function clear(){r.fb=null;var f=app.querySelector('.fb');if(f)f.remove()}
  if(inp&&!lock){inp.oninput=function(){r.input=inp.value;clear()};inp.focus({preventScroll:true})}
  app.querySelectorAll('[data-k]').forEach(function(b){b.onpointerdown=function(e){e.preventDefault()};b.onclick=function(){var k=b.getAttribute('data-k');inp.value=k==='⌫'?inp.value.slice(0,-1):(inp.value+k).slice(0,7);r.input=inp.value;clear()}});
  app.querySelectorAll('[data-opt]').forEach(function(b){b.onclick=function(){r.picked=Number(b.getAttribute('data-opt'));submit()}});
  app.querySelectorAll('[data-tile]').forEach(function(b){b.onclick=function(){r.picks.push(Number(b.getAttribute('data-tile')));r.fb=null;keepRun();render()}});
  app.querySelectorAll('[data-un]').forEach(function(b){b.onclick=function(){r.picks.splice(Number(b.getAttribute('data-un')),1);r.fb=null;keepRun();render()}});
  if(g)g.onclick=submit;if(nx)nx.onclick=next;
}
function reportText(ev){var d=new Date(ev.ts),z=function(n){return (n<10?'0':'')+n};return PAGE.title+'. '+ev.title+'.\nScore: '+ev.score+' of '+ev.max+(ev.kind==='module'?ev.passed?'. Passed.':'. Needs practice.':'.')+(ev.need.length&&ev.kind==='daily'?'\nTo practise: '+ev.need.map(function(i){return modOf(i).title}).join(', ')+'.':'')+'\n'+z(d.getDate())+'.'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())}
function renderSummary(){
  if(st.run.tb)return tbSummary(st.run);
  var r=st.run,ev=r.ev,fail=ev.kind==='module'&&!ev.passed,n=nextMod();
  var h='<div class="top"><div class="brand">'+ev.title+'</div></div><section class="sheet"><div class="meta">Result</div><div class="score"><span class="big">'+ev.score+'<span class="of"> / '+ev.max+'</span></span></div>';
  if(ev.kind==='module')h+=ev.passed?'<p><b>Topic done! ★</b></p>':'<div class="box warn"><b>'+(ev.max-ev.score)+' mistakes. One is OK.</b><ol class="way"><li>Do the practice: '+UNLOCK_N+' of '+TRAIN_N+' questions.</li><li>Then take the check again.</li></ol><p lang="ru" class="note">Реши хотя бы '+UNLOCK_N+' из '+TRAIN_N+' заданий практики, и проверка откроется снова.</p></div>';
  else if(ev.kind==='train')h+='<p>Practice done. Now you can take the check.</p>';
  h+='<div class="row">';
  if(fail)h+='<button class="btn main" id="tt">Go to practice</button>';
  else if(ev.kind==='train')h+='<button class="btn main" id="tc">Take the check</button>';
  else if(n)h+='<button class="btn main" data-open="'+n.id+'">Next: '+n.title+'</button>';
  h+='<button class="btn" id="home">All topics</button></div>';
  h+='<div class="box"><div class="h" lang="ru">Результат для папы</div><div class="row"><a class="btn sm lnk" target="_blank" rel="noopener noreferrer" lang="ru" href="https://t.me/share/url?url='+encodeURIComponent(location.href.split('#')[0])+'&text='+encodeURIComponent(reportText(ev))+'">Отправить в Telegram</a></div></div></section>';
  app.innerHTML=h;
  document.getElementById('home').onclick=function(){go('home')};
  var a=document.getElementById('tt'),b=document.getElementById('tc');if(a)a.onclick=function(){startRun('train',r.mod)};if(b)b.onclick=function(){startRun('check',r.mod)};
}
function burst(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var box=app.querySelector('.fb.ok');if(!box)return;
  var rc=box.getBoundingClientRect(),c=document.createElement('div'),cols=['#c4372b','#f2b01e','#2c7a4b','#2f6fd0','#8a4bc4','#e8682a'],h='',i;
  c.className='confetti';c.setAttribute('aria-hidden','true');c.style.left=Math.min(rc.left+60,innerWidth-20)+'px';c.style.top=Math.max(rc.top+10,20)+'px';
  for(i=0;i<34;i++){var a=-Math.PI*(.1+.8*Math.random()),v=90+Math.random()*150,x=Math.cos(a)*v,y=Math.sin(a)*v;h+='<i style="background:'+cols[i%6]+';--x1:'+x.toFixed(0)+'px;--y1:'+y.toFixed(0)+'px;--x2:'+(x*1.3).toFixed(0)+'px;--y2:'+(y+230).toFixed(0)+'px;--r:'+(Math.random()*360).toFixed(0)+'deg"></i>'}
  c.innerHTML=h;document.body.appendChild(c);setTimeout(function(){c.remove()},1500);
}
document.addEventListener('click',function(e){
  var c=e.target&&e.target.closest?function(s){return e.target.closest(s)}:function(){return null},b;
  if(b=c('[data-say]'))speak(b.getAttribute('data-say'));
  if(b=c('[data-open]'))go('lesson',b.getAttribute('data-open'));
  if(b=c('[data-again]')){if(b.getAttribute('data-sure'))startRun('check',b.getAttribute('data-again'),true);else{b.setAttribute('data-sure','1');b.textContent='Sure? Tap again'}}
  if(b=c('[data-go-on]')){var a=b.getAttribute('data-go-on').split(':');startRun(a[0],a[1])}
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter'||e.repeat||st.view!=='run'||e.isComposing||document.querySelector('.sure'))return;
  if(e.target&&e.target.tagName==='BUTTON')return;
  var b=document.getElementById('nxt')||document.getElementById('go');if(b){e.preventDefault();b.click()}
});
/* browsers load the list of voices a little later than the page */
if(VOICE&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){if(st.view==='home'&&!document.getElementById('vb')){var h=voiceBox();if(h)render()}});
askVersion();document.addEventListener('visibilitychange',function(){if(!document.hidden)askVersion()});
