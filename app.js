"use strict";
/* ================= DATA ================= */
var W=1080,H=1350,uid=1;
function id(){return "e"+(uid++)}
var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
var FONTS=[
 {key:"serif",label:"Elegant serif",css:"'Playfair Display',serif"},
 {key:"jakarta",label:"Plus Jakarta Sans",css:"'Plus Jakarta Sans',sans-serif"},
 {key:"hand",label:"Handwritten",css:"Caveat,cursive"},
 {key:"mono",label:"Mono / receipt",css:"'Space Mono',monospace"},
 {key:"rounded",label:"Rounded display",css:"'Baloo 2',cursive"},
 {key:"type",label:"Typewriter",css:"'Special Elite',monospace"}];
function fontCss(k){for(var i=0;i<FONTS.length;i++)if(FONTS[i].key===k)return FONTS[i].css;return FONTS[0].css}
var SWATCHES=["#3a2430","#ffffff","#a31621","#ff2e93","#ff8fc7","#5c6228","#2e6f5e","#1d4ed8","#7c3aed","#f59e0b","#111111","#fff3d6"];
/* backgrounds: only the ones Kanishya supplied */
var BGS={
 green:{name:"Green stripe fabric",img:"assets/bg-green-stripes.jpg"},
 clouds:{name:"Cloud sky fabric",img:"assets/bg-clouds.jpg"},
 dusk:{name:"Dusk clouds",img:"assets/bg-dusk.jpg"},
 rain:{name:"Rainy window",img:"assets/bg-rain.jpg"},
 letter:{name:"Handwritten letter",img:"assets/bg-letter.jpg"},
 tapestry:{name:"Floral tapestry",img:"assets/bg-tapestry.jpg"},
 burgundy:{name:"Burgundy stripes",img:"assets/bg-burgundy-stripes.jpg"},
 gingham:{name:"Blue gingham stars",img:"assets/bg-gingham-stars.jpg"},
 blue:{name:"Blue stripes",img:"assets/bg-blue-stripes.jpg"},
 field:{name:"Pastoral field",img:"assets/bg-pastoral.jpg"},
 deer:{name:"Deer print",img:"assets/bg-deer.jpg"},
 knit:{name:"Red knit dots",img:"assets/bg-red-knit.jpg"},
 stars:{name:"Gold star fabric",img:"assets/bg-stars.jpg"},
 ruststars:{name:"Rust star fabric",img:"assets/bg-ruststars.jpg"},
 purplestars:{name:"Purple star fabric",img:"assets/bg-purplestars.jpg"},
 firlights:{name:"Fir tree lights",img:"assets/bg-firlights.jpg"},
 speckblue:{name:"Blue speckled paper",img:"assets/bg-speck-blue.jpg"},
 speckpink:{name:"Pink speckled paper",img:"assets/bg-speck-pink.jpg"},
 speckgreen:{name:"Green speckled paper",img:"assets/bg-speck-green.jpg"},
 lined:{name:"Pink lined paper",img:"assets/bg-lined.jpg"}};
/* papers for notes and the cover letter */
var PAPERS={cream:{name:"Cream speckled",img:"assets/paper-cream.jpg"},lined:{name:"Pink lined",img:"assets/bg-lined.jpg"},speckgreen:{name:"Green speckled",img:"assets/bg-speck-green.jpg"},speckblue:{name:"Blue speckled",img:"assets/bg-speck-blue.jpg"},speckpink:{name:"Pink speckled",img:"assets/bg-speck-pink.jpg"},stars:{name:"Gold star fabric",img:"assets/bg-stars.jpg"}};
/* the sheet inside the letter picture, as fractions of it */
var SHEET={l:47/760,t:57/1137,w:643/760,h:1050/1137};
var MONTH_BG=["deer","burgundy","tapestry","field","stars","gingham","rain","field","speckblue","ruststars","knit","firlights"];
/* drafts saved before this list was trimmed hold a number */
var OLD_BGS=["clouds","burgundy","blue","deer","green","knit","gingham","field"];
function bgKey(p,sl){return BGS[p]?p:OLD_BGS[p-16]||(sl.kind==="cover"?"green":MONTH_BG[sl.month])}
/* one row per month: three stickers for the layout's three sticker spots */
var MONTH_STICKERS=[["envopen","moonface","bead-j"],["valentines","withlove","bead-f"],["orchidcream","bowgreencheck","btn-flowerpink"],["btn-flowerblue","bunny","bead-a"],["sunface","bowstripe","bead-m"],["bownavy","btn-strawberry","btn-heartyellow"],["headphones","snail","bead-j"],["butterfly","denimpocket","bead-a"],["orchidplum","stone","btn-floral"],["candles","devil","bead-o"],["bowdots","zebrastar","bead-n"],["sparkle","bowred","btn-green"]];
/* what the months carried in version 2, so untouched pieces in saved drafts can be swapped */
var V2_STICKERS=[["envopen","halftonecat","bead-j"],["valentines","withlove","bead-f"],["cathearts","denimpocket","bead-m"],["cherubheart","silverstars","bead-a"],["sunface","headphones","bead-m"],["denimpocket","halftonecat","bead-j"],["headphones","sunface","bead-j"],["cupidheart","denimpocket","bead-a"],["envopen","zebrastar","bead-s"],["cupidred","halftonecat","bead-o"],["zebrastar","cherubheart","bead-n"],["heartband","silverstars","bead-d"]];
var V2_BG=["dusk","letter","clouds","gingham","field","blue","clouds","field","green","burgundy","deer","knit"];
/* paper word strips are gone from the template. This list only finds the ready-made ones in saved drafts;
   a strip someone wrote their own words on stays. */
var OLD_STRIPS=["we stayed for dessert","no plans, best plans","chai first","felt cute, kept it","sunday, mostly","the view from here","this one's for me","home, finally","the usual suspects","worth the blurry photo","one more for the road","tiny win","new city, same us","ask me about this","still thinking about it","dressed up for nothing","best seat in the house","an ordinary tuesday","do not disturb","found family","I have proof","to be continued","saw this, thought of you","good hair day","little joys, big feelings","core memories only","us, being us","photo dump behaviour","the good bits","soft launch: happiness","camera roll gold","no thoughts, just vibes","main character month","saved for later","proof of life","and that's a wrap","your words"];
function dropStrips(sl){sl.elements=sl.elements.filter(function(e){
 if(e.type!=="text"||e.bgc!=="#eceae6"||e.h>=60)return true;
 if(OLD_STRIPS.indexOf(e.text)>=0)return false;
 delete e.auto;return true})}
function stripWidth(e){var c=document.createElement("canvas").getContext("2d");c.font=(e.wt||500)+" "+e.size+"px "+fontCss(e.font);return Math.max(60,Math.ceil(c.measureText(e.text).width)+24)}
/* Month layouts measured from Kanishya's January, February and March pages.
   Calendar: 55% of the slide wide, 16% from the top, the same on every month.
   Pieces are [centre x, centre y, width, height, tilt], listed back to front. */
var CAL=[243,219,594,980];
/* photo kinds: "pol" and "capt" are the one polaroid (capt carries the handwritten line), "torn" is torn paper.
   A polaroid's height always comes from its width, so only the width is given. */
var POL_RATIO=850/1030;
var LAYOUTS=[
 {photos:[["torn",310,576,268,341,1.5],["capt",748,917,292,0,2.4],["pol",780,635,286,0,-2],["pol",478,692,204,0,-1.4],["pol",308,962,262,0,-.4]],
  stamp:[902,800,112,8],tape:[780,455,178,-2],spots:[[389,800,104,-6],[522,1030,128,4],[862,1064,50,8]]},
 {photos:[["capt",292,540,232,0,-1.5],["capt",500,700,262,0,1.5],["pol",768,632,286,0,2],["torn",310,1016,262,332,1],["pol",742,1010,280,0,1.5]],
  stamp:[534,914,104,4],tape:[294,402,170,-3],spots:[[232,860,120,-10],[880,890,116,9],[500,1150,58,-6]]},
 {photos:[["torn",289,542,262,342,1],["pol",790,605,290,0,2],["pol",598,506,200,0,2],["capt",305,908,264,0,1.5],["torn",698,1000,400,256,2.5]],
  stamp:[467,668,150,1],tape:[790,430,170,3],spots:[[150,620,128,-8],[902,1096,112,8],[462,1120,58,-8]]}];
var SHORT_M=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
function photoAt(q,m){
 var k=q[0],p=pol(0,0,10,10,0,"");p.auto=true;
 if(k==="torn")p.frame="torn";
 else if(k==="capt")p.caption="\u00a9 "+SHORT_M[m]+" 2026";
 at(p,q[1],q[2],q[3],q[4]||q[3]/POL_RATIO,q[5]);
 return p;
}
function pol(x,y,w,h,rot,cap){return{shadow:true,id:id(),type:"polaroid",x:x,y:y,w:w,h:h,rot:rot||0,src:null,caption:cap||"",frame:"real",opacity:1,zoom:1,fit:"fill"}}
var STAMP_INKS=[["Stamp green","#2e5e42"],["Burgundy","#7a1830"],["Navy","#1e3a6e"],["Sepia","#7a5230"],["Black","#222222"]];
function stampEl(x,y,w,rot){return{id:id(),type:"stamp",x:x,y:y,w:w,h:Math.round(w*1.45),rot:rot||0,src:null,orig:null,effect:true,ink:"#2e5e42",dots:7,zoom:1,panX:0,panY:0,opacity:1}}
function txt(x,y,w,text,opts){var o=opts||{};return{id:id(),type:"text",x:x,y:y,w:w,h:o.h||90,rot:o.rot||0,text:text,font:o.font||"hand",size:o.size||54,color:o.color||"#3a2430",ls:o.ls||0,lh:o.lh||1.15,bold:!!o.bold,italic:!!o.italic,align:o.align||"center",opacity:1}}
function stk(kind,x,y,s,rot,color){var d=(typeof STICKERS!=="undefined")?STICKERS[kind]:null;
 return{id:id(),type:"sticker",kind:kind,x:x,y:y,w:s,h:(d&&d.w&&d.h)?s*d.h/d.w:s,rot:rot||0,color:color||"#1c1a17",opacity:1}}
var COVER_V=3;
/* place a piece by its centre, the way the reference was measured */
function at(e,cx,cy,w,h,rot){e.w=w;e.h=h;e.x=Math.round(cx-w/2);e.y=Math.round(cy-h/2);e.rot=rot;return e}
function makeCover(){
 var els=[],s=function(k){return stk(k,0,0,100,0)};
 /* arrangement, scale and tilt follow Kanishya's reference, back to front */
 els.push(at(s("doilypale"),300,1030,520,524,-8));
 var back=at(s("envbig"),549,887,827,520,0);back.fill=true;els.push(back);
 var env=at(s("envcover"),536,859,785,735,7.1);env.fill=true;els.push(env);
 els.push(at({id:id(),type:"notepaper",pale:true,opacity:1,
  text:"Dear 2026,\nyou were a lot. the good kind, mostly. you showed up as blurry night photos, forty second voice notes and plans we actually kept for once.\nI kept a little proof of every month. the ordinary days turned out to be the ones I scroll back to: chai going cold, one song on repeat, everyone talking at the same time.\nthere were trains I nearly missed and people I am so glad I did not. there was a lot of laughing at nothing, and a few long walks home to think.\nsome of it was messy. I am keeping that too.\nI learnt that a good day does not always look like one while it is happening. sometimes you only find out later, in the camera roll, between two screenshots.\nso here is the whole year, the way it looked from where I was standing. every little thing I never posted.",
  font:"hand",size:21,color:"#2f2c27",ls:0,lh:1.16,bold:false,italic:false,align:"left"},514,291,436,652,0));
 var hero=pol(0,0,10,10,0,"");hero.frame="real";els.push(at(hero,728,581,472,572,18.5));
 els.push(at(s("bill"),246,458,284,693,-9.8));
 [[867,507,11,26],[830,576,17,28],[841,652,8,25],[737,683,13,28],[703,719,7,26],[725,761,5,27],[713,855,8,26],[779,954,11,27],
  [650,995,2,27],[748,1066,12,27],[741,1157,18,28],[894,1111,5,26],[841,1138,17,27],[1159,598,15,28],[1308,591,12,27],[1209,671,20,29],
  [1289,683,18,28],[1220,757,4,27],[1290,877,13,28],[1183,933,1,26],[1198,995,8,26],[976,470,6,24]].forEach(function(g,i){
  var d=STICKERS["gem-"+g[2]],w=g[3]-5,h=w*d.h/d.w;els.push(at(s("gem-"+g[2]),g[0]*.7347,g[1]*.7347-37,w,h,(i%5-2)*14))});
 var tp=at(s("tape"),831,324,252,84,5.5);tp.fill=true;tp.opacity=.9;els.push(tp);
 els.push(at(s("beads2026"),861,143,372,159,1));
 els.push(at(s("heartsage"),145,803,146,134,19));
 var t1=txt(0,0,0,"2026",{font:"serif",italic:true,bold:true,size:146.6,color:"#353217",align:"left"});t1.flat=true;t1.lh=1;t1.wt=600;els.push(at(t1,357.2,939,389,141,7));
 var t2=txt(0,0,0,"Photo Dump",{font:"serif",italic:true,bold:true,size:129,color:"#353217",align:"left"});t2.flat=true;t2.lh=1;t2.wt=600;els.push(at(t2,528.4,1117.2,804,148,7));
 els.push(at(s("lacepale"),829,929,440,283,-8));
 els.push(at(s("badgeoval"),829,931,356,218,0));
 return {name:"Cover",kind:"cover",v:COVER_V,bg:{preset:"green",src:null},showCal:false,layout:0,elements:els};
}
var MONTH_V=10;
/* there is one polaroid now. Older plain cards in saved drafts become it: same centre, tilt, photo and caption, similar size */
function onePolaroid(sl){sl.elements.forEach(function(e){
 if(e.type!=="polaroid"||e.frame)return;
 var w=Math.sqrt(e.w*e.h*POL_RATIO);at(e,e.x+e.w/2,e.y+e.h/2,w,w/POL_RATIO,e.rot||0);e.frame="real";
})}
/* version 6 pieces nobody moved go to their new place: [old centre, new centre, new width of a polaroid] */
var MOVED_V6=[
 [[717,905,748,917,292],[476,694,478,692,204],[307,965,308,962,262],[389,792,389,800],[528,1030,522,1030],[852,1036,862,1064]],
 [[304,518,292,540,232],[498,696,500,700,262],[766,640,768,632,286],[724,1021,742,1010,280],[546,896,534,914],[304,418,294,402],[862,926,880,890],[470,1150,500,1150]],
 [[788,603,790,605,290],[605,504,598,506,200],[309,895,305,908,264],[790,420,790,430],[424,1150,462,1120]]];
function freshenV6(sl){
 var done=[];
 MOVED_V6[sl.layout].forEach(function(q){sl.elements.forEach(function(e){
  if(!e.auto||done.indexOf(e)>=0||Math.abs(e.x+e.w/2-q[0])>1||Math.abs(e.y+e.h/2-q[1])>1)return;
  if(e.type==="polaroid"){if(!q[4]||e.frame)return;at(e,q[2],q[3],q[4],q[4]/POL_RATIO,e.rot);e.frame="real"}
  else at(e,q[2],q[3],e.w,e.h,e.rot);
  done.push(e)})});
}
/* version 6: new starting backgrounds for Sep, Oct and Dec, only where the old one was untouched */
function freshenBg(sl){var old={8:"green",9:"burgundy",11:"knit"}[sl.month];if(old&&!sl.bg.src&&sl.bg.preset===old)sl.bg.preset=MONTH_BG[sl.month]}
/* months no longer start with a note: untouched ones leave saved drafts, reworded ones stay as the person's own */
function dropNotes(sl){
 sl.elements=sl.elements.filter(function(e){
  if(!(e.auto&&e.type==="text"&&e.h>=100))return true;
  if(["my people \u2661","good\nday!","noted"].indexOf(e.text)>=0)return false;
  delete e.auto;return true});
 sl.v=MONTH_V;
}
/* version 3 drafts: notes nobody recoloured get real paper */
function freshenV3(sl){
 sl.elements.forEach(function(e){var p={"#fbf6dc":"lined","#f3f1ec":"cream","#d3e2c6":"speckgreen"}[e.bgc];
  if(e.auto&&p&&!e.paper){e.paper=p;if(p==="lined"&&e.padX===38)e.padX=57}});
 sl.v=MONTH_V;
}
/* a sticker in its spot: tall ones are held to the spot's height instead of its width */
function spotSticker(k,q){var d=STICKERS[k],w=Math.min(q[2],q[2]*1.3*d.w/d.h);return at(stk(k,0,0,100,0),q[0],q[1],w,w*d.h/d.w,q[3])}
/* drafts from version 2 keep everything; only starter stickers and backgrounds nobody touched are swapped */
function freshenV2(sl){
 var m=sl.month,sp=LAYOUTS[sl.layout].spots;
 if(!sl.bg.src&&sl.bg.preset===V2_BG[m])sl.bg.preset=MONTH_BG[m];
 if(m===1&&sl.elements.some(function(e){return e.frame==="lace"})){sl.v=MONTH_V;return}
 V2_STICKERS[m].forEach(function(k,i){
  var d=STICKERS[k],q=sp[i],w=q[2],h=w*d.h/d.w,x=Math.round(q[0]-w/2),y=Math.round(q[1]-h/2);
  sl.elements.forEach(function(e,n){if(e.kind===k&&e.auto&&e.x===x&&e.y===y){var s=spotSticker(MONTH_STICKERS[m][i],q);s.auto=true;sl.elements[n]=s}})});
 sl.v=MONTH_V;
}
/* January and November hold one photo in the silver frame: which piece it takes over, and what makes room for it */
var METAL_RATIO=960/1118;
var METAL={0:{from:[310,576],to:[300,594,384,-2],move:[[478,692,548,706],[389,800,452,868]]},
 10:{from:[768,632],to:[782,640,384,3],move:[[880,890,896,902]]}};
function dressMetal(sl){
 var q=METAL[sl.month];if(!q||sl.layout!==sl.month%3||sl.elements.some(function(e){return e.frame==="metal"}))return;
 function near(p){return sl.elements.filter(function(e){return e.auto&&e.type!=="calendar"&&Math.abs(e.x+e.w/2-p[0])<=1&&Math.abs(e.y+e.h/2-p[1])<=1})[0]}
 var f=near(q.from),home=!!f;
 if(!f)f=sl.elements.filter(function(e){return e.auto&&e.type==="polaroid"&&(sl.month?!e.frame||e.frame==="real":e.frame==="torn")})[0];
 if(!f)return;
 f.frame="metal";f.caption="";
 if(!home){var w=f.w*1.4;at(f,f.x+f.w/2,f.y+f.h/2,w,w/METAL_RATIO,f.rot);return}
 at(f,q.to[0],q.to[1],q.to[2],q.to[2]/METAL_RATIO,q.to[3]);
 q.move.forEach(function(p){var e=near(p);if(e)at(e,p[2],p[3],e.w,e.h,e.rot)});
 var els=sl.elements,last=0;els.splice(els.indexOf(f),1);
 els.forEach(function(e,i){if(e.auto&&e.type==="polaroid")last=i});els.splice(last+1,0,f);
}
/* Kanishya's own pages, January to June, the way she arranged them in the editor, back to front.
   [piece, centre x, centre y, width, tilt, height for torn paper]
   The stamp frame starts on January only. From February on people add it themselves. */
