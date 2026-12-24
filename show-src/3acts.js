/* Puppet engine: pose = function of time, so any frame can be drawn on its own */
var EASE={io:function(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2},out:function(u){return 1-Math.pow(1-u,3)},in:function(u){return u*u*u},lin:function(u){return u},step:function(u){return u<1?0:1},
 back:function(u){var c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)}};
var STEPPED={m:1,hat:1,shades:1,soot:1};
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function seg(t,a,b){return clamp((t-a)/(b-a),0,1)}
function keyed(act,t){
  if(!act.tr){act.tr={};(act.keys||[]).forEach(function(k,i){Object.keys(k[1]).forEach(function(n){if(!act.tr[n]){act.tr[n]=[];if(i)act.tr[n].push([act.keys[i-1][0],REST[n],'io'])}act.tr[n].push([k[0],k[1][n],k[2]||'io'])})})}
  var p={},n,a,i;
  for(n in REST)p[n]=REST[n];
  for(n in act.tr){a=act.tr[n];var from=[0,REST[n]],to=null;
    for(i=0;i<a.length;i++){if(a[i][0]<=t)from=a[i];else{to=a[i];break}}
    p[n]=to&&!STEPPED[n]?from[1]+(to[1]-from[1])*EASE[to[2]](seg(t,from[0],to[0])):from[1]}
  return p;
}
function poseAt(act,k,t){
  var tt=Math.min(t,act.d),p=keyed(act,tt),n,o;
  if(act.fn){o=act.fn(tt,k,p)||{};for(n in o)p[n]=o[n]}
  /* secondary motion: breathing, blinking, tail and ears that lag behind the body */
  var q=keyed(act,Math.max(0,tt-.09));
  p.tail+=Math.sin(t*3.1)*9-clamp((p.x-q.x)*1.2+(p.y-q.y)*.8,-26,26);
  p.ear+=clamp((q.x-p.x)*.5,-9,9)+(t%4.3<.18?Math.sin(t*50)*3:0);
  p.wing*=1+Math.sin(t*(p.y<-6?22:3.4))*(p.y<-6?.22:.07);
  p.sy*=1+Math.sin(t*2.6)*.012;
  if(t%3.7>3.56&&p.eye>.5)p.eye=.08;
  return p;
}
function T(x,y,r,s,sy){return 'translate('+f1(x)+' '+f1(y)+')'+(r?' rotate('+f1(r)+')':'')+(s!=null?' scale('+f1(s)+(sy!=null?' '+f1(sy):'')+')':'')}
var DIG=['7','3','π','+','9','x','√','2','=','5','%','8'];
/* bits that fly: digits and confetti in the colours of the character */
function bits(n,k,id){return many(n,function(i){var c=CAST[k].pal[i%5];return pp(id+i,i%3?'<rect x="-5" y="-7" width="10" height="14" rx="2" fill="'+c+'"/>':txt(0,8,24,c,DIG[(i/3|0)%DIG.length]),' display="none"')})}
function flyBits(set,id,n,t,x,y,ax,v,g,spread){for(var i=0;i<n;i++){var u=t-rnd(i+7)*.12,a=(ax+(rnd(i)-.5)*spread)*Math.PI/180,q=v*(.55+.7*rnd(i+31));
  if(u<=0||u>4)set(id+i,null,0);else{var dr=1-Math.exp(-1.6*u),px=x+Math.cos(a)*q*dr/1.6,py=y+Math.sin(a)*q*dr/1.6+g*u*u*(.5+.4*rnd(i+3));set(id+i,T(px+Math.sin(u*5+i)*6,py,u*220*(rnd(i+9)-.5)*2),py>372?0:1)}}}
