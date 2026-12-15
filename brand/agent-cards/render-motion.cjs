const fs = require('fs'), sharp = require('sharp'), fonts = require('./dial-glyphs.json');
const path = require('node:path');
const root = __dirname + path.sep;
const out = path.resolve(process.argv[2] || 'motion-render');
fs.mkdirSync(out,{recursive:true});
const file = name=>path.join(out,name);
const sha256 = data=>require('node:crypto').createHash('sha256').update(data).digest('hex');
const roles=[
 ['harry','Recruitment','Find work before it’s advertised'],
 ['blake','Business development','Find clients and funding'],
 ['baldwin','Chief of staff','Decide what needs your attention'],
 ['bateson','Research','Understand how people decide'],
 ['odysseus','Harness engineering','Turn recurring work into tools'],
 ['faceless-man','Client accounts','Keep client work on track']
];
const W=840,H=624,S=2,w=W*S,h=H*S;
const wrap=n=>(n%6+6)%6;
const texture=async (s,W,H)=>sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+W*S+'" height="'+H*S+'" viewBox="0 0 '+W+' '+H+'">'+s+'</svg>')).ensureAlpha().raw().toBuffer();
function type(t,cx,base,size,fill,space=0){
 const f=fonts['Anton-Regular'];
 const chars = [...t.replaceAll('’',"'")].map(c=>f[c.charCodeAt(0)]);
 const scale=size/42;
 let left=cx-(chars.reduce((s,g)=>s+g.width*scale+space,0)-space)/2;
 return chars.map(g=>{const x=left;left+=g.width*scale+space;
 return !g.path?'':'<path fill="'+fill+'" transform="translate('+x+' '+base+') scale('+scale+')" d="'+g.path+'"/>'}).join('');
}
const blend=(buf,to,tex,from,light=1,opacity=1)=>{
 const a=tex[from+3]*opacity/255;
 if(!a)return;
 for(let i=0;i<3;i++)buf[to+i]=Math.min(255,buf[to+i]*(1-a)+tex[from+i]*light*a+.5);
}
const bg=Buffer.alloc(w*h*3);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const f=Math.exp(-(((x/w-.5)*3)**2+((y/h-.42)*3)**2));
 const i=(y*w+x)*3;
 bg[i]=10+23*f;bg[i+1]=15+41*f;bg[i+2]=38+63*f;
}
const cards=[],labels=[],titles=[];
async function init(){
 for(const [id,label,title] of roles){
  cards.push(await sharp(root+id+'-front.png').resize(580,812).ensureAlpha().raw().toBuffer());
  titles.push(await texture(type(title,420,54,42,'#90e4ef'),840,64));
  labels.push(await texture(type(label.toUpperCase(),183,34,28,'#ffdfaa',1.3),366,42));
 }
}
// Project each card onto a tangent plane. Invert the projection per column.
function faces(buf,pos){
 const angle=.52, R=565, D=835, half=141;
 for(let i=Math.floor(pos)-2;i<=Math.ceil(pos)+2;i++){
  const theta=(i-pos)*angle, sn=Math.sin(theta),cs=Math.cos(theta);
  if(Math.abs(theta)>1.27)continue;
  const px=u=>420+(sn*R+cs*u)*D/(D+R*(1-cs)+u*sn);
  const lo=Math.max(0,Math.ceil(px(-half)*S)),hi=Math.min(w,Math.ceil(px(half)*S));
  const tex=cards[wrap(i)];
  for(let x=lo;x<hi;x++){
   const dx=x/S-420;
   const u=(dx*(D+R*(1-cs))-D*sn*R)/(D*cs-dx*sn);
   if(Math.abs(u)>half)continue;
   const depth=D/(D+R*(1-cs)+sn*u);
   const height=half*1.4*depth;
   const tx=Math.min(579,Math.floor((u+half)*290/half));
   const first=Math.ceil((267-height)*S),end=Math.floor((267+height)*S);
   const light=1-.33*Math.min(1,Math.abs(theta))-.10*Math.abs(dx)/420;
   for(let y=first;y<end;y++){
    const ty=Math.floor(((y/S-267)/height+1)*406);
    blend(buf,(y*w+x)*3,tex,(ty*580+tx)*4,light);
   }
  }
 }
}
// Use the same fractional role index for the barrel, engraved labels and knurling.
function ring(buf,pos){
 const radius=393, step=.84, ribCount=30;
 for(let x=0;x<w;x++){
  const dx=x/S-420;
  if(Math.abs(dx)>=radius)continue;
  const a=Math.asin(dx/radius), mark=a/step+pos, m=Math.round(mark), delta=mark-m;
  const rib=(mark*ribCount%1+1)%1,light=.13+.87*Math.pow(Math.cos(a),1.85);
  const spec=.62+.38*Math.cos(6*a+.86), edge=Math.min(1,(radius-Math.abs(dx))/12);
  const cover=labels[wrap(m)],tx=Math.floor((183+delta*step*radius*1.02)*S);
  for(let y=490*S;y<610*S;y++){
   const v=y/S-490;
   if((v<9||v>111)&&edge<.98 && (1-edge)**2+((v<9?9-v:v-111)/9)**2>1)continue;
   let q=0;
   if(v<3)q=v<1?92:40;
   else if(v<68)q=14+v*.45+spec*10;
   else if(v<71)q=v<69?122:6;
   else if(v<115){
    q=(rib<.32?6:rib<.45?184:rib<.59?107:rib<.79?58:29)*(.95+.27*spec)*(1-.56*(v-71)/44);
    if(v<73)q*=1.35;
   }else q=v<117?6:v<119?66:24;
   const i=(y*w+x)*3;
   q*=light;
   buf[i]=Math.min(255,3+.78*q);buf[i+1]=Math.min(255,6+.94*q);buf[i+2]=Math.min(255,12+1.21*q);
   if(v>=7&&v<49&&tx>=0&&tx<366*S)blend(buf,i,cover,((v-7)*S*366*S+tx)*4,Math.min(1,light*1.12)*Math.min(1,edge*1.1));
   if(v>=48&&v<67){
    const k=Math.round(delta*20),dist=Math.abs(delta*20-k);
    const major=k===0, len=major?18:k%5===0?13:7;
    if(v>=67-len&&dist<(major?.085:.043)){
     const color=major?[255,152,64]:[169,196,226];
     for(let c=0;c<3;c++)buf[i+c]=color[c]*light;
    }
   }
  }
 }
 for(let y=0;y<12*S;y++)for(let x=-12*S+y;x<=12*S-y;x++){
   const i=(((486*S+y)*w)+420*S+x)*3;
   buf[i]=255;buf[i+1]=152;buf[i+2]=70;
 }
}
async function render(pos){
 const buf=Buffer.from(bg),nearest=Math.round(pos),delta=pos-nearest;
 faces(buf,pos);ring(buf,pos);
 const title=titles[wrap(nearest)],alpha=1-Math.abs(delta)**2*4;
 for(let i=0;i<w*64*S;i++)blend(buf,i*3,title,i*4,1,alpha);
 return sharp(buf,{raw:{width:w,height:h,channels:3}}).resize(W,H).raw().toBuffer();
}
(async()=>{
 await init();
 const frames=[],delay=[],stops=[],steps=8;
 for(let i=0;i<6;i++){
  const frame=await render(i);
  frames.push(frame);delay.push(2500);stops.push(frame);
  if(i===0)await sharp(frame,{raw:{width:W,height:H,channels:3}}).png().toFile(file('first.png'));
  if(process.argv.includes('--proof'))continue;
  for(let j=1;j<=steps;j++){
   const t=j/(steps+1);
   frames.push(await render(i+.5-.5*Math.cos(Math.PI*t))); delay.push(70)
  }
 }
 const raw={width:W,height:H,channels:3};
 await sharp({create:{width:W*2,height:H*3,channels:3,background:'#0b1029'}}).composite(stops.map((input,i)=>({input,raw,left:i%2*W,top:Math.floor(i/2)*H}))).png().toFile(file('holds.png'));
 await sharp(file('holds.png')).resize(840).png().toFile(file('phone-proof.png'));
 if(process.argv.includes('--proof'))return;
 const scaled=[];
 for(const data of frames)scaled.push(await sharp(data,{raw}).resize(735,546).raw().toBuffer());
 const info=await sharp(Buffer.concat(scaled),{raw:{width:735,height:546*frames.length,channels:3,pageHeight:546}}).gif({delay,loop:0,effort:6,dither:.1,interFrameMaxError:7}).toFile(file('profile-packs.gif'));
 const meta=await sharp(file('profile-packs.gif'),{animated:true}).metadata();
 const manifest = {
  dimensions:[meta.width,meta.pageHeight],master_dimensions:[W,H],frames:meta.pages,
  duration_ms:meta.delay.reduce((a,b)=>a+b),hold_ms:delay[0],transition_ms:delay[1]*steps,
  order:roles.map(r=>r[0]),functions:roles.map(r=>r[1]),
  source_pngs:Object.fromEntries(roles.map(([id])=>[id,sha256(fs.readFileSync(root+id+'-front.png'))])),
  file_bytes:info.size,sha256:sha256(fs.readFileSync(file('profile-packs.gif')))
 };
 fs.writeFileSync(file('motion-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(info.size,meta.pages,meta.delay.reduce((a,b)=>a+b,0),meta.loop)
})().catch(e=>{console.error(e);process.exitCode=1});
