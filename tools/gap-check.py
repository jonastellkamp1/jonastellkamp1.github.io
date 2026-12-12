import asyncio
from playwright.async_api import async_playwright
async def run():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for w in (1512,1920,1100,1024,900,768,600):
      pg=await b.new_page(viewport={'width':w,'height':900}); await pg.goto("http://localhost:8790/"); await pg.wait_for_timeout(700)
      r=await pg.evaluate("""(()=>{const g=document.getElementById('grid');[...g.children].forEach(c=>{c.style.transform='none';c.style.transition='none'});const cs=getComputedStyle(g);const cw=cs.gridTemplateColumns.split(' ').map(parseFloat),gap=parseFloat(cs.columnGap);const gr=g.getBoundingClientRect();
       const f=[...g.children].map(c=>c.getBoundingClientRect());let holes=[];const step=20;
       for(let y=gr.top+5;y<gr.bottom-5;y+=step){for(let x=gr.left+5;x<gr.right-5;x+=step){if(!f.some(r=>x>=r.left-gap&&x<=r.right+gap&&y>=r.top-gap&&y<=r.bottom+gap))holes.push([Math.round(x-gr.left),Math.round(y-gr.top)])}}
       return [cw.length,holes.length,holes.slice(0,4),Math.round(gr.height),cs.overflowX]})()""")
      print(w,r)
    await b.close()
asyncio.run(run())
