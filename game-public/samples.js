import { famousWorks } from './famous-works.js';
import { prompts } from './gallery.js';

const canvas=document.querySelector('#sample-art');
let context=canvas.getContext('2d');
const width=canvas.width,height=canvas.height;
const themes=[
  {prompt:7,alt:'A paper teacup with a tiny sail rides over dark waves under red lightning.',inks:['#b9b1bd','#db976b','#527d83','#477382'],paint:storm},
  {prompt:9,alt:'A sleepy ghost drifts between laundry machines and a clothesline.',inks:['#e9ae9d','#ebc097','#a6829a','#b4a7b0'],paint:laundry},
  {prompt:14,alt:'A crescent moon in a necktie shows up for an interview.',inks:['#e0aa92','#657998','#b5988e','#ad725f'],paint:interview},
  {prompt:15,alt:'A yellow bicycle pedals through bubbles and green seaweed.',inks:['#649f99','#9bb89b','#427f87','#5d9daa'],paint:bicycle},
  {prompt:18,alt:'A penguin in a sunhat paints a warm desert horizon.',inks:['#d0979e','#dfac8a','#b46d69','#d68875'],paint:penguin},
  {prompt:23,alt:'Jellyfish gather around a red lighthouse and its golden beam.',inks:['#677a9c','#857ea6','#617c82','#554967'],paint:lighthouse},
];

