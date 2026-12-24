import sys,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=''.join(open(f+'.js').read() for f in ['1cast','2world','3acts','4lose','5ui']);css=open('show.css').read()
F='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600&family=Chakra+Petch:wght@600&family=Gochi+Hand&family=Mali:wght@600&family=MedievalSharp&display=swap">\n'
for f in ['app-en','geometry-en']:
    p=f'../{f}.html';s=open(p).read()
    s=re.sub(r'(?:/\* Buddies \*/|\.buddy\{display:flex).*?</style>',lambda m:css+'</style>',s,count=1,flags=re.S)
    a=s.index('/* ---------- Themes with our own characters');b=s.rindex('</script>');s=s[:a]+js+s[b:]
    if 'family=Gochi' not in s and 'Gochi+Hand' not in s: s=s.replace('<link rel="stylesheet" href="https://fonts.googleapis',F+'<link rel="stylesheet" href="https://fonts.googleapis',1)
    s=s.replace("var VERSION='v.241226.14'","var VERSION='v.241226.15'");assert 'v.241226.15' in s
    open(p,'w').write(s);print(f,len(s))
