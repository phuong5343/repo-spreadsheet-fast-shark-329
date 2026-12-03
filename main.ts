import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const K=(c,r)=>c*1000+r,U={E:'#VALUE!'},D={E:'#DIV/0!'},N={E:'#NUM!'},R={E:'#REF!'},A={E:'#N/A'},M={E:'#NAME?'},C={E:'#CIRC!'},B=v=>v&&v.E,J=v=>v===+v,Q=(v,o)=>v??(J(o)?0:typeof o=='string'?'':false);
const Y=v=>{if(J(v))return v;if(typeof v=='boolean')return+v;if(v==null)return 0;if(B(v))return v;let s=v.trim(),q=s.at(-1)=='%';if(q)s=s.slice(0,-1);return/^[+-]?(\d*\.?\d+)(e[+-]?\d+)?$/i.test(s)?q?+s/100:+s:U};
const W=v=>v===null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':B(v)?v:+v.toPrecision(15)+'';
const V=v=>{if(typeof v=='boolean')return v;if(J(v))return!!v;if(v===null)return false;if(B(v))return v;return{true:true,false:false}[v.toLowerCase()]??U};
function cmp(a,b){a=Q(a,b);b=Q(b,a);let x=typeof a,y=typeof b;if(x!=y)return x=='number'||y=='boolean'?-1:1;if(x=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const lex=s=>{let T=[],X=/(\s)|(\d+(?:\.\d+)?)|"([^"]|"")*"|(\$?[a-z]\$?\d+)|([a-z]+)|(<>|<=|>=|.)/gi;for(let[,a,b,c,d,e,f]of s.matchAll(X)){if(a)continue;if(b)T.push(['n',+b]);else if(c!=null)T.push(['s',c.replace(/""/g,'"')]);else if(d){let q=d.replace(/\$/g,'').toUpperCase();T.push(['r',K(q.charCodeAt()-65,+q.slice(1))])}else if(e)T.push(['m',e.toUpperCase()]);else T.push(f)}return T}
let T=[],p=0;
const pk=()=>T[p],nx=()=>T[p++];
const pe=m=>{let t=pk(),l;if(t=='+'||t=='-'){nx();l={o:t,a:pe(6)}}else l=pa();while(pk()=='%'){nx();l={o:'%',a:l}}for(;;){let q=pk(),w='<=>=<>'.includes(q)?1:q=='&'?2:q=='+'||q=='-'?3:q=='*'||q=='/'?4:q=='^'?5:0;if(!w||w<m)break;nx();l={o:q,l,r:pe(w+1)}}return l}
function rg(a,b){let c=a/1e3|0,r=a%1e3,d=b/1e3|0,e=b%1e3,[x,X]=c<d?[c,d]:[d,c],y=r<e?r:e,Y=r>e?r:e,k=[];for(let j=y;j<=Y;j++)for(let i=x;i<=X;i++)k.push(K(i,j));return{k,w:X-x+1,h:Y-y+1,c:x,r:y,g:1}}
const pa=()=>{let t=nx();if(!t)return U;if('ns'.includes(t[0]))return{v:t[1]};if(t[0]=='r'){let q=t[1];if(pk()==':'){nx();let u=nx();return u?.[0]=='r'?rg(q,u[1]):U}return{k:[q],w:1,h:1,c:q/1e3|0,r:q%1e3}}if(t[0]=='('){let n=pe(1);pk()==')'&&nx();return n}if(t[0]!='m')return U;if(pk()=='('){nx();let a=[];while(pk()!=')'){a.push(pe(1));if(pk()!=',')break;nx()}pk()==')'&&nx();return{f:t[1],a}}return t[1]=='TRUE'?{v:true}:t[1]=='FALSE'?{v:false}:M}
let cells=new Map();
const cell=k=>{let c=cells.get(k);if(!c)return null;if(c.f&&!c.y){c.f=0;c.v=res(ev(c.ast))}return c.f?C:c.v}
const res=v=>v&&v.k?v.g?U:cell(v.k[0]):v;
function ar(o,a,b){if(o=='^'&&!a)return!b?N:b<0?D:0;let r={'+':a+b,'-':a-b,'*':a*b,'/':b?a/b:D,'^':a**b}[o];return isFinite(r)?r:N}
const ev=n=>{
if(B(n)||'v'in n)return n.v??n;if('k'in n)return n;if(n.f)return fn(n.f,n.a);
let l=res(ev(n.a||n.l));
if(n.a){if(B(l))return l;if(n.o=='+')return l;let v=Y(l);return B(v)?v:n.o=='-'?-v||0:v/100}
if(B(l))return l;let r=res(ev(n.r));if(B(r))return r;
if(n.o=='&')return W(l)+W(r);
if('+-*/^'.includes(n.o)){let a=Y(l);if(B(a))return a;let b=Y(r);return B(b)?b:ar(n.o,a,b)}
let c=cmp(l,r);return n.o=='='?c==0:n.o=='<>'?c!=0:eval('0'+n.o+'c')}
const Z=Math.trunc,E0=Date.UTC(1899,11,30),th=v=>{if(B(v))throw v;return v},vl=a=>th(res(ev(a))),nm=a=>th(Y(vl(a)));
function lk(v,L,t){let b=-1;for(let i=0,u;i<L.length;i++){u=cell(L[i]);if(u==null||B(u)||typeof u!=typeof v)continue;let c=cmp(u,v);if(!t&&!c)return i;if(t*c>0)break;if(t)b=i}return b}
function fn(f,G){try{
let a,c,d,e,g,h,i,m,n,q,r,s,t,u,v,w,x,y;
if(f[0]=='I'||f=='VLOOKUP'||f=='MATCH'){if(f=='VLOOKUP'?G.length<3||G.length>4:G.length<2||G.length>3)return U;g=f=='INDEX'?G[0]:G[1];if(f!='IF'&&!('k'in g))return U}
if('SUM AVERAGE MIN MAX COUNT CONCAT'.includes(f)){if(!G.length)return U;a=[];for(x of G){u='k'in x;for(v of u?x.k.map(cell):[res(ev(x))]){if(B(v)&&f!='COUNT')throw v;a.push([v,+!u])}}if(f=='CONCAT'){s='';for([v]of a)s+=W(v);return s}if(f=='COUNT'){n=0;for([v,u]of a)if(J(v)||u&&!B(Y(v)))n++;return n}s=0;n=0;d=1/0;e=-1/0;for([v,u]of a){if(u)v=th(Y(v));if(J(v)){s+=v;n++;d=v<d?v:d;e=v>e?v:e}}if(!isFinite(s)&&f[0]!='M')return N;return{SUM:s,AVERAGE:n?s/n:D,MIN:n?d:0,MAX:n?e:0}[f]}
if(f=='IF'){c=th(V(vl(G[0])));return c?vl(G[1]):G.length>2?vl(G[2]):false}
if(f[0]=='V'){h=vl(G[0]);if(h==null)return A;c=Z(nm(G[2]));if(c<1)return U;if(c>g.w)return R;i=lk(h,g.k.filter((_,k)=>!(k%g.w)),G.length>3?+th(V(vl(G[3]))):1);return i<0?A:cell(K(g.c+c-1,g.r+i))}
if(f[0]=='I'){r=Z(G.length>2?nm(G[1]):g.h==1&&g.w>1?1:nm(G[1]));w=Z(G.length>2?nm(G[2]):g.h==1&&g.w>1?nm(G[1]):1);if(r<1||w<1)return U;if(r>g.h||w>g.w)return R;return cell(K(g.c+w-1,g.r+r-1))}
if(f=='MATCH'){h=vl(G[0]);if(h==null)return A;t=G.length>2?Math.sign(Z(nm(G[2]))):1;if(g.h>1&&g.w>1)return A;i=lk(h,g.k,t);return i<0?A:i+1}
if(f[0]=='L'||f=='RIGHT'){if(!G.length||G.length>2||f=='LEN'&&G.length>1)return U;t=W(vl(G[0]));if(f=='LEN')return t.length;n=G.length>1?Z(nm(G[1])):1;if(n<0)return U;return f=='LEFT'?t.slice(0,n):n?t.slice(-n):''}
if(f=='DATE'){if(G.length!=3)return U;y=Z(nm(G[0]));m=nm(G[1]);d=nm(G[2]);if(y<1900||y>9999)return N;s=Math.round((Date.UTC(y,Z(m)-1,Z(d))-E0)/864e5);return s>=61&&s<=2958465?s:N}
if(f[0]=='Y'||f=='DAY'||f=='MONTH'){if(G.length!=1)return U;s=Math.floor(nm(G[0]));if(s<61||s>2958465)return N;q=new Date(E0+s*864e5);return f[0]=='Y'?q.getUTCFullYear():f[0]=='M'?q.getUTCMonth()+1:q.getUTCDate()}
return M}catch(e){return B(e)?e:U}}
function rf(n,o){if(!n)return;if('k'in n){o.push(...n.k);return}for(let x of[n.l,n.r])x&&rf(x,o);if(n.a)for(let a of[n.a].flat())rf(a,o)}
function fc(){let W=[...cells].filter(([,c])=>c.f),dp=new Map();for(let[k,c]of W){let o=[];rf(c.ast,o);dp.set(k,o.filter(x=>cells.get(x)?.f))}for(let[u]of W){let s=[...dp.get(u)],sn=[];while(s.length){let v=s.pop();if(v===u){cells.get(u).y=1;break}if(sn.includes(v))continue;sn.push(v);s.push(...dp.get(v))}}}
for(let id of fs.readdirSync(I).sort()){cells=new Map();let F=[];for(let ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[r,ct]=ln.split('\t'),k=K(r.charCodeAt()-65,+r.slice(1));if(ct[0]=='='){let a=U;try{T=lex(ct.slice(1));p=0;a=pe(1)}catch{}cells.set(k,{f:1,ast:a});F.push([k,r])}else cells.set(k,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct[0]=='T':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}fc();let o='';for(let[k,r]of F){let v=cell(k);o+=r+'\t'+(v==null?'0':J(v)?v+'':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.E)+'\n'}fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