function deerPage(bead){return [["goldstar3",150,412,96,-8],["capt",500,700,262,1.5],["torn",310,1016,262,1,332],["pol",742,1010,280,1.5],["lace",809,503,292,2],["metal",290,527,336,-1.8],
  ["halftonecat",676,337,155,-3],["goldstar4",674,671,97,-6],["stamp",534,914,104,4],["withlove",881,735,230,3],[bead,232,860,58,-8],["cupidred",182,1150,120,-9],["goldstar1",833,1194,97,-2.5]]}
var PAGES={
 0:deerPage("bead-j"),
 1:[["torn",292,582,262,-1.5,338],["pol",530,740,204,-1.4],["pol",308,963,262,-.4],["pol",776,541,286,-2],["capt",734,988,292,2.4],["tape",800,368,170,-17],
  ["btn-heartpink",228,242,78,-4],["gem-3",782,243,91,-6],["gem-17",827,305,58,-8],["zebrastar",487,592,134,-5],["bunny",900,645,146,-4],["sunface",456,884,122,-6],["bowred",758,828,198,3],["gem-1",413,1060,58,0],["orchidplum",290,1203,226,3],["bead-f",858,1108,50,8]],
 2:[["torn",289,542,262,1,342],["pol",792,532,290,2],["tape",790,364,170,3],["capt",305,908,264,-7],["torn",727,1064,326,-13.3,366],["bowgreencheck",698,914,158,-15],["btn-pink",207,699,78,3],["btn-flowerpink",462,1121,58,-8],["gem-3",262,1213,146,96],["gem-1",728,1200,49,6],
  ["bowstripe",182,392,150,-14],["btn-heartyellow",912,800,104,10],
  ["gem-1",470,400,28,0],["gem-5",522,438,22,12],["gem-4",120,300,38,-12],["gem-17",962,408,34,14],["gem-1",980,662,24,0],["gem-18",960,712,28,-10],
  ["gem-2",96,800,34,8],["gem-1",128,846,22,0],["gem-17",108,1062,30,-14],["gem-1",386,1196,26,0],["gem-5",426,1236,22,-10],["gem-4",962,1010,38,16],["gem-1",992,1064,22,0],["gem-18",560,1262,28,12],["gem-2",918,1268,34,-16]],
 3:[["torn",310,576,268,1.5,341],["capt",748,917,292,2.4],["pol",780,635,286,-2],["pol",478,692,204,-1.4],["pol",308,962,262,-.4],["tape",780,455,178,-2],
  ["btn-flowerblue",389,800,104,-6],["bunny",639,1122,170,3],["bead-a",862,1064,50,8],["orchidcream",276,1140,196,5],["fairypink",869,294,272,0],
  ["bowstripe",306,418,150,-6],["btn-star",934,806,96,12],["btn-heartpink",572,600,66,12]],
 4:[["capt",292,540,232,-1.5],["capt",500,700,262,1.5],["pol",768,632,286,2],["torn",310,1016,262,1,332],["pol",742,1010,280,1.5],["tape",294,402,170,-3],["bead-m",512,1174,58,-6],
  ["cupidred",820,234,130,2],["zebrastar",347,832,114,4],["denimpocket",519,1054,216,-1],["candles",855,1143,108,1],
  ["bowgreen",758,470,152,-4],["cathearts",652,1244,186,-5],["btn-mustard",196,652,66,8]],
 5:[["torn",289,542,262,1,342],["pol",790,605,290,2],["pol",598,506,200,2],["capt",305,908,264,1.5],["torn",698,1000,400,2.5,256],["tape",790,430,170,3],
  ["moonface",842,229,153,1],["bowvelvet",300,419,136,5],["btn-green",845,785,80,0],["gem-8",393,998,46,-14],["btn-heartyellow",462,1121,60,-8],["seal2026",283,1168,151,4],["sparkle",871,1155,218,1],
  ["gem-1",176,330,28,0],["gem-5",212,372,22,10],["gem-17",478,430,30,-12],["gem-1",1000,560,26,0],["gem-4",962,470,38,14],["gem-18",930,840,30,10],["gem-1",972,886,24,0],["gem-2",92,742,34,-10],["gem-1",118,800,24,0],
  ["gem-11",500,760,24,8],["gem-4",96,1080,36,-14],["gem-5",424,1206,24,0],["gem-1",496,1230,28,0],["gem-2",590,1192,32,14],["gem-17",664,1262,30,8],["gem-1",410,1272,22,0],["gem-5",970,1010,24,0]]};
/* the version 8 starters, only to recognise saved months nobody touched */
var PAGES_V8={1:deerPage("bead-f"),2:[["torn",289,542,262,1,342],["pol",792,532,290,2],["tape",790,364,170,3],["capt",305,908,264,-7],["torn",727,1064,326,-13.3,366],["stamp",618,690,150,1.5],
  ["bowgreencheck",698,914,158,-15],["btn-pink",207,699,78,3],["btn-flowerpink",462,1121,58,-8],["gem-3",262,1213,146,96],["gem-1",728,1200,49,6],
  ["bowstripe",182,392,150,-14],["btn-heartyellow",912,800,104,10],
  ["gem-1",470,400,28,0],["gem-5",522,438,22,12],["gem-4",120,300,38,-12],["gem-17",962,408,34,14],["gem-1",980,662,24,0],["gem-18",960,712,28,-10],
  ["gem-2",96,800,34,8],["gem-1",128,846,22,0],["gem-17",108,1062,30,-14],["gem-1",386,1196,26,0],["gem-5",426,1236,22,-10],["gem-4",962,1010,38,16],["gem-1",992,1064,22,0],["gem-18",560,1262,28,12],["gem-2",918,1268,34,-16]]};
function pageEl(q,m){
 var k=q[0];
 if(k==="stamp")return at(stampEl(0,0,100,0),q[1],q[2],q[3],Math.round(q[3]*1.45),q[4]);
 if(k==="tape"){var t=at(stk("tape",0,0,100,0),q[1],q[2],q[3],q[3]*.31,q[4]);t.opacity=.92;return t}
 if(k==="lace"||k==="metal"){var f=pol(0,0,10,10,0,""),d=STICKERS[k+"frame"];f.frame=k;return at(f,q[1],q[2],q[3],q[3]*d.h/d.w,q[4])}
 if(k==="pol"||k==="capt"||k==="torn")return photoAt([k,q[1],q[2],q[3],q[5]||0,q[4]],m);
 var s=STICKERS[k];return at(stk(k,0,0,100,0),q[1],q[2],q[3],q[3]*s.h/s.w,q[4]);
}
/* Kanishya built the January page on February and the other way round. A saved copy holding both pages
   that way round gets them swapped: photos, stickers and backgrounds travel with the page. */
function deerFeb(){var f=makeMonth(1,null,8);f.bg.preset="deer";return f}
function swapJanFeb(s){
 function has(sl,ks){return ks.every(function(k){return sl.elements.some(function(e){return e.kind===k||e.frame===k})})}
 var a=s[1],b=s[2];
 var BUR=["orchidplum","zebrastar","bowred"],DEER=["lace","halftonecat","withlove"];
 function pics(sl){return sl.elements.some(function(e){return e.src||e.orig})}
 /* one of the two was already reset, so both months show the same page: the empty one makes room */
 if(a.was||b.was){
  if(has(a,DEER)&&has(b,DEER)&&!pics(a))s[1]=a=makeMonth(1);
  else if(has(a,BUR)&&has(b,BUR)&&!pics(b))s[2]=b=deerFeb();
 }
 if(!has(a,BUR)||!has(b,DEER))return;
 function turn(sl,m,from,to){
  sl.month=m;sl.name=MONTHS[m];sl.layout=m%3;
  sl.elements.forEach(function(e){
   if(e.type==="calendar")e.month=m;
   if(e.caption)e.caption=e.caption.replace(new RegExp("\\b"+from+"\\b","i"),to);
   if(e.kind==="bead-"+from[0])e.kind="bead-"+to[0]});
  return sl}
 s[1]=turn(b,0,"feb","jan");s[2]=turn(a,1,"jan","feb");
 s[2].elements=s[2].elements.filter(function(e){return e.type!=="stamp"||e.src||e.orig});
 s[2].elements.forEach(function(e){if(e.frame==="metal"){e.frame="torn";at(e,e.x+e.w/2,e.y+e.h/2,262,338,-1.5)}});
}
/* the pieces added on top of her March to June pages. A saved copy that is still her arrangement, without them,
   gets them too. Her own background and photos stay. */
var ADDED={2:["bowstripe","btn-heartyellow"],3:["bowstripe","btn-star","btn-heartpink"],4:["bowgreen","cathearts","btn-mustard"],5:[]};
function addToHerPages(sl){
 var add=ADDED[sl.month];if(!add)return;
 var ns=makeMonth(sl.month),left=sl.elements.slice();
 function isNew(e){return add.indexOf(e.kind)>=0||(/^gem-/.test(e.kind||"")&&e.w<44&&e.kind!=="gem-8")}
 var ok=ns.elements.every(function(n){
  if(isNew(n))return true;
  var i=left.findIndex(function(e){return e.type===n.type&&e.kind===n.kind&&e.frame===n.frame&&Math.abs(e.x+e.w/2-n.x-n.w/2)<32&&Math.abs(e.y+e.h/2-n.y-n.h/2)<32});
  if(i<0)return false;left.splice(i,1);return true});
 if(!ok||left.some(function(e){return e.type!=="stamp"}))return;
 sl.elements=sl.elements.filter(function(e){return e.type!=="stamp"||e.src||e.orig}).concat(ns.elements.filter(isNew));
}
/* true when a saved month is still exactly an older starter page */
function untouched(sl,ref){
 if(sl.bg.src||sl.layout!==ref.layout||sl.elements.length!==ref.elements.length)return false;
 return ref.elements.every(function(r){return sl.elements.some(function(e){
  return e.type===r.type&&e.kind===r.kind&&e.frame===r.frame&&!e.src&&!e.orig&&(e.caption||"")===(r.caption||"")&&Math.abs(e.x+e.w/2-r.x-r.w/2)<2&&Math.abs(e.y+e.h/2-r.y-r.h/2)<2&&Math.abs(e.w-r.w)<2&&Math.abs((e.rot||0)-(r.rot||0))<.6})});
}
function makeMonth(m,lay,old){
 var n=lay==null?m%3:lay,L=LAYOUTS[n],els=[],sp=L.spots,cal={id:id(),type:"calendar",month:m,opacity:1,rot:0};
 cal.x=CAL[0];cal.y=CAL[1];cal.w=CAL[2];cal.h=CAL[3];els.push(cal);
 function add(e){e.auto=true;els.push(e);return e}
 var page=n===m%3&&(old?old===8&&PAGES_V8[m]:PAGES[m]);
 if(page){page.forEach(function(q){add(pageEl(q,m))});
  return {name:MONTHS[m],kind:"month",month:m,v:MONTH_V,bg:{preset:MONTH_BG[m],src:null},showCal:true,layout:n,elements:els}}
 L.photos.forEach(function(q){add(photoAt(q,m))});
 var love=m===1&&n===1; /* February carries the red lace frame, dressed like the picture it came from */
 if(love){var lf=els.filter(function(e){return e.type==="polaroid"})[2];lf.frame="lace";lf.caption="";at(lf,770,636,292,379,2);
  els.splice(els.indexOf(lf),1);els.push(lf)}
 var tp=stk("tape",0,0,100,0);tp.opacity=.92;add(at(tp,L.tape[0],L.tape[1],L.tape[2],L.tape[2]*.31,L.tape[3]));
 if(old||m===0){var st=stampEl(0,0,100,0),sw=L.stamp[2];add(at(st,L.stamp[0],L.stamp[1],sw,Math.round(sw*1.45),L.stamp[3]))}
 var spots=love?[[660,470,178,-3],[868,806,176,3],[232,860,58,-8]]:sp;
 MONTH_STICKERS[m].forEach(function(k,i){var d=STICKERS[k],q=spots[i];add(spotSticker(k,q))});
 if(love)add(at(stk("cupidred",0,0,100,0),182,1150,120,132,-9));
 var sl={name:MONTHS[m],kind:"month",month:m,v:MONTH_V,bg:{preset:MONTH_BG[m],src:null},showCal:true,layout:n,elements:els};
 dressMetal(sl);return sl;
}
/* pour the photos of an older arrangement into a new one, keep everything people added */
function pourInto(ns,old){
 function pics(s,t){return s.elements.filter(function(e){return e.type===t})}
 ["polaroid","stamp"].forEach(function(t){
  var to=pics(ns,t),from=pics(old,t).filter(function(e){return e.src||e.orig});
  from.forEach(function(f,i){
   if(to[i]){["src","orig","effect","ink","dots","zoom","panX","panY","fit"].forEach(function(k){if(f[k]!=null)to[i][k]=f[k]});if(f.caption&&t==="polaroid"&&!f.auto)to[i].caption=f.caption}
   else ns.elements.push(f)});
 });
 ns.bg=old.bg;ns.showCal=old.showCal;return ns;
}
function freshState(){var s=[makeCover()];for(var m=0;m<12;m++)s.push(makeMonth(m));return s}
/* ================= STICKERS ================= */
var STICKERS={
 envseal:{label:"Sealed envelope",img:"assets/envseal.webp",w:800,h:560},
 seal2026:{label:"2026 wax seal",img:"assets/seal2026.webp",w:639,h:646},
 goldstar1:{label:"Gold star 1",img:"assets/goldstar1.webp",w:218,h:237},
 goldstar2:{label:"Gold star 2",img:"assets/goldstar2.webp",w:278,h:301},
 goldstar3:{label:"Gold star 3",img:"assets/goldstar3.webp",w:239,h:236},
 goldstar4:{label:"Gold star 4",img:"assets/goldstar4.webp",w:222,h:226},
 martini:{label:"Mosaic martini",img:"assets/martini.webp",w:459,h:740},
 ticket:{label:"Good times ticket",img:"assets/ticket.webp",w:800,h:422},
 cupidheart:{label:"Cupid heart",img:"assets/cupidheart.webp",w:650,h:760},
 cherubheart:{label:"Cherub heart",img:"assets/cherubheart.webp",w:713,h:747},
 denimpocket:{label:"Denim pocket",img:"assets/denimpocket.webp",w:621,h:569},
 halftonecat:{label:"Halftone cat",img:"assets/halftonecat.webp",w:525,h:491},
 cathearts:{label:"Cat with hearts",img:"assets/cathearts.webp",w:526,h:300},
 zebrastar:{label:"Zebra star",img:"assets/zebrastar.webp",w:604,h:587},
 heartband:{label:"Heart bandage",img:"assets/heartband.webp",w:413,h:378},
 tape:{label:"Tape",img:"assets/tape.webp",w:640,h:198},
 notepaper:{label:"Star paper",img:"assets/notepaper.webp",w:760,h:1137},
 laceoval:{label:"Oval lace doily",img:"assets/laceoval.webp",w:1200,h:771},
 doilyround:{label:"Round doily",img:"assets/doilyround.webp",w:942,h:949},
 envopen:{label:"Open envelope",img:"assets/envopen.webp",w:693,h:900},
 beads2026:{label:"2026 beads",img:"assets/beads2026.webp",w:634,h:271},
 polframe:{label:"Polaroid frame",img:"assets/polframe.webp",w:850,h:1030},
 badgecrop:{label:"Camera roll badge",img:"assets/badgecrop.webp",w:526,h:344},
 goldpin:{label:"Gold pin",img:"assets/goldpin.webp",w:240,h:240},
 "bunny":{label:"Star bunny",img:"assets/bunny.webp",w:397,h:460},
 "sparkle":{label:"Chrome sparkle",img:"assets/sparkle.webp",w:468,h:560},
 "orchidcream":{label:"Cream orchid",img:"assets/orchidcream.webp",w:460,h:359},
 "orchidplum":{label:"Plum orchid",img:"assets/orchidplum.webp",w:460,h:454},
 "orchidwine":{label:"Wine orchid",img:"assets/orchidwine.webp",w:460,h:373},
 "btn-heartyellow":{label:"Yellow gingham heart button",img:"assets/btn-heartyellow.webp",w:300,h:287},
 "btn-pink":{label:"Pink button",img:"assets/btn-pink.webp",w:300,h:300},
 "btn-apple":{label:"Apple button",img:"assets/btn-apple.webp",w:300,h:297},
 "btn-greencheck":{label:"Green check button",img:"assets/btn-greencheck.webp",w:299,h:300},
 "btn-flowerpink":{label:"Pink flower button",img:"assets/btn-flowerpink.webp",w:300,h:291},
 "btn-blue":{label:"Blue button",img:"assets/btn-blue.webp",w:300,h:296},
 "btn-strawberry":{label:"Strawberry button",img:"assets/btn-strawberry.webp",w:262,h:300},
 "btn-mustard":{label:"Mustard button",img:"assets/btn-mustard.webp",w:300,h:300},
 "btn-heartpurple":{label:"Purple gingham heart button",img:"assets/btn-heartpurple.webp",w:300,h:284},
 "btn-flowerblue":{label:"Blue gingham flower button",img:"assets/btn-flowerblue.webp",w:300,h:292},
 "btn-star":{label:"Yellow star button",img:"assets/btn-star.webp",w:300,h:286},
 "btn-green":{label:"Green button",img:"assets/btn-green.webp",w:298,h:300},
 "btn-heartpink":{label:"Pink heart button",img:"assets/btn-heartpink.webp",w:300,h:290},
 "btn-floral":{label:"Floral button",img:"assets/btn-floral.webp",w:300,h:297},
 "btn-purple":{label:"Purple button",img:"assets/btn-purple.webp",w:300,h:296},
 "bowdots":{label:"Polka dot bow",img:"assets/bowdots.webp",w:460,h:359},
 "bowred":{label:"Red gingham bow",img:"assets/bowred.webp",w:460,h:277},
 "bowgreen":{label:"Green satin bow",img:"assets/bowgreen.webp",w:460,h:241},
 "bowgreencheck":{label:"Green gingham bow",img:"assets/bowgreencheck.webp",w:460,h:420},
 "bowblue":{label:"Blue satin bow",img:"assets/bowblue.webp",w:460,h:359},
 "bownavy":{label:"Navy gingham bow",img:"assets/bownavy.webp",w:460,h:248},
 "bowrust":{label:"Rust gingham bow",img:"assets/bowrust.webp",w:460,h:369},
 "bowvelvet":{label:"Red velvet bow",img:"assets/bowvelvet.webp",w:460,h:352},
 "bowbrown":{label:"Brown satin bow",img:"assets/bowbrown.webp",w:460,h:399},
 "bowstripe":{label:"Blue stripe bow",img:"assets/bowstripe.webp",w:460,h:356},
 "moonface":{label:"Sleeping moon",img:"assets/moonface.webp",w:602,h:620},
 "snail":{label:"Green shell",img:"assets/snail.webp",w:455,h:563},
 "fairypink":{label:"Pink fairy",img:"assets/fairypink.webp",w:538,h:620},
 "fairysign":{label:"Fairies sign",img:"assets/fairysign.webp",w:620,h:299},
 "butterfly":{label:"Butterfly lady",img:"assets/butterfly.webp",w:620,h:523},
 "devil":{label:"Little devil",img:"assets/devil.webp",w:320,h:620},
 "candles":{label:"Candelabra",img:"assets/candles.webp",w:316,h:620},
 "stone":{label:"Live magically stone",img:"assets/stone.webp",w:620,h:458},
 sunface:{label:"Sleepy sun",img:"assets/sunface.webp",w:605,h:612},
 cupidred:{label:"Red cupid heart",img:"assets/cupidred.webp",w:442,h:486},
 valentines:{label:"Valentine hearts",img:"assets/valentines.webp",w:550,h:302},
 withlove:{label:"With love tag",img:"assets/withlove.webp",w:397,h:207},
 headphones:{label:"Headphones",img:"assets/headphones.webp",w:264,h:310},
 silverstars:{label:"Silver stars",img:"assets/silverstars.webp",w:318,h:246},
 laceframe:{label:"Red lace frame",img:"assets/laceframe.webp",w:1024,h:1328},
 metalframe:{label:"Silver metal frame",img:"assets/metalframe.webp",w:960,h:1118},
 bill:{label:"Contents bill",img:"assets/bill.webp",w:760,h:1855},
 doilypale:{label:"White round doily",img:"assets/doilypale.webp",w:942,h:949},
 lacepale:{label:"White lace oval",img:"assets/lacepale.webp",w:1200,h:771},
 envcover:{label:"Pale envelope",img:"assets/envcover.webp",w:693,h:535},
 heartsage:{label:"Sage heart bandage",img:"assets/heartsage.webp",w:413,h:378},
 badgeoval:{label:"Camera roll oval",img:"assets/badgeoval.webp",w:480,h:294},
 envbig:{label:"Big envelope",img:"assets/envbig.webp",w:693,h:535}
};
var BEAD_LETTERS="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat(["heart","star"]);
BEAD_LETTERS.forEach(function(b){
 STICKERS["bead-"+b.toLowerCase()]={label:"Bead "+(b.length===1?b:b),img:"assets/bead-"+b.toLowerCase()+".webp",w:220,h:220};
});
var GEM_SIZES=[[60, 59], [80, 71], [101, 90], [56, 58], [53, 63], [90, 88], [45, 61], [50, 61], [66, 64], [90, 88], [45, 38], [56, 56], [101, 99], [90, 88], [72, 100], [101, 89], [80, 77], [66, 79], [60, 59], [101, 90], [75, 67]];
GEM_SIZES.forEach(function(g,i){
 STICKERS["gem-"+(i+1)]={label:"Gem "+(i+1),img:"assets/gem-"+(i+1)+".webp",w:g[0],h:g[1]};
});
var GEM_KEYS=GEM_SIZES.map(function(g,i){return "gem-"+(i+1)});
var BOW_KEYS=["bowdots", "bowred", "bowgreen", "bowgreencheck", "bowblue", "bownavy", "bowrust", "bowvelvet", "bowbrown", "bowstripe"];
var BUTTON_KEYS=["btn-heartyellow", "btn-pink", "btn-apple", "btn-greencheck", "btn-flowerpink", "btn-blue", "btn-strawberry", "btn-mustard", "btn-heartpurple", "btn-flowerblue", "btn-star", "btn-green", "btn-heartpink", "btn-floral", "btn-purple"];
var STICKER_KEYS=["envseal","seal2026","goldstar1","goldstar2","goldstar3","goldstar4","martini","ticket","bunny", "sparkle", "orchidcream", "orchidplum", "orchidwine", "moonface", "snail", "fairypink", "fairysign", "butterfly", "devil", "candles", "stone"].concat(["sunface","cupidred","valentines","withlove","headphones","silverstars","bill","cupidheart","cherubheart","denimpocket","halftonecat","cathearts","zebrastar","heartband","tape","notepaper","laceoval","doilyround","envopen","envbig","badgecrop","goldpin","beads2026","polframe","laceframe","metalframe"]);
var BEAD_KEYS=BEAD_LETTERS.map(function(b){return "bead-"+b.toLowerCase()});
function stickerLabel(kind){var d=STICKERS[kind];return d?d.label:"Sticker"}
function stickerSrc(el){if(el.src)return el.src;var d=STICKERS[el.kind];return d&&d.img?d.img:null}
function stickerArt(kind,color){var d=STICKERS[kind];
 if(kind==="laceframe")return '<img src="'+d.img+'" alt="" loading="lazy" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block">';
 if(kind==="polframe")return '<span style="display:block;width:100%;height:100%;background:linear-gradient(150deg,#e8e2d2,#cfc6ae);border-radius:6px"><img src="'+d.img+'" alt="" draggable="false" style="width:100%;height:100%;object-fit:fill;display:block"></span>';
 if(d&&d.img)return '<img src="'+d.img+'" alt="" loading="lazy" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block">';
 return ""}
