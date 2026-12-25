/* What they say */
var SAY={
 fox:{name:'Pip the fox',who:'Explorer. Finds answers by smell.',
  hi:['Pip here! Let\'s sniff out some answers.','New trail, new topic. Follow me!','I packed snacks and a compass. Ready?'],start:['Ears up. Here we go!','Tracks ahead. Let\'s start!'],next:['Take your time. I\'m listening.','Quiet… I\'m on the scent.','Onward, explorer!'],
  good:['Sharp as a fox!','You tracked it down!','What a nose!','Caught it by the tail!'],bad:['Wrong burrow. Let\'s dig again.','Even foxes lose the trail.','Sniff around the solution first.'],
  doubt:['Hmm… are you really sure? My whiskers twitch.','Is that your final trail?','A fox would sniff twice. Would you?','That one smells a bit funny to me…'],
  poke:['Hee hee, that tickles!','Careful with the tail!','Okay, okay. Back to work!'],
  acts:{hat:'Hats off to you, tracker!',dance:'Foxtrot! Obviously.',cannon:'Fire in the hole… for YOU!',juggle:'Look, no paws!',treasure:'X marked the spot. You found it!',
   misfire:'Well. That was… quiet. Practise and we reload.',cloud:'Bad weather passes. I brought an umbrella.',blind:'Who turned off the lights? Try again, eyes open.',snail:'Overtaken. By a snail. Let\'s catch up!',leaves:'I meant to do that. Up we get!'}},
 robot:{name:'Bolt the robot',who:'Engineer. Runs on logic and jokes.',
  hi:['Bolt online. Loading a new topic…','Beep! Fresh data incoming.','Humour module: 73%. Maths module: 100%.'],start:['3… 2… 1… compute!','Initialising. Let\'s begin!'],next:['Standing by. No rush.','Fans on silent mode.','Next data packet.'],
  good:['Correct! Circuits happy.','Calculation confirmed!','Beep-boop-brilliant!','Power level up!'],bad:['Bug found. Let\'s debug it.','Error is just data.','Recalculating…'],
  doubt:['Confidence check: are you 100% sure?','My sensors detect… hesitation?','Shall I really save that answer?','Please verify. I have seen things.'],
  poke:['Do not press that button.','Beep! Personal space protocol.','Ticklish. Unexpected bug.'],
  acts:{hat:'Hat.remove(). Respect.exe is running!',dance:'I only know one dance. This one.',cannon:'Launching maximum congratulations!',juggle:'Balance error: 0.00%',rocket:'To the sky! I have a parachute. Probably.',
   misfire:'Result: pfft. Expected: boom. Let\'s practise.',cloud:'Water detected. Solution: umbrella.',blind:'Camera blocked by hat. Rebooting vision.',snail:'Speed comparison: embarrassing. Run!',lowbattery:'Battery at 1%. Practice will charge us up.'}},
 cat:{name:'Luna the space cat',who:'Captain. Naps between planets.',
  hi:['Luna aboard. A new planet of maths!','We have landed on a new topic.','I was not asleep. I was in orbit.'],start:['Engines on. Lift off!','Buckle up, let\'s fly!'],next:['Smooth orbit. Think calmly.','Purr… I\'m right here.','Another star ahead.'],
  good:['Stellar!','Out of this world!','Purr-fect orbit!','One small step, one giant brain!'],bad:['A small meteor. We fly on.','Check the map and try again.','Houston, one more try.'],
  doubt:['Meow? Are you sure about that, captain?','Is that really the right planet?','Think again, or launch?','My star map says: check it twice.'],
  poke:['Purrrrr.','You may pet the helmet.','Meow. I am steering here!'],
  acts:{hat:'Captain to captain: respect!',dance:'Moonwalk. On an actual moon.',cannon:'Three, two, one… KABOOM!',juggle:'Zero gravity helps. A little.',ufo:'My taxi is here. See you among the stars!',
   misfire:'We have no lift-off. Train the crew!',cloud:'Rain in space? Rude. We carry on.',blind:'Total eclipse! Oh. It\'s my hat.',snail:'A space snail just overtook us. Engines!',drift:'Gravity: 1, Luna: 0. Rematch!'}},
 dragon:{name:'Ember the dragon',who:'Keeper of the hoard. Slightly dramatic.',
  hi:['Ember is awake. A new cave of knowledge!','New topic, new treasure!','I guard gold. You guard brains.'],start:['Let the quest begin!','Wings out. Here we go!'],next:['Think, brave one. I hold my breath.','No smoke. Total silence.','Fly on, brave one.'],
  good:['Blazing!','A coin for your hoard!','You are on fire!','ROAR! That\'s a yes!'],bad:['Even dragons miss.','Smoke, no fire. Once more!','A dent in the armour. Fixable.'],
  doubt:['Grrr… are you absolutely sure?','Would you bet your gold on it?','Do you want to think again, brave one?','Is that truly your answer? I raise one eyebrow.'],
  poke:['Ha! My scales are ticklish!','You dare poke a dragon?','Fine. One more. But gently.'],
  acts:{hat:'I bow to no one. Except you.',dance:'The ground shakes. That\'s my style.',cannon:'You call that fire? Watch this!',juggle:'Tiny claws, big talent.',marshmallow:'Victory tastes like marshmallow!',
   misfire:'We shall never speak of this cannon.',cloud:'Rain versus fire. Fire will win.',blind:'A curse of darkness! Ah, the crown.',snail:'Defeated by a snail. The bards must not know.',hiccup:'Hic! The great fire needs… hic! Practice.'}},
 moss:{name:'Moss of the bay',who:'Old as a boulder, warm as tea.',
  hi:['Hello. The kettle is on. Shall we count?','The bay is quiet today. Good for thinking.','I found a new topic under a stone.'],start:['Slowly, like good tea. Begin.','Light the lantern. Let\'s go in.'],next:['Hush. Even the pines are thinking.','There is time. There is always time.','I\'ll hold the lantern.'],
  good:['Warm. Very warm. Correct!','The mushrooms approve.','That was beautiful.','Mm. Like the first snow.'],bad:['Fog comes, fog goes. Look again.','A wrong path has nice views too.','Sit a moment. Then once more.'],
  doubt:['Hmm. Did you ask the pines first?','Are you sure, or just sleepy?','Shall we sit with that answer a little?','The lantern flickered. Is that a sign?'],
  poke:['Mind the mushrooms, please.','Ho ho. A squirrel lives there.','I am moss. Pat, don\'t poke.'],
  acts:{hat:'I take off my mushroom to you.',dance:'We dance slowly here. It counts.',cannon:'Oh my. That woke the whole bay!',juggle:'It is only stones and patience.',lanterns:'One light for every right answer.',
   misfire:'Even the cannon wanted a nap.',cloud:'Rain is good for moss. And for learning.',blind:'How early it got dark today…',snail:'He is quick, that snail. Shall we follow?',nap:'I only rested my eyes. Let\'s practise.'}},
 blot:{name:'Blot the ink imp',who:'Makes a mess. Calls it art.',
  hi:['Oops, I spilled a new topic!','Psst. I drew on the ceiling. Don\'t tell.','No clean pages today. Only fun ones!'],start:['Splat! We\'ve started!','Pencils out, socks odd, go!'],next:['I\'m sitting still. See? Still.','Shh. I\'m not touching anything.','Ooh, what does this one do?'],
  good:['SPLAT-tacular!','I\'m framing that one!','Neat! And I hate neat!','Straight onto the fridge!'],bad:['Mistakes are just early drawings.','Oops! My favourite word.','Scribble it out. Again!'],
  doubt:['Suuure? Like, ink-can\'t-be-erased sure?','Wait wait wait. Really?','I\'d pick another one. Or would I? Hee hee.','Double dare you to check it!'],
  poke:['Hey! Now your finger is blue.','Hee hee! Again, again!','I didn\'t do it! It was the brush!'],
  acts:{hat:'This hat was yesterday\'s news. You are today\'s!',dance:'I have no bones! Watch!',cannon:'I put EVERYTHING in the cannon!',juggle:'If it falls, it\'s modern art.',masterpiece:'I painted you. The likeness is perfect.',
   misfire:'Who used up all the confetti? …Me.',cloud:'Water! My one weakness! Umbrella!',blind:'I can\'t see! I love it! Help!',snail:'That snail has a FLAG. I want a flag.',puddle:'I\'m fine! I\'m a puddle! Give me a second.'}}
};
function lineOf(k,kind){return pickOne(SAY[k][kind])}
function pickOne(a){return a[Math.floor(Math.random()*a.length)]}