const ink='#302b39', pearl='#fcdfad', coral='#e38364', cloud='#ffe1c8';
function oval(x,y,horizontal,vertical,color,angle=0) {
  context.fillStyle=color;
  context.beginPath();
  context.ellipse(x,y,horizontal,vertical,angle,0,2*Math.PI);
  context.fill();
}
function polygon(fill,points){
  context.fillStyle=fill;
  context.beginPath();
  points.forEach(([x,y],i)=>i?context.lineTo(x,y):context.moveTo(x,y));
  context.closePath();
  context.fill();
}
function line(color,size,points){
  context.strokeStyle=color;
  context.lineWidth=size;
  context.lineJoin='round';
  context.lineCap='round';
  context.beginPath();
  points.forEach(([x,y],i)=>i?context.lineTo(x,y):context.moveTo(x,y));
  context.stroke();
}
function wave(y,color,amplitude=.7){
  line(color,6,Array.from({length:35},(_,i)=>[i*19,y+Math.sin(i*.72)*19*amplitude]));
}
function stage(colors,index){
  colors.forEach((color,i)=>{
    context.fillStyle=color;
    context.fillRect((i%2)*width/2,Math.floor(i/2)*height/2,width/2+1,height/2+1);
  });
  for(let i=0;i<350;i++){
    const x=(i*211.7+index*68.2)%width,y=(i*136.73+index*72)%height;
    oval(x,y,i%17===0?3:1.3,1.1,i%2?'#f9e9ca44':'#2e294142',-.23);
  }
}
function storm(){
  oval(476,85,44,34,'#f7ddb5');
  polygon('#b1536a',[[499,38],[467,108],[492,102],[463,183],[546,80],[518,83]]);
  for(const y of [254,291,333,381,420])wave(y,y%2===0?'#e5b9a38c':'#efe0bd9e');
  polygon(cloud,[[188,202],[426,194],[381,282],[234,282]]);
  line(ink,9,[[188,202],[234,282],[381,282],[426,194]]);
  line(ink,9,[[416,220],[465,228],[461,266],[411,271]]);
  line('#65536a',8,[[303,199],[302,88]]);
  polygon('#ed8e77',[[309,89],[313,183],[397,180]]);
  oval(282,203,87,13,'#793e53');
}
function laundry(){
  line('#5a454e',4,[[33,83],[151,114],[323,119],[577,74]]);
  polygon('#fcdb96',[[120,101],[157,106],[151,161],[122,153],[102,161],[108,119]]);
  polygon('#8f9f8b',[[478,88],[523,82],[531,126],[514,136],[486,135]]);
  for(const x of [54,406]){
    polygon('#d8abaa',[[x,266],[x+160,262],[x+181,405],[x+10,413]]);
    oval(x+86,344,53,51,'#6b5c6c');
    oval(x+86,344,40,39,'#a5b0aa');
    line(cloud,5,[[x+53,359],[x+79,325],[x+115,346]]);
  }
  oval(317,242,76,82,cloud);
  polygon(cloud,[[246,231],[389,232],[393,351],[362,330],[333,358],[308,336],[269,355],[245,336]]);
  oval(293,234,7,13,ink);oval(339,234,7,13,ink);
  oval(318,266,9,5,'#905b6d');
}
function interview(){
  polygon('#edc199',[[0,252],[640,252],[640,430],[0,430]]);
  line('#765764',7,[[0,305],[640,277]]);
  polygon('#905348',[[53,302],[557,297],[602,389],[38,397]]);
  oval(318,152,83,84,pearl);oval(352,127,65,66,'#657998');
  oval(285,148,6,4,ink);oval(291,164,12,2,'#8a5661');
  polygon('#8a5969',[[271,245],[311,218],[346,243],[353,321],[252,321]]);
  polygon('#a83d58',[[306,241],[315,262],[311,304],[299,305],[299,265]]);
  polygon('#f9e1bf',[[365,316],[491,311],[516,354],[390,361]]);
  for(let i=0;i<3;i++)line('#755363',3,[[397,328+i*8],[485,326+i*8]]);
  oval(113,257,44,31,'#b67b69');oval(113,240,46,12,'#eed0a1');
  for(const p of [[88,105],[504,90],[516,154],[156,127],[427,70]]){
    line(pearl,2,[[p[0]-8,p[1]],[p[0]+8,p[1]]]);
    line(pearl,2,[[p[0],p[1]-8],[p[0],p[1]+8]]);
  }
}
function bicycle(){
  for(let i=0;i<21;i++){
    const x=(i*83.2+39)%640,y=(i*59.9)%380;
    oval(x,y,5+i%11,5+i%11,'#e3f2d56e');
  }
  for(const x of [54,110,492,572,622])line('#4a715f',9,[[x,428],[x-16,376],[x+8,349],[x-13,304]]);
  for(const x of [187,448]){
    oval(x,306,76,66,ink);oval(x,306,66,56,'#6a9c94');
    for(let i=0;i<9;i++)line('#bac8a9',3,[[x,306],[x+64*Math.cos(i*.697),306+54*Math.sin(i*.697)]]);
  }
  line(pearl,14,[[187,306],[267,217],[391,218],[448,306],[305,306],[267,217],[365,202]]);
  line(ink,12,[[253,208],[287,208],[307,191]]);
  line(coral,11,[[398,239],[410,179],[463,175]]);
  oval(305,310,19,17,ink);line(ink,8,[[305,310],[329,328],[350,327]]);
}
function penguin(){
  oval(473,96,63,51,pearl);
  polygon('#ba6f67',[[0,230],[185,183],[301,247],[475,185],[640,215],[640,432],[0,432]]);
  polygon('#edac80',[[0,311],[197,284],[373,327],[517,289],[640,325],[640,428],[0,428]]);
  oval(237,283,84,112,ink);oval(249,299,53,76,cloud);
  oval(232,200,56,48,ink);oval(257,203,18,18,cloud);oval(262,201,6,7,ink);
  polygon('#d58250',[[272,216],[311,226],[274,238]]);
  oval(221,174,70,15,pearl);oval(212,160,41,21,pearl);
  oval(214,378,31,12,'#e79c65');oval(271,381,30,12,'#e79c65');
  line('#574951',12,[[364,405],[413,193],[466,405]]);
  polygon(cloud,[[374,185],[470,184],[484,307],[363,308]]);
  polygon('#b77b77',[[366,269],[411,230],[479,262],[480,304],[364,305]]);
  line(ink,10,[[285,294],[319,275],[372,252]]);
}
function lighthouse(){
  polygon('#edc18c71',[[290,137],[640,37],[640,133],[305,161]]);
  polygon('#a05263',[[263,143],[309,143],[341,351],[225,351]]);
  for(const y of [182,231,279])polygon(cloud,[[253-(y-182)*.16,y],[314+(y-182)*.16,y],[320+(y-182)*.16,y+19],[250-(y-182)*.16,y+19]]);
  polygon(ink,[[249,143],[320,140],[284,113]]);
  polygon('#c38b79',[[211,353],[331,340],[400,381],[195,397]]);
  for(const y of [380,411])wave(y,'#a8b9b9');
  for(const [x,y,s] of [[133,206,1],[507,258,.82],[546,171,.61],[103,120,.46],[415,151,.56]]){
    oval(x,y,29*s,20*s,'#f2b8c4');
    for(const i of [-1,0,1]){
      line('#efd4c7',3*s,[[x+i*13*s,y+8*s],[x+(i*13-8)*s,y+30*s],[x+(i*13+7)*s,y+43*s]]);
    }
  }
}
const originals = [
 ['A lighthouse for moths','Paint warm light through dark trees.'],
 ['A bookshop in a whale','Paint curved shelves and a reader.'],
 ['Kites over a noodle stall','Paint bright sails above a steaming awning.'],
 ['A moonlit rooftop garden','Paint climbing vines under the moon.'],
 ['A greenhouse in a teacup','Paint greenery framed by glass.'],
 ['A mountain wearing a scarf','Paint the scarf curling around a peak.'],
 ['Lunch atop a cloud','Paint a picnic above the clouds.'],
 ['Lanterns under a frozen lake','Paint amber glows under cracked ice.'],
 ['A village built on bells','Paint cottages balancing on bronze bells.'],
 ['A weather station run by cats','Paint the cats and their storm instruments.'],
 ['Crows operating a ferry','Paint dark wings against pale water.'],
 ['A garden of keys','Paint different keys on leafy stems.'],
 ['Jellyfish at a bus stop','Paint bells drifting around a shelter.'],
 ['Umbrellas that grow on trees','Paint umbrella shapes among branches.'],
 ['A snail with a market stall','Paint fruit and a striped awning.'],
 ['An octopus learning drums','Paint curled arms reaching for drums.'],
 ['A fox barbershop','Paint a striped pole and a customer.'],
 ['A bicycle full of flowers','Paint wheels under a basket of flowers.'],
 ['Three robots bake a cake','Paint an oven and an improbable cake.'],
 ['A snowman at the beach','Paint snow next to a summer sea.'],
 ['A parade of mismatched socks','Paint socks under strings of flags.'],
 ['A frog choir in a washbasin','Paint a circle of singing frogs.'],
 ['A bridge that changes colour at noon','Paint the bridge shifting from blue to gold.'],
 ['Night shift at a planet repair shop','Paint a crescent planet above a workbench.'],
 ['Fireflies at an outdoor cinema','Paint lights around a distant screen.'],
 ['A kitchen on a midnight train','Paint warm windows and dark tracks.'],
];
const layouts = [
 ['#647b9b','#355467','#f6cd91'],
 ['#6b8d82','#426656','#e9b38e'],
 ['#b2827c','#6a4859','#f5d69c'],
 ['#53607e','#39344f','#f4bd86'],
];
export const originalCount=prompts.length+originals.length;
export const machineSubjects=[...prompts,...originals,...famousWorks.map(([title,,guide])=>[title,guide])];

