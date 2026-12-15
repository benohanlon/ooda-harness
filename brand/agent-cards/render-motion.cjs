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
const cards=[],titles=[];
async function init(){
 for(const [id,,title] of roles){
  cards.push(await sharp(root+id+'-front.png').resize(580,812).ensureAlpha().raw().toBuffer());
  titles.push(await texture(type(title,420,54,42,'#90e4ef'),840,64));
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
// Use the same projected 01–06 scale, grip and fixed index as the website.
async function ring(buf,pos){
 const r=256, step=Math.PI/roles.length, x=m=>r+r*Math.sin((m-pos)*step);
 const gradient=(name,vertical,stops)=>'<linearGradient id="'+name+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+stops.map(([offset,color,alpha=1])=>
  '<stop offset="'+offset+'" stop-color="#'+color+'" stop-opacity="'+alpha+'"/>').join('')+'</linearGradient>';
 const metal=gradient('metal',true,[[0,'8192b5'],[.03,'1b2542'],[.12,'070c1c'],[.48,'26334e'],[.49,'7685a1'],[.51,'040817'],[.54,'10182b'],[.57,'526484'],[.94,'141e34'],[.96,'070c19'],[1,'64769b']]);
 const shade=gradient('shade',false,[[0,'02040a',.99],[.12,'030618',.47],[.35,'a5d9ff',.07],[.65,'031026',0],[.88,'030618',.47],[1,'02040a',.99]]);
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const shell='<rect width="512" height="72" rx="8" ry="16"';
 let svg='<defs>'+metal+shade+'<clipPath id="edge">'+shell+'/></clipPath></defs><g transform="translate(36 491) scale(1.5)" clip-path="url(#edge)">'+shell+' fill="url(#metal)"/>';
 const start=Math.ceil((pos-3)*10);
 for(let i=start;i<start+60;i++){
  const m=i/10, major=i%10===0, len=major?10:i%5===0?7:4;
  svg+=rect(Math.round(x(m)),35-len,major?2:1,len,major?'#ecf6ff':'#9eacc4');
  if(!major)continue;
  const fill=m===Math.round(pos)?'#ffab5d':'#ecf6ff';
  const text=String(wrap(m)+1).padStart(2,'0');
  svg+=`<g transform="translate(${x(m)} 21) scale(${Math.cos((m-pos)*step)} 1)" stroke="${fill}" stroke-width="2.3">${type(text,0,0,16,fill,0,'IBMPlexMono-Regular')}</g>`;
 }
 const ribs=Math.round(r*step/8);
 for(let i=Math.ceil((pos-3)*ribs);i<(pos+3)*ribs;i++){
  const left=x(i/ribs),width=x((i+1)/ribs)-left;
  if(width<=0)continue;
  svg+=rect(left,39,width*.42,29,'#040715')+rect(left+width*.42,40,width*.13,27,'#a0b6d5')+rect(left+width*.8,40,width*.2,28,'#10172d');
 }
 svg+=shell+' fill="url(#shade)"/><path d="M250 0h12l-6 7z" fill="#ff9847"/></g>';
 const dial=await texture(svg,W,H);
 for(let i=w*491*S;i<w*600*S;i++)blend(buf,i*3,dial,i*4);
}
async function render(pos){
 const buf=Buffer.from(bg),nearest=Math.round(pos),delta=pos-nearest;
 faces(buf,pos);await ring(buf,pos);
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