/* Short reactions beside the question */
var MOOD={
 calm:{d:.5,keys:[[0,{m:0}],[.5,{m:0}]]},
 wave:{d:2.6,keys:[[0,{y:30,sy:.8}],[.3,{y:-14,sy:1.1,m:1},'out'],[.55,{y:0,sy:1},'in'],[.7,{rx:180,ry:84}],[.95,{rx:198,ry:92}],[1.2,{rx:174,ry:84}],[1.45,{rx:198,ry:92}],[1.7,{rx:174,ry:84}],[2.6,{rx:170,ry:178,m:0}]]},
 think:{d:3,keys:[[0,{m:3}],[.45,{rx:122,ry:136,hr:8,px:5,py:-6},'back'],[1.5,{hr:8,px:5}],[1.8,{hr:-7,px:-5}],[2.6,{hr:-7,px:-5}],[3,{hr:6,px:4,rx:122,ry:136}]]},
 poke:{d:1.1,fn:function(t){return {x:Math.sin(t*38)*5*(1-t/1.1),sy:1+Math.sin(t*30)*.07*(1-t/1.1),lx:46,ly:170,rx:154,ry:170,m:t<1.05?1:0,eye:t<.9?.08:1}}}
};
var CHEER=[
 {d:1.7,keys:[[0,{m:1}],[.15,{sy:.84,sx:1.08}],[.45,{y:-44,sy:1.1,sx:.94,lx:16,ly:66,rx:184,ry:66},'out'],[.75,{y:0,sy:.86,sx:1.08},'in'],[1,{y:-20,sy:1,sx:1}],[1.25,{y:0,lx:16,ly:80,rx:184,ry:80}],[1.7,{lx:30,ly:178,rx:170,ry:178,m:1}]]},
 {d:1.7,fn:function(t){var u=EASE.io(seg(t,.1,1.1));return {sx:Math.cos(u*Math.PI*4)||.01,y:-Math.sin(u*Math.PI)*26,lx:24,ly:110+seg(t,1.2,1.7)*68,rx:176,ry:110+seg(t,1.2,1.7)*68,m:1}}},
 {d:1.8,keys:[[0,{m:1}],[.25,{rx:150,ry:172,hr:-5}],[.5,{rx:182,ry:70,y:-14,hr:6},'back'],[.75,{y:0}],[1,{rx:172,ry:112}],[1.2,{rx:182,ry:70}],[1.8,{rx:176,ry:120,hr:0,shades:1}]]},
 {d:1.9,keys:[[0,{hat:1,m:1}],[.4,{rx:142,ry:58}],[.44,{hold:1}],[.75,{rx:200,ry:62,hatr:-20},'back'],[1.2,{rx:200,ry:62,hatr:-20,hr:10,hy:6}],[1.6,{rx:142,ry:58,hatr:0,hr:0,hy:0}],[1.64,{hold:0}],[1.9,{rx:170,ry:178}]]},
 {d:1.8,fn:function(t){var c=Math.abs(Math.sin(t*11))*(1-seg(t,1.4,1.8)),z=seg(t,1.4,1.8);return {lx:92-c*36-z*62,ly:128+z*50,rx:108+c*36+z*62,ry:128+z*50,m:1,y:-c*5}}}];
