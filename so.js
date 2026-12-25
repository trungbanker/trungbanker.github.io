/* Ghi cách đọc số dưới câu tiếng Pháp và tiếng Trung; giữ nguyên chữ số. */
(function(root){
var U="zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf".split(" ");
var T={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"};
function f99(n){
 if(n<20)return U[n];
 var t=Math.floor(n/10),u=n%10;
 if(t===7||t===9){u+=10;t--}
 if(t===8){return u===0?"quatre-vingts":"quatre-vingt-"+U[u]}
 if(u===0)return T[t];
 if((u===1||u===11)&&t<8)return T[t]+" et "+U[u];
 return T[t]+"-"+U[u];
}
function f999(n){
 var c=Math.floor(n/100),r=n%100,s=[];
 if(c)s.push(c===1?"cent":U[c]+" cent"+(r?"":"s"));
 if(r)s.push(f99(r));
 return s.join(" ");
}
function fr(n){
 if(n===0)return "zéro";
 var s=[],m=Math.floor(n/1e9);
 if(m){s.push(fr(m)+" milliard"+(m>1?"s":""));n%=1e9}
 m=Math.floor(n/1e6);
 if(m){s.push(f999(m)+" million"+(m>1?"s":""));n%=1e6}
 m=Math.floor(n/1000);
 if(m){s.push(m===1?"mille":f999(m).replace(/(cent|vingt)s$/,"$1")+" mille");n%=1000}
 if(n)s.push(f999(n));
 return s.join(" ");
}
var D="零一二三四五六七八九",DP="líng yī èr sān sì wǔ liù qī bā jiǔ".split(" ");
function z4(n){ /* 0-9999 -> [[hán,pinyin]] */
 var out=[],zero=false,units=[[1000,"千","qiān"],[100,"百","bǎi"],[10,"十","shí"],[1,"",""]];
 units.forEach(function(x){
  var d=Math.floor(n/x[0])%10;
  if(!d){if(out.length)zero=true;return}
  if(zero){out.push(["零","líng"]);zero=false}
  out.push([D[d]+x[1],DP[d]+(x[2]?" "+x[2]:"")]);
 });
 return out;
}
function zh(n){
 if(n===0)return ["零","líng"];
 var out=[],parts=[[1e8,"亿","yì"],[1e4,"万","wàn"],[1,"",""]],started=false,gap=false;
 parts.forEach(function(x){
  var g=Math.floor(n/x[0])%10000;
  if(!g){if(started)gap=true;return}
  if(started&&(gap||g<1000))out.push(["零","líng"]);
  out=out.concat(z4(g));if(x[1])out.push([x[1],x[2]]);started=true;gap=false;
 });
 if(n>=10&&n<20||(out[0]&&out[0][0]==="一十")){out[0]=["十","shí"]}
 return [out.map(function(a){return a[0]}).join(""),out.map(function(a){return a[1]}).join(" ")];
}
function digits(s){return [s.split("").map(function(c){return D[+c]}).join(""),s.split("").map(function(c){return DP[+c]}).join(" ")]}
function join(){var a=[].slice.call(arguments);return [a.map(function(x){return x[0]}).join(""),a.map(function(x){return x[1]}).join(" ")]}
var SUB=/^(103|143|186|188|189|190|191|300|309|400|407|408|417|462|482|485|489|491|494|500|590|600|801|804|820|858|870|887)$/;
var MOIS="janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" ");
var SEP="[ \\u00a0\\u202f]";
function read(text,lang){
 var res=[],seen={};
 function add(k,v){if(!seen[k]){seen[k]=1;res.push(k+" → "+v)}}
 var isZh=lang==="zh";
 /* ngày dd/mm/yyyy và mm/yyyy */
 text=text.replace(/(?:(\d{1,2})\/)?(\d{1,2})\/((?:19|20)\d\d)/g,function(k,d,m,y){
  if(+m<1||+m>12)return k;
  if(isZh){var p=[digits(y),["年","nián"],zh(+m),["月","yuè"]];if(d)p.push(zh(+d),["日","rì"]);var r=join.apply(null,p);add(k,r[0]+"（"+r[1]+"）")}
  else add(k,(d?(+d===1?"premier":fr(+d))+" ":"")+MOIS[m-1]+" "+fr(+y));
  return " ";
 });
 if(isZh)text=text.replace(/((?:19|20)\d\d)年(?:(\d{1,2})月(?:(\d{1,2})日)?)?/g,function(k,y,m,d){
  var p=[digits(y),["年","nián"]];if(m)p.push(zh(+m),["月","yuè"]);if(d)p.push(zh(+d),["日","rì"]);var r=join.apply(null,p);add(k,r[0]+"（"+r[1]+"）");return " ";
 });
 /* số điện thoại: đọc từng số */
 text=text.replace(/\b0\d{3}[ ·.]{1,3}\d{3}[ ·.]{1,3}\d{3}\b/g,function(k){
  var s=k.replace(/\D/g,"");
  if(isZh){var r=digits(s);add(k,r[0]+"（"+r[1]+"）")}else add(k,s.split("").map(function(c){return U[+c]}).join(" "));
  return " ";
 });
 var re=isZh?/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g
  :new RegExp("\\d{1,3}(?:(?:"+SEP+"|[,.])\\d{3}(?!\\d))+(?:,\\d+)?|\\d+(?:[,.]\\d+)?","g");
 var m;
 while((m=re.exec(text))){
  var k=m[0],before=text.slice(Math.max(0,m.index-6),m.index),after=text.slice(m.index+k.length,m.index+k.length+12);
  var pct=/^\s?%/.test(after),num,dec="";
  if(isZh){var q=k.replace(/,/g,"").split(".");num=+q[0];dec=q[1]||""}
  else{var c=k.replace(/[ \u00a0\u202f]/g,"").replace(/[,.](?=\d{3}(?!\d))/g,"").split(/[,.]/);num=+c[0];dec=c[1]||""}
  if(num>=1e12)continue;
  var key=k+(pct?" %":"");
  if(isZh){
   var r;
   if(/^(19|20)\d\d$/.test(k)&&/^年/.test(after))r=digits(k),key=k+"年",r=join(r,["年","nián"]);
   else if(SUB.test(k)&&!/(AUD|\$)\s?$/.test(before)&&!/^\s?(澳元|美元|元)/.test(after))r=digits(k);
   else{
    r=zh(num);
    if(num===2&&!dec&&/^\s?(个|周|年|小时|人|次|天|万)/.test(after))r=["两","liǎng"];
    if(dec)r=join(r,["点","diǎn"],digits(dec));
    if(pct)r=join(["百分之","bǎi fēn zhī"],r);
    var w=after.match(/^\s?(万|亿)/);if(w){r=join(r,w[1]==="万"?["万","wàn"]:["亿","yì"]);key=k+w[1]}
   }
   add(key,r[0]+"（"+r[1]+"）");
  }else{
   var s;
   if(/^(er|re)\b/.test(after)&&num===1){key=k+after.match(/^(er|re)/)[0];s=after.indexOf("re")===0?"première":"premier"}
   else if(/^e\b/.test(after)){key=k+"e";s=fr(num).replace(/s$/,"").replace(/e$/,"").replace(/f$/,"v").replace(/q$/,"qu")+"ième";if(num===5)s="cinquième"}
   else{
    s=fr(num);
    if(/^\s(heure|année|semaine|personne|quinzaine|fois)/.test(after))s=s.replace(/un$/,"une");
    if(dec){var z="";while(dec.charAt(0)==="0"){z+="zéro ";dec=dec.slice(1)}s+=" virgule "+(z+(dec?fr(+dec):"")).trim()}
    if(pct)s+=" pour cent";
   }
   add(key,s);
  }
 }
 return res;
}
if(typeof module!=="undefined"){module.exports={fr:fr,zh:zh,read:read};return}
function mark(){
 var page=(document.documentElement.lang||"").slice(0,2);
 var sel='[lang^="zh"],[lang^="fr"]'+(page==="zh"||page==="fr"?",h2:not([lang]),h3:not([lang])":"");
 var els=document.body.querySelectorAll(sel);
 [].forEach.call(els,function(el){
  if(el.closest("button,nav,option,select")||el.querySelector('[lang]'))return;
  var c=el.cloneNode(true);c.querySelectorAll(".py").forEach(function(p){p.remove()});
  var t=c.textContent,v=/\d/.test(t)?read(t,(el.lang||page).slice(0,2)).join("\n"):"";
  if(v){if(el.getAttribute("data-so")!==v)el.setAttribute("data-so",v)}else el.removeAttribute("data-so");
 });
}
function start(){
 var st=document.createElement("style");
 st.textContent='[data-so]::after{content:attr(data-so);display:block;white-space:pre-line;font-size:.82em;font-style:italic;font-weight:400;color:#8a6a2a;margin:2px 0 4px;line-height:1.5}.hero2 [data-so]::after,header [data-so]::after{color:#e6d3a8}';
 document.head.appendChild(st);mark();
 var wait;new MutationObserver(function(){clearTimeout(wait);wait=setTimeout(mark,80)}).observe(document.body,{childList:true,subtree:true,characterData:true});
 new MutationObserver(mark).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})(this);