function paintStudy(kind,index){
 const [sky,ground,light]=layouts[index%layouts.length];
 const x=width*(.36+(index%6)*.05),y=height*.53;
 stage([sky,sky,ground,ground],index);
 if(kind==='portrait'){
  oval(x,y+height*.37,width*.30,height*.34,'#30263c');
  oval(x,y-48,60,78,'#30263c',-.13);
  oval(x+8,y-48,44,58,'#cc9b82',-.13);
  line(light,6,[[x-14,y-53],[x+5,y-56],[x+26,y-54]]);
  oval(x+46,y-17,7,10,'#f8e5bb');
 }else if(kind==='room'||kind==='town'){
  polygon('#382c3e',[[0,0],[width*.31,height*.47],[width,height*.44],[width,height],[0,height]]);
  for(let i=0;i<5;i++){
   const left=width*(.07+i*.177),top=height*(.13+i%2*.13);
   polygon(i%2?ground:sky,[[left,top],[left+72,top-18],[left+81,top+182],[left,top+196]]);
   polygon(light,[[left+15,top+26],[left+57,top+22],[left+57,top+77],[left+15,top+77]]);
  }
  for(const end of [0,width*.23,width*.75,width])line('#e2b79a83',3,[[width*.53,height*.47],[end,height]]);
 }else if(kind==='wave'){
  const crest=[[0,height*.86],[width*.12,height*.60],[width*.31,height*.29],[width*.48,height*.22],[width*.61,height*.27],[width*.53,height*.34],[width*.42,height*.35],[width*.31,height*.61],[width,height*.75],[width,height],[0,height]];
  polygon('#24496b',crest);
  line('#fff0d6',11,crest.slice(1,8));
  for(let i=0;i<12;i++)oval(width*(.40+i*.016),height*(.25+(i*19%10)*.016),4+i%4,3,'#fff0d6');
 }else if(kind==='water'){
  oval(x,height*.32,28,28,light);
  polygon('#324b64',[[0,y],[width,y],[width,height],[0,height]]);
  for(let i=0;i<12;i++)wave(y+9+i*16,i%3?'#acbdba75':light,.13+(index%5)*.09);
  polygon('#352c3f',[[x-55,y+6],[x+63,y+6],[x+34,y+19],[x-33,y+19]]);
 }else if(kind==='night'){
  oval(x,height*.25,28,28,light);
  for(let i=0;i<19;i++){
   const px=(i*89+index*33)%width,py=(i*43+index*12)%(height*.55);
   oval(px,py,4+i%4,4+i%3,light);
  }
  polygon('#2c253b',[[0,height*.62],[width*.28,height*.69],[width*.62,height*.47],[width,height*.67],[width,height],[0,height]]);
 }else{
  for(let i=0;i<3;i++){
   const y0=height*(.33+i*.15),dx=index%6*15;
   polygon([sky,ground,'#393848'][i],[[0,y0+47],[width*.18,y0+dx-31],[width*.52,y0+21],[width*.77,y0-dx],[width,y0+54],[width,height],[0,height]]);
  }
  line(light,5,[[width*.16,height],[width*.33,height*.81],[x,height*.68],[width*.87,height*.63]]);
 }
}