var OOPS=[
 {d:1.8,keys:[[0,{m:2}],[.3,{hr:-10,px:-4}],[.6,{hr:10,px:4}],[.9,{hr:-8,px:-4}],[1.2,{hr:0,px:0}],[1.8,{m:0,hy:0}]]},
 {d:2,keys:[[0,{m:3}],[.35,{rx:116,ry:84,eye:.08,hr:8,hy:4,m:2},'back'],[1.2,{rx:116,ry:84,eye:.08,hr:8,hy:4}],[1.6,{eye:1,hr:0,hy:0,rx:170,ry:178}],[2,{m:0}]]},
 {d:1.9,keys:[[0,{m:3}],[.4,{lx:6,ly:136,rx:194,ry:136,hr:9,py:-4},'back'],[1.1,{lx:6,ly:136,rx:194,ry:136,hr:9,py:-4}],[1.9,{lx:30,ly:178,rx:170,ry:178,hr:0,py:0,m:0}]]}];
var players=[],rafOn=false,still=false;
try{still=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
var gaze={x:0,y:0};
function clock(){return (typeof performance!=='undefined'?performance.now():Date.now())/1000}
function play(node,k,act,onEnd){
  players=players.filter(function(p){return p.node!==node});
  var p={node:node,k:k,act:act,m:parts(node),t0:clock(),end:onEnd,snd:0};players.push(p);
  drawAct(p.m,k,act,still?(act.still||act.d):0);
  if(!still&&!rafOn){rafOn=true;requestAnimationFrame(tickAll)}
  return p;
}
function tickAll(){
  var now=clock();
  players=players.filter(function(p){return p.node.isConnected});
  players.forEach(function(p){
    var t=now-p.t0,a=p.act;
    while(a.snd&&p.snd<a.snd.length&&a.snd[p.snd][0]<=t){sound(a.snd[p.snd][1]);p.snd++}
    var o=drawAct(p.m,p.k,a,t);
    if(t>a.d&&p.look)p.m.pup.setAttribute('transform','translate('+f1(gaze.x)+' '+f1(gaze.y)+')');
    if(t>a.d+.3&&p.end){var f=p.end;p.end=null;f()}
  });
  if(players.length)requestAnimationFrame(tickAll);else rafOn=false;
}

/* Sound is off until it is switched on */
var soundOn=false,AC=null;try{soundOn=localStorage.getItem('maths_sound')==='1'}catch(e){}
function tone(f,f2,at,len,type,vol){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type||'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2||f),t+len);g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+len)}
function hiss(at,len,freq,vol){var n=Math.floor(AC.sampleRate*len),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0),i;for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);var s=AC.createBufferSource(),l=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;l.type='lowpass';l.frequency.value=freq;g.gain.value=vol;s.connect(l);l.connect(g);g.connect(AC.destination);s.start(AC.currentTime+at)}
function sound(n){
  if(!soundOn)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
    if(n==='tada')[523,659,784,1047].forEach(function(f,i){tone(f,f,i*.09,i===3?.6:.16,'triangle',.13)});
    else if(n==='boom'){hiss(0,.9,420,.6);tone(120,35,0,.6,'sine',.4)}
    else if(n==='pfft')hiss(0,.35,1600,.16);
    else if(n==='pop')tone(420,880,0,.09,'sine',.14);
    else if(n==='whoosh')hiss(0,.5,900,.16);
    else if(n==='beep')tone(880,880,0,.1,'square',.04);
    else if(n==='down')tone(440,90,0,.8,'triangle',.12);
    else if(n==='bonk')tone(210,120,0,.18,'square',.08);
    else if(n==='splat'){hiss(0,.16,700,.3);tone(260,90,0,.15,'sine',.12)}
    else if(n==='chime')[880,1319].forEach(function(f,i){tone(f,f,i*.12,.9,'sine',.07)});
    else if(n==='dig')hiss(0,.2,500,.25);
    else if(n==='fizz'||n==='rain')hiss(0,1.1,3500,.07);
    else if(n==='fire')hiss(0,1.5,1100,.25);
    else if(n==='beam')tone(300,900,0,1.2,'sine',.06);
    else if(n==='snore'){tone(90,60,0,.7,'sawtooth',.05);tone(140,90,1,.6,'sawtooth',.03)}
    else if(n==='beat')for(var i=0;i<16;i++){tone(i%2?180:110,i%2?120:50,i*.4545,.14,'sine',.22);if(i%2)hiss(i*.4545,.06,6000,.06);tone([262,330,392,330,294,349,440,349][i%8],[262,330,392,330,294,349,440,349][i%8],i*.4545,.2,'triangle',.05)}
  }catch(e){}
}

