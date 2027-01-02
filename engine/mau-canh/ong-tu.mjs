// Mẫu cảnh "Ông Tư" v3 — rig khớp thật + thư viện cử chỉ (2027-01-02).
// Bom phán v2: "hoạt cảnh chưa có cử chỉ chuyển động nhân vật". Bản này thay
// họ cảnh engine cũ: nhân vật tách khớp vai-khuỷu-cổ tay, hông-gối-cổ chân,
// đi bộ/quay người/cúi/ngồi thật, 26 cử chỉ gọi theo tên, đạo cụ bám tay,
// miệng chỉ mở ở người nói. Trạng thái: CHỜ BOM DUYỆT MẪU, chưa làm tập.
// HÌNH: vuon | so | dien-thoai | cho | can | mua | nang | zoom-la | lich |
//       tien-cong | sua-so | hoi-mo | <tên cử chỉ v3, vd cuoc-dat, di-bo>.
// THẺ: nhãn cử chỉ hiện dưới tiêu đề. CHỮ: tiêu đề. LỜI DẪN: phụ đề cố định.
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
  if(nam){for(var i=0;i<3;i++)curve(c,(6-i*6)*s,-8*s,(13-i*6)*s,-2*s,(7-i*6)*s,7*s);}
  else{for(var j=-1;j<=1;j++)line(c,11*s,j*6.5*s,21*s,j*8.5*s);
    line(c,4*s,11*s,13*s,17*s);}
  c.restore();}
function veBanChan(c,x,y,s,o,gocDeg,lat){
  c.save();c.translate(x,y);c.rotate(clamp(gocDeg,-28,28)*Math.PI/180);
  c.fillStyle=o.skin;ell(c,7*s*lat,-8*s,19*s,9*s);c.fill();
  c.fillStyle='#7a4b24';ell(c,10*s*lat,-3*s,25*s,7*s);c.fill();
  c.strokeStyle='#5d3a14';c.lineWidth=3.2*s;c.lineCap='round';
  line(c,-4*s*lat,-11*s,13*s*lat,-4*s);
  c.restore();}

