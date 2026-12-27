/* ================= Reading: our own short texts. Names and details change, so every run has a new version =================
   story.v() picks the details, story.f(v) gives {t: title, p: paragraphs, q: [easy, middle, hard]}
   questions: ['tf', statement, 'T' | 'F' | 'N', evidence], ['ch', question, right, wrong, evidence], ['ty', sentence with ___, word, evidence] */
var BOYS=['Leo','Sam','Max','Ben'],GIRLS=['Mia','Emma','Lily','Zoe'];
function kid(){var g=Math.random()<.5;return g?{n:pick(GIRLS),s:'she',o:'her',p:'her'}:{n:pick(BOYS),s:'he',o:'him',p:'his'}}
function two(all,x){return shuffle(all.filter(function(y){return y!==x})).slice(0,2)}
var TF=['True','False','The text doesn\'t say'];
var AGE=['seven','eight','nine'],FOOD=['pizza','pasta','chicken','soup'],TIME4=['seven','eight','nine','ten'];

var STORIES={
r1:{title:'About me',sub:'a boy or a girl says hello',ru:'Ребёнок рассказывает о себе: возраст, дом, семья, что умеет и что любит.',
 W:[['town','a place with streets and houses, smaller than a city','городок'],['near','not far from','рядом с'],['is called','has got the name','его зовут'],['favourite','the one you like best','любимый']],
 v:function(){return {k:kid(),a:pick(AGE),s:pick(['brother','sister']),b:pick(['four','five','six']),c:pick(['cat','dog','rabbit']),col:pick(['black','white','brown']),pn:pick(['Pepper','Biscuit','Smoky']),h:pick(['swim','dance','sing']),f:pick(FOOD)}},
 f:function(v){var n=v.k.n,he=v.k.s;return {t:'Hello!',p:[
  'Hi! My name is '+n+'. I am '+v.a+' years old. I live in a small town near the sea.',
  'I have got a '+v.s+' and a '+v.col+' '+v.c+'. My '+v.s+' is '+v.b+'. My '+v.c+' is called '+v.pn+'.',
  'After school I ride my bike and draw pictures. I can '+v.h+' very well, but I can\'t cook. My favourite food is '+v.f+'.'],
 q:[[['tf',n+' is '+v.a+' years old.','T','I am '+v.a+' years old.'],['tf',n+' lives in a big city.','F','I live in a small town near the sea.'],['tf',n+' has got a pet.','T','I have got a '+v.s+' and a '+v.col+' '+v.c+'.'],['tf',n+' has got a new bike.','N'],['tf',n+' can cook very well.','F','I can '+v.h+' very well, but I can\'t cook.']],
  [['ch','How old is '+n+'\'s '+v.s+'?',v.b,two(['four','five','six'],v.b),'My '+v.s+' is '+v.b+'.'],['ch','What can '+n+' do very well?',v.h,['cook'].concat(two(['swim','dance','sing'],v.h).slice(0,1)),'I can '+v.h+' very well'],['ch','What is '+n+'\'s favourite food?',v.f,two(FOOD,v.f),'My favourite food is '+v.f+'.'],['ch','What colour is the '+v.c+'?',v.col,two(['black','white','brown','grey'],v.col),'a '+v.col+' '+v.c]],
  [['ty','The '+v.c+' is called ___.',v.pn,'My '+v.c+' is called '+v.pn+'.'],['ty',n+' lives near the ___.','sea','I live in a small town near the sea.'],['ty',n+' can\'t ___.','cook','but I can\'t cook'],['ty','After school '+n+' rides a ___.','bike','After school I ride my bike'],['ty','After school '+he+' draws ___.','pictures','draw pictures']]]}}},

r2:{title:'My best friend',sub:'what a friend looks like',ru:'Рассказ о лучшем друге: внешность, характер, что делают вместе.',
 W:[['tall','not short','высокий'],['funny','makes you laugh','весёлый, смешной'],['the same','not different','тот же самый'],['the weekend','Saturday and Sunday','выходные']],
 v:function(){return {k:kid(),l:pick(['long','short']),h:pick(['dark','fair','brown']),e:pick(['green','blue','brown']),s:pick(['maths','English','art']),g:pick(['table tennis','football','basketball']),d:pick(['Coco','Lucky','Bingo'])}},
 f:function(v){var n=v.k.n,He=capt(v.k.s);return {t:'My best friend',p:[
  'My best friend is '+n+'. '+He+' is tall and slim. '+He+' has got '+v.l+' '+v.h+' hair and '+v.e+' eyes.',
  n+' is very funny and always helps me with '+v.s+'. We go to the same school, but we aren\'t in the same class.',
  'At the weekend we play '+v.g+' in the park. '+n+' has got a small dog, '+v.d+'. '+v.d+' always takes our ball!'],
 q:[[['tf',n+' is short.','F',He+' is tall and slim.'],['tf',n+' has got '+v.e+' eyes.','T',v.e+' eyes'],['tf','The friends go to the same school.','T','We go to the same school'],['tf',n+' has got two brothers.','N'],['tf','The friends are in the same class.','F','we aren\'t in the same class']],
  [['ch','What is '+n+'\'s hair like?',v.l+' and '+v.h,[(v.l==='long'?'short':'long')+' and '+v.h,v.l+' and '+(v.h==='fair'?'dark':'fair')],'has got '+v.l+' '+v.h+' hair'],['ch','Where do the friends play at the weekend?','in the park',['at school','in the garden'],'At the weekend we play '+v.g+' in the park.'],['ch','Who takes the ball?','the dog',[n,'a teacher'],v.d+' always takes our ball!'],['ch','What does '+n+' help with?',v.s,two(['maths','English','art','music'],v.s),'always helps me with '+v.s]],
  [['ty','The dog is called ___.',v.d,n+' has got a small dog, '+v.d+'.'],['ty',n+' is tall and ___.','slim',He+' is tall and slim.'],['ty',n+' makes me laugh. '+He+' is very ___.','funny',n+' is very funny'],['ty','They play in the ___.','park','in the park'],['ty',n+'\'s dog isn\'t big. It is ___.','small','has got a small dog']]]}}},

r3:{title:'My favourite day',sub:'Saturday with family and friends',ru:'Любимый день недели: что ребёнок делает утром и днём.',
 W:[['late','not early','поздно'],['pancakes','flat round cakes from a pan','блины'],['afternoon','the time after 12 in the day','время после полудня'],['popcorn','a snack for the cinema','попкорн']],
 v:function(){return {t:pick(['nine','ten']),b:pick(['pancakes','eggs','toast']),g:pick(['swimming','running','cycling']),w:pick(['dad','mum','uncle']),f:pick(['popcorn','ice cream','fruit'])}},
 f:function(v){return {t:'My favourite day',p:[
  'My favourite day of the week is Saturday. I don\'t go to school, so I get up late, at '+v.t+' o\'clock.',
  'I have '+v.b+' for breakfast with my family. Then I go '+v.g+' with my '+v.w+'.',
  'In the afternoon my friends come to my house. We watch a film and eat '+v.f+'. I never do homework on Saturday. I do it on Sunday!'],
 q:[[['tf','The child goes to school on Saturday.','F','I don\'t go to school'],['tf','The child gets up at '+v.t+' o\'clock.','T','I get up late, at '+v.t+' o\'clock'],['tf','The child does homework on Sunday.','T','I do it on Sunday!'],['tf','The film is very long.','N'],['tf','The child has breakfast alone.','F','for breakfast with my family']],
  [['ch','What does the child have for breakfast?',v.b,two(['pancakes','eggs','toast','fruit salad'],v.b),'I have '+v.b+' for breakfast'],['ch','Who goes '+v.g+' with the child?',v.w,two(['dad','mum','uncle'],v.w),'I go '+v.g+' with my '+v.w],['ch','When do the friends come?','in the afternoon',['in the morning','at night'],'In the afternoon my friends come to my house.'],['ch','What do the friends eat?',v.f,two(['popcorn','ice cream','fruit','pizza'],v.f),'eat '+v.f]],
  [['ty','The child\'s favourite day is ___.','Saturday','My favourite day of the week is Saturday.'],['ty','The friends watch a ___.','film','We watch a film'],['ty','The child ___ does homework on Saturday.','never','I never do homework on Saturday.'],['ty','On Saturday the child gets up ___.','late','I get up late'],['ty','The child does homework on ___.','Sunday','I do it on Sunday!']]]}}},

r4:{title:'A busy morning',sub:'before school',ru:'Утро перед школой: что герой делает по порядку и почему сестра опаздывает.',
 W:[['busy','with a lot of things to do','занятой'],['first … then','what you do 1st and 2nd','сначала … потом'],['find','see the thing you want','найти'],['usually','on most days','обычно']],
 v:function(){return {n:pick(BOYS),s:pick(GIRLS),t:pick(['six','seven']),b:pick(['toast','porridge','eggs']),d:pick(['milk','juice','tea']),by:pick(['bus','car','train']),x:pick(['bag','shoes','coat']),u:pick(['under her bed','in the kitchen','behind the door'])}},
 f:function(v){var pl=v.x==='shoes';return {t:'A busy morning',p:[
  v.n+' gets up at half past '+v.t+' every day. First he has a shower and brushes his teeth. Then he gets dressed.',
  'He has '+v.b+' and '+v.d+' for breakfast. '+v.n+' goes to school by '+v.by+' with his sister '+v.s+'.',
  v.n+' is never late, but '+v.s+' is often late. She can\'t find her '+v.x+'. '+(pl?'They are':'It is')+' usually '+v.u+'!'],
 q:[[['tf',v.n+' has a shower in the morning.','T','First he has a shower'],['tf',v.s+' is '+v.n+'\'s sister.','T','with his sister '+v.s],['tf',v.n+' is often late.','F',v.n+' is never late'],['tf',v.s+' is ten years old.','N'],['tf',v.n+' walks to school.','F',v.n+' goes to school by '+v.by]],
  [['ch','When does '+v.n+' get up?','at half past '+v.t,['at '+v.t+' o\'clock','at half past '+(v.t==='six'?'seven':'six')],'gets up at half past '+v.t],['ch','What does '+v.n+' do first?','He has a shower.',['He gets dressed.','He has breakfast.'],'First he has a shower'],['ch','Why is '+v.s+' often late?','She can\'t find her '+v.x+'.',['She gets up at ten.','She doesn\'t like school.'],'She can\'t find her '+v.x+'.'],['ch','Where '+(pl?'are':'is')+' '+v.s+'\'s '+v.x+'?',v.u,two(['under her bed','in the kitchen','behind the door'],v.u),'usually '+v.u]],
  [['ty',v.n+' brushes his ___.','teeth','brushes his teeth'],['ty','They go to school by ___.',v.by,'goes to school by '+v.by],['ty','He has '+v.b+' and ___ for breakfast.',v.d,'He has '+v.b+' and '+v.d+' for breakfast.'],['ty',v.n+' is ___ late.','never',v.n+' is never late'],['ty',v.s+' can\'t find her ___.',v.x,'She can\'t find her '+v.x+'.']]]}}},

r5:{title:'My bedroom',sub:'where things are',ru:'Описание комнаты: что где стоит и лежит.',
 W:[['rug','a small carpet','коврик'],['behind','at the back of','за, позади'],['bookcase','a place for books','книжный шкаф'],['poster','a big picture on the wall','плакат']],
 v:function(){return {c:pick(['blue','green','yellow']),b:pick(['skateboard','ball','bag']),g:pick(['guitar','umbrella','tennis racket']),k:pick(['comics','games','books']),s:pick(['sister','brother'])}},
 f:function(v){var own=v.s==='sister'?'She':'He';return {t:'My bedroom',p:[
  'This is my bedroom. It isn\'t big, but I love it. There is a '+v.c+' rug on the floor.',
  'My desk is next to the window and my lamp is on the desk. I have got a lot of '+v.k+'. They are in the bookcase. My '+v.b+' is under the bed and my '+v.g+' is behind the door.',
  'Look at those posters on the wall. They aren\'t my posters. They are my '+v.s+'\'s! '+own+' has got a very small room.'],
 q:[[['tf','The bedroom is big.','F','It isn\'t big, but I love it.'],['tf','The rug is '+v.c+'.','T','There is a '+v.c+' rug on the floor.'],['tf','The lamp is on the desk.','T','my lamp is on the desk'],['tf','The bed is new.','N'],['tf','The desk is next to the door.','F','My desk is next to the window']],
  [['ch','Where is the '+v.b+'?','under the bed',['behind the door','in the bookcase'],'My '+v.b+' is under the bed'],['ch','Where is the '+v.g+'?','behind the door',['under the bed','next to the window'],'my '+v.g+' is behind the door'],['ch','What is in the bookcase?',v.k,two(['comics','games','books','toys'],v.k),'I have got a lot of '+v.k+'. They are in the bookcase.'],['ch','Whose are the posters?','the '+v.s+'\'s',['the '+(v.s==='sister'?'brother':'sister')+'\'s','the teacher\'s'],'They are my '+v.s+'\'s!']],
  [['ty','The rug is on the ___.','floor','rug on the floor'],['ty','The posters are on the ___.','wall','those posters on the wall'],['ty','The desk is next to the ___.','window','My desk is next to the window'],['ty','The '+v.s+' has got a very ___ room.','small',own+' has got a very small room.'],['ty','The '+v.g+' is ___ the door.','behind','my '+v.g+' is behind the door']]]}}},

r6:{title:'Jobs in my family',sub:'who works where',ru:'Кем работают родные и кем хочет стать героиня.',
 W:[['hospital','doctors and nurses work there','больница'],['restaurant','you can eat lunch or dinner there','ресторан'],['brave','not afraid','смелый'],['want to be','think about a job for the future','хотеть стать']],
 v:function(){var j=pick([['doctor','a big hospital'],['nurse','a children\'s hospital'],['police officer','a police station']]);return {n:pick(GIRLS),j:j[0],w:j[1],r:pick(['an Italian','a Greek','a small']),c:pick(['Grandpa','Grandma','Aunt Kate']),y:pick([['photographer','camera'],['farmer','rabbits'],['chef','cookbook']])}},
 f:function(v){var n=v.n;return {t:'Jobs in '+n+'\'s family',p:[
  n+'\'s mum is a '+v.j+'. She works in '+v.w+'. She often works at night, so she sleeps in the morning.',
  n+'\'s dad is a waiter. He works in '+v.r+' restaurant, but he doesn\'t cook at home. Who cooks at home? '+v.c+'!',
  n+'\'s uncle is a firefighter. He is very brave. '+n+' wants to be a '+v.y[0]+' because she loves her '+v.y[1]+'.'],
 q:[[['tf',n+'\'s mum works in '+v.w+'.','T','She works in '+v.w+'.'],['tf','Mum sleeps in the morning.','T','she sleeps in the morning'],['tf','Dad cooks at home.','F','he doesn\'t cook at home'],['tf','The uncle has got a red car.','N'],['tf',n+'\'s uncle is a dentist.','F',n+'\'s uncle is a firefighter.']],
  [['ch','What is Dad\'s job?','a waiter',['a chef','a firefighter'],n+'\'s dad is a waiter.'],['ch','Who cooks at home?',v.c,['Mum','Dad'],'Who cooks at home? '+v.c+'!'],['ch','When does Mum often work?','at night',['in the morning','at the weekend'],'She often works at night'],['ch','Why does '+n+' want to be a '+v.y[0]+'?','She loves her '+v.y[1]+'.',['Her uncle is brave.','Her mum works at night.'],'because she loves her '+v.y[1]]],
  [['ty','The uncle is a ___.','firefighter',n+'\'s uncle is a firefighter.'],['ty','A firefighter isn\'t afraid. He is ___.','brave','He is very brave.'],['ty','Dad works in a ___.','restaurant','restaurant'],['ty',n+' wants to be a ___.',v.y[0],n+' wants to be a '+v.y[0]],['ty',n+'\'s ___ is a '+v.j+'.','mum',n+'\'s mum is a '+v.j+'.']]]}}},

r7:{title:'At the swimming pool',sub:'rules: must and mustn\'t',ru:'Правила бассейна: что нужно делать и что запрещено.',
 W:[['wet','with water on it','мокрый'],['swimming cap','a hat for the pool','шапочка для плавания'],['adult','not a child','взрослый'],['towel','you get dry with it','полотенце']],
 v:function(){return {p:pick(['Green Park','Blue Bay','Sunny Hill']),o:pick(['eight','nine','ten']),c:pick(['five','six','seven']),a:pick(['eight','nine']),d:pick(['Monday','Tuesday','Wednesday'])}},
 f:function(v){var y=v.a==='eight'?'seven':'eight';return {t:'Welcome to '+v.p+' Pool!',p:[
  'The pool opens at '+v.o+' o\'clock and closes at '+v.c+'. It is closed on '+v.d+'.',
  'You must have a shower before you swim. You must wear a swimming cap. You mustn\'t run, because the floor is wet.',
  'You mustn\'t eat next to the pool, but there is a café in the garden. Children under '+v.a+' must swim with an adult. Bring a towel and have fun!'],
 q:[[['tf','The pool opens at '+v.o+' o\'clock.','T','The pool opens at '+v.o+' o\'clock'],['tf','You can swim there on '+v.d+'.','F','It is closed on '+v.d+'.'],['tf','You must wear a swimming cap.','T','You must wear a swimming cap.'],['tf','The water is very cold.','N'],['tf','You can eat next to the pool.','F','You mustn\'t eat next to the pool']],
  [['ch','Why mustn\'t you run?','The floor is wet.',['The pool is closed.','The café is small.'],'You mustn\'t run, because the floor is wet.'],['ch','Where is the café?','in the garden',['next to the pool','at the school'],'there is a café in the garden'],['ch','What must you do before you swim?','have a shower',['eat a sandwich','run'],'You must have a shower before you swim.'],['ch','When does the pool close?','at '+v.c,two(['at five','at six','at seven','at four'],'at '+v.c),'closes at '+v.c],['ch','Zoe is '+y+'. Can she swim without an adult?','No, she can\'t.',['Yes, she can.','Yes, on '+v.d+'.'],'Children under '+v.a+' must swim with an adult.']],
  [['ty','You must bring a ___.','towel','Bring a towel'],['ty','You ___ run at the pool.','mustn\'t','You mustn\'t run'],['ty','The pool is closed on ___.',v.d,'It is closed on '+v.d+'.'],['ty','You must wear a swimming ___.','cap','You must wear a swimming cap.'],['ty','The floor is ___.','wet','the floor is wet']]]}}},

r8:{title:'The lost headphones',sub:'a funny story',ru:'Смешная история: мальчик ищет наушники, а они у собаки.',
 W:[['lost','you can\'t find it','потерянный'],['hear','you do it with your ears','слышать'],['asleep','not awake','спит'],['ears','you hear with them','уши']],
 v:function(){var c=shuffle(['blue','red','black','white']);return {n:pick(BOYS),c:c[0],d:c[1],r:pick(['Rocket','Banjo','Captain']),t:pick(['tree','table','umbrella']),day:pick(['Sunday','Saturday','Friday'])}},
 f:function(v){var n=v.n;return {t:'The lost headphones',p:[
  'It is '+v.day+' afternoon. '+n+' can\'t find his headphones. They aren\'t on his desk. They aren\'t in his bag.',
  '“Whose are these?” asks Mum. She has got '+v.d+' headphones in her hand. “Those are Dad\'s,” says '+n+'. “My headphones are '+v.c+'.”',
  'Then '+n+' hears music in the garden. He looks under the '+v.t+'. There is his dog, '+v.r+'. '+v.r+' is asleep, and the '+v.c+' headphones are on his ears!'],
 q:[[['tf','The story is on '+v.day+'.','T','It is '+v.day+' afternoon.'],['tf',n+'\'s headphones are in his bag.','F','They aren\'t in his bag.'],['tf','Mum has got '+v.d+' headphones in her hand.','T','She has got '+v.d+' headphones in her hand.'],['tf','The dog is two years old.','N'],['tf','The dog is in the kitchen.','F','hears music in the garden']],
  [['ch','Whose are the '+v.d+' headphones?','Dad\'s',['Mum\'s',n+'\'s'],'“Those are Dad\'s,” says '+n+'.'],['ch','What colour are '+n+'\'s headphones?',v.c,two(['blue','red','black','white'],v.c),'“My headphones are '+v.c+'.”'],['ch','Where is the dog?','under the '+v.t,['on the desk','next to Mum'],'He looks under the '+v.t+'.'],['ch','What does '+n+' hear?','music',['a car','his dad'],n+' hears music in the garden.']],
  [['ty','The dog is called ___.',v.r,'There is his dog, '+v.r+'.'],['ty','The dog isn\'t awake. He is ___.','asleep',v.r+' is asleep'],['ty','The headphones are on the dog\'s ___.','ears','headphones are on his ears!'],['ty',n+' hears music in the ___.','garden','hears music in the garden'],['ty',n+' can\'t find his ___.','headphones',n+' can\'t find his headphones.']]]}}}
};
function storyHTML(s){return '<h3>'+s.t+'</h3>'+s.p.map(function(x){return '<p>'+x+'</p>'}).join('')}
function storyTask(id,v,lv,k){
  var s=STORIES[id].f(v),x=s.q[lv][k],e=x[x.length-1],t;
  if(x[0]==='tf'){var a={T:0,F:1,N:2}[x[2]];t={mod:id,q:'True or false?<br><b>'+x[1]+'</b>',choice:{opts:TF.slice(),correct:a},steps:a===2?'There is nothing about this in the text.':'Look in the text: <b>'+e+'</b>',ru:'True — верно, False — неверно, The text doesn\'t say — в тексте об этом не сказано.'}}
  else if(x[0]==='ch')t=ch(id,x[1],x[2],x[3],'Look in the text: <b>'+e+'</b>','Найди ответ в тексте и выбери его.');
  else t=typed(id,'Write one word from the text.<br>'+x[1].replace('___','<span class="gap"></span>'),x[2],'Look in the text: <b>'+e+'</b>','Найди в тексте слово, которого не хватает, и впиши его.');
  t.v=v;t.k=[lv,k];return t;
}
/* practice: two versions of the text, six questions each; check: one version, eight questions */
function storySet(id,n){
  var S=STORIES[id],l=[],parts=n>8?2:1;
  for(var p=0;p<parts;p++){var v,g=0;do{v=S.v()}while(l.length&&JSON.stringify(v)===JSON.stringify(l[0].v)&&++g<50);var m=n/parts,s=S.f(v),c=m===6?[2,2,2]:[3,3,2];c.forEach(function(q,lv){shuffle(s.q[lv].map(function(x,i){return i})).slice(0,q).forEach(function(k){l.push(storyTask(id,v,lv,k))})})}
  return l;
}
function storySimilar(t){var n=STORIES[t.mod].f(t.v).q[t.k[0]].length,k;do{k=ri(0,n-1)}while(k===t.k[1]);return storyTask(t.mod,t.v,t.k[0],k)}
Object.keys(STORIES).forEach(function(id){var S=STORIES[id];
  function one(lv){return function rd(i){var v=S.v();return storyTask(id,v,lv,ri(0,S.f(v).q[lv].length-1))}}
  ENGLISH.push({id:id,ch:'rd',story:true,title:S.title,sub:S.sub,W:S.W,lv:[[one(0)],[one(1)],[one(2)]],L:{rule:'Read the text. Then read the question. Find the answer in the text.',trap:'If the text has got nothing about it, choose <b>The text doesn\'t say</b>.',ru:S.ru+' Прочитай текст, потом вопрос и вернись в текст за ответом. Кнопка 🔊 читает вслух.'}})});