/* Trick book: every passed test opens one more trick */
var tricks={};try{tricks=JSON.parse(localStorage.getItem('maths_tricks'))||{}}catch(e){tricks={}}
function trickCount(){return KEYS.reduce(function(n,k){return n+(tricks[k]||[]).length},0)}
var TRICKS_ALL=KEYS.length*5,lastAct='';
function chooseAct(k,win){
  var list=ACTS[k][win?'win':'lose'],seen=tricks[k]||[],fresh=win?list.filter(function(a){return seen.indexOf(a)<0}):[];
  var pool=fresh.length?fresh:list.filter(function(a){return a!==lastAct});
  lastAct=pickOne(pool);
  if(fresh.length){tricks[k]=seen.concat(lastAct);try{localStorage.setItem('maths_tricks',JSON.stringify(tricks))}catch(e){}}
  return {id:lastAct,isNew:!!fresh.length};
}
function putStage(box,k,id,win,note){
  box.className='stage nolink '+(win?'won':'lost');
  box.innerHTML='<div class="frame">'+sceneSVG(k,id)+'</div><p class="say">'+SAY[k].acts[id]+'</p><div class="row"><button type="button" class="btn sm" data-encore>'+(win?'Encore!':'Watch again')+'</button><span class="note">'+(note||'')+'</span></div>';
  var svg=box.querySelector('.scene'),a=actOf(k,id),btn=box.querySelector('[data-encore]');
  play(svg,k,a);btn.onclick=function(){play(svg,k,a)};
}
function openTrick(k,id){
  var o=document.createElement('div'),c=document.createElement('div');o.className='sure';o.appendChild(c);document.body.appendChild(o);
  putStage(c,k,id,true,actOf(k,id).name);
  var b=document.createElement('button');b.type='button';b.className='btn sm main';b.textContent='Close';c.querySelector('.row').appendChild(b);
  b.onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};o.onkeydown=function(e){if(e.key==='Escape')o.remove()};b.focus();
}
function trickBook(k){
  return '<details class="tricks"><summary>Trick book: '+trickCount()+' of '+TRICKS_ALL+'</summary><p class="note">Pass a topic check and your buddy learns a new trick. Tap an open one to watch it again.</p>'+KEYS.map(function(x){return '<div class="row"><b>'+SAY[x].name.split(' ')[0]+'</b>'+ACTS[x].win.map(function(a){var on=(tricks[x]||[]).indexOf(a)>=0;return '<button type="button" class="btn sm" '+(on?'data-trick="'+x+':'+a+'"':'disabled aria-label="Locked trick"')+'>'+(on?actOf(x,a).name:'?')+'</button>'}).join('')+'</div>'}).join('')+'</details>';
}

