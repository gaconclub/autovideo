// Họ mẫu "trang-quynh" — phong cách #163 bom-trang-quynh (Bom 2027-01-01):
// đóng gói quy trình sản xuất Bờm đóng vai Trạng Quỳnh, Phú Ông đóng cường
// hào/quan phủ bị chơi xỏ, theo giáo trình 2,5D tránh lỗi nội dung hàng loạt
// + skill hoat-hinh-roi-2d. Quy trình đóng trong phong cách:
// - Mỗi tập khác ít nhất 3/5 yếu tố (câu chuyện, góc kể, bối cảnh, máy quay,
//   kiểu kết); góc kể luân phiên: phiên tòa xử oan / đồ vật tự kể / hành trình
//   bản đồ / một ngày của nhân vật / giải mã thơ / đúng hay đồn.
// - Dàn cảnh 2,5D đúng 4 lớp (trời-núi / công trình / nhân vật-đạo cụ / tiền
//   cảnh) máy đẩy-lia-xoay nhẹ, lớp trượt lệch tạo chiều sâu; đổi toàn-trung-
//   cận mặt-cận đạo cụ; tối thiểu 3 địa điểm, đổi giờ/thời tiết; ít đất trống.
// - Móc nghịch lý 2 giây đầu có chuyển động; thông tin/nút thắt mới mỗi
//   7-10 giây; kết bằng góc nhìn riêng, không chỉ đảo ngược/khóc.
// - Chuyện dân gian ghi "tương truyền" trong lời dẫn/metadata, thoại viết mới,
//   không bịa thành sử thật. Biển chữ 2-5 từ, soát chính tả.
// - Bờm chibi 60-65% Phú Ông, chỏm trái đào, bà ba nâu vá, quạt nan; Phú Ông
//   chibi mập, ria hai bên miệng, râu cằm hẹp không che miệng, áo dài hoa văn,
//   quần trắng, guốc gỗ, mũ/áo đổi theo vai quan phủ/cường hào, giữ nguyên mặt.
// - Nhân vật to 26-32% chiều cao khung, nền riêng sân đình/công đường/chuồng gà/bếp/chợ/sông, mặt đọc rõ trên điện thoại; tay khớp
//   thật chỉ tay/đập bàn/cầm trứng/cầm bút/ký giấy bám đạo cụ; người nghe phản
//   ứng; không bất động quá 0,5 giây; bóng chân, màu khớp sáng nền.
// - Giọng VieNeu: Bờm Hải Đăng, Phú Ông Thiện Minh, không hạ cao độ; cảnh =
//   giọng thật + 0,3s, không lặng quá 0,8s; phụ đề cố định tô từ theo tiếng
//   (lớp chữ không rung theo máy), hiểu được khi tắt tiếng; 1080x1920 30fps,
//   khoảng -14 LUFS. Cổng tự chấm khắt khe: đạt từ 70/100 (Bom chốt 2027-01-01).
// Chọn cả phim (PHONG CÁCH: bom-trang-quynh) lẫn từng cảnh
// (PHONG CÁCH CẢNH: bom-trang-quynh hoặc trang-quynh), trộn phong cách khác.
// HÌNH: san-dinh | cong-duong | chuong-ga | ban-quan | ky-giay | trung |
//       can-voi | kho-thoc | dieu | banh-troi | mam-da | sach-lua | ngoc |
//       chot-goc-nhin. THẺ: nhãn biển ngắn (vd "GÀ TRỐNG ĐẺ TRỨNG?").
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const GYTQ = 900;
function rrTQ(a,b,w,h,r){c.beginPath();c.moveTo(a+r,b);c.arcTo(a+w,b,a+w,b+h,r);c.arcTo(a+w,b+h,a,b+h,r);c.arcTo(a,b+h,a,b,r);c.arcTo(a,b,a+w,b,r);c.closePath();}
function ellTQ(a,b,rx,ry,rot){c.beginPath();c.ellipse(a,b,rx,ry,rot||0,0,7);}
function circTQ(a,b,r){c.beginPath();c.arc(a,b,r,0,7);}
function lineTQ(a,b,d,e){c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();}
function txtTQ(s,px,py,size,col,align){c.font="800 "+size+"px "+FONT;c.textAlign=align||"center";c.textBaseline="middle";c.fillStyle=col;c.fillText(s,px,py);}
function shadeTQ(hex,f){const p=[1,3,5].map(function(i){return parseInt(hex.substr(i,2),16);});return "rgb("+p.map(function(v){return Math.round(clamp(v*f,0,255));}).join(",")+")";}
// Lớp 1: trời + núi xa (trượt chậm nhất). gio: sang|trua|chieu|dem
function troiTQ(gio,t,dx){
  const bang={sang:["#8fd4f7","#dff3ff"],trua:["#5fb8ef","#cdeffd"],chieu:["#f7a65c","#ffe3b3"],dem:["#1d2b52","#3a4a7a"]}[gio]||["#8fd4f7","#dff3ff"];
  const g=c.createLinearGradient(0,0,0,1280);g.addColorStop(0,bang[0]);g.addColorStop(0.62,bang[1]);g.addColorStop(1,"#f3e2b8");
  c.fillStyle=g;c.fillRect(-80,0,880,1280);
  c.save();c.translate(dx*0.25,0);
  if(gio==="dem"){c.fillStyle="#fff6d8";circTQ(598,190,44);c.fill();c.fillStyle=bang[0];circTQ(620,176,38);c.fill();
    c.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<36;i++){circTQ((i*173)%720,60+(i*97)%300,2.4);c.fill();}}
  else{c.fillStyle=gio==="chieu"?"#ffdf8a":"#fff3b0";circTQ(gio==="chieu"?120:604,gio==="trua"?150:196,50);c.fill();
    c.strokeStyle="rgba(255,190,60,.55)";c.lineWidth=8;c.lineCap="round";
    for(let i=0;i<8;i++){const a=i*Math.PI/4+t*0.12;lineTQ((gio==="chieu"?120:604)+Math.cos(a)*64,(gio==="trua"?150:196)+Math.sin(a)*64,(gio==="chieu"?120:604)+Math.cos(a)*86,(gio==="trua"?150:196)+Math.sin(a)*86);}}
  c.fillStyle="rgba(255,255,255,.88)";
  [[150,170,1],[430,120,0.8],[620,300,0.7]].forEach(function(cl){const cx=cl[0]+Math.sin(t*0.22+cl[0])*16;
    ellTQ(cx,cl[1],74*cl[2],26*cl[2]);c.fill();ellTQ(cx+44*cl[2],cl[1]+6,52*cl[2],20*cl[2]);c.fill();ellTQ(cx-48*cl[2],cl[1]+8,46*cl[2],18*cl[2]);c.fill();});
  c.fillStyle=gio==="dem"?"#2c3d63":"#7fb069";
  c.beginPath();c.moveTo(-90,640);c.quadraticCurveTo(90,430,260,600);c.quadraticCurveTo(420,440,560,590);c.quadraticCurveTo(690,470,810,620);c.lineTo(810,700);c.lineTo(-90,700);c.closePath();c.fill();
  c.fillStyle=gio==="dem"?"#22314f":"#5d9455";
  c.beginPath();c.moveTo(-90,700);c.quadraticCurveTo(180,560,380,680);c.quadraticCurveTo(580,570,810,690);c.lineTo(810,760);c.lineTo(-90,760);c.closePath();c.fill();
  c.restore();
}
// Lớp 2: công trình theo địa điểm (trượt vừa).
function congTrinhTQ(noi,dx,t){
  c.save();c.translate(dx*0.55,0);c.lineJoin="round";
  function mai(x,y,w,col){c.fillStyle=col;c.beginPath();c.moveTo(x-w/2-26,y);c.quadraticCurveTo(x,y-58,x+w/2+26,y);c.quadraticCurveTo(x+w/2,y-16,x+w/2-30,y-8);c.lineTo(x-w/2+30,y-8);c.quadraticCurveTo(x-w/2,y-16,x-w/2-26,y);c.closePath();c.fill();
    c.strokeStyle="rgba(0,0,0,.28)";c.lineWidth=4;c.stroke();
    c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=3;for(let i=-3;i<=3;i++)lineTQ(x+i*w/8,y-34+Math.abs(i)*4,x+i*w/8,y-10);}
  function cot(x,y,h,col){c.fillStyle=col;rrTQ(x-13,y,26,h,8);c.fill();c.strokeStyle="rgba(0,0,0,.3)";c.lineWidth=3;c.stroke();}
  if(noi==="cong-duong"||noi==="ban-quan"||noi==="ky-giay"){
    c.fillStyle="#f6e7c8";c.fillRect(56,430,608,470);c.strokeStyle="#8a5a33";c.lineWidth=6;c.strokeRect(56,430,608,470);
    mai(360,436,640,"#9c3d2e");mai(360,352,430,"#b34a38");
    c.fillStyle="#7a2e22";rrTQ(238,250,244,64,10);c.fill();c.strokeStyle="#ffd93d";c.lineWidth=4;c.stroke();
    txtTQ("CÔNG ĐƯỜNG",360,283,40,"#ffe97a");
    [110,610].forEach(function(x){cot(x,452,448,"#a33b2c");});
    c.fillStyle="#fff8ea";rrTQ(96,520,120,190,8);c.fill();rrTQ(504,520,120,190,8);c.fill();
    c.strokeStyle="#8a5a33";c.lineWidth=4;c.strokeRect(96,520,120,190);c.strokeRect(504,520,120,190);
    txtTQ("CÔNG",156,575,44,"#7a2e22");txtTQ("MINH",156,640,44,"#7a2e22");
    txtTQ("LIÊM",564,575,44,"#7a2e22");txtTQ("CHÍNH",564,640,44,"#7a2e22");
    c.fillStyle="#5d3a1e";rrTQ(258,560,204,340,10);c.fill();
    c.fillStyle="#ffd93d";circTQ(330,735,11);c.fill();circTQ(390,735,11);c.fill();
  }else if(noi==="chuong-ga"||noi==="trung"){
    c.fillStyle="#c98d54";c.fillRect(70,560,580,340);c.strokeStyle="#7a4b24";c.lineWidth=6;c.strokeRect(70,560,580,340);
    mai(360,566,620,"#8a5a33");
    c.strokeStyle="rgba(90,55,20,.55)";c.lineWidth=5;
    for(let x=110;x<640;x+=52)lineTQ(x,575,x,895);
    lineTQ(70,700,650,700);lineTQ(70,810,650,810);
    c.fillStyle="#7a4b24";rrTQ(292,690,136,210,10);c.fill();
    c.fillStyle="#e8c98a";ellTQ(360,858,96,30);c.fill();
    txtTQ("CHUỒNG GÀ",360,628,38,"#fff3d6");
  }else if(noi==="kho-thoc"){
    c.fillStyle="#e9d8ae";c.fillRect(66,470,588,430);c.strokeStyle="#8a5a33";c.lineWidth=6;c.strokeRect(66,470,588,430);
    mai(360,476,630,"#7a5a2e");
    c.fillStyle="#5d3a1e";rrTQ(252,590,216,310,10);c.fill();
    c.strokeStyle="#ffd93d";c.lineWidth=5;lineTQ(360,590,360,900);
    c.fillStyle="#7a2e22";rrTQ(238,496,244,58,10);c.fill();txtTQ("KHO THÓC",360,526,38,"#ffe97a");
    [120,600].forEach(function(x){c.fillStyle="#d9b96a";ellTQ(x,872,64,44);c.fill();c.strokeStyle="#a9832f";c.lineWidth=4;c.stroke();
      c.beginPath();c.moveTo(x-30,838);c.quadraticCurveTo(x,812,x+30,838);c.stroke();});
  }else if(noi==="nha-bep"){
    // Bếp Phú Ông tối: tường gạch, cửa sổ trăng, kệ nồi, dây ớt/tỏi, bếp lửa.
    c.fillStyle="#6b4a35";c.fillRect(40,380,640,520);
    c.strokeStyle="rgba(40,22,10,.5)";c.lineWidth=3;
    for(let y=420;y<900;y+=44)lineTQ(40,y,680,y);
    for(let x=90;x<680;x+=86)lineTQ(x,380,x,900);
    mai(360,386,680,"#4a3220");
    c.fillStyle="#1d2b52";rrTQ(492,448,132,150,12);c.fill();c.strokeStyle="#3a2410";c.lineWidth=7;c.stroke();
    lineTQ(558,448,558,598);lineTQ(492,523,624,523);
    c.fillStyle="#fff6d8";circTQ(588,486,22);c.fill();
    c.fillStyle="#fff";for(let i=0;i<10;i++){circTQ(506+(i*37)%104,462+(i*53)%118,2.6);c.fill();}
    // kệ gỗ + nồi niêu bát
    c.fillStyle="#4a2c12";rrTQ(66,560,300,18,6);c.fill();rrTQ(66,668,300,18,6);c.fill();
    [[104,522,34],[176,516,42],[256,524,32],[322,518,38]].forEach(function(n){
      c.fillStyle="#3c3c44";ellTQ(n[0],n[1],n[2],n[2]*0.72);c.fill();
      c.fillStyle="#55555f";ellTQ(n[0],n[1]-n[2]*0.55,n[2]*0.72,10);c.fill();
      c.strokeStyle="#22222a";c.lineWidth=4;c.stroke();});
    [[110,640],[178,634],[248,642],[318,636]].forEach(function(n){
      c.fillStyle="#e8e2d2";c.beginPath();c.arc(n[0],n[1],30,0,Math.PI);c.closePath();c.fill();
      c.strokeStyle="#8a7a5a";c.lineWidth=4;c.stroke();
      c.fillStyle="#b84a38";ellTQ(n[0],n[1]+2,24,7);c.fill();});
    // dây ớt đỏ + tỏi treo
    c.strokeStyle="#3a2410";c.lineWidth=4;lineTQ(420,430,420,640);lineTQ(462,430,462,612);
    for(let i=0;i<7;i++){c.fillStyle=i%2?"#c0392b":"#e74c3c";
      ellTQ(420+(i%2?13:-13),458+i*27,10,20,(i%2?0.5:-0.5));c.fill();}
    for(let i=0;i<5;i++){c.fillStyle="#f2ead8";ellTQ(462,458+i*34,15,19);c.fill();
      c.strokeStyle="rgba(140,110,60,.6)";c.lineWidth=2.4;c.stroke();}
    c.fillStyle="#7a2e22";rrTQ(238,404,244,56,10);c.fill();txtTQ("BẾP PHÚ ÔNG",360,433,34,"#ffe97a");
    // ánh lửa hắt tường
    const fg=c.createRadialGradient(360,860,30,360,860,340);
    fg.addColorStop(0,"rgba(255,170,60,.5)");fg.addColorStop(1,"rgba(255,170,60,0)");
    c.fillStyle=fg;c.fillRect(20,520,680,380);
  }else if(noi==="cho"){
    // Chợ sáng: sạp mái lá, giỏ rau/trứng, cờ, người mua xa mờ.
    mai(150,520,300,"#a9832f");mai(570,520,300,"#8a6a2e");mai(360,452,340,"#b8935a");
    [[36,528],[456,528]].forEach(function(g){
      c.fillStyle="#f3e3c2";c.fillRect(g[0],g[1],228,300);
      c.strokeStyle="#8a5a33";c.lineWidth=5;c.strokeRect(g[0],g[1],228,300);});
    c.fillStyle="#e9d8ae";c.fillRect(216,460,288,368);c.strokeStyle="#8a5a33";c.strokeRect(216,460,288,368);
    c.fillStyle="#7a2e22";rrTQ(262,478,196,52,10);c.fill();txtTQ("CHỢ LÀNG",360,505,36,"#ffe97a");
    // quầy hàng: rau xanh, cà chua, trứng, vải màu
    [[70,790,"#57b25e"],[160,806,"#e74c3c"],[500,790,"#f4b942"],[592,806,"#57b25e"]].forEach(function(g){
      c.fillStyle="#a9832f";c.beginPath();c.moveTo(g[0]-52,g[1]);c.lineTo(g[0]+52,g[1]);
      c.lineTo(g[0]+36,g[1]+58);c.lineTo(g[0]-36,g[1]+58);c.closePath();c.fill();
      c.strokeStyle="#7a5a14";c.lineWidth=4;c.stroke();
      for(let i=0;i<7;i++){c.fillStyle=g[2];circTQ(g[0]-36+(i%4)*24,g[1]-8-Math.floor(i/4)*20,15);c.fill();
        c.strokeStyle="rgba(60,40,10,.4)";c.lineWidth=2.4;c.stroke();}});
    ["#e74c3c","#f4b942","#2e7d6b","#6b3fa0"].forEach(function(col,i){
      c.fillStyle=col;rrTQ(240+i*62,560,50,150,8);c.fill();
      c.strokeStyle="rgba(0,0,0,.3)";c.lineWidth=3;c.stroke();});
    // cờ tam giác dây ngang
    c.strokeStyle="#5d3a1e";c.lineWidth=4;
    c.beginPath();c.moveTo(20,420);c.quadraticCurveTo(360,492,700,420);c.stroke();
    for(let i=0;i<11;i++){const fx=52+i*62,fy=432+Math.sin(i/10*Math.PI)*34;
      c.fillStyle=["#e74c3c","#f4b942","#2e7d6b","#4a90b8"][i%4];
      c.beginPath();c.moveTo(fx-17,fy);c.lineTo(fx+17,fy);c.lineTo(fx,fy+38+Math.sin(t*3+i)*4);c.closePath();c.fill();}
  }else if(noi==="song"){
    // Bến sông: bờ đá, tre, thuyền xa, núi, cọc tre.
    c.fillStyle="#5d9455";c.beginPath();c.moveTo(-90,760);c.quadraticCurveTo(200,640,420,730);
    c.quadraticCurveTo(620,650,810,740);c.lineTo(810,830);c.lineTo(-90,830);c.closePath();c.fill();
    [[70,700],[640,690]].forEach(function(g){
      c.strokeStyle="#3e7d3a";c.lineWidth=13;c.lineCap="round";
      for(let i=-2;i<=2;i++)lineTQ(g[0]+i*22,g[1]+90,g[0]+i*34,g[1]-190-Math.abs(i)*-18);
      c.fillStyle="#57b25e";
      for(let i=0;i<9;i++)ellTQ(g[0]-70+(i%5)*36,g[1]-196+Math.floor(i/5)*44,44,17,(i%3-1)*0.5),c.fill();});
    c.fillStyle="#8d8578";
    [[150,812,64],[268,836,48],[520,824,58],[628,848,44]].forEach(function(g){
      ellTQ(g[0],g[1],g[2],g[2]*0.52);c.fill();c.strokeStyle="rgba(60,55,45,.55)";c.lineWidth=4;c.stroke();});
    c.save();c.translate(560,612+Math.sin(t*1.6)*5);c.scale(0.42,0.42);
    c.fillStyle="#7a4b24";c.beginPath();c.moveTo(-160,0);c.lineTo(160,0);c.lineTo(104,58);c.lineTo(-104,58);c.closePath();c.fill();
    c.strokeStyle="#4a2c12";c.lineWidth=10;lineTQ(0,0,0,-150);
    c.fillStyle="#f3e3c2";c.beginPath();c.moveTo(6,-146);c.lineTo(6,-16);c.lineTo(104,-16);c.closePath();c.fill();
    c.restore();
    c.fillStyle="#7a2e22";rrTQ(262,404,196,54,10);c.fill();txtTQ("BẾN SÔNG",360,432,36,"#ffe97a");
  }else{
    // sân đình / mặc định
    c.fillStyle="#f3e3c2";c.fillRect(66,500,588,400);c.strokeStyle="#8a5a33";c.lineWidth=6;c.strokeRect(66,500,588,400);
    mai(360,506,640,"#8c4a2f");mai(360,424,440,"#a35a38");
    c.fillStyle="#7a2e22";rrTQ(252,330,216,58,10);c.fill();txtTQ("ĐÌNH LÀNG",360,360,38,"#ffe97a");
    [120,600].forEach(function(x){cot(x,522,378,"#8a5a33");});
    c.fillStyle="#5d3a1e";rrTQ(272,610,176,290,10);c.fill();
    c.fillStyle="#c0392b";[196,524].forEach(function(x){rrTQ(x-34,548,68,150,8);c.fill();});
    txtTQ("PHÚC",196,600,36,"#ffe97a");txtTQ("LỘC",524,600,36,"#ffe97a");
    c.fillStyle="#3e7d3a";ellTQ(56,760,66,150);c.fill();ellTQ(664,760,66,150);c.fill();
    c.fillStyle="#2f662c";ellTQ(40,640,52,96);c.fill();ellTQ(680,640,52,96);c.fill();
  }
  c.restore();
}
// Lớp mặt đất + tiền cảnh (trượt nhanh nhất).
function datTQ(dx,t,noi){
  const bangDat=noi==="song"?["#3f8fb8","#2e6b8a","#1d4a63"]:noi==="nha-bep"?["#7a5a40","#64482f","#4a3220"]:noi==="cho"?["#d9b96a","#c9a86a","#a9832f"]:["#c9a86a","#b8935a","#8a6a3e"];
  const g=c.createLinearGradient(0,860,0,1280);g.addColorStop(0,bangDat[0]);g.addColorStop(0.35,bangDat[1]);g.addColorStop(1,bangDat[2]);
  c.fillStyle=g;c.fillRect(-80,862,880,418);
  c.save();c.translate(dx,0);
  c.fillStyle="rgba(255,240,200,.35)";ellTQ(360,930,330,44);c.fill();
  c.strokeStyle="rgba(90,60,25,.35)";c.lineWidth=4;
  for(let i=0;i<7;i++){c.beginPath();c.moveTo(-60,960+i*44);c.quadraticCurveTo(360,930+i*44,780,960+i*44);c.stroke();}
  c.fillStyle="rgba(60,40,15,.25)";
  for(let i=0;i<22;i++){ellTQ((i*149)%760-20,920+(i*67)%300,16+(i%4)*7,6);c.fill();}
  if(noi==="song"){c.strokeStyle="rgba(220,245,255,.8)";c.lineWidth=6;c.lineCap="round";
    for(let i=0;i<6;i++){const wy=936+i*52;c.beginPath();c.moveTo(10,wy);
      c.quadraticCurveTo(190,wy-16+Math.sin(t*3+i)*6,370,wy);
      c.quadraticCurveTo(550,wy+16,710,wy);c.stroke();}}
  if(noi==="nha-bep"){c.strokeStyle="rgba(30,18,8,.55)";c.lineWidth=4;
    for(let i=0;i<6;i++)lineTQ(-60,916+i*58,780,916+i*58);}
  c.restore();
  // Tiền cảnh: lá/cột mờ hai mép tạo chiều sâu, không che nhân vật.
  c.save();c.translate(dx*1.5,0);c.fillStyle="rgba(38,84,40,.92)";
  [[-16,1010,1],[736,1030,-1]].forEach(function(s){
    for(let i=0;i<6;i++){c.save();c.translate(s[0],s[1]+i*36);c.rotate(s[2]*(0.7+i*0.16)+Math.sin(t*1.6+i)*0.05);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s[2]*66,-26,s[2]*118,6);c.quadraticCurveTo(s[2]*60,30,0,16);c.closePath();c.fill();c.restore();}
  });
  c.restore();
}
// Nhân vật chibi: dau=1 Bờm (chỏm, bà ba vá, quạt), dau=0 Phú Ông quan phủ.
// s: hệ số; Phú Ông s=1 cao ~350px (27% khung), Bờm s=0.63. pose/mood/dungCu.
function nhanVatTQ(px,gy,s,o,t){
  const bob=Math.abs(Math.sin(t*3.1+px))*5*s, hipY=gy-118*s-bob, shY=hipY-104*s, headR=72*s, headY=shY-headR+16*s;
  c.save();c.lineCap="round";c.lineJoin="round";
  c.fillStyle="rgba(40,25,8,.32)";ellTQ(px,gy+8,86*s,15*s);c.fill();
  const buoc=Math.sin(t*6+px)*10*s;
  // Chân: Bờm quần nâu xắn + chân trần; Phú Ông quần trắng dài + guốc gỗ.
  [-1,1].forEach(function(d){
    const fx=px+d*34*s+(d>0?buoc:-buoc)*0.4;
    c.strokeStyle=o.quan;c.lineWidth=(o.bom?30:38)*s;
    lineTQ(px+d*24*s,hipY,fx,gy-16*s);
    if(o.bom){c.fillStyle="#f2c49b";ellTQ(fx+8*s,gy-7*s,20*s,9*s);c.fill();}
    else{c.fillStyle="#8a5a33";rrTQ(fx-24*s,gy-15*s,52*s,14*s,6*s);c.fill();
      c.fillStyle="#5d3a1e";c.fillRect(fx-18*s,gy-3*s,12*s,7*s);c.fillRect(fx+10*s,gy-3*s,12*s,7*s);}
  });
  // Thân áo: Bờm bà ba nâu vá; Phú Ông áo dài hoa văn, bụng tròn.
  const rong=o.bom?56:78;
  const tg=c.createLinearGradient(px-rong*s,0,px+rong*s,0);
  tg.addColorStop(0,shadeTQ(o.ao,0.78));tg.addColorStop(0.45,o.ao);tg.addColorStop(1,shadeTQ(o.ao,0.85));
  c.fillStyle=tg;c.beginPath();
  c.moveTo(px-rong*s,shY+8*s);c.quadraticCurveTo(px,shY-24*s,px+rong*s,shY+8*s);
  c.quadraticCurveTo(px+(rong+8)*s,hipY-30*s,px+(rong-6)*s,hipY+26*s);
  c.quadraticCurveTo(px,hipY+44*s,px-(rong-6)*s,hipY+26*s);
  c.quadraticCurveTo(px-(rong+8)*s,hipY-30*s,px-rong*s,shY+8*s);c.closePath();c.fill();
  c.strokeStyle="rgba(30,18,6,.55)";c.lineWidth=4*s;c.stroke();
  if(o.bom){
    c.fillStyle="#c98d54";rrTQ(px-38*s,hipY-52*s,34*s,34*s,5*s);c.fill();
    c.strokeStyle="rgba(255,240,200,.8)";c.lineWidth=2.4*s;c.setLineDash([6*s,5*s]);c.strokeRect(px-38*s,hipY-52*s,34*s,34*s);c.setLineDash([]);
    c.fillStyle="#8a6a45";rrTQ(px+12*s,shY+34*s,28*s,28*s,5*s);c.fill();
    c.strokeStyle="#5d3a1e";c.lineWidth=3.4*s;lineTQ(px,shY+16*s,px,hipY+30*s);
    [-30,0,30].forEach(function(dy){c.fillStyle="#e8d8ae";circTQ(px,shY+(44+dy)*s,4.4*s);c.fill();});
  }else{
    c.strokeStyle="rgba(255,217,61,.75)";c.lineWidth=3*s;
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){circTQ(px+(-42+j*42)*s,shY+(34+i*38)*s,9*s);c.stroke();}
    c.fillStyle="#ffd93d";rrTQ(px-rong*s,hipY+8*s,rong*2*s,15*s,7*s);c.fill();
    c.fillStyle="#fff8ea";ellTQ(px,shY+20*s,17*s,24*s);c.fill();
  }
  // Tay hai đoạn vai-khuỷu-cổ tay (sửa 2027-01-01 theo lỗi Bom bắt):
  // IK tới điểm tay đích theo pose, khuỷu luôn gập ra ngoài-xuống, tay áo
  // liền vai phủ cả cẳng tay (chỉ cổ tay+bàn tay da), chỏm vai che khớp,
  // dao động easing nhỏ không giật/gãy. Tay đích tránh vùng mặt.
  const dich={ // [trái, phải] độ lệch tay đích so với vai (đơn vị s)
    chi:[[-52,96],[128,18]], cam:[[-56,100],[84,74]],
    ky:[[-118,70],[58,104]], dap:[[-58,102],[-20,92]],
    nghi:[[-54,98],[118,-64]], khoc:[[-88,66],[88,66]],
    cuoi:[[-96,-58],[118,-72]], dung:[[-58,104],[58,104]],
    om:[[-34,92],[40,92]], xo:[[-58,100],[112,-6]],
    khoanh:[[86,74],[-86,96]], gai:[[-56,102],[66,-118]],
    xe:[[-118,-34],[118,-34]], bung:[[-40,110],[44,110]]};
  const pose=dich[o.pose]||dich.dung;
  const ease=function(x){return x*x*(3-2*x);};
  const nhip=ease(0.5+0.5*Math.sin(t*(o.pose==="dap"?5.2:2.6)+px*0.02))-0.5;
  o.tay={};
  [[-1,pose[0],"trai"],[1,pose[1],"phai"]].forEach(function(def){
    const d=def[0];
    const sx=px+d*(rong-14)*s, sy=shY+26*s;
    let hx=sx+def[1][0]*s, hy=sy+def[1][1]*s;
    if(o.pose==="dap"&&d>0) hy+=nhip*34*s;              // đập bàn: tay lên-xuống êm
    else if(o.pose==="cuoi") hy+=nhip*14*s;
    else if(o.pose==="chi"&&d>0) hx+=nhip*10*s;
    else if(o.pose==="gai"&&d>0) hx+=nhip*16*s;
    else if(o.pose==="xe") hx+=d*nhip*22*s;
    else hy+=nhip*6*s;
    const L1=64*s,L2=60*s;
    let dx=hx-sx,dy=hy-sy,dist=Math.hypot(dx,dy);
    const maxD=(L1+L2)*0.98;
    if(dist>maxD){dx*=maxD/dist;dy*=maxD/dist;hx=sx+dx;hy=sy+dy;dist=maxD;}
    const a=Math.acos(Math.max(-1,Math.min(1,(L1*L1+dist*dist-L2*L2)/(2*L1*dist))));
    const goc=Math.atan2(dy,dx)+d*a; // khuỷu gập ra ngoài thân
    const ex=sx+Math.cos(goc)*L1, ey=sy+Math.sin(goc)*L1;
    // Tay áo liền: đoạn trên đậm, đoạn dưới thu dần, cổ tay áo sáng.
    c.strokeStyle=shadeTQ(o.ao,0.7);c.lineWidth=36*s;lineTQ(sx,sy,ex,ey);
    c.strokeStyle=o.ao;c.lineWidth=31*s;lineTQ(sx,sy,ex,ey);
    c.strokeStyle=shadeTQ(o.ao,0.82);c.lineWidth=27*s;lineTQ(ex,ey,hx,hy);
    c.strokeStyle=o.ao;c.lineWidth=23*s;lineTQ(ex,ey,hx,hy);
    c.fillStyle=o.ao;circTQ(sx,sy,21*s);c.fill();       // chỏm vai liền thân áo
    c.strokeStyle="rgba(30,18,6,.45)";c.lineWidth=3*s;c.stroke();
    c.fillStyle=shadeTQ(o.ao,0.9);circTQ(ex,ey,15*s);c.fill(); // khớp khuỷu tròn
    const ux=(hx-ex)/(L2||1),uy=(hy-ey)/(L2||1);
    c.strokeStyle="#f6e3bd";c.lineWidth=17*s;           // cổ tay áo
    lineTQ(hx-ux*14*s,hy-uy*14*s,hx-ux*4*s,hy-uy*4*s);
    c.fillStyle="#f2c49b";circTQ(hx,hy,14.5*s);c.fill(); // bàn tay bám đạo cụ
    c.strokeStyle="rgba(120,70,30,.5)";c.lineWidth=2.6*s;c.stroke();
    o.tay[def[2]]=[hx,hy];
  });
  // Đầu to chibi + mặt biểu cảm.
  c.fillStyle="#f2c49b";ellTQ(px-headR,headY+8*s,15*s,20*s);c.fill();ellTQ(px+headR,headY+8*s,15*s,20*s);c.fill();
  const hg=c.createRadialGradient(px-26*s,headY-34*s,10,px,headY,headR*1.25);
  hg.addColorStop(0,"#ffd9ae");hg.addColorStop(1,"#f0b98a");
  c.fillStyle=hg;circTQ(px,headY,headR);c.fill();
  c.strokeStyle="rgba(90,50,20,.55)";c.lineWidth=4*s;c.stroke();
  c.fillStyle="rgba(255,140,140,.5)";ellTQ(px-44*s,headY+26*s,15*s,10*s);c.fill();ellTQ(px+44*s,headY+26*s,15*s,10*s);c.fill();
  const nhay=(t*0.5+px*0.01)%3.6>3.45?0.12:1;
  const mood=o.mood||"vui";
  [-1,1].forEach(function(d){
    const ex=px+d*27*s,ey=headY-6*s;
    if(mood==="khoc"){c.strokeStyle="#33241a";c.lineWidth=5*s;
      lineTQ(ex-11*s,ey-8*s,ex+11*s,ey+8*s);lineTQ(ex-11*s,ey+8*s,ex+11*s,ey-8*s);}
    else{c.fillStyle="#fff";ellTQ(ex,ey,13*s,15*s*nhay);c.fill();
      if(nhay>0.5){c.fillStyle="#26201c";circTQ(ex+(o.nhin||0)*5*s,ey+1*s,6.4*s);c.fill();
        c.fillStyle="#fff";circTQ(ex+2.4*s,ey-2.4*s,2.2*s);c.fill();}}
    c.strokeStyle="#33241a";c.lineWidth=6*s;c.lineCap="round";
    const nhiu=mood==="gian"?10*s:mood==="so"?-8*s:0;
    lineTQ(ex-15*s,ey-26*s+(d>0?nhiu:0),ex+15*s,ey-26*s+(d<0?nhiu:0));
  });
  c.strokeStyle="rgba(150,90,45,.8)";c.lineWidth=4*s;
  c.beginPath();c.moveTo(px,headY+8*s);c.quadraticCurveTo(px+6*s,headY+20*s,px,headY+26*s);c.stroke();
  // Miệng: nói nhép theo t khi o.noi, còn lại theo mood. Râu Phú Ông không che miệng.
  const mo=o.noi?7+Math.abs(Math.sin(t*11))*11:mood==="cuoi"?17:mood==="khoc"?9:mood==="so"?12:7;
  c.fillStyle="#7a3524";
  if(mood==="khoc"){c.beginPath();c.arc(px,headY+58*s,20*s,Math.PI*1.15,Math.PI*1.85);c.lineWidth=6*s;c.strokeStyle="#7a3524";c.stroke();}
  else{ellTQ(px,headY+42*s,(mood==="so"?13:20)*s,mo*s);c.fill();
    if(mood==="cuoi"||o.noi){c.fillStyle="#fff";rrTQ(px-15*s,headY+42*s-mo*s,30*s,9*s,4*s);c.fill();}}
  if(mood==="khoc"){c.strokeStyle="rgba(90,170,240,.9)";c.lineWidth=6*s;
    [-1,1].forEach(function(d){const ry=headY+18*s+((t*90+ (d>0?40:0))%64)*s;
      lineTQ(px+d*27*s,headY+10*s,px+d*31*s,ry);});}
  if(o.bom){
    // Tóc cạo hai bên + chỏm trái đào lệch.
    c.fillStyle="#2b211c";
    c.beginPath();c.arc(px,headY-6*s,headR,Math.PI*1.02,Math.PI*1.98);c.quadraticCurveTo(px,headY-headR*0.62,px-headR,headY-6*s);c.closePath();c.fill();
    c.save();c.translate(px+16*s,headY-headR+4*s);c.rotate(0.28+Math.sin(t*3.4)*0.07);
    ellTQ(0,-20*s,17*s,27*s,0.25);c.fill();c.restore();
  }else{
    // Mũ quan + ria hai bên miệng + râu cằm hẹp dưới môi.
    c.fillStyle="#33241a";
    c.beginPath();c.moveTo(px-30*s,headY+30*s);c.quadraticCurveTo(px-58*s,headY+44*s,px-40*s,headY+58*s);
    c.quadraticCurveTo(px-26*s,headY+50*s,px-24*s,headY+40*s);c.closePath();c.fill();
    c.beginPath();c.moveTo(px+30*s,headY+30*s);c.quadraticCurveTo(px+58*s,headY+44*s,px+40*s,headY+58*s);
    c.quadraticCurveTo(px+26*s,headY+50*s,px+24*s,headY+40*s);c.closePath();c.fill();
    c.beginPath();c.moveTo(px-15*s,headY+56*s);c.quadraticCurveTo(px,headY+112*s,px+15*s,headY+56*s);
    c.quadraticCurveTo(px,headY+70*s,px-15*s,headY+56*s);c.closePath();c.fill();
    c.fillStyle=o.mu||"#7a2e22";
    rrTQ(px-52*s,headY-headR-16*s,104*s,52*s,16*s);c.fill();
    c.strokeStyle="rgba(0,0,0,.4)";c.lineWidth=4*s;c.stroke();
    c.fillStyle="#ffd93d";rrTQ(px-52*s,headY-headR+24*s,104*s,13*s,6*s);c.fill();
    c.fillStyle=o.mu||"#7a2e22";
    ellTQ(px-84*s,headY-headR+8*s,34*s,17*s,-0.35);c.fill();
    ellTQ(px+84*s,headY-headR+8*s,34*s,17*s,0.35);c.fill();
    c.fillStyle="#ffd93d";circTQ(px,headY-headR-24*s,13*s);c.fill();
  }
  c.restore();
  return o.tay;
}
function gaTQ(px,py,s,t,lat){
  c.save();c.translate(px,py);c.scale(s*(lat||1),s);c.lineJoin="round";
  const mo=Math.sin(t*7)*0.14;
  c.fillStyle="rgba(40,25,8,.28)";ellTQ(0,66,58,11);c.fill();
  c.strokeStyle="#e8a13a";c.lineWidth=7;c.lineCap="round";
  lineTQ(-16,34,-20,64);lineTQ(18,34,24,64);
  lineTQ(-20,64,-34,68);lineTQ(-20,64,-8,69);lineTQ(24,64,12,69);lineTQ(24,64,38,68);
  c.fillStyle="#2e7d6b";
  [-1,-0.4,0.3].forEach(function(a,i){c.save();c.translate(-52,-8);c.rotate(-0.9+a*0.55+mo);
    ellTQ(-34,-24,42,15,-0.7);c.fill();c.restore();});
  const bg=c.createRadialGradient(-14,-24,8,0,0,78);bg.addColorStop(0,"#ff9d5c");bg.addColorStop(1,"#d95f2e");
  c.fillStyle=bg;ellTQ(0,0,66,50,-0.12);c.fill();c.strokeStyle="rgba(90,40,10,.5)";c.lineWidth=4;c.stroke();
  c.fillStyle="#f4b942";ellTQ(-6,8,40,27,-0.35+mo);c.fill();c.stroke();
  c.strokeStyle="rgba(120,60,10,.6)";c.lineWidth=3.4;
  [-16,0,16].forEach(function(dy){c.beginPath();c.arc(-6,8+dy*0.5,30,0.4,2.4);c.stroke();});
  c.fillStyle="#d95f2e";circTQ(56,-42,30);c.fill();c.stroke();
  c.fillStyle="#c0392b";
  [-16,0,16].forEach(function(dx){circTQ(56+dx,-72-Math.abs(dx)*0.2,13);c.fill();});
  ellTQ(52,-14,11,17);c.fill();
  c.fillStyle="#f4a900";c.beginPath();c.moveTo(80,-48);c.lineTo(112,-38+mo*30);c.lineTo(80,-28);c.closePath();c.fill();
  c.fillStyle="#fff";circTQ(62,-48,9);c.fill();c.fillStyle="#26201c";circTQ(64,-48,4.6);c.fill();
  c.restore();
}
function trungTQ(px,py,s,t){
  c.save();c.translate(px,py+Math.sin(t*2.6)*3);c.scale(s,s);
  c.fillStyle="rgba(40,25,8,.25)";ellTQ(0,44,40,9);c.fill();
  const g=c.createRadialGradient(-14,-18,6,0,0,58);g.addColorStop(0,"#ffffff");g.addColorStop(1,"#eadfc6");
  c.fillStyle=g;c.beginPath();c.moveTo(0,-56);c.bezierCurveTo(36,-56,46,-8,46,14);
  c.bezierCurveTo(46,44,26,58,0,58);c.bezierCurveTo(-26,58,-46,44,-46,14);
  c.bezierCurveTo(-46,-8,-36,-56,0,-56);c.closePath();c.fill();
  c.strokeStyle="rgba(140,110,60,.55)";c.lineWidth=4;c.stroke();
  c.restore();
}
function banQuanTQ(px,py,t,giay){
  c.save();c.translate(px,py);
  c.fillStyle="rgba(40,25,8,.3)";ellTQ(0,150,240,24);c.fill();
  c.fillStyle="#7a2e22";rrTQ(-228,-96,456,150,14);c.fill();
  c.strokeStyle="#4a1c12";c.lineWidth=6;c.stroke();
  c.fillStyle="#9c3d2e";rrTQ(-228,-96,456,34,14);c.fill();
  c.fillStyle="#ffd93d";txtTQ("✦ ✦ ✦",0,-78,30,"#ffd93d");
  c.fillStyle="#5d2418";rrTQ(-196,54,52,96,8);c.fill();rrTQ(144,54,52,96,8);c.fill();
  if(giay){c.save();c.translate(-70,-118);c.rotate(-0.05);
    c.fillStyle="#fff8ea";rrTQ(-96,-64,192,128,8);c.fill();c.strokeStyle="#b8935a";c.lineWidth=4;c.stroke();
    txtTQ("GÀ TRỐNG",0,-34,30,"#7a2e22");txtTQ("ĐẺ TRỨNG",0,4,30,"#7a2e22");
    c.strokeStyle="#c0392b";c.lineWidth=5;circTQ(52,40,24);c.stroke();txtTQ("KÝ",52,41,22,"#c0392b");
    c.restore();}
  c.fillStyle="#33241a";rrTQ(96,-128,86,34,8);c.fill();
  c.fillStyle="#ffd93d";circTQ(139,-112,10);c.fill();
  c.restore();
}
function butTQ(px,py,t){
  c.save();c.translate(px,py);c.rotate(0.55+Math.sin(t*5)*0.05);
  c.strokeStyle="#5d3a1e";c.lineWidth=13;c.lineCap="round";lineTQ(0,-58,0,10);
  c.fillStyle="#26201c";c.beginPath();c.moveTo(-10,8);c.lineTo(10,8);c.lineTo(0,34);c.closePath();c.fill();
  c.restore();
}
function quatTQ(px,py,t){
  c.save();c.translate(px,py);c.rotate(-0.5+Math.sin(t*5)*0.18);
  c.fillStyle="#e8d8ae";c.beginPath();c.moveTo(0,0);c.arc(0,0,74,Math.PI*1.08,Math.PI*1.92);c.closePath();c.fill();
  c.strokeStyle="#a9832f";c.lineWidth=4;c.stroke();
  for(let i=0;i<=6;i++){const a=Math.PI*(1.08+i*0.14);lineTQ(0,0,Math.cos(a)*74,Math.sin(a)*74);}
  c.strokeStyle="#7a4b24";c.lineWidth=9;c.lineCap="round";lineTQ(0,0,0,44);
  c.restore();
}
function voiTQ(px,py,s,t){
  c.save();c.translate(px,py);c.scale(s,s);c.lineJoin="round";
  c.fillStyle="rgba(40,25,8,.28)";ellTQ(0,118,170,20);c.fill();
  c.fillStyle="#8d99ae";
  [-96,-34,44,104].forEach(function(x){rrTQ(x-24,34,48,86,16);c.fill();});
  ellTQ(0,0,158,92);c.fill();c.strokeStyle="rgba(50,60,80,.5)";c.lineWidth=5;c.stroke();
  circTQ(138,-34,66);c.fill();c.stroke();
  ellTQ(104,-30,44,58,0.25);c.fillStyle="#77839a";c.fill();c.stroke();
  c.strokeStyle="#8d99ae";c.lineWidth=34;c.lineCap="round";
  c.beginPath();c.moveTo(188,-16);c.quadraticCurveTo(238,44,214,104+Math.sin(t*2.2)*10);c.stroke();
  c.fillStyle="#fff";c.beginPath();c.moveTo(176,22);c.quadraticCurveTo(216,44,224,76);c.quadraticCurveTo(196,58,172,44);c.closePath();c.fill();
  c.fillStyle="#26201c";circTQ(152,-52,7);c.fill();
  c.fillStyle="#c0392b";rrTQ(-78,-96,150,58,14);c.fill();txtTQ("VOI",-3,-66,34,"#ffe97a");
  c.restore();
}
function thuyenTQ(px,py,t){
  c.save();c.translate(px,py+Math.sin(t*1.8)*7);c.rotate(Math.sin(t*1.8)*0.02);
  c.fillStyle="#7a4b24";c.beginPath();c.moveTo(-270,-40);c.lineTo(270,-40);c.lineTo(196,66);c.quadraticCurveTo(0,104,-196,66);c.closePath();c.fill();
  c.strokeStyle="#4a2c12";c.lineWidth=6;c.stroke();
  c.strokeStyle="rgba(255,230,180,.5)";c.lineWidth=4;lineTQ(-238,-12,238,-12);
  c.restore();
  c.strokeStyle="rgba(70,150,200,.75)";c.lineWidth=8;c.lineCap="round";
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(30,py+96+i*30);
    c.quadraticCurveTo(180,py+78+i*30+Math.sin(t*3+i)*7,360,py+96+i*30);
    c.quadraticCurveTo(540,py+114+i*30,690,py+96+i*30);c.stroke();}
}
function dieuTQ(px,py,t){
  const dx=Math.sin(t*1.4)*36,dy=Math.cos(t*1.9)*22;
  c.strokeStyle="rgba(60,40,20,.65)";c.lineWidth=3;
  c.beginPath();c.moveTo(196,760);c.quadraticCurveTo(300,560,px+dx,py+dy+70);c.stroke();
  c.save();c.translate(px+dx,py+dy);c.rotate(Math.sin(t*1.7)*0.16);c.lineJoin="round";
  c.fillStyle="#e74c3c";c.beginPath();c.moveTo(0,-96);c.lineTo(76,0);c.lineTo(0,110);c.lineTo(-76,0);c.closePath();c.fill();
  c.fillStyle="#f4b942";c.beginPath();c.moveTo(0,-96);c.lineTo(76,0);c.lineTo(0,0);c.closePath();c.fill();
  c.fillStyle="#2e7d6b";c.beginPath();c.moveTo(0,110);c.lineTo(-76,0);c.lineTo(0,0);c.closePath();c.fill();
  c.strokeStyle="rgba(60,30,10,.6)";c.lineWidth=4;lineTQ(0,-96,0,110);lineTQ(-76,0,76,0);
  c.strokeStyle="#c0392b";c.lineWidth=5;
  c.beginPath();c.moveTo(0,110);c.quadraticCurveTo(30,160,-14,204);c.quadraticCurveTo(-44,236,8,268);c.stroke();
  c.restore();
}
function banhTroiTQ(px,py,t){
  c.save();c.translate(px,py);
  c.fillStyle="rgba(40,25,8,.28)";ellTQ(0,86,190,20);c.fill();
  c.fillStyle="#2e6b8a";ellTQ(0,30,196,66);c.fill();
  c.fillStyle="#4a90b8";ellTQ(0,14,196,58);c.fill();
  c.strokeStyle="#1d4a63";c.lineWidth=6;ellTQ(0,14,196,58);c.stroke();
  [[-104,6],[0,-16],[104,6],[-52,30],[56,32]].forEach(function(p,i){
    const bob=Math.sin(t*2.4+i*1.3)*5;
    const g=c.createRadialGradient(p[0]-14,p[1]+bob-16,6,p[0],p[1]+bob,52);
    g.addColorStop(0,"#ffffff");g.addColorStop(1,"#e6dbc4");
    c.fillStyle=g;circTQ(p[0],p[1]+bob,48);c.fill();
    c.strokeStyle="rgba(140,110,60,.5)";c.lineWidth=4;c.stroke();
    c.fillStyle="#8a5a33";circTQ(p[0],p[1]+bob-8,9);c.fill();});
  c.restore();
}

