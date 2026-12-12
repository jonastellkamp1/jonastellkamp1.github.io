import random, re, json, sys
# name: (color, type)  color: red, orange, blue, teal, green, bw, neutral ; type: stage(totale/Bühne), perf(Künstler), close, crowd, loc
M={
"01-summer-breeze":("blue","stage"),"02-flammen-silhouette":("orange","perf"),"03-rock-am-ring-himmel":("orange","stage"),
"04-konfetti-halle":("neutral","crowd"),"05-flammenwerfer":("red","perf"),"06-sprung":("bw","perf"),"08-lichtermeer":("bw","crowd"),
"09-flammen-buehne":("orange","stage"),"10-kreuz":("red","perf"),"11-drums-kopfueber":("teal","perf"),"12-luftschlangen":("neutral","crowd"),
"14-konfetti-crowdsurferin":("blue","crowd"),"15-utopia-pyro":("orange","stage"),"17-goldener-anzug":("orange","perf"),"18-messer":("red","perf"),
"19-thrown-silhouette":("teal","perf"),"20-dead":("blue","perf"),"21-behemoth-sw":("bw","perf"),"22-flammen-drums":("orange","stage"),
"23-dornenkrone":("bw","perf"),"24-summer-breeze-pyro":("orange","stage"),"25-moshpit":("bw","crowd"),"26-band-am-boden":("neutral","crowd"),
"27-halle-totale":("orange","loc"),"28-halle-balkon":("red","loc"),"29-fan-zunge":("red","crowd"),"30-erste-reihe":("bw","crowd"),
"31-roter-saenger":("red","close"),"32-co2-kanone":("blue","stage"),"33-strudel":("bw","crowd"),"34-crowdsurferin-kuss":("bw","crowd"),
"35-maske-gruen":("green","close"),"36-saenger-im-publikum":("bw","crowd"),"37-saenger-crowdsurfing":("bw","crowd"),
"38-rot-pommesgabel":("red","close"),"39-rot-gebeugt":("red","close"),"40-gitarre-hoch":("teal","close"),"41-wasserdusche":("blue","close"),
"42-arena-von-der-buehne":("blue","loc"),"43-rar-feuerwerk-gruen":("green","stage"),"44-fans-schreien":("neutral","crowd"),"45-headbang-gitter":("bw","crowd"),"46-federmaske-blau":("blue","close"),"47-maske-und-saenger":("bw","perf"),"48-saenger-cap":("bw","close"),"49-saenger-ueber-crowd":("bw","crowd"),"50-high-five-gitter":("bw","crowd"),"52-dj-tuerkis":("teal","perf"),"53-saengerin-rar":("teal","close"),"54-konfetti-rot":("red","close"),"91-saengerin-wind-sw":("bw","close"),"92-drummer-flammen-summer-breeze":("orange","stage"),"89-band-sw":("bw","perf"),"90-flammen-steg":("orange","perf"),"82-locken-sw":("bw","close"),"83-saengerin-blau":("blue","perf"),"84-rollstuhl-summer-breeze":("neutral","crowd"),"86-architects-flammen":("orange","stage"),"87-behemoth-gitarre-sw":("bw","perf"),"88-scowl-edit":("blue","close"),"76-folie":("blue","close"),"77-arena-rot":("red","loc"),"78-pickelhaube-schnee":("teal","close"),"80-drummer-blau":("blue","perf"),"81-fan-skull-makeup":("bw","crowd"),"73-blur-sw":("bw","close"),"74-kontorsion-sw":("bw","perf"),"75-co2-blau":("blue","perf"),"66-rote-haare-gitarre":("red","perf"),"67-mandala-sw":("bw","perf"),"68-goth-tanz":("blue","crowd"),"69-today-tomorrow-forever":("teal","loc"),"55-gasmaske":("teal","close"),"56-maske-gold":("red","close"),"58-tanzende-fan":("neutral","crowd"),"59-regenbogen-fan":("blue","crowd"),"61-orbit-stage-kreis":("blue","crowd"),"62-sprung-ilove":("red","perf"),"63-funkenkanone":("blue","close"),}
SZ={"":(1,1),"w":(2,1),"t":(1,2),"b":(2,2),"bt":(2,4)}
c=open(sys.argv[1]).read()
items=re.findall(r'\{ src: "media/events/([^"]+)\.jpg"[^\n]*?\}',c)
forms={n:(re.search(r'form: "(\w+)"',l).group(1) if 'form:' in l else "") for n,l in re.findall(r'\{ src: "media/events/([^"]+)\.jpg"([^\n]*?)\}',c)}
assert set(items)==set(M), set(items)^set(M)
LAYOUTS={4:{"":(1,1),"w":(2,1),"t":(1,2),"b":(2,2),"bt":(2,4)},
 3:{"":(1,1),"w":(2,1),"t":(1,2),"b":(2,2),"bt":(2,4)},
 2:{"":(1,1),"w":(1,1),"t":(1,2),"b":(2,2),"bt":(1,3)}}
def place(order,cols=5):
  sz=LAYOUTS[cols]; occ={}; pos={}
  for n in order:
    w,h=sz[forms[n]]; r=0
    while True:
      done=False
      for col in range(0,cols-w+1):
        if all((r+dr,col+dc) not in occ for dr in range(h) for dc in range(w)):
          for dr in range(h):
            for dc in range(w): occ[(r+dr,col+dc)]=n
          pos[n]=(r,col); done=True; break
      if done: break
      r+=1
  return occ,pos
def holes(occ,cols):
  rows=max(r for r,_ in occ)+1
  return rows*cols-len(occ)
def score(order):
  occ,pos=place(order,4)
  s=1000*holes(occ,4)+300*holes(place(order,3)[0],3)+100*holes(place(order,2)[0],2)
  seen=set()
  for (r,col),n in occ.items():
    for d in [(0,1),(1,0)]:
      m=occ.get((r+d[0],col+d[1]))
      if m and m!=n and (n,m) not in seen:
        seen.add((n,m)); seen.add((m,n))
        if M[n][0]==M[m][0]: s+=3
        if M[n][1]==M[m][1]: s+=2
  for a_,b_ in zip(order,order[1:]):
    if M[a_][0]==M[b_][0]: s+=2
    if M[a_][1]==M[b_][1]: s+=1
  return s
best=None
import os
_TOP=os.path.join(os.path.dirname(os.path.abspath(__file__)),'top.json')
FIX=json.load(open(_TOP)) if os.path.exists(_TOP) else ['01-summer-breeze']
random.seed(7)
for restart in range(10):
  o=FIX+random.sample([x for x in items if x not in FIX],len(items)-len(FIX))
  cur=score(o); T=5.0
  for it in range(2500):
    i,j=random.sample(range(len(FIX),len(o)),2); o[i],o[j]=o[j],o[i]
    ns=score(o)
    if ns<=cur or random.random()<pow(2.718,(cur-ns)/T): cur=ns
    else: o[i],o[j]=o[j],o[i]
    T=max(0.05,T*0.999)
  if best is None or cur<best[0]: best=(cur,o[:])
print(best[0]); print(json.dumps(best[1]))
