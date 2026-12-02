import*as s from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const RC=q=>[q.charCodeAt(0)-64,+q.slice(1)],E=q=>({e:q});
const V=E('#VALUE!'),NA=E('#N/A'),NM=E('#NUM!'),CC=E('#CIRC!'),D0=E('#DIV/0!'),R0=E('#REF!'),N0=E('#NAME?');
const Y=v=>v?.e!==undefined,tp=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:Y(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?V:m[2]==='%'?+m[1]/100:+m[1])(NR.exec(v));
const X=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const H=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const D=(a,b)=>{const z=(v,o)=>v===null?(o===null?0:typeof o=='number'?0:typeof o=='string'?'':false):v;
a=z(a,b);b=z(b,a);const x=tp(a),y=tp(b);return x!==y?(x<y?-1:1):x===1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):(a=+a,b=+b,a<b?-1:a>b?1:0)};
function W(text){const mp=new Map(),R=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,t]=line.split('\t'),[c,r]=RC(ref),x={c,r,f:ref};
if(t[0]==='='){x.ts=[...t.slice(1).matchAll(RX)];R.push(x)}else x.v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;mp.set(r*32+c,x)}
const CY=new Set(),ST=[];
let T=[],i=0,L=1;const op=v=>T[i]?.[5]===v;
const g=(c,r)=>{const x=mp.get(r*32+c);if(!x)return null;if(!x.ts)return x.v;if(CY.has(x))return CC;
if(x.v===undefined){const j=ST.indexOf(x);if(j>=0){ST.slice(j).map(w=>CY.add(w));return CC}
ST.push(x);const sv=[T,i,L];T=x.ts;i=0;L=1;x.v=u(cmp())??0;[T,i,L]=sv;ST.pop();if(CY.has(x))x.v=CC}return x.v};
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const Q=a=>Array.isArray(a)?a:null;
const u=a=>Array.isArray(a)?(a[0]===a[2]&&a[1]===a[3]?g(a[0],a[1]):V):a;
const M=z=>{const o=[];for(const a of z){const q=Q(a);
if(q){for(const v of A(q)){if(Y(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(u(a));if(Y(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||tp(x)!==tp(v))continue;
const o=D(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const Z=a=>{const v=N(u(a));return Y(v)?v:Math.trunc(v)};
const S=(z,l)=>{const t=X(u(z[0]));if(Y(t))return t;const n=z.length===2?Z(z[1]):1;if(Y(n))return n;
return l?t.slice(0,n):n?t.slice(-n):''};
const P=(z,k)=>{let n=N(u(z[0]));if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NM;
const s=new Date((n-25569)*864e5).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k]};
const G=(z,f)=>{const s=M(z);return Y(s)?s:f(s)};
const J=z=>{const v=u(z[0]);if(Y(v))return v;if(v===null)return NA;const q=Q(z[1]);return q?[v,q]:V};
const F={SUM:z=>G(z,s=>s.reduce((a,b)=>a+b,0)),
AVERAGE:z=>G(z,s=>s.length?s.reduce((a,b)=>a+b,0)/s.length:D0),
MIN:z=>G(z,s=>s.length?Math.min(...s):0),MAX:z=>G(z,s=>s.length?Math.max(...s):0),
COUNT:z=>{let n=0;for(const a of z){const q=Q(a);if(q){for(const v of A(q))if(typeof v=='number')n++;continue}
const v=u(a);if(typeof v!='object'&&!Y(N(v)))n++}return n},
VLOOKUP:z=>{const w=J(z);if(Y(w))return w;const[v,q]=w,c=Z(z[2]);if(Y(c))return c;
const p=z.length===4?H(u(z[3])):true;if(Y(p))return p;if(c>q[2]-q[0]+1)return R0;
const k=K(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:g(q[0]+c-1,q[1]+k)},
INDEX:z=>{const q=Q(z[0]);if(!q)return V;const r=Z(z[1]),c=z.length===3?Z(z[2]):1;
if(Y(r))return r;if(Y(c))return c;if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;return g(q[0]+c-1,q[1]+r-1)},
MATCH:z=>{const w=J(z);if(Y(w))return w;const[v,q]=w;const t=z.length===3?Z(z[2]):1;
if(Y(t))return t;const k=K(v,A(q),Math.sign(t));return k<0?NA:k+1},
CONCAT:z=>{let s='';for(const a of z){const q=Q(a);for(const v of q?A(q):[u(a)]){const t=X(v);if(Y(t))return t;s+=t}}return s},
LEFT:z=>S(z,1),RIGHT:z=>S(z,0),
LEN:z=>{const t=X(u(z[0]));return Y(t)?t:t.length},
DATE:z=>{const p=z.map(Z),e=p.find(Y);if(e)return e;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s<61||s>2958465?NM:s},
YEAR:z=>P(z,0),MONTH:z=>P(z,1),DAY:z=>P(z,2)};
function B(o2,a,b){if(!L)return 0;a=u(a);b=u(b);
if(o2==='&'){const s=X(a),t=X(b);return Y(s)?s:Y(t)?t:s+t}
if('<>='.includes(o2[0])){if(Y(a))return a;if(Y(b))return b;const o=D(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[o2]}
const x=N(a);if(Y(x))return x;const y=N(b);if(Y(y))return y;
if(o2==='/')return y===0?D0:x/y;
if(o2==='^'){if(x===0)return y===0?NM:y<0?D0:0;const p=Math.pow(x,y);return p!==p?NM:p}
return o2==='+'?x+y:o2==='-'?x-y:x*y}
function pv(){const t=T[i++];if(t[1])return+t[1];
if(t[2])return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(RC);
return L?[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:0}
if(t[4]){const w=t[4];if(!op('('))return w==='TRUE'?true:w==='FALSE'?false:L?N0:0;i++;
if(w==='IF'){const s=L,c=H(u(cmp())),b=Y(c),r=[];let n=0;
while(op(',')){i++;const s2=L;L=s&&!b&&(n++?!c:c)?1:0;r.push(cmp());L=s2}
i++;return s?(b?c:u(c?r[0]:r.length>1?r[1]:false)):0}
const args=[];if(!op(')')){args.push(cmp());while(op(',')){i++;args.push(cmp())}}
i++;if(!L)return 0;const f=F[w];return f?f(args):N0}
const e=cmp();i++;return e}
function un(){if(op('-')||op('+')){const o=T[i++][5],a=un();if(!L)return 0;
if(o==='+')return u(a);const x=N(u(a));return Y(x)?x:-x}return pv()}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function cmp(m){let a=un();while(op('%')){i++;if(L){a=N(u(a));a=Y(a)?a:a/100}}
while(T[i]&&BP[T[i][5]]>=(m||1)){const o=T[i++][5];a=B(o,a,cmp(BP[o]+1))}return a}
const fm=v=>Y(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v||0);
return R.map(x=>`${x.f}\t${fm(g(x.c,x.r))}\n`).join('')}
for(const id of s.readdirSync(I))s.mkdirSync(O+'/'+id,{recursive:true}),s.writeFileSync(O+'/'+id+'/values.txt',W(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))
