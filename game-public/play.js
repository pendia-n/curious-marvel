import {renderInk} from './paint-engine.js';
import {palette,tiles} from './gallery.js';
import {machineSubjects,originalCount,paintMachineTiles} from './samples.js';
const $=id=>document.getElementById(id);
const canvas=$('canvas'), picture=$('painting');
const route = new URL(location.href), params=route.searchParams;
let room=params.get('room')?.toUpperCase() ?? '', token=room?localStorage.getItem('gallery:'+room):null;
let state=null, ink=[], stroke=null, paintPending=false, network=false, selected=palette[0];
let tool='brush',mirrorDrawing=false;
let solo=null, lastSubject=-1;
let syncOffset=0, timer=null, saveTimer=null, voting=false, inFlight=null;
const setNotice=message=>{$('notice').textContent=message;};
$('code').value=room;
async function api(path, body){
 const url='/api/'+path+(room?'?room='+encodeURIComponent(room):'');
 const headers=token?{'X-Gallery-Seat':token}:{};
 const response=await fetch(url,{cache:'no-store',headers,...(body?{method:'POST',body:JSON.stringify(body)}:{})});
 const data=await response.json();
 if(!response.ok)throw Error(data.error??'The gallery is unavailable.');
 return data;
}
const draw=renderInk;
function redraw(){
 const ctx=canvas.getContext('2d');
 ctx.clearRect(0,0,600,600);ctx.fillStyle='#fff4de';ctx.fillRect(0,0,600,600);
 for(const hint of state?.seam??[]){
  ctx.fillStyle=hint.color;ctx.globalAlpha=.7;ctx.fillRect(hint.x-3,hint.y-3,6,6);
 }
 ctx.globalAlpha=1;
 draw(ctx,stroke?[...ink,stroke,...(mirrorDrawing?[{...stroke,points:stroke.points.map(([x,y])=>[600-x,y])}]:[])]:ink);
}
function mosaic(){
 const ctx=picture.getContext('2d');
 ctx.fillStyle='#fff4de';ctx.fillRect(0,0,picture.width,picture.height);
 if(!state.tiles||!state.paintings)return;
 const work=new Map(state.paintings.map(p=>[p.id,p.ink]));
 state.seats.forEach((id,index)=>{
  const tile=state.tiles[index];
  ctx.save();
  ctx.translate(tile.x*picture.width,tile.y*picture.height);
  ctx.scale(tile.w*picture.width/600,tile.h*picture.height/600);
  ctx.beginPath();ctx.rect(0,0,600,600);ctx.clip();
  const tileCanvas=document.createElement('canvas');tileCanvas.width=tileCanvas.height=600;const tileCtx=tileCanvas.getContext('2d');tileCtx.fillStyle='#fff4de';tileCtx.fillRect(0,0,600,600);draw(tileCtx,work.get(id)??[]);ctx.drawImage(tileCanvas,0,0);ctx.restore();
 });
}
const m=name=>document.createElement(name);
const text=(name,value)=>{const el=m(name);el.textContent=value;return el;};
function update(data){
 const old=state;state=data;syncOffset=data.serverTime-Date.now();
 if(data.token){token=data.token;room=data.room;localStorage.setItem('gallery:'+room,token);params.set('room',room);history.replaceState(null,'',route);}
 if(data.phase!==old?.phase||data.round!==old?.round){stroke=null;ink=data.ink??[];voting=false;paintPending=false;}
 $('entry').hidden=Boolean(data.me);$('lobby').hidden=data.phase!=='lobby';$('drawing').hidden=data.phase!=='drawing';
 $('reveal').hidden=data.phase!=='reveal'&&data.phase!=='result';
 $('invite').textContent='Room '+data.room;
 const invite=$('hub-invite');invite.hidden=data.phase!=='lobby';if(data.phase==='lobby'&&!invite.src)invite.src='https://balagan.live/pair-invites.html?room='+data.room+'#compose:curious-marvel';
 $('prompt').textContent=data.prompt[0];$('hint').textContent=data.prompt[1];
 $('room-count').textContent=data.players.length+'/'+data.capacity+' players';
 $('members').replaceChildren(...data.players.map(p=>text('li',p.name+(p.id===data.me?' (you)':''))));
 $('start').hidden=!data.host;$('start').disabled=data.players.length!==data.capacity;
 $('capacity-adjust').hidden=!data.host;
 $('room-capacity').value=String(data.capacity);
 for(const option of $('room-capacity').options)option.disabled=Number(option.value)<data.players.length||Number(option.value)>data.capacity;
 $('lobby-clock').textContent=Math.max(0,Math.ceil((data.waitingUntil-(Date.now()+syncOffset))/1000))+'s to fill the room';
 $('waiting').textContent=data.players.length<4?'Invite at least four players.':data.host?'Start when everyone is here.':'Waiting for the host.';
 $('drawing-prompt').textContent=data.prompt[0];
 $('draw-state').textContent=data.submitted?'Piece submitted. Waiting for the other artists.':'Only tiny marks that meet your tile’s edges are visible before the reveal.';
 for(const id of ['finish','undo','clear'])$(id).disabled=Boolean(data.submitted);
 if(data.phase==='drawing')redraw();
 if(data.phase==='reveal'||data.phase==='result'){
  $('reveal-title').textContent=data.prompt[0];mosaic();
  const me=data.players.find(p=>p.id===data.me);
  const done=data.phase==='result', names=data.players.filter(p=>p.id!==data.me);
  $('vote-help').textContent=done?'Exhibition results':me?.voted?'Vote recorded.':'Which other artist surprised you most?';
  $('votes').replaceChildren(...(done?data.players.sort((a,b)=>(data.tally[b.id]??0)-(data.tally[a.id]??0)).map(p=>text('span',p.name+' · '+(data.tally[p.id]??0)+' votes')):
   names.map(p=>{const b=text('button',p.name);b.disabled=Boolean(me?.voted)||voting;b.onclick=()=>{voting=true;void perform('vote',{artist:p.id});};return b;})));
  $('again').hidden=!(done&&data.host);
 }
 clearInterval(timer);tick();timer=setInterval(tick,200);
}
function tick(){
 if(!state?.closes)return;
 const left=Math.max(0,Math.ceil((state.closes-(Date.now()+syncOffset))/1000));
 if(state.phase==='lobby')$('lobby-clock').textContent=left+'s to fill the room';
 $('clock').textContent=left+'s left';$('vote-clock').textContent=left+'s left';
}
async function perform(path,body){
 if(path==='state'&&network)return;
 if(inFlight)await inFlight;
 network=true;
 const operation=(async()=>{
  try{const data=await api(path,body);if(!solo){update(data);if(path!=='state')setNotice('');}}
  catch(e){setNotice(e.message);if(path==='vote')voting=false;}
 })();
 inFlight=operation;
 await operation;
 if(inFlight===operation){inFlight=null;network=false;}
}
$('entry-form').onsubmit=e=>{
 e.preventDefault();
 room=$('code').value.trim().toUpperCase();token=room?localStorage.getItem('gallery:'+room):null;
 void perform(e.submitter?.value||'join',{name:$('name').value.trim() || 'Guest '+crypto.randomUUID().slice(0,5),capacity:Number($('capacity').value)});
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);setNotice('Invite copied.');}catch{setNotice(location.href);}
};
$('resize').onclick=()=>void perform('resize',{capacity:Number($('room-capacity').value)});
$('share-invite').onclick=async()=>{const message='Paint with me · Room '+room;try{await navigator.share({title:'Curious Marvel',text:message,url:location.href});}catch{await navigator.clipboard.writeText(message+' '+location.href);setNotice('Room invitation copied: '+room);}};
$('start').onclick=()=>void perform('start',{});
$('again').onclick=()=>{if(solo)startSolo(solo.deck);else void perform('again',{});};
function startSolo(deck){
 const offset=deck==='famous'?originalCount:0;
 const count=deck==='famous'?machineSubjects.length-originalCount:originalCount;
 const chosen=$('study').value;
 let subject=chosen!==''?Number(chosen):offset+Math.floor(Math.random()*count);
 if(chosen===''&&subject===lastSubject)subject=offset+(subject-offset+1)%count;
 lastSubject=subject;
 const tile=Math.floor(Math.random()*4);
 solo={subject,tile,deck};
 clearInterval(timer);clearTimeout(saveTimer);
 const prompt=machineSubjects[subject];
 update({phase:'drawing',room:'',serverTime:Date.now(),prompt,me:'you',players:[{id:'you',name:'You'}]});
 $('clock').textContent='';
 $('draw-state').textContent='Paint your quarter. The machine is painting the other three.';
 setNotice(prompt[1]+' '+['Top left','Top right','Bottom left','Bottom right'][tile]);
}
machineSubjects.forEach(([title],index)=>{const option=new Option(title,String(index));$('study').add(option);});
$('solo').onclick=()=>startSolo('original');
$('solo-famous').onclick=()=>startSolo('famous');
$('finish').onclick=()=>{
 clearTimeout(saveTimer);paintPending=false;
 if(!solo){void perform('finish',{ink});return;}
 if(!ink.length){setNotice('Paint a mark before revealing the picture.');return;}
 $('drawing').hidden=true;$('reveal').hidden=false;
 $('reveal-title').textContent=machineSubjects[solo.subject][0];
 $('vote-clock').textContent='';
 $('vote-help').textContent='Your quarter and three painted by the machine.';
 $('votes').replaceChildren();$('again').hidden=false;$('again').textContent='Paint another subject';
 const ctx=picture.getContext('2d');
 ctx.fillStyle='#fff4de';ctx.fillRect(0,0,picture.width,picture.height);
 paintMachineTiles(picture,solo.subject,solo.tile);
 const tile=tiles(4)[solo.tile];
 ctx.save();
 ctx.translate(tile.x*picture.width,tile.y*picture.height);
 ctx.scale(tile.w*picture.width/600,tile.h*picture.height/600);
 ctx.beginPath();ctx.rect(0,0,600,600);ctx.clip();const own=document.createElement('canvas');own.width=own.height=600;const ownCtx=own.getContext('2d');ownCtx.fillStyle='#fff4de';ownCtx.fillRect(0,0,600,600);draw(ownCtx,ink);ctx.drawImage(own,0,0);ctx.restore();
 state.phase='result';
 setNotice('');
};
$('undo').onclick=()=>{ink.pop();redraw();queueSave();};
$('clear').onclick=()=>{ink=[];redraw();queueSave();};
$('download').onclick=()=>{const a=m('a');a.href=picture.toDataURL('image/png');a.download='curious-marvel.png';a.click();};
$('palette').replaceChildren(...palette.map((color,index)=>{
 const b=m('button');b.style.background=color;b.setAttribute('aria-label','Paint colour '+(index+1));b.setAttribute('aria-pressed',String(color===selected));
 b.onclick=()=>{selected=color;for(const item of $('palette').children)item.setAttribute('aria-pressed',String(item===b));};return b;
}));
function point(e){
 const r=canvas.getBoundingClientRect(), cap=n=>Math.max(0,Math.min(600,Math.round(n)));
 return [cap((e.clientX-r.left)/r.width*600),cap((e.clientY-r.top)/r.height*600)];
}
canvas.onpointerdown=e=>{
 if(state?.phase!=='drawing'||state.submitted||ink.length>=(mirrorDrawing?128:130))return;
 canvas.setPointerCapture(e.pointerId);
 stroke={tool,color:tool==='eraser'?'#fff4de':selected,size:Number($('size').value),points:[point(e)]};redraw();
};
canvas.onpointermove=e=>{
 if(!stroke||!canvas.hasPointerCapture(e.pointerId))return;
 if(ink.reduce((n,line)=>n+line.points.length,stroke.points.length*(mirrorDrawing?2:1))>=2450)return;
 const next=point(e),last=stroke.points.at(-1);
 if(Math.hypot(next[0]-last[0],next[1]-last[1])<2)return;
 if(['line','rectangle','triangle','ellipse'].includes(tool))stroke.points=[stroke.points[0],next];else if(tool!=='fill')stroke.points.push(next);redraw();
};
$('tool').onchange=()=>tool=$('tool').value;
$('custom-color').oninput=()=>selected=$('custom-color').value;
$('mirror').onclick=()=>{mirrorDrawing=!mirrorDrawing;$('mirror').setAttribute('aria-pressed',String(mirrorDrawing));$('mirror').textContent=mirrorDrawing?'Symmetry on · vertical axis':'Symmetry off · vertical axis';};
const endStroke=()=>{
 if(!stroke)return;
 ink.push(stroke);if(mirrorDrawing)ink.push({...stroke,points:stroke.points.map(([x,y])=>[600-x,y])});stroke=null;redraw();queueSave();
};
canvas.onpointerup=endStroke;canvas.onpointercancel=endStroke;
function queueSave(){
 if(solo)return;
 paintPending=true;clearTimeout(saveTimer);saveTimer=setTimeout(save,460);
}
function save(){
 if(!paintPending||state?.phase!=='drawing'||state.submitted)return;
 if(network){saveTimer=setTimeout(save,220);return;}
 paintPending=false;void perform('paint',{ink});
}
if(room&&token)void perform('state');
setInterval(()=>{if(!solo&&room&&token&&!network)void perform('state');},1150);
