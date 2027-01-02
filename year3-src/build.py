"""python3 -I year3-src/build.py: puts together english-y3.html and maths-y3.html.
Styles come from app-en.html, characters from show-src, content from this folder."""
import re,os,json
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=lambda p:open(p,encoding='utf-8').read()
VERSION='v.020127.3'
# shown at the start of this version, in Russian, for the parents
RECORDED=['english-y3','maths-y3'] # pages whose phrases are all in year3-audio
NEWS={'english-y3':['Проверку темы можно начать заново кнопкой «Start the check again», если решена половина практики.','Новый голос: все фразы записаны, английский голос Fable.','После ошибки в грамматике видно правило темы.','Сложность подстраивается под ответы: два верных подряд — вопросы сложнее, две ошибки подряд — легче.'],
 'maths-y3':['В «⚡ Race» появился выбор уровня: 10, 6 или 3 секунды на ответ. Начинаем с Easy, рекорды сохраняются.','Таблица умножения на скорость: кнопка «⚡ Race». Гонка на пять примеров, рекорд у каждой таблицы и соперник — твоя тень.','Flash: вспомни ответ вовремя. Не успел — приложение подскажет и спросит ещё раз.','Карта скорости: зелёные клетки ты уже помнишь. Закрась все 66 примеров.','Проверку темы можно начать заново кнопкой «Start the check again», если решена половина практики.','После ошибки видно правило и решение по шагам на этом же примере. Правило звучит вслух.']}
open('../year3-version.txt','w').write(VERSION+'\n')
base=R('../app-en.html');css='\n'.join(re.findall(r'<style>(.*?)</style>',base,flags=re.S))
fonts='\n'.join(re.findall(r'<link rel="stylesheet"[^>]*>',base))
show=''.join(R(f'../show-src/{f}.js') for f in ['1cast','2world','3acts','4lose','5ui'])
for a,b in [("'maths_sound'","'y3_sound'"),("'maths_skin'","'y3_skin'"),("'maths_tricks'","'y3_tricks'")]:
    assert a in show;show=show.replace(a,b)
c="st.view==='run'?'1':'0'";assert c in show;show=show.replace(c,"/^(run|fast)$/.test(st.view)?'1':'0'") # the compact layout for races too
a="app.children[app.querySelector('.goon')?2:1]";assert a in show # news first, then the saved practice, then the characters
show=show.replace(a,"app.children[1+app.querySelectorAll('.goon,.news,.tcard').length]")
def swap(s,l):
    for a,b in l: assert a in s,a;s=s.replace(a,b)
    return s
showEn=swap(show,[('Maths module: 100%','English module: 100%'),('A new planet of maths!','A new planet of words!'),('Shall we count?','Shall we read?')])
P={
'english-y3':dict(title='English: Year 3',key='english_y3_v1',js='english reading',mods='ENGLISH',show=showEn,other=['maths-y3.html','Maths'],
  groups="[[function(m){return m.ch==='en'},'Grammar',''],[function(m){return m.ch==='sp'},'Spelling','Listen, build the word, then write it.'],[function(m){return m.ch==='rd'},'Reading','Short texts. The names and details change every time.']]"),
'maths-y3':dict(title='Maths: Year 3',key='maths_y3_v1',js='maths challenge explain tables speed',mods='MATHS',show=show,other=['english-y3.html','English'],
  groups="[[function(m){return m.isNew},'New topics',''],[function(m){return !m.isNew},'You know it. Now in English','']]")}
REC=''.join(sorted(x[:-4] for x in os.listdir('../year3-audio') if x.endswith('.m4a'))) if os.path.isdir('../year3-audio') else ''
for f,p in P.items():
    rec=REC if f in RECORDED else ''
    page='var PAGE={title:%s,key:%s,version:%s,format:1,news:%s,maths:%s,recorded:%s,other:%s,groups:%s};\n'%(json.dumps(p['title']),json.dumps(p['key']),json.dumps(VERSION),json.dumps(NEWS[f],ensure_ascii=False),'true' if f=='maths-y3' else 'false','true' if rec else 'false',json.dumps(p['other']),p['groups'])
    html=f'''<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{p['title']}</title>
{fonts}
<style>{css}
{R('year3.css')}</style>
</head><body>
<div id="app"></div>
<script>
{page}var AUDIO="{rec}";
{R('engine.js')}{''.join(R(x+'.js') for x in p['js'].split())}var MODS={p['mods']};
render();
{p['show']}</script>
</body></html>
'''
    open(f'../{f}.html','w',encoding='utf-8').write(html);print(f,len(html))