/* Choice of the buddy */
var skin='auto',runNo=0,lastRun=null,doubtGap=0,combo=0,lastFb=null,lastQ='',buddyKey='',buddyNode=null,stageRun=null,stageNode=null;
try{var sk=localStorage.getItem('maths_skin');if(CAST[sk]||sk==='auto'||sk==='classic')skin=sk}catch(e){}
function setSkin(k){skin=k;buddyKey='';try{localStorage.setItem('maths_skin',k)}catch(e){}render()}
/* in the surprise mode every topic has its own character */
function who(){
  if(skin!=='auto')return skin;
  var id=st.view==='lesson'?st.mod:(st.view==='run'||st.view==='summary')&&st.run?st.run.mod:null;
  var i=id?MODS.findIndex(function(m){return m.id===id}):-1;
  return KEYS[(i>=0?i:runNo)%KEYS.length];
}
function toonSVG(k){return '<svg class="toon-svg" viewBox="0 0 200 230" aria-hidden="true" focusable="false">'+puppet(k)+'</svg>'}
function mascot(k,text,size){return '<div class="buddy nolink '+(size||'')+'"><div class="toon" data-poke>'+toonSVG(k)+'</div><p class="say">'+text+'</p></div>'}
function el(html){var d=document.createElement('div');d.innerHTML=html;return d.firstChild}
function good(ev){return ev.kind==='module'?ev.passed:ev.score/ev.max>=.7}
function animate(node,k,act){var s=node.querySelector('.toon-svg');if(s){var p=play(s,k,act);p.look=true}}
/* the same buddy node is kept while the situation is the same, so a redraw of the page does not restart it */
function putBuddy(key,k,act,text,size,before){
  if(key!==buddyKey||!buddyNode){buddyKey=key;buddyNode=el(mascot(k,text,size));app.insertBefore(buddyNode,before);animate(buddyNode,k,act)}
  else{buddyNode.classList.add('kept');app.insertBefore(buddyNode,before)}
}
function setWorld(k){
  var d=document.documentElement;if(d.getAttribute('data-skin')===k&&document.getElementById('world'))return;
  d.setAttribute('data-skin',k);
  var w=document.getElementById('world');if(!w){w=document.createElement('div');w.id='world';w.setAttribute('aria-hidden','true');document.body.appendChild(w)}
  w.innerHTML=k==='classic'?'':'<svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice">'+WORLD[k]()+'</svg><div class="drift">'+many(12,function(i,a,b,c){return '<i style="left:'+Math.round(a*100)+'%;animation-delay:-'+f1(b*14)+'s;animation-duration:'+f1(10+c*9)+'s;--s:'+f1(.6+c*.8)+'"></i>'})+'</div>';
}
function decorate(){
  var k=who();setWorld(k);
  document.documentElement.setAttribute('data-calm',st.view==='run'?'1':'0');
  if(st.view!=='summary'&&stageNode){stageNode.remove();stageNode=null;stageRun=null}
  if(st.view==='home'&&st.tab!=='parent'&&!app.querySelector('.skins')){
    var box=document.createElement('section');box.className='sheet skins nolink';
    var names={auto:'Surprise me'};KEYS.forEach(function(x){names[x]=SAY[x].name.split(' ')[0]});names.classic='Notebook';
    box.innerHTML=(k==='classic'?'':mascot(k,lineOf(k,'hi'),'big'))+'<div class="meta">Choose your buddy</div><div class="cast">'+Object.keys(names).map(function(x){
      return '<button type="button" class="pick" data-skin-btn="'+x+'" aria-pressed="'+(x===skin)+'"'+(CAST[x]?' title="'+SAY[x].who+'"':'')+'><span class="pic">'+(CAST[x]?'<svg viewBox="20 -4 160 160" aria-hidden="true">'+puppet(x)+'</svg>':x==='auto'?'?':'≡')+'</span>'+names[x]+'</button>'}).join('')+'</div>'+(CAST[skin]?'<p class="note">'+SAY[skin].name+'. '+SAY[skin].who+'</p>':skin==='auto'?'<p class="note">Every topic brings a new buddy.</p>':'')+(k==='classic'?'':trickBook(k)+'<div class="row"><button type="button" class="btn sm" data-sound aria-pressed="'+soundOn+'">Sound: '+(soundOn?'on':'off')+'</button></div>');
    app.insertBefore(box,app.children[app.querySelector('.goon')?2:1]||null);
    if(k!=='classic')animate(box,k,MOOD.wave);
    box.querySelectorAll('[data-skin-btn]').forEach(function(b){b.onclick=function(){setSkin(b.getAttribute('data-skin-btn'))}});
    box.querySelectorAll('[data-trick]').forEach(function(b){b.onclick=function(){var q=b.getAttribute('data-trick').split(':');openTrick(q[0],q[1])}});
    var sb=box.querySelector('[data-sound]');if(sb)sb.onclick=function(){soundOn=!soundOn;try{localStorage.setItem('maths_sound',soundOn?'1':'0')}catch(e){}sb.textContent='Sound: '+(soundOn?'on':'off');sb.setAttribute('aria-pressed',soundOn);sound('tada')};
    return;
  }
  if(k==='classic'||app.querySelector('.buddy'))return;
  var first=app.children[1]||null;
  if(st.view==='lesson')putBuddy('lesson'+st.mod+k,k,MOOD.wave,lineOf(k,'hi'),'',first);
  else if(st.view==='run'){
    var r=st.run,fb=r.phase==='fb'?r.fb:null;
    if(r!==lastRun){lastRun=r;runNo++;k=who();setWorld(k);combo=0;lastQ=''}
    if(fb){
      if(fb!==lastFb){lastFb=fb;combo=fb.res==='ok'?combo+1:0}
      var ok=fb.res==='ok',hot=ok&&combo>=3,text=lineOf(k,ok?'good':'bad')+(hot?' <span class="combo">'+combo+' in a row!</span>':'');
      putBuddy('fb'+runNo+'-'+r.i,k,hot&&combo%3===0?CHEER[2]:pickOne(ok?CHEER:OOPS),text,'',first);
    }else{
      putBuddy('ask'+runNo+'-'+r.i,k,r.i===0?MOOD.wave:MOOD.calm,lineOf(k,r.i===0?'start':'next'),'',first);
      var q=runNo+'-'+r.i;if(q!==lastQ){lastQ=q;enter(k)}
    }
  }else if(st.view==='summary'&&st.run&&st.run.ev&&stageRun!==st.run){
    stageRun=st.run;
    var win=good(st.run.ev),c=chooseAct(k,win);
    if(stageNode)stageNode.remove();
    stageNode=document.createElement('section');app.parentNode.insertBefore(stageNode,app);
    putStage(stageNode,k,c.id,win,win?(c.isNew?'New trick: '+actOf(k,c.id).name+'. '+trickCount()+' of '+TRICKS_ALL+' in your trick book.':actOf(k,c.id).name):'');
  }
}