function noiMamDaTQ(px,py,t,moVung){
  c.save();c.translate(px,py);
  c.fillStyle="rgba(40,25,8,.35)";ellTQ(0,128,190,22);c.fill();
  // bếp đất + củi + lửa
  c.fillStyle="#8a6a45";c.beginPath();c.moveTo(-150,128);c.lineTo(-112,44);c.lineTo(112,44);c.lineTo(150,128);c.closePath();c.fill();
  c.strokeStyle="#5d4028";c.lineWidth=6;c.stroke();
  c.fillStyle="#33241a";ellTQ(0,104,74,34);c.fill();
  c.strokeStyle="#5d3a1e";c.lineWidth=15;c.lineCap="round";
  lineTQ(-52,118,44,96);lineTQ(52,118,-40,98);
  for(let i=0;i<5;i++){const fx=-44+i*22,fh=44+Math.sin(t*9+i*1.7)*13;
    c.fillStyle=i%2?"#f39c2c":"#e74c3c";
    c.beginPath();c.moveTo(fx-15,112);c.quadraticCurveTo(fx,112-fh,fx+15,112);
    c.quadraticCurveTo(fx,124,fx-15,112);c.closePath();c.fill();}
  c.fillStyle="#ffd93d";ellTQ(0,106,40,15);c.fill();
  // nồi gang lớn, quai, đinh tán, vệt khói
  const ng=c.createLinearGradient(-130,0,130,0);
  ng.addColorStop(0,"#2c2c33");ng.addColorStop(0.4,"#55555f");ng.addColorStop(1,"#26262e");
  c.fillStyle=ng;c.beginPath();c.moveTo(-128,-52);c.quadraticCurveTo(-136,38,-72,62);
  c.quadraticCurveTo(0,80,72,62);c.quadraticCurveTo(136,38,128,-52);c.closePath();c.fill();
  c.strokeStyle="#17171d";c.lineWidth=7;c.stroke();
  c.strokeStyle="#3c3c44";c.lineWidth=13;
  c.beginPath();c.arc(-132,-30,26,Math.PI*0.5,Math.PI*1.5);c.stroke();
  c.beginPath();c.arc(132,-30,26,-Math.PI*0.5,Math.PI*0.5);c.stroke();
  c.fillStyle="#8d99ae";for(let i=0;i<9;i++)circTQ(-104+i*26,-40,4.6),c.fill();
  c.fillStyle="rgba(255,255,255,.2)";ellTQ(-62,4,22,44,0.24);c.fill();
  if(moVung){
    // nước sôi + đá + mầm xanh nhô lên, hơi bốc
    c.fillStyle="#cfe8ef";ellTQ(0,-52,124,27);c.fill();c.strokeStyle="#7fb3c4";c.lineWidth=5;c.stroke();
    for(let i=0;i<8;i++){c.fillStyle="rgba(255,255,255,.85)";
      circTQ(-88+(i*53)%176,-58-((t*36+i*23)%22),5+(i%3)*3);c.fill();}
    c.fillStyle="#8d8578";ellTQ(-38,-62,44,26);c.fill();ellTQ(42,-58,36,22);c.fill();
    c.strokeStyle="rgba(60,55,45,.65)";c.lineWidth=4;c.stroke();
    c.strokeStyle="#3e7d3a";c.lineWidth=9;c.lineCap="round";
    lineTQ(2,-72,2,-128);lineTQ(2,-104,-36,-138);lineTQ(2,-104,42,-136);
    c.fillStyle="#57b25e";ellTQ(-50,-146,36,17,-0.6);c.fill();ellTQ(56,-144,36,17,0.6);c.fill();
    ellTQ(2,-142,20,30);c.fill();
    c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=9;
    for(let i=0;i<3;i++){const sx=-56+i*56;c.beginPath();c.moveTo(sx,-92);
      c.quadraticCurveTo(sx+22,-140,sx-8,-186+Math.sin(t*2.4+i)*9);c.stroke();}
  }else{
    c.save();c.translate(0,-58);c.rotate(Math.sin(t*7)*0.018);
    c.fillStyle="#6b4a35";ellTQ(0,0,134,32);c.fill();c.strokeStyle="#3a2410";c.lineWidth=7;c.stroke();
    c.strokeStyle="rgba(40,22,10,.6)";c.lineWidth=4;
    [-84,-42,0,42,84].forEach(function(x){c.beginPath();c.moveTo(x,-26);c.quadraticCurveTo(x+8,0,x,26);c.stroke();});
    c.fillStyle="#33241a";circTQ(0,-26,17);c.fill();
    c.restore();
    c.strokeStyle="rgba(255,255,255,.65)";c.lineWidth=8;
    for(let i=0;i<3;i++){const sx=-70+i*70;c.beginPath();c.moveTo(sx,-96);
      c.quadraticCurveTo(sx+18,-136,sx-6,-172+Math.sin(t*2.2+i)*8);c.stroke();}
  }
  c.restore();
}
function huTienTQ(px,py,t){
  c.save();c.translate(px,py);
  c.fillStyle="rgba(40,25,8,.3)";ellTQ(0,84,86,14);c.fill();
  const g=c.createLinearGradient(-76,0,76,0);
  g.addColorStop(0,"#7a4b24");g.addColorStop(0.45,"#b07a3e");g.addColorStop(1,"#6b4020");
  c.fillStyle=g;c.beginPath();c.moveTo(-52,-58);c.quadraticCurveTo(-84,-6,-62,58);
  c.quadraticCurveTo(0,88,62,58);c.quadraticCurveTo(84,-6,52,-58);c.closePath();c.fill();
  c.strokeStyle="#4a2c12";c.lineWidth=6;c.stroke();
  c.fillStyle="#5d3a1e";ellTQ(0,-58,54,17);c.fill();
  for(let i=0;i<9;i++){c.fillStyle="#ffd93d";circTQ(-40+(i%5)*20,-66-Math.floor(i/5)*15+Math.sin(t*3+i)*2,12);c.fill();
    c.strokeStyle="#c9a227";c.lineWidth=3;c.stroke();
    c.fillStyle="#c9a227";circTQ(-40+(i%5)*20,-66-Math.floor(i/5)*15,4.6);c.fill();}
  c.fillStyle="#c0392b";rrTQ(-34,-6,68,52,9);c.fill();txtTQ("TIỀN",0,21,30,"#ffe97a");
  c.restore();
}
function bienTQ(px,py,s){
  if(!s)return;
  c.save();c.translate(px,py);c.rotate(-0.03);
  c.font="800 34px "+FONT;const w=Math.min(620,c.measureText(s).width+64);
  c.fillStyle="#fff8ea";rrTQ(-w/2,-36,w,72,16);c.fill();
  c.strokeStyle="#7a2e22";c.lineWidth=6;c.stroke();
  c.fillStyle="#7a2e22";c.textAlign="center";c.textBaseline="middle";
  c.fillText(s,0,2,w-40);c.restore();
}
function veCanh(canh,idx,lt,alpha){
  const t=(canh.batDau||0)+lt;
  const beat=boDau(canh.hinh||"san-dinh").replace(/\\s+/g,"-");
  const the=(canh.the||[]).map(function(s){return tachNhieu(s)[0];}).filter(Boolean);
  c.save();c.globalAlpha*=alpha;
  const k=st.H/1280;c.translate((st.W-720*k)/2,0);c.scale(k,k);
  // Máy 2,5D: đẩy vào + lia + xoay rất nhẹ; chữ lớp riêng cố định phía sau.
  const day=1+Math.min(lt,4)*0.02, lia=Math.sin(Math.min(lt,4)*0.55+idx)*24;
  c.translate(360,700);c.scale(day,day);c.rotate(Math.sin(Math.min(lt,4)*0.4+idx)*0.004);c.translate(-360+lia,-700);
  const gio=beat==="mam-da"?"dem":beat==="chot-goc-nhin"?"chieu":beat==="chuong-ga"?"chieu":idx%4===3?"chieu":"sang";
  const noi=["cong-duong","ban-quan","ky-giay"].indexOf(beat)>=0?"cong-duong"
    :["chuong-ga","trung"].indexOf(beat)>=0?"chuong-ga"
    :beat==="kho-thoc"?"kho-thoc":beat==="mam-da"?"nha-bep"
    :beat==="can-voi"?"song":beat==="chot-goc-nhin"?"cho":"san-dinh";
  troiTQ(gio,t,lia);congTrinhTQ(noi,lia,t);datTQ(lia,t,noi);
  const BOM={bom:true,ao:"#7a5230",quan:"#5d4028"};
  const PHU={bom:false,ao:"#6b3fa0",quan:"#f5f0e6",mu:"#7a2e22"};
  const gy=GYTQ;
  if(beat==="cong-duong"||beat==="ban-quan"){
    const tay=nhanVatTQ(512,gy-110,1.18,Object.assign({},PHU,{pose:"dap",mood:"gian",noi:idx%2===0,nhin:-1}),t);
    banQuanTQ(452,796,t,false);huTienTQ(618,824,t);
    nhanVatTQ(150,gy,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:idx%2===1,nhin:1}),t);
    gaTQ(252,gy-52,0.66,t,1);
    bienTQ(360,192,the[0]||"GÀ TRỐNG ĐẺ TRỨNG?");
  }else if(beat==="ky-giay"){
    const tay=nhanVatTQ(540,gy-100,1.18,Object.assign({},PHU,{pose:idx%2?"xe":"ky",mood:idx%2?"gian":"so",nhin:-1}),t);
    banQuanTQ(400,806,t,true);
    butTQ(tay.trai[0],tay.trai[1],t);
    const tayB=nhanVatTQ(150,gy,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:true,nhin:1}),t);
    quatTQ(tayB.phai[0],tayB.phai[1],t);
    bienTQ(360,192,the[0]||"QUAN KÝ RỒI NHÉ!");
  }else if(beat==="chuong-ga"||beat==="trung"){
    gaTQ(360,700,1.25,t,1);
    trungTQ(520,806,0.9,t);trungTQ(196,822,0.72,t);
    const tayB=nhanVatTQ(140,gy,0.74,Object.assign({},BOM,{pose:"om",mood:"cuoi",noi:true,nhin:1}),t);
    trungTQ(tayB.phai[0]+8,tayB.phai[1]-8,0.55,t);
    nhanVatTQ(578,gy,1.18,Object.assign({},PHU,{pose:"khoc",mood:"khoc",nhin:-1}),t);
    bienTQ(360,192,the[0]||"TRỨNG Ở ĐÂU RA?");
  }else if(beat==="can-voi"){
    thuyenTQ(360,806,t);voiTQ(392,650,0.92,t);
    nhanVatTQ(128,gy-66,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:true,nhin:1}),t);
    nhanVatTQ(586,gy,1.18,Object.assign({},PHU,{pose:"nghi",mood:"so",nhin:-1}),t);
    bienTQ(360,192,the[0]||"CÂN VOI BẰNG THUYỀN");
  }else if(beat==="kho-thoc"){
    [150,252,468,570].forEach(function(x,i){
      c.fillStyle="#d9b96a";ellTQ(x,856-(i%2)*36,58,48);c.fill();
      c.strokeStyle="#a9832f";c.lineWidth=5;c.stroke();txtTQ("THÓC",x,856-(i%2)*36,26,"#7a5a14");});
    const tayB=nhanVatTQ(360,gy,0.74,Object.assign({},BOM,{pose:"xo",mood:"cuoi",noi:true}),t);
    quatTQ(tayB.phai[0],tayB.phai[1],t);
    nhanVatTQ(578,gy,1.18,Object.assign({},PHU,{pose:"chi",mood:"gian",nhin:-1}),t);
    bienTQ(360,192,the[0]||"KHO THÓC KHÔNG ĐÁY");
  }else if(beat==="dieu"){
    dieuTQ(452,330,t);
    const tayB=nhanVatTQ(196,gy,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:true,nhin:1}),t);
    nhanVatTQ(566,gy,1.18,Object.assign({},PHU,{pose:"nghi",mood:"so",nhin:-1}),t);
    bienTQ(300,192,the[0]||"TRẠNG NGUYÊN THẢ DIỀU");
  }else if(beat==="banh-troi"){
    banhTroiTQ(360,742,t);
    nhanVatTQ(132,gy,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:true,nhin:1}),t);
    nhanVatTQ(578,gy,1.18,Object.assign({},PHU,{pose:"cam",mood:"so",nhin:-1}),t);
    bienTQ(360,192,the[0]||"BÁNH TRÔI NƯỚC");
  }else if(beat==="mam-da"){
    noiMamDaTQ(360,760,t,idx%2===1);
    const poseB=["chi","xo","om","cuoi"][idx%4], poseP=["khoanh","gai","bung","cam"][idx%4];
    const tayB=nhanVatTQ(132,gy,0.74,Object.assign({},BOM,{pose:poseB,mood:"cuoi",noi:idx%2===0,nhin:1}),t);
    if(poseB==="xo") quatTQ(tayB.phai[0],tayB.phai[1],t);
    nhanVatTQ(574,gy,1.18,Object.assign({},PHU,{pose:poseP,mood:idx%2?"khoc":"so",noi:idx%2===1,nhin:-1}),t);
    bienTQ(360,192,the[0]||"MẦM ĐÁ NGON NHẤT ĐỜI");
  }else if(beat==="sach-lua"||beat==="ngoc"){
    c.save();c.translate(360,716);c.rotate(-0.04);
    c.fillStyle="#fff8ea";rrTQ(-170,-118,340,236,14);c.fill();
    c.strokeStyle="#8a5a33";c.lineWidth=7;c.stroke();lineTQ(0,-118,0,118);
    c.strokeStyle="rgba(90,60,25,.55)";c.lineWidth=5;
    for(let i=0;i<5;i++){lineTQ(-140,-72+i*38,-28,-72+i*38);lineTQ(28,-72+i*38,140,-72+i*38);}
    c.restore();
    if(beat==="ngoc"){c.fillStyle="#57b25e";c.save();c.translate(360,560);c.rotate(0.78);
      rrTQ(-42,-42,84,84,16);c.fill();c.strokeStyle="#2f662c";c.lineWidth=6;c.stroke();c.restore();}
    nhanVatTQ(126,gy,0.74,Object.assign({},BOM,{pose:"chi",mood:"cuoi",noi:true,nhin:1}),t);
    nhanVatTQ(580,gy,1.18,Object.assign({},PHU,{pose:"nghi",mood:"so",nhin:-1}),t);
    bienTQ(360,192,the[0]||(beat==="ngoc"?"NGỌC KHÔNG MÀI":"SÁCH KHÔNG CẤY ĐƯỢC LÚA"));
  }else if(beat==="chot-goc-nhin"){
    const tayB=nhanVatTQ(238,gy,0.8,Object.assign({},BOM,{pose:"cuoi",mood:"cuoi",noi:true,nhin:1}),t);
    quatTQ(tayB.phai[0],tayB.phai[1],t);
    nhanVatTQ(548,gy,1.18,Object.assign({},PHU,{pose:"khoc",mood:"khoc",nhin:-1}),t);
    gaTQ(120,gy-40,0.8,t,1);trungTQ(648,838,0.8,t);
    bienTQ(360,192,the[0]||"KHÔN LÀ DÁM HỎI LẠI");
  }else{
    // san-dinh: móc mở đầu, Bờm ôm gà đối đầu Phú Ông.
    const tayB=nhanVatTQ(196,gy,0.74,Object.assign({},BOM,{pose:"om",mood:"cuoi",noi:true,nhin:1}),t);
    gaTQ(300,gy-46,0.72,t,1);
    nhanVatTQ(548,gy,1.18,Object.assign({},PHU,{pose:idx%2?"khoanh":"chi",mood:"gian",noi:idx%2===0,nhin:-1}),t);
    bienTQ(360,192,the[0]||"GÀ TRỐNG ĐẺ TRỨNG?");
  }
  c.restore();
  // Lớp chữ CỐ ĐỊNH tuyệt đối: không theo máy lia/đẩy.
  c.save();c.globalAlpha*=alpha;
  const k2=st.H/1280;c.translate((st.W-720*k2)/2,0);c.scale(k2,k2);
  const mauChu=["#FFD93D","#FF8FAB","#4DD8FF","#7CFC5A","#FF6B6B"][idx%5];
  const tieuDe=String(canh.chu||"BỜM TRẠNG QUỲNH").toUpperCase();
  const pop=1+0.14*Math.exp(-lt*5)*Math.cos(lt*14);
  c.save();c.translate(360,86);c.scale(pop,pop);
  c.font="800 54px "+FONT;c.textAlign="center";c.textBaseline="middle";
  const tw=c.measureText(tieuDe).width;if(tw>668)c.scale(668/tw,668/tw);
  c.lineJoin="round";c.strokeStyle="rgba(60,25,5,.55)";c.lineWidth=15;c.strokeText(tieuDe,0,6);
  c.strokeStyle="#3a2410";c.lineWidth=13;c.strokeText(tieuDe,0,0);
  const tgr=c.createLinearGradient(0,-30,0,30);tgr.addColorStop(0,"#ffffff");tgr.addColorStop(0.3,mauChu);tgr.addColorStop(1,mauChu);
  c.fillStyle=tgr;c.fillText(tieuDe,0,0);c.restore();
  // Phụ đề cố định tô từ theo tiến trình cảnh (karaoke xấp xỉ theo lt).
  const loi=String(canh.loiDan||"").trim();
  if(loi){
    const lines=ngatDong(loi,35,800,636,3);
    const y0=1032-(lines.length-2)*22;
    c.fillStyle="rgba(26,16,6,.55)";rrTQ(26,y0-14,668,lines.length*44+24,20);c.fill();
    c.strokeStyle="rgba(255,225,170,.3)";c.lineWidth=2;rrTQ(26,y0-14,668,lines.length*44+24,20);c.stroke();
    const tongTu=loi.split(/\\s+/).length;
    const tienDo=clamp(lt/Math.max(canh.thoiLuong||4,0.1),0,1);
    const tuSang=Math.floor(tienDo*tongTu);
    c.font="800 35px "+FONT;c.textBaseline="top";
    let dem=0;
    lines.forEach(function(ln,kk){
      const tu=ln.split(/\\s+/);
      const rongDong=tu.reduce(function(s,w){return s+c.measureText(w+" ").width;},0);
      let x=360-rongDong/2;
      tu.forEach(function(w){
        c.textAlign="left";c.lineJoin="round";
        c.strokeStyle="rgba(30,18,6,.95)";c.lineWidth=9;
        c.strokeText(w,x,y0+kk*44);
        c.fillStyle=dem<tuSang?"#ffe97a":"#ffffff";
        c.fillText(w,x,y0+kk*44);
        x+=c.measureText(w+" ").width;dem++;
      });
    });
  }
  c.restore();
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "trang-quynh",
    tenMacDinh: "Bờm Trạng Quỳnh",
    nen: "#8fd4f7",
    maVe: MA_VE,
  });
}
