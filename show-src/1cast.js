/* ---------- Themes with our own characters: a small puppet theatre ---------- */
/* Cast. Every part has a data-p name, the puppet engine moves the parts frame by frame. */
function pp(name,body,attr){return '<g data-p="'+name+'"'+(attr||'')+'>'+body+'</g>'}
function ell(x,y,a,b,f,o){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function pth(d,f,o){return '<path d="'+d+'" fill="'+f+'"'+(o||'')+'/>'}
function lnn(d,c,w,o){return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o||'')+'/>'}
function txt(x,y,s,c,t,o){return '<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+c+'" font-weight="700" text-anchor="middle" font-family="var(--f-display),sans-serif"'+(o||'')+'>'+t+'</text>'}
var CAST={
 fox:{arm:'#ef8536',hand:'#7a3b12',foot:'#7a3b12',eyeY:82,eyeX:24,mouth:[118,'#1c2340'],top:40,muz:[100,112],pal:['#e8742c','#f4b740','#b8452a','#7d9a4a','#fff4e6'],
  back:pp('tail','<path d="M136 194 Q200 192 188 118 Q172 148 130 162Z" fill="#ef8536"/><path d="M188 118 Q196 142 188 158 Q176 148 175 137Z" fill="#fff4e6"/>',' data-o="136 190"'),
  torso:ell(100,172,45,43,'#ef8536')+ell(100,182,27,31,'#fff4e6'),
  front:pth('M66 140 Q100 160 134 140 L128 158 Q100 170 72 158Z','#2f7d5b')+pth('M118 158 L138 188 L122 190 L108 162Z','#27694c'),
  ears:'<path d="M46 14 L86 46 L48 78Z M154 14 L114 46 L152 78Z" fill="#dd6a24"/><path d="M55 30 L75 48 L56 66Z M145 30 L125 48 L144 66Z" fill="#ffd7b0"/>',
  head:ell(100,90,62,54,'#ef8536')+pth('M42 104 Q68 146 100 146 Q132 146 158 104 Q128 118 100 98 Q72 118 42 104Z','#fff4e6')+pth('M88 40 Q100 62 112 40 Q100 34 88 40Z','#dd6a24'),
  nose:ell(100,107,10,7,'#1c2340')+ell(97,105,3,2,'#fff',.6),
  hat:ell(0,0,46,9,'#8a6a3b')+pth('M-28 -2 Q-26 -36 0 -36 Q26 -36 28 -2Z','#a88349')+pth('M-28 -4 Q0 6 28 -4 L28 -12 Q0 -3 -28 -12Z','#5a3a1a')},
 robot:{arm:'#5b6b8c',hand:'#dbe6fa',foot:'#3d4a68',eyeY:80,eyeX:22,mouth:[104,'#1c2340'],top:38,muz:[100,104],pal:['#57e08f','#ffc13d','#ff6b6b','#6fc0ff','#dbe6fa'],
  back:'',torso:'<rect x="58" y="132" width="84" height="78" rx="18" fill="#9fb4d8"/><rect x="58" y="190" width="84" height="20" rx="10" fill="#869cc4"/>',
  front:'<rect x="74" y="150" width="52" height="32" rx="8" fill="#1c2340"/>'+pp('lights','<circle cx="86" cy="166" r="6" fill="#57e08f"/><circle cx="102" cy="166" r="6" fill="#ffc13d"/><circle cx="116" cy="166" r="4.5" fill="#ff6b6b"/>')+'<circle cx="66" cy="142" r="3" fill="#5b6b8c"/><circle cx="134" cy="142" r="3" fill="#5b6b8c"/>',
  ears:'<path d="M100 14 V42" stroke="#5b6b8c" stroke-width="6"/><circle cx="100" cy="12" r="11" fill="#ffc13d"/><circle cx="96" cy="8" r="3.5" fill="#fff" opacity=".7"/>',
  head:'<rect x="22" y="70" width="16" height="36" rx="7" fill="#5b6b8c"/><rect x="162" y="70" width="16" height="36" rx="7" fill="#5b6b8c"/><rect x="36" y="38" width="128" height="102" rx="26" fill="#b7c9e8"/><path d="M44 58 Q46 46 60 44 H112" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><rect x="50" y="56" width="100" height="70" rx="20" fill="#eaf2ff"/>',nose:'',
  hat:ell(0,0,38,8,'#252a45')+'<path d="M-24 0 V-44 H24 V0Z" fill="#323a5e"/><rect x="-24" y="-14" width="48" height="9" fill="#ff6b6b"/>'},
 cat:{arm:'#e3eafb',hand:'#a08ee0',foot:'#4b3f7a',eyeY:86,eyeX:22,mouth:[119,'#32285c'],top:16,muz:[100,110],pal:['#ffd166','#ff8fa3','#8a76c9','#6fd6e8','#ffffff'],
  back:pp('tail','<path d="M134 196 Q192 202 178 138" stroke="#8a76c9" stroke-width="18" fill="none" stroke-linecap="round"/>',' data-o="136 192"'),
  torso:ell(100,172,44,43,'#eef3ff')+pth('M58 180 Q100 206 142 180 Q138 214 100 215 Q62 214 58 180Z','#d3def5'),
  front:'<rect x="76" y="160" width="48" height="26" rx="8" fill="#6a5acd"/><circle cx="90" cy="173" r="5" fill="#ffd166"/><circle cx="108" cy="173" r="5" fill="#ff8fa3"/>',
  ears:'<path d="M46 34 L84 52 L46 88Z M154 34 L116 52 L154 88Z" fill="#8a76c9"/><path d="M54 48 L72 57 L54 76Z M146 48 L128 57 L146 76Z" fill="#f4b6d2"/>',
  head:'<circle cx="100" cy="90" r="76" fill="#cfe0ff" opacity=".45"/>'+ell(100,96,56,48,'#a08ee0')+pth('M86 52 L92 70 L98 51Z M102 51 L108 70 L114 52Z','#8a76c9'),
  nose:pth('M93 105 L107 105 L100 113Z','#f48fb1')+lnn('M44 100 L70 107 M44 118 L70 115 M156 100 L130 107 M156 118 L130 115','#4b3f7a',3)+'<path d="M44 50 Q60 24 88 20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>',
  hat:pth('M-32 -6 Q-40 -34 0 -36 Q40 -34 32 -6Z','#fff')+pth('M-32 -10 H32 L34 0 H-34Z','#32285c')+pth('M-30 0 Q0 16 30 0 Q0 6 -30 0Z','#1c2340')+'<circle cx="0" cy="-20" r="7" fill="#ffd166"/>'},
 dragon:{arm:'#3aa873',hand:'#1f6b47',foot:'#1f6b47',eyeY:76,eyeX:24,mouth:[120,'#1c5c40'],top:40,muz:[100,120],pal:['#ff7a1a','#ffd166','#e8453c','#63d9a4','#fff1c9'],
  back:pp('wings','<path d="M62 146 Q4 84 10 168 Q32 150 40 174 Q50 154 68 174Z M138 146 Q196 84 190 168 Q168 150 160 174 Q150 154 132 174Z" fill="#268055"/><path d="M60 148 Q30 128 14 160 M140 148 Q170 128 186 160" stroke="#1c6644" stroke-width="3" fill="none"/>',' data-o="100 160"')+pp('tail','<path d="M130 202 Q182 216 188 176" stroke="#3aa873" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M178 180 L194 152 L204 184Z" fill="#ffd166"/>',' data-o="136 198"'),
  torso:ell(100,172,46,43,'#3aa873')+ell(100,180,28,32,'#d8f3c0'),front:lnn('M80 170 H120 M77 184 H123 M82 198 H118','#a9d98c',3),
  ears:'<path d="M58 58 L42 8 L92 42Z M142 58 L158 8 L108 42Z" fill="#ffd166"/><path d="M54 40 L70 36 M146 40 L130 36" stroke="#e0a93a" stroke-width="3"/>',
  head:ell(100,90,60,54,'#3aa873')+ell(100,118,42,28,'#8fd9ae')+pth('M90 38 L100 22 L110 38Z','#ff9f43')+'<circle cx="58" cy="100" r="4" fill="#2b8a5f"/><circle cx="142" cy="100" r="4" fill="#2b8a5f"/><circle cx="64" cy="112" r="3" fill="#2b8a5f"/><circle cx="136" cy="112" r="3" fill="#2b8a5f"/>',
  nose:'<circle cx="88" cy="106" r="4" fill="#1c5c40"/><circle cx="112" cy="106" r="4" fill="#1c5c40"/>',
  hat:pth('M-30 0 L-34 -30 L-16 -14 L0 -36 L16 -14 L34 -30 L30 0Z','#ffc93c')+'<rect x="-30" y="-7" width="60" height="8" rx="3" fill="#e0a02a"/><circle cx="0" cy="-3" r="4" fill="#e8453c"/><circle cx="-17" cy="-3" r="3" fill="#4aa8e8"/><circle cx="17" cy="-3" r="3" fill="#4aa8e8"/>'},
 moss:{arm:'#7d6650',hand:'#5e4a38',foot:'#5e4a38',eyeY:90,eyeX:20,mouth:[118,'#33402c'],top:44,muz:[100,112],pal:['#d9574a','#f2c14e','#8fae6b','#f6ead2','#6f9fb5'],
  back:'',torso:pth('M62 150 Q48 214 100 215 Q152 214 138 150Z','#8f7660')+lnn('M80 184 Q86 178 92 184 M108 198 Q114 192 120 198 M112 176 Q117 171 122 176','#6e5946',3),
  front:pth('M60 142 Q100 162 140 142 L138 160 Q100 178 62 160Z','#d9a441')+lnn('M76 150 L74 164 M92 155 L91 170 M109 155 L110 170 M125 150 L127 164','#b8573f',5)+pth('M70 160 L60 192 L78 194 L84 165Z','#d9a441')+lnn('M63 184 L80 186','#b8573f',4),
  ears:lnn('M100 44 Q96 22 80 14 M98 34 Q88 34 82 28 M99 28 Q108 24 110 14','#5d8a45',5)+ell(78,12,9,5,'#7fb35c')+ell(111,11,5,8,'#7fb35c')+'<rect x="128" y="36" width="8" height="18" rx="4" fill="#f6ead2"/><path d="M118 40 Q120 22 132 22 Q144 22 146 40Z" fill="#d9574a"/><circle cx="127" cy="32" r="2.6" fill="#fff"/><circle cx="137" cy="30" r="2.6" fill="#fff"/>',
  head:pth('M36 112 Q30 42 100 40 Q170 42 164 112 L156 128 L148 116 L138 136 L126 124 L114 142 L100 130 L86 142 L74 124 L62 136 L52 116 L44 128Z','#7f9e63')+ell(100,98,42,32,'#c9d6a8')+ell(62,66,14,8,'#94b377')+ell(134,72,11,6,'#94b377')+ell(94,54,12,5,'#94b377'),
  nose:ell(100,106,8,6,'#4d5e3f')+ell(72,108,8,5,'#e8a598',.8)+ell(128,108,8,5,'#e8a598',.8),
  hat:pth('M-40 0 Q-40 -40 0 -42 Q40 -40 40 0 Q0 10 -40 0Z','#d9574a')+'<circle cx="-18" cy="-18" r="6" fill="#fff4e0"/><circle cx="6" cy="-28" r="7" fill="#fff4e0"/><circle cx="22" cy="-10" r="5" fill="#fff4e0"/>'},
 blot:{arm:'#474ca6',hand:'#ff7fa5',hand2:'#4ecdc4',foot:'#e8453c',foot2:'#ffc93c',eyeY:88,eyeX:22,mouth:[114,'#ffffff'],top:46,muz:[100,112],pal:['#ff7fa5','#4ecdc4','#ffc93c','#474ca6','#8be05a'],
  back:'',torso:ell(100,176,38,38,'#474ca6')+lnn('M72 200 Q70 210 74 212','#474ca6',9),
  front:pth('M78 146 L100 160 L122 146 L128 160 L104 170 L100 164 L96 170 L72 160Z','#fff')+'<circle cx="100" cy="164" r="6" fill="#ff7fa5"/>'+ell(84,186,6,4,'#4ecdc4')+ell(114,194,5,5,'#ffc93c'),
  ears:pth('M78 56 Q90 34 84 14 Q112 18 122 54Z','#474ca6')+'<circle cx="80" cy="12" r="7" fill="#474ca6"/>',
  head:pth('M100 40 Q162 44 160 98 Q158 128 146 132 Q142 146 134 136 Q118 146 100 146 Q84 146 72 140 Q66 156 60 136 Q40 126 40 98 Q40 44 100 40Z','#474ca6')+'<path d="M56 78 Q62 58 82 54" stroke="#8a8fe0" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="54" cy="94" r="4" fill="#8a8fe0"/>'+ell(140,116,8,6,'#ff7fa5',.9),
  nose:'',
  hat:pth('M-44 0 L0 -44 L44 0 Q0 12 -44 0Z','#fdf8ea')+pth('M-44 0 Q0 12 44 0 L36 -8 Q0 4 -36 -8Z','#e4dbc2')+lnn('M-14 -20 H10 M-18 -12 H16','#9a937f',2.5)}
};
var KEYS=Object.keys(CAST);
var REST={x:0,y:0,sx:1,sy:1,r:0,s:1,hr:0,hx:0,hy:0,lx:30,ly:178,rx:170,ry:178,lfx:0,lfy:0,rfx:0,rfy:0,eye:1,px:0,py:0,tail:0,ear:0,wing:1,hat:0,hold:0,hatx:0,haty:0,hatr:0,hs:1,m:0,shades:0,soot:0,op:1};
/* an arm is one bent line: it stretches when the hand goes far and bends when it is near */
function armD(sx,hx,hy){
  var sy=154,dx=hx-sx,dy=hy-sy,d=Math.sqrt(dx*dx+dy*dy)||1,b=Math.sqrt(Math.max(0,3000-d*d))*.45+5,o=sx<100?-1:1,nx=-dy/d,ny=dx/d;
  if(nx*o<0){nx=-nx;ny=-ny}
  return 'M'+sx+' '+sy+'Q'+((sx+hx)/2+nx*b).toFixed(1)+' '+((sy+hy)/2+ny*b).toFixed(1)+' '+hx.toFixed(1)+' '+hy.toFixed(1);
}
var MOUTHS=[
 function(y,c){return lnn('M88 '+y+' Q100 '+(y+10)+' 112 '+y,c,4)},
 function(y){return '<path d="M82 '+(y-3)+' Q100 '+(y+2)+' 118 '+(y-3)+' Q114 '+(y+20)+' 100 '+(y+20)+' Q86 '+(y+20)+' 82 '+(y-3)+'Z" fill="#7d1f33"/><path d="M90 '+(y+13)+' Q100 '+(y+6)+' 110 '+(y+13)+' Q106 '+(y+19)+' 100 '+(y+19)+' Q94 '+(y+19)+' 90 '+(y+13)+'Z" fill="#ff8fa3"/>'},
 function(y,c){return lnn('M88 '+(y+8)+' Q100 '+(y-3)+' 112 '+(y+8),c,4)},
 function(y,c){return lnn('M90 '+(y+4)+' L112 '+y,c,4)},
 function(y){return '<ellipse cx="100" cy="'+(y+6)+'" rx="8" ry="10" fill="#7d1f33"/>'}];
function puppet(k){
  var c=CAST[k],y=c.eyeY,l=100-c.eyeX,r=100+c.eyeX;
  return pp('shadow',ell(100,220,54,7,'#000',.16))+pp('root',c.back+
   pp('footL',ell(78,213,21,10,c.foot))+pp('footR',ell(122,213,21,10,c.foot2||c.foot))+c.torso+c.front+
   pp('head',pp('ears',c.ears,' data-o="100 60"')+c.head+
    pp('eyes','<ellipse cx="'+l+'" cy="'+y+'" rx="11" ry="13" fill="#fff"/><ellipse cx="'+r+'" cy="'+y+'" rx="11" ry="13" fill="#fff"/>'+pp('pup','<circle cx="'+l+'" cy="'+(y+1)+'" r="6.5" fill="#1c2340"/><circle cx="'+r+'" cy="'+(y+1)+'" r="6.5" fill="#1c2340"/><circle cx="'+(l+2.5)+'" cy="'+(y-2)+'" r="2.4" fill="#fff"/><circle cx="'+(r+2.5)+'" cy="'+(y-2)+'" r="2.4" fill="#fff"/>'))+
    c.nose+MOUTHS.map(function(f,i){return pp('m'+i,f(c.mouth[0],c.mouth[1]),i?' display="none"':'')}).join('')+
    pp('soot',ell(74,104,16,9,'#333',.55)+ell(128,96,14,10,'#333',.5)+ell(104,62,18,8,'#333',.5),' display="none"')+
    pp('shades','<path d="M'+(l-20)+' '+(y-10)+' H'+(r+20)+' V'+(y-2)+' Q'+(r+16)+' '+(y+16)+' '+r+' '+(y+16)+' Q'+(r-16)+' '+(y+16)+' '+(r-17)+' '+(y-2)+' H'+(l+17)+' Q'+(l+16)+' '+(y+16)+' '+l+' '+(y+16)+' Q'+(l-16)+' '+(y+16)+' '+(l-20)+' '+(y-2)+'Z" fill="#161a2e"/><path d="M'+(l-10)+' '+(y-4)+' l10 10 M'+(r-8)+' '+(y-4)+' l10 10" stroke="#7f8bd0" stroke-width="4" stroke-linecap="round"/>',' display="none"'))+
   pp('hat',c.hat,' display="none"')+
   '<path data-p="armL" d="'+armD(60,30,178)+'" stroke="'+c.arm+'" stroke-width="16" fill="none" stroke-linecap="round"/><circle data-p="handL" cx="30" cy="178" r="11" fill="'+c.hand+'"/>'+
   '<path data-p="armR" d="'+armD(140,170,178)+'" stroke="'+c.arm+'" stroke-width="16" fill="none" stroke-linecap="round"/><circle data-p="handR" cx="170" cy="178" r="11" fill="'+(c.hand2||c.hand)+'"/>');
}
function parts(node){var m={};node.querySelectorAll('[data-p]').forEach(function(n){m[n.getAttribute('data-p')]=n});return m}
function show(n,on){if(!n)return;if(on)n.removeAttribute('display');else n.setAttribute('display','none')}
function f1(v){return Math.round(v*100)/100}
function applyPose(m,k,p){
  var c=CAST[k];
  m.root.setAttribute('transform','translate('+f1(p.x)+' '+f1(p.y)+') rotate('+f1(p.r)+' 100 130) translate(100 214) scale('+f1(p.sx*p.s)+' '+f1(p.sy*p.s)+') translate(-100 -214)');
  m.root.setAttribute('opacity',p.op);
  var up=Math.max(0,-p.y);m.shadow.setAttribute('transform','translate('+f1(100+p.x)+' 220) scale('+f1(Math.max(.2,1-up/260)*p.sx)+' 1) translate(-100 -220)');m.shadow.setAttribute('opacity',f1(p.op*Math.max(0,1-up/300)));
  m.footL.setAttribute('transform','translate('+f1(p.lfx)+' '+f1(p.lfy)+')');m.footR.setAttribute('transform','translate('+f1(p.rfx)+' '+f1(p.rfy)+')');
  m.head.setAttribute('transform','translate('+f1(p.hx)+' '+f1(p.hy)+') rotate('+f1(p.hr)+' 100 138)');
  m.ears.setAttribute('transform','rotate('+f1(p.ear)+' 100 70)');
  m.eyes.setAttribute('transform','translate(0 '+c.eyeY+') scale(1 '+f1(Math.max(.08,p.eye))+') translate(0 '+(-c.eyeY)+')');
  m.pup.setAttribute('transform','translate('+f1(p.px)+' '+f1(p.py)+')');
  if(m.tail)m.tail.setAttribute('transform','rotate('+f1(p.tail)+' '+m.tail.getAttribute('data-o')+')');
  if(m.wings)m.wings.setAttribute('transform','translate(100 160) scale('+f1(p.wing)+' 1) translate(-100 -160)');
  for(var i=0;i<5;i++)show(m['m'+i],Math.round(p.m)===i);
  show(m.shades,p.shades>.5);show(m.soot,p.soot>.5);show(m.hat,p.hat>.5);
  m.armL.setAttribute('d',armD(60,p.lx,p.ly));m.handL.setAttribute('cx',f1(p.lx));m.handL.setAttribute('cy',f1(p.ly));
  m.armR.setAttribute('d',armD(140,p.rx,p.ry));m.handR.setAttribute('cx',f1(p.rx));m.handR.setAttribute('cy',f1(p.ry));
  if(p.hat>.5){ /* the hat rides on the head or in the right hand */
    var a=p.hr*Math.PI/180,dy=c.top-138,hx=100-Math.sin(a)*dy+p.hx,hy=138+Math.cos(a)*dy+p.hy,h=p.hold;
    m.hat.setAttribute('transform','translate('+f1(hx+(p.rx-hx)*h+p.hatx)+' '+f1(hy+(p.ry-hy)*h+p.haty)+') rotate('+f1(p.hr*(1-h)+p.hatr)+') scale('+f1(p.hs)+')');
  }
}
