import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',K=(c,r)=>c*1000+r;
const[V,D,N,R,A,M,C]=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#NAME?','#CIRC!'].map(E=>({E}));
const e=v=>v&&v.E,q=v=>typeof v=='number';
const tn=v=>{if(q(v))return v;if(typeof v=='boolean')return+v;if(v===null)return 0;if(e(v))return v;let s=v.trim(),p=s.endsWith('%');p&&(s=s.slice(0,-1));return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?+s*(p?.01:1):V};
const tt=v=>v===null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':e(v)?v:''+Number(v.toPrecision(15));
const tb=v=>{if(typeof v=='boolean')return v;if(q(v))return v!==0;if(v===null)return!1;if(e(v))return v;return{true:!0,false:!1}[v.toLowerCase()]??V};
const bl=(x,y)=>x===null?q(y)?0:typeof y=='string'?'':!1:x;
function cp(a,b){a=bl(a,b);b=bl(b,a);if(typeof a!=typeof b)return typeof a=='number'||typeof b=='boolean'?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
function lx(s){let T=[],X=/(\s+)|(\d+\.?\d*)|"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|([<>=]+|.)/g;for(let m of s.matchAll(X)){if(m[1])continue;if(m[2])T.push(['n',+m[2]]);else if(m[3]!=null)T.push(['s',m[3].replace(/""/g,'"')]);else if(m[4]){let w=m[4].replace(/\$/g,'').toUpperCase();T.push(['r',K(w.charCodeAt(0)-65,+w.slice(1))])}else if(m[5])T.push(['m',m[5].toUpperCase()]);else T.push(m[6])}return T}
let T=[],p=0;
const pk=()=>T[p],nx=()=>T[p++];
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(m){let l,t=pk();if('+-'.includes(t)){nx();l={o:t,a:ex(9)}}else{l=at();while(pk()=='%'){nx();l={o:'%',a:l}}}for(;;){t=pk();let j=P[t]|0;if(!j||j<m)break;nx();l={o:t,l,r:ex(j+1)}}return l}
function rg(a,b,g){let c1=a/1000|0,r1=a%1000,c2=b/1000|0,r2=b%1000,x=c1<c2?c1:c2,X=c1>c2?c1:c2,y=r1<r2?r1:r2,Y=r1>r2?r1:r2,k=[];for(let r=y;r<=Y;r++)for(let c=x;c<=X;c++)k.push(K(c,r));return{k,w:X-x+1,h:Y-y+1,c:x,r:y,g}}
function at(){let t=nx();if(!t)return V;if(typeof t=='string'){if(t=='('){let d=ex(1);if(pk()==')')nx();return d}return V}if(t[0]=='r'){if(pk()==':'){nx();let u=nx();return u?.[0]=='r'?rg(t[1],u[1],1):V}return rg(t[1],t[1])}if(t[0]!='m')return{v:t[1]};if(pk()=='('){nx();let a=[];for(;pk()!=')';){a.push(ex(1));if(pk()!=',')break;nx()}if(pk()==')')nx();return{f:t[1],a}}return t[1]=='TRUE'?{v:!0}:t[1]=='FALSE'?{v:!1}:M}
let S=new Map(),Y=new Set();
function gc(k){let c=S.get(k);if(!c)return null;if(Y.has(k)&&c.f)return C;if(c.f)c.f=0,c.v=ev(c.a);return c.v}
function ev(d){
if(e(d))return d;if('v'in d)return d.v;if('k'in d)return d.g?V:gc(d.k[0]);if(d.f)return fn(d.f,d.a);
if(d.a&&'+-%'.includes(d.o)){let v=ev(d.a);if(e(v))return v;if(d.o=='+')return v;v=tn(v);return e(v)?v:d.o=='-'?-v||0:v/100}
let l=ev(d.l);if(e(l))return l;
if(P[d.o]>2){let a=tn(l);if(e(a))return a;let r=ev(d.r);if(e(r))return r;let b=tn(r);if(e(b))return b;if(d.o=='/'&&!b)return D;if(d.o=='^'&&!a)return b<0?D:b?0:N;let w={'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':Math.pow(a,b)}[d.o];return isFinite(w)?w:N}
let r=ev(d.r);if(e(r))return r;if(d.o=='&')return tt(l)+tt(r);let c=cp(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[d.o]}
const Z=Math.trunc,E0=-22091616e5,th=v=>{if(e(v))throw v;return v},vl=a=>th(ev(a)),nm=a=>th(tn(vl(a)));
function lk(v,L,t,s=1){let b=-1;for(let i=0,u,c;i<L.length;i+=s){u=gc(L[i]);if(u==null||e(u)||typeof u!=typeof v)continue;c=cp(u,v);if(!t&&!c)return i;if(t&&(t>0?c>0:c<0))break;if(t)b=i}return b}
function fl(G,t){let o=[];for(let a of G){let k=a.k,u=k?0:1;for(let v of k?k.map(gc):[ev(a)]){if(e(v)&&!t)throw v;o.push([v,u])}}return o}
function fn(f,G){try{let[W,X,Y,Q]=G,J=G.length;
if('SUM AVERAGE MIN MAX COUNT CONCAT'.includes(f)){if(!J)return V;let L=fl(G,f=='COUNT');if(f=='CONCAT')return L.map(([v])=>tt(v)).join('');if(f=='COUNT'){let n=0;for(let[v,u]of L)if(u?v!==null&&!e(tn(v)):q(v))n++;return n}let s=0,n=0,mn=1/0,mx=-1/0;for(let[v,u]of L){if(u)v=th(tn(v));if(q(v)){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}}return f=='SUM'?isFinite(s)?s:N:f=='AVERAGE'?n?isFinite(s)?s/n:N:D:n?f=='MIN'?mn:mx:0}
if(f=='IF'){if(J<2|J>3)return V;let c=th(tb(vl(W)));return c?vl(X):J>2?vl(Y):!1}
if(f=='VLOOKUP'||f=='MATCH'){if(J<2|J>3+(f[0]=='V'))return V;let v=vl(W);if(v===null)return A;if(!('k'in X))return V;let t=X;if(f=='MATCH'){let m=Math.sign(J>2?Z(nm(Y)):1);if(t.h>1&&t.w>1)return A;let i=lk(v,t.k,m);return i<0?A:i+1}let c=Z(nm(Y)),ap=J>3?th(tb(vl(Q))):!0;if(c<1)return V;if(c>t.w)return R;let i=lk(v,t.k,ap?1:0,t.w);return i<0?A:gc(K(t.c+c-1,t.r+i/t.w))}
if(f=='INDEX'){if(J<2|J>3)return V;if(!('k'in W))return V;let t=W,r=nm(X),w=J>2?nm(Y):1;if(J<3&&t.h==1&&t.w>1)w=r,r=1;r=Z(r);w=Z(w);if(r<1|w<1)return V;if(r>t.h|w>t.w)return R;return gc(K(t.c+w-1,t.r+r-1))}
if('LEFT RIGHT LEN'.includes(f)){if(!J|J>2-(f=='LEN'))return V;let t=tt(vl(W));if(f=='LEN')return t.length;let n=J>1?Z(nm(X)):1;if(n<0)return V;return f=='LEFT'?t.slice(0,n):n?t.slice(-n):''}
if(f=='DATE'){if(J!=3)return V;let y=Z(nm(W)),m=nm(X),d=nm(Y);if(y<1900|y>9999)return N;let s=Math.round((Date.UTC(y,Z(m)-1,Z(d))-E0)/864e5);return s>=61&&s<=2958465?s:N}
if('YEAR MONTH DAY'.includes(f)){if(J!=1)return V;let s=Math.floor(nm(W));if(s<61|s>2958465)return N;let d=new Date(E0+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
return M}catch(x){return e(x)?x:V}}
function rf(d,o){if('k'in d){o.push(...d.k);return}for(let x of[d.l,d.r])if(x)rf(x,o);if(d.a)for(let a of[d.a].flat())rf(a,o)}
function fc(){let W=[...S.keys()].filter(k=>S.get(k).f),dp=new Map();for(let k of W){let o=[];rf(S.get(k).a,o);dp.set(k,o.filter(x=>S.get(x)?.f))}for(let u of W){let s=[...dp.get(u)],n=new Set();while(s.length){let v=s.pop();if(v==u){Y.add(u);break}if(!n.has(v))n.add(v),s.push(...dp.get(v))}}}
for(let id of readdirSync(I)){let L=readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean);S.clear();Y.clear();let F=[];for(let ln of L){let[r,ct]=ln.split('\t'),k=K(r.charCodeAt(0)-65,+r.slice(1));if(ct[0]=='='){T=lx(ct.slice(1));p=0;let a=ex(1);S.set(k,{f:1,a});F.push([k,r])}else S.set(k,{v:ct[0]=="'"?ct.slice(1):({TRUE:!0,FALSE:!1}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct))})}fc();let o='';for(let[k,r]of F){let v=gc(k);o+=r+'\t'+(v===null?0:q(v)?v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.E)+'\n'}mkdirSync(O+'/'+id,{recursive:!0});writeFileSync(O+'/'+id+'/values.txt',o)}