function paintBackdrop(subject) {
 const [sky,ground,light]=layouts[subject%layouts.length];
 const horizon=height*(.45+(subject%5)*.045);
 const x=width*(.23+(subject%8)*.076);
 stage([sky,sky,ground,ground],subject);
 polygon(ground,[[0,horizon],[width,horizon],[width,height],[0,height]]);
 oval(x,horizon*.48,28+subject%5*5,25+subject%5*5,light);
 for(let i=0;i<6;i++){
  const px=i*width/5, y=horizon+(i*19+subject*11)%75;
  if(subject%2===0)wave(y+i*14,'#efe0bd55',.2+subject%4*.16);
  else polygon('#30273980',[[px-66,y],[px,y-44-i%3*13],[px+72,y],[px+56,height],[px-62,height]]);
 }
}

export function paintMachineTiles(target,subject,humanTile) {
 const theme=themes.find(item=>item.prompt===subject);
 const previous=context;
 context=target.getContext('2d');
 context.save();
 try{
  context.scale(target.width/width,target.height/height);
  context.beginPath();
  for(let i=0;i<4;i++)if(i!==humanTile)context.rect(i%2*width/2,Math.floor(i/2)*height/2,width/2,height/2);
  context.clip();
  if(theme){stage(theme.inks,subject);theme.paint();}
  else if(subject<originalCount)paintBackdrop(subject);
  else paintStudy(famousWorks[subject-originalCount][1],subject-originalCount);
 }finally{context.restore();context=previous;}
}
let index=0;
function show(){
  const sample=themes[index],title=prompts[sample.prompt][0];
  stage(sample.inks,index); sample.paint();
  line('#fff0dcad',2,[[width/2,0],[width/2,height]]);
  line('#fff0dcad',2,[[0,height/2],[width,height/2]]);
  canvas.setAttribute('aria-label',sample.alt);
  document.querySelector('#sample-name').textContent=title;
  document.querySelector('#sample-counter').textContent='Example painting '+(index+1)+' of '+themes.length;
}
document.querySelector('#sample-prev').onclick=()=>{index=(index+themes.length-1)%themes.length;show();};
document.querySelector('#sample-next').onclick=()=>{index=(index+1)%themes.length;show();};
show();
