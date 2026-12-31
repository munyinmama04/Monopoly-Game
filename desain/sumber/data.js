// one shared moment: Haamid (1.420) rolled 4+5 and stands on unowned Malioboro 2; buying it completes the group
const A=['Menteng','Kemang','Dago','Braga','Canggu','Ubud','PIK','Sudirman','Thamrin','Kuningan','Malioboro','Darmo'],PR=[150,225,300,375,450,525,600,675,750,825,900,975];
const T=[];{const C=['START','Penjara','Kasino','Masuk Penjara','Kursus','Keliling Kota'],a={3:'d',11:'k',19:'d',27:'k',35:'d',43:'k',4:'t',28:'t'},s={12:['PLTS Surya',280],20:['Stasiun',310],36:['PLTU Bara',370],44:['Tol Lingkar',400]};
let g=-1,n=0,last=0;for(let i=0;i<48;i++){if(i%8==0){T.push({n:C[i/8],c:i/8});last=0}else if(a[i]){T.push({n:{d:'Dana Umum',k:'Kesempatan',t:'Pajak'}[a[i]],k:a[i]});last=0}else if(s[i]){T.push({n:s[i][0],p:s[i][1],u:1});last=0}else{if(!last){g++;n=0}last=1;n++;T.push({n:A[g],no:n,p:PR[g],g})}}}
[[1,0,3],[2,0,3],[13,0,1],[26,0,1],[41,0,1],[5,1,1],[6,1,1],[17,1,1],[18,1,1],[36,1],[9,2,2],[10,2,2],[21,2,3],[22,2,2],[23,2,2],[12,3],[25,3,1],[33,3,1],[45,3,1]].forEach(([i,o,l])=>{T[i].o=o;T[i].l=l||0});
const PL=[{n:'Haamid',c:1420,w:4345,at:42},{n:'Rani',c:1340,w:3060,at:6},{n:'Bagas',c:460,w:5928,at:40},{n:'Dewi',c:1105,w:3710,at:30}];
const f=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),rad=a=>a*Math.PI/180;
const at=(i,cx,cy,R)=>{const s=i/8|0,j=i%8/8,c=k=>[cx+R*Math.cos(rad(60*k-120)),cy+R*Math.sin(rad(60*k-120))],a=c(s),b=c(s+1);return [a[0]+(b[0]-a[0])*j,a[1]+(b[1]-a[1])*j]};
const hx=(x,y,r,o=-90)=>[0,1,2,3,4,5].map(k=>(x+r*Math.cos(rad(60*k+o))).toFixed(1)+','+(y+r*Math.sin(rad(60*k+o))).toFixed(1)).join(' ');
const tx=(x,y,s,t,e='')=>`<text x="${x}" y="${y}" font-size="${s}" ${e}>${t}</text>`;
const lines=n=>n.includes(' ')?n.split(' '):[n];