/* ---------- đầu / mặt theo yaw ---------- */
function veDau(c,x,y,s,o,opt,yaw){
  var cam=opt.bieuCam||'vui',t=opt.t||0;
  var rad=yaw*Math.PI/180,cosY=Math.cos(rad),sinY=Math.sin(rad);
  var rong=64*s*(0.62+0.38*Math.abs(cosY));
  var sau=Math.abs(yaw)>112;
  var huong=yaw>=0?1:-1;
  var quay=(opt.quayDau||0)*s*0.55;
  /* cổ */
  c.fillStyle=shade(o.skin,0.88);rr(c,x-15*s,y+44*s,30*s,34*s,10*s);c.fill();
  /* tai: trước thấy 2, nghiêng thấy 1, sau thấy 2 nhỏ */
  c.fillStyle=shade(o.skin,0.92);c.strokeStyle=shade(o.skin,0.62);c.lineWidth=2.4*s;
  if(Math.abs(yaw)<70){[-1,1].forEach(function(d){
    ell(c,x+d*(rong+2*s),y+8*s,12*s,17*s);c.fill();c.stroke();});}
  else if(!sau){ell(c,x-huong*rong*0.72,y+8*s,11*s,16*s);c.fill();c.stroke();}
  var g=c.createRadialGradient(x-rong*0.35,y-30*s,8,x,y,80*s);
  g.addColorStop(0,shade(o.skin,1.14));g.addColorStop(0.72,o.skin);
  g.addColorStop(1,shade(o.skin,0.9));
  c.fillStyle=g;ell(c,x,y,rong,(Math.abs(yaw)>55?63:70)*s);c.fill();
  c.strokeStyle='rgba(110,62,28,.45)';c.lineWidth=2.8*s;ell(c,x,y,rong,(Math.abs(yaw)>55?63:70)*s);c.stroke();
  if(!sau){
    var fx=x+sinY*9*s+quay;
    var eyeGap=25*s*Math.max(0.24,Math.abs(cosY));
    var lookX=clamp((opt.nhinX||0),-1,1)*5*s+sinY*4*s;
    var lookY=clamp((opt.nhinY||0),-1,1)*4*s;
    c.fillStyle='rgba(244,130,130,.4)';
    if(Math.abs(yaw)<80){circ(c,fx-eyeGap*1.75,y+27*s,13*s);c.fill();
      circ(c,fx+eyeGap*1.75,y+27*s,13*s);c.fill();}
    var blink=((t*0.42+x*0.004)%3.6>3.46)?0.12:1;
    if(cam==='cuoi')blink=0.22;
    var mat=[-1,1].filter(function(d){return Math.abs(yaw)<78||d===huong;});
    mat.forEach(function(d){
      var ex=fx+d*eyeGap,ey=y-3*s,ew=13.5*s*(Math.abs(yaw)>55&&d!==huong?0.55:1);
      c.fillStyle='#fff';ell(c,ex,ey,ew,15*s*blink);c.fill();
      c.strokeStyle='rgba(80,45,20,.6)';c.lineWidth=2.4*s;ell(c,ex,ey,ew,15*s*blink);c.stroke();
      if(blink>0.5){c.fillStyle='#5a3a1a';circ(c,ex+lookX,ey+1*s+lookY,7*s);c.fill();
        c.fillStyle='#1c1208';circ(c,ex+lookX,ey+1*s+lookY,3.8*s);c.fill();
        c.fillStyle='#fff';circ(c,ex+lookX-2.6*s,ey-2.6*s+lookY,2.2*s);c.fill();}
      /* mày theo biểu cảm */
      var browY=y-27*s+(cam==='buon'?5*s:cam==='ngac'?-7*s:cam==='gian'?4*s:0);
      var trong=cam==='gian'?7*s:cam==='buon'?-5*s:0;
      c.strokeStyle='#3d2a16';c.lineWidth=6.4*s;c.lineCap='round';
      line(c,fx+d*eyeGap*0.35,browY+trong,fx+d*(eyeGap+15*s),browY-3*s);});
    if(o.glasses){c.strokeStyle='rgba(40,32,24,.92)';c.lineWidth=4*s;
      mat.forEach(function(d){circ(c,fx+d*eyeGap,y-3*s,(Math.abs(yaw)>55?14.5:22)*s);c.stroke();});
      if(mat.length===2)line(c,fx-eyeGap+20*s,y-7*s,fx+eyeGap-20*s,y-7*s);
      line(c,fx+huong*(eyeGap+20*s),y-8*s,x+huong*(rong+4*s),y-15*s);}
    /* mũi: nghiêng thì nhô ra theo hướng */
    c.strokeStyle=shade(o.skin,0.6);c.lineWidth=4*s;c.lineCap='round';
    if(Math.abs(yaw)>55)curve(c,fx+huong*8*s,y+6*s,fx+huong*24*s,y+18*s,fx+huong*9*s,y+27*s);
    else curve(c,fx+2*s,y+7*s,fx+8*s,y+21*s,fx,y+27*s);
    if(o.mustache){c.strokeStyle='#4a3520';c.lineWidth=7.4*s;
      if(Math.abs(yaw)>55)curve(c,fx+huong*2*s,y+37*s,fx+huong*20*s,y+31*s,fx+huong*31*s,y+41*s);
      else{curve(c,fx-3*s,y+37*s,fx-21*s,y+31*s,fx-34*s,y+41*s);
        curve(c,fx+3*s,y+37*s,fx+21*s,y+31*s,fx+34*s,y+41*s);}}
    /* miệng: chỉ mở khi đang nói */
    var mo=opt.noi?0.35+0.65*Math.abs(Math.sin(t*11.5))*(0.6+0.4*Math.sin(t*3.7)):0;
    var mx=fx+(Math.abs(yaw)>55?huong*8*s:0),my=y+47*s;
    c.strokeStyle='#8a3b1e';c.lineWidth=5.4*s;c.lineCap='round';
    if(cam==='ngac'||mo>0.55){c.fillStyle='#7a2d1a';
      ell(c,mx,my+3*s,(cam==='ngac'?12:15)*s,(cam==='ngac'?16:6+mo*11)*s);c.fill();c.stroke();
      if(mo>0.55){c.fillStyle='#fff';rr(c,mx-12*s,my-6*s,24*s,7*s,3*s);c.fill();}}
    else if(cam==='buon'){c.beginPath();c.arc(mx,my+15*s,19*s,Math.PI*1.2,Math.PI*1.8);c.stroke();}
    else if(cam==='gian'){line(c,mx-15*s,my+3*s,mx+15*s,my+1*s);}
    else if(cam==='cuoi'){c.fillStyle='#7a2d1a';c.beginPath();
      c.arc(mx,my-8*s,24*s,Math.PI*0.12,Math.PI*0.88);
      c.quadraticCurveTo(mx,my+13*s,mx-22*s,my+2*s);c.closePath();c.fill();c.stroke();
      c.fillStyle='#fff';rr(c,mx-17*s,my-3*s,34*s,9*s,4*s);c.fill();}
    else{c.beginPath();c.arc(mx,my-13*s,23*s,Math.PI*0.18,Math.PI*0.82);c.stroke();
      if(cam==='vui'){c.fillStyle='rgba(255,255,255,.92)';c.beginPath();
        c.arc(mx,my-13*s,23*s,Math.PI*0.24,Math.PI*0.76);
        c.quadraticCurveTo(mx,my+1*s,mx-20*s,my-4*s);c.closePath();c.fill();}}
  }
  if(sau&&o.hat==='mu'){c.fillStyle='#8d8578';
    ell(c,x-rong*0.82,y+6*s,13*s,34*s);c.fill();
    ell(c,x+rong*0.82,y+6*s,13*s,34*s);c.fill();
    ell(c,x,y+52*s,rong*0.7,17*s);c.fill();}
  /* mũ / khăn / tóc — vẽ sau mặt, vành trên lông mày */
  if(o.hat==='mu'){
    var hw=rong+26*s;
    var hg=grad(c,x-hw,y-132*s,x+hw,y-42*s,[[0,'#e8cf8a'],[0.5,'#d9b96a'],[1,'#b8943f']]);
    c.beginPath();c.moveTo(x-hw,y-48*s);
    c.quadraticCurveTo(x-hw*0.92,y-126*s,x+sinY*10*s,y-136*s);
    c.quadraticCurveTo(x+hw*0.92,y-126*s,x+hw,y-48*s);
    c.quadraticCurveTo(x,y-30*s,x-hw,y-48*s);c.closePath();
    c.fillStyle=hg;c.fill();c.strokeStyle='#96742a';c.lineWidth=3.6*s;c.stroke();
    c.strokeStyle='rgba(150,116,42,.5)';c.lineWidth=2.6*s;
    for(var k=-3;k<=3;k++)curve(c,x+k*hw*0.27,y-46*s,x+k*hw*0.18+sinY*6*s,y-92*s,
      x+k*hw*0.05+sinY*10*s,y-128*s);
    c.fillStyle='#b3541e';rr(c,x-hw*0.82,y-62*s,hw*1.64,20*s,10*s);c.fill();
    c.strokeStyle='#7d3a12';c.lineWidth=2.8*s;rr(c,x-hw*0.82,y-62*s,hw*1.64,20*s,10*s);c.stroke();
    if(Math.abs(yaw)<70){c.fillStyle='#ffd93d';circ(c,x+sinY*26*s,y-52*s,8.4*s);c.fill();}
  }else if(o.hat==='khan'){
    c.save();c.beginPath();c.arc(x,y-10*s,rong+7*s,Math.PI*1.0,Math.PI*2.0);
    c.quadraticCurveTo(x,y-56*s,x-rong-7*s,y-10*s);c.closePath();c.clip();
    c.fillStyle='#e88ca0';c.fillRect(x-rong-10*s,y-84*s,(rong+10*s)*2,80*s);
    c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=6.4*s;
    for(var i=-6;i<=6;i++){line(c,x+i*21*s,y-84*s,x+i*21*s,y-2*s);
      line(c,x-rong-10*s,y-74*s+i*12*s,x+rong+10*s,y-74*s+i*12*s);}
    c.strokeStyle='rgba(192,57,43,.7)';c.lineWidth=3*s;
    for(var j=-6;j<=6;j++)line(c,x+j*21*s+10*s,y-84*s,x+j*21*s+10*s,y-2*s);
    c.restore();
    c.strokeStyle='#c25b76';c.lineWidth=3.6*s;
    c.beginPath();c.arc(x,y-10*s,rong+7*s,Math.PI*1.02,Math.PI*1.98);c.stroke();
    var kx=x+(sau?0:rong*0.95),ky=y-38*s;
    c.fillStyle='#d96b84';circ(c,kx,ky,17*s);c.fill();
    c.beginPath();c.moveTo(kx,ky+10*s);c.lineTo(kx+24*s,ky+62*s);
    c.lineTo(kx-14*s,ky+52*s);c.closePath();c.fill();
    c.strokeStyle='#a84a62';c.lineWidth=2.8*s;circ(c,kx,ky,17*s);c.stroke();
  }else{
    c.fillStyle='#2b2118';c.beginPath();
    if(sau){ell(c,x,y-16*s,rong,58*s);}
    else{c.arc(x,y-14*s,rong+3*s,Math.PI*1.04,Math.PI*1.96);
      c.quadraticCurveTo(x,y-50*s,x-rong-3*s,y-14*s);}
    c.closePath();c.fill();
    if(!sau){c.strokeStyle='rgba(255,255,255,.26)';c.lineWidth=4.6*s;c.lineCap='round';
      curve(c,x-rong*0.68,y-56*s,x-rong*0.1,y-74*s,x+rong*0.58,y-62*s);}}
}

