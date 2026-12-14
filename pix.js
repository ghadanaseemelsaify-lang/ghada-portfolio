/* غادة البيكسل: مرسومة بكسل بكسل على شبكة 52×60 */
const PX=(()=>{
const W=52,H=60,INK="#06202a";
function mask(){return new Uint8Array(W*H)}
const ell=(cx,cy,rx,ry)=>{const m=mask();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)m[y*W+x]=1}return m};
const poly=p=>{const m=mask();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+.5,Y=y+.5;let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>Y)!==(e>Y)&&X<(d-a)*(Y-b)/(e-b)+a)c^=1}m[y*W+x]=c}return m};
function frame(kind){
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const part=(m,fill,line=INK)=>{if(line)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!m[y*W+x]&&((x>0&&m[y*W+x-1])||(x<W-1&&m[y*W+x+1])||(y>0&&m[(y-1)*W+x])||(y<H-1&&m[(y+1)*W+x])))r(x,y,1,1,line);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y*W+x])r(x,y,1,1,fill)};
  const b=kind==="laugh2"?1:0, S="#f2bd9b",S2="#dc9a7b",WH="#fbfaf6",SH="#cfdcdd",LIP="#b3123a";
  /* الجسم: قميص أبيض ومريلة منقطة */
  part(poly([[13,38],[20,34],[32,34],[39,38],[40,60],[12,60]]),WH);
  const pin=poly([[14,38],[18,37],[19,47],[25,50],[31,47],[34,37],[38,38],[40,60],[12,60]]);part(pin,WH,"#41606a");
  for(let y=39;y<60;y+=3)for(let x=13+((y/3)&1)*2;x<40;x+=4)if(pin[y*W+x]&&pin[y*W+x+1])r(x,y,1,1,"#14233d");
  /* دراع على الوسط والساعة */
  part(poly([[14,38],[9,43],[7,52],[10,56],[19,55],[19,51],[12,51],[13,46],[17,42]]),WH);
  part(poly([[18,51],[23,50],[25,53],[22,56],[18,55]]),S);r(17,51,2,5,"#e5b43c");
  /* الدراع التاني */
  if(kind==="throw"){part(poly([[35,38],[41,33],[43,23],[48,24],[47,36],[39,45]]),WH);r(43,23,6,1,SH);
    part(ell(45.8,19.5,3.4,3.6),S);part(poly([[41,18],[43,16],[44,20],[42,21]]),S);r(44,15,1,2,S);r(46,14,1,3,S);r(48,15,1,2,S)}
  else{part(poly([[35,37],[41,41],[46,50],[50,56],[45,60],[39,52],[35,45]]),WH);r(40,46,1,6,SH);part(ell(48,57,3,2.6),S)}
  /* الحجاب */
  const hj=ell(26,19+b,14.5,16.5);poly([[14,24+b],[38,24+b],[36,33],[30,39],[22,39],[16,33]]).forEach((v,i)=>{if(v)hj[i]=1});part(hj,WH);
  for(let y=14;y<31;y++){r(12+(y>26?y-26:0),y+b,2,1,SH)} r(20,35,6,1,SH);r(23,37,7,1,SH);r(33,31,1,3,SH);
  /* الوش */
  part(ell(26,21.5+b,9.6,11.2),S,"#8fa9ad");
  r(19,29+b,2,1,S2);r(31,29+b,2,1,S2);
  r(19,16+b,5,1,"#5b3626");r(29,16+b,5,1,"#5b3626");r(20,15+b,3,1,"#5b3626");r(30,15+b,3,1,"#5b3626");
  if(kind==="smile"||kind==="sad"||kind==="wow"){for(const x of[20,29]){r(x,19+b,4,3,"#fff");r(x+1,19+b,2,3,"#2a1510");r(x+1,19+b,1,1,"#fff");r(x,18+b,4,1,"#2a1510")}}
  else{for(const x of[20,29]){r(x,20+b,1,2,"#2a1510");r(x+1,19+b,2,1,"#2a1510");r(x+3,20+b,1,2,"#2a1510")}}
  r(26,22+b,1,2,S2);r(25,24+b,2,1,S2);
  r(18,23+b,3,2,"#f08f8c");r(31,23+b,3,2,"#f08f8c");
  if(kind==="smile"){r(22,27+b,1,1,LIP);r(30,27+b,1,1,LIP);r(23,28+b,7,1,LIP);r(24,29+b,5,1,LIP)}
  else if(kind==="sad"){r(23,28,7,1,LIP);r(22,29,1,1,LIP);r(30,29,1,1,LIP);r(19,24,1,3,"#8fdcff");r(18,27,2,1,"#8fdcff");r(19,15,5,1,"#5b3626");r(29,16,1,1,"#5b3626");r(24,14,1,1,"#5b3626")}
  else if(kind==="wow"){r(24,27,5,4,LIP);r(25,28,3,2,"#4e0618");r(19,14,5,1,"#5b3626");r(29,14,5,1,"#5b3626")}
  else{const d=kind==="laugh2"?1:0;r(22,26+b,9,1,LIP);r(23,27+b,7,1,"#fff");r(22,27+b,1,2,LIP);r(30,27+b,1,2,LIP);r(23,28+b,7,2+d,"#4e0618");r(25,29+b+d,3,1,"#ec6a7d");r(23,30+b+d,1,1,LIP);r(29,30+b+d,1,1,LIP);r(24,30+b+d,5,1,LIP);r(25,31+b+d,3,1,LIP)}
  /* ياقة وسلسلة القلب */
  part(poly([[21,38],[26,40],[23,44],[20,40]]),WH,"#6d8b92");part(poly([[31,38],[26,40],[29,44],[32,40]]),WH,"#6d8b92");
  const G="#e5b43c";r(23,43,1,1,G);r(24,44,1,1,G);r(29,43,1,1,G);r(28,44,1,1,G);r(25,45,1,1,G);r(27,45,1,1,G);r(25,46,3,1,G);r(26,47,1,1,G);
  return cv;
}
const sprite=(rows,pal)=>{const c=document.createElement("canvas");c.width=rows[0].length;c.height=rows.length;const g=c.getContext("2d");rows.forEach((s,y)=>[...s].forEach((k,x)=>{if(pal[k]){g.fillStyle=pal[k];g.fillRect(x,y,1,1)}}));return c};
const P={r:"#e0244f",w:"#fff6e6",a:"#4fc9bb",y:"#f2b95f",k:"#06202a",d:"#0f6a70"};
const items=()=>[
 sprite([".rr.rr.","rwrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."],P),
 sprite(["...y...","..yyy..","yyywyyy",".yyyyy.","..yyy..",".yy.yy.",".y...y."],P),
 sprite(["wwkkwwkkw","kkwwkkwwk","wwwwwwwww","kkkkkkkkk","kdddddddk","kdwwwdddk","kdddddddk","kkkkkkkkk"],P),
 sprite(["aaaaaaaaa","aawaaaaaa","aawwwaaaa","aawwwwwaa","aawwwaaaa","aawaaaaaa","aaaaaaaaa"],P),
 sprite(["kkkkkkkkkk","kwkwkwkwkk","kyyyykaaak","kyyyykaaak","kyyyykaaak","kwkwkwkwkk","kkkkkkkkkk"],P),
 sprite(["..a..","..a..","aawaa","..a..","..a.."],P),
 sprite(["..rrrr..",".rwwrwr.","rwwwwwwr","rwrwwrwr","rwwwwwwr",".rwwwwr.",".r.rr...","r......."],P)];
return{W,H,frame,items};
})();
