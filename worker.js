import { DurableObject } from 'cloudflare:workers';
import { prompts, palette, tiles } from './game-public/gallery.js';
const day = 86400000;
const json = (data,status=200) => Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const codePattern = /^[A-F0-9]{10}$/;
const paths = ['state','join','start','paint','finish','vote','again'];
const cleanName = value => typeof value==='string' ? value.trim().slice(0,22) : '';
const key = () => crypto.randomUUID();
function shuffled(list){
 for(let i=list.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [list[i],list[j]]=[list[j],list[i]];
 }
 return list;
}
function edgeHints(seats,players,id){
 const layout=tiles(seats.length), own=layout[seats.indexOf(id)], hints=[];
 if(!own)return hints;
 for(const p of players){
  if(p.id===id)continue;
  const tile=layout[seats.indexOf(p.id)];
  if(!tile)continue;
  const left=Math.abs(tile.x+tile.w-own.x)<.0001;
  const right=Math.abs(own.x+own.w-tile.x)<.0001;
  const top=Math.abs(tile.y+tile.h-own.y)<.0001;
  const bottom=Math.abs(own.y+own.h-tile.y)<.0001;
  if(!left&&!right&&!top&&!bottom)continue;
  for(const line of JSON.parse(p.ink)){
   for(const [x,y] of line.points){
    if(hints.length>=120)return hints;
    const fx=(tile.x+tile.w*x/600-own.x)/own.w;
    const fy=(tile.y+tile.h*y/600-own.y)/own.h;
    if(((left&&x>=585)||(right&&x<=15))&&fy>=0&&fy<=1)
     hints.push({x:left?2:598,y:Math.round(fy*600),color:line.color});
    if(((top&&y>=585)||(bottom&&y<=15))&&fx>=0&&fx<=1)
     hints.push({x:Math.round(fx*600),y:top?2:598,color:line.color});
   }
  }
 }
 return hints;
}
function cleanInk(strokes){
 if(!Array.isArray(strokes)||strokes.length>130)return null;
 let count=0;
 const clean=[];
 for(const stroke of strokes){
  if(!stroke||!palette.includes(stroke.color)||!Number.isFinite(stroke.size)||stroke.size<1||stroke.size>42||!Array.isArray(stroke.points)||!stroke.points.length)return null;
  count+=stroke.points.length;
  if(count>2500)return null;
  const points=[];
  for(const point of stroke.points){
   if(!Array.isArray(point)||point.length!==2||point.some(v=>!Number.isInteger(v)||v<0||v>600))return null;
   points.push(point);
  }
  clean.push({color:stroke.color,size:stroke.size,points});
 }
 return clean;
}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==='/api/health')return json({ok:true,game:'curious-marvel'});
  if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
  const path=url.pathname.slice(5);
  if(!['create',...paths].includes(path))return json({error:'Unknown gallery action.'},404);
  if(request.method!==(path==='state'?'GET':'POST'))return json({},405);
  if(path!=='state'&&request.headers.get('Origin')!==url.origin)return json({},403);
  const raw=path==='state'?'{}':await request.text();
  if(raw.length>45000)return json({error:'This drawing is too large.'},413);
  let body;
  try{body=JSON.parse(raw);}catch{return json({error:'Invalid gallery request.'},400);}
  if(!body||typeof body!=='object')return json({},400);
  const supplied=url.searchParams.get('room')?.toUpperCase()??'';
  const room=path==='create'?crypto.randomUUID().replaceAll('-','').slice(0,10).toUpperCase():supplied;
  if(!codePattern.test(room))return json({error:'Enter a valid invite code.'},400);
  return env.GALLERIES.get(env.GALLERIES.idFromName(room)).fetch('https://gallery/'+path,{
   method:'POST',body:JSON.stringify({room,token:request.headers.get('X-Gallery-Seat'),body})
  });
 }
};
export class Gallery extends DurableObject {
 constructor(ctx,env){
  super(ctx,env);
  this.db=ctx.storage.sql;
  this.db.exec('CREATE TABLE IF NOT EXISTS gallery (id INTEGER PRIMARY KEY, value TEXT NOT NULL)');
  this.db.exec('CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, token TEXT NOT NULL UNIQUE, name TEXT NOT NULL, ink TEXT NOT NULL, submitted INTEGER NOT NULL, vote TEXT)');
 }
 read(){
  const row=this.db.exec('SELECT value FROM gallery WHERE id=1').toArray()[0];
  return row?JSON.parse(row.value):null;
 }
 save(room){this.db.exec('INSERT OR REPLACE INTO gallery VALUES (1,?)',JSON.stringify(room));}
 players(){return this.db.exec('SELECT * FROM players ORDER BY rowid').toArray();}
 add(name){
  const id=key(),token=key()+key();
  this.db.exec("INSERT INTO players VALUES (?,?,?,'[]',0,NULL)",id,token,name);
  return {id,token};
 }
 response(room,seat){
  const players=this.players();
  const seats=room.seats;
  const tally=Object.create(null);
  if(room.phase==='result')for(const p of players)if(p.vote)tally[p.vote]=(tally[p.vote]??0)+1;
  return {
   room:room.code, phase:room.phase, round:room.round, closes:room.closes, serverTime:Date.now(),
   me:seat?.id??null, host:room.host===seat?.id,
   ...(seat&&room.phase==='drawing'?{ink:JSON.parse(seat.ink),submitted:Boolean(seat.submitted),seam:edgeHints(seats,players,seat.id)}:{}),
   prompt:prompts[room.prompt],
   players:players.map(p=>({id:p.id,name:p.name,submitted:Boolean(p.submitted),voted:Boolean(p.vote)})),
   ...(room.phase!=='lobby'?{tiles:tiles(seats.length),seats}:{}),
   ...(room.phase==='reveal'||room.phase==='result'?{paintings:players.map(p=>({id:p.id,ink:JSON.parse(p.ink)}))}:{}),
   ...(room.phase==='result'?{tally}:{}),
  };
 }
 advance(room,now){
  if(room.phase==='drawing'&&(now>=room.closes||this.db.exec('SELECT count(*) n FROM players WHERE submitted=0').one().n===0)){
   room.phase='reveal';room.closes=now+30000;this.save(room);
  }
  if(room.phase==='reveal'&&(now>=room.closes||this.db.exec('SELECT count(*) n FROM players WHERE vote IS NULL').one().n===0)){
   room.phase='result';room.closes=null;this.save(room);
  }
 }
 async alarm(){
  const room=this.read();
  if(!room)return;
  if(Date.now()>=room.expires){
   this.db.exec('DELETE FROM gallery');this.db.exec('DELETE FROM players');return;
  }
  this.advance(room,Date.now());
  await this.ctx.storage.setAlarm(room.closes??room.expires);
 }
 async fetch(request){
  const {room:code,token,body}=await request.json();
  const path=new URL(request.url).pathname.slice(1), now=Date.now();
  const response=this.ctx.storage.transactionSync(()=>{
   let room=this.read();
   if(path==='create'){
    if(room||!cleanName(body.name))return json({error:'Enter a display name.'},400);
    const seat=this.add(cleanName(body.name));
    room={code,host:seat.id,phase:'lobby',prompt:Math.floor(Math.random()*prompts.length),seats:[],round:1,expires:now+day,closes:null};
    this.save(room);
    return json({...this.response(room,seat),token:seat.token},201);
   }
   if(!room||now>=room.expires)return json({error:'This gallery has expired or does not exist.'},404);
   const seat=typeof token==='string' ? this.db.exec('SELECT * FROM players WHERE token=?',token).toArray()[0] : null;
   this.advance(room,now);
   if(path==='join'&&!seat){
    if(room.phase!=='lobby')return json({error:'The exhibition has already started.'},409);
    if(this.players().length>=32)return json({error:'This room has 32 players already.'},409);
    const name=cleanName(body.name);
    if(!name)return json({error:'Enter a display name.'},400);
    const joined=this.add(name);
    return json({...this.response(room,joined),token:joined.token},201);
   }
   if(!seat)return json({error:'Join with the room invite.'},401);
   if(path==='start'){
    if(room.host!==seat.id||room.phase!=='lobby')return json({error:'The host starts the exhibition.'},403);
    const players=this.players();
    if(players.length<4)return json({error:'Invite at least four players.'},409);
    room.seats=shuffled(players.map(p=>p.id));
    room.phase='drawing';room.closes=now+45000;this.save(room);
   }else if(path==='paint'||path==='finish'){
    if(room.phase!=='drawing'||seat.submitted)return json({error:'Drawing has closed for this seat.'},409);
    const ink=cleanInk(body.ink);
    if(!ink)return json({error:'Invalid or oversized drawing.'},400);
    seat.ink=JSON.stringify(ink);seat.submitted=Number(path==='finish');
    this.db.exec('UPDATE players SET ink=?,submitted=? WHERE id=?',seat.ink,seat.submitted,seat.id);
    this.advance(room,now);
   }else if(path==='vote'){
    if(room.phase!=='reveal'||seat.vote)return json({error:'Your vote is already recorded or the vote ended.'},409);
    if(body.artist===seat.id||!room.seats.includes(body.artist))return json({error:'Vote for another artist.'},400);
    seat.vote=body.artist;
    this.db.exec('UPDATE players SET vote=? WHERE id=?',seat.vote,seat.id);
    this.advance(room,now);
   }else if(path==='again'){
    if(room.host!==seat.id||room.phase!=='result')return json({error:'The host can open the next exhibition after voting.'},403);
    const offset=1+Math.floor(Math.random()*(prompts.length-1));
    room.prompt=(room.prompt+offset)%prompts.length;room.phase='lobby';room.round++;room.closes=null;room.seats=[];
    this.db.exec("UPDATE players SET ink='[]',submitted=0,vote=NULL");this.save(room);
   }
   return json(this.response(room,seat));
  });
  const room=this.read();
  if(room&&response.ok)await this.ctx.storage.setAlarm(room.closes??room.expires);
  return response;
 }
}
