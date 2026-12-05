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


function storybookBackdrop(seed, sky='#f0cfa8', land='#758a68', water=false) {
 const wash=context.createLinearGradient(0,0,0,height);
 wash.addColorStop(0,sky);wash.addColorStop(.58,water?'#91b5b1':'#dfbb91');wash.addColorStop(1,land);
 context.fillStyle=wash;context.fillRect(0,0,width,height);
 if(!water){
  polygon('#63766c',[[0,245],[105,177],[195,221],[306,154],[411,220],[520,173],[640,225],[640,428],[0,428]]);
  polygon(land,[[0,285],[118,249],[242,281],[363,230],[480,278],[640,237],[640,428],[0,428]]);
 }else{
  polygon('#39727a',[[0,235],[640,218],[640,428],[0,428]]);
  for(let i=0;i<11;i++)line(i%2?'#d7dbc0a0':'#b7d0c493',2,[[0,252+i*17],[172,247+i*17],[351,254+i*17],[640,244+i*17]]);
 }
 for(let i=0;i<240;i++){
  const x=(i*173.7+seed*37)%width,y=(i*89.3+seed*23)%height;
  oval(x,y,i%13===0?2.2:1,1.3,i%3?'#fff4d344':'#352c3b22');
 }
}
function softCloud(x,y,s=1){
 oval(x,y,34*s,13*s,'#fff0d4c9');oval(x-19*s,y+2*s,20*s,10*s,'#fff0d4d8');oval(x+20*s,y+3*s,21*s,9*s,'#fff0d4c9');
}
function tree(x,y,s=1,leaf='#71875e'){
 polygon('#68463e',[[x-7*s,y],[x-3*s,y-65*s],[x+5*s,y-65*s],[x+9*s,y]]);
 for(const [dx,dy,r] of [[0,-75,29],[-19,-59,22],[19,-59,23],[-5,-97,17],[24,-83,16]])oval(x+dx*s,y+dy*s,r*s,r*.8*s,leaf);
 line('#a97a55',2*s,[[x,y-32*s],[x-24*s,y-72*s]]);
}
function flower(x,y,s=1,color='#e78178'){
 for(let i=0;i<6;i++)oval(x+Math.cos(i*Math.PI/3)*8*s,y+Math.sin(i*Math.PI/3)*8*s,5*s,7*s,color,i*Math.PI/3);
 oval(x,y,4*s,4*s,'#f4d276');line('#577454',2*s,[[x,y+8*s],[x-2*s,y+25*s]]);
}
function figure(x,y,s=1,coat='#49758b',hair='#45313c',face='#d79770'){
 oval(x,y-48*s,20*s,25*s,face);oval(x,y-67*s,21*s,12*s,hair);oval(x-19*s,y-45*s,5*s,11*s,face);oval(x+19*s,y-45*s,5*s,11*s,face);
 polygon(coat,[[x-18*s,y-25*s],[x+18*s,y-25*s],[x+25*s,y+24*s],[x-25*s,y+24*s]]);
 line('#e9c79e',5*s,[[x-17*s,y-15*s],[x-27*s,y+6*s],[x-24*s,y+16*s]]);line('#e9c79e',5*s,[[x+17*s,y-15*s],[x+26*s,y+4*s],[x+25*s,y+14*s]]);
 line(hair,7*s,[[x-9*s,y+24*s],[x-11*s,y+41*s]]);line(hair,7*s,[[x+9*s,y+24*s],[x+11*s,y+41*s]]);
 oval(x-6*s,y-49*s,1.8*s,2.2*s,'#342c34');oval(x+6*s,y-49*s,1.8*s,2.2*s,'#342c34');
}
function cupAndPlate(x,y,s=1,fill='#7c3d4e'){
 oval(x,y+24*s,55*s,12*s,'#8e624f');oval(x,y+17*s,49*s,11*s,'#f4dfbb');
 polygon('#f4dfbb',[[x-34*s,y-25*s],[x+34*s,y-25*s],[x+27*s,y+18*s],[x-27*s,y+18*s]]);
 oval(x,y-24*s,35*s,9*s,'#fff1d2');oval(x,y-22*s,27*s,6*s,fill);
 context.beginPath();context.ellipse(x+34*s,y-1*s,14*s,16*s,-.2,Math.PI*.75,Math.PI*1.72);context.strokeStyle='#f4dfbb';context.lineWidth=7*s;context.stroke();
 for(let i=0;i<3;i++)line('#fff2d6a0',2*s,[[x-13*s+i*13*s,y-42*s],[x-16*s+i*13*s,y-53*s],[x-11*s+i*13*s,y-63*s]]);
}
function pitcher(x,y,s=1){
 oval(x,y+7*s,39*s,9*s,'#89654e');polygon('#f0d7b0',[[x-27*s,y-49*s],[x+23*s,y-49*s],[x+18*s,y+4*s],[x-19*s,y+4*s]]);
 oval(x,y-49*s,25*s,8*s,'#fff0d5');polygon('#ead2a9',[[x+16*s,y-37*s],[x+39*s,y-49*s],[x+32*s,y-25*s],[x+18*s,y-20*s]]);
 context.beginPath();context.ellipse(x-22*s,y-23*s,16*s,22*s,-.3,Math.PI*.65,Math.PI*1.85);context.strokeStyle='#e7cda7';context.lineWidth=7*s;context.stroke();
}
function paintMilkmaid(seed){
 storybookBackdrop(seed,'#d7aa91','#8c7557');
 // warm Delft kitchen, window, checkered table and a clearly readable pouring figure
 polygon('#b47766',[[35,52],[224,45],[230,197],[35,202]]);polygon('#e8c79b',[[54,68],[207,65],[208,183],[55,186]]);
 line('#f3dfb8',7,[[132,67],[132,185]]);line('#f3dfb8',7,[[54,126],[208,124]]);
 polygon('#f1d8ae',[[0,285],[640,257],[640,428],[0,428]]);
 for(let i=0;i<8;i++)line('#c89c72',2,[[0,306+i*20],[640,279+i*20]]);
 // woman in yellow bodice and unmistakable blue apron
 figure(270,285,1.48,'#d79a4d','#513b42','#d59a75');
 polygon('#315d83',[[242,264],[300,261],[321,377],[224,380]]);line('#e1bb8f',8,[[245,268],[223,306],[216,320]]);
 // milk stream, jug, bread, table and shadows
 pitcher(418,328,.92);line('#fff2d4',6,[[352,284],[334,300],[314,312]]);
 polygon('#765343',[[397,356],[617,350],[640,428],[387,428]]);line('#c39169',5,[[410,362],[625,356]]);
 cupAndPlate(495,360,.62,'#d1af74');oval(580,362,20,11,'#cc9a5c');oval(580,358,16,7,'#e7c38a');
 for(const [x,y] of [[47,224],[78,234],[574,232],[606,214]]){oval(x,y,9,13,'#b5865e');line('#e4c195',2,[[x-4,y],[x+4,y]]);}
}
function paintWave(seed){
 storybookBackdrop(seed,'#a8c3c0','#47737d',true);
 polygon('#163b55',[[0,356],[74,309],[153,321],[220,369],[302,389],[415,389],[520,375],[640,365],[640,428],[0,428]]);
 // curling, layered wave with foam ribbons, not a flat zig-zag
 polygon('#176077',[[22,350],[93,292],[172,202],[254,159],[338,169],[409,216],[470,294],[541,339],[640,348],[640,394],[526,379],[435,350],[364,324],[302,305],[243,304],[187,333],[125,379],[62,392]]);
 polygon('#287d88',[[44,348],[123,294],[193,222],[259,183],[329,187],[386,221],[438,279],[493,323],[548,343],[484,337],[424,312],[365,281],[310,261],[260,259],[207,285],[154,330],[99,364]]);
 line('#fff0d0',15,[[48,348],[126,291],[196,218],[260,179],[326,183],[379,216],[430,270]]);
 line('#d8e0cb',7,[[72,350],[143,304],[206,235],[268,201],[328,205],[375,231]]);
 polygon('#f5e1bd',[[407,194],[439,157],[455,199],[494,193],[468,226],[488,249],[448,235],[424,250],[427,219]]);
 for(const [x,y,s] of [[151,353,.55],[201,365,.65],[543,374,.48]]){
  polygon('#6b4351',[[x-29*s,y],[x+29*s,y],[x+38*s,y+7*s],[x-34*s,y+7*s]]);line('#754d52',5*s,[[x,y],[x-3*s,y-19*s]]);polygon('#d48060',[[x-3*s,y-18*s],[x+20*s,y-10*s],[x-3*s,y-4*s]]);
 }
 for(let i=0;i<24;i++)oval((i*71+seed*13)%width,198+(i*29)%190,2+i%4,2,'#fff5dcab');
}
function paintNight(seed){
 storybookBackdrop(seed,'#8b7896','#443c5b');
 context.fillStyle='#36334d';context.fillRect(0,0,width,270);
 for(let i=0;i<54;i++){const x=(i*89+seed*43)%width,y=(i*53+seed*19)%255;oval(x,y,1.8+i%3,1.5,'#ffdfaa');}
 oval(492,92,42,38,'#f6d79d');
 polygon('#293348',[[0,296],[83,252],[153,279],[242,202],[316,280],[390,230],[480,269],[561,205],[640,246],[640,428],[0,428]]);
 polygon('#51415b',[[0,343],[121,303],[214,337],[316,275],[411,333],[514,291],[640,321],[640,428],[0,428]]);
 tree(183,352,1.65,'#304047');
 for(let i=0;i<6;i++){
  const y=275+i*24;line(i%2?'#d99b82':'#f1ce9b',7,Array.from({length:15},(_,j)=>[j*48,y+Math.sin(j*.68+i)*11]));
 }
}
function paintRoomStudy(seed,title='A quiet room'){
 if(title.toLowerCase().includes('milkmaid')){paintMilkmaid(seed);return;}
 storybookBackdrop(seed,'#e8c9a7','#a47961');
 polygon('#453747',[[0,0],[width,0],[width,250],[0,266]]);
 polygon('#d2ad89',[[0,259],[640,243],[640,428],[0,428]]);
 // architectural window with mullions, soft view and framed light
 polygon('#4b4754',[[53,48],[245,38],[254,214],[56,223]]);polygon('#97b8ae',[[69,60],[231,53],[238,200],[70,206]]);
 line('#ead1a8',7,[[151,57],[154,205]]);line('#ead1a8',7,[[69,128],[238,124]]);softCloud(104,87,.7);tree(204,186,.48,'#657c63');
 for(let i=0;i<7;i++)line('#b28569',2,[[0,280+i*22],[640,267+i*22]]);
 if(title.toLowerCase().includes('bedroom')){
  polygon('#56434e',[[300,202],[565,195],[594,327],[287,338]]);polygon('#d8bf9f',[[320,218],[548,212],[568,294],[314,302]]);
  polygon('#d18c85',[[332,226],[405,222],[420,281],[335,287]]);polygon('#f1dfbd',[[408,221],[551,218],[561,286],[420,281]]);
  for(let i=0;i<4;i++)polygon('#81624f',[[298+i*75,311],[310+i*75,309],[315+i*75,350],[301+i*75,352]]);
 }else{
  polygon('#765646',[[285,250],[566,240],[602,322],[279,334]]);line('#dfbb8c',6,[[294,263],[579,254]]);
  pitcher(480,255,.82);cupAndPlate(375,278,.63,'#7c3d4e');
  for(let i=0;i<5;i++)oval(325+i*43,276-i%2*4,5,4,'#c38d59');
 }
 for(let i=0;i<3;i++)line('#f1cf94',3,[[18+i*24,25],[30+i*24,100]]);
}
function paintTownStudy(seed,title='A quiet town'){
 storybookBackdrop(seed,'#b7c9bd','#71816e');
 for(let i=0;i<6;i++){
  const x=i*112-12,top=148+(i*43+seed*13)%71,w=80+(i%3)*16;
  polygon(i%2?'#a86559':'#79515a',[[x,top+36],[x+12,top],[x+w/2,top-28],[x+w,top],[x+w+8,top+37],[x+w+4,292],[x,292]]);
  polygon('#d7b38b',[[x+17,top+54],[x+35,top+54],[x+35,top+88],[x+17,top+88]]);
  polygon('#f2d69f',[[x+50,top+53],[x+69,top+53],[x+69,top+88],[x+50,top+88]]);
  line('#493d49',3,[[x+16,top+51],[x+36,top+51],[x+36,top+90],[x+16,top+90],[x+16,top+51]]);
 }
 polygon('#574553',[[0,315],[248,271],[405,286],[640,310],[640,428],[0,428]]);
 for(let i=0;i<7;i++)line('#e2bd91',3,[[320,300],[i*112-24,428]]);
 for(let i=0;i<4;i++)tree(53+i*180,300+(i%2)*18,.56,'#60765e');
 if(title.toLowerCase().includes('bridge')){
  polygon('#684552',[[170,249],[188,244],[235,318],[218,323]]);polygon('#684552',[[452,240],[468,245],[421,320],[405,316]]);
  line('#e7c495',9,[[173,253],[236,272],[305,277],[380,265],[457,248]]);
 }
}
function paintLandStudy(seed,title='A garden'){
 storybookBackdrop(seed,'#a9c5bf','#788660');
 for(let i=0;i<4;i++){
  polygon(['#7d8f78','#687f70','#9b9973'][i%3],[[0,215+i*38],[96,169+i*37],[208,218+i*32],[325,153+i*39],[451,215+i*26],[544,169+i*31],[640,206+i*37],[640,428],[0,428]]);
 }
 if(title.toLowerCase().includes('mountain')||title.toLowerCase().includes('fuji')){
  polygon('#647a7f',[[120,301],[287,87],[445,302]]);polygon('#f2dfbf',[[251,134],[287,87],[325,139],[302,128],[289,146],[275,130]]);
  polygon('#8c927d',[[327,303],[473,130],[607,303]]);polygon('#e9d8b6',[[448,163],[473,130],[505,174],[481,161],[470,177]]);
 } else {
  for(let i=0;i<8;i++){const x=40+i*80,y=296+(i%3)*28;tree(x,y,.75+(i%2)*.22,['#718965','#9b9b68','#59785f'][i%3]);}
  for(let i=0;i<34;i++)flower((i*67+seed*11)%width,310+(i*31)%110,.65+(i%3)*.2,['#d9756d','#f2ca7d','#d5a5a9'][i%3]);
 }
}
function paintAmbassadors(seed){
 const g=context.createLinearGradient(0,0,640,428);g.addColorStop(0,'#173e34');g.addColorStop(.5,'#52735a');g.addColorStop(1,'#153f39');context.fillStyle=g;context.fillRect(0,0,640,428);
 for(let i=0;i<34;i++){const x=i*20;line(i%2?'#aac19344':'#062b2e88',7,[[x,0],[x+5,95],[x-3,210],[x+2,345]]);}
 polygon('#b4a07b',[[0,344],[640,344],[640,428],[0,428]]);for(let y=350;y<430;y+=17)for(let x=0;x<640;x+=34)polygon((x/34+y/17)%2<1?'#6c6860':'#bcb393',[[x,y],[x+33,y],[x+40,y+16],[x+4,y+16]]);
 for(const [x,coat,cap] of [[145,'#262b31','#222329'],[490,'#463934','#453c36']]){
  const cloth=context.createLinearGradient(x-65,160,x+65,350);cloth.addColorStop(0,coat);cloth.addColorStop(.5,'#6f685c');cloth.addColorStop(1,coat);context.fillStyle=cloth;context.beginPath();context.moveTo(x-54,175);context.quadraticCurveTo(x-90,235,x-83,366);context.lineTo(x+71,366);context.quadraticCurveTo(x+90,233,x+43,175);context.fill();
  oval(x,135,35,48,'#b98a67');oval(x-8,127,23,36,'#d7b08b');oval(x+11,160,20,20,'#675047');polygon(cap,[[x-44,102],[x-33,79],[x+28,78],[x+46,102],[x+30,113],[x-36,112]]);
  line('#402e2c',2,[[x-18,128],[x-8,125]]);line('#402e2c',2,[[x+8,126],[x+18,129]]);oval(x-12,130,2,2,'#262329');oval(x+12,130,2,2,'#262329');line('#986c52',2,[[x+2,130],[x-3,146],[x+4,147]]);line('#754d45',2,[[x-8,155],[x+8,155]]);
  for(let n=0;n<18;n++)line('#aa9c7d33',1,[[x-51+n*6,205],[x-63+n*7,345]]);
  polygon('#e4d4b8',[[x-25,178],[x,205],[x+22,178],[x+12,214],[x-10,214]]);oval(x+48,242,14,9,'#d8b493');
 }
 polygon('#805446',[[226,188],[415,188],[433,328],[211,328]]);for(let y=208;y<320;y+=22)for(let x=224;x<419;x+=22){oval(x+(y%3),y,7,5,'#c7a361');line('#453940',1,[[x-7,y],[x+7,y]]);}
 polygon('#aa835e',[[211,188],[431,188],[439,197],[205,197]]);polygon('#aa835e',[[207,271],[437,271],[442,280],[203,280]]);
 oval(283,162,28,28,'#b09a6b');for(let n=0;n<6;n++)line('#576f68',1,[[259,148+n*6],[309,148+n*6]]);line('#d6bc84',3,[[279,131],[290,191]]);oval(354,172,26,10,'#c5ad7f');line('#b9a376',2,[[330,172],[355,140],[378,173]]);for(let n=0;n<7;n++)line('#ddd0ab',1,[[244,242+n*3],[286,238+n*3]]);polygon('#d6c6a5',[[242,232],[286,227],[305,244],[260,250]]);
 // Anamorphic skull lies diagonally across the foreground.
 context.save();context.translate(328,369);context.rotate(-.43);context.scale(2.4,.48);oval(0,0,28,24,'#cbbda1');oval(-10,-3,8,7,'#574d43');oval(10,-3,8,7,'#574d43');polygon('#726957',[[-3,1],[4,1],[1,9]]);for(let n=0;n<7;n++)line('#756952',1,[[-14+n*4,11],[-14+n*4,20]]);context.restore();
}
function paintedFinish(seed){
 context.save();context.globalAlpha=.13;
 for(let i=0;i<4600;i++){const x=(i*73.619+seed*17)%640,y=(i*47.113+seed*23)%428;context.fillStyle=i%3?'#e8cfa1':'#232b33';context.fillRect(x,y,1+(i%4),.6+(i%2));}
 context.restore();
}
function paintPortraitStudy(seed,title='A portrait',guide=''){
 storybookBackdrop(seed,'#968090','#50485d');
 polygon('#3b3545',[[0,0],[175,0],[211,428],[0,428]]);polygon('#3b3545',[[481,0],[640,0],[640,428],[453,428]]);
 // oval canvas halo + shoulders, layered hair and facial planes
 oval(326,231,154,184,'#b99978');oval(324,222,101,142,'#c89475');
 polygon('#332d39',[[225,197],[226,85],[278,52],[370,52],[423,108],[419,260],[394,183],[374,108],[317,95],[265,133],[249,224]]);
 polygon('#586b7a',[[229,342],[258,314],[297,301],[351,302],[395,320],[438,428],[206,428]]);
 polygon('#e4ceb0',[[293,245],[326,253],[354,243],[346,279],[321,291],[300,278]]);
 line('#573b3b',5,[[283,208],[306,201],[314,205]]);line('#573b3b',5,[[344,203],[368,207],[376,213]]);
 oval(304,211,4,5,'#2d2932');oval(360,212,4,5,'#2d2932');line('#8a514b',4,[[330,212],[323,251],[338,253]]);line('#834b50',6,[[313,274],[337,277],[351,269]]);
 if(title.toLowerCase().includes('pearl')){line('#d4b68f',5,[[389,118],[402,146],[391,169]]);oval(391,176,10,12,'#f4e7ca');oval(391,176,4,5,'#fff7e6');}
 if(title.toLowerCase().includes('gothic')){line('#5c463c',8,[[433,186],[441,326]]);line('#b4a07e',3,[[420,198],[457,198]]);}
 if(title.toLowerCase().includes('mona lisa')){for(let i=0;i<4;i++)line('#74816e',3,[[70,280+i*23],[174,264+i*23],[217,282+i*20]]);}
 for(let i=0;i<18;i++)oval((i*67+seed*17)%width,(i*31+seed*7)%height,2,2,'#f5dab04a');
}
function paintOriginalStudy(seed,title,guide){
 const words=(title+' '+guide).toLowerCase();
 if(/wave|sea|ocean|lake|river|whale|boat|ferry|ship|jellyfish|lighthouse|sail|storm|fish/.test(words)){
  paintWave(seed);
  if(/bicycle/.test(words)){line('#f2d49a',8,[[290,304],[337,256],[385,304],[290,304],[337,256],[350,248]]);oval(290,306,18,18,'#3b4149');oval(385,306,18,18,'#3b4149');}
  return;
 }
 if(/moon|night|star|planet|firefl|lantern|ghost|haunted|wizard/.test(words)){paintNight(seed);return;}
 if(/food|coffee|tea|cup|cake|ramen|noodle|sandwich|bakery|lunch|picnic|toast|kitchen|jug|milk|cafe/.test(words)){
  paintRoomStudy(seed,title);
  if(/teacup|cup|coffee|ramen|noodle/.test(words))cupAndPlate(426,323,1.03,'#8c4654');
  if(/cake|bakery|sandwich|toast/.test(words)){oval(437,306,54,23,'#c88352');oval(437,293,48,20,'#f0d6a4');for(let i=0;i<5;i++)oval(407+i*15,292,5,4,'#c14f48');}
  return;
 }
 if(/train|station|rail/.test(words)){paintTownStudy(seed,title);polygon('#473742',[[234,226],[425,206],[473,293],[211,315]]);polygon('#d4a36f',[[252,237],[400,224],[424,274],[233,290]]);for(let i=0;i<3;i++)polygon('#66818a',[[264+i*48,239-i*4],[295+i*48,236-i*4],[300+i*48,265-i*4],[268+i*48,269-i*4]]);return;}
 if(/cat|dog|fox|goose|penguin|dinosaur|octopus|frog|snail|crow|socks|robot|animal|duchess|bicycle|umbrella|garden|tree|flower|mountain|greenhouse|staircase/.test(words)){
  paintLandStudy(seed,title);
  if(/bicycle/.test(words)){line('#e6d0ac',7,[[190,319],[252,272],[321,320],[190,319],[252,272],[270,260]]);oval(190,321,25,25,'#443e47');oval(321,321,25,25,'#443e47');}
  else if(/cat|fox|dog|goose|penguin|dinosaur|frog|snail|octopus|crow/.test(words)){
   const coat=/penguin/.test(words)?'#403a4b':/fox/.test(words)?'#cc7750':'#80665a';
   oval(323,280,65,56,coat);oval(363,236,42,39,coat);oval(349,204,11,21,coat,-.4);oval(379,203,11,21,coat,.4);
   oval(351,237,5,6,'#312a32');oval(375,237,5,6,'#312a32');polygon('#e4b578',[[380,249],[401,256],[379,262]]);
   line('#51414b',11,[[281,315],[277,347]]);line('#51414b',11,[[339,315],[341,348]]);
  }else if(/flower|garden/.test(words)){for(let i=0;i<13;i++)flower(190+i*23,328+(i%3)*18,.85,['#df806d','#f2d079','#cc9fb0'][i%3]);}
  return;
 }
 if(/portrait|woman|girl|man|milkmaid/.test(words)){paintPortraitStudy(seed,title,guide);return;}
 paintTownStudy(seed,title);
}
function paintFamousStudy(seed,title,kind,guide){
 const name=title.toLowerCase();
 if(name.includes('ambassadors')){paintAmbassadors(seed);return;}
 if(name.includes('ambassadors')){paintAmbassadors(seed);return;}
 if(name.includes('milkmaid')){paintMilkmaid(seed);return;}
 if(kind==='wave'){paintWave(seed);return;}
 if(kind==='night'){paintNight(seed);if(name.includes('third of may')){oval(319,279,28,63,'#f5ead2');for(let i=0;i<11;i++)line('#282b3c',10,[[40+i*52,314],[45+i*52,360]]);}return;}
 if(kind==='portrait'){paintPortraitStudy(seed,title,guide);return;}
 if(kind==='room'){paintRoomStudy(seed,title);return;}
 if(kind==='town'){paintTownStudy(seed,title);return;}
 if(kind==='water'){
  paintWave(seed);
  if(/ship|temeraire|boat|raft/.test(name)){
   polygon('#473c49',[[263,261],[387,260],[429,292],[251,292]]);polygon('#d88859',[[291,177],[297,256],[353,252],[346,183]]);line('#563e49',5,[[294,174],[294,263]]);line('#f0d19e',4,[[305,186],[350,205],[350,244],[305,242]]);
   polygon('#4d5663',[[387,284],[433,280],[448,296],[385,299]]);line('#443944',3,[[408,279],[410,251]]);
  } else if(/bridge|pond/.test(name)){line('#5a4653',16,[[105,251],[178,205],[264,193],[355,210],[438,245],[519,261]]);for(let x=112;x<512;x+=48)line('#dbbc91',3,[[x,246],[x+12,279]]);for(let i=0;i<12;i++)oval(100+i*39,323+(i%4)*19,18,5,'#a9bf98');}
  return;
 }
 if(kind==='land'){paintLandStudy(seed,title);return;}
 paintOriginalStudy(seed,title,guide);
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
  else {
   const [title,guide]=machineSubjects[subject]??['A curious study','A painted scene.'];
   if(subject<originalCount)paintOriginalStudy(subject,title,guide);
   else {const [,kind,description]=famousWorks[subject-originalCount]??[];paintFamousStudy(subject,title,kind??'land',description??guide);}
  }
  paintedFinish(subject);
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
