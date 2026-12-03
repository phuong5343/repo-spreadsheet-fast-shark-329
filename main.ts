import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',K=(c,r)=>c*1000+r,U={E:'#VALUE!'},D={E:'#DIV/0!'},N={E:'#NUM!'},R={E:'#REF!'},A={E:'#N/A'},M={E:'#NAME?'},C={E:'#CIRC!'},isE=v=>v&&v.E!==undefined,isN=v=>typeof v=='number';
const TN=v=>{if(isN(v))return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(isE(v))return v;let s=v.trim(),q=s.endsWith('%');if(q)s=s.slice(0,-1);return/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)?+s*(q?.01:1):U};
const TT=v=>v===null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':isE(v)?v:''+Number(v.toPrecision(15));
const TB=v=>{if(typeof v=='boolean')return v;if(isN(v))return v!==0;if(v===null)return false;if(isE(v))return v;let l=v.toLowerCase();return l=='true'?true:l=='false'?false:U};
function cmp(a,b){if(a===null)a=isN(b)?0:typeof b=='string'?'':false;if(b===null)b=isN(a)?0:typeof a=='string'?'':false;let x=typeof a,y=typeof b;if(x!=y)return x=='number'||y=='boolean'?-1:1;if(x=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
function lex(s){let T=[],X=/(\s+)|(\d+(?:\.\d+)?)|"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|.)/g;for(let m of s.matchAll(X)){if(m[1])continue;if(m[2])T.push(['n',+m[2]]);else if(m[3]!=null)T.push(['s',m[3].replace(/""/g,'"')]);else if(m[4]){let q=m[4].replace(/\$/g,'').toUpperCase();T.push(['r',K(q.charCodeAt(0)-65,+q.slice(1))])}else if(m[5])T.push(['m',m[5].toUpperCase()]);else T.push([',:()'.includes(m[6])?m[6]:'o',m[6]])}return T}
let T=[],p=0;
const pk=()=>T[p],nx=()=>T[p++];
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pe(m){let l=pp();for(;;){let t=pk(),q=t&&t[0]=='o'?PR[t[1]]:0;if(!q||q<m)break;nx();l={o:t[1],l,r:pe(q+1)}}return l}
function pp(){let t=pk();if(t&&t[0]=='o'&&(t[1]=='-'||t[1]=='+')){nx();let a=pp();return{o:t[1],a}}let n=pa();while(pk()&&pk()[1]=='%'){nx();n={o:'%',a:n}}return n}
function rg(a,b){let c1=a/1000|0,r1=a%1000,c2=b/1000|0,r2=b%1000,x=c1<c2?c1:c2,X=c1>c2?c1:c2,y=r1<r2?r1:r2,Y=r1>r2?r1:r2,k=[];for(let r=y;r<=Y;r++)for(let c=x;c<=X;c++)k.push(K(c,r));return{k,w:X-x+1,h:Y-y+1,c:x,r:y,g:1}}
function pa(){let t=nx();if(!t)return U;if(t[0]=='n'||t[0]=='s')return{v:t[1]};if(t[0]=='r'){if(pk()&&pk()[0]==':'){nx();let u=nx();return u&&u[0]=='r'?rg(t[1],u[1]):U}return{k:[t[1]],w:1,h:1,c:t[1]/1000|0,r:t[1]%1000}}if(t[0]=='('){let n=pe(1);if(pk()&&pk()[0]==')')nx();return n}if(t[0]!='m')return U;if(pk()&&pk()[0]=='('){nx();let a=[];while(pk()&&pk()[0]!=')'){a.push(pe(1));if(pk()&&pk()[0]==',')nx();else break}if(pk()&&pk()[0]==')')nx();return{f:t[1],a}}return t[1]=='TRUE'?{v:true}:t[1]=='FALSE'?{v:false}:M}
let cells=new Map(),cyc=new Set();
function cell(k){let c=cells.get(k);if(!c)return null;if(c.f){if(cyc.has(k))return C;c.f=0;return c.v=res(ev(c.ast))}return c.v}
function res(v){return v&&v.k?v.g?U:cell(v.k[0]):v}
function ar(o,a,b){if(o=='/'&&!b)return D;if(o=='^'&&!a&&!b)return N;if(o=='^'&&!a&&b<0)return D;let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:Math.pow(a,b);return isFinite(r)?r:N}
function ev(n){
if(isE(n))return n;if('v'in n)return n.v;if('k'in n)return n;if(n.f)return fn(n.f,n.a);
if(n.a&&(n.o=='-'||n.o=='+'||n.o=='%')){let v=res(ev(n.a));if(isE(v))return v;if(n.o=='+')return v;v=TN(v);return isE(v)?v:n.o=='-'?-v||0:v/100}
let l=res(ev(n.l));if(isE(l))return l;
if('+-*/^'.includes(n.o)){let a=TN(l);if(isE(a))return a;let r=res(ev(n.r));if(isE(r))return r;let b=TN(r);return isE(b)?b:ar(n.o,a,b)}
if(n.o=='&'){let r=res(ev(n.r));if(isE(r))return r;return TT(l)+TT(r)}
let r=res(ev(n.r));if(isE(r))return r;let c=cmp(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[n.o]}
const Z=Math.trunc,E0=Date.UTC(1899,11,30),th=v=>{if(isE(v))throw v;return v},vl=a=>th(res(ev(a))),nm=a=>th(TN(vl(a)));
function lk(v,L,t){let b=-1;for(let i=0,u;i<L.length;i++){u=cell(L[i]);if(u===null||isE(u)||typeof u!=typeof v)continue;let c=cmp(u,v);if(!t){if(!c)return i}else if(t>0){if(c>0)break;b=i}else{if(c<0)break;b=i}}return b}
function fl(G,t){let o=[];for(let a of G){let u='k'in a;for(let v of u?a.k.map(cell):[res(ev(a))]){if(isE(v)&&!t)throw v;o.push([v,u?0:1])}}return o}
function fn(f,G){try{
if('SUM AVERAGE MIN MAX COUNT CONCAT'.includes(f)){if(!G.length)return U;let L=fl(G,f=='COUNT');if(f=='CONCAT'){let s='';for(let[v]of L)s+=TT(v);return s}if(f=='COUNT'){let n=0;for(let[v,u]of L)if(isN(v)||u&&(typeof v=='boolean'||typeof v=='string'&&!isE(TN(v))))n++;return n}let s=0,n=0,mn=1/0,mx=-1/0;for(let[v,u]of L){if(u)v=th(TN(v));if(isN(v)){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}}if(!isFinite(s)&&f[0]!='M')return N;return f=='SUM'?s:f=='AVERAGE'?n?s/n:D:n?f=='MIN'?mn:mx:0}
if(f=='IF'){if(G.length<2||G.length>3)return U;let c=th(TB(vl(G[0])));return c?vl(G[1]):G.length>2?vl(G[2]):false}
if(f=='VLOOKUP'){if(G.length<3||G.length>4)return U;let v=vl(G[0]);if(v===null)return A;if(!('k'in G[1]))return U;let c=Z(nm(G[2]));let ap=G.length>3?th(TB(vl(G[3]))):true;let g=G[1];if(c<1)return U;if(c>g.w)return R;let i=lk(v,g.k.filter((_,j)=>j%g.w==0),ap?1:0);return i<0?A:cell(K(g.c+c-1,g.r+i))}
if(f=='INDEX'){if(G.length<2||G.length>3)return U;if(!('k'in G[0]))return U;let g=G[0],r,w;r=G.length>2?nm(G[1]):g.h==1&&g.w>1?1:nm(G[1]);w=G.length>2?nm(G[2]):g.h==1&&g.w>1?nm(G[1]):1;r=Z(r);w=Z(w);if(r<1||w<1)return U;if(r>g.h||w>g.w)return R;return cell(K(g.c+w-1,g.r+r-1))}
if(f=='MATCH'){if(G.length<2||G.length>3)return U;let v=vl(G[0]);if(v===null)return A;if(!('k'in G[1]))return U;let t=G.length>2?Z(nm(G[2])):1;t=t>0?1:t<0?-1:0;let g=G[1];if(g.h>1&&g.w>1)return A;let i=lk(v,g.k,t);return i<0?A:i+1}
if('LEFT RIGHT LEN'.includes(f)){if(!G.length||G.length>2||f=='LEN'&&G.length>1)return U;let t=TT(vl(G[0]));if(f=='LEN')return t.length;let n=G.length>1?Z(nm(G[1])):1;if(n<0)return U;return f=='LEFT'?t.slice(0,n):n?t.slice(-n):''}
if(f=='DATE'){if(G.length!=3)return U;let y=Z(nm(G[0])),m=nm(G[1]),d=nm(G[2]);if(y<1900||y>9999)return N;let s=Math.round((Date.UTC(y,Z(m)-1,Z(d))-E0)/864e5);return s>=61&&s<=2958465?s:N}
if('YEAR MONTH DAY'.includes(f)){if(G.length!=1)return U;let s=Math.floor(nm(G[0]));if(s<61||s>2958465)return N;let q=new Date(E0+s*864e5);return f=='YEAR'?q.getUTCFullYear():f=='MONTH'?q.getUTCMonth()+1:q.getUTCDate()}
return M}catch(e){return isE(e)?e:U}}
function rf(n,o){if(!n||typeof n!='object')return;if('k'in n){o.push(...n.k);return}if(n.l)rf(n.l,o);if(n.r)rf(n.r,o);if(n.a)for(let a of[].concat(n.a))rf(a,o)}
function fc(){let W=[...cells.keys()].filter(k=>cells.get(k).f),dp=new Map(),ok=new Set();for(let k of W){let o=[];rf(cells.get(k).ast,o);dp.set(k,o.filter(x=>cells.get(x)?.f))}for(let u of W){if(ok.has(u))continue;let s=[...dp.get(u)],sn=new Set(),cy=false;while(s.length){let v=s.pop();if(v===u){cy=true;break}if(ok.has(v)||sn.has(v))continue;sn.add(v);for(let w of dp.get(v))s.push(w)}cy?cyc.add(u):ok.add(u)}}
for(let id of readdirSync(I).sort()){let L=readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');cells=new Map();cyc=new Set();let F=[];for(let ln of L){if(!ln)continue;let t=ln.indexOf('\t'),r=ln.slice(0,t),ct=ln.slice(t+1),k=K(r.charCodeAt(0)-65,+r.slice(1));if(ct[0]=='='){let a;try{T=lex(ct.slice(1));p=0;a=pe(1)}catch(e){a=U}cells.set(k,{f:1,ast:a});F.push([k,r])}else cells.set(k,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}fc();let o='';for(let[k,r]of F){let v=cell(k);o+=r+'\t'+(v===null?'0':isN(v)?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.E)+'\n'}mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',o)}
