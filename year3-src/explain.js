/* ================= After a mistake: the rule and the same question worked out step by step =================
   HOW[type](x) -> [rule, rule in Russian, step, step, ...]. All numbers are read from the question itself. */
function B(s){return '<b>'+s+'</b>'}
/* mental + and −: jump to the next ten or hundred, then add the rest */
function jump(a,o,k){
  var l=[],s=o==='+'?1:-1,u=k>=1000?1000:k>=100?100:k>=10?10:1,name={1000:'thousands',100:'hundreds',10:'tens',1:'ones'}[u],v=Math.floor(a/u)%10,c=k/u,room=o==='+'?10-v:v;
  if(u===100&&k%u===0&&(o==='+'?c>=room:c>v))return ['Count in hundreds: '+Math.floor(a/100)+' hundreds '+o+' '+c+' = '+(Math.floor(a/100)+s*c)+' hundreds',a+' '+o+' '+k+' = '+B(a+s*k)];
  if(k%u||u>=100||(o==='+'?c<room:c<=room)){
    if(k%u){var big=Math.floor(k/u)*u;return jump(a,o,big).concat(jump(a+s*big,o,k-big))}
    l.push('Only the '+name+' change: '+a+' '+o+' '+k+' = '+B(a+s*k));return l}
  var f=room*u,r=k-f;if(!f)return ['Go back over the '+(u===1?'ten':'hundred')+': '+a+' − '+k+' = '+B(a-k)];
  l.push(o==='+'?'First to the next '+(u===1?'ten':'hundred')+': '+a+' + '+f+' = '+(a+f):'First take '+f+': '+a+' − '+f+' = '+(a-f));
  if(r)l.push('Then the rest, '+r+': '+(a+s*f)+' '+o+' '+r+' = '+B(a+s*k));
  return l;
}
var PLACE=['Ones','Tens','Hundreds','Thousands'],ONE=['one','ten','hundred','thousand'];
/* the column with the carried or exchanged digits, then a line for every column */
function column(a,o,b){
  var A=String(a).split('').reverse().map(Number),D=String(b).split('').reverse().map(Number),n=A.length,top=[],res=[],l=[],i,c=0,j,w=[];
  if(o==='+'){
    for(i=0;i<n||c;i++){
      if(i>=n){res[i]=c;top[i]=c;l.push(B(PLACE[i])+': write the carried 1.');break}
      var x=A[i],y=D[i]||0,s=x+y+c;top[i]=c||'';
      var t=B(PLACE[i])+': '+x+' + '+y+(c?' + 1 carried':'')+' = '+s+'. ';
      c=s>9?1:0;res[i]=s%10;l.push(t+(c?'Write '+res[i]+', carry 1 to the '+(PLACE[i+1]||'next column').toLowerCase()+'.':'Write '+s+'.'));
    }
  }else{
    w=A.slice();for(i=0;i<n;i++)top[i]='';
    for(i=0;i<n;i++){
      var d=D[i]||0,p=B(PLACE[i])+': ',cur=w[i];if(cur!==A[i])p+=(cur===9&&A[i]===0?'now there are 9':'now there '+(cur===1?'is 1':'are '+cur))+'. ';
      if(cur<d){
        j=i+1;while(w[j]===0)j++;
        w[j]--;top[j]=w[j];for(var q=j-1;q>i;q--){w[q]=9;top[q]=9}
        w[i]=cur+10;top[i]=w[i];p+=cur+' is less than '+d+'. '+(j>i+1?'No '+PLACE[i+1].toLowerCase()+' to take: exchange 1 '+ONE[j]+' first. Then 1 '+ONE[i+1]+' for 10 '+PLACE[i].toLowerCase()+'. ':'Exchange 1 '+ONE[i+1]+' for 10 '+PLACE[i].toLowerCase()+'. ');
      }
      res[i]=w[i]-d;p+=w[i]+' − '+d+' = '+res[i]+'.';
      if(i===n-1&&res[i]===0)p+=' Do not write 0 at the start.';l.push(p);
    }
    while(res.length>1&&res[res.length-1]===0)res.pop();
  }
  var m=Math.max(n,res.length),row=function(r,sign,cls){var h='<tr'+(cls?' class="'+cls+'"':'')+'><td>'+(sign||'')+'</td>';for(var k=m-1;k>=0;k--)h+='<td>'+(r[k]===undefined?'':r[k])+'</td>';return h+'</tr>'};
  return {pic:'<table class="colw" aria-hidden="true">'+row(top,'','up')+row(A)+row(D,o,'ln')+row(res,'','res')+'</table>',steps:l};
}
/* times tables from the facts that are easy */
function times(k,t){
  if(t<=2||k<=2)return [k+' × '+t+' = '+B(k*t)];
  var a=function(x){return k+' × '+x+' = '+k*x};
  if(t===3)return [a(2),'One more '+k+': '+2*k+' + '+k+' = '+B(3*k)];
  if(t===4)return [a(2),'Double it: '+2*k+' + '+2*k+' = '+B(4*k)];
  if(t===5)return [a(10),'5 is half of 10, so take half: '+B(5*k)];
  if(t===6)return [a(3),'Double it: '+3*k+' + '+3*k+' = '+B(6*k)];
  if(t===7)return [a(5),a(2),5*k+' + '+2*k+' = '+B(7*k)];
  if(t===8)return [a(2),'Double it: '+4*k,'Double it again: '+B(8*k)];
  if(t===9)return [a(10),'Take away one '+k+': '+10*k+' − '+k+' = '+B(9*k)];
  if(t===10)return ['Times 10: every digit moves one place to the left. '+k+' × 10 = '+B(10*k)];
  return [a(10),a(t-10),10*k+' + '+(t-10)*k+' = '+B(t*k)];
}
function divide(N,t){
  var k=N/t,l=['Think: what number × '+t+' = '+N+'?'];
  if(k>12){var T=Math.floor(k/10)*10,r=N-T*t;l.push(T+' × '+t+' = '+T*t);if(r)l.push('Left: '+N+' − '+T*t+' = '+r+'. '+r+' ÷ '+t+' = '+r/t,T+' + '+r/t+' = '+B(k));else l.push('So the answer is '+B(k));return l}
  if(k===10)return l.concat('10 × '+t+' = '+N,'So '+N+' ÷ '+t+' = '+B(10));
  if(k===9)return l.concat('10 × '+t+' = '+10*t+'. That is one '+t+' too many.','9 × '+t+' = '+N+', so '+N+' ÷ '+t+' = '+B(9));
  var s=k>10?10:k>5?5:k>2?2:1,m=[];for(var i=s;i<=k;i++)m.push(i+' × '+t+' = '+i*t);
  l.push('Count up from a fact you know: '+m.join(', '),'So '+N+' ÷ '+t+' = '+B(k));return l;
}
function split(x,t){
  var p=[Math.floor(x/100)*100,Math.floor(x/10)%10*10,x%10].filter(Boolean);if(p.length<2)return times(x,t);
  return [x+' = '+p.join(' + ')].concat(p.map(function(y){return y+' × '+t+' = '+y*t}),p.map(function(y){return y*t}).join(' + ')+' = '+B(x*t));
}
function seq(x){
  var l=x.t.q.split('<br>')[1],a=plain(l).split(', '),i=a.indexOf('?'),j,s,o=[];
  for(j=0;j<a.length-1;j++)if(a[j]!=='?'&&a[j+1]!=='?'){s=a[j+1]-a[j];break}
  o.push('Look at two neighbours: '+a[j]+' and '+a[j+1]+'. The step is '+(s>0?'+ '+s:'− '+-s)+'.');
  o.push(a[i-1]+(s>0?' + ':' − ')+Math.abs(s)+' = '+B(x.A));
  if(i<a.length-1)o.push('Check: '+x.A+(s>0?' + ':' − ')+Math.abs(s)+' = '+a[i+1]);
  return ['Find the step between two neighbours. Then do the same step.','Найди шаг между соседними числами и сделай такой же.'].concat(o);
}
function parts3(n){var p=[Math.floor(n/100)*100,Math.floor(n/10)%10*10,n%10].filter(Boolean);return n+' = '+p.join(' + ')}
var R_JUMP=['Look which digit changes: ones, tens or hundreds. If you go over 10, make the next ten first.','Смотри, какая цифра меняется. Если переходишь через десяток, сначала дойди до него.'],
R_ADD=['Start with the ones. If you get 10 or more, carry 1 to the next column.','Начинай с единиц. Получилось 10 или больше — 1 переносим в следующий столбик.'],
R_SUB=['Start with the ones. If the top digit is smaller, exchange 1 from the next column for 10.','Начинай с единиц. Верхняя цифра меньше — занимаем 1 у соседа слева, это 10.'],
R_MUL=['Use a fact you know and build the answer from it.','Начни с примера, который знаешь, и дойди от него до ответа.'],
R_DIV=['Division is the opposite of multiplication.','Деление обратно умножению: ищи, на что умножить.'],
R_SPL=['Split the number into tens and ones. Multiply each part, then add.','Разбей число на десятки и единицы, умножь каждую часть и сложи.'],
R_FOF=['Divide by the bottom number. Then multiply by the top number.','Раздели на нижнее число, потом умножь на верхнее.'],
R_FAD=['The bottom number stays the same. Work only with the top numbers.','Нижнее число не меняется. Считай только верхние.'],
R_EQ=['Multiply the top and the bottom by the same number.','Верх и низ умножай на одно и то же число.'],
R_UN=['Change to the small unit first. Then add.','Сначала переведи в мелкие единицы, потом сложи.'],
R_PER=['Perimeter: add all the sides.','Периметр — сумма всех сторон.'],
R_CH=['Change is the money you pay minus the cost.','Сдача: сколько дал минус сколько стоит.'],
R_WP=['Find the key words. They tell you what to do.','Найди ключевые слова, они подсказывают действие.'],
R_TIME=['Count to the next hour first, then count the minutes after it.','Сначала досчитай до целого часа, потом прибавь минуты после него.'],
R_BAR=['Go from the top of the bar to the number on the left.','Веди от верха столбика к числу слева.'],
R_LINE=['Learn the picture: each word has got its own line.','Запомни рисунок для каждого слова.'],
R_ANG=['Compare the angle with the corner of a book.','Сравни угол с уголком книги.'],
R_ORD=['Do the steps from left to right. Multiply before you add or subtract.','Считай слева направо. Умножение — раньше сложения и вычитания.'];
function add2(a,o,b){var c=column(a,o,b);return c.steps.concat({pic:c.pic})}
var UN={m:['cm',100],cm:['mm',10],kg:['g',1000],l:['ml',1000]};
function bars(x){var m=/bar chart: ([^"]*)"/.exec(x.t.q)[1].split(', '),o={};m.forEach(function(s){var p=s.split(' ');o[p[0]]=+p[1]});return o}
function mins(a){var w=a.replace(/ (past|to) .*/,'');return w==='quarter'?15:w==='half'?30:[5,10,20,25].filter(function(n){return inWords(n)===w})[0]}
var HOW={
nu1:function(x){var d=x.n[0],N=x.n[1],p=x.A/d;return ['The place of a digit tells its value.','Место цифры показывает, сколько она значит.',parts3(N),d+' is in the '+{100:'hundreds',10:'tens',1:'ones'}[p]+' place.',d+' × '+p+' = '+B(x.A)]},
nu2:function(x){return ['Hundreds, tens and ones: each has got its own place.','У сотен, десятков и единиц свои места.',x.n[0]+' is '+x.n[0]/100+' hundreds, '+x.n[1]+' is '+x.n[1]/10+' tens, '+x.n[2]+' is '+x.n[2]+' ones.','Write the digits in this order: '+B(x.A)]},
nu3:function(x){var s=x.n[0],N=x.n[1];return R_JUMP.concat(x.A>N?'More means +.':'Less means −.',jump(N,x.A>N?'+':'−',s))},
nu4:function(x){var h=Math.floor(x.A/100),r=x.A%100,l=[inWords(h*100)+' = '+h*100];if(r)l.push(inWords(r)+' = '+r,h*100+' + '+r+' = '+B(x.A));else l.push('No tens and no ones: write two zeros, '+B(x.A));if(r&&r<10)l.push('There are no tens, so write 0 in the middle.');return ['Write the hundreds first, then the tens and ones.','Сначала сотни, потом десятки и единицы. Нет десятков — пиши 0.'].concat(l)},
nu5:function(x){var o=x.t.choice.opts.map(Number),big=/greatest/.test(x.s),l=[],c=o,i;for(i=0;i<3&&c.length>1;i++){var g=c.map(function(v){return +String(v)[i]}),m=Math[big?'max':'min'].apply(0,g),nx=c.filter(function(v){return +String(v)[i]===m});l.push(['Hundreds','Tens','Ones'][i]+': '+c.map(function(v){return v+' has got '+String(v)[i]}).join(', ')+'.'+(nx.length===c.length?' The same, look at the next digit.':nx.length>1?' Keep '+nx.join(' and ')+'.':''));c=nx}l.push('The '+(big?'greatest':'smallest')+' is '+B(x.A));return ['Compare the hundreds first, then the tens, then the ones.','Сравнивай сначала сотни, потом десятки, потом единицы.'].concat(l)},
nu6:function(x){var N=Math.max.apply(0,x.n);return ['Split the number into hundreds, tens and ones.','Разложи число на сотни, десятки и единицы.',parts3(N),'The missing part is '+B(x.A)]},
co1:seq,co2:seq,co3:seq,xb1:seq,
xb2:function(x){var a=x.n;return ['Look how the step changes.','Посмотри, как меняется шаг.','The steps: +'+(a[1]-a[0])+', +'+(a[2]-a[1])+', +'+(a[3]-a[2])+'.','The next step is +'+(x.A-a[3])+'.',a[3]+' + '+(x.A-a[3])+' = '+B(x.A)]},
me1:function(x){return R_JUMP.concat(jump(x.a,x.o,x.b))},
me2:function(x){return R_JUMP.concat(jump(x.a,x.o,x.b))},
me3:function(x){var r=['Use the opposite: plus undoes minus, and minus undoes plus.','Действуй наоборот: плюс отменяет минус, минус отменяет плюс.'];if(/− \d+ = /.test(x.s))return r.concat('Something − '+x.n[0]+' = '+x.n[1]+'. Go back with +.',jump(x.n[1],'+',x.n[0]));return r.concat(x.n[0]+' + something = '+x.n[1]+'. Find it with −.',x.n[1]+' − '+x.n[0]+' = '+B(x.A))},
xc1:function(x){return ['Two steps: go from left to right.','Два действия: считай слева направо.',x.n[0]+' + '+x.n[1]+' = '+(x.n[0]+x.n[1]),x.n[0]+x.n[1]+' − '+x.n[2]+' = '+B(x.A)]},
xc2:function(x){var k=x.n[1]+1;return ['Add the round number, then take away 1.','Прибавь круглое число и отними 1.',x.n[1]+' is 1 less than '+k+'.',x.n[0]+' + '+k+' = '+(x.n[0]+k),x.n[0]+k+' − 1 = '+B(x.A)]},
cl1:function(x){return R_ADD.concat(add2(x.n[0],'+',x.n[1]))},
cl3:function(x){return R_SUB.concat(add2(x.n[0],'−',x.n[1]))},
cl4:function(x){var a=x.n[0],b=x.n[1],c=x.n[2];return ['Subtraction undoes addition.','Вычитание проверяет сложение: из суммы отними одно число, получишь другое.','The sum is '+c+'. Start from it.','Take away '+b+': '+c+' − '+b+' = '+a+'.','We are back at '+a+', so the sum is right.']},
ta1:function(x){return R_MUL.concat(times(x.n[0],x.n[1]))},
ta2:function(x){return R_DIV.concat(divide(x.n[0],x.n[1]))},
xe1:function(x){return x.o==='÷'?HOW.ta2(x):HOW.ta1(x)},
ta3:function(x){return R_DIV.concat('Find the missing number with ÷: '+x.n[1]+' ÷ '+x.n[0],divide(x.n[1],x.n[0]))},
ta4:function(x){return R_WP.concat(B(x.n[1]+' times as many')+' means × '+x.n[1]+'.',times(x.n[0],x.n[1]))},
xe2:function(x){var s=x.n[0]+x.n[1];return ['Do the brackets first.','Сначала действие в скобках.',x.n[0]+' + '+x.n[1]+' = '+s].concat(s>10&&x.n[2]>2&&s!==11&&s!==12?split(s,x.n[2]):[s+' × '+x.n[2]+' = '+B(x.A)])},
td1:function(x){return R_SPL.concat(split(x.n[0],x.n[1]))},
xf2:function(x){return R_ORD.concat(split(x.n[0],x.n[1]),x.n[0]*x.n[1]+' − '+x.n[2]+' = '+B(x.A))},
td3:function(x){return R_DIV.concat(divide(x.n[0],x.n[1]))},
td4:function(x){return /shared/.test(x.s)?R_WP.concat(B('shared equally')+' means ÷.',divide(x.n[0],x.n[1])):R_WP.concat(B('in each')+' means the same number again and again: ×.',split(x.n[1],x.n[0]))},
fa1:function(x){var f=x.f;return ['Bottom: all the equal parts. Top: the shaded parts.','Внизу — сколько всего равных частей, вверху — сколько закрашено.','Count all the parts: '+f[1]+'. Write '+f[1]+' at the bottom.','Count the shaded parts: '+f[0]+'. Write '+f[0]+' at the top.',fr(f[0],f[1])]},
fa3:function(x){var a=x.n[0],d=x.n[1],N=x.n[2],k=N/d;return R_FOF.concat('Make '+d+' equal parts: '+N+' ÷ '+d+' = '+k,a===1?'We need 1 part: '+B(k):'We need '+a+' parts: '+k+' × '+a+' = '+B(a*k))},
fa4:function(x){var N=x.n[0],a=x.n[1],d=x.n[2],k=N/d;return R_FOF.concat('One part: '+N+' ÷ '+d+' = '+k,'Eats '+a+' parts: '+k+' × '+a+' = '+a*k,B('left')+' means −: '+N+' − '+a*k+' = '+B(x.A))},
xg1:function(x){var a=x.n[0],d=x.n[1],N=x.n[2];return ['Find one part first. Then find all the parts.','Сначала найди одну часть, потом все.',a+' parts are '+N+'. One part: '+N+' ÷ '+a+' = '+N/a,'The whole is '+d+' parts: '+N/a+' × '+d+' = '+B(x.A)]},
fe1:function(x){var f=x.f,w=x.t.choice.opts.map(function(o){return (plain(o).match(/\d+/g)||[]).map(Number)}).filter(function(o){return o.length===2&&(o[0]!==f[0]||o[1]!==f[1])})[0];return w[1]===f[1]?['The same bottom number: compare the top numbers.','Внизу одинаково — сравни верхние числа.','Both have got parts of the same size.',f[0]+' parts are more than '+w[0]+', so '+fr(f[0],f[1])+' is greater.']:['More parts means smaller parts.','Чем больше частей, тем меньше каждая.',fr(1,f[1])+': cut a pizza into '+f[1]+' parts. '+fr(1,w[1])+': cut it into '+w[1]+' parts.','One of '+f[1]+' is a bigger piece, so '+fr(1,f[1])+' is greater.']},
fe2:function(x){var a=x.n[0],b=x.n[1],f=x.f,k=f[1]/b;return R_EQ.concat('Bottom: '+b+' × '+k+' = '+f[1],'Top: '+a+' × '+k+' = '+f[0],fr(a,b)+' = '+fr(f[0],f[1]))},
xh1:function(x){var a=x.n[0],b=x.n[1],D=x.n[2],k=D/b;return R_EQ.concat('Bottom: '+b+' × ? = '+D+', so × '+k+'.','Top: '+a+' × '+k+' = '+B(x.A))},
xh2:function(x){var l=x.t.choice.opts.map(function(o){return (plain(o).match(/\d+/g)||[]).map(Number)}).filter(function(o){return o.length===2}),a=l[0],b=l[1],D=Math.max(a[1],b[1]);while(D%a[1]||D%b[1])D++;var g=x.f;return ['Make the bottom numbers the same. Then compare the top numbers.','Сделай нижние числа одинаковыми и сравни верхние.'].concat([a,b].map(function(f){return D===f[1]?fr(f[0],D)+' stays the same.':fr(f[0],f[1])+' = '+fr(f[0]*D/f[1],D)}),fr(g[0],g[1])+' is greater.')},
fe3:function(x){if(x.t.choice)return ['Divide by 10 and you get tenths.','Делим на 10 — получаем десятые доли.',x.n[0]+' ÷ 10: cut '+x.n[0]+' into 10 equal parts.','Each part is '+fr(x.n[0],10)];return ['Add one tenth each time.','Каждый раз прибавляй одну десятую.',fr(x.A-1,10)+' and one more tenth: '+(x.A-1)+' + 1 = '+B(x.A)]},
fe4:function(x){var d=x.t.choice.opts[x.t.choice.correct],l=(plain(d).match(/over (\d+)/g)||[]).map(function(s){return +s.slice(5)});return ['More parts means smaller parts.','Чем больше число внизу, тем меньше доля.','Look at the bottom numbers: '+l.join(', ')+'.',l[0]+' is the biggest, so '+fr(1,l[0])+' is the smallest.',l[2]+' is the smallest, so '+fr(1,l[2])+' is the greatest.']},
fs1:function(x){var a=x.n[0],b=x.n[2],d=x.n[1],p=/\+/.test(x.s),c=p?a+b:a-b;return R_FAD.concat('Bottom: '+d+' stays.','Top: '+a+(p?' + ':' − ')+b+' = '+B(c),'The answer is '+fr(c,d))},
fs4:function(x){var a=x.n[1],d=x.n[2];return ['Write 1 whole as a fraction first.','Сначала запиши целое дробью.','1 = '+fr(d,d),d+' − '+a+' = '+B(x.A),'The answer is '+fr(x.A,d)]},
xi1:function(x){var a=x.n[0],b=x.n[2],c=x.n[4],d=x.n[1];return R_FAD.concat('Bottom: '+d+' stays.',a+' + '+b+' = '+(a+b),a+b+' − '+c+' = '+B(x.A))},
xi2:function(x){var a=x.n[0],d=x.n[1],b=x.n[2];return ['Write 1 whole as a fraction first.','Сначала запиши целое дробью.','The whole cake is '+fr(d,d),'They eat '+a+' + '+b+' = '+(a+b)+' parts.',d+' − '+(a+b)+' = '+B(x.A)]},
un1:function(x){var u=/\d+ (\w+)/.exec(x.s)[1],z=UN[u],k=x.n[0];return ['Big unit to small unit: multiply.','Из крупных единиц в мелкие — умножай.','1 '+u+' = '+z[1]+' '+z[0],k+' × '+z[1]+' = '+B(x.A)]},
un2:function(x){var u=/\d+ (\w+)/.exec(x.s)[1],z=UN[u],k=x.n[0],r=x.n[1];return R_UN.concat('1 '+u+' = '+z[1]+' '+z[0]+', so '+k+' '+u+' = '+k*z[1]+' '+z[0],k*z[1]+' + '+r+' = '+B(x.A))},
un3:function(x){var a=x.t.choice.opts[x.t.choice.correct],k={mm:'Length. mm is for very small things.',cm:'Length. cm is for things in your hand.',m:'Length. m is for big things: a door, a room.',g:'Mass. g is for light things.',kg:'Mass. kg is for heavy things.',l:'Volume. l is for a big bottle.',ml:'Volume. ml is for a few drops or a spoon.'};return ['First think: length, mass or volume? Then: big or small?','Сначала реши: длина, масса или объём? Потом: большое или маленькое?',k[a],'The answer is '+B(a)]},
un4:function(x){if(/jug/.test(x.s))return R_WP.concat('1 l = 1000 ml',B('left')+' means −: 1000 − '+x.n[1]+' = '+B(x.A));return R_WP.concat(B('total')+' means +.',x.n[0]+' + '+x.n[1]+' = '+B(x.A))},
xj1:function(x){return R_UN.concat(x.n[0]+' kg = '+x.n[0]*1000+' g',x.n[0]*1000+' + '+x.n[1]+' = '+(x.n[0]*1000+x.n[1]),x.n[0]*1000+x.n[1]+' + '+x.n[2]+' = '+B(x.A))},
xj2:function(x){var l=x.n[0]*1000,g=x.n[1];return ['Change litres to millilitres. Then divide.','Переведи литры в миллилитры и раздели.',x.n[0]+' l = '+l+' ml',1000/g+' glasses make 1 l: '+1000/g+' × '+g+' = 1000',x.n[0]+' × '+1000/g+' = '+B(x.A)]},
pe1:function(x){var a=x.w[0],b=x.w[1];return R_PER.concat('A rectangle has got 4 sides: '+a+', '+b+', '+a+', '+b+'.',a+' + '+b+' = '+(a+b),'Two times: '+(a+b)+' + '+(a+b)+' = '+B(x.A))},
pe2:function(x){if(/square/.test(x.s)){var a=x.A/4;return R_PER.concat('A square has got 4 equal sides: '+a+', '+a+', '+a+', '+a+'.','4 × '+a+' = '+B(x.A))}var w=x.w;return R_PER.concat('A triangle has got 3 sides.',w[0]+' + '+w[1]+' = '+(w[0]+w[1]),w[0]+w[1]+' + '+w[2]+' = '+B(x.A))},
pe3:function(x){var P=x.n[0],a=x.n[1];return ['Take away the sides you know. Then divide by 2.','Отними известные стороны и раздели на 2.','Two sides are '+a+' cm: '+a+' + '+a+' = '+2*a,P+' − '+2*a+' = '+(P-2*a),'Two equal sides are left: '+(P-2*a)+' ÷ 2 = '+B(x.A)]},
xk1:function(x){var a=x.n[0],b=x.n[1],P=2*(a+b);return R_PER.concat('Rectangle: '+a+' + '+b+' + '+a+' + '+b+' = '+P,'The square has got the same perimeter, '+P+', and 4 equal sides.',P+' ÷ 4 = '+B(x.A))},
xk2:function(x){var b=x.n[0];return R_PER.concat(B('twice as long')+' means × 2: '+b+' × 2 = '+2*b,'Sides: '+2*b+', '+b+', '+2*b+', '+b+'.','Add them: '+B(x.A))},
mo1:function(x){return ['£1 = 100p. Change the pounds to pence first.','В фунте 100 пенсов. Сначала переведи фунты.','£'+x.n[0]+' = '+x.n[0]*100+'p',x.n[0]*100+' + '+x.n[1]+' = '+B(x.A)]},
mo2:function(x){var l=x.w.slice(0,-1).sort(function(a,b){return b-a}),s=l[0],o=['From big to small: '+l.join(', ')+'.'],r=[];l.slice(1).forEach(function(c){r.push(s+' + '+c+' = '+(s+c));s+=c});return ['Start with the biggest coin. Add one coin at a time.','Начни с самой большой монеты и прибавляй по одной.'].concat(o,r.join(', '),'Altogether '+B(s+'p'))},
mo3:function(x){var c=x.n[0],t=Math.ceil(c/10)*10;return R_CH.concat('£1 = 100p').concat(t===c?[c+'p + '+(100-c)+'p = 100p']:['Count up: '+c+' + '+(t-c)+' = '+t,t<100?t+' + '+(100-t)+' = 100':''].filter(Boolean),'The change is '+B(x.A+'p'))},
mo4:function(x){var a=x.n[0],p=x.n[1],b=x.n[2],q=x.n[3],s=p+q;return ['Add the pence. Add the pounds. 100p make £1.','Сложи пенсы, сложи фунты. 100 пенсов — это 1 фунт.',p+'p + '+q+'p = '+s+'p'+(s>=100?' = £1'+(s>100?' and '+(s-100)+'p':''):''),'£'+a+' + £'+b+(s>=100?' + £1':'')+' = £'+(a+b+(s>=100?1:0)),'Total: '+B(answerText(x.t))]},
xl1:function(x){var c=x.n[0],n=x.n[1],P=x.n[2]*100;return R_CH.concat(n+' pens: '+n+' × '+c+' = '+n*c+'p','£'+P/100+' = '+P+'p',P+' − '+n*c+' = '+B(x.A))},
ti1:function(x){var a=plain(answerText(x.t)),r=['The long hand shows the minutes. The short hand shows the hour.','Длинная стрелка — минуты, короткая — часы. past — после, to — до.'],h=a.replace(/.*(past|to) /,'').replace(" o'clock",'');if(/clock/.test(a))return r.concat('The long hand is at 12: no minutes.','The short hand is at '+h+'.',B(a));var m=mins(a),to=/ to /.test(a),k=(to?60-m:m)/5;return r.concat('The long hand is at '+k+'. That is '+m+' minutes '+(to?'before':'after')+' the hour.','The short hand is '+(to?'just before ':'after ')+h+'.',B(a))},
ti2:function(x){return x.t.num?['pm is after 12 in the day. Add 12.','pm — после полудня: прибавь 12.',x.n[1]+' pm: '+x.n[1]+' + 12 = '+B(x.A)]:['After 12 in the day, take away 12 and write pm.','После полудня отними 12 и пиши pm.',x.n[0]+' is more than 12.',x.n[0]+' − 12 = '+(x.n[0]-12)+', so '+B(x.n[0]-12+' pm')]},
ti3:function(x){var r=['1 minute = 60 seconds, 1 hour = 60 minutes, 1 day = 24 hours.','В минуте 60 секунд, в часе 60 минут, в сутках 24 часа.'];if(/2 minutes/.test(x.s))return r.concat('2 × 60 = '+B(120));if(/3 hours/.test(x.s))return r.concat('3 × 60 = '+B(180));if(/leap|year/.test(x.s))return ['A year has got 365 days. A leap year has got 1 day more.','В году 365 дней, в високосном на 1 больше.',B(x.A)];if(/days/.test(x.s))return ['April, June, September and November have got 30 days. February has got 28 or 29. The others have got 31.','30 дней: апрель, июнь, сентябрь, ноябрь. В феврале 28 или 29, в остальных 31.',/in (\w+)/.exec(x.s)[1]+': '+B(x.A)];return r.concat('The answer is '+B(x.A))},
ti4:function(x){var a=x.n[1],b=x.n[3];return ['The same hour: subtract the minutes.','Час один и тот же — вычти минуты.','From '+a+' minutes to '+b+' minutes.',b+' − '+a+' = '+B(x.A)]},
xm1:function(x){var a=x.n[1],e=x.n[3],h=x.n[2];return R_TIME.concat('To '+h+':00 it is 60 − '+a+' = '+(60-a)+' minutes.','After '+h+':00 it is '+e+' minutes.',60-a+' + '+e+' = '+B(x.A))},
xm2:function(x){return ['1 hour = 60 minutes.','В часе 60 минут.',x.n[0]+' × 60 = '+x.n[0]*60,x.n[0]*60+' + '+x.n[1]+' = '+B(x.A)]},
ti6:function(x){var k=Math.floor(x.A/5),r=x.A%5;return ['The long hand shows the minutes. From one number to the next it is 5 minutes.','Длинная стрелка — минуты. От числа до числа 5 минут.'].concat(k?['The long hand is '+(r?'after ':'at ')+k+': '+k+' × 5 = '+k*5]:['The long hand is just after 12.'],r?['Count the small steps: '+k*5+' + '+r+' = '+B(x.A)]:['The answer is '+B(x.A)])},
ti5:function(x){var s=/number is ([IVX]+)/.exec(x.s)[1],V={I:1,V:5,X:10},l=[],i,t=[];for(i=0;i<s.length;i++){if(V[s[i]]<V[s[i+1]]){l.push(s[i]+' is before '+s[i+1]+': '+V[s[i+1]]+' − 1 = '+(V[s[i+1]]-1));t.push(V[s[i+1]]-1);i++}else t.push(V[s[i]])}if(t.length>1)l.push(t.join(' + ')+' = '+B(x.A));else if(!l.length)l.push(s+' = '+B(x.A));return ['I = 1, V = 5, X = 10. A small one before a big one: subtract. After: add.','I = 1, V = 5, X = 10. Меньшая перед большей — вычти, после — прибавь.'].concat(l)},
an1:function(x){var a=plain(answerText(x.t));return R_ANG.concat(/less/.test(a)?'It is narrower than the corner of a book.':/greater/.test(a)?'It is wider than the corner of a book.':'It is the same as the corner of a book.','So it is '+B(a)+'.')},
xn2:function(x){var a=plain(answerText(x.t));return R_ANG.concat({acute:'It is smaller than a right angle: '+B('acute')+'.',right:'It is the same as the corner of a book: '+B('right')+'.',obtuse:'It is bigger than a right angle: '+B('obtuse')+'.'}[a])},
an2:function(x){return ['One quarter turn is one right angle.','Четверть оборота — один прямой угол.','Count the quarter turns: '+Array(x.A+1).join('1 + ').slice(0,-3)+(x.A>1?' = '+B(x.A):'.')]},
an3:function(x){return R_LINE.concat(x.t.steps)},
an4:function(x){return ['Triangle 3, square 4, pentagon 5, hexagon 6, octagon 8.','Треугольник 3, квадрат 4, пятиугольник 5, шестиугольник 6, восьмиугольник 8.',x.t.steps]},
xn1:function(x){var m=/face (\w+)\. You turn (\d)/.exec(x.s),cw=!/anticlockwise/.test(x.s),i=WIND.indexOf(m[1]),l=[m[1]],k;for(k=0;k<+m[2];k++){i=(i+(cw?1:3))%4;l.push(WIND[i])}return ['Clockwise: north, east, south, west. Anticlockwise: the other way.','По часовой стрелке: север, восток, юг, запад. Против — наоборот.',(cw?'Clockwise':'Anticlockwise')+', '+m[2]+(m[2]==='1'?' step: ':' steps: ')+l.join(' → '),'You face '+B(WIND[i])+'.']},
br1:function(x){return R_BAR.concat('The top of this bar is at '+B(x.A)+'.')},
br2:function(x){var v=bars(x),m=/chose (\w+) than (\w+)/.exec(x.s),a=Math.max(v[m[1]],v[m[2]]),b=Math.min(v[m[1]],v[m[2]]);return ['How many more, how many fewer: subtract.','На сколько больше или меньше — вычитай.',m[1]+': '+v[m[1]]+'. '+m[2]+': '+v[m[2]]+'.',a+' − '+b+' = '+B(x.A)]},
br3:function(x){var s=x.n[0],k=x.A/s;return ['First look how many children one star is.','Сначала посмотри, сколько детей в одной звезде.','★ = '+s,'Count the stars: '+k+'.',k+' × '+s+' = '+B(x.A)]},
br4:function(x){var v=bars(x),l=Object.keys(v),s=0,r=[];l.forEach(function(k,i){if(i)r.push(s+' + '+v[k]+' = '+(s+v[k]));s+=v[k]});return [B('altogether')+' means +. Read every bar, then add.','altogether — всего. Прочитай каждый столбик и сложи.',l.map(function(k){return k+' '+v[k]}).join(', '),r.join(', ')]},
xo1:function(x){var v=bars(x),m=/chose (\w+) or (\w+)\?.*than (\w+)\?/.exec(x.s);if(!m)return HOW.br4(x);var a=v[m[1]],b=v[m[2]],c=v[m[3]];return ['Two steps: add first, then subtract.','Два действия: сначала сложи, потом вычти.',m[1]+' '+a+', '+m[2]+' '+b+', '+m[3]+' '+c+'.',a+' + '+b+' = '+(a+b),a+b+' − '+c+' = '+B(x.A)]},
wp1:function(x){return R_WP.concat(B('altogether')+' means +.',add2(x.n[0],'+',x.n[1]))},
wp2:function(x){return R_WP.concat(B('left')+' means −.',add2(x.n[0],'−',x.n[1]))},
wp3:function(x){var a=x.n[0],b=x.n[1],c=x.n[2];return R_WP.concat(B('in each')+' means ×: '+a+' × '+b+' = '+a*b,B('altogether')+' means +: '+a*b+' + '+c+' = '+B(x.A))},
wp4:function(x){var a=x.n[0],e=x.n[1],t=x.n[2];return R_WP.concat('She eats '+e+', so −: '+a+' − '+e+' = '+(a-e),B('shares equally')+' means ÷: '+(a-e)+' ÷ '+t+' = '+B(x.A))},
wp5:function(x){var a=x.n[0],b=x.n[1];return ['Each hat goes with each coat: multiply.','Каждая шапка подходит к каждому пальто — умножай.','1 hat makes '+b+' outfits.',a+' hats: '+a+' × '+b+' = '+B(x.A)]},
wp6:function(x){var a=x.n[0],d=x.n[1];return R_WP.concat('Mia has got '+d+' '+B('more than')+' Tom: '+a+' + '+d+' = '+(a+d),B('together')+' means Tom + Mia: '+a+' + '+(a+d)+' = '+B(x.A))},
xp1:function(x){var n=x.n[0],k=x.n[1],e=x.n[2],f=x.n[3],t=n*k-e;return R_WP.concat(B('in each')+' means ×: '+n+' × '+k+' = '+n*k,'They eat '+e+', so −: '+n*k+' − '+e+' = '+t,B('equally')+' means ÷: '+t+' ÷ '+f+' = '+B(x.A))},
xp2:function(x){var a=x.n[0],t=x.n[1],l=x.n[2];return R_WP.concat(B(t+' times as many')+' means ×: '+a+' × '+t+' = '+a*t,'Max gives '+l+', so −: '+a*t+' − '+l+' = '+B(x.A))},
xa2:function(x){var N=x.n[0],p=x.n[1],lo=Math.floor(N/p)*p,d=p===10?N%10:Math.floor(N/10)%10;return ['Look at the next digit. 5 or more: go up. 4 or less: go down.','Смотри на следующую цифру: 5 и больше — вверх, 4 и меньше — вниз.',N+' is between '+lo+' and '+(lo+p)+'.','The '+(p===10?'ones':'tens')+' digit is '+d+', so go '+(d>=5?'up':'down')+': '+B(x.A)]}
};
HOW.cl2=HOW.xd1=HOW.cl1;HOW.xd2=HOW.cl3;HOW.xa1=HOW.nu3;HOW.td2=HOW.xf1=HOW.td1;HOW.fa2=HOW.fa3;HOW.fs2=HOW.fs3=HOW.fs1;
/* what the page asks for: rule, Russian rule, steps, picture */
function howTo(t){
  if(t.fact)return factHow(t);
  if(t.voc!==undefined||!t.g)return null;
  var g=modOf(t.mod).lv[t.g[0]][t.g[1]],f=HOW[g.name];if(!f)return null;
  var num=function(s){return (s.replace(/(\d),(\d{3})\b/g,'$1$2').match(/\d+/g)||[]).map(Number)};
  var s=plain(t.q).replace(/\bminus\b/g,'−').replace(/\bplus\b/g,'+').replace(/\btimes\b(?! as)/g,'×').replace(/\bdivided by\b/g,'÷').replace(/\bequals\b/g,'=').replace(/\bwhat number\b/g,'?'),m=/(\d+) ([+−×÷]) (\d+)/.exec(s)||[],
    x={t:t,s:s,n:num(s),w:num(plain(t.steps)),A:t.num?+t.ans:num(answerText(t))[0],a:+m[1],o:m[2],b:+m[3],f:t.choice?num(plain(t.choice.opts[t.choice.correct])):null},r;
  try{r=f(x)}catch(e){return null}
  var pic='';r=r.filter(function(y){if(y&&y.pic){pic=y.pic;return false}return true});
  return {rule:r[0],ru:r[1],steps:r.slice(2),pic:pic};
}