/* How a question arrives: two entrances per world, under 1.2 s, then everything is still */
var ENTER={
 fox:['dig','gust'],robot:['claw','print'],cat:['beam','warp'],dragon:['burn','slam'],moss:['lantern','grow'],blot:['splat','unfold']
};
var enterNo=0;
function fxArt(n,k){
  if(n==='dig')return many(18,function(i,a,b,c){return '<i class="clod" style="left:'+f1(a*100)+'%;--x:'+Math.round((b-.5)*160)+'px;--y:-'+Math.round(90+c*130)+'px;animation-delay:'+f1(b*.45)+'s"></i>'});
  if(n==='gust')return many(22,function(i,a,b,c){return '<i class="leaf" style="top:'+f1(a*100)+'%;background:'+CAST.fox.pal[i%4]+';animation-delay:'+f1(b*.35)+'s;--d:'+Math.round((c-.5)*140)+'px"></i>'});
  if(n==='claw')return '<svg class="claw" viewBox="0 0 120 400"><path d="M60 0 V330" stroke="#5b6b8c" stroke-width="7"/><rect x="38" y="316" width="44" height="28" rx="8" fill="#ffc13d"/><path d="M44 342 Q14 356 26 392 M76 342 Q106 356 94 392 M60 342 V384" stroke="#5b6b8c" stroke-width="9" fill="none" stroke-linecap="round"/></svg>';
  if(n==='print')return '<b class="laser"></b>';
  if(n==='beam')return '<svg class="saucer" viewBox="-110 -60 220 330">'+pth('M-34 8 H34 L108 268 H-108Z','#fff6b8',' opacity=".5"')+'<path d="M-40 -12 Q-38 -52 0 -52 Q38 -52 40 -12Z" fill="#bff0f7"/>'+ell(0,0,92,24,'#6a5acd')+ell(0,-6,92,20,'#8a7be0')+[-68,-34,0,34,68].map(function(x){return '<circle cx="'+x+'" cy="3" r="6" fill="#ffd166"/>'}).join('')+'</svg>';
  if(n==='warp')return many(26,function(i,a){return '<i class="streak" style="transform:rotate('+f1(i*13.8)+'deg)"><s style="animation-delay:'+f1(a*.3)+'s"></s></i>'});
  if(n==='burn')return '<b class="ember"></b>'+many(16,function(i,a,b,c){return '<i class="spark" style="left:'+f1(a*100)+'%;top:'+f1(b*100)+'%;animation-delay:'+f1(.2+c*.6)+'s"></i>'});
  if(n==='slam')return many(16,function(i,a,b){return '<i class="dust" style="--x:'+Math.round((i-7.5)*46)+'px;--y:-'+Math.round(10+b*46)+'px"></i>'});
  if(n==='lantern')return '<svg class="lamp" viewBox="-40 -60 80 130"><path d="M0 -60 V-28" stroke="#5e4a38" stroke-width="4"/><path d="M-18 -26 H18 L24 26 H-24Z" fill="#5e4a38"/><rect x="-15" y="-18" width="30" height="38" rx="5" fill="#ffd77a"/><path d="M0 14 Q-9 2 0 -12 Q9 2 0 14Z" fill="#ff8f3a"/></svg>';
  if(n==='grow')return '<svg class="shrooms" viewBox="0 0 600 70" preserveAspectRatio="none"></svg>'+many(9,function(i,a,b){return '<svg class="shr" style="left:'+f1(3+i*11)+'%;width:'+Math.round(26+a*26)+'px;animation-delay:'+f1(b*.35)+'s" viewBox="-30 -62 60 64">'+shroom(0,0,58,i%3?'#d9574a':'#e8a03c')+'</svg>'});
  if(n==='splat')return CAST.blot.pal.slice(0,4).map(function(c,i){return '<svg class="blob" style="left:'+[8,78,22,66][i]+'%;top:'+[10,16,82,74][i]+'%;animation-delay:'+f1(i*.09)+'s" viewBox="-100 -100 200 200">'+splat(0,0,70,c,i+3)+'</svg>'}).join('');
  return '';
}
function enter(k){
  if(still||!ENTER[k])return;
  var card=app.querySelector('.sheet');if(!card||!card.classList)return;
  var n=ENTER[k][enterNo++%2],fx=document.createElement('div');
  fx.className='fx nolink fx-'+n;fx.setAttribute('aria-hidden','true');fx.innerHTML=fxArt(n,k);
  fx.style.top=card.offsetTop+'px';fx.style.left=card.offsetLeft+'px';fx.style.width=card.offsetWidth+'px';fx.style.height=card.offsetHeight+'px';
  app.appendChild(fx);card.classList.add('in','in-'+n,'by-'+k);
  card.querySelectorAll('.opt').forEach(function(o,i){o.style.setProperty('--i',i)});
  sound({dig:'dig',gust:'whoosh',claw:'beep',print:'beep',beam:'beam',warp:'whoosh',burn:'fire',slam:'bonk',lantern:'chime',grow:'pop',splat:'splat',unfold:'whoosh'}[n]);
  /* the classes stay on the card: without them the short fade of the page would play again */
  setTimeout(function(){fx.remove()},1700);
}