function cannonArt(){return pp('can','<g>'+pp('barrel','<path d="M-34 -20 Q-50 0 -34 20 L58 15 V-15Z" fill="#39406b"/><rect x="50" y="-19" width="14" height="38" rx="4" fill="#59629a"/><rect x="-10" y="-19" width="9" height="38" fill="#59629a"/><path d="M-28 -13 Q10 -16 46 -11" stroke="#8a93cc" stroke-width="4" fill="none" stroke-linecap="round"/>'+lnn('M-34 -14 Q-48 -30 -40 -42','#c9b38a',4)+pp('spark',star(0,0,11,'#ffd166')+star(0,0,6,'#ff7a1a'),' display="none"'))+'<circle cx="0" cy="24" r="22" fill="#a8683a"/><circle cx="0" cy="24" r="15" fill="#c98a54"/><path d="M0 4 V44 M-20 24 H20 M-14 10 L14 38 M14 10 L-14 38" stroke="#8a5229" stroke-width="4"/><circle cx="0" cy="24" r="5" fill="#59629a"/></g>')}
var CANNON=[[0,{x:-70,m:0}],[.5,{rx:178,ry:168,m:3}],[1.1,{x:-22,rx:192,ry:128,hr:6,px:5,py:0}],[1.35,{rx:190,ry:120}],[1.9,{x:-86,rx:158,ry:92,lx:42,ly:92,sy:1,hr:0},'out'],[2.2,{sy:.86,sx:1.08,eye:.08,m:3}]];
function cannonTick(t,set,boom){
  var sh=boom&&t>2.5?Math.exp(-(t-2.5)*4)*Math.sin(t*60)*4:0,rec=t>2.5?Math.exp(-(t-2.5)*3)*26:0;
  set('can',T(352+(boom?rec:rec*.15)+sh,306));
  set('barrel',T(0,-4,boom?-62-rec*.4:-62+(t>2.6?EASE.back(seg(t,2.7,3.3))*78:0),boom?1+(t>2.3&&t<2.5?.12:0):1));
  var u=seg(t,1.3,2.45);set('spark',T(-40+u*6,-42+u*28,t*400,1+Math.sin(t*40)*.25),t>1.3&&t<2.5?1:0);
}
var WIN={
 hat:{name:'Hats off',d:5.4,still:2.6,snd:[[.95,'pop'],[1.4,'tada'],[3.5,'whoosh'],[4.4,'pop']],
  keys:[[0,{hat:1,m:1,rx:170,ry:178}],[.35,{sy:.94,sx:1.04}],[.95,{rx:142,ry:62,sy:1,sx:1,px:3,py:-6},'out'],[1,{hold:0}],[1.04,{hold:1}],[1.5,{rx:206,ry:58,hatr:-24,hr:-4,px:0,py:0},'back'],[1.8,{rx:206,ry:58,hatr:-24,eye:1}],[2.3,{rx:112,ry:168,hatr:16,hr:20,hy:16,hx:6,sy:.9,lx:22,ly:128,eye:.08,rfx:14}],[3.1,{rx:112,ry:168,hatr:16,hr:20,hy:16,hx:6,sy:.9,lx:22,ly:128,eye:.08,rfx:14}],[3.45,{rx:186,ry:176,hr:0,hy:0,hx:0,sy:.95,lx:30,ly:178,eye:1,hatr:0,rfx:0}],[3.65,{rx:184,ry:78,sy:1.04,py:-7,hold:1,haty:0,hatr:0},'out'],[4.0,{haty:-74,hatr:360,hold:.5,rx:178,ry:120},'out'],[4.38,{haty:0,hatr:720,hold:0},'in'],[4.46,{sy:.9,sx:1.07,py:0}],[4.7,{sy:1,sx:1,rx:188,ry:104,lx:30,ly:178},'back'],[5.4,{rx:188,ry:104}]],
  props:function(k){return {b:pth('M190 -10 L290 -10 L372 344 H108Z','#fff',' opacity=".28"')+ell(240,342,132,16,'#fff',.35),f:many(6,function(i){return pp('rose'+i,lnn('M0 0 L0 26','#4b8a4b',4)+'<circle r="9" fill="'+CAST[k].pal[i%5]+'"/><path d="M-4 0 Q0 -6 4 0 Q0 4 -4 0" fill="#fff" opacity=".5"/>',' display="none"')})}},
  tick:function(t,set){for(var i=0;i<6;i++){var u=seg(t,2.2+i*.17,3+i*.17),x=i%2?520:-40,to=70+i*64+(i>2?40:0);set('rose'+i,T(x+(to-x)*u,338-Math.sin(u*Math.PI)*190,u*400+80),u>0?1:0)}}},
 dance:{name:'Disco dance',d:8,still:2.3,snd:[[0,'beat']],
  fn:function(t,k){var b=t*2.2,P=Math.PI,w=Math.sin(b*P),w2=Math.sin(b*P/2),e=seg(t,7.3,8),h=1-e,o;
   if(k==='robot'){var n=Math.floor(b),q=EASE.out(clamp((b-n)*3,0,1)),L=[[186,92,30,178],[186,178,14,92],[190,130,10,130],[186,84,14,190]],a=L[n%4],z=L[(n+3)%4],mix=function(i){return z[i]+(a[i]-z[i])*q};o={rx:mix(0),ry:mix(1),lx:mix(2),ly:mix(3),hr:[14,-14,0,14][n%4]*q,x:[-16,16,0,24][n%4]*q,m:3,px:[5,-5,0,5][n%4]}}
   else if(k==='cat'){var s=(b%8)/8,x=s<.5?70-s*280:-70+(s-.5)*280,d=s<.5?1:-1;o={x:x,r:-7*d,lfx:w*12,rfx:-w*12,lfy:-Math.max(0,w)*5,rfy:-Math.max(0,-w)*5,hat:1,rx:142,ry:44,lx:20+w*8,ly:150,hr:8*d,m:0,shades:1}}
   else if(k==='dragon'){o={lfy:-Math.max(0,w)*24,rfy:-Math.max(0,-w)*24,r:w*7,sy:1-Math.abs(Math.cos(b*P))*.06,lx:16,ly:104+w*26,rx:184,ry:104-w*26,wing:1.1+w*.2,m:1,x:w*10}}
   else if(k==='moss'){o={r:w2*9,x:w2*18,hr:-w2*9,eye:.08,m:0,lx:20,ly:140+w2*34,rx:180,ry:140-w2*34,lfy:-Math.max(0,w2)*8,rfy:-Math.max(0,-w2)*8}}
   else if(k==='blot'){var sp=(b%8)>6?Math.cos((b%8-6)*P):1;o={sx:sp*(1+w*.16),sy:1-w*.15,x:w2*22,lx:18+w*16,ly:96-w2*30,rx:182+w*16,ry:96+w2*30,hr:w2*14,m:1}}
   else o={x:w2*30,y:-Math.abs(w)*20,sy:1+Math.abs(w)*.06-.04,r:w2*6,lx:24,ly:w2>0?70:170,rx:176,ry:w2>0?170:70,hr:-w2*10,m:1};
   for(var i in o)if(!STEPPED[i]&&i!=='wing')o[i]=REST[i]+(o[i]-REST[i])*h;return o},
  props:function(k){var c=CAST[k].pal;return {b:'<rect width="480" height="360" fill="#120f2e" opacity=".62"/>'+many(5,function(i){return pp('ray'+i,pth('M0 0 L-46 420 H46Z',c[i],' opacity=".3"'))})+many(9,function(i){return pp('tile'+i,'<path d="M'+(i*54-6)+' 326 h54 l'+(i-4)*5+' 40 h-58Z" fill="'+c[i%5]+'"/>')})+pp('ball','<path d="M0 -90 V-26" stroke="#ccc" stroke-width="2"/><circle r="27" fill="#aab4d8"/><path d="M-26 -6 H26 M-26 8 H26 M-10 -25 Q-18 0 -10 25 M10 -25 Q18 0 10 25" stroke="#7683b3" stroke-width="2" fill="none"/><path d="M-14 -14 l8 0 l0 8 l-8 0Z M4 2 l8 0 l0 7 l-8 0Z" fill="#fff"/>'),f:many(5,function(i){return pp('note'+i,txt(0,0,34,c[i],i%2?'♪':'♫'))})}},
  tick:function(t,set){var b=t*2.2;set('ball',T(240,-40+EASE.back(seg(t,0,.8))*90,Math.sin(t*2)*3));for(var i=0;i<5;i++){set('ray'+i,T(240,50,Math.sin(t*1.7+i*1.3)*52));var u=(t*.45+i*.21)%1;set('note'+i,T(60+i*90+Math.sin(t*3+i)*14,300-u*230,Math.sin(t*4+i)*16),Math.sin(u*Math.PI))}for(i=0;i<9;i++)set('tile'+i,'',(Math.floor(b)+i)%3===0?.95:.35)}},
 cannon:{name:'Number cannon',d:6,still:2.75,snd:[[1.3,'fizz'],[2.5,'boom'],[3.4,'tada']],
  keys:CANNON.concat([[2.5,{y:0,eye:.08}],[2.62,{y:-46,x:-104,sy:1.16,sx:.9,r:-9,m:4,eye:1.15,lx:22,ly:86,rx:178,ry:86},'out'],[3,{y:0,sy:.86,sx:1.1,r:0},'in'],[3.2,{sy:1,sx:1,m:1,x:-90},'back'],[3.6,{lx:14,ly:72,rx:186,ry:72,py:-7}],[4,{y:-22}],[4.3,{y:0}],[4.6,{y:-22}],[4.9,{y:0,py:0}],[6,{x:-60,lx:22,ly:110,rx:178,ry:110}]]),
  props:function(k){return {b:'',f:cannonArt()+pp('flash','<circle r="60" fill="#fff6d0"/>',' display="none"')+pp('bang',splat(0,0,74,'#ffc93c',6)+splat(0,0,56,'#ff7a1a',2)+txt(0,13,38,'#fff','BOOM!'),' display="none"')+bits(54,k,'c')}},
  tick:function(t,set){cannonTick(t,set,true);var u=t-2.5;set('flash',T(382,248,0,.4+u*7),u>0&&u<.2?1-u*5:0);set('bang',T(330,150,-10+Math.sin(u*30)*4*Math.exp(-u*3),EASE.back(seg(u,0,.25))),u>0&&u<1.3?1-seg(u,1,1.3):0);flyBits(set,'c',54,u,384,250,-104,620,56,80)}},
 juggle:{name:'Digit juggling',d:7.4,still:2.4,snd:[[.3,'pop'],[.8,'pop'],[1.4,'pop'],[2,'pop'],[2.6,'pop'],[3.2,'pop'],[5.2,'whoosh'],[6.4,'tada']],
  fn:function(t){var on=seg(t,.2,.6)*(1-seg(t,5,5.3)),a=t*Math.PI*2/1.05,c=seg(t,5.3,5.9),w=seg(t,5.9,6.4);return {lx:30+on*(20+Math.cos(a)*12),ly:178-on*(28+Math.sin(a)*18)-w*60,rx:170-on*(20-Math.cos(a)*12),ry:178-on*(28-Math.sin(a)*18)-w*60,px:on*Math.sin(a*.5)*5,py:-on*8-c*(1-w)*8,x:on*Math.sin(t*1.3)*12+w*Math.sin(t*5)*5*(1-seg(t,7,7.4)),hr:w*Math.sin(t*5)*4*(1-seg(t,7,7.4)),m:t<5?4*(t<.3?0:1):1,sy:1-(t>5.85&&t<6?.1:0)}},
  props:function(k){return {b:'',f:[0,1,2,3].map(function(i){var c=CAST[k].pal[[0,1,2,4][i]];return pp('jug'+i,'<rect x="-21" y="-21" width="42" height="42" rx="10" fill="'+(c==='#fff4e6'||c==='#ffffff'||c==='#dbe6fa'||c==='#fff1c9'||c==='#f6ead2'?'#4a6fd0':c)+'" stroke="#fff" stroke-width="3"/>'+txt(0,11,31,'#fff',['7','π','3','√'][i]))}).join('')}},
  tick:function(t,set,k,p){var top=CAST[k].top+122;for(var i=0;i<4;i++){var u=((t/2.1+i/4)%1),x,y,r=u*360;
    if(u<.5){var v=u*2;x=196+88*v;y=276-Math.sin(v*Math.PI)*205}else{v=(u-.5)*2;x=284-88*v;y=276-Math.sin(v*Math.PI)*120}
    x+=p.x;var s=EASE.back(seg(t,.1+i*.12,.5+i*.12));
    if(t>5){var e=seg(t,5.1+i*.16,5.9+i*.16),fx=240+p.x+p.hr*(i+1)*.9,fy=top-18-i*42*0.94;var x0=196+i*28;x=x0+(fx-x0)*e;y=276+(fy-276)*e-Math.sin(e*Math.PI)*70;r=e*360+p.hr*.8}
    set('jug'+i,T(x,y,r,s*(t>5?.94:1)))}}}
};
/* one signature trick each */
var OWN={
 fox:{id:'treasure',name:'Treasure dig',d:6.4,still:3.9,snd:[[.3,'dig'],[1,'dig'],[1.7,'dig'],[2.4,'whoosh'],[3.1,'tada']],
  fn:function(t){if(t<2.2){var w=Math.sin(t*20),on=seg(t,.1,.4);return {x:26*on,r:16*on,hr:10*on,rx:170+on*(8+w*14),ry:178+on*(10-w*12),lx:30+on*(120-w*14),ly:178+on*(6+w*12),sy:1-.05*on,py:5*on,px:5*on,m:3,tail:w*14*on}}},
  keys:[[2.2,{x:26,r:16,rx:178,ry:188,lx:150,ly:184,m:4}],[2.7,{x:-54,r:-6,lx:30,ly:140,rx:174,ry:140,hr:-5,eye:1.15,px:6},'out'],[3.1,{r:0,m:4}],[3.15,{m:1}],[3.6,{y:-34,lx:14,ly:70,rx:186,ry:70},'out'],[3.95,{y:0},'in'],[4.3,{y:-30},'out'],[4.65,{y:0},'in'],[5.1,{hat:1,rx:142,ry:60}],[5.6,{shades:1}],[6.4,{lx:22,ly:120,rx:182,ry:104}]],
  props:function(){return {b:pp('glow',many(10,function(i){return pth('M0 0 L-16 -210 H16Z','#ffe28a',' opacity=".5" transform="rotate('+i*36+')"')}),' display="none"'),f:pp('loot',many(22,function(i){return pp('g'+i,i%3?'<circle r="9" fill="#ffc93c"/><circle r="5.5" fill="#ffdf7e"/>':txt(0,10,30,['#e8453c','#2f7d5b','#4a6fd0'][i/3%3|0],DIG[i%12]))}))+pp('chest',pp('lid','<path d="M-46 0 V-14 Q-46 -36 0 -36 Q46 -36 46 -14 V0Z" fill="#a8623a"/><path d="M-46 -6 H46" stroke="#ffc93c" stroke-width="7"/><path d="M-26 0 V-32 M26 0 V-32" stroke="#ffc93c" stroke-width="7"/>')+'<rect x="-46" y="0" width="92" height="50" rx="5" fill="#8f4f2c"/><path d="M-26 0 V50 M26 0 V50" stroke="#ffc93c" stroke-width="7"/><rect x="-10" y="-4" width="20" height="20" rx="5" fill="#ffc93c"/><circle cy="5" r="3.5" fill="#5a3a1a"/>')+pp('mound',pth('M-70 14 Q-50 -26 -6 -24 Q46 -28 70 14Z','#7a4f26'))+many(16,function(i){return pp('d'+i,ell(0,0,4+rnd(i)*5,4+rnd(i+4)*3,'#7a4f26'))})}},
  tick:function(t,set){set('mound',T(352,342,0,seg(t,.2,2.2)));for(var i=0;i<16;i++){var u=(t*1.7+i/16)%1;set('d'+i,T(330+u*(-110+i*14),330-Math.sin(u*Math.PI)*(60+rnd(i)*90)),t>.3&&t<2.3?1:0)}
   var c=EASE.back(seg(t,2.3,2.9));set('chest',T(352,376-c*72,t>2.9&&t<3.15?Math.sin(t*70)*4:0),t>2.3?1:0);set('lid',T(0,-1-seg(t,3.1,3.3)*18,-EASE.back(seg(t,3.1,3.5))*24));set('glow',T(352,292,t*30),seg(t,3.1,3.5));
   for(i=0;i<22;i++){u=t-3.12-rnd(i)*.7;var a=(-90+(rnd(i+5)-.5)*70)*Math.PI/180,v=250+rnd(i+2)*150,y=300+Math.sin(a)*v*u+230*u*u;set('g'+i,T(352+Math.cos(a)*v*u*.8,Math.min(y,338),u*200),u>0&&u<2.6?1:0)}}},
 robot:{id:'rocket',name:'Rocket boots',d:7,still:1.75,snd:[[.2,'beep'],[.6,'beep'],[1,'beep'],[1.4,'boom'],[3.2,'whoosh'],[5.5,'pop'],[5.8,'tada']],
  keys:[[0,{m:3}],[.3,{lx:36,ly:196,rx:164,ry:196,sy:.94}],[1.35,{sy:.86,sx:1.06,m:4,py:-6}],[1.55,{sy:1.14,sx:.93,y:-30,m:1,ly:206,ry:206},'out'],[2.4,{y:-390,sy:1.1},'in'],[2.41,{sy:1,sx:1}],[3.2,{y:-390}],[3.21,{lx:42,ly:62,rx:158,ry:62,py:7}],[5.5,{y:0,py:0},'lin'],[5.6,{sy:.84,sx:1.1}],[5.9,{sy:1,sx:1,lx:16,ly:80,rx:184,ry:80},'back'],[7,{lx:24,ly:130,rx:184,ry:96,shades:1}]],
  fn:function(t,k,p){var o={};if(t<1.4)o.x=Math.sin(t*70)*seg(t,.3,1.3)*3;if(t>3.2&&t<5.5){o.x=Math.sin(t*3)*34*(1-seg(t,4.9,5.5));o.r=Math.cos(t*3)*-9*(1-seg(t,4.9,5.5))}return o},
  props:function(){return {b:pp('chute','<path d="M-70 0 Q-70 -70 0 -72 Q70 -70 70 0 Q52 -14 35 0 Q18 -14 0 0 Q-18 -14 -35 0 Q-52 -14 -70 0Z" fill="#ff6b6b"/><path d="M-35 0 Q-32 -56 0 -72 Q32 -56 35 0 Q18 -14 0 0 Q-18 -14 -35 0Z" fill="#fff"/><path d="M-68 0 L-54 84 M-34 0 L-52 84 M34 0 L52 84 M68 0 L54 84" stroke="#5b6b8c" stroke-width="2"/>',' display="none"')+pp('jl',pth('M-11 0 Q-14 34 0 62 Q14 34 11 0Z','#ff7a1a')+pth('M-6 0 Q-7 20 0 36 Q7 20 6 0Z','#ffe28a'))+pp('jr',pth('M-11 0 Q-14 34 0 62 Q14 34 11 0Z','#ff7a1a')+pth('M-6 0 Q-7 20 0 36 Q7 20 6 0Z','#ffe28a')),f:many(14,function(i){return pp('sm'+i,'<circle r="20" fill="#fff" opacity=".85"/>')})+[3,2,1].map(function(n){return pp('n'+n,txt(0,26,84,'#e8453c',n),' display="none"')}).join('')+many(8,function(i){return pp('tw'+i,star(0,0,13,'#ffd166'))})}},
  tick:function(t,set,k,p){[3,2,1].forEach(function(n,i){var u=t-.2-i*.4;set('n'+n,T(372,140,0,1.5-u),u>0&&u<.4?1-u*1.5:0)});var j=seg(t,1,1.5)*(t<2.6?1:0),fl=.8+Math.sin(t*70)*.25;['jl','jr'].forEach(function(n,i){set(n,T(218+i*44+p.x,336+p.y,0,1,j*fl*1.25),j?1:0)});
   for(var i=0;i<14;i++){var u=t-1.2-rnd(i)*.6;set('sm'+i,T(240+(i-6.5)*(10+u*24),344-rnd(i+3)*14*u,0,.3+u*1.1),u>0&&u<1.4?.9-u*.64:0)}
   set('chute',T(240+p.x+Math.sin(p.r/57)*-0,122+p.y+-22,p.r),t>3.2&&t<5.55?1:0);
   for(i=0;i<8;i++){u=t-2.2-i*.1;set('tw'+i,T(80+rnd(i)*320,40+rnd(i+6)*170,t*90,Math.sin(clamp(u,0,1)*Math.PI)*1.3),u>0&&u<1?1:0)}}},
 cat:{id:'ufo',name:'UFO ride',d:7.4,still:5.9,snd:[[.4,'whoosh'],[1.3,'beam'],[3,'whoosh'],[3.8,'whoosh'],[5,'pop'],[5.3,'tada']],
  keys:[[0,{m:0}],[.7,{py:-8,m:4}],[1.3,{lx:18,ly:110,rx:182,ry:110,y:0}],[2.6,{y:-170,s:.32,r:360,m:4},'in'],[2.6,{op:1}],[2.7,{op:0,s:.32,y:-170}],[4.8,{op:0,r:360,s:.32,y:-150}],[4.81,{op:1,r:0,shades:1,m:1,lx:30,ly:178,rx:170,ry:178}],[5.2,{s:.86,y:-128},'back'],[5.6,{lx:14,ly:76,rx:186,ry:76}],[7.4,{s:.86,y:-128,lx:24,ly:130,rx:186,ry:84}]],
  fn:function(t,k,p){var o={};if(t>4.81){var h=Math.sin(t*2.6)*5;o.y=p.y+h;if(t>5.6)o.rx=186+Math.sin(t*10)*8}return o},
  props:function(){return {b:pp('beam',pth('M-30 0 H30 L82 230 H-82Z','#fff6b8',' opacity=".62"'),' display="none"'),f:pp('ufo','<path d="M-40 -12 Q-38 -52 0 -52 Q38 -52 40 -12Z" fill="#bff0f7" opacity=".9"/>'+ell(0,0,92,24,'#6a5acd')+ell(0,-6,92,20,'#8a7be0')+many(5,function(i){return pp('ul'+i,'<circle cx="'+(i-2)*34+'" cy="'+(4-Math.abs(i-2)*3)+'" r="6" fill="#ffd166"/>')})+ell(0,18,30,7,'#fff6b8'))+many(10,function(i){return pp('st'+i,star(0,0,11,i%2?'#ffd166':'#ff8fa3'))})}},
  tick:function(t,set,k,p){var a=EASE.out(seg(t,.2,1.1)),x=-120+a*360,y=70+Math.sin(t*3)*5,r=Math.sin(t*3)*3;
   if(t>2.8&&t<4.7){var u=EASE.io(seg(t,2.8,4.7))*Math.PI*4;x=240+Math.sin(u)*150;y=90+(1-Math.cos(u*.5))*40+Math.sin(u*2)*30;r=Math.cos(u)*22}
   if(t>=4.7){y=70+EASE.io(seg(t,4.7,5.1))*142+Math.sin(t*2.6)*5}
   set('ufo',T(x,y,r));set('beam',T(240,84,0,seg(t,1.1,1.4),1),t>1.1&&t<2.75?1:0);for(var i=0;i<5;i++)set('ul'+i,'',(Math.floor(t*8)+i)%2?1:.35);
   for(i=0;i<10;i++){var v=t-5.2-rnd(i)*.3,q=i*36*Math.PI/180;set('st'+i,T(240+Math.cos(q)*190*EASE.out(clamp(v,0,1)),150+Math.sin(q)*130*EASE.out(clamp(v,0,1)),t*150),v>0?1-seg(v,.9,1.5):0)}}},
 dragon:{id:'marshmallow',name:'Giant marshmallow',d:7,still:2.4,snd:[[.8,'whoosh'],[1.5,'fire'],[3.9,'pop'],[4.4,'tada']],
  keys:[[0,{x:-60,m:0}],[1.3,{sx:1.16,sy:1.08,m:4,hr:-10,eye:1.15,lx:14,rx:182,ry:150},'io'],[1.5,{sx:.92,sy:1,hr:4,x:-50,eye:.6},'out'],[3,{sx:.95,hr:4,eye:.6}],[3.3,{sx:1,hr:0,eye:1,m:0,px:7}],[3.75,{rx:196,ry:134}],[4.2,{rx:150,ry:124,m:4}],[4.5,{eye:.08,m:1,sy:.95}],[4.7,{sy:1.03}],[4.9,{sy:.96}],[5.1,{sy:1.03,rx:150,ry:124}],[5.6,{rx:186,ry:76,lx:14,ly:76,eye:1,y:-24},'out'],[5.95,{y:0},'in'],[7,{x:-30,lx:24,ly:130,rx:184,ry:110}]],
  props:function(){return {b:'',f:pp('stick','<rect x="-4" y="0" width="8" height="150" rx="3" fill="#8a5d2e"/>')+pp('mm','<rect x="-38" y="-44" width="76" height="82" rx="24" fill="#fff" stroke="#eadfd0" stroke-width="3"/>'+pp('toast','<rect x="-38" y="-44" width="76" height="82" rx="24" fill="#d98e3f"/><path d="M-26 -24 q10 -10 18 0 M6 -28 q9 -8 16 0" stroke="#a8622a" stroke-width="5" fill="none"/>')+pp('bite','<circle cx="-34" cy="-18" r="20" fill="#5a2f35"/><circle cx="-38" cy="6" r="16" fill="#5a2f35"/>',' display="none"')+'<circle cx="-10" cy="2" r="3.5" fill="#5a3a3a"/><circle cx="14" cy="2" r="3.5" fill="#5a3a3a"/>'+pp('mmO','<ellipse cx="2" cy="16" rx="5" ry="7" fill="#5a3a3a"/>'))+pp('flm',pth('M0 0 Q40 -34 96 -30 Q138 -28 150 0 Q138 28 96 30 Q40 34 0 0Z','#ff7a1a')+pth('M6 0 Q40 -20 84 -17 Q112 -14 120 0 Q112 14 84 17 Q40 20 6 0Z','#ffc93c')+pth('M12 0 Q34 -9 60 -8 Q78 -6 82 0 Q78 6 60 8 Q34 9 12 0Z','#fff4c9'),' display="none"')+many(7,function(i){return pp('hrt'+i,'<path d="M0 6 C-14 -6 -8 -16 0 -8 C8 -16 14 -6 0 6Z" fill="#ff7fa5"/>')})}},
  tick:function(t,set,k,p){var on=t>1.45&&t<3.1,e=EASE.io(seg(t,3.75,4.2));set('flm',T(240+p.x+18,250,2+Math.sin(t*50)*2,on?EASE.out(seg(t,1.45,1.7))*(1-seg(t,2.95,3.1))*(1+Math.sin(t*44)*.06):0),on?1:0);
   set('stick',T(368-e*46,230+e*0),1-seg(t,4.25,4.35)*0);set('mm',T(368-e*46+(on?Math.sin(t*60)*2:0),206-Math.sin(e*Math.PI)*10,e*-8,1+(on?.07*Math.sin(t*30):0)));set('toast','',seg(t,1.8,3));set('bite','',0);set('mmO','',t<3.2?1:0);
   for(var i=0;i<7;i++){var u=t-4.5-i*.16;set('hrt'+i,T(210+p.x+i*22,150-u*60,Math.sin(u*5)*14,1.5),u>0&&u<1.6?1-u*.6:0)}}},
 moss:{id:'lanterns',name:'Sky lanterns',d:8,still:4.8,snd:[[1.4,'chime'],[2.4,'chime'],[3.4,'chime'],[4.4,'chime'],[5.6,'chime']],
  keys:[[0,{m:0,x:-30}],[.8,{lx:64,ly:182,rx:150,ry:178,hr:6,py:5}],[1.5,{lx:44,ly:96,rx:156,ry:96,hr:0,py:-7,x:-30},'io'],[2,{lx:22,ly:70,rx:178,ry:70}],[2.8,{lx:30,ly:160,rx:170,ry:160,hr:-6}],[4,{hr:6,px:4}],[5.4,{hr:-6,px:-4}],[6.4,{eye:.08,m:1,hr:0}],[7.2,{eye:1}],[8,{lx:26,ly:140,rx:182,ry:104,m:1,px:0,py:0}]],
  props:function(k){var L=function(i,s){return '<path d="M-20 24 Q-32 -8 -18 -26 H18 Q32 -8 20 24Z" fill="'+['#ffb347','#ff8f5a','#ffd166'][i%3]+'"/><path d="M-20 24 H20 L16 31 H-16Z" fill="#8a4a2a"/><ellipse cy="10" rx="13" ry="15" fill="#fff3bf" opacity=".85"/>'+txt(0,12,24,'#9a4a1a',DIG[i%12])};return {b:'<rect width="480" height="360" fill="#101c33" opacity=".6"/>'+many(3,function(i){return pp('au'+i,lnn('M-60 '+(60+i*26)+' Q80 '+(0+i*30)+' 200 '+(70+i*22)+' T540 '+(40+i*26),['#7de0b0','#8fc7ff','#d79bff'][i],30,' opacity=".28"'))})+many(13,function(i){return pp('la'+i,'<circle r="46" fill="#ffd166" opacity=".16"/>'+L(i))}),f:pp('mine','<circle r="50" fill="#ffd166" opacity=".2"/>'+L(0))+many(9,function(i){return pp('ff'+i,'<circle r="8" fill="#f8ffb0" opacity=".3"/><circle r="3" fill="#f8ffb0"/>')})}},
  tick:function(t,set){var u=t-1.8;set('mine',T(210+(u>0?Math.sin(u*1.6)*16:0),u>0?208-u*u*9-u*22:288-EASE.io(seg(t,.8,1.5))*80,u>0?Math.sin(u*1.6)*6:0,.6+.4*seg(t,.5,1.2)),seg(t,.4,.9));
   for(var i=0;i<13;i++){var v=t-1.6-rnd(i)*1.8,s=.45+rnd(i+20)*.5;set('la'+i,T(30+i*35+Math.sin(t*1.1+i)*10,390-v*(34+s*34),Math.sin(t*1.3+i)*6,s),v>0?1:0)}for(i=0;i<3;i++)set('au'+i,T(Math.sin(t*.8+i)*26,Math.cos(t*.7+i)*10),.4+.6*Math.sin(clamp(t,0,1.5)));for(i=0;i<9;i++)set('ff'+i,T(40+i*50+Math.sin(t*1.4+i*2)*30,250+Math.cos(t*1.8+i)*50),.4+.6*Math.abs(Math.sin(t*2+i)))}},
 blot:{id:'masterpiece',name:'Instant masterpiece',d:7,still:5.4,snd:[[.8,'splat'],[1.5,'splat'],[2.2,'splat'],[2.9,'splat'],[4,'whoosh'],[4.5,'tada']],
  fn:function(t){if(t<3.4){var u=(t-.3)/.7,i=Math.floor(u),v=u-i,L=i%2,o={x:-84,m:t<.3?0:1,px:7,py:-3};if(t>.3){var w=v<.35?EASE.io(v/.35):1-EASE.io((v-.35)/.65),hx=v<.35?1:0;var a=[170-w*30+(v>=.3&&v<.6?50:0),178-w*110];if(L){o.lx=30+w*30;o.ly=178-w*120;o.r=w*8}else{o.rx=a[0];o.ry=a[1];o.r=-w*6}o.sy=1-w*.06}return o}},
  keys:[[3.4,{x:-84,m:3}],[3.8,{rx:154,ry:120,hr:-12,px:7}],[4.2,{rx:196,ry:130},'back'],[4.5,{m:1,x:-90,rx:196,ry:120,lx:20,ly:90,hr:0}],[4.9,{y:-30,sy:1.1},'out'],[5.2,{y:0,sy:.88,sx:1.1},'in'],[5.4,{sy:1,sx:1}],[5.8,{hat:1}],[7,{rx:200,ry:140,lx:22,ly:110,px:0}]],
  props:function(){var c=['#ff7fa5','#4ecdc4','#ffc93c','#8be05a'];return {b:lnn('M330 344 L352 90 M426 344 L404 90 M378 344 V90','#a8683a',9)+pp('cv','<rect x="-76" y="-72" width="152" height="146" rx="4" fill="#fff" stroke="#d9cdb0" stroke-width="5"/><svg x="-72" y="-68" width="144" height="138" viewBox="-72 -68 144 138">'+[[-34,-30],[36,-24],[-26,36],[36,36]].map(function(q,i){return pp('sp'+i,splat(0,0,46,c[i],i*4+1))}).join('')+pp('art',star(0,4,52,'#fff')+star(0,4,44,'#ffc93c')+'<circle cx="-12" cy="2" r="5" fill="#1c2340"/><circle cx="12" cy="2" r="5" fill="#1c2340"/>'+lnn('M-12 14 Q0 26 12 14','#1c2340',4)+'<g transform="translate(0 -40) scale(.8)">'+CAST.dragon.hat+'</g>'+txt(0,64,25,'#e8453c','GENIUS'))+'</svg>'),f:c.map(function(q,i){return pp('fl'+i,splat(0,0,17,q,i))}).join('')+many(12,function(i){return pp('sr'+i,star(0,0,9,c[i%4]))})}},
  tick:function(t,set){var hit=[[-34,-30],[36,-24],[-26,36],[36,36]],sh=0;for(var i=0;i<4;i++){var a=.55+i*.7,u=seg(t,a,a+.32),x=380+hit[i][0],y=178+hit[i][1];set('fl'+i,T(200+(x-200)*u,200+(y-200)*u-Math.sin(u*Math.PI)*70,u*300,.8+u*.5),u>0&&u<1?1:0);var q=t-a-.32;set('sp'+i,T(hit[i][0],hit[i][1],0,q>0?EASE.back(clamp(q*5,0,1)):0));if(q>0)sh+=Math.exp(-q*8)*Math.sin(q*50)*5}
   set('cv',T(380,178,sh));set('art',T(0,0,(1-seg(t,4,4.4))*-40,EASE.back(seg(t,4,4.5))));for(i=0;i<12;i++){var v=t-4.4,g=i*30*Math.PI/180,z=EASE.out(clamp(v*1.2,0,1));set('sr'+i,T(380+Math.cos(g)*(60+90*z),178+Math.sin(g)*(60+80*z),t*200,1.2),v>0?1-seg(v,.8,1.3):0)}}}
};
