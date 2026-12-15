const fs = require('fs'), sharp = require('sharp'), fonts = require('./dial-glyphs.json');
const path = require('node:path');
const frontFile=id=>path.join(__dirname,id+'-front.png');
const out = path.resolve(process.argv[2] || 'motion-render');
fs.mkdirSync(out,{recursive:true});
const file = name=>path.join(out,name);
const sha256 = data=>require('node:crypto').createHash('sha256').update(data).digest('hex');
const roles=[
 ['harry','Recruitment'],
 ['blake','Business development'],
 ['baldwin','Chief of staff'],
 ['bateson','Research'],
 ['odysseus','Harness engineering'],
 ['faceless-man','Client accounts']
];
const W=840,H=732,S=2,w=W*S,h=H*S;
const wrap=n=>(n%6+6)%6;
const texture=async (s,W,H)=>sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+W*S+'" height="'+H*S+'" viewBox="0 0 '+W+' '+H+'">'+s+'</svg>')).ensureAlpha().raw().toBuffer();
function type(t,cx,base,size,fill,space=0,font='Anton-Regular'){
 const f=fonts[font];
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
const cards=[],heads=[];
const labels=require('./carousel.json');
const {createCanvas, GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.registerFromPath(path.join(__dirname,'Anton-Regular.ttf'),'Anton');
async function init(){
 for(const [id] of roles){
  const can=createCanvas(w,52*S), ctx=can.getContext('2d');
  ctx.font='64px Anton';ctx.textAlign='center';ctx.fillStyle='#8bdfea';ctx.fillText(labels[cards.length][0],w/2,79);
  heads.push(ctx.getImageData(0,0,w,52*S).data);
  cards.push(await sharp(frontFile(id)).resize(1260,1764).ensureAlpha().raw().toBuffer());
 }
}
// Project each card onto a tangent plane. Invert the projection per column.
function faces(buf,pos){
 const angle=.733, R=589, D=850, half=210;
 for(let i=Math.floor(pos)-2;i<=Math.ceil(pos)+2;i++){
  const theta=(i-pos)*angle, sn=Math.sin(theta),cs=Math.cos(theta);
  if(cs<=R/(D+R))continue;
  const px=u=>420+(sn*R+cs*u)*D/(D+R*(1-cs)+u*sn);
  const lo=Math.max(0,Math.ceil(px(-half)*S)),hi=Math.min(w,Math.ceil(px(half)*S));
  const tex=cards[wrap(i)];
  for(let x=lo;x<hi;x++){
   const dx=(x+.5)/S-420;
   const u=(dx*(D+R*(1-cs))-D*sn*R)/(D*cs-dx*sn);
   if(Math.abs(u)>half)continue;
   const depth=D/(D+R*(1-cs)+sn*u);
   const height=half*1.4*depth;
   const tx=Math.min(1259,Math.floor((u+half)*630/half));
   const first=Math.ceil((352-height)*S),end=Math.floor((352+height)*S);
   const light=1-.30*Math.min(1,Math.abs(theta));
   for(let y=first;y<end;y++){
    const ty=Math.floor((((y+.5)/S-352)/height+1)*882);
    blend(buf,(y*w+x)*3,tex,(ty*1260+tx)*4,light);
   }
  }
 }
}
// Use the same projected 01–06 scale, grip and fixed index as the website.
async function ring(buf,pos){
 const r=256, step=Math.PI/roles.length, x=m=>r+r*Math.sin((m-pos)*step);
 const gradient=(name,vertical,stops)=>'<linearGradient id="'+name+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+stops.map(([offset,color,alpha=1])=>
  '<stop offset="'+offset+'" stop-color="#'+color+'" stop-opacity="'+alpha+'"/>').join('')+'</linearGradient>';
 const metal=gradient('metal',true,[[0,'8192b5'],[.03,'1b2542'],[.12,'070c1c'],[.48,'26334e'],[.49,'7685a1'],[.51,'040817'],[.54,'10182b'],[.57,'526484'],[.94,'141e34'],[.96,'070c19'],[1,'64769b']]);
 const shade=gradient('shade',false,[[0,'02040a',.99],[.12,'030618',.47],[.35,'a5d9ff',.07],[.65,'031026',0],[.88,'030618',.47],[1,'02040a',.99]]);
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const shell='<rect width="512" height="72" rx="8" ry="16"';
 let svg='<defs>'+metal+shade+'<clipPath id="edge">'+shell+'/></clipPath></defs><g transform="translate(189.6 664) scale(.9 .79)" clip-path="url(#edge)">'+shell+' fill="url(#metal)"/>';
 const start=Math.ceil((pos-3)*10);
 for(let i=start;i<start+60;i++){
  const m=i/10, major=i%10===0, len=major?5:i%5===0?4:2;
  svg+=rect(Math.round(x(m)),35-len,major?2:1,len,major?'#ecf6ff':'#9eacc4');
  if(!major)continue;
  const fill=m===Math.round(pos)?'#ffab5d':'#ecf6ff';
  const text=String(wrap(m)+1).padStart(2,'0');
  svg+=`<g transform="translate(${x(m)} 28) scale(${Math.cos((m-pos)*step)} 1.15)" stroke="${fill}" stroke-width="2.3">${type(text,0,0,23,fill,0,'IBMPlexMono-Regular')}</g>`;
 }
 const ribs=Math.round(r*step/8);
 for(let i=Math.ceil((pos-3)*ribs);i<(pos+3)*ribs;i++){
  const left=x(i/ribs),width=x((i+1)/ribs)-left;
  if(width<=0)continue;
  svg+=rect(left,39,width*.42,29,'#040715')+rect(left+width*.42,40,width*.13,27,'#a0b6d5')+rect(left+width*.8,40,width*.2,28,'#10172d');
 }
 svg+=shell+' fill="url(#shade)"/><path d="M250 0h12l-6 6z" fill="#ff9847"/></g>';
 const dial=await texture(svg,W,H);
 for(let i=w*663*S;i<w*723*S;i++)blend(buf,i*3,dial,i*4);
}
async function render(pos){
 const buf=Buffer.from(bg);
 faces(buf,pos);await ring(buf,pos);
 const heading=heads[wrap(Math.round(pos))],opacity=Math.pow(Math.cos(Math.PI*pos),2);
 for(let i=0;i<w*52*S;i++)blend(buf,i*3,heading,i*4,1,opacity);
 return sharp(buf,{raw:{width:w,height:h,channels:3}}).resize(W,H).sharpen({sigma:.6,m1:.6,m2:1}).raw().toBuffer();
}
(async()=>{
 await init();
 const frames=[],delay=[],stops=[],steps=5;
 for(let i=0;i<6;i++){
  const frame=await render(i);
  frames.push(frame);delay.push(3500);stops.push(frame);
  if(i===0)await sharp(frame,{raw:{width:W,height:H,channels:3}}).png().toFile(file('first.png'));
  if(process.argv.includes('--proof'))continue;
  for(let j=1;j<=steps;j++){
   const t=j/(steps+1);
   frames.push(await render(i+.5-.5*Math.cos(Math.PI*t))); delay.push(90)
  }
 }
 const raw={width:W,height:H,channels:3};
 await sharp({create:{width:W*2,height:H*3,channels:3,background:'#0b1029'}}).composite(stops.map((input,i)=>({input,raw,left:i%2*W,top:Math.floor(i/2)*H}))).png().toFile(file('holds.png'));
 await sharp(file('holds.png')).resize(840).png().toFile(file('phone-proof.png'));
 if(process.argv.includes('--proof'))return;
 const info=await sharp(Buffer.concat(frames),{raw:{width:W,height:H*frames.length,channels:3,pageHeight:H}}).gif({delay,loop:0,effort:6,dither:.10,interFrameMaxError:7}).toFile(file('profile-packs.gif'));
 const meta=await sharp(file('profile-packs.gif'),{animated:true}).metadata();
 const manifest = {
  dimensions:[meta.width,meta.pageHeight],master_dimensions:[W,H],frames:meta.pages,
  duration_ms:meta.delay.reduce((a,b)=>a+b),hold_ms:delay[0],transition_ms:delay[1]*steps,
  order:roles.map(r=>r[0]),functions:roles.map(r=>r[1]),
  source_pngs:Object.fromEntries(roles.map(([id])=>[id,sha256(fs.readFileSync(frontFile(id)))])),
  file_bytes:info.size,sha256:sha256(fs.readFileSync(file('profile-packs.gif')))
 };
 fs.writeFileSync(file('motion-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(info.size,meta.pages,meta.delay.reduce((a,b)=>a+b,0),meta.loop)
})().catch(e=>{console.error(e);process.exitCode=1});