/* "Are you sure?": random, so it never hints whether the answer is right */
function doubtNow(){
  if(who()==='classic')return false;
  if(doubtGap>0){doubtGap--;return false}
  if(Math.random()<.4){doubtGap=2;return true}
  return false;
}
/* a typed answer is questioned only when it can be read as an answer */
function typedReady(){
  var r=st.run,t=st.view==='run'&&r&&r.phase==='ask'?r.tasks[r.i]:null;
  if(!t||t.multi||t.choice||t.draw)return false;
  try{var f=judge(t,r.input).res;return f!=='invalid'&&f!=='form'}catch(e){return false}
}
function askSure(send){
  var k=who(),o=document.createElement('div');o.className='sure nolink';
  o.innerHTML='<div class="card" role="dialog" aria-modal="true" aria-label="Are you sure?">'+mascot(k,lineOf(k,'doubt'),'big')+'<div class="row"><button type="button" class="btn main" data-yes>Yes, I\'m sure!</button><button type="button" class="btn" data-no>Let me think</button></div></div>';
  document.body.appendChild(o);animate(o,k,MOOD.think);sound('pop');
  function back(){o.remove();var i=document.getElementById('in');if(i&&i.focus)i.focus({preventScroll:true})}
  o.querySelector('[data-no]').onclick=back;
  o.querySelector('[data-yes]').onclick=function(){o.remove();send()};
  o.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')back();else if(e.repeat)e.preventDefault()});
  o.querySelector('[data-yes]').focus();
}
function nudge(){
  var k=who(),o=el('<div class="nudge nolink">'+mascot(k,lineOf(k,'doubt'),'')+'</div>');
  document.body.appendChild(o);animate(o,k,MOOD.think);setTimeout(function(){o.remove()},2800);
}
function up(e,sel){return e.target&&e.target.closest?e.target.closest(sel):null}
if(typeof MutationObserver!=='undefined'){
  /* capture phase: the question can be put before the answer is taken */
  document.addEventListener('click',function(e){
    var b=up(e,'[data-opt]');
    if(b&&!b.disabled&&doubtNow()){e.stopPropagation();e.preventDefault();var n=Number(b.getAttribute('data-opt'));askSure(function(){st.run.picked=n;submit()});return}
    if(up(e,'#go')&&typedReady()&&doubtNow()){e.stopPropagation();e.preventDefault();askSure(submit)}
  },true);
  document.addEventListener('keydown',function(e){
    if(e.key==='Enter'&&!e.repeat&&e.target&&e.target.id==='in'&&typedReady()&&doubtNow()){e.stopPropagation();e.preventDefault();askSure(submit)}
  },true);
  document.addEventListener('click',function(e){
    var b=up(e,'[data-m]');
    if(b&&b.getAttribute('aria-pressed')==='true'&&!document.querySelector('.nudge')&&doubtNow())nudge();
    var p=up(e,'[data-poke]');
    if(p){var box=p.parentNode,s=box.querySelector('.say'),k=who();animate(box,k,MOOD.poke);if(s)s.textContent=lineOf(k,'poke');sound('pop')}
  });
  document.addEventListener('pointermove',function(e){var p=players.filter(function(x){return x.look})[0];if(!p)return;var r=p.node.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height*.4,d=Math.sqrt(dx*dx+dy*dy)||1,q=Math.min(5,d/30);gaze.x=dx/d*q;gaze.y=dy/d*q},{passive:true});
  new MutationObserver(decorate).observe(app,{childList:true,subtree:true});
  decorate();
}