/* ================= PHOTOS =================
   A photo lives once as a Blob in PHOTOS under a short ref ("ph:…"). Slides,
   undo steps and the saved draft hold only the ref, so they stay small. */
var PHOTOS={};
function addPhoto(blob,ref){ref=ref||"ph:"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 PHOTOS[ref]={blob:blob,url:URL.createObjectURL(blob)};return ref}
function ph(src){if(!src||src.indexOf("ph:")!==0)return src;var p=PHOTOS[src];return p?p.url:null}
/* ================= STATE ================= */
var slides=freshState(),cur=0,selId=null,stageScale=0.4;
var undoStack=[],redoStack=[];
var $=function(s){return document.querySelector(s)};
function slide(){return slides[cur]}
function selEl(){var e=slide().elements;for(var i=0;i<e.length;i++)if(e[i].id===selId)return e[i];return null}
function snapshot(){return JSON.stringify(slides)}
function pushHistory(){undoStack.push(snapshot());if(undoStack.length>40)undoStack.shift();redoStack=[];syncUndo()}
function syncUndo(){$("#undoBtn").disabled=!undoStack.length;$("#redoBtn").disabled=!redoStack.length}
function restore(json){slides=JSON.parse(json);selId=null;renderAll()}
function toast(msg,ms){var t=$("#toast");t.textContent=msg;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on")},ms||2800)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
/* ================= CALENDAR ================= */
function calData(m){var first=new Date(2026,m,1);var startDay=(first.getDay()+6)%7;var days=new Date(2026,m+1,0).getDate();return{startDay:startDay,days:days}}
function calendarHTML(m,scale,elW,elH){
 var d=calData(m),rows=Math.ceil((d.startDay+d.days)/7),cells="",i,col;
 for(i=0;i<d.startDay;i++)cells+="<span></span>";
 for(i=1;i<=d.days;i++){col=(d.startDay+i-1)%7;
  cells+='<span'+(col>=5?' style="color:#a8a8a8"':"")+">"+i+"</span>"}
 var u=elW*scale,line="1px solid #e4e4e2",g="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;";
 var week="MTWTFSS".split("").map(function(c,k){return '<span'+(k>4?' style="color:#8d8d8b"':"")+">"+c+"</span>"}).join(""),body="";
 for(i=0;i<rows;i++){body+='<div style="'+g+(i?"border-top:"+Math.max(.5,u*.0017)+"px solid #e2e2e0;":"")+'padding-top:'+(u*(rows>5?.026:.034))+'px;line-height:1.2">';
  for(col=0;col<7;col++){var dn=i*7+col-d.startDay+1;body+='<span'+(col>4?' style="color:#8d8d8b"':"")+">"+(dn>0&&dn<=d.days?dn:"")+"</span>"}body+="</div>"}
 return '<div style="width:100%;height:100%;background:#fdfdfc;border-radius:'+(u*.03)+'px;overflow:hidden;box-shadow:0 '+(u*.02)+'px '+(u*.07)+'px rgba(0,0,0,.26);font-family:\'Plus Jakarta Sans\',sans-serif;color:#141413;display:flex;flex-direction:column">'
 +'<div style="flex:none;height:'+(u*.172)+'px;background:#f5f5f4;border-bottom:'+Math.max(.5,u*.0025)+'px solid #bdbdbb;position:relative">'
 +'<div style="position:absolute;left:'+(u*.048)+'px;top:'+(u*.028)+'px;font-size:'+(u*.076)+'px;font-weight:800;letter-spacing:-.01em;line-height:1">'+MONTHS[m]+'</div>'
 +'<div style="position:absolute;left:0;right:0;top:'+(u*.132)+'px;'+g+'font-size:'+(u*.026)+'px;font-weight:700;line-height:1.2">'+week+'</div></div>'
 +'<div style="flex:1;min-height:0;display:grid;grid-template-rows:repeat('+rows+',1fr);font-size:'+(u*.05)+'px;font-weight:700">'+body+'</div></div>';
}
function noteSrc(el){return el.pale?"assets/notecover.webp":"assets/notepaper.webp"}
function badgeHTML(fs){
 return '<div style="width:100%;height:100%;background:#a31621;border:'+(fs*0.09)+'px dashed #fff3d6;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff3d6;font-family:\'Playfair Display\',serif;box-shadow:0 '+(fs*0.2)+'px '+(fs*0.55)+'px rgba(0,0,0,.35);text-align:center;padding:'+(fs*0.3)+'px">'
 +'<div style="font-style:italic;font-size:'+(fs*0.55)+'px;line-height:1">from my</div>'
 +'<svg viewBox="0 0 100 72" style="width:'+(fs*1.15)+'px;height:'+(fs*0.83)+'px;margin:'+(fs*0.08)+'px 0"><rect x="30" y="2" width="40" height="16" rx="6" fill="#fff3d6"/><rect x="4" y="16" width="92" height="54" rx="11" fill="#fff3d6"/><circle cx="50" cy="43" r="19" fill="#a31621"/><circle cx="50" cy="43" r="11" fill="#fff3d6"/></svg>'
 +'<div style="font-size:'+(fs*0.52)+'px;font-weight:700;letter-spacing:.14em">CAMERA ROLL</div></div>';
}
/* ================= DOM RENDER ================= */
function bgCSS(sl){
 if(sl.bg.src)return "url("+ph(sl.bg.src)+") center/cover no-repeat";
 return "url("+BGS[sl.bg.preset].img+") center/cover no-repeat";
}
function stampPath(w,h){
 var spacing=Math.max(13,Math.min(34,w/9)),nx=Math.max(4,Math.round(w/spacing)),ny=Math.max(4,Math.round(h/spacing));
 var sx=w/nx,sy=h/ny,r=Math.min(sx,sy)*0.34,d="M0 0",i,cx,cy;
 for(i=0;i<nx;i++){cx=sx*(i+0.5);d+=" L"+(cx-r).toFixed(1)+" 0 A"+r.toFixed(1)+" "+r.toFixed(1)+" 0 0 0 "+(cx+r).toFixed(1)+" 0"}
 d+=" L"+w+" 0";
 for(i=0;i<ny;i++){cy=sy*(i+0.5);d+=" L"+w+" "+(cy-r).toFixed(1)+" A"+r.toFixed(1)+" "+r.toFixed(1)+" 0 0 0 "+w+" "+(cy+r).toFixed(1)}
 d+=" L"+w+" "+h;
 for(i=nx-1;i>=0;i--){cx=sx*(i+0.5);d+=" L"+(cx+r).toFixed(1)+" "+h+" A"+r.toFixed(1)+" "+r.toFixed(1)+" 0 0 0 "+(cx-r).toFixed(1)+" "+h}
 d+=" L0 "+h;
 for(i=ny-1;i>=0;i--){cy=sy*(i+0.5);d+=" L0 "+(cy+r).toFixed(1)+" A"+r.toFixed(1)+" "+r.toFixed(1)+" 0 0 0 0 "+(cy-r).toFixed(1)}
 return d+" Z";
}
function stampSrc(el){return ph(el.effect===false?el.orig:el.src)}
/* one light, top left, for every piece: a tight contact shadow plus a soft one.
   The light never turns with the piece, so the offset is turned back by its tilt. */
function shadowsOf(el){
 var k=Math.max(.16,Math.min(1,Math.max(el.w,el.h)/380)),low=el.kind==="tape"||el.kind==="doilypale"?.6:1;
 if(el.frame==="metal")return [{x:1.5*k,y:3*k,b:9*k,a:.15},{x:6*k,y:12*k,b:38*k,a:.24}]; /* heavy frame, soft light */
 return [{x:2*k,y:3*k,b:5*k,a:.34*low},{x:9*k*low,y:17*k*low,b:30*k*low,a:.42*low}];
}
function shadowCSS(el,scale){
 var a=-(el.rot||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 return "filter:"+shadowsOf(el).map(function(q){return "drop-shadow("+((q.x*c-q.y*s)*scale).toFixed(2)+"px "+((q.x*s+q.y*c)*scale).toFixed(2)+"px "+(q.b/2*scale).toFixed(2)+"px rgba(24,20,8,"+q.a+"))"}).join(" ");
}
/* same two shadows on the export canvas: draw() paints the piece itself */
function withShadow(ctx,el,draw){
 shadowsOf(el).reverse().forEach(function(q,i){
  if(i&&el.opacity!=null&&el.opacity<1)return;
  ctx.save();ctx.shadowColor="rgba(24,20,8,"+q.a+")";ctx.shadowOffsetX=q.x;ctx.shadowOffsetY=q.y;ctx.shadowBlur=q.b;draw();ctx.restore();
 });
}
var FRAMES={real:{img:"assets/polframe.webp",l:.055,t:.047,w:.889,h:.7525},lace:{img:"assets/laceframe.webp",l:.1016,t:.0889,w:.7949,h:.8298},metal:{img:"assets/metalframe.webp",l:.2146,t:.1816,w:.5333,h:.627}};
/* torn photo paper: a white sheet with an uneven edge, the same every time for the same size */
function tornPath(w,h){
 var p=[],i,n,r=function(k){var v=Math.sin(k*127.1+w*3.7+h*1.3)*43758.5;return (v-Math.floor(v))*6};
 n=Math.round(w/11);for(i=0;i<=n;i++)p.push([w*i/n,r(i)]);
 n=Math.round(h/11);for(i=1;i<=n;i++)p.push([w-r(i+90),h*i/n]);
 n=Math.round(w/11);for(i=1;i<=n;i++)p.push([w-w*i/n,h-r(i+180)]);
 n=Math.round(h/11);for(i=1;i<n;i++)p.push([r(i+270),h-h*i/n]);
 return "M"+p.map(function(q){return q[0].toFixed(1)+" "+q[1].toFixed(1)}).join("L")+"Z";
}
function polBox(el){ /* where the photo sits inside a polaroid */
 if(el.frame==="torn")return {b:10,c:10};
 return {b:el.border,c:el.cap===0?el.border:el.cap?el.h*el.cap:Math.max(34,el.h*.13)};
}
function pillSize(el){return Math.min(26,el.w*(el.frame==="metal"?.062:.1))}
/* empty photo slots: one plain grey everywhere */
var EMPTY="#cbcbc9";
/* where a photo sits in its window. The move sliders go from one edge of the photo to the other, so the
   window is always full: a photo with nothing spare in that direction is enlarged just enough to move. */
function placePhoto(ir,w,h,el){
 var fit=el.fit==="fit"&&el.type!=="stamp",wide=ir>w/h,dw,dh,z=el.zoom||1;
 if(wide!==fit){dh=h;dw=h*ir}else{dw=w;dh=w/ir}
 var tx=Math.max(-1,Math.min(1,(el.panX||0)/40)),ty=Math.max(-1,Math.min(1,(el.panY||0)/40)),room=.15;
 var sx=(dw*z-w)/2,sy=(dh*z-h)/2,wx,wy;
 if(fit){wx=tx*Math.abs(sx);wy=ty*Math.abs(sy)}
 else{
  wx=Math.abs(tx)*Math.max(sx,room*w);wy=Math.abs(ty)*Math.max(sy,room*h);
  z=Math.max(z,(w+2*wx)/dw,(h+2*wy)/dh);
  wx*=tx<0?-1:1;wy*=ty<0?-1:1;
 }
 dw*=z;dh*=z;return {x:(w-dw)/2+wx,y:(h-dh)/2+wy,w:dw,h:dh};
}
var RATIO={},ratioT=0;
function photoTag(src,w,h,el){
 var ir=RATIO[src];
 if(!ir)return '<img src="'+src+'" data-measure alt="" draggable="false" style="width:100%;height:100%;object-fit:'+(el.fit==="fit"?"contain":"cover")+';display:block">';
 var q=placePhoto(ir,w,h,el),pc=function(a,b){return (a/b*100).toFixed(3)+"%"};
 return '<img src="'+src+'" alt="" draggable="false" style="position:absolute;max-width:none;left:'+pc(q.x,w)+';top:'+pc(q.y,h)+';width:'+pc(q.w,w)+';height:'+pc(q.h,h)+';display:block">';
}
/* a photo's shape is known once it has loaded; then it is placed properly */
function measurePhotos(box){
 box.querySelectorAll("img[data-measure]").forEach(function(im){
  var src=im.getAttribute("src"),done=function(){if(!im.naturalWidth)return;var isNew=!RATIO[src];RATIO[src]=im.naturalWidth/im.naturalHeight;
   if(isNew||im.isConnected){clearTimeout(ratioT);ratioT=setTimeout(function(){if($("#editor").classList.contains("on")&&!dragState&&!$(".inline-edit"))renderStage()},0)}};
  if(im.complete&&im.naturalWidth)done();else im.addEventListener("load",done,{once:true})});
}
function elHTML(el,scale,interactive,idx){
 var st="left:"+(el.x*scale)+"px;top:"+(el.y*scale)+"px;width:"+(el.w*scale)+"px;height:"+(el.h*scale)+"px;transform:rotate("+(el.rot||0)+"deg);opacity:"+(el.opacity==null?1:el.opacity)+";z-index:"+(idx+2);
 var inner="";
 if(el.type==="polaroid"&&FRAMES[el.frame]){
  var fr=FRAMES[el.frame],g2=EMPTY;
  var photo2=el.src
   ? photoTag(ph(el.src),fr.w*el.w,fr.h*el.h,el)
   : '<div style="width:100%;height:100%;background:'+g2+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:'+(8*scale)+'px;color:rgba(40,40,38,.5)">'
     +'<span style="font-size:'+(Math.min(52,el.w*.14)*scale)+'px;line-height:1">✿</span>'
     +(interactive?'<span style="white-space:nowrap;font:700 '+(pillSize(el)*scale)+'px \'Plus Jakarta Sans\';color:#33301f;background:rgba(255,248,236,.92);padding:'+(8*scale)+'px '+(18*scale)+'px;border-radius:99px">+ add photo</span>':'')
     +'</div>';
  var confetti2="";
  if(el.confetti){var cc2=["#ff2e93","#f5c542","#2e6f5e","#7c3aed","#ff8a3d","#3a8fb7"];
   [[7,9],[19,5],[89,11],[95,30],[5,38],[93,58],[9,74],[87,86],[23,93],[67,95],[50,4],[37,96]].forEach(function(d,i){
    confetti2+='<span style="position:absolute;left:'+d[0]+'%;top:'+d[1]+'%;width:'+(15*scale)+'px;height:'+(15*scale)+'px;margin:'+(-7.5*scale)+'px;border-radius:50%;background:'+cc2[i%6]+'"></span>'});}
  inner='<div style="position:relative;width:100%;height:100%;'+shadowCSS(el,scale)+'">'
   +'<div style="position:absolute;left:'+(fr.l*100)+'%;top:'+(fr.t*100)+'%;width:'+(fr.w*100)+'%;height:'+(fr.h*100)+'%;overflow:hidden;background:#dededc">'+photo2+confetti2+'</div>'
   +'<img src="'+fr.img+'" alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:fill;display:block">'
   +'<div style="position:absolute;left:8%;right:8%;top:'+(el.frame==="lace"?80.5:80)+'%;height:'+(el.frame==="lace"?17:20)+'%;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Caveat,cursive;font-weight:600;font-size:'+(el.h*0.088*scale)+'px;line-height:1;color:#3a1f33;white-space:nowrap">'+esc(el.caption||"")+'</div></div>';
 }else if(el.type==="polaroid"){
  var bx=polBox(el),b=bx.b*scale,capH=bx.c*scale,torn=el.frame==="torn";
  var g=EMPTY;
  var photo=el.src
   ? photoTag(ph(el.src),el.w-bx.b*2,el.h-bx.b-bx.c,el)
   : '<div style="width:100%;height:100%;background:'+g+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:'+(6*scale)+'px;color:rgba(40,40,38,.5)">'
     +'<span style="font-size:'+(Math.min(44,el.w*.14)*scale)+'px;line-height:1">✿</span>'
     +(interactive?'<span style="white-space:nowrap;font:700 '+(pillSize(el)*scale)+'px \'Plus Jakarta Sans\';color:#4a443a;background:rgba(255,253,246,.9);padding:'+(7*scale)+'px '+(16*scale)+'px;border-radius:99px">+ add photo</span>':'')
     +'</div>';
  var confetti="";
  if(el.confetti){var cc=["#ff2e93","#f5c542","#2e6f5e","#7c3aed","#ff8a3d","#3a8fb7"];
   [[8,10],[20,6],[88,12],[94,30],[6,38],[92,58],[10,72],[86,84],[24,92],[68,94],[50,5],[38,95]].forEach(function(d,i){
    confetti+='<span style="position:absolute;left:'+d[0]+'%;top:'+d[1]+'%;width:'+(15*scale)+'px;height:'+(15*scale)+'px;margin:'+(-7.5*scale)+'px;border-radius:50%;background:'+cc[i%6]+'"></span>'});}
  inner='<div style="width:100%;height:100%;'+(torn?"":"background:#f7f7f8;")+'padding:'+b+'px '+b+'px '+capH+'px;border-radius:'+(torn?0:el.radius*scale)+'px;'+(el.shadow?shadowCSS(el,scale)+";":"")+'position:relative">'
   +(torn?'<svg viewBox="0 0 '+el.w+' '+el.h+'" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="'+tornPath(el.w,el.h)+'" fill="#f4f3f0"/></svg>':"")
   +'<div style="position:relative;width:100%;height:100%;overflow:hidden;border-radius:'+Math.max(0,((el.radius||0)-4)*scale)+'px;background:#dededc">'+photo+confetti+'</div>'
   +'<div style="position:absolute;left:'+b+'px;right:'+b+'px;bottom:'+(capH*0.14)+'px;text-align:center;font-family:Caveat,cursive;font-weight:600;font-size:'+(capH*0.6)+'px;line-height:1;color:#3a1f33;white-space:nowrap;overflow:hidden">'+esc(el.caption||"")+'</div></div>';
 }else if(el.type==="stamp"){
  var ssrc2=stampSrc(el),ink=el.ink||"#2e5e42";
  var win=ssrc2
   ? photoTag(ssrc2,el.w*.82,el.h*.87,el)
   : '<div style="width:100%;height:100%;position:relative;background:'+EMPTY+'">'
     +(interactive?'<div style="position:absolute;left:0;right:0;top:42%;text-align:center"><span style="white-space:nowrap;font:700 '+(Math.min(24,el.w*.115)*scale)+'px \'Plus Jakarta Sans\';background:rgba(255,253,244,.92);color:#3a4a3a;padding:'+(7*scale)+'px '+(15*scale)+'px;border-radius:99px">+ add photo</span></div>':"")
     +'</div>';
  inner='<div style="position:relative;width:100%;height:100%;'+shadowCSS(el,scale)+'">'
   +'<svg viewBox="0 0 '+el.w+' '+el.h+'" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;display:block"><path d="'+stampPath(el.w,el.h)+'" fill="#fffdf4" stroke="rgba(90,80,60,.18)" stroke-width="1.5"/></svg>'
   +'<div style="position:absolute;left:9%;right:9%;top:6.5%;bottom:6.5%;overflow:hidden;background:#dededc">'+win+'</div></div>';
 }else if(el.type==="cutout"){
  inner=el.src?'<img src="'+ph(el.src)+'" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block;'+shadowCSS(el,scale)+'">':"";
 }else if(el.type==="text"){
  inner='<div style="width:100%;height:100%;'+(el.bgc?'background:'+el.bgc+(el.paper?' url('+PAPERS[el.paper].img+') center/cover':'')+';overflow:hidden;padding:'+((el.padY||0)*scale)+'px '+(4*scale)+'px 0 '+((el.padX||4)*scale)+'px;'+shadowCSS(el,scale)+';':'')+'font-family:'+fontCss(el.font)+';font-size:'+(el.size*scale)+'px;color:'+el.color+';letter-spacing:'+(el.ls*scale)+'px;line-height:'+el.lh+';font-weight:'+(el.bold?800:el.wt||500)+';font-style:'+(el.italic?"italic":"normal")+';text-align:'+el.align+';white-space:pre-wrap;word-break:break-word'+(el.flat?"":";text-shadow:0 "+(2*scale)+"px "+(12*scale)+"px rgba(0,0,0,.28)")+'">'+esc(el.text)+'</div>';
 }else if(el.type==="sticker"){
  var ssrc=stickerSrc(el);
  inner='<div style="width:100%;height:100%;'+shadowCSS(el,scale)+'">'
   +(ssrc?'<img src="'+ssrc+'" alt="" draggable="false" style="width:100%;height:100%;object-fit:'+(el.fill?"fill":"contain")+';display:block">':"")+'</div>';
 }else if(el.type==="calendar"){
  inner=calendarHTML(el.month,scale,el.w,el.h);
 }else if(el.type==="notepaper"){
  inner='<div style="position:relative;width:100%;height:100%;'+shadowCSS(el,scale)+'">'
   +(el.paper?'<div style="position:absolute;left:'+SHEET.l*100+'%;top:'+SHEET.t*100+'%;width:'+SHEET.w*100+'%;height:'+SHEET.h*100+'%;background:#efeae0 url('+PAPERS[el.paper].img+') center/cover"></div><img src="assets/notetop.webp" alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;display:block">'
    :'<img src="'+noteSrc(el)+'" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block">')
   +'<div style="position:absolute;left:15%;right:17%;top:12%;bottom:8%;font-family:'+fontCss(el.font)+';font-size:'+(el.size*scale)+'px;color:'+el.color+';letter-spacing:'+((el.ls||0)*scale)+'px;line-height:'+el.lh+';font-weight:'+(el.bold?800:el.wt||500)+';font-style:'+(el.italic?"italic":"normal")+';text-align:'+el.align+';white-space:pre-wrap;word-break:break-word">'+esc(el.text)+'</div></div>';
 }
 else if(el.type==="badge"){inner=badgeHTML(62*scale)}
 else if(el.type==="paper"){
  inner='<div style="width:100%;height:100%;background:#fff8ec;box-shadow:0 '+(16*scale)+'px '+(36*scale)+'px rgba(40,30,5,.35);clip-path:polygon(1% 4%,12% 1%,30% 3%,52% 0,74% 3%,92% 1%,99% 6%,98% 92%,88% 99%,64% 97%,40% 100%,16% 97%,2% 99%,0 88%)"></div>';
 }else if(el.type==="doily"){
  var dots="";for(var i=0;i<26;i++){var a=i/26*Math.PI*2;dots+='<span style="position:absolute;left:'+(50+Math.cos(a)*47)+'%;top:'+(50+Math.sin(a)*44)+'%;width:'+(34*scale)+'px;height:'+(34*scale)+'px;margin:'+(-17*scale)+'px;border-radius:50%;background:#fffdf4"></span>'}
  inner='<div style="position:relative;width:100%;height:100%">'+dots+'<div style="position:absolute;inset:6% 4%;background:#fffdf4;border-radius:50%"></div></div>';
 }
 return '<div class="el'+(interactive&&el.id===selId?" sel":"")+'" data-id="'+el.id+'" style="'+st+'">'+inner+'</div>';
}
function renderSlideInto(container,sl,scale,interactive,noBg){
 container.style.width=(W*scale)+"px";container.style.height=(H*scale)+"px";
 container.style.background=noBg?"transparent":bgCSS(sl);
 var html="";
 sl.elements.forEach(function(el,i){
  if(el.type==="calendar"&&!sl.showCal)return;
  html+=elHTML(el,scale,interactive,i);
 });
 container.innerHTML=html;measurePhotos(container);
}
function fitStage(){
 var zone=$("#canvasZone"),r=zone.getBoundingClientRect();
 stageScale=Math.min((r.width-(r.width<700?28:128))/W,(r.height-28)/H);
 if(stageScale<=0)stageScale=0.3;
}
function renderStage(){
 fitStage();
 renderSlideInto($("#stage"),slide(),stageScale,true);
 attachStageHandlers();
 syncNav();
 renderThumbs();
}
/* move to a slide: thumbnails, the arrows beside the slide and the arrow keys all come through here */
function goSlide(i){
 if(i<0||i>=slides.length)return;
 cur=i;selId=null;renderAll();
 var t=document.querySelectorAll("#thumbs .thumb")[i];if(t)t.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
}
function syncNav(){$("#prevSlide").disabled=cur===0;$("#nextSlide").disabled=cur===slides.length-1}
["prevSlide","nextSlide"].forEach(function(k,n){var b=document.getElementById(k);
 b.addEventListener("pointerdown",function(e){e.stopPropagation()});
 b.addEventListener("click",function(e){e.stopPropagation();goSlide(cur+(n?1:-1))})});
var SHORT=["Cover","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function renderThumbs(){
 var t=$("#thumbs");
 if(!t.children.length)slides.forEach(function(sl,i){
  var b=document.createElement("button");
  b.setAttribute("aria-label","Slide "+(i+1)+": "+sl.name);
  b.innerHTML='<span class="dot" hidden></span><span class="box"><span style="display:block;position:absolute;left:0;top:0;pointer-events:none"></span></span><label>'+SHORT[i]+"</label>";
  b.onclick=function(){goSlide(i)};
  t.appendChild(b);
 });
 slides.forEach(function(sl,i){
  var b=t.children[i],box=b.querySelector(".box");
  b.className="thumb"+(i===cur?" on":"");
  b.querySelector(".dot").hidden=!(sl.elements.some(function(e){return (e.type==="polaroid"||e.type==="cutout"||e.type==="stamp")&&e.src})||!!sl.bg.src);
  var w=box.clientWidth||62,key=w+JSON.stringify(sl);
  if(b._key===key)return; /* untouched slides keep their picture */
  b._key=key;renderSlideInto(box.firstChild,sl,w/W,false);
 });
}
/* ================= PANELS ================= */
function mediaBtn(ic,bg,title,sub,fn){return '<button class="media-btn" data-act="'+fn+'"><span class="ic">'+ic+'</span><span><b>'+title+'</b><small>'+sub+'</small></span></button>'}
function renderLeft(){
 var p=$("#leftPanel");
 var layers=slide().elements.slice().reverse().map(function(el){
  var name=el.type==="polaroid"?(el.src?"Polaroid photo":"Polaroid (empty)"):el.type==="text"?"Text: "+(el.text.split("\n")[0].slice(0,18)||""):el.type==="sticker"?"Sticker: "+stickerLabel(el.kind):el.type==="calendar"?"Calendar":el.type==="cutout"?"Cutout":el.type==="notepaper"?"Note paper":el.type==="stamp"?(el.src?"Stamp photo":"Stamp frame"):el.type.charAt(0).toUpperCase()+el.type.slice(1);
  return '<button class="layer-row'+(el.id===selId?" sel":"")+'" data-layer="'+el.id+'">✿ '+esc(name)+'</button>';
 }).join("");
 p.innerHTML='<h3>Add to '+esc(slide().name)+'</h3>'
 +mediaBtn("▧","","Upload background","fills the whole slide","bg")
 +mediaBtn("▣","","Upload polaroid photos","pick many at once, fills empty slots first","pol")
 +mediaBtn("✂","","Add cutout","background removed automatically","cutout")
 +mediaBtn("▦","","Add stamp frame","vintage halftone effect, applied for you","stamp")
 +mediaBtn("\u25c8","","Add metal frame","embossed silver, your photo sits inside","metal")
 +mediaBtn("T","","Add text","title, caption, anything","text")
 +'<h3>Sticker pack</h3><div class="sticker-grid">'
 +STICKER_KEYS.map(function(k){return '<button data-sticker="'+k+'" aria-label="Add '+STICKERS[k].label+' sticker" title="'+STICKERS[k].label+'">'+stickerArt(k)+'</button>'}).join("")
 +'</div><h3>Bows</h3><div class="sticker-grid">'
 +BOW_KEYS.map(function(k){return '<button data-sticker="'+k+'" aria-label="Add '+STICKERS[k].label+' sticker" title="'+STICKERS[k].label+'">'+stickerArt(k)+'</button>'}).join("")
 +'</div><h3>Buttons</h3><div class="bead-grid">'
 +BUTTON_KEYS.map(function(k){return '<button data-sticker="'+k+'" aria-label="Add '+STICKERS[k].label+' sticker" title="'+STICKERS[k].label+'">'+stickerArt(k)+'</button>'}).join("")
 +'</div><h3>Beads — spell a word</h3><div class="bead-grid">'
 +BEAD_KEYS.map(function(k){return '<button data-sticker="'+k+'" aria-label="Add '+STICKERS[k].label+' sticker" title="'+STICKERS[k].label+'">'+stickerArt(k)+'</button>'}).join("")
 +'</div><h3>Gems</h3><div class="bead-grid">'
 +GEM_KEYS.map(function(k){return '<button data-sticker="'+k+'" aria-label="Add '+STICKERS[k].label+' sticker" title="'+STICKERS[k].label+'">'+stickerArt(k)+'</button>'}).join("")
 +'</div><h3>Layers</h3>'+layers
 +'<h3>Template</h3>'
 +mediaBtn("⇄","","Shuffle layout","same photos, new arrangement","shuffle")
 +mediaBtn("↺","","Reset this slide","back to the starter layout","reset")
 +mediaBtn("✕","","Start over","clear all 13 slides","startover")
 +(hasOld?mediaBtn("↶","","Bring back my old version","your slides from before the update","oldversion"):"")
 +'<p class="hint" style="margin-top:14px">Your photos stay on your device. Nothing gets uploaded, ever.</p>';
  p.querySelectorAll("[data-act]").forEach(function(b){b.onclick=function(){leftAction(b.getAttribute("data-act"))}});
 p.querySelectorAll("[data-sticker]").forEach(function(b){b.onclick=function(){addSticker(b.getAttribute("data-sticker"))}});
 p.querySelectorAll("[data-layer]").forEach(function(b){b.onclick=function(){selId=b.getAttribute("data-layer");renderAll();openSheet("edit")}});
}
function rangeCtl(label,val,min,max,step,attr,unit){
 return '<div class="ctl"><label><span>'+label+'</span><span>'+val+(unit||"")+'</span></label><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" data-attr="'+attr+'"></div>';
}
function swatchRow(current,attr){
 return '<div class="ctl"><label><span>Colour</span></label><div class="swatches">'
 +SWATCHES.map(function(c){return '<button class="sw'+(c===current?" on":"")+'" style="background:'+c+'" data-swatch="'+attr+":"+c+'" aria-label="Colour '+c+'"></button>'}).join("")
 +'<input type="color" class="sw" value="'+(current&&current[0]==="#"?current:"#1c1a17")+'" data-colorpick="'+attr+'" aria-label="Custom colour"></div></div>';
}
function commonActs(){
 return '<div class="act-row" style="margin-top:6px">'
 +'<button class="act" data-op="dup">Duplicate</button><button class="act danger" data-op="del">Delete</button>'
 +'<button class="act" data-op="fwd">Bring forward</button><button class="act" data-op="back">Send back</button></div>';
}
function renderRight(){
 var p=$("#rightPanel"),el=selEl(),sl=slide();
 if(!el){
  p.innerHTML='<div class="sel-title">'+esc(sl.name)+' slide</div>'
  +'<p class="hint">Tap anything on the slide to edit it. Drag to move, corner to resize, top handle to rotate. Double-tap text to type.</p>'
  +'<h3>Background</h3><div class="bg-presets">'
  +Object.keys(BGS).map(function(i){var b=BGS[i];
    var on=(i===sl.bg.preset&&!sl.bg.src)?";outline:3px solid #1c1a17;outline-offset:1px":"";
    return '<button data-bg="'+i+'" aria-label="Background '+b.name+'" title="'+b.name+'" style="background:url('+b.img+') center/cover no-repeat'+on+'"></button>'}).join("")
  +'</div>'
  +(sl.bg.src?'<div class="act-row" style="margin-top:10px"><button class="act wide" data-op="clearbg">Remove background photo</button></div>':"")
  +(sl.kind==="month"?'<h3>Calendar</h3><div class="seg"><button data-cal="1" class="'+(sl.showCal?"on":"")+'">Show</button><button data-cal="0" class="'+(!sl.showCal?"on":"")+'">Hide</button></div>':"")
  +'<h3>Layout</h3><div class="act-row"><button class="act wide" data-op="shuffle">⇄ Shuffle layout</button>'
  +'<button class="act wide" data-op="reset">↺ Reset this slide</button></div>';
 }else if(el.type==="stamp"){
  p.innerHTML='<div class="sel-title">Stamp frame</div>'
  +'<div class="act-row"><button class="act wide" data-op="replace">'+(el.orig?"Replace photo":"Add photo")+'</button></div>'
  +'<p class="hint" style="margin-top:12px">The perforated frame stays the same every month. Your photo gets the vintage halftone duotone automatically.</p>'
  +'<div class="ctl" style="margin-top:14px"><label><span>Vintage effect</span></label><div class="seg"><button data-effect="1" class="'+(el.effect!==false?"on":"")+'">On</button><button data-effect="0" class="'+(el.effect===false?"on":"")+'">Off</button></div></div>'
  +'<div class="ctl"><label><span>Ink colour</span></label><div class="swatches">'
  +STAMP_INKS.map(function(k){return '<button class="sw'+(el.ink===k[1]?" on":"")+'" style="background:'+k[1]+'" data-ink="'+k[1]+'" aria-label="Ink '+k[0]+'" title="'+k[0]+'"></button>'}).join("")
  +'</div></div>'
  +rangeCtl("Halftone dots",el.dots||7,4,14,1,"dots","px")
  +rangeCtl("Photo zoom",Math.round((el.zoom||1)*100),100,260,5,"zoomPct","%")
  +rangeCtl("Move photo ↔",el.panX||0,-40,40,1,"panX","%")
  +rangeCtl("Move photo ↕",el.panY||0,-40,40,1,"panY","%")
  +rangeCtl("Rotate",Math.round(el.rot||0),-45,45,1,"rot","°")
  +rangeCtl("Opacity",Math.round((el.opacity==null?1:el.opacity)*100),10,100,5,"opacityPct","%")
  +commonActs();
 }else if(el.type==="polaroid"||el.type==="cutout"){
  p.innerHTML='<div class="sel-title">'+(el.type==="cutout"?"Cutout":{metal:"Metal frame",lace:"Lace frame",torn:"Torn photo"}[el.frame]||"Polaroid")+'</div>'
  +'<div class="act-row"><button class="act wide" data-op="replace">'+(el.src?"Replace photo":"Add photo")+'</button></div>'
  +(el.type==="polaroid"?(el.frame==="metal"||el.frame==="torn"?'<div style="height:14px"></div>':'<div class="ctl" style="margin-top:14px"><label><span>Caption</span></label><input type="text" data-attr="caption" value="'+esc(el.caption||"")+'" placeholder="write on the polaroid…"></div>')
   +'<div class="ctl"><label><span>Photo fit</span></label><div class="seg"><button data-fit="fill" class="'+(el.fit==="fill"?"on":"")+'">Fill frame</button><button data-fit="fit" class="'+(el.fit==="fit"?"on":"")+'">Fit whole photo</button></div></div>'
   +rangeCtl("Photo zoom",Math.round((el.zoom||1)*100),100,260,5,"zoomPct","%")
   +rangeCtl("Move photo ↔",el.panX||0,-40,40,1,"panX","%")
   +rangeCtl("Move photo ↕",el.panY||0,-40,40,1,"panY","%")
   :"")
  +rangeCtl("Rotate",Math.round(el.rot||0),-45,45,1,"rot","°")
  +rangeCtl("Opacity",Math.round((el.opacity==null?1:el.opacity)*100),10,100,5,"opacityPct","%")
  +commonActs();
 }else if(el.type==="text"||el.type==="notepaper"){
  p.innerHTML='<div class="sel-title">'+(el.type==="notepaper"?"Note paper":"Text")+'</div>'
  +'<div class="act-row"><button class="act wide" data-op="edittext">Edit words</button></div>'
  +(el.type==="notepaper"||(el.bgc&&el.h>=60)?'<h3>Paper</h3><div class="bg-presets">'+Object.keys(PAPERS).map(function(k){var on=el.paper===k||(!el.paper&&el.pale&&k==="cream");return '<button data-paper="'+k+'" aria-label="Paper '+PAPERS[k].name+'" title="'+PAPERS[k].name+'" style="background:url('+PAPERS[k].img+') center/cover no-repeat'+(on?";outline:3px solid #1c1a17;outline-offset:1px":"")+'"></button>'}).join("")+'</div>':"")
  +'<div class="ctl" style="margin-top:14px"><label><span>Font</span></label><select data-attr="font">'
  +FONTS.map(function(f){return '<option value="'+f.key+'"'+(el.font===f.key?" selected":"")+' style="font-family:'+f.css+'">'+f.label+'</option>'}).join("")+'</select></div>'
  +swatchRow(el.color,"color")
  +rangeCtl("Size",el.size,18,220,1,"size","px")
  +rangeCtl("Letter spacing",el.ls,-2,30,0.5,"ls","px")
  +rangeCtl("Line spacing",Math.round(el.lh*100),80,200,5,"lhPct","%")
  +'<div class="ctl"><label><span>Style</span></label><div class="seg"><button data-bold="1" class="'+(el.bold?"on":"")+'"><b>Bold</b></button><button data-italic="1" class="'+(el.italic?"on":"")+'"><i>Italic</i></button></div></div>'
  +'<div class="ctl"><label><span>Alignment</span></label><div class="seg">'
  +["left","center","right"].map(function(a){return '<button data-align="'+a+'" class="'+(el.align===a?"on":"")+'">'+a+'</button>'}).join("")+'</div></div>'
  +rangeCtl("Rotate",Math.round(el.rot||0),-45,45,1,"rot","°")
  +commonActs();
 }else if(el.type==="sticker"){
  p.innerHTML='<div class="sel-title">'+stickerLabel(el.kind)+' sticker</div>'
  +(stickerSrc(el)?"":swatchRow(el.color,"color"))
  +rangeCtl("Size",Math.round(el.w),40,520,4,"sizePx","px")
  +rangeCtl("Rotate",Math.round(el.rot||0),-180,180,1,"rot","°")
  +rangeCtl("Opacity",Math.round((el.opacity==null?1:el.opacity)*100),10,100,5,"opacityPct","%")
  +commonActs();
 }else{
  var names={calendar:"Calendar card",receipt:"Receipt",badge:"Camera roll badge",paper:"Title paper",doily:"Lace doily"};
  p.innerHTML='<div class="sel-title">'+(names[el.type]||el.type)+'</div>'
  +'<p class="hint">Drag to move it, corner to resize, top handle to rotate.</p>'
  +rangeCtl("Rotate",Math.round(el.rot||0),-45,45,1,"rot","°")
  +rangeCtl("Opacity",Math.round((el.opacity==null?1:el.opacity)*100),10,100,5,"opacityPct","%")
  +commonActs();
 }
 bindRight(p);
}
function bindRight(p){
 var el=selEl();
 p.querySelectorAll("[data-bg]").forEach(function(b){b.onclick=function(){pushHistory();slide().bg.preset=b.getAttribute("data-bg");slide().bg.src=null;renderAll();markSaved()}});
 p.querySelectorAll("[data-paper]").forEach(function(b){b.onclick=function(){pushHistory();el.paper=b.getAttribute("data-paper");renderAll()}});
 p.querySelectorAll("[data-cal]").forEach(function(b){b.onclick=function(){pushHistory();slide().showCal=b.getAttribute("data-cal")==="1";renderAll()}});
 p.querySelectorAll("[data-swatch]").forEach(function(b){b.onclick=function(){var parts=b.getAttribute("data-swatch").split(":");pushHistory();el[parts[0]]=parts[1];renderAll()}});
 p.querySelectorAll("[data-colorpick]").forEach(function(inp){inp.addEventListener("pointerdown",function(){pushHistory()},{once:true});inp.oninput=function(){el[inp.getAttribute("data-colorpick")]=inp.value;renderStage()};inp.onchange=function(){renderRight()}});
 p.querySelectorAll("input[type=range]").forEach(function(r){
  r.addEventListener("pointerdown",function(){pushHistory()});
  r.oninput=function(){applyAttr(el,r.getAttribute("data-attr"),parseFloat(r.value));if(r.getAttribute("data-attr")==="dots")scheduleStamp(el);renderStage();var lab=r.parentNode.querySelector("label span:last-child");if(lab)lab.textContent=r.value+(r.getAttribute("data-attr")==="rot"?"°":/Pct|pan/.test(r.getAttribute("data-attr"))?"%":"px")};
  r.onchange=function(){var f=document.activeElement===r;renderRight();renderLeft();
   /* keep the slider in hand, so arrow keys go on moving it and not the slides */
   if(f){var n=p.querySelector('input[type=range][data-attr="'+r.getAttribute("data-attr")+'"]');if(n)n.focus({preventScroll:true})}};
 });
 p.querySelectorAll("select[data-attr],input[type=text][data-attr]").forEach(function(inp){
  inp.onchange=function(){pushHistory();el[inp.getAttribute("data-attr")]=inp.value;renderAll()};
  if(inp.type==="text")inp.oninput=function(){el.caption=inp.value;renderStage()};
 });
 p.querySelectorAll("[data-ink]").forEach(function(b){b.onclick=function(){pushHistory();el.ink=b.getAttribute("data-ink");processStamp(el).then(function(){renderAll()})}});
 p.querySelectorAll("[data-effect]").forEach(function(b){b.onclick=function(){pushHistory();el.effect=b.getAttribute("data-effect")==="1";if(el.effect)processStamp(el).then(function(){renderAll()});else renderAll()}});
 p.querySelectorAll("[data-fit]").forEach(function(b){b.onclick=function(){pushHistory();el.fit=b.getAttribute("data-fit");renderAll()}});
 p.querySelectorAll("[data-shadow]").forEach(function(b){b.onclick=function(){pushHistory();el.shadow=b.getAttribute("data-shadow")==="1";renderAll()}});
 p.querySelectorAll("[data-bold]").forEach(function(b){b.onclick=function(){pushHistory();el.bold=!el.bold;renderAll()}});
 p.querySelectorAll("[data-italic]").forEach(function(b){b.onclick=function(){pushHistory();el.italic=!el.italic;renderAll()}});
 p.querySelectorAll("[data-align]").forEach(function(b){b.onclick=function(){pushHistory();el.align=b.getAttribute("data-align");renderAll()}});
 p.querySelectorAll("[data-op]").forEach(function(b){b.onclick=function(){rightOp(b.getAttribute("data-op"))}});
}
var _histTimer=null;
function pushHistoryLight(){/* history entry for slider drags: snapshot taken at drag start via stage/panel focus */
 if(!_histTimer){_histTimer=setTimeout(function(){_histTimer=null},50)}}
function applyAttr(el,attr,v){
 if(!el)return;
 if(attr==="zoomPct")el.zoom=v/100;
 else if(attr==="opacityPct")el.opacity=v/100;
 else if(attr==="lhPct")el.lh=v/100;
 else if(attr==="sizePx"){var ratio=el.h/el.w;el.w=v;el.h=v*ratio}
 else el[attr]=v;
}
function rightOp(op){
 var el=selEl(),sl=slide();
 if(op==="shuffle")return shuffleLayout();
 if(op==="reset")return confirmModal("Reset "+sl.name+"?","This puts the slide back to its starter layout. Photos on this slide will be removed.",function(){pushHistory();slides[cur]=sl.kind==="cover"?makeCover():makeMonth(sl.month);selId=null;renderAll();toast(sl.name+" reset ✿")});
 if(op==="clearbg"){pushHistory();sl.bg.src=null;renderAll();return}
 if(!el)return;
 if(op==="replace"&&el.type==="stamp")return pickFiles(false,function(srcs){pushHistory();setStampPhoto(el,srcs[0]).then(function(){renderAll();toast("Stamp photo added ▦ halftone and all")})});
 if(op==="replace")return pickFiles(false,function(srcs){pushHistory();el.src=srcs[0];renderAll();toast("Photo added")});
 if(op==="edittext")return editTextInline(el);
 if(op==="del"){pushHistory();sl.elements=sl.elements.filter(function(e){return e.id!==el.id});selId=null;renderAll();toast("Deleted");return}
 if(op==="dup"){pushHistory();var c=JSON.parse(JSON.stringify(el));c.id=id();c.x+=46;c.y+=46;sl.elements.push(c);selId=c.id;renderAll();return}
 if(op==="fwd"||op==="back"){pushHistory();var i=sl.elements.indexOf(el);sl.elements.splice(i,1);if(op==="fwd")sl.elements.push(el);else sl.elements.unshift(el);renderAll();return}
}
function shuffleLayout(){
 var sl=slide();if(sl.kind!=="month"){toast("The cover layout is one of a kind ✿");return}
 pushHistory();
 var ns=pourInto(makeMonth(sl.month,(sl.layout+1)%3),sl);
 sl.elements.forEach(function(e){if(!e.auto&&e.type!=="calendar"&&ns.elements.indexOf(e)<0&&!((e.type==="polaroid"||e.type==="stamp")&&(e.src||e.orig)))ns.elements.push(e)});
 slides[cur]=ns;selId=null;
 renderAll();toast("New layout, same photos");
}
function metalEl(){var e=pol(0,0,10,10,0,"");e.frame="metal";return at(e,520,660,430,430/METAL_RATIO,-2)}
function addSticker(kind){
 pushHistory();
 if(kind==="metalframe"){var mf=metalEl();slide().elements.push(mf);selId=mf.id;renderAll();toast("Metal frame added, tap it to add your photo");return}
 if(kind==="polframe"||kind==="laceframe"){
  var pf=kind==="laceframe"?pol(340,400,400,519,-2,""):pol(340,430,400,485,-3,"");pf.frame=kind==="laceframe"?"lace":"real";
  slide().elements.push(pf);selId=pf.id;renderAll();
  toast("Polaroid frame added — tap it to add your photo");return;
 }
 var sizes={envseal:460,seal2026:240,goldstar1:170,goldstar2:210,goldstar3:180,goldstar4:170,martini:270,ticket:380,laceoval:460,doilyround:340,envopen:300,heartband:190,beads2026:380,tape:230,notepaper:300,cupidheart:240,cherubheart:260,denimpocket:300,halftonecat:260,cathearts:320,zebrastar:250,badgecrop:400,goldpin:110,bunny:240,sparkle:220,orchidcream:220,orchidplum:220,orchidwine:220,moonface:260,snail:190,fairypink:280,fairysign:320,butterfly:320,devil:170,candles:200,stone:280,sunface:260,cupidred:240,valentines:320,withlove:280,headphones:220,silverstars:200,bill:260,envbig:720};
 var sz=kind.indexOf("btn-")===0?130:kind.indexOf("bow")===0?260:kind.indexOf("bead-")===0?120:kind.indexOf("gem-")===0?90:(sizes[kind]||190);
 var st=stk(kind,Math.round((W-sz)/2+(Math.random()*80-40)),520,sz,(Math.random()*16-8));
 slide().elements.push(st);selId=st.id;renderAll();toast(stickerLabel(kind)+" added ✿");
}
function leftAction(act){
 if(act==="bg")pickFiles(false,function(srcs){pushHistory();slide().bg.src=srcs[0];renderAll();toast("Background set")});
 else if(act==="pol")pickFiles(true,function(srcs){
   pushHistory();var sl=slide(),empty=sl.elements.filter(function(e){return e.type==="polaroid"&&!e.src});
   srcs.forEach(function(src,i){
     if(i<empty.length)empty[i].src=src;
     else{var p=pol(300+(i%3)*90,540+(i%3)*70,340,412,(Math.random()*10-5),"");p.src=src;sl.elements.push(p)}
   });
   renderAll();toast(srcs.length+(srcs.length===1?" photo":" photos")+" added");
 });
 else if(act==="cutout")pickFiles(false,function(srcs){makeCutout(srcs[0])});
 else if(act==="stamp"){pushHistory();var stEl=stampEl(400,470,250,-3);slide().elements.push(stEl);selId=stEl.id;renderAll();
   pickFiles(false,function(srcs){setStampPhoto(stEl,srcs[0]).then(function(){renderAll();toast("Stamp photo added ▦ halftone and all")})})}
 else if(act==="metal"){pushHistory();var mfEl=metalEl();slide().elements.push(mfEl);selId=mfEl.id;renderAll();
   pickFiles(false,function(srcs){mfEl.src=srcs[0];renderAll();toast("Photo added to the metal frame")})}
 else if(act==="text"){pushHistory();var t=txt(240,600,600,"your words here",{font:"hand",size:76,color:"#3a2430",h:110});slide().elements.push(t);selId=t.id;renderAll();editTextInline(t)}
 else if(act==="shuffle")shuffleLayout();
 else if(act==="reset")rightOp("reset");
 else if(act==="oldversion")bringBackOld();
 else if(act==="startover")confirmModal("Start over?","All 13 slides go back to the fresh template. Download first if you want to keep this version.",function(){pushHistory();slides=freshState();cur=0;selId=null;renderAll();toast("Fresh template, fresh year ✿")});
}
/* ================= AUTOSAVE =================
   The draft stays in this browser (IndexedDB): slides as JSON, photos as Blobs. */
var DB=null,saveT=null,savedPhotos={},lastSaved="";
function dbReq(r){return new Promise(function(ok,no){r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})}
function openDraft(){
 return new Promise(function(ok,no){
  var r=indexedDB.open("photo-dump-2026",1);
  r.onupgradeneeded=function(){r.result.createObjectStore("draft");r.result.createObjectStore("photos")};
  r.onsuccess=function(){ok(r.result)};r.onerror=r.onblocked=function(){no(r.error)};
 });
}
function refsIn(json){var s={};(json.match(/ph:[a-z0-9]+/g)||[]).forEach(function(k){s[k]=1});return s}
var draftOff=false;
/* 26 Dec: everyone starts once on the finished default pages. Work saved before that stays under OLD_KEY
   and comes back with "Bring back my old version" in the left panel. */
var KEY="slides-final",OLD_KEY="slides",hasOld=false;
async function loadDraft(old){
 try{
  if(!DB)DB=await openDraft();
  var tx=DB.transaction(["draft","photos"]),d=tx.objectStore("draft"),p=tx.objectStore("photos");
  var got=await Promise.all([dbReq(d.get(old?OLD_KEY:KEY)),dbReq(p.getAllKeys()),dbReq(p.getAll()),dbReq(d.get(old?KEY:OLD_KEY))]);
  if(!old)hasOld=!!got[3];
  if(!got[0])return;
  var refs=refsIn(got[0]),other=refsIn(got[3]||""),drop=[],s=JSON.parse(got[0]);
  if(!Array.isArray(s)||s.length!==13)return;
  got[1].forEach(function(k,i){if(refs[k]){if(!PHOTOS[k])addPhoto(got[2][i],k);savedPhotos[k]=1}else if(!other[k]&&!old)drop.push(k)});
  s.forEach(function(sl){ /* a photo the browser lost goes back to an empty frame */
   sl.bg.preset=bgKey(sl.bg.preset,sl);
   if(sl.bg.src&&!ph(sl.bg.src))sl.bg.src=null;
   sl.elements=sl.elements.filter(function(e){
    var n=+String(e.id).slice(1);if(n>=uid)uid=n+1;
    if(e.src&&!ph(e.src))e.src=null;if(e.orig&&!ph(e.orig)){e.orig=null;e.src=null}
    return e.type!=="cutout"||e.src})});
  if(s[0].v!==COVER_V){
   var old=s[0],nc=makeCover(),was=old.elements.filter(function(e){return e.frame==="real"&&e.src})[0];
   if(was){var h=nc.elements.filter(function(e){return e.frame==="real"})[0];["src","fit","zoom","panX","panY","caption"].forEach(function(k){if(was[k]!=null)h[k]=was[k]})}
   nc.bg.src=old.bg.src;s[0]=nc;
  }
  for(var mi=1;mi<13;mi++)if(s[mi].v>=2&&s[mi].v<MONTH_V){var from=s[mi].v;if(from===2)freshenV2(s[mi]);if(from<4)freshenV3(s[mi]);if(from<5)dropNotes(s[mi]);if(from<6)freshenBg(s[mi]);if(from<7){freshenV6(s[mi]);dressMetal(s[mi])}s[mi].v=MONTH_V;s[mi].was=from}else if(s[mi].v!==MONTH_V){
   var o=s[mi],nm=pourInto(makeMonth(o.month),o);nm.showCal=o.showCal;
   if(!o.bg.src)nm.bg={preset:MONTH_BG[o.month],src:null};
   o.elements.forEach(function(e){if(e.type==="cutout")nm.elements.push(e)});s[mi]=nm;
  }
  s.forEach(onePolaroid);s.forEach(dropStrips);
  swapJanFeb(s);
  s.forEach(function(sl){if(sl.was)addToHerPages(sl)});
  /* starters change over time: a saved month nobody touched becomes the current one, everything else stays */
  var OLDBG=["dusk","deer","burgundy","field","stars","gingham","rain","field","speckblue","ruststars","knit","firlights"];
  s.forEach(function(sl,i){if(!sl.was)return;var from=sl.was;delete sl.was;if(sl.kind!=="month")return;
   var m=sl.month,bg=from===8&&m===2?"tapestry":OLDBG[m];
   if(sl.bg.preset===bg&&untouched(sl,makeMonth(m,null,from===8?8:7)))s[i]=makeMonth(m)});
  if(old)return s;
  if(draftOff)return; /* too late, someone is already editing */
  slides=s;lastSaved=got[0];
  if(drop.length){var st=DB.transaction("photos","readwrite").objectStore("photos");drop.forEach(function(k){st.delete(k)})}
 }catch(e){if(!old)DB=null}
}
function bringBackOld(){
 confirmModal("Bring back your old version?","Your 13 slides from before the update replace what is here now. Undo takes you back.",async function(){
  var s=await loadDraft(true);if(!s){toast("Couldn't open the old version");return}
  pushHistory();slides=s;cur=0;selId=null;hasOld=false;renderAll();toast("Your old version is back");
  try{DB.transaction("draft","readwrite").objectStore("draft").put(snapshot(),KEY).onsuccess=function(){DB.transaction("draft","readwrite").objectStore("draft").delete(OLD_KEY)}}catch(e){}
 });
}
function setStatus(t){$("#saveStatus").textContent=t}
function saveDraft(){
 clearTimeout(saveT);saveT=null;
 if(!DB){setStatus("● ready");return}
 var json=snapshot();if(json===lastSaved){setStatus("● saved on this device");return}
 try{
  var tx=DB.transaction(["draft","photos"],"readwrite"),fresh=Object.keys(refsIn(json)).filter(function(k){return !savedPhotos[k]&&PHOTOS[k]});
  fresh.forEach(function(k){tx.objectStore("photos").put(PHOTOS[k].blob,k)});
  tx.objectStore("draft").put(json,KEY);
  tx.oncomplete=function(){fresh.forEach(function(k){savedPhotos[k]=1});lastSaved=json;setStatus("● saved on this device")};
  tx.onerror=tx.onabort=function(){setStatus("● not saved, storage is full")};
 }catch(e){setStatus("● ready")}
}
function markSaved(){setStatus("● saving…");clearTimeout(saveT);saveT=setTimeout(saveDraft,600)}
addEventListener("pagehide",function(){if(saveT)saveDraft()});
document.addEventListener("visibilitychange",function(){if(document.hidden&&saveT)saveDraft()});
function renderAll(){renderStage();renderLeft();renderRight();syncUndo();markSaved()}
/* ================= STAGE INTERACTIONS ================= */
function attachStageHandlers(){
 var stage=$("#stage");
 stage.querySelectorAll(".el").forEach(function(node){
  node.addEventListener("pointerdown",function(ev){startDrag(ev,node.getAttribute("data-id"))});
 });
 var el=selEl();
 if(el){
  var rz=document.createElement("div");rz.className="handle resize";rz.setAttribute("aria-label","Resize");
  positionHandle(rz,el,1,1);stage.appendChild(rz);
  rz.addEventListener("pointerdown",function(ev){startResize(ev,el)});
  var ro=document.createElement("div");ro.className="handle rotate";ro.textContent="⟳";ro.setAttribute("aria-label","Rotate");
  positionHandle(ro,el,0.5,0,-34);stage.appendChild(ro);
  ro.addEventListener("pointerdown",function(ev){startRotate(ev,el)});
 }
 stage.onpointerdown=function(ev){if(ev.target===stage){selId=null;renderAll()}};
}
function rotatedPoint(el,fx,fy){
 var cx=el.x+el.w/2,cy=el.y+el.h/2,a=(el.rot||0)*Math.PI/180;
 var dx=(fx-0.5)*el.w,dy=(fy-0.5)*el.h;
 return{x:cx+dx*Math.cos(a)-dy*Math.sin(a),y:cy+dx*Math.sin(a)+dy*Math.cos(a)};
}
function positionHandle(h,el,fx,fy,dyOff){
 var p=rotatedPoint(el,fx,fy);
 h.style.left=(p.x*stageScale-13)+"px";
 h.style.top=((p.y+(dyOff||0))*stageScale-13)+"px";
}
function stagePoint(ev){
 var r=$("#stage").getBoundingClientRect();
 return{x:(ev.clientX-r.left)/stageScale,y:(ev.clientY-r.top)/stageScale};
}
var dragState=null,lastTap={};
function startDrag(ev,eid){
 ev.preventDefault();
 var el=slide().elements.filter(function(e){return e.id===eid})[0];if(!el)return;
 var wasSel=selId===eid;
 selId=eid;
 var p=stagePoint(ev);
 dragState={mode:"move",el:el,sx:p.x,sy:p.y,ox:el.x,oy:el.y,moved:false,hist:false,wasSel:wasSel,t0:Date.now()};
 bindWindowDrag();
 renderStage();renderLeft();renderRight();
}
function startResize(ev,el){
 ev.preventDefault();ev.stopPropagation();
 var p=stagePoint(ev);
 dragState={mode:"resize",el:el,sx:p.x,sy:p.y,ow:el.w,oh:el.h,moved:false,hist:false};
 bindWindowDrag();
}
function startRotate(ev,el){
 ev.preventDefault();ev.stopPropagation();
 dragState={mode:"rotate",el:el,cx:el.x+el.w/2,cy:el.y+el.h/2,moved:false,hist:false};
 bindWindowDrag();
}
function bindWindowDrag(){
 window.addEventListener("pointermove",onDragMove);
 window.addEventListener("pointerup",onDragUp);window.addEventListener("pointercancel",onDragUp);
}
function onDragMove(ev){
 if(!dragState)return;
 var d=dragState,p=stagePoint(ev);
 if(!d.hist&&(Math.abs(p.x-d.sx)>3||Math.abs(p.y-d.sy)>3||d.mode==="rotate")){pushHistory();d.hist=true}
 if(d.mode==="move"){
  d.el.x=d.ox+(p.x-d.sx);d.el.y=d.oy+(p.y-d.sy);
  if(Math.abs(p.x-d.sx)+Math.abs(p.y-d.sy)>6)d.moved=true;
 }else if(d.mode==="resize"){
  var a=-(d.el.rot||0)*Math.PI/180,dx=p.x-d.sx,dy=p.y-d.sy;
  var lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);
  if(d.el.type==="polaroid"&&FRAMES[d.el.frame]){ /* framed photos keep their shape */
   var gr=Math.max((d.ow+lx)/d.ow,(d.oh+ly)/d.oh,60/d.ow);d.el.w=d.ow*gr;d.el.h=d.oh*gr;
  }else{d.el.w=Math.max(50,d.ow+lx);d.el.h=Math.max(50,d.oh+ly)}
  d.moved=true;
 }else if(d.mode==="rotate"){
  var ang=Math.atan2(p.y-d.cy,p.x-d.cx)*180/Math.PI+90;
  if(Math.abs(ang)<4)ang=0;if(Math.abs(Math.abs(ang)-45)<3)ang=45*Math.sign(ang);
  d.el.rot=Math.round(ang);d.moved=true;
 }
 if(!d.raf)d.raf=requestAnimationFrame(function(){d.raf=0;if(dragState===d)paintDrag(d)});
}
/* while a finger is down only the moving piece is redrawn */
function paintDrag(d){
 var stage=$("#stage"),el=d.el,node=stage.querySelector('.el[data-id="'+el.id+'"]');
 if(!node)return;
 if(d.mode==="resize"){var t=document.createElement("div");t.innerHTML=elHTML(el,stageScale,true,slide().elements.indexOf(el));node.innerHTML=t.firstChild.innerHTML}
 node.style.left=(el.x*stageScale)+"px";node.style.top=(el.y*stageScale)+"px";
 node.style.width=(el.w*stageScale)+"px";node.style.height=(el.h*stageScale)+"px";
 node.style.transform="rotate("+(el.rot||0)+"deg)";
 var rz=stage.querySelector(".handle.resize"),ro=stage.querySelector(".handle.rotate");
 if(rz)positionHandle(rz,el,1,1);if(ro)positionHandle(ro,el,0.5,0,-34);
}
function onDragUp(){
 window.removeEventListener("pointermove",onDragMove);window.removeEventListener("pointerup",onDragUp);window.removeEventListener("pointercancel",onDragUp);
 var d=dragState;dragState=null;
 if(!d)return;
 if(!d.moved&&d.mode==="move"){
  var el=d.el;
  if(el.type==="polaroid"&&!el.src){pickFiles(false,function(s){pushHistory();el.src=s[0];renderAll();toast("Photo added")});return}
  if(el.type==="stamp"&&!el.orig){pickFiles(false,function(s){pushHistory();setStampPhoto(el,s[0]).then(function(){renderAll();toast("Stamp photo added ▦ halftone and all")})});return}
  var twice=lastTap.id===el.id&&Date.now()-lastTap.t<450;
  lastTap=twice?{}:{id:el.id,t:Date.now()};
  if(twice&&(el.type==="text"||el.type==="notepaper")){renderAll();editTextInline(el);return}
  if(twice&&(el.type==="stamp"||el.type==="polaroid")){renderAll();rightOp("replace");return}
 }
 renderAll();
}
function editTextInline(el){
 closeSheets();
 var stage=$("#stage");
 var old=stage.querySelector(".inline-edit");if(old)old.remove();
 var ta=document.createElement("textarea");ta.className="inline-edit";ta.value=el.text;
 var ix=el.type==="notepaper"?el.x+el.w*0.15:el.x, iy=el.type==="notepaper"?el.y+el.h*0.12:el.y,
     iw=el.type==="notepaper"?el.w*0.68:el.w, ih=el.type==="notepaper"?el.h*0.8:el.h;
 ta.style.cssText="position:absolute;left:"+(ix*stageScale)+"px;top:"+(iy*stageScale)+"px;width:"+(iw*stageScale)+"px;height:"+Math.max(70,ih*stageScale)+"px;transform:rotate("+(el.rot||0)+"deg);font-family:"+fontCss(el.font)+";font-size:"+(el.size*stageScale)+"px;line-height:"+el.lh+";color:"+el.color+";text-align:"+el.align+";background:rgba(251,249,244,.94);border:2.5px solid #1c1a17;border-radius:12px;padding:8px;z-index:1000;resize:none";
 stage.appendChild(ta);ta.focus();ta.select();
 var done=false;
 function finish(){if(done)return;done=true;pushHistory();el.text=ta.value.trim()||el.text;if(el.type==="text"&&el.bgc&&el.h<60){el.text=el.text.replace(/\s*\n\s*/g," ");var nw=stripWidth(el);el.x+=(el.w-nw)/2;el.w=nw}else if(el.type==="text"&&!el.bgc)el.h=Math.max(el.h,Math.ceil(ta.value.split("\n").length*el.size*el.lh*1.1));ta.remove();renderAll()}
 ta.addEventListener("blur",finish);
 ta.addEventListener("keydown",function(e){if(e.key==="Escape")ta.blur()});
}
/* ================= STAMP EFFECT ================= */
/* Halftone duotone baked into a processed copy at import, so the slide,
   thumbnails and exports match exactly. Original kept for re-rendering. */
function hexRgb(hex){var n=parseInt(hex.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
function processStamp(el){
 return new Promise(function(resolve){
  if(!el.orig){resolve();return}
  var img=new Image();
  img.onload=function(){
   try{
    var TW=720,scale=Math.min(1,TW/img.naturalWidth);
    var w=Math.max(2,Math.round(img.naturalWidth*scale)),h=Math.max(2,Math.round(img.naturalHeight*scale));
    var srcC=document.createElement("canvas");srcC.width=w;srcC.height=h;
    var sctx=srcC.getContext("2d");sctx.drawImage(img,0,0,w,h);
    var px=sctx.getImageData(0,0,w,h).data;
    function lum(x,y){
     x=Math.max(0,Math.min(w-1,Math.round(x)));y=Math.max(0,Math.min(h-1,Math.round(y)));
     var i=(y*w+x)*4;return (0.299*px[i]+0.587*px[i+1]+0.114*px[i+2])/255;
    }
    var out=document.createElement("canvas");out.width=w;out.height=h;
    var ctx=out.getContext("2d");
    ctx.fillStyle="#f4efe0";ctx.fillRect(0,0,w,h);
    var ink=hexRgb(el.ink||"#2e5e42");
    ctx.fillStyle="rgb("+ink[0]+","+ink[1]+","+ink[2]+")";
    var cell=Math.max(3,(el.dots||7)*(w/TW)),ang=15*Math.PI/180,cos=Math.cos(ang),sin=Math.sin(ang);
    var diag=Math.sqrt(w*w+h*h);
    for(var gy=-diag/2;gy<diag/2;gy+=cell){
     for(var gx=-diag/2;gx<diag/2;gx+=cell){
      var x=w/2+gx*cos-gy*sin,y=h/2+gx*sin+gy*cos;
      if(x<-cell||y<-cell||x>w+cell||y>h+cell)continue;
      var l=(lum(x,y)+lum(x-cell/3,y)+lum(x+cell/3,y)+lum(x,y-cell/3)+lum(x,y+cell/3))/5;
      l=Math.max(0,Math.min(1,(l-0.06)*1.14)); /* slight contrast + fade */
      var dark=1-l,r=cell*0.58*Math.sqrt(dark);
      if(r<0.4)continue;
      ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
     }
    }
    out.toBlob(function(bl){el.src=bl?addPhoto(bl):el.orig;resolve()},"image/jpeg",0.9);
   }catch(e){el.src=el.orig;resolve()}
  };
  img.onerror=function(){el.src=el.orig;resolve()};
  img.src=ph(el.orig);
 });
}
function setStampPhoto(el,src){el.orig=src;return processStamp(el)}
var _stampTimer=null;
function scheduleStamp(el){
 clearTimeout(_stampTimer);
 _stampTimer=setTimeout(function(){processStamp(el).then(function(){renderStage();renderThumbs()})},160);
}
/* ================= FILES & CUTOUT ================= */
var fileCb=null;
function pickFiles(multiple,cb){
 var inp=$("#fileInput");inp.multiple=!!multiple;inp.value="";fileCb=cb;inp.click();
}
$("#fileInput").addEventListener("change",function(){
 var files=Array.prototype.slice.call(this.files||[]);if(!files.length||!fileCb)return;
 var cb=fileCb;fileCb=null;
 toast("Adding your photo…");
 Promise.all(files.map(downscaleFile)).then(function(srcs){srcs=srcs.filter(Boolean);if(!srcs.length)throw 0;cb(srcs)}).catch(function(){toast("That photo would not open — try another one")});
});
function downscaleFile(file){
 return new Promise(function(resolve){
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){
   var max=1200,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   var c=document.createElement("canvas");
   c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
   c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   URL.revokeObjectURL(url);
   c.toBlob(function(bl){resolve(bl?addPhoto(bl):null)},file.type==="image/png"?"image/png":"image/jpeg",0.88);
  };
  img.onerror=function(){URL.revokeObjectURL(url);resolve(null)};
  img.src=url;
 });
}
/* automatic background removal: flood fill from the edges against the
   corner colours, with a soft feather. Works best on plainer backgrounds;
   if it cannot find a clean edge it keeps the original photo. */
function makeCutout(src){
 showProgress("Cutting out your photo…","Removing the background, right here on your device.");
 setTimeout(function(){
  var img=new Image();
  img.onload=function(){
   try{
    var max=900,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    var w=Math.round(img.naturalWidth*scale),h=Math.round(img.naturalHeight*scale);
    var c=document.createElement("canvas");c.width=w;c.height=h;
    var ctx=c.getContext("2d");ctx.drawImage(img,0,0,w,h);
    var data=ctx.getImageData(0,0,w,h),px=data.data;
    function pix(x,y){var i=(y*w+x)*4;return[px[i],px[i+1],px[i+2]]}
    var corners=[pix(2,2),pix(w-3,2),pix(2,h-3),pix(w-3,h-3)];
    function distToBg(x,y){var p=pix(x,y),best=1e9;corners.forEach(function(q){var d=(p[0]-q[0])*(p[0]-q[0])+(p[1]-q[1])*(p[1]-q[1])+(p[2]-q[2])*(p[2]-q[2]);if(d<best)best=d});return Math.sqrt(best)}
    var tol=52,seen=new Uint8Array(w*h),stack=[];
    for(var x=0;x<w;x++){stack.push(x,0);stack.push(x,h-1)}
    for(var y=0;y<h;y++){stack.push(0,y);stack.push(w-1,y)}
    var removed=0;
    while(stack.length){
     var cy=stack.pop(),cx=stack.pop(),idx=cy*w+cx;
     if(cx<0||cy<0||cx>=w||cy>=h||seen[idx])continue;
     seen[idx]=1;
     if(distToBg(cx,cy)>tol)continue;
     removed++;
     stack.push(cx+1,cy);stack.push(cx-1,cy);stack.push(cx,cy+1);stack.push(cx,cy-1);
    }
    var frac=removed/(w*h);
    if(frac<0.04||frac>0.92)throw new Error("no clean edge");
    for(var i=0;i<w*h;i++){
     if(seen[i]&&distToBg(i%w,Math.floor(i/w))<=tol)px[i*4+3]=0;
    }
    /* feather: soften alpha next to removed pixels */
    var alpha=new Uint8ClampedArray(w*h);
    for(var j=0;j<w*h;j++)alpha[j]=px[j*4+3];
    for(var yy=1;yy<h-1;yy++)for(var xx=1;xx<w-1;xx++){
     var k=yy*w+xx;if(alpha[k]===0)continue;
     var near=(alpha[k-1]===0||alpha[k+1]===0||alpha[k-w]===0||alpha[k+w]===0);
     if(near)px[k*4+3]=150;
    }
    ctx.putImageData(data,0,0);
    c.toBlob(function(bl){
     hideModal();
     pushHistory();
     var el={id:id(),type:"cutout",x:290,y:430,w:500,h:500*(h/w),rot:-2,src:bl?addPhoto(bl):src,opacity:1};
     slide().elements.push(el);selId=el.id;renderAll();
     toast("Cutout done, drag it wherever");
    },"image/png");
   }catch(e){
    hideModal();
    pushHistory();
    var el2={id:id(),type:"cutout",x:290,y:430,w:500,h:Math.round(500*img.naturalHeight/img.naturalWidth),rot:-2,src:src,opacity:1};
    slide().elements.push(el2);selId=el2.id;renderAll();
    toast("Could not find a clean edge, so I kept your photo as-is ♡",4200);
   }
  };
  img.onerror=function(){hideModal();toast("That photo would not open — try another one")};
  img.src=ph(src);
 },60);
}
/* ================= MODAL / SHEETS ================= */
function confirmModal(title,body,onOk){
 var box=$("#modalBox");
 box.innerHTML="<h2>"+esc(title)+"</h2><p>"+esc(body)+"</p><div class='row'><button class='m-cancel'>Keep editing</button><button class='m-ok'>Yes, do it</button></div>";
 $("#modalBg").classList.add("on");
 box.querySelector(".m-cancel").onclick=hideModal;
 box.querySelector(".m-ok").onclick=function(){hideModal();onOk()};
}
function showProgress(title,body){
 var box=$("#modalBox");
 box.innerHTML='<div style="font-size:44px;margin-bottom:10px">✿</div><h2>'+esc(title)+"</h2><p>"+esc(body)+"</p>";
 $("#modalBg").classList.add("on");
}
function hideModal(){$("#modalBg").classList.remove("on")}
$("#modalBg").addEventListener("click",function(e){if(e.target===this)hideModal()});
function openSheet(which){
 if(window.innerWidth>900)return;
 closeSheets();
 document.documentElement.style.setProperty("--dock",(window.innerHeight-$("#mobileTabs").getBoundingClientRect().top)+"px");
 var panel=which==="edit"?$("#rightPanel"):$("#leftPanel");
 panel.classList.add("open");
 document.querySelectorAll("#mobileTabs button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-tab")===which)});
 if(which==="stickers"||which==="text"){
  var heads=panel.querySelectorAll("h3");
  heads.forEach(function(h){if(h.textContent.toLowerCase().indexOf(which==="stickers"?"sticker":"add to")>=0)h.scrollIntoView()});
 }
}
function closeSheets(){
 $("#leftPanel").classList.remove("open");$("#rightPanel").classList.remove("open");
 document.querySelectorAll("#mobileTabs button").forEach(function(b){b.classList.remove("on")});
}
document.querySelectorAll("#mobileTabs button").forEach(function(b){
 b.onclick=function(){
  var tab=b.getAttribute("data-tab");
  var panel=tab==="edit"?$("#rightPanel"):$("#leftPanel");
  if(panel.classList.contains("open")&&b.classList.contains("on"))closeSheets();
  else{if(tab==="text"){leftAction("text");return}openSheet(tab)}
 };
});
/* ================= CANVAS EXPORT ================= */
var imgCache={};
function loadImg(src){
 if(!src)return Promise.resolve(null);
 if(imgCache[src])return imgCache[src];
 function plain(u){return new Promise(function(res){var i=new Image();i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=u})}
 /* the page's own files come through fetch, so the export canvas is always allowed to read them back */
 imgCache[src]=src.indexOf("assets/")===0
  ?fetch(src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return plain(URL.createObjectURL(b))}).catch(function(){return plain(src)})
  :plain(src);
 return imgCache[src];
}
/* one line of text placed where the browser puts it on the slide */
function putLine(ctx,t,x,top,lineH){
 ctx.textBaseline="alphabetic";
 var m=ctx.measureText(t||"x"),a=m.fontBoundingBoxAscent,d=m.fontBoundingBoxDescent;
 ctx.fillText(t,x,top+((lineH||a+d)-(a+d))/2+a);return lineH||a+d;
}
function rr(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawCover(ctx,img,x,y,w,h,fit,zoom,panX,panY){
 var q=placePhoto(img.naturalWidth/img.naturalHeight,w,h,{fit:fit,zoom:zoom,panX:panX,panY:panY});
 ctx.drawImage(img,x+q.x,y+q.y,q.w,q.h);
}
async function drawSticker(ctx,el){
 var src=stickerSrc(el);
 if(!src)return;
 var im=await loadImg(src);
 if(im)withShadow(ctx,el,function(){if(el.fill)ctx.drawImage(im,el.x,el.y,el.w,el.h);else drawCover(ctx,im,el.x,el.y,el.w,el.h,"fit",1)});
}
function wrapText(ctx,text,maxW){
 var out=[];
 text.split("\n").forEach(function(para){
  var words=[];
  para.split(/\s+/).filter(Boolean).forEach(function(w){ /* a word wider than the box breaks, like on screen */
   while(w.length>1&&ctx.measureText(w).width>maxW){var n=w.length-1;while(n>1&&ctx.measureText(w.slice(0,n)).width>maxW)n--;words.push(w.slice(0,n));w=w.slice(n)}
   words.push(w)});
  if(!words.length){out.push("");return}
  var line=words[0];
  for(var i=1;i<words.length;i++){
   if(ctx.measureText(line+" "+words[i]).width>maxW){out.push(line);line=words[i]}
   else line+=" "+words[i];
  }
  out.push(line);
 });
 return out;
}
function drawTextEl(ctx,el,sheet){
 ctx.save();
 ctx.globalAlpha=el.opacity==null?1:el.opacity;
 ctx.fillStyle=el.color;
 if(!el.flat){ctx.shadowColor="rgba(0,0,0,.28)";ctx.shadowBlur=12;ctx.shadowOffsetY=2}
 ctx.font=(el.italic?"italic ":"")+(el.bold?"800 ":(el.wt||500)+" ")+el.size+"px "+fontCss(el.font);
 try{ctx.letterSpacing=(el.ls||0)+"px"}catch(e){}
 var px=el.bgc?(el.padX||4):0,bx=el.x+px,by=el.y+(el.bgc?el.padY||0:0),bw=el.w-px-(el.bgc?4:0);
 if(el.bgc){ctx.save();withShadow(ctx,el,function(){ctx.fillStyle=el.bgc;ctx.fillRect(el.x,el.y,el.w,el.h)});ctx.restore();ctx.beginPath();ctx.rect(el.x,el.y,el.w,el.h);ctx.clip();if(sheet){ctx.save();ctx.shadowColor="transparent";drawCover(ctx,sheet,el.x,el.y,el.w,el.h,"fill",1);ctx.restore()}}
 var lines=wrapText(ctx,el.text,bw),lh=el.size*el.lh;
 lines.forEach(function(line,i){
  var tw=ctx.measureText(line).width,x=bx;
  if(el.align==="center")x=bx+(bw-tw)/2;
  else if(el.align==="right")x=bx+bw-tw;
  putLine(ctx,line,x,by+i*lh,lh);
 });
 ctx.restore();
}
function drawCalendar(ctx,el){
 var d=calData(el.month),rows=Math.ceil((d.startDay+d.days)/7),u=el.w,X=el.x,Y=el.y,cw=u/7,hh=u*.172,i,F="'Plus Jakarta Sans',sans-serif";
 ctx.save();
 ctx.save();ctx.shadowColor="rgba(0,0,0,.26)";ctx.shadowBlur=u*.07;ctx.shadowOffsetY=u*.02;ctx.fillStyle="#fdfdfc";rr(ctx,X,Y,u,el.h,u*.03);ctx.fill();ctx.restore();
 ctx.save();rr(ctx,X,Y,u,el.h,u*.03);ctx.clip();ctx.fillStyle="#f5f5f4";ctx.fillRect(X,Y,u,hh);ctx.fillStyle="#bdbdbb";ctx.fillRect(X,Y+hh-u*.0025,u,u*.0025);ctx.restore();
 ctx.fillStyle="#141413";ctx.textAlign="left";ctx.font="800 "+(u*.076)+"px "+F;try{ctx.letterSpacing=(-u*.00076)+"px"}catch(e){}
 putLine(ctx,MONTHS[el.month],X+u*.048,Y+u*.028,u*.076);try{ctx.letterSpacing="0px"}catch(e){}
 ctx.textAlign="center";ctx.font="700 "+(u*.026)+"px "+F;
 "MTWTFSS".split("").forEach(function(c,k){ctx.fillStyle=k>4?"#8d8d8b":"#141413";putLine(ctx,c,X+cw*(k+.5),Y+u*.132,u*.0312)});
 var rh=(el.h-hh)/rows;ctx.font="700 "+(u*.05)+"px "+F;
 for(i=0;i<rows;i++){
  var ry=Y+hh+rh*i,b=i?Math.max(.5,u*.0017):0;if(i){ctx.fillStyle="#e2e2e0";ctx.fillRect(X,ry,u,b)}
  for(var c=0;c<7;c++){var dn=i*7+c-d.startDay+1;if(dn<1||dn>d.days)continue;ctx.fillStyle=c>4?"#8d8d8b":"#141413";putLine(ctx,String(dn),X+cw*(c+.5),ry+b+u*(rows>5?.026:.034),u*.06)}
 }
 ctx.restore();
}
async function drawNotePaper(ctx,el){
 var im=await loadImg(noteSrc(el));
 ctx.save();
 if(el.paper){
  var sh=await loadImg(PAPERS[el.paper].img),top=await loadImg("assets/notetop.webp"),q=[el.x+SHEET.l*el.w,el.y+SHEET.t*el.h,SHEET.w*el.w,SHEET.h*el.h];
  withShadow(ctx,el,function(){ctx.fillStyle="#efeae0";ctx.fillRect(q[0],q[1],q[2],q[3])});
  if(sh){ctx.save();ctx.beginPath();ctx.rect(q[0],q[1],q[2],q[3]);ctx.clip();drawCover(ctx,sh,q[0],q[1],q[2],q[3],"fill",1);ctx.restore()}
  if(top)ctx.drawImage(top,el.x,el.y,el.w,el.h);
 }else if(im)withShadow(ctx,el,function(){drawCover(ctx,im,el.x,el.y,el.w,el.h,"fit",1)});
 ctx.globalAlpha=el.opacity==null?1:el.opacity;
 ctx.fillStyle=el.color;
 ctx.font=(el.italic?"italic ":"")+(el.bold?"800 ":(el.wt||500)+" ")+el.size+"px "+fontCss(el.font);
 try{ctx.letterSpacing=(el.ls||0)+"px"}catch(e){}
 ctx.textAlign="left";
 var tx=el.x+el.w*0.15,ty=el.y+el.h*0.12,tw=el.w*0.68;
 var lines=wrapText(ctx,el.text,tw),lh=el.size*el.lh;
 lines.forEach(function(line,i){
  var w=ctx.measureText(line).width,x=tx;
  if(el.align==="center")x=tx+(tw-w)/2;
  else if(el.align==="right")x=tx+tw-w;
  putLine(ctx,line,x,ty+i*lh,lh);
 });
 ctx.restore();
}
function drawBadge(ctx,el){
 var fs=62;ctx.save();
 ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=34;ctx.shadowOffsetY=12;
 ctx.fillStyle="#a31621";ctx.beginPath();ctx.ellipse(el.x+el.w/2,el.y+el.h/2,el.w/2,el.h/2,0,0,7);ctx.fill();
 ctx.shadowColor="transparent";
 ctx.strokeStyle="#fff3d6";ctx.lineWidth=fs*0.09;ctx.setLineDash([12,9]);
 ctx.beginPath();ctx.ellipse(el.x+el.w/2,el.y+el.h/2,el.w/2-10,el.h/2-10,0,0,7);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle="#fff3d6";ctx.textAlign="center";ctx.textBaseline="middle";
 ctx.font="italic 500 "+(fs*0.55)+"px 'Playfair Display',serif";
 ctx.fillText("from my",el.x+el.w/2,el.y+el.h*0.3);
 /* little camera */
 var cx=el.x+el.w/2,cy=el.y+el.h*0.52;
 ctx.fillStyle="#fff3d6";rr(ctx,cx-42,cy-26,84,56,10);ctx.fill();rr(ctx,cx-17,cy-38,34,14,5);ctx.fill();
 ctx.fillStyle="#a31621";ctx.beginPath();ctx.arc(cx,cy+2,19,0,7);ctx.fill();
 ctx.fillStyle="#fff3d6";ctx.beginPath();ctx.arc(cx,cy+2,11,0,7);ctx.fill();
 ctx.font="700 "+(fs*0.52)+"px 'Playfair Display',serif";
 ctx.fillText("CAMERA ROLL",el.x+el.w/2,el.y+el.h*0.78);
 ctx.restore();
}
function renderSlideCanvas(sl){
 return (async function(){
  var c=document.createElement("canvas");c.width=W;c.height=H;
  var ctx=c.getContext("2d");
  var bgImg=await loadImg(ph(sl.bg.src)||BGS[sl.bg.preset].img);
  if(bgImg)drawCover(ctx,bgImg,0,0,W,H,"fill",1);
  for(var i=0;i<sl.elements.length;i++){
   var el=sl.elements[i];
   if(el.type==="calendar"&&!sl.showCal)continue;
   ctx.save();
   ctx.translate(el.x+el.w/2,el.y+el.h/2);ctx.rotate((el.rot||0)*Math.PI/180);ctx.translate(-el.x-el.w/2,-el.y-el.h/2);
   ctx.globalAlpha=el.opacity==null?1:el.opacity;
   if(el.type==="polaroid"&&FRAMES[el.frame]){
    var fr=FRAMES[el.frame],wx=el.x+fr.l*el.w,wy=el.y+fr.t*el.h,ww=fr.w*el.w,wh=fr.h*el.h;
    var fsh=await loadImg(fr.img);withShadow(ctx,el,function(){ctx.fillStyle="#e9e6e0";if(el.frame==="lace"){ctx.fillRect(wx-4,wy-4,ww+8,wh+8)}else if(el.frame==="metal"){ctx.drawImage(fsh,el.x,el.y,el.w,el.h)}else ctx.fillRect(el.x+el.w*.012,el.y+el.h*.012,el.w*.976,el.h*.976)});
    ctx.save();ctx.beginPath();ctx.rect(wx,wy,ww,wh);ctx.clip();
    if(el.src){var pim=await loadImg(ph(el.src));ctx.fillStyle="#dededc";ctx.fillRect(wx,wy,ww,wh);
     if(pim)drawCover(ctx,pim,wx,wy,ww,wh,el.fit,el.zoom,el.panX,el.panY)}
    else{ctx.fillStyle=EMPTY;ctx.fillRect(wx,wy,ww,wh);
     ctx.fillStyle="rgba(40,40,38,.45)";ctx.font=Math.min(52,el.w*.14)+"px 'Plus Jakarta Sans',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
     ctx.fillText("✿",wx+ww/2,wy+wh/2)}
    if(el.confetti){var cc3=["#ff2e93","#f5c542","#2e6f5e","#7c3aed","#ff8a3d","#3a8fb7"];
     [[7,9],[19,5],[89,11],[95,30],[5,38],[93,58],[9,74],[87,86],[23,93],[67,95],[50,4],[37,96]].forEach(function(d,j){
      ctx.fillStyle=cc3[j%6];ctx.beginPath();ctx.arc(wx+ww*d[0]/100,wy+wh*d[1]/100,7.5,0,7);ctx.fill()});}
    ctx.restore();
    var fim=await loadImg(fr.img);
    if(fim){ctx.save();if(el.frame==="lace"){ctx.shadowColor="rgba(24,20,8,.4)";ctx.shadowBlur=12;ctx.shadowOffsetX=3;ctx.shadowOffsetY=6}ctx.drawImage(fim,el.x,el.y,el.w,el.h);ctx.restore()}
    if(el.caption){ctx.fillStyle="#3a1f33";ctx.font="600 "+(el.h*0.088)+"px Caveat,cursive";ctx.textAlign="center";
     putLine(ctx,el.caption,el.x+el.w/2,el.y+el.h*(el.frame==="lace"?.89:.9)-el.h*.044,el.h*.088)}
   }
   else if(el.type==="polaroid"){
    var bx=polBox(el),capH=bx.c,bd=bx.b,torn=el.frame==="torn",tp=torn&&new Path2D(tornPath(el.w,el.h));
    var body=function(){ctx.fillStyle=torn?"#f4f3f0":"#f7f7f8";if(torn){ctx.translate(el.x,el.y);ctx.fill(tp)}else{rr(ctx,el.x,el.y,el.w,el.h,el.radius);ctx.fill()}};
    if(el.shadow)withShadow(ctx,el,body);else{ctx.save();body();ctx.restore()}
    ctx.save();rr(ctx,el.x+bd,el.y+bd,el.w-bd*2,el.h-bd-capH,Math.max(0,(el.radius||0)-4));ctx.clip();
    if(el.src){var im=await loadImg(ph(el.src));ctx.fillStyle="#dededc";ctx.fillRect(el.x+bd,el.y+bd,el.w-bd*2,el.h-bd-capH);if(im)drawCover(ctx,im,el.x+bd,el.y+bd,el.w-bd*2,el.h-bd-capH,el.fit,el.zoom,el.panX,el.panY)}
    else{ctx.fillStyle=EMPTY;ctx.fillRect(el.x+bd,el.y+bd,el.w-bd*2,el.h-bd-capH);
     ctx.fillStyle="rgba(40,40,38,.45)";ctx.font=Math.min(44,el.w*.14)+"px 'Plus Jakarta Sans',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("✿",el.x+el.w/2,el.y+(el.h-capH)/2)}
    if(el.confetti){var cc=["#ff2e93","#f5c542","#2e6f5e","#7c3aed","#ff8a3d","#3a8fb7"];
     [[8,10],[20,6],[88,12],[94,30],[6,38],[92,58],[10,72],[86,84],[24,92],[68,94],[50,5],[38,95]].forEach(function(d,i){
      ctx.fillStyle=cc[i%6];ctx.beginPath();
      ctx.arc(el.x+bd+(el.w-bd*2)*d[0]/100,el.y+bd+(el.h-bd-capH)*d[1]/100,7.5,0,7);ctx.fill()});}
    ctx.restore();
    if(el.caption){ctx.fillStyle="#3a1f33";ctx.font="600 "+(capH*0.6)+"px Caveat,cursive";ctx.textAlign="center";putLine(ctx,el.caption,el.x+el.w/2,el.y+el.h-capH*.74,capH*.6)}
   }
   else if(el.type==="stamp"){
    ctx.save();ctx.translate(el.x,el.y);
    withShadow(ctx,el,function(){ctx.fillStyle="#fffdf4";ctx.fill(new Path2D(stampPath(el.w,el.h)))});
    ctx.shadowColor="transparent";
    var bx=el.w*0.09,by=el.h*0.065,bw=el.w*0.82,bh=el.h*0.87,ink2=el.ink||"#2e5e42";
    ctx.save();ctx.beginPath();ctx.rect(bx,by,bw,bh);ctx.clip();
    var sIm=stampSrc(el)?await loadImg(stampSrc(el)):null;
    if(sIm){
     ctx.fillStyle="#dededc";ctx.fillRect(bx,by,bw,bh);
     drawCover(ctx,sIm,bx,by,bw,bh,"fill",el.zoom,el.panX,el.panY);
    }else{
     ctx.fillStyle=EMPTY;ctx.fillRect(bx,by,bw,bh);
    }
    ctx.restore();ctx.restore();
   }
   else if(el.type==="cutout"){var ci=await loadImg(ph(el.src));if(ci)withShadow(ctx,el,function(){drawCover(ctx,ci,el.x,el.y,el.w,el.h,"fit",1)})}
   else if(el.type==="text")drawTextEl(ctx,el,el.paper?await loadImg(PAPERS[el.paper].img):null);
   else if(el.type==="sticker")await drawSticker(ctx,el);
   else if(el.type==="calendar")drawCalendar(ctx,el);
   else if(el.type==="notepaper")await drawNotePaper(ctx,el);
   else if(el.type==="badge")drawBadge(ctx,el);
   else if(el.type==="paper"){ctx.shadowColor="rgba(40,30,5,.35)";ctx.shadowBlur=36;ctx.shadowOffsetY=16;ctx.fillStyle="#fff8ec";ctx.beginPath();
     var pts=[[.01,.04],[.12,.01],[.3,.03],[.52,0],[.74,.03],[.92,.01],[.99,.06],[.98,.92],[.88,.99],[.64,.97],[.4,1],[.16,.97],[.02,.99],[0,.88]];
     pts.forEach(function(p,j){var X=el.x+p[0]*el.w,Y=el.y+p[1]*el.h;if(j===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y)});ctx.closePath();ctx.fill()}
   else if(el.type==="doily"){ctx.fillStyle="#fffdf4";for(var k=0;k<26;k++){var a=k/26*Math.PI*2;ctx.beginPath();ctx.arc(el.x+el.w/2+Math.cos(a)*el.w*0.47,el.y+el.h/2+Math.sin(a)*el.h*0.44,17,0,7);ctx.fill()}
     ctx.beginPath();ctx.ellipse(el.x+el.w/2,el.y+el.h/2,el.w*0.46,el.h*0.44,0,0,7);ctx.fill()}
   ctx.restore();
  }
  return c;
 })();
}
/* ================= ZIP + PDF (written by hand, no CDN) ================= */
var CRC_TABLE=null;
function crc32(bytes){
 if(!CRC_TABLE){CRC_TABLE=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC_TABLE[n]=c>>>0}}
 var crc=0xFFFFFFFF;
 for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0;
}
function makeZip(files){ /* files: [{name, bytes:Uint8Array}] stored, no compression */
 var enc=new TextEncoder(),chunks=[],central=[],offset=0;
 files.forEach(function(f){
  var name=enc.encode(f.name),crc=crc32(f.bytes),size=f.bytes.length;
  var local=new DataView(new ArrayBuffer(30));
  local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);local.setUint16(6,0x0800,true);
  local.setUint16(8,0,true);local.setUint32(14,crc,true);
  local.setUint32(18,size,true);local.setUint32(22,size,true);local.setUint16(26,name.length,true);
  chunks.push(new Uint8Array(local.buffer),name,f.bytes);
  var cen=new DataView(new ArrayBuffer(46));
  cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);cen.setUint16(8,0x0800,true);
  cen.setUint32(16,crc,true);cen.setUint32(20,size,true);cen.setUint32(24,size,true);
  cen.setUint16(28,name.length,true);cen.setUint32(42,offset,true);
  central.push(new Uint8Array(cen.buffer),name);
  offset+=30+name.length+size;
 });
 var cenSize=central.reduce(function(a,c){return a+c.length},0);
 var end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,cenSize,true);end.setUint32(16,offset,true);
 return new Blob(chunks.concat(central,[new Uint8Array(end.buffer)]),{type:"application/zip"});
}
function makePdf(jpegs){ /* jpegs: [{bytes,w,h}] one 4:5 page each */
 var enc=new TextEncoder(),parts=[],offsets=[],len=0;
 function push(data){var b=typeof data==="string"?enc.encode(data):data;parts.push(b);len+=b.length}
 function obj(n,body){offsets[n]=len;push(n+" 0 obj\n");if(typeof body==="function")body();else push(body);push("\nendobj\n")}
 push("%PDF-1.4\n");
 var pageNums=[],contentNums=[],imgNums=[];
 jpegs.forEach(function(_,i){pageNums.push(3+i*3);contentNums.push(4+i*3);imgNums.push(5+i*3)});
 obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
 obj(2,"<< /Type /Pages /Kids ["+pageNums.map(function(n){return n+" 0 R"}).join(" ")+"] /Count "+jpegs.length+" >>");
 jpegs.forEach(function(j,i){
  obj(pageNums[i],"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 540 675] /Resources << /XObject << /Im"+i+" "+imgNums[i]+" 0 R >> >> /Contents "+contentNums[i]+" 0 R >>");
  var stream="q 540 0 0 675 0 0 cm /Im"+i+" Do Q";
  obj(contentNums[i],function(){push("<< /Length "+stream.length+" >>\nstream\n"+stream+"\nendstream")});
  obj(imgNums[i],function(){
   push("<< /Type /XObject /Subtype /Image /Width "+j.w+" /Height "+j.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+j.bytes.length+" >>\nstream\n");
   push(j.bytes);push("\nendstream");
  });
 });
 var xref=len,total=3+jpegs.length*3;
 var x="xref\n0 "+total+"\n0000000000 65535 f \n";
 for(var n=1;n<total;n++)x+=String(offsets[n]).padStart(10,"0")+" 00000 n \n";
 push(x+"trailer\n<< /Size "+total+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
 return new Blob(parts,{type:"application/pdf"});
}
function canvasBlob(c,type,q){return new Promise(function(res){c.toBlob(res,type,q)})}
/* Where the page runs decides how a file leaves it:
   on its own site, a normal browser download; inside Claude, Claude's save prompt;
   for visitors who cannot get either, the save sheet with the finished pictures. */
var inClaude=!!(window.claude&&window.claude.use),framed=window.top!==window.self,saver=null,saverKnown=!inClaude;
var saverReady=inClaude?window.claude.use("downloads").catch(function(){return null}).then(function(d){saver=d;saverKnown=true;syncDlMenu()}):Promise.resolve();
function canSave(){return inClaude?!!saver:!framed}
function syncDlMenu(){
 var off=saverKnown&&!canSave();
 document.querySelectorAll('[data-dl="zip"],[data-dl="pdf"]').forEach(function(b){b.style.display=off?"none":""});
 $('[data-dl="pngs"] b').textContent=off?"All 13 slides":"13 PNGs";
 $('[data-dl="pngs"] small').textContent=off||inClaude?"see them all, save the ones you want":"downloaded one after another";
 $('[data-dl="current"] b').textContent=off?"Current slide":"Current slide PNG";
}
/* resolves "saved", "declined" or "blocked" */
async function saveBlob(blob,name){
 if(saver){
  try{await saver.save({filename:name,data:blob});return "saved"}
  catch(e){var c=e&&e.code;if(c==="declined"||c==="rate_limited")return "declined";return "blocked"}
 }
 if(!canSave())return "blocked";
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000);
 return "saved";
}
var sheetUrls=[];
function openSaveSheet(items){ /* [{blob,name,title}] */
 closeSaveSheet();
 var g=$("#saveGrid"),touch=matchMedia("(pointer:coarse)").matches,btn=canSave();
 g.innerHTML="";g.classList.toggle("many",items.length>1);g.scrollTop=0;
 $("#saveTitle").textContent=items.length>1?"Your 13 slides are ready":items[0].title+" is ready";
 $("#saveHint").textContent=btn?"Save them one at a time, in posting order.":touch?"Press and hold a slide, then save it to your photos.":"Right-click a slide and choose Save image as.";
 items.forEach(function(it){
  var u=URL.createObjectURL(it.blob),f=document.createElement("figure"),im=new Image(),cap=document.createElement("figcaption"),s=document.createElement("span");
  sheetUrls.push(u);f.className="save-item";im.src=u;im.alt=it.title+" slide";s.textContent=it.title;cap.appendChild(s);
  if(btn){var b=document.createElement("button");b.textContent="Save";b.setAttribute("aria-label","Save "+it.title);
   b.onclick=function(){saveBlob(it.blob,it.name).then(function(r){if(r==="saved")b.textContent="Saved";else if(r==="blocked"){b.remove();$("#saveHint").textContent=touch?"Press and hold a slide, then save it to your photos.":"Right-click a slide and choose Save image as."}})};
   cap.appendChild(b)}
  f.appendChild(im);f.appendChild(cap);g.appendChild(f);
 });
 $("#toast").classList.remove("on");$("#saveSheet").classList.add("on");$("#saveClose").focus();
}
function closeSaveSheet(){$("#saveSheet").classList.remove("on");$("#saveGrid").innerHTML="";sheetUrls.forEach(function(u){URL.revokeObjectURL(u)});sheetUrls=[]}
function fileName(i){return String(i+1).padStart(2,"0")+"-"+slides[i].name.toLowerCase()+".png"}
var exporting=false;
async function doDownload(kind){
 if(exporting)return;exporting=true;
 $("#dlMenu").classList.remove("on");
 try{
  showProgress("Getting your slides ready…","1080 × 1350, straight from your device.");
  if(!saverKnown)await Promise.race([saverReady,new Promise(function(r){setTimeout(r,5000)})]);
  if(document.fonts)await Promise.all(['500 40px Caveat','700 40px "Playfair Display"','italic 700 40px "Playfair Display"','800 40px "Plus Jakarta Sans"','400 40px "Space Mono"','700 40px "Space Mono"','800 40px "Baloo 2"','400 40px "Special Elite"'].map(function(f){return document.fonts.load(f)})).catch(function(){});
  var list=kind==="current"?[cur]:slides.map(function(_,i){return i}),items=[];
  for(var n=0;n<list.length;n++){
   var i=list[n];
   showProgress(list.length>1?"Rendering slide "+(n+1)+" of 13":"Rendering "+slides[i].name+"…",list.length>1?"Making "+slides[i].name+" carousel-ready…":"One slide, 1080 × 1350.");
   await new Promise(function(r){setTimeout(r,10)});
   var c=await renderSlideCanvas(slides[i]),jpg=kind==="pdf"&&canSave();
   var bl=await canvasBlob(c,jpg?"image/jpeg":"image/png",0.92);c.width=c.height=0;
   if(!bl)throw new Error("no picture");
   items.push({blob:bl,name:fileName(i),title:slides[i].name});
  }
  var out=null,name=null,done="";
  if(canSave()&&kind==="zip"){
   var files=[];for(var j=0;j<13;j++)files.push({name:items[j].name,bytes:new Uint8Array(await items[j].blob.arrayBuffer())});
   out=makeZip(files);name="2026-photo-dump.zip";done="ZIP downloaded, 13 PNGs inside, ready for Instagram";
  }else if(canSave()&&kind==="pdf"){
   var jpegs=[];for(var k=0;k<13;k++)jpegs.push({bytes:new Uint8Array(await items[k].blob.arrayBuffer()),w:W,h:H});
   out=makePdf(jpegs);name="2026-photo-dump.pdf";done="PDF downloaded, all 13 slides inside";
  }else if(canSave()&&kind==="current"){out=items[0].blob;name=items[0].name;done=items[0].title+" downloaded ✿ ready to post"}
  hideModal();
  if(out){
   var r=await saveBlob(out,name);
   if(r==="saved")toast(done,4200);
   else if(r==="blocked"){if(kind==="pdf")toast("This view cannot save a PDF, try All 13 slides instead",4500);else openSaveSheet(items)}
  }else if(kind==="pngs"&&canSave()&&!inClaude){
   for(var m=0;m<13;m++){await saveBlob(items[m].blob,items[m].name);
    toast("Downloading "+(m+1)+" of 13… if your browser blocks multiples, use the ZIP instead",2600);
    await new Promise(function(r){setTimeout(r,450)})}
   toast("All 13 PNGs sent ✿ check your downloads",4200);
  }else openSaveSheet(items);
 }catch(e){
  console.error(e);hideModal();toast("Export hit a snag, try the current slide on its own",4500);
 }
 exporting=false;
}
$("#saveClose").onclick=closeSaveSheet;
/* ================= FLOW: LOADER + LANDING ================= */
function preloadCover(){
 var kinds=["doilypale","lacepale","envbig","envcover","polframe","tape","beads2026","heartsage","badgeoval","goldpin","bill"];
 var srcs=kinds.map(function(k){return STICKERS[k].img});
 GEM_KEYS.forEach(function(k){srcs.push(STICKERS[k].img)});
 srcs.push("assets/notecover.webp","assets/bg-pastoral.jpg","assets/bg-green-stripes.jpg");
 var got=0;
 var loads=srcs.map(function(src){return new Promise(function(res){
  var i=new Image();i.onload=i.onerror=function(){got++;res()};i.src=src;})});
 return {part:function(){return got/srcs.length},all:Promise.all(loads).then(function(){
  /* then warm the rest of the pack and backgrounds, out of the way */
  setTimeout(function(){
   Object.keys(BGS).forEach(function(k){var i=new Image();i.src=BGS[k].img});
  },300)})};
}
function buildLoader(){
 var pct=0,done=false,pre=preloadCover(),draft=loadDraft();
 var iv=setInterval(function(){
  pct=Math.min(pct+Math.random()*12+6,8+pre.part()*92,100); /* never ahead of what has really loaded */
  $("#loadBar").style.width=pct+"%";
  $("#loadPct").textContent=Math.floor(pct)+"%";
  if(pct>=100){clearInterval(iv);pre.all.then(function(){setTimeout(finish,200)})}
 },120);
 function finish(){if(done)return;done=true;clearInterval(iv);
  Promise.race([draft,new Promise(function(r){setTimeout(r,4000)})]).then(function(){draftOff=true;showLanding()})}
 $("#loader").addEventListener("click",finish);
 $("#loader").addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" ")finish()});
 setTimeout(finish,12000); /* never trap */
}
function showLanding(){
 $("#loader").classList.remove("on");
 $("#landing").classList.add("on");
 $("#editor").classList.remove("on");
 buildLandingArt();
}
function buildLandingArt(){
 var art=$("#landArt");if(!art)return;
 var w=art.clientWidth||Math.min(440,window.innerWidth*0.88);
 art.innerHTML="";
 var inner=document.createElement("div");
 inner.style.cssText="position:absolute;left:0;top:0;transform-origin:top left;pointer-events:none";
 art.appendChild(inner);
 /* the cover artwork itself, floating on the page's green-stripe background.
    A sample photo sits in the polaroid here only; the editor cover stays empty. */
 var cover=JSON.parse(JSON.stringify(slides[0]));
 cover.elements.forEach(function(el){
  if(el.type==="polaroid"&&FRAMES[el.frame]&&!el.src)el.src="assets/bg-pastoral.jpg";
 });
 renderSlideInto(inner,cover,w/W,false,true);
}
var INFO={
 how:'<h2>how it <em>works</em></h2>'
  +'<p class="lede">Thirteen slides: a cover, then January to December. Same template for everyone, but make it all yours.</p>'
  +'<div class="info-step"><b class="num">01</b><div><h3>Pick a month</h3><p>Every slide already looks finished before you touch it.</p></div></div>'
  +'<div class="info-step"><b class="num">02</b><div><h3>Add your photos</h3><p>Upload a background, then fill the polaroids and the vintage stamp frame — its halftone effect applies itself. Want a cutout? The background comes off automatically.</p></div></div>'
  +'<div class="info-step"><b class="num">03</b><div><h3>Add your words</h3><p>Titles and captions with your pick of font, colour, size, letter spacing and line spacing.</p></div></div>'
  +'<div class="info-step"><b class="num">04</b><div><h3>Sticker it up</h3><p>Cupid hearts, zebra stars, rhinestone gems, alphabet beads to spell words. Drag, resize, rotate.</p></div></div>'
  +'<div class="info-step"><b class="num">05</b><div><h3>Download &amp; post</h3><p>PDF, a ZIP of 13 PNGs, or 13 PNGs one by one — all 1080×1350, carousel-ready.</p></div></div>'
  +'<button class="info-cta" id="infoCta">Get Started</button>',
 about:'<h2>about this <em>template</em></h2>'
  +'<p class="lede">I love making photo dumps, and I know you do too. But a whole year takes forever — so I built this template and I\'m sharing it free, for now.</p>'
  +'<p class="lede">A cover plus one scrapbook slide for every month of 2026. Your photos stay on your device; nothing gets uploaded.</p>'
  +'<p class="lede">— @kanishyamo</p>'
  +'<button class="info-cta" id="infoCta">Get Started</button>'
};
function openInfo(which){
 var html=INFO[which]||"";
 if(saverKnown&&!canSave())html=html.replace(/<p>PDF, a ZIP[^<]*<\/p>/,"<p>All 13 slides open finished at 1080×1350. Save the ones you want, carousel-ready.</p>");
 $("#infoBody").innerHTML=html;
 $("#infoBg").classList.add("on");
 var cta=$("#infoCta");if(cta)cta.onclick=function(){closeInfo();showEditor()};
}
function closeInfo(){$("#infoBg").classList.remove("on")}
function showEditor(){
 closeInfo();
 $("#landing").classList.remove("on");
 $("#loader").classList.remove("on");
 $("#editor").classList.add("on");
 renderAll();
}
/* ================= WIRING ================= */
$("#getStartedBtn").onclick=showEditor;
document.querySelectorAll("[data-menu]").forEach(function(b){
 b.onclick=function(){
  var m=b.getAttribute("data-menu");
  document.querySelectorAll("[data-menu]").forEach(function(x){x.classList.toggle("on",x===b)});
  if(m==="template")showEditor();
  else if(m==="how"||m==="about")openInfo(m);
  else closeInfo();
 };
});
$("#infoClose").onclick=closeInfo;
$("#infoBg").addEventListener("click",function(e){if(e.target===this)closeInfo()});
$("#backBtn").onclick=function(){closeSheets();showLanding()};
$("#undoBtn").onclick=function(){if(!undoStack.length)return;redoStack.push(snapshot());restore(undoStack.pop())};
$("#redoBtn").onclick=function(){if(!redoStack.length)return;undoStack.push(snapshot());restore(redoStack.pop())};
$("#dlBtn").onclick=function(e){e.stopPropagation();$("#dlMenu").classList.toggle("on")};
document.addEventListener("click",function(e){if(!e.target.closest(".dl-wrap"))$("#dlMenu").classList.remove("on")});
document.querySelectorAll("[data-dl]").forEach(function(b){b.onclick=function(){doDownload(b.getAttribute("data-dl"))}});
document.addEventListener("keydown",function(e){
 if(!$("#editor").classList.contains("on"))return;
 var tag=(e.target.tagName||"").toLowerCase();
 if(tag==="input"||tag==="textarea"||tag==="select")return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"){e.preventDefault();if(e.shiftKey)$("#redoBtn").click();else $("#undoBtn").click()}
 else if((e.key==="Delete"||e.key==="Backspace")&&selId){e.preventDefault();rightOp("del")}
 else if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!dragState&&!$("#saveSheet").classList.contains("on")&&!$("#modalBg").classList.contains("on")){e.preventDefault();goSlide(cur+(e.key==="ArrowRight"?1:-1))}
 else if(e.key==="Escape"){if($("#saveSheet").classList.contains("on"))closeSaveSheet();else{selId=null;closeSheets();renderAll()}}
});
var resizeT=null;
window.addEventListener("resize",function(){
 clearTimeout(resizeT);
 resizeT=setTimeout(function(){
  if($("#editor").classList.contains("on")&&!$(".inline-edit"))renderStage();
  if($("#landing").classList.contains("on"))buildLandingArt();
 },160);
});
syncDlMenu();
buildLoader();
