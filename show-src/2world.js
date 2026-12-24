/* Worlds: one wide drawing per character. The page shows it along the bottom edge, the stage shows its middle. */
function rnd(i){var v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)}
function many(n,f){var s='';for(var i=0;i<n;i++)s+=f(i,rnd(i),rnd(i+50),rnd(i+99));return s}
function fir(x,y,h,c){var w=h*.42;return pth('M'+x+' '+(y-h)+' L'+(x+w*.55)+' '+(y-h*.55)+' H'+(x+w*.3)+' L'+(x+w*.8)+' '+(y-h*.22)+' H'+(x+w*.4)+' L'+(x+w)+' '+y+' H'+(x-w)+' L'+(x-w*.4)+' '+(y-h*.22)+' H'+(x-w*.8)+' L'+(x-w*.3)+' '+(y-h*.55)+' H'+(x-w*.55)+'Z',c)}
function tree(x,y,h,c,t){return '<rect x="'+(x-h*.05)+'" y="'+(y-h*.5)+'" width="'+h*.1+'" height="'+h*.5+'" fill="'+t+'"/>'+ell(x,y-h*.68,h*.26,h*.32,c)+ell(x-h*.17,y-h*.55,h*.17,h*.2,c)+ell(x+h*.17,y-h*.55,h*.17,h*.2,c)}
function shroom(x,y,h,c){return '<rect x="'+(x-h*.14)+'" y="'+(y-h*.6)+'" width="'+h*.28+'" height="'+h*.6+'" rx="'+h*.1+'" fill="#f6ead2"/>'+pth('M'+(x-h*.5)+' '+(y-h*.5)+' Q'+(x-h*.45)+' '+(y-h)+' '+x+' '+(y-h)+' Q'+(x+h*.45)+' '+(y-h)+' '+(x+h*.5)+' '+(y-h*.5)+'Z',c)+'<circle cx="'+(x-h*.18)+'" cy="'+(y-h*.72)+'" r="'+h*.07+'" fill="#fff"/><circle cx="'+(x+h*.16)+'" cy="'+(y-h*.8)+'" r="'+h*.06+'" fill="#fff"/>'}
function gear(x,y,r,c){var s='';for(var i=0;i<8;i++)s+='<rect x="'+(x-r*.17)+'" y="'+(y-r*1.25)+'" width="'+r*.34+'" height="'+r*.5+'" rx="3" transform="rotate('+i*45+' '+x+' '+y+')"/>';return '<g fill="'+c+'">'+s+'<path fill-rule="evenodd" d="M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z M'+(x-r*.4)+' '+y+'a'+r*.4+' '+r*.4+' 0 1 1 '+r*.8+' 0a'+r*.4+' '+r*.4+' 0 1 1 '+(-r*.8)+' 0Z"/></g>'}
function star(x,y,r,c){var d='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+f1(x+Math.cos(a)*q)+' '+f1(y+Math.sin(a)*q)}return pth(d+'Z',c)}
function splat(x,y,r,c,seed){var d='',n=14;for(var i=0;i<=n;i++){var j=i%n,a=j/n*Math.PI*2,q=r*(j%2?.62+.12*rnd(j+seed):.9+.35*rnd(j*3+seed)),px=x+Math.cos(a)*q,py=y+Math.sin(a)*q;if(!i)d='M'+f1(px)+' '+f1(py);else{var b=(i-.5)/n*Math.PI*2;d+='Q'+f1(x+Math.cos(b)*r*.55)+' '+f1(y+Math.sin(b)*r*.55)+' '+f1(px)+' '+f1(py)}}return pth(d+'Z',c)}
var SKY={fox:['#ffe3bf','#fff3df'],robot:['#cfe2f7','#eef5fd'],cat:['#2b2160','#6b52b5'],dragon:['#4a2a3c','#b8593a'],moss:['#2f4a63','#d9a58c'],blot:['#fff0f4','#fdf9ec']};
var WORLD={
 fox:function(){return pth('M0 330 Q200 240 420 320 T840 310 T1200 300 V500 H0Z','#f3cf98')+pth('M0 390 Q260 310 560 390 T1200 370 V500 H0Z','#e3a765')+
  many(9,function(i,a,b){return tree(30+i*140+a*30,410+b*20,130+b*70,['#d9662b','#e89a35','#b8452a','#c9b03f'][i%4],'#7a4a28')})+
  pth('M0 440 Q300 400 620 446 T1200 430 V500 H0Z','#a9793f')+pth('M0 476 Q400 452 800 478 T1200 470 V500 H0Z','#8a5d2e')+
  many(26,function(i,a,b){return pth('M0 0 Q8 -8 16 0 Q8 8 0 0Z',['#e8742c','#f4b740','#b8452a'][i%3],' transform="translate('+(a*1200)+' '+(462+b*32)+') rotate('+a*180+')"')})+lnn('M250 470 V428 M236 436 H280 L290 443 L280 450 H236Z','#5a3a1a',6)},
 robot:function(){return many(12,function(i,a){var h=90+a*150;return '<rect x="'+i*102+'" y="'+(420-h)+'" width="92" height="'+(h+80)+'" fill="#bfd3ec"/>'+many(6,function(j){return '<rect x="'+(i*102+14+(j%2)*36)+'" y="'+(436-h+Math.floor(j/2)*30)+'" width="22" height="14" rx="3" fill="'+(rnd(i*7+j)>.5?'#ffe49a':'#e6f0fb')+'"/>'})})+
  gear(130,330,62,'#8fa9cf')+gear(222,384,38,'#a8bfe0')+gear(1050,316,70,'#8fa9cf')+gear(952,382,42,'#a8bfe0')+
  '<path d="M0 300 H90 V400 M1200 270 H1130 V400" stroke="#7d94ba" stroke-width="18" fill="none"/>'+
  '<rect y="430" width="1200" height="70" fill="#6f86ad"/><rect y="430" width="1200" height="10" fill="#93a9cd"/>'+many(30,function(i){return '<path d="M'+i*42+' 452 h22 l-12 16 h-22Z" fill="#ffc13d" opacity=".8"/>'})},
 cat:function(){return many(70,function(i,a,b,c){return '<circle cx="'+f1(a*1200)+'" cy="'+f1(b*380)+'" r="'+f1(1+c*2.6)+'" fill="'+(i%4?'#fff':'#ffd166')+'" opacity=".85"/>'})+
  ell(180,190,64,64,'#ff9fb2')+ell(160,170,20,10,'#ffc2ce')+ell(196,216,26,9,'#e87f96')+'<ellipse cx="180" cy="192" rx="104" ry="20" fill="none" stroke="#ffd166" stroke-width="9" transform="rotate(-16 180 192)"/>'+
  ell(1010,150,46,46,'#6fd6e8')+ell(996,136,14,9,'#a6ecf6')+ell(1026,166,18,7,'#49b3c9')+ell(870,92,16,16,'#ffd166')+star(420,120,12,'#ffd166')+star(760,190,9,'#fff')+
  pth('M0 420 Q300 366 600 410 T1200 396 V500 H0Z','#a796dd')+pth('M0 458 Q360 428 700 456 T1200 446 V500 H0Z','#8472c4')+
  many(12,function(i,a,b){return ell(40+i*102,446+b*36,14+a*20,5+a*5,'#6b58ac')})},
 dragon:function(){return pth('M0 200 L120 300 L210 190 L330 330 L430 250 L560 350 L700 240 L800 330 L930 180 L1040 310 L1200 170 V500 H0Z','#7a3b3f')+
  '<g fill="#4d2836"><path d="M900 260 h26 v-22 h18 v22 h18 v-22 h18 v22 h26 v190 h-106Z"/><path d="M1020 210 h20 v-20 h16 v20 h16 v-20 h16 v20 h20 v240 h-88Z"/><path d="M1020 210 L1064 130 L1108 210Z"/></g><rect x="1052" y="250" width="22" height="34" rx="11" fill="#ffc93c"/><rect x="940" y="306" width="20" height="32" rx="10" fill="#ff9f43"/>'+
  pth('M0 420 Q300 380 620 420 T1200 410 V500 H0Z','#5a2f35')+many(60,function(i,a,b,c){var left=i%2,x=left?60+a*260*(1-c*.5):900+a*280;return ell(x,452-c*44+b*30,9,5,['#ffd166','#ffc93c','#f0a92e'][i%3])})+pth('M0 470 Q400 446 800 472 T1200 462 V500 H0Z','#42222b')},
 moss:function(){return '<circle cx="900" cy="150" r="44" fill="#fff0cf"/>'+many(24,function(i,a,b,c){return '<circle cx="'+f1(a*1200)+'" cy="'+f1(b*170)+'" r="'+f1(.8+c*1.8)+'" fill="#fff" opacity=".7"/>'})+
  pth('M0 290 L150 200 L280 280 L420 170 L600 290 L780 210 L960 290 L1200 190 V360 H0Z','#6d8596')+'<rect y="330" width="1200" height="90" fill="#8fb0bd"/>'+lnn('M820 350 h160 M850 364 h110 M870 378 h70 M200 356 h120 M380 372 h90','#fff0cf',4,' opacity=".7"')+
  '<g><rect x="1000" y="280" width="92" height="66" fill="#a8433a"/><path d="M986 284 L1046 236 L1106 284Z" fill="#4a3a35"/><rect x="1018" y="298" width="22" height="22" fill="#ffd77a"/><rect x="1054" y="298" width="22" height="22" fill="#ffd77a"/><rect x="1072" y="238" width="12" height="28" fill="#4a3a35"/></g>'+
  many(16,function(i,a,b){var x=i<8?i*42-10:890+(i-8)*44;return fir(x,424+b*16,120+a*110,i%2?'#38584a':'#456b57')})+
  pth('M0 416 Q300 380 600 420 T1200 404 V500 H0Z','#5f7f56')+pth('M0 460 Q360 430 720 462 T1200 450 V500 H0Z','#48663f')+shroom(300,466,50,'#d9574a')+shroom(346,476,30,'#e8a03c')+shroom(890,470,44,'#d9574a')+shroom(930,482,26,'#e8a03c')},
 blot:function(){return '<rect y="410" width="1200" height="90" fill="#e8c79a"/><rect y="410" width="1200" height="8" fill="#cfa671"/>'+
  '<g transform="rotate(-7 230 330)"><rect x="130" y="250" width="200" height="140" fill="#fff" stroke="#e4dbc2" stroke-width="3"/>'+lnn('M150 360 Q190 270 230 330 T310 280','#4ecdc4',8)+'<circle cx="180" cy="286" r="16" fill="#ffc93c"/></g>'+
  '<g transform="rotate(5 980 300)"><rect x="880" y="220" width="190" height="150" fill="#fff" stroke="#e4dbc2" stroke-width="3"/>'+pth('M910 350 L960 270 L1000 330 L1024 300 L1052 350Z','#ff7fa5')+'</g>'+
  '<g><path d="M70 420 L78 340 H142 L150 420Z" fill="#6fb7e8"/><path d="M90 340 L82 250 L94 230 L104 250 L104 340Z" fill="#ffc93c"/><path d="M110 340 L116 262 L128 244 L134 264 L128 340Z" fill="#e8453c"/></g>'+
  '<g><rect x="1090" y="350" width="70" height="70" rx="12" fill="#474ca6"/><rect x="1104" y="334" width="42" height="20" rx="5" fill="#2b2f70"/></g>'+
  splat(420,150,44,'#ff7fa5',3)+splat(800,110,54,'#4ecdc4',8)+splat(1140,170,36,'#ffc93c',5)+splat(60,130,40,'#8be05a',2)+splat(360,450,30,'#474ca6',9)+splat(860,462,36,'#ff7fa5',12)+splat(620,470,20,'#4ecdc4',4)+'<rect x="700" y="436" width="130" height="12" rx="3" fill="#e8453c" transform="rotate(4 765 442)"/>'}
};