/* ---------- đạo cụ bám tay ---------- */
function veDaoCu(c,ten,tay,s,o,t,ctx){
  /* tay: {trai:[x,y,goc], phai:[x,y,goc]} vị trí cổ tay thật */
  var L=tay.trai,R=tay.phai;
  if(ten==='so'||ten==='so-but'||ten==='ghe-so'){
    var cx=(L[0]+R[0])/2,cy=(L[1]+R[1])/2+34*s,w=142*s,h=104*s;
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
    c.save();c.translate(R[0]+10*s,R[1]-30*s);c.rotate(-0.08);c.scale(0.88,0.88);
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
var BOI_CANH={
  'vuon':function(c,t){nenVuon(c,t,true);},
  'vuon-dem':function(c,t){nenVuon(c,t,false);},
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

root.OngTuV3={
  veCanh:veCanh,veNhanVat:veNhanVat,
  CU_CHI:Object.keys(CU_CHI),BOI_CANH:Object.keys(BOI_CANH),
  NHAN_VAT:Object.keys(NHAN),
  BIEU_CAM:['vui','cuoi','ngac','buon','gian','nghi'],
  GOC:['truoc','ba4-trai','ba4-phai','nghieng-trai','nghieng-phai','sau'],
  DAO_CU:['so','so-but','dien-thoai','binh-tuoi','cuoc','thung','thung-nho',
    'la-sau','tien','can','ghe-so'],
  tuTheGoc:tuTheGoc,tronTuThe:tronTuThe,
  phienBan:'v3-20270102'
};
})(typeof window!=='undefined'?window:globalThis);


/* Adapter engine: HÌNH cũ (vuon/so/dien-thoai/cho/can/mua/nang/zoom-la/lich/
   tien-cong/sua-so/hoi-mo) ánh xạ sang bối cảnh + cử chỉ v3; HÌNH cũng nhận
   thẳng tên cử chỉ v3 (vd HÌNH: cuoc-dat, HÌNH: di-bo). THẺ đầu = nhãn cử chỉ. */
function veCanh(canh, idx, lt, alpha) {
  const beat = boDau(canh.hinh || "vuon").replace(/\\s+/g, "-");
  const the = (canh.the || []).map(function (s) { return tachNhieu(s)[0]; }).filter(Boolean);
  const BAN_DO = {
    "vuon": ["vuon", "giai-thich", "gat-dau", "ngac-nhien"],
    "so": ["trong-nha", "ghi-so", "cam-so", "gat-dau"],
    "sua-so": ["trong-nha", "ghi-so", "khoanh-tay", "gai-dau"],
    "dien-thoai": ["trong-nha", "ghi-so", "gat-dau", "cam-dien-thoai"],
    "cho": ["cho", "can-ky", "dem-tien", "chi-tay"],
    "can": ["san", "can-ky", "chi-tay", "ngac-nhien"],
    "mua": ["vuon", "chong-nanh", "be-thung", "ngac-nhien"],
    "nang": ["vuon", "hai-qua", "be-thung", "giai-thich"],
    "zoom-la": ["vuon", "chi-sau-la", "khoanh-tay", "ngac-nhien"],
    "lich": ["trong-nha", "cam-so", "chi-tay", "cam-dien-thoai"],
    "tien-cong": ["cho", "khoanh-tay", "dem-tien", "gai-dau"],
    "hoi-mo": ["vuon", "chao-vay", "gat-dau", "cuoi-om-bung"]
  };
  let boiCanh = "vuon", cuOng = "giai-thich", cuBa = "gat-dau", cuUt = "dung-yen";
  if (BAN_DO[beat]) { boiCanh = BAN_DO[beat][0]; cuOng = BAN_DO[beat][1]; cuBa = BAN_DO[beat][2]; cuUt = BAN_DO[beat][3]; }
  else if (OngTuV3.CU_CHI.indexOf(beat) >= 0) { cuOng = beat; }
  c.save();
  c.globalAlpha *= alpha;
  OngTuV3.veCanh(c, {
    t: lt, boiCanh: boiCanh,
    tieuDe: String(canh.chu || "ÔNG TƯ GHI SỔ").toUpperCase(),
    phuDe: String(canh.loiDan || "").trim(),
    nhanCuChi: the[0] || "",
    nhanVat: [
      { ai: "ba", x: 126, y: 1046, s: 1.0, cuChi: cuBa },
      { ai: "ut", x: 596, y: 1056, s: 1.0, cuChi: cuUt },
      { ai: "ong", x: 356, y: 1104, s: 1.28, cuChi: cuOng, noi: true }
    ]
  });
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
