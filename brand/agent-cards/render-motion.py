"""Native layout of current PNG fronts; cached Pillow layers avoid repeated PDF encoding."""
from pathlib import Path
import json,math,hashlib
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'motion-render';OUT.mkdir(exist_ok=True)
ORDER=[('harry','HARRY','Client-led recruiter'),('blake','BLAKE','Business development'),('baldwin','BALDWIN','Chief of staff'),('bateson','BATESON','Research lead'),('odysseus','ODYSSEUS','Harness engineering'),('faceless-man','FACELESS MAN','Client account lead')]
W,H=1100,680;HOLD=3000;STEPS=8;STEP_MS=70
sources={n:Image.open(ROOT/(n+'-front.png')).convert('RGBA') for n,_,_ in ORDER}
fonts=[ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf',49),ImageFont.truetype('C:/Windows/Fonts/arial.ttf',40)]
specs=[]
for i in range(6):
    specs.append((float(i),HOLD))
    for step in range(1,STEPS+1):
        t=step/(STEPS+1);specs.append((i+t*t*(3-2*t),STEP_MS))
def draw(position):
    im=Image.new('RGBA',(W,H),'#032120')
    offsets=sorted([(abs((i-position+3)%6-3),(i-position+3)%6-3,n) for i,(n,_,_) in enumerate(ORDER)],reverse=True)
    for _,offset,n in offsets:
        if abs(offset)>2.3:continue
        scale=max(.55,1-.19*abs(offset));cw=345*scale;ch=cw*1.4
        centre=W/2+offset*303;top=32+(1-scale)*160
        card=sources[n].resize((round(cw),round(ch)),Image.Resampling.LANCZOS).rotate(-offset*5,Image.Resampling.BICUBIC,expand=True)
        im.alpha_composite(card,(round(centre-card.width/2),round(top+ch/2-card.height/2)))
    nearest=int(math.floor(position+.5))%6;_,title,role=ORDER[nearest]
    alpha=round(255*max(.05,1-abs(position-round(position))*2.2))
    text=Image.new('RGBA',(W,H));d=ImageDraw.Draw(text)
    d.text((W/2,H-102),title,font=fonts[0],fill=(242,236,221,alpha),anchor='ms')
    d.text((W/2,H-49),role,font=fonts[1],fill=(182,223,199,alpha),anchor='ms')
    im=Image.alpha_composite(im,text).convert('RGB')
    return im
frames=[];durations=[]
for index,(pos,ms) in enumerate(specs):
    im=draw(pos);frames.append(im.resize((900,556),Image.Resampling.LANCZOS));durations.append(ms)
    if pos.is_integer():
        name=ORDER[int(pos)][0];im.save(OUT/(name+'-gallery-hold.png'));im.resize((333,206),Image.Resampling.LANCZOS).save(OUT/(name+'-gallery-mobile.png'))
    if index==4:im.save(OUT/'gallery-transition.png')
sample=Image.new('RGB',(1080,112))
for i in range(6):sample.paste(frames[i*9].resize((180,112)),(i*180,0))
palette=sample.quantize(colors=256,method=Image.Quantize.MEDIANCUT)
encoded=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in frames]
target=OUT/'profile-packs-sliding-december-v3-painted.gif'
encoded[0].save(target,save_all=True,append_images=encoded[1:],duration=durations,loop=0,optimize=True,disposal=2)
gif=Image.open(target);actual=[]
for i in range(gif.n_frames):gif.seek(i);actual.append(gif.info.get('duration',0))
manifest={'dimensions':list(gif.size),'master_dimensions':[W,H],'frames':gif.n_frames,'duration_ms':sum(actual),'hold_ms':HOLD,'transition_ms':STEPS*STEP_MS,'order':[r[0] for r in ORDER],'first_frame':'Harry, with other role choices visible','source_pngs':{n:hashlib.sha256((ROOT/(n+'-front.png')).read_bytes()).hexdigest() for n,_,_ in ORDER},'file_bytes':target.stat().st_size,'status':'Encoded frames, six holds, transition and restart samples reviewed; native Substack and cross-email-client playback not reverified for this edition.'}
(OUT/'gallery-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps(manifest))
