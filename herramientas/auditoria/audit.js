(function(){
var CFG=window.__CFG;
var PAL=['7A80A3','E28757','FECC52','8DC899','4D4E56','F7F8F9','FFFFFF'];
function parse(s){var m=s&&s.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(',').map(parseFloat);return{r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
function hex(c){return [c.r,c.g,c.b].map(function(v){return Math.round(v).toString(16).padStart(2,'0')}).join('').toUpperCase()}
function inPal(c){return PAL.some(function(p){var d=0;for(var i=0;i<3;i++)d+=Math.abs(parseInt(p.substr(i*2,2),16)-[c.r,c.g,c.b][i]);return d<=20})}
function gray(c){return Math.abs(c.r-c.g)<9&&Math.abs(c.g-c.b)<9}
var SIG=/^(SNI|BIP|RS|FNDR|FRIL|PMU|PMB|APR|CASEN|ICVU|UC|CCHC|FECU|FHL|IDH|ONU|SIMM|NIP|MIDESO|RSE|DT|PACCC|PBI|COVID|CBB|TPA|GORE|CORE|FPP|UF|IVA|MOP|SUBDERE|GRD|PDL|AIRES|INE|CMF|CNR|DOH|DOP|SERVIU|PRC|ZOIT|OMIL|PMGM|MC|CLM|HL|UCC)$/;
var out=[];
var slides=[].slice.call(document.querySelectorAll(CFG.sel)).filter(function(e){return getComputedStyle(e).display!=='none'});
slides.forEach(function(S,si){
  var sr=S.getBoundingClientRect(),W=sr.width,H=sr.height,iss=[],items=[],sizes={};
  var all=S.querySelectorAll('*');
  [].forEach.call(all,function(E){
    var cs=getComputedStyle(E);
    if(E.tagName==='CANVAS'||E.tagName==='IMG'||E.tagName==='SCRIPT'||E.tagName==='STYLE')return;
    var bg=parse(cs.backgroundColor);
    if(cs.boxShadow&&cs.boxShadow!=='none')iss.push({k:'sombra',t:(E.className+'').slice(0,20),v:cs.boxShadow.slice(0,40)});
    if(cs.filter&&/drop-shadow/.test(cs.filter))iss.push({k:'sombra',t:(E.className+'').slice(0,20),v:cs.filter});
    if(cs.backdropFilter&&cs.backdropFilter!=='none')iss.push({k:'vidrio',t:(E.className+'').slice(0,20),v:cs.backdropFilter});
    if(bg&&bg.a>0.02){ if(!inPal(bg)&&!(gray(bg)&&bg.a<1)) iss.push({k:'fondo-fuera-paleta',t:(E.className+'').slice(0,20),v:hex(bg)+(bg.a<1?' a'+bg.a:'')}); }
    var r=parseFloat(cs.borderTopLeftRadius)||0; var er=E.getBoundingClientRect();
    if(r>8&&bg&&bg.a>0.3&&er.width>60&&er.height>40&&er.width<W*0.98) iss.push({k:'caja-redondeada',t:(E.className+'').slice(0,20),v:r+'px '+Math.round(er.width)+'x'+Math.round(er.height)});
    var tn=[].filter.call(E.childNodes,function(n){return n.nodeType===3&&n.textContent.trim().length>0});
    if(!tn.length)return;
    var fam=cs.fontFamily; if(/Material/.test(fam))return;
    var rg=document.createRange(),L=1e9,T=1e9,R=-1e9,B=-1e9,txt='';
    tn.forEach(function(n){rg.selectNodeContents(n);[].forEach.call(rg.getClientRects(),function(q){if(q.width<1)return;L=Math.min(L,q.left);T=Math.min(T,q.top);R=Math.max(R,q.right);B=Math.max(B,q.bottom)});txt+=n.textContent.trim()+' '});
    if(L>1e8)return;
    var vis=cs.visibility!=='hidden'&&cs.display!=='none'&&parseFloat(cs.opacity)>0.05; if(!vis)return;
    var fs=Math.round(parseFloat(cs.fontSize)*10)/10, fw=parseInt(cs.fontWeight);
    var col=parse(cs.color); var item={t:txt.trim().slice(0,38),fs:fs,fw:fw,l:L-sr.left,t0:T-sr.top,r:R-sr.left,b:B-sr.top,col:col?hex(col):'',el:E};
    items.push(item); sizes[fs]=(sizes[fs]||0)+1;
    if([300,400,500,600,700].indexOf(fw)<0)iss.push({k:'peso',t:item.t,v:fw});
    if(fw===300&&fs<22)iss.push({k:'light-en-texto-corrido',t:item.t,v:fs+'px'});
    var ls=parseFloat(cs.letterSpacing); if(!isNaN(ls)&&ls>0.3)iss.push({k:'tracking-abierto',t:item.t,v:cs.letterSpacing});
    if(cs.textTransform==='uppercase')iss.push({k:'mayusculas',t:item.t,v:'text-transform'});
    var words=txt.split(/\s+/).filter(function(w){return /^[A-ZÁÉÍÓÚÑ]{4,}[.,:;]?$/.test(w)&&!SIG.test(w.replace(/[.,:;]/g,''))});
    if(words.length)iss.push({k:'mayusculas',t:item.t,v:words.join(' ')});
    if(!/Montserrat/.test(fam))iss.push({k:'fuente',t:item.t,v:fam.slice(0,30)});
    if(col&&col.a>0.05&&!inPal(col)&&!gray(col))iss.push({k:'color-texto-fuera-paleta',t:item.t,v:hex(col)});
    var lh=parseFloat(cs.lineHeight); if(!isNaN(lh)&&(B-T)>lh*1.7&&lh/fs<1.18)iss.push({k:'interlineado-apretado',t:item.t,v:(lh/fs).toFixed(2)});
    if(CFG.scale&&fs>CFG.min&&CFG.scale.every(function(x){return Math.abs(x-fs)>0.6}))iss.push({k:'fuera-de-escala',t:item.t,v:fs+'px'});
    if(fs<11)iss.push({k:'texto-muy-chico',t:item.t,v:fs+'px'});
  });
  var M=CFG.m;
  items.forEach(function(it){
    if(it.l<M-1.5||it.r>W-M+1.5)iss.push({k:'margen-x',t:it.t,v:'izq '+it.l.toFixed(0)+' der '+(W-it.r).toFixed(0)});
    if(it.b>H-CFG.my&&!/folio/.test(it.el.className+it.el.parentNode.className))iss.push({k:'margen-inf',t:it.t,v:'inf '+(H-it.b).toFixed(0)});
  });
  for(var i=0;i<items.length;i++)for(var j=i+1;j<items.length;j++){
    var a=items[i],b=items[j]; if(a.el.contains(b.el)||b.el.contains(a.el))continue;
    var w=Math.min(a.r,b.r)-Math.max(a.l,b.l),h=Math.min(a.b,b.b)-Math.max(a.t0,b.t0);
    if(w>6&&h>6&&w*h>60)iss.push({k:'solape-texto',t:a.t+' // '+b.t,v:Math.round(w)+'x'+Math.round(h)});
  }
  // interlineado desigual entre párrafos hermanos del mismo tamaño
  var byParent=new Map();
  items.forEach(function(it){var cs=getComputedStyle(it.el),lh=parseFloat(cs.lineHeight);if(isNaN(lh))return;var multi=(it.b-it.t0)>lh*1.6;var p=it.el.parentNode;if(!byParent.has(p))byParent.set(p,[]);byParent.get(p).push({t:it.t,fs:it.fs,r:lh/it.fs,multi:multi,el:it.el})});
  byParent.forEach(function(arr){for(var i=0;i<arr.length;i++)for(var j=i+1;j<arr.length;j++){var a=arr[i],b=arr[j];if(Math.abs(a.fs-b.fs)<=1&&(a.multi||b.multi)&&Math.abs(a.r-b.r)>0.06)iss.push({k:'interlineado-desigual',t:a.t+' // '+b.t,v:a.r.toFixed(2)+' vs '+b.r.toFixed(2)})}});
  // líneas consecutivas de un mismo titular con tamaños distintos (en las referencias de Antonio comparten tamaño)
  for(var i2=0;i2<items.length;i2++)for(var j2=0;j2<items.length;j2++){var a=items[i2],b=items[j2];
    var gap=b.t0-a.b; var r=a.fs/b.fs;
    if(i2!==j2&&Math.abs(a.l-b.l)<8&&gap>-4&&gap<0.8*Math.max(a.fs,b.fs)&&r>1.04&&r<1.45&&a.fs>=26&&(a.fs-b.fs)>=3)iss.push({k:'tamaño-distinto-en-titular',t:a.t+' ['+a.fs+'] // '+b.t+' ['+b.fs+']',v:a.fs+' vs '+b.fs})}
  var colmis=[];
  if(CFG.cols){var cw=(W-2*72-11*24)/12;var starts=[];for(var c=0;c<12;c++)starts.push(72+c*(cw+24));
    items.forEach(function(it){var d=Math.min.apply(null,starts.map(function(s){return Math.abs(it.l-s)}));if(d>3&&it.l<W-200)colmis.push(it.t+' l='+it.l.toFixed(1)+' d='+d.toFixed(1))})}
  out.push({i:si,w:Math.round(W),h:Math.round(H),n:items.length,sizes:sizes,iss:iss,colmis:colmis.slice(0,14)});
});
var pre=document.createElement('pre');pre.id='__audit';pre.textContent=JSON.stringify(out);document.body.appendChild(pre);
})();
