// Mẫu cảnh "Ông Tư" v4 — Bom duyệt mẫu 2027-01-02, rig khớp + đầu/mặt từng góc.
// Mở rộng 2027-01-02 (5 tập mới): thêm Út, đạo cụ chi tiết tuoi/tia/bon/bay/co.
// HÌNH: vuon | vuon-buoi | macro-ong | vuon-mua | trong-nha | san | duong-lang | cho
// THẺ: cuChiOng|cuChiBa|cuChiUt|daoCuPhu|nhãn (cũ 4 phần Ông/Bà vẫn chạy).
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `/* Thư viện Ông Tư v3 — rig khớp thật + thư viện cử chỉ (2027-01-02)
   Bom phán v2: "hoạt cảnh chưa có cử chỉ chuyển động nhân vật".
   v3 dựng lại nhân vật thành bộ xương FK tách khớp:
   đầu/cổ/thân, vai-khuỷu-cổ tay-bàn tay (2 tay), hông-gối-cổ chân-bàn chân
   (2 chân), đúng 1 cặp tay/chân. Góc quay liên tục theo yaw:
   trước 0, 3/4 ±35, nghiêng ±90, sau 180 — quay người thật bằng nội suy yaw.
   Cử chỉ gọi theo tên, đạo cụ bám bàn tay, miệng chỉ mở ở người nói.
   Hệ tọa độ chuẩn 720x1280, tự co theo canvas đích. */
(function (root) {
'use strict';
var W=720,H=1280,FONT='"Be Vietnam Pro","Segoe UI",sans-serif';
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,k){return a+(b-a)*k;}
function ease(k){k=clamp(k,0,1);return k*k*(3-2*k);}
function easeOut(k){k=clamp(k,0,1);return 1-Math.pow(1-k,3);}
function rnd(s){var v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v);}
function shade(hex,f){var p=hex.charAt(0)==='#'
  ?[1,3,5].map(function(i){return parseInt(hex.substr(i,2),16);})
  :hex.match(/\\d+/g).map(Number);
  return 'rgb('+p.map(function(v){return Math.round(clamp(v*f,0,255));}).join(',')+')';}
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);
  c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,Math.max(rx,0.1),Math.max(ry,0.1),rot||0,0,7);}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,Math.max(r,0.1),0,7);}
function line(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function curve(c,x1,y1,cx,cy,x2,y2){c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(cx,cy,x2,y2);c.stroke();}
function grad(c,x0,y0,x1,y1,stops){var g=c.createLinearGradient(x0,y0,x1,y1);
  stops.forEach(function(s){g.addColorStop(s[0],s[1]);});return g;}
function shadow(c,x,y,rx,ry,a){c.save();c.fillStyle='rgba(20,30,15,'+(a||0.28)+')';
  ell(c,x,y,rx,ry);c.fill();c.restore();}
function txt(c,s,x,y,size,col,align,weight){c.font=(weight||800)+' '+size+'px '+FONT;
  c.textAlign=align||'center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);}
function fitSize(c,s,maxW,size,weight){var z=size;
  c.font=(weight||800)+' '+z+'px '+FONT;
  while(c.measureText(s).width>maxW&&z>14){z-=2;c.font=(weight||800)+' '+z+'px '+FONT;}
  return z;}
function wrap(c,s,maxW,size,weight){c.font=(weight||700)+' '+size+'px '+FONT;
  var words=s.split(' '),lines=[],cur='';
  words.forEach(function(w){var t=cur?cur+' '+w:w;
    if(c.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});
  if(cur)lines.push(cur);return lines;}
function leaf(c,x,y,len,wid,ang,col){c.save();c.translate(x,y);c.rotate(ang);
  c.fillStyle=col;c.beginPath();c.moveTo(0,0);
  c.quadraticCurveTo(len*0.5,-wid,len,0);c.quadraticCurveTo(len*0.5,wid,0,0);c.fill();
  c.strokeStyle='rgba(20,70,30,.5)';c.lineWidth=2;line(c,4,0,len-4,0);c.restore();}
function fruit(c,x,y,r,col){var g=c.createRadialGradient(x-r*0.35,y-r*0.4,r*0.1,x,y,r);
  g.addColorStop(0,shade(col,1.35));g.addColorStop(1,shade(col,0.78));
  c.fillStyle=g;circ(c,x,y,r);c.fill();
  c.fillStyle='rgba(255,255,255,.55)';ell(c,x-r*0.34,y-r*0.42,r*0.2,r*0.12,-0.6);c.fill();
  leaf(c,x+2,y-r+2,r*0.85,r*0.3,-0.5,'#3f9e4d');}
function tree(c,x,y,s,seed,fruitCol){shadow(c,x,y+6,86*s,14*s,0.25);
  c.strokeStyle='#6b4a26';c.lineCap='round';c.lineWidth=20*s;
  curve(c,x,y,x-8*s,y-80*s,x+4*s,y-150*s);
  c.lineWidth=11*s;curve(c,x,y-92*s,x-46*s,y-140*s,x-72*s,y-176*s);
  curve(c,x,y-104*s,x+44*s,y-148*s,x+70*s,y-182*s);
  var blobs=[[0,-215,96],[-72,-180,66],[72,-184,68],[-34,-252,64],[40,-254,62]];
  blobs.forEach(function(b,i){var bx=x+b[0]*s,by=y+b[1]*s,br=b[2]*s;
    var g=c.createRadialGradient(bx-br*0.3,by-br*0.35,6,bx,by,br);
    g.addColorStop(0,'#5cb85e');g.addColorStop(1,'#2e7d3a');
    c.fillStyle=g;circ(c,bx,by,br);c.fill();});
  for(var i=0;i<26;i++){var a=rnd(seed+i)*6.28,d=rnd(seed+i*3)*92*s;
    leaf(c,x+Math.cos(a)*d,y-212*s+Math.sin(a)*d*0.72,26*s,9*s,a,'rgba(46,125,58,.8)');}
  if(fruitCol)for(var j=0;j<11;j++){var a2=rnd(seed+40+j)*6.28,d2=34*s+rnd(seed+60+j)*66*s;
    fruit(c,x+Math.cos(a2)*d2,y-208*s+Math.sin(a2)*d2*0.7,13*s,fruitCol);}}
function plant(c,x,y,s,seed){c.strokeStyle='#2e7d3a';c.lineCap='round';
  for(var i=0;i<7;i++){var a=-Math.PI/2+(i-3)*0.34,len=(58+rnd(seed+i)*36)*s;
    c.lineWidth=5*s;curve(c,x,y,x+Math.cos(a)*len*0.5,y+Math.sin(a)*len*0.6,
      x+Math.cos(a)*len,y+Math.sin(a)*len);
    leaf(c,x+Math.cos(a)*len,y+Math.sin(a)*len,30*s,11*s,a+0.5,i%2?'#43a854':'#358f45');}}
function basketProp(c,x,y,s,fruitCol){shadow(c,x,y+8*s,105*s,15*s,0.3);
  if(fruitCol)[[-52,-16],[-18,-30],[18,-30],[52,-16],[0,-46]].forEach(function(p){
    fruit(c,x+p[0]*s,y+p[1]*s,25*s,fruitCol);});
  var g=grad(c,x-100*s,y-8*s,x+100*s,y+78*s,[[0,'#c98d4b'],[1,'#96662c']]);
  c.fillStyle=g;c.beginPath();c.moveTo(x-104*s,y-10*s);c.lineTo(x+104*s,y-10*s);
  c.lineTo(x+80*s,y+74*s);c.quadraticCurveTo(x,y+90*s,x-80*s,y+74*s);c.closePath();c.fill();
  c.strokeStyle='#7a4f1e';c.lineWidth=3.4*s;
  [-64,-32,0,32,64].forEach(function(dx){line(c,x+dx*s,y-8*s,x+dx*0.78*s,y+76*s);});
  [14,40,64].forEach(function(dy){curve(c,x-98*s,y+dy*s,x,y+(dy+13)*s,x+98*s,y+dy*s);});
  c.fillStyle='#a87434';rr(c,x-110*s,y-24*s,220*s,24*s,11*s);c.fill();
  c.strokeStyle='#7a4f1e';rr(c,x-110*s,y-24*s,220*s,24*s,11*s);c.stroke();}
function cloud(c,x,y,s,col){c.fillStyle=col||'rgba(255,255,255,.92)';
  [[0,0,54],[-46,10,38],[48,10,42],[0,16,48]].forEach(function(p){
    ell(c,x+p[0]*s,y+p[1]*s,p[2]*s,p[2]*0.55*s);c.fill();});}
function sun(c,x,y,r){var g=c.createRadialGradient(x,y,8,x,y,r*3);
  g.addColorStop(0,'rgba(255,214,80,.9)');g.addColorStop(0.35,'rgba(255,190,60,.35)');
  g.addColorStop(1,'rgba(255,190,60,0)');c.fillStyle=g;circ(c,x,y,r*3);c.fill();
  c.fillStyle='#ffd93d';circ(c,x,y,r);c.fill();
  c.strokeStyle='#f4a900';c.lineWidth=4;circ(c,x,y,r);c.stroke();}

/* ================= NHÂN VẬT + RIG FK ================= */
var NHAN={
  ong:{ten:'Ông Tư',shirt:'#2e6fb7',pants:'#5b4632',skin:'#f2b183',hat:'mu',glasses:true,mustache:true,cao:1},
  ba:{ten:'Bà Tư',shirt:'#8e5bb5',pants:'#33302e',skin:'#f6c39a',hat:'khan',cao:0.94},
  ut:{ten:'Út',shirt:'#e07b39',pants:'#3d5a80',skin:'#f6c39a',hat:'none',glasses:true,cao:0.88}};
/* Tư thế gốc: góc độ tuyệt đối của từng đoạn (0=phải, 90=xuống, 180=trái, -90=lên) */
function tuTheGoc(){return{
  hongX:0,hongY:0,nghiengThan:0,nghiengDau:0,gatDau:0,quayDau:0,
  tayTrai:[104,98],tayPhai:[76,82],chanTrai:[97,93],chanPhai:[83,87],
  coTayTrai:0,coTayPhai:0};}
function tronTuThe(a,b,k){var o={};k=ease(k);
  Object.keys(a).forEach(function(key){
    if(Array.isArray(a[key]))o[key]=[lerp(a[key][0],b[key][0],k),lerp(a[key][1],b[key][1],k)];
    else o[key]=lerp(a[key],b[key],k);});return o;}
function apDung(p,extra){Object.keys(extra).forEach(function(k){p[k]=extra[k];});return p;}
function daoDong(t,toc,pha){return Math.sin(t*toc+(pha||0));}

/* Thư viện cử chỉ: mỗi cử chỉ là hàm(t) -> {tuThe, daoCu, bieuCam?}
   t = giây trong cảnh; chuyển động liên tục, có anticipation/follow-through. */
var CU_CHI={
'dung-yen':function(t){var p=tuTheGoc(),th=daoDong(t,1.6);
  p.nghiengThan=th*1.2;p.tayTrai=[104+th*2,98+th*3];p.tayPhai=[76-th*2,82-th*3];
  p.hongY=th*1.5;return{tuThe:p};},
'chao-vay':function(t){var p=tuTheGoc(),v=daoDong(t,7);
  var len=easeOut(clamp(t*2.4,0,1));
  p.tayPhai=[lerp(76,-64,len),lerp(82,-96+v*26,len)];
  p.nghiengThan=-3*len;p.nghiengDau=4*len;p.gatDau=daoDong(t,3.5)*3;
  return{tuThe:p,bieuCam:'vui'};},
'chi-tay':function(t){var p=tuTheGoc(),len=easeOut(clamp(t*3,0,1));
  var nhip=Math.max(0,daoDong(t,4.4))*7*len;
  p.tayPhai=[lerp(76,-8-nhip,len),lerp(82,-4-nhip,len)];
  p.tayTrai=[112,66];p.nghiengThan=5*len;p.quayDau=22*len;
  return{tuThe:p,bieuCam:'noi'};},
'giai-thich':function(t){var p=tuTheGoc(),a=daoDong(t,3.4),b=daoDong(t,3.4,Math.PI);
  p.tayTrai=[146+a*16,104+a*26];p.tayPhai=[34+b*16,76+b*26];
  p.nghiengThan=a*2.4;p.gatDau=daoDong(t,3.4,1)*4;p.hongY=Math.abs(a)*-2;
  return{tuThe:p,bieuCam:'noi'};},
'gai-dau':function(t){var p=tuTheGoc(),g=daoDong(t,9);
  var len=easeOut(clamp(t*2.6,0,1));
  p.tayPhai=[lerp(76,-48,len),lerp(82,-158+g*13,len)];
  p.tayTrai=[108,74];p.nghiengDau=7*len;p.quayDau=-14*len;p.nghiengThan=-3*len;
  return{tuThe:p,bieuCam:'nghi'};},
'khoanh-tay':function(t){var p=tuTheGoc(),len=easeOut(clamp(t*2.2,0,1));
  p.tayTrai=[lerp(104,58,len),lerp(98,4,len)];
  p.tayPhai=[lerp(76,122,len),lerp(82,176,len)];
  p.nghiengThan=-2*len;p.gatDau=daoDong(t,1.8)*2;
  return{tuThe:p,bieuCam:'nghi'};},
'chong-nanh':function(t){var p=tuTheGoc(),len=easeOut(clamp(t*2.6,0,1));
  p.tayTrai=[lerp(104,146,len),lerp(98,58,len)];
  p.tayPhai=[lerp(76,34,len),lerp(82,122,len)];
  p.nghiengThan=daoDong(t,2)*2;p.hongX=daoDong(t,2)*4;
  return{tuThe:p,bieuCam:'gian'};},
'ngac-nhien':function(t){var p=tuTheGoc();
  var bat=easeOut(clamp(t*5,0,1)),nhay=Math.sin(clamp(t*5,0,1)*Math.PI)*-9;
  p.tayTrai=[lerp(104,152,bat),lerp(98,-64,bat)];
  p.tayPhai=[lerp(76,28,bat),lerp(82,-116,bat)];
  p.nghiengThan=-6*bat;p.hongY=nhay;p.gatDau=-6*bat;
  return{tuThe:p,bieuCam:'ngac'};},
'cuoi-om-bung':function(t){var p=tuTheGoc(),c=Math.abs(daoDong(t,5.2));
  p.nghiengThan=13+c*7;p.gatDau=10+c*8;p.hongY=c*5;
  p.tayTrai=[64,16+c*8];p.tayPhai=[116,164-c*8];
  p.chanTrai=[102,94];p.chanPhai=[78,86];
  return{tuThe:p,bieuCam:'cuoi'};},
'buon-cui-dau':function(t){var p=tuTheGoc(),s=daoDong(t,1.5);
  p.nghiengThan=9;p.gatDau=17+s*2;p.tayTrai=[96,92];p.tayPhai=[84,88];
  p.hongY=4;return{tuThe:p,bieuCam:'buon'};},
'cam-so':function(t){var p=tuTheGoc(),s=daoDong(t,1.8);
  p.tayTrai=[80,42];p.tayPhai=[100,138];p.gatDau=13+s*2;p.nghiengThan=5;
  return{tuThe:p,daoCu:'so',bieuCam:'nghi'};},
'ghi-so':function(t){var p=tuTheGoc(),v=daoDong(t,10),v2=daoDong(t,10,1.4);
  p.tayTrai=[80,42];p.tayPhai=[98+v*3,132+v2*7];
  p.gatDau=15;p.nghiengThan=6;p.quayDau=8;
  return{tuThe:p,daoCu:'so-but',bieuCam:'nghi'};},
'cam-dien-thoai':function(t){var p=tuTheGoc(),s=daoDong(t,2.2);
  p.tayPhai=[46,58+s*3];p.tayTrai=[96,44+daoDong(t,5)*5];
  p.gatDau=8;p.quayDau=16;p.nghiengThan=4;
  return{tuThe:p,daoCu:'dien-thoai',bieuCam:'ngac'};},
'tuoi-cay':function(t){var p=tuTheGoc(),r=daoDong(t,2.6);
  p.tayPhai=[52+r*9,64+r*12];p.tayTrai=[112,84];
  p.nghiengThan=8+r*3;p.gatDau=9;p.quayDau=14;
  p.chanTrai=[104,95];p.chanPhai=[76,85];
  return{tuThe:p,daoCu:'binh-tuoi',bieuCam:'vui'};},
'cuoc-dat':function(t){var p=tuTheGoc();
  var pha=(t*0.85)%1,swing=pha<0.42?ease(pha/0.42):1-ease((pha-0.42)/0.58);
  /* anticipation: giơ cuốc lên chậm, bổ xuống nhanh */
  var luc=pha<0.42?-swing*0.55:0.45*(1-swing)+0.45;
  p.nghiengThan=6+luc*24;p.gatDau=6+luc*10;p.hongY=luc*9;
  p.tayTrai=[46+luc*34,30+luc*28];p.tayPhai=[88+luc*30,74+luc*26];
  p.chanTrai=[108,96];p.chanPhai=[70,84];
  return{tuThe:p,daoCu:'cuoc',bieuCam:'nghi'};},
'hai-qua':function(t){var p=tuTheGoc();
  var pha=(t*0.55)%1;
  var reach=pha<0.4?ease(pha/0.4):pha<0.55?1:1-ease((pha-0.55)/0.45);
  var keo=pha>=0.55&&pha<0.8?Math.sin((pha-0.55)/0.25*Math.PI):0;
  p.tayPhai=[lerp(76,-78,reach),lerp(82,-88+keo*26,reach)];
  p.tayTrai=[70,24];p.nghiengThan=-4*reach+keo*5;p.gatDau=-11*reach+keo*9;
  p.hongY=-reach*5+keo*4;
  return{tuThe:p,daoCu:'thung-nho',bieuCam:'vui'};},
'be-thung':function(t){var p=tuTheGoc(),s=daoDong(t,2.4);
  p.tayTrai=[72,52];p.tayPhai=[108,128];p.nghiengThan=-5+s*1.6;
  p.hongY=Math.abs(s)*2.4;p.gatDau=5;
  return{tuThe:p,daoCu:'thung',bieuCam:'vui'};},
'can-ky':function(t){var p=tuTheGoc(),s=daoDong(t,2);
  p.tayPhai=[38,52+s*4];p.tayTrai=[104,60+daoDong(t,4)*6];
  p.nghiengThan=5;p.quayDau=18;p.gatDau=6;
  return{tuThe:p,daoCu:'can',bieuCam:'nghi'};},
'chi-sau-la':function(t){var p=tuTheGoc(),s=daoDong(t,4.6);
  p.tayTrai=[58,34];p.tayPhai=[66+s*4,40+s*6];
  p.nghiengThan=11;p.gatDau=13;p.quayDau=6;
  return{tuThe:p,daoCu:'la-sau',bieuCam:'ngac'};},
'dem-tien':function(t){var p=tuTheGoc(),d=daoDong(t,8);
  p.tayTrai=[70,26];p.tayPhai=[102+d*4,140+d*9];
  p.gatDau=15;p.nghiengThan=7;
  return{tuThe:p,daoCu:'tien',bieuCam:'vui'};},
'lac-dau':function(t){var p=tuTheGoc();
  p.quayDau=daoDong(t,5.4)*26;p.nghiengDau=daoDong(t,5.4,0.7)*5;
  p.tayTrai=[108,76];p.tayPhai=[72,104];
  return{tuThe:p,bieuCam:'nghi'};},
'gat-dau':function(t){var p=tuTheGoc();
  p.gatDau=6+Math.abs(daoDong(t,4.6))*11;p.nghiengThan=3;
  p.tayTrai=[104,98];p.tayPhai=[76,82];
  return{tuThe:p,bieuCam:'vui'};},
'cui-chao':function(t){var p=tuTheGoc();
  var pha=clamp(t/2.6,0,1);
  var k=pha<0.35?ease(pha/0.35):pha<0.65?1:1-ease((pha-0.65)/0.35);
  p.nghiengThan=k*30;p.gatDau=k*12;
  p.tayTrai=[104-k*8,98];p.tayPhai=[76+k*8,82];
  return{tuThe:p,bieuCam:'vui'};},
'ngoi':function(t){var p=tuTheGoc(),s=daoDong(t,1.7);
  p.hongY=52;p.chanTrai=[8,88];p.chanPhai=[2,92];
  p.tayTrai=[64,34];p.tayPhai=[116,146];p.nghiengThan=5+s*1.4;p.gatDau=8;
  return{tuThe:p,daoCu:'ghe',bieuCam:'nghi'};},
'di-bo':function(t){return{tuThe:tuTheDiBo(t,1)};},
'di-bo-be-thung':function(t){var p=tuTheDiBo(t,0.72);
  p.tayTrai=[72,52];p.tayPhai=[108,128];p.nghiengThan=-5;
  return{tuThe:p,daoCu:'thung',bieuCam:'vui'};}
};
function tuTheDiBo(t,doVung){var p=tuTheGoc();
  var pha=t*5.6,s=Math.sin(pha),c=Math.cos(pha);
  /* chân: đùi vung đối nghịch, gối gập khi nhấc chân, cổ chân bù */
  p.chanTrai=[90+s*30,90+s*30-Math.max(0,Math.sin(pha+0.7))*42];
  p.chanPhai=[90-s*30,90-s*30-Math.max(0,Math.sin(pha+Math.PI+0.7))*42];
  /* tay vung ngược chân cùng phía */
  p.tayTrai=[90-s*26*doVung,88-s*30*doVung];
  p.tayPhai=[90+s*26*doVung,92+s*30*doVung];
  p.hongY=-Math.abs(c)*6+2;p.hongX=c*3;
  p.nghiengThan=5+s*2.2;p.nghiengDau=-s*2.4;p.gatDau=2;
  return p;}

/* ---------- vẽ đoạn chi có khớp ---------- */
function diemKhop(x,y,len,gocDeg){var a=gocDeg*Math.PI/180;
  return[x+Math.cos(a)*len,y+Math.sin(a)*len];}
function veDoan(c,x1,y1,x2,y2,w1,w2,col,dark){
  var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  c.beginPath();
  c.moveTo(x1+nx*w1/2,y1+ny*w1/2);
  c.quadraticCurveTo((x1+x2)/2+nx*(w1+w2)/4,(y1+y2)/2+ny*(w1+w2)/4,x2+nx*w2/2,y2+ny*w2/2);
  c.quadraticCurveTo(x2+dx/L*w2*0.32,y2+dy/L*w2*0.32,x2-nx*w2/2,y2-ny*w2/2);
  c.quadraticCurveTo((x1+x2)/2-nx*(w1+w2)/4,(y1+y2)/2-ny*(w1+w2)/4,x1-nx*w1/2,y1-ny*w1/2);
  c.quadraticCurveTo(x1-dx/L*w1*0.3,y1-dy/L*w1*0.3,x1+nx*w1/2,y1+ny*w1/2);
  c.closePath();
  var g=c.createLinearGradient(x1+nx*w1/2,y1+ny*w1/2,x1-nx*w1/2,y1-ny*w1/2);
  g.addColorStop(0,shade(col,1.12));g.addColorStop(0.55,col);g.addColorStop(1,shade(col,dark||0.78));
  c.fillStyle=g;c.fill();
  c.strokeStyle=shade(col,0.58);c.lineWidth=2.6;c.stroke();}
function veBanTay(c,x,y,s,o,gocDeg,nam){
  c.save();c.translate(x,y);c.rotate(gocDeg*Math.PI/180);
  c.fillStyle=o.skin;c.strokeStyle=shade(o.skin,0.62);c.lineWidth=2.4*s;
  ell(c,0,0,15*s,13*s);c.fill();c.stroke();
  c.lineCap='round';c.strokeStyle=shade(o.skin,0.72);c.lineWidth=4.6*s;
  c.fillStyle=o.skin;
  if(nam){for(var i=0;i<4;i++){ell(c,(8-i*5.5)*s,-3*s,4.6*s,9*s,0.5);c.fill();c.stroke();}
    ell(c,-8*s,7*s,5*s,9*s,-0.7);c.fill();c.stroke();}
  else{for(var j=-1.5;j<=1.5;j++){ell(c,17*s,j*6*s,8.5*s,3.8*s,j*0.12);c.fill();c.stroke();}
    ell(c,8*s,13*s,8*s,4*s,0.7);c.fill();c.stroke();}
  c.restore();}
function veBanChan(c,x,y,s,o,gocDeg,lat){
  c.save();c.translate(x,y);c.rotate(clamp(gocDeg,-28,28)*Math.PI/180);
  c.fillStyle=o.skin;ell(c,7*s*lat,-8*s,19*s,9*s);c.fill();
  c.fillStyle='#7a4b24';ell(c,10*s*lat,-3*s,25*s,7*s);c.fill();
  c.strokeStyle='#5d3a14';c.lineWidth=3.2*s;c.lineCap='round';
  line(c,-4*s*lat,-11*s,13*s*lat,-4*s);
  c.restore();}

/* ---------- đầu / mặt v4: silhouette riêng từng góc, không bóp mặt chính diện ---------- */
function duongMat(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
  for(var i=1;i<pts.length-1;i++){var mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
    c.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);}
  c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);c.closePath();}
function veTai(c,x,y,s,o,huong){
  c.save();c.translate(x,y);c.scale(huong||1,1);
  c.fillStyle=shade(o.skin,0.96);c.strokeStyle=shade(o.skin,0.58);c.lineWidth=2.6*s;
  c.beginPath();c.moveTo(-2*s,-18*s);c.bezierCurveTo(13*s,-20*s,17*s,-4*s,12*s,10*s);
  c.bezierCurveTo(8*s,22*s,-4*s,24*s,-9*s,14*s);c.bezierCurveTo(-14*s,2*s,-12*s,-14*s,-2*s,-18*s);
  c.closePath();c.fill();c.stroke();
  c.strokeStyle=shade(o.skin,0.62);c.lineWidth=2.6*s;c.lineCap='round';
  c.beginPath();c.moveTo(2*s,-10*s);c.bezierCurveTo(9*s,-6*s,8*s,5*s,1*s,11*s);c.stroke();
  c.beginPath();c.moveTo(-3*s,1*s);c.quadraticCurveTo(3*s,3*s,2*s,8*s);c.stroke();
  c.restore();}
function veMat(c,x,y,s,o,cam,blink,lookX,lookY,scaleX){
  var ew=13.5*s*(scaleX||1);
  c.fillStyle='#fff';ell(c,x,y,ew,15*s*blink);c.fill();
  c.strokeStyle='rgba(80,45,20,.65)';c.lineWidth=2.4*s;ell(c,x,y,ew,15*s*blink);c.stroke();
  if(blink>0.5){c.fillStyle='#5a3a1a';circ(c,x+lookX,y+lookY,6.8*s);c.fill();
    c.fillStyle='#1c1208';circ(c,x+lookX,y+lookY,3.7*s);c.fill();
    c.fillStyle='#fff';circ(c,x+lookX-2.4*s,y-2.6*s+lookY,2.1*s);c.fill();}
  c.strokeStyle='#3d2a16';c.lineWidth=5.2*s;c.lineCap='round';
  c.beginPath();c.arc(x,y-2*s,ew*1.02,Math.PI*1.08,Math.PI*1.72);c.stroke();}
function veMay(c,x,y,s,cam,huong,len){
  var dy=cam==='buon'?4*s:cam==='ngac'?-7*s:cam==='gian'?5*s:0;
  var trong=cam==='gian'?8*s:cam==='buon'?-6*s:cam==='nghi'?3*s:0;
  c.strokeStyle='#3d2a16';c.lineWidth=6.6*s;c.lineCap='round';
  c.beginPath();c.moveTo(x-huong*(len||17)*s,y+dy-2*s);
  c.quadraticCurveTo(x,y+dy-8*s,x+huong*(len||17)*s,y+dy+trong-3*s);c.stroke();}
function hinhMieng(opt,t){
  if(!opt.noi)return null;
  if(opt.amTiet)return opt.amTiet;
  return ['a','e','o','m','a','i'][Math.floor(t*5.2)%6];}
function veMieng(c,x,y,s,cam,opt,t,profile,huong){
  var shape=hinhMieng(opt,t),open=shape?0.45+0.55*Math.abs(Math.sin(t*10.5)):0;
  c.strokeStyle='#8a3b1e';c.lineWidth=5*s;c.lineCap='round';
  if(profile){
    var mx=x,my=y;
    if(shape==='o'){c.fillStyle='#7a2d1a';ell(c,mx,my,7*s,10*s*open+4*s);c.fill();c.stroke();}
    else if(shape==='a'||shape==='e'||shape==='i'){
      c.fillStyle='#7a2d1a';c.beginPath();c.moveTo(mx-8*s,my-5*s);
      c.quadraticCurveTo(mx+7*s,my-3*s,mx+5*s,my+2*s);
      c.quadraticCurveTo(mx-1*s,my+(shape==='a'?11:7)*s*open,mx-8*s,my+5*s);c.closePath();c.fill();c.stroke();
      c.fillStyle='#fff';rr(c,mx-5*s,my-5*s,10*s,4.5*s,2*s);c.fill();}
    else if(cam==='buon'){curve(c,mx-9*s,my+8*s,mx,my+1*s,mx+9*s,my+7*s);}
    else if(cam==='gian'||shape==='m'){line(c,mx-9*s,my+2*s,mx+9*s,my);}
    else{curve(c,mx-10*s,my-2*s,mx+1*s,my+8*s,mx+11*s,my-3*s);}
    return;}
  if(shape){
    c.fillStyle='#7a2d1a';
    if(shape==='o'){ell(c,x,y+4*s,11*s,13*s*open+4*s);c.fill();c.stroke();}
    else if(shape==='m'){line(c,x-14*s,y+2*s,x+14*s,y+2*s);}
    else{var w=shape==='i'?19:shape==='e'?17:14,h=(shape==='a'?15:8)*open+4;
      ell(c,x,y+4*s,w*s,h*s);c.fill();c.stroke();
      c.fillStyle='#fff';rr(c,x-w*s*0.72,y-h*s*0.45,w*1.44*s,6*s,3*s);c.fill();
      if(shape==='a'){c.fillStyle='#c96a5a';ell(c,x,y+h*s*0.55,9*s,4.5*s);c.fill();}}
    return;}
  if(cam==='ngac'){c.fillStyle='#7a2d1a';ell(c,x,y+4*s,12*s,16*s);c.fill();c.stroke();}
  else if(cam==='buon'){c.beginPath();c.arc(x,y+17*s,19*s,Math.PI*1.18,Math.PI*1.82);c.stroke();}
  else if(cam==='gian'){line(c,x-15*s,y+3*s,x+15*s,y+1*s);}
  else if(cam==='cuoi'){c.fillStyle='#7a2d1a';c.beginPath();
    c.arc(x,y-9*s,25*s,Math.PI*0.1,Math.PI*0.9);
    c.quadraticCurveTo(x,y+15*s,x-23*s,y+2*s);c.closePath();c.fill();c.stroke();
    c.fillStyle='#fff';rr(c,x-18*s,y-4*s,36*s,9*s,4*s);c.fill();}
  else{c.beginPath();c.arc(x,y-14*s,24*s,Math.PI*0.16,Math.PI*0.84);c.stroke();
    if(cam==='vui'){c.fillStyle='rgba(255,255,255,.94)';c.beginPath();
      c.arc(x,y-14*s,24*s,Math.PI*0.23,Math.PI*0.77);
      c.quadraticCurveTo(x,y+2*s,x-21*s,y-4*s);c.closePath();c.fill();}}}
function veRia(c,x,y,s,profile,huong){
  c.strokeStyle='#46311d';c.lineCap='round';
  if(profile){c.lineWidth=8*s;
    c.beginPath();c.moveTo(x+huong*13*s,y-3*s);
    c.bezierCurveTo(x+huong*2*s,y-10*s,x-huong*18*s,y-7*s,x-huong*27*s,y+4*s);c.stroke();
    c.lineWidth=4.5*s;c.beginPath();c.moveTo(x+huong*10*s,y+2*s);
    c.quadraticCurveTo(x-huong*8*s,y-2*s,x-huong*22*s,y+7*s);c.stroke();return;}
  c.lineWidth=7.6*s;
  [-1,1].forEach(function(d){c.beginPath();c.moveTo(x+d*3*s,y);
    c.bezierCurveTo(x+d*18*s,y-7*s,x+d*31*s,y-5*s,x+d*38*s,y+5*s);c.stroke();});}
function veMu(c,x,y,s,o,yaw,huong){
  var ay=Math.abs(yaw),profile=ay>62&&ay<=112,back=ay>112;
  var cx=x+(profile?-huong*7*s:Math.sin(yaw*Math.PI/180)*7*s);
  var hw=(profile?76:back?88:92)*s;
  /* vành mũ phối cảnh: nghiêng thấy vành dài trước-sau, không còn đĩa chính diện */
  c.fillStyle=grad(c,cx-hw,y-58*s,cx+hw,y-34*s,[[0,'#c9a24f'],[0.5,'#ecd28c'],[1,'#b98f3e']]);
  c.beginPath();c.ellipse(cx,y-48*s,hw,(profile?17:15)*s,profile?-huong*0.05:0,0,7);c.fill();
  c.strokeStyle='#96742a';c.lineWidth=3.4*s;c.stroke();
  c.strokeStyle='rgba(150,116,42,.45)';c.lineWidth=2.2*s;
  [-0.72,-0.38,0,0.38,0.72].forEach(function(k){
    c.beginPath();c.ellipse(cx,y-48*s,hw*Math.abs(k||0.12),(profile?15:13)*s,0,Math.PI*0.08,Math.PI*0.92);c.stroke();});
  /* chóp mũ */
  var topX=cx+(profile?-huong*5*s:0);
  var hg=grad(c,cx-hw*0.72,y-138*s,cx+hw*0.72,y-48*s,[[0,'#eed38f'],[0.55,'#dbba68'],[1,'#b8943f']]);
  c.beginPath();c.moveTo(cx-hw*0.76,y-50*s);
  c.bezierCurveTo(cx-hw*0.74,y-112*s,topX-hw*0.34,y-140*s,topX,y-141*s);
  c.bezierCurveTo(topX+hw*0.38,y-140*s,cx+hw*0.76,y-110*s,cx+hw*0.76,y-50*s);
  c.quadraticCurveTo(cx,y-38*s,cx-hw*0.76,y-50*s);c.closePath();
  c.fillStyle=hg;c.fill();c.strokeStyle='#96742a';c.lineWidth=3.6*s;c.stroke();
  c.strokeStyle='rgba(150,116,42,.55)';c.lineWidth=2.5*s;
  for(var k=-3;k<=3;k++){c.beginPath();c.moveTo(cx+k*hw*0.21,y-50*s);
    c.quadraticCurveTo(cx+k*hw*0.17,y-96*s,topX+k*hw*0.035,y-134*s);c.stroke();}
  /* đai mũ ôm theo góc */
  c.fillStyle='#b3541e';c.beginPath();
  c.moveTo(cx-hw*0.76,y-66*s);c.quadraticCurveTo(cx,y-54*s,cx+hw*0.76,y-66*s);
  c.lineTo(cx+hw*0.74,y-45*s);c.quadraticCurveTo(cx,y-34*s,cx-hw*0.74,y-45*s);c.closePath();c.fill();
  c.strokeStyle='#7d3a12';c.lineWidth=2.8*s;c.stroke();
  if(!profile&&!back){c.fillStyle='#ffd93d';circ(c,cx+Math.sin(yaw*Math.PI/180)*30*s,y-55*s,8.4*s);c.fill();
    c.strokeStyle='#b8860b';c.lineWidth=2.4*s;circ(c,cx+Math.sin(yaw*Math.PI/180)*30*s,y-55*s,8.4*s);c.stroke();}
  if(profile){c.fillStyle='#ffd93d';circ(c,cx+huong*hw*0.68,y-56*s,7*s);c.fill();}}
function veKhan(c,x,y,s,o,yaw,huong){
  var ay=Math.abs(yaw),profile=ay>62&&ay<=112,back=ay>112;
  var cx=x+(profile?-huong*5*s:Math.sin(yaw*Math.PI/180)*6*s);
  var rw=(profile?58:back?72:70)*s;
  c.save();
  c.beginPath();
  c.moveTo(cx-rw,y-18*s);
  c.bezierCurveTo(cx-rw,y-76*s,cx-rw*0.45,y-96*s,cx,y-97*s);
  c.bezierCurveTo(cx+rw*0.55,y-96*s,cx+rw,y-74*s,cx+rw,y-20*s);
  c.quadraticCurveTo(cx+rw*0.35,y-38*s,cx,y-36*s);
  c.quadraticCurveTo(cx-rw*0.45,y-38*s,cx-rw,y-18*s);c.closePath();c.clip();
  c.fillStyle='#e88ca0';c.fillRect(cx-rw-8*s,y-104*s,rw*2+16*s,96*s);
  c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=6*s;
  for(var i=-7;i<=7;i++){line(c,cx+i*19*s,y-104*s,cx+i*19*s,y-8*s);}
  c.lineWidth=5*s;for(var j=0;j<6;j++)line(c,cx-rw-8*s,y-92*s+j*16*s,cx+rw+8*s,y-92*s+j*16*s);
  c.strokeStyle='rgba(192,57,43,.65)';c.lineWidth=2.8*s;
  for(var k=-7;k<=7;k++)line(c,cx+k*19*s+9*s,y-104*s,cx+k*19*s+9*s,y-8*s);
  /* bóng nếp khăn */
  c.fillStyle='rgba(150,55,80,.20)';
  c.beginPath();c.ellipse(cx-rw*0.55,y-58*s,rw*0.42,42*s,0.35,0,7);c.fill();
  c.restore();
  c.strokeStyle='#c25b76';c.lineWidth=3.6*s;
  c.beginPath();c.moveTo(cx-rw,y-18*s);
  c.bezierCurveTo(cx-rw,y-76*s,cx-rw*0.45,y-96*s,cx,y-97*s);
  c.bezierCurveTo(cx+rw*0.55,y-96*s,cx+rw,y-74*s,cx+rw,y-20*s);c.stroke();
  /* nút khăn: nghiêng nằm sau gáy, chính diện bên phải, sau ở giữa gáy */
  var kx=profile?cx-huong*rw*0.88:back?cx:cx+rw*0.92;
  var ky=profile?y-34*s:back?y-24*s:y-42*s;
  c.fillStyle='#d96b84';circ(c,kx,ky,16*s);c.fill();
  c.strokeStyle='#a84a62';c.lineWidth=2.8*s;circ(c,kx,ky,16*s);c.stroke();
  c.fillStyle='#e88ca0';
  if(back){[-1,1].forEach(function(d){c.beginPath();c.moveTo(kx,ky+8*s);
    c.quadraticCurveTo(kx+d*26*s,ky+30*s,kx+d*20*s,ky+62*s);
    c.quadraticCurveTo(kx+d*6*s,ky+44*s,kx-d*2*s,ky+16*s);c.closePath();c.fill();c.stroke();});}
  else{c.beginPath();c.moveTo(kx,ky+10*s);
    c.quadraticCurveTo(kx+(profile?-huong*20:22)*s,ky+38*s,kx+(profile?-huong*8:16)*s,ky+66*s);
    c.quadraticCurveTo(kx-8*s,ky+42*s,kx-12*s,ky+14*s);c.closePath();c.fill();c.stroke();}}
function veTocUt(c,x,y,s,yaw,huong){
  var ay=Math.abs(yaw),profile=ay>62&&ay<=112,back=ay>112;
  c.fillStyle='#2b2118';
  if(back){c.beginPath();c.ellipse(x,y-18*s,66*s,66*s,0,Math.PI,0);
    c.quadraticCurveTo(x+58*s,y+34*s,x+34*s,y+42*s);
    c.quadraticCurveTo(x,y+24*s,x-34*s,y+42*s);
    c.quadraticCurveTo(x-58*s,y+34*s,x-66*s,y-18*s);c.fill();}
  else if(profile){
    c.beginPath();c.moveTo(x-huong*48*s,y+18*s);
    c.bezierCurveTo(x-huong*56*s,y-42*s,x-huong*28*s,y-82*s,x+huong*8*s,y-88*s);
    c.bezierCurveTo(x+huong*38*s,y-90*s,x+huong*52*s,y-66*s,x+huong*46*s,y-42*s);
    c.bezierCurveTo(x+huong*28*s,y-58*s,x+huong*4*s,y-54*s,x-huong*10*s,y-38*s);
    c.bezierCurveTo(x-huong*24*s,y-22*s,x-huong*30*s,y+2*s,x-huong*34*s,y+24*s);
    c.quadraticCurveTo(x-huong*44*s,y+28*s,x-huong*48*s,y+18*s);c.fill();}
  else{
    var shift=Math.sin(yaw*Math.PI/180)*10*s;
    c.beginPath();c.moveTo(x-66*s,y-16*s);
    c.bezierCurveTo(x-68*s,y-72*s,x-34*s,y-94*s,x+shift,y-95*s);
    c.bezierCurveTo(x+42*s,y-94*s,x+68*s,y-70*s,x+66*s,y-18*s);
    c.bezierCurveTo(x+38*s,y-42*s,x+8*s,y-34*s,x-14*s,y-46*s);
    c.bezierCurveTo(x-38*s,y-58*s,x-54*s,y-42*s,x-66*s,y-16*s);c.fill();}
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=4.4*s;c.lineCap='round';
  if(profile)curve(c,x-huong*34*s,y-58*s,x-huong*4*s,y-76*s,x+huong*30*s,y-66*s);
  else if(!back)curve(c,x-42*s,y-64*s,x-4*s,y-82*s,x+38*s,y-70*s);}
function veDau(c,x,y,s,o,opt,yaw){
  var cam=opt.bieuCam||'vui',t=opt.t||0;
  var ay=Math.abs(yaw),huong=yaw>=0?1:-1;
  var profile=ay>62&&ay<=112,back=ay>112,ba4=ay>18&&ay<=62;
  var quay=(opt.quayDau||0)*s*0.4;
  var blink=((t*0.42+x*0.004)%3.6>3.46)?0.12:1;if(cam==='cuoi')blink=0.22;
  var lookX=clamp((opt.nhinX||0),-1,1)*4.5*s,lookY=clamp((opt.nhinY||0),-1,1)*3.5*s;
  /* cổ vai: cổ lệch về phía mặt khi nghiêng, có bóng hàm */
  var neckX=x+(profile?huong*2*s:Math.sin(yaw*Math.PI/180)*5*s);
  c.fillStyle=shade(o.skin,0.9);
  c.beginPath();c.moveTo(neckX-17*s,y+34*s);c.lineTo(neckX+17*s,y+34*s);
  c.quadraticCurveTo(neckX+20*s,y+66*s,neckX+30*s,y+78*s);
  c.lineTo(neckX-30*s,y+78*s);c.quadraticCurveTo(neckX-20*s,y+64*s,neckX-17*s,y+34*s);c.fill();
  c.fillStyle='rgba(120,65,30,.28)';
  c.beginPath();c.ellipse(neckX+(profile?huong*4*s:0),y+48*s,17*s,10*s,0,0,7);c.fill();
  var g=c.createRadialGradient(x-24*s,y-34*s,8,x,y,86*s);
  g.addColorStop(0,shade(o.skin,1.15));g.addColorStop(0.68,o.skin);g.addColorStop(1,shade(o.skin,0.9));
  c.fillStyle=g;c.strokeStyle='rgba(110,62,28,.5)';c.lineWidth=2.8*s;
  if(back){
    /* sau đầu: sọ tròn, tai hai bên, gáy tóc/khăn/mũ che, không mặt */
    veTai(c,x-62*s,y+6*s,s,o,-1);veTai(c,x+62*s,y+6*s,s,o,1);
    c.fillStyle=g;duongMat(c,[[x-58*s,y-44*s],[x-38*s,y-76*s],[x,y-84*s],[x+38*s,y-76*s],
      [x+58*s,y-44*s],[x+54*s,y+18*s],[x+34*s,y+58*s],[x,y+68*s],[x-34*s,y+58*s],[x-54*s,y+18*s]]);
    c.fill();c.stroke();
    if(o.hat==='none')veTocUt(c,x,y,s,yaw,huong);
    else if(o.hat==='khan')veKhan(c,x,y,s,o,yaw,huong);
    else veMu(c,x,y,s,o,yaw,huong);
    return;}
  if(profile){
    /* SILHOUETTE NGHIÊNG THIẾT KẾ RIÊNG: gáy -> đỉnh đầu -> trán -> sống mũi -> chóp mũi
       -> dưới mũi -> môi -> cằm -> hàm -> tai/gáy. Mặt hướng huong. */
    var P=function(dx,dy){return[x+huong*dx*s+quay,y+dy*s];};
    var pts=[P(-38,38),P(-50,6),P(-48,-30),P(-30,-62),P(2,-78),P(30,-72),P(42,-50),
      P(42,-28),P(36,-14),P(54,5),P(47,16),P(37,19),P(42,29),P(37,37),P(41,46),
      P(31,62),P(8,69),P(-16,61),P(-30,50),P(-38,46)];
    c.fillStyle=g;duongMat(c,pts);c.fill();c.stroke();
    /* má/hàm shading + nếp cười */
    c.fillStyle='rgba(214,120,70,.20)';
    c.beginPath();c.ellipse(x+huong*16*s+quay,y+28*s,22*s,17*s,huong*0.25,0,7);c.fill();
    c.fillStyle='rgba(244,130,130,.34)';circ(c,x+huong*22*s+quay,y+27*s,11*s);c.fill();
    /* tai đúng sau mắt, dưới đường kính */
    veTai(c,x-huong*13*s+quay,y+4*s,s,o,huong);
    /* mắt hạnh nhân nghiêng + mày theo trán */
    var ex=x+huong*24*s+quay,ey=y-9*s;
    veMay(c,ex,ey-19*s,s,cam,huong,16);
    c.fillStyle='#fff';c.beginPath();
    c.moveTo(ex-huong*13*s,ey);c.quadraticCurveTo(ex,ey-14*s*blink,ex+huong*14*s,ey-1*s);
    c.quadraticCurveTo(ex,ey+11*s*blink,ex-huong*13*s,ey);c.fill();
    c.strokeStyle='rgba(80,45,20,.65)';c.lineWidth=2.4*s;c.stroke();
    if(blink>0.5){c.fillStyle='#5a3a1a';circ(c,ex+huong*4*s+lookX,ey+lookY,6.4*s);c.fill();
      c.fillStyle='#1c1208';circ(c,ex+huong*4*s+lookX,ey+lookY,3.5*s);c.fill();
      c.fillStyle='#fff';circ(c,ex+huong*2*s+lookX,ey-3*s+lookY,2*s);c.fill();}
    c.strokeStyle='#3d2a16';c.lineWidth=5*s;c.lineCap='round';
    c.beginPath();c.moveTo(ex-huong*13*s,ey-1*s);
    c.quadraticCurveTo(ex,ey-15*s,ex+huong*14*s,ey-2*s);c.stroke();
    /* sống mũi + lỗ mũi */
    c.strokeStyle=shade(o.skin,0.58);c.lineWidth=3.4*s;
    curve(c,x+huong*39*s+quay,y-14*s,x+huong*50*s+quay,y+2*s,x+huong*42*s+quay,y+16*s);
    c.fillStyle=shade(o.skin,0.55);ell(c,x+huong*45*s+quay,y+14*s,3.4*s,2.4*s);c.fill();
    if(o.glasses){
      c.strokeStyle='rgba(40,32,24,.94)';c.lineWidth=4*s;
      c.beginPath();c.ellipse(ex+huong*2*s,ey,21*s,23*s,0,0,7);c.stroke();
      /* gọng kính chạy về tai, đệm mũi chạm sống mũi */
      line(c,ex-huong*19*s,ey-8*s,x-huong*12*s+quay,y-8*s);
      line(c,ex+huong*22*s,ey-5*s,x+huong*43*s+quay,y-2*s);
      c.lineWidth=3*s;curve(c,ex+huong*18*s,ey+8*s,x+huong*38*s+quay,y+10*s,x+huong*42*s+quay,y+14*s);}
    if(o.mustache)veRia(c,x+huong*34*s+quay,y+31*s,s,true,huong);
    veMieng(c,x+huong*36*s+quay,y+42*s,s,cam,opt,t,true,huong);
    /* cằm/hàm nhấn */
    c.strokeStyle='rgba(110,62,28,.4)';c.lineWidth=2.6*s;
    curve(c,x+huong*30*s+quay,y+62*s,x+huong*8*s+quay,y+68*s,x-huong*18*s+quay,y+54*s);
    if(o.hat==='mu')veMu(c,x+quay,y,s,o,yaw,huong);
    else if(o.hat==='khan')veKhan(c,x+quay,y,s,o,yaw,huong);
    else veTocUt(c,x+quay,y,s,yaw,huong);
    return;}
  /* chính diện / 3-4: 3/4 lệch trục mặt, mắt xa nhỏ hơn, mũi lệch, tai xa khuất dần */
  var shift=ba4?huong*13*s:quay;
  var far=ba4?0.72:1;
  if(!ba4||huong<0)veTai(c,x-63*s,y+7*s,s,o,-1);
  if(!ba4||huong>0)veTai(c,x+63*s,y+7*s,s,o,1);
  if(ba4)veTai(c,x-huong*58*s,y+7*s,s*0.82,o,-huong);
  var pts2=[[x-56*s,y-48*s],[x-34*s,y-78*s],[x+shift*0.4,y-86*s],[x+38*s,y-76*s],
    [x+57*s,y-44*s],[x+55*s,y+16*s],[x+38*s,y+54*s],[x+shift*0.55,y+70*s],
    [x-36*s,y+56*s],[x-55*s,y+14*s]];
  c.fillStyle=g;duongMat(c,pts2);c.fill();c.stroke();
  var fx=x+shift;
  c.fillStyle='rgba(244,130,130,.36)';
  circ(c,fx-39*s,y+27*s,12.5*s);c.fill();circ(c,fx+39*s,y+27*s,12.5*s);c.fill();
  var gap=ba4?23*s:26*s;
  var eNear=fx+huong*gap,eFar=fx-huong*gap;
  veMay(c,eFar,y-29*s,s,cam,-huong,ba4?13:17);
  veMay(c,eNear,y-29*s,s,cam,huong,17);
  veMat(c,eFar,y-4*s,s,o,cam,blink,lookX+(ba4?huong*2*s:0),lookY,far);
  veMat(c,eNear,y-4*s,s,o,cam,blink,lookX+(ba4?huong*2*s:0),lookY,1);
  if(o.glasses){c.strokeStyle='rgba(40,32,24,.92)';c.lineWidth=4*s;
    circ(c,eFar,y-4*s,(ba4?17:22)*s);c.stroke();circ(c,eNear,y-4*s,22*s);c.stroke();
    line(c,fx-gap*s+18*s,y-8*s,fx+gap*s-18*s,y-8*s);
    line(c,eNear+huong*21*s,y-9*s,x+huong*62*s,y-16*s);
    if(!ba4)line(c,eFar-huong*21*s,y-9*s,x-huong*62*s,y-16*s);}
  /* mũi: chính diện sống + cánh mũi; 3/4 nhô nhẹ về hướng quay */
  c.strokeStyle=shade(o.skin,0.58);c.lineWidth=3.8*s;c.lineCap='round';
  if(ba4){curve(c,fx+huong*5*s,y+2*s,fx+huong*17*s,y+17*s,fx+huong*6*s,y+28*s);
    c.fillStyle=shade(o.skin,0.55);ell(c,fx+huong*11*s,y+26*s,3.2*s,2.3*s);c.fill();}
  else{curve(c,fx+2*s,y+5*s,fx+8*s,y+20*s,fx,y+28*s);
    curve(c,fx-11*s,y+25*s,fx,y+31*s,fx+11*s,y+25*s);}
  if(o.mustache)veRia(c,fx+(ba4?huong*4*s:0),y+39*s,s,false,huong);
  veMieng(c,fx+(ba4?huong*4*s:0),y+48*s,s,cam,opt,t,false,huong);
  if(o.hat==='mu')veMu(c,x,y,s,o,yaw,huong);
  else if(o.hat==='khan')veKhan(c,x,y,s,o,yaw,huong);
  else veTocUt(c,x,y,s,yaw,huong);
}


/* ---------- đạo cụ bám tay ---------- */
function veDaoCu(c,ten,tay,s,o,t,ctx){
  /* tay: {trai:[x,y,goc], phai:[x,y,goc]} vị trí cổ tay thật */
  var L=tay.trai,R=tay.phai;
  if(ten==='so'||ten==='so-but'||ten==='ghe-so'){
    var cx=(L[0]+R[0])/2,cy=(L[1]+R[1])/2+34*s,w=118*s,h=86*s;
    c.save();c.translate(cx,cy);c.rotate(-0.06);
    shadow(c,0,h/2+10*s,w*0.52,13*s,0.3);
    c.fillStyle='#8a5a28';rr(c,-w/2-8*s,-h/2-6*s,w+16*s,h+14*s,12*s);c.fill();
    c.fillStyle=grad(c,-w/2,-h/2,w/2,h/2,[[0,'#fffaf0'],[1,'#f3e5c8']]);
    rr(c,-w/2,-h/2,w,h,9*s);c.fill();
    c.strokeStyle='rgba(160,120,70,.55)';c.lineWidth=2.2*s;line(c,0,-h/2+8*s,0,h/2-8*s);
    txt(c,'SỔ MÙA VỤ',0,-h/2+19*s,fitSize(c,'SỔ MÙA VỤ',w-36*s,19*s),'#7d3a12');
    c.strokeStyle='rgba(90,110,160,.65)';c.lineWidth=2*s;
    for(var i=0;i<4;i++){var yy=-h/2+40*s+i*17*s;
      line(c,-w/2+13*s,yy,-13*s,yy);line(c,13*s,yy,w/2-13*s,yy);}
    c.fillStyle='#b3541e';
    for(var j=0;j<5;j++){circ(c,0,-h/2+14*s+j*(h-28*s)/4,4.4*s);c.fill();}
    c.restore();
    if(ten!=='so'){ /* bút chì trong tay phải, đầu bút chạm trang */
      c.save();c.translate(R[0],R[1]);c.rotate(0.72);
      c.fillStyle='#f4a900';rr(c,-4.5*s,-52*s,9*s,58*s,4*s);c.fill();
      c.fillStyle='#f2d5a0';c.beginPath();c.moveTo(-4.5*s,6*s);c.lineTo(4.5*s,6*s);
      c.lineTo(0,20*s);c.closePath();c.fill();
      c.fillStyle='#333';c.beginPath();c.moveTo(-2*s,14*s);c.lineTo(2*s,14*s);
      c.lineTo(0,20*s);c.closePath();c.fill();
      c.fillStyle='#e88ca0';rr(c,-4.5*s,-60*s,9*s,9*s,3*s);c.fill();
      c.restore();}
  }
  else if(ten==='dien-thoai'){
    c.save();c.translate(R[0]+10*s,R[1]-30*s);c.rotate(-0.08);c.scale(0.62,0.62);
    shadow(c,0,86*s,52*s,11*s,0.3);
    c.fillStyle='#263238';rr(c,-46*s,-82*s,92*s,164*s,15*s);c.fill();
    c.fillStyle=grad(c,-40*s,-76*s,40*s,76*s,[[0,'#e8f6ff'],[1,'#cdeeda']]);
    rr(c,-40*s,-76*s,80*s,152*s,11*s);c.fill();
    txt(c,'GIÁ HÔM NAY',0,-58*s,15*s,'#1d5c38');
    [['Bưởi','25k'],['Cam','18k'],['Nhãn','32k']].forEach(function(r,i){
      c.fillStyle='#fff';rr(c,-34*s,-42*s+i*34*s,68*s,27*s,8*s);c.fill();
      txt(c,r[0]+' '+r[1],0,-28*s+i*34*s,14.5*s,'#264653');});
    c.fillStyle='#2f9e44';rr(c,-32*s,58*s,64*s,20*s,10*s);c.fill();
    txt(c,'GHI SỔ',0,68*s,12.5*s,'#fff');
    c.restore();
  }
  else if(ten==='binh-tuoi'){
    var nghieng=0.5+Math.sin(t*2.6)*0.16;
    c.save();c.translate(R[0],R[1]);c.rotate(nghieng);
    c.fillStyle='#3d8b8b';c.strokeStyle='#256b6b';c.lineWidth=3*s;
    c.beginPath();c.moveTo(-34*s,-6*s);c.lineTo(30*s,-6*s);c.lineTo(40*s,58*s);
    c.quadraticCurveTo(0,70*s,-30*s,58*s);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#256b6b';c.lineWidth=8*s;c.lineCap='round';
    curve(c,-30*s,4*s,-58*s,-26*s,-16*s,-34*s);
    c.lineWidth=9*s;line(c,28*s,16*s,78*s,-16*s);
    c.fillStyle='#57b8b8';ell(c,84*s,-19*s,17*s,10*s,0.7);c.fill();c.stroke();
    c.restore();
    /* tia nước từ vòi xuống luống */
    var vx=R[0]+Math.cos(nghieng-0.42)*92*s,vy=R[1]+Math.sin(nghieng-0.42)*92*s;
    c.strokeStyle='rgba(90,170,240,.75)';c.lineWidth=3.4*s;c.lineCap='round';
    for(var i2=0;i2<6;i2++){var ph=((t*1.7+i2/6)%1);
      var wx=vx+ph*66*s,wy=vy+ph*ph*150*s;
      line(c,wx,wy,wx+7*s,wy+15*s);}
    c.fillStyle='rgba(90,170,240,.5)';
    ell(c,vx+76*s,vy+158*s,44*s,9*s);c.fill();
  }
  else if(ten==='cuoc'){
    /* cán qua hai bàn tay, lưỡi cuốc ở đầu dưới */
    var dx=R[0]-L[0],dy=R[1]-L[1],L2=Math.hypot(dx,dy)||1,ux=dx/L2,uy=dy/L2;
    var dauX=L[0]-ux*56*s,dauY=L[1]-uy*56*s;
    var cuoiX=R[0]+ux*150*s,cuoiY=R[1]+uy*150*s;
    c.strokeStyle='#8a5a28';c.lineWidth=11*s;c.lineCap='round';
    line(c,dauX,dauY,cuoiX,cuoiY);
    c.strokeStyle='#c98d4b';c.lineWidth=5*s;line(c,dauX,dauY-3*s,cuoiX,cuoiY-3*s);
    c.save();c.translate(cuoiX,cuoiY);c.rotate(Math.atan2(uy,ux)+0.5);
    c.fillStyle='#7d8a96';c.strokeStyle='#55606a';c.lineWidth=2.6*s;
    c.beginPath();c.moveTo(-8*s,-16*s);c.lineTo(52*s,-4*s);c.lineTo(58*s,16*s);
    c.lineTo(2*s,14*s);c.closePath();c.fill();c.stroke();
    c.restore();
    /* đất văng khi bổ xuống */
    var pha=(t*0.85)%1;
    if(pha>0.42&&pha<0.72){c.fillStyle='#7a5230';
      for(var i3=0;i3<7;i3++){var a3=rnd(i3*7+Math.floor(t*0.85))*2.4-2.6;
        var d3=(pha-0.42)*260*s*(0.5+rnd(i3));
        circ(c,cuoiX+Math.cos(a3)*d3,cuoiY+Math.sin(a3)*d3*0.6,4.5*s);c.fill();}}
  }
  else if(ten==='thung'||ten==='thung-nho'){
    var sc=ten==='thung'?0.92:0.62;
    var cx2=ten==='thung'?(L[0]+R[0])/2:L[0]+6*s;
    var cy2=ten==='thung'?(L[1]+R[1])/2+16*s:L[1]+22*s;
    basketProp(c,cx2,cy2,s*sc,'#f59e0b');
  }
  else if(ten==='la-sau'){
    c.save();c.translate(L[0]+16*s,L[1]-8*s);c.rotate(-0.5);
    leaf(c,-74*s,34*s,168*s,56*s,0.25,'#43a854');
    leaf(c,-74*s,34*s,168*s,38*s,0.25,'rgba(94,196,110,.75)');
    c.fillStyle='#8bc34a';c.strokeStyle='#558b2f';c.lineWidth=2.4*s;
    for(var i4=0;i4<4;i4++){circ(c,6*s+i4*17*s,-8*s+Math.sin(i4*1.4)*7*s,11*s);c.fill();c.stroke();}
    c.fillStyle='#2e4a1e';circ(c,66*s,-12*s,3.4*s);c.fill();
    c.strokeStyle='#558b2f';c.lineWidth=2.6*s;c.lineCap='round';
    line(c,58*s,-20*s,68*s,-32*s);line(c,64*s,-18*s,78*s,-26*s);
    c.fillStyle='rgba(120,72,20,.65)';
    circ(c,-18*s,16*s,8*s);c.fill();circ(c,26*s,22*s,6*s);c.fill();
    c.restore();
  }
  else if(ten==='tien'){
    var cx3=(L[0]+R[0])/2,cy3=(L[1]+R[1])/2;
    for(var i5=0;i5<4;i5++){c.save();
      c.translate(cx3+(i5-1.5)*7*s,cy3-i5*4*s);c.rotate(-0.16+i5*0.09);
      c.fillStyle=i5%2?'#a8d8a8':'#8fce9e';c.strokeStyle='#4a7d54';c.lineWidth=2.2*s;
      rr(c,-44*s,-24*s,88*s,48*s,6*s);c.fill();c.stroke();
      c.strokeStyle='rgba(74,125,84,.7)';rr(c,-37*s,-17*s,74*s,34*s,5*s);c.stroke();
      txt(c,'100',0,0,19*s,'#2e5c3a');c.restore();}
  }
  else if(ten==='can'){
    var bx=ctx&&ctx.canX!=null?ctx.canX:R[0]+118*s;
    var by=ctx&&ctx.datY!=null?ctx.datY:R[1]+190*s;
    var chenh=Math.sin(t*2.2)*0.045;
    shadow(c,bx,by+8*s,130*s,15*s,0.3);
    c.fillStyle='#8a5a28';rr(c,bx-72*s,by-16*s,144*s,20*s,8*s);c.fill();
    c.strokeStyle='#6b4a26';c.lineWidth=11*s;c.lineCap='round';
    line(c,bx,by-14*s,bx,by-238*s);
    c.save();c.translate(bx,by-238*s);c.rotate(chenh);
    c.strokeStyle='#6b4a26';c.lineWidth=8*s;line(c,-108*s,0,108*s,0);
    c.fillStyle='#f4a900';circ(c,0,0,11*s);c.fill();
    [-108,108].forEach(function(dx,idx){
      c.strokeStyle='#7a6248';c.lineWidth=3.6*s;
      line(c,dx*s,0,(dx-40)*s,74*s);line(c,dx*s,0,(dx+40)*s,74*s);
      c.fillStyle='#c98d4b';c.beginPath();
      c.moveTo((dx-52)*s,74*s);c.quadraticCurveTo(dx*s,112*s,(dx+52)*s,74*s);
      c.closePath();c.fill();c.strokeStyle='#96662c';c.stroke();
      if(idx===0){fruit(c,(dx-22)*s,58*s,21*s,'#f59e0b');
        fruit(c,(dx+20)*s,58*s,21*s,'#f59e0b');fruit(c,dx*s,38*s,21*s,'#fb923c');}
      else{c.fillStyle='#5d6d7e';ell(c,(dx-18)*s,60*s,24*s,17*s);c.fill();
        ell(c,(dx+22)*s,60*s,24*s,17*s);c.fill();
        txt(c,'5kg',dx*s,44*s,17*s,'#334155');}});
    c.restore();
  }
}

/* ---------- vẽ nhân vật theo rig ---------- */
function veNhanVat(c,who,x,yChan,s,opt){
  opt=opt||{};var o=NHAN[who]||NHAN.ong;s=s*(o.cao||1);
  var t=opt.t||0;
  var cc=CU_CHI[opt.cuChi||'dung-yen']||CU_CHI['dung-yen'];
  var ket=cc(t),p=ket.tuThe;
  if(opt.tuThe)p=tronTuThe(p,opt.tuThe,opt.tronTuThe==null?1:opt.tronTuThe);
  var bieuCam=opt.bieuCam||ket.bieuCam||'vui';
  var daoCu=opt.daoCu!==undefined?opt.daoCu:ket.daoCu;
  var yaw=opt.yaw!=null?opt.yaw:({truoc:0,'ba4-trai':-35,'ba4-phai':35,
    'nghieng-trai':-90,'nghieng-phai':90,sau:180}[opt.goc||'truoc']||0);
  var lat=opt.lat?-1:1;
  var rad=yaw*Math.PI/180,cosY=Math.cos(rad);
  var beRong=0.5+0.5*Math.abs(cosY); /* thân hẹp dần khi nghiêng */
  var huongDi=opt.huongDi||(yaw>20?1:yaw<-20?-1:lat);
  c.save();c.translate(x,yChan);c.scale(lat,1);
  shadow(c,0,8*s,88*s*beRong+22*s,15*s,0.3);
  var hongX=p.hongX*s,hongY=-148*s+p.hongY*s;
  var lean=p.nghiengThan*Math.PI/180;
  var vaiY=hongY-116*s,vaiX=hongX+Math.sin(lean)*116*s;
  vaiY=hongY-Math.cos(lean)*116*s;
  var dauX=vaiX+Math.sin(lean+(p.nghiengDau)*Math.PI/180)*66*s;
  var dauY=vaiY-Math.cos(lean)*62*s+p.gatDau*s*0.55;
  /* điểm khớp */
  function khopTay(ben){ /* ben -1 trái, +1 phải */
    var goc=ben<0?p.tayTrai:p.tayPhai;
    var sx=vaiX+ben*47*s*beRong,sy=vaiY+10*s;
    var kx=diemKhop(sx,sy,62*s,goc[0]);
    var hx=diemKhop(kx[0],kx[1],58*s,goc[1]);
    return{ vai:[sx,sy],khuyu:kx,coTay:hx,goc:goc};}
  function khopChan(ben){
    var goc=ben<0?p.chanTrai:p.chanPhai;
    var hx2=hongX+ben*24*s*beRong,hy2=hongY+8*s;
    var kx=diemKhop(hx2,hy2,78*s,goc[0]);
    var fx=diemKhop(kx[0],kx[1],72*s,goc[1]);
    return{hong:[hx2,hy2],goi:kx,coChan:fx,goc:goc};}
  var tayT=khopTay(-1),tayP=khopTay(1),chanT=khopChan(-1),chanP=khopChan(1);
  var xaBen=Math.abs(yaw)>45?(yaw>0?-1:1):-1; /* phía xa khi nghiêng */
  function veChan(k,ben,xa){
    var col=xa?shade(o.pants,0.78):o.pants;
    veDoan(c,k.hong[0],k.hong[1],k.goi[0],k.goi[1],40*s,33*s,col,0.8);
    veDoan(c,k.goi[0],k.goi[1],k.coChan[0],k.coChan[1],31*s,23*s,col,0.8);
    c.fillStyle=shade(col,0.82);circ(c,k.goi[0],k.goi[1],10*s);c.fill();
    veBanChan(c,k.coChan[0],k.coChan[1]+13*s,s,o,k.goc[1]-90,huongDi);}
  function veTay(k,ben,xa){
    var ao=xa?shade(o.shirt,0.76):o.shirt;
    var da=xa?shade(o.skin,0.84):o.skin;
    veDoan(c,k.vai[0],k.vai[1],k.khuyu[0],k.khuyu[1],35*s,28*s,ao,0.78);
    c.fillStyle=shade(ao,0.62);circ(c,k.khuyu[0],k.khuyu[1],12*s);c.fill();
    veDoan(c,k.khuyu[0],k.khuyu[1],k.coTay[0],k.coTay[1],23*s,19*s,da,0.85);}
  var namDaoCu=!!daoCu;
  /* ghế khi ngồi: vẽ trước nhân vật */
  if(daoCu==='ghe'||daoCu==='ghe-so'){
    c.fillStyle='#8a5a28';c.strokeStyle='#6b4a26';c.lineWidth=3*s;
    rr(c,hongX-58*s,hongY+26*s,116*s,17*s,7*s);c.fill();c.stroke();
    rr(c,hongX-58*s,hongY-66*s,15*s,96*s,7*s);c.fill();c.stroke();
    [-44,40].forEach(function(dx){rr(c,hongX+dx*s,hongY+40*s,13*s,104*s,5*s);c.fill();c.stroke();});
  }
  /* chi phía xa */
  veChan(xaBen<0?chanT:chanP,xaBen,true);
  veTay(xaBen<0?tayT:tayP,xaBen,true);
  /* thân áo theo lean + yaw */
  var tw=60*s*beRong+12*s;
  var tg=grad(c,vaiX-tw,vaiY,vaiX+tw,hongY,
    [[0,shade(o.shirt,0.78)],[0.45,o.shirt],[1,shade(o.shirt,0.88)]]);
  c.beginPath();
  c.moveTo(vaiX-tw,vaiY+6*s);
  c.quadraticCurveTo(vaiX,vaiY-24*s,vaiX+tw,vaiY+6*s);
  c.quadraticCurveTo(hongX+tw*0.94,hongY-30*s,hongX+tw*0.86,hongY+22*s);
  c.quadraticCurveTo(hongX,hongY+38*s,hongX-tw*0.86,hongY+22*s);
  c.quadraticCurveTo(hongX-tw*0.94,hongY-30*s,vaiX-tw,vaiY+6*s);
  c.closePath();c.fillStyle=tg;c.fill();
  c.strokeStyle=shade(o.shirt,0.55);c.lineWidth=3.4*s;c.stroke();
  var sau=Math.abs(yaw)>112;
  if(!sau){
    var cxAo=vaiX+Math.sin(rad)*16*s;
    c.fillStyle=o.skin;c.beginPath();
    c.moveTo(cxAo-16*s*beRong,vaiY-8*s);c.lineTo(cxAo+16*s*beRong,vaiY-8*s);
    c.lineTo(cxAo,vaiY+24*s);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3.2*s;
    line(c,cxAo,vaiY+24*s,hongX+Math.sin(rad)*10*s,hongY+20*s);
    c.fillStyle='#fff8ea';
    for(var i=0;i<4;i++){circ(c,lerp(cxAo,hongX+Math.sin(rad)*10*s,(i+1)/4.4),
      vaiY+(42+i*27)*s,5*s);c.fill();}
    if(Math.abs(yaw)<70){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2.8*s;
      rr(c,cxAo+15*s,vaiY+50*s,27*s*beRong,31*s,5*s);c.stroke();}
  }else{
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=3*s;
    curve(c,vaiX-tw*0.7,vaiY+16*s,vaiX,vaiY+34*s,vaiX+tw*0.7,vaiY+16*s);
  }
  /* đầu (nghiêng theo lean + tilt) */
  c.save();c.translate(dauX,dauY);c.rotate((p.nghiengThan*0.55+p.nghiengDau)*Math.PI/180);
  veDau(c,0,0,s,o,{bieuCam:bieuCam,t:t,noi:opt.noi,quayDau:p.quayDau,
    nhinX:opt.nhinX,nhinY:opt.nhinY},yaw);
  c.restore();
  /* chi phía gần */
  veChan(xaBen<0?chanP:chanT,-xaBen,false);
  veTay(xaBen<0?tayP:tayT,-xaBen,false);
  /* đạo cụ bám cổ tay thật, rồi bàn tay nắm phủ lên */
  var tayDiem={trai:[tayT.coTay[0],tayT.coTay[1],tayT.goc[1]],
               phai:[tayP.coTay[0],tayP.coTay[1],tayP.goc[1]]};
  if(daoCu)veDaoCu(c,daoCu,tayDiem,s,o,t,{datY:0,canX:158*s});
  veBanTay(c,tayT.coTay[0],tayT.coTay[1],s,o,tayT.goc[1],namDaoCu);
  veBanTay(c,tayP.coTay[0],tayP.coTay[1],s,o,tayP.goc[1],namDaoCu);
  c.restore();
  return{dau:[x+lat*dauX,yChan+dauY],vai:[x+lat*vaiX,yChan+vaiY],
    tayTrai:[x+lat*tayT.coTay[0],yChan+tayT.coTay[1]],
    tayPhai:[x+lat*tayP.coTay[0],yChan+tayP.coTay[1]]};
}

/* ================= BỐI CẢNH ================= */
function nenVuon(c,t,sang){
  c.fillStyle=grad(c,0,0,0,H,sang?[[0,'#8fd3f4'],[0.45,'#cdeffd'],[0.62,'#e8f9d8']]
    :[[0,'#1d3557'],[0.5,'#2c5f7c'],[0.66,'#1e4634']]);
  c.fillRect(0,0,W,H);
  if(sang){sun(c,612,128,42);cloud(c,150,110,0.9);cloud(c,470,76,0.65);}
  else{c.fillStyle='#f8f3d8';circ(c,596,118,40);c.fill();
    c.fillStyle='#1d3557';circ(c,618,104,36);c.fill();
    c.fillStyle='rgba(255,255,255,.9)';
    for(var i=0;i<46;i++)circ(c,rnd(i*3)*W,rnd(i*7)*430,1.8+rnd(i)*1.8),c.fill();}
  c.fillStyle=sang?'#7fc96b':'#245c3a';c.beginPath();
  c.moveTo(0,560);c.quadraticCurveTo(200,470,420,545);
  c.quadraticCurveTo(600,600,720,540);c.lineTo(720,720);c.lineTo(0,720);c.closePath();c.fill();
  /* nhà */
  c.fillStyle=sang?'#fff3d6':'#e8dcc0';rr(c,52,452,168,128,8);c.fill();
  c.fillStyle='#b3541e';c.beginPath();c.moveTo(36,462);c.lineTo(136,392);
  c.lineTo(238,462);c.closePath();c.fill();
  c.fillStyle=sang?'#bfe8ff':'#ffd93d';rr(c,78,492,42,44,6);c.fill();rr(c,152,492,42,44,6);c.fill();
  c.fillStyle='#8a5a28';rr(c,118,512,38,68,6);c.fill();
  tree(c,612,618,1.05,7,'#f59e0b');tree(c,300,600,0.72,21,'#fb923c');
  /* luống phối cảnh */
  c.fillStyle=sang?'#5da24e':'#1c4a30';c.fillRect(0,660,W,H-660);
  for(var r=0;r<4;r++){var y0=700+r*132;
    c.fillStyle=r%2?(sang?'#6b4a26':'#4a3520'):(sang?'#7a5230':'#553d24');
    c.beginPath();c.moveTo(0,y0+66);c.lineTo(W,y0+30);c.lineTo(W,y0+104);
    c.lineTo(0,y0+142);c.closePath();c.fill();
    for(var px=36;px<W;px+=76)plant(c,px+rnd(r*9+px)*22,y0+58,0.72+r*0.1,r*31+px);}
}
function nenCho(c,t){
  c.fillStyle=grad(c,0,0,0,H,[[0,'#ffe9c4'],[0.5,'#fff6e0'],[1,'#f2dfba']]);
  c.fillRect(0,0,W,H);sun(c,96,112,38);cloud(c,520,90,0.8);
  [[186,'#c0392b','#fff'],[534,'#2f8f3e','#fff']].forEach(function(st,si){
    var x=st[0];
    c.fillStyle='#8a5a28';rr(c,x-152,560,304,190,10);c.fill();
    c.fillStyle='#a87434';rr(c,x-152,560,304,34,10);c.fill();
    for(var i=0;i<6;i++){c.fillStyle=i%2?st[2]:st[1];
      c.beginPath();c.moveTo(x-168+i*56,470);c.lineTo(x-140+i*56,392);
      c.lineTo(x-84+i*56,392);c.lineTo(x-112+i*56,470);c.closePath();c.fill();}
    c.strokeStyle='#7a4f1e';c.lineWidth=5;
    line(c,x-140,470,x-140,750);line(c,x+140,470,x+140,750);
    txt(c,si?'RAU VƯỜN':'CAM NGỌT',x,640,30,'#fff6e6');
    for(var j=0;j<4;j++)basketProp(c,x-108+j*72,532,0.34,si?'#84cc16':'#f59e0b');});
  c.fillStyle='#d9c39a';c.fillRect(0,750,W,H-750);
  c.strokeStyle='rgba(150,116,66,.5)';c.lineWidth=3;
  for(var y=800;y<H;y+=64)line(c,0,y,W,y);
  for(var x2=40;x2<W;x2+=110)line(c,x2,750,x2-30,H);
}
function nenTrongNha(c,t){
  c.fillStyle=grad(c,0,0,0,H,[[0,'#f7e8cf'],[0.68,'#eed9b8'],[1,'#d9b98a']]);
  c.fillRect(0,0,W,H);
  /* cửa sổ */
  c.fillStyle='#8a5a28';rr(c,56,150,220,290,12);c.fill();
  c.fillStyle=grad(c,66,160,266,430,[[0,'#aee3ff'],[1,'#e8f9d8']]);
  rr(c,68,162,196,266,9);c.fill();
  sun(c,214,222,26);tree(c,128,428,0.5,5,'#f59e0b');
  c.strokeStyle='#8a5a28';c.lineWidth=8;line(c,166,162,166,428);line(c,68,295,264,295);
  /* lịch mùa vụ */
  shadow(c,520,392,118,16,0.25);
  c.fillStyle='#fffaf0';rr(c,402,168,236,330,14);c.fill();
  c.fillStyle='#c0392b';rr(c,402,168,236,64,14);c.fill();
  txt(c,'LỊCH MÙA VỤ',520,201,31,'#fff');
  txt(c,'15',520,330,118,'#c0392b');
  txt(c,'ngày nữa thu hoạch',520,438,25,'#7d3a12');
  /* sàn gỗ + bàn */
  c.fillStyle='#b07a3e';c.fillRect(0,830,W,H-830);
  c.strokeStyle='rgba(110,70,30,.55)';c.lineWidth=3;
  for(var y=886;y<H;y+=56)line(c,0,y,W,y);
  for(var x=30;x<W;x+=118)line(c,x,830,x-24,H);
  c.fillStyle='#8a5a28';rr(c,120,872,480,34,10);c.fill();
  rr(c,150,906,26,150,8);c.fill();rr(c,544,906,26,150,8);c.fill();
  basketProp(c,612,838,0.52,'#f59e0b');
  plant(c,86,1010,1.1,44);
}
function nenSan(c,t){
  c.fillStyle=grad(c,0,0,0,H,[[0,'#9fdcf5'],[0.48,'#e6f7ff'],[0.64,'#eef7dc']]);
  c.fillRect(0,0,W,H);sun(c,620,118,42);cloud(c,170,104,0.85);
  tree(c,108,640,0.95,11,'#f59e0b');tree(c,632,626,0.85,17,'#ef4444');
  c.fillStyle='#7fc96b';c.fillRect(0,620,W,90);
  c.fillStyle='#d9b98a';c.fillRect(0,710,W,H-710);
  c.strokeStyle='rgba(150,116,66,.55)';c.lineWidth=3;
  for(var y=772;y<H;y+=62)line(c,0,y,W,y);
  for(var x=20;x<W;x+=104)line(c,x,710,x-26,H);
  [[104,'#c98d4b'],[626,'#a8b56a']].forEach(function(sa){
    c.fillStyle=sa[1];c.beginPath();
    c.moveTo(sa[0]-52,1010);c.quadraticCurveTo(sa[0]-58,884,sa[0],866);
    c.quadraticCurveTo(sa[0]+58,884,sa[0]+52,1010);c.closePath();c.fill();
    c.strokeStyle=shade(sa[1],0.65);c.lineWidth=3;c.stroke();
    c.strokeStyle='#7a4f1e';c.lineWidth=6;line(c,sa[0]-24,884,sa[0]+24,884);});
}
function nenDuongLang(c,t){
  c.fillStyle=grad(c,0,0,0,H,[[0,'#8fd3f4'],[0.46,'#d8f3ff'],[0.62,'#e8f9d8']]);
  c.fillRect(0,0,W,H);sun(c,108,116,40);cloud(c,470,92,0.8);
  tree(c,96,650,1.0,31,'#f59e0b');tree(c,640,638,0.92,37,'#fb923c');
  c.fillStyle='#6fbf5e';c.fillRect(0,640,W,H-640);
  c.fillStyle='#e3cf9f';c.beginPath();
  c.moveTo(268,H);c.lineTo(452,H);c.lineTo(398,650);c.lineTo(330,650);c.closePath();c.fill();
  c.strokeStyle='rgba(160,128,72,.6)';c.lineWidth=4;
  line(c,268,H,330,650);line(c,452,H,398,650);
  for(var i=0;i<9;i++){var y=690+i*64,w2=8+i*5;
    c.fillStyle='rgba(160,128,72,.5)';ell(c,364,y,w2,w2*0.4);c.fill();}
  for(var px=30;px<W;px+=64){if(px>240&&px<480)continue;
    plant(c,px,760+rnd(px)*330,0.8,px);}
  /* hàng rào */
  c.strokeStyle='#8a5a28';c.lineWidth=7;c.lineCap='round';
  line(c,0,700,252,682);line(c,478,682,720,700);
  for(var fx=16;fx<250;fx+=42)line(c,fx,664,fx,716);
  for(var fx2=492;fx2<720;fx2+=42)line(c,fx2,664,fx2,716);
}

function cayBuoi(c,x,y,s,seed){
  shadow(c,x,y+8,110*s,16*s,0.28);
  c.strokeStyle='#6b4a26';c.lineCap='round';c.lineWidth=20*s;
  curve(c,x,y,x-8*s,y-90*s,x-34*s,y-150*s);
  c.lineWidth=15*s;curve(c,x-6*s,y-70*s,x+34*s,y-110*s,x+62*s,y-158*s);
  c.lineWidth=12*s;curve(c,x-16*s,y-104*s,x-58*s,y-132*s,x-92*s,y-168*s);
  [[-92,-196,74],[-30,-238,88],[48,-224,82],[104,-176,66],[0,-168,78]].forEach(function(b,i){
    var bx=x+b[0]*s,by=y+b[1]*s,br=b[2]*s;
    var g=c.createRadialGradient(bx-br*0.35,by-br*0.4,6,bx,by,br);
    g.addColorStop(0,'#69c46a');g.addColorStop(0.65,'#2f8f3e');g.addColorStop(1,'#1e6b34');
    c.fillStyle=g;circ(c,bx,by,br);c.fill();
    for(var j=0;j<14;j++){leaf(c,bx+(rnd(seed+i*17+j)-0.5)*br*1.5,by+(rnd(seed+j*3+i)-0.5)*br*1.3,
      30*s,11*s,rnd(seed+j)*3,'rgba(120,220,120,.55)');}
  });
  /* quả bưởi xanh-vàng + hoa trắng */
  [[-118,-168],[-54,-252],[18,-196],[82,-238],[126,-150],[-8,-286],[58,-150]].forEach(function(f,i){
    fruit(c,x+f[0]*s,y+f[1]*s,24*s,i%3?'#a8c256':'#d9c84a');});
  for(var k=0;k<16;k++){var fx=x+(rnd(seed+k*7)-0.5)*250*s,fy=y-(150+rnd(seed+k*11)*140)*s;
    c.fillStyle='#fffdf2';for(var q=0;q<5;q++){var a=q/5*6.28;
      ell(c,fx+Math.cos(a)*7*s,fy+Math.sin(a)*7*s,7*s,4.5*s,a);c.fill();}
    c.fillStyle='#ffd93d';circ(c,fx,fy,3.6*s);c.fill();}
}
function nenVuonBuoi(c,t,mua){
  c.fillStyle=grad(c,0,0,0,H,mua?[[0,'#7fa8bd'],[0.45,'#b8d2dc'],[0.66,'#dcebd2']]
    :[[0,'#8fd3f4'],[0.45,'#d8f3ff'],[0.66,'#eaf9dc']]);c.fillRect(0,0,W,H);
  if(mua){cloud(c,150,104,1.15,'rgba(120,140,155,.92)');cloud(c,500,78,1.3,'rgba(100,122,140,.94)');
    cloud(c,350,140,0.95,'rgba(140,160,175,.9)');}
  else{sun(c,612,124,42);cloud(c,150,108,0.9);cloud(c,460,74,0.65);}
  c.fillStyle=mua?'#6fae72':'#7fc96b';c.beginPath();c.moveTo(0,570);
  c.quadraticCurveTo(220,486,430,552);c.quadraticCurveTo(600,598,720,545);
  c.lineTo(720,730);c.lineTo(0,730);c.closePath();c.fill();
  /* nhà + hàng rào tre + cổng vườn */
  c.fillStyle='#fff3d6';rr(c,44,462,150,116,8);c.fill();
  c.fillStyle='#b3541e';c.beginPath();c.moveTo(30,472);c.lineTo(119,404);c.lineTo(210,472);c.closePath();c.fill();
  c.fillStyle=mua?'#cfe4ee':'#bfe8ff';rr(c,66,498,38,40,6);c.fill();rr(c,138,498,38,40,6);c.fill();
  c.strokeStyle='#8a6a34';c.lineWidth=6;c.lineCap='round';
  line(c,0,664,720,640);line(c,0,696,720,672);
  for(var fx=14;fx<720;fx+=44)line(c,fx,632,fx,706);
  /* hàng bưởi xa parallax + gần */
  cayBuoi(c,118,742,0.62,31);cayBuoi(c,612,730,0.7,47);cayBuoi(c,366,700,0.5,59);
  c.fillStyle=mua?'#4d8a4e':'#5da24e';c.fillRect(0,716,W,H-716);
  /* lối đất + mương nước */
  c.fillStyle=mua?'#9a7a52':'#c9a86a';c.beginPath();
  c.moveTo(286,H);c.lineTo(438,H);c.lineTo(394,716);c.lineTo(336,716);c.closePath();c.fill();
  c.fillStyle=mua?'#7fb6c9':'#8fd0e8';c.beginPath();
  c.moveTo(0,1010);c.quadraticCurveTo(180,972,300,1018);c.lineTo(300,1076);
  c.quadraticCurveTo(150,1040,0,1086);c.closePath();c.fill();
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;
  for(var wv=0;wv<4;wv++)curve(c,26+wv*58,1028+wv*8,58+wv*58,1018+wv*8,92+wv*58,1030+wv*8);
  for(var r=0;r<3;r++){var y0=760+r*150;
    c.fillStyle=r%2?'#6b4a26':'#7a5230';c.beginPath();
    c.moveTo(0,y0+70);c.lineTo(268,y0+44);c.lineTo(268,y0+104);c.lineTo(0,y0+132);c.closePath();c.fill();
    c.beginPath();c.moveTo(456,y0+44);c.lineTo(W,y0+70);c.lineTo(W,y0+132);c.lineTo(456,y0+104);c.closePath();c.fill();
    for(var px=34;px<W;px+=72){if(px>250&&px<470)continue;plant(c,px,y0+62,0.78+r*0.12,r*31+px);}}
  cayBuoi(c,78,1046,0.94,71);cayBuoi(c,652,1032,0.9,83);
  /* giỏ, thang tre, dây đỏ/xanh thử cành */
  basketProp(c,612,1118,0.62,'#a8c256');
  c.strokeStyle='#c9a86a';c.lineWidth=9;line(c,96,1120,150,760);line(c,146,1120,196,770);
  c.lineWidth=6;for(var st=0;st<6;st++)line(c,104+st*8,1060-st*52,154+st*8,1066-st*52);
  c.strokeStyle='#e23b3b';c.lineWidth=7;curve(c,560,806,612,838,664,806);
  c.strokeStyle='#2f9e44';curve(c,36,820,84,850,132,820);
  if(mua){
    c.strokeStyle='rgba(210,235,250,.78)';c.lineWidth=3.4;c.lineCap='round';
    for(var i=0;i<130;i++){var rx=(rnd(i*13)*820+t*260)%820-50,ry=(rnd(i*29)*1320+t*760)%1320-20;
      line(c,rx,ry,rx-13,ry+34);}
    c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.6;
    for(var j=0;j<22;j++){var px2=rnd(j*17)*W,py2=760+rnd(j*23)*430,pr=8+((t*22+j*7)%20);
      c.beginPath();c.ellipse(px2,py2,pr,pr*0.32,0,0,7);c.stroke();}
    c.fillStyle='rgba(90,120,140,.16)';c.fillRect(0,0,W,H);
  }
}
function nenMacroOng(c,t){
  c.fillStyle=grad(c,0,0,W,H,[[0,'#dff5d8'],[0.55,'#bfe8b8'],[1,'#8fd07a']]);c.fillRect(0,0,W,H);
  /* lá bưởi macro mờ nền */
  for(var i=0;i<9;i++)leaf(c,rnd(i*7)*W,rnd(i*11)*H,340,120,rnd(i*3)*3,
    i%2?'rgba(47,143,62,.34)':'rgba(105,196,106,.4)');
  /* chùm hoa bưởi lớn */
  function hoa(x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);
    for(var q=0;q<5;q++){var a=q/5*6.283-1.57;
      c.save();c.rotate(a);c.fillStyle=grad(c,0,0,0,-120*s,[[0,'#fff6df'],[1,'#ffffff']]);
      c.beginPath();c.ellipse(0,-72*s,34*s,76*s,0,0,7);c.fill();
      c.strokeStyle='rgba(190,170,120,.5)';c.lineWidth=2.4*s;c.stroke();c.restore();}
    c.strokeStyle='#e8b93d';c.lineWidth=4*s;c.lineCap='round';
    for(var k=-4;k<=4;k++){curve(c,0,0,k*11*s,-42*s,k*15*s,-66*s);
      c.fillStyle='#f59e0b';circ(c,k*15*s,-68*s,7*s);c.fill();}
    c.fillStyle='#ffd93d';circ(c,0,-8*s,17*s);c.fill();c.restore();}
  hoa(190,360,1.05,-0.25);hoa(548,300,0.88,0.3);hoa(380,760,1.22,0.08);hoa(120,930,0.8,0.5);
  /* ong bay đường cong, cánh vỗ */
  var bx=360+Math.sin(t*1.7)*190,by=520+Math.sin(t*3.1)*86;
  c.strokeStyle='rgba(120,90,40,.4)';c.lineWidth=3;c.setLineDash([8,12]);
  c.beginPath();c.moveTo(90,650);c.bezierCurveTo(240,430,470,700,bx,by);c.stroke();c.setLineDash([]);
  c.save();c.translate(bx,by);c.rotate(Math.cos(t*1.7)*0.28);
  var flap=Math.sin(t*46)*0.55;
  c.fillStyle='rgba(230,248,255,.82)';c.strokeStyle='rgba(140,180,200,.8)';c.lineWidth=2.6;
  c.save();c.rotate(-0.7-flap);ell(c,-8,-42,58,22,-0.5);c.fill();c.stroke();c.restore();
  c.save();c.rotate(0.25+flap);ell(c,24,-40,52,20,0.45);c.fill();c.stroke();c.restore();
  var og=c.createRadialGradient(-18,-18,6,0,0,74);
  og.addColorStop(0,'#ffd93d');og.addColorStop(0.65,'#f4a900');og.addColorStop(1,'#c97a06');
  c.fillStyle=og;c.beginPath();c.ellipse(0,0,72,50,0,0,7);c.fill();
  c.strokeStyle='#8a5a06';c.lineWidth=3.4;c.stroke();
  c.save();c.beginPath();c.ellipse(0,0,72,50,0,0,7);c.clip();
  c.fillStyle='#33241a';[-38,-6,28].forEach(function(dx){
    c.beginPath();c.ellipse(dx,0,13,54,0.12,0,7);c.fill();});c.restore();
  c.fillStyle='#33241a';circ(c,72,-8,31);c.fill();
  c.fillStyle='#fff';circ(c,82,-18,11);c.fill();c.fillStyle='#1c1208';circ(c,85,-18,5.6);c.fill();
  c.strokeStyle='#33241a';c.lineWidth=5;c.lineCap='round';
  curve(c,88,-34,112,-62,132,-58);curve(c,78,-38,92,-70,112,-72);
  c.fillStyle='#33241a';circ(c,134,-57,6);c.fill();circ(c,114,-72,6);c.fill();
  c.lineWidth=6;[-34,-4,26].forEach(function(dx,i){
    curve(c,dx,42,dx-12,78,dx-26,104);curve(c,dx+16,42,dx+22,76,dx+12,102);});
  c.beginPath();c.moveTo(-70,0);c.lineTo(-96,8);c.lineTo(-70,16);c.closePath();
  c.fillStyle='#33241a';c.fill();c.restore();
  /* phấn hoa bay */
  c.fillStyle='rgba(255,217,61,.85)';
  for(var p=0;p<36;p++)circ(c,(rnd(p*19)*W+t*36)%W,(rnd(p*31)*H+Math.sin(t+p)*16+H)%H,3+rnd(p)*3),c.fill();
}

var BOI_CANH={
  'vuon':function(c,t){nenVuon(c,t,true);},
  'vuon-dem':function(c,t){nenVuon(c,t,false);},
  'vuon-buoi':function(c,t){nenVuonBuoi(c,t,false);},
  'vuon-mua':function(c,t){nenVuonBuoi(c,t,true);},
  'macro-ong':nenMacroOng,
  'cho':nenCho,'trong-nha':nenTrongNha,'san':nenSan,'duong-lang':nenDuongLang};

/* ---------- chữ cố định ---------- */
function textLayer(c,o){
  if(o.tieuDe){
    var ts=fitSize(c,o.tieuDe,600,44);
    c.font='800 '+ts+'px '+FONT;
    var tw=c.measureText(o.tieuDe).width+56;
    c.fillStyle='rgba(18,64,38,.92)';rr(c,(W-tw)/2,34,tw,72,36);c.fill();
    c.strokeStyle='#ffd93d';c.lineWidth=3;rr(c,(W-tw)/2,34,tw,72,36);c.stroke();
    txt(c,o.tieuDe,W/2,71,ts,'#fff6e6');
  }
  if(o.phuDe){
    var lines=wrap(c,o.phuDe,596,30,700).slice(0,3);
    var bh=lines.length*40+28;
    c.fillStyle='rgba(16,28,20,.88)';rr(c,42,H-bh-30,W-84,bh,22);c.fill();
    lines.forEach(function(ln,i){
      txt(c,ln,W/2,H-bh-30+14+20+i*40,fitSize(c,ln,596,30,700),'#fff6e6','center',700);});
  }
  if(o.nhanCuChi){
    var ns=fitSize(c,o.nhanCuChi,520,27);
    c.font='800 '+ns+'px '+FONT;
    var nw=c.measureText(o.nhanCuChi).width+44;
    c.fillStyle='rgba(255,248,234,.94)';rr(c,(W-nw)/2,122,nw,50,25);c.fill();
    c.strokeStyle='#b3541e';c.lineWidth=2.6;rr(c,(W-nw)/2,122,nw,50,25);c.stroke();
    txt(c,o.nhanCuChi,W/2,148,ns,'#7d3a12');
  }
}

/* API cảnh: mã lệnh chọn bối cảnh + danh sách nhân vật/góc/cử chỉ/biểu cảm/đạo cụ */
function veCanh(c,o){
  o=o||{};var t=o.t||0;
  var cv=c.canvas||{width:W,height:H};
  c.save();
  var sc=Math.min(cv.width/W,cv.height/H);
  c.translate((cv.width-W*sc)/2,(cv.height-H*sc)/2);c.scale(sc,sc);
  c.beginPath();c.rect(0,0,W,H);c.clip();
  var nen=BOI_CANH[o.boiCanh||'vuon'];
  if(!nen)throw new Error('Bối cảnh không có: '+o.boiCanh+
    ' (có: '+Object.keys(BOI_CANH).join(', ')+')');
  nen(c,t);
  (o.nhanVat||[]).slice().sort(function(a,b){return (a.y||0)-(b.y||0);})
    .forEach(function(nv){
      veNhanVat(c,nv.ai||'ong',nv.x==null?360:nv.x,nv.y==null?1080:nv.y,
        nv.s||1.15,{t:t,cuChi:nv.cuChi,bieuCam:nv.bieuCam,goc:nv.goc,yaw:nv.yaw,
          noi:nv.noi,daoCu:nv.daoCu,lat:nv.lat,nhinX:nv.nhinX,nhinY:nv.nhinY,
          tuThe:nv.tuThe,tronTuThe:nv.tronTuThe,huongDi:nv.huongDi});
    });
  textLayer(c,o);
  c.restore();
}

root.OngTuV4={
  veCanh:veCanh,veNhanVat:veNhanVat,
  CU_CHI:Object.keys(CU_CHI),BOI_CANH:Object.keys(BOI_CANH),
  NHAN_VAT:Object.keys(NHAN),
  BIEU_CAM:['vui','cuoi','ngac','buon','gian','nghi'],
  GOC:['truoc','ba4-trai','ba4-phai','nghieng-trai','nghieng-phai','sau'],
  DAO_CU:['so','so-but','dien-thoai','binh-tuoi','cuoc','thung','thung-nho',
    'la-sau','tien','can','ghe-so'],
  tuTheGoc:tuTheGoc,tronTuThe:tronTuThe,
  phienBan:'v4-20270102'
};
})(typeof window!=='undefined'?window:globalThis);

/* Adapter engine Ông Tư v4 mở rộng 5 tập (2027-01-02):
   THẺ mới: cuChiOng|cuChiBa|cuChiUt|daoCuPhu|nhãn (3 nhân vật, chỉ người
   nói nhép miệng). THẺ cũ 4 phần của tập bưởi vẫn chạy (Ông/Bà).
   Đạo cụ phụ là khung cảnh chi tiết đúng từng nhịp: tuoi-*, tia-*, bon-*,
   bay-*, co-*; không hiệu ứng trang trí, chuyển động chỉ ở đạo cụ thật
   (nước tưới, ruồi quanh bẫy, mưa xói đất, giun bò). */
function boDau(s){return String(s||"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim();}
function tachNhieu(s){return String(s||"").split("|").map(function(x){return x.trim();});}
function veDaoCuPhu(c,ma,lt){
  if(!ma)return;
  c.save();
  const _sc=(c.canvas?c.canvas.width:720)/720;c.scale(_sc,_sc);
  const bob=Math.sin(lt*2.2)*4;
  function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function txt(s,x,y,size,col){c.font='800 '+size+'px "Be Vietnam Pro","Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);}
  function circ(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
  function ell(x,y,rx,ry,rot,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);c.fill();}
  function line(x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||4;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
  function leaf(x,y,len,wid,ang,col){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fill();c.strokeStyle='rgba(20,70,30,.45)';c.lineWidth=2;c.beginPath();c.moveTo(3,0);c.lineTo(len-3,0);c.stroke();c.restore();}
  /* khung cảnh chi tiết */
  function panel(sky1,sky2){c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=14;c.shadowOffsetY=6;
    const g=c.createLinearGradient(0,196,0,576);g.addColorStop(0,sky1);g.addColorStop(1,sky2);
    c.fillStyle=g;rr(36,196,648,380,26);c.fill();c.restore();
    c.save();rr(36,196,648,380,26);c.clip();}
  function panelEnd(){c.restore();c.strokeStyle='rgba(255,248,234,.95)';c.lineWidth=5;rr(36,196,648,380,26);c.stroke();}
  function ground(col){c.fillStyle=col||'#7a5230';c.fillRect(36,492,648,84);
    c.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<26;i++)ell(60+i*25,516+((i*37)%48),13,4,0,'rgba(0,0,0,.13)');}
  function sun(x,y,r){const g=c.createRadialGradient(x,y,4,x,y,r*2.6);g.addColorStop(0,'rgba(255,220,90,.95)');g.addColorStop(1,'rgba(255,190,60,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.6,0,7);c.fill();circ(x,y,r,'#ffd93d');}
  function tag(x,y,col,s){line(x,y+58,x,y+6,'#8a5a2b',6);c.font='800 19px "Be Vietnam Pro","Segoe UI",sans-serif';const w=Math.max(124,c.measureText(s).width+26);c.fillStyle=col;rr(x-w/2,y-24,w,34,9);c.fill();c.strokeStyle='#fff8ea';c.lineWidth=3;rr(x-w/2,y-24,w,34,9);c.stroke();txt(s,x,y-6,19,'#fff');}
  function bed(x,y,w,opts){opts=opts||{};const soil=opts.soil||'#6b4423';
    c.fillStyle=soil;rr(x,y,w,64,16);c.fill();c.fillStyle='rgba(255,255,255,.10)';rr(x+8,y+6,w-16,16,8);c.fill();
    const n=opts.plants==null?6:opts.plants;
    for(let i=0;i<n;i++){const px=x+34+i*(w-68)/Math.max(n-1,1),py=y+8;
      const wilt=opts.wilt?14:0, yel=opts.yellow&&i<opts.yellow;
      for(let k=-2;k<=2;k++)leaf(px,py,44-Math.abs(k)*6,13,-Math.PI/2+k*.5+wilt*.02,yel&&k<0?'#d9b83a':(k%2?'#43a854':'#2e8b45'));
      if(opts.drops)for(let d=0;d<3;d++)ell(px-16+d*16,py-22-((d*13)%18),4,7,0,'rgba(120,200,255,.9)');}
    if(opts.tagCol)tag(x+w/2,y-64,opts.tagCol,opts.tagTxt||'');}
  function can(x,y,col,tilt){c.save();c.translate(x,y);c.rotate(tilt||0);
    c.fillStyle=col||'#2e7fb8';rr(-42,-34,84,74,14);c.fill();c.fillStyle='rgba(255,255,255,.25)';rr(-34,-26,20,58,9);c.fill();
    c.strokeStyle=col||'#2e7fb8';c.lineWidth=11;c.beginPath();c.moveTo(36,-16);c.lineTo(88,-48);c.stroke();
    circ(92,-50,13,'#f6c945');c.strokeStyle='#8a5a2b';c.lineWidth=8;c.beginPath();c.arc(-8,-42,30,Math.PI,0);c.stroke();
    txt('1 BÌNH',0,4,19,'#fff');c.restore();}
  function waterArc(x,y){c.strokeStyle='rgba(90,180,255,.85)';c.lineWidth=4;c.lineCap='round';
    for(let i=0;i<7;i++){const dx=i*17;c.beginPath();c.moveTo(x+dx,y);c.quadraticCurveTo(x+dx+16,y+34,x+dx+26,y+78+((lt*60+i*23)%22));c.stroke();}}
  function bucket(x,y,col,label){c.fillStyle=col;rr(x-44,y-38,88,80,10);c.fill();c.fillStyle='rgba(0,0,0,.18)';rr(x-44,y-38,88,16,8);c.fill();
    c.strokeStyle='#5b4632';c.lineWidth=6;c.beginPath();c.arc(x,y-38,40,Math.PI,0);c.stroke();if(label)txt(label,x,y+6,18,'#fff');}
  function so(lines){c.fillStyle='rgba(0,0,0,.18)';rr(152,252+bob,440,218,18);c.fill();c.fillStyle='#fff8e6';rr(140,238+bob,440,218,18);c.fill();c.strokeStyle='#8a5a2b';c.lineWidth=5;rr(140,238+bob,440,218,18);c.stroke();c.strokeStyle='rgba(90,140,190,.45)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(172,296+bob+i*34);c.lineTo(548,296+bob+i*34);c.stroke();}lines.forEach((s,i)=>txt(s,360,286+bob+i*48,i?31:37,i?'#31572c':'#7d3a12'));}
  function citrus(x,y,s,mode){s=s*0.88;y=y+18;/* mode: ram|vua|manh|choi|qua-vua|qua-it */
    line(x,y,x-6*s,y-120*s,'#6b4a26',20*s);line(x,y-70*s,x-70*s,y-140*s,'#6b4a26',11*s);line(x,y-80*s,x+72*s,y-150*s,'#6b4a26',11*s);
    if(mode==='manh'||mode==='choi'||mode==='qua-it'){/* thân lộ, vỏ sạm */
      ell(x,y-58*s,17*s,52*s,0,'#9c7a4a');ell(x+6*s,y-70*s,8*s,30*s,.2,'#7d5f36');}
    const blobs=mode==='ram'?[[0,-190,104],[-80,-152,72],[80,-156,74],[-38,-228,68],[42,-230,66]]
      :mode==='vua'||mode==='qua-vua'?[[0,-196,88],[-66,-158,58],[66,-160,60]]
      :[[-52,-176,46],[54,-182,48],[0,-222,42]];
    blobs.forEach(b=>{const g=c.createRadialGradient(x+(b[0]-b[2]*.3)*s,y+(b[1]-b[2]*.35)*s,6,x+b[0]*s,y+b[1]*s,b[2]*s);
      g.addColorStop(0,'#5cb85e');g.addColorStop(1,'#2e7d3a');c.fillStyle=g;c.beginPath();c.arc(x+b[0]*s,y+b[1]*s,b[2]*s,0,7);c.fill();});
    for(let i=0;i<22;i++){const a=i*2.4,d=(30+((i*53)%70))*s;leaf(x+Math.cos(a)*d,y-190*s+Math.sin(a)*d*.7,26*s,9*s,a,'rgba(46,125,58,.85)');}
    if(mode==='ram'){for(let i=0;i<5;i++)line(x-60*s+i*28*s,y-150*s,x-30*s+i*20*s,y-216*s,'#8a6a3a',6*s);} /* cành khô/chéo */
    if(mode==='choi'){for(let i=0;i<14;i++){const px=x-78*s+i*12*s;leaf(px,y-196*s-((i*29)%50)*s,34*s,10*s,-1.2+((i*17)%10)/8,'#8ee06a');}}
    const nq=mode==='qua-vua'?16:mode==='qua-it'?6:mode==='ram'?5:0;
    for(let i=0;i<nq;i++){const a=i*2.7,d=(36+((i*61)%66))*s,px=x+Math.cos(a)*d,py=y-188*s+Math.sin(a)*d*.72;
      const g=c.createRadialGradient(px-5,py-6,2,px,py,16*s);g.addColorStop(0,'#ffb347');g.addColorStop(1,'#e07b1e');c.fillStyle=g;c.beginPath();c.arc(px,py,15*s,0,7);c.fill();leaf(px+3,py-15*s,18*s,7*s,-.5,'#3f9e4d');}}
  function scissors(x,y,ang){c.save();c.translate(x,y);c.rotate(ang||0);
    c.strokeStyle='#cfd8dc';c.lineWidth=9;c.lineCap='round';
    c.beginPath();c.moveTo(-6,0);c.lineTo(74,-30);c.stroke();c.beginPath();c.moveTo(-6,0);c.lineTo(74,30);c.stroke();
    c.strokeStyle='#c0392b';c.lineWidth=8;c.beginPath();c.arc(-34,-24,19,0,7);c.stroke();c.beginPath();c.arc(-34,24,19,0,7);c.stroke();
    circ(-6,0,8,'#607d8b');c.restore();}
  function guava(x,y,s,opts){opts=opts||{};s=s*0.88;y=y+18;line(x,y,x-4*s,y-104*s,'#7a5a34',17*s);line(x,y-62*s,x-62*s,y-124*s,'#7a5a34',10*s);line(x,y-70*s,x+64*s,y-130*s,'#7a5a34',10*s);
    [[0,-168,86],[-66,-134,56],[66,-138,58]].forEach(b=>{const g=c.createRadialGradient(x+(b[0]-24)*s,y+(b[1]-26)*s,6,x+b[0]*s,y+b[1]*s,b[2]*s);g.addColorStop(0,'#6abe30');g.addColorStop(1,'#3d7a24');c.fillStyle=g;c.beginPath();c.arc(x+b[0]*s,y+b[1]*s,b[2]*s,0,7);c.fill();});
    for(let i=0;i<18;i++){const a=i*2.5,d=(28+((i*47)%62))*s;leaf(x+Math.cos(a)*d,y-164*s+Math.sin(a)*d*.7,24*s,8*s,a,'rgba(61,122,36,.85)');}
    const n=opts.fruit==null?10:opts.fruit;
    for(let i=0;i<n;i++){const a=i*2.9,d=(30+((i*57)%64))*s,px=x+Math.cos(a)*d,py=y-162*s+Math.sin(a)*d*.72;
      const g=c.createRadialGradient(px-5,py-6,2,px,py,17*s);g.addColorStop(0,'#e8f5b0');g.addColorStop(1,'#9cc24a');c.fillStyle=g;c.beginPath();c.arc(px,py,16*s,0,7);c.fill();
      if(opts.bagged&&i%2===0){c.fillStyle='rgba(255,250,220,.88)';rr(px-20*s,py-22*s,40*s,48*s,12*s);c.fill();c.strokeStyle='#c9a86a';c.lineWidth=2.5;rr(px-20*s,py-22*s,40*s,48*s,12*s);c.stroke();line(px,py-22*s,px,py-34*s,'#8a5a2b',4);}
      if(opts.stung&&i%3===0)circ(px+6*s,py-4*s,4.5*s,'#6b4423');}}
  function trap(x,y,flies){line(x,y-96,x,y-34,'#8a5a2b',4);
    c.fillStyle='rgba(255,220,90,.92)';rr(x-30,y-34,60,92,16);c.fill();c.fillStyle='#e07b1e';rr(x-16,y-52,32,20,7);c.fill();
    circ(x,y+2,13,'#7d3a12');txt('BẪY',x,y+38,17,'#7d3a12');
    for(let i=0;i<(flies||0);i++){const a=lt*3+i*1.7,px=x+Math.cos(a)*(52+((i*19)%26)),py=y-6+Math.sin(a*1.3)*36;
      ell(px,py,8,5,a,'#f6c945');ell(px-4,py-7,8,4,-.7,'rgba(255,255,255,.85)');ell(px+5,py-7,8,4,.7,'rgba(255,255,255,.85)');circ(px+7,py-1,3,'#c0392b');}}
  function fallen(x,y,n,bad){for(let i=0;i<n;i++){const px=x+i*44,py=y+((i*29)%16);
    const g=c.createRadialGradient(px-4,py-5,2,px,py,18);g.addColorStop(0,bad?'#d9c46a':'#e8f5b0');g.addColorStop(1,bad?'#8a7a2e':'#9cc24a');c.fillStyle=g;c.beginPath();c.arc(px,py,17,0,7);c.fill();
    if(bad)circ(px+6,py-3,4,'#5b4632');}}
  function pile(x,y,w,col,label,steam){c.fillStyle=col;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y-w*.72,x+w/2,y);c.closePath();c.fill();
    for(let i=0;i<16;i++)ell(x-w/2+18+((i*53)%(w-36)),y-8-((i*37)%Math.round(w*.34)),11,5,0,'rgba(0,0,0,.16)');
    if(steam)for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=5;c.lineCap='round';c.beginPath();
      const sx=x-40+i*40;c.moveTo(sx,y-w*.42);c.quadraticCurveTo(sx+14+Math.sin(lt*3+i)*6,y-w*.42-34,sx,y-w*.42-64);c.stroke();}
    if(label){c.font='800 20px "Be Vietnam Pro","Segoe UI",sans-serif';const w=c.measureText(label).width+28;c.fillStyle='rgba(40,26,12,.88)';rr(x-w/2,y+10,w,34,17);c.fill();txt(label,x,y+27,20,'#fff8ea');}}
  function worm(x,y){c.strokeStyle='#e08a9a';c.lineWidth=11;c.lineCap='round';c.beginPath();
    for(let i=0;i<=5;i++){const px=x+i*17,py=y+Math.sin(lt*5+i*1.2)*8;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
    c.strokeStyle='rgba(160,60,80,.6)';c.lineWidth=3;for(let i=1;i<5;i++)line(x+i*17,y-6+Math.sin(lt*5+i*1.2)*8,x+i*17,y+6+Math.sin(lt*5+i*1.2)*8,'rgba(160,60,80,.6)',3);}
  function grassRow(x,y,w,h,col){c.fillStyle='#6b4423';rr(x,y,w,58,14);c.fill();
    for(let i=0;i<Math.floor(w/13);i++){const px=x+10+i*13;leaf(px,y+6,h,5,-Math.PI/2+((i*23)%10-5)/9,col||'#43a854');}}
  function cracked(x,y,w){c.fillStyle='#a87c4f';rr(x,y,w,58,14);c.fill();c.strokeStyle='#6b4423';c.lineWidth=3.4;
    for(let i=0;i<7;i++){const px=x+22+i*(w-44)/6;c.beginPath();c.moveTo(px,y+8);c.lineTo(px+14,y+26);c.lineTo(px+2,y+44);c.lineTo(px+18,y+54);c.stroke();}}
  function hoe(x,y,ang){c.save();c.translate(x,y);c.rotate(ang||0);line(0,0,120,-70,'#8a5a2b',11);
    c.fillStyle='#607d8b';c.beginPath();c.moveTo(112,-86);c.lineTo(158,-64);c.lineTo(146,-26);c.lineTo(106,-44);c.closePath();c.fill();c.restore();}
  function basket(x,y,fruitCol,n){for(let i=0;i<(n==null?5:n);i++){const px=x-56+(i%4)*38,py=y-26-Math.floor(i/4)*30;
      const g=c.createRadialGradient(px-5,py-6,2,px,py,21);g.addColorStop(0,'#e8f5b0');g.addColorStop(1,fruitCol);c.fillStyle=g;c.beginPath();c.arc(px,py,20,0,7);c.fill();}
    c.fillStyle='#c98d4b';c.beginPath();c.moveTo(x-88,y-8);c.lineTo(x+88,y-8);c.lineTo(x+66,y+58);c.quadraticCurveTo(x,y+72,x-66,y+58);c.closePath();c.fill();
    c.strokeStyle='#7a4f1e';c.lineWidth=3.4;[-52,-26,0,26,52].forEach(dx=>line(x+dx,y-6,x+dx*.78,y+58,'#7a4f1e',3.4));
    c.fillStyle='#a87434';rr(x-94,y-22,188,22,10);c.fill();}
  function cart(x,y,label){c.fillStyle='#8a5a2b';rr(x-96,y-64,192,66,12);c.fill();pile(x,y-58,168,'#5b4632','',true);
    circ(x-58,y+22,24,'#37474f');circ(x+58,y+22,24,'#37474f');circ(x-58,y+22,9,'#cfd8dc');circ(x+58,y+22,9,'#cfd8dc');
    line(x+92,y-40,x+142,y-78,'#6b4a26',9);if(label)txt(label,x,y-8,20,'#fff');}
  function bigLeaf(x,y,yellow,drops){leaf(x,y,300,104,-.35,yellow?'#d9b83a':'#43a854');leaf(x+16,y+8,262,84,-.35,yellow?'#c9a82e':'#2e8b45');
    if(yellow)for(let i=0;i<6;i++)ell(x+60+i*36,y-24+((i*31)%44),15,9,.4,'#a87c1e');
    if(drops)for(let i=0;i<9;i++)ell(x+44+i*30,y-38+((i*41)%58),6,10,0,'rgba(140,210,255,.95)');}
  function roots(x,y,burnt){c.strokeStyle=burnt?'#7d3a12':'#e8dcc0';c.lineWidth=6;c.lineCap='round';
    for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+i*22,y+44,x+i*40,y+86);c.stroke();
      c.lineWidth=3.4;c.beginPath();c.moveTo(x+i*30,y+58);c.quadraticCurveTo(x+i*46,y+76,x+i*58,y+96);c.stroke();c.lineWidth=6;}}
  const P=ma.split('-'), ep=P[0], n=parseInt(P[1]||'0',10);
  /* ============ TẬP TƯỚI SÁNG/CHIỀU ============ */
  if(ep==='tuoi'){
    const sky=n===1?['#ffb26b','#ffe3b3']:n===6||n===15?['#aee3ff','#eaf9ff']:n===9?['#7ec8f7','#dff4ff']:['#8fd4f7','#e8f9ff'];
    panel(sky[0],sky[1]);ground('#7a5230');
    if(n===1){sun(588,268,34);txt('CHIỀU',588,330,24,'#7d3a12');bed(96,442,430,{plants:7});can(566,420,'#2e7fb8',-.18);waterArc(600,392);}
    else if(n===2){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ: SÁNG'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH: CHIỀU'});txt('HAI LUỐNG CẢI GIỐNG NHAU',360,268,30,'#14532d');}
    else if(n===3){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ: SÁNG'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH: CHIỀU'});can(360,330,'#2e7fb8',0);txt('CÙNG 1 BÌNH NƯỚC',360,246,27,'#14532d');}
    else if(n===4){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH'});pile(360,392,150,'#5b4632','CÙNG PHÂN Ủ',false);txt('CÙNG GIỐNG · CÙNG PHÂN',360,258,28,'#14532d');}
    else if(n===5){can(210,386,'#2e7fb8',-.15);bed(330,452,320,{plants:6});txt('MỖI LẦN: 1 BÌNH',210,286,28,'#14532d');txt('SỜ ĐẤT TRƯỚC KHI TƯỚI',500,300,25,'#7d3a12');}
    else if(n===6){sun(120,262,30);txt('SÁNG SỚM',150,322,23,'#7d3a12');bed(150,452,420,{tagCol:'#e23b3b',tagTxt:'ĐỎ: SÁNG'});ell(360,430,120,20,0,'rgba(90,60,30,.55)');txt('ĐẤT CÒN ẨM VỪA TAY',360,300,28,'#14532d');}
    else if(n===7){bigLeaf(120,470,true,true);tag(560,300,'#2e9e5b','XANH: CHIỀU');txt('LÁ ƯỚT QUA ĐÊM',360,258,30,'#7d3a12');txt('LÁ DƯỚI VÀNG DẦN',360,540,25,'#ffe9a8');}
    else if(n===8){bigLeaf(110,462,true,true);circ(520,360,74,'rgba(255,255,255,.35)');c.strokeStyle='#37474f';c.lineWidth=10;c.beginPath();c.arc(520,360,74,0,7);c.stroke();line(572,414,636,478,'#8a5a2b',16);txt('LÁ ƯỚT LÂU DỄ BỆNH',330,262,29,'#14532d');}
    else if(n===9){sun(360,262,40);txt('TRƯA NẮNG GẮT',360,338,27,'#c0392b');bed(70,462,258,{wilt:true,tagCol:'#e23b3b',tagTxt:'ĐỎ'});bed(392,462,258,{wilt:true,tagCol:'#2e9e5b',tagTxt:'XANH'});}
    else if(n===10){c.fillStyle='#a87c4f';rr(110,300,500,86,18);c.fill();txt('MẶT ĐẤT KHÔ',360,342,27,'#5b4632');c.fillStyle='#5b3a1e';rr(110,392,500,110,18);c.fill();txt('DƯỚI MẶT ĐẤT CÒN ẨM',360,448,28,'#fff8ea');roots(190,392,false);}
    else if(n===11){bed(150,462,420,{plants:7});can(150,356,'#2e7fb8',.5);waterArc(196,330);txt('TƯỚI VÀO GỐC',430,282,31,'#14532d');txt('TRÁNH ƯỚT LÁ LÚC TỐI',430,330,24,'#7d3a12');}
    else if(n===12){bed(70,452,258,{yellow:1,tagCol:'#e23b3b',tagTxt:'SÁNG: 3 LÁ VÀNG'});bed(392,452,258,{yellow:5,tagCol:'#2e9e5b',tagTxt:'CHIỀU: 9 LÁ VÀNG'});txt('ĐẾM SAU 1 TUẦN (MINH HỌA)',360,262,28,'#14532d');}
    else if(n===13){sun(120,262,30);bed(150,452,420,{plants:7});can(596,430,'#2e7fb8',0);txt('DẬY SỚM TƯỚI',360,282,33,'#14532d');txt('CHIỀU: CHỈ TƯỚI GỐC NẾU ĐẤT THẬT KHÔ',360,332,23,'#7d3a12');}
    else if(n===14){bed(70,462,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ'});bed(392,462,258,{tagCol:'#2e9e5b',tagTxt:'XANH'});txt('GIỚI HẠN: 1 TUẦN · 2 LUỐNG',360,272,29,'#14532d');txt('ĐẤT/CÂY KHÁC → KẾT QUẢ CÓ THỂ KHÁC',360,322,23,'#7d3a12');}
    else if(n===15){sun(596,262,32);bed(96,442,430,{plants:7});can(580,428,'#2e7fb8',-.15);txt('TƯỚI ĐÚNG LÚC, CÂY KHỎE',330,272,31,'#14532d');}
    panelEnd();c.restore();return;
  }
  /* ============ TẬP TỈA CÀNH CAM ============ */
  if(ep==='tia'){
    panel('#8fd4f7','#eaf9ff');ground('#7a9a4a');sun(612,258,30);
    if(n===1){citrus(300,520,1.15,'ram');scissors(548,392,-.4);txt('TÁN CAM RẬM',300,252,30,'#14532d');}
    else if(n===2){citrus(196,522,.92,'ram');citrus(524,522,.92,'ram');tag(196,300,'#e23b3b','ĐỎ: TỈA VỪA');tag(524,300,'#2e9e5b','XANH: TỈA MẠNH');}
    else if(n===3){citrus(196,522,.92,'vua');citrus(524,522,.92,'manh');tag(196,300,'#e23b3b','ĐỎ: CÀNH KHÔ/CHÉO');tag(524,300,'#2e9e5b','XANH: TỈA MẠNH');}
    else if(n===4){citrus(220,522,.95,'vua');scissors(520,330,-.3);txt('CẮT CHỖ NÀO, GHI CHỖ ĐÓ',430,262,27,'#14532d');tag(220,300,'#e23b3b','ĐỎ');}
    else if(n===5){citrus(250,522,1,'vua');scissors(500,360,-.5);txt('KÉO SẠCH · CẮT GỌN',470,262,28,'#14532d');txt('KHÔNG PHẠM THÂN',470,306,24,'#7d3a12');}
    else if(n===6){citrus(360,528,1.1,'choi');tag(360,268,'#2e9e5b','XANH: CHỒI NON TUA TỦA');}
    else if(n===7){citrus(360,528,1.1,'choi');txt('TỈA MẠNH CÂY MỚI SUNG?',360,258,30,'#14532d');}
    else if(n===8){citrus(250,522,1,'choi');txt('CHỒI LÁ NHIỀU',520,300,29,'#14532d');txt('CHƯA CHẮC QUẢ NHIỀU',520,350,26,'#c0392b');txt('SỨC DỒN NUÔI LÁ',520,400,24,'#7d3a12');}
    else if(n===9){citrus(360,528,1.1,'qua-vua');tag(360,258,'#e23b3b','ĐỎ: NẮNG LỌT GIỮA TÁN');for(let i=0;i<4;i++)line(180+i*120,240,300+i*70,420,'rgba(255,210,80,.55)',10);}
    else if(n===10){citrus(300,528,1.1,'manh');sun(560,286,42);txt('NẮNG CHIẾU THẲNG THÂN',430,470,26,'#c0392b');txt('VỎ SẠM DẦN',430,516,24,'#7d3a12');}
    else if(n===11){citrus(196,522,.92,'qua-vua');citrus(524,522,.92,'manh');txt('MỞ CỬA CHO NẮNG GIÓ',360,256,29,'#14532d');txt('KHÔNG LỘT SẠCH ÁO CÂY',360,302,25,'#7d3a12');}
    else if(n===12){citrus(196,522,.92,'qua-vua');citrus(524,522,.92,'qua-it');tag(196,286,'#e23b3b','VỪA: 42 QUẢ');tag(524,286,'#2e9e5b','MẠNH: 28 QUẢ');txt('ĐẾM VƯỜN NHÀ (MINH HỌA)',360,246,25,'#14532d');}
    else if(n===13){citrus(300,522,1.05,'qua-vua');basket(566,478,'#8a6a3a',0);scissors(566,360,.4);txt('TỈA VỪA TAY',300,256,31,'#14532d');}
    else if(n===14){citrus(196,522,.92,'qua-vua');citrus(524,522,.92,'qua-it');txt('GIỚI HẠN: 2 CÂY · 1 MÙA',360,256,29,'#14532d');txt('GIỐNG/SỨC CÂY KHÁC → TỈA KHÁC',360,302,23,'#7d3a12');}
    else if(n===15){citrus(196,522,.95,'qua-vua');citrus(524,522,.95,'qua-vua');scissors(360,330,-.2);txt('THOÁNG MỚI KHỎE, TRỌC LẠI YẾU',360,252,28,'#14532d');}
    panelEnd();c.restore();return;
  }
  /* ============ TẬP PHÂN CHUỒNG Ủ ============ */
  if(ep==='bon'){
    panel('#8fd4f7','#eaf9ff');ground('#7a5230');sun(612,258,30);
    if(n===1){cart(300,470,'PHÂN TƯƠI');bed(470,470,190,{plants:4});txt('BÓN LUÔN CHO NÓNG ĐẤT?',330,272,29,'#14532d');}
    else if(n===2){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ: PHÂN Ủ'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH: PHÂN TƯƠI'});txt('THỬ HAI LUỐNG',360,262,31,'#14532d');}
    else if(n===3){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ: Ủ HOAI'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH: TƯƠI'});bucket(360,352,'#8a5a2b','1 XÔ');txt('CÙNG MỘT XÔ MỖI LUỐNG',360,258,27,'#14532d');}
    else if(n===4){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ'});bed(392,452,258,{tagCol:'#2e9e5b',tagTxt:'XANH'});can(360,340,'#2e7fb8',0);txt('CÙNG RAU · CÙNG NƯỚC',360,252,28,'#14532d');}
    else if(n===5){pile(210,470,260,'#4a3520','PHÂN Ủ: TƠI, MÙI NHẸ',false);pile(520,470,240,'#6b5a2e','PHÂN TƯƠI: ƯỚT, MẠNH',true);}
    else if(n===6){bed(150,452,420,{yellow:5,wilt:true,tagCol:'#2e9e5b',tagTxt:'XANH: LÁ CHÁY MÉP'});txt('3 NGÀY SAU: LÁ RŨ, MÉP CHÁY VÀNG',360,272,27,'#c0392b');}
    else if(n===7){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ: XANH'});bed(392,452,258,{yellow:5,wilt:true,tagCol:'#2e9e5b',tagTxt:'XANH: CHÁY'});txt('ĐẤT HAI LUỐNG CÙNG ẨM',360,262,28,'#14532d');}
    else if(n===8){c.fillStyle='#5b3a1e';rr(110,300,500,220,20);c.fill();roots(300,330,true);txt('RỄ NON CHÁY',478,380,28,'#ffb26b');txt('NHIỆT + MUỐI MẠNH',478,430,23,'#fff8ea');}
    else if(n===9){bed(150,452,420,{tagCol:'#e23b3b',tagTxt:'ĐỎ: LÁ XANH ĐỀU'});worm(280,540);worm(430,552);txt('ĐẤT TƠI, GIUN BÒ LÊN',360,272,29,'#14532d');}
    else if(n===10){pile(330,486,380,'#4a3520','ĐỐNG Ủ CHE BẠT',true);hoe(520,420,-.4);txt('Ủ MẤT CÔNG CHỜ, CÂY KHÔNG CHÁY',360,262,26,'#14532d');}
    else if(n===11){pile(330,492,400,'#4a3520','',true);c.fillStyle='rgba(46,125,58,.88)';c.beginPath();c.moveTo(150,492);c.quadraticCurveTo(330,300,510,492);c.closePath();c.fill();txt('ĐỦ ẨM · ĐẢO ĐỀU · CHỜ HOAI',360,262,28,'#14532d');txt('ĐỪNG BÓN TƯƠI SÁT GỐC RAU ĂN LÁ',360,540,23,'#fff8ea');}
    else if(n===12){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'Ủ: 96 CÂY SỐNG'});bed(392,452,258,{yellow:4,wilt:true,tagCol:'#2e9e5b',tagTxt:'TƯƠI: 71 CÂY'});txt('ĐẾM VƯỜN NHÀ (MINH HỌA)',360,258,27,'#14532d');}
    else if(n===13){cart(250,470,'PHÂN TƯƠI');pile(540,492,230,'#4a3520','ĐỐNG Ủ',true);txt('PHÂN PHẢI Ủ TRƯỚC',360,262,31,'#14532d');}
    else if(n===14){bed(70,452,258,{tagCol:'#e23b3b',tagTxt:'ĐỎ'});bed(392,452,258,{yellow:3,tagCol:'#2e9e5b',tagTxt:'XANH'});txt('GIỚI HẠN: 1 VỤ RAU · 1 LOẠI PHÂN',360,262,27,'#14532d');txt('CÂY LÂU NĂM/ĐẤT KHÁC → LƯỢNG KHÁC',360,310,22,'#7d3a12');}
    else if(n===15){bed(96,452,380,{plants:7});pile(566,500,190,'#4a3520','ĐỐNG Ủ',false);txt('PHÂN TỐT CŨNG PHẢI CHÍN',330,272,30,'#14532d');}
    panelEnd();c.restore();return;
  }
  /* ============ TẬP BẪY RUỒI VÀNG ============ */
  if(ep==='bay'){
    panel('#8fd4f7','#eaf9ff');ground('#7a9a4a');sun(612,258,30);
    if(n===1){guava(280,528,1.1,{fruit:12,stung:true});trap(548,380,5);txt('ỔI CHÍN BỊ RUỒI VÀNG CHÍCH',330,252,27,'#14532d');}
    else if(n===2){guava(196,522,.92,{fruit:10});guava(524,522,.92,{fruit:10});tag(196,292,'#e23b3b','ĐỎ: BẪY + BỌC');tag(524,292,'#2e9e5b','XANH: CHỈ BẪY');}
    else if(n===3){guava(220,522,.98,{fruit:12,bagged:true});trap(520,360,4);txt('BỌC QUẢ + TREO BẪY',430,262,29,'#14532d');}
    else if(n===4){guava(196,522,.92,{fruit:10,bagged:true});guava(524,522,.92,{fruit:10});txt('CÙNG SỐ CÂY · CÙNG QUẢ CHÍN',360,252,27,'#14532d');}
    else if(n===5){const g=c.createRadialGradient(300,350,10,330,390,150);g.addColorStop(0,'#e8f5b0');g.addColorStop(1,'#9cc24a');c.fillStyle=g;c.beginPath();c.arc(330,390,138,0,7);c.fill();circ(382,348,13,'#6b4423');circ(382,348,5,'#3a2410');trap(560,360,3);txt('VẾT CHÍCH NHỎ',330,252,30,'#c0392b');txt('TRỨNG NỞ GIÒI BÊN TRONG',330,542,24,'#ffe9a8');}
    else if(n===6){trap(210,380,7);guava(500,522,.95,{fruit:10,stung:true});txt('BẪY BẮT NHIỀU RUỒI',250,262,27,'#14532d');txt('QUẢ KHÔNG BỌC VẪN BỊ CHÍCH',470,300,23,'#c0392b');}
    else if(n===7){fallen(220,470,3,true);trap(540,370,6);txt('BẮT BAO NHIÊU CON, QUẢ VẪN HỎNG?',360,262,27,'#c0392b');}
    else if(n===8){guava(260,522,1,{fruit:12,bagged:true});trap(548,370,3);txt('BẪY: THEO DÕI RUỒI',470,262,26,'#14532d');txt('BỌC: NGĂN VẾT CHÍCH',470,306,26,'#7d3a12');}
    else if(n===9){guava(240,522,.95,{fruit:8});fallen(120,548,4,true);bucket(540,470,'#607d8b','XÔ KÍN');txt('NHẶT QUẢ RỤNG BỎ XA VƯỜN',390,262,27,'#14532d');txt('ĐỂ DƯỚI GỐC: GIÒI HÓA NHỘNG',390,306,23,'#c0392b');}
    else if(n===10){bucket(300,440,'#607d8b','QUẢ RỤNG');c.fillStyle='#37474f';rr(238,382,124,26,12);c.fill();guava(540,522,.9,{fruit:10,bagged:true});txt('VƯỜN SẠCH = CÁCH BẪY THỨ HAI',360,262,28,'#14532d');}
    else if(n===11){trap(170,380,3);guava(420,522,.95,{fruit:10,bagged:true});bucket(610,480,'#607d8b','');txt('1 BẪY · 2 BỌC QUẢ · 3 NHẶT QUẢ RỤNG',360,252,27,'#14532d');}
    else if(n===12){guava(196,522,.9,{fruit:10,bagged:true});guava(524,522,.9,{fruit:10,stung:true});tag(196,292,'#e23b3b','BẪY+BỌC: 6 HỎNG');tag(524,292,'#2e9e5b','CHỈ BẪY: 19 HỎNG');txt('ĐẾM VƯỜN NHÀ (MINH HỌA)',360,248,24,'#14532d');}
    else if(n===13){basket(330,470,'#9cc24a',8);guava(560,522,.85,{fruit:8,bagged:true});txt('BẪY KHÔNG PHẢI PHÉP MÀU',330,272,29,'#14532d');}
    else if(n===14){guava(240,522,.95,{fruit:10,bagged:true});for(let i=0;i<6;i++)line(470+i*36,330,470+i*36,540,'#8a5a2b',8);line(450,390,680,390,'#8a5a2b',8);line(450,480,680,480,'#8a5a2b',8);trap(560,330,4);txt('RUỒI VƯỜN BÊN VẪN BAY SANG',360,262,27,'#14532d');}
    else if(n===15){basket(300,478,'#9cc24a',8);guava(548,522,.9,{fruit:10,bagged:true});txt('ĂN ỔI SẠCH: ĐỪNG CHỈ TREO BẪY',340,262,28,'#14532d');}
    panelEnd();c.restore();return;
  }
  /* ============ TẬP GIỮ CỎ PHỦ ĐẤT ============ */
  if(ep==='co'){
    panel.apply(null,n===6?['#7d9db5','#d7e6ef']:['#8fd4f7','#eaf9ff']);ground('#7a5230');if(n!==6&&n!==9)sun(612,258,30);
    const treeRow=(x,col)=>{citrus(x,470,.78,'qua-vua');};
    if(n===1){treeRow(240);grassRow(96,500,420,64);hoe(520,430,-.5);txt('CỎ MỌC UM TÙM?',330,262,30,'#14532d');}
    else if(n===2){treeRow(196);treeRow(524);grassRow(70,502,258,44);cracked(392,502,258);tag(196,292,'#e23b3b','ĐỎ: GIỮ CỎ THẤP');tag(524,292,'#2e9e5b','XANH: CUỐC SẠCH');}
    else if(n===3){treeRow(196);treeRow(524);grassRow(70,502,258,34);cracked(392,502,258);hoe(560,420,-.5);txt('CẮT GỌN ≠ CUỐC TRƠ ĐẤT',360,256,28,'#14532d');}
    else if(n===4){treeRow(196);treeRow(524);grassRow(70,502,258,40);cracked(392,502,258);can(360,330,'#2e7fb8',0);txt('CÙNG MỘT LƯỢNG NƯỚC',360,252,28,'#14532d');}
    else if(n===5){grassRow(80,430,260,58);ell(210,520,120,20,0,'rgba(60,40,20,.6)');txt('DƯỚI CỎ: ĐẤT ẨM',210,552,23,'#fff8ea');cracked(400,430,240);sun(520,320,36);txt('ĐẤT TRƠ: NẮNG NUNG THẲNG',520,552,22,'#ffe9a8');txt('CỎ NHƯ TẤM CHĂN MỎNG',360,262,29,'#14532d');}
    else if(n===6){treeRow(524);cracked(392,502,258);c.strokeStyle='rgba(90,160,220,.9)';c.lineWidth=5;c.lineCap='round';
      for(let i=0;i<22;i++){const px=70+((i*53)%580),py=230+((lt*260+i*47)%230);line(px,py,px-12,py+34,'rgba(90,160,220,.9)',5);}
      c.fillStyle='#8a6238';c.beginPath();c.moveTo(430,540);c.quadraticCurveTo(520,500,610,540);c.lineTo(610,576);c.lineTo(430,576);c.closePath();c.fill();
      roots(520,500,false);txt('MƯA LỚN: ĐẤT TRÔI THÀNH RÃNH',360,252,28,'#14532d');}
    else if(n===7){cracked(120,430,300);c.fillStyle='#6b8a9a';rr(96,510,528,52,16);c.fill();txt('MƯƠNG ĐẦY ĐẤT TRÔI',360,538,25,'#fff');txt('ĐẤT SẠCH MÀ MƯA CUỐN HẾT MÀU',360,282,28,'#c0392b');}
    else if(n===8){treeRow(300);grassRow(110,502,400,36);txt('CHỈ CẮT THẤP',520,320,29,'#14532d');txt('KHÔNG ĐỂ CỎ CAO TRANH SÁNG',520,368,22,'#7d3a12');worm(300,552);}
    else if(n===9){sun(360,262,40);grassRow(70,470,258,44);txt('ĐỎ: ĐẤT CÒN ẨM',199,552,24,'#b7f0c0');cracked(392,470,258);txt('XANH: NÓNG, NỨT',521,552,24,'#ffb3a0');}
    else if(n===10){treeRow(330);grassRow(150,502,360,52);ell(330,516,86,20,0,'rgba(160,120,70,.95)');txt('CỎ SÁT GỐC CÓ TRANH NƯỚC?',360,262,28,'#14532d');}
    else if(n===11){treeRow(330);grassRow(96,502,168,40);grassRow(396,502,168,40);ell(330,516,92,22,0,'#a87c4f');txt('VÒNG TRỐNG QUANH THÂN',360,262,29,'#14532d');txt('CỎ PHỦ Ở GIỮA HÀNG',360,308,24,'#7d3a12');}
    else if(n===12){grassRow(70,452,258,46);txt('CỎ PHỦ: ẨM HƠN RÕ',199,552,24,'#b7f0c0');cracked(392,452,258);txt('TRƠ ĐẤT: KHÔ CONG',521,552,24,'#ffb3a0');txt('SAU 3 NGÀY NẮNG (MINH HỌA)',360,282,27,'#14532d');}
    else if(n===13){treeRow(220);treeRow(500);grassRow(96,502,528,38);txt('VƯỜN ĐẸP KHÔNG PHẢI TRƠ ĐẤT',360,262,29,'#14532d');}
    else if(n===14){treeRow(196);treeRow(524);grassRow(70,502,258,40);cracked(392,502,258);txt('GIỚI HẠN: 1 MÙA MƯA NẮNG',360,256,28,'#14532d');txt('ĐẤT DỐC/CÂY KHÁC → CHỈNH ĐỘ PHỦ',360,302,22,'#7d3a12');}
    else if(n===15){treeRow(220);treeRow(500);grassRow(96,502,528,42);hoe(610,430,-.5);txt('GIỮ CỎ THẤP, ĐẤT MÁT CÂY KHỎE',340,262,28,'#14532d');}
    panelEnd();c.restore();return;
  }
  /* ===== đạo cụ tập bưởi cũ (giữ nguyên) ===== */
  function hoa(x,y,r){c.fillStyle='#fffdf2';for(let i=0;i<5;i++){const a=i/5*Math.PI*2+lt*.2;c.beginPath();c.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.55,r*.3,a,0,7);c.fill();}c.fillStyle='#f6c945';c.beginPath();c.arc(x,y,r*.34,0,7);c.fill();}
  function qua(x,y,r){const g=c.createRadialGradient(x-r*.35,y-r*.4,2,x,y,r);g.addColorStop(0,'#cde86b');g.addColorStop(1,'#6da544');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#3f7a2e';c.lineWidth=3;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+8,y-r-16,x+24,y-r-18);c.stroke();}
  function canhBuoi(x,y,day,quaNon,luoi){
    c.strokeStyle='#6b4a26';c.lineCap='round';c.lineWidth=17;c.beginPath();c.moveTo(x-120,y+92);c.quadraticCurveTo(x-30,y+18,x+118,y-24);c.stroke();
    c.lineWidth=9;c.beginPath();c.moveTo(x-20,y+34);c.quadraticCurveTo(x+36,y-28,x+92,y-62);c.stroke();
    for(let i=0;i<14;i++){const px=x-105+i*16,py=y+58-Math.sin(i*.8)*42-i*2;c.save();c.translate(px,py);c.rotate(-.7+((i*37)%10)/9);c.fillStyle=i%2?'#2e7d3a':'#43a854';c.beginPath();c.ellipse(22,0,30,10,0,0,7);c.fill();c.restore();}
    if(quaNon){for(let i=0;i<quaNon;i++)qua(x-88+(i%6)*36,y+18+Math.floor(i/6)*42,17);}
    else{for(let i=0;i<9;i++)hoa(x-92+i*24,y+34-((i*29)%58),15);}
    if(day){c.strokeStyle=day;c.lineWidth=9;c.beginPath();c.moveTo(x-58,y+58);c.quadraticCurveTo(x-42,y+104,x-66,y+142+bob);c.stroke();c.fillStyle=day;c.beginPath();c.arc(x-58,y+56,13,0,7);c.fill();}
    if(luoi){c.save();c.fillStyle='rgba(235,245,255,.34)';c.strokeStyle='rgba(90,140,90,.85)';c.lineWidth=2.5;rr(x-118,y-58,246,176,58);c.fill();c.stroke();c.clip();c.strokeStyle='rgba(90,140,90,.42)';for(let i=-8;i<14;i++){c.beginPath();c.moveTo(x+i*22,y-70);c.lineTo(x+i*22+54,y+132);c.stroke();c.beginPath();c.moveTo(x+i*22,y+132);c.lineTo(x+i*22+54,y-70);c.stroke();}c.restore();}
  }
  if(ma==='hai-canh'){canhBuoi(196,398,'#e23b3b',0,false);canhBuoi(524,398,'#2e9e5b',0,false);}
  else if(ma==='tui-luoi'){canhBuoi(196,398,'#e23b3b',0,false);canhBuoi(524,398,'#2e9e5b',0,true);}
  else if(ma==='so-20'){so(['SỔ THỬ HAI CÀNH','Dây đỏ: 20 bông','Dây xanh: 20 bông']);}
  else if(ma==='hoa-no'){canhBuoi(196,392,'#e23b3b',0,false);canhBuoi(524,392,'#2e9e5b',0,true);}
  else if(ma==='so-ong'){so(['TỰ ĐẬU + ONG GIÚP','Phấn chéo nhờ côn trùng','Không phải phép màu']);}
  else if(ma==='qua-non'){canhBuoi(196,392,'#e23b3b',11,false);canhBuoi(524,392,'#2e9e5b',5,true);}
  else if(ma==='so-11-5'){so(['ĐẾM VƯỜN NHÀ','Có ong: 11/20 quả','Trùm lưới: 5/20 quả']);}
  else if(ma==='chum-qua'){canhBuoi(360,398,'#e23b3b',11,false);}
  else if(ma==='binh-phun'){
    c.fillStyle='#31572c';rr(438,300,150,190,24);c.fill();c.fillStyle='#f6c945';rr(468,262,90,48,14);c.fill();
    c.strokeStyle='#263238';c.lineWidth=13;c.beginPath();c.moveTo(512,286);c.quadraticCurveTo(610,250,648,318);c.stroke();
    c.fillStyle='#fff';c.beginPath();c.arc(512,402,48,0,7);c.fill();c.strokeStyle='#c0392b';c.lineWidth=12;c.beginPath();c.arc(512,402,42,0,7);c.stroke();c.beginPath();c.moveTo(482,432);c.lineTo(542,372);c.stroke();
    canhBuoi(196,398,null,0,false);
  }
  else if(ma==='ket-so'){so(['GHI SỔ MÙA VỤ','Đừng đoán — thử hai cành','Vườn nhà bạn thì sao?']);}
  c.restore();
}
function veCanh(canh, idx, lt, alpha) {
  const beat = boDau(canh.hinh || "vuon").replace(/\\s+/g, "-");
  const theRaw = (canh.the && canh.the[0]) || "";
  const phan = tachNhieu(theRaw);
  const BAN_DO = {
    "vuon": ["vuon", "giai-thich", "gat-dau"],
    "so": ["trong-nha", "ghi-so", "cam-so"],
    "sua-so": ["trong-nha", "ghi-so", "khoanh-tay"],
    "dien-thoai": ["trong-nha", "ghi-so", "cam-dien-thoai"],
    "cho": ["cho", "can-ky", "dem-tien"],
    "can": ["san", "can-ky", "chi-tay"],
    "mua": ["vuon-mua", "chong-nanh", "be-thung"],
    "nang": ["vuon-buoi", "hai-qua", "be-thung"],
    "zoom-la": ["macro-ong", "chi-sau-la", "khoanh-tay"],
    "lich": ["trong-nha", "cam-so", "chi-tay"],
    "tien-cong": ["cho", "khoanh-tay", "dem-tien"],
    "hoi-mo": ["vuon-buoi", "chao-vay", "gat-dau"]
  };
  let boiCanh = "vuon", cuOng = "giai-thich", cuBa = "gat-dau", cuUt = null, daoCuPhu = "", nhan = "";
  if (OngTuV4.BOI_CANH.includes(beat)) boiCanh = beat;
  else if (BAN_DO[beat]) { boiCanh = BAN_DO[beat][0]; cuOng = BAN_DO[beat][1]; cuBa = BAN_DO[beat][2]; }
  else if (OngTuV4.CU_CHI.includes(beat)) cuOng = beat;
  if (phan.length >= 5 && OngTuV4.CU_CHI.includes(phan[0])) {
    cuOng = phan[0];
    if (OngTuV4.CU_CHI.includes(phan[1])) cuBa = phan[1];
    if (OngTuV4.CU_CHI.includes(phan[2])) cuUt = phan[2];
    daoCuPhu = phan[3] === "-" ? "" : phan[3]; nhan = phan[4] || "";
  } else if (phan.length >= 3 && OngTuV4.CU_CHI.includes(phan[0])) {
    cuOng = phan[0]; if (OngTuV4.CU_CHI.includes(phan[1])) cuBa = phan[1];
    daoCuPhu = phan[2] === "-" ? "" : phan[2]; nhan = phan[3] || "";
  } else if (theRaw) nhan = theRaw;
  const nguoiNoi = boDau((canh.thoai && canh.thoai[0] && canh.thoai[0].ten) || canh.nguoiNoi || "");
  const ongNoi = nguoiNoi.includes("ong tu"), baNoi = nguoiNoi.includes("ba tu"), utNoi = nguoiNoi === "ut" || nguoiNoi.includes("ut ");
  const macro = boiCanh === "macro-ong";
  c.save();
  c.globalAlpha *= alpha;
  let nhanVat;
  if (cuUt) {
    nhanVat = [
      { ai: "ba", x: 128, y: 1106, s: 0.94, yaw: 28, cuChi: cuBa, noi: baNoi },
      { ai: "ut", x: 360, y: 1106, s: 0.88, yaw: 0, cuChi: cuUt, noi: utNoi },
      { ai: "ong", x: 592, y: 1118, s: 0.98, yaw: -28, cuChi: cuOng, noi: ongNoi }
    ];
  } else {
    const doiBen = idx % 2 === 1;
    const yNhan = macro ? 1118 : 1092, sNhan = macro ? 0.92 : 1.16;
    nhanVat = [
      { ai: "ba", x: doiBen ? 548 : 172, y: yNhan, s: sNhan, yaw: doiBen ? -32 : 32, cuChi: cuBa, noi: baNoi },
      { ai: "ong", x: doiBen ? 188 : 540, y: yNhan + 14, s: sNhan + 0.1, yaw: doiBen ? 32 : -32, cuChi: cuOng, noi: ongNoi }
    ];
  }
  OngTuV4.veCanh(c, {
    t: lt, boiCanh: boiCanh,
    tieuDe: String(canh.chu === undefined ? "ÔNG TƯ GHI SỔ" : canh.chu).toUpperCase(),
    phuDe: String(canh.loiDan || "").trim(),
    nhanCuChi: nhan,
    nhanVat: nhanVat
  });
  veDaoCuPhu(c, daoCuPhu, lt);
  c.restore();
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ong-tu",
    tenMacDinh: "Ông Tư ghi sổ mùa vụ",
    nen: "#79c8f2",
    maVe: MA_VE,
  });
}
