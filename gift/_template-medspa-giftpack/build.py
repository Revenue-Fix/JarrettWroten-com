#!/usr/bin/env python3
"""Build one med spa Speed To Lead Gift Pack page from the master template.
Usage: python3 gift/_template-medspa-giftpack/build.py gift/_template-medspa-giftpack/shops/<slug>.json [--out DIR]
Writes gift/<slug>/index.html plus the shared assets. See README.md."""
import json, os, re, shutil, sys
HERE=os.path.dirname(os.path.abspath(__file__))
def esc(v): return v.replace('&','&amp;') if False else v
def render(cfg):
    t=open(os.path.join(HERE,'template.html'),encoding='utf-8').read()
    L=cfg['locations']; n=len(L)
    if not 1<=n<=3: sys.exit('locations: 1 to 3 supported')
    qw=open(os.path.join(HERE,'shops',cfg['slug']+'.quickwin.html'),encoding='utf-8').read()
    btn=''.join('<button type="button" class="bl-b" data-i="%d" aria-pressed="%s"><span class="bl-bn">%s</span><span class="bl-bp">%s</span></button>'%(i,'true' if i==0 else 'false',l['name'],l['phone']) for i,l in enumerate(L))
    jl=json.dumps([[l['name'],l['phone']] for l in L],ensure_ascii=False); ja=json.dumps([l['addr'] for l in L],ensure_ascii=False)
    if n<3: t=re.sub(r'<li>(?:(?!</li>).)*\{\{L2_NAME\}\}.*?</li>','',t,flags=re.S)
    if n<2:
        t=re.sub(r'<li>(?:(?!</li>).)*\{\{L1_NAME\}\}.*?</li>','',t,flags=re.S)
        t=re.sub(r'<div class="bl-sw".*?\{\{SWITCHER_BUTTONS\}\}</div>','',t,flags=re.S)
    tok={'QUICKWIN':qw,'HERO_SUB':cfg['hero_sub'],'SWITCHER_BUTTONS':'<div class="bl-row">'+btn+'</div>','JS_L':jl,'JS_A':ja,
         'HOURS':cfg['hours'],'SERVICES':cfg['services'],'DOMAIN':cfg['domain'],'SLUG':cfg['slug'],'SHOP':cfg['shop'],'SHOP_SHORT':cfg['shop_short']}
    for i,l in enumerate(L):
        tok['L%d_NAME'%i]=l['name']; tok['L%d_PHONE'%i]=l['phone']; tok['L%d_ADDR'%i]=l['addr']
    out=re.sub(r'\{\{([A-Z0-9_]+)\}\}',lambda m: tok[m.group(1)],t)
    if '{{' in out: sys.exit('unfilled token')
    return out
def main():
    a=sys.argv[1:]; cfg=json.load(open(a[0],encoding='utf-8'))
    out=a[a.index('--out')+1] if '--out' in a else os.path.join(HERE,'..',cfg['slug'])
    os.makedirs(out,exist_ok=True)
    src=os.path.join(HERE,'assets')
    for f in os.listdir(src):
        p=os.path.join(src,f); d=os.path.join(out,f)
        if os.path.isdir(p): shutil.copytree(p,d,dirs_exist_ok=True)
        else: shutil.copy2(p,d)
    open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(render(cfg))
    print('built',os.path.normpath(out))
if __name__=='__main__': main()
