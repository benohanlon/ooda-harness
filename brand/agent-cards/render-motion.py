"""Render the approved live-text card fronts as a sliding collection.

This is native motion layout of existing assets, not regenerated card artwork.
"""
from pathlib import Path
import json,math,io,hashlib
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import pypdfium2 as pdfium

ROOT=Path(__file__).resolve().parent
CARDS=ROOT
OUT=ROOT/'motion-render';OUT.mkdir(parents=True,exist_ok=True)
ORDER=[('harry','HARRY','Client-led recruiter'),('blake','BLAKE','Business development'),('baldwin','BALDWIN','Chief of staff'),('bateson','BATESON','Research lead'),('odysseus','ODYSSEUS','Harness engineering'),('faceless-man','FACELESS MAN','Client account lead')]
pdfmetrics.registerFont(TTFont('display','C:/Windows/Fonts/georgiab.ttf'))
pdfmetrics.registerFont(TTFont('label','C:/Windows/Fonts/arial.ttf'))
W,H=1100,680
HOLD=3000;STEPS=8;STEP_MS=70
sources={name:ImageReader(str(CARDS/(name+'-front.png'))) for name,_,_ in ORDER}
specs=[]
for i in range(6):
    specs.append((float(i),i,HOLD))
    for step in range(1,STEPS+1):
        t=step/(STEPS+1);eased=t*t*(3-2*t)
        specs.append((i+eased,i,STEP_MS))

def draw(position,selected):
    buffer=io.BytesIO();c=canvas.Canvas(buffer,pagesize=(W,H),pageCompression=1)
    c.setFillColor('#032120');c.rect(0,0,W,H,fill=1,stroke=0)
    offsets=[]
    for i,(name,_,_) in enumerate(ORDER):
        offset=(i-position+3)%6-3
        offsets.append((abs(offset),offset,name))
    for _,offset,name in sorted(offsets,reverse=True):
        if abs(offset)>2.3:continue
        scale=max(.55,1-.19*abs(offset));cw=345*scale;ch=cw*1.4
        centre=W/2+offset*303;top=32+(1-scale)*160
        c.saveState();c.translate(centre,H-top-ch/2);c.rotate(-offset*5)
        c.setFillColorRGB(0,0,0,alpha=.28);c.roundRect(-cw/2+5,-ch/2-7,cw,ch,13,fill=1,stroke=0)
        c.setFillAlpha(1)
        c.drawImage(sources[name],-cw/2,-ch/2,cw,ch,mask='auto')
        c.restoreState()
    # Deliberately readable orientation labels, rather than scaled webpage paragraphs.
    nearest=int(math.floor(position+.5))%6
    name,title,role=ORDER[nearest]
    distance=abs(position-round(position));alpha=max(.05,1-distance*2.2)
    c.saveState();c.setFillColorRGB(.949,.925,.867,alpha=alpha)
    c.setFont('display',49);c.drawCentredString(W/2,102,title)
    c.setFont('label',40);c.setFillColorRGB(.714,.875,.780,alpha=alpha);c.drawCentredString(W/2,49,role)
    c.restoreState();c.showPage();c.save();buffer.seek(0)
    doc=pdfium.PdfDocument(buffer);im=doc[0].render(scale=1).to_pil().convert('RGB');doc.close()
    return im

frames=[];durations=[]
for n,(position,selected,duration) in enumerate(specs):
    im=draw(position,selected)
    frames.append(im);durations.append(duration)
    if position.is_integer():
        im.save(OUT/(ORDER[int(position)][0]+'-gallery-hold.png'))
        mobile=im.resize((333,round(H*333/W)),Image.Resampling.LANCZOS);mobile.save(OUT/(ORDER[int(position)][0]+'-gallery-mobile.png'))
    if n==4:im.save(OUT/'gallery-transition.png')
# One palette sampled across all six settled cards avoids per-frame palette flicker.
sample=Image.new('RGB',(6*180,112),'#032120')
for i in range(6):sample.paste(frames[i*(STEPS+1)].resize((180,112),Image.Resampling.LANCZOS),(i*180,0))
palette=sample.quantize(colors=96,method=Image.Quantize.FASTOCTREE)
encoded=[im.resize((900,556),Image.Resampling.LANCZOS).quantize(palette=palette,dither=Image.Dither.NONE) for im in frames]
encoded[0].save(OUT/'profile-packs-sliding-december-v2.gif',save_all=True,append_images=encoded[1:],duration=durations,loop=0,optimize=True,disposal=2)
im=Image.open(OUT/'profile-packs-sliding-december-v2.gif');actual=[]
for n in range(im.n_frames):im.seek(n);actual.append(im.info.get('duration',0))
manifest={'dimensions':list(im.size),'master_dimensions':[W,H],'frames':im.n_frames,'duration_ms':sum(actual),'hold_ms':HOLD,'transition_ms':STEPS*STEP_MS,'order':[n for n,_,_ in ORDER],'first_frame':'Harry, with other role choices visible','source_pngs':{name:hashlib.sha256((CARDS/(name+'-front.png')).read_bytes()).hexdigest() for name,_,_ in ORDER},'file_bytes':(OUT/'profile-packs-sliding-december-v2.gif').stat().st_size,'status':'Rendered; motion and actual Substack preview review pending'}
(OUT/'gallery-manifest.json').write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest))
