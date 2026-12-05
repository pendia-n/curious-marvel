export function renderInk(ctx,strokes){
 for(const line of strokes){
  const [a,b=a]=line.points,tool=line.tool??'brush';
  if(tool==='fill'){flood(ctx,a[0],a[1],line.color);continue;}
  if(tool==='flip'){const copy=document.createElement('canvas');copy.width=copy.height=600;copy.getContext('2d').drawImage(ctx.canvas,0,0,600,600);ctx.save();ctx.translate(600,0);ctx.scale(-1,1);ctx.drawImage(copy,0,0);ctx.restore();continue;}
  ctx.lineWidth=line.size;ctx.strokeStyle=tool==='eraser'?'#fff4de':line.color;ctx.fillStyle=ctx.strokeStyle;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  if(tool==='rectangle')ctx.rect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
  else if(tool==='ellipse')ctx.ellipse((a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(.5,Math.abs(a[0]-b[0])/2),Math.max(.5,Math.abs(a[1]-b[1])/2),0,0,Math.PI*2);
  else if(tool==='triangle'){ctx.moveTo((a[0]+b[0])/2,a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(a[0],b[1]);ctx.closePath();}
  else if(tool==='line'){ctx.moveTo(...a);ctx.lineTo(...b);}
  else if(line.points.length===1){ctx.arc(a[0],a[1],line.size/2,0,Math.PI*2);ctx.fill();continue;}
  else{ctx.moveTo(...a);for(const point of line.points.slice(1))ctx.lineTo(...point);}
  ctx.stroke();
 }
}
function flood(ctx,x,y,color){
 x=Math.min(599,x);y=Math.min(599,y);const image=ctx.getImageData(0,0,600,600),d=image.data,start=(y*600+x)*4,target=d.slice(start,start+4),rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));if(rgb.every((v,i)=>Math.abs(v-target[i])<8))return;
 const seen=new Uint8Array(360000),stack=[y*600+x];
 while(stack.length){const n=stack.pop();if(seen[n])continue;seen[n]=1;const i=n*4;if(Math.abs(d[i]-target[0])+Math.abs(d[i+1]-target[1])+Math.abs(d[i+2]-target[2])>65)continue;d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];d[i+3]=255;const xx=n%600,yy=Math.floor(n/600);if(xx)stack.push(n-1);if(xx<599)stack.push(n+1);if(yy)stack.push(n-600);if(yy<599)stack.push(n+600);}
 ctx.putImageData(image,0,0);
}
