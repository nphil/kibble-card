var Ff=Object.create;var xr=Object.defineProperty;var Df=Object.getOwnPropertyDescriptor;var Hf=Object.getOwnPropertyNames;var zf=Object.getPrototypeOf,Nf=Object.prototype.hasOwnProperty;var Bf=(i,r)=>()=>(i&&(r=i(i=0)),r);var S=(i,r)=>()=>(r||i((r={exports:{}}).exports,r),r.exports),jf=(i,r)=>{for(var e in r)xr(i,e,{get:r[e],enumerable:!0})},zl=(i,r,e,t)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of Hf(r))!Nf.call(i,n)&&n!==e&&xr(i,n,{get:()=>r[n],enumerable:!(t=Df(r,n))||t.enumerable});return i};var qf=(i,r,e)=>(e=i!=null?Ff(zf(i)):{},zl(r||!i||!i.__esModule?xr(e,"default",{value:i,enumerable:!0}):e,i)),Bt=i=>zl(xr({},"__esModule",{value:!0}),i);var Nn=S(rt=>{"use strict";Object.defineProperty(rt,"__esModule",{value:!0});rt.ERROR_PACKET=rt.PACKET_TYPES_REVERSE=rt.PACKET_TYPES=void 0;var $e=Object.create(null);rt.PACKET_TYPES=$e;$e.open="0";$e.close="1";$e.ping="2";$e.pong="3";$e.message="4";$e.upgrade="5";$e.noop="6";var Gp=Object.create(null);rt.PACKET_TYPES_REVERSE=Gp;Object.keys($e).forEach(i=>{Gp[$e[i]]=i});var Hb={type:"error",data:"parser error"};rt.ERROR_PACKET=Hb});var tu=S(Xi=>{"use strict";Object.defineProperty(Xi,"__esModule",{value:!0});Xi.encodePacket=void 0;Xi.encodePacketToBinary=Nb;var zb=Nn(),Zp=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Xp=typeof ArrayBuffer=="function",Jp=i=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(i):i&&i.buffer instanceof ArrayBuffer,eu=({type:i,data:r},e,t)=>Zp&&r instanceof Blob?e?t(r):Qp(r,t):Xp&&(r instanceof ArrayBuffer||Jp(r))?e?t(r):Qp(new Blob([r]),t):t(zb.PACKET_TYPES[i]+(r||""));Xi.encodePacket=eu;var Qp=(i,r)=>{let e=new FileReader;return e.onload=function(){let t=e.result.split(",")[1];r("b"+(t||""))},e.readAsDataURL(i)};function Yp(i){return i instanceof Uint8Array?i:i instanceof ArrayBuffer?new Uint8Array(i):new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}var Jo;function Nb(i,r){if(Zp&&i.data instanceof Blob)return i.data.arrayBuffer().then(Yp).then(r);if(Xp&&(i.data instanceof ArrayBuffer||Jp(i.data)))return r(Yp(i.data));eu(i,!1,e=>{Jo||(Jo=new TextEncoder),r(Jo.encode(e))})}});var iu=S(li=>{"use strict";Object.defineProperty(li,"__esModule",{value:!0});li.decode=li.encode=void 0;var ai="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ji=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let i=0;i<ai.length;i++)Ji[ai.charCodeAt(i)]=i;var Bb=i=>{let r=new Uint8Array(i),e,t=r.length,n="";for(e=0;e<t;e+=3)n+=ai[r[e]>>2],n+=ai[(r[e]&3)<<4|r[e+1]>>4],n+=ai[(r[e+1]&15)<<2|r[e+2]>>6],n+=ai[r[e+2]&63];return t%3===2?n=n.substring(0,n.length-1)+"=":t%3===1&&(n=n.substring(0,n.length-2)+"=="),n};li.encode=Bb;var jb=i=>{let r=i.length*.75,e=i.length,t,n=0,s,o,a,d;i[i.length-1]==="="&&(r--,i[i.length-2]==="="&&r--);let u=new ArrayBuffer(r),h=new Uint8Array(u);for(t=0;t<e;t+=4)s=Ji[i.charCodeAt(t)],o=Ji[i.charCodeAt(t+1)],a=Ji[i.charCodeAt(t+2)],d=Ji[i.charCodeAt(t+3)],h[n++]=s<<2|o>>4,h[n++]=(o&15)<<4|a>>2,h[n++]=(a&3)<<6|d&63;return u};li.decode=jb});var nu=S(jn=>{"use strict";Object.defineProperty(jn,"__esModule",{value:!0});jn.decodePacket=void 0;var Bn=Nn(),qb=iu(),Ub=typeof ArrayBuffer=="function",Vb=(i,r)=>{if(typeof i!="string")return{type:"message",data:ru(i,r)};let e=i.charAt(0);return e==="b"?{type:"message",data:Wb(i.substring(1),r)}:Bn.PACKET_TYPES_REVERSE[e]?i.length>1?{type:Bn.PACKET_TYPES_REVERSE[e],data:i.substring(1)}:{type:Bn.PACKET_TYPES_REVERSE[e]}:Bn.ERROR_PACKET};jn.decodePacket=Vb;var Wb=(i,r)=>{if(Ub){let e=(0,qb.decode)(i);return ru(e,r)}else return{base64:!0,data:i}},ru=(i,r)=>{switch(r){case"blob":return i instanceof Blob?i:new Blob([i]);case"arraybuffer":default:return i instanceof ArrayBuffer?i:i.buffer}}});var di=S(se=>{"use strict";Object.defineProperty(se,"__esModule",{value:!0});se.decodePayload=se.decodePacket=se.encodePayload=se.encodePacket=se.protocol=void 0;se.createPacketEncoderStream=Qb;se.createPacketDecoderStream=Yb;var ta=tu();Object.defineProperty(se,"encodePacket",{enumerable:!0,get:function(){return ta.encodePacket}});var ia=nu();Object.defineProperty(se,"decodePacket",{enumerable:!0,get:function(){return ia.decodePacket}});var su=Nn(),ou="",Kb=(i,r)=>{let e=i.length,t=new Array(e),n=0;i.forEach((s,o)=>{(0,ta.encodePacket)(s,!1,a=>{t[o]=a,++n===e&&r(t.join(ou))})})};se.encodePayload=Kb;var Gb=(i,r)=>{let e=i.split(ou),t=[];for(let n=0;n<e.length;n++){let s=(0,ia.decodePacket)(e[n],r);if(t.push(s),s.type==="error")break}return t};se.decodePayload=Gb;function Qb(){return new TransformStream({transform(i,r){(0,ta.encodePacketToBinary)(i,e=>{let t=e.length,n;if(t<126)n=new Uint8Array(1),new DataView(n.buffer).setUint8(0,t);else if(t<65536){n=new Uint8Array(3);let s=new DataView(n.buffer);s.setUint8(0,126),s.setUint16(1,t)}else{n=new Uint8Array(9);let s=new DataView(n.buffer);s.setUint8(0,127),s.setBigUint64(1,BigInt(t))}i.data&&typeof i.data!="string"&&(n[0]|=128),r.enqueue(n),r.enqueue(e)})}})}var ea;function qn(i){return i.reduce((r,e)=>r+e.length,0)}function Un(i,r){if(i[0].length===r)return i.shift();let e=new Uint8Array(r),t=0;for(let n=0;n<r;n++)e[n]=i[0][t++],t===i[0].length&&(i.shift(),t=0);return i.length&&t<i[0].length&&(i[0]=i[0].slice(t)),e}function Yb(i,r){ea||(ea=new TextDecoder);let e=[],t=0,n=-1,s=!1;return new TransformStream({transform(o,a){for(e.push(o);;){if(t===0){if(qn(e)<1)break;let d=Un(e,1);s=(d[0]&128)===128,n=d[0]&127,n<126?t=3:n===126?t=1:t=2}else if(t===1){if(qn(e)<2)break;let d=Un(e,2);n=new DataView(d.buffer,d.byteOffset,d.length).getUint16(0),t=3}else if(t===2){if(qn(e)<8)break;let d=Un(e,8),u=new DataView(d.buffer,d.byteOffset,d.length),h=u.getUint32(0);if(h>Math.pow(2,21)-1){a.enqueue(su.ERROR_PACKET);break}n=h*Math.pow(2,32)+u.getUint32(4),t=3}else{if(qn(e)<n)break;let d=Un(e,n);a.enqueue((0,ia.decodePacket)(s?d:ea.decode(d),r)),t=0}if(n===0||n>i){a.enqueue(su.ERROR_PACKET);break}}}})}se.protocol=4});var Vn=S(au=>{au.Emitter=ie;function ie(i){if(i)return Zb(i)}function Zb(i){for(var r in ie.prototype)i[r]=ie.prototype[r];return i}ie.prototype.on=ie.prototype.addEventListener=function(i,r){return this._callbacks=this._callbacks||{},(this._callbacks["$"+i]=this._callbacks["$"+i]||[]).push(r),this};ie.prototype.once=function(i,r){function e(){this.off(i,e),r.apply(this,arguments)}return e.fn=r,this.on(i,e),this};ie.prototype.off=ie.prototype.removeListener=ie.prototype.removeAllListeners=ie.prototype.removeEventListener=function(i,r){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+i];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+i],this;for(var t,n=0;n<e.length;n++)if(t=e[n],t===r||t.fn===r){e.splice(n,1);break}return e.length===0&&delete this._callbacks["$"+i],this};ie.prototype.emit=function(i){this._callbacks=this._callbacks||{};for(var r=new Array(arguments.length-1),e=this._callbacks["$"+i],t=1;t<arguments.length;t++)r[t-1]=arguments[t];if(e){e=e.slice(0);for(var t=0,n=e.length;t<n;++t)e[t].apply(this,r)}return this};ie.prototype.emitReserved=ie.prototype.emit;ie.prototype.listeners=function(i){return this._callbacks=this._callbacks||{},this._callbacks["$"+i]||[]};ie.prototype.hasListeners=function(i){return!!this.listeners(i).length}});var Et=S(Ue=>{"use strict";Object.defineProperty(Ue,"__esModule",{value:!0});Ue.defaultBinaryType=Ue.globalThisShim=Ue.nextTick=void 0;Ue.createCookieJar=Xb;Ue.nextTick=typeof Promise=="function"&&typeof Promise.resolve=="function"?r=>Promise.resolve().then(r):(r,e)=>e(r,0);Ue.globalThisShim=typeof self<"u"?self:typeof window<"u"?window:Function("return this")();Ue.defaultBinaryType="arraybuffer";function Xb(){}});var At=S(ci=>{"use strict";Object.defineProperty(ci,"__esModule",{value:!0});ci.pick=Jb;ci.installTimerFunctions=ig;ci.byteLength=ng;ci.randomString=og;var nt=Et();function Jb(i,...r){return r.reduce((e,t)=>(i.hasOwnProperty(t)&&(e[t]=i[t]),e),{})}var eg=nt.globalThisShim.setTimeout,tg=nt.globalThisShim.clearTimeout;function ig(i,r){r.useNativeTimers?(i.setTimeoutFn=eg.bind(nt.globalThisShim),i.clearTimeoutFn=tg.bind(nt.globalThisShim)):(i.setTimeoutFn=nt.globalThisShim.setTimeout.bind(nt.globalThisShim),i.clearTimeoutFn=nt.globalThisShim.clearTimeout.bind(nt.globalThisShim))}var rg=1.33;function ng(i){return typeof i=="string"?sg(i):Math.ceil((i.byteLength||i.size)*rg)}function sg(i){let r=0,e=0;for(let t=0,n=i.length;t<n;t++)r=i.charCodeAt(t),r<128?e+=1:r<2048?e+=2:r<55296||r>=57344?e+=3:(t++,e+=4);return e}function og(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}});var ra=S(Wn=>{"use strict";Object.defineProperty(Wn,"__esModule",{value:!0});Wn.encode=ag;Wn.decode=lg;function ag(i){let r="";for(let e in i)i.hasOwnProperty(e)&&(r.length&&(r+="&"),r+=encodeURIComponent(e)+"="+encodeURIComponent(i[e]));return r}function lg(i){let r={},e=i.split("&");for(let t=0,n=e.length;t<n;t++){let s=e[t].split("=");r[decodeURIComponent(s[0])]=decodeURIComponent(s[1])}return r}});var du=S((dk,lu)=>{var pi=1e3,ui=pi*60,hi=ui*60,Pt=hi*24,dg=Pt*7,cg=Pt*365.25;lu.exports=function(i,r){r=r||{};var e=typeof i;if(e==="string"&&i.length>0)return pg(i);if(e==="number"&&isFinite(i))return r.long?hg(i):ug(i);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(i))};function pg(i){if(i=String(i),!(i.length>100)){var r=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(i);if(r){var e=parseFloat(r[1]),t=(r[2]||"ms").toLowerCase();switch(t){case"years":case"year":case"yrs":case"yr":case"y":return e*cg;case"weeks":case"week":case"w":return e*dg;case"days":case"day":case"d":return e*Pt;case"hours":case"hour":case"hrs":case"hr":case"h":return e*hi;case"minutes":case"minute":case"mins":case"min":case"m":return e*ui;case"seconds":case"second":case"secs":case"sec":case"s":return e*pi;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return e;default:return}}}}function ug(i){var r=Math.abs(i);return r>=Pt?Math.round(i/Pt)+"d":r>=hi?Math.round(i/hi)+"h":r>=ui?Math.round(i/ui)+"m":r>=pi?Math.round(i/pi)+"s":i+"ms"}function hg(i){var r=Math.abs(i);return r>=Pt?Kn(i,r,Pt,"day"):r>=hi?Kn(i,r,hi,"hour"):r>=ui?Kn(i,r,ui,"minute"):r>=pi?Kn(i,r,pi,"second"):i+" ms"}function Kn(i,r,e,t){var n=r>=e*1.5;return Math.round(i/e)+" "+t+(n?"s":"")}});var pu=S((ck,cu)=>{function fg(i){e.debug=e,e.default=e,e.coerce=d,e.disable=o,e.enable=n,e.enabled=a,e.humanize=du(),e.destroy=u,Object.keys(i).forEach(h=>{e[h]=i[h]}),e.names=[],e.skips=[],e.formatters={};function r(h){let p=0;for(let f=0;f<h.length;f++)p=(p<<5)-p+h.charCodeAt(f),p|=0;return e.colors[Math.abs(p)%e.colors.length]}e.selectColor=r;function e(h){let p,f=null,m,b;function v(...g){if(!v.enabled)return;let k=v,I=Number(new Date),T=I-(p||I);k.diff=T,k.prev=p,k.curr=I,p=I,g[0]=e.coerce(g[0]),typeof g[0]!="string"&&g.unshift("%O");let M=0;g[0]=g[0].replace(/%([a-zA-Z%])/g,(Q,w)=>{if(Q==="%%")return"%";M++;let E=e.formatters[w];if(typeof E=="function"){let O=g[M];Q=E.call(k,O),g.splice(M,1),M--}return Q}),e.formatArgs.call(k,g),(k.log||e.log).apply(k,g)}return v.namespace=h,v.useColors=e.useColors(),v.color=e.selectColor(h),v.extend=t,v.destroy=e.destroy,Object.defineProperty(v,"enabled",{enumerable:!0,configurable:!1,get:()=>f!==null?f:(m!==e.namespaces&&(m=e.namespaces,b=e.enabled(h)),b),set:g=>{f=g}}),typeof e.init=="function"&&e.init(v),v}function t(h,p){let f=e(this.namespace+(typeof p>"u"?":":p)+h);return f.log=this.log,f}function n(h){e.save(h),e.namespaces=h,e.names=[],e.skips=[];let p=(typeof h=="string"?h:"").trim().replace(/\s+/g,",").split(",").filter(Boolean);for(let f of p)f[0]==="-"?e.skips.push(f.slice(1)):e.names.push(f)}function s(h,p){let f=0,m=0,b=-1,v=0;for(;f<h.length;)if(m<p.length&&(p[m]===h[f]||p[m]==="*"))p[m]==="*"?(b=m,v=f,m++):(f++,m++);else if(b!==-1)m=b+1,v++,f=v;else return!1;for(;m<p.length&&p[m]==="*";)m++;return m===p.length}function o(){let h=[...e.names,...e.skips.map(p=>"-"+p)].join(",");return e.enable(""),h}function a(h){for(let p of e.skips)if(s(h,p))return!1;for(let p of e.names)if(s(h,p))return!0;return!1}function d(h){return h instanceof Error?h.stack||h.message:h}function u(){console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")}return e.enable(e.load()),e}cu.exports=fg});var Lt=S((oe,Gn)=>{oe.formatArgs=bg;oe.save=gg;oe.load=_g;oe.useColors=mg;oe.storage=vg();oe.destroy=(()=>{let i=!1;return()=>{i||(i=!0,console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))}})();oe.colors=["#0000CC","#0000FF","#0033CC","#0033FF","#0066CC","#0066FF","#0099CC","#0099FF","#00CC00","#00CC33","#00CC66","#00CC99","#00CCCC","#00CCFF","#3300CC","#3300FF","#3333CC","#3333FF","#3366CC","#3366FF","#3399CC","#3399FF","#33CC00","#33CC33","#33CC66","#33CC99","#33CCCC","#33CCFF","#6600CC","#6600FF","#6633CC","#6633FF","#66CC00","#66CC33","#9900CC","#9900FF","#9933CC","#9933FF","#99CC00","#99CC33","#CC0000","#CC0033","#CC0066","#CC0099","#CC00CC","#CC00FF","#CC3300","#CC3333","#CC3366","#CC3399","#CC33CC","#CC33FF","#CC6600","#CC6633","#CC9900","#CC9933","#CCCC00","#CCCC33","#FF0000","#FF0033","#FF0066","#FF0099","#FF00CC","#FF00FF","#FF3300","#FF3333","#FF3366","#FF3399","#FF33CC","#FF33FF","#FF6600","#FF6633","#FF9900","#FF9933","#FFCC00","#FFCC33"];function mg(){if(typeof window<"u"&&window.process&&(window.process.type==="renderer"||window.process.__nwjs))return!0;if(typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))return!1;let i;return typeof document<"u"&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<"u"&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<"u"&&navigator.userAgent&&(i=navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/))&&parseInt(i[1],10)>=31||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)}function bg(i){if(i[0]=(this.useColors?"%c":"")+this.namespace+(this.useColors?" %c":" ")+i[0]+(this.useColors?"%c ":" ")+"+"+Gn.exports.humanize(this.diff),!this.useColors)return;let r="color: "+this.color;i.splice(1,0,r,"color: inherit");let e=0,t=0;i[0].replace(/%[a-zA-Z%]/g,n=>{n!=="%%"&&(e++,n==="%c"&&(t=e))}),i.splice(t,0,r)}oe.log=console.debug||console.log||(()=>{});function gg(i){try{i?oe.storage.setItem("debug",i):oe.storage.removeItem("debug")}catch{}}function _g(){let i;try{i=oe.storage.getItem("debug")||oe.storage.getItem("DEBUG")}catch{}return!i&&typeof process<"u"&&"env"in process&&(i=process.env.DEBUG),i}function vg(){try{return localStorage}catch{}}Gn.exports=pu()(oe);var{formatters:yg}=Gn.exports;yg.j=function(i){try{return JSON.stringify(i)}catch(r){return"[UnexpectedJSONParseError]: "+r.message}}});var er=S(st=>{"use strict";var xg=st&&st.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(st,"__esModule",{value:!0});st.Transport=st.TransportError=void 0;var wg=di(),kg=Vn(),Cg=At(),$g=ra(),Sg=xg(Lt()),Tg=(0,Sg.default)("engine.io-client:transport"),Qn=class extends Error{constructor(r,e,t){super(r),this.description=e,this.context=t,this.type="TransportError"}};st.TransportError=Qn;var na=class extends kg.Emitter{constructor(r){super(),this.writable=!1,(0,Cg.installTimerFunctions)(this,r),this.opts=r,this.query=r.query,this.socket=r.socket,this.supportsBinary=!r.forceBase64}onError(r,e,t){return super.emitReserved("error",new Qn(r,e,t)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(r){this.readyState==="open"?this.write(r):Tg("transport is not open, discarding packets")}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(r){let e=(0,wg.decodePacket)(r,this.socket.binaryType);this.onPacket(e)}onPacket(r){super.emitReserved("packet",r)}onClose(r){this.readyState="closed",super.emitReserved("close",r)}pause(r){}createUri(r,e={}){return r+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){let r=this.opts.hostname;return r.indexOf(":")===-1?r:"["+r+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(r){let e=(0,$g.encode)(r);return e.length?"?"+e:""}};st.Transport=na});var oa=S(fi=>{"use strict";var Eg=fi&&fi.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(fi,"__esModule",{value:!0});fi.Polling=void 0;var Ag=er(),Pg=At(),uu=di(),Lg=Eg(Lt()),_e=(0,Lg.default)("engine.io-client:polling"),sa=class extends Ag.Transport{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(r){this.readyState="pausing";let e=()=>{_e("paused"),this.readyState="paused",r()};if(this._polling||!this.writable){let t=0;this._polling&&(_e("we are currently polling - waiting to pause"),t++,this.once("pollComplete",function(){_e("pre-pause polling complete"),--t||e()})),this.writable||(_e("we are currently writing - waiting to pause"),t++,this.once("drain",function(){_e("pre-pause writing complete"),--t||e()}))}else e()}_poll(){_e("polling"),this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(r){_e("polling got data %s",r);let e=t=>{if(this.readyState==="opening"&&t.type==="open"&&this.onOpen(),t.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(t)};(0,uu.decodePayload)(r,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"?this._poll():_e('ignoring poll - transport state "%s"',this.readyState))}doClose(){let r=()=>{_e("writing close packet"),this.write([{type:"close"}])};this.readyState==="open"?(_e("transport open - closing"),r()):(_e("transport not open - deferring close"),this.once("open",r))}write(r){this.writable=!1,(0,uu.encodePayload)(r,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){let r=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=(0,Pg.randomString)()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(r,e)}};fi.Polling=sa});var fu=S(Yn=>{"use strict";Object.defineProperty(Yn,"__esModule",{value:!0});Yn.hasCORS=void 0;var hu=!1;try{hu=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}Yn.hasCORS=hu});var Xn=S(Se=>{"use strict";var Mg=Se&&Se.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Se,"__esModule",{value:!0});Se.XHR=Se.Request=Se.BaseXHR=void 0;var Rg=oa(),Ig=Vn(),mu=At(),gu=Et(),Og=fu(),Fg=Mg(Lt()),aa=(0,Fg.default)("engine.io-client:polling");function Dg(){}var Zn=class extends Rg.Polling{constructor(r){if(super(r),typeof location<"u"){let e=location.protocol==="https:",t=location.port;t||(t=e?"443":"80"),this.xd=typeof location<"u"&&r.hostname!==location.hostname||t!==r.port}}doWrite(r,e){let t=this.request({method:"POST",data:r});t.on("success",e),t.on("error",(n,s)=>{this.onError("xhr post error",n,s)})}doPoll(){aa("xhr poll");let r=this.request();r.on("data",this.onData.bind(this)),r.on("error",(e,t)=>{this.onError("xhr poll error",e,t)}),this.pollXhr=r}};Se.BaseXHR=Zn;var Ve=class i extends Ig.Emitter{constructor(r,e,t){super(),this.createRequest=r,(0,mu.installTimerFunctions)(this,t),this._opts=t,this._method=t.method||"GET",this._uri=e,this._data=t.data!==void 0?t.data:null,this._create()}_create(){var r;let e=(0,mu.pick)(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;let t=this._xhr=this.createRequest(e);try{aa("xhr open %s: %s",this._method,this._uri),t.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){t.setDisableHeaderCheck&&t.setDisableHeaderCheck(!0);for(let n in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(n)&&t.setRequestHeader(n,this._opts.extraHeaders[n])}}catch{}if(this._method==="POST")try{t.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{t.setRequestHeader("Accept","*/*")}catch{}(r=this._opts.cookieJar)===null||r===void 0||r.addCookies(t),"withCredentials"in t&&(t.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(t.timeout=this._opts.requestTimeout),t.onreadystatechange=()=>{var n;t.readyState===3&&((n=this._opts.cookieJar)===null||n===void 0||n.parseCookies(t.getResponseHeader("set-cookie"))),t.readyState===4&&(t.status===200||t.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof t.status=="number"?t.status:0)},0))},aa("xhr data %s",this._data),t.send(this._data)}catch(n){this.setTimeoutFn(()=>{this._onError(n)},0);return}typeof document<"u"&&(this._index=i.requestsCount++,i.requests[this._index]=this)}_onError(r){this.emitReserved("error",r,this._xhr),this._cleanup(!0)}_cleanup(r){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Dg,r)try{this._xhr.abort()}catch{}typeof document<"u"&&delete i.requests[this._index],this._xhr=null}}_onLoad(){let r=this._xhr.responseText;r!==null&&(this.emitReserved("data",r),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}};Se.Request=Ve;Ve.requestsCount=0;Ve.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",bu);else if(typeof addEventListener=="function"){let i="onpagehide"in gu.globalThisShim?"pagehide":"unload";addEventListener(i,bu,!1)}}function bu(){for(let i in Ve.requests)Ve.requests.hasOwnProperty(i)&&Ve.requests[i].abort()}var Hg=function(){let i=_u({xdomain:!1});return i&&i.responseType!==null}(),la=class extends Zn{constructor(r){super(r);let e=r&&r.forceBase64;this.supportsBinary=Hg&&!e}request(r={}){return Object.assign(r,{xd:this.xd},this.opts),new Ve(_u,this.uri(),r)}};Se.XHR=la;function _u(i){let r=i.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!r||Og.hasCORS))return new XMLHttpRequest}catch{}if(!r)try{return new gu.globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}});var es=S(ot=>{"use strict";var zg=ot&&ot.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(ot,"__esModule",{value:!0});ot.WS=ot.BaseWS=void 0;var Ng=er(),vu=At(),Bg=di(),ca=Et(),jg=zg(Lt()),qg=(0,jg.default)("engine.io-client:websocket"),yu=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative",Jn=class extends Ng.Transport{get name(){return"websocket"}doOpen(){let r=this.uri(),e=this.opts.protocols,t=yu?{}:(0,vu.pick)(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(t.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(r,e,t)}catch(n){return this.emitReserved("error",n)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=r=>this.onClose({description:"websocket connection closed",context:r}),this.ws.onmessage=r=>this.onData(r.data),this.ws.onerror=r=>this.onError("websocket error",r)}write(r){this.writable=!1;for(let e=0;e<r.length;e++){let t=r[e],n=e===r.length-1;(0,Bg.encodePacket)(t,this.supportsBinary,s=>{try{this.doWrite(t,s)}catch{qg("websocket closed before onclose event")}n&&(0,ca.nextTick)(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){let r=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=(0,vu.randomString)()),this.supportsBinary||(e.b64=1),this.createUri(r,e)}};ot.BaseWS=Jn;var da=ca.globalThisShim.WebSocket||ca.globalThisShim.MozWebSocket,pa=class extends Jn{createSocket(r,e,t){return yu?new da(r,e,t):e?new da(r,e):new da(r)}doWrite(r,e){this.ws.send(e)}};ot.WS=pa});var ha=S(mi=>{"use strict";var Ug=mi&&mi.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(mi,"__esModule",{value:!0});mi.WT=void 0;var Vg=er(),Wg=Et(),xu=di(),Kg=Ug(Lt()),tr=(0,Kg.default)("engine.io-client:webtransport"),ua=class extends Vg.Transport{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(r){return this.emitReserved("error",r)}this._transport.closed.then(()=>{tr("transport closed gracefully"),this.onClose()}).catch(r=>{tr("transport closed due to %s",r),this.onError("webtransport error",r)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(r=>{let e=(0,xu.createPacketDecoderStream)(Number.MAX_SAFE_INTEGER,this.socket.binaryType),t=r.readable.pipeThrough(e).getReader(),n=(0,xu.createPacketEncoderStream)();n.readable.pipeTo(r.writable),this._writer=n.writable.getWriter();let s=()=>{t.read().then(({done:a,value:d})=>{if(a){tr("session is closed");return}tr("received chunk: %o",d),this.onPacket(d),s()}).catch(a=>{tr("an error occurred while reading: %s",a)})};s();let o={type:"open"};this.query.sid&&(o.data=`{"sid":"${this.query.sid}"}`),this._writer.write(o).then(()=>this.onOpen())})})}write(r){this.writable=!1;for(let e=0;e<r.length;e++){let t=r[e],n=e===r.length-1;this._writer.write(t).then(()=>{n&&(0,Wg.nextTick)(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var r;(r=this._transport)===null||r===void 0||r.close()}};mi.WT=ua});var fa=S(ts=>{"use strict";Object.defineProperty(ts,"__esModule",{value:!0});ts.transports=void 0;var Gg=Xn(),Qg=es(),Yg=ha();ts.transports={websocket:Qg.WS,webtransport:Yg.WT,polling:Gg.XHR}});var ba=S(ma=>{"use strict";Object.defineProperty(ma,"__esModule",{value:!0});ma.parse=Jg;var Zg=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Xg=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Jg(i){if(i.length>8e3)throw"URI too long";let r=i,e=i.indexOf("["),t=i.indexOf("]");e!=-1&&t!=-1&&(i=i.substring(0,e)+i.substring(e,t).replace(/:/g,";")+i.substring(t,i.length));let n=Zg.exec(i||""),s={},o=14;for(;o--;)s[Xg[o]]=n[o]||"";return e!=-1&&t!=-1&&(s.source=r,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=e_(s,s.path),s.queryKey=t_(s,s.query),s}function e_(i,r){let e=/\/{2,9}/g,t=r.replace(e,"/").split("/");return(r.slice(0,1)=="/"||r.length===0)&&t.splice(0,1),r.slice(-1)=="/"&&t.splice(t.length-1,1),t}function t_(i,r){let e={};return r.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(t,n,s){n&&(e[n]=s)}),e}});var ya=S(Te=>{"use strict";var i_=Te&&Te.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Te,"__esModule",{value:!0});Te.Socket=Te.SocketWithUpgrade=Te.SocketWithoutUpgrade=void 0;var r_=fa(),wu=At(),n_=ra(),ku=ba(),s_=Vn(),Cu=di(),ga=Et(),o_=i_(Lt()),D=(0,o_.default)("engine.io-client:socket"),_a=typeof addEventListener=="function"&&typeof removeEventListener=="function",ir=[];_a&&addEventListener("offline",()=>{D("closing %d connection(s) because the network was lost",ir.length),ir.forEach(i=>i())},!1);var Mt=class i extends s_.Emitter{constructor(r,e){if(super(),this.binaryType=ga.defaultBinaryType,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,r&&typeof r=="object"&&(e=r,r=null),r){let t=(0,ku.parse)(r);e.hostname=t.host,e.secure=t.protocol==="https"||t.protocol==="wss",e.port=t.port,t.query&&(e.query=t.query)}else e.host&&(e.hostname=(0,ku.parse)(e.host).host);(0,wu.installTimerFunctions)(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},e.transports.forEach(t=>{let n=t.prototype.name;this.transports.push(n),this._transportsByName[n]=t}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=(0,n_.decode)(this.opts.query)),_a&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(D("adding listener for the 'offline' event"),this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},ir.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=(0,ga.createCookieJar)()),this._open()}createTransport(r){D('creating transport "%s"',r);let e=Object.assign({},this.opts.query);e.EIO=Cu.protocol,e.transport=r,this.id&&(e.sid=this.id);let t=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[r]);return D("options: %j",t),new this._transportsByName[r](t)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}let r=this.opts.rememberUpgrade&&i.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";let e=this.createTransport(r);e.open(),this.setTransport(e)}setTransport(r){D("setting transport %s",r.name),this.transport&&(D("clearing existing transport %s",this.transport.name),this.transport.removeAllListeners()),this.transport=r,r.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}onOpen(){D("socket open"),this.readyState="open",i.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(r){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(D('socket receive: type "%s", data "%s"',r.type,r.data),this.emitReserved("packet",r),this.emitReserved("heartbeat"),r.type){case"open":this.onHandshake(JSON.parse(r.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":let e=new Error("server error");e.code=r.data,this._onError(e);break;case"message":this.emitReserved("data",r.data),this.emitReserved("message",r.data);break}else D('packet received with socket readyState "%s"',this.readyState)}onHandshake(r){this.emitReserved("handshake",r),this.id=r.sid,this.transport.query.sid=r.sid,this._pingInterval=r.pingInterval,this._pingTimeout=r.pingTimeout,this._maxPayload=r.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);let r=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+r,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},r),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){let r=this._getWritablePackets();D("flushing %d packets in socket",r.length),this.transport.send(r),this._prevBufferLen=r.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let t=0;t<this.writeBuffer.length;t++){let n=this.writeBuffer[t].data;if(n&&(e+=(0,wu.byteLength)(n)),t>0&&e>this._maxPayload)return D("only send %d out of %d packets",t,this.writeBuffer.length),this.writeBuffer.slice(0,t);e+=2}return D("payload size is %d (max: %d)",e,this._maxPayload),this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;let r=Date.now()>this._pingTimeoutTime;return r&&(D("throttled timer detected, scheduling connection close"),this._pingTimeoutTime=0,(0,ga.nextTick)(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),r}write(r,e,t){return this._sendPacket("message",r,e,t),this}send(r,e,t){return this._sendPacket("message",r,e,t),this}_sendPacket(r,e,t,n){if(typeof e=="function"&&(n=e,e=void 0),typeof t=="function"&&(n=t,t=null),this.readyState==="closing"||this.readyState==="closed")return;t=t||{},t.compress=t.compress!==!1;let s={type:r,data:e,options:t};this.emitReserved("packetCreate",s),this.writeBuffer.push(s),n&&this.once("flush",n),this.flush()}close(){let r=()=>{this._onClose("forced close"),D("socket closing - telling transport to close"),this.transport.close()},e=()=>{this.off("upgrade",e),this.off("upgradeError",e),r()},t=()=>{this.once("upgrade",e),this.once("upgradeError",e)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?t():r()}):this.upgrading?t():r()),this}_onError(r){if(D("socket error %j",r),i.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return D("trying next transport"),this.transports.shift(),this._open();this.emitReserved("error",r),this._onClose("transport error",r)}_onClose(r,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(D('socket close with reason: "%s"',r),this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),_a&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){let t=ir.indexOf(this._offlineEventListener);t!==-1&&(D("removing listener for the 'offline' event"),ir.splice(t,1))}this.readyState="closed",this.id=null,this.emitReserved("close",r,e),this.writeBuffer=[],this._prevBufferLen=0}}};Te.SocketWithoutUpgrade=Mt;Mt.protocol=Cu.protocol;var is=class extends Mt{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade){D("starting upgrade probes");for(let r=0;r<this._upgrades.length;r++)this._probe(this._upgrades[r])}}_probe(r){D('probing transport "%s"',r);let e=this.createTransport(r),t=!1;Mt.priorWebsocketSuccess=!1;let n=()=>{t||(D('probe transport "%s" opened',r),e.send([{type:"ping",data:"probe"}]),e.once("packet",p=>{if(!t)if(p.type==="pong"&&p.data==="probe"){if(D('probe transport "%s" pong',r),this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;Mt.priorWebsocketSuccess=e.name==="websocket",D('pausing current transport "%s"',this.transport.name),this.transport.pause(()=>{t||this.readyState!=="closed"&&(D("changing transport and sending upgrade packet"),h(),this.setTransport(e),e.send([{type:"upgrade"}]),this.emitReserved("upgrade",e),e=null,this.upgrading=!1,this.flush())})}else{D('probe transport "%s" failed',r);let f=new Error("probe error");f.transport=e.name,this.emitReserved("upgradeError",f)}}))};function s(){t||(t=!0,h(),e.close(),e=null)}let o=p=>{let f=new Error("probe error: "+p);f.transport=e.name,s(),D('probe transport "%s" failed because of error: %s',r,p),this.emitReserved("upgradeError",f)};function a(){o("transport closed")}function d(){o("socket closed")}function u(p){e&&p.name!==e.name&&(D('"%s" works - aborting "%s"',p.name,e.name),s())}let h=()=>{e.removeListener("open",n),e.removeListener("error",o),e.removeListener("close",a),this.off("close",d),this.off("upgrading",u)};e.once("open",n),e.once("error",o),e.once("close",a),this.once("close",d),this.once("upgrading",u),this._upgrades.indexOf("webtransport")!==-1&&r!=="webtransport"?this.setTimeoutFn(()=>{t||e.open()},200):e.open()}onHandshake(r){this._upgrades=this._filterUpgrades(r.upgrades),super.onHandshake(r)}_filterUpgrades(r){let e=[];for(let t=0;t<r.length;t++)~this.transports.indexOf(r[t])&&e.push(r[t]);return e}};Te.SocketWithUpgrade=is;var va=class extends is{constructor(r,e={}){let t=typeof r=="object",n=t?{...r}:{...e};(!n.transports||n.transports&&typeof n.transports[0]=="string")&&(n.transports=(n.transports||["polling","websocket","webtransport"]).map(s=>r_.transports[s]).filter(s=>!!s)),super(t?n:r,n)}};Te.Socket=va});var $u=S(rs=>{"use strict";Object.defineProperty(rs,"__esModule",{value:!0});rs.Fetch=void 0;var a_=oa(),xa=class extends a_.Polling{doPoll(){this._fetch().then(r=>{if(!r.ok)return this.onError("fetch read error",r.status,r);r.text().then(e=>this.onData(e))}).catch(r=>{this.onError("fetch read error",r)})}doWrite(r,e){this._fetch(r).then(t=>{if(!t.ok)return this.onError("fetch write error",t.status,t);e()}).catch(t=>{this.onError("fetch write error",t)})}_fetch(r){var e;let t=r!==void 0,n=new Headers(this.opts.extraHeaders);return t&&n.set("content-type","text/plain;charset=UTF-8"),(e=this.socket._cookieJar)===null||e===void 0||e.appendCookies(n),fetch(this.uri(),{method:t?"POST":"GET",body:t?r:null,headers:n,credentials:this.opts.withCredentials?"include":"omit"}).then(s=>{var o;return(o=this.socket._cookieJar)===null||o===void 0||o.parseCookies(s.headers.getSetCookie()),s})}};rs.Fetch=xa});var Au=S(R=>{"use strict";Object.defineProperty(R,"__esModule",{value:!0});R.WebTransport=R.WebSocket=R.NodeWebSocket=R.XHR=R.NodeXHR=R.Fetch=R.nextTick=R.parse=R.installTimerFunctions=R.transports=R.TransportError=R.Transport=R.protocol=R.SocketWithUpgrade=R.SocketWithoutUpgrade=R.Socket=void 0;var Su=ya();Object.defineProperty(R,"Socket",{enumerable:!0,get:function(){return Su.Socket}});var Tu=ya();Object.defineProperty(R,"SocketWithoutUpgrade",{enumerable:!0,get:function(){return Tu.SocketWithoutUpgrade}});Object.defineProperty(R,"SocketWithUpgrade",{enumerable:!0,get:function(){return Tu.SocketWithUpgrade}});R.protocol=Su.Socket.protocol;var Eu=er();Object.defineProperty(R,"Transport",{enumerable:!0,get:function(){return Eu.Transport}});Object.defineProperty(R,"TransportError",{enumerable:!0,get:function(){return Eu.TransportError}});var l_=fa();Object.defineProperty(R,"transports",{enumerable:!0,get:function(){return l_.transports}});var d_=At();Object.defineProperty(R,"installTimerFunctions",{enumerable:!0,get:function(){return d_.installTimerFunctions}});var c_=ba();Object.defineProperty(R,"parse",{enumerable:!0,get:function(){return c_.parse}});var p_=Et();Object.defineProperty(R,"nextTick",{enumerable:!0,get:function(){return p_.nextTick}});var u_=$u();Object.defineProperty(R,"Fetch",{enumerable:!0,get:function(){return u_.Fetch}});var h_=Xn();Object.defineProperty(R,"NodeXHR",{enumerable:!0,get:function(){return h_.XHR}});var f_=Xn();Object.defineProperty(R,"XHR",{enumerable:!0,get:function(){return f_.XHR}});var m_=es();Object.defineProperty(R,"NodeWebSocket",{enumerable:!0,get:function(){return m_.WS}});var b_=es();Object.defineProperty(R,"WebSocket",{enumerable:!0,get:function(){return b_.WS}});var g_=ha();Object.defineProperty(R,"WebTransport",{enumerable:!0,get:function(){return g_.WT}})});var Pu=S(We=>{"use strict";Object.defineProperty(We,"__esModule",{value:!0});We.TimeoutError=void 0;We.singletonPromise=__;We.timeoutPromise=v_;We.timeoutFunction=y_;We.createPromiseDebouncer=x_;We.createMapPromiseDebouncer=w_;function __(i,r,e=0){if(i?.promise)return i;let t=r();return i?i.promise=t:i={promise:t,cacheDuration:e},t.finally(()=>setTimeout(()=>i.promise=void 0,i.cacheDuration)),i}var rr=class extends Error{promise;constructor(r){super("Operation Timed Out"),this.promise=r}};We.TimeoutError=rr;function v_(i,r){return new Promise((e,t)=>{let n=setTimeout(()=>t(new rr(r)),i);r.then(s=>{clearTimeout(n),e(s)}).catch(s=>{clearTimeout(n),t(s)})})}function y_(i,r){return new Promise((e,t)=>{let n=!1,s=r(()=>n),o=setTimeout(()=>{n=!0,t(new rr(s))},i);s.then(a=>{clearTimeout(o),e(a)}).catch(a=>{clearTimeout(o),t(a)})})}function x_(){let i;return r=>(i||(i=r().finally(()=>i=void 0)),i)}function w_(){let i=new Map;return(r,e,t)=>{let n=JSON.stringify(r),s=i.get(n);return s||(s=t().finally(()=>{if(!e){i.delete(n);return}setTimeout(()=>i.delete(n),e)}),i.set(n,s)),s}}});var Ae=S(at=>{"use strict";Object.defineProperty(at,"__esModule",{value:!0});at.RpcPeer=at.RPCResultError=void 0;at.startPeriodicGarbageCollection=Lu;at.getEvalSource=k_;function Lu(){globalThis.gc||console.warn("rpc peer garbage collection not available: global.gc is not exposed.");let i;try{i=globalThis}catch{}let r=0;return setInterval(()=>{let e=Date.now(),t=e-r,n=X.remotesCreated;X.remotesCreated=0;let s=X.remotesCollected;X.remotesCollected=0,(n||s||t>5*60*1e3)&&(r=e,i?.gc?.())},1e4)}var ns=class i{peer;entry;constructorName;proxyProps;proxyOneWayMethods;static iteratorMethods=new Set(["next","throw","return"]);constructor(r,e,t,n,s){this.peer=r,this.entry=e,this.constructorName=t,this.proxyProps=n,this.proxyOneWayMethods=s}toPrimitive(){let r=this.peer;return`RpcProxy-${r.selfName}:${r.peerName}: ${this.constructorName}`}get(r,e,t){if(e===Symbol.asyncIterator)return this.proxyProps?.[Symbol.asyncIterator.toString()]?()=>new Proxy(()=>{},this):void 0;if(i.iteratorMethods.has(e?.toString())){let s=this.proxyProps?.[Symbol.asyncIterator.toString()]?.[e];if(s)return new Proxy(()=>s,this)}if(e===X.PROPERTY_PROXY_ID)return this.entry.id;if(e==="__proxy_constructor")return this.constructorName;if(e===X.PROPERTY_PROXY_PEER)return this.peer;if(e===X.PROPERTY_PROXY_PROPERTIES)return this.proxyProps;if(e===X.PROPERTY_PROXY_ONEWAY_METHODS)return this.proxyOneWayMethods;if(e===X.PROPERTY_JSON_DISABLE_SERIALIZATION||e===X.PROPERTY_JSON_COPY_SERIALIZE_CHILDREN||e==="then"||e==="constructor")return;if(this.proxyProps?.[e]!==void 0)return this.proxyProps?.[e];let n=X.handleFunctionInvocations(this,r,e,t);return n||new Proxy(()=>e,this)}set(r,e,t,n){return e===X.finalizerIdSymbol?this.entry.finalizerId=t:(this.proxyProps||={},this.proxyProps[e]=t),!0}apply(r,e,t){let n=r()||null,s=this.proxyOneWayMethods?.includes?.(n);if(Object.isFrozen(this.peer.pendingResults))return s?Promise.resolve():Promise.reject(new Ee(this.peer,"RpcPeer has been killed (apply) "+r()));let o=[],a={};for(let p of t||[])o.push(this.peer.serialize(p,a));let d={type:"apply",id:void 0,proxyId:this.entry.id,args:o,method:n};if(s)return d.oneway=!0,n===null&&delete d.method,this.peer.send(d,void 0,a),Promise.resolve();let u=this.peer.createPendingResult(n,(p,f)=>{d.id=p,this.peer.send(d,f,a)}),h=this.proxyProps?.[Symbol.asyncIterator.toString()];return!h||n!==h.next&&n!==h.return?u:u.then(p=>n===h.return?{done:!0,value:void 0}:{value:p,done:!1}).catch(p=>{if(p.name==="StopAsyncIteration")return{done:!0,value:void 0};throw p})}},Ee=class extends Error{cause;constructor(r,e,t,n){super(`${e}
${r.selfName}:${r.peerName}`),this.cause=t,n?.name&&(this.name=n?.name),n?.stack&&(this.stack=`${t?.stack||n.stack}
${r.peerName}:${r.selfName}`)}};at.RPCResultError=Ee;try{let i=FinalizationRegistry}catch{window.WeakRef=class{target;constructor(e){this.target=e}deref(){return this.target}},window.FinalizationRegistry=class{register(){}}}var X=class i{selfName;peerName;send;params={};pendingResults={};localProxied=new Map;localProxyMap=new Map;remoteWeakProxies={};finalizers=new FinalizationRegistry(r=>this.finalize(r));nameDeserializerMap=new Map;onProxyTypeSerialization=new Map;onProxySerialization;constructorSerializerMap=new Map;transportSafeArgumentTypes=i.getDefaultTransportSafeArgumentTypes();killed;killedSafe;killedDeferred;tags={};yieldedAsyncIterators=new Set;static finalizerIdSymbol=Symbol("rpcFinalizerId");static remotesCollected=0;static remotesCreated=0;static activeRpcPeer;static isRpcProxy(r){return!!r?.[i.PROPERTY_PROXY_ID]}static getDefaultTransportSafeArgumentTypes(){let r=new Set;return r.add(Number.name),r.add(String.name),r.add(Object.name),r.add(Boolean.name),r.add(Array.name),r}static handleFunctionInvocations(r,e,t,n){if(t==="apply")return(s,o)=>r.apply(e,r,o);if(t==="call")return(s,...o)=>r.apply(e,r,o);if(t==="toString"||t===Symbol.toPrimitive)return(s,...o)=>r.toPrimitive()}static getIteratorNext(r){return r[Symbol.asyncIterator]?r[this.PROPERTY_PROXY_PROPERTIES]?.[Symbol.asyncIterator.toString()]?.next||"next":void 0}static prepareProxyProperties(r){let e=r?.[i.PROPERTY_PROXY_PROPERTIES];return r[Symbol.asyncIterator]&&(e||={},e[Symbol.asyncIterator.toString()]||(e[Symbol.asyncIterator.toString()]={next:"next",throw:"throw",return:"return"})),e}static RANDOM_DIGITS="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";static RPC_RESULT_ERROR_NAME="RPCResultError";static PROPERTY_PROXY_ID="__proxy_id";static PROPERTY_PROXY_PEER="__proxy_peer";static PROPERTY_PROXY_ONEWAY_METHODS="__proxy_oneway_methods";static PROPERTY_JSON_DISABLE_SERIALIZATION="__json_disable_serialization";static PROPERTY_PROXY_PROPERTIES="__proxy_props";static PROPERTY_JSON_COPY_SERIALIZE_CHILDREN="__json_copy_serialize_children";static PROBED_PROPERTIES=new Set(["then","constructor","__proxy_id","__proxy_constructor",i.PROPERTY_PROXY_PEER,i.PROPERTY_PROXY_ONEWAY_METHODS,i.PROPERTY_JSON_DISABLE_SERIALIZATION,i.PROPERTY_PROXY_PROPERTIES,i.PROPERTY_JSON_COPY_SERIALIZE_CHILDREN]);constructor(r,e,t){this.selfName=r,this.peerName=e,this.send=t,this.killed=new Promise((n,s)=>{this.killedDeferred={resolve:n,reject:s,method:void 0}}).catch(n=>n.message||"Unknown Error"),this.killedSafe=this.killed.then(()=>{}).catch(()=>{})}static isTransportSafe(r){return r?!r[Symbol.asyncIterator]&&!r[i.PROPERTY_JSON_DISABLE_SERIALIZATION]&&this.getDefaultTransportSafeArgumentTypes().has(r.constructor?.name):!0}isTransportSafe(r){return r?!r[Symbol.asyncIterator]&&!r[i.PROPERTY_JSON_DISABLE_SERIALIZATION]&&this.transportSafeArgumentTypes.has(r.constructor?.name):!0}static generateId(){return[...new Array(8)].map(()=>i.RANDOM_DIGITS.charAt(Math.floor(Math.random()*i.RANDOM_DIGITS.length))).join("")}createPendingResult(r,e){if(Object.isFrozen(this.pendingResults))return Promise.reject(new Ee(this,"RpcPeer has been killed (createPendingResult)"));let t=new Promise((n,s)=>{let o=i.generateId();this.pendingResults[o]={resolve:n,reject:s,method:r},e(o,a=>s(new Ee(this,a.message,a)))});return t.catch(()=>{}),t}kill(r){if(Object.isFrozen(this.pendingResults))return;let e=new Ee(this,r||"peer was killed");this.killedDeferred.reject(e);for(let t of Object.values(this.pendingResults))t.reject(e);for(let t of this.yieldedAsyncIterators)t.throw(e).catch(()=>{});this.yieldedAsyncIterators.clear(),this.pendingResults=Object.freeze({}),this.params=Object.freeze({}),this.remoteWeakProxies=Object.freeze({}),this.localProxyMap.clear(),this.localProxied.clear()}addSerializer(r,e,t){this.nameDeserializerMap.set(e,t),this.constructorSerializerMap.set(r,e)}finalize(r){i.remotesCollected++,delete this.remoteWeakProxies[r.id];let e={__local_proxy_id:r.id,__local_proxy_finalizer_id:r.finalizerId,type:"finalize"};this.send(e)}async getParam(r){return this.createPendingResult("getParam",(e,t)=>{let n={id:e,type:"param",param:r};this.send(n,t)})}createErrorResult(r,e){return r.result=this.serializeError(e),r.throw=!0,r}deserialize(r,e){if(!r)return r;let t=r[i.PROPERTY_JSON_COPY_SERIALIZE_CHILDREN];if(t){if(Array.isArray(t)){let m=[];for(let b of t)m.push(this.deserialize(b,e));return m}let f={};for(let[m,b]of Object.entries(r))f[m]=this.deserialize(b,e);return f}let{__remote_proxy_id:n,__remote_proxy_finalizer_id:s,__local_proxy_id:o,__remote_constructor_name:a,__serialized_value:d,__remote_proxy_props:u,__remote_proxy_oneway_methods:h}=r;if(a===i.RPC_RESULT_ERROR_NAME)return this.deserializeError(d);if(n){let f=this.remoteWeakProxies[n]?.deref();f||(f=this.newProxy(n,a,u,h)),f[i.finalizerIdSymbol]=s;let m=this.nameDeserializerMap.get(a);return m?m.deserialize(f,e):f}if(o){let f=this.localProxyMap.get(o);if(!f)throw new Ee(this,`invalid local proxy id ${o}`);return f}let p=this.nameDeserializerMap.get(a);return p?p.deserialize(d,e):r}deserializeError(r){let{name:e,stack:t,message:n}=r;return new Ee(this,n,void 0,{name:e,stack:t})}serializeError(r){let e={stack:r.stack||"[no stack]",name:r.name||"[no name]",message:r.message||"[no message]"};return{__remote_constructor_name:i.RPC_RESULT_ERROR_NAME,__remote_proxy_id:void 0,__remote_proxy_finalizer_id:void 0,__remote_proxy_oneway_methods:void 0,__remote_proxy_props:void 0,__serialized_value:e}}serialize(r,e){if(r?.[i.PROPERTY_JSON_COPY_SERIALIZE_CHILDREN]===!0){if(Array.isArray(r)){let f=[];for(let m of r)f.push(this.serialize(m,e));return{[i.PROPERTY_JSON_COPY_SERIALIZE_CHILDREN]:f}}let p={};for(let[f,m]of Object.entries(r))p[f]=this.serialize(m,e);return p}if(this.isTransportSafe(r))return r;let t=r.__proxy_constructor||r.constructor?.name?.toString();if(r instanceof Error)return this.serializeError(r);let n=this.constructorSerializerMap.get(r.constructor);if(n){t=n;let p=this.nameDeserializerMap.get(n);if(!p)throw new Error("serializer not found for "+n);let f=p.serialize(r,e);return{__remote_proxy_id:void 0,__remote_proxy_finalizer_id:void 0,__remote_constructor_name:t,__remote_proxy_props:i.prepareProxyProperties(r),__remote_proxy_oneway_methods:r?.[i.PROPERTY_PROXY_ONEWAY_METHODS],__serialized_value:f}}let s=this.localProxied.get(r);if(s){let{proxyId:p,properties:f}=this.onProxySerialization?.(r)||{proxyId:s.id,properties:i.prepareProxyProperties(r)};if(p!==s.id)throw new Error("onProxySerialization proxy id mismatch");let m=i.generateId();return s.finalizerId=m,{__remote_proxy_id:p,__remote_proxy_finalizer_id:m,__remote_constructor_name:t,__remote_proxy_props:f,__remote_proxy_oneway_methods:r?.[i.PROPERTY_PROXY_ONEWAY_METHODS]}}let{__proxy_id:o,__proxy_peer:a}=r;if(o&&a===this)return{__local_proxy_id:o};this.onProxyTypeSerialization.get(t)?.(r);let{proxyId:d,properties:u}=this.onProxySerialization?.(r)||{proxyId:i.generateId(),properties:i.prepareProxyProperties(r)};return s={id:d,finalizerId:d},this.localProxied.set(r,s),this.localProxyMap.set(d,r),{__remote_proxy_id:d,__remote_proxy_finalizer_id:d,__remote_constructor_name:t,__remote_proxy_props:u,__remote_proxy_oneway_methods:r?.[i.PROPERTY_PROXY_ONEWAY_METHODS]}}newProxy(r,e,t,n){i.remotesCreated++;let s={id:r,finalizerId:void 0},o=new ns(this,s,e,t,n),a=e==="Function"||e==="AsyncFunction"?function(){}:o,d=new Proxy(a,o),u=new WeakRef(d);return this.remoteWeakProxies[r]=u,this.finalizers.register(o,s),d}handleMessage(r,e){try{i.activeRpcPeer=this,this.handleMessageInternal(r,e)}finally{i.activeRpcPeer=void 0}}sendResult(r,e){this.send(r,t=>{this.send(this.createErrorResult(r,t),void 0,e)},e)}async handleMessageInternal(r,e){if(!Object.isFrozen(this.pendingResults))try{switch(r.type){case"param":{let t=r,n={},s;try{s={type:"result",id:t.id,result:this.serialize(this.params[t.param],n)}}catch(o){this.createErrorResult(s,o)}this.sendResult(s,n);break}case"apply":{let t=r,n={type:"result",id:t.id||""},s={};try{let o=this.localProxyMap.get(t.proxyId);if(!o)throw new Error(`proxy id ${t.proxyId} not found`);let a=[];for(let u of t.args||[])a.push(this.deserialize(u,e));let d;if(t.method){if(!o[t.method])throw new Error(`target ${o?.constructor?.name} does not have method ${t.method}`);let h=i.getIteratorNext(o)===t.method;if(h&&this.yieldedAsyncIterators.delete(o),d=await o[t.method](...a),h){if(d.done)throw{name:"StopAsyncIteration",message:void 0};Object.isFrozen(this.pendingResults)?o.throw(new Ee(this,"RpcPeer has been killed (yield)")).catch(()=>{}):this.yieldedAsyncIterators.add(o),d=d.value}}else d=await o(...a);n.result=this.serialize(d,s)}catch(o){this.createErrorResult(n,o)}t.oneway||this.sendResult(n,s);break}case"result":{let t=r,n=this.pendingResults[t.id];if(delete this.pendingResults[t.id],!n)throw new Error(`unknown result ${t.id}`);let s=this.deserialize(t.result,e);t.throw?n.reject(s):n.resolve(s);break}case"finalize":{let t=r,n=this.localProxyMap.get(t.__local_proxy_id);if(n){let s=this.localProxied.get(n);if(t.__local_proxy_finalizer_id&&t.__local_proxy_finalizer_id!==s?.finalizerId)break;this.localProxyMap.delete(t.__local_proxy_id),this.localProxied.delete(n)}break}default:throw new Error(`unknown rpc message type ${r.type}`)}}catch(t){console.error("unhandled rpc error",this.peerName,t);return}}};at.RpcPeer=X;function k_(){return`
    (() => {
        ${ns}

        ${X}

        ${Lu}

        return {
            startPeriodicGarbageCollection,
            RpcPeer,
            RpcProxy,
        };
    })();
    `}});var Mu=S(ss=>{"use strict";Object.defineProperty(ss,"__esModule",{value:!0});ss.MediaObject=void 0;var C_=Ae(),wa=class{mimeType;data;__proxy_props;constructor(r,e,t){this.mimeType=r,this.data=e,this.__proxy_props={},t||={},t.mimeType=r,t.convert||=null,t.toMimeTypes||=null;for(let[n,s]of Object.entries(t))C_.RpcPeer.isTransportSafe(s)&&(this.__proxy_props[n]=s),this[n]=s}async getData(){return Promise.resolve(this.data)}};ss.MediaObject=wa});var Rt=S($=>{"use strict";Object.defineProperty($,"__esModule",{value:!0});$.ScryptedMimeTypes=$.ScryptedInterface=$.MediaPlayerState=$.SecuritySystemObstruction=$.SecuritySystemMode=$.AirQuality=$.AirPurifierMode=$.AirPurifierStatus=$.ChargeState=$.LockState=$.PanTiltZoomMovement=$.ThermostatMode=$.TemperatureUnit=$.FanMode=$.HumidityMode=$.ScryptedDeviceType=$.ScryptedInterfaceDescriptors=$.ScryptedInterfaceMethod=$.ScryptedInterfaceProperty=$.DeviceBase=$.TYPES_VERSION=void 0;$.TYPES_VERSION="0.5.55";var ka=class{};$.DeviceBase=ka;var Ru;(function(i){i.id="id",i.info="info",i.interfaces="interfaces",i.mixins="mixins",i.name="name",i.nativeId="nativeId",i.pluginId="pluginId",i.providedInterfaces="providedInterfaces",i.providedName="providedName",i.providedRoom="providedRoom",i.providedType="providedType",i.providerId="providerId",i.room="room",i.type="type",i.scryptedRuntimeArguments="scryptedRuntimeArguments",i.on="on",i.brightness="brightness",i.colorTemperature="colorTemperature",i.rgb="rgb",i.hsv="hsv",i.buttons="buttons",i.sensors="sensors",i.running="running",i.paused="paused",i.docked="docked",i.temperatureSetting="temperatureSetting",i.temperature="temperature",i.temperatureUnit="temperatureUnit",i.humidity="humidity",i.resolution="resolution",i.audioVolumes="audioVolumes",i.recordingActive="recordingActive",i.ptzCapabilities="ptzCapabilities",i.lockState="lockState",i.entryOpen="entryOpen",i.batteryLevel="batteryLevel",i.chargeState="chargeState",i.online="online",i.fromMimeType="fromMimeType",i.toMimeType="toMimeType",i.converters="converters",i.binaryState="binaryState",i.tampered="tampered",i.sleeping="sleeping",i.powerDetected="powerDetected",i.audioDetected="audioDetected",i.motionDetected="motionDetected",i.ambientLight="ambientLight",i.occupied="occupied",i.flooded="flooded",i.ultraviolet="ultraviolet",i.luminance="luminance",i.position="position",i.securitySystemState="securitySystemState",i.pm10Density="pm10Density",i.pm25Density="pm25Density",i.vocDensity="vocDensity",i.noxDensity="noxDensity",i.co2ppm="co2ppm",i.airQuality="airQuality",i.airPurifierState="airPurifierState",i.filterChangeIndication="filterChangeIndication",i.filterLifeLevel="filterLifeLevel",i.humiditySetting="humiditySetting",i.fan="fan",i.applicationInfo="applicationInfo",i.chatCompletionCapabilities="chatCompletionCapabilities",i.systemDevice="systemDevice"})(Ru||($.ScryptedInterfaceProperty=Ru={}));var Iu;(function(i){i.listen="listen",i.probe="probe",i.setMixins="setMixins",i.setName="setName",i.setRoom="setRoom",i.setType="setType",i.getPluginJson="getPluginJson",i.turnOff="turnOff",i.turnOn="turnOn",i.setBrightness="setBrightness",i.getTemperatureMaxK="getTemperatureMaxK",i.getTemperatureMinK="getTemperatureMinK",i.setColorTemperature="setColorTemperature",i.setRgb="setRgb",i.setHsv="setHsv",i.pressButton="pressButton",i.sendNotification="sendNotification",i.start="start",i.stop="stop",i.pause="pause",i.resume="resume",i.dock="dock",i.setTemperature="setTemperature",i.setTemperatureUnit="setTemperatureUnit",i.getPictureOptions="getPictureOptions",i.takePicture="takePicture",i.getAudioStream="getAudioStream",i.setAudioVolumes="setAudioVolumes",i.startDisplay="startDisplay",i.stopDisplay="stopDisplay",i.getVideoStream="getVideoStream",i.getVideoStreamOptions="getVideoStreamOptions",i.getPrivacyMasks="getPrivacyMasks",i.setPrivacyMasks="setPrivacyMasks",i.getVideoTextOverlays="getVideoTextOverlays",i.setVideoTextOverlay="setVideoTextOverlay",i.getRecordingStream="getRecordingStream",i.getRecordingStreamCurrentTime="getRecordingStreamCurrentTime",i.getRecordingStreamOptions="getRecordingStreamOptions",i.getRecordingStreamThumbnail="getRecordingStreamThumbnail",i.deleteRecordingStream="deleteRecordingStream",i.setRecordingActive="setRecordingActive",i.ptzCommand="ptzCommand",i.getRecordedEvents="getRecordedEvents",i.getVideoClip="getVideoClip",i.getVideoClips="getVideoClips",i.getVideoClipThumbnail="getVideoClipThumbnail",i.removeVideoClips="removeVideoClips",i.setVideoStreamOptions="setVideoStreamOptions",i.startIntercom="startIntercom",i.stopIntercom="stopIntercom",i.lock="lock",i.unlock="unlock",i.addPassword="addPassword",i.getPasswords="getPasswords",i.removePassword="removePassword",i.activate="activate",i.deactivate="deactivate",i.isReversible="isReversible",i.closeEntry="closeEntry",i.openEntry="openEntry",i.getDevice="getDevice",i.releaseDevice="releaseDevice",i.adoptDevice="adoptDevice",i.discoverDevices="discoverDevices",i.createDevice="createDevice",i.getCreateDeviceSettings="getCreateDeviceSettings",i.reboot="reboot",i.getRefreshFrequency="getRefreshFrequency",i.refresh="refresh",i.getMediaStatus="getMediaStatus",i.load="load",i.seek="seek",i.skipNext="skipNext",i.skipPrevious="skipPrevious",i.convert="convert",i.convertMedia="convertMedia",i.getSettings="getSettings",i.putSetting="putSetting",i.armSecuritySystem="armSecuritySystem",i.disarmSecuritySystem="disarmSecuritySystem",i.setAirPurifierState="setAirPurifierState",i.getReadmeMarkdown="getReadmeMarkdown",i.getOauthUrl="getOauthUrl",i.onOauthCallback="onOauthCallback",i.canMixin="canMixin",i.getMixin="getMixin",i.releaseMixin="releaseMixin",i.onRequest="onRequest",i.onConnection="onConnection",i.onPush="onPush",i.run="run",i.eval="eval",i.loadScripts="loadScripts",i.saveScript="saveScript",i.forkInterface="forkInterface",i.getDetectionInput="getDetectionInput",i.getObjectTypes="getObjectTypes",i.detectObjects="detectObjects",i.generateObjectDetections="generateObjectDetections",i.getDetectionModel="getDetectionModel",i.setHumidity="setHumidity",i.setFan="setFan",i.startRTCSignalingSession="startRTCSignalingSession",i.createRTCSignalingSession="createRTCSignalingSession",i.getScryptedUserAccessControl="getScryptedUserAccessControl",i.generateVideoFrames="generateVideoFrames",i.connectStream="connectStream",i.getTTYSettings="getTTYSettings",i.getChatCompletion="getChatCompletion",i.streamChatCompletion="streamChatCompletion",i.getTextEmbedding="getTextEmbedding",i.getImageEmbedding="getImageEmbedding",i.callLLMTool="callLLMTool",i.getLLMTools="getLLMTools"})(Iu||($.ScryptedInterfaceMethod=Iu={}));$.ScryptedInterfaceDescriptors={ScryptedDevice:{name:"ScryptedDevice",methods:["listen","probe","setMixins","setName","setRoom","setType"],properties:["id","info","interfaces","mixins","name","nativeId","pluginId","providedInterfaces","providedName","providedRoom","providedType","providerId","room","type"]},ScryptedPlugin:{name:"ScryptedPlugin",methods:["getPluginJson"],properties:[]},ScryptedPluginRuntime:{name:"ScryptedPluginRuntime",methods:[],properties:["scryptedRuntimeArguments"]},OnOff:{name:"OnOff",methods:["turnOff","turnOn"],properties:["on"]},Brightness:{name:"Brightness",methods:["setBrightness"],properties:["brightness"]},ColorSettingTemperature:{name:"ColorSettingTemperature",methods:["getTemperatureMaxK","getTemperatureMinK","setColorTemperature"],properties:["colorTemperature"]},ColorSettingRgb:{name:"ColorSettingRgb",methods:["setRgb"],properties:["rgb"]},ColorSettingHsv:{name:"ColorSettingHsv",methods:["setHsv"],properties:["hsv"]},Buttons:{name:"Buttons",methods:[],properties:["buttons"]},PressButtons:{name:"PressButtons",methods:["pressButton"],properties:[]},Sensors:{name:"Sensors",methods:[],properties:["sensors"]},Notifier:{name:"Notifier",methods:["sendNotification"],properties:[]},StartStop:{name:"StartStop",methods:["start","stop"],properties:["running"]},Pause:{name:"Pause",methods:["pause","resume"],properties:["paused"]},Dock:{name:"Dock",methods:["dock"],properties:["docked"]},TemperatureSetting:{name:"TemperatureSetting",methods:["setTemperature"],properties:["temperatureSetting"]},Thermometer:{name:"Thermometer",methods:["setTemperatureUnit"],properties:["temperature","temperatureUnit"]},HumiditySensor:{name:"HumiditySensor",methods:[],properties:["humidity"]},Camera:{name:"Camera",methods:["getPictureOptions","takePicture"],properties:[]},Resolution:{name:"Resolution",methods:[],properties:["resolution"]},Microphone:{name:"Microphone",methods:["getAudioStream"],properties:[]},AudioVolumeControl:{name:"AudioVolumeControl",methods:["setAudioVolumes"],properties:["audioVolumes"]},Display:{name:"Display",methods:["startDisplay","stopDisplay"],properties:[]},VideoCamera:{name:"VideoCamera",methods:["getVideoStream","getVideoStreamOptions"],properties:[]},VideoCameraMask:{name:"VideoCameraMask",methods:["getPrivacyMasks","setPrivacyMasks"],properties:[]},VideoTextOverlays:{name:"VideoTextOverlays",methods:["getVideoTextOverlays","setVideoTextOverlay"],properties:[]},VideoRecorder:{name:"VideoRecorder",methods:["getRecordingStream","getRecordingStreamCurrentTime","getRecordingStreamOptions","getRecordingStreamThumbnail"],properties:["recordingActive"]},VideoRecorderManagement:{name:"VideoRecorderManagement",methods:["deleteRecordingStream","setRecordingActive"],properties:[]},PanTiltZoom:{name:"PanTiltZoom",methods:["ptzCommand"],properties:["ptzCapabilities"]},EventRecorder:{name:"EventRecorder",methods:["getRecordedEvents"],properties:[]},VideoClips:{name:"VideoClips",methods:["getVideoClip","getVideoClips","getVideoClipThumbnail","removeVideoClips"],properties:[]},VideoCameraConfiguration:{name:"VideoCameraConfiguration",methods:["setVideoStreamOptions"],properties:[]},Intercom:{name:"Intercom",methods:["startIntercom","stopIntercom"],properties:[]},Lock:{name:"Lock",methods:["lock","unlock"],properties:["lockState"]},PasswordStore:{name:"PasswordStore",methods:["addPassword","getPasswords","removePassword"],properties:[]},Scene:{name:"Scene",methods:["activate","deactivate","isReversible"],properties:[]},Entry:{name:"Entry",methods:["closeEntry","openEntry"],properties:[]},EntrySensor:{name:"EntrySensor",methods:[],properties:["entryOpen"]},DeviceProvider:{name:"DeviceProvider",methods:["getDevice","releaseDevice"],properties:[]},DeviceDiscovery:{name:"DeviceDiscovery",methods:["adoptDevice","discoverDevices"],properties:[]},DeviceCreator:{name:"DeviceCreator",methods:["createDevice","getCreateDeviceSettings"],properties:[]},Battery:{name:"Battery",methods:[],properties:["batteryLevel"]},Charger:{name:"Charger",methods:[],properties:["chargeState"]},Reboot:{name:"Reboot",methods:["reboot"],properties:[]},Refresh:{name:"Refresh",methods:["getRefreshFrequency","refresh"],properties:[]},MediaPlayer:{name:"MediaPlayer",methods:["getMediaStatus","load","seek","skipNext","skipPrevious"],properties:[]},Online:{name:"Online",methods:[],properties:["online"]},BufferConverter:{name:"BufferConverter",methods:["convert"],properties:["fromMimeType","toMimeType"]},MediaConverter:{name:"MediaConverter",methods:["convertMedia"],properties:["converters"]},Settings:{name:"Settings",methods:["getSettings","putSetting"],properties:[]},BinarySensor:{name:"BinarySensor",methods:[],properties:["binaryState"]},TamperSensor:{name:"TamperSensor",methods:[],properties:["tampered"]},Sleep:{name:"Sleep",methods:[],properties:["sleeping"]},PowerSensor:{name:"PowerSensor",methods:[],properties:["powerDetected"]},AudioSensor:{name:"AudioSensor",methods:[],properties:["audioDetected"]},MotionSensor:{name:"MotionSensor",methods:[],properties:["motionDetected"]},AmbientLightSensor:{name:"AmbientLightSensor",methods:[],properties:["ambientLight"]},OccupancySensor:{name:"OccupancySensor",methods:[],properties:["occupied"]},FloodSensor:{name:"FloodSensor",methods:[],properties:["flooded"]},UltravioletSensor:{name:"UltravioletSensor",methods:[],properties:["ultraviolet"]},LuminanceSensor:{name:"LuminanceSensor",methods:[],properties:["luminance"]},PositionSensor:{name:"PositionSensor",methods:[],properties:["position"]},SecuritySystem:{name:"SecuritySystem",methods:["armSecuritySystem","disarmSecuritySystem"],properties:["securitySystemState"]},PM10Sensor:{name:"PM10Sensor",methods:[],properties:["pm10Density"]},PM25Sensor:{name:"PM25Sensor",methods:[],properties:["pm25Density"]},VOCSensor:{name:"VOCSensor",methods:[],properties:["vocDensity"]},NOXSensor:{name:"NOXSensor",methods:[],properties:["noxDensity"]},CO2Sensor:{name:"CO2Sensor",methods:[],properties:["co2ppm"]},AirQualitySensor:{name:"AirQualitySensor",methods:[],properties:["airQuality"]},AirPurifier:{name:"AirPurifier",methods:["setAirPurifierState"],properties:["airPurifierState"]},FilterMaintenance:{name:"FilterMaintenance",methods:[],properties:["filterChangeIndication","filterLifeLevel"]},Readme:{name:"Readme",methods:["getReadmeMarkdown"],properties:[]},OauthClient:{name:"OauthClient",methods:["getOauthUrl","onOauthCallback"],properties:[]},MixinProvider:{name:"MixinProvider",methods:["canMixin","getMixin","releaseMixin"],properties:[]},HttpRequestHandler:{name:"HttpRequestHandler",methods:["onRequest"],properties:[]},EngineIOHandler:{name:"EngineIOHandler",methods:["onConnection"],properties:[]},PushHandler:{name:"PushHandler",methods:["onPush"],properties:[]},Program:{name:"Program",methods:["run"],properties:[]},Scriptable:{name:"Scriptable",methods:["eval","loadScripts","saveScript"],properties:[]},ClusterForkInterface:{name:"ClusterForkInterface",methods:["forkInterface"],properties:[]},ObjectDetector:{name:"ObjectDetector",methods:["getDetectionInput","getObjectTypes"],properties:[]},ObjectDetection:{name:"ObjectDetection",methods:["detectObjects","generateObjectDetections","getDetectionModel"],properties:[]},ObjectDetectionPreview:{name:"ObjectDetectionPreview",methods:[],properties:[]},ObjectDetectionGenerator:{name:"ObjectDetectionGenerator",methods:[],properties:[]},HumiditySetting:{name:"HumiditySetting",methods:["setHumidity"],properties:["humiditySetting"]},Fan:{name:"Fan",methods:["setFan"],properties:["fan"]},RTCSignalingChannel:{name:"RTCSignalingChannel",methods:["startRTCSignalingSession"],properties:[]},RTCSignalingClient:{name:"RTCSignalingClient",methods:["createRTCSignalingSession"],properties:[]},LauncherApplication:{name:"LauncherApplication",methods:[],properties:["applicationInfo"]},ScryptedUser:{name:"ScryptedUser",methods:["getScryptedUserAccessControl"],properties:[]},VideoFrameGenerator:{name:"VideoFrameGenerator",methods:["generateVideoFrames"],properties:[]},StreamService:{name:"StreamService",methods:["connectStream"],properties:[]},TTY:{name:"TTY",methods:[],properties:[]},TTYSettings:{name:"TTYSettings",methods:["getTTYSettings"],properties:[]},ChatCompletion:{name:"ChatCompletion",methods:["getChatCompletion","streamChatCompletion"],properties:["chatCompletionCapabilities"]},TextEmbedding:{name:"TextEmbedding",methods:["getTextEmbedding"],properties:[]},ImageEmbedding:{name:"ImageEmbedding",methods:["getImageEmbedding"],properties:[]},LLMTools:{name:"LLMTools",methods:["callLLMTool","getLLMTools"],properties:[]},ScryptedSystemDevice:{name:"ScryptedSystemDevice",methods:[],properties:["systemDevice"]},ScryptedDeviceCreator:{name:"ScryptedDeviceCreator",methods:[],properties:[]},ScryptedSettings:{name:"ScryptedSettings",methods:[],properties:[]}};var Ou;(function(i){i.Builtin="Builtin",i.Internal="Internal",i.Camera="Camera",i.Fan="Fan",i.Light="Light",i.Switch="Switch",i.Outlet="Outlet",i.Sensor="Sensor",i.Scene="Scene",i.Program="Program",i.Automation="Automation",i.Vacuum="Vacuum",i.Notifier="Notifier",i.Thermostat="Thermostat",i.Lock="Lock",i.PasswordControl="PasswordControl",i.Display="Display",i.SmartDisplay="SmartDisplay",i.Speaker="Speaker",i.SmartSpeaker="SmartSpeaker",i.RemoteDesktop="RemoteDesktop",i.Event="Event",i.Entry="Entry",i.Garage="Garage",i.DeviceProvider="DeviceProvider",i.DataSource="DataSource",i.API="API",i.Buttons="Buttons",i.Doorbell="Doorbell",i.Irrigation="Irrigation",i.Valve="Valve",i.Person="Person",i.SecuritySystem="SecuritySystem",i.WindowCovering="WindowCovering",i.Siren="Siren",i.AirPurifier="AirPurifier",i.Internet="Internet",i.Network="Network",i.Bridge="Bridge",i.LLM="LLM",i.Unknown="Unknown"})(Ou||($.ScryptedDeviceType=Ou={}));var Fu;(function(i){i.Humidify="Humidify",i.Dehumidify="Dehumidify",i.Auto="Auto",i.Off="Off"})(Fu||($.HumidityMode=Fu={}));var Du;(function(i){i.Auto="Auto",i.Manual="Manual"})(Du||($.FanMode=Du={}));var Hu;(function(i){i.C="C",i.F="F"})(Hu||($.TemperatureUnit=Hu={}));var zu;(function(i){i.Off="Off",i.Cool="Cool",i.Heat="Heat",i.HeatCool="HeatCool",i.Auto="Auto",i.FanOnly="FanOnly",i.Purifier="Purifier",i.Eco="Eco",i.Dry="Dry",i.On="On"})(zu||($.ThermostatMode=zu={}));var Nu;(function(i){i.Absolute="Absolute",i.Relative="Relative",i.Continuous="Continuous",i.Preset="Preset",i.Home="Home"})(Nu||($.PanTiltZoomMovement=Nu={}));var Bu;(function(i){i.Locked="Locked",i.Unlocked="Unlocked",i.Jammed="Jammed"})(Bu||($.LockState=Bu={}));var ju;(function(i){i.Trickle="trickle",i.Charging="charging",i.NotCharging="not-charging"})(ju||($.ChargeState=ju={}));var qu;(function(i){i.Inactive="Inactive",i.Idle="Idle",i.Active="Active",i.ActiveNightMode="ActiveNightMode"})(qu||($.AirPurifierStatus=qu={}));var Uu;(function(i){i.Manual="Manual",i.Automatic="Automatic"})(Uu||($.AirPurifierMode=Uu={}));var Vu;(function(i){i.Unknown="Unknown",i.Excellent="Excellent",i.Good="Good",i.Fair="Fair",i.Inferior="Inferior",i.Poor="Poor"})(Vu||($.AirQuality=Vu={}));var Wu;(function(i){i.Disarmed="Disarmed",i.HomeArmed="HomeArmed",i.AwayArmed="AwayArmed",i.NightArmed="NightArmed"})(Wu||($.SecuritySystemMode=Wu={}));var Ku;(function(i){i.Sensor="Sensor",i.Occupied="Occupied",i.Time="Time",i.Error="Error"})(Ku||($.SecuritySystemObstruction=Ku={}));var Gu;(function(i){i.Idle="Idle",i.Playing="Playing",i.Paused="Paused",i.Buffering="Buffering"})(Gu||($.MediaPlayerState=Gu={}));var Qu;(function(i){i.ScryptedDevice="ScryptedDevice",i.ScryptedPlugin="ScryptedPlugin",i.ScryptedPluginRuntime="ScryptedPluginRuntime",i.OnOff="OnOff",i.Brightness="Brightness",i.ColorSettingTemperature="ColorSettingTemperature",i.ColorSettingRgb="ColorSettingRgb",i.ColorSettingHsv="ColorSettingHsv",i.Buttons="Buttons",i.PressButtons="PressButtons",i.Sensors="Sensors",i.Notifier="Notifier",i.StartStop="StartStop",i.Pause="Pause",i.Dock="Dock",i.TemperatureSetting="TemperatureSetting",i.Thermometer="Thermometer",i.HumiditySensor="HumiditySensor",i.Camera="Camera",i.Resolution="Resolution",i.Microphone="Microphone",i.AudioVolumeControl="AudioVolumeControl",i.Display="Display",i.VideoCamera="VideoCamera",i.VideoCameraMask="VideoCameraMask",i.VideoTextOverlays="VideoTextOverlays",i.VideoRecorder="VideoRecorder",i.VideoRecorderManagement="VideoRecorderManagement",i.PanTiltZoom="PanTiltZoom",i.EventRecorder="EventRecorder",i.VideoClips="VideoClips",i.VideoCameraConfiguration="VideoCameraConfiguration",i.Intercom="Intercom",i.Lock="Lock",i.PasswordStore="PasswordStore",i.Scene="Scene",i.Entry="Entry",i.EntrySensor="EntrySensor",i.DeviceProvider="DeviceProvider",i.DeviceDiscovery="DeviceDiscovery",i.DeviceCreator="DeviceCreator",i.Battery="Battery",i.Charger="Charger",i.Reboot="Reboot",i.Refresh="Refresh",i.MediaPlayer="MediaPlayer",i.Online="Online",i.BufferConverter="BufferConverter",i.MediaConverter="MediaConverter",i.Settings="Settings",i.BinarySensor="BinarySensor",i.TamperSensor="TamperSensor",i.Sleep="Sleep",i.PowerSensor="PowerSensor",i.AudioSensor="AudioSensor",i.MotionSensor="MotionSensor",i.AmbientLightSensor="AmbientLightSensor",i.OccupancySensor="OccupancySensor",i.FloodSensor="FloodSensor",i.UltravioletSensor="UltravioletSensor",i.LuminanceSensor="LuminanceSensor",i.PositionSensor="PositionSensor",i.SecuritySystem="SecuritySystem",i.PM10Sensor="PM10Sensor",i.PM25Sensor="PM25Sensor",i.VOCSensor="VOCSensor",i.NOXSensor="NOXSensor",i.CO2Sensor="CO2Sensor",i.AirQualitySensor="AirQualitySensor",i.AirPurifier="AirPurifier",i.FilterMaintenance="FilterMaintenance",i.Readme="Readme",i.OauthClient="OauthClient",i.MixinProvider="MixinProvider",i.HttpRequestHandler="HttpRequestHandler",i.EngineIOHandler="EngineIOHandler",i.PushHandler="PushHandler",i.Program="Program",i.Scriptable="Scriptable",i.ClusterForkInterface="ClusterForkInterface",i.ObjectDetector="ObjectDetector",i.ObjectDetection="ObjectDetection",i.ObjectDetectionPreview="ObjectDetectionPreview",i.ObjectDetectionGenerator="ObjectDetectionGenerator",i.HumiditySetting="HumiditySetting",i.Fan="Fan",i.RTCSignalingChannel="RTCSignalingChannel",i.RTCSignalingClient="RTCSignalingClient",i.LauncherApplication="LauncherApplication",i.ScryptedUser="ScryptedUser",i.VideoFrameGenerator="VideoFrameGenerator",i.StreamService="StreamService",i.TTY="TTY",i.TTYSettings="TTYSettings",i.ChatCompletion="ChatCompletion",i.TextEmbedding="TextEmbedding",i.ImageEmbedding="ImageEmbedding",i.LLMTools="LLMTools",i.ScryptedSystemDevice="ScryptedSystemDevice",i.ScryptedDeviceCreator="ScryptedDeviceCreator",i.ScryptedSettings="ScryptedSettings"})(Qu||($.ScryptedInterface=Qu={}));var Yu;(function(i){i.Url="text/x-uri",i.InsecureLocalUrl="text/x-insecure-local-uri",i.LocalUrl="text/x-local-uri",i.ServerId="text/x-server-id",i.PushEndpoint="text/x-push-endpoint",i.SchemePrefix="x-scrypted/x-scrypted-scheme-",i.MediaStreamUrl="text/x-media-url",i.MediaObject="x-scrypted/x-scrypted-media-object",i.RequestMediaObject="x-scrypted/x-scrypted-request-media-object",i.RequestMediaStream="x-scrypted/x-scrypted-request-stream",i.MediaStreamFeedback="x-scrypted/x-media-stream-feedback",i.FFmpegInput="x-scrypted/x-ffmpeg-input",i.FFmpegTranscodeStream="x-scrypted/x-ffmpeg-transcode-stream",i.RTCSignalingChannel="x-scrypted/x-scrypted-rtc-signaling-channel",i.RTCSignalingSession="x-scrypted/x-scrypted-rtc-signaling-session",i.RTCConnectionManagement="x-scrypted/x-scrypted-rtc-connection-management",i.Image="x-scrypted/x-scrypted-image"})(Yu||($.ScryptedMimeTypes=Yu={}))});var $a=S(bi=>{"use strict";Object.defineProperty(bi,"__esModule",{value:!0});bi.SidebandBufferSerializer=bi.BufferSerializer=void 0;var os=class{serialize(r){return console.warn("Using slow buffer serialization. Ensure the peer supports SidebandBufferSerializer."),r.toString("base64")}deserialize(r){return console.warn("Using slow buffer deserialization. Ensure the peer supports SidebandBufferSerializer."),Buffer.from(r,"base64")}};bi.BufferSerializer=os;var Ca=class{bufferSerializer=new os;serialize(r,e){if(!e)return this.bufferSerializer.serialize(r);let t=e.buffers=e.buffers||[];return t.push(r),t.length-1}deserialize(r,e){return e?.buffers?e.buffers[r]:this.bufferSerializer.deserialize(r)}};bi.SidebandBufferSerializer=Ca});var Ta=S(ve=>{"use strict";Object.defineProperty(ve,"__esModule",{value:!0});ve.propertyInterfaces=ve.allInterfaceProperties=void 0;ve.getPropertyInterfaces=Zu;ve.getInterfaceMethods=Xu;ve.getInterfaceProperties=Ju;ve.isValidInterfaceMethod=$_;ve.isValidInterfaceProperty=S_;var Sa=Rt();ve.allInterfaceProperties=[].concat(...Object.values(Sa.ScryptedInterfaceDescriptors).map(i=>i.properties));function Zu(i){let r={};for(let e of Object.values(i))for(let t of e.properties)r[t]=e.name;return r}ve.propertyInterfaces=Zu(Sa.ScryptedInterfaceDescriptors);function Xu(i,r){return Object.values(i).filter(e=>r.has(e.name)).map(e=>e.methods).flat()}function Ju(i,r){return Object.values(i).filter(e=>r.has(e.name)).map(e=>e.properties).flat()}function $_(i,r,e){return Xu(i,r).includes(e)||i[Sa.ScryptedInterface.ScryptedDevice].methods.includes(e)}function S_(i,r,e){return Ju(i,new Set(r)).includes(e)}});var eh=S(Ea=>{"use strict";Object.defineProperty(Ea,"__esModule",{value:!0});Ea.checkProperty=A_;var gi=Rt(),T_=Ae(),E_=Ta();function A_(i,r){if(i===gi.ScryptedInterfaceProperty.id)throw new Error("id is read only");if(i===gi.ScryptedInterfaceProperty.nativeId)throw new Error("nativeId is read only");if(i===gi.ScryptedInterfaceProperty.mixins)throw new Error("mixins is read only");if(i===gi.ScryptedInterfaceProperty.interfaces)throw new Error("interfaces is a read only post-mixin computed property, use providedInterfaces");if(T_.RpcPeer.isRpcProxy(r))throw new Error("value must be a primitive type");if(E_.propertyInterfaces[i.toString()]===gi.ScryptedInterface.ScryptedDevice&&i!==gi.ScryptedInterfaceProperty.info)throw new Error(`${i.toString()} can not be set. Use DeviceManager.onDevicesChanges or DeviceManager.onDeviceDiscovered to update the device description.`)}});var th=S(lt=>{"use strict";Object.defineProperty(lt,"__esModule",{value:!0});lt.StorageImpl=lt.DeviceManagerImpl=lt.DeviceStateProxyHandler=void 0;var P_=Ae(),L_=eh(),Aa=class{console;nativeId;api;logger;constructor(r,e,t){this.console=t,this.api=r,this.nativeId=e}async ensureLogger(){return this.logger||(this.logger=this.api.getLogger(this.nativeId)),await this.logger}async log(r,e){(await this.ensureLogger()).log(r,e)}a(r){this.log("a",r)}async clear(){(await this.ensureLogger()).clear()}async clearAlert(r){(await this.ensureLogger()).clearAlert(r)}async clearAlerts(){(await this.ensureLogger()).clearAlerts()}d(r){this.log("d",r)}e(r){this.log("e",r)}i(r){this.log("i",r)}v(r){this.log("v",r)}w(r){this.log("w",r)}},nr=class{deviceManager;id;setState;constructor(r,e,t){this.deviceManager=r,this.id=e,this.setState=t}get(r,e,t){return e==="id"?this.id:e===P_.RpcPeer.PROPERTY_PROXY_PROPERTIES?{id:this.id}:e==="setState"?this.setState:this.deviceManager.systemManager.state[this.id][e]?.value}set(r,e,t,n){return(0,L_.checkProperty)(e.toString(),t),this.deviceManager.systemManager.state[this.id][e]={value:t},this.setState(e.toString(),t),!0}};lt.DeviceStateProxyHandler=nr;var Pa=class{systemManager;getDeviceConsole;getMixinConsole;api;nativeIds=new Map;deviceStorage=new Map;mixinStorage=new Map;constructor(r,e,t){this.systemManager=r,this.getDeviceConsole=e,this.getMixinConsole=t}async requestRestart(){return this.api.requestRestart()}getDeviceLogger(r){return new Aa(this.api,r,this.getDeviceConsole?.(r)||console)}getDeviceState(r){let e=new nr(this,this.nativeIds.get(r).id,(t,n)=>this.api.setState(r,t,n));return new Proxy(e,e)}createDeviceState(r,e){let t=new nr(this,r,e);return new Proxy(t,t)}getDeviceStorage(r){let e=this.deviceStorage.get(r);return e||(e=new sr(this,r),this.deviceStorage.set(r,e)),e}getMixinStorage(r,e){let t=this.mixinStorage.get(e);t||(t=new Map,this.mixinStorage.set(e,t));let n=t.get(r);return n||(n=new sr(this,e,`mixin:${r}:`),t.set(r,n)),n}pruneMixinStorage(){for(let r of this.nativeIds.keys()){let e=this.nativeIds.get(r).storage;for(let t of Object.keys(e)){if(!t.startsWith("mixin:"))continue;let[,n]=t.split(":");n&&!this.systemManager.state[n]&&delete e[t]}}}async onMixinEvent(r,e,t,n){return this.api.onMixinEvent(r,e,t,n)}getNativeIds(){return Array.from(this.nativeIds.keys())}async onDeviceDiscovered(r){return this.api.onDeviceDiscovered(r)}async onDeviceRemoved(r){return this.api.onDeviceRemoved(r)}async onDeviceEvent(r,e,t){return this.api.onDeviceEvent(r,e,t)}async onDevicesChanged(r){return this.api.onDevicesChanged(r)}};lt.DeviceManagerImpl=Pa;function as(i){return i===null?"null":i===void 0?"undefined":i.toString()}var sr=class i{deviceManager;nativeId;prefix;api;static allowedMethods=["length","clear","getItem","setItem","key","removeItem"];static indexedHandler={get(r,e){let t=e.toString();if(i.allowedMethods.includes(t)){let n=r[t];return t==="length"?n:n.bind(r)}return r.getItem(as(e))},set(r,e,t){return r.setItem(as(e),t),!0}};constructor(r,e,t){return this.deviceManager=r,this.nativeId=e,this.prefix=t,this.deviceManager=r,this.api=r.api,this.nativeId=e,this.prefix||(this.prefix=""),new Proxy(this,i.indexedHandler)}get storage(){return this.deviceManager.nativeIds.get(this.nativeId).storage}get length(){return Object.keys(this.storage).filter(r=>r.startsWith(this.prefix)).length}clear(){if(!this.prefix)this.deviceManager.nativeIds.get(this.nativeId).storage={};else{let r=this.storage;Object.keys(this.storage).filter(e=>e.startsWith(this.prefix)).forEach(e=>delete r[e])}this.api.setStorage(this.nativeId,this.storage)}getItem(r){return this.storage[this.prefix+r]}key(r){return this.prefix?Object.keys(this.storage).filter(e=>e.startsWith(this.prefix))[r].substring(this.prefix.length):Object.keys(this.storage)[r]}removeItem(r){delete this.storage[this.prefix+r],this.api.setStorage(this.nativeId,this.storage)}setItem(r,e){r=as(r),e=as(e),this.storage[this.prefix+r]!==e&&(this.storage[this.prefix+r]=e,this.api.setStorage(this.nativeId,this.storage))}};lt.StorageImpl=sr});var ih=S(ls=>{"use strict";Object.defineProperty(ls,"__esModule",{value:!0});ls.EndpointManagerImpl=void 0;var _i=Rt(),La=class{deviceManager;api;pluginId;mediaManager;getEndpoint(r){if(!r)return this.pluginId;let e=this.deviceManager.nativeIds.get(r)?.id;if(!e)throw new Error("invalid nativeId "+r);return r?e:this.pluginId}async getUrlSafeIp(){let r=await this.api.getComponent("SCRYPTED_IP_ADDRESS");return r?.includes(":")?`[${r}]`:r}async getAuthenticatedPath(r){return this.getPath(r)}async getInsecurePublicLocalEndpoint(r){return this.getLocalEndpoint(r,{insecure:!0,public:!0})}async getPublicCloudEndpoint(r){return this.getCloudEndpoint(r,{public:!0})}async getPublicLocalEndpoint(r){return this.getLocalEndpoint(r,{public:!0})}async getPublicPushEndpoint(r){let e=await this.mediaManager.createMediaObject(Buffer.from(this.getEndpoint(r)),_i.ScryptedMimeTypes.PushEndpoint);return this.mediaManager.convertMediaObjectToUrl(e,_i.ScryptedMimeTypes.PushEndpoint)}async getPath(r,e){return`/endpoint/${this.getEndpoint(r)}/${e?.public?"public/":""}`}async getLocalEndpoint(r,e){let t=e?.insecure?"http":"https",n=await this.api.getComponent(e?.insecure?"SCRYPTED_INSECURE_PORT":"SCRYPTED_SECURE_PORT"),s=await this.getPath(r,e);return`${t}://${await this.getUrlSafeIp()}:${n}${s}`}async getCloudEndpoint(r,e){let t=await this.getLocalEndpoint(r,e),n=await this.mediaManager.createMediaObject(Buffer.from(t),_i.ScryptedMimeTypes.LocalUrl);return this.mediaManager.convertMediaObjectToUrl(n,_i.ScryptedMimeTypes.LocalUrl)}async getCloudPushEndpoint(r){let e=await this.mediaManager.createMediaObject(Buffer.from(this.getEndpoint(r)),_i.ScryptedMimeTypes.PushEndpoint);return this.mediaManager.convertMediaObjectToUrl(e,_i.ScryptedMimeTypes.PushEndpoint)}async setLocalAddresses(r){return(await this.api.getComponent("addresses")).setLocalAddresses(r)}async getLocalAddresses(){return await(await this.api.getComponent("addresses")).getLocalAddresses()}async setAccessControlAllowOrigin(r){let e=this;return(await this.deviceManager.systemManager.getComponent("setAccessControlAllowOrigin"))(r)}};ls.EndpointManagerImpl=La});var rh=S(It=>{"use strict";Object.defineProperty(It,"__esModule",{value:!0});It.WebSocketSerializer=It.WebSocketConnection=void 0;It.createWebSocketClass=M_;var Ma=Ae(),Ra=class{events={};dispatchEvent(r){let e=this.events[r.type];if(e)for(let t of e)t(r)}addEventListener(r,e){let t=this.events[r];t||(t=this.events[r]=[]),t.push(e)}removeEventListener(r,e){let t=this.events[r];if(!t)return;let n=t.indexOf(e);n>-1&&t.splice(n,1)}};function ds(i,r){Object.defineProperty(i,"on"+r,{get:function(){throw new Error(`${r} is write only`)},set:function(e){this.events[r]=[e]}})}function M_(i){class r extends Ra{connection;_url;_protocols;readyState;constructor(t,n){super(),this.connection=t,this._url=t.url,this._protocols=n,this.readyState=0,i(t,{connect:(s,o)=>{if(s!=null){this.dispatchEvent({type:"error",message:s.toString()});return}this.readyState=1,this.dispatchEvent({type:"open"})},end:()=>{this.readyState=3,this.dispatchEvent({type:"close",reason:"closed"})},error:s=>{this.readyState=3,this.dispatchEvent({type:"error",message:s.toString()})},data:s=>{this.dispatchEvent({type:"message",data:s,source:this})}})}send(t){this.connection.send(t)}get url(){return this._url}get extensions(){return""}close(t){this.connection.close(t)}}return ds(r.prototype,"close"),ds(r.prototype,"error"),ds(r.prototype,"message"),ds(r.prototype,"open"),r}var Ia=class{url;websocketMethods;[Ma.RpcPeer.PROPERTY_PROXY_PROPERTIES];[Ma.RpcPeer.PROPERTY_PROXY_ONEWAY_METHODS]=["send","close"];constructor(r,e){this.url=r,this.websocketMethods=e,this[Ma.RpcPeer.PROPERTY_PROXY_PROPERTIES]={url:r}}send(r){return this.websocketMethods.send(r)}close(r){return this.websocketMethods.close(r)}};It.WebSocketConnection=Ia;var Oa=class{WebSocket;serialize(r,e){throw new Error("WebSocketSerializer should only be used for deserialization.")}deserialize(r,e){if(this.WebSocket)return new this.WebSocket(r)}};It.WebSocketSerializer=Oa});var sh=S(Ot=>{"use strict";Object.defineProperty(Ot,"__esModule",{value:!0});Ot.EventRegistry=Ot.EventListenerRegisterImpl=void 0;Ot.getMixinEventName=nh;var R_=Rt(),or=class{removeListener;constructor(r){this.removeListener=r}};Ot.EventListenerRegisterImpl=or;function nh(i){let{event:r,mixinId:e}=i||{};return!r&&typeof i=="string"&&(r=i),r||(r=void 0),e?`${r}-mixin-${e}`:r}var I_=new Set([R_.ScryptedInterface.ScryptedDevice,"Logger"]),Fa=class{systemListeners=new Set;listeners={};listen(r){let e=this.systemListeners;return e.add(r),new or(()=>{e.delete(r),r=void 0})}listenDevice(r,e,t){let n=nh(e),s=`${r}#${n}`,o=this.listeners[s];return o||(o=new Set,this.listeners[s]=o),o.add(t),new or(()=>{o.delete(t),t=void 0})}notify(r,e,t,n,s,o){let{changed:a,mixinId:d}=o||{};if(n&&!a)return!1;let u={eventId:void 0,eventInterface:t,eventTime:e,property:n,mixinId:d};return this.notifyEventDetails(r,u,s)}notifyEventDetails(r,e,t,n){if(e.eventId||=Math.random().toString(36).substring(2),n||=e.eventInterface,e.property&&!e.mixinId||I_.has(n))for(let a of this.systemListeners)a(r,e,t);let s=this.listeners[`${r}#${n}`];if(s)for(let a of s)a(e,t);let o=this.listeners[`${r}#undefined`];if(o)for(let a of o)a(e,t);return!0}};Ot.EventRegistry=Fa});var ah=S(cs=>{"use strict";Object.defineProperty(cs,"__esModule",{value:!0});cs.SystemManagerImpl=void 0;var re=Rt(),O_=sh(),Da=Ae(),Ft=Ta();function F_(i,r){let e=new Ha(i,r);return new Proxy(e,e)}var Ha=class{id;systemManager;customProperties;device;constructor(r,e){this.id=r,this.systemManager=e}toPrimitive(){return`ScryptedDevice-${this.id}`}ownKeys(r){let e=new Set(this.systemManager.state[this.id].interfaces.value),t=(0,Ft.getInterfaceMethods)(this.systemManager.descriptors||re.ScryptedInterfaceDescriptors,e),n=(0,Ft.getInterfaceProperties)(this.systemManager.descriptors||re.ScryptedInterfaceDescriptors,e);return[...t,...n]}getOwnPropertyDescriptor(r,e){let t=new Set(this.systemManager.state[this.id].interfaces.value),n=(0,Ft.getInterfaceMethods)(this.systemManager.descriptors||re.ScryptedInterfaceDescriptors,t),s=e.toString();if(n.includes(s))return{configurable:!0};if((0,Ft.getInterfaceProperties)(this.systemManager.descriptors||re.ScryptedInterfaceDescriptors,t).includes(s))return{configurable:!0,value:this.systemManager.state[this.id][s]?.value}}deleteProperty(r,e){let t=e.toString();return Object.keys(re.ScryptedInterfaceProperty).includes(t)?!1:(this.customProperties||=new Map,this.customProperties.set(e,void 0),!0)}set(r,e,t,n){let s=e.toString();return Object.keys(re.ScryptedInterfaceProperty).includes(s)?!1:(this.customProperties||=new Map,this.customProperties.set(e,t),!0)}get(r,e,t){if(e==="id")return this.id;if(this.customProperties?.has(e))return this.customProperties.get(e);let n=Da.RpcPeer.handleFunctionInvocations(this,r,e,t);if(n)return n;let s=new Set(this.systemManager.state[this.id].interfaces?.value||[]),o=e.toString();if(this.systemManager.propertyInterfaces?.[o]||Ft.propertyInterfaces[o])return this.systemManager.state[this.id]?.[e]?.value;if((0,Ft.isValidInterfaceMethod)(this.systemManager.descriptors||re.ScryptedInterfaceDescriptors,s,o))return re.ScryptedInterfaceDescriptors[re.ScryptedInterface.ScryptedDevice].methods.includes(o)?this[e].bind(this):new Proxy(()=>e,this)}ensureDevice(){return this.device||(this.device=this.systemManager.api.getDeviceById(this.id)),this.device}async apply(r,e,t){let n=r();return(await this.ensureDevice())[n](...t)}listen(r,e){return this.systemManager.listenDevice(this.id,r,e)}async setName(r){return this.systemManager.api.setDeviceProperty(this.id,re.ScryptedInterfaceProperty.name,r)}async setRoom(r){return this.systemManager.api.setDeviceProperty(this.id,re.ScryptedInterfaceProperty.room,r)}async setType(r){return this.systemManager.api.setDeviceProperty(this.id,re.ScryptedInterfaceProperty.type,r)}async setMixins(r){await(await this.systemManager.getComponent("plugins")).setMixins(this.id,r)}async probe(){return this.apply(()=>"probe",void 0,[])}},za=class{promise;constructor(r){this.promise=r}async removeListener(){try{let r=await this.promise;this.promise=void 0,r?.removeListener()}catch(r){console.error("removeListener",r)}}};function oh(i){let r=i,e=r[Da.RpcPeer.PROPERTY_PROXY_ONEWAY_METHODS]||[];return e.includes(null)||e.push(null),r[Da.RpcPeer.PROPERTY_PROXY_ONEWAY_METHODS]=e,i}var Na=class{api;state;deviceProxies={};log;events=new O_.EventRegistry;typesVersion;descriptors;propertyInterfaces;getDeviceState(r){return this.state[r]}getSystemState(){return this.state}getDeviceById(r,e){let t;if(this.state[r]){if(e!=null)return;t=r}else for(let s of Object.keys(this.state)){let o=this.state[s];if(o&&o[re.ScryptedInterfaceProperty.pluginId]?.value===r&&o[re.ScryptedInterfaceProperty.nativeId]?.value==e){t=s;break}}if(!t)return;let n=this.deviceProxies[t];return n||(n=this.deviceProxies[t]=F_(t,this)),n}getDeviceByName(r){for(let e of Object.keys(this.state)){let t=this.state[e];if(t.interfaces?.value?.includes(re.ScryptedInterface.ScryptedPlugin)&&t.pluginId?.value===r)return this.getDeviceById(e);if(t.name.value===r)return this.getDeviceById(e)}}listen(r){return this.events.listen(oh((e,t,n)=>r(this.getDeviceById(e),t,n)))}listenDevice(r,e,t){let{watch:n}=e||{};return n?this.events.listenDevice(r,e,(s,o)=>t(this.getDeviceById(r),s,o)):new za(this.api.listenDevice(r,e,oh((s,o)=>t(this.getDeviceById(r),s,o))))}async removeDevice(r){return this.api.removeDevice(r)}getComponent(r){return this.api.getComponent(r)}setScryptedInterfaceDescriptors(r,e){return this.typesVersion=r,this.descriptors=e,this.propertyInterfaces=(0,Ft.getPropertyInterfaces)(e),this.api.setScryptedInterfaceDescriptors(r,e)}};cs.SystemManagerImpl=Na});var lh=S(ps=>{"use strict";Object.defineProperty(ps,"__esModule",{value:!0});ps.ClusterManagerImpl=void 0;var Ba=class{clusterMode;api;clusterWorkerId;clusterServicePromise;constructor(r,e,t){this.clusterMode=r,this.api=e,this.clusterWorkerId=t}getClusterWorkerId(){return this.clusterWorkerId}getClusterAddress(){return process.env.SCRYPTED_CLUSTER_ADDRESS}getClusterMode(){return this.clusterMode}async getClusterWorkers(){return(await this.getClusterService()).getClusterWorkers()}getClusterService(){return this.clusterServicePromise||=this.api.getComponent("cluster-fork"),this.clusterServicePromise}};ps.ClusterManagerImpl=Ba});var ph=S(us=>{"use strict";Object.defineProperty(us,"__esModule",{value:!0});us.setupPluginRemote=N_;us.attachPluginRemote=B_;var vi=Rt(),qa=Ae(),ch=$a(),dh=th(),D_=ih(),ja=rh(),H_=ah(),z_=lh();async function N_(i,r,e,t,n){try{i.constructorSerializerMap.get(Buffer)||i.addSerializer(Buffer,"Buffer",new ch.BufferSerializer);let o=await(await i.getParam("getRemote"))(r,e,t),a=i.tags.acl,d=(h,p)=>{if(p=p||n()[h],a&&p){p=Object.assign({},p);for(let m of Object.keys(p))a.shouldRejectProperty(h,m)&&delete p[m];let f=p.interfaces?.value;f&&(f=f.filter(m=>!a.shouldRejectInterface(h,m)),p.interfaces={value:f})}return p},u=()=>{let h=n();if(a){h=Object.assign({},h);for(let p of Object.keys(h)){if(a.shouldRejectDevice(p)){delete h[p];continue}h[p]=d(p,h[p])}}return h};return await o.setSystemState(u()),r.listen((h,p,f)=>{if(!a?.shouldRejectEvent(p.property===vi.ScryptedInterfaceProperty.id?f:h,p)){if(p.eventInterface===vi.ScryptedInterface.ScryptedDevice){p.property===vi.ScryptedInterfaceProperty.id?o.updateDeviceState(f,void 0):o.updateDeviceState(h,d(h));return}p.property&&!p.mixinId?o.notify(h,p,n()[h]?.[p.property]).catch(()=>{}):o.notify(h,p,f).catch(()=>{})}}),o}catch(s){throw new qa.RPCResultError(i,"error while retrieving PluginRemote",s)}}function B_(i,r){let{createMediaManager:e,getServicePort:t,getDeviceConsole:n,getMixinConsole:s}=r||{};i.constructorSerializerMap.get(Buffer)||i.addSerializer(Buffer,"Buffer",new ch.BufferSerializer);let o={},a=new ja.WebSocketSerializer;i.addSerializer(ja.WebSocketConnection,"WebSocketConnection",a);let d,u=new Promise(h=>d=h);return i.params.getRemote=async(h,p,f)=>{a.WebSocket=(0,ja.createWebSocketClass)((w,E)=>{let{url:O}=w;if(O.startsWith("io://")||O.startsWith("ws://")){let B=O.substring(5);o[B]=E,E.connect(void 0,{close:F=>w.close(F),send:F=>w.send(F)})}else throw new Error("unsupported websocket")}),h=await r?.onGetRemote?.(h,p)||h;let m=new H_.SystemManagerImpl,b=new dh.DeviceManagerImpl(m,n,s),v=new D_.EndpointManagerImpl,g=new z_.ClusterManagerImpl(void 0,h,void 0),k=await h.getMediaManager();k||(i.params.createMediaManager=async()=>e(m,b));let I=k||await e(m,b);i.params.mediaManager=I,m.api=h,b.api=h;let T=b.getDeviceLogger(void 0);m.log=T;let M={systemManager:m,deviceManager:b,endpointManager:v,mediaManager:I,clusterManager:g,log:T,pluginHostAPI:h,pluginRemoteAPI:void 0,serverVersion:f?.serverVersion,connect:void 0,fork:void 0,connectRPCObject:void 0};delete i.params.getRemote,v.api=h,v.deviceManager=b,v.mediaManager=I,v.pluginId=p;let N=new dh.StorageImpl(b,void 0),Q={[qa.RpcPeer.PROPERTY_JSON_DISABLE_SERIALIZATION]:!0,[qa.RpcPeer.PROPERTY_PROXY_ONEWAY_METHODS]:["notify","updateDeviceState","setSystemState","ioEvent","setNativeId"],getServicePort:t,async createDeviceState(w,E){return b.createDeviceState(w,E)},async ioEvent(w,E,O){let B=o[w];if(B)switch(E){case"message":B.data(O);break;case"close":B.end(),delete o[w];break}},async setNativeId(w,E,O){w===null&&(w=void 0),E?b.nativeIds.set(w?.toString(),{id:E,storage:O}):b.nativeIds.delete(w)},async updateDeviceState(w,E){E?(m.state[w]=E,m.events.notify(w,void 0,vi.ScryptedInterface.ScryptedDevice,void 0,E,{changed:!0})):(delete m.state[w],m.events.notify(void 0,void 0,vi.ScryptedInterface.ScryptedDevice,vi.ScryptedInterfaceProperty.id,w,{changed:!0}))},async notify(w,E,O,B,F,Pe){if(typeof E=="number"){let Z=E,U=O;if(B){let J=m.state?.[w];if(!J){T.w(`state not found for ${w}`);return}J[B]=F,m.events.notify(w,Z,U,B,F.value,{changed:Pe})}else m.events.notify(w,Z,U,B,F,{changed:Pe})}else{let Z=E,U=O;if(Z.property&&!Z.mixinId){let J=m.state?.[w];if(!J){T.w(`state not found for ${w}`);return}J[Z.property]=U,m.events.notifyEventDetails(w,Z,U.value)}else m.events.notifyEventDetails(w,Z,U)}},async setSystemState(w){m.state=w,b.pruneMixinStorage(),d(M)},async loadZip(w,E,O){let B={__filename:void 0,deviceManager:b,systemManager:m,mediaManager:I,endpointManager:v,localStorage:N,pluginHostAPI:h,WebSocket:function(F){if(typeof F=="string")throw new Error("unsupported websocket");return F},pluginRuntimeAPI:M};B.pluginRuntimeAPI=M;try{return await r.onLoadZip(M,B,w,E,O)}catch(F){throw console.error("plugin start/fork failed",F),F}}};return M.pluginRemoteAPI=Q,Q},u}});var Va=S(yi=>{"use strict";Object.defineProperty(yi,"__esModule",{value:!0});yi.createDuplexRpcPeer=U_;yi.createRpcSerializer=uh;yi.createRpcDuplexSerializer=Ua;yi.createDataChannelSerializer=V_;var j_=$a(),q_=Ae();function U_(i,r,e,t){let n=Ua(t),s=new q_.RpcPeer(i,r,(o,a,d)=>{try{n.sendMessage(o,a,d)}catch(u){a?.(u),e.destroy()}});return n.setupRpcPeer(s),e.on("data",o=>n.onData(o)),e.on("close",n.onDisconnected),e.on("error",n.onDisconnected),s}function uh(i){let r,{sendMessageBuffer:e,sendMessageFinish:t}=i,n=!0,s=()=>{n=!1,r.kill("connection closed.")},o=(f,m,b)=>{if(!n){m?.(new Error("peer disconnected"));return}let v=b?.buffers;if(v)for(let g of v)e(g);t(f)},a;return{kill:f=>{r.kill(f)},sendMessage:o,setupRpcPeer:f=>{r=f,r.addSerializer(Buffer,"Buffer",new j_.SidebandBufferSerializer),r.constructorSerializerMap.set(Uint8Array,"Buffer")},onMessageBuffer:f=>{a=a||{},a.buffers||=[],a.buffers.push(f)},onMessageFinish:f=>{let m=a;a=void 0,r.handleMessage(f,m)},onDisconnected:s}}function Ua(i){let r=(p,f)=>{let m=Buffer.alloc(5);m.writeUInt32BE(f.length+1,0),m.writeUInt8(p,4),i.write(Buffer.concat([m,f]))},e=p=>f=>r(p,f),t=e(1),n=e(0),s=uh({sendMessageBuffer:t,sendMessageFinish:p=>n(Buffer.from(JSON.stringify(p)))}),o,a,d,u;return{onData:p=>{for(;p.length;){if(!a){if(o?o=Buffer.concat([o,p]):o=p,o.length<5)return;p=o.slice(5);let b=o.readUInt32BE(0)-1;u=o.readUInt8(4),p.length>=b&&u===0?(a=p.length===b?p:p.slice(0,b),d=b,p=p.slice(b)):(a=Buffer.alloc(b),d=0),o=void 0}let f=a.length-d;if(f){let b=p.slice(0,f);p=p.slice(f),a.set(b,d),d+=b.length}if(d!==a.length)return;let m=a;if(a=void 0,u===0)try{let b=JSON.parse(m.toString());s.onMessageFinish(b)}catch(b){s.kill("message parse failure "+b.message)}else s.onMessageBuffer(m)}},setupRpcPeer:s.setupRpcPeer,sendMessage:s.sendMessage,onDisconnected:s.onDisconnected}}function V_(i){let r;function t(){if(!r||r.length===0)return;let a=r;r=void 0;for(let d of a){let u=0;for(;u<d.length;){let h=d.length-u,p=Math.min(h,16384),f=d.subarray(u,u+p);i.send(f),u+=p}}}function n(a){let d=!!r;r||(r=[]),r.push(a),d||setTimeout(()=>t(),0)}return Ua({write:a=>{n(a)}})}});var hh=S((zk,W_)=>{W_.exports={name:"@scrypted/client",version:"1.3.26",description:"",main:"dist/packages/client/src/index.js",scripts:{prebuild:"rimraf dist",build:"tsc --outDir dist",prepublishOnly:"npm run build",test:'echo "Error: no test specified" && exit 1'},author:"",license:"ISC",devDependencies:{"@types/ip":"^1.1.3","@types/node":"^24.0.10","@types/ws":"^8.18.1","ts-node":"^10.9.2",typescript:"^5.8.3"},peerDependencies:{"@scrypted/types":"^0.5.44"},dependencies:{"engine.io-client":"^6.6.3","follow-redirects":"^1.15.9",rimraf:"^6.0.1"}}});var bh=S(ar=>{"use strict";Object.defineProperty(ar,"__esModule",{value:!0});ar.isIPV4Address=fh;ar.isIPV6Address=mh;ar.isIPAddress=Q_;var K_=/^(\d{1,3}\.){3,3}\d{1,3}$/,G_=/^(::)?(((\d{1,3}\.){3}(\d{1,3}){1})?([0-9a-f]){0,4}:{0,2}){1,8}(::)?$/i;function fh(i){return K_.test(i)}function mh(i){return G_.test(i)}function Q_(i){return fh(i)||mh(i)}});var Wa=S(ae=>{"use strict";Object.defineProperty(ae,"__esModule",{value:!0});ae.fetchStatusCodeOk=gh;ae.checkStatus=_h;ae.getFetchMethod=vh;ae.getHttpFetchAccept=yh;ae.hasHeader=hs;ae.removeHeader=xh;ae.setHeader=fs;ae.setDefaultHttpFetchAccept=wh;ae.createHeadersArray=kh;ae.createStringOrBufferBody=Ch;ae.domFetchParseIncomingMessage=$h;ae.domFetch=Y_;function gh(i){return i>=200&&i<=299}function _h(i){if(!gh(i))throw new Error(`http response statusCode ${i}`);return!0}function vh(i){return i.method||(i.body?"POST":"GET")}function yh(i){switch(i){case"json":return"application/json";case"text":return"text/plain"}}function hs(i,r){return r=r.toLowerCase(),i.find(([e])=>e.toLowerCase()===r)}function xh(i,r){r=r.toLowerCase();let e=i.filter(([t,n])=>t.toLowerCase()!==r);i.length=0,e.forEach(t=>i.push(t))}function fs(i,r,e){xh(i,r),i.push([r,e])}function wh(i,r){if(hs(i,"Accept"))return;let e=yh(r);e&&fs(i,"Accept",e)}function kh(i){let r=[];if(!i)return r;if(i instanceof Headers){for(let[e,t]of i.entries())r.push([e,t]);return r}if(i instanceof Array){for(let[e,t]of i)r.push([e,t]);return r}for(let e of Object.keys(i)){let t=i[e];r.push([e,t])}return r}function Ch(i,r){let e;return typeof r=="object"?(r=JSON.stringify(r),e="application/json"):typeof r=="string"&&(e="text/plain"),e&&!hs(i,"Content-Type")&&fs(i,"Content-Type",e),hs(i,"Content-Length")||(r=Buffer.from(r),fs(i,"Content-Length",r.length.toString())),r}async function $h(i,r){switch(r){case"json":return i.json();case"text":return i.text();case"readable":return i}return new Uint8Array(await i.arrayBuffer())}async function Y_(i){let r=kh(i.headers);wh(r,i.responseType);let{body:e}=i;e&&!(e instanceof ReadableStream)&&(e=Ch(r,e));let t,n;i.timeout&&(t=new AbortController,n=setTimeout(()=>t.abort(),i.timeout),i.signal?.addEventListener("abort",()=>t.abort(i.signal?.reason)));try{let{url:s}=i,o=await fetch(s,{method:vh(i),credentials:i.withCredentials?"include":void 0,headers:r,signal:t?.signal||i.signal,body:e});if(i?.checkStatusCode===void 0||i?.checkStatusCode)try{if(!(typeof i?.checkStatusCode=="function"?i.checkStatusCode:_h)(o.status))throw new Error(`http response statusCode ${o.status}`)}catch(a){throw o.arrayBuffer().catch(()=>{}),a}return{statusCode:o.status,headers:o.headers,body:await $h(o,i.responseType)}}finally{clearTimeout(n)}}});var Dt={};jf(Dt,{default:()=>Z_});var Z_,Ht=Bf(()=>{"use strict";Z_={}});var Eh=S(dr=>{"use strict";Object.defineProperty(dr,"__esModule",{value:!0});dr.getHttpFetchParser=Sh;dr.httpFetchParseIncomingMessage=Th;dr.httpFetch=iv;var lr=Wa();async function ms(i){let r=[];i.on("data",t=>r.push(t));let{once:e}=(Ht(),Bt(Dt));return await e(i,"end"),Buffer.concat(r)}var X_={async parse(i){return(await ms(i)).toString()}},J_={async parse(i){return JSON.parse((await ms(i)).toString())}},ev={async parse(i){return ms(i)}},tv={async parse(i){return i}};function Sh(i){switch(i){case"json":return J_;case"text":return X_;case"readable":return tv}return ev}function Th(i,r){return Sh(r).parse(i)}async function iv(i){let r=(0,lr.createHeadersArray)(i.headers);(0,lr.setDefaultHttpFetchAccept)(r,i.responseType);let{once:e}=(Ht(),Bt(Dt)),{PassThrough:t,Readable:n}=(Ht(),Bt(Dt)),{http:s,https:o}=(Ht(),Bt(Dt)),{url:a}=i,u=a.toString().startsWith("https:")?o:s,{body:h}=i;if(h&&!(h instanceof n)){let g=new t;g.write(Buffer.from((0,lr.createStringOrBufferBody)(r,h))),g.end(),h=g}let p,f;i.timeout&&(p=new AbortController,f=setTimeout(()=>p.abort(),i.timeout),i.signal?.addEventListener("abort",()=>p.abort(i.signal?.reason)));let m=p?.signal||i.signal;m?.addEventListener("abort",()=>v.destroy(new Error(i.signal?.reason||"abort")));let b={};for(let[g,k]of r)b[g]?b[g].push(k):b[g]=[k];let v=u.request(a,{method:(0,lr.getFetchMethod)(i),rejectUnauthorized:i.rejectUnauthorized,family:i.family,headers:b,signal:m,timeout:i.timeout});h?h.pipe(v):v.end();try{let[g]=await e(v,"response");if(i?.checkStatusCode===void 0||i?.checkStatusCode)try{let I=typeof i?.checkStatusCode=="function"?i.checkStatusCode:lr.checkStatus;if(!g.statusCode||!I(g.statusCode))throw new Error(`http response statusCode ${g.statusCode}`)}catch(I){throw ms(g).catch(()=>{}),I}let k=new Headers;for(let[I,T]of Object.entries(g.headers))for(let M of typeof T=="string"?[T]:T)k.append(I,M);return{statusCode:g.statusCode,headers:k,body:await Th(g,i.responseType)}}finally{clearTimeout(f)}}});var Mh=S(j=>{"use strict";var rv=j&&j.__createBinding||(Object.create?function(i,r,e,t){t===void 0&&(t=e);var n=Object.getOwnPropertyDescriptor(r,e);(!n||("get"in n?!r.__esModule:n.writable||n.configurable))&&(n={enumerable:!0,get:function(){return r[e]}}),Object.defineProperty(i,t,n)}:function(i,r,e,t){t===void 0&&(t=e),i[t]=r[e]}),nv=j&&j.__setModuleDefault||(Object.create?function(i,r){Object.defineProperty(i,"default",{enumerable:!0,value:r})}:function(i,r){i.default=r}),Za=j&&j.__importStar||function(){var i=function(r){return i=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},i(r)};return function(r){if(r&&r.__esModule)return r;var e={};if(r!=null)for(var t=i(r),n=0;n<t.length;n++)t[n]!=="default"&&rv(e,r,t[n]);return nv(e,r),e}}(),sv=j&&j.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(j,"__esModule",{value:!0});j.ScryptedClientLoginError=j.rpc_serializer=j.rpc=void 0;j.logoutScryptedClient=mv;j.getCurrentBaseUrl=bv;j.loginScryptedClient=Lh;j.checkScryptedClientLogin=Ya;j.redirectScryptedLogin=gv;j.combineBaseUrl=ur;j.redirectScryptedLogout=_v;j.connectScryptedClient=vv;var Ka=Za(Au()),ov=Pu(),av=Mu(),lv=ph(),Qa=Ae(),Ah=Va(),dv=sv(hh()),cv=bh(),pv=Wa(),uv=Eh();j.rpc=Za(Ae());j.rpc_serializer=Za(Va());var cr;try{throw new Error}catch{cr=pv.domFetch}var hv=Qa.RpcPeer.generateId();function Ga(i,r){return new Promise((e,t)=>{let n=a=>{o(),t(a)},s=(...a)=>{o(),e(a)},o=()=>{i.removeListener("error",n),i.removeListener(r,s)};i.once("error",n),i.once(r,s)})}function Ph(){return globalThis.navigator?.userAgent.includes("InstalledApp")}function fv(){return globalThis.matchMedia?.("(display-mode: standalone)").matches||Ph()}async function mv(i){let r=ur(i,"logout");return(await cr({url:r,withCredentials:!0,responseType:"json",rejectUnauthorized:!1})).body}function bv(){let i=new URL(window.location.href);i.search="",i.hash="";let e=window.location.pathname.split("/"),t=e.findIndex(s=>s==="endpoint");if(t===-1)return;let n=e.slice(0,t);return n.push(""),i.pathname=n.join("/"),i.toString()}async function Lh(i){let{baseUrl:r,username:e,password:t,change_password:n,maxAge:s}=i;!s&&fv()&&(s=365*24*60*60*1e3);let o=ur(r,"login"),a=await cr({url:o,body:{username:e,password:t,change_password:n,maxAge:s},rejectUnauthorized:!1,withCredentials:!0,responseType:"json"});if(a.statusCode!==200)throw new Error("status "+a.statusCode);let{body:d}=a;return{error:d.error,authorization:d.authorization,queryToken:d.queryToken,token:d.token,addresses:d.addresses,externalAddresses:d.externalAddresses,hostname:d.hostname,scryptedCloud:a.headers.get("x-scrypted-cloud")==="true",directAddress:a.headers.get("x-scrypted-direct-address"),cloudAddress:a.headers.get("x-scrypted-cloud-address"),serverId:a.headers.get("x-scrypted-server-id")}}async function Ya(i){let{baseUrl:r}=i||{},e=ur(r,"login"),t=new Headers;if(i?.previousLoginResult?.queryToken){let o=i?.previousLoginResult.username+":"+i.previousLoginResult.token,a=Buffer.from(o).toString("base64");t.set("Authorization",`Basic ${a}`)}let n=await cr({url:e,withCredentials:!0,headers:t,rejectUnauthorized:!1,responseType:"json"}),{body:s}=n;return{baseUrl:r,hostname:s.hostname,redirect:s.redirect,username:s.username,expiration:s.expiration,hasLogin:!!s.hasLogin,error:s.error,authorization:s.authorization,queryToken:s.queryToken,token:s.token,addresses:s.addresses,externalAddresses:s.externalAddresses,scryptedCloud:n.headers.get("x-scrypted-cloud")==="true",directAddress:n.headers.get("x-scrypted-direct-address"),cloudAddress:n.headers.get("x-scrypted-cloud-address"),serverId:n.headers.get("x-scrypted-server-id")}}var pr=class extends Error{result;constructor(r){super(r.error),this.result=r}};j.ScryptedClientLoginError=pr;function gv(i){let{baseUrl:r,redirect:e}=i||{};if(e=e||"/endpoint/@scrypted/core/public/",r){let n=new URL(e,r);n.searchParams.set("redirect_uri",window.location.href),e=n.toString()}else e=`${e}?redirect_uri=${encodeURIComponent(window.location.href)}`;let t=e;console.log("redirect_uri",t),globalThis.location.href=t}function ur(i,r){return i?new URL(r,i).toString():"/"+r}async function _v(i){globalThis.location.href=ur(i,"logout")}async function vv(i){let r=Date.now(),{baseUrl:e,pluginId:t,clientName:n,username:s,password:o}=i,a,d,u,h,p,f,m,b,v,g;console.log("@scrypted/client",dv.default.version);let k={},T=!globalThis.navigator?.userAgent.includes("Chrome")||Ph(),M=!1;if(s&&o){let L=await Lh(i);L.authorization&&(k.Authorization=L.authorization),u=L.addresses,h=L.externalAddresses,p=L.scryptedCloud,f=L.directAddress,m=L.cloudAddress,a=L.authorization,d=L.queryToken,v=L.token,b=L.hostname,g=L.serverId,console.log("login result",Date.now()-r,L)}else{let le=function(W){if(W.error||W.redirect)throw new pr(W);if(!W.authorization||!W.username||!W.queryToken)throw console.error(W),new Error("malformed login result");return W},L=new Set;if(i?.previousLoginResult?.token){for(let W of[...i?.previousLoginResult?.localAddresses||[],i?.previousLoginResult?.directAddress])W&&(T||i.direct)&&L.add(W);for(let W of[...i?.previousLoginResult?.externalAddresses||[],i?.previousLoginResult?.cloudAddress])W&&L.add(W)}let ye=[...L].map(W=>Ya({baseUrl:W,previousLoginResult:i?.previousLoginResult}).then(le)),gr=Ya({baseUrl:e,previousLoginResult:i?.previousLoginResult}).then(le);ye.push(gr);let V;try{V=await Promise.any(ye),M||=V.baseUrl!==e}catch{V=await gr}if(M&&console.log("Found direct login. Allowing alternate addresses."),V.error||V.redirect)throw new pr(V);u=V.addresses,h=V.externalAddresses,p=V.scryptedCloud,f=V.directAddress,m=V.cloudAddress,s=V.username,a=V.authorization,d=V.queryToken,v=V.token,b=V.hostname,g=V.serverId,console.log("login checked",Date.now()-r,V)}let N,Q=`endpoint/${t}/engine.io/api`,w=e?new URL(Q,e).pathname:"/"+Q,E=Math.random().toString(36).substring(3,10),O={path:w,query:{cacheBust:E},withCredentials:!0,extraHeaders:k,rejectUnauthorized:!1,transports:i?.transports},B=e||`${globalThis.location.protocol}//${globalThis.location.host}`,F=[],Pe=T;M||=p,(M&&i.local===void 0&&Pe||i.local)&&u&&F.push(...u);let Z=f&&(T||!(0,cv.isIPAddress)(f));if((M&&i.direct===void 0&&Z||i.direct)&&f&&F.push(f),M&&i.direct===void 0||i.direct){m&&F.push(m);for(let L of h||[])F.push(L)}let U=!!F.length;console.log({tryLocalAddressess:U});let J={...O,extraHeaders:{...O.extraHeaders}};J.extraHeaders.Authorization||=a;let ue=[],Le=[];if(U)for(let L of new Set(F)){console.log("trying",L);let le=new Ka.Socket(L,J);ue.push(le),Le.push((async()=>(await Ga(le,"open"),{connectionType:"http-direct",ready:le,address:L}))())}let ki=[...Le];Le.push((async()=>{let L=U?1e3:0;if(console.log("waiting",L),L)try{let ye=Promise.any(ki);await(0,ov.timeoutPromise)(L,ye),console.log("found direct connection, aborting scrypted cloud connection");return}catch{}let le=new Ka.Socket(B,O);return ue.push(le),await Ga(le,"open"),{ready:le,address:B,connectionType:p?"http-cloud":"http"}})());let Es=Promise.any(Le),{ready:mr,connectionType:Il,address:br,rpcPeer:Ke}=await Es;console.log("connected",Il,br),N=mr,ue=ue.filter(L=>L!==mr),ue.forEach(L=>{try{L.close()}catch{}});try{if(!Ke){let H=(0,Ah.createRpcSerializer)({sendMessageBuffer:z=>N.send(z),sendMessageFinish:z=>N.send(JSON.stringify(z))});Ke=new Qa.RpcPeer(n||"engine.io-client","api",(z,ee,xe)=>{try{H.sendMessage(z,ee,xe)}catch(vr){ee?.(vr)}}),N.on("message",z=>{z.constructor===Buffer||z.constructor===ArrayBuffer?H.onMessageBuffer(Buffer.from(z)):H.onMessageFinish(JSON.parse(z))}),H.setupRpcPeer(Ke)}let L=await(0,lv.attachPluginRemote)(Ke,void 0),{serverVersion:le,systemManager:ye,deviceManager:gr,endpointManager:V,mediaManager:W,clusterManager:Tf}=L;console.log("api attached",Date.now()-r),W.createMediaObject=async(H,z,ee)=>new av.MediaObject(z,H,ee);let[Ef]=await Promise.all([(async()=>{try{return!!await ye.getComponent("info")}catch{}return!1})()]);console.log("api initialized",Date.now()-r);let Af=Object.keys(ye.getSystemState()).map(H=>ye.getDeviceById(H)).find(H=>H.pluginId==="@scrypted/core"&&H.nativeId===`user:${s}`),_r=new Map,Pf=new FinalizationRegistry(H=>{H.kill("object finalized")}),Lf=(H,z)=>{if(!z?.dedicatedTransport){let xe=_r.get(H.port);if(xe)return xe}let ee=(async()=>{let xe="engine.io/connectRPCObject",yr={path:new URL(xe,br).pathname,query:{cacheBust:E,clusterObject:JSON.stringify(H),...d},withCredentials:!0,extraHeaders:k,rejectUnauthorized:!1,transports:i?.transports},Me=new Ka.Socket(br,yr),zt=!1,Ge,he,we,Fl=()=>{Ge&&(clearTimeout(Ge),Ge=void 0),he&&(clearTimeout(he),he=void 0)},Dl=z?.dedicatedTransport?.receiveTimeout?()=>{Ge&&clearTimeout(Ge),Ge=setTimeout(()=>{we&&we.kill("receive timeout")},z.dedicatedTransport.receiveTimeout)}:void 0,As=z?.dedicatedTransport?.sendTimeout?()=>{he&&clearTimeout(he),he=setTimeout(()=>{we&&we.kill("send timeout")},z.dedicatedTransport.sendTimeout)}:void 0;Me.on("close",()=>{if(we?.kill("socket closed"),z?.dedicatedTransport||_r.delete(H.port),!zt)throw new Error("peer disconnected before setup completed")});try{await Ga(Me,"open");let Nt=(0,Ah.createRpcDuplexSerializer)({write:Ci=>{As?.(),Me.send(Ci)}});return Me.on("message",Ci=>{Dl?.(),Nt.onData(Buffer.from(Ci))}),we=new Qa.RpcPeer(n||"engine.io-client","cluster-proxy",(Ci,Hl,If)=>{try{As?.(),Nt.sendMessage(Ci,Hl,If)}catch(Of){Hl?.(Of)}}),we.killedSafe.finally(()=>{Fl(),Me.close()}),Nt.setupRpcPeer(we),we.tags.localPort=hv,zt=!0,Dl?.(),As?.(),we}catch(Nt){throw Fl(),console.error("failure ipc connect",Nt),Me.close(),Nt}})();return z?.dedicatedTransport||_r.set(H.port,ee),ee},Mf=async(H,z)=>{let ee=await _r.get(z);return ee?.remoteWeakProxies?Object.values(ee.remoteWeakProxies).find(xe=>xe.deref()?.__cluster?.proxyId==H)?.deref():null},Rf=async(H,z)=>{let ee=H?.__cluster;if(!ee)return H;let{port:xe,proxyId:vr}=ee,yr=await Mf(vr,xe);if(yr)return yr;try{let zt=await Lf(ee,z),Ge=await zt.getParam("connectRPCObject");try{let he=await Ge(ee);if(!he)throw new Error("ipc object not found?");return z?.dedicatedTransport&&Pf.register(he,zt),he}catch(he){throw z?.dedicatedTransport&&zt.kill("connectRPCObject failed"),he}}catch(Me){return console.error("failure ipc",Me),H}},Ol={userId:Af?.id,serverVersion:le,username:s,pluginRemoteAPI:void 0,address:br,connectionType:Il,admin:Ef,systemManager:ye,clusterManager:Tf,deviceManager:gr,endpointManager:V,mediaManager:W,disconnect(){Ke.kill("disconnect requested")},pluginHostAPI:void 0,rpcPeer:Ke,loginResult:{username:s,token:v,directAddress:f,localAddresses:u,externalAddresses:h,scryptedCloud:p,queryToken:d,authorization:a,cloudAddress:m,hostname:b,serverId:g},connectRPCObject:Rf,fork:void 0,connect:void 0};return N.on("close",()=>{Ke.kill("socket closed")}),Ke.killed.finally(()=>{N.close(),Ol.onClose?.()}),Ol}catch(L){throw N.close(),L}}});var wr=globalThis,kr=wr.ShadowRoot&&(wr.ShadyCSS===void 0||wr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ps=Symbol(),Nl=new WeakMap,$i=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==Ps)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(kr&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=Nl.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&Nl.set(e,r))}return r}toString(){return this.cssText}},K=i=>new $i(typeof i=="string"?i:i+"",void 0,Ps),x=(i,...r)=>{let e=i.length===1?i[0]:r.reduce((t,n,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[s+1],i[0]);return new $i(e,i,Ps)},Bl=(i,r)=>{if(kr)i.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),n=wr.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,i.appendChild(t)}},Ls=kr?i=>i:i=>i instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return K(e)})(i):i;var{is:Uf,defineProperty:Vf,getOwnPropertyDescriptor:Wf,getOwnPropertyNames:Kf,getOwnPropertySymbols:Gf,getPrototypeOf:Qf}=Object,Cr=globalThis,jl=Cr.trustedTypes,Yf=jl?jl.emptyScript:"",Zf=Cr.reactiveElementPolyfillSupport,Si=(i,r)=>i,Ms={toAttribute(i,r){switch(r){case Boolean:i=i?Yf:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,r){let e=i;switch(r){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Ul=(i,r)=>!Uf(i,r),ql={attribute:!0,type:String,converter:Ms,reflect:!1,useDefault:!1,hasChanged:Ul};Symbol.metadata??=Symbol("metadata"),Cr.litPropertyMetadata??=new WeakMap;var Re=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=ql){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(r,t,e);n!==void 0&&Vf(this.prototype,r,n)}}static getPropertyDescriptor(r,e,t){let{get:n,set:s}=Wf(this.prototype,r)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let a=n?.call(this);s?.call(this,o),this.requestUpdate(r,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??ql}static _$Ei(){if(this.hasOwnProperty(Si("elementProperties")))return;let r=Qf(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(Si("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Si("properties"))){let e=this.properties,t=[...Kf(e),...Gf(e)];for(let n of t)this.createProperty(n,e[n])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let n of t)e.unshift(Ls(n))}else r!==void 0&&e.push(Ls(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Bl(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),n=this.constructor._$Eu(r,t);if(n!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:Ms).toAttribute(e,t.type);this._$Em=r,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(r,e){let t=this.constructor,n=t._$Eh.get(r);if(n!==void 0&&this._$Em!==n){let s=t.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Ms;this._$Em=n;let a=o.fromAttribute(e,s.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(r,e,t,n=!1,s){if(r!==void 0){let o=this.constructor;if(n===!1&&(s=this[r]),t??=o.getPropertyOptions(r),!((t.hasChanged??Ul)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(r)&&!this.hasAttribute(o._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:n,wrapped:s},o){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,o??e??this[r]),s!==!0||o!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),n===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,s]of t){let{wrapped:o}=s,a=this[n];o!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,s,a)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};Re.elementStyles=[],Re.shadowRootOptions={mode:"open"},Re[Si("elementProperties")]=new Map,Re[Si("finalized")]=new Map,Zf?.({ReactiveElement:Re}),(Cr.reactiveElementVersions??=[]).push("2.1.2");var Is=globalThis,Vl=i=>i,$r=Is.trustedTypes,Wl=$r?$r.createPolicy("lit-html",{createHTML:i=>i}):void 0,Os="$lit$",Ie=`lit$${Math.random().toFixed(9).slice(2)}$`,Fs="?"+Ie,Xf=`<${Fs}>`,ut=document,Ei=()=>ut.createComment(""),Ai=i=>i===null||typeof i!="object"&&typeof i!="function",Ds=Array.isArray,Xl=i=>Ds(i)||typeof i?.[Symbol.iterator]=="function",Rs=`[ 	
\f\r]`,Ti=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kl=/-->/g,Gl=/>/g,ct=RegExp(`>|${Rs}(?:([^\\s"'>=/]+)(${Rs}*=${Rs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ql=/'/g,Yl=/"/g,Jl=/^(?:script|style|textarea|title)$/i,Hs=i=>(r,...e)=>({_$litType$:i,strings:r,values:e}),l=Hs(1),C=Hs(2),Vy=Hs(3),Oe=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Zl=new WeakMap,pt=ut.createTreeWalker(ut,129);function ed(i,r){if(!Ds(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wl!==void 0?Wl.createHTML(r):r}var td=(i,r)=>{let e=i.length-1,t=[],n,s=r===2?"<svg>":r===3?"<math>":"",o=Ti;for(let a=0;a<e;a++){let d=i[a],u,h,p=-1,f=0;for(;f<d.length&&(o.lastIndex=f,h=o.exec(d),h!==null);)f=o.lastIndex,o===Ti?h[1]==="!--"?o=Kl:h[1]!==void 0?o=Gl:h[2]!==void 0?(Jl.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=ct):h[3]!==void 0&&(o=ct):o===ct?h[0]===">"?(o=n??Ti,p=-1):h[1]===void 0?p=-2:(p=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?ct:h[3]==='"'?Yl:Ql):o===Yl||o===Ql?o=ct:o===Kl||o===Gl?o=Ti:(o=ct,n=void 0);let m=o===ct&&i[a+1].startsWith("/>")?" ":"";s+=o===Ti?d+Xf:p>=0?(t.push(u),d.slice(0,p)+Os+d.slice(p)+Ie+m):d+Ie+(p===-2?a:m)}return[ed(i,s+(i[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},Pi=class i{constructor({strings:r,_$litType$:e},t){let n;this.parts=[];let s=0,o=0,a=r.length-1,d=this.parts,[u,h]=td(r,e);if(this.el=i.createElement(u,t),pt.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=pt.nextNode())!==null&&d.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(Os)){let f=h[o++],m=n.getAttribute(p).split(Ie),b=/([.?@])?(.*)/.exec(f);d.push({type:1,index:s,name:b[2],strings:m,ctor:b[1]==="."?Tr:b[1]==="?"?Er:b[1]==="@"?Ar:ft}),n.removeAttribute(p)}else p.startsWith(Ie)&&(d.push({type:6,index:s}),n.removeAttribute(p));if(Jl.test(n.tagName)){let p=n.textContent.split(Ie),f=p.length-1;if(f>0){n.textContent=$r?$r.emptyScript:"";for(let m=0;m<f;m++)n.append(p[m],Ei()),pt.nextNode(),d.push({type:2,index:++s});n.append(p[f],Ei())}}}else if(n.nodeType===8)if(n.data===Fs)d.push({type:2,index:s});else{let p=-1;for(;(p=n.data.indexOf(Ie,p+1))!==-1;)d.push({type:7,index:s}),p+=Ie.length-1}s++}}static createElement(r,e){let t=ut.createElement("template");return t.innerHTML=r,t}};function ht(i,r,e=i,t){if(r===Oe)return r;let n=t!==void 0?e._$Co?.[t]:e._$Cl,s=Ai(r)?void 0:r._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(i),n._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(r=ht(i,n._$AS(i,r.values),n,t)),r}var Sr=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,n=(r?.creationScope??ut).importNode(e,!0);pt.currentNode=n;let s=pt.nextNode(),o=0,a=0,d=t[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new jt(s,s.nextSibling,this,r):d.type===1?u=new d.ctor(s,d.name,d.strings,this,r):d.type===6&&(u=new Pr(s,this,r)),this._$AV.push(u),d=t[++a]}o!==d?.index&&(s=pt.nextNode(),o++)}return pt.currentNode=ut,n}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},jt=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,n){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=ht(this,r,e),Ai(r)?r===c||r==null||r===""?(this._$AH!==c&&this._$AR(),this._$AH=c):r!==this._$AH&&r!==Oe&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):Xl(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==c&&Ai(this._$AH)?this._$AA.nextSibling.data=r:this.T(ut.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,n=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=Pi.createElement(ed(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new Sr(n,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(r){let e=Zl.get(r.strings);return e===void 0&&Zl.set(r.strings,e=new Pi(r)),e}k(r){Ds(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let s of r)n===e.length?e.push(t=new i(this.O(Ei()),this.O(Ei()),this,this.options)):t=e[n],t._$AI(s),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Vl(r).nextSibling;Vl(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},ft=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,n,s){this.type=1,this._$AH=c,this._$AN=void 0,this.element=r,this.name=e,this._$AM=n,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=c}_$AI(r,e=this,t,n){let s=this.strings,o=!1;if(s===void 0)r=ht(this,r,e,0),o=!Ai(r)||r!==this._$AH&&r!==Oe,o&&(this._$AH=r);else{let a=r,d,u;for(r=s[0],d=0;d<s.length-1;d++)u=ht(this,a[t+d],e,d),u===Oe&&(u=this._$AH[d]),o||=!Ai(u)||u!==this._$AH[d],u===c?r=c:r!==c&&(r+=(u??"")+s[d+1]),this._$AH[d]=u}o&&!n&&this.j(r)}j(r){r===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Tr=class extends ft{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===c?void 0:r}},Er=class extends ft{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==c)}},Ar=class extends ft{constructor(r,e,t,n,s){super(r,e,t,n,s),this.type=5}_$AI(r,e=this){if((r=ht(this,r,e,0)??c)===Oe)return;let t=this._$AH,n=r===c&&t!==c||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,s=r!==c&&(t===c||n);n&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Pr=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){ht(this,r)}},id={M:Os,P:Ie,A:Fs,C:1,L:td,R:Sr,D:Xl,V:ht,I:jt,H:ft,N:Er,U:Ar,B:Tr,F:Pr},Jf=Is.litHtmlPolyfillSupport;Jf?.(Pi,jt),(Is.litHtmlVersions??=[]).push("3.3.3");var rd=(i,r,e)=>{let t=e?.renderBefore??r,n=t._$litPart$;if(n===void 0){let s=e?.renderBefore??null;t._$litPart$=n=new jt(r.insertBefore(Ei(),s),s,void 0,e??{})}return n._$AI(i),n};var zs=globalThis,y=class extends Re{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=rd(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Oe}};y._$litElement$=!0,y.finalized=!0,zs.litElementHydrateSupport?.({LitElement:y});var em=zs.litElementPolyfillSupport;em?.({LitElement:y});(zs.litElementVersions??=[]).push("4.2.2");var tm={feeding:{domain:"binary_sensor",translationKeys:["feeding"],idSuffixes:["_feeding"]},eating:{domain:"binary_sensor",translationKeys:["eating"],idSuffixes:["_eating"]},bowlFill:{domain:"sensor",translationKeys:["bowl_fill","bowl_fill_1"],idSuffixes:["_bowl_fill","_bowl_fill_1","_bowl_fill_hopper_1"]},hopperLevel1:{domain:"sensor",translationKeys:["hopper_1_level"],idSuffixes:["_hopper_1_level"]},hopperLevel2:{domain:"sensor",translationKeys:["hopper_2_level"],idSuffixes:["_hopper_2_level"]},hopperRemaining1:{domain:"sensor",translationKeys:["hopper_1_remaining"],idSuffixes:["_hopper_1_remaining"]},hopperRemaining2:{domain:"sensor",translationKeys:["hopper_2_remaining"],idSuffixes:["_hopper_2_remaining"]},markFullHopper1:{domain:"button",translationKeys:["hopper_1_full"],idSuffixes:["_hopper_1_full"]},markFullHopper2:{domain:"button",translationKeys:["hopper_2_full"],idSuffixes:["_hopper_2_full"]},markFullBoth:{domain:"button",translationKeys:["hopper_full"],idSuffixes:["_hopper_full"]},hopperDivider:{domain:"switch",translationKeys:["hopper_divider"],idSuffixes:["_hopper_divider"]},hopperFood1:{domain:"text",translationKeys:["hopper_1_food"],idSuffixes:["_hopper_1_food"]},hopperFood2:{domain:"text",translationKeys:["hopper_2_food"],idSuffixes:["_hopper_2_food"]},desiccantDays:{domain:"sensor",translationKeys:["desiccant_days","desiccant_left"],idSuffixes:["_desiccant_days","_desiccant_left"]},schedule:{domain:"sensor",translationKeys:["schedule"],idSuffixes:["_schedule"]},feedButton:{domain:"button",translationKeys:["feed"],idSuffixes:["_feed"]},feedButtonHopper1:{domain:"button",translationKeys:["feed_hopper_1"],idSuffixes:["_feed_hopper_1"]},feedButtonHopper2:{domain:"button",translationKeys:["feed_hopper_2"],idSuffixes:["_feed_hopper_2"]},cancelFeedButton:{domain:"button",translationKeys:["cancel_feed"],idSuffixes:["_cancel_feed"]},callCatsButton:{domain:"button",translationKeys:["call_cats"],idSuffixes:["_call_cats"]},feedAmount:{domain:"number",translationKeys:["feed_amount"],idSuffixes:["_feed_amount"]},feedAmountHopper1:{domain:"number",translationKeys:["feed_amount_hopper_1"],idSuffixes:["_feed_amount_hopper_1"]},feedAmountHopper2:{domain:"number",translationKeys:["feed_amount_hopper_2"],idSuffixes:["_feed_amount_hopper_2"]},cloudSwitch:{domain:"switch",translationKeys:["cloud","petkit_cloud"],idSuffixes:["_cloud","_petkit_cloud"]},stackSelect:{domain:"select",translationKeys:["stack"],idSuffixes:["_stack"]},cloudConnection:{domain:"sensor",translationKeys:["cloud_connection"],idSuffixes:["_cloud_connection"]},nightVisionSwitch:{domain:"switch",translationKeys:["night","night_vision"],idSuffixes:["_night","_night_vision"]},timeDisplaySwitch:{domain:"switch",translationKeys:["time_display"],idSuffixes:["_video_timestamp_overlay","_time_display"]},statusLedSwitch:{domain:"switch",translationKeys:["light","status_led"],idSuffixes:["_light","_status_led"]},microphoneSwitch:{domain:"switch",translationKeys:["microphone"],idSuffixes:["_microphone"]},lastSeenPet:{domain:"sensor",translationKeys:["last_seen_pet"],idSuffixes:["_last_seen_pet"]},dishBefore:{domain:"image",translationKeys:["dish_before"],idSuffixes:["_dish_before"]},dishAfter:{domain:"image",translationKeys:["dish_after"],idSuffixes:["_dish_after"]},wifiNetwork:{domain:"sensor",translationKeys:["wifi_network","wifi","rssi"],idSuffixes:["_wifi_network","_wifi","_rssi"]},lastDetection:{domain:"sensor",translationKeys:["last_detection"],idSuffixes:["_last_detection"]},detectionsToday:{domain:"sensor",translationKeys:["detections_today"],idSuffixes:["_detections_today"]},lastDetectionImage:{domain:"image",translationKeys:["last_detection"],idSuffixes:["_last_detection"]},problem:{domain:"binary_sensor",translationKeys:["feeder_problem"],idSuffixes:["_problem"]},clearAlertsButton:{domain:"button",translationKeys:["feeder_clear_alerts"],idSuffixes:["_clear_alerts"]},detectionOverlaySwitch:{domain:"switch",translationKeys:["detection_overlay"],idSuffixes:["_detection_overlay"]}};function Li(i){return i.slice(0,i.indexOf("."))}function Ns(i){return i.slice(i.indexOf(".")+1)}function nd(i,r){if(Li(i.entity_id)!==r.domain)return!1;if(i.translation_key&&r.translationKeys.includes(i.translation_key))return!0;let e=Ns(i.entity_id);return r.idSuffixes.some(t=>e.endsWith(t))}function im(i){let r=i.name??i.original_name;if(r)return r.replace(/\s+present$/i,"").trim()||r;let n=Ns(i.entity_id).replace(/_present$/,"").split("_").filter(Boolean).pop();return n?n[0].toUpperCase()+n.slice(1):"Cat"}function rm(i){return Li(i.entity_id)!=="binary_sensor"?!1:i.translation_key==="present"||i.translation_key?.endsWith("_present")?!0:Ns(i.entity_id).endsWith("_present")}function Qe(i,r){let e={deviceId:r,catPresence:[]},t=Object.values(i).filter(n=>n.device_id===r&&!n.disabled_by);for(let n of t){if(Li(n.entity_id)==="camera"&&!e.camera){e.camera=n.entity_id;continue}if(Li(n.entity_id)==="media_player"&&!e.speaker){e.speaker=n.entity_id;continue}if(rm(n)){e.catPresence.push({entityId:n.entity_id,name:im(n)});continue}for(let s of Object.entries(tm)){let[o,a]=s;if(!e[o]&&nd(n,a)){e[o]=n.entity_id;break}}}return e.catPresence.sort((n,s)=>n.name.localeCompare(s.name)),e}var nm={cleanLevel:{domain:"sensor",translationKeys:["fountain_clean_level"],idSuffixes:["_clean_tank","_fountain_clean_level"]},wasteLevel:{domain:"sensor",translationKeys:["fountain_waste_level"],idSuffixes:["_waste_tank","_fountain_waste_level"]},waterTemp:{domain:"sensor",translationKeys:["fountain_water_temperature"],idSuffixes:["_water_temperature","_fountain_water_temperature"]},activity:{domain:"sensor",translationKeys:["fountain_activity"],idSuffixes:["_activity","_fountain_activity"]},flowMode:{domain:"select",translationKeys:["fountain_flow_mode"],idSuffixes:["_water_flow","_flow_mode","_fountain_flow_mode"]},drinking:{domain:"binary_sensor",translationKeys:["fountain_drinking"],idSuffixes:["_drinking","_fountain_drinking"]},trayInstalled:{domain:"binary_sensor",translationKeys:["fountain_tray_installed"],idSuffixes:["_drinking_tray","_tray_installed","_fountain_tray_installed"]},cleanInstalled:{domain:"binary_sensor",translationKeys:["fountain_clean_tank_installed"],idSuffixes:["_clean_tank_seated","_clean_tank_installed","_fountain_clean_tank_installed"]},wasteInstalled:{domain:"binary_sensor",translationKeys:["fountain_waste_tank_installed"],idSuffixes:["_waste_tank_seated","_waste_tank_installed","_fountain_waste_tank_installed"]},childLock:{domain:"switch",translationKeys:["fountain_child_lock"],idSuffixes:["_child_lock","_fountain_child_lock"]},heaterSwitch:{domain:"switch",translationKeys:["fountain_heater"],idSuffixes:["_water_heater","_fountain_heater"]},heatingBinary:{domain:"binary_sensor",translationKeys:["fountain_heating"],idSuffixes:["_heating","_fountain_heating"]},targetTemp:{domain:"number",translationKeys:["fountain_target_temp"],idSuffixes:["_target_water_temperature","_fountain_target_temp"]},cubeDays:{domain:"sensor",translationKeys:["fountain_cube_days"],idSuffixes:["_fountain_cube_c_remaining","_cube_days","_fountain_cube_days"]},flushButton:{domain:"button",translationKeys:["fountain_flush"],idSuffixes:["_flush_tray","_fountain_flush"]},turboFlushButton:{domain:"button",translationKeys:["fountain_turbo_flush"],idSuffixes:["_turbo_flush","_fountain_turbo_flush"]},drainButton:{domain:"button",translationKeys:["fountain_drain"],idSuffixes:["_manual_tray_drain","_fountain_drain"]},refillButton:{domain:"button",translationKeys:["fountain_refill"],idSuffixes:["_refill_tray","_fountain_refill"]},resetCubeButton:{domain:"button",translationKeys:["fountain_reset_cube"],idSuffixes:["_reset_fountain_cube_c","_fountain_reset_cube"]},resetLiftButton:{domain:"button",translationKeys:["fountain_reset_lift"],idSuffixes:["_reset_flowlift_valve","_fountain_reset_lift"]},resetPumpButton:{domain:"button",translationKeys:["fountain_reset_pump"],idSuffixes:["_reset_circulation_pump","_fountain_reset_pump"]},resetWaterCalibrationButton:{domain:"button",translationKeys:["fountain_reset_water_calibration"],idSuffixes:["_reset_water_level_calibration","_fountain_reset_water_calibration"]},cleanTankRefilledButton:{domain:"button",translationKeys:["fountain_clean_tank_refilled"],idSuffixes:["_clean_tank_refilled","_fountain_clean_tank_refilled"]},autoFlush:{domain:"switch",translationKeys:["fountain_auto_flush"],idSuffixes:["_auto_flush","_fountain_auto_flush"]},autoRefill:{domain:"switch",translationKeys:["fountain_auto_refill"],idSuffixes:["_auto_refill","_fountain_auto_refill"]},flushIntensity:{domain:"select",translationKeys:["fountain_flush_intensity"],idSuffixes:["_flush_intensity","_fountain_flush_intensity"]},flushInterval:{domain:"number",translationKeys:["fountain_flush_interval"],idSuffixes:["_auto_flush_interval","_fountain_flush_interval"]},waterChangeCycle:{domain:"number",translationKeys:["fountain_water_change_cycle"],idSuffixes:["_water_change_cycle","_fountain_water_change_cycle"]},cleanTankLight:{domain:"light",translationKeys:["fountain_clean_tank_light"],idSuffixes:["_clean_tank_red_light","_fountain_clean_tank_light"]},wasteTankLight:{domain:"light",translationKeys:["fountain_waste_tank_light"],idSuffixes:["_waste_tank_red_light","_fountain_waste_tank_light"]},deepCleanStart:{domain:"button",translationKeys:["fountain_deep_clean_start"],idSuffixes:["_start_boiling_water_deep_clean","_fountain_deep_clean_start"]},deepCleanConfirm:{domain:"button",translationKeys:["fountain_deep_clean_confirm"],idSuffixes:["_confirm_boiling_water_added","_fountain_deep_clean_confirm"]},deepCleanStop:{domain:"button",translationKeys:["fountain_deep_clean_stop"],idSuffixes:["_stop_deep_clean","_fountain_deep_clean_stop"]},doNotDisturb:{domain:"switch",translationKeys:["fountain_do_not_disturb"],idSuffixes:["_quiet_hours","_do_not_disturb","_fountain_do_not_disturb"]},drinkDetection:{domain:"switch",translationKeys:["fountain_drink_detection"],idSuffixes:["_drinking_detection","_fountain_drink_detection"]},statusLeds:{domain:"switch",translationKeys:["light_mode"],idSuffixes:["_status_led_schedule","_light_mode"]},beeps:{domain:"switch",translationKeys:["fountain_beeps"],idSuffixes:["_beeps","_fountain_beeps"]},autoWaterChange:{domain:"switch",translationKeys:["fountain_auto_water_change"],idSuffixes:["_auto_water_change","_fountain_auto_water_change"]},quietFrom:{domain:"time",translationKeys:["fountain_quiet_from"],idSuffixes:["_quiet_hours_from","_fountain_quiet_from"]},quietUntil:{domain:"time",translationKeys:["fountain_quiet_until"],idSuffixes:["_quiet_hours_until","_fountain_quiet_until"]},flowOnMinutes:{domain:"number",translationKeys:["fountain_flow_on_minutes"],idSuffixes:["_flow_on_time","_fountain_flow_on_minutes"]},flowOffMinutes:{domain:"number",translationKeys:["fountain_flow_off_minutes"],idSuffixes:["_flow_pause_time","_fountain_flow_off_minutes"]},nextFlush:{domain:"sensor",translationKeys:["fountain_next_flush"],idSuffixes:["_next_flush","_fountain_next_flush"]},lastRefill:{domain:"sensor",translationKeys:["fountain_last_refill"],idSuffixes:["_last_tray_refill","_fountain_last_refill"]},problem:{domain:"binary_sensor",translationKeys:["fountain_problem"],idSuffixes:["_problem","_fountain_problem"]},clearAlertsButton:{domain:"button",translationKeys:["fountain_clear_alerts"],idSuffixes:["_clear_alerts","_fountain_clear_alerts"]},firmware:{domain:"sensor",translationKeys:["firmware"],idSuffixes:["_firmware"]},microphone:{domain:"switch",translationKeys:["microphone"],idSuffixes:["_microphone"]},cloudSwitch:{domain:"switch",translationKeys:["cloud","petkit_cloud"],idSuffixes:["_cloud","_petkit_cloud"]},nightVision:{domain:"switch",translationKeys:["night","night_vision"],idSuffixes:["_night","_night_vision"]},timeDisplay:{domain:"switch",translationKeys:["time_display"],idSuffixes:["_video_timestamp_overlay","_time_display"]},socTemp:{domain:"sensor",translationKeys:["fountain_soc_temperature"],idSuffixes:["_soc_temperature","_fountain_soc_temperature"]},dcVoltage:{domain:"sensor",translationKeys:["fountain_dc_voltage"],idSuffixes:["_supply_voltage","_fountain_dc_voltage"]},lastSeenPet:{domain:"sensor",translationKeys:["last_seen_pet"],idSuffixes:["_last_seen_pet"]}};function Lr(i,r){let e={deviceId:r},t=Object.values(i).filter(n=>n.device_id===r&&!n.disabled_by);for(let n of t){if(Li(n.entity_id)==="camera"&&!e.camera){e.camera=n.entity_id;continue}for(let[s,o]of Object.entries(nm))if(!e[s]&&nd(n,o)){e[s]=n.entity_id;break}}return e}function Ye(i,r){if(!r)return;let e=i[r];return e?.config_entry_id??e?.config_entries?.[0]}function sd(i,r){let e=t=>t===void 0||t==="unavailable"||t==="unknown";return i.length===0||i.every(e)?"unreachable":r==="on"?"dispensing":"idle"}function Bs(i,r){return i==="unreachable"?"Feeder unreachable. Check that kibbled is running":i==="dispensing"?"Dispensing\u2026":r?`Fed ${r}`:"Ready to feed"}function Mr(i){let r=(i??"").trim().toLowerCase();return r==="full"?"full":r==="ok"||r==="normal"||r==="good"||r==="high"?"ok":r==="low"?"low":r==="empty"||r==="out"?"empty":"unknown"}function Rr(i){let r=(i??"").trim().toLowerCase();return r==="empty"||r==="clear"?"empty":r==="ok"||r==="normal"||r==="low"?"ok":r==="high"||r==="almost_full"?"high":r==="full"?"full":"unknown"}function ld(i){let r=(i??"").trim().toLowerCase();return r==="off"||r==="paused"?"off":r==="intermittent"?"intermittent":r==="smart"||r==="auto"||r==="motion"?"smart":r==="continuous"||r==="normal"||r==="on"?"continuous":"unknown"}function qt(i){let r=typeof i=="string"?i.trim().toLowerCase():"";return r==="draining"||r==="add_water"||r==="circulating"||r==="cooling"?r:"idle"}function Mi(i){return i==="circulating"||i==="cooling"}function Ir(i){switch(i){case"draining":return"Draining tray";case"add_water":return"Ready for boiling water";case"circulating":return"Circulating hot water";case"cooling":return"Cooling down";default:return"Idle"}}function dd(i){if(typeof i!="number"||!Number.isFinite(i)||i<=0)return null;let r=Math.ceil(i),e=Math.floor(r/60),t=r%60;return e===0?`${t} sec left`:t===0?`${e} min left`:`${e} min ${t} sec left`}function ke(i){return Number.isFinite(i)?Math.max(0,Math.min(1,i)):0}function Or(i,r,e){if(e===!1)return{label:"Clean tank",stateWord:"Removed",detail:"Seat the 5 L fresh-water tank back onto the base.",tone:"alert",fillFraction:0,installed:!1};let t=r!==null&&Number.isFinite(r)?Math.round(ke(r/100)*100):null;switch(i){case"full":return{label:"Clean tank",stateWord:t!==null?`${t}%`:"Full",detail:"5 L fresh-water reservoir is topped up.",tone:"ok",fillFraction:t!==null?ke(t/100):.92,installed:e};case"ok":return{label:"Clean tank",stateWord:t!==null?`${t}%`:"Good",detail:"Fresh water ready for OneWay refills.",tone:"ok",fillFraction:t!==null?ke(t/100):.68,installed:e};case"low":return{label:"Clean tank",stateWord:t!==null?`${t}%`:"Low",detail:"Top up the 5 L clean tank soon.",tone:"warn",fillFraction:t!==null?Math.max(.14,ke(t/100)):.22,installed:e};case"empty":return{label:"Clean tank",stateWord:"Empty",detail:"Refill the clean tank so the fountain can refresh the tray.",tone:"alert",fillFraction:.04,installed:e};default:return{label:"Clean tank",stateWord:t!==null?`${t}%`:"\u2014",detail:"Waiting for clean-tank sensor reading.",tone:t!==null?t<=15?"warn":"ok":"unknown",fillFraction:t!==null?ke(t/100):0,installed:e}}}function Fr(i,r,e){if(e===!1)return{label:"Waste tank",stateWord:"Removed",detail:"Slide the 1.8 L waste tank back in before flushing.",tone:"alert",fillFraction:0,installed:!1};let t=r!==null&&Number.isFinite(r)?Math.round(ke(r/100)*100):null;switch(i){case"empty":return{label:"Waste tank",stateWord:t!==null?`${t}%`:"Empty",detail:"1.8 L waste tank has full room for upcoming flushes.",tone:"ok",fillFraction:t!==null?ke(t/100):.06,installed:e};case"ok":return{label:"Waste tank",stateWord:t!==null?`${t}%`:"Room left",detail:"Used tray water is isolated from fresh water.",tone:"ok",fillFraction:t!==null?ke(t/100):.34,installed:e};case"high":return{label:"Waste tank",stateWord:t!==null?`${t}%`:"Nearly full",detail:"Empty the 1.8 L waste tank soon to keep auto-flush active.",tone:"warn",fillFraction:t!==null?Math.max(.72,ke(t/100)):.78,installed:e};case"full":return{label:"Waste tank",stateWord:"Full",detail:"Empty the waste tank to resume tray flushes.",tone:"alert",fillFraction:.96,installed:e};default:return{label:"Waste tank",stateWord:t!==null?`${t}%`:"\u2014",detail:"Waiting for waste-tank sensor reading.",tone:t!==null?t>=80?"warn":"ok":"unknown",fillFraction:t!==null?ke(t/100):0,installed:e}}}function cd(i){return i.online?i.trayInstalled===!1?{tone:"alert",message:"Stainless drinking tray is lifted. Seat it to resume water flow."}:i.cleanTankInstalled===!1?{tone:"alert",message:"Clean water tank is removed. Place it back on the base."}:i.wasteTankInstalled===!1?{tone:"alert",message:"Waste tank is removed. Reinsert it before flushing."}:i.cleanLevel==="empty"?{tone:"alert",message:"Clean tank is empty. Refill the 5 L tank with fresh water."}:i.wasteLevel==="full"?{tone:"alert",message:"Waste tank is full. Empty it to resume automatic flushes."}:i.cleanLevel==="low"&&i.wasteLevel==="high"?{tone:"warn",message:"Clean tank is low and waste tank is nearly full."}:i.cleanLevel==="low"?{tone:"warn",message:"Clean tank is getting low. Top up soon."}:i.wasteLevel==="high"?{tone:"warn",message:"Waste tank is nearly full. Empty soon."}:null:{tone:"alert",message:"Fountain is offline. Check power or Wi-Fi."}}function pd(i){return i.online?Mi(i.deepCleanStage)?{allowed:!1,reason:"Locked while water is hot"}:i.deepCleanStage&&i.deepCleanStage!=="idle"?{allowed:!1,reason:"Deep clean in progress"}:i.trayInstalled===!1?{allowed:!1,reason:"Seat the tray first"}:i.cleanTankInstalled===!1?{allowed:!1,reason:"Seat the clean tank first"}:i.wasteTankInstalled===!1?{allowed:!1,reason:"Seat the waste tank first"}:i.cleanLevel==="empty"?{allowed:!1,reason:"Refill clean tank first"}:i.wasteLevel==="full"?{allowed:!1,reason:"Empty waste tank first"}:i.activity==="flushing"||i.activity==="draining"||i.activity==="refilling"?{allowed:!1,reason:"Cycle already running"}:{allowed:!0}:{allowed:!1,reason:"Fountain is offline"}}var js=5,ud=1.8;function hd(i,r,e,t){return e===!1||t==="unknown"?`\u2014 / ${r.toFixed(1)} L`:`~${Math.max(0,Math.min(r,i*r)).toFixed(1)} / ${r.toFixed(1)} L`}function qs(i,r,e,t){if(typeof r!="number"||!Number.isFinite(r))return null;let n=Math.max(0,Math.min(e,r));return{text:i==="clean"?`~${n.toFixed(1)} L left`:`~${n.toFixed(1)} of ${e.toFixed(1)} L`,hint:t===!1?"Rough estimate":null}}var od=3;function fd(i){if(!i)return null;let r=typeof i.calibration_status=="string"?i.calibration_status.trim().toLowerCase():"";if(r!=="default"&&r!=="learning"&&r!=="calibrated")return null;let e=t=>typeof t=="number"&&Number.isFinite(t)?t:null;return{status:r,cleanCycles:e(i.clean_cycles),wasteCycles:e(i.waste_cycles),trayRefills:e(i.tray_refills),flowMlPerS:e(i.flow_ml_per_s)}}function md(i){switch(i.status){case"calibrated":return"Calibrated";case"learning":{let r=i.cleanCycles??0;return r>=od?`Learning, ${r} refills measured`:`Learning, ${r} of ${od} refills measured`}default:return"Using defaults until it has measured a few refills"}}function bd(i,r){let e=[];return typeof r=="number"&&Number.isFinite(r)&&e.push(`Waste tank holds about ${r.toFixed(1)} L`),i.flowMlPerS!==null&&i.flowMlPerS>0&&e.push(`Refill pump moves about ${Math.round(i.flowMlPerS)} mL a second`),e}function Dr(i,r="F"){if(i===null||!Number.isFinite(i))return"\u2014";if(r==="C")return`${i.toFixed(1)} \xB0C`;let e=i*9/5+32;return`${Math.round(e)} \xB0F`}function gd(i){if(!i.online)return"Fountain offline";if(i.deepCleanStage&&i.deepCleanStage!=="idle")return`Deep clean: ${Ir(i.deepCleanStage).toLowerCase()}`;if(i.drinkingNowCat)return`${i.drinkingNowCat} is drinking now`;switch(i.activity){case"flushing":return"Flushing tray and refilling fresh water";case"draining":return"Draining used water to waste tank";case"refilling":return"Refilling tray from clean tank";case"circulating":return"SpringFlow circulating fresh water";default:break}return i.lastDrinkSummary?i.lastDrinkSummary:i.flowMode==="continuous"?"Continuous flow active":i.flowMode==="smart"?"Smart flow ready":i.flowMode==="intermittent"?"Intermittent flow on":i.flowMode==="off"?"Water flow paused":"Fresh water ready"}var sm={refill_timeout:"The tray did not fill. Check the clean tank and its hose.",refill_frequent:"The tray keeps needing water. Check for a leak.",lift_fault:"The drain valve did not move.",pump_fault:"The fountain pump is not running. It may be blocked.",fallback_mode:"The fountain is running its backup software. Its automatic care may not follow your settings."};function Ut(i){if(!Array.isArray(i))return[];let r=[];for(let e of i){if(typeof e!="string")continue;let t=e.trim().toLowerCase();t&&!r.includes(t)&&r.push(t)}return r}function _d(i){return i.map(r=>sm[r]??"The fountain reported a problem.")}function vd(i,r){let e=i?.time_format;return{locale:i?.language,timeZone:i?.time_zone==="server"?r:void 0,hour12:e==="12"?!0:e==="24"?!1:void 0}}function Us(i){if(i==null)return null;if(typeof i=="number")return Number.isFinite(i)&&i>0?new Date(i*1e3):null;if(typeof i!="string")return null;let r=i.trim();if(!r||r==="unknown"||r==="unavailable"||r==="none")return null;let e=Date.parse(r);return Number.isFinite(e)?new Date(e):null}function ad(i,r){let e=new Intl.DateTimeFormat("en-CA",{timeZone:r,year:"numeric",month:"2-digit",day:"2-digit"}).format(i),[t,n,s]=e.split("-").map(Number);return Date.UTC(t,n-1,s)/864e5}function yd(i,r){return new Intl.DateTimeFormat(r.locale,{timeZone:r.timeZone,hour:"numeric",minute:"2-digit",hour12:r.hour12}).format(i)}function xd(i,r,e={}){let t=ad(i,e.timeZone)-ad(r,e.timeZone),n=yd(i,e);return t===0?n:t===1?`tomorrow ${n}`:t===-1?`yesterday ${n}`:t>1&&t<7?`${new Intl.DateTimeFormat(e.locale,{timeZone:e.timeZone,weekday:"short"}).format(i)} ${n}`:`${new Intl.DateTimeFormat(e.locale,{timeZone:e.timeZone,month:"short",day:"numeric"}).format(i)}, ${n}`}function om(i,r){let e=Math.max(0,Math.round((r.getTime()-i.getTime())/1e3));if(e<90)return"just now";let t=Math.round(e/60);if(t<60)return`${t} min ago`;let n=Math.round(t/60);return n<48?`${n} h ago`:`${Math.round(n/24)} days ago`}var am={pet_present:"Waiting: cat is drinking",splash_guard:"Waiting: cat is playing in the water",clean_empty:"Waiting: clean tank is empty",clean_missing:"Waiting: clean tank is missing",waste_missing:"Waiting: waste tank is missing",tray_missing:"Waiting: tray is lifted",busy:"Waiting: fountain is busy"};function wd(i){if(!i.enabled)return null;let r=i.pausedUntil!==null&&i.pausedUntil.getTime()>i.now.getTime();return r||i.waiting==="paused"?i.pausedUntil&&r?`Paused until ${xd(i.pausedUntil,i.now,i.fmt)} after a problem`:"Paused after a problem":i.waiting?am[i.waiting]??"Waiting":i.lastRefill?`Topped up ${om(i.lastRefill,i.now)}`:"Tops up when the tray runs low"}var lm={quiet_hours:"Waiting: quiet hours",pet_present:"Waiting: cat is drinking",clean_low:"Skipped: clean tank is low",clean_empty:"Skipped: clean tank is empty",waste_full:"Skipped: waste tank is full",waste_missing:"Skipped: waste tank is missing",tray_missing:"Waiting: tray is lifted",hot_water:"Waiting: water is hot",busy:"Waiting: fountain is busy"};function kd(i){return i.enabled?i.waiting?lm[i.waiting]??"Waiting":i.nextFlush?`Next flush around ${xd(i.nextFlush,i.now,i.fmt)}`:"Next flush time not known yet":null}function Vs(i){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1439)return null;let r=Math.round(i);return`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`}function Cd(i){let r=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(i.trim());return r?Number(r[1])*60+Number(r[2]):null}function Ws(i){let r=i?/^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/.exec(i.trim()):null;return r?Number(r[1])*60+Number(r[2]):null}function $d(i,r,e={}){if(i===null||r===null)return null;if(i===r)return"All day";let t=n=>{let s=new Date(Date.UTC(2e3,0,1,Math.floor(n/60),n%60));return yd(s,{...e,timeZone:"UTC"})};return`${t(i)} to ${t(r)}`}function Ks(...i){for(let r of i)if(typeof r=="number"&&Number.isFinite(r))return r;return null}function Sd(i,r="F"){return i===null||!Number.isFinite(i)?null:Dr(i,r)}var Ri={continuous:"Always running",smart:"When a cat is here",intermittent:"On and off in turns",off:"Water stopped"};var Hr=i=>typeof i=="number"&&Number.isFinite(i)?i:null;function Td(i,r){if(!i||typeof i!="object")return null;let e=i,t=typeof e.label=="string"&&e.label.trim()?e.label.trim():null;return t?{code:typeof e.code=="string"?e.code:r,label:t,portions:Hr(e.portions),dispensed:Hr(e.dispensed),amountL:Hr(e.amount_l),amountR:Hr(e.amount_r)}:null}function dm(i,r){let e=[],t=i?.meals;if(Array.isArray(t)){for(let o of t){let a=Td(o,"");a&&a.code&&e.push(a)}return e}let n=r.find(o=>o==="meal_missed"||o==="meal_short"),s=n?Td(i?.meal,n):null;return s?[s]:e}function cm(i){if(i.amountL!==null&&i.amountR!==null&&i.amountL>0&&i.amountR>0)return`${i.amountL} + ${i.amountR} portions`;let r=i.portions??(i.amountL??0)+(i.amountR??0);return r>0?`${r} portion${r===1?"":"s"}`:null}function pm(i){if(i.code==="meal_short"){let e=i.portions;return e!==null&&i.dispensed!==null?`The ${i.label} meal came out short: ${i.dispensed} of ${e} portions.`:`The ${i.label} meal came out short.`}let r=cm(i);return r?`No record that the ${i.label} meal (${r}) was dispensed.`:`No record that the ${i.label} meal was dispensed.`}function Ed(i){let r=Ut(i?.alerts),e=dm(i,r),t=[],n=new Set;for(let s of r.length?r:["unknown"])if(s==="fallback_mode")t.push("The feeder is running its backup software. Scheduled meals may not match your schedule.");else if(s==="meal_missed"||s==="meal_short"){let o=e.find(a=>a.code===s&&!n.has(a));o&&n.add(o),t.push(o?pm(o):s==="meal_short"?"A scheduled meal came out short.":"No record that a scheduled meal was dispensed.")}else t.push("The feeder reported a problem.");return t}function zr(i,r){let e=Math.floor(Math.max(0,r.getTime()-i.getTime())/6e4);if(e<1)return{unit:"now",value:0};if(e<60)return{unit:"minutes",value:e};let t=Math.floor(e/60);return t<24?{unit:"hours",value:t}:{unit:"days",value:Math.floor(t/24)}}function Ii(i,r){let e=zr(i,r);if(e.unit==="now")return"just now";let t=e.unit==="minutes"?"m":e.unit==="hours"?"h":"d";return`${e.value}${t} ago`}function Vt(i,r){let e=zr(i,r);if(e.unit==="now")return"just now";let t=e.unit==="minutes"?"min":e.unit==="hours"?"h":"d";return`${e.value} ${t} ago`}var Fe={setTimeout:(i,r)=>globalThis.setTimeout(i,r),clearTimeout:i=>globalThis.clearTimeout(i),now:()=>Date.now()},mt=[1e3,2e3,5e3,1e4,3e4],bt=15e3;function Wt(i,r=mt){let e=Math.min(Math.max(0,Math.floor(i)),r.length-1);return r[e]}function Nr(i){return i&&typeof i=="object"&&"code"in i&&typeof i.code=="string"?i.code:null}function Oi(i,r,e=Fe){return new Promise((t,n)=>{let s=e.setTimeout(()=>n({code:"timeout",message:"Kibble took too long to answer."}),r);i.then(o=>{e.clearTimeout(s),t(o)},o=>{e.clearTimeout(s),n(o)})})}var um={data:null,error:null,loading:!1,reconnecting:!1},te=class{constructor(r,e={}){this._lastWatched=null;this._requestId=0;this._state=um;this._failures=0;this._retryHandle=null;this._lastRun=null;this._onChange=r,this._options=e,this._timers=e.timers??Fe}get state(){return this._state}sync(r,e){r!==this._lastWatched&&(this._lastWatched=r,this.refresh(e))}refresh(r){this._lastRun=r,this._failures=0,this._cancelRetry(),this._start(r,{error:null,reconnecting:!1})}retryNow(){this._lastRun&&this.refresh(this._lastRun)}patch(r){this._state.data!==null&&(this._state={...this._state,data:r(this._state.data)},this._onChange())}dispose(){this._requestId++,this._cancelRetry()}_start(r,e){let t=++this._requestId;this._state={...this._state,loading:!0,...e},this._onChange();let n;try{n=r()}catch(o){n=Promise.reject(o)}let s=this._options.timeoutMs;s&&(n=Oi(n,s,this._timers)),n.then(o=>{t===this._requestId&&(this._failures=0,this._state={data:o,error:null,loading:!1,reconnecting:!1},this._onChange())},o=>{if(t!==this._requestId)return;let a=this._options.retry;this._state={...this._state,error:G(o),loading:!1,reconnecting:!!a&&this._state.data!==null},this._onChange(),a&&this._scheduleRetry(r,a)})}_scheduleRetry(r,e){let t=Wt(this._failures++,e);this._cancelRetry(),this._retryHandle=this._timers.setTimeout(()=>{this._retryHandle=null,this._start(r,{error:this._state.error,reconnecting:this._state.reconnecting})},t)}_cancelRetry(){this._retryHandle!==null&&(this._timers.clearTimeout(this._retryHandle),this._retryHandle=null)}};function Ad(i,r){return r.filter(e=>!!e).map(e=>`${e}=${i.states[e]?.state??""}`).join("|")}function G(i){if(i instanceof Error)return i.message;if(i&&typeof i=="object"&&"message"in i){let r=i.message;if(typeof r=="string"&&r)return r}return"Something went wrong."}function jr(i){let r=i?.attributes?.entries;if(!Array.isArray(r))return[];let e=Number(i?.attributes?.skip_max);if(!(e>0))return r;let t=Pd.get(r);if(t&&t.skipMax===e)return t.list;let n=r.map(s=>({...s,skip_max:e}));return Pd.set(r,{skipMax:e,list:n}),n}var Pd=new WeakMap;function gt(i){let r=/^(\d{1,2}):(\d{2})$/.exec(i.trim());if(!r)throw new Error(`Invalid schedule time "${i}"`);let e=Number(r[1]),t=Number(r[2]);if(e>23||t>59)throw new Error(`Invalid schedule time "${i}"`);return e*60+t}function hm(i,r){let e=r.getHours()*60+r.getMinutes(),t=null;for(let n of i){if(!n.enabled)continue;let s=n.next_fire?new Date(n.next_fire):null,o=s&&s.getTime()>=r.getTime()-6e4?s:null,a=o?Math.max(0,Math.ceil((o.getTime()-r.getTime())/6e4)):((gt(n.time)-e)%1440+1440)%1440;(t===null||a<t.minutesUntil)&&(t={entry:n,minutesUntil:a,at:o})}return t}function yt(i,r){let e=gt(i);return new Date(2e3,0,1,Math.floor(e/60),e%60).toLocaleTimeString(r,{hour:"numeric",minute:"2-digit"})}var fm=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];function Ld(i,r,e){if(i.length===0)return"No schedule set";let t=hm(i,r);if(!t)return"All feeds paused";let n=i.filter(d=>d.enabled),s=fm[n.length]??String(n.length),o=t.at&&Di(t.at,r,e)!=="today"?Xs(t.at,r,e):yt(t.entry.time,e),a=n.reduce((d,u)=>d+(u.skip_left??0),0);return`Next feed ${o}, ${s} a day${a>0?`, skipping ${a}`:""}`}var _t=20;function mm(i){return i===1?"1 portion":`${i} portions`}function vt(i,r){let e=r?.trim();return e||`Hopper ${i}`}function Md(i){return i.amount_l+i.amount_r}function Rd(i){return i?.trim()||"Portions"}function qr(i,r,e,t){if(r)return mm(Md(i));let n=[];return i.amount_l>0&&n.push(`${vt(1,e)} ${i.amount_l}`),i.amount_r>0&&n.push(`${vt(2,t)} ${i.amount_r}`),n.length>0?n.join(" + "):"No food"}function Id(i){return[...i].sort((r,e)=>gt(r.time)-gt(e.time))}var Qs={time:"12:00",amount_l:1,amount_r:0};function Od(i,r){let e=i.time.padStart(5,"0");return r?{time:e,amount_l:Math.min(Md(i),_t),amount_r:0}:{time:e,amount_l:i.amount_l,amount_r:i.amount_r}}function Fd(i,r,e,t){return t?{...i,amount_l:e,amount_r:0}:{...i,[r]:e}}function Ys(i){if(!/^\d{1,2}:\d{2}$/.test(i.time.trim()))return"Pick a time";try{gt(i.time)}catch{return"Pick a time"}for(let r of[i.amount_l,i.amount_r])if(!Number.isInteger(r)||r<0||r>_t)return`Portions go from 0 to ${_t}`;return i.amount_l===0&&i.amount_r===0?"Pick at least one portion":null}function Gs(i){let r=gt(i),e=String(Math.floor(r/60)).padStart(2,"0"),t=String(r%60).padStart(2,"0");return`${e}:${t}:00`}function Dd(i,r){return{device_id:i,time:Gs(r.time),hopper1_g:r.amount_l,hopper2_g:r.amount_r,enabled:!0}}function Hd(i,r,e){if(!i.some(t=>t.id===r))throw new Error("That feed was removed meanwhile. Reopen the schedule and try again.");return i.map(t=>t.id===r?{entry_id:t.id,time:Gs(e.time),hopper1_g:e.amount_l,hopper2_g:e.amount_r,enabled:t.enabled}:{entry_id:t.id,time:Gs(t.time),hopper1_g:t.amount_l,hopper2_g:t.amount_r,enabled:t.enabled})}function Ur(i){if(typeof i=="string"&&i.trim())return i.trim();if(typeof i=="object"&&i!==null){let r=i.message;if(typeof r=="string"&&r.trim())return r.trim()}return"Home Assistant did not accept the change"}var bm=864e5;function Zs(i,r){return Math.round((Date.UTC(r.getFullYear(),r.getMonth(),r.getDate())-Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()))/bm)}function Fi(i,r){let e=new Date(i);return e.setDate(e.getDate()+r),e}function zd(i){let r=String(i.getMonth()+1).padStart(2,"0"),e=String(i.getDate()).padStart(2,"0");return`${i.getFullYear()}-${r}-${e}`}function Nd(i){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i.trim());if(!r)return null;let e=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]));return zd(e)===i.trim()?e:null}function Di(i,r,e){let t=Zs(r,i);return t===0?"today":t===1?"tomorrow":t>1&&t<7?i.toLocaleDateString(e,{weekday:"short"}):i.toLocaleDateString(e,{month:"short",day:"numeric"})}function Xs(i,r,e){return`${Di(i,r,e)} at ${i.toLocaleTimeString(e,{hour:"numeric",minute:"2-digit"})}`}function Kt(i){return i.skip_left&&i.skip_left>0?i.skip_left:0}function Bd(i){return!i.skip_max||i.skip_max<=0?{kind:"unsupported"}:i.enabled?{kind:"ready",max:i.skip_max}:{kind:"paused"}}function Js(i,r){for(let n of[i.skipping?.[0],Kt(i)===0?i.next_fire:null]){let s=n?new Date(n):null;if(s&&!Number.isNaN(s.getTime()))return s}let e=gt(i.time),t=new Date(r);return t.setHours(Math.floor(e/60),e%60,0,0),t.getTime()<r.getTime()?Fi(t,1):t}function Br(i,r){return zd(Fi(i,r))}function jd(i,r){let e=Kt(i)||1;return{mode:"count",count:e,until:Br(Js(i,r),e)}}function Vr(i,r,e){let t=i.mode==="count"?i.count:(()=>{let n=Nd(i.until);return n?Zs(r,n):NaN})();return Number.isInteger(t)&&t>=1&&t<=e?t:null}function qd(i,r,e){if(Vr(i,r,e)!==null)return null;if(i.mode==="count")return`Skip from 1 to ${e} feeds`;let t=Nd(i.until);return t?Zs(r,t)<1?"Pick a day after the next feed":`Pick a date within ${e} days of the next feed`:"Pick the date feeding starts again"}function Ud(i,r){return{min:Br(i,1),max:Br(i,r)}}function Vd(i,r,e,t){if(r===i.mode)return i;let n=Vr(i,e,t);return n===null?{...i,mode:r}:{mode:r,count:n,until:Br(e,n)}}function gm(i){return i.length<2?i[0]??"":`${i.slice(0,-1).join(", ")} and ${i[i.length-1]}`}function eo(i,r,e,t,n){let s=Fi(i,r-1);return`Skips ${r<=3?`${gm(Array.from({length:r},(a,d)=>Di(Fi(i,d),e,t)))} at ${_m(i,t)}`:`${r} feeds, from ${Di(i,e,t)} to ${Di(s,e,t)}`}. Feeds again ${Xs(n??Fi(i,r),e,t)}.`}function _m(i,r){return i.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit"})}function to(i,r,e){let t=Kt(i);if(!i.enabled||t===0)return null;let n=i.next_fire?new Date(i.next_fire):null;return{title:t===1?"Skipping the next feed":`Skipping the next ${t} feeds`,detail:n&&!Number.isNaN(n.getTime())?`Feeds again ${Xs(n,r,e)}`:null}}function Wd(i,r,e){return e.mode==="count"?{device_id:i,entry_id:r,count:e.count}:{device_id:i,entry_id:r,until:e.until}}function Kd(i,r){return{device_id:i,entry_id:r,count:0}}var fe=class{constructor(){this._urls=new Map;this._refs=new Map;this._pending=new Set;this._waiters=new Map}acquire(r,e,t){let n=e.id;this._refs.set(n,(this._refs.get(n)??0)+1);let s=this._urls.get(n);if(s!==void 0)return s;let o=this._waiters.get(n)??new Set;return o.add(t),this._waiters.set(n,o),this._pending.has(n)||(this._pending.add(n),this._fetch(r,e.url).then(a=>{this._pending.delete(n);let d=this._waiters.get(n);this._waiters.delete(n),a&&(this._refs.get(n)??0)>0?this._urls.set(n,a):a&&URL.revokeObjectURL(a);for(let u of d??[])u(a)})),null}release(r){let e=(this._refs.get(r)??0)-1;if(e>0){this._refs.set(r,e);return}this._refs.delete(r),queueMicrotask(()=>{(this._refs.get(r)??0)>0||this._evictIfOverCap()})}_evictIfOverCap(){if(!(this._urls.size<=200))for(let[r,e]of this._urls){if(this._urls.size<=200)break;(this._refs.get(r)??0)>0||(this._urls.delete(r),URL.revokeObjectURL(e))}}async _fetch(r,e){if(!r.fetchWithAuth)return null;try{let t=await r.fetchWithAuth(e);if(!t.ok)return null;let n=await t.blob();return URL.createObjectURL(n)}catch{return null}}dispose(){for(let r of this._urls.values())URL.revokeObjectURL(r);this._urls.clear(),this._refs.clear(),this._pending.clear(),this._waiters.clear()}},Ze=class{constructor(){this._acquiredId=null;this._cache=null;this._url=null;this._failed=!1}get url(){return this._url}get failed(){return this._failed}retry(r,e,t,n){this._release(),this._url=null,this._failed=!1,this.sync(r,e,t,n)}sync(r,e,t,n){if((t?.id??null)!==this._acquiredId&&(this._release(),this._url=null,this._failed=!1),!t||!r||!e||this._acquiredId===t.id)return;this._acquiredId=t.id,this._cache=e;let o=t.id,a=e.acquire(r,t,d=>{this._acquiredId===o&&(this._url=d,this._failed=d===null,n())});a!==null&&(this._url=a)}_release(){this._acquiredId&&this._cache&&this._cache.release(this._acquiredId),this._acquiredId=null,this._cache=null}dispose(){this._release(),this._url=null,this._failed=!1}};var vm={cog:"M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",cloudCheck:"M13 19C13 19.34 13.04 19.67 13.09 20H6.5C5 20 3.69 19.5 2.61 18.43C1.54 17.38 1 16.09 1 14.58C1 13.28 1.39 12.12 2.17 11.1S4 9.43 5.25 9.15C5.67 7.62 6.5 6.38 7.75 5.43S10.42 4 12 4C13.95 4 15.6 4.68 16.96 6.04C18.32 7.4 19 9.05 19 11C20.15 11.13 21.1 11.63 21.86 12.5C22.37 13.07 22.7 13.71 22.86 14.42C21.82 13.54 20.5 13 19 13C18.89 13 18.79 13 18.68 13C18.62 13 18.56 13 18.5 13H17V11C17 9.62 16.5 8.44 15.54 7.46C14.56 6.5 13.38 6 12 6S9.44 6.5 8.46 7.46C7.5 8.44 7 9.62 7 11H6.5C5.53 11 4.71 11.34 4.03 12.03C3.34 12.71 3 13.53 3 14.5S3.34 16.29 4.03 17C4.71 17.66 5.53 18 6.5 18H13.09C13.04 18.33 13 18.66 13 19M17.75 19.43L16.16 17.84L15 19L17.75 22L22.5 17.25L21.34 15.84L17.75 19.43Z",cloudLock:"M6.5 18H13V20H6.5C5 20 3.69 19.5 2.61 18.43C1.54 17.38 1 16.09 1 14.58C1 13.28 1.39 12.12 2.17 11.1S4 9.43 5.25 9.15C5.67 7.62 6.5 6.38 7.75 5.43S10.42 4 12 4C13.95 4 15.6 4.68 16.96 6.04C18.08 7.16 18.73 8.5 18.93 10C18.23 10 17.56 10.19 16.95 10.46C16.84 9.31 16.38 8.31 15.54 7.46C14.56 6.5 13.38 6 12 6S9.44 6.5 8.46 7.46C7.5 8.44 7 9.62 7 11H6.5C5.53 11 4.71 11.34 4.03 12.03C3.34 12.71 3 13.53 3 14.5S3.34 16.29 4.03 17C4.71 17.66 5.53 18 6.5 18M23 17.3V20.8C23 21.4 22.4 22 21.7 22H16.2C15.6 22 15 21.4 15 20.7V17.2C15 16.6 15.6 16 16.2 16V14.5C16.2 13.1 17.6 12 19 12S21.8 13.1 21.8 14.5V16C22.4 16 23 16.6 23 17.3M20.5 14.5C20.5 13.7 19.8 13.2 19 13.2S17.5 13.7 17.5 14.5V16H20.5V14.5Z",cloudAlert:"M21.86 12.5C21.1 11.63 20.15 11.13 19 11C19 9.05 18.32 7.4 16.96 6.04C15.6 4.68 13.95 4 12 4C10.42 4 9 4.47 7.75 5.43S5.67 7.62 5.25 9.15C4 9.43 2.96 10.08 2.17 11.1S1 13.28 1 14.58C1 16.09 1.54 17.38 2.61 18.43C3.69 19.5 5 20 6.5 20H18.5C19.75 20 20.81 19.56 21.69 18.69C22.56 17.81 23 16.75 23 15.5C23 14.35 22.62 13.35 21.86 12.5M20.27 17.27C19.79 17.76 19.2 18 18.5 18H6.5C5.53 18 4.71 17.66 4.03 17C3.34 16.29 3 15.47 3 14.5S3.34 12.71 4.03 12.03C4.71 11.34 5.53 11 6.5 11H7C7 9.62 7.5 8.44 8.46 7.46C9.44 6.5 10.62 6 12 6S14.56 6.5 15.54 7.46C16.5 8.44 17 9.62 17 11V13H18.5C19.2 13 19.79 13.24 20.27 13.73S21 14.8 21 15.5 20.76 16.79 20.27 17.27M11 15H13V17H11V15M11 7H13V13H11V7Z",cloudQuestion:"M21.86 12.5C21.1 11.63 20.15 11.13 19 11C19 9.05 18.32 7.4 16.96 6.04C15.6 4.68 13.95 4 12 4C10.42 4 9 4.47 7.75 5.43S5.67 7.62 5.25 9.15C4 9.43 2.96 10.08 2.17 11.1S1 13.28 1 14.58C1 16.09 1.54 17.38 2.61 18.43C3.69 19.5 5 20 6.5 20H18.5C19.75 20 20.81 19.56 21.69 18.69C22.56 17.81 23 16.75 23 15.5C23 14.35 22.62 13.35 21.86 12.5M20.27 17.27C19.79 17.76 19.2 18 18.5 18H6.5C5.53 18 4.71 17.66 4.03 17C3.34 16.29 3 15.47 3 14.5S3.34 12.71 4.03 12.03C4.71 11.34 5.53 11 6.5 11H7C7 9.62 7.5 8.44 8.46 7.46C9.44 6.5 10.62 6 12 6S14.56 6.5 15.54 7.46C16.5 8.44 17 9.62 17 11V13H18.5C19.2 13 19.79 13.24 20.27 13.73S21 14.8 21 15.5 20.76 16.79 20.27 17.27M11 15H13V17H11V15M14.43 8.68C14.97 9.13 15.24 9.75 15.24 10.5C15.24 11 15.09 11.41 14.8 11.82C14.5 12.21 14.13 12.5 13.67 12.75C13.41 12.91 13.24 13.07 13.15 13.26C13.06 13.45 13 13.69 13 14H11C11 13.45 11.11 13.08 11.3 12.82C11.5 12.56 11.85 12.25 12.37 11.91C12.63 11.75 12.84 11.56 13 11.32C13.15 11.09 13.23 10.81 13.23 10.5C13.23 10.18 13.14 9.94 12.96 9.76C12.78 9.56 12.5 9.47 12.2 9.47C11.93 9.47 11.71 9.55 11.5 9.7C11.35 9.85 11.25 10.08 11.25 10.39H9.28C9.23 9.64 9.5 9 10.06 8.59C10.6 8.2 11.31 8 12.2 8C13.14 8 13.89 8.23 14.43 8.68Z",airFilter:"M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z",wifi:"M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z",chevronDown:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",fullscreen:"M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z",fullscreenExit:"M14,14H19V16H16V19H14V14M5,14H10V19H8V16H5V14M8,5H10V10H5V8H8V5M19,8V10H14V5H16V8H19Z",weatherNight:"M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z",ledOn:"M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z",microphone:"M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z",microphoneOff:"M19,11C19,12.19 18.66,13.3 18.1,14.28L16.87,13.05C17.14,12.43 17.3,11.74 17.3,11H19M15,11.16L9,5.18V5A3,3 0 0,1 12,2A3,3 0 0,1 15,5V11L15,11.16M4.27,3L21,19.73L19.73,21L15.54,16.81C14.77,17.27 13.91,17.58 13,17.72V21H11V17.72C7.72,17.23 5,14.41 5,11H6.7C6.7,14 9.24,16.1 12,16.1C12.81,16.1 13.6,15.91 14.31,15.58L12.65,13.92L12,14A3,3 0 0,1 9,11V10.28L3,4.27L4.27,3Z",volumeOff:"M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",volumeHigh:"M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",openInNew:"M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",speaker:"M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",refresh:"M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z",check:"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",dotsVertical:"M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",helpCircle:"M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6C9.79,6 8,7.79 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z",eye:"M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z",eyeOff:"M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z",deleteOutline:"M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",undo:"M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z",plus:"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",calendarArrowRight:"M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.89 20.1 3 19 3M19 19H5V8H19V19M12 17V15H8V12H12V10L16 13.5L12 17Z",cat:"M12,8L10.67,8.09C9.81,7.07 7.4,4.5 5,4.5C5,4.5 3.03,7.46 4.96,11.41C4.41,12.24 4.07,12.67 4,13.66L2.07,13.95L2.28,14.93L4.04,14.67L4.18,15.38L2.61,16.32L3.08,17.21L4.53,16.32C5.68,18.76 8.59,20 12,20C15.41,20 18.32,18.76 19.47,16.32L20.92,17.21L21.39,16.32L19.82,15.38L19.96,14.67L21.72,14.93L21.93,13.95L20,13.66C19.93,12.67 19.59,12.24 19.04,11.41C20.97,7.46 19,4.5 19,4.5C16.6,4.5 14.19,7.07 13.33,8.09L12,8M9,11A1,1 0 0,1 10,12A1,1 0 0,1 9,13A1,1 0 0,1 8,12A1,1 0 0,1 9,11M15,11A1,1 0 0,1 16,12A1,1 0 0,1 15,13A1,1 0 0,1 14,12A1,1 0 0,1 15,11M11,14H13L12.3,15.39C12.5,16.03 13.06,16.5 13.75,16.5A1.5,1.5 0 0,0 15.25,15H15.75A2,2 0 0,1 13.75,17C13,17 12.35,16.59 12,16V16H12C11.65,16.59 11,17 10.25,17A2,2 0 0,1 8.25,15H8.75A1.5,1.5 0 0,0 10.25,16.5C10.94,16.5 11.5,16.03 11.7,15.39L11,14Z",play:"M8,5.14V19.14L19,12.14L8,5.14Z",flash:"M7,2V13H10V22L17,10H13L17,2H7Z",cancel:"M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z",imageBroken:"M21,5V11.59L18,8.58L14,12.59L10,8.59L6,12.59L3,9.58V5A2,2 0 0,1 5,3H19A2,2 0 0,1 21,5M18,11.42L21,14.43V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V12.42L6,15.41L10,11.41L14,15.41",chevronLeft:"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",chevronRight:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",arrowExpand:"M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",arrowCollapse:"M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",imageMultiple:"M21,17H7V3H21M21,1H7A2,2 0 0,0 5,3V17A2,2 0 0,0 7,19H21A2,2 0 0,0 23,17V3A2,2 0 0,0 21,1M3,5H1V21A2,2 0 0,0 3,23H19V21H3M15.96,10.29L13.21,13.83L11.25,11.47L8.5,15H19.5L15.96,10.29Z",clockOutline:"M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"};function _(i){return C`<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d=${vm[i]}></path></svg>`}var Gd="0.30.13";var Wr="#43A96A",Yd="#2F8551",Kr="#10301D",Gr="#F4A452",Gt="#DE8A3A",Zd="#3A2C28",Qr="#E5484D",Qd=["#3FA7A0","#9A5B9E","#7FA05A","#4F86C6"];function q(i){let r=Qd.length;return Qd[(i%r+r)%r]}function Xd(){return typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!0}function no(i){return i==="empty"||i==="low"||i==="ok"?i:null}function so(i){if(!i)return null;let r=i.state,e=r==="unknown"||r==="unavailable"||r===""?null:Number(r),t=i.attributes??{};return{portions:e!=null&&Number.isFinite(e)?e:null,fullAt:typeof t.full_at=="string"?t.full_at:null,portionsSinceFull:typeof t.portions_since_full=="number"?t.portions_since_full:null,fullToLow:typeof t.full_to_low=="number"?t.full_to_low:null}}var Yr=.34,ro={empty:0,low:.2,ok:.64};function Jd(i,r){let e=zr(i,r);if(e.unit==="now")return"just now";let t=e.unit==="minutes"?"minute":e.unit==="hours"?"hour":"day";return`${e.value} ${t}${e.value===1?"":"s"} ago`}function xm(i){if(!i)return null;let r=new Date(i);return Number.isNaN(r.getTime())?null:r}var wm=30;function km(i,r){let t=1-(i??0)/(wm*r);return Math.max(ro.ok,Math.min(1,t))}function Cm(i,r){let e=r>0?Math.max(0,Math.min(1,i/r)):0;return Yr+(1-Yr)*e}function io(i,r,e,t=new Date){let n=i===null?2:1,s=xm(e?.fullAt??null),o=e?.portionsSinceFull??null,a=o!=null&&o>0?`, ${o} portion${o===1?"":"s"} since`:"",d=s?`Filled ${Jd(s,t)}${a}`:null;if(r===null)return{index:i,level:null,tone:"unknown",headline:"Unknown",fillFraction:null,detail:null};if(r==="low"||r==="empty")return{index:i,level:r,tone:r,headline:r==="low"?"Low":"Empty",fillFraction:ro[r],detail:d};if(e?.portions!=null&&e.fullToLow!=null&&e.fullToLow>0){let{portions:u,fullToLow:h}=e,p=Math.round(u),f=`About ${p} portion${p===1?"":"s"} left`;return{index:i,level:r,tone:"ok",headline:`About ${p} left`,fillFraction:Cm(u,h),detail:s?`${f} \xB7 filled ${Jd(s,t)}`:f}}return s?{index:i,level:r,tone:"ok",headline:`Filled ${Ii(s,t)}`,fillFraction:km(o,n),detail:d}:{index:i,level:r,tone:"ok",headline:"Stocked",fillFraction:ro.ok,detail:null}}function ec(i){return i.index===null?"Hopper":`Hopper ${i.index}`}function Qt(i){if(!i||i.state==="unavailable"||i.state==="unknown")return null;let r=i.state.trim();return r.length>0?r:null}function Hi(i,r,e){return i===1?r:i===2?e:null}function xt(i,r){if(i.index===null)return ec(i);let e=r?.trim();return e||ec(i)}function Zr(i,r=null){let e=xt(i,r);if(i.tone==="unknown")return`${e}: level unknown`;let t=`${e}: ${i.headline}`;return i.detail?`${t}. ${i.detail}`:t}var tc={empty:0,low:1,ok:2};function ic(i,r){return i==null||r==null?null:i+r}function $m(i,r,e,t){let n=[i,r].filter(d=>d!==null),s=n.length===0?null:n.reduce((d,u)=>tc[d]<=tc[u]?d:u);if(!e&&!t)return{level:s,remaining:null};let o=[e?.fullAt,t?.fullAt].filter(d=>typeof d=="string"),a=[e?.portionsSinceFull,t?.portionsSinceFull].filter(d=>typeof d=="number");return{level:s,remaining:{portions:ic(e?.portions??null,t?.portions??null),fullAt:o.length?o.reduce((d,u)=>Date.parse(d)>=Date.parse(u)?d:u):null,portionsSinceFull:a.length?a.reduce((d,u)=>d+u,0):null,fullToLow:ic(e?.fullToLow??null,t?.fullToLow??null)}}}function Xr(i,r,e,t,n,s=new Date){if(!i)return[io(1,r,t,s),io(2,e,n,s)];let{level:o,remaining:a}=$m(r,e,t,n);return[io(null,o,a,s)]}var Sm={"choose-hopper":{start:"confirm-empty"},"confirm-empty":{"empty-confirmed":"collecting"},collecting:{capture:"collecting","review-full":"mark-full"},"mark-full":{"full-marked":"offer-inherit"},"offer-inherit":{"inherit-resolved":"done"},done:{restart:"choose-hopper"}};function De(i,r){return Sm[i][r]??i}function rc(i){return i.some(r=>r.portions>0)}function nc(i,r){let e=i[i.length-1];return!e||r.score>=e.score?null:{previousPortions:e.portions,previousScore:e.score,newScore:r.score}}function zi(i){if(!i)return{kind:"never",inheritedFromDisplay:null,measuredAt:null,note:null,finished:!1};let r=typeof i.source=="object"?i.source.inherited_from:null;return{kind:r!==null?"inherited":"measured",inheritedFromDisplay:r!==null?r+1:null,measuredAt:i.measured_at,note:i.note||null,finished:i.full_portions!=null}}function sc(i,r){if(!i||i.full_portions==null||i.full_score==null)return null;let e=[...i.points].sort((n,s)=>n.portions-s.portions),t=e[0];if(!t)return null;if(r<=t.score)return 0;if(r>=i.full_score)return 100;for(let n=1;n<e.length;n+=1){let s=e[n-1],o=e[n];if(r>o.score)continue;let a=o.score-s.score,d=a<=0?0:(r-s.score)/a,h=(s.portions+d*(o.portions-s.portions))/i.full_portions*100;return Math.max(0,Math.min(100,h))}return 100}function oc(i){return i?i.hoppers[0]??i.hoppers[1]??null:null}function ac(i,r){return i??(r?"1":"both")}var lc=300,dc=250,de=70,ce=160,be=16,He=116,wt=24,Em=132,en=160,ao=150,nn=182,mc=72,Am=7,lo=238,tn=5,Pm=6e4,ze={top:"#f0b774",mid:"#c9853f",deep:"#8e5424",hi:"#ffe1b8"},Xe={top:"#f6e7cc",mid:"#dcc19a",deep:"#b3916a",hi:"#fffaf0"},cc={frosted:{name:"Frosted glass",body:["#1f2835","#141a23"],stroke:"#ffffff26",sheen:.1,chute:["#8b98a6","#4d5864"],bowl:["#262f3b","#11161d"],rim:"#c3ccd6",light:!1},ceramic:{name:"Soft ceramic",body:["#ffffff","#e7edf3"],stroke:"#1a253122",sheen:.45,chute:["#c9d2db","#9aa7b4"],bowl:["#ffffff","#dfe6ee"],rim:"#ffffff",light:!0}},Jr={ok:"var(--kibble-feed, #43a96a)",low:"var(--kibble-amber-dark, #de8a3a)",empty:"var(--error-color, #db4437)",unknown:"var(--secondary-text-color, #8b98a6)"};function Lm(i,r,e,t){let n=[0,120,240].map(s=>{let o=(s+t)*Math.PI/180;return C`<circle cx=${(i+Math.cos(o)*e*.55).toFixed(1)} cy=${(r+Math.sin(o)*e*.55).toFixed(1)} r=${(e*.62).toFixed(1)} />`});return C`<g>${n}</g>`}function Mm(){return C`
    <pattern id="tex-dot" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <circle cx="2" cy="2" r="1.2" fill="#000" opacity="0.13" />
      <circle cx="5.5" cy="5.5" r="1.2" fill="#fff" opacity="0.09" />
    </pattern>
    <pattern id="tex-fleck" width="11" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
      <path d="M1 2h4M7 6h3M2 7h2" stroke="#6b5234" stroke-width="1.3" stroke-linecap="round" opacity="0.28" />
      <path d="M6 1.5h2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.35" />
    </pattern>
  `}function rn(i,r){return C`
    <linearGradient id=${i} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color=${r.top} />
      <stop offset="0.55" stop-color=${r.mid} />
      <stop offset="1" stop-color=${r.deep} />
    </linearGradient>
  `}function Rm(i,r,e,t,n,s,o){let a=t-r;return C`
    <rect x=${i} y=${r} width=${e} height=${a} fill="url(#${n})" />
    <rect x=${i} y=${r} width=${e} height=${a} fill="url(#${s})" />
    <rect x=${i} y=${r} width=${e} height="2" fill=${o} opacity="0.85" />
  `}function Im(i,r){let e=r.length===1,t=r.map(n=>n.fraction>.01?Rm(n.x,be+6+(He-12)*(1-n.fraction),n.w,be+He,n.gradientId,n.textureId,n.food.hi):c);return C`
    <defs>
      <linearGradient id="hopper-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${i.body[0]} />
        <stop offset="1" stop-color=${i.body[1]} />
      </linearGradient>
      <linearGradient id="hopper-sheen" x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.08" stop-color="#fff" stop-opacity=${i.sheen} />
        <stop offset="0.22" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.95" stop-color="#fff" stop-opacity=${i.sheen*.6} />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="hopper-inner-shadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity=${i.light?.06:.35} />
        <stop offset="0.12" stop-color="#000" stop-opacity="0" />
        <stop offset="0.88" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${i.light?.08:.4} />
      </linearGradient>
      ${Mm()}
      ${rn("hopper-food-1",ze)}
      ${rn("hopper-food-2",Xe)}
      <clipPath id="hopper-interior-clip">
        <rect x=${de+3} y=${be+3} width=${ce-6} height=${He-6} rx=${wt-3} />
      </clipPath>
      <filter id="hopper-shadow-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <rect x=${de} y=${be+6} width=${ce} height=${He} rx=${wt} fill="#000" opacity=${i.light?.08:.35} filter="url(#hopper-shadow-blur)" />
    <rect x=${de} y=${be} width=${ce} height=${He} rx=${wt} fill="url(#hopper-body)" />
    <g clip-path="url(#hopper-interior-clip)">
      ${t}
      <rect x=${de} y=${be} width=${ce} height=${He} fill="url(#hopper-inner-shadow)" />
    </g>
    ${e?c:C`<line x1=${de+ce/2} x2=${de+ce/2} y1=${be+8} y2=${be+He-8} stroke=${i.light?"#1a253140":"#ffffff40"} stroke-width="2" stroke-linecap="round" />`}
    <rect x=${de} y=${be} width=${ce} height=${He} rx=${wt} fill="url(#hopper-sheen)" />
    <rect x=${de+.75} y=${be+.75} width=${ce-1.5} height=${He-1.5} rx=${wt} fill="none" stroke=${i.stroke} stroke-width="1.5" />
    <path d="M${de+wt} ${be+1.5} H${de+ce-wt}" stroke="#fff" stroke-opacity=${i.light?.9:.18} stroke-width="1.2" stroke-linecap="round" />
  `}function Om(i,r){let e=Em,t=en;return C`
    <defs>
      <linearGradient id="chute-body" x1="0" x2="1">
        <stop offset="0" stop-color=${i.chute[1]} />
        <stop offset="0.45" stop-color=${i.chute[0]} />
        <stop offset="1" stop-color=${i.chute[1]} />
      </linearGradient>
    </defs>
    <path
      d="M104 ${e} L196 ${e} Q192 ${e+4} 170 ${t-6} L163 ${t} L137 ${t} L130 ${t-6} Q108 ${e+4} 104 ${e} Z"
      fill="url(#chute-body)"
      stroke=${i.light?"#1a253120":"#00000040"}
    />
    <rect
      x="139"
      y=${t-3}
      width="22"
      height="4"
      rx="2"
      fill=${r?"#f7c948":i.light?"#6b7886":"#0a0d12"}
      style=${r?"filter:drop-shadow(0 0 6px #f7c948)":""}
    />
  `}function bc(i){let r=lo-tn,e=r-nn;return r-e*Math.max(0,Math.min(1,i))}function gc(){let i=ao,r=nn,e=mc-tn,t=lo-tn;return`M${i-e} ${r} C${i-e+2} ${r+37} ${i-38} ${t} ${i} ${t} C${i+38} ${t} ${i+e-2} ${r+37} ${i+e} ${r} Z`}function Fm(i,r,e){let t=ao,n=nn,s=mc,o=Am,a=lo,d=`M${t-s} ${n} C${t-s+2} ${n+40} ${t-42} ${a} ${t} ${a} C${t+42} ${a} ${t+s-2} ${n+40} ${t+s} ${n} Z`,u=a-tn,h=gc(),p=r==null?0:Math.max(0,Math.min(1,r)),f=Math.max(0,Math.min(1,e)),m=bc(p),b=s*2,v=p>.02,g=v&&f>.01,k=Math.max(0,1-f-.06).toFixed(3),I=Math.min(1,1-f+.06).toFixed(3);return C`
    <defs>
      ${rn("bowl-food-1",ze)}
      ${rn("bowl-food-2",Xe)}
      <clipPath id="bowl-interior-clip"><path d=${h} /></clipPath>
      <linearGradient id="bowl-wall" x1="0" x2="1">
        <stop offset="0" stop-color=${i.bowl[0]} stop-opacity="0.55" />
        <stop offset="0.2" stop-color="#fff" stop-opacity=${i.light?.5:.1} />
        <stop offset="0.45" stop-color=${i.bowl[1]} stop-opacity="0.25" />
        <stop offset="0.9" stop-color="#fff" stop-opacity=${i.light?.3:.06} />
        <stop offset="1" stop-color=${i.bowl[0]} stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="bowl-mix-gradient" x1="0" x2="1">
        <stop offset=${k} stop-color="#fff" stop-opacity="0" />
        <stop offset=${I} stop-color="#fff" stop-opacity="1" />
      </linearGradient>
      <mask id="bowl-mix-mask" maskContentUnits="userSpaceOnUse">
        <rect x=${t-s} y=${n-10} width=${b} height=${a-n+20} fill="url(#bowl-mix-gradient)" />
      </mask>
    </defs>
    <ellipse cx=${t} cy=${a+5} rx=${s*.7} ry="5" fill="#000" opacity=${i.light?.1:.4} />
    <path d=${h} fill=${i.light?"#e9eef3":"#0b0f15"} />
    <g clip-path="url(#bowl-interior-clip)">
      ${v?C`
            <rect x=${t-s} y=${m} width=${b} height=${u-m+2} fill="url(#bowl-food-1)" />
            <rect x=${t-s} y=${m} width=${b} height=${u-m+2} fill="url(#tex-dot)" />
            ${g?C`<g mask="url(#bowl-mix-mask)">
                  <rect x=${t-s} y=${m} width=${b} height=${u-m+2} fill="url(#bowl-food-2)" />
                  <rect x=${t-s} y=${m} width=${b} height=${u-m+2} fill="url(#tex-fleck)" />
                </g>`:c}
            <rect x=${t-s} y=${m} width=${b} height="2" fill="#fff" opacity="0.55" />
          `:c}
    </g>
    <path d=${d} fill="url(#bowl-wall)" stroke=${i.light?"#1a253126":"#ffffff30"} stroke-width="1.5" />
    <ellipse cx=${t} cy=${n} rx=${s} ry=${o} fill="none" stroke=${i.light?"#ffffff":i.rim} stroke-width="2.5" />
  `}function Dm(i){return i==="1"?[ze.mid,ze.top,ze.deep]:i==="2"?[Xe.mid,Xe.top,Xe.deep]:[ze.mid,ze.top,Xe.mid,Xe.top]}var pc=600,uc=[{dx:-1.3,rotationDeg:-10,phase:0},{dx:1.1,rotationDeg:14,phase:1/3},{dx:-.2,rotationDeg:4,phase:2/3}];function Hm(i,r,e,t,n){let s=r>=3?uc:uc.slice(0,2),o=(n-t).toFixed(1),a=s.map((d,u)=>{let p=`--fall-delay:${Math.round(d.phase*pc)}ms;--fall-duration:${pc}ms;--fall-to:${o}px;`;return C`<g class="pour-piece" style=${p} fill=${i[u%i.length]}>${Lm(e+d.dx,t,3.6,d.rotationDeg)}</g>`});return C`
    <defs>
      <clipPath id="pour-clip">
        <rect x=${e-6} y=${en-4} width="12" height=${nn-en+4} />
        <path d=${gc()} />
      </clipPath>
    </defs>
    <g class="pour-pieces" clip-path="url(#pour-clip)">${a}</g>
  `}function hc(i,r,e){if(i==null)return"Bowl level unknown";let t=r??i*100;return e?`Bowl about ${Math.round(t)}% full`:`Bowl ${Math.round(t)}% full`}function fc(i,r,e){return i.length===1?`${xt(i[0],null)}: ${i[0].headline}`:i.map(t=>`${xt(t,Hi(t.index,r,e))}: ${t.headline}`).join(", ")}function zm(i,r,e){let t=xt(i,r),n=Zr(i,r);return l`
    <button type="button" class="chip" data-tone=${i.tone} style=${`--chip-c:${Jr[i.tone]}`} aria-label=${n} title=${i.detail??""} @click=${e}>
      <span class="chip-dot"></span>
      <span class="chip-name">${t}</span>
      <span class="chip-word">${i.headline}</span>
    </button>
  `}var oo=class extends y{constructor(){super();this._wasFeeding=!1;this._dropping=!1;this.fill=null,this.hopperLevel1=null,this.hopperLevel2=null,this.hopperRemaining1=null,this.hopperRemaining2=null,this.singleHopper=!1,this.food1=null,this.food2=null,this.feeding=!1,this.portions=1,this.calibration=null,this.darkMode=!1,this.bowlMix=0,this.pourSource=null}static{this.properties={fill:{type:Number},hopperLevel1:{type:String},hopperLevel2:{type:String},hopperRemaining1:{attribute:!1},hopperRemaining2:{attribute:!1},singleHopper:{type:Boolean},food1:{type:String},food2:{type:String},feeding:{type:Boolean},portions:{type:Number},calibration:{attribute:!1},darkMode:{type:Boolean},bowlMix:{type:Number},pourSource:{attribute:!1},fillSource:{type:String}}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._dropTimer)}_openHopperDetail(){this.dispatchEvent(new CustomEvent("hopper-detail-requested",{bubbles:!0,composed:!0}))}willUpdate(e){e.has("feeding")&&(this.feeding&&!this._wasFeeding?(clearTimeout(this._dropTimer),this._dropping=!0,this._dropTimer=setTimeout(()=>{this._dropping=!1,this.requestUpdate()},Pm)):!this.feeding&&this._wasFeeding&&this._dropping&&(clearTimeout(this._dropTimer),this._dropTimer=setTimeout(()=>{this._dropping=!1,this.requestUpdate()},900)),this._wasFeeding=this.feeding)}_compartments(e){if(e.length===1){let s=e[0];return[{x:de,w:ce,fraction:s.fillFraction??0,food:ze,gradientId:"hopper-food-1",textureId:"tex-dot",toneColor:Jr[s.tone]}]}let[t,n]=e;return[{x:de,w:ce/2,fraction:t.fillFraction??0,food:ze,gradientId:"hopper-food-1",textureId:"tex-dot",toneColor:Jr[t.tone]},{x:de+ce/2,w:ce/2,fraction:n.fillFraction??0,food:Xe,gradientId:"hopper-food-2",textureId:"tex-fleck",toneColor:Jr[n.tone]}]}render(){let e=this.darkMode?cc.frosted:cc.ceramic,t=Xr(this.singleHopper,this.hopperLevel1,this.hopperLevel2,this.hopperRemaining1,this.hopperRemaining2),n=this._compartments(t),s=this.fill==null?null:sc(this.calibration,this.fill/100),o=this.fill==null?null:this.fill/100,a=ac(this.pourSource,this.singleHopper),d=Dm(a),u=en-2,h=bc(o??0),p=this.fillSource==="estimate",f=`${fc(t,this.food1,this.food2)}. ${hc(o,s,p)}`;return l`
      <svg class="art" viewBox="0 0 ${lc} ${dc}" role="img" aria-label=${f} preserveAspectRatio="xMidYMid meet">
        <g class="hopper-scene">
          <title>${fc(t,this.food1,this.food2)}</title>
          ${Im(e,n)}
        </g>
        ${Om(e,this.feeding)}
        <g class="bowl-scene">
          <title>${hc(o,s,p)}</title>
          ${Fm(e,o,this.bowlMix)}
        </g>
        ${this._dropping&&!Xd()?Hm(d,this.portions,ao,u,h):c}
      </svg>
      ${s!=null?l`<div class="calibrated" role="status">${Math.round(s)}% full <span class="raw">\u00b7 raw ${Math.round(this.fill)}</span></div>`:c}
      <div class="chips">${t.map(m=>zm(m,Hi(m.index,this.food1,this.food2),()=>this._openHopperDetail()))}</div>
    `}static{this.styles=x`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--kibble-rhythm, 10px);
      width: 100%;
    }
    /* width:100% + aspect-ratio gives .art its natural preferred size, same as always -- the
     * new part is min-height: 0, overriding the flex automatic-minimum-size default (which
     * clamps shrinking to an item's own preferred size for anything with an intrinsic aspect
     * ratio and overflow:visible). Without it, a squeezed host (kibble-card.ts's >=960px
     * side-by-side tier, where this column's own height is capped to match the video) could
     * not actually shrink .art at all -- it just kept its natural ~256px height and visually
     * overflowed straight through .calibrated/.chips below it and into whatever sits past this
     * component entirely. flex-shrink is 1 by default; .calibrated/.chips are flex: none
     * (below) and never give up their own space, so a genuine squeeze always comes out of .art
     * first -- preserveAspectRatio="xMidYMid meet" on the svg itself (render(), above) is what
     * then scales the actual artwork down to whatever smaller box results, instead of cropping
     * or distorting it. */
    .art {
      display: block;
      width: 100%;
      aspect-ratio: ${lc} / ${dc};
      min-height: 0;
      overflow: visible;
    }
    /* The calibrated readout: a real, meaningful number now that a curve exists, so unlike the
     * raw score it earns primary-text weight -- the raw figure stays too, just secondary, since
     * every existing threshold elsewhere is still keyed to it, never this one. */
    .calibrated {
      flex: none;
      font-size: 14px;
      font-weight: 600;
      text-align: center;
      color: var(--primary-text-color);
    }
    .calibrated .raw {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .chips {
      flex: none;
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      width: 100%;
    }
    .chip {
      flex: 1 1 0;
      min-width: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 44px;
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
      font: inherit;
      color: inherit;
      cursor: pointer;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }
    .chip:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .chip:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 1px;
    }
    .chip-dot {
      flex: none;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--chip-c);
      box-shadow: 0 0 6px var(--chip-c);
    }
    .chip-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .chip-word {
      flex: none;
      font-size: 12px;
      font-weight: 700;
    }
    .chip[data-tone="low"] .chip-word {
      color: var(--kibble-amber-dark);
    }
    .chip[data-tone="empty"] .chip-word {
      color: var(--error-color, #db4437);
    }
    .pour-piece {
      transform-box: fill-box;
      animation: kibble-pour-fall var(--fall-duration) linear var(--fall-delay) infinite both;
    }
    /* Position samples position at t^2 (0, 0.04, 0.178, 0.415, 0.713, 1) -- true quadratic
     * ease-in between those stops, so the fall visibly accelerates like a dropped object
     * instead of following a stock easing curve. The last stretch (90-100%) holds at the
     * landed position for a brief squash-and-release settle, then fades into the pile. */
    @keyframes kibble-pour-fall {
      0% {
        transform: translateY(0) scale(1);
        opacity: 0;
      }
      6% {
        opacity: 1;
      }
      18% {
        transform: translateY(calc(var(--fall-to) * 0.04));
      }
      38% {
        transform: translateY(calc(var(--fall-to) * 0.178));
      }
      58% {
        transform: translateY(calc(var(--fall-to) * 0.415));
      }
      76% {
        transform: translateY(calc(var(--fall-to) * 0.713));
      }
      90% {
        transform: translateY(var(--fall-to));
      }
      96% {
        transform: translateY(var(--fall-to)) scale(1.15, 0.82);
        opacity: 1;
      }
      100% {
        transform: translateY(var(--fall-to)) scale(1);
        opacity: 0;
      }
    }
  `}};customElements.define("kibble-bowl",oo);function _c(i,r){return i>0&&r>0?{hopper:"both",amount:i,amount2:r}:i>0?{hopper:"1",amount:i}:r>0?{hopper:"2",amount:r}:null}function vc(i){let r=i?.settings_hash;return r?r.startsWith("#")?r:`#${r}`:null}function Yt(i,r){if(!r)return null;let e=r.detection_areas_hash??"#detection-areas";if(i===e)return"detection-areas";let t=r.calibrate_hash??"#calibrate";return i===t?"calibrate":null}function yc(i,r,e=new Date){if(r)return 0;let t=(e.getTime()-432e5)/1e3;for(let n of i){if(n.kind!=="feed"||n.start<t)continue;let s=n.feed?.sides;if(!s||s.length===0)continue;let o=s.reduce((d,u)=>d+u.portions,0);if(o<=0)continue;return(s.find(d=>d.hopper===2)?.portions??0)/o}return 0}var sn={phase:"idle",elapsedMs:0},on={timeoutMs:1e4};function xc(){return{phase:"requesting",elapsedMs:0}}function wc(i,r,e){if(i.phase!=="requesting")return i;let t=i.elapsedMs+r;return t>=e.timeoutMs?{phase:"timeout",elapsedMs:e.timeoutMs}:{phase:"requesting",elapsedMs:t}}function kc(i,r){return r?{phase:"feeding",elapsedMs:0}:i.phase==="feeding"?sn:i}function co(){return sn}var po=class extends y{static{this.properties={value:{type:String},options:{attribute:!1},groupLabel:{type:String,attribute:"group-label"},disabled:{type:Boolean},contentFit:{type:Boolean,attribute:"content-fit"}}}constructor(){super(),this.value="",this.options=[],this.groupLabel="",this.disabled=!1,this.contentFit=!1}render(){return l`
      <div class="segments" role="radiogroup" aria-label=${this.groupLabel}>
        ${this.options.map(r=>l`
            <button
              type="button"
              role="radio"
              aria-checked=${r.value===this.value}
              class="segment ${r.value===this.value?"selected":""}"
              ?disabled=${this.disabled}
              @click=${()=>this._select(r.value)}
            >
              <span class="segment-label">${r.label}</span>
            </button>
          `)}
      </div>
    `}_select(r){this.dispatchEvent(new CustomEvent("option-selected",{detail:{value:r},bubbles:!0,composed:!0}))}static{this.styles=x`
    :host {
      display: block;
      container-type: inline-size;
    }
    .segments {
      display: flex;
      gap: 6px;
    }
    .segment {
      flex: 1 1 0;
      min-width: var(--kibble-touch-target, 48px);
      min-height: var(--kibble-touch-target, 48px);
      /* Pill radius and a soft translucent surface instead of a 2px outline: the convention
         Mushroom/Bubble-style dashboards settled on, and it stops a row of five segments
         reading as a table of boxes. */
      border-radius: 999px;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      font-size: var(--kibble-segment-size, 16px);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1.1;
      overflow: hidden;
      padding: 0 4px;
      box-sizing: border-box;
      transition: background-color 0.15s ease, color 0.15s ease, transform 0.08s ease;
    }
    /* Segments size to their own label (a caller opts in for variable-length text, e.g. the
       hopper choice's "Both" vs. a food name) instead of splitting the row evenly -- "Both"
       stays narrow, a long food name gets the room it actually needs. Falls back to a smaller
       label size before ever truncating, since a name silently getting cut off is worse than a
       slightly smaller one staying whole. */
    :host([content-fit]) .segment {
      flex: 1 1 auto;
      min-width: 0;
      padding: 0 14px;
    }
    @container (max-width: 300px) {
      :host([content-fit]) .segment-label {
        font-size: 13px;
      }
    }
    /* A text label (the hopper choice's "Both"/food names) can run longer than a single
       portion digit ever does -- truncated with an ellipsis rather than wrapping or blowing
       out the pill's fixed touch-target width. */
    .segment-label {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Press feedback -- the small tactile detail that makes a touch panel feel native. */
    .segment:active:not(:disabled) {
      transform: scale(0.96);
    }
    .segment.selected {
      /* The selected portion belongs to the feed action, not to the food, so it carries the
         action colour -- an amber pill above a green button read as two unrelated controls.
         Fallback hex matches styles/tokens.ts's KIBBLE_FEED/KIBBLE_INK_ON_FEED: this picker
         is also used standalone (dev/parts.html) outside kibble-card's own :host scope,
         which is the only place these custom properties are otherwise ever set. */
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .segment:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .segment:focus-visible {
      outline: 2px solid var(--kibble-feed-dark, #2f8551);
      outline-offset: 2px;
    }
  `}};customElements.define("kibble-segmented-picker",po);var uo=class extends y{static{this.properties={value:{type:Number},min:{type:Number},max:{type:Number},step:{type:Number},disabled:{type:Boolean},unit:{type:String}}}constructor(){super(),this.value=1,this.min=1,this.max=20,this.step=1,this.disabled=!1,this.unit="portions"}render(){return l`
      <div class="stepper">
        <button type="button" class="step-btn" ?disabled=${this.disabled||this.value<=this.min} @click=${this._decrement} aria-label="Fewer ${this.unit}">
          &minus;
        </button>
        <span class="value">${this.value}</span>
        <button type="button" class="step-btn" ?disabled=${this.disabled||this.value>=this.max} @click=${this._increment} aria-label="More ${this.unit}">
          &plus;
        </button>
      </div>
    `}_decrement(){this._emit(Math.max(this.min,this.value-this.step))}_increment(){this._emit(Math.min(this.max,this.value+this.step))}_emit(r){this.dispatchEvent(new CustomEvent("value-selected",{detail:{value:r},bubbles:!0,composed:!0}))}static{this.styles=x`
    :host {
      display: block;
    }
    .stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .step-btn {
      width: var(--kibble-touch-target, 48px);
      height: var(--kibble-touch-target, 48px);
      border-radius: 50%;
      border: 2px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
      flex: none;
    }
    .step-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .step-btn:focus-visible {
      outline: 2px solid var(--kibble-amber-dark);
      outline-offset: 2px;
    }
    .value {
      min-width: 1.6em;
      text-align: center;
      font-size: var(--kibble-segment-size, 16px);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }
  `}};customElements.define("kibble-stepper",uo);var{I:Nm}=id,Cc=i=>i;var Sc=i=>i.strings===void 0,$c=()=>document.createComment(""),Zt=(i,r,e)=>{let t=i._$AA.parentNode,n=r===void 0?i._$AB:r._$AA;if(e===void 0){let s=t.insertBefore($c(),n),o=t.insertBefore($c(),n);e=new Nm(s,o,i,i.options)}else{let s=e._$AB.nextSibling,o=e._$AM,a=o!==i;if(a){let d;e._$AQ?.(i),e._$AM=i,e._$AP!==void 0&&(d=i._$AU)!==o._$AU&&e._$AP(d)}if(s!==n||a){let d=e._$AA;for(;d!==s;){let u=Cc(d).nextSibling;Cc(t).insertBefore(d,n),d=u}}}return e},Je=(i,r,e=i)=>(i._$AI(r,e),i),Bm={},Tc=(i,r=Bm)=>i._$AH=r,Ec=i=>i._$AH,an=i=>{i._$AR(),i._$AA.remove()};var ln={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ni=i=>(...r)=>({_$litDirective$:i,values:r}),Xt=class{constructor(r){}get _$AU(){return this._$AM._$AU}_$AT(r,e,t){this._$Ct=r,this._$AM=e,this._$Ci=t}_$AS(r,e){return this.update(r,e)}update(r,e){return this.render(...e)}};var Bi=(i,r)=>{let e=i._$AN;if(e===void 0)return!1;for(let t of e)t._$AO?.(r,!1),Bi(t,r);return!0},dn=i=>{let r,e;do{if((r=i._$AM)===void 0)break;e=r._$AN,e.delete(i),i=r}while(e?.size===0)},Ac=i=>{for(let r;r=i._$AM;i=r){let e=r._$AN;if(e===void 0)r._$AN=e=new Set;else if(e.has(i))break;e.add(i),Um(r)}};function jm(i){this._$AN!==void 0?(dn(this),this._$AM=i,Ac(this)):this._$AM=i}function qm(i,r=!1,e=0){let t=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(r)if(Array.isArray(t))for(let s=e;s<t.length;s++)Bi(t[s],!1),dn(t[s]);else t!=null&&(Bi(t,!1),dn(t));else Bi(this,i)}var Um=i=>{i.type==ln.CHILD&&(i._$AP??=qm,i._$AQ??=jm)},cn=class extends Xt{constructor(){super(...arguments),this._$AN=void 0}_$AT(r,e,t){super._$AT(r,e,t),Ac(this),this.isConnected=r._$AU}_$AO(r,e=!0){r!==this.isConnected&&(this.isConnected=r,r?this.reconnected?.():this.disconnected?.()),e&&(Bi(this,r),dn(this))}setValue(r){if(Sc(this._$Ct))this._$Ct._$AI(r,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=r,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var A=()=>new fo,fo=class{},ho=new WeakMap,P=Ni(class extends cn{render(i){return c}update(i,[r]){let e=r!==this.G;return e&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=r,this.ht=i.options?.host,this.rt(this.ct=i.element)),c}rt(i){if(this.G!==void 0)if(this.isConnected||(i=void 0),typeof this.G=="function"){let r=this.ht??globalThis,e=ho.get(r);e===void 0&&(e=new WeakMap,ho.set(r,e)),e.get(this.G)!==void 0&&this.G.call(this.ht,void 0),e.set(this.G,i),i!==void 0&&this.G.call(this.ht,i)}else this.G.value=i}get lt(){return typeof this.G=="function"?ho.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var Ne={phase:"idle",elapsedMs:0,firedStages:[],releaseProgress:0},kt={durationMs:1500,stageThresholds:[.33,.66,.86],nearCompleteAt:.88,drainMs:300};function pn(){return{phase:"charging",elapsedMs:0,firedStages:[],releaseProgress:0}}function un(i,r,e){if(i.phase==="charging"){let t=i.elapsedMs+r;return t>=e.durationMs?{phase:"completed",elapsedMs:e.durationMs,firedStages:i.firedStages,releaseProgress:0}:{...i,elapsedMs:t}}if(i.phase==="draining"){let t=i.elapsedMs+r;return t>=e.drainMs?Ne:{...i,elapsedMs:t}}return i}function hn(i,r){if(i.phase!=="charging")return i;let e=Math.min(1,i.elapsedMs/r.durationMs);return{phase:"draining",elapsedMs:0,firedStages:[],releaseProgress:e}}function Jt(i,r){if(i.phase==="idle")return 0;if(i.phase==="completed")return 1;if(i.phase==="charging")return Math.min(1,i.elapsedMs/r.durationMs);let e=r.drainMs>0?Math.min(1,i.elapsedMs/r.drainMs):1;return i.releaseProgress*(1-e)}function fn(i,r){return i.phase!=="charging"?!1:Jt(i,r)>=r.nearCompleteAt}function mn(i,r){if(i.phase!=="charging")return[];let e=Jt(i,r),t=[];return r.stageThresholds.forEach((n,s)=>{e>=n&&!i.firedStages.includes(s)&&t.push(s)}),t}function bn(i,r){return r.length===0?i:{...i,firedStages:[...i.firedStages,...r]}}function Y(i){typeof window>"u"||window.dispatchEvent(new CustomEvent("haptic",{detail:i}))}var Vm=600,Wm=260,Km=450,ji=6,Pc=["#34d3c3","#9b87f5","#f7c948"];function Gm(i){let r=1-i;return 1-r*r*r}var mo=class extends y{constructor(){super();this._holdState=Ne;this._config=kt;this._pointerId=null;this._rafId=null;this._lastFrameMs=0;this._reducedMotion=!1;this._completed=!1;this._buttonRef=A();this._tapFlashRef=A();this._shockRef=A();this._ringRef=A();this._triangle1Ref=A();this._triangle2Ref=A();this._dotRefs=Array.from({length:8},()=>A());this._onPointerDown=e=>{if(this.disabled||this._holdState.phase==="charging")return;e.preventDefault();let t=e.currentTarget;try{t.setPointerCapture(e.pointerId),this._pointerId=e.pointerId}catch{}this._begin()};this._onPointerUp=e=>{this._pointerId!==null&&e.pointerId!==this._pointerId||this._release()};this._onKeyDown=e=>{e.key!==" "&&e.key!=="Enter"||e.repeat||this.disabled||this._holdState.phase==="charging"||(e.preventDefault(),this._begin())};this._onKeyUp=e=>{e.key!==" "&&e.key!=="Enter"||this._release()};this._onBlur=()=>{this._release()};this._suppressOsGesture=e=>{e.preventDefault()};this._tapActivate=()=>{this.disabled||(this._prefersReducedMotion()||this._playTapPulse(),this._activate())};this._chargeFrame=e=>{let t=Math.min(48,e-this._lastFrameMs);this._lastFrameMs=e;let n=this._holdState.phase;this._holdState=un(this._holdState,t,this._config);let s=mn(this._holdState,this._config);if(s.length>0&&(this._holdState=bn(this._holdState,s),this._onStagesCrossed()),this._paintProgress(this._displayProgress()),n!=="completed"&&this._holdState.phase==="completed"){this._onCompleted();return}this._holdState.phase==="charging"||this._holdState.phase==="draining"?this._rafId=requestAnimationFrame(this._chargeFrame):(this._rafId=null,this.requestUpdate())};this.label="Hold to feed",this.variant="feed",this.disabled=!1,this.holdMs=1500,this.pending=!1}static{this.properties={label:{type:String},variant:{type:String},disabled:{type:Boolean},holdMs:{type:Number,attribute:"hold-ms"},pending:{type:Boolean}}}disconnectedCallback(){super.disconnectedCallback(),this._stopChargeLoop(),clearTimeout(this._settleTimer),clearTimeout(this._staticGlowTimer),this._holdState=Ne,this._pointerId=null}firstUpdated(){this._paintProgress(0)}updated(e){e.has("disabled")&&this.disabled&&this._release(),e.has("holdMs")&&(this._config={...kt,durationMs:this._duration()})}_duration(){return Number.isFinite(this.holdMs)&&this.holdMs>0?this.holdMs:1500}_prefersReducedMotion(){return typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!0}_emblemTemplate(){let e=this._dotRefs.map((t,n)=>{let s=n/this._dotRefs.length*Math.PI*2,o=(24+Math.cos(s)*21).toFixed(2),a=(24+Math.sin(s)*21).toFixed(2);return C`<circle ${P(t)} class="dot" cx=${o} cy=${a} r="1.8"></circle>`});return C`
      <svg viewBox="0 0 48 48">
        <circle class="ring-static" cx="24" cy="24" r="21"></circle>
        <g class="spin">
          <circle ${P(this._ringRef)} class="stroke" cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"></circle>
          <g class="dots">${e}</g>
        </g>
        <g class="spin2">
          <polygon ${P(this._triangle1Ref)} class="stroke" points="24,8 37.9,32 10.1,32" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"></polygon>
          <polygon ${P(this._triangle2Ref)} class="stroke" points="24,40 10.1,16 37.9,16" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"></polygon>
        </g>
        <circle class="core" cx="24" cy="24" r="3"></circle>
      </svg>
    `}render(){let e=this.variant==="feed",t=this._holdState.phase,n=["button",e?"feed":"cancel",t==="charging"?"holding":"",this._completed?"completed":"",e&&this.pending?"pending":"",this._reducedMotion?"reduced-motion":""].filter(Boolean).join(" "),s=t==="charging"?`${this.label}. Keep holding to continue.`:this.label;return l`
      <div class="frame">
        <button
          type="button"
          ${P(this._buttonRef)}
          class=${n}
          aria-label=${s}
          ?disabled=${this.disabled}
          @pointerdown=${e?this._onPointerDown:void 0}
          @pointerup=${e?this._onPointerUp:void 0}
          @pointerleave=${e?this._onPointerUp:void 0}
          @pointercancel=${e?this._onPointerUp:void 0}
          @lostpointercapture=${e?this._onPointerUp:void 0}
          @keydown=${e?this._onKeyDown:void 0}
          @keyup=${e?this._onKeyUp:void 0}
          @blur=${e?this._onBlur:void 0}
          @click=${e?void 0:this._tapActivate}
          @contextmenu=${this._suppressOsGesture}
          @selectstart=${this._suppressOsGesture}
          @dragstart=${this._suppressOsGesture}
        >
          ${e?l`
                <span class="clip"><span class="fill"></span><span class="edge"></span></span>
                <span class="emblem">${this._emblemTemplate()}</span>
                <span class="shock" ${P(this._shockRef)} aria-hidden="true"></span>
                <span class="flash" aria-hidden="true"></span>
                <span class="label">
                  <span class="label-text">${this.label}</span>
                  <span class="label-check" aria-hidden="true">${_("check")}</span>
                </span>
              `:l`<span class="tap-flash" ${P(this._tapFlashRef)} aria-hidden="true"></span>
                <span class="label"><span class="label-text">${this.label}</span></span>`}
        </button>
      </div>
    `}_begin(){this._reducedMotion=this._prefersReducedMotion(),this._config={...kt,durationMs:this._duration()},this._holdState=pn(),this._completed=!1,clearTimeout(this._settleTimer),this.requestUpdate(),this._paintProgress(0),this._lastFrameMs=performance.now(),this._stopChargeLoop(),this._rafId=requestAnimationFrame(this._chargeFrame)}_release(){this._releasePointerCapture(),this._pointerId=null,this._holdState.phase==="charging"&&(this._holdState=hn(this._holdState,this._config),this.requestUpdate())}_releasePointerCapture(){let e=this._pointerId,t=this._buttonRef.value;if(!(e===null||!t))try{t.hasPointerCapture(e)&&t.releasePointerCapture(e)}catch{}}_playTapPulse(){let e=this._buttonRef.value,t=this._tapFlashRef.value;e?.classList.remove("tap-pulse"),t?.classList.remove("flash-pulse"),e?.offsetWidth,e?.classList.add("tap-pulse"),t?.classList.add("flash-pulse")}_activate(){this.dispatchEvent(new CustomEvent("activate",{bubbles:!0,composed:!0}))}_stopChargeLoop(){this._rafId!=null&&cancelAnimationFrame(this._rafId),this._rafId=null}_displayProgress(){let e=Jt(this._holdState,this._config);if(this._holdState.phase!=="draining"||this._config.drainMs<=0)return e;let t=this._holdState.releaseProgress;if(t<=0)return 0;let n=Math.min(1,this._holdState.elapsedMs/this._config.drainMs);return t*(1-Gm(n))}_tierColor(e){let t=0;for(let n of this._config.stageThresholds)e>=n&&(t+=1);return Pc[Math.min(t,Pc.length-1)]}_paintProgress(e){let t=this._buttonRef.value;if(!t)return;let n=Math.max(0,Math.min(1,e)),s=this._tierColor(n);t.style.setProperty("--p",n.toFixed(4)),t.style.setProperty("--c",s);let o=fn(this._holdState,this._config)&&!this._reducedMotion;t.classList.toggle("tense",o);let a=(u,h)=>Math.max(0,Math.min(1,(n-u)/(h-u))),d=u=>(100-u*100).toFixed(2);this._ringRef.value?.setAttribute("stroke-dashoffset",d(a(0,.45))),this._triangle1Ref.value?.setAttribute("stroke-dashoffset",d(a(.3,.7))),this._triangle2Ref.value?.setAttribute("stroke-dashoffset",d(a(.6,.95))),this._dotRefs.forEach((u,h)=>{u.value?.classList.toggle("lit",n>=(h+1)/(this._dotRefs.length+1))})}_onStagesCrossed(){Y("light"),this._pulseShock(!1)}_pulseShock(e){let t=this._shockRef.value;if(t){if(clearTimeout(this._staticGlowTimer),t.classList.remove("go","static"),t.classList.toggle("complete",e),t.offsetWidth,this._reducedMotion){t.classList.add("static"),this._staticGlowTimer=window.setTimeout(()=>t.classList.remove("static","complete"),e?Km:Wm);return}t.classList.add("go")}}_onCompleted(){this._releasePointerCapture(),this._pointerId=null,this._completed=!0,this.requestUpdate(),Y("success"),this._pulseShock(!0),this._activate(),this._settleTimer=window.setTimeout(()=>{this._completed=!1,this._holdState=Ne,this._paintProgress(0),this.requestUpdate()},Vm)}static{this.styles=x`
    :host {
      display: block;
      /* The pill sits on the card, not floating free of it: base/edge/text all derive from the
       * card's own theme variables, mixed so the pill reads as slightly raised in both a dark
       * and a light theme rather than only working for the one it was tuned against. */
      --kibble-pill-surface: var(--ha-card-background, var(--card-background-color, #1e2533));
      --kibble-pill-ink: var(--primary-text-color, #eef2f7);
      --kibble-pill-edge: var(--divider-color, color-mix(in srgb, var(--kibble-pill-ink) 16%, transparent));
    }
    .frame {
      position: relative;
      display: block;
    }
    .button {
      position: relative;
      z-index: 1;
      width: 100%;
      height: var(--kibble-feed-button-height, 56px);
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      isolation: isolate;
      /* Not clipped: the shock glow and the emblem's completion flare both need to bloom a few
       * pixels past the pill's own rounded edge. Only .clip (the fill + edge line) is cropped. */
      overflow: visible;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      outline: none;
      font: inherit;
      font-size: var(--kibble-feed-label-size, 18px);
      font-weight: 700;
      background: color-mix(in srgb, var(--kibble-pill-surface) 92%, var(--kibble-pill-ink) 8%);
      border: 1px solid var(--kibble-pill-edge);
      color: var(--kibble-pill-ink);
      --kibble-glow: color-mix(
        in srgb,
        color-mix(in srgb, var(--c, #34d3c3) 60%, var(--accent-color, var(--primary-color, #34d3c3)) 40%) 82%,
        var(--kibble-pill-surface) 18%
      );
      box-shadow:
        0 1px 0 0 rgba(255, 255, 255, 0.14) inset,
        0 3px 10px 0 rgba(0, 0, 0, 0.16),
        0 0 calc(var(--p, 0) * 9px) color-mix(in srgb, var(--kibble-glow) calc(var(--p, 0) * 45%), transparent);
      transition: transform 140ms cubic-bezier(0.3, 1.5, 0.5, 1), box-shadow 200ms ease, background 160ms ease, color 160ms ease;
    }
    .button.holding {
      transform: scale(0.975);
    }
    .button.tense {
      animation: kibble-seal-tense 80ms linear infinite;
    }
    .button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .button.completed {
      background: linear-gradient(135deg, #f2c14e, #f6da8a);
      border-color: transparent;
      color: #2a1d00;
      animation: kibble-seal-pop 380ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      overflow: hidden;
    }
    .fill {
      position: absolute;
      inset: 0;
      transform-origin: left;
      transform: scaleX(var(--p, 0));
      background: linear-gradient(90deg, color-mix(in srgb, var(--c, #34d3c3) 16%, transparent), color-mix(in srgb, var(--c, #34d3c3) 46%, transparent));
    }
    .button.completed .fill {
      background: transparent;
    }
    .edge {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--p, 0) * 100% - 1px);
      width: 3px;
      background: var(--c, #34d3c3);
      box-shadow: 0 0 9px 2px var(--c, #34d3c3);
      opacity: calc(min(0.85, var(--p, 0) * 6));
    }
    .button.completed .edge {
      opacity: 0;
    }
    .emblem {
      position: absolute;
      left: ${ji}px;
      top: 50%;
      transform: translateY(-50%);
      width: calc(var(--kibble-feed-button-height, 56px) - ${ji*2}px);
      height: calc(var(--kibble-feed-button-height, 56px) - ${ji*2}px);
      z-index: 2;
      pointer-events: none;
    }
    .emblem svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .ring-static {
      fill: none;
      stroke: currentColor;
      stroke-opacity: 0.16;
      stroke-width: 1.5;
    }
    .stroke {
      fill: none;
      stroke: var(--c, #34d3c3);
      stroke-width: 1.8;
      filter: drop-shadow(0 0 1.8px var(--c, #34d3c3));
    }
    .spin {
      transform-origin: 24px 24px;
      animation: kibble-seal-spin 8s linear infinite;
    }
    .spin2 {
      transform-origin: 24px 24px;
      animation: kibble-seal-spin 5s linear infinite reverse;
    }
    .button.holding .spin {
      animation-duration: 1.6s;
    }
    .button.holding .spin2 {
      animation-duration: 1.2s;
    }
    .dots .dot {
      fill: color-mix(in srgb, currentColor 22%, transparent);
      transition: fill 140ms ease;
    }
    .dots .dot.lit {
      fill: currentColor;
    }
    .core {
      fill: var(--c, #34d3c3);
    }
    .button.completed .emblem {
      animation: kibble-seal-flare 700ms cubic-bezier(0.2, 0.8, 0.3, 1);
    }
    .button.pending .emblem {
      animation: kibble-seal-pulse 1.8s ease-in-out infinite;
    }
    .shock {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      opacity: 0;
      box-shadow: 0 0 0 0 transparent;
      pointer-events: none;
    }
    .shock.go {
      animation: kibble-seal-shock 560ms cubic-bezier(0.2, 0.7, 0.3, 1);
    }
    .shock.go.complete {
      animation-name: kibble-seal-shock-complete;
    }
    .shock.static {
      opacity: 0.3;
      box-shadow: 0 0 6px 2px var(--kibble-glow, #34d3c3);
    }
    .shock.static.complete {
      opacity: 0.4;
      box-shadow: 0 0 7px 2px var(--kibble-glow, #34d3c3);
    }
    .flash {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: color-mix(in srgb, var(--kibble-glow, #f7c948) 70%, white 30%);
      opacity: 0;
      pointer-events: none;
      z-index: 3;
    }
    .button.completed .flash {
      animation: kibble-seal-flash 480ms ease-out;
    }
    .button.cancel {
      --kibble-glow: color-mix(in srgb, var(--accent-color, var(--primary-color, #34d3c3)) 78%, var(--kibble-pill-surface) 22%);
      transition: transform 140ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 140ms ease;
    }
    .button.cancel:active {
      transform: scale(0.97);
    }
    .tap-flash {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: color-mix(in srgb, var(--kibble-glow, var(--primary-color, #34d3c3)) 65%, white 25%);
      opacity: 0;
      pointer-events: none;
    }
    .tap-flash.flash-pulse {
      animation: kibble-tap-flash 260ms ease-out;
    }
    .button.tap-pulse {
      animation: kibble-tap-pulse 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .label {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      height: 100%;
      user-select: none;
      -webkit-user-select: none;
      pointer-events: none;
    }
    /* Nudged right of true-centre by the emblem's own footprint, so the text optically balances
     * against it instead of sitting dead-centre and crowding it. Cancel has no emblem. */
    .button.feed .label {
      padding-left: calc(${ji}px + (var(--kibble-feed-button-height, 56px) - ${ji*2}px) + 8px);
    }
    .label-text {
      transition: opacity 180ms ease, transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .label-check {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35em;
      opacity: 0;
      transform: scale(0.4);
      transition: opacity 180ms ease, transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .button.completed .label-text {
      opacity: 0;
      transform: scale(0.85);
    }
    .button.completed .label-check {
      opacity: 1;
      transform: scale(1);
    }
    @media (prefers-reduced-motion: reduce) {
      .button {
        transition: box-shadow 160ms ease, background 160ms ease, color 160ms ease;
      }
      .button.holding,
      .button.cancel:active {
        transform: none;
      }
      .button.tense,
      .spin,
      .spin2,
      .button.completed,
      .button.completed .emblem,
      .button.pending .emblem,
      .shock.go,
      .button.completed .flash,
      .tap-flash.flash-pulse,
      .button.tap-pulse {
        animation: none;
      }
      .label-text,
      .label-check {
        transition: opacity 180ms ease;
        transform: none !important;
      }
    }
    @keyframes kibble-seal-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes kibble-seal-tense {
      0% {
        translate: 0 0;
      }
      25% {
        translate: -1px 0.5px;
      }
      50% {
        translate: 1px -0.5px;
      }
      75% {
        translate: -0.5px -0.5px;
      }
      100% {
        translate: 0 0;
      }
    }
    @keyframes kibble-seal-shock {
      0% {
        opacity: 0.35;
        box-shadow: 0 0 0 0 var(--kibble-glow, #34d3c3);
      }
      60% {
        opacity: 0.28;
        box-shadow: 0 0 5px 1px var(--kibble-glow, #34d3c3);
      }
      100% {
        opacity: 0;
        box-shadow: 0 0 7px 2px var(--kibble-glow, #34d3c3);
      }
    }
    @keyframes kibble-seal-shock-complete {
      0% {
        opacity: 0.48;
        box-shadow: 0 0 1px 0 var(--kibble-glow, #f7c948);
      }
      55% {
        opacity: 0.4;
        box-shadow: 0 0 5px 2px var(--kibble-glow, #f7c948);
      }
      100% {
        opacity: 0;
        box-shadow: 0 0 6px 3px var(--kibble-glow, #f7c948);
      }
    }
    @keyframes kibble-seal-flash {
      0% {
        opacity: 0.32;
      }
      100% {
        opacity: 0;
      }
    }
    @keyframes kibble-seal-flare {
      0% {
        transform: translateY(-50%) scale(1);
      }
      40% {
        transform: translateY(-50%) scale(1.2);
      }
      100% {
        transform: translateY(-50%) scale(1);
      }
    }
    @keyframes kibble-seal-pulse {
      0%,
      100% {
        opacity: 0.6;
      }
      50% {
        opacity: 0.92;
      }
    }
    @keyframes kibble-seal-pop {
      0% {
        transform: scale(0.975);
      }
      45% {
        transform: scale(1.045);
      }
      100% {
        transform: scale(1);
      }
    }
    @keyframes kibble-tap-pulse {
      0% {
        transform: scale(1);
      }
      40% {
        transform: scale(1.035);
      }
      100% {
        transform: scale(1);
      }
    }
    @keyframes kibble-tap-flash {
      0% {
        opacity: 0;
      }
      30% {
        opacity: 0.16;
      }
      100% {
        opacity: 0;
      }
    }
  `}};customElements.define("kibble-hold-button",mo);var bo=class extends y{constructor(){super();this._openNew=()=>{this._error=null,this._confirmRemove=!1,this._draft={...Qs},this._target="new"};this._closeForm=()=>{this._target=null,this._confirmRemove=!1};this._onTimeInput=e=>{this._draft={...this._draft,time:e.target.value}};this._onSubmit=e=>{e.preventDefault(),this._save()};this.entries=[],this.singleHopper=!1,this.food1=null,this.food2=null,this._target=null,this._draft={...Qs},this._confirmRemove=!1,this._busy=!1,this._error=null,this._toggling=new Set,this._skipDraft={mode:"count",count:1,until:""},this._skipError=null}static{this.properties={hass:{attribute:!1},entries:{attribute:!1},deviceId:{type:String},singleHopper:{type:Boolean},food1:{type:String},food2:{type:String},_target:{state:!0},_draft:{state:!0},_confirmRemove:{state:!0},_busy:{state:!0},_error:{state:!0},_toggling:{state:!0},_skipDraft:{state:!0},_skipError:{state:!0}}}willUpdate(e){e.has("entries")&&this._target!==null&&this._target!=="new"&&!this.entries.some(t=>t.id===this._target)&&this._closeForm()}render(){let e=Id(this.entries);return l`
      ${this._error?l`<p class="error" role="alert">${this._error}</p>`:c}
      ${e.length===0&&this._target!=="new"?l`<p class="empty">No feeds scheduled</p>`:c}
      <ul class="entries">
        ${e.map(t=>l`<li>${this._target===t.id?this._renderForm(t):this._renderRow(t)}</li>`)}
      </ul>
      ${this._target==="new"?l`<div class="form-slot">${this._renderForm(null)}</div>`:l`
            <button type="button" class="add" ?disabled=${this._busy||!this.deviceId} @click=${this._openNew}>
              <span class="add-icon">${_("plus")}</span><span>Add feed</span>
            </button>
          `}
    `}_locale(){return this.hass?.locale?.language??this.hass?.language}_renderRow(e){let t=e.enabled?Kt(e):0,n=`${yt(e.time)}, ${qr(e,this.singleHopper,this.food1,this.food2)}, ${e.enabled?"on":"paused"}${t>0?`, skipping the next ${t}`:""}`;return l`
      <div class="row ${e.enabled?"":"paused"}">
        <button type="button" class="row-main ${this.singleHopper?"single":""}" aria-label="Edit feed: ${n}" ?disabled=${this._busy} @click=${()=>this._openEdit(e)}>
          <span class="time">${yt(e.time)}</span>
          ${this.singleHopper?this._renderSingleAmount(e):l`${this._renderAmount(vt(1,this.food1),e.amount_l)} ${this._renderAmount(vt(2,this.food2),e.amount_r)}`}
        </button>
        <button
          type="button"
          class="switch ${e.enabled?"on":""}"
          role="switch"
          aria-checked=${e.enabled}
          aria-label="${yt(e.time)} feed ${e.enabled?"on":"paused"}"
          ?disabled=${this._busy||this._toggling.has(e.id)}
          @click=${()=>this._toggle(e)}
        >
          <span class="track"><span class="thumb"></span></span>
          <span class="switch-word">${e.enabled?"On":"Paused"}</span>
        </button>
      </div>
      ${this._renderSkipLine(e)}
    `}_renderSkipLine(e){let t=to(e,new Date,this._locale());return t?l`
      <div class="skip-line">
        <span class="skip-line-icon">${_("calendarArrowRight")}</span>
        <span class="skip-line-text">
          <span class="skip-line-title">${t.title}</span>
          ${t.detail?l`<span class="skip-line-detail">${t.detail}</span>`:c}
        </span>
        <button
          type="button"
          class="link-btn"
          aria-label="Cancel the skip for the ${yt(e.time)} feed"
          ?disabled=${this._busy||this._toggling.has(e.id)}
          @click=${()=>void this._cancelSkip(e,!1)}
        >
          Cancel skip
        </button>
      </div>
    `:c}_renderAmount(e,t){return l`
      <span class="amount ${t===0?"zero":""}">
        <span class="amount-name">${e}</span>
        <span class="amount-value">${t}</span>
      </span>
    `}_renderSingleAmount(e){let t=this.food1?.trim();return l`
      <span class="amount">
        ${t?l`<span class="amount-name">${t}</span>`:c}
        <span class="amount-value">${qr(e,!0)}</span>
      </span>
    `}_renderForm(e){if(e&&this._confirmRemove)return this._renderRemoveConfirm(e);let t=this._draft,n=Ys(t),s=this.singleHopper?Rd(this.food1):vt(1,this.food1),o=vt(2,this.food2);return l`
      <form class="form" @submit=${this._onSubmit} novalidate>
        <h3>${e?"Edit feed":"Add feed"}</h3>
        <label class="field">
          <span class="field-label">Time</span>
          <input type="time" step="60" required .value=${t.time} ?disabled=${this._busy} @input=${this._onTimeInput} />
        </label>
        ${this.singleHopper?l`
              <div class="field">
                <span class="field-label">${s}</span>
                <kibble-stepper
                  .value=${t.amount_l}
                  .min=${1}
                  .max=${_t}
                  aria-label="${s}"
                  ?disabled=${this._busy}
                  @value-selected=${a=>this._setAmount("amount_l",a)}
                ></kibble-stepper>
              </div>
            `:l`
              <div class="field">
                <span class="field-label">${s}</span>
                <kibble-stepper
                  .value=${t.amount_l}
                  .min=${0}
                  .max=${_t}
                  aria-label="${s} portions"
                  ?disabled=${this._busy}
                  @value-selected=${a=>this._setAmount("amount_l",a)}
                ></kibble-stepper>
              </div>
              <div class="field">
                <span class="field-label">${o}</span>
                <kibble-stepper
                  .value=${t.amount_r}
                  .min=${0}
                  .max=${_t}
                  aria-label="${o} portions"
                  ?disabled=${this._busy}
                  @value-selected=${a=>this._setAmount("amount_r",a)}
                ></kibble-stepper>
              </div>
            `}
        ${n?l`<p class="hint" role="status">${n}</p>`:c}
        <div class="actions">
          ${e?l`<button type="button" class="btn danger-text" ?disabled=${this._busy} @click=${()=>this._confirmRemove=!0}>
                <span class="btn-icon">${_("deleteOutline")}</span><span>Remove</span>
              </button>`:c}
          <span class="spacer"></span>
          <button type="button" class="btn" ?disabled=${this._busy} @click=${this._closeForm}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy||n!==null}>${this._busy?"Saving\u2026":"Save"}</button>
        </div>
        ${e?this._renderSkip(e):c}
      </form>
    `}_renderSkip(e){let t=Bd(e);return l`
      <section class="skip" aria-labelledby="skip-heading">
        <h4 id="skip-heading">Skip feeds</h4>
        ${t.kind==="ready"?this._renderSkipControls(e,t.max):t.kind==="paused"?l`<p class="skip-intro">This feed is paused, so it stays off until you turn it on. Turn it on from the list to skip just the next few instead.</p>`:l`<p class="skip-intro">Skipping needs newer Kibble and feeder software. Update both to use it.</p>`}
      </section>
    `}_renderSkipControls(e,t){let n=new Date,s=this._locale(),o=this._skipDraft,a=Js(e,n),d=Kt(e),u=Vr(o,a,t),h=qd(o,a,t),p=d>0&&u===d,f=Ud(a,t),m=e.next_fire?new Date(e.next_fire):null,b=this._busy?"Skipping\u2026":d>0?"Update skip":u===null?"Skip feeds":u===1?"Skip 1 feed":`Skip ${u} feeds`,v=(g,k)=>l`
      <label class="seg ${o.mode===g?"on":""}">
        <input
          type="radio"
          name="skip-mode"
          .checked=${o.mode===g}
          ?disabled=${this._busy}
          @change=${()=>this._skipDraft=Vd(this._skipDraft,g,a,t)}
        />
        <span>${k}</span>
      </label>
    `;return l`
      ${d>0?l`
            <div class="skip-active" role="status">
              <span class="skip-active-icon">${_("calendarArrowRight")}</span>
              <div class="skip-active-text">
                <strong>${to(e,n,s)?.title}</strong>
                <span>${eo(a,d,n,s,m)}</span>
              </div>
            </div>
          `:l`<p class="skip-intro">Leave out the next few of this feed, then it carries on by itself. To keep it off until you decide, use the On or Paused switch instead.</p>`}
      <div class="segmented" role="radiogroup" aria-label="Choose what to skip by">${v("count","Next feeds")}${v("until","Until a date")}</div>
      ${o.mode==="count"?l`
            <div class="field">
              <span class="field-label">Feeds to skip</span>
              <kibble-stepper
                unit="feeds"
                .value=${o.count}
                .min=${1}
                .max=${t}
                aria-label="Feeds to skip"
                ?disabled=${this._busy}
                @value-selected=${g=>{g.stopPropagation(),this._skipDraft={...this._skipDraft,count:g.detail.value}}}
              ></kibble-stepper>
            </div>
          `:l`
            <label class="field">
              <span class="field-label">Feeding starts again on</span>
              <input
                type="date"
                required
                min=${f.min}
                max=${f.max}
                .value=${o.until}
                ?disabled=${this._busy}
                @input=${g=>this._skipDraft={...this._skipDraft,until:g.target.value}}
              />
            </label>
          `}
      ${h?l`<p class="hint" role="status">${h}</p>`:p||u===null?c:l`<p class="skip-preview" role="status">${eo(a,u,n,s)}</p>`}
      ${this._skipError?l`<p class="error" role="alert">${this._skipError}</p>`:c}
      <div class="actions">
        ${d>0?l`<button type="button" class="btn" ?disabled=${this._busy} @click=${()=>void this._cancelSkip(e,!0)}>Cancel skip</button>`:c}
        <span class="spacer"></span>
        <button type="button" class="btn" ?disabled=${this._busy||h!==null||p} @click=${()=>void this._applySkip(e)}>
          <span class="btn-icon">${_("calendarArrowRight")}</span><span>${b}</span>
        </button>
      </div>
    `}_renderRemoveConfirm(e){return l`
      <div class="form" role="alertdialog" aria-label="Remove this feed?">
        <h3>Remove the ${yt(e.time)} feed?</h3>
        <p class="confirm-text">
          ${qr(e,this.singleHopper,this.food1,this.food2)} will no longer be given at that time. This cannot be undone.
        </p>
        <div class="actions">
          <span class="spacer"></span>
          <button type="button" class="btn" ?disabled=${this._busy} @click=${()=>this._confirmRemove=!1}>Keep</button>
          <button type="button" class="btn danger" ?disabled=${this._busy} @click=${()=>this._remove(e)}>
            ${this._busy?"Removing\u2026":"Remove feed"}
          </button>
        </div>
      </div>
    `}_openEdit(e){this._error=null,this._confirmRemove=!1,this._draft=Od(e,this.singleHopper),this._skipDraft=jd(e,new Date),this._skipError=null,this._target=e.id}_setAmount(e,t){t.stopPropagation(),this._draft=Fd(this._draft,e,t.detail.value,this.singleHopper)}async _run(e,t){this._error=null,this._busy=!0;try{return await t(),!0}catch(n){return this._error=`${e}: ${Ur(n)}`,!1}finally{this._busy=!1}}async _save(){let e=this._target;if(e===null||Ys(this._draft)!==null)return;let t=this.deviceId;if(!t){this._error="Could not save the feed: the feeder was not found";return}let n=this._draft;await this._run("Could not save the feed",()=>e==="new"?this.hass.callService("kibble","schedule_add",Dd(t,n)):this.hass.callService("kibble","schedule_set",{device_id:t,entries:Hd(this.entries,e,n)}))&&(Y("success"),this._closeForm())}async _remove(e){let t=this.deviceId;if(!t){this._error="Could not remove the feed: the feeder was not found";return}await this._run("Could not remove the feed",()=>this.hass.callService("kibble","schedule_remove",{device_id:t,entry_id:e.id}))&&this._closeForm()}async _toggle(e){let t=this.deviceId;if(t){this._error=null,this._toggling=new Set(this._toggling).add(e.id);try{await this.hass.callService("kibble","schedule_set_enabled",{device_id:t,entry_id:e.id,enabled:!e.enabled})}catch(n){this._error=`Could not ${e.enabled?"pause":"turn on"} the feed: ${Ur(n)}`}finally{let n=new Set(this._toggling);n.delete(e.id),this._toggling=n}}}async _runSkip(e,t,n){this._error=null,this._skipError=null,this._busy=!0;try{return await n(),!0}catch(s){let o=`${e}: ${Ur(s)}`;return t?this._skipError=o:this._error=o,!1}finally{this._busy=!1}}async _applySkip(e){let t=this.deviceId;if(!t){this._skipError="Could not skip: the feeder was not found";return}let n=this._skipDraft;await this._runSkip("Could not skip",!0,()=>this.hass.callService("kibble","schedule_skip",Wd(t,e.id,n)))&&(Y("success"),this._closeForm())}async _cancelSkip(e,t){let n=this.deviceId;if(!n){this._error="Could not cancel the skip: the feeder was not found";return}await this._runSkip("Could not cancel the skip",t,()=>this.hass.callService("kibble","schedule_skip",Kd(n,e.id)))&&(Y("success"),t&&this._closeForm())}static{this.styles=x`
    :host {
      display: block;
    }
    .entries {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
    }
    .entries li {
      border-top: 1px solid var(--divider-color);
    }
    .entries li:first-child {
      border-top: none;
    }
    .empty {
      margin: 0 0 8px;
      color: var(--secondary-text-color);
      font-size: var(--kibble-schedule-size, 14px);
    }
    .error {
      margin: 0 0 8px;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: var(--kibble-schedule-size, 14px);
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .row.paused .time,
    .row.paused .amount-value {
      color: var(--secondary-text-color);
    }
    .row-main {
      flex: 1;
      min-width: 0;
      display: grid;
      grid-template-columns: 4.6em 1fr 1fr;
      align-items: center;
      gap: 8px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 6px 0;
      background: none;
      border: none;
      font: inherit;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }
    .row-main.single {
      grid-template-columns: 4.6em 1fr;
    }
    .time {
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .amount {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .amount-name {
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .amount-value {
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .amount.zero .amount-value {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .switch {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 0 0 0 4px;
      background: none;
      border: none;
      font: inherit;
      font-size: 12px;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .switch-word {
      min-width: 3.6em;
      text-align: left;
    }
    .track {
      position: relative;
      width: 40px;
      height: 24px;
      border-radius: 12px;
      background: var(--divider-color);
      transition: background 0.15s ease;
    }
    .thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      transition: transform 0.15s ease;
    }
    .switch.on .track {
      background: var(--kibble-feed, #43a96a);
    }
    .switch.on .thumb {
      transform: translateX(16px);
    }
    button:disabled {
      cursor: default;
      opacity: 0.5;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--kibble-amber-dark, #de8a3a);
      outline-offset: 2px;
    }
    .add {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
      min-height: var(--kibble-touch-target, 48px);
      padding: 0 12px 0 0;
      background: none;
      border: none;
      font: inherit;
      font-size: var(--kibble-schedule-size, 14px);
      font-weight: 600;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .add-icon {
      display: flex;
      font-size: 20px;
    }
    .form-slot {
      border-top: 1px solid var(--divider-color);
      padding-top: 8px;
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 8px 0;
      padding: 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
    .field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .field-label {
      min-width: 0;
      font-size: var(--kibble-schedule-size, 14px);
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    input[type="time"],
    input[type="date"] {
      min-height: 44px;
      box-sizing: border-box;
      padding: 0 12px;
      border: 2px solid var(--divider-color);
      border-radius: 8px;
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      font: inherit;
      font-size: 16px;
      font-variant-numeric: tabular-nums;
    }
    kibble-stepper {
      flex: none;
    }
    .hint {
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .confirm-text {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .spacer {
      flex: 1;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 16px;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .btn.primary {
      border-color: transparent;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .btn.danger {
      border-color: transparent;
      background: var(--error-color, #db4437);
      color: #fff;
    }
    .btn.danger-text {
      border-color: transparent;
      padding: 0 8px;
      color: var(--error-color, #db4437);
    }
    .btn-icon {
      display: flex;
      font-size: 18px;
    }
    .skip-line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 0 4px;
    }
    .skip-line-icon {
      flex: none;
      display: flex;
      font-size: 18px;
      color: var(--kibble-amber-dark, #de8a3a);
    }
    .skip-line-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      font-size: 13px;
    }
    .skip-line-title {
      font-weight: 600;
    }
    .skip-line-detail {
      color: var(--secondary-text-color);
    }
    .link-btn {
      flex: none;
      min-height: 44px;
      padding: 0 8px;
      background: none;
      border: none;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      text-decoration: underline;
      text-underline-offset: 3px;
      cursor: pointer;
    }
    .skip {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
    .skip-intro {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
      color: var(--secondary-text-color);
    }
    .skip-preview {
      margin: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .skip-active {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--kibble-amber-dark, #de8a3a) 14%, transparent);
    }
    .skip-active-icon {
      flex: none;
      display: flex;
      font-size: 22px;
      color: var(--kibble-amber-dark, #de8a3a);
    }
    .skip-active-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      font-size: var(--kibble-schedule-size, 14px);
    }
    .skip-active-text span {
      color: var(--secondary-text-color);
    }
    .segmented {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
      padding: 4px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .seg {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .seg input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .seg.on {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .seg:has(input:focus-visible) {
      outline: 2px solid var(--kibble-amber-dark, #de8a3a);
      outline-offset: 2px;
    }
    .seg:has(input:disabled) {
      opacity: 0.5;
      cursor: default;
    }
    @media (prefers-reduced-motion: reduce) {
      .track,
      .seg,
      .thumb {
        transition: none;
      }
    }
  `}};customElements.define("kibble-schedule-editor",bo);var go=class extends y{constructor(){super();this._expanded=!1;this.entries=[],this.deviceName="Kibble",this.singleHopper=!1,this.food1=null,this.food2=null}static{this.properties={hass:{attribute:!1},entries:{attribute:!1},deviceName:{type:String},singleHopper:{type:Boolean},deviceId:{type:String},food1:{type:String},food2:{type:String}}}render(){let e=new Date,t=Ld(this.entries,e);return l`
      <button type="button" class="row" @click=${this._toggle} aria-expanded=${this._expanded}>
        <span>${t}</span>
        <span class="chevron ${this._expanded?"open":""}">${_("chevronDown")}</span>
      </button>
      ${this._expanded?l`<div class="expanded">
            <kibble-schedule-editor
              .hass=${this.hass}
              .entries=${this.entries}
              .singleHopper=${this.singleHopper}
              .deviceId=${this.deviceId}
              .food1=${this.food1}
              .food2=${this.food2}
            ></kibble-schedule-editor>
          </div>`:c}
    `}_toggle(){this._expanded=!this._expanded,this.requestUpdate()}static{this.styles=x`
    :host {
      display: block;
    }
    .row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: none;
      border: none;
      padding: 10px 4px;
      min-height: var(--kibble-touch-target, 48px);
      font: inherit;
      font-size: var(--kibble-schedule-size, 14px);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .chevron {
      display: flex;
      color: var(--secondary-text-color);
      transition: transform 0.15s ease;
    }
    .chevron.open {
      transform: rotate(180deg);
    }
    .expanded {
      padding: 0 4px 8px;
    }
  `}};customElements.define("kibble-schedule-summary",go);var Qm="calibration_busy";function _o(i){return`${i} portion${i===1?"":"s"}`}function gn(i){return String(Math.round(i*100))}var vo=class extends y{constructor(){super();this._closeButtonRef=A();this._keydownHandler=e=>{e.key==="Escape"&&this.open&&this._close()};this._loadCalibration=()=>{let e=this.hass?.callWS,t=this.entryId;if(!e||!t){this._loadError="Not connected.";return}this._loading=!0,this._loadError=null,e({type:"kibble/calibration",entry_id:t}).then(n=>{this._calibration=n,this._loading=!1},n=>{this._loadError=G(n),this._loading=!1})};this._confirmEmpty=()=>{if(this._hopper===null)return;let e=this._hopper,t=this._note.trim();this._runAction({action:"begin",hopper:e,...t?{note:t}:{}},this._confirmEmpty,()=>{this._runAction({action:"point",hopper:e,portions:0},this._confirmEmpty,n=>{this._calibration=n,this._regression=null,this._step=De(this._step,"empty-confirmed")})})};this._capturePoint=()=>{if(this._hopper===null)return;let e=this._hopper,t=this._hopperData(e)?.points??[],n=(t[t.length-1]?.portions??0)+1;this._runAction({action:"point",hopper:e,portions:n},this._capturePoint,s=>{let o=s.hoppers[e]?.points.find(a=>a.portions===n);this._regression=o?nc(t,o):null,this._calibration=s,this._step=De(this._step,"capture")})};this._confirmMarkFull=()=>{if(this._hopper===null||this._markFullPortions===null)return;let e=this._hopper,t=this._markFullPortions;this._runAction({action:"full",hopper:e,portions:t},this._confirmMarkFull,n=>{this._calibration=n,this._step=this.singleHopper?"done":De(this._step,"full-marked")})};this._acceptInherit=()=>{if(this._hopper===null)return;let e=this._hopper,t=e===0?1:0;this._runAction({action:"inherit",hopper:t,from:e},this._acceptInherit,n=>{this._calibration=n,this._inheritedTo=t,this._step=De(this._step,"inherit-resolved")})};this._runClear=()=>{if(this._hopper===null)return;let e=this._hopper;this._runAction({action:"clear",hopper:e},this._runClear,t=>{this._calibration=t})};this._close=()=>{this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))};this.open=!1,this.singleHopper=!1,this.food1=null,this.food2=null,this.entryId=void 0,this._resetWizard()}static{this.properties={hass:{attribute:!1},entryId:{attribute:!1},open:{type:Boolean,reflect:!0},singleHopper:{type:Boolean},food1:{type:String},food2:{type:String},_step:{state:!0},_hopper:{state:!0},_calibration:{state:!0},_loading:{state:!0},_loadError:{state:!0},_note:{state:!0},_busy:{state:!0},_error:{state:!0},_waitingForBowl:{state:!0},_regression:{state:!0},_markFullPortions:{state:!0},_clearConfirmArmed:{state:!0},_inheritedTo:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),clearTimeout(this._clearConfirmTimer)}updated(e){e.has("open")&&this.open&&(this._resetWizard(),this._closeButtonRef.value?.focus(),this._loadCalibration())}_resetWizard(){this._step="choose-hopper",this._hopper=null,this._calibration=null,this._loading=!1,this._loadError=null,this._note="",this._busy=!1,this._error=null,this._waitingForBowl=!1,this._regression=null,this._markFullPortions=null,this._clearConfirmArmed=!1,this._inheritedTo=null}_hopperData(e){return e===null||!this._calibration?null:this._calibration.hoppers[e]}_runAction(e,t,n){let s=this.hass?.callWS,o=this.entryId;!s||!o||(this._busy=!0,this._error=null,this._waitingForBowl=!1,s({type:"kibble/calibration/action",entry_id:o,...e}).then(a=>{this._busy=!1,n(a),this.dispatchEvent(new CustomEvent("calibration-changed",{bubbles:!0,composed:!0}))},a=>{if(this._busy=!1,a?.code===Qm){this._waitingForBowl=!0;return}this._error={message:G(a),retry:t}}))}_selectHopper(e){this._hopper=e,this._error=null}_beginRequested(){this._note="",this._step=De(this._step,"start")}_reviewFull(){this._markFullPortions=null,this._step=De(this._step,"review-full")}_declineInherit(){this._inheritedTo=null,this._step=De(this._step,"inherit-resolved")}_clearRequested(){if(this._clearConfirmArmed){clearTimeout(this._clearConfirmTimer),this._clearConfirmArmed=!1,this._runClear();return}this._clearConfirmArmed=!0,this._clearConfirmTimer=setTimeout(()=>{this._clearConfirmArmed=!1},3e3)}_restart(){let e=this._hopper===0?1:this._hopper===1?0:null;this._step=De(this._step,"restart"),this._hopper=e,this._note="",this._markFullPortions=null,this._regression=null,this._inheritedTo=null,this._clearConfirmArmed=!1}render(){return this.open?l`
      <div class="backdrop" @click=${this._close} role="dialog" aria-modal="true" aria-label="Calibrate bowl">
        <div class="sheet" @click=${e=>e.stopPropagation()}>
          <header>
            <span>Calibrate bowl</span>
            <button type="button" class="icon-button" ${P(this._closeButtonRef)} @click=${this._close} aria-label="Close">${_("close")}</button>
          </header>
          <div class="body">
            ${!this.hass?.callWS||!this.entryId?l`<p class="hint">Calibration isn't available right now.</p>`:this._renderStep()}
          </div>
        </div>
      </div>
    `:c}_renderStep(){switch(this._step){case"choose-hopper":return this._renderChooseHopper();case"confirm-empty":return this._renderConfirmEmpty();case"collecting":return this._renderCollecting();case"mark-full":return this._renderMarkFull();case"offer-inherit":return this._renderOfferInherit();case"done":return this._renderDone()}}_hopperLabel(e){return this.singleHopper?"Hopper":`Hopper ${e+1}`}_hopperRowLabel(e){let t=this._hopperLabel(e);if(this.singleHopper)return t;let n=(e===0?this.food1:this.food2)?.trim();return n?`${t} \xB7 ${n}`:t}_renderChooseHopper(){if(this._loading)return l`<p class="hint">Loading calibration\u2026</p>`;if(this._loadError)return l`
        <div class="error">
          <span>Couldn't load calibration. ${this._loadError}</span>
          <button type="button" @click=${this._loadCalibration}>Try again</button>
        </div>
      `;let e=this.singleHopper?[0]:[0,1];return l`
      <p class="hint">
        ${this.singleHopper?"Dispensing known portions into an empty bowl builds the curve your fill reading is interpreted against.":"Pick a hopper. Each side keeps its own curve, since the two hoppers can hold different food."}
      </p>
      <div class="hopper-rows">${e.map(t=>this._renderHopperRow(t))}</div>
      ${this._hopper!==null?this._renderHopperActions(this._hopper):c}
    `}_renderHopperRow(e){let t=zi(this._hopperData(e));return l`
      <button type="button" class="hopper-row ${this._hopper===e?"selected":""}" @click=${()=>this._selectHopper(e)}>
        <span class="hopper-row-label">${this._hopperRowLabel(e)}</span>
        <span class="hopper-row-status">${this._statusLine(t)}</span>
        ${t.note?l`<span class="hopper-row-note">${t.note}</span>`:c}
      </button>
    `}_statusLine(e){if(e.kind==="never")return"Never calibrated";let t=e.measuredAt?Vt(new Date(e.measuredAt*1e3),new Date):null,n=e.finished?"":" (unfinished)";return e.kind==="inherited"?`Inherited from Hopper ${e.inheritedFromDisplay}${t?` \xB7 ${t}`:""}${n}`:`Measured${t?` ${t}`:""}${n}`}_renderHopperActions(e){let t=zi(this._hopperData(e)),n=this._hopperLabel(e);return t.kind==="never"?l`<button type="button" class="primary" @click=${()=>this._beginRequested()}>Calibrate ${n}</button>`:l`
      <div class="hopper-actions">
        <button type="button" class="danger ${this._clearConfirmArmed?"confirming":""}" ?disabled=${this._busy} @click=${()=>this._clearRequested()}>
          ${this._clearConfirmArmed?"Tap again to clear":"Clear calibration"}
        </button>
        <button type="button" class="primary" @click=${()=>this._beginRequested()}>Recalibrate ${n}</button>
      </div>
      ${this._renderError()}
    `}_renderConfirmEmpty(){let e=this._hopper;if(e===null)return c;let t=this._hopperLabel(e),n=zi(this._hopperData(e)).kind!=="never";return l`
      <p class="hint">Make sure ${t}'s side of the bowl is completely empty, then start.</p>
      ${n?l`<div class="warning">Starting discards ${t}'s existing calibration.</div>`:c}
      <label class="field">
        <span>What food is this? (optional)</span>
        <input
          type="text"
          .value=${this._note}
          placeholder="e.g. freeze-dried on this side"
          @input=${s=>{this._note=s.target.value}}
        />
      </label>
      ${this._waitingForBowl?this._renderWaitingForBowl():c}
      ${this._renderError()}
      <div class="actions">
        <button type="button" class="primary" ?disabled=${this._busy} @click=${this._confirmEmpty}>${this._busy?"Starting\u2026":"Bowl is empty, start"}</button>
      </div>
    `}_renderCollecting(){let e=this._hopper;if(e===null)return c;let t=this._hopperData(e)?.points??[];return l`
      <p class="hint">Dispense one portion into ${this._hopperLabel(e)}'s side yourself, then capture the reading.</p>
      ${this._renderCurve(t)}
      ${this._regression?l`<div class="warning">
            This step's score (${gn(this._regression.newScore)}) is lower than the previous step's (${gn(this._regression.previousScore)}). A
            curve that dips can't be interpolated. Recapture this step before continuing.
          </div>`:c}
      ${this._waitingForBowl?this._renderWaitingForBowl():c}
      ${this._renderError()}
      <div class="actions">
        <button type="button" ?disabled=${this._busy||!rc(t)} @click=${()=>this._reviewFull()}>This is full</button>
        <button type="button" class="primary" ?disabled=${this._busy} @click=${this._capturePoint}>${this._busy?"Capturing\u2026":"Capture reading"}</button>
      </div>
    `}_renderCurve(e){return e.length===0?c:l`
      <ul class="curve">
        ${e.map((t,n)=>{let s=n>0?e[n-1]:null,o=s!==null&&t.score<s.score;return l`
            <li class="curve-row ${o?"dropped":""}">
              <span>${_o(t.portions)}</span>
              <span class="score">${gn(t.score)}</span>
            </li>
          `})}
      </ul>
    `}_renderMarkFull(){let e=this._hopper;if(e===null)return c;let t=(this._hopperData(e)?.points??[]).filter(n=>n.portions>0);return l`
      <p class="hint">Which step looked full?</p>
      <ul class="curve selectable">
        ${t.map(n=>l`
            <li>
              <button type="button" class="curve-choice ${this._markFullPortions===n.portions?"selected":""}" @click=${()=>this._markFullPortions=n.portions}>
                <span>${_o(n.portions)}</span>
                <span class="score">${gn(n.score)}</span>
              </button>
            </li>
          `)}
      </ul>
      ${this._renderError()}
      <div class="actions">
        <button type="button" class="primary" ?disabled=${this._busy||this._markFullPortions===null} @click=${this._confirmMarkFull}>
          ${this._busy?"Saving\u2026":this._markFullPortions===null?"Mark full":`Mark full at ${_o(this._markFullPortions)}`}
        </button>
      </div>
    `}_renderOfferInherit(){let e=this._hopper;if(e===null)return c;let t=e===0?1:0,n=zi(this._hopperData(t)).kind!=="never";return l`
      <p class="hint">${this._hopperLabel(e)} is calibrated.</p>
      <p class="hint">
        Copy this curve to ${this._hopperLabel(t)}? Only do this if it's the same food in both hoppers. This is a shortcut for
        "same food," not a second measurement.${n?l` This replaces ${this._hopperLabel(t)}'s existing calibration.`:c}
      </p>
      ${this._renderError()}
      <div class="actions">
        <button type="button" ?disabled=${this._busy} @click=${()=>this._declineInherit()}>Not now</button>
        <button type="button" class="primary" ?disabled=${this._busy} @click=${this._acceptInherit}>${this._busy?"Copying\u2026":`Copy to ${this._hopperLabel(t)}`}</button>
      </div>
    `}_renderDone(){let e=this._hopper;return e===null?c:l`
      <p class="hint">${this._hopperLabel(e)} is calibrated.${this._inheritedTo!==null?l` Copied to ${this._hopperLabel(this._inheritedTo)} too.`:c}</p>
      <div class="actions">
        ${this.singleHopper?c:l`<button type="button" @click=${()=>this._restart()}>Calibrate the other hopper</button>`}
        <button type="button" class="primary" @click=${this._close}>Done</button>
      </div>
    `}_renderWaitingForBowl(){let e=this._step==="collecting"?this._capturePoint:this._confirmEmpty;return l`
      <div class="warning">
        <span>No clear bowl reading right now. Something may be in the way, or the feeder hasn't reported one yet. Try again in a moment.</span>
        <button
          type="button"
          @click=${()=>{this._waitingForBowl=!1,e()}}
        >
          Try again
        </button>
      </div>
    `}_renderError(){let e=this._error;return e?l`
      <div class="error">
        <span>${e.message}</span>
        <button
          type="button"
          @click=${()=>{this._error=null,e.retry()}}
        >
          Try again
        </button>
      </div>
    `:c}static{this.styles=x`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      box-sizing: border-box;
    }
    @media (min-width: 480px) {
      .backdrop {
        align-items: center;
        padding: 24px;
      }
    }
    .sheet {
      width: 100%;
      max-width: 420px;
      max-height: 92vh;
      overflow-y: auto;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      border-radius: 16px 16px 0 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    }
    @media (min-width: 480px) {
      .sheet {
        border-radius: 16px;
      }
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 16px;
      font-weight: 600;
      position: sticky;
      top: 0;
      background: inherit;
    }
    .icon-button {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 44px;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }
    .body {
      padding: 4px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .field input {
      min-height: 44px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      padding: 0 12px;
      box-sizing: border-box;
    }
    .hopper-rows {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .hopper-row {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      width: 100%;
      min-height: 48px;
      padding: 10px 14px;
      border-radius: 10px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
    }
    .hopper-row.selected {
      border-color: var(--primary-color, #03a9f4);
    }
    .hopper-row-label {
      font-weight: 600;
    }
    .hopper-row-status,
    .hopper-row-note {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .hopper-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .curve {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 220px;
      overflow-y: auto;
    }
    .curve-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 10px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
    }
    .curve-row.dropped {
      background: color-mix(in srgb, var(--kibble-amber-dark, #de8a3a) 16%, transparent);
      color: var(--kibble-amber-dark, #de8a3a);
      font-weight: 600;
    }
    .curve .score {
      font-weight: 600;
    }
    .curve.selectable {
      gap: 6px;
    }
    .curve-choice {
      display: flex;
      justify-content: space-between;
      width: 100%;
      min-height: 44px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      box-sizing: border-box;
    }
    .curve-choice.selected {
      border-color: var(--primary-color, #03a9f4);
    }
    .actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    button {
      min-height: 44px;
      border-radius: 8px;
      border: none;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      padding: 0 16px;
    }
    .actions button:not(.primary):not(.danger) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
    }
    .primary {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      color: var(--primary-color, #03a9f4);
    }
    .danger {
      background: none;
      border: 2px solid var(--error-color, #db4437);
      color: var(--error-color, #db4437);
    }
    .danger.confirming {
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .warning,
    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: 13px;
    }
    .warning {
      background: color-mix(in srgb, var(--kibble-amber-dark, #de8a3a) 12%, transparent);
      color: var(--kibble-amber-dark, #de8a3a);
    }
    .error {
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
    }
    .warning button,
    .error button {
      flex: 0 0 auto;
      min-height: 32px;
      border: 1px solid currentColor;
      background: none;
      color: inherit;
      border-radius: 8px;
      padding: 4px 10px;
      font-size: 12px;
    }
  `}};customElements.define("kibble-calibration-dialog",vo);function Ct(i){return Math.min(1,Math.max(0,i))}function Be(i,r,e){return e.width<=0||e.height<=0?{x:0,y:0}:{x:Ct((i-e.left)/e.width),y:Ct((r-e.top)/e.height)}}function Ui(i,r){return[Math.min(i.x,r.x),Math.min(i.y,r.y),Math.max(i.x,r.x),Math.max(i.y,r.y)]}function et(i){return Math.max(0,i[2]-i[0])}function ei(i){return Math.max(0,i[3]-i[1])}function Lc(i,r=.01){return et(i)>=r&&ei(i)>=r}function _n(i){if(!Array.isArray(i)||i.length!==4)return null;let r=i.map(Number);if(r.some(t=>!Number.isFinite(t)))return null;let e=[r[0],r[1],r[2],r[3]];return e.some(t=>t<0||t>1)||et(e)<=0||ei(e)<=0?null:e}function yo(i){return Array.isArray(i)?i.flatMap(r=>{let e=_n(r);return e?[e]:[]}):[]}var Mc=["nw","n","ne","e","se","s","sw","w"];function vn(i,r){let[e,t,n,s]=i,o=(e+n)/2,a=(t+s)/2;switch(r){case"nw":return{x:e,y:t};case"n":return{x:o,y:t};case"ne":return{x:n,y:t};case"e":return{x:n,y:a};case"se":return{x:n,y:s};case"s":return{x:o,y:s};case"sw":return{x:e,y:s};case"w":return{x:e,y:a}}}var xo=.02;function wo(i,r,e,t=xo){let[n,s,o,a]=i,d=Ct(e.x),u=Ct(e.y);return(r==="nw"||r==="w"||r==="sw")&&(n=Math.min(d,o-t)),(r==="ne"||r==="e"||r==="se")&&(o=Math.max(d,n+t)),(r==="nw"||r==="n"||r==="ne")&&(s=Math.min(u,a-t)),(r==="sw"||r==="s"||r==="se")&&(a=Math.max(u,s+t)),[n,s,o,a]}function Vi(i,r,e){let t=et(i),n=ei(i),s=Math.min(Math.max(i[0]+r,0),Math.max(0,1-t)),o=Math.min(Math.max(i[1]+e,0),Math.max(0,1-n));return[s,o,s+t,o+n]}var tt=[1/3,2/3,2/3,1];function yn(i){return String(Math.round(i*1e4)/100)+"%"}function wn(i){return{left:yn(i[0]),top:yn(i[1]),width:yn(i[2]-i[0]),height:yn(i[3]-i[1])}}function ti(i,r){let e=r[2]-r[0],t=r[3]-r[1];if(e<=0||t<=0||i[2]<=i[0]||i[3]<=i[1])return null;let n=Math.max(i[0],r[0]),s=Math.max(i[1],r[1]),o=Math.min(i[2],r[2]),a=Math.min(i[3],r[3]);return o<=n||a<=s?null:[(n-r[0])/e,(s-r[1])/t,(o-r[0])/e,(a-r[1])/t]}function xn(i,r,e){return Math.min(e,Math.max(r,i))}function Ym(i,r,e){return i.left<r.left+r.width+e&&i.left+i.width+e>r.left&&i.top<r.top+r.height+e&&i.top+i.height+e>r.top}function Rc(i,r,e,t=4,n=0){let s=Math.max(0,n),o=[...i].sort((d,u)=>d.box[0]+d.box[2]-(u.box[0]+u.box[2])),a=[];for(let d of o){let u=d.height??22,h=Math.max(0,r-d.width),p=Math.max(0,e-u),f=d.box[0]*r,m=d.box[1]*e,b=m-u-t<s,v=xn(f,0,h),g=Math.max(m+t,s),k=xn(b?g:m-u-t,0,p),I=new Set([v,0,h]);for(let w of a)I.add(xn(w.left+w.width+t,0,h)),I.add(xn(w.left-d.width-t,0,h));let T=[...I].sort((w,E)=>Math.abs(w-v)-Math.abs(E-v)),M=[k],N=u+t;for(let w=N;w<=e;w+=N){let E=k+w,O=k-w;E<=p&&M.push(E),O>=(b?g:s)&&M.push(O)}let Q;for(let w of M){for(let E of T){let O={key:d.key,left:E,top:w,flipped:b,width:d.width,height:u};if(!a.some(B=>Ym(O,B,t))){Q=O;break}}if(Q)break}a.push(Q??{key:d.key,left:v,top:k,flipped:b,width:d.width,height:u})}return a.map(({key:d,left:u,top:h,flipped:p})=>({key:d,left:u,top:h,flipped:p}))}var Zm=1e3,kn=.01,Xm=50,Jm={nw:"nwse-resize",n:"ns-resize",ne:"nesw-resize",e:"ew-resize",se:"nwse-resize",s:"ns-resize",sw:"nesw-resize",w:"ew-resize"},ko=class extends y{constructor(){super();this._imageRef=A();this._cancelRef=A();this._imageUrl=null;this._imagePath=null;this._objectUrl=null;this._masks=[];this._bowl=tt;this._baseline=null;this._selected=null;this._hidden=new Set;this._undoStack=[];this._drawStart=null;this._drawing=null;this._pointerId=null;this._edit=null;this._showDetections=!1;this._visionFrame=null;this._visionTimer=void 0;this._confirmDiscard=!1;this._loading=!1;this._saving=!1;this._error=null;this._loadGeneration=0;this._onImageLoad=()=>{this.requestUpdate()};this._pollVision=()=>{let e=this.hass?.callWS,t=this.entryId;!e||!t||e({type:"kibble/vision/last",entry_id:t}).then(n=>{this._visionFrame=n.frame,this.requestUpdate()},()=>{})};this._toggleDetections=()=>{this._showDetections=!this._showDetections,this._showDetections?(this._pollVision(),this._visionTimer=setInterval(this._pollVision,Zm)):this._stopVisionPolling(),this.requestUpdate()};this._onStagePointerDown=e=>{if(this._saving||e.button!==0)return;let t=this._imageRef.value;if(!t)return;let n=Be(e.clientX,e.clientY,t.getBoundingClientRect());this._selected=null,this._drawStart=n,this._drawing=[n.x,n.y,n.x,n.y],this._pointerId=e.pointerId,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault(),this.requestUpdate()};this._onStageMove=e=>{if(this._pointerId!==e.pointerId||!this._drawStart)return;let t=this._imageRef.value;if(!t)return;let n=Be(e.clientX,e.clientY,t.getBoundingClientRect());this._drawing=Ui(this._drawStart,n),this.requestUpdate()};this._onStageUp=e=>{if(this._pointerId!==e.pointerId||!this._drawStart)return;let t=this._imageRef.value;if(t){let n=Be(e.clientX,e.clientY,t.getBoundingClientRect()),s=Ui(this._drawStart,n);Lc(s)&&(this._pushUndo(),this._masks=[...this._masks,s],this._selected={kind:"mask",index:this._masks.length-1})}this._finishStageDraw(e)};this._onStageCancel=e=>{this._pointerId===e.pointerId&&this._finishStageDraw(e)};this._beginMove=(e,t)=>{if(this._saving||e.button!==0)return;e.stopPropagation();let n=this._imageRef.value;if(!n)return;this._pushUndo(),this._selected=t;let s=Be(e.clientX,e.clientY,n.getBoundingClientRect());this._edit={pointerId:e.pointerId,target:t,handle:null,start:s,original:this._areaFor(t)},e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault(),this.requestUpdate()};this._beginResize=(e,t,n)=>{if(this._saving||e.button!==0)return;e.stopPropagation();let s=this._imageRef.value;if(!s)return;this._pushUndo(),this._selected=t;let o=Be(e.clientX,e.clientY,s.getBoundingClientRect());this._edit={pointerId:e.pointerId,target:t,handle:n,start:o,original:this._areaFor(t)},e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault(),this.requestUpdate()};this._onEditMove=e=>{let t=this._edit;if(!t||t.pointerId!==e.pointerId)return;let n=this._imageRef.value;if(!n)return;let s=Be(e.clientX,e.clientY,n.getBoundingClientRect()),o=t.handle?wo(t.original,t.handle,s):Vi(t.original,s.x-t.start.x,s.y-t.start.y);this._setAreaFor(t.target,o),this.requestUpdate()};this._onEditEnd=e=>{let t=this._edit;if(!t||t.pointerId!==e.pointerId)return;let n=e.currentTarget;n.hasPointerCapture(e.pointerId)&&n.releasePointerCapture(e.pointerId),this._edit=null,this.requestUpdate()};this._selectTarget=e=>{this._selected=e,this.requestUpdate()};this._toggleVisibility=e=>{let t=new Set(this._hidden);t.has(e)?t.delete(e):(t.add(e),this._selected?.kind==="mask"&&this._selected.index===e&&(this._selected=null)),this._hidden=t,this.requestUpdate()};this._deleteMask=e=>{this._pushUndo(),this._masks=this._masks.filter((t,n)=>n!==e),this._hidden=new Set([...this._hidden].filter(t=>t!==e).map(t=>t>e?t-1:t)),this._selected?.kind==="mask"&&(this._selected.index===e?this._selected=null:this._selected.index>e&&(this._selected={kind:"mask",index:this._selected.index-1})),this.requestUpdate()};this._resetBowl=()=>{this._pushUndo(),this._bowl=tt,this.requestUpdate()};this._undo=()=>{let e=this._undoStack.pop();e&&(this._masks=e.masks,this._bowl=e.bowl,this._selected=null,this.requestUpdate())};this._onKeydown=e=>{if(e.key==="Escape"&&!this._saving){e.preventDefault(),this._requestClose();return}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"&&!this._saving){e.preventDefault(),this._undo();return}if(!this._selected||this._saving)return;let n={ArrowLeft:{x:-kn,y:0},ArrowRight:{x:kn,y:0},ArrowUp:{x:0,y:-kn},ArrowDown:{x:0,y:kn}}[e.key];if(n){e.preventDefault(),this._pushUndo();let s=this._areaFor(this._selected),o=e.shiftKey?wo(s,"se",{x:s[2]+n.x,y:s[3]+n.y}):Vi(s,n.x,n.y);this._setAreaFor(this._selected,o),this.requestUpdate();return}(e.key==="Delete"||e.key==="Backspace")&&this._selected.kind==="mask"&&(e.preventDefault(),this._deleteMask(this._selected.index))};this._requestClose=()=>{if(!this._saving){if(this._isDirty()&&!this._confirmDiscard){this._confirmDiscard=!0,this.requestUpdate();return}this._confirmDiscard=!1,this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))}};this._keepEditing=()=>{this._confirmDiscard=!1,this.requestUpdate()};this.open=!1}static{this.properties={hass:{attribute:!1},cameraEntity:{attribute:!1},entryId:{attribute:!1},open:{type:Boolean,reflect:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._revokeObjectUrl(),this._stopVisionPolling()}updated(e){e.has("open")&&this.open&&(this._cancelRef.value?.focus(),this._loadEditor()),e.has("open")&&!this.open&&(this._drawStart=null,this._drawing=null,this._pointerId=null,this._edit=null,this._selected=null,this._confirmDiscard=!1,this._showDetections=!1,this._stopVisionPolling())}render(){if(!this.open)return c;let e=!this._loading&&!this._saving&&!!this.entryId;return l`
      <div class="backdrop" @click=${this._requestClose}>
        <section
          class="panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detection-areas-title"
          @click=${t=>t.stopPropagation()}
          @keydown=${this._onKeydown}
        >
          <header class="header">
            <h2 id="detection-areas-title">Detection areas</h2>
            <button type="button" class="icon-button" aria-label="Close" @click=${this._requestClose}>${_("close")}</button>
          </header>

          <div class="body">
            <div class="toolbar" role="group" aria-label="Editor tools">
              <button
                type="button"
                class="toggle-pill ${this._showDetections?"active":""}"
                aria-pressed=${this._showDetections}
                @click=${this._toggleDetections}
              >
                <span class="swatch detections"></span>Show detections
              </button>
              <button
                type="button"
                class="quiet-button"
                ?disabled=${!this._undoStack.length||this._saving}
                @click=${this._undo}
              >
                ${_("undo")}Undo
              </button>
            </div>

            <div class="stage-wrap">
              ${this._imageUrl?this._renderStage():l`<div class="empty-stage">${this._loading?"Loading camera still\u2026":"Camera still unavailable"}</div>`}
            </div>

            ${this._error?l`<p class="error" role="alert">${this._error}</p>`:c}

            <div class="lists">
              <section class="mask-section">
                <h3>Ignore masks</h3>
                ${this._masks.length?l`<ul class="mask-list">${this._masks.map((t,n)=>this._renderMaskRow(t,n))}</ul>`:c}
              </section>
              <section class="mask-section">
                <h3>Bowl zone</h3>
                ${this._renderBowlRow()}
              </section>
            </div>
          </div>

          <footer class="footer">${this._confirmDiscard?this._renderDiscardConfirm():this._renderFooterActions(e)}</footer>
        </section>
      </div>
    `}_renderFooterActions(e){return l`
      <button type="button" class="cancel" ${P(this._cancelRef)} ?disabled=${this._saving} @click=${this._requestClose}>Cancel</button>
      <button type="button" class="save" ?disabled=${!e} @click=${this._save}>${this._saving?"Saving\u2026":"Save"}</button>
    `}_renderDiscardConfirm(){return l`
      <p class="discard-prompt" role="alert">Discard unsaved changes?</p>
      <button type="button" class="quiet-button" @click=${this._keepEditing}>Keep editing</button>
      <button type="button" class="cancel discard" @click=${this._requestClose}>Discard</button>
    `}_renderStage(){let e=this._selected?this._areaFor(this._selected):null,t=this._stageAspectRatio(),n=`aspect-ratio:${t};width:min(100%, calc(min(60vh, 640px) * ${t}));`;return l`
      <div
        class="stage"
        style=${n}
        @pointerdown=${this._onStagePointerDown}
        @pointermove=${this._onStageMove}
        @pointerup=${this._onStageUp}
        @pointercancel=${this._onStageCancel}
      >
        <img ${P(this._imageRef)} src=${this._imageUrl} alt="Feeder camera still" @load=${this._onImageLoad} />
        ${this._showDetections?this._renderDetections():c}
        ${this._masks.length===0?l`<p class="stage-hint" aria-hidden="true">Drag to mask an area</p>`:c}
        ${this._renderShape(this._bowl,{kind:"bowl"},this._selected?.kind==="bowl","bowl","Bowl zone")}
        ${this._masks.map((s,o)=>{if(this._hidden.has(o))return c;let a=this._selected?.kind==="mask"&&this._selected.index===o;return this._renderShape(s,{kind:"mask",index:o},a,"mask",`Mask ${o+1}`)})}
        ${this._drawing?this._renderDrawingPreview(this._drawing):c}
        ${this._selected&&e?Mc.map(s=>this._renderHandle(e,this._selected,s)):c}
      </div>
    `}_renderDetections(){return(this._visionFrame?.detections??[]).map(t=>{let n=wn([t.x1,t.y1,t.x2,t.y2]),s=`left:${n.left};top:${n.top};width:${n.width};height:${n.height};`;return l`<div class="detection ${t.admitted?"":"quiet"}" style=${s}></div>`})}_renderShape(e,t,n,s,o){let a=`left:${e[0]*100}%;top:${e[1]*100}%;width:${et(e)*100}%;height:${ei(e)*100}%;`;return l`
      <div class="shape ${s} ${n?"selected":""}" style=${a}>
        <button
          type="button"
          class="shape-body"
          aria-label="${o}${n?", selected":""}"
          @pointerdown=${d=>this._beginMove(d,t)}
          @pointermove=${this._onEditMove}
          @pointerup=${this._onEditEnd}
          @pointercancel=${this._onEditEnd}
          @click=${()=>this._selectTarget(t)}
          @contextmenu=${d=>this._onShapeContextMenu(d,t)}
        >
          <span class="shape-tag">${o}</span>
        </button>
      </div>
    `}_renderHandle(e,t,n){let s=vn(e,n),o=`left:${s.x*100}%;top:${s.y*100}%;cursor:${Jm[n]};`;return l`
      <div
        class="handle"
        style=${o}
        aria-hidden="true"
        @pointerdown=${a=>this._beginResize(a,t,n)}
        @pointermove=${this._onEditMove}
        @pointerup=${this._onEditEnd}
        @pointercancel=${this._onEditEnd}
      >
        <span class="handle-dot"></span>
      </div>
    `}_renderDrawingPreview(e){let t=`left:${e[0]*100}%;top:${e[1]*100}%;width:${et(e)*100}%;height:${ei(e)*100}%;`;return l`<div class="shape mask drawing" style=${t}><div class="shape-body"></div></div>`}_renderMaskRow(e,t){let n=this._selected?.kind==="mask"&&this._selected.index===t,s=this._hidden.has(t);return l`
      <li class="mask-row ${n?"selected":""}">
        <button type="button" class="mask-row-label" @click=${()=>this._selectTarget({kind:"mask",index:t})}>
          <span class="swatch exclude"></span>Mask ${t+1}
        </button>
        <button
          type="button"
          class="icon-button"
          aria-label="${s?"Show":"Hide"} mask ${t+1}"
          @click=${()=>this._toggleVisibility(t)}
        >
          ${_(s?"eyeOff":"eye")}
        </button>
        <button type="button" class="icon-button" aria-label="Delete mask ${t+1}" @click=${()=>this._deleteMask(t)}>
          ${_("deleteOutline")}
        </button>
      </li>
    `}_renderBowlRow(){let e=this._selected?.kind==="bowl";return l`
      <div class="mask-row bowl-row ${e?"selected":""}">
        <button type="button" class="mask-row-label" @click=${()=>this._selectTarget({kind:"bowl"})}>
          <span class="swatch bowl"></span>Bowl zone
        </button>
        <button type="button" class="quiet-button" @click=${this._resetBowl}>Reset</button>
      </div>
    `}async _loadEditor(){let e=++this._loadGeneration;this._error=null,this._selected=null,this._drawing=null,this._undoStack=[],this._hidden=new Set,this._confirmDiscard=!1,this._loading=!0,this.requestUpdate(),await Promise.all([this._loadAreas(),this._loadImage()]),e===this._loadGeneration&&(this._loading=!1,this.requestUpdate())}async _loadAreas(){let e=this.hass?.callWS;if(!e||!this.entryId){this._masks=[],this._bowl=tt,this._baseline={masks:[],bowl:tt};return}try{let[t,n]=await Promise.all([e({type:"kibble/vision/areas",entry_id:this.entryId}),e({type:"kibble/vision/bowl",entry_id:this.entryId})]);this._masks=yo(t.exclude),this._bowl=_n(n.bowl_roi)??tt}catch(t){this._error=G(t),this._masks=[],this._bowl=tt}this._baseline={masks:this._masks,bowl:this._bowl}}async _loadImage(){let e=this.cameraEntity?this.hass?.states[this.cameraEntity]:void 0,t=typeof e?.attributes.entity_picture=="string"?e.attributes.entity_picture:null;if(!(t===this._imagePath&&this._imageUrl)){if(this._imagePath=t,!t){this._imageUrl||this.requestUpdate();return}if(!this.hass.fetchWithAuth){this._imageUrl=t,this.requestUpdate();return}try{let n=await this.hass.fetchWithAuth(t);if(!n.ok)throw new Error("Camera still could not be loaded.");let s=await n.blob(),o=URL.createObjectURL(s);this._revokeObjectUrl(),this._objectUrl=o,this._imageUrl=o}catch(n){this._imageUrl||(this._error=n instanceof Error?n.message:"Camera still could not be loaded.")}this.requestUpdate()}}_stageAspectRatio(){let e=this._imageRef.value;return e&&e.naturalWidth>0&&e.naturalHeight>0?e.naturalWidth/e.naturalHeight:this._visionFrame?.w&&this._visionFrame?.h?this._visionFrame.w/this._visionFrame.h:16/9}_stopVisionPolling(){this._visionTimer!==void 0&&clearInterval(this._visionTimer),this._visionTimer=void 0}_finishStageDraw(e){let t=e.currentTarget;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),this._pointerId=null,this._drawStart=null,this._drawing=null,this.requestUpdate()}_onShapeContextMenu(e,t){e.preventDefault(),t.kind==="mask"&&this._deleteMask(t.index)}_areaFor(e){return e.kind==="bowl"?this._bowl:this._masks[e.index]}_setAreaFor(e,t){e.kind==="bowl"?this._bowl=t:this._masks=this._masks.map((n,s)=>s===e.index?t:n)}_pushUndo(){this._undoStack.push({masks:this._masks,bowl:this._bowl}),this._undoStack.length>Xm&&this._undoStack.shift()}_isDirty(){if(!this._baseline)return!1;let e=t=>t.map(n=>Math.round(n*1e4)).join(",");return this._masks.length!==this._baseline.masks.length||e(this._bowl)!==e(this._baseline.bowl)?!0:this._masks.some((t,n)=>e(t)!==e(this._baseline.masks[n]))}async _save(){let e=this.hass?.callWS;if(!(!e||!this.entryId)){this._saving=!0,this._error=null,this.requestUpdate();try{try{await e({type:"kibble/vision/areas/set",entry_id:this.entryId,exclude:this._masks})}catch(s){throw new Error(`Could not save masks. ${G(s)}`)}try{await e({type:"kibble/vision/bowl/set",entry_id:this.entryId,bowl_roi:this._bowl})}catch(s){throw new Error(`Masks saved, but the bowl zone failed to save. ${G(s)}`)}let[t,n]=await Promise.all([e({type:"kibble/vision/areas",entry_id:this.entryId}),e({type:"kibble/vision/bowl",entry_id:this.entryId})]);this._masks=yo(t.exclude),this._bowl=_n(n.bowl_roi)??tt,this._baseline={masks:this._masks,bowl:this._bowl},this._undoStack=[],this.dispatchEvent(new CustomEvent("saved",{bubbles:!0,composed:!0}))}catch(t){this._error=t instanceof Error?t.message:"Could not save detection areas."}finally{this._saving=!1,this.requestUpdate()}this._error||this._requestClose()}}_revokeObjectUrl(){this._objectUrl&&URL.revokeObjectURL(this._objectUrl),this._objectUrl=null}static{this.styles=x`
    :host(:not([open])) { display: none; }
    :host {
      position: fixed;
      inset: 0;
      z-index: 120;
      color: var(--primary-text-color);
    }
    .backdrop {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: stretch;
      justify-content: center;
      padding: clamp(12px, 3vw, 32px);
      background: rgba(0, 0, 0, 0.76);
      overflow: auto;
    }
    .panel {
      width: min(980px, 100%);
      min-height: min(720px, 100%);
      margin: auto;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 18%, transparent);
      border-radius: 18px;
      background: var(--ha-card-background, var(--card-background-color));
      box-shadow: 0 18px 70px rgba(0, 0, 0, 0.42);
    }
    .header {
      display: flex;
      gap: 20px;
      justify-content: space-between;
      padding: 22px 26px 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    h2 { margin: 0 0 6px; font-size: 23px; }
    .header p { max-width: 690px; margin: 0; color: var(--secondary-text-color); line-height: 1.45; }
    .icon-button {
      width: 44px;
      height: 44px;
      min-height: 44px;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--primary-text-color);
      font-size: 30px;
      line-height: 1;
      cursor: pointer;
    }
    header .icon-button svg { width: 20px; height: 20px; }
    .mask-list .icon-button svg { width: 18px; height: 18px; }
    .body { display: flex; flex: 1; flex-direction: column; gap: 14px; padding: 20px 26px; }
    .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .toggle-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-weight: 650;
      cursor: pointer;
    }
    .toggle-pill.active {
      color: var(--primary-text-color);
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    }
    .swatch { display: inline-block; width: 11px; height: 11px; border-radius: 3px; flex: 0 0 auto; }
    .swatch.detections { background: var(--primary-color, #03a9f4); border: 1px solid var(--primary-color, #03a9f4); }
    .swatch.exclude { background: rgba(224, 80, 78, 0.5); border: 1px solid #f16a66; }
    .swatch.bowl { background: color-mix(in srgb, var(--primary-color, #03a9f4) 25%, transparent); border: 1px solid var(--primary-color, #03a9f4); }
    /* No flex:1/flex-centering here on purpose: .stage already sizes itself precisely to the
     * snapshot's own aspect ratio and centers itself horizontally (its own margin: 0 auto) --
     * a flex-grow wrap would stretch taller than that exact height on a tall viewport and
     * center the (correctly-sized but now shorter) stage inside itself, showing this wrap's
     * own dark background as letterbox bands around an otherwise edge-to-edge image.
     * Shrink-wrapping keeps the wrap exactly as tall as the image, every time. */
    .stage-wrap { border-radius: 12px; background: #101314; overflow: hidden; }
    .stage { position: relative; max-height: min(60vh, 640px); margin: 0 auto; overflow: hidden; touch-action: none; cursor: crosshair; }
    .stage img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .empty-stage { min-height: 280px; display: grid; place-items: center; color: var(--secondary-text-color); }

    .detection { position: absolute; border: 1.5px dashed rgba(255, 255, 255, 0.85); border-radius: 3px; pointer-events: none; }
    .detection.quiet { border-color: rgba(255, 255, 255, 0.4); border-style: dotted; }

    .shape { position: absolute; min-width: 0; min-height: 0; }
    .shape-body {
      position: absolute;
      inset: 0;
      padding: 0;
      margin: 0;
      border: 2px solid;
      border-radius: 4px;
      color: #fff;
      font: inherit;
      font-size: 12px;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
      cursor: move;
      overflow: hidden;
      text-align: left;
      touch-action: none;
    }
    .shape-tag { position: absolute; top: 5px; left: 6px; white-space: nowrap; }
    .shape.mask .shape-body {
      border-color: #f16a66;
      background-image: repeating-linear-gradient(45deg, rgba(224, 80, 78, 0.32) 0 6px, rgba(224, 80, 78, 0.12) 6px 12px);
    }
    .shape.bowl .shape-body {
      border-color: var(--primary-color, #03a9f4);
      border-style: dashed;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      cursor: move;
    }
    .shape.drawing { pointer-events: none; }
    .shape.drawing .shape-body { border: 2px dashed #f16a66; background: rgba(224, 80, 78, 0.18); opacity: 0.9; }
    .shape.selected .shape-body { border-width: 3px; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85), 0 0 0 5px rgba(255, 255, 255, 0.18); }
    .shape-body:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

    .handle {
      position: absolute;
      width: 44px;
      height: 44px;
      margin: -22px 0 0 -22px;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
    }
    .handle-dot { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 2px solid #24180a; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4); }

    .error { margin: 0; color: var(--error-color, #ff8a80); }
    .stage-hint {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      margin: 0;
      padding: 4px 10px;
      color: rgba(255, 255, 255, 0.65);
      font-size: 13px;
      pointer-events: none;
    }

    .lists { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .mask-section h3 { margin: 0 0 8px; font-size: 14px; font-weight: 650; color: var(--primary-text-color); }
    .mask-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
    .mask-row, .bowl-row { display: flex; align-items: center; gap: 2px; border-radius: 8px; }
    .mask-row.selected, .bowl-row.selected { background: var(--secondary-background-color, rgba(127, 127, 127, 0.13)); }
    .mask-row-label {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 8px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }

    .quiet-button, .cancel, .save {
      min-height: 44px;
      padding: 0 16px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border-radius: 10px;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .quiet-button svg, .toggle-pill svg { width: 16px; height: 16px; }
    button:disabled { opacity: 0.45; cursor: default; }
    .mask-row-label:focus-visible,
    .icon-button:focus-visible,
    .quiet-button:focus-visible,
    .toggle-pill:focus-visible,
    .save:focus-visible,
    .cancel:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }

    .footer { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 10px; padding: 16px 26px 22px; border-top: 1px solid var(--divider-color); }
    .discard-prompt { flex: 1; min-width: 160px; margin: 0; color: var(--primary-text-color); font-weight: 600; }
    .save { border-color: var(--kibble-amber, #e8ab4f); background: var(--kibble-amber, #e8ab4f); color: var(--kibble-ink-on-amber, #24180a); }
    .cancel.discard { border-color: var(--error-color, #db4437); color: var(--error-color, #db4437); }

    @media (max-width: 640px) {
      .backdrop { padding: 0; }
      .panel { min-height: 100%; border: 0; border-radius: 0; }
      .header, .body, .footer { padding-left: 18px; padding-right: 18px; }
      .lists { grid-template-columns: 1fr; gap: 16px; }
    }
  `}};customElements.define("kibble-detection-areas-dialog",ko);function Co(i){return Number.isNaN(i)?50:Math.min(100,Math.max(0,i))}function Ic(i,r){switch(r){case"ArrowLeft":case"ArrowDown":return Co(i-5);case"ArrowRight":case"ArrowUp":return Co(i+5);case"Home":return 0;case"End":return 100;default:return null}}function Oc(i,r){return r.width<=0?50:Co((i-r.left)/r.width*100)}function Fc(i,r){let e=i||null,t=r||null;return{before:e,after:t,hasPair:e!==null&&t!==null}}var $o=class extends y{constructor(){super();this._frameRef=A();this._beginDrag=e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),this._updateFromPointer(e.clientX)};this._onDrag=e=>{e.buttons!==0&&(e.preventDefault(),this._updateFromPointer(e.clientX))};this._endDrag=e=>{let t=e.currentTarget;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId)};this._onHandleKeydown=e=>{let t=Ic(this._wipePosition,e.key);t!==null&&(e.preventDefault(),this._wipePosition=t)};this.beforeSrc=null,this.afterSrc=null,this.beforeLabel="Before",this.afterLabel="After",this.caption=null,this.aspect=16/9,this._mode="split",this._wipePosition=50}static{this.properties={beforeSrc:{type:String},afterSrc:{type:String},beforeLabel:{type:String},afterLabel:{type:String},caption:{type:String},aspect:{type:Number},_mode:{state:!0},_wipePosition:{state:!0}}}render(){let e=Fc(this.beforeSrc,this.afterSrc);if(!e.before&&!e.after)return c;if(!e.hasPair){let t=e.before??e.after,n=e.before?this.beforeLabel:this.afterLabel;return l`
        <figure class="tile">
          <div class="frame" style="aspect-ratio: ${this.aspect};">
            <img src=${t} alt=${n} loading="lazy" />
            <span class="tag tag-solo">${n}</span>
          </div>
          ${this.caption?l`<figcaption>${this.caption}</figcaption>`:c}
        </figure>
      `}return l`
      <figure class="tile">
        <div class="frame" style="aspect-ratio: ${this.aspect};">
          ${this._mode==="split"?this._renderSplit(e.before,e.after):this._renderWipe(e.before,e.after)}
          <div class="mode-toggle" role="group" aria-label="Compare view">
            <button
              type="button"
              class="mode-btn ${this._mode==="split"?"selected":""}"
              aria-pressed=${this._mode==="split"}
              @click=${()=>this._setMode("split")}
            >
              Split
            </button>
            <button
              type="button"
              class="mode-btn ${this._mode==="wipe"?"selected":""}"
              aria-pressed=${this._mode==="wipe"}
              @click=${()=>this._setMode("wipe")}
            >
              Wipe
            </button>
          </div>
        </div>
        ${this.caption?l`<figcaption>${this.caption}</figcaption>`:c}
      </figure>
    `}_renderSplit(e,t){return l`
      <div class="split">
        <div class="half">
          <img src=${e} alt=${this.beforeLabel} loading="lazy" />
          <span class="tag">${this.beforeLabel}</span>
        </div>
        <div class="divider"></div>
        <div class="half">
          <img src=${t} alt=${this.afterLabel} loading="lazy" />
          <span class="tag">${this.afterLabel}</span>
        </div>
      </div>
    `}_renderWipe(e,t){let n=this._wipePosition;return l`
      <div
        class="wipe"
        ${P(this._frameRef)}
        @pointerdown=${this._beginDrag}
        @pointermove=${this._onDrag}
        @pointerup=${this._endDrag}
        @pointercancel=${this._endDrag}
      >
        <img class="layer" src=${t} alt=${this.afterLabel} loading="lazy" />
        <div class="layer clip" style="clip-path: inset(0 ${100-n}% 0 0);">
          <img src=${e} alt=${this.beforeLabel} loading="lazy" />
        </div>
        <span class="tag tag-before">${this.beforeLabel}</span>
        <span class="tag tag-after">${this.afterLabel}</span>
        <div
          class="handle"
          role="slider"
          tabindex="0"
          aria-label="Reveal before vs after"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${Math.round(n)}
          aria-valuetext=${`${Math.round(n)}% ${this.beforeLabel.toLowerCase()}`}
          style="left: ${n}%;"
          @keydown=${this._onHandleKeydown}
        >
          <span class="grip"></span>
        </div>
      </div>
    `}_setMode(e){this._mode=e}_updateFromPointer(e){let t=this._frameRef.value?.getBoundingClientRect();t&&(this._wipePosition=Oc(e,t))}static{this.styles=x`
    :host {
      display: block;
    }
    .tile {
      margin: 0;
    }
    .frame {
      position: relative;
      width: 100%;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      touch-action: none;
    }
    .frame > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    figcaption {
      margin-top: 6px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .tag {
      position: absolute;
      top: 8px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      pointer-events: none;
    }
    .tag-solo {
      left: 8px;
    }
    /* Split */
    .split {
      display: flex;
      width: 100%;
      height: 100%;
    }
    .half {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      overflow: hidden;
    }
    .half img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .half .tag {
      left: 8px;
    }
    .half:last-child .tag {
      left: auto;
      right: 8px;
    }
    .divider {
      flex: 0 0 auto;
      width: 2px;
      background: rgba(255, 255, 255, 0.85);
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
    }
    /* Wipe */
    .wipe {
      position: absolute;
      inset: 0;
      cursor: ew-resize;
    }
    .wipe .layer {
      position: absolute;
      inset: 0;
    }
    .wipe .layer img,
    .wipe img.layer {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .wipe .clip {
      overflow: hidden;
    }
    .tag-before {
      left: 8px;
    }
    .tag-after {
      right: 8px;
    }
    .handle {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      transform: translateX(-50%);
      background: rgba(255, 255, 255, 0.85);
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
      cursor: ew-resize;
    }
    .handle:focus-visible {
      outline: none;
    }
    .handle:focus-visible .grip {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .grip {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    }
    /* Mode toggle */
    .mode-toggle {
      position: absolute;
      /* Bottom, not top, so it never sits over the "After"/wipe tags, which are always top:
       * 8px regardless of mode (see .tag above) -- top-right previously hid "After" under
       * this control entirely. */
      bottom: 8px;
      right: 8px;
      display: flex;
      gap: 2px;
      padding: 2px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(2px);
    }
    .mode-btn {
      border: none;
      background: none;
      color: #fff;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      cursor: pointer;
      min-height: 28px;
    }
    .mode-btn.selected {
      background: var(--kibble-amber, #f4a452);
      color: var(--kibble-ink-on-amber, #3a2c28);
    }
    .mode-btn:focus-visible {
      outline: 2px solid #fff;
      outline-offset: -2px;
    }
  `}};customElements.define("kibble-before-after",$o);var Dc=3e3;function So(i,r){if(!r)return null;let e=i.states[r];if(!e)return null;let t=Number(e.state);return Number.isNaN(t)?null:{value:t,min:Number(e.attributes.min??1),max:Number(e.attributes.max??20),step:Number(e.attributes.step??1)}}var To=class extends y{constructor(){super();this._cloudConfirmArmed=!1;this._cloudConfirmTimer=void 0;this._stackConfirmArmed=!1;this._stackConfirmTimer=void 0;this.open=!1,this.singleHopper=!1,this.food1=null,this.food2=null,this._calibrationOpen=!1,this._detectionAreasOpen=!1}static{this.properties={hass:{attribute:!1},entities:{attribute:!1},entryId:{attribute:!1},open:{type:Boolean,reflect:!0},singleHopper:{type:Boolean},food1:{type:String},food2:{type:String},_calibrationOpen:{state:!0},_detectionAreasOpen:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._cloudConfirmTimer),clearTimeout(this._stackConfirmTimer)}render(){if(!this.open)return c;let e=this.entities;return l`
      <div class="backdrop" @click=${this._close}></div>
      <div class="panel" role="dialog" aria-modal="true" aria-label="Kibble settings" @keydown=${this._onKeydown}>
        <header>
          <h2>Settings</h2>
          <button type="button" class="icon-button" @click=${this._close} aria-label="Close">${_("close")}</button>
        </header>
        <div class="body">
          ${e.feedButtonHopper1||e.feedButtonHopper2?this._renderHopperSection():c}
          ${e.bowlFill?this._renderCalibrationSection():c}
          ${e.camera?this._renderCameraSection():c}
          ${e.feedAmount?this._renderMoreAmountSection():c}
          ${this._renderToggles()}
          ${e.cloudSwitch?this._renderCloud():c}
          ${e.stackSelect?this._renderStack():c}
          ${e.wifiNetwork?this._renderWifi():c}
          ${e.dishBefore||e.dishAfter?this._renderDishPhotos():c}
          ${e.speaker?this._renderSpeaker():c}
          <button type="button" class="device-link" @click=${this._openDevicePage}>
            Open device page ${_("openInNew")}
          </button>
        </div>
      </div>
      <kibble-calibration-dialog
        .hass=${this.hass}
        .entryId=${this.entryId}
        .singleHopper=${this.singleHopper}
        .food1=${this.food1}
        .food2=${this.food2}
        ?open=${this._calibrationOpen}
        @close-requested=${this._closeCalibration}
      ></kibble-calibration-dialog>
      <kibble-detection-areas-dialog
        .hass=${this.hass}
        .cameraEntity=${e.camera}
        .entryId=${this.entryId}
        ?open=${this._detectionAreasOpen}
        @close-requested=${this._closeDetectionAreas}
      ></kibble-detection-areas-dialog>
    `}_renderCameraSection(){return l`
      <section>
        <h3>Camera</h3>
        <p class="hint">Choose which parts of the camera frame the detector should use.</p>
        <button type="button" class="cloud-toggle" @click=${this._openDetectionAreas}>
          Detection areas
        </button>
      </section>
    `}_renderMoreAmountSection(){let e=So(this.hass,this.entities.feedAmount);return e?l`
      <section>
        <h3>Feed amount</h3>
        ${this._renderStepper(this.entities.feedAmount,e)}
      </section>
    `:c}_renderHopperSection(){let{feedAmountHopper1:e,feedAmountHopper2:t,feedButtonHopper1:n,feedButtonHopper2:s}=this.entities;return l`
      <section>
        <h3>Per-hopper feed</h3>
        <p class="hint">
          Targets one auger's amount byte directly. This feeder's firmware has been observed to
          spin both augers regardless, so expect roughly double into the bowl.
        </p>
        <div class="hoppers">
          ${e?l`
                <div class="hopper">
                  <span class="hopper-label">${this._hopperFeedLabel(1)}</span>
                  ${this._renderStepper(e,So(this.hass,e))}
                  ${n?l`<kibble-hold-button label="Hold to feed" @activate=${()=>this._pressButton(n)}></kibble-hold-button>`:c}
                </div>
              `:c}
          ${t&&!this.singleHopper?l`
                <div class="hopper">
                  <span class="hopper-label">${this._hopperFeedLabel(2)}</span>
                  ${this._renderStepper(t,So(this.hass,t))}
                  ${s?l`<kibble-hold-button label="Hold to feed" @activate=${()=>this._pressButton(s)}></kibble-hold-button>`:c}
                </div>
              `:c}
        </div>
      </section>
    `}_hopperFeedLabel(e){return this.singleHopper?"Hopper":(e===1?this.food1:this.food2)??`Hopper ${e}`}_renderCalibrationSection(){return l`
      <section>
        <h3>Bowl calibration</h3>
        <p class="hint">
          Turns the bowl's raw fill reading into a real percentage by dispensing known portions
          into an empty bowl.${this.singleHopper?c:" Each hopper keeps its own curve."}
        </p>
        <button type="button" class="cloud-toggle" @click=${this._openCalibration}>Calibrate bowl</button>
      </section>
    `}_renderStepper(e,t){return t?l`
      <div class="stepper">
        <button type="button" class="step-btn" ?disabled=${t.value<=t.min} @click=${()=>this._setNumber(e,Math.max(t.min,t.value-t.step))}>
          &minus;
        </button>
        <span class="step-value">${t.value}</span>
        <button type="button" class="step-btn" ?disabled=${t.value>=t.max} @click=${()=>this._setNumber(e,Math.min(t.max,t.value+t.step))}>
          &plus;
        </button>
      </div>
    `:c}_renderToggles(){let t=[{id:this.entities.nightVisionSwitch,icon:"weatherNight",label:"Night vision"},{id:this.entities.timeDisplaySwitch,icon:"clockOutline",label:"Video timestamp"},{id:this.entities.statusLedSwitch,icon:"ledOn",label:"Status LED"},{id:this.entities.microphoneSwitch,icon:"microphone",label:"Microphone"}].filter(n=>n.id!==void 0);return t.length===0?c:l`
      <section>
        <h3>Device</h3>
        ${t.map(n=>this._renderToggleRow(n.id,n.icon,n.label))}
      </section>
    `}_renderToggleRow(e,t,n){let s=this.hass.states[e],o=s?.state==="on",a=!s||s.state==="unavailable";return l`
      <button type="button" class="toggle-row" ?disabled=${a} @click=${()=>this._toggleSwitch(e)}>
        <span class="toggle-icon">${_(t)}</span>
        <span class="toggle-label">${n}</span>
        <span class="toggle-pill ${o?"on":""}"><span class="toggle-knob"></span></span>
      </button>
    `}_renderCloud(){let t=this.hass.states[this.entities.cloudSwitch]?.state==="on",n=this.entities.cloudConnection?this.hass.states[this.entities.cloudConnection]?.state:void 0;return l`
      <section>
        <h3>Petkit cloud</h3>
        <p class="hint">${n?`Connection: ${n}`:"Turns the feeder's cloud link on or off."}</p>
        <button type="button" class="cloud-toggle ${this._cloudConfirmArmed?"confirming":""}" @click=${this._onCloudToggleClick}>
          ${this._cloudConfirmArmed?`Tap again to turn ${t?"off":"on"}`:t?"On, tap to turn off":"Off, tap to turn on"}
        </button>
      </section>
    `}_renderWifi(){let e=this.hass.states[this.entities.wifiNetwork];return l`
      <section>
        <h3>Wi-Fi</h3>
        <p class="hint">${e?e.state:"Unavailable"}</p>
      </section>
    `}_renderDishPhotos(){let e=this.entities.dishBefore?this.hass.states[this.entities.dishBefore]:void 0,t=this.entities.dishAfter?this.hass.states[this.entities.dishAfter]:void 0,n=e&&e.state!=="unavailable",s=t&&t.state!=="unavailable";return!n&&!s?c:l`
      <section>
        <h3>Last feed</h3>
        <kibble-before-after
          .beforeSrc=${n?String(e.attributes.entity_picture??""):null}
          .afterSrc=${s?String(t.attributes.entity_picture??""):null}
          aspect="1.333"
        ></kibble-before-after>
      </section>
    `}_renderSpeaker(){let e=this.hass.states[this.entities.speaker];if(!e)return c;let t=typeof e.attributes.volume_level=="number"?e.attributes.volume_level:.5;return l`
      <section>
        <h3>Speaker</h3>
        <p class="hint">${e.state}</p>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          .value=${String(t)}
          @change=${n=>this.hass.callService("media_player","volume_set",{volume_level:Number(n.target.value)},{entity_id:this.entities.speaker})}
        />
      </section>
    `}_pressButton(e){this.hass.callService("button","press",{},{entity_id:e})}_toggleSwitch(e){this.hass.callService("switch","toggle",{},{entity_id:e})}_setNumber(e,t){this.hass.callService("number","set_value",{value:t},{entity_id:e})}_renderStack(){let e=this.hass.states[this.entities.stackSelect];if(!e||e.state==="unavailable")return c;let t=e.state,n=t==="librefeed"?"vendor":"librefeed",s=o=>o==="librefeed"?"KibbleOS":"Petkit stack";return l`
      <section>
        <h3>Stack</h3>
        <p class="hint">Running ${s(t)}. Switching reboots the feeder; it is back in about a minute.</p>
        <button type="button" class="cloud-toggle ${this._stackConfirmArmed?"confirming":""}" @click=${this._onStackClick}>
          ${this._stackConfirmArmed?`Tap again to boot ${s(n)}`:`Switch to ${s(n)}`}
        </button>
      </section>
    `}_onStackClick(){let t=this.hass.states[this.entities.stackSelect]?.state==="librefeed"?"vendor":"librefeed";if(this._stackConfirmArmed){clearTimeout(this._stackConfirmTimer),this._stackConfirmArmed=!1,this.hass.callService("select","select_option",{entity_id:this.entities.stackSelect,option:t}),this.requestUpdate();return}this._stackConfirmArmed=!0,this.requestUpdate(),this._stackConfirmTimer=setTimeout(()=>{this._stackConfirmArmed=!1,this.requestUpdate()},Dc)}_onCloudToggleClick(){if(this._cloudConfirmArmed){clearTimeout(this._cloudConfirmTimer),this._cloudConfirmArmed=!1,this._toggleSwitch(this.entities.cloudSwitch),this.requestUpdate();return}this._cloudConfirmArmed=!0,this.requestUpdate(),this._cloudConfirmTimer=setTimeout(()=>{this._cloudConfirmArmed=!1,this.requestUpdate()},Dc)}_openDevicePage(){let e=this.entities.deviceId;history.pushState(null,"",`/config/devices/device/${e}`),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0})),this._close()}_onKeydown(e){e.key==="Escape"&&this._close()}_openCalibration(){this._calibrationOpen=!0}_openDetectionAreas(){this._detectionAreasOpen=!0}_closeDetectionAreas(e){e.stopPropagation(),this._detectionAreasOpen=!1}_closeCalibration(e){e.stopPropagation(),this._calibrationOpen=!1}_close(){this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))}static{this.styles=x`
    /* When closed, render() returns nothing -- but the HOST still exists, and a host with
       position: fixed and inset: 0 is a full-viewport box that keeps receiving pointer events.
       Without this rule an invisible empty overlay sits on top of Home Assistant and silently
       eats every click on the page (sidebar included) for as long as the card is on a
       dashboard. The open property reflects to an attribute, so the closed state is styleable. */
    :host(:not([open])) {
      display: none;
    }
    :host {
      position: fixed;
      inset: 0;
      z-index: 100;
    }
    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
    }
    .panel {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: min(380px, 100vw);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.3));
      display: flex;
      flex-direction: column;
      overflow-y: auto;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color);
      position: sticky;
      top: 0;
      background: inherit;
    }
    h2 {
      margin: 0;
      font-size: 20px;
    }
    .icon-button {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 48px;
      min-height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    .body {
      padding: 8px 16px 24px;
      display: flex;
      flex-direction: column;
    }
    section {
      padding: 14px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    h3 {
      margin: 0 0 8px;
      font-size: 15px;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .hint {
      margin: 0 0 10px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .hoppers {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .hopper {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .hopper-label {
      font-weight: 600;
    }
    .stepper {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .step-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 2px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      font-size: 22px;
      cursor: pointer;
    }
    .step-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .step-value {
      min-width: 2.5em;
      text-align: center;
      font-size: 20px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .toggle-row {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: none;
      color: var(--primary-text-color);
      font: inherit;
      padding: 10px 0;
      min-height: 48px;
      cursor: pointer;
    }
    .toggle-row:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .toggle-icon {
      font-size: 20px;
      color: var(--secondary-text-color);
    }
    .toggle-label {
      flex: 1;
      text-align: left;
    }
    .toggle-pill {
      width: 42px;
      height: 24px;
      border-radius: 12px;
      background: var(--divider-color);
      position: relative;
      transition: background-color 0.15s ease;
    }
    .toggle-pill.on {
      background: var(--kibble-amber);
    }
    .toggle-knob {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--ha-card-background, white);
      transition: transform 0.15s ease;
    }
    .toggle-pill.on .toggle-knob {
      transform: translateX(18px);
    }
    input[type="range"] {
      width: 100%;
      accent-color: var(--kibble-amber);
    }
    .cloud-toggle {
      width: 100%;
      min-height: 48px;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .cloud-toggle.confirming {
      border-color: var(--kibble-amber-dark);
      color: var(--kibble-amber-dark);
    }
    .device-link {
      margin-top: 14px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: none;
      border: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      padding: 8px 0;
      align-self: flex-start;
    }
  `}};customElements.define("kibble-settings-dialog",To);var tb=46,je=5,ii=8,$t=34,Eo=7,ib=2,Hc=8,rb=7,nb=2,sb=24,ob=48;function zc(i){let r=`hopper-clip-${i.index??"all"}`,e=i.index===null?ob:sb,t=e+je*2,n=je+(e-Hc)/2,s=(ii+$t*(1-Yr)).toFixed(1),o=i.fillFraction;return C`
    <svg class="tank" data-tone=${i.tone} data-wide=${i.index===null} viewBox="0 0 ${t} ${tb}" aria-hidden="true">
      <defs>
        <clipPath id=${r}><rect x=${je} y=${ii} width=${e} height=${$t} rx=${Eo} /></clipPath>
      </defs>
      <rect class="tank-cap" x=${n} y=${ib} width=${Hc} height=${rb} rx=${nb} />
      <rect class="tank-body" x=${je} y=${ii} width=${e} height=${$t} rx=${Eo} />
      ${o!=null&&o>0?C`<g clip-path="url(#${r})"><rect class="tank-fill" x=${je} y=${(ii+$t*(1-o)).toFixed(1)} width=${e} height=${($t*o+1).toFixed(1)} /></g>`:""}
      ${i.tone!=="unknown"?C`<line class="tank-low-line" x1=${je+2} y1=${s} x2=${je+e-2} y2=${s} />`:C`<text class="tank-unknown" x=${je+e/2} y=${ii+$t/2+1} text-anchor="middle" dominant-baseline="central">\u2013</text>`}
      <rect class="tank-outline" x=${je} y=${ii} width=${e} height=${$t} rx=${Eo} />
    </svg>
  `}var Nc=`
  /* The undivided tank keeps the compartment's height and doubles its body width. */
  .tank[data-wide="true"] {
    width: 50px;
  }
  .tank-cap,
  .tank-body {
    fill: var(--silo-mid);
    stroke: var(--primary-text-color);
    stroke-opacity: 0.16;
    stroke-width: 1;
  }
  .tank-outline {
    fill: none;
    stroke: var(--primary-text-color);
    stroke-opacity: 0.16;
    stroke-width: 1;
  }
  .tank-low-line {
    stroke: var(--primary-text-color);
    stroke-opacity: 0.32;
    stroke-width: 1;
    stroke-dasharray: 2 1.4;
  }
  .tank-fill {
    transition: y 400ms cubic-bezier(0.2, 0.8, 0.2, 1), height 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .tank[data-tone="ok"] .tank-fill {
    fill: var(--kibble-feed, #43a96a);
  }
  .tank[data-tone="low"] .tank-fill {
    fill: var(--kibble-amber-dark, #de8a3a);
  }
  .tank[data-tone="empty"] .tank-body,
  .tank[data-tone="empty"] .tank-cap,
  .tank[data-tone="empty"] .tank-outline {
    stroke: var(--error-color, #db4437);
    stroke-opacity: 0.75;
  }
  .tank[data-tone="unknown"] .tank-body,
  .tank[data-tone="unknown"] .tank-cap {
    stroke-dasharray: 2.5 2;
    opacity: 0.55;
  }
  .tank-unknown {
    fill: var(--secondary-text-color);
    font-size: 11px;
    font-weight: 700;
  }
`;var ab=1100,Ao=class extends y{constructor(){super();this._closeButtonRef=A();this._keydownHandler=e=>{e.key==="Escape"&&this.open&&this._close()};this._close=()=>{this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))};this.open=!1,this.hopperLevel1=null,this.hopperLevel2=null,this.hopperRemaining1=null,this.hopperRemaining2=null,this.singleHopper=!1,this.food1=null,this.food2=null,this._confirmed=null}static{this.properties={hass:{attribute:!1},entities:{attribute:!1},open:{type:Boolean,reflect:!0},hopperLevel1:{attribute:!1},hopperLevel2:{attribute:!1},hopperRemaining1:{attribute:!1},hopperRemaining2:{attribute:!1},singleHopper:{type:Boolean},food1:{type:String},food2:{type:String},_confirmed:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),clearTimeout(this._confirmTimer)}updated(e){e.has("open")&&this.open&&(clearTimeout(this._confirmTimer),this._confirmed=null,this._closeButtonRef.value?.focus())}_entityFor(e){return e==="1"?this.entities?.markFullHopper1:e==="2"?this.entities?.markFullHopper2:this.entities?.markFullBoth}_markFull(e){let t=this._entityFor(e);t&&(this.hass.callService("button","press",{},{entity_id:t}),clearTimeout(this._confirmTimer),this._confirmed=e,Y("success"),this._confirmTimer=window.setTimeout(()=>{this._confirmed=null,this.requestUpdate()},ab))}render(){if(!this.open)return c;let e=Xr(this.singleHopper,this.hopperLevel1,this.hopperLevel2,this.hopperRemaining1,this.hopperRemaining2),t=!!(this.entities?.markFullHopper1||this.entities?.markFullHopper2||this.entities?.markFullBoth);return l`
      <div class="backdrop" @click=${this._close} role="dialog" aria-modal="true" aria-label=${this.singleHopper?"Hopper":"Hoppers"}>
        <div class="sheet" @click=${n=>n.stopPropagation()}>
          <header>
            <span>${this.singleHopper?"Hopper":"Hoppers"}</span>
            <button type="button" class="icon-button" ${P(this._closeButtonRef)} @click=${this._close} aria-label="Close">${_("close")}</button>
          </header>
          <div class="body">
            ${e.map(n=>this._renderRow(n,Hi(n.index,this.food1,this.food2)))}
            ${t?l`
                  <div class="actions">
                    ${this.singleHopper?this._renderMarkButton("both","Mark hopper full",this.entities?.markFullBoth,"primary"):l`
                          ${this._renderMarkButton("1","Mark hopper 1 full",this.entities?.markFullHopper1)}
                          ${this._renderMarkButton("2","Mark hopper 2 full",this.entities?.markFullHopper2)}
                          ${this._renderMarkButton("both","Mark both full",this.entities?.markFullBoth,"primary")}
                        `}
                  </div>
                  <p class="hint">
                    Tip: press the small button on the side of the feeder twice to mark
                    ${this.singleHopper?"the hopper":"both hoppers"} full.
                  </p>
                `:c}
          </div>
        </div>
      </div>
    `}_renderRow(e,t){let n=xt(e,t),s=Zr(e,t);return l`
      <div class="hopper-row" data-tone=${e.tone} aria-label=${s}>
        <span class="hopper-row-glyph">${zc(e)}</span>
        <div class="hopper-row-text">
          <span class="hopper-row-name">${n}</span>
          <span class="hopper-row-word">${e.tone==="unknown"?"Level unknown":e.headline}</span>
          ${e.detail?l`<span class="hopper-row-detail">${e.detail}</span>`:c}
        </div>
      </div>
    `}_renderMarkButton(e,t,n,s){let o=this._confirmed===e;return l`
      <button
        type="button"
        class="mark-button ${s??""} ${o?"confirmed":""}"
        ?disabled=${!n||o}
        @click=${()=>this._markFull(e)}
      >
        ${o?l`<span class="mark-check">${_("check")}</span><span>Marked full</span>`:t}
      </button>
    `}static{this.styles=x`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      box-sizing: border-box;
    }
    @media (min-width: 480px) {
      .backdrop {
        align-items: center;
        padding: 24px;
      }
    }
    .sheet {
      width: 100%;
      max-width: 400px;
      max-height: 92vh;
      overflow-y: auto;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      border-radius: 16px 16px 0 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    }
    @media (min-width: 480px) {
      .sheet {
        border-radius: 16px;
      }
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 16px;
      font-weight: 600;
      position: sticky;
      top: 0;
      background: inherit;
    }
    .icon-button {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 44px;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }
    .body {
      padding: 4px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .hopper-row {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 10px 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    /* Reuses the hero tile's own material tokens -- the sheet has no bowl of its own to compute
       them from, so it borrows the same theme-derived plastic look via inherited custom
       properties set on :host below. */
    .tank {
      display: block;
      width: 30px;
      height: 40px;
      overflow: visible;
      flex: none;
    }
    ${K(Nc)}
    .hopper-row-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .hopper-row-name {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color);
      /* A food name can run longer than "Hopper N" ever does -- .hopper-row-text above is
         already min-width: 0, the enabler this ellipsis needs inside the flex row. */
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .hopper-row-word {
      font-size: 15px;
      font-weight: 700;
    }
    .hopper-row[data-tone="low"] .hopper-row-word {
      color: var(--kibble-amber-dark);
    }
    .hopper-row[data-tone="empty"] .hopper-row-word {
      color: var(--error-color, #db4437);
    }
    .hopper-row-detail {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 4px;
    }
    .mark-button {
      position: relative;
      min-height: 46px;
      border-radius: 10px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.12s ease;
    }
    .mark-button:active:not(:disabled) {
      transform: scale(0.98);
    }
    .mark-button.primary {
      border-color: transparent;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .mark-button:disabled {
      cursor: default;
    }
    .mark-button:disabled:not(.confirmed) {
      opacity: 0.45;
    }
    .mark-button.confirmed {
      border-color: transparent;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
      opacity: 1;
      animation: hopper-mark-pulse 700ms ease-out;
    }
    .mark-check {
      display: inline-flex;
      font-size: 16px;
      animation: hopper-check-in 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .hint {
      margin: 2px 0 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    @media (prefers-reduced-motion: reduce) {
      .mark-button.confirmed {
        animation: none;
      }
      .mark-check {
        animation: none;
      }
    }
    @keyframes hopper-mark-pulse {
      from {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--kibble-feed, #43a96a) 55%, transparent);
      }
      to {
        box-shadow: 0 0 0 12px color-mix(in srgb, var(--kibble-feed, #43a96a) 0%, transparent);
      }
    }
    @keyframes hopper-check-in {
      from {
        transform: scale(0.3);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
  `}};customElements.define("kibble-hopper-sheet",Ao);function it(){return C`
    <svg viewBox="0 0 256 256" fill="currentColor">
      <circle cx="128" cy="128" r="88" />
      <path d="M 45.31 97.9 L 11.26 43.1 Q 10.8 29.65 24.12 27.78 L 84 51.79 Z" />
      <path d="M 172 51.79 L 231.88 27.78 Q 245.2 29.65 244.74 43.1 L 210.69 97.9 Z" />
    </svg>
  `}function Ce(i){let r=0;for(let e=0;e<i.length;e++)r=r*31+i.charCodeAt(e)|0;return q(r)}var Po=class extends y{constructor(){super();this._ref=new Ze;this._visible=!1;this._observer=null;this._reportedFailure=null;this.alt="",this.rounded=!1,this.fit="cover",this.eager=!1}static{this.properties={hass:{attribute:!1},asset:{attribute:!1},cache:{attribute:!1},alt:{type:String},rounded:{type:Boolean},fit:{type:String},eager:{type:Boolean}}}connectedCallback(){super.connectedCallback(),this._visible=!1,this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&this._markVisible()},{rootMargin:"200px"}),this._observer.observe(this),requestAnimationFrame(()=>{if(this._visible||!this.isConnected)return;let e=this.getBoundingClientRect(),t=window.innerHeight||document.documentElement.clientHeight;e.width>0&&e.height>0&&e.bottom>-200&&e.top<t+200&&this._markVisible()})}_markVisible(){this._visible||(this._visible=!0,this._sync(),this.requestUpdate(),this._observer?.disconnect(),this._observer=null)}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect(),this._observer=null,this._ref.dispose()}willUpdate(e){this.eager&&!this._visible&&this._markVisible(),(e.has("asset")||e.has("cache")||e.has("hass"))&&this._sync()}_sync(){this._visible&&this._ref.sync(this.hass,this.cache,this.asset,()=>this.requestUpdate())}updated(){let e=this._ref.failed?this.asset?.id??null:null;e!==this._reportedFailure&&(this._reportedFailure=e,e&&this.dispatchEvent(new CustomEvent("image-failed",{bubbles:!0,composed:!0})))}get failed(){return this._ref.failed}retry(){this._reportedFailure=null,this._ref.retry(this.hass,this.cache,this.asset,()=>this.requestUpdate()),this.requestUpdate()}render(){let e=this._ref.url;return l`
      <div class="box ${this.rounded?"rounded":""}">
        ${e?l`<img src=${e} alt=${this.alt} style="object-fit:${this.fit}" />`:l`<div class="placeholder">${this._ref.failed?_("imageBroken"):c}</div>`}
      </div>
    `}static{this.styles=x`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .box {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .box.rounded {
      border-radius: 50%;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
    }
    @media (prefers-reduced-motion: no-preference) {
      img {
        animation: kibble-image-in 180ms ease-out;
      }
    }
    @keyframes kibble-image-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    .placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: color-mix(in srgb, var(--primary-text-color) 32%, transparent);
      container-type: size;
    }
    .placeholder svg {
      font-size: min(32px, 40cqmin);
    }
  `}};customElements.define("kibble-image",Po);var Lo=class extends y{constructor(){super();this._ownCache=new fe;this.name=null,this.colorIndex=null,this.asset=null}static{this.properties={hass:{attribute:!1},name:{type:String},colorIndex:{type:Number,attribute:"color-index"},asset:{attribute:!1},cache:{attribute:!1}}}disconnectedCallback(){super.disconnectedCallback(),this._ownCache.dispose()}render(){if(!this.name)return l`<div class="avatar neutral">${it()}</div>`;let e=this.colorIndex!=null?q(this.colorIndex):Ce(this.name);return l`
      <div class="avatar" style="--kibble-avatar-color: ${e}">
        ${this.asset?l`<kibble-image rounded .hass=${this.hass} .asset=${this.asset} .cache=${this.cache??this._ownCache} alt=""></kibble-image>`:l`<span class="monogram">${this.name.trim().charAt(0).toUpperCase()}</span>`}
      </div>
    `}static{this.styles=x`
    :host {
      display: block;
      width: var(--kibble-avatar-size, 40px);
      height: var(--kibble-avatar-size, 40px);
    }
    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--kibble-avatar-color, var(--primary-color, #03a9f4)) 22%, var(--card-background-color, #fff));
      color: var(--kibble-avatar-color, var(--primary-color, #03a9f4));
      flex: none;
    }
    .avatar.neutral {
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      color: color-mix(in srgb, var(--primary-text-color) 40%, transparent);
    }
    .avatar.neutral svg {
      width: 62%;
      height: 62%;
    }
    kibble-image {
      width: 100%;
      height: 100%;
    }
    .monogram {
      font-size: calc(var(--kibble-avatar-size, 40px) * 0.42);
      font-weight: 700;
      line-height: 1;
      user-select: none;
    }
  `}};customElements.define("kibble-avatar",Lo);var Mo=new EventTarget,Ro="kibble-review-changed";function Bc(i){Mo.dispatchEvent(new CustomEvent(Ro,{detail:{entryId:i}}))}function ri(i,r){let e=t=>{t.detail.entryId===i()&&r()};return Mo.addEventListener(Ro,e),()=>Mo.removeEventListener(Ro,e)}function jc(i){return typeof i=="number"&&Number.isFinite(i)?Math.max(0,Math.round(i)):0}function lb(i){if(!i||typeof i!="object")return!1;let{sample:r,visit:e}=i;return typeof r?.uid=="string"&&typeof e?.uid=="string"}async function Cn(i,r,e=null,t=24,n="photos"){let s=await i({type:`kibble/review/${n}`,entry_id:r,limit:t,...e?{cursor:e}:{}});return{items:Array.isArray(s?.items)?s.items.filter(lb):[],remaining:jc(s?.remaining),visits:jc(s?.visits),cursor:typeof s?.cursor=="string"&&s.cursor?s.cursor:null,has_more:s?.has_more===!0}}async function qc(i,r){return(await Cn(i,r,null,1)).remaining}async function Uc(i,r){return(await Cn(i,r,null,1,"doubts")).remaining}function qe(i,r){let e=typeof i=="number"&&Number.isFinite(i)?Math.round(i):0;return new Intl.NumberFormat(r).format(e)}function ne(i,r,e,t){let n=typeof i=="number"&&Number.isFinite(i)?Math.round(i):0;return`${qe(n,t)} ${Math.abs(n)===1?r:e}`}function Vc(i){return i==="not_a_cat"?"not a cat":i}function $n(i){let{doubt:r}=i;return r?`You said ${Vc(r.label)}, Kibble thinks ${Vc(r.model_says)}`:null}function db(i,r){return i.doubt?.label===r}function Wc(i,r){let e={kept:0,changed:0};for(let t of i){let n=r.get(t.sample.uid);n!==void 0&&(db(t,n)?e.kept++:e.changed++)}return e}function Kc({kept:i,changed:r},e){let t=i+r;if(t===0)return"";let n=t>1?`All ${qe(t,e)}`:"1";return r===0?`${n} kept`:i===0?`${n} changed`:`${qe(r,e)} changed, ${qe(i,e)} kept`}function Gc(i,r){return`${qe(i,r)} to double-check`}var Qc=1,cb=["not_found","agent_rejected"];function Yc(i){return`kibble:outbox:${i}`}function Zc(i){return i.kind==="photo"?`photo:${i.sampleUid}`:`ate:${i.visitUid}`}function pb(i){let r=Nr(i);return r!==null&&cb.includes(r)?r:null}function ub(i){if(!i||typeof i!="object")return!1;let r=i;return r.kind==="photo"?typeof r.sampleUid=="string"&&typeof r.label=="string"&&(r.checked===void 0||typeof r.checked=="boolean"):r.kind==="ate"?typeof r.visitUid=="string"&&Array.isArray(r.ate)&&r.ate.length>0&&r.ate.every(e=>typeof e=="string"):!1}function hb(i){if(!i)return[];let r;try{r=JSON.parse(i)}catch{return[]}if(!r||typeof r!="object")return[];let e=r;if(e.v!==Qc||!Array.isArray(e.entries))return[];let t=new Map;for(let n of e.entries){if(!n||typeof n!="object")continue;let{seq:s,answer:o}=n;if(typeof s!="number"||!Number.isFinite(s)||!ub(o))continue;let a=Zc(o),d=t.get(a);(!d||d.seq<s)&&t.set(a,{id:a,seq:s,answer:o})}return[...t.values()].sort((n,s)=>n.seq-s.seq)}var Sn=class{constructor(r){this._tries=new Map;this._inFlight=null;this._timer=null;this._disposed=!1;this._drops=[];this._listeners=new Set;this._options=r,this._timers=r.timers??Fe;let e=null;try{e=r.storage?.getItem(r.key)??null}catch{e=null}this._entries=hb(e),this._seq=this._entries.reduce((t,n)=>Math.max(t,n.seq),0)}start(){this._pump()}get size(){return this._entries.length}get entries(){return this._entries}get drops(){return this._drops}clearDrops(){this._drops.length!==0&&(this._drops=[],this._emit({type:"change"}))}pendingLabel(r){let e=this._entries.find(t=>t.id===`photo:${r}`);return e&&e.answer.kind==="photo"?e.answer.label:void 0}pendingReviewLabels(){let r=new Map;for(let e of this._entries)e.answer.kind==="photo"&&e.answer.checked===void 0&&r.set(e.answer.sampleUid,e.answer.label);return r}pendingDoubtLabels(){let r=new Map;for(let e of this._entries)e.answer.kind==="photo"&&e.answer.checked===!0&&r.set(e.answer.sampleUid,e.answer.label);return r}pendingPhotoLabels(){let r=new Map;for(let e of this._entries)e.answer.kind==="photo"&&r.set(e.answer.sampleUid,e.answer.label);return r}subscribe(r){return this._listeners.add(r),()=>this._listeners.delete(r)}enqueue(r){let e=Zc(r);this._entries=[...this._entries.filter(t=>t.id!==e),{id:e,seq:++this._seq,answer:r}],this._persist(),this._emit({type:"change"}),this._pump()}sendNow(){this._entries.length!==0&&(this._tries.clear(),this._emit({type:"change"}),this._pump())}dispose(){this._disposed=!0,this._cancelTimer(),this._listeners.clear()}_emit(r){for(let e of[...this._listeners])e(r)}_persist(){try{this._options.storage?.setItem(this._options.key,JSON.stringify({v:Qc,entries:this._entries.map(({seq:r,answer:e})=>({seq:r,answer:e}))}))}catch{}}_cancelTimer(){this._timer!==null&&(this._timers.clearTimeout(this._timer),this._timer=null)}_pump(){if(this._inFlight||this._disposed)return;this._cancelTimer();let r=this._timers.now(),e=null,t=1/0;for(let o of this._entries){let a=this._tries.get(o.seq)?.retryAt??0;if(a<=r){e=o;break}t=Math.min(t,a)}if(!e){t<1/0&&(this._timer=this._timers.setTimeout(()=>this._pump(),Math.max(0,t-r)));return}let n=e;this._inFlight=n;let s;try{s=this._options.send(n.answer)}catch(o){s=Promise.reject(o)}s.then(o=>this._settled(n,{ok:!0,result:o}),o=>this._settled(n,{ok:!1,err:o}))}_settled(r,e){if(this._inFlight=null,!this._disposed){if(this._entries.some(t=>t.seq===r.seq)){if(e.ok)this._remove(r),this._emit({type:"delivered",answer:r.answer,result:e.result});else{let t=pb(e.err);if(t)this._remove(r),this._drops=[...this._drops,{answer:r.answer,reason:t}],this._emit({type:"dropped",answer:r.answer,reason:t});else{let n=(this._tries.get(r.seq)?.failures??0)+1;this._tries.set(r.seq,{failures:n,retryAt:this._timers.now()+Wt(n-1,this._options.schedule??mt)})}}this._emit({type:"change"})}this._pump()}}_remove(r){this._entries=this._entries.filter(e=>e.seq!==r.seq),this._tries.delete(r.seq),this._persist()}};function Io(i){return i>0?i===1?"1 answer waiting to send":`${i} answers waiting to send`:""}function Tn(i){if(i.length===0)return"";let r=i.length>1,e=new Set(i.map(({answer:s,reason:o})=>o==="agent_rejected"?"rejected":s.kind==="ate"?"visit":"photo")),t=r?`${i.length} answers could not be saved`:"1 answer could not be saved";if(e.size!==1)return t;let n=[...e][0];return n==="rejected"?`${t}: Kibble did not accept ${r?"them":"it"}`:n==="visit"?`${t}: ${r?"those visits no longer exist":"that visit no longer exists"}`:`${t}: ${r?"those photos no longer exist":"that photo no longer exists"}`}async function Xc(i,r,e){if(!i.callWS)throw new Error("Not connected.");return await i.callWS({type:"kibble/sample/label",entry_id:r,sample_uid:e.sampleUid,label:e.label,...e.checked===void 0?{}:{checked:e.checked}})}async function Jc(i,r,e){if(!i.callWS)throw new Error("Not connected.");return(await i.callWS({type:"kibble/session/ate",entry_id:r,uid:e.visitUid,ate:[...e.ate]})).visit}function Wi(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function fb(i,r,e=Fe){return async t=>{let n=i();if(!n)throw new Error("Not connected.");if(t.kind==="photo"){let{sample:o,visit:a}=await Oi(Xc(n,r,{sampleUid:t.sampleUid,label:t.label,checked:t.checked}),bt,e);return{kind:"photo",sample:o,visit:a}}return{kind:"ate",visit:await Oi(Jc(n,r,{visitUid:t.visitUid,ate:t.ate}),bt,e)}}}var Oo=new Map,mb=600,ep=!1;function tp(){for(let i of Oo.values())i.outbox.sendNow()}function bb(){ep||typeof document>"u"||(ep=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&tp()}),typeof window<"u"&&window.addEventListener("online",tp))}function gb(i,r){let e;i.subscribe(t=>{t.type==="delivered"&&(clearTimeout(e),e=setTimeout(()=>Bc(r),mb))})}function ni(i,r){let e=i.connected!==!1,t=Oo.get(r);if(t)return t.live.hass=i,e&&!t.live.connected&&t.outbox.sendNow(),t.live.connected=e,t.outbox;let n={hass:i,connected:e},s=new Sn({key:Yc(r),storage:Wi(),send:fb(()=>n.hass,r)});return Oo.set(r,{outbox:s,live:n}),gb(s,r),bb(),s.start(),s}var ip=(i,r,e)=>{let t=new Map;for(let n=r;n<=e;n++)t.set(i[n],n);return t},rp=Ni(class extends Xt{constructor(i){if(super(i),i.type!==ln.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,r,e){let t;e===void 0?e=r:r!==void 0&&(t=r);let n=[],s=[],o=0;for(let a of i)n[o]=t?t(a,o):o,s[o]=e(a,o),o++;return{values:s,keys:n}}render(i,r,e){return this.dt(i,r,e).values}update(i,[r,e,t]){let n=Ec(i),{values:s,keys:o}=this.dt(r,e,t);if(!Array.isArray(n))return this.ut=o,s;let a=this.ut??=[],d=[],u,h,p=0,f=n.length-1,m=0,b=s.length-1;for(;p<=f&&m<=b;)if(n[p]===null)p++;else if(n[f]===null)f--;else if(a[p]===o[m])d[m]=Je(n[p],s[m]),p++,m++;else if(a[f]===o[b])d[b]=Je(n[f],s[b]),f--,b--;else if(a[p]===o[b])d[b]=Je(n[p],s[b]),Zt(i,d[b+1],n[p]),p++,b--;else if(a[f]===o[m])d[m]=Je(n[f],s[m]),Zt(i,n[p],n[f]),f--,m++;else if(u===void 0&&(u=ip(o,m,b),h=ip(a,p,f)),u.has(a[p]))if(u.has(a[f])){let v=h.get(o[m]),g=v!==void 0?n[v]:null;if(g===null){let k=Zt(i,n[p]);Je(k,s[m]),d[m]=k}else d[m]=Je(g,s[m]),Zt(i,n[p],g),n[v]=null;m++}else an(n[f]),f--;else an(n[p]),p++;for(;m<=b;){let v=Zt(i,d[b+1]);Je(v,s[m]),d[m++]=v}for(;p<=f;){let v=n[p++];v!==null&&an(v)}return this.ut=o,Tc(i,d),Oe}});var En=class{constructor(){this._held=new Map}sync(r,e,t){let n=new Map;if(r&&e)for(let s of t)s&&n.set(s.id,s);for(let[s,o]of this._held)n.has(s)&&o===e||(o.release(s),this._held.delete(s));for(let[s,o]of n)this._held.has(s)||(this._held.set(s,e),e.acquire(r,o,()=>{}))}dispose(){for(let[r,e]of this._held)e.release(r);this._held.clear()}};var np="Not used for learning";function An(i){let r=i.map(e=>({id:"cat:"+e.name,kind:"cat",cat:e.name,text:e.name,value:e.name,hint:null}));return i.length===2&&r.push({id:"both",kind:"both",cat:null,text:"Both in this photo",value:"both",hint:np}),r.push({id:"not_a_cat",kind:"not_a_cat",cat:null,text:"Not a cat",value:"not_a_cat",hint:null}),r.push({id:"skip",kind:"skip",cat:null,text:"Don\u2019t use",value:"skip",hint:np}),r.map((e,t)=>({...e,hotkey:t<9?String(t+1):null}))}function si(i){return i===null||i==="follow"?null:i==="both"||i==="not_a_cat"||i==="skip"?i:"cat:"+i}var _b=.6;function Ki(i,r){let e=si(i.guess);return e!==null&&r.some(t=>t.id===e)?e:null}function oi(i){if(!i.guess)return null;let r=i.guess_confidence===null||i.guess_confidence>=_b;return i.guess==="not_a_cat"?r?"Probably not a cat":"Maybe not a cat":`${r?"Looks like":"Maybe"} ${i.guess}`}function Pn(i){switch(i.review??i.label){case"skip":return{kind:"skip",text:"Not used"};case"both":return{kind:"both",text:"Both cats"};case"not_a_cat":return{kind:"not_a_cat",text:"Not a cat"};default:return null}}function sp(i,r){let e=new Map,t={total:0,named:[],both:0,notACat:0,skipped:0};for(let s of i)s!=="follow"&&(t.total++,s==="both"?t.both++:s==="not_a_cat"?t.notACat++:s==="skip"?t.skipped++:e.set(s,(e.get(s)??0)+1));let n=[...r,...[...e.keys()].filter(s=>!r.includes(s))];return t.named=n.filter(s=>e.has(s)).map(s=>({cat:s,count:e.get(s)})),t}function op(i){let r=i.named.map(({cat:e,count:t})=>({kind:"cat",cat:e,text:e,count:t}));return i.both>0&&r.push({kind:"both",cat:null,text:"Both cats",count:i.both}),i.notACat>0&&r.push({kind:"not_a_cat",cat:null,text:"Not a cat",count:i.notACat}),i.skipped>0&&r.push({kind:"skip",cat:null,text:"Not used",count:i.skipped}),r}function ap(i,r){return`${ne(i,"photo","photos",r)} checked`}function lp(i){return i.kind==="feed"?null:i.thumb??i.scene??null}function vb(i){return!!(i.thumb||i.scene||i.before||i.after||i.sample_count>0)}function Do(i){return i.kind!=="feed"&&!i.open&&i.cat===null&&vb(i)}function dp(i){let r=Math.floor(i/60),e=i%60;return r===0?`${e} sec`:e===0?`${r} min`:`${r} min ${e} sec`}function Ln(i){return i.kind!=="eat"||i.open||i.end==null||i.end<=i.start?null:dp(i.end-i.start)}function cp(i,r){return!Number.isFinite(i)||!Number.isFinite(r)||r<=i?null:dp(Math.floor(r-i))}function pp(i){return i.open?i.kind==="eat"?"is eating":"is here":i.kind==="eat"?"ate":"came by"}function Mn(i,r){let e=r==="fountain";return e&&i.played?i.open?"Someone is playing in the water":"A cat played in the water":i.open?i.kind==="eat"?e?"Someone is drinking":"Someone is eating":"Someone is here":i.kind==="eat"?e?"A drink":"A meal":"A visit"}function yb(i){return i.kind==="feed"?Gi(i):i.cat?`${i.cat} ${pp(i)}`:Mn(i,"feeder")}function Fo(i){return`${i} portion${i===1?"":"s"}`}function Gi(i){let r=i.feed;if(r?.skipped)return"Skipped the scheduled feed";if(!r||r.portions==null)return"Fed";if(r.single||r.sides.length===0)return`Fed ${Fo(r.portions)}`;if(r.sides.length===1){let[n]=r.sides,s=n.food?`of ${n.food}`:`from hopper ${n.hopper}`;return`Fed ${Fo(n.portions)} ${s}`}let[e,t]=r.sides;return e.food&&t.food?`Fed ${e.portions} ${e.food} and ${t.portions} ${t.food}`:e.portions===t.portions?`Fed ${Fo(e.portions)} from each hopper`:`Fed ${e.portions} from hopper ${e.hopper} and ${t.portions} from hopper ${t.hopper}`}function pe(i,r){return new Date(i*1e3).toLocaleTimeString(r,{hour:"numeric",minute:"2-digit"})}function Ho(i,r,e){let t=new Date(i*1e3),n=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),s=Math.round((n(r)-n(t))/864e5);return s<=0?null:s<7?t.toLocaleDateString(e,{weekday:"short"}):t.toLocaleDateString(e,{month:"short",day:"numeric"})}function up(i,r,e){let t=Ho(i,r,e),n=pe(i,e);return t?`${t} ${n}`:n}function Rn(i){return i.kind!=="eat"&&i.kind!=="feed"||!i.before||!i.after?null:{before:i.before,after:i.after}}var xb=5*60;function wb(i){return i.length<2?i[0]??"":i.length===2?i[0]+" and "+i[1]:i.slice(0,-1).join(", ")+", and "+i[i.length-1]}function In(i){return[...i].sort((r,e)=>+(e.kind==="eat")-+(r.kind==="eat")||+(r.cat===null)-+(e.cat===null))}function hp(i,r="feeder"){let e=In(i),t=e.map(o=>o.cat??"Who?"),n=e.every(o=>o.kind===e[0]?.kind),s=e.every(o=>o.open===e[0]?.open);if(n&&s&&e[0]?.kind!=="feed"){let o=e[0],a=t.length>1,d=o.open?o.kind==="eat"?r==="fountain"?a?"are drinking":"is drinking":a?"are eating":"is eating":a?"are here":"is here":Tt(o,r);return wb(t)+" "+d}return e.map((o,a)=>t[a]+" "+Tt(o,r)).join(", ")}function fp(i,r){if(r!=="fountain")return null;let e=0,t=!1;for(let n of i){if(n.kind!=="eat"||n.open)continue;let s=On(Fn(n));s!==null&&(e+=s,t=!0)}return t?e:null}function mp(i,r=Date.now()/1e3){let e=new Map;for(let o of i){if(o.session===null||o.session===void 0)continue;let a=e.get(o.session)??[];a.push(o),e.set(o.session,a)}let t=new Map;for(let o of e.values()){let a=[...o].sort((p,f)=>p.start-f.start),d=[],u=Number.NEGATIVE_INFINITY,h=()=>{if(d.length>1){let p=new Set(d.map(g=>g.uid)),f=i.filter(g=>p.has(g.uid)),m=Math.min(...f.map(g=>g.start)),b=Math.max(...f.map(g=>Math.max(g.start,g.end??r))),v={event:f[0],events:f,together:!0,start:m,end:b};for(let g of f)t.set(g.uid,v)}d=[],u=Number.NEGATIVE_INFINITY};for(let p of a){let f=Math.max(p.start,p.end??r);d.length>0&&p.start>u&&h(),d.push(p),u=Math.max(u,f)}h()}let n=[],s=new Set;for(let o of i){let a=t.get(o.uid);if(a){s.has(a)||(s.add(a),n.push(a));continue}let d=n[n.length-1],u=(d?.event.feed?.skipped??!1)===(o.feed?.skipped??!1),h=d?d.event.start-o.start:Number.POSITIVE_INFINITY;if(d&&!d.together&&d.event.open===o.open&&d.event.kind===o.kind&&d.event.cat===o.cat&&u&&h>=0&&h<=xb){d.events.push(o);continue}n.push({event:o,events:[o]})}return n.sort((o,a)=>(a.start??a.event.start)-(o.start??o.event.start))}function kb(i,r){return`${r} ${i==="eat"?"meal":i==="feed"?"feed":"visit"}${r===1?"":"s"}`}function St(i){return`${i.getFullYear()}-${i.getMonth()}-${i.getDate()}`}function Cb(i,r){if(St(i)===St(r))return"Today";let e=new Date(r.getFullYear(),r.getMonth(),r.getDate()-1);return St(i)===St(e)?"Yesterday":i.toLocaleDateString(void 0,{weekday:"long",month:"short",day:"numeric"})}function bp(i,r){let e=[],t=null;for(let n of i){let s=new Date((n.start??n.event.start)*1e3),o=St(s);o!==t&&(t=o,e.push({label:Cb(s,r),groups:[]})),e[e.length-1].groups.push(n)}return e}var $b="clamp(360px, calc(100dvh - 200px), 900px)";function zo(i){let r=(i??"").trim();return r==="none"?"":`max-height:${r||$b}`}var Sb=.25;function gp(i,r){return i==="fountain"||i==="feeder"?i:r&&/eversweet|w7h|fountain/i.test(r)?"fountain":"feeder"}function On(i){return i===null||!Number.isFinite(i)||i<=0?null:Math.max(2,Math.round(i*Sb))}function Tb(i){return i.kind!=="eat"||i.open||i.end==null||i.end<=i.start?null:Math.max(1,Math.round(i.end-i.start))}function Fn(i){return i.kind!=="eat"||i.open?null:typeof i.bowl_s=="number"&&Number.isFinite(i.bowl_s)&&i.bowl_s>0?i.bowl_s:Tb(i)}function Tt(i,r){return r==="fountain"?i.played?i.open?"is playing in the water":"played in the water":i.open?i.kind==="eat"?"is drinking":"is here":i.kind==="eat"?"drank":"came by":pp(i)}function Dn(i,r){return r!=="fountain"?yb(i):i.kind==="feed"?"Flushed the tray":i.cat?`${i.cat} ${Tt(i,"fountain")}`:Mn(i,"fountain")}function _p(i,r,e){return e==="fountain"?`${r} ${i==="eat"?"drink":i==="feed"?"cycle":"visit"}${r===1?"":"s"}`:kb(i,r)}function vp(i,r,e=null){return i.filter(t=>e&&t.cat!==e?!1:r==="cats"?t.kind!=="feed":r==="device"?t.kind==="feed":!0)}function yp(i,r){let e=St(r),t=new Map;for(let n of i){if(n.kind==="feed"||!n.cat||n.open||St(new Date(n.start*1e3))!==e)continue;let s=t.get(n.cat)??{cat:n.cat,sessions:0,visits:0,totalSeconds:0,estimatedMl:0};if(n.kind==="eat"){s.sessions+=1;let o=Fn(n),a=o!==null?Math.max(1,Math.round(o)):0;s.totalSeconds+=a,s.estimatedMl+=On(o)??0}else s.visits+=1;t.set(n.cat,s)}return[...t.values()].sort((n,s)=>s.sessions-n.sessions||s.estimatedMl-n.estimatedMl||n.cat.localeCompare(s.cat))}var Eb=4;function xp(i,r,e){let t=new Set(r),n=[];for(let s of i.items){let o=s.sample.uid;t.has(o)||e.has(o)||(t.add(o),n.push(s))}return n}function wp(i,r){return Math.max(0,i.remaining-r.size)}function No(i,r){return{items:xp(i,new Set,r),answers:new Map,history:[],remaining:wp(i,r),cursor:i.cursor,hasMore:i.has_more&&!!i.cursor}}function Bo(i,r,e){let t=new Set(i.items.map(n=>n.sample.uid));return{...i,items:[...i.items,...xp(r,t,e)],remaining:wp(r,e),cursor:r.cursor,hasMore:r.has_more&&!!r.cursor}}function jo(i){return i.items.filter(r=>!i.answers.has(r.sample.uid))}function ge(i){return i.items.find(r=>!i.answers.has(r.sample.uid))??null}function qo(i,r){return jo(i).slice(1,1+r)}function kp(i){return i.hasMore&&jo(i).length<=Eb}function Uo(i){return ge(i)===null&&!i.hasMore}function Cp(i,r){let e=ge(i);if(!e)return i;let t=e.sample.uid;return{...i,answers:new Map(i.answers).set(t,r),history:[...i.history,t],remaining:Math.max(0,i.remaining-1)}}function Hn(i){let r=i.history[i.history.length-1],e=r===void 0?void 0:i.answers.get(r);return r!==void 0&&e!==void 0?{uid:r,label:e}:null}function $p(i){let r=Hn(i);if(!r)return i;let e=new Map(i.answers);return e.delete(r.uid),{...i,answers:e,history:i.history.slice(0,-1),remaining:i.remaining+1}}function Sp(i){return Math.max(i.remaining,ge(i)?1:0)}function Tp(i,r){return`${ne(i,"photo","photos",r)} left`}function zn(i,r,e,t="feeder"){let n=Ho(i.start,r,e)??"Today",s=i.kind==="eat"?t==="fountain"?"drink":"meal":"visit";return`${n}, ${pe(i.start,e)}, ${s}`}var Ep="Another moment from this visit";function Qi(i){let{sample:r,visit:e}=i,t=e.scene_exact??e.in_scene;return{asset:t&&r.scene||e.scene,exact:t}}function Ap(i){return{items:jo(i),remaining:i.remaining,visits:0,cursor:i.cursor,has_more:i.hasMore}}function Pp(i,r,e){if(!i.needs_ate||e.has(i.uid))return null;let t=i.cats.map(n=>n.cat);return t.length>=2?{visitUid:i.uid,cats:t,start:r}:null}function Yi(i){let r=i.map(e=>({id:"ate:"+e,text:e,ate:[e]}));return i.length===2&&r.push({id:"ate:both",text:"Both",ate:[...i]}),r}function Vo(i,r){if(i.altKey)return null;let e=i.key.length===1?i.key.toLowerCase():i.key;if(i.ctrlKey||i.metaKey)return e==="z"&&!i.repeat?{type:"undo"}:null;if(i.repeat)return null;if(e==="z"||e==="u"||e==="Backspace")return{type:"undo"};if(e==="k")return{type:"keep"};if(e==="s"||e==="ArrowUp"||e==="ArrowDown")return{type:"scene"};let t=r.find(n=>n.hotkey===e);return t?{type:"answer",optionId:t.id}:null}var Lp=10,Ab=.5,Pb=24;function Mp(i,r){return Math.abs(i)<Lp&&Math.abs(r)<Lp?null:Math.abs(i)>Math.abs(r)*1.2}function Rp(i){return Math.min(140,Math.max(64,i*.25))}function Ip(i,r){return i===0?{side:null,progress:0}:{side:i<0?"left":"right",progress:Math.min(1,Math.abs(i)/Rp(r))}}function Op(i,r,e){let t=i<0?"left":"right";return Math.abs(i)>=Rp(e)||Math.abs(r)>=Ab&&Math.abs(i)>=Pb&&Math.sign(r)===Math.sign(i)?t:null}function Fp(i,r){let e=r.filter(t=>t.kind==="cat");return e.length!==2?null:(i==="left"?e[0]:e[1]).id}var Zi=class extends y{static{this.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0}}static{this.properties={hass:{attribute:!1},cache:{attribute:!1},label:{type:String},cats:{attribute:!1},icon:{type:String},state:{type:String,reflect:!0},hint:{type:String},caption:{type:String},disabled:{type:Boolean,reflect:!0},busy:{type:Boolean},pop:{type:Boolean}}}constructor(){super(),this.label="",this.cats=[],this.icon=null,this.state="neutral",this.hint=null,this.caption=null,this.disabled=!1,this.busy=!1,this.pop=!1}render(){let r=this.cats.length===1?q(this.cats[0].color):null;return l`
      <button type="button" class=${this.state} aria-pressed=${this.state==="selected"} ?disabled=${this.disabled} style=${r?`--choice-color:${r}`:""}>
        <span class="picture ${this.cats.length>1?"several":""}">
          ${this.cats.length?this.cats.slice(0,3).map(e=>l`<kibble-avatar .hass=${this.hass} .name=${e.name} .colorIndex=${e.color} .asset=${e.avatar} .cache=${this.cache}></kibble-avatar>`):l`<span class="glyph">${this.icon?_(this.icon):c}</span>`}
          ${this.busy?l`<span class="badge spinner">${_("refresh")}</span>`:this.state==="selected"?l`<span class="badge check ${this.pop?"pop":""}">${_("check")}</span>`:c}
        </span>
        <span class="text">
          <span class="label">${this.label}</span>
          ${this.caption?l`<span class="caption">${this.caption}</span>`:c}
        </span>
        ${this.hint?l`<kbd aria-hidden="true">${this.hint}</kbd>`:c}
      </button>
    `}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      /* The button lays itself out from the width its parent gives it (so the parent must give
         one: a grid or flex track): narrow shows the picture above the name, wide beside it. */
      container-type: inline-size;
    }
    button {
      position: relative;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      min-height: var(--kibble-choice-height, 64px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 8px;
      border: 2px solid transparent;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
      line-height: 1.2;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
      transition:
        transform 90ms ease-out,
        background-color 150ms ease-out,
        border-color 150ms ease-out;
    }
    button:active:not(:disabled) {
      transform: scale(0.96);
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    @media (hover: hover) {
      button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--choice-color, var(--primary-text-color)) 12%, transparent);
      }
    }
    button.suggested {
      border-style: dashed;
      border-color: var(--choice-color, var(--secondary-text-color));
      background: color-mix(in srgb, var(--choice-color, var(--secondary-text-color)) 10%, transparent);
    }
    button.selected {
      border-color: var(--choice-color, var(--secondary-text-color));
      background: color-mix(in srgb, var(--choice-color, var(--secondary-text-color)) 20%, transparent);
    }
    .picture {
      position: relative;
      display: flex;
      flex: none;
      --kibble-avatar-size: var(--kibble-choice-picture, 36px);
    }
    .picture.several kibble-avatar + kibble-avatar {
      margin-left: calc(var(--kibble-choice-picture, 36px) * -0.4);
      border-radius: 50%;
      box-shadow: 0 0 0 2px var(--ha-dialog-surface-background, var(--ha-card-background, var(--card-background-color, #fff)));
    }
    .glyph {
      width: var(--kibble-choice-picture, 36px);
      height: var(--kibble-choice-picture, 36px);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: calc(var(--kibble-choice-picture, 36px) * 0.72);
      color: var(--secondary-text-color);
    }
    .badge {
      position: absolute;
      right: -3px;
      bottom: -3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
      box-shadow: 0 0 0 2px var(--ha-dialog-surface-background, var(--ha-card-background, var(--card-background-color, #fff)));
    }
    .badge.spinner {
      background: var(--secondary-text-color);
      color: var(--card-background-color, #fff);
    }
    .text {
      min-width: 0;
      max-width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }
    .label {
      max-width: 100%;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .caption {
      font-size: 12px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    kbd {
      display: none;
      position: absolute;
      top: 4px;
      right: 4px;
      min-width: 18px;
      box-sizing: border-box;
      padding: 1px 4px;
      border-radius: 4px;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 24%, transparent);
      font: inherit;
      font-size: 12px;
      line-height: 14px;
      text-align: center;
      color: var(--secondary-text-color);
    }
    @container (min-width: 220px) {
      button {
        flex-direction: row;
        justify-content: flex-start;
        gap: 12px;
        padding: 8px 12px;
      }
      .text {
        align-items: flex-start;
        flex: 1;
      }
      kbd {
        position: static;
        flex: none;
      }
    }
    /* A key hint only helps where there is a keyboard: a fine pointer that can hover. */
    @media (hover: hover) and (pointer: fine) {
      kbd {
        display: block;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .spinner svg {
        animation: kibble-choice-spin 0.9s linear infinite;
      }
      .check.pop {
        animation: kibble-choice-pop 400ms ease;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }
      button:active:not(:disabled) {
        transform: none;
      }
    }
    @keyframes kibble-choice-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes kibble-choice-pop {
      0% {
        transform: scale(0.4);
      }
      60% {
        transform: scale(1.25);
      }
      100% {
        transform: scale(1);
      }
    }
  `}};customElements.define("kibble-choice",Zi);var Wo=class extends y{constructor(){super();this._repositionLabels=()=>{let e=this.getBoundingClientRect();if(e.width<=0||e.height<=0)return;let t=[...this.renderRoot.querySelectorAll(".label")],n=this.boxes.flatMap(a=>{let d=a.label??(a.tone==="not-cat"?"Not a cat":null);if(!d)return[];let h=t.find(p=>p.dataset.labelKey===a.key)?.getBoundingClientRect();return[{key:a.key,box:a.box,width:h?.width||Math.max(44,d.length*7+34),height:h?.height||22}]}),s=Object.fromEntries(Rc(n,e.width,e.height,4,this.labelSafeTop).map(a=>[a.key,a])),o=Object.keys(s);o.length===Object.keys(this._labelPositions).length&&o.every(a=>{let d=this._labelPositions[a],u=s[a];return d?.left===u?.left&&d?.top===u?.top&&d?.flipped===u?.flipped})||(this._labelPositions=s)};this.boxes=[],this.labelSafeTop=0,this._labelPositions={}}static{this.properties={boxes:{attribute:!1},hass:{attribute:!1},cache:{attribute:!1},labelSafeTop:{attribute:!1},_labelPositions:{state:!0}}}firstUpdated(){this._resizeObserver=new ResizeObserver(()=>this._repositionLabels()),this._resizeObserver.observe(this),this._repositionLabels()}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._resizeObserver=void 0}updated(e){(e.has("boxes")||e.has("labelSafeTop"))&&this._repositionLabels()}render(){return l`<div class="overlay" aria-hidden="true">${this.boxes.map(e=>this._renderBox(e))}</div>`}_renderBox(e){let t=wn(e.box),n=`left:${t.left};top:${t.top};width:${t.width};height:${t.height};--box-color:${e.color??"rgba(255,255,255,.9)"};`,s=e.emphasis??"normal",o=e.label??(e.tone==="not-cat"?"Not a cat":null),a=this._labelPositions[e.key],d=a?`left:${a.left}px;top:${a.top}px;`:`left:${t.left};top:${t.top};`;return l`
      <div class="box-wrap tone-${e.tone} emphasis-${s}" style=${n}>
        <span class="stroke"></span>
      </div>
      ${o?l`<span class="label tone-${e.tone} emphasis-${s}" data-label-key=${e.key} style=${d}>
        ${e.tone==="cat"?l`<span class="avatar-ring" style=${`--box-color:${e.color??"var(--primary-color)"}`}><span class="monogram" aria-hidden="true">${o.trim().charAt(0).toUpperCase()}</span>${e.avatar?l`<kibble-image .hass=${this.hass} .asset=${e.avatar} .cache=${this.cache} alt=""></kibble-image>`:c}</span>`:e.tone==="unknown"?l`<span class="unknown-avatar">?</span>`:c}
        <span class="label-text">${o}</span>
      </span>`:c}`}static{this.styles=x`
    :host {
      position: absolute;
      inset: 0;
      display: block;
      overflow: hidden;
      pointer-events: none;
      contain: layout paint;
    }
    .overlay {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .box-wrap {
      position: absolute;
      box-sizing: border-box;
      pointer-events: none;
    }
    /* A solid box is a 2 px colour line between two thin dark lines, so it reads on bright day
     * scenes and on the dark purple night (IR) image alike. Cat colours are lifted toward white
     * for the line itself: the darker palette slots (plum) vanish on an IR frame otherwise. */
    .stroke {
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      border: 2px solid rgba(255, 255, 255, 0.9);
      border-radius: 4px;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(0, 0, 0, 0.3);
    }
    .tone-cat .stroke {
      border-color: color-mix(in srgb, var(--box-color) 68%, #fff);
    }
    .tone-unknown .stroke {
      border-color: rgba(255, 255, 255, 0.9);
    }
    .tone-not-cat .stroke {
      border-width: 1.5px;
      border-style: dashed;
      border-color: rgba(255, 255, 255, 0.78);
    }
    .tone-clutter .stroke {
      border: 1px dashed rgba(255, 255, 255, 0.45);
      border-radius: 3px;
    }
    .tone-peer .stroke {
      border: 1px dashed rgba(255, 255, 255, 0.6);
      border-radius: 3px;
      box-shadow: none;
    }
    .box-wrap.emphasis-selected .stroke {
      border-width: 3px;
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--box-color) 40%, transparent), 0 0 0 1px rgba(0, 0, 0, 0.45),
        inset 0 0 0 1px rgba(0, 0, 0, 0.3);
    }
    .box-wrap.emphasis-dim,
    .label.emphasis-dim {
      opacity: 0.45;
    }
    .label {
      position: absolute;
      z-index: 2;
      height: 22px;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: min(240px, calc(100% - 4px));
      padding: 3px 8px 3px 3px;
      border-radius: 999px;
      background: rgba(18, 18, 20, 0.72);
      color: #fff;
      font: 600 12px/1.1 var(--paper-font-body1_-_font-family, Roboto, sans-serif);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
      will-change: left, top;
    }
    .avatar-ring,
    .unknown-avatar {
      width: 16px;
      height: 16px;
      flex: none;
      box-sizing: border-box;
      display: inline-grid;
      place-items: center;
      border-radius: 50%;
      overflow: hidden;
    }
    .avatar-ring {
      position: relative;
      border: 1.5px solid var(--box-color);
      background: color-mix(in srgb, var(--box-color) 20%, #121214);
      color: var(--box-color);
    }
    .avatar-ring .monogram {
      position: absolute;
      inset: 0;
      z-index: 0;
      display: grid;
      place-items: center;
    }
    .avatar-ring kibble-image {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
    }
    .monogram {
      font-size: 9px;
      line-height: 1;
      font-weight: 700;
    }
    .unknown-avatar {
      background: rgba(255, 255, 255, 0.18);
      color: rgba(255, 255, 255, 0.92);
      font-size: 11px;
      font-weight: 700;
    }
    .label-text {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tone-not-cat {
      color: rgba(255, 255, 255, 0.82);
    }
    @media (prefers-reduced-motion: no-preference) {
      .stroke {
        transition: border-color 150ms ease, border-width 150ms ease, box-shadow 150ms ease, opacity 150ms ease;
      }
      .box-wrap {
        transition: left 250ms ease, top 250ms ease, width 250ms ease, height 250ms ease, opacity 150ms ease;
      }
      .label {
        transition: left 250ms ease, top 250ms ease, opacity 150ms ease;
      }
    }
  `}};customElements.define("kibble-box-overlay",Wo);var Lb=["idle","waiting","learning","rechecking","retrying"];function me(i){return typeof i=="number"&&Number.isFinite(i)?i:null}function Mb(i){if(!i||typeof i!="object")return null;let r=i,e=me(r.finished);if(e===null)return null;let t={};if(r.learned&&typeof r.learned=="object")for(let[n,s]of Object.entries(r.learned)){let o=me(s);o!==null&&Math.round(o)!==0&&(t[n]=Math.round(o))}return{finished:e,duration:Math.max(0,me(r.duration)??0),answers:Math.max(0,me(r.answers)??0),learned:t,renamed:Math.max(0,me(r.renamed)??0),rechecked:Math.max(0,me(r.rechecked)??0)}}function Dp(i){if(!i||typeof i!="object")return null;let r=i,e=Lb.find(t=>t===r.state);return e?{state:e,pending:Math.max(0,me(r.pending)??0),done:me(r.done),total:me(r.total),starts_at:me(r.starts_at),retry_at:me(r.retry_at),started:me(r.started),last:Mb(r.last),error:typeof r.error=="string"&&r.error?r.error:null}:null}function Rb(i){return i<90?`${i} s`:`${Math.ceil(i/60)} min`}function Hp(i,r,e){if(!i)return"";let t=i.pending>0?`${ne(i.pending,"answer","answers",e)} saved`:null;switch(i.state){case"waiting":return t?`${t}, learning starts when you pause`:"Learning starts when you pause";case"learning":return"Learning from your answers\u2026";case"rechecking":{let n=i.total!==null&&i.total>0?Math.round(i.total):null,s=Math.min(Math.max(0,Math.round(i.done??0)),n??0),o=n===null?"checking your visits again":`learning ${qe(s,e)} of ${qe(n,e)} visits`;return t?`${t}, ${o}`:o.charAt(0).toUpperCase()+o.slice(1)}case"retrying":{let n=i.retry_at===null?null:Math.ceil(i.retry_at-r);return`Something went wrong, trying again ${n===null?"soon":n<=0?"now":`in ${Rb(n)}`}. Your answers are safe.`}default:return""}}function zp(i){return!i||i.state!=="rechecking"||i.total===null||i.total<=0?null:Math.min(1,Math.max(0,(i.done??0)/i.total))}function Np(i,r){return i?.state==="retrying"&&i.retry_at!==null&&i.retry_at>r}var Ib=6*60*60;function Ob(i,r){let e=Object.entries(i.learned).filter(([,n])=>n!==0).sort(([n,s],[o,a])=>Math.abs(a)-Math.abs(s)||n.localeCompare(o)).map(([n,s])=>`${n} ${s>0?"+":"-"}${ne(Math.abs(s),"photo","photos",r)}`),t=i.renamed>0?`${ne(i.renamed,"visit","visits",r)} got a new name.`:"";return e.length>0?["Kibble learned from your answers: "+e.join(", ")+".",t].filter(Boolean).join(" "):["Kibble checked your answers.",t||"Nothing changed."].join(" ")}function Bp(i,r,e,t){let n=i?.last;return!n||n.answers<=0||n.finished<=e||r-n.finished>Ib?null:{finished:n.finished,text:Ob(n,t)}}function jp(i){return`kibble:learning-dismissed:${i}`}function qp(i,r){try{let e=Number(i?.getItem(jp(r)));return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Up(i,r,e){try{i?.setItem(jp(r),String(e))}catch{}}var Ko=class{constructor(r,e=Fe){this._entryId=r;this._timers=e;this._connected=!0;this._status=null;this._unsupported=!1;this._generation=0;this._subscribing=!1;this._unsubscribe=null;this._failures=0;this._retryHandle=null;this._listeners=new Set}get status(){return this._status}attach(r){let e=r.connected!==!1,t=e&&!this._connected;this._connected=e,r.connection!==this._connection&&(this._connection=r.connection,this._stop()),t&&(this._failures=0),this._listeners.size>0&&(t||!this._unsubscribe)&&this._connect()}listen(r){return this._listeners.add(r),this._listeners.size===1&&this._connect(),()=>{this._listeners.delete(r),this._listeners.size===0&&this._stop()}}_set(r){this._status=r;for(let e of[...this._listeners])e()}_connect(){let r=this._connection;if(!r||this._unsubscribe||this._subscribing||this._unsupported||this._listeners.size===0)return;this._cancelRetry();let e=++this._generation;this._subscribing=!0;let t;try{t=r.subscribeMessage(n=>{let s=Dp(n?.learning);e===this._generation&&s&&this._set(s)},{type:"kibble/learning/subscribe",entry_id:this._entryId})}catch(n){t=Promise.reject(n)}t.then(n=>{if(e!==this._generation){n().catch(()=>{});return}this._subscribing=!1,this._unsubscribe=n,this._failures=0},n=>{if(e===this._generation){if(this._subscribing=!1,Nr(n)==="unknown_command"){this._unsupported=!0,this._set(null);return}this._retryHandle=this._timers.setTimeout(()=>{this._retryHandle=null,this._connect()},Wt(this._failures++))}})}_stop(){this._generation++,this._subscribing=!1,this._cancelRetry();let r=this._unsubscribe;this._unsubscribe=null,r&&r().catch(()=>{}),this._status=null}_cancelRetry(){this._retryHandle!==null&&(this._timers.clearTimeout(this._retryHandle),this._retryHandle=null)}},Vp=new Map;function Wp(i){let r=Vp.get(i);return r||(r=new Ko(i),Vp.set(i,r)),r}var Go=class extends y{constructor(){super();this._dismissed=0;this._feed=null;this._unlisten=null;this._empty=!0;this._dismiss=e=>{this.entryId&&(Up(Wi(),this.entryId,e),this._dismissed=e)};this.summary=!1}static{this.properties={hass:{attribute:!1},entryId:{type:String},summary:{type:Boolean},_dismissed:{state:!0}}}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._unlisten?.(),this._unlisten=null,this._feed=null,clearInterval(this._ticker),this._ticker=void 0}willUpdate(e){let{hass:t,entryId:n}=this;if(!t||!n)return;let s=Wp(n);s.attach(t),s!==this._feed&&(this._unlisten?.(),this._feed=s,this._unlisten=s.listen(()=>this.requestUpdate())),this._dismissedFor!==n&&(this._dismissedFor=n,this._dismissed=qp(Wi(),n))}updated(){this.toggleAttribute("hidden",this._empty);let e=this._feed?.status??null,t=Np(e,Date.now()/1e3);t&&this._ticker===void 0?this._ticker=setInterval(()=>this.requestUpdate(),1e3):!t&&this._ticker!==void 0&&(clearInterval(this._ticker),this._ticker=void 0)}render(){let e=this._feed?.status??null,t=Date.now()/1e3,n=this.hass?.locale?.language??this.hass?.language,s=Hp(e,t,n),o=zp(e),a=this.summary?Bp(e,t,this._dismissed,n):null;return this._empty=!s&&!a,this._empty?c:l`
      ${s?l`<div class="line ${e?.state??""}" role="status" title=${e?.error??""}>
            <span class="dot" aria-hidden="true"></span>
            <span class="text">${s}</span>
            ${o!==null?l`<span class="bar" aria-hidden="true"><span style=${`transform:scaleX(${o})`}></span></span>`:c}
          </div>`:c}
      ${a?l`<div class="done" role="status">
            <span class="check">${_("check")}</span>
            <span class="text">${a.text}</span>
            <button type="button" aria-label="Dismiss" @click=${()=>this._dismiss(a.finished)}>${_("close")}</button>
          </div>`:c}
    `}static{this.styles=x`
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    .line,
    .done {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 8px;
      font-size: 13px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }
    .line + .done {
      margin-top: 8px;
    }
    .text {
      flex: 1;
      min-width: 0;
    }
    .dot {
      flex: none;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--primary-color, #03a9f4);
    }
    .line.retrying .dot {
      background: var(--warning-color, #ffa600);
    }
    .bar {
      flex-basis: 100%;
      height: 3px;
      border-radius: 2px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }
    .bar span {
      display: block;
      height: 100%;
      background: var(--primary-color, #03a9f4);
      transform-origin: left center;
      transition: transform 300ms ease-out;
    }
    .done {
      flex-wrap: nowrap;
      align-items: flex-start;
      padding: 8px 4px 8px 12px;
      border-radius: 8px;
      font-size: 14px;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--kibble-feed, #43a96a) 14%, transparent);
    }
    .check {
      flex: none;
      display: flex;
      align-items: center;
      height: 20px;
      color: var(--kibble-feed, #43a96a);
      font-size: 18px;
    }
    .done button {
      flex: none;
      width: 40px;
      height: 40px;
      margin: -8px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: none;
      color: var(--secondary-text-color);
      font-size: 20px;
      cursor: pointer;
    }
    .done button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }
    @media (prefers-reduced-motion: no-preference) {
      .line.waiting .dot,
      .line.learning .dot,
      .line.rechecking .dot {
        animation: kibble-learning-pulse 1.4s ease-in-out infinite;
      }
    }
    @keyframes kibble-learning-pulse {
      50% {
        opacity: 0.35;
      }
    }
  `}};customElements.define("kibble-learning-line",Go);var Fb=350,Qo=class extends y{constructor(){super();this._readyAt=0;this._skip=()=>{performance.now()<this._readyAt||this.dispatchEvent(new CustomEvent("ate-skipped",{bubbles:!0,composed:!0}))};this.question=null,this.roster=[],this.deviceMode="feeder",this.hotkeys=!1,this.skippable=!1}static{this.properties={hass:{attribute:!1},cache:{attribute:!1},question:{attribute:!1},roster:{attribute:!1},deviceMode:{type:String},hotkeys:{type:Boolean},skippable:{type:Boolean}}}connectedCallback(){super.connectedCallback(),this._readyAt=performance.now()+Fb}choose(e){let t=this.question,n=t?Yi(t.cats)[e]:void 0;t&&n&&this._choose(t,n)}_choiceCat(e,t){return this.roster.find(n=>n.name===e)??{name:e,color:t,avatar:null}}_choose(e,t){if(performance.now()<this._readyAt)return;let n={visitUid:e.visitUid,ate:t.ate};this.dispatchEvent(new CustomEvent("ate-chosen",{detail:n,bubbles:!0,composed:!0}))}render(){let e=this.question;if(!e)return c;let t=this.hass?.locale?.language??this.hass?.language,n=up(e.start,new Date,t),s=this.deviceMode==="fountain"?"Who drank?":"Who ate?";return l`
      <section aria-labelledby="ask">
        <h3 id="ask">${s} <span class="when">${n}</span></h3>
        <div class="options">
          ${Yi(e.cats).map((o,a)=>{let d=o.ate.map(u=>this._choiceCat(u,e.cats.indexOf(u)));return l`<kibble-choice
              .hass=${this.hass}
              .cache=${this.cache}
              .label=${o.text}
              .cats=${d}
              .hint=${this.hotkeys?String(a+1):null}
              @click=${()=>this._choose(e,o)}
            ></kibble-choice>`})}
        </div>
        ${this.skippable?l`<button type="button" class="later" @click=${this._skip}>Not now</button>`:c}
      </section>
    `}static{this.styles=x`
    :host {
      display: block;
    }
    section {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    h3 {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
      line-height: 1.2;
    }
    .when {
      margin-left: 4px;
      font-size: 14px;
      font-weight: 400;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    .options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 8px;
    }
    .later {
      align-self: flex-start;
      min-height: 48px;
      padding: 0 16px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 14px;
      cursor: pointer;
    }
    .later:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `}};customElements.define("kibble-who-ate",Qo);var Kp=260,Db=3;function Yo(i){return i.body??i.face}var Zo=class extends y{constructor(){super();this._open=!1;this._queue=null;this._ateQueue=[];this._scene=!1;this._leaving=null;this._imageFailed=!1;this._first=this._makeQuery();this._more=this._makeQuery();this._rosterQuery=this._makeQuery();this._foldedFirst=null;this._foldedMore=null;this._asked=new Set;this._outbox=null;this._unsubscribeOutbox=null;this._preloader=new En;this._connected=!0;this._swipe=null;this._focusedKey=null;this._loadFirst=()=>{this._first.refresh(()=>this._fetchPage(null))};this._undo=()=>{let e=this._queue,t=e?Hn(e):null;if(!e||!t||!this._outbox)return;clearTimeout(this._leaveTimer),this._leaving=null;let n=e.items.find(o=>o.sample.uid===t.uid);this.mode==="doubts"&&n?.doubt?this._outbox.enqueue({kind:"photo",sampleUid:t.uid,label:n.doubt.label,checked:!1}):this._outbox.enqueue({kind:"photo",sampleUid:t.uid,label:"follow"});let s=n?.visit.uid;s&&(this._asked.delete(s),this._ateQueue=this._ateQueue.filter(o=>o.visitUid!==s)),this._queue=$p(e),this._scene=!1,this._imageFailed=!1,Y("light")};this._keep=()=>{let e=this._queue&&this._view()==="photo"?ge(this._queue):null,t=e?.doubt?si(e.doubt.label):null;this.mode==="doubts"&&t&&this._choose(t)};this._onAteChosen=e=>{let{visitUid:t,ate:n}=e.detail;this._outbox?.enqueue({kind:"ate",visitUid:t,ate:n}),this._ateQueue=this._ateQueue.filter(s=>s.visitUid!==t),Y("success")};this._onAteSkipped=()=>{this._ateQueue=this._ateQueue.slice(1)};this._close=()=>{if(!this._open)return;this._open=!1,clearTimeout(this._leaveTimer),this._leaving=null,this._first.dispose(),this._more.dispose();let e=this._queue?.history.length??0,t=this._outbox?.size??0;if(t>0){let n=`${Io(t)}. Kibble keeps trying.`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:n},bubbles:!0,composed:!0}))}this.dispatchEvent(new CustomEvent("review-closed",{detail:{answered:e},bubbles:!0,composed:!0}))};this._onCancel=e=>{e.preventDefault(),this._ateQueue.length>0?this._onAteSkipped():this._scene?this._scene=!1:this._close()};this._onFrameClick=e=>{e.target===e.currentTarget&&this._close()};this._onKeydown=e=>{if(e.stopPropagation(),e.key==="Escape"||e.key==="Tab"||e.key==="Enter"||e.key===" ")return;let t=this._view();if(t==="ate"){let s=this._ateQueue[0],o=s?Yi(s.cats).map((d,u)=>({id:d.id,hotkey:String(u+1)})):[],a=Vo(e,o);if(a?.type!=="answer")return;e.preventDefault(),this.renderRoot.querySelector("kibble-who-ate")?.choose(o.findIndex(d=>d.id===a.optionId));return}if(t!=="photo")return;let n=Vo(e,this._options());n&&(e.preventDefault(),this._run(n))};this._toggleScene=()=>{let e=this._queue?ge(this._queue):null;!e||!Qi(e).asset||(this._scene=!this._scene,this._imageFailed=!1)};this._retryImage=()=>{this._imageFailed=!1,this.renderRoot.querySelector(".card.current kibble-image")?.retry()};this._onPointerDown=e=>{if(e.button!==0||!this._swipeEnabled()||e.composedPath().some(n=>n instanceof HTMLButtonElement))return;let t=e.currentTarget;this._swipe={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:e.timeStamp,velocity:0,sideways:null,armed:null,el:t,width:t.offsetWidth}};this._onPointerMove=e=>{let t=this._swipe;if(!t||e.pointerId!==t.id)return;let n=e.clientX-t.x;if(t.sideways===null){if(t.sideways=Mp(n,e.clientY-t.y),t.sideways===!1){this._swipe=null;return}if(t.sideways===null)return;t.el.setPointerCapture(t.id),t.el.classList.add("dragging")}let s=e.timeStamp-t.lastT;s>0&&(t.velocity=(e.clientX-t.lastX)/s),t.lastX=e.clientX,t.lastT=e.timeStamp;let o=Ip(n,t.width);t.el.style.setProperty("--dx",`${n}px`),t.el.style.setProperty("--tilt",`${n/t.width*10}deg`),t.el.style.setProperty("--swipe",String(o.progress)),t.el.dataset.side=o.side??"";let a=o.progress>=1?o.side:null;a!==t.armed&&(t.armed=a,t.el.toggleAttribute("data-armed",a!==null),a&&Y("light"))};this._onPointerUp=e=>{let t=this._swipe;if(this._swipe=null,!t||e.pointerId!==t.id||!t.sideways)return;t.el.classList.remove("dragging");let s=e.type==="pointercancel"?null:Op(e.clientX-t.x,t.velocity,t.width),o=s?Fp(s,this._options()):null;if(s&&o){this._choose(o,s);return}t.el.style.removeProperty("--dx"),t.el.style.removeProperty("--tilt"),t.el.style.removeProperty("--swipe"),t.el.removeAttribute("data-armed"),delete t.el.dataset.side};this.cats=[],this.mode="photos",this.deviceMode="feeder"}static{this.properties={hass:{attribute:!1},entryId:{type:String},deviceMode:{type:String},cats:{attribute:!1},cache:{attribute:!1},mode:{type:String,reflect:!0},_open:{state:!0},_queue:{state:!0},_ateQueue:{state:!0},_scene:{state:!0},_leaving:{state:!0},_imageFailed:{state:!0}}}_makeQuery(){return new te(()=>this.requestUpdate(),{retry:mt,timeoutMs:bt})}show(){if(this._open)return;this._open=!0,this._scene=!1,this._imageFailed=!1,this._ateQueue=[],this._asked.clear();let e=this._queue?Ap(this._queue):null;this._queue=e&&e.items.length>0?No(e,this._hidden()):null,this._more.dispose(),this._more=this._makeQuery(),this._foldedMore=null,this._requestedCursor=void 0,this._rosterQuery.state.data===null&&this._rosterQuery.retryNow(),this._loadFirst()}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._leaveTimer),this._unsubscribeOutbox?.(),this._unsubscribeOutbox=null,this._outbox=null,this._first.dispose(),this._more.dispose(),this._rosterQuery.dispose(),this._preloader.dispose()}willUpdate(e){let{hass:t,entryId:n}=this;t&&n&&(this._joinOutbox(ni(t,n)),e.has("hass")&&this._noticeConnection(t.connected!==!1)),this._open&&(this._loadRoster(),this._foldPages(),this._prefetch())}updated(){let e=this.renderRoot.querySelector("dialog");if(e&&this._open&&!e.open&&e.showModal(),e&&!this._open&&e.open&&e.close(),!this._open){this._preloader.sync(void 0,void 0,[]);return}this._warmUp(),this._moveFocus()}_joinOutbox(e){e!==this._outbox&&(this._unsubscribeOutbox?.(),this._outbox=e,this._unsubscribeOutbox=e.subscribe(t=>this._onOutbox(t)))}_onOutbox(e){e.type==="change"?this.requestUpdate():e.type==="delivered"&&this._delivered(e.result)}_hidden(){let e=new Set,t=this.mode==="doubts"?this._outbox?.pendingDoubtLabels():this._outbox?.pendingReviewLabels();for(let[n,s]of t??[])s!=="follow"&&e.add(n);return e}_delivered(e){if(e.kind!=="photo"||!this._open||!this._queue)return;let t=e.sample.uid,n=this._queue.items.find(o=>o.sample.uid===t);if(!n||!this._queue.answers.has(t))return;let s=Pp(e.visit,n.visit.start,this._asked);s&&(this._asked.add(s.visitUid),this._ateQueue=[...this._ateQueue,s])}_call(e){let t=this.hass?.callWS;return t?t(e):Promise.reject(new Error("Not connected."))}_fetchPage(e){let t=this.entryId;return!this.hass?.callWS||!t?Promise.reject(new Error("Not connected.")):Cn(n=>this._call(n),t,e,void 0,this.mode)}_loadRoster(){let e=this.entryId;this.cats.length>0||!e||!this.hass?.callWS||this._rosterQuery.sync(e,()=>this._call({type:"kibble/cats",entry_id:e}))}_foldPages(){let e=this._first.state.data;if(e&&e!==this._foldedFirst){this._foldedFirst=e,this._requestedCursor=void 0;let n=!this._queue||this._queue.history.length===0;this._queue=n?No(e,this._hidden()):Bo(this._queue,e,this._hidden())}let t=this._more.state.data;t&&t!==this._foldedMore&&(this._foldedMore=t,this._queue&&(this._queue=Bo(this._queue,t,this._hidden())))}_prefetch(){let e=this._queue;if(!e||!kp(e)||!this.hass?.callWS||!this.entryId)return;let t=e.cursor;this._requestedCursor===t||this._more.state.loading||(this._requestedCursor=t,this._more.refresh(()=>this._fetchPage(t)))}_noticeConnection(e){if(e&&!this._connected&&this._open)for(let t of[this._first,this._more,this._rosterQuery])t.state.error!==null&&t.retryNow();this._connected=e}_warmUp(){let e=this._queue,t=e&&this._view()==="photo"?ge(e):null;if(!e||!t){this._preloader.sync(void 0,void 0,[]);return}this._preloader.sync(this.hass,this.cache,[Yo(t.sample),Qi(t).asset,...qo(e,Db).map(n=>Yo(n.sample))])}_roster(){return this.cats.length?this.cats:this._rosterQuery.state.data?.cats??[]}_options(){return An(this._roster())}_rosterPending(){return this.cats.length===0&&this._rosterQuery.state.data===null}_reconnecting(){return this._queue!==null&&(this._first.state.error!==null||this._more.state.error!==null)}_choose(e,t){let n=this._queue,s=n?ge(n):null,o=this._outbox;if(!n||!s||!o||this._view()!=="photo")return;let a=this._roster(),d=this._options().find(p=>p.id===e);if(!d)return;let u=d.kind==="cat"?a.filter(p=>p.name===d.cat):d.kind==="both"?a:[],h=d.kind==="cat"||d.kind==="both"?"up":"down";d.kind==="cat"&&a.length===2&&(h=a[0]?.name===d.cat?"left":"right"),o.enqueue({kind:"photo",sampleUid:s.sample.uid,label:d.value,...this.mode==="doubts"?{checked:!0}:{}}),this._leaving={photo:s,side:t??h,label:d.kind==="both"?"Both cats":d.kind==="skip"?"Not used":d.text,cats:u},clearTimeout(this._leaveTimer),this._leaveTimer=setTimeout(()=>{this._leaving=null},Kp),this._queue=Cp(n,d.value),this._scene=!1,this._imageFailed=!1,Y(Uo(this._queue)?"success":"light")}_run(e){e.type==="undo"?this._undo():e.type==="scene"?this._toggleScene():e.type==="keep"?this._keep():this._choose(e.optionId)}async _moveFocus(){let e=this._queue?ge(this._queue):null,t=this._view()+":"+(e?.sample.uid??"")+":"+(this._ateQueue[0]?.visitUid??"");if(t===this._focusedKey)return;this._focusedKey=t;let s=this.renderRoot.querySelector("[data-autofocus]")??this.renderRoot.querySelector(".answers");s instanceof Zi&&await s.updateComplete,t===this._focusedKey&&s?.focus({preventScroll:!0})}_sceneBoxes(e){let{sample:t,visit:n}=e;if(!n.in_scene||!t.box)return[];let s=t.peers.map((o,a)=>({key:`peer-${a}`,box:o,tone:"peer",emphasis:"dim"}));return s.push({key:"this",box:t.box,tone:"cat",emphasis:"selected",color:"var(--primary-color, #03a9f4)"}),s}_swipeEnabled(){return this._view()==="photo"&&!this._scene&&this._roster().length===2}_view(){let e=this._queue;return!e||this._rosterPending()?e===null&&this._first.state.error!==null||this._rosterPending()&&this._rosterQuery.state.error!==null?"error":"loading":this._ateQueue.length>0?"ate":ge(e)?"photo":Uo(e)?"caught-up":"loading"}render(){return l`
      <dialog aria-label=${this.mode==="doubts"?"Double-check photos":"Check photos"} @cancel=${this._onCancel} @keydown=${this._onKeydown}>
        ${this._open?this._renderFrame():c}
      </dialog>
    `}_renderFrame(){let e=this._view(),t=this._queue,n=t&&e==="photo"?ge(t):null;return l`
      <div class="frame" @click=${this._onFrameClick}>
        <div class="panel view-${e}">
          ${this._renderTop(e,t)}
          <div class="stage">${this._renderStage(e,t,n)}</div>
          <div class="answers" tabindex="-1" role="group" aria-label=${e==="ate"?this.deviceMode==="fountain"?"Who drank?":"Who ate?":"Who is in this photo?"}>${this._renderAnswers(e,n)}</div>
          ${this._renderFooter(e,t)}
          <p class="sr-only" aria-live="polite">${n?this._spoken(n):""}</p>
        </div>
      </div>
    `}_locale(){return this.hass?.locale?.language??this.hass?.language}_spoken(e){let t=oi(e.sample),n=$n(e);return`Photo, ${zn(e.visit,new Date,this._locale(),this.deviceMode)}.${n?" "+n+".":t?" "+t+".":""}`}_renderTop(e,t){let n=t&&e==="photo"?Tp(Sp(t),this._locale()):null;return l`
      <header class="top">
        <div class="head">
          <div class="titles">
            <h2 class="title">${this.mode==="doubts"?"Double-check":"Check photos"}</h2>
            ${n?l`<span class="count">${n}</span>`:c}
          </div>
          <button type="button" class="icon-btn" aria-label="Close" @click=${this._close}>${_("close")}</button>
        </div>
        ${this._renderNotices()}
      </header>
    `}_renderNotices(){let e=this._outbox,t=e?.size??0,n=e?.drops??[];return l`
      <div class="notices">
        ${n.length>0?l`<div class="notice" role="status"><span class="notice-text">${Tn(n)}</span><button type="button" class="pill-btn" @click=${()=>e?.clearDrops()}>OK</button></div>`:c}
        ${t>0?l`<div class="notice" role="status"><span class="notice-text">${Io(t)}</span><button type="button" class="pill-btn" @click=${()=>e?.sendNow()}>Send now</button></div>`:c}
        ${this._reconnecting()?l`<div class="notice quiet" role="status"><span class="spin">${_("refresh")}</span><span class="notice-text">Reconnecting\u2026</span></div>`:c}
        <kibble-learning-line .hass=${this.hass} .entryId=${this.entryId}></kibble-learning-line>
      </div>
    `}_renderStage(e,t,n){if(e==="loading")return l`<div class="card placeholder" aria-label="Loading photos"></div><p class="when">Loading photos\u2026</p>`;if(e==="error")return l`<div class="result"><span class="result-glyph muted">${_("cloudAlert")}</span><p class="result-line">Couldn\u2019t load photos. Trying again\u2026</p></div>`;if(e==="ate")return l`<div class="result ask">${this._renderAte()}</div>`;if(e==="caught-up"&&t)return this._renderCaughtUp(t);if(!t||!n)return c;let s=[];this._leaving&&this._leaving.photo.sample.uid!==n.sample.uid&&s.push({photo:this._leaving.photo,role:"leaving"}),s.push({photo:n,role:"current"});let o=qo(t,1)[0];return o&&!s.some(a=>a.photo.sample.uid===o.sample.uid)&&s.push({photo:o,role:"next"}),l`
      <div class="deck">${rp(s,a=>a.photo.sample.uid,a=>this._renderCard(a.photo,a.role))}</div>
      <div class="meta">
        <p class="when">
          ${$n(n)?l`<span class="doubt">${$n(n)}</span>`:c}
          <span class="date">${zn(n.visit,new Date,this._locale(),this.deviceMode)}</span>
        </p>
        ${Qi(n).asset?l`<button type="button" class="scene-btn" aria-pressed=${this._scene} @click=${this._toggleScene}>${_(this._scene?"arrowCollapse":"arrowExpand")}<span>${this._scene?"Back to close-up":"See whole picture"}</span></button>`:c}
      </div>
    `}_renderCard(e,t){let n=Yo(e.sample);if(t!=="current"){let u=t==="leaving"?this._leaving:null;return l`
        <div class="card ${t} ${u?"to-"+u.side:""}" aria-hidden="true">
          ${this._renderPhoto(n,"")}
          ${u?l`<span class="stamp shown">${this._renderStampBody(u.cats,u.label)}</span>`:c}
        </div>
      `}let s=this._roster(),o=this._swipeEnabled(),a=s[0],d=s[1];return l`
      <div
        class="card current ${o?"swipeable":""}"
        @pointerdown=${this._onPointerDown}
        @pointermove=${this._onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @image-failed=${()=>{this._imageFailed=!0}}
      >
        ${this._scene?this._renderScene(e):this._renderPhoto(n,zn(e.visit,new Date,this._locale(),this.deviceMode))}
        ${this._imageFailed?l`<div class="photo-error">${_("imageBroken")}<span>Photo didn\u2019t load</span><button type="button" class="pill-btn" @click=${this._retryImage}>Retry</button></div>`:c}
        ${o&&a&&d?l`
              <span class="stamp left">${this._renderStampBody([a],a.name)}</span>
              <span class="stamp right">${this._renderStampBody([d],d.name)}</span>
              <span class="swipe-hint left" aria-hidden="true">${_("chevronLeft")}<kibble-avatar .hass=${this.hass} .name=${a.name} .colorIndex=${a.color} .asset=${a.avatar} .cache=${this.cache}></kibble-avatar></span>
              <span class="swipe-hint right" aria-hidden="true"><kibble-avatar .hass=${this.hass} .name=${d.name} .colorIndex=${d.color} .asset=${d.avatar} .cache=${this.cache}></kibble-avatar>${_("chevronRight")}</span>
            `:c}
      </div>
    `}_renderPhoto(e,t){return e?l`<kibble-image eager fit="contain" .hass=${this.hass} .cache=${this.cache} .asset=${e} alt=${t}></kibble-image>`:l`<span class="no-photo">${it()}</span>`}_renderScene(e){let{asset:t,exact:n}=Qi(e);return l`
      <div class="scene">
        <div class="scene-frame">
          ${this._renderPhoto(t,"The whole picture")}
          <kibble-box-overlay .boxes=${this._sceneBoxes(e)} .hass=${this.hass} .cache=${this.cache}></kibble-box-overlay>
        </div>
        ${n?c:l`<p class="scene-note">${Ep}</p>`}
      </div>
    `}_renderStampBody(e,t){return l`
      <span class="stamp-body ${e.length?"":"bare"}" style=${e.length===1?`--stamp-color:${q(e[0].color)}`:""}>
        ${e.map(n=>l`<kibble-avatar .hass=${this.hass} .name=${n.name} .colorIndex=${n.color} .asset=${n.avatar} .cache=${this.cache}></kibble-avatar>`)}
        <span>${t}</span>
      </span>
    `}_renderAte(){return l`<kibble-who-ate
      .hass=${this.hass}
      .cache=${this.cache}
      .question=${this._ateQueue[0]??null}
      .roster=${this._roster()}
      .deviceMode=${this.deviceMode}
      hotkeys
      skippable
      @ate-chosen=${this._onAteChosen}
      @ate-skipped=${this._onAteSkipped}
    ></kibble-who-ate>`}_renderCaughtUp(e){let t=this._roster(),n=sp(e.answers.values(),t.map(d=>d.name)),s=op(n),o=this.mode==="doubts",a=o?Kc(Wc(e.items,e.answers),this._locale()):ap(n.total,this._locale());return l`
      <div class="result">
        <span class="result-glyph done">${_("check")}</span>
        <p class="result-big">All caught up</p>
        <p class="result-line">${n.total>0?a:o?"Nothing left to double-check.":"Every photo has an answer."}</p>
        ${s.length?l`<ul class="tallies">
              ${s.map(d=>{let u=d.kind==="cat"?t.find(h=>h.name===d.cat):void 0;return l`
                  <li class="tally ${d.kind}" style=${u?`--tally-color:${q(u.color)}`:""}>
                    ${d.kind==="cat"?l`<kibble-avatar .hass=${this.hass} .name=${d.text} .colorIndex=${u?.color??null} .asset=${u?.avatar??null} .cache=${this.cache}></kibble-avatar>`:d.kind==="both"?l`<span class="tally-glyph pair">${t.slice(0,2).map(h=>l`<kibble-avatar .hass=${this.hass} .name=${h.name} .colorIndex=${h.color} .asset=${h.avatar} .cache=${this.cache}></kibble-avatar>`)}</span>`:l`<span class="tally-glyph">${_(d.kind==="not_a_cat"?"cancel":"eyeOff")}</span>`}
                    <span class="tally-text"><span class="tally-name">${d.text}</span><span class="tally-sub">${ne(d.count,"photo","photos",this._locale())}</span></span>
                  </li>
                `})}
            </ul>`:c}
      </div>
    `}_renderAnswers(e,t){if(e==="error")return l`<div class="actions"><button type="button" class="primary-btn" data-autofocus @click=${this._loadFirst}>Retry</button></div>`;if(e==="caught-up")return l`<div class="actions"><button type="button" class="primary-btn" data-autofocus @click=${this._close}>Done</button></div>`;if(e!=="photo"||!t)return c;let n=this._roster(),s=this._options(),o=this.mode==="doubts"?t.doubt:void 0,a=o?si(o.label):null,d=o?Ki({guess:o.model_says},s):Ki(t.sample,s),u=o?oi({guess:o.model_says,guess_confidence:o.model_probability}):oi(t.sample),h=p=>{let f=p.id===a?"selected":p.id===d?"suggested":"neutral",m=p.kind==="cat"?n.filter(b=>b.name===p.cat):p.kind==="both"?n:[];return l`<kibble-choice
        .hass=${this.hass}
        .cache=${this.cache}
        .label=${p.text}
        .cats=${m}
        .icon=${p.kind==="not_a_cat"?"cancel":p.kind==="skip"?"eyeOff":null}
        .state=${f}
        .hint=${p.hotkey}
        .caption=${f==="suggested"?u:f==="selected"?"Your answer":p.hint}
        ?data-autofocus=${o?f==="selected":f==="suggested"}
        @click=${()=>this._choose(p.id)}
      ></kibble-choice>`};return l`
      <div class="answer-row cats">${s.filter(p=>p.kind==="cat").map(h)}</div>
      <div class="answer-row others">${s.filter(p=>p.kind!=="cat").map(h)}</div>
    `}_renderFooter(e,t){if(e!=="photo"&&e!=="caught-up")return c;let n=t!==null&&Hn(t)!==null;return l`
      <footer class="footer">
        <button type="button" class="plain-btn undo" ?disabled=${!n} @click=${this._undo}>${_("undo")}<span>Undo</span><kbd aria-hidden="true">Z</kbd></button>
        ${this.mode==="doubts"&&e==="photo"?l`<button type="button" class="plain-btn undo keep" @click=${this._keep}>${_("check")}<span>Keep my answer</span><kbd aria-hidden="true">K</kbd></button>`:c}
      </footer>
    `}static{this.styles=x`
    :host {
      display: contents;
    }
    dialog {
      inset: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      max-height: none;
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      overflow: hidden;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.6);
    }
    .frame {
      container: review / size;
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
    }
    .panel {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr) auto auto;
      grid-template-areas: "top" "stage" "answers" "footer";
      gap: 12px;
      padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
      background: var(--ha-dialog-surface-background, var(--ha-card-background, var(--card-background-color, #fff)));
      --kibble-choice-height: 64px;
    }
    .top {
      grid-area: top;
      min-width: 0;
    }
    .head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 8px;
    }
    .titles {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: 12px;
      min-width: 0;
    }
    .title {
      margin: 0;
      font-size: 22px;
      font-weight: 500;
      line-height: 1.2;
    }
    .count {
      font-size: 14px;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    .notices {
      display: flex;
      flex-direction: column;
    }
    .notices > * {
      margin-top: 6px;
    }
    .notice {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 36px;
      font-size: 13px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }
    .notice-text {
      flex: 1;
      min-width: 0;
    }
    .notice.quiet {
      min-height: 0;
    }
    .notice .spin {
      display: inline-flex;
      font-size: 16px;
    }
    .icon-btn {
      width: 48px;
      height: 48px;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: none;
      color: var(--primary-text-color);
      font-size: 24px;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 90ms ease-out;
    }
    .icon-btn:active {
      transform: scale(0.92);
    }

    /* ---- Stage ---- */
    .stage {
      grid-area: stage;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .deck {
      position: relative;
      flex: 1;
      min-height: 0;
    }
    .card {
      position: absolute;
      inset: 0;
      overflow: hidden;
      border-radius: var(--ha-card-border-radius, 12px);
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
      transition:
        transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
        opacity 220ms ease-out;
    }
    .card.placeholder {
      position: relative;
      flex: 1;
    }
    .card.next {
      z-index: 1;
      transform: translateY(8px) scale(0.95);
      opacity: 0.5;
    }
    .card.current {
      z-index: 2;
      transform: translate3d(var(--dx, 0px), 0, 0) rotate(var(--tilt, 0deg));
    }
    .card.swipeable {
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }
    /* The photo never takes the pointer itself: a mouse drag on an <img> would start the
       browser's own image drag and cancel the swipe. */
    .card kibble-image {
      pointer-events: none;
    }
    .card.dragging {
      transition: none;
      cursor: grabbing;
    }
    .card.leaving {
      z-index: 3;
      pointer-events: none;
      animation: kibble-review-leave-up ${Kp}ms ease-in forwards;
    }
    .card.leaving.to-left {
      animation-name: kibble-review-leave-left;
    }
    .card.leaving.to-right {
      animation-name: kibble-review-leave-right;
    }
    .card.leaving.to-down {
      animation-name: kibble-review-leave-down;
    }
    @keyframes kibble-review-leave-left {
      from {
        transform: translate3d(var(--dx, 0px), 0, 0) rotate(var(--tilt, 0deg));
        opacity: 1;
      }
      to {
        transform: translate3d(-110%, 0, 0) rotate(-12deg);
        opacity: 0;
      }
    }
    @keyframes kibble-review-leave-right {
      from {
        transform: translate3d(var(--dx, 0px), 0, 0) rotate(var(--tilt, 0deg));
        opacity: 1;
      }
      to {
        transform: translate3d(110%, 0, 0) rotate(12deg);
        opacity: 0;
      }
    }
    @keyframes kibble-review-leave-up {
      to {
        transform: translate3d(0, -24%, 0) scale(0.92);
        opacity: 0;
      }
    }
    @keyframes kibble-review-leave-down {
      to {
        transform: translate3d(0, 16%, 0) scale(0.92);
        opacity: 0;
      }
    }
    .no-photo {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    }
    .no-photo svg {
      width: 96px;
      height: 96px;
    }
    .photo-error {
      position: absolute;
      inset: 0;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      font-size: 14px;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
    }
    .photo-error svg {
      width: 32px;
      height: 32px;
      fill: currentColor;
      opacity: 0.6;
    }
    /* The whole camera picture, framed the way the event sheet frames it (16:10) so the boxes
       it draws land on the right animals. */
    .scene {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      container-type: size;
      background: #000;
    }
    .scene-note {
      position: absolute;
      left: 50%;
      bottom: 8px;
      transform: translateX(-50%);
      margin: 0;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
      font-size: 13px;
      white-space: nowrap;
    }
    .scene-frame {
      position: relative;
      width: min(100cqw, 160cqh);
      aspect-ratio: 1.6;
    }
    .meta {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 48px;
    }
    .when {
      margin: 0;
      min-width: 0;
      font-size: 14px;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    .when .doubt {
      display: block;
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .scene-btn {
      flex: none;
      min-height: 48px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 12px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--primary-color, #03a9f4);
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .scene-btn svg {
      font-size: 20px;
    }
    .stamp {
      position: absolute;
      top: 16px;
      left: 0;
      right: 0;
      display: flex;
      justify-content: center;
      opacity: 0;
      pointer-events: none;
    }
    .stamp.shown {
      opacity: 1;
    }
    .card[data-side="left"] .stamp.left,
    .card[data-side="right"] .stamp.right {
      opacity: var(--swipe, 0);
    }
    .stamp-body {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px 6px 6px;
      border-radius: 999px;
      border: 2px solid var(--stamp-color, var(--secondary-text-color));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-size: 16px;
      font-weight: 500;
      --kibble-avatar-size: 36px;
    }
    .stamp-body.bare {
      padding-left: 16px;
    }
    .stamp-body kibble-avatar + kibble-avatar {
      margin-left: -20px;
    }
    .card[data-armed] .stamp-body {
      background: color-mix(in srgb, var(--stamp-color, var(--secondary-text-color)) 24%, var(--card-background-color, #fff));
    }
    .swipe-hint {
      display: none;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      align-items: center;
      padding: 4px;
      border-radius: 999px;
      font-size: 20px;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--card-background-color, #fff) 86%, transparent);
      pointer-events: none;
      --kibble-avatar-size: 28px;
    }
    .swipe-hint.left {
      left: 8px;
    }
    .swipe-hint.right {
      right: 8px;
    }
    /* The swipe hint is for fingers; with a mouse the buttons and keys are the way in. */
    @media (pointer: coarse) {
      .swipe-hint {
        display: inline-flex;
      }
      .card.dragging .swipe-hint {
        opacity: 0;
      }
    }

    /* ---- Result cards (all caught up, a question, an error) ---- */
    .result {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      text-align: center;
    }
    .result.ask {
      align-items: stretch;
      justify-content: flex-end;
      text-align: left;
    }
    .result-glyph {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 36px;
    }
    .result-glyph.done {
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .result-glyph.muted {
      color: color-mix(in srgb, var(--primary-text-color) 32%, transparent);
    }
    .result-big {
      margin: 0;
      font-size: 34px;
      font-weight: 500;
      line-height: 1.1;
    }
    .result-line {
      margin: 0;
      font-size: 16px;
      color: var(--secondary-text-color);
    }
    .tallies {
      list-style: none;
      margin: 12px 0 0;
      padding: 0;
      width: min(100%, 420px);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .tally {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      text-align: left;
      background: color-mix(in srgb, var(--tally-color, var(--primary-text-color)) 10%, transparent);
      --kibble-avatar-size: 48px;
    }
    .tally-glyph {
      width: 48px;
      height: 48px;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      color: var(--secondary-text-color);
    }
    .tally-glyph.pair {
      --kibble-avatar-size: 32px;
    }
    .tally-glyph.pair kibble-avatar + kibble-avatar {
      margin-left: -12px;
    }
    .tally-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .tally-name {
      font-size: 16px;
      font-weight: 500;
    }
    .tally-sub {
      font-size: 14px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }

    /* ---- Answers ---- */
    .answers {
      grid-area: answers;
      display: flex;
      flex-direction: column;
      gap: 8px;
      outline: none;
    }
    .answer-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
      gap: 8px;
    }
    .answer-row.others {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    /* "Don't use" sits alone on the last row when the answers before it are an odd number. */
    .answer-row.others > :last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .primary-btn,
    .plain-btn {
      min-height: 56px;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 0 24px;
      border: 0;
      border-radius: 8px;
      font: inherit;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 90ms ease-out;
    }
    .primary-btn {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .plain-btn {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      color: var(--primary-text-color);
    }
    .primary-btn:active:not(:disabled),
    .plain-btn:active:not(:disabled) {
      transform: scale(0.97);
    }
    .primary-btn:disabled,
    .plain-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }

    /* ---- Footer ---- */
    .footer {
      grid-area: footer;
      display: flex;
      align-items: center;
      min-height: 48px;
    }
    .plain-btn.undo {
      min-height: 48px;
      padding: 0 16px 0 12px;
      font-size: 14px;
      background: none;
    }
    .plain-btn.keep {
      margin-left: auto;
    }
    .plain-btn.undo svg {
      font-size: 20px;
    }
    kbd {
      display: none;
      min-width: 18px;
      box-sizing: border-box;
      padding: 1px 4px;
      border-radius: 4px;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 24%, transparent);
      font: inherit;
      font-size: 12px;
      line-height: 14px;
      text-align: center;
      color: var(--secondary-text-color);
    }
    @media (hover: hover) and (pointer: fine) {
      kbd {
        display: inline-block;
      }
    }
    .pill-btn {
      flex: none;
      min-height: 36px;
      padding: 0 12px;
      border: 0;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* A screen with nothing in its footer gives the row back (the two-pane layout below keeps its own). */
    @container review (max-width: 699px) {
      .panel.view-loading,
      .panel.view-error,
      .panel.view-ate {
        grid-template-rows: auto minmax(0, 1fr) auto;
        grid-template-areas: "top" "stage" "answers";
      }
    }

    /* ---- Two panes: tablet and desktop ---- */
    @container review (min-width: 700px) {
      .panel {
        width: min(1200px, 100cqw - 48px);
        height: min(840px, 100cqh - 48px);
        border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 12px));
        grid-template-columns: minmax(0, 1fr) clamp(280px, 32cqw, 380px);
        grid-template-rows: auto minmax(0, 1fr) auto;
        grid-template-areas: "stage top" "stage answers" "stage footer";
        column-gap: 16px;
        padding: 16px;
        --kibble-choice-height: 56px;
      }
      .answers {
        overflow-y: auto;
        align-content: start;
        padding: 2px;
      }
      .answer-row,
      .answer-row.others {
        grid-template-columns: minmax(0, 1fr);
      }
      .answer-row.others > :last-child:nth-child(odd) {
        grid-column: auto;
      }
      .titles {
        flex-direction: column;
        align-items: flex-start;
        row-gap: 2px;
      }
    }
    @container review (min-width: 700px) and (max-height: 520px) {
      .panel {
        width: 100%;
        height: 100%;
        border-radius: 0;
        padding: max(8px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
        gap: 8px;
        --kibble-choice-height: 60px;
      }
      /* Too short for five stacked answers: back to rows, so none scrolls away. */
      .answer-row {
        grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
      }
      .answer-row.others {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .answer-row.others > :last-child:nth-child(odd) {
        grid-column: 1 / -1;
      }
      .title {
        font-size: 16px;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .card.placeholder {
        animation: kibble-review-pulse 1.2s ease-in-out infinite alternate;
      }
      .result-glyph.done {
        animation: kibble-review-pop 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .tally {
        animation: kibble-review-rise 220ms cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
      }
      .tally:nth-child(2) {
        animation-delay: 60ms;
      }
      .tally:nth-child(3) {
        animation-delay: 120ms;
      }
      .notice .spin svg {
        animation: kibble-review-spin 0.9s linear infinite;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .card,
      .icon-btn,
      .primary-btn,
      .plain-btn {
        transition: opacity 120ms linear;
      }
      .card.current,
      .card.next {
        transform: none;
      }
      .card.next {
        opacity: 0;
      }
      .card.leaving,
      .card.leaving.to-left,
      .card.leaving.to-right,
      .card.leaving.to-down {
        animation: kibble-review-fade 120ms linear forwards;
      }
      .icon-btn:active,
      .primary-btn:active:not(:disabled),
      .plain-btn:active:not(:disabled) {
        transform: none;
      }
    }
    @keyframes kibble-review-fade {
      to {
        opacity: 0;
      }
    }
    @keyframes kibble-review-pulse {
      from {
        opacity: 0.5;
      }
      to {
        opacity: 1;
      }
    }
    @keyframes kibble-review-pop {
      0% {
        transform: scale(0.4);
        opacity: 0;
      }
      60% {
        transform: scale(1.12);
        opacity: 1;
      }
      100% {
        transform: scale(1);
      }
    }
    @keyframes kibble-review-rise {
      from {
        transform: translateY(8px);
        opacity: 0;
      }
      to {
        transform: none;
        opacity: 1;
      }
    }
    @keyframes kibble-review-spin {
      to {
        transform: rotate(360deg);
      }
    }
  `}};customElements.define("kibble-review-queue",Zo);var Xo=class extends y{constructor(){super();this._remaining=null;this._doubts=null;this._generation=0;this._stopListening=null;this._outbox=null;this._unsubscribeOutbox=null;this._loadCount=()=>{let e=this.hass?.callWS,t=this.entryId;if(!e||!t)return;this._countedEntry=t;let n=++this._generation;qc(e,t).then(s=>{n===this._generation&&(this._remaining=s)},()=>{}),this.variant!=="chip"&&Uc(e,t).then(s=>{n===this._generation&&(this._doubts=s)},()=>{})};this.deviceMode="feeder",this.cats=[],this.variant="bar"}static{this.properties={hass:{attribute:!1},entryId:{type:String},deviceMode:{type:String},cats:{attribute:!1},cache:{attribute:!1},variant:{type:String,reflect:!0},revision:{attribute:!1},_remaining:{state:!0},_doubts:{state:!0}}}open(e="photos"){this.renderRoot.querySelector(`kibble-review-queue[mode="${e}"]`)?.show()}connectedCallback(){super.connectedCallback(),this._stopListening=ri(()=>this.entryId,()=>this._loadCount())}disconnectedCallback(){super.disconnectedCallback(),this._stopListening?.(),this._stopListening=null,this._unsubscribeOutbox?.(),this._unsubscribeOutbox=null,this._outbox=null,this._generation++}willUpdate(e){let{hass:t,entryId:n}=this;t&&n&&this._joinOutbox(ni(t,n)),!!(t?.callWS&&n)&&(n!==this._countedEntry||e.has("revision"))&&this._loadCount()}_joinOutbox(e){e!==this._outbox&&(this._unsubscribeOutbox?.(),this._outbox=e,this._unsubscribeOutbox=e.subscribe(()=>this.requestUpdate()))}_waitingCount(){let e=[...this._outbox?.pendingReviewLabels().values()??[]].filter(t=>t!=="follow").length;return Math.max(0,(this._remaining??0)-e)}_doubtCount(){return Math.max(0,(this._doubts??0)-(this._outbox?.pendingDoubtLabels().size??0))}render(){let e=this._waitingCount(),t=e>0?`Check photos, ${ne(e,"photo","photos")} waiting`:"Check photos",n=this.variant==="chip"?0:this._doubtCount();return l`
      ${this.variant==="chip"?e>0?l`<button type="button" class="chip" aria-label=${t} @click=${()=>this.open()}>${_("helpCircle")}<span>${e} to check</span></button>`:c:l`<button type="button" class="bar" aria-label=${t} @click=${()=>this.open()}>
            <span class="bar-glyph">${_("helpCircle")}</span>
            <span class="bar-label">Check photos</span>
            ${e>0?l`<span class="badge">${e}</span>`:c}
            <span class="bar-chevron">${_("chevronRight")}</span>
          </button>`}
      ${n>0?l`<button type="button" class="sub" aria-label=${`Double-check, ${Gc(n)}`} @click=${()=>this.open("doubts")}>
            <span class="bar-glyph">${_("check")}</span>
            <span class="bar-label">Double-check</span>
            <span class="sub-count">${n}</span>
            <span class="bar-chevron">${_("chevronRight")}</span>
          </button>`:c}
      <kibble-review-queue mode="photos" .deviceMode=${this.deviceMode} .hass=${this.hass} .entryId=${this.entryId} .cats=${this.cats} .cache=${this.cache} @review-closed=${this._loadCount}></kibble-review-queue>
      ${this.variant==="chip"?c:l`<kibble-review-queue mode="doubts" .deviceMode=${this.deviceMode} .hass=${this.hass} .entryId=${this.entryId} .cats=${this.cats} .cache=${this.cache} @review-closed=${this._loadCount}></kibble-review-queue>`}
    `}static{this.styles=x`
    :host {
      display: block;
    }
    :host([variant="chip"]) {
      display: contents;
    }
    button {
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 90ms ease-out;
    }
    button:active {
      transform: scale(0.97);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .bar {
      width: 100%;
      min-height: 48px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 8px 8px 12px;
      border: 0;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      color: var(--primary-text-color);
      font-size: 14px;
      text-align: left;
    }
    .bar-glyph {
      display: flex;
      font-size: 24px;
      color: var(--secondary-text-color);
    }
    .bar-label {
      flex: 1;
      min-width: 0;
      font-weight: 500;
    }
    .badge {
      min-width: 24px;
      box-sizing: border-box;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      font-size: 12px;
      font-weight: 500;
      line-height: 20px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .bar-chevron {
      display: flex;
      font-size: 24px;
      color: var(--secondary-text-color);
    }
    /* The quiet second row: no fill, smaller, a plain number, so the main row stays the one to tap. */
    .sub {
      width: 100%;
      min-height: 44px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 2px;
      padding: 4px 8px 4px 12px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--secondary-text-color);
      font-size: 13px;
      text-align: left;
    }
    .sub .bar-glyph {
      font-size: 20px;
    }
    .sub .bar-label {
      font-weight: 400;
    }
    .sub-count {
      font-variant-numeric: tabular-nums;
    }
    .chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px 6px 8px;
      border: 0;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: inherit;
      font-weight: 500;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .chip svg {
      font-size: 18px;
    }
    /* The pill is small on the video; this keeps its tap target at 44px. */
    .chip::after {
      content: "";
      position: absolute;
      inset: -8px -4px;
    }
    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }
      button:active {
        transform: none;
      }
    }
  `}};customElements.define("kibble-review-entry",Xo);var Rh=qf(Mh(),1),Xa,Ja;function tl(i,r){if(Xa!==void 0)return Xa??void 0;i.callWS&&(Ja??=i.callWS({type:"config_entries/get",domain:"scrypted"}).then(e=>{let t=e.find(n=>n.state==="loaded")??e[0];Xa=t?t.entry_id.toLowerCase():null}).catch(()=>{Ja=void 0}),Ja.then(()=>r?.()))}var yv=5*60*1e3;function xv(i){let r=window,e=r.__scryptedProxySession??={},t=()=>{let n=i.fetchWithAuth?i.fetchWithAuth("/api/scrypted_session",{method:"POST"}):fetch("/api/scrypted_session",{method:"POST",headers:{Authorization:`Bearer ${i.auth?.data.access_token??""}`}});return e.ready=n.then(s=>{if(!s.ok)throw new Error(`Scrypted session refused (${s.status})`)}).catch(s=>{throw e.ready=void 0,s}),e.ready};return e.timer||(e.timer=window.setInterval(()=>void t().catch(()=>{}),yv),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&t().catch(()=>{})})),e.ready??t()}var wv={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1,sampleRate:48e3};function kv(i){if(!i)return;let r=i;try{"playoutDelayHint"in r&&(r.playoutDelayHint=0)}catch{}try{"jitterBufferTarget"in r&&(r.jitterBufferTarget=0)}catch{}}async function Cv(i=navigator.mediaDevices){try{return await i.getUserMedia({audio:wv,video:!1})}catch(r){if(r instanceof DOMException&&(r.name==="NotAllowedError"||r.name==="NotFoundError"))throw r;return await i.getUserMedia({audio:!0,video:!1})}}var el=class{constructor(){this.options={proxy:!0,userAgent:navigator.userAgent,capabilities:{audio:RTCRtpReceiver.getCapabilities?.("audio")??{codecs:[],headerExtensions:[]},video:RTCRtpReceiver.getCapabilities?.("video")??{codecs:[],headerExtensions:[]}},screen:{devicePixelRatio:window.devicePixelRatio,width:screen.width,height:screen.height}};this.__proxy_props={options:this.options}}async getOptions(){return this.options}createPeerConnection(r){if(this.pc)return this.pc;let e=new RTCPeerConnection(r.configuration);this.pc=e,e.addEventListener("iceconnectionstatechange",()=>{["disconnected","failed","closed"].includes(e.iceConnectionState)&&this.onClosed?.()});let t=new MediaStream;if(e.addEventListener("track",n=>{kv(n.receiver),t.addTrack(n.track),this.onTrack?.(t)}),r.datachannel&&e.createDataChannel(r.datachannel.label,r.datachannel.dict),r.audio){let n=e.addTransceiver("audio",r.audio);(r.audio.direction==="sendrecv"||r.audio.direction==="sendonly")&&(this.microphone=n.sender)}return r.video&&e.addTransceiver("video",r.video),e}async createLocalDescription(r,e,t){let n=this.createPeerConnection(e),s=new Promise(u=>{n.onicecandidate=h=>{h.candidate?t?.(JSON.parse(JSON.stringify(h.candidate))):u()},n.onicegatheringstatechange=()=>{n.iceGatheringState==="complete"&&u()}}),o=r==="offer"?await n.createOffer({offerToReceiveAudio:!!e.audio,offerToReceiveVideo:!!e.video}):await n.createAnswer(),a=n.setLocalDescription(o);if(t)return{type:o.type,sdp:o.sdp};await a,await s;let d=n.localDescription??o;return{type:d.type,sdp:d.sdp}}async setRemoteDescription(r,e){await this.createPeerConnection(e).setRemoteDescription(r)}async addIceCandidate(r){await this.pc?.addIceCandidate(r)}async endSession(){}async setMicrophone(r){if(!this.microphone)throw new Error("this stream has no return-audio channel");if(r&&!this.micTrack){let e=await Cv();this.micTrack=e.getAudioTracks()[0],await this.microphone.replaceTrack(this.micTrack)}this.micTrack&&(this.micTrack.enabled=r)}close(){this.micTrack?.stop(),this.pc?.getSenders().forEach(r=>r.track?.stop()),this.pc?.close(),this.pc=void 0}},bs=class{constructor(r){this.state="idle";this.hasIntercom=!1;this.onChange=r}async open(r,e,t){this.close(),this.setState("connecting");try{await xv(t);let n=`${location.origin}/api/scrypted/${r.entryId}/`,s=await(0,Rh.connectScryptedClient)({baseUrl:n,pluginId:"@scrypted/core",clientName:"kibble-card"});this.client=s;let o=s.systemManager.getDeviceById(r.deviceId);if(!o)throw new Error(`Scrypted has no device ${r.deviceId}`);let a=o.interfaces??[];if(!a.includes("RTCSignalingChannel"))throw new Error(`${o.name} has no WebRTC channel in Scrypted`);this.hasIntercom=a.includes("Intercom");let d=new el;this.session=d,d.onTrack=h=>{e.srcObject!==h&&(e.srcObject=h,e.play().catch(()=>{})),this.setState("live")},d.onClosed=()=>{this.session===d&&this.fail("stream disconnected")};let u=o;this.control=await u.startRTCSignalingSession(d)}catch(n){throw this.fail(n instanceof Error?n.message:String(n)),n}}async talk(r){if(!this.session)throw new Error("not connected");await this.session.setMicrophone(r),await this.control?.setPlayback({audio:r,video:!0})}close(){this.control?.setPlayback({audio:!1,video:!0}).catch(()=>{}),this.control=void 0,this.session?.close(),this.session=void 0,this.client?.disconnect?.(),this.client=void 0,this.state!=="idle"&&this.setState("idle")}fail(r){this.error=r,this.session?.close(),this.session=void 0,this.setState("error")}setState(r){this.state=r,r!=="error"&&(this.error=void 0),this.onChange()}};function Ih(i,r,e){return i&&r?{kind:"scrypted",deviceId:i,entryId:r}:e?{kind:"ha-camera",entityId:e}:{kind:"none"}}function Oh(i){return Math.min(i*2,3e4)}var hr={visible:!0},$v={visible:!1};function Fh(i){return i.visible?{state:i,consumed:!1}:{state:hr,consumed:!0}}function Dh(i,r){return r?i:$v}function Hh(i,r){return i.visible&&!r}var Tv=8e3,Ev=2e3,Av=6e4,Pv=1e3,Lv=1e4,Mv=1100,Rv=1,Iv=2.4,Ov=64,il=class extends y{constructor(){super();this._starting=!1;this._backoffMs=1e3;this._lastProgress=0;this._hiddenPaused=!1;this._visionQuery=new te(()=>this.requestUpdate());this._watchedStillImg=null;this._live=new bs(()=>{this._tick=(this._tick??0)+1});this._onScryptedLoadedMetadata=()=>{this._applyMute();let e=this.renderRoot.querySelector("#video");e&&this._reportMediaAspect(e.videoWidth,e.videoHeight)};this._onStillImgLoad=e=>{let t=e.target;this._reportMediaAspect(t.naturalWidth,t.naturalHeight)};this._start=async()=>{let e=this.hass?tl(this.hass):void 0;if(!e||!this.scryptedId||!this.hass)return;let t=this.hass;this._starting=!0,this._playing=!0,this._lastProgress=performance.now(),await this.updateComplete;let n=this.renderRoot.querySelector("#video");if(!n){this._starting=!1;return}try{await this._live.open({deviceId:this.scryptedId,entryId:e},n,t),this._reconnecting=!1,this._backoffMs=1e3}catch{this._beginReconnect();return}finally{this._starting=!1}};this._onTimeUpdate=()=>{this._lastProgress=performance.now()};this._checkStall=()=>{this._videoSource().kind==="scrypted"&&(!this._playing||this._reconnecting||document.hidden||performance.now()-this._lastProgress>Tv&&this._beginReconnect())};this._pollVision=()=>{let e=this.hass?.callWS,t=this.entryId;!e||!t||this._visionQuery.refresh(()=>e({type:"kibble/vision/last",entry_id:t}).then(n=>n))};this._onVisibilityChange=()=>{if(this._videoSource().kind==="scrypted"){if(document.hidden){clearTimeout(this._hiddenTimer),this._hiddenTimer=setTimeout(this._pauseForHidden,Av);return}if(clearTimeout(this._hiddenTimer),this._hiddenTimer=void 0,this._hiddenPaused){this._hiddenPaused=!1,this._backoffMs=1e3,this.requestUpdate();return}this._playing&&(this._lastProgress=performance.now())}};this._pauseForHidden=()=>{this._hiddenTimer=void 0,this._videoSource().kind==="scrypted"&&(!this._playing&&!this._reconnecting||(this._hiddenPaused=!0,this._reconnecting=!1,clearTimeout(this._reconnectTimer),this._reconnectTimer=void 0,this._live.close(),this._playing=!1,this._talking=!1))};this._stop=()=>{clearTimeout(this._reconnectTimer),this._reconnectTimer=void 0,clearTimeout(this._hiddenTimer),this._hiddenTimer=void 0,this._live.close(),this._playing=!1,this._talking=!1,this._starting=!1,this._reconnecting=!1,this._hiddenPaused=!1,this._backoffMs=1e3};this._onFrameClick=e=>{if(!this._overlayIdle.visible){this._applyOverlayIdle(Fh(this._overlayIdle).state),this._armIdleTimer(),e.stopPropagation();return}if(this._onOverlayActivity(),e.target.closest?.(".chip")){e.stopPropagation();return}this._expanded||this._expand()};this._collapse=e=>{e?.stopPropagation(),this._onOverlayActivity(),document.removeEventListener("keydown",this._onKeyDown),this._fullscreen&&(document.exitFullscreen?.()??Promise.resolve()).catch(()=>{}),this._expanded=!1};this._onKeyDown=e=>{e.key==="Escape"&&this._collapse()};this._toggleFullscreen=async e=>{if(e.stopPropagation(),this._onOverlayActivity(),this._fullscreen){await(document.exitFullscreen?.()??Promise.resolve()).catch(()=>{});return}let t=this.renderRoot.querySelector("#frame"),n=this.renderRoot.querySelector("#video");try{t?.requestFullscreen?await t.requestFullscreen():n?.webkitEnterFullscreen&&n.webkitEnterFullscreen()}catch{}};this._onFullscreenChange=()=>{let e=this.renderRoot,t=document,n=e.fullscreenElement??e.webkitFullscreenElement??null,s=document.fullscreenElement??t.webkitFullscreenElement??null,o=!1;for(let a=this;a&&s;a=a.host??a.parentNode)if(a===s){o=!0;break}this._fullscreen=n!==null||o};this._toggleMute=()=>{this._onOverlayActivity(),this._muted=!this._muted,this._videoSource().kind==="scrypted"&&this._applyMute()};this._applyMute=()=>{let e=this.renderRoot.querySelector("#video");e&&(e.muted=this._muted,e.play().catch(()=>{}))};this._toggleTalk=async()=>{this._onOverlayActivity();let e=!this._talking;this._talking=e;try{await this._live.talk(e)}catch{e&&(this._talking=!1)}};this._callCats=e=>{if(e.stopPropagation(),this._onOverlayActivity(),this._callingCats||!this.callCatsEntity)return;let t=this.callCatsEntity;this._callingCats=!0,this._pulsingCue=!0,this._cooldownTimer=setTimeout(()=>{this._callingCats=!1},Lv),this._pulseTimer=setTimeout(()=>{this._pulsingCue=!1},Mv),this.hass.callService("button","press",{entity_id:t}).catch(()=>{})};this._onOverlayActivity=()=>{this._applyOverlayIdle(hr),this._armIdleTimer()};this._onFrameFocusIn=e=>{this._onOverlayActivity();let t=e.target;this._controlsFocusVisible=typeof t.matches=="function"&&t.matches(":focus-visible")};this._onFrameFocusOut=e=>{let t=e.relatedTarget,n=this.renderRoot.querySelector("#frame");(!t||!n?.contains(t))&&(this._controlsFocusVisible=!1)};this._onIdleTimerFired=()=>{this._idleTimer=void 0,this._applyOverlayIdle(Dh(this._overlayIdle,this._idlePinned()))};this.cats=[],this._playing=!1,this._talking=!1,this._muted=!0,this._reconnecting=!1,this._expanded=!1,this._fullscreen=!1,this._tick=0,this._callingCats=!1,this._pulsingCue=!1,this._overlayIdle=hr,this._controlsFocusVisible=!1}static{this.properties={hass:{attribute:!1},cameraEntity:{attribute:!1},cats:{attribute:!1},cache:{attribute:!1},scryptedId:{attribute:!1},entryId:{attribute:!1},overlayEntity:{attribute:!1},callCatsEntity:{attribute:!1},externalPin:{attribute:!1},_playing:{state:!0},_talking:{state:!0},_muted:{state:!0},_reconnecting:{state:!0},_expanded:{state:!0},_fullscreen:{state:!0},_tick:{state:!0},_callingCats:{state:!0},_pulsingCue:{state:!0},_overlayIdle:{state:!0},_controlsFocusVisible:{state:!0}}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),document.addEventListener("fullscreenchange",this._onFullscreenChange),document.addEventListener("webkitfullscreenchange",this._onFullscreenChange),this._stallCheckInterval=setInterval(this._checkStall,Ev),this._armIdleTimer()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibilityChange),document.removeEventListener("fullscreenchange",this._onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this._onFullscreenChange),document.removeEventListener("keydown",this._onKeyDown),clearInterval(this._stallCheckInterval),this._stallCheckInterval=void 0,clearInterval(this._visionTimer),this._visionTimer=void 0,clearTimeout(this._cooldownTimer),this._cooldownTimer=void 0,clearTimeout(this._pulseTimer),this._pulseTimer=void 0,clearTimeout(this._idleTimer),this._idleTimer=void 0,this._stop()}_videoSource(){return this.hass?Ih(this.scryptedId,tl(this.hass,()=>this.requestUpdate()),this.cameraEntity):{kind:"none"}}updated(e){this._syncVisionPolling(),this._syncStillAspectWatch(),(e.has("_talking")||e.has("_pulsingCue")||e.has("_controlsFocusVisible")||e.has("externalPin"))&&this._syncIdlePin();let t=this._videoSource();if(t.kind!=="scrypted"){(this._starting||this._reconnecting||this._hiddenPaused||this._live.state!=="idle")&&this._stop(),this._playing=t.kind==="ha-camera";return}if(this._live.state==="error"&&this._playing){this._beginReconnect();return}this._playing||this._starting||this._reconnecting||this._hiddenPaused||this._start()}render(){let e=this._videoSource();return l`
      ${this._expanded?l`<div class="backdrop" @click=${this._collapse}></div>`:c}
      <div
        class="frame ${this._expanded?"expanded":""}"
        id="frame"
        @click=${this._onFrameClick}
        @pointermove=${this._onOverlayActivity}
        @pointerenter=${this._onOverlayActivity}
        @wheel=${this._onOverlayActivity}
        @focusin=${this._onFrameFocusIn}
        @focusout=${this._onFrameFocusOut}
      >
        ${this._renderStill()}
        ${this._playing?this._renderVideo(e):c}
        ${this._playing?this._renderDetections():c}
        ${this._expanded?l`<div class="topbar ${this._overlayIdle.visible?"":"idle-hidden"}">
              <button class="chip" aria-label=${this._fullscreen?"Leave fullscreen":"Fullscreen"} title=${this._fullscreen?"Leave fullscreen":"Fullscreen"} @click=${this._toggleFullscreen}>
                ${_(this._fullscreen?"fullscreenExit":"fullscreen")}
              </button>
              <button class="chip" aria-label="Close" title="Close" @click=${this._collapse}>${_("close")}</button>
            </div>`:c}
        ${e.kind==="scrypted"&&this._reconnecting?l`<div class="reconnect" role="status" aria-label="Reconnecting to the feeder's camera">${_("refresh")}</div>`:c}
        <div class="controls ${this._overlayIdle.visible?"":"idle-hidden"}">
          ${this._playing?l`<button
                class="chip"
                aria-pressed=${!this._muted}
                aria-label=${this._muted?"Unmute the feeder":"Mute the feeder"}
                title=${this._muted?"Unmute the feeder":"Mute the feeder"}
                @click=${this._toggleMute}
              >
                ${_(this._muted?"volumeOff":"volumeHigh")}
              </button>`:c}
          ${this._playing&&e.kind==="scrypted"&&this._live.hasIntercom?l`<button
                class="chip talk"
                aria-pressed=${this._talking}
                aria-label=${this._talking?"Stop talking to the feeder":"Talk to the feeder"}
                title=${this._talking?"Stop talking to the feeder":"Talk to the feeder"}
                @click=${this._toggleTalk}
              >
                ${_(this._talking?"microphone":"microphoneOff")}
              </button>`:c}
          ${this._callCatsAvailable()?l`<button
                class="chip call-cats ${this._pulsingCue?"pulsing":""}"
                aria-label="Call the cats"
                title="Call the cats"
                ?disabled=${this._callingCats}
                @click=${this._callCats}
              >
                ${_("cat")}
              </button>`:c}
        </div>
        ${e.kind==="scrypted"&&this._live.state==="error"&&!this._reconnecting?l`<div class="note error">${this._live.error}</div>`:c}
      </div>
    `}_renderVideo(e){return e.kind==="scrypted"?l`<video
        id="video"
        autoplay
        playsinline
        ?muted=${this._muted}
        @loadedmetadata=${this._onScryptedLoadedMetadata}
        @timeupdate=${this._onTimeUpdate}
      ></video>`:e.kind==="ha-camera"&&customElements.get("ha-camera-stream")?l`<ha-camera-stream
        .hass=${this.hass}
        .stateObj=${this.hass.states[e.entityId]}
        .fitMode=${"contain"}
        .muted=${this._muted}
      ></ha-camera-stream>`:c}_renderStill(){if(!this.cameraEntity)return l`<div class="placeholder">No camera on this device</div>`;if(customElements.get("hui-image"))return l`<hui-image .hass=${this.hass} .cameraImage=${this.cameraEntity} cameraView="auto"></hui-image>`;let e=this.hass.states[this.cameraEntity]?.attributes.entity_picture;return typeof e=="string"?l`<img src=${e} alt="The feeder's camera" @load=${this._onStillImgLoad} />`:l`<div class="placeholder">Camera unavailable</div>`}_reportMediaAspect(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<=0||t<=0)return;let n=Math.min(Iv,Math.max(Rv,e/t));this._reportedAspect!==void 0&&Math.abs(this._reportedAspect-n)<.001||(this._reportedAspect=n,this.style.setProperty("--kibble-hero-aspect",String(n)),this.dispatchEvent(new CustomEvent("media-aspect-changed",{detail:{ratio:n},bubbles:!0,composed:!0})))}_syncStillAspectWatch(){let t=this.renderRoot.querySelector("hui-image")?.shadowRoot?.querySelector("img")??null;t!==this._watchedStillImg&&(this._watchedStillImg&&this._watchedStillImg.removeEventListener("load",this._onStillImgLoad),this._watchedStillImg=t,t&&(t.complete&&t.naturalWidth>0&&this._reportMediaAspect(t.naturalWidth,t.naturalHeight),t.addEventListener("load",this._onStillImgLoad,{once:!0})))}_renderDetections(){let e=this._visionQuery.state.data?.frame;if(!this._overlayOn()||!e?.detections)return c;let t=e.overlay_suppressed??!0,n=e.detections.filter(o=>o.admitted||t);if(n.length===0)return c;let s=n.map((o,a)=>{let d=o.cat||null,u=d?this.cats?.find(p=>p.name===d):void 0,h=o.admitted&&d!==null;return{key:`vision-${o.sid??"unmatched"}-${a}`,box:[o.x1,o.y1,o.x2,o.y2],tone:o.admitted?h?"cat":"unknown":"clutter",color:h?u?q(u.color):Ce(d):void 0,label:h?d:void 0,avatar:u?.avatar??null}});return l`<kibble-box-overlay class="detections" .boxes=${s} .hass=${this.hass} .cache=${this.cache} .labelSafeTop=${Ov}></kibble-box-overlay>`}_beginReconnect(){this._playing=!1,this._reconnecting=!0,this._talking=!1,this._live.close(),this._reconnectTimer===void 0&&(this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=void 0,this._start()},this._backoffMs),this._backoffMs=Oh(this._backoffMs))}_overlayOn(){let e=this.overlayEntity;return e!==void 0&&this.hass?.states[e]?.state==="on"}_syncVisionPolling(){let e=this._playing&&this._overlayOn()&&!!this.entryId&&!!this.hass?.callWS,t=this._visionTimer!==void 0;if(e!==t){if(!e){this._stopVisionPolling();return}this._pollVision(),this._visionTimer=setInterval(this._pollVision,Pv)}}_stopVisionPolling(){clearInterval(this._visionTimer),this._visionTimer=void 0,this._visionQuery=new te(()=>this.requestUpdate())}_expand(){this._expanded=!0,document.addEventListener("keydown",this._onKeyDown)}_callCatsAvailable(){let e=this.callCatsEntity;return e!==void 0&&this.hass?.states[e]?.state!=="unavailable"}notifyActivity(){this._onOverlayActivity()}_applyOverlayIdle(e){let t=e.visible!==this._overlayIdle.visible;this._overlayIdle=e,t&&this.dispatchEvent(new CustomEvent("overlay-idle-changed",{detail:{visible:e.visible},bubbles:!0,composed:!0}))}_idlePinned(){return this._talking||this._pulsingCue||this._controlsFocusVisible||!!this.externalPin}_syncIdlePin(){if(this._idlePinned()){clearTimeout(this._idleTimer),this._idleTimer=void 0,this._overlayIdle.visible||this._applyOverlayIdle(hr);return}this._idleTimer===void 0&&this._armIdleTimer()}_armIdleTimer(){clearTimeout(this._idleTimer),this._idleTimer=void 0,Hh(this._overlayIdle,this._idlePinned())&&(this._idleTimer=setTimeout(this._onIdleTimerFired,5e3))}static{this.styles=x`
    :host {
      display: block;
      height: 100%;
      /* The frame inside is absolutely positioned, so this element has no intrinsic size and
         takes its height from its parent. In the stacked (phone) layout nothing supplies one,
         and a hero with no loaded frame collapsed to ~60 px -- measured on a 390x844 viewport
         -- then jumped to full height the moment the stream arrived. The ratio reserves the
         space up front, and is always the media's own real ratio once _reportMediaAspect
         learns it (set directly on this host's own --kibble-hero-aspect custom property;
         kibble-card.ts sets the same variable on .hero from the bubbled media-aspect-changed
         event, so the two stay in lockstep even though .hero -- not this element's own
         aspect-ratio -- is what actually sizes the video once this is nested inside the card).
         Where a parent does set a height (the wide layout, where the side column drives the
         row) that height still wins: aspect-ratio only fills in a dimension nothing else has
         decided. */
      aspect-ratio: var(--kibble-hero-aspect, 16 / 9);
      position: relative;
    }
    .frame {
      position: absolute;
      inset: 0;
      background: #101010;
      cursor: zoom-in;
    }
    .frame.expanded {
      position: fixed;
      inset: 0;
      z-index: 1001; /* above HA's app header (z-index 4) and dialogs' scrim */
      cursor: default;
      background: #000;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: rgba(0, 0, 0, 0.85);
    }
    .topbar {
      position: absolute;
      top: max(8px, env(safe-area-inset-top));
      right: max(8px, env(safe-area-inset-right));
      display: flex;
      gap: 6px;
      pointer-events: none;
    }
    .topbar .chip {
      pointer-events: auto;
    }
    video,
    img,
    hui-image,
    ha-camera-stream {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain; /* never cropped, inline or expanded; ha-camera-stream ignores this on its own host -- its .fitMode in _renderVideo carries the same "contain" instead */
    }
    video,
    ha-camera-stream {
      position: absolute;
      inset: 0;
    }
    .placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #bbb;
      font-size: 14px;
    }
    .controls {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      justify-content: flex-end;
      pointer-events: none;
    }
    .frame.expanded .controls {
      bottom: max(12px, env(safe-area-inset-bottom));
      right: max(12px, env(safe-area-inset-right));
    }
    /* Video-player-style auto-hide (lib/overlay-idle.ts): no transition property outside the
       no-preference query, so a reduced-motion user's browser snaps the final opacity/position
       instantly instead of animating it, matching .reconnect svg's spin and
       .chip.call-cats.pulsing's rings just below. */
    @media (prefers-reduced-motion: no-preference) {
      .controls,
      .topbar {
        transition: opacity 200ms ease, transform 200ms ease;
      }
    }
    .controls.idle-hidden {
      opacity: 0;
      transform: translateY(6px);
    }
    .topbar.idle-hidden {
      opacity: 0;
      transform: translateY(-6px);
    }
    .controls.idle-hidden .chip,
    .topbar.idle-hidden .chip {
      pointer-events: none;
    }
    .chip {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      cursor: pointer;
      backdrop-filter: blur(2px);
      transition: background 120ms ease, color 120ms ease;
    }
    .chip svg {
      font-size: 20px;
    }
    .chip:hover {
      background: rgba(0, 0, 0, 0.7);
    }
    .chip.talk {
      user-select: none;
    }
    .chip.talk[aria-pressed="true"] {
      background: var(--kibble-amber, #f2a33c);
      color: var(--kibble-ink-on-amber, #241a07);
    }
    .chip.call-cats {
      position: relative;
    }
    .chip.call-cats:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .chip.call-cats.pulsing::before,
    .chip.call-cats.pulsing::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2px solid var(--kibble-amber, #f2a33c);
      opacity: 0;
      pointer-events: none;
    }
    @media (prefers-reduced-motion: no-preference) {
      .chip.call-cats.pulsing::before {
        animation: kibble-cue-pulse 1.1s ease-out;
      }
      .chip.call-cats.pulsing::after {
        animation: kibble-cue-pulse 1.1s ease-out 0.25s;
      }
    }
    @keyframes kibble-cue-pulse {
      0% {
        transform: scale(1);
        opacity: 0.7;
      }
      100% {
        transform: scale(1.9);
        opacity: 0;
      }
    }
    .reconnect {
      position: absolute;
      top: 8px;
      left: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      pointer-events: none;
    }
    .reconnect svg {
      font-size: 16px;
    }
    @media (prefers-reduced-motion: no-preference) {
      .reconnect svg {
        animation: kibble-reconnect-spin 1.1s linear infinite;
      }
    }
    @keyframes kibble-reconnect-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .note {
      position: absolute;
      left: 8px;
      bottom: 54px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 12px;
      max-width: calc(100% - 16px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .note.error {
      color: var(--error-color, #ff8a80);
    }
    .detections {
      position: absolute;
      inset: 0;
    }
  `}};customElements.define("kibble-live-hero",il);async function zh(){return customElements.get("bubble-card")?!0:(await Promise.race([customElements.whenDefined("bubble-card"),new Promise(i=>setTimeout(i,2e3))]),!!customElements.get("bubble-card"))}var rl=class extends y{constructor(){super(...arguments);this._builtFor=""}static{this.properties={hass:{attribute:!1},config:{attribute:!1}}}updated(){this._sync()}async _sync(){if(!this.config)return;let e=JSON.stringify(this.config);if(e!==this._builtFor){this._builtFor=e;let t=await window.loadCardHelpers?.();if(!t||e!==this._builtFor)return;let n=t.createCardElement({type:"custom:bubble-card",...this.config});this._element?.remove(),this._element=n,this.renderRoot.querySelector(".slot")?.appendChild(n)}this._element&&this.hass&&(this._element.hass=this.hass)}render(){return l`<div class="slot"></div>`}static{this.styles=x`
    :host {
      display: block;
    }
    .slot > * {
      /* Bubble rows carry their own outer margin for stacking; the card lays them out itself. */
      --bubble-margin: 0;
    }
  `}};customElements.define("kibble-bubble-row",rl);var Fv=[{name:"device_id",required:!0,selector:{device:{filter:{integration:"kibble"}}}},{name:"name",selector:{text:{}}},{name:"scrypted_id",selector:{text:{}}},{name:"settings_hash",selector:{text:{}}},{name:"detection_areas_hash",selector:{text:{}}},{name:"schedule_hash",selector:{text:{}}}],Dv={device_id:"Kibble device",name:"Name (optional)",scrypted_id:"Scrypted camera id (optional, adds low-latency video and talk)",settings_hash:"Settings pop-up hash (optional)",detection_areas_hash:"Detection areas pop-up hash (optional)",schedule_hash:"Schedule handled by dashboard (optional hash)"},nl=class extends y{constructor(){super(...arguments);this._computeLabel=e=>Dv[e.name]??e.name}static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){this._config=e}render(){return this._config?customElements.get("ha-form")?l`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${Fv}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formValueChanged}
        ></ha-form>
      `:this._renderFallback():c}_renderFallback(){let e=Object.values(this.hass?.entities??{}),t=Object.values(this.hass?.devices??{}).filter(n=>e.some(s=>s.device_id===n.id&&s.platform==="kibble"));return l`
      <div class="fallback">
        <label>
          <span>Kibble device</span>
          <select @change=${n=>this._updateDeviceId(n.target.value)}>
            <option value="" ?selected=${!this._config?.device_id}>Choose a device\u2026</option>
            ${t.map(n=>l`<option value=${n.id} ?selected=${n.id===this._config?.device_id}>${n.name_by_user??n.name}</option>`)}
          </select>
        </label>
        <label>
          <span>Name (optional)</span>
          <input
            type="text"
            .value=${this._config?.name??""}
            @change=${n=>this._updateName(n.target.value)}
          />
        </label>
        <label>
          <span>Settings pop-up hash (optional)</span>
          <input
            type="text"
            placeholder="#settings"
            .value=${this._config?.settings_hash??""}
            @change=${n=>this._updateSettingsHash(n.target.value)}
          />
        </label>
        <label>
          <span>Detection areas pop-up hash (optional)</span>
          <input
            type="text"
            placeholder="#detection-areas"
            .value=${this._config?.detection_areas_hash??""}
            @change=${n=>this._updateDetectionAreasHash(n.target.value)}
          />
        </label>
        <label>
          <span>Schedule pop-up hash (optional)</span>
          <input
            type="text"
            placeholder="#schedule"
            .value=${this._config?.schedule_hash??""}
            @change=${n=>this._updateScheduleHash(n.target.value)}
          />
        </label>
      </div>
    `}_formValueChanged(e){this._config=e.detail.value,this._fireConfigChanged()}_updateDeviceId(e){this._config&&(this._config={...this._config,device_id:e},this._fireConfigChanged())}_updateName(e){this._config&&(this._config={...this._config,name:e||void 0},this._fireConfigChanged())}_updateSettingsHash(e){this._config&&(this._config={...this._config,settings_hash:e||void 0},this._fireConfigChanged())}_updateDetectionAreasHash(e){this._config&&(this._config={...this._config,detection_areas_hash:e||void 0},this._fireConfigChanged())}_updateScheduleHash(e){this._config&&(this._config={...this._config,schedule_hash:e||void 0},this._fireConfigChanged())}_fireConfigChanged(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}static{this.styles=x`
    .fallback {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    select,
    input {
      min-height: 40px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      padding: 0 10px;
      font: inherit;
    }
  `}};customElements.define("kibble-card-editor",nl);var _s=class{constructor(r){this._onChanged=r;this._unsubscribe=null;this._subscribing=!1}sync(r,e){let t=r?.connection;e===this._entryId&&t===this._connection||(this._entryId=e,this._connection=t,this._resubscribe(r,e))}async _resubscribe(r,e){let t=this._unsubscribe;this._unsubscribe=null,t&&await t().catch(()=>{});let n=r?.connection;if(!(!n||!e||this._subscribing)){this._subscribing=!0;try{let s=await n.subscribeMessage(()=>{this._entryId===e&&this._connection===n&&this._onChanged()},{type:"kibble/timeline/subscribe",entry_id:e});if(this._subscribing=!1,this._entryId!==e||this._connection!==n){s().catch(()=>{});return}this._unsubscribe=s}catch{this._subscribing=!1,this._connection===n&&(this._connection=void 0)}}}dispose(){let r=this._unsubscribe;this._unsubscribe=null,this._entryId=void 0,this._connection=void 0,r&&r().catch(()=>{})}};var vs=class{constructor(r){this._onChange=r;this.state={items:null,loading:!1,loadingMore:!1,cursor:null,hasMore:!1,error:null};this._key=null;this._generation=0;this._lastLimit=30;this._live=new _s(()=>this._onLiveChange())}sync(r,e,t){this._lastHass=r,this._lastEntryId=e,this._lastLimit=t,this._live.sync(r,e);let n=e?`${e}:${t}`:null;if(!r?.callWS||!e){this._key=null;return}n!==this._key&&(this._key=n,this._readPage(r,e,t,null,++this._generation,!0))}loadMore(r,e,t){!r?.callWS||!e||this.state.loading||this.state.loadingMore||!this.state.hasMore||this._readPage(r,e,t,this.state.cursor,this._generation,!1)}refresh(r,e,t){!r?.callWS||!e||this._readPage(r,e,t,null,++this._generation,!0)}replaceItem(r,e){let t=this.state.items;if(!t)return;let n=t.findIndex(o=>o.uid===r);if(n===-1)return;let s=t.slice();s[n]=e,this.state={...this.state,items:s},this._onChange()}removeItem(r){let e=this.state.items;e&&e.some(t=>t.uid===r)&&(this.state={...this.state,items:e.filter(t=>t.uid!==r)},this._onChange())}restoreItems(r){this.state={...this.state,items:r},this._onChange()}_onLiveChange(){this.refresh(this._lastHass,this._lastEntryId,this._lastLimit)}async _readPage(r,e,t,n,s,o){this.state=o?{...this.state,loading:!0,error:null}:{...this.state,loadingMore:!0,error:null},this._onChange();try{let a=await r.callWS({type:"kibble/timeline",entry_id:e,limit:t,...n?{cursor:n}:{}});if(s!==this._generation)return;let d=Array.isArray(a?.items)?a.items:[],u;if(o)u=d;else{let h=this.state.items??[],p=new Set(h.map(f=>f.uid));u=[...h,...d.filter(f=>!p.has(f.uid))]}this.state={items:u,loading:!1,loadingMore:!1,cursor:a.cursor,hasMore:a.has_more,error:null}}catch(a){if(s!==this._generation)return;this.state={...this.state,loading:!1,loadingMore:!1,error:G(a)}}this._onChange()}dispose(){this._generation+=1,this._key=null,this.state={...this.state,loading:!1,loadingMore:!1},this._live.dispose()}};function Nh(i,r){return i>0?`${ne(i,"photo","photos",r)} updated`:null}function Hv(i){return i.length<=1?i[0]??"":i.length===2?i[0]+" and "+i[1]:i.slice(0,-1).join(", ")+", and "+i[i.length-1]}function Bh(i,r,e="feeder"){if(r.identity==="not_a_cat")return"Not a cat";if(i.length===0)return"Who was here?";let t=new Map;for(let n of i){let s=n.ate?"active":"visit",o=t.get(s)??[];o.push(n.cat),t.set(s,o)}return[...t].map(([n,s])=>{let o=s.length>1,a=r.open?n==="active"?e==="fountain"?o?"are drinking":"is drinking":o?"are eating":"is eating":o?"are here":"is here":n==="active"?e==="fountain"?"drank":"ate":"came by";return Hv(s)+" "+a}).join(", ")}function jh(i,r){if(r.length<2)return[];let e=r.map(s=>({cat:s.cat,samples:[]})),t=new Map(e.map(s=>[s.cat,s])),n=[];for(let s of i){let o=s.cat?t.get(s.cat):void 0;o?o.samples.push(s):n.push(s)}return n.length>0&&e.reduce((o,a)=>a.samples.length>o.samples.length?a:o).samples.push(...n),e}function qh(i,r){let e=i*1e3-r-3e3;return Math.max(0,e)/1e3}var zv=["button:not([disabled])","[href]","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),Nv=350,Bv=700,jv=48,sl=class extends y{constructor(){super();this._index=0;this._pulse=null;this._closeRef=A();this._touchStartX=0;this._touchStartY=0;this._keydownHandler=e=>{if(!this.open)return;if(e.key==="Escape"){e.preventDefault(),this._requestClose();return}if(e.key==="ArrowLeft"){e.preventDefault(),this._go(-1);return}if(e.key==="ArrowRight"){e.preventDefault(),this._go(1);return}if(e.key!=="Tab")return;let t=[...this.renderRoot.querySelectorAll(zv)];if(t.length===0){e.preventDefault(),this._closeRef.value?.focus();return}let n=this.renderRoot.querySelector(":focus"),s=n?t.indexOf(n):-1,o=e.shiftKey?s-1:s+1;(s===-1||o<0||o>=t.length)&&(e.preventDefault(),(e.shiftKey?t[t.length-1]:t[0])?.focus())};this._requestClose=()=>{this.dispatchEvent(new CustomEvent("viewer-close-requested",{bubbles:!0,composed:!0}))};this._onTouchStart=e=>{let t=e.touches[0];t&&(this._touchStartX=t.clientX,this._touchStartY=t.clientY)};this._onTouchEnd=e=>{let t=e.changedTouches[0];if(!t)return;let n=t.clientX-this._touchStartX,s=t.clientY-this._touchStartY;Math.abs(n)<jv||Math.abs(n)<Math.abs(s)*1.5||this._go(n<0?1:-1)};this._requestBoxesVisibility=()=>{this.dispatchEvent(new CustomEvent("boxes-visibility-requested",{detail:{visible:!this.showBoxes},bubbles:!0,composed:!0}))};this.open=!1,this.cats=[],this.samples=[],this.initialIndex=0,this.showBoxes=!0}static{this.properties={open:{type:Boolean,reflect:!0},hass:{attribute:!1},cache:{attribute:!1},cats:{attribute:!1},samples:{attribute:!1},initialIndex:{type:Number},showBoxes:{type:Boolean},_index:{state:!0},_pulse:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),clearTimeout(this._pulseTimer),clearTimeout(this._advanceTimer)}willUpdate(e){e.has("open")&&this.open&&(this._index=this.initialIndex,this._pulse=null)}updated(e){e.has("open")&&this.open&&this._closeRef.value?.focus()}_go(e){let t=this._index+e;t<0||t>=this.samples.length||(this._index=t,this._pulse=null)}_catColor(e){let t=this.cats.find(n=>n.name===e);return t?q(t.color):Ce(e)}_photoOverlayBoxes(e){if(!e.body||!e.box||!e.crop)return[];let t=ti(e.box,e.crop);if(!t)return[];let n=e.label??e.guess,s=n!==null&&n!=="not_a_cat"&&n!=="skip"&&n!=="both"?n:null,o=s?"cat":n==="not_a_cat"?"not-cat":"unknown",a=s?this.cats.find(d=>d.name===s):null;return[{key:"sample:"+e.uid,box:t,tone:o,label:s??(o==="not-cat"?"Not a cat":"Who?"),color:s?this._catColor(s):void 0,avatar:a?.avatar??null},...e.peers.flatMap((d,u)=>{let h=ti(d,e.crop);return h?[{key:"peer:"+e.uid+":"+u,box:h,tone:"peer"}]:[]})]}render(){if(!this.open)return c;let e=this.samples[this._index];if(!e)return c;let t=this.samples.length,n=e.body??e.face,s=e.body&&e.face?e.face:null,o=Pn(e);return l`
      <div class="scrim" role="dialog" aria-modal="true" aria-label=${`Photo ${this._index+1} of ${t}`} @click=${this._requestClose}>
        <div class="panel" @click=${a=>a.stopPropagation()} @touchstart=${this._onTouchStart} @touchend=${this._onTouchEnd}>
          <div class="panel-top">
            <span class="counter">${this._index+1} / ${t}</span>
            <button type="button" class="close" ${P(this._closeRef)} aria-label="Close photo" @click=${this._requestClose}>${_("close")}</button>
          </div>
          <div class="stage">
            ${n?l`<div class="image-frame"><kibble-image .hass=${this.hass} .asset=${n} .cache=${this.cache} alt="" fit="contain"></kibble-image>${e.body&&this.showBoxes?l`<kibble-box-overlay .boxes=${this._photoOverlayBoxes(e)} .hass=${this.hass} .cache=${this.cache}></kibble-box-overlay>`:c}</div>`:c}
            ${o?l`<span class="tag">${o.text}</span>`:c}
            ${e.body&&e.box&&e.crop?l`<button type="button" class="box-toggle" aria-pressed=${this.showBoxes} aria-label=${this.showBoxes?"Hide boxes":"Show boxes"} @click=${this._requestBoxesVisibility}>${_(this.showBoxes?"eye":"eyeOff")}</button>`:c}
            ${s?l`<span class="face-inset"><kibble-image .hass=${this.hass} .asset=${s} .cache=${this.cache} alt="" rounded></kibble-image></span>`:c}
            <button type="button" class="nav prev" aria-label="Previous photo" ?disabled=${this._index===0} @click=${()=>this._go(-1)}>
              <span class="chevron chevron-left">${_("chevronDown")}</span>
            </button>
            <button type="button" class="nav next" aria-label="Next photo" ?disabled=${this._index===t-1} @click=${()=>this._go(1)}>
              <span class="chevron chevron-right">${_("chevronDown")}</span>
            </button>
          </div>
          ${this._renderAnswers(e)}
        </div>
      </div>
    `}_renderAnswers(e){let t=An(this.cats),n=si(e.review),s=e.review===null?Ki(e,t):null;return l`
      <div class="answers">
        <div class="chip-row" role="group" aria-label="Who is in this photo?">
          ${t.map(o=>{let a=o.id===n?"selected":o.id===s?"suggested":"neutral",d=o.kind==="cat"?this.cats.filter(u=>u.name===o.cat):o.kind==="both"?this.cats:[];return l`<kibble-choice
              .hass=${this.hass}
              .cache=${this.cache}
              .label=${o.text}
              .cats=${d}
              .icon=${o.kind==="not_a_cat"?"cancel":o.kind==="skip"?"eyeOff":null}
              .state=${a}
              .caption=${a==="suggested"?oi(e):o.hint}
              .pop=${this._pulse?.uid===e.uid&&this._pulse.optionId===o.id}
              @click=${()=>this._answer(e,o.value,o.id)}
            ></kibble-choice>`})}
        </div>
        ${e.review!==null?l`<button type="button" class="undo" @click=${()=>this._answer(e,"follow",null)}>${_("undo")}<span>Undo</span></button>`:c}
      </div>
    `}_answer(e,t,n){if(this.dispatchEvent(new CustomEvent("sample-answer-requested",{detail:{sampleUid:e.uid,label:t},bubbles:!0,composed:!0})),clearTimeout(this._pulseTimer),clearTimeout(this._advanceTimer),n===null){this._pulse=null;return}this._pulse={uid:e.uid,optionId:n},this._pulseTimer=setTimeout(()=>{this._pulse=null},Bv),this._advanceTimer=setTimeout(()=>{this._index<this.samples.length-1&&this._go(1)},Nv)}static{this.styles=x`
    :host {
      display: contents;
    }
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 1100;
      background: rgba(0, 0, 0, 0.92);
      display: flex;
      align-items: stretch;
      justify-content: center;
      box-sizing: border-box;
    }
    @media (min-width: 600px) {
      .scrim {
        align-items: center;
        padding: 24px;
      }
    }
    .panel {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      background: #000;
      overflow: hidden;
    }
    @media (min-width: 600px) {
      .panel {
        width: min(720px, 92vw);
        max-height: min(760px, 92vh);
        border-radius: 16px;
      }
    }
    .panel-top {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: max(12px, env(safe-area-inset-top)) 12px 8px;
    }
    .counter {
      font-size: 14px;
      font-variant-numeric: tabular-nums;
      color: rgba(255, 255, 255, 0.75);
    }
    .close {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .stage {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      min-width: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 12px;
    }
    .stage kibble-image {
      width: 100%;
      height: 100%;
    }
    .image-frame {
      position: relative;
      flex: 0 1 auto;
      width: min(100%, 62vh);
      max-height: 100%;
      aspect-ratio: 1;
    }
    .image-frame kibble-image {
      display: block;
      width: 100%;
      height: 100%;
    }
    .box-toggle {
      all: unset;
      box-sizing: border-box;
      position: absolute;
      z-index: 8;
      top: 8px;
      right: 20px;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255, 255, 255, 0.32);
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.62);
      color: #fff;
      font: inherit;
      cursor: pointer;
      backdrop-filter: blur(8px);
    }
    .box-toggle svg {
      width: 22px;
      height: 22px;
    }
    .face-inset {
      position: absolute;
      left: 16px;
      bottom: 16px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.85);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
    }
    .face-inset kibble-image {
      width: 100%;
      height: 100%;
    }
    .nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 20px;
    }
    .nav:disabled {
      opacity: 0.25;
      cursor: default;
    }
    .nav.prev {
      left: 12px;
    }
    .nav.next {
      right: 12px;
    }
    .chevron-left {
      display: inline-flex;
      transform: rotate(90deg);
    }
    .chevron-right {
      display: inline-flex;
      transform: rotate(-90deg);
    }
    /* The answers sit on their own solid HA-theme surface, distinct from the black photo
     * chrome above (image on top, flexing; answers beneath, never overlapping), so the shared
     * answer buttons read the same here as everywhere else in light and dark. */
    .answers {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      padding-bottom: max(8px, env(safe-area-inset-bottom));
      background: var(--ha-card-background, var(--card-background-color, #fff));
    }
    .chip-row {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 12px 12px 4px;
    }
    .chip-row kibble-choice {
      flex: 1 1 0;
      min-width: 96px;
    }
    .undo {
      align-self: flex-start;
      min-height: 48px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 0 12px;
      padding: 0 12px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--primary-color, #03a9f4);
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
    }
    .undo:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .tag {
      position: absolute;
      z-index: 8;
      top: 8px;
      left: 16px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
    }
    .box-toggle:focus-visible,
    .close:focus-visible,
    .nav:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }
  `}};customElements.define("kibble-photo-viewer",sl);var qv=["button:not([disabled])","[href]","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),Uv=3600,Vv=1.6,ol=12,Wv=6,ll="kibble:show-boxes",al="kibble-boxes-visibility-changed";function Kv(){try{return localStorage.getItem(ll)!=="false"}catch{return!0}}var dl=class extends y{constructor(){super();this._photosExpanded=!1;this._viewerIndex=null;this._zoom=null;this._lastEventUid=null;this._beforeRef=new Ze;this._afterRef=new Ze;this._sceneRef=new Ze;this._closeButtonRef=A();this._videoRef=A();this._clipSrc=null;this._clipError=!1;this._clipEventUid=null;this._keydownHandler=e=>{if(!this.open||this._viewerIndex!==null)return;if(e.key==="Escape"){e.preventDefault(),this._zoom?this._zoom=null:this._close();return}if(e.key!=="Tab")return;let t=[...this.renderRoot.querySelectorAll(qv)];if(t.length===0){e.preventDefault(),this._closeButtonRef.value?.focus();return}let n=this.renderRoot.querySelector(":focus"),s=n?t.indexOf(n):-1,o=e.shiftKey?s-1:s+1;(s===-1||o<0||o>=t.length)&&(e.preventDefault(),(e.shiftKey?t[t.length-1]:t[0])?.focus())};this._onSharedBoxesChange=e=>{let t=e.detail?.visible;typeof t=="boolean"&&(this._showBoxes=t)};this._onStorage=e=>{e.key===ll&&(this._showBoxes=e.newValue!=="false")};this._toggleBoxes=()=>this._setBoxesVisible(!this._showBoxes);this._onBoxesVisibilityRequested=e=>{let t=e.detail?.visible;typeof t=="boolean"&&this._setBoxesVisible(t)};this._onViewerClose=()=>{this._viewerIndex=null};this._retrySamples=()=>{this.dispatchEvent(new CustomEvent("samples-retry-requested",{bubbles:!0,composed:!0}))};this._close=()=>{this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))};this.open=!1,this.deviceMode="feeder",this.cats=[],this.summary=null,this.samples=null,this.samplesFailed=!1,this.group=[],this.groupTogether=!1,this.sceneSubjects=[],this.sessionCats=null,this._showBoxes=Kv()}static{this.properties={open:{type:Boolean,reflect:!0},hass:{attribute:!1},entryId:{type:String},deviceMode:{type:String},cache:{attribute:!1},cats:{attribute:!1},summary:{attribute:!1},samples:{attribute:!1},sceneSubjects:{attribute:!1},sessionCats:{attribute:!1},samplesFailed:{type:Boolean},group:{attribute:!1},groupTogether:{type:Boolean},_photosExpanded:{state:!0},_viewerIndex:{state:!0},_zoom:{state:!0},_clipSrc:{state:!0},_clipError:{state:!0},_showBoxes:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler),window.addEventListener(al,this._onSharedBoxesChange),window.addEventListener("storage",this._onStorage)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),window.removeEventListener(al,this._onSharedBoxesChange),window.removeEventListener("storage",this._onStorage),this._beforeRef.dispose(),this._afterRef.dispose(),this._sceneRef.dispose(),this._stopClipPlayback()}_setBoxesVisible(e){this._showBoxes=e;try{localStorage.setItem(ll,String(e))}catch{}window.dispatchEvent(new CustomEvent(al,{detail:{visible:e}}))}willUpdate(e){e.has("open")&&this.open&&this._closeButtonRef.value?.focus();let t=this.summary;this._beforeRef.sync(this.hass,this.cache,t?.before,()=>this.requestUpdate()),this._afterRef.sync(this.hass,this.cache,t?.after,()=>this.requestUpdate()),this._sceneRef.sync(this.hass,this.cache,t?.scene??null,()=>this.requestUpdate());let n=t?.uid??null;n!==this._lastEventUid&&(this._lastEventUid=n,this._photosExpanded=!1,this._viewerIndex=null,this._zoom=null),(e.has("open")&&!this.open||n!==this._clipEventUid)&&(this._clipEventUid=n,this._releaseClip())}render(){let e=this.summary;if(!this.open||!e)return c;let t=this._sessionCatsFor(e),n=e.kind==="feed",s=this.hass?.locale?.language??this.hass?.language,o=this.deviceMode==="fountain"?"fountain":"feeder",a=n?o==="fountain"?"Flushed the tray":Gi(e):Bh(t,e,o),d=this._stageKind(e);return l`
      <div class="backdrop" @click=${this._close}>
        <div class="sheet" role="dialog" aria-modal="true" aria-label=${a} @click=${u=>u.stopPropagation()}>
          ${this._renderHeader(e,s,a,t)}
          <div class="scroll">
            <div class="layout ${d==="none"?"no-media":""}">
              ${d!=="none"?l`
                    <div class="media-col">
                      ${d==="media"?this._renderMediaStage(e):this._renderCompare()}
                      ${d==="media"&&e.before&&e.after?this._renderCompare():c}
                    </div>
                  `:c}
              <div class="info-col">${n?c:l`${this._renderAsk(e,t)}${this._renderPhotos(e,t)}`}</div>
            </div>
          </div>
          <footer><button type="button" class="primary-btn" @click=${this._close}>Done</button></footer>
        </div>
        ${this._zoom?this._renderZoom():c}
      </div>
      <kibble-photo-viewer
        ?open=${this._viewerIndex!==null}
        .hass=${this.hass}
        .cache=${this.cache}
        .cats=${this.cats}
        .samples=${this.samples??[]}
        .showBoxes=${this._showBoxes}
        @boxes-visibility-requested=${this._onBoxesVisibilityRequested}
        .initialIndex=${this._viewerIndex??0}
        @viewer-close-requested=${this._onViewerClose}
      ></kibble-photo-viewer>
    `}_catColor(e){let t=this.cats.find(n=>n.name===e);return t?q(t.color):Ce(e)}_sceneOverlayBoxes(){return this.sceneSubjects.map((e,t)=>{let n=e.label&&e.label!=="not_a_cat"?e.label:null,s=n?this.cats.find(a=>a.name===n):null,o=n?"cat":e.label==="not_a_cat"?"not-cat":"unknown";return{key:"scene:"+t,box:e.box,tone:o,label:n??(o==="not-cat"?"Not a cat":"Who?"),color:n?this._catColor(n):void 0,avatar:s?.avatar??null}})}_renderBoxesToggle(){return l`<button type="button" class="box-toggle" aria-pressed=${this._showBoxes} aria-label=${this._showBoxes?"Hide boxes":"Show boxes"} @click=${e=>{e.stopPropagation(),this._toggleBoxes()}}>${_(this._showBoxes?"eye":"eyeOff")}</button>`}_photoOverlayBoxes(e){if(!e.body||!e.box||!e.crop)return[];let t=ti(e.box,e.crop);if(!t)return[];let n=e.label??e.guess,s=n!==null&&n!=="not_a_cat"&&n!=="skip"&&n!=="both"?n:null,o=s?"cat":n==="not_a_cat"?"not-cat":"unknown",a=s?this.cats.find(d=>d.name===s):null;return[{key:"sample:"+e.uid,box:t,tone:o,color:s?this._catColor(s):void 0,avatar:a?.avatar??null},...e.peers.flatMap((d,u)=>{let h=ti(d,e.crop);return h?[{key:"peer:"+e.uid+":"+u,box:h,tone:"peer"}]:[]})]}_renderHeader(e,t,n,s){let o=Ln(e),a=s.find(h=>h.ate)?.cat??s[0]?.cat??e.cat,d=a?this._catColor(a):null,u=this.group.findIndex(h=>h.uid===e.uid);return l`
      <header>
        ${this.group.length>1&&!this.groupTogether?this._renderPager(u):c}
        <div class="heading">
          <span class="title">${n}</span>
          <span class="meta">
            ${pe(e.start,t)}${o?l`, ${o}`:c}
            ${e.open?this._renderLiveBadge(d):c}
          </span>
        </div>
        <button type="button" class="close" ${P(this._closeButtonRef)} @click=${this._close} aria-label="Close">${_("close")}</button>
      </header>
    `}_renderLiveBadge(e){return l`
      <span class="live-badge" style="--dot-color:${e??"var(--kibble-live, #e5484d)"}" aria-label="Happening now">
        <span class="live-core"></span>
        <span class="live-pulse"></span>
      </span>
    `}_renderPager(e){let t=this.group.length;return l`
      <div class="pager">
        <button type="button" class="pager-btn" aria-label="Previous event" ?disabled=${e<=0} @click=${()=>this._goToGroupIndex(e-1)}>
          <span class="chevron chevron-left">${_("chevronDown")}</span>
        </button>
        <span class="pager-count">${e+1} of ${t}</span>
        <button
          type="button"
          class="pager-btn"
          aria-label="Next event"
          ?disabled=${e===-1||e>=t-1}
          @click=${()=>this._goToGroupIndex(e+1)}
        >
          <span class="chevron chevron-right">${_("chevronDown")}</span>
        </button>
      </div>
    `}_goToGroupIndex(e){let t=this.group[e];t&&this.dispatchEvent(new CustomEvent("event-requested",{detail:{uid:t.uid},bubbles:!0,composed:!0}))}_hasClip(e){return e.kind==="eat"&&!!e.clip&&!!e.scene&&!this._clipError}_stageKind(e){return e.scene||this._hasClip(e)?"media":e.before&&e.after?"compare":"none"}_renderMediaStage(e){if(this._clipSrc)return l`
        <div class="stage">
          <video
            ${P(this._videoRef)}
            class="stage-video"
            controls
            playsinline
            autoplay
            preload="metadata"
            poster=${this._sceneRef.url??""}
            src=${this._clipSrc}
            @loadedmetadata=${()=>this._seekClip(e)}
            @error=${()=>this._onClipError()}
          ></video>
        </div>
      `;let t=e.scene,n=this._hasClip(e);return l`
      <div class="stage">
        ${t?l`
              <button type="button" class="stage-zoom" aria-label="View photo full screen" @click=${()=>{this._zoom=t}}>
                <kibble-image .hass=${this.hass} .asset=${t} .cache=${this.cache} alt="" fit="contain"></kibble-image>
              </button>
              ${n?l`
                    <button type="button" class="clip-play" aria-label="Play video" @click=${s=>{s.stopPropagation(),this._playClip(e)}}>
                      ${_("play")}
                    </button>
                  `:c}
            `:c}
        ${this._showBoxes&&this.sceneSubjects.length?l`<kibble-box-overlay .boxes=${this._sceneOverlayBoxes()} .hass=${this.hass} .cache=${this.cache}></kibble-box-overlay>`:c}
        ${this.sceneSubjects.length?this._renderBoxesToggle():c}
      </div>
    `}async _playClip(e){let t=this.hass,n=this.entryId;if(!t?.callWS||!n||!e.clip)return;let s=`/api/kibble/${n}/clip/${e.uid}`;try{let o=await t.callWS({type:"auth/sign_path",path:s,expires:Uv});if(this.summary?.uid!==e.uid)return;this._clipError=!1,this._clipSrc=o.path}catch{this._clipError=!0}}_seekClip(e){let t=this._videoRef.value;!t||!e.clip||(t.currentTime=qh(e.start,e.clip.start_ms))}_onClipError(){this._stopClipPlayback(),this._clipError=!0}_stopClipPlayback(){let e=this._videoRef.value;e&&(e.pause(),e.removeAttribute("src"),e.load()),this._clipSrc=null}_releaseClip(){this._stopClipPlayback(),this._clipError=!1}_renderCompare(){return l`<kibble-before-after class="compare" .beforeSrc=${this._beforeRef.url} .afterSrc=${this._afterRef.url} .aspect=${Vv}></kibble-before-after>`}_renderZoom(){let e=this.summary;return l`
      <div class="zoom" @click=${t=>{t.stopPropagation(),this._zoom=null}}>
        <div class="zoom-scene" @click=${t=>t.stopPropagation()}>
          <kibble-image .hass=${this.hass} .asset=${this._zoom} .cache=${this.cache} alt="" fit="contain"></kibble-image>
          ${e&&this._showBoxes&&this.sceneSubjects.length?l`<kibble-box-overlay .boxes=${this._sceneOverlayBoxes()} .hass=${this.hass} .cache=${this.cache}></kibble-box-overlay>`:c}
        </div>
        ${this.sceneSubjects.length?this._renderBoxesToggle():c}
        <button type="button" class="zoom-close" aria-label="Close photo" @click=${t=>{t.stopPropagation(),this._zoom=null}}>${_("close")}</button>
      </div>
    `}_sessionCatsFor(e){return this.sessionCats?this.sessionCats:e.cat?[{cat:e.cat,ate:e.kind==="eat",confirmed:e.identity==="reviewed",confidence:e.confidence??null,photos:e.sample_count??0}]:[]}_renderAsk(e,t){let n=t.map(o=>o.cat),s=e.needs_ate&&n.length>=2?{visitUid:e.uid,cats:n,start:e.start}:null;return l`
      <div class="ask">
        ${s?l`<kibble-who-ate .hass=${this.hass} .cache=${this.cache} .question=${s} .roster=${this.cats} .deviceMode=${this.deviceMode}></kibble-who-ate>`:c}
        ${this.samples?.length?l`<p class="hint">Tap a photo to say who is in it.</p>`:c}
      </div>
    `}_renderPhotos(e,t){if(this.samplesFailed)return l`<div class="photos"><div class="photos-heading">Photos</div><p class="photos-error"><span>Couldn't load photos.</span> <button type="button" @click=${this._retrySamples}>Retry</button></p></div>`;if(this.samples===null)return l`<div class="photos"><div class="photos-heading">Photos</div><div class="photos-grid">${Array.from({length:Wv},()=>l`<div class="photo-skeleton"></div>`)}</div></div>`;if(this.samples.length===0)return c;let n=jh(this.samples,t);return n.length===0?l`<div class="photos"><div class="photos-heading"><span>Photos</span><span class="photos-count">${this.samples.length}</span></div>${this._renderPhotoGrid(this.samples)}</div>`:l`<div class="photos">${n.map(s=>l`
      <section class="photo-section" aria-label=${s.cat+" photos"}>
        <div class="photos-heading"><span><span class="photo-section-dot" style=${"--section-color:"+(this._catColor(s.cat)??"var(--secondary-text-color)")}></span>${s.cat}</span><span class="photos-count">${s.samples.length}</span></div>
        ${this._renderPhotoGrid(s.samples)}
      </section>`)}</div>`}_renderPhotoGrid(e){let t=this._photosExpanded||e.length<=ol,n=t?e:e.slice(0,ol),s=e.length-ol;return l`<div class="photos-grid">
      ${n.map(o=>this._renderPhotoTile(o,this.samples.findIndex(a=>a.uid===o.uid)))}
      ${t?c:l`<button type="button" class="photo-tile photo-more" @click=${()=>{this._photosExpanded=!0}}>+${s}</button>`}
    </div>`}_catBadge(e){return e.review===null||e.review===e.cat?null:this.cats.find(t=>t.name===e.review)??null}_renderPhotoTile(e,t){let n=e.body??e.face,s=Pn(e),o=this._catBadge(e),a=`Photo ${t+1} of ${this.samples.length}${s?", "+s.text.toLowerCase():""}`;return l`
      <button type="button" class="photo-tile ${s?.kind==="skip"?"dim":""}" aria-label=${a} @click=${()=>{this._viewerIndex=t}}>
        ${n?l`<kibble-image .hass=${this.hass} .asset=${n} .cache=${this.cache} alt=""></kibble-image>`:l`<span class="photo-neutral">${it()}</span>`}
        ${s?l`<span class="photo-tag">${s.text}</span>`:c}
        ${o?l`<span class="photo-badge photo-badge-avatar"><kibble-avatar .hass=${this.hass} .name=${o.name} .colorIndex=${o.color??null} .asset=${o.avatar??null} .cache=${this.cache}></kibble-avatar></span>`:c}
        ${this._showBoxes&&e.body&&e.box&&e.crop?l`<kibble-box-overlay .boxes=${this._photoOverlayBoxes(e)} .hass=${this.hass} .cache=${this.cache}></kibble-box-overlay>`:c}
      </button>`}static{this.styles=x`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      box-sizing: border-box;
    }
    @media (min-width: 600px) {
      .backdrop {
        align-items: center;
        padding: 24px;
      }
    }
    .sheet {
      width: 100%;
      max-width: 600px;
      max-height: 92vh;
      max-height: 94dvh;
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: 16px 16px 0 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    }
    @media (min-width: 600px) {
      .sheet {
        border-radius: 16px;
      }
    }
    @media (min-width: 900px) {
      .sheet {
        max-width: 1040px;
      }
    }
    header {
      position: relative;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px 16px 0;
    }
    header .close {
      position: absolute;
      top: 12px;
      right: 12px;
    }
    .heading {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      padding-right: 52px;
    }
    .title {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }
    .cat-name {
      font-weight: 700;
    }
    .meta {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .live-badge {
      position: relative;
      width: 12px;
      height: 12px;
      flex: none;
    }
    .live-core {
      position: absolute;
      inset: 2px;
      border-radius: 50%;
      background: var(--dot-color);
    }
    .live-pulse {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1.5px solid var(--dot-color);
      opacity: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      .live-pulse {
        animation: kibble-sheet-pulse-ring 1.8s ease-out infinite;
      }
    }
    @keyframes kibble-sheet-pulse-ring {
      0% {
        transform: scale(0.7);
        opacity: 0.7;
      }
      100% {
        transform: scale(2);
        opacity: 0;
      }
    }
    .close {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .pager {
      display: flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
    }
    .pager-btn {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 18px;
    }
    .pager-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .chevron {
      display: inline-flex;
    }
    .chevron-left {
      transform: rotate(90deg);
    }
    .chevron-right {
      transform: rotate(-90deg);
    }
    .pager-count {
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .close:focus-visible,
    .pager-btn:focus-visible,
    .photo-tile:focus-visible,
    .primary-btn:focus-visible,
    .stage-zoom:focus-visible,
    .box-toggle:focus-visible,
    .zoom-close:focus-visible,
    .clip-play:focus-visible,
    .photos-error button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .scroll {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--divider-color) transparent;
    }
    .layout {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-areas: "media" "info";
      gap: 16px;
      padding: 14px 16px 16px;
    }
    .layout.no-media {
      grid-template-areas: "info";
    }
    @media (min-width: 900px) {
      .layout {
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
        grid-template-areas: "media info";
        align-items: start;
      }
      .layout.no-media {
        grid-template-columns: 1fr;
        grid-template-areas: "info";
        max-width: 560px;
        margin: 0 auto;
        width: 100%;
      }
    }
    .media-col {
      grid-area: media;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }
    .media-col > * {
      flex-shrink: 0;
    }
    .info-col {
      grid-area: info;
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
    }
    .info-col > * {
      flex-shrink: 0;
    }
    /* A plain flex sibling of .scroll, never position: sticky -- it sits at the true bottom
     * of the sheet's own flex column, outside the scrolling region entirely, so it can never
     * produce a sticky-positioning compositing seam against the rounded/scrolling content
     * above it. Stays visible whether the sheet's content is short (its natural position) or
     * tall enough that .scroll takes up the remaining space (still the last thing in flow). */
    footer {
      flex-shrink: 0;
      padding: 10px 16px 16px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
    }
    .primary-btn {
      width: 100%;
      min-height: 48px;
      border: none;
      border-radius: 8px;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
      font: inherit;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    .primary-btn:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .stage {
      position: relative;
      width: 100%;
      aspect-ratio: 1.6;
      border-radius: 8px;
      overflow: hidden;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .box-toggle {
      all: unset;
      box-sizing: border-box;
      position: absolute;
      z-index: 12;
      top: 8px;
      right: 8px;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255, 255, 255, 0.32);
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.62);
      color: #fff;
      font: inherit;
      cursor: pointer;
      backdrop-filter: blur(8px);
    }
    .box-toggle svg {
      width: 22px;
      height: 22px;
    }

    .stage-zoom {
      all: unset;
      box-sizing: border-box;
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      cursor: zoom-in;
    }
    .stage-zoom kibble-image {
      display: block;
      width: 100%;
      height: 100%;
    }
    .stage-video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
    }
    .clip-play {
      all: unset;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      box-sizing: border-box;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 30px;
      cursor: pointer;
    }
    @media (hover: hover) {
      .clip-play:hover {
        background: rgba(0, 0, 0, 0.7);
      }
    }
    .compare {
      width: 100%;
    }
    .zoom {
      all: unset;
      position: fixed;
      inset: 0;
      z-index: 1050;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom));
      box-sizing: border-box;
      background: rgba(0, 0, 0, 0.92);
      cursor: zoom-out;
    }
    .zoom kibble-image {
      display: block;
      width: 100%;
      height: 100%;
    }
    .zoom {
      cursor: zoom-out;
    }
    .zoom-scene {
      position: relative;
      width: min(calc(100vw - 24px), calc((100dvh - 24px) * 1.6));
      aspect-ratio: 1.6;
      cursor: default;
    }
    .zoom-close {
      all: unset;
      box-sizing: border-box;
      position: absolute;
      z-index: 12;
      top: max(12px, env(safe-area-inset-top));
      left: 12px;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255, 255, 255, 0.32);
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.62);
      color: #fff;
      cursor: pointer;
    }


    .ask {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .hint {
      margin: 0;
      font-size: var(--kibble-text-caption, 12px);
      color: var(--secondary-text-color);
    }
    .photos {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .photo-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .photo-section-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 6px;
      border-radius: 50%;
      background: var(--section-color);
    }
    .photos {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .photos-heading {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .photos-count {
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .photos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
      gap: 8px;
    }
    .photo-tile {
      position: relative;
      aspect-ratio: 1;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      cursor: pointer;
    }
    .photo-tile kibble-image {
      width: 100%;
      height: 100%;
    }
    .photo-tile.dim kibble-image {
      filter: grayscale(1);
      opacity: 0.55;
    }
    .photo-neutral {
      display: block;
      width: 56%;
      height: 56%;
      margin: 22% auto;
      color: color-mix(in srgb, var(--primary-text-color) 40%, transparent);
    }
    .photo-more {
      display: flex;
      align-items: center;
      justify-content: center;
      font: inherit;
      font-size: 16px;
      font-weight: 700;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }
    .photo-badge {
      position: absolute;
      right: 3px;
      bottom: 3px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      pointer-events: none;
    }
    .photo-badge-avatar {
      width: 22px;
      height: 22px;
    }
    .photo-badge-avatar kibble-avatar {
      --kibble-avatar-size: 22px;
    }
    .photo-tag {
      position: absolute;
      left: 4px;
      bottom: 4px;
      max-width: calc(100% - 8px);
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
    }
    .photo-skeleton {
      aspect-ratio: 1;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    @media (prefers-reduced-motion: no-preference) {
      .photo-skeleton {
        animation: kibble-sheet-skeleton-pulse 1.2s ease-in-out infinite;
      }
    }
    @keyframes kibble-sheet-skeleton-pulse {
      0%,
      100% {
        opacity: 0.5;
      }
      50% {
        opacity: 1;
      }
    }
    .photos-error {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .photos-error button {
      flex: none;
      border: 1px solid currentColor;
      background: none;
      color: inherit;
      border-radius: 8px;
      padding: 4px 10px;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
      min-height: 32px;
    }
  `}};customElements.define("kibble-label-sheet",dl);var Gv=[{name:"device_id",required:!0,selector:{device:{filter:{integration:"kibble"}}}},{name:"name",selector:{text:{}}},{name:"limit",selector:{number:{min:1,mode:"box"}}}],Qv={device_id:"Kibble device",name:"Name (optional)",limit:"Rows before \u201CShow more\u201D (optional, default 30)"},cl=class extends y{constructor(){super(...arguments);this._computeLabel=e=>Qv[e.name]??e.name}static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){this._config=e}render(){return this._config?customElements.get("ha-form")?l`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${Gv}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formValueChanged}
        ></ha-form>
      `:this._renderFallback():c}_renderFallback(){let e=Object.values(this.hass?.entities??{}),t=Object.values(this.hass?.devices??{}).filter(n=>e.some(s=>s.device_id===n.id&&s.platform==="kibble"));return l`
      <div class="fallback">
        <label>
          <span>Kibble device</span>
          <select @change=${n=>this._updateDeviceId(n.target.value)}>
            <option value="" ?selected=${!this._config?.device_id}>Choose a device\u2026</option>
            ${t.map(n=>l`<option value=${n.id} ?selected=${n.id===this._config?.device_id}>${n.name_by_user??n.name}</option>`)}
          </select>
        </label>
        <label>
          <span>Name (optional)</span>
          <input
            type="text"
            .value=${this._config?.name??""}
            @change=${n=>this._updateName(n.target.value)}
          />
        </label>
        <label>
          <span>Rows before "Show more" (optional, default 30)</span>
          <input
            type="number"
            min="1"
            .value=${this._config?.limit!=null?String(this._config.limit):""}
            @change=${n=>this._updateLimit(n.target.value)}
          />
        </label>
      </div>
    `}_formValueChanged(e){this._config=e.detail.value,this._fireConfigChanged()}_updateDeviceId(e){this._config&&(this._config={...this._config,device_id:e},this._fireConfigChanged())}_updateName(e){this._config&&(this._config={...this._config,name:e||void 0},this._fireConfigChanged())}_updateLimit(e){if(!this._config)return;let t=Number(e);this._config={...this._config,limit:e&&Number.isFinite(t)?t:void 0},this._fireConfigChanged()}_fireConfigChanged(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}static{this.styles=x`
    .fallback {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    select,
    input {
      min-height: 40px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      padding: 0 10px;
      font: inherit;
    }
  `}};customElements.define("kibble-timeline-card-editor",cl);var Yv={deviceId:"",catPresence:[]},ys=30;function Uh(i,r){let e=r==="follow"?null:r;return{...i,review:e,label:e}}var fr=class extends y{constructor(){super();this._entities=Yv;this._timelineFeed=new vs(()=>this.requestUpdate());this._imageCache=new fe;this._catsQuery=new te(()=>this.requestUpdate());this._detailGeneration=0;this._sheetTrigger=null;this._sentinelRef=A();this._railRef=A();this._sentinelObserver=null;this._observedSentinel=null;this._observedSentinelCapped=null;this._newestKnownUid=null;this._animateUids=new Set;this._sheetPhotoUids=new Set;this._stopReviewListening=null;this._outbox=null;this._unsubscribeOutbox=null;this._onRailScroll=()=>{this._updateEdges()};this._onEventRequested=e=>{this._loadEventDetail(e.detail.uid)};this._onSamplesRetryRequested=()=>{let e=this._sheetSummary?.uid;e&&this._loadEventDetail(e)};this._closeSheet=()=>{let e=Nh(this._sheetPhotoUids.size,this._locale());this._sheetSummary=null,this._sheetSamples=null,this._sheetSceneSubjects=[],this._sheetSessionCats=null,this._sheetSamplesFailed=!1,this._sheetGroup=[],this._sheetTogether=!1,this._sheetPhotoUids=new Set,this._sheetTrigger?.focus(),this._sheetTrigger=null,e&&this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))};this._onSampleAnswer=e=>{let{sampleUid:t,label:n}=e.detail;this._outbox&&(this._outbox.enqueue({kind:"photo",sampleUid:t,label:n}),this._sheetPhotoUids.add(t),this._sheetSamples&&(this._sheetSamples=this._sheetSamples.map(s=>s.uid===t?Uh(s,n):s)))};this._onAteChosen=e=>{let{visitUid:t,ate:n}=e.detail;this._outbox&&(this._outbox.enqueue({kind:"ate",visitUid:t,ate:n}),this._sheetSummary?.uid===t&&(this._sheetSummary={...this._sheetSummary,needs_ate:!1}))};this._loadOlder=()=>{this._timelineFeed.loadMore(this.hass,this._entryId,this._config?.limit??ys)};this._retryTimeline=()=>{this._timelineFeed.refresh(this.hass,this._entryId,this._config?.limit??ys)};this.previewPendingCount=0,this._filter="all",this._catFilter=null,this._sheetSummary=null,this._sheetSamples=null,this._sheetSceneSubjects=[],this._sheetSessionCats=null,this._sheetSamplesFailed=!1,this._sheetGroup=[],this._sheetTogether=!1,this._edgeTop=!1,this._edgeBottom=!1}static{this.properties={hass:{attribute:!1},_config:{state:!0},previewEvents:{attribute:!1},previewCats:{attribute:!1},previewPendingCount:{type:Number},_filter:{state:!0},_catFilter:{state:!0},_sheetSummary:{state:!0},_sheetSamples:{state:!0},_sheetSceneSubjects:{state:!0},_sheetSessionCats:{state:!0},_sheetSamplesFailed:{state:!0},_sheetGroup:{state:!0},_sheetTogether:{state:!0},_edgeTop:{state:!0},_edgeBottom:{state:!0}}}setConfig(e){if(!e.device_id&&!this.previewEvents)throw new Error("Kibble Timeline card: a device is required. Choose it in the card editor.");this._config=e}getCardSize(){return 6}static getStubConfig(e){return{type:"custom:kibble-timeline-card",device_id:Object.values(e.entities??{}).find(n=>n.platform==="kibble")?.device_id??""}}static getConfigElement(){return document.createElement("kibble-timeline-card-editor")}connectedCallback(){super.connectedCallback(),this._stopReviewListening=ri(()=>this._entryId,()=>{this._timelineFeed.refresh(this.hass,this._entryId,this._config?.limit??ys),this._refreshCats();let e=this._sheetSummary?.uid;e&&this._loadEventDetail(e,!0)})}disconnectedCallback(){super.disconnectedCallback(),this._stopReviewListening?.(),this._stopReviewListening=null,this._unsubscribeOutbox?.(),this._unsubscribeOutbox=null,this._outbox=null,this._imageCache.dispose(),this._timelineFeed.dispose(),this._sentinelObserver?.disconnect(),this._catsEntryId=void 0,this._detailGeneration+=1}willUpdate(){let e=this._config?.device_id;this.hass&&e&&(this.hass.entities!==this._resolvedEntities||this.hass.devices!==this._resolvedDevices||e!==this._resolvedDeviceId)&&(this._resolvedEntities=this.hass.entities,this._resolvedDevices=this.hass.devices,this._resolvedDeviceId=e,this._entities=Qe(this.hass.entities??{},e),this._entryId=Ye(this.hass.devices??{},e)),this.hass&&this._entryId&&this._joinOutbox(ni(this.hass,this._entryId)),this._timelineFeed.sync(this.hass,this._entryId,this._config?.limit??ys);let t=this.hass;if(t&&this._entryId&&t.callWS&&this._entryId!==this._catsEntryId){this._catsEntryId=this._entryId;let n=this._entryId;this._catsQuery.sync(n,()=>t.callWS({type:"kibble/cats",entry_id:n}).then(s=>s))}this._syncAnimation()}_syncAnimation(){let e=this._timelineFeed.state.items;if(!e||e.length===0)return;let t=e[0].uid;if(t===this._newestKnownUid){this._animateUids=new Set;return}let n=new Set;if(this._newestKnownUid!==null)for(let s of e){if(s.uid===this._newestKnownUid)break;n.add(s.uid)}this._animateUids=n,this._newestKnownUid=t}updated(){this._syncSentinel(),this._updateEdges()}_syncSentinel(){let e=this._sentinelRef.value??null,t=zo(this._config?.max_height)!=="";if(!(e===this._observedSentinel&&t===this._observedSentinelCapped)){if(this._sentinelObserver?.disconnect(),this._observedSentinel=e,this._observedSentinelCapped=t,!e){this._sentinelObserver=null;return}this._sentinelObserver=new IntersectionObserver(n=>{n.some(s=>s.isIntersecting)&&this._loadOlder()},{root:t?this._railRef.value:null,rootMargin:"200px"}),this._sentinelObserver.observe(e)}}_updateEdges(){let e=this._railRef.value;if(!e){(this._edgeTop||this._edgeBottom)&&(this._edgeTop=!1,this._edgeBottom=!1);return}let t=e.scrollTop>2,n=e.scrollHeight-e.scrollTop-e.clientHeight>2;t!==this._edgeTop&&(this._edgeTop=t),n!==this._edgeBottom&&(this._edgeBottom=n)}_locale(){return this.hass?.locale?.language??this.hass?.language}_mode(){let e=this._config?.device_id,t=this.hass?.devices,n=e?t?.[e]?.model:null;return gp(this._config?.mode,n)}_catColor(e){if(!e)return null;let t=this.previewCats?.find(s=>s.name===e);if(t)return q(t.color);let n=this._catsQuery.state.data?.cats.find(s=>s.name===e);return n?q(n.color):Ce(e)}_renderSummaryStrip(e,t){return e.length===0?c:l`
      <div class="summary-strip" role="group" aria-label="Today by cat">
        ${e.map(n=>{let s=this._catColor(n.cat)??"var(--secondary-text-color)",o=this._catFilter===n.cat,a=t==="fountain"?"drink":"meal",d=n.sessions>0?`${n.sessions} ${a}${n.sessions===1?"":"s"}`:`${n.visits} visit${n.visits===1?"":"s"}`,u=t==="fountain"&&n.estimatedMl>0?` \xB7 ~${n.estimatedMl} mL`:"";return l`
            <button
              type="button"
              class="cat-pill ${o?"active":""}"
              style=${`--cat-color:${s}`}
              aria-pressed=${String(o)}
              @click=${()=>{this._catFilter=o?null:n.cat}}
            >
              <span class="cat-pill-dot"></span>
              <span class="cat-pill-name">${n.cat}</span>
              <span class="cat-pill-stats">${d}${u}</span>
            </button>
          `})}
      </div>
    `}render(){if(!this._config||!this.hass)return c;let e=this._mode(),t=this.previewEvents!==void 0,n=this._timelineFeed.state,s=t?this.previewEvents??[]:n.items??[],o=new Date,a=yp(s,o),d=vp(s,this._filter,this._catFilter),u=mp(d,o.getTime()/1e3),h=bp(u,o),p=!t&&n.hasMore,f=!t&&!n.error&&!n.loading&&n.items!==null&&h.length===0,m=h.length===0&&s.length>0,b=this._config.name?.trim()||"",v=e==="fountain"?[{value:"all",label:"All"},{value:"cats",label:"Cats"},{value:"device",label:"Cycles"}]:[{value:"all",label:"All"},{value:"cats",label:"Cats"},{value:"device",label:"Feeds"}];return l`
      <ha-card data-mode=${e}>
        <div class="container">
          <div class="card-header ${b?"":"no-title"}">
            ${b?l`<h3 class="label">${b}</h3>`:c}
            <div class="filters ${b?"":"filters-full"}" role="group" aria-label="Filter activity">
              ${v.map(g=>l`
                  <button
                    type="button"
                    class="filter-btn"
                    aria-pressed=${String(this._filter===g.value)}
                    @click=${()=>{this._filter=g.value}}
                  >
                    ${g.label}
                  </button>
                `)}
            </div>
          </div>

          ${this._renderSummaryStrip(a,e)}

          ${t&&this.previewPendingCount>0?l`
                <button
                  type="button"
                  class="preview-review-bar"
                  @click=${()=>this.dispatchEvent(new CustomEvent("timeline-review-requested",{bubbles:!0,composed:!0}))}
                >
                  <span class="preview-review-copy">
                    <strong>Check photos</strong>
                    <span>${this.previewPendingCount} waiting to confirm for training</span>
                  </span>
                  <span class="preview-review-badge">${this.previewPendingCount}</span>
                </button>
              `:t?c:l`
                  <kibble-review-entry
                    class="review-entry"
                    .hass=${this.hass}
                    .entryId=${this._entryId}
                    .deviceMode=${e}
                    .cats=${this._catsQuery.state.data?.cats??[]}
                    .cache=${this._imageCache}
                    .revision=${n.items}
                  ></kibble-review-entry>
                `}

          <div class="rail-wrap">
            <div class="rail" style=${zo(this._config.max_height)} @scroll=${this._onRailScroll} ${P(this._railRef)}>
              ${!t&&n.error?this._renderError(n.error):c}
              ${f?this._renderEmpty(e):c}
              ${m?l`<p class="empty">No matching events for this filter.</p>`:c}
              ${h.map(g=>this._renderDay(g))}
              ${p?l`<div class="sentinel" ${P(this._sentinelRef)}></div>`:c}
              ${!t&&n.loadingMore?l`<p class="loading-more">Loading older events…</p>`:c}
            </div>
            <div class="edge-fade edge-fade-top ${this._edgeTop?"visible":""}"></div>
            <div class="edge-fade edge-fade-bottom ${this._edgeBottom?"visible":""}"></div>
          </div>
        </div>
      </ha-card>
      <kibble-label-sheet
        ?open=${this._sheetSummary!==null}
        .hass=${this.hass}
        .entryId=${this._entryId}
        .deviceMode=${e}
        .cache=${this._imageCache}
        .cats=${this._catsQuery.state.data?.cats??[]}
        .summary=${this._sheetSummary}
        .samples=${this._sheetSamples}
        .sceneSubjects=${this._sheetSceneSubjects}
        .sessionCats=${this._sheetSessionCats}
        .samplesFailed=${this._sheetSamplesFailed}
        .group=${this._sheetGroup}
        .groupTogether=${this._sheetTogether}
        @close-requested=${this._closeSheet}
        @sample-answer-requested=${this._onSampleAnswer}
        @ate-chosen=${this._onAteChosen}
        @event-requested=${this._onEventRequested}
        @samples-retry-requested=${this._onSamplesRetryRequested}
      ></kibble-label-sheet>
    `}_renderEmpty(e){return l`<p class="empty">
      ${e==="fountain"?"Nothing to show yet. Drinks, visits, and tray cycles appear here as they happen.":"Nothing to show yet. Feeds and visits appear here as they happen."}
    </p>`}_renderError(e){return l`
      <div class="error">
        <span>Couldn't load the timeline. ${e}</span>
        <button type="button" @click=${this._retryTimeline}>Try again</button>
      </div>
    `}_renderDay(e){return l`
      <div class="day">
        <div class="day-label">${e.label}</div>
        <div class="day-items">${e.groups.map(t=>this._renderRow(t))}</div>
      </div>
    `}_renderRow(e){let t=e.event,n=this._mode(),s=e.together===!0,o=pe(e.start??t.start,this._locale()),a=n==="fountain"&&t.kind==="feed"?"#0284c7":"var(--secondary-text-color)",d=s?"var(--secondary-text-color)":this._catColor(t.cat)??a,u=e.events.some(h=>this._animateUids.has(h.uid));return l`
      <div class="row ${u?"row-enter":""}">
        <time class="time">${o}</time>
        <span class="dot-col"><span class="dot" style="--dot-color:${s?this._togetherDotStyle(e.events):d}"></span></span>
        <div class="content">${s?this._renderTogether(e):this._renderKnown(e,d)}</div>
      </div>`}_renderTogether(e){let t=this._mode(),n=hp(e.events,t),s=e.start!=null&&e.end!=null?cp(e.start,e.end):null,o=fp(e.events,t);return l`
      <div class="together-heading">
        <button type="button" class="together-open" aria-label=${n} @click=${a=>this._openSheet(e,a.currentTarget)}>
          <span class="title-line">
            <span class="title together-title">${this._renderTogetherTitle(e.events,t)}</span>
            ${o!==null?l`<span class="volume-badge">~${o} mL</span>`:c}
          </span>
        </button>
      </div>
      ${s?l`<span class="meta">for ${s}</span>`:c}
      ${this._renderTogetherMedia(e)}`}_renderTogetherTitle(e,t){let n=In(e),s=n.map(d=>d.cat?l`<span class="cat-name" style="color:${this._catColor(d.cat)??"var(--secondary-text-color)"}">${d.cat}</span>`:l`<span class="together-unknown-name">Who?</span>`),o=l`${s.map((d,u)=>l`${u===0?c:u===s.length-1?s.length===2?" and ":", and ":", "}${d}`)}`,a=n[0];if(a&&a.kind!=="feed"&&n.every(d=>d.kind===a.kind&&d.open===a.open)){let d=s.length>1,u=a.open?a.kind==="eat"?t==="fountain"?d?"are drinking":"is drinking":d?"are eating":"is eating":d?"are here":"is here":Tt(a,t);return l`${o} ${u}`}return l`${n.map((d,u)=>l`${u?", ":c}${s[u]} ${Tt(d,t)}`)}`}_togetherDotStyle(e){let t=In(e);if(t.length===0)return"var(--secondary-text-color)";let n=100/t.length;return`conic-gradient(${t.map((o,a)=>`${o.cat?this._catColor(o.cat)??"var(--secondary-text-color)":"var(--secondary-text-color)"} ${a*n}% ${(a+1)*n}%`).join(", ")})`}_renderTogetherMedia(e){let t=e.events,n=t.find(d=>d.kind==="eat"&&Rn(d)!==null),s=t.find(d=>d.kind==="eat"&&!!d.clip&&!!d.scene)??t.find(d=>!!d.scene)??t.find(d=>d.kind==="eat"&&!!d.clip)??t.find(d=>d.kind==="eat"&&!!d.thumb)??t.find(d=>!!d.thumb)??e.event,o=t.find(d=>d.scene)?.scene??t.find(d=>d.thumb)?.thumb??null,a={...e,event:s};if(n){let d=Rn(n);if(d){let u={...e,event:n};return o?l`
          <div class="media media-eat">
            ${this._renderPhotoButton(a,o,"photo-tile photo-third")}
            ${this._renderComparePair(u,d,"third")}
          </div>
        `:l`<div class="media media-eat">${this._renderComparePair(u,d,"full")}</div>`}}return l`<div class="media">${this._renderPhotoButton(a,o,"photo-tile photo-visit")}</div>`}_renderKnown(e,t){let n=e.event;return l`
      ${this._renderTitle(e,t)}
      ${this._renderMeta(n)}
      ${this._renderMedia(e,n)}`}_renderTitle(e,t){let n=e.event,s=this._mode(),o=n.kind==="feed"?l`${s==="fountain"?"Flushed the tray":Gi(n)}`:n.cat?l`<span class="cat-name" style="color:${t}">${n.cat}</span> ${Tt(n,s)}`:l`${Do(n)?"Who was here?":Mn(n,s)}`,a=Do(n),d=Dn(n,s),u=a?`Who was here? ${pe(n.start,this._locale())}`:`Review ${d}, ${pe(n.start,this._locale())}`,h=s==="fountain"&&n.kind==="eat"?On(Fn(n)):null;return l`<button type="button" class="title-open ${a?"asks":""}" aria-label=${u} @click=${p=>this._openSheet(e,p.currentTarget)}>
      <span class="title-line">
        <span class="title">${o}</span>
        ${a?l`<span class="ask-chevron">${_("chevronRight")}</span>`:c}
        ${n.open?this._renderLiveRing(t):c}
        ${h!==null?l`<span class="volume-badge">~${h} mL</span>`:c}
        ${e.events.length>1?l`<span class="count-badge">${_p(n.kind,e.events.length,s)}</span>`:c}
      </span></button>`}_renderLiveRing(e){return l`
      <span class="live-badge" style="--dot-color:${e}" aria-label="Happening now">
        <span class="live-core"></span>
        <span class="live-pulse"></span>
      </span>
    `}_renderMeta(e){let t=this._mode();if(e.kind==="feed")return t==="fountain"?l`<span class="meta">Fresh OneWay rinse</span>`:c;let n=Ln(e);return n?l`<span class="meta">for ${n}</span>`:c}_renderMedia(e,t){let n=Rn(t);if(t.kind==="feed")return n?this._renderComparePair(e,n,"full"):c;let s=lp(t);return t.kind==="eat"&&n?s?l`
        <div class="media media-eat">
          ${this._renderPhotoButton(e,s,"photo-tile photo-third")}
          ${this._renderComparePair(e,n,"third")}
        </div>
      `:l`<div class="media media-eat">${this._renderComparePair(e,n,"full")}</div>`:l`<div class="media">${this._renderPhotoButton(e,s,"photo-tile photo-visit")}</div>`}_renderPhotoButton(e,t,n){let s=e.event,o=s.kind==="eat"&&!!s.clip,a=`View and correct: ${Dn(s,this._mode())}, ${pe(s.start,this._locale())}${o?". Has video.":""}`;return l`
      <button type="button" class="${n}" aria-label=${a} @click=${d=>this._openSheet(e,d.currentTarget)}>
        ${t?l`<kibble-image .hass=${this.hass} .asset=${t} .cache=${this._imageCache} alt=""></kibble-image>`:l`<span class="neutral-icon">${it()}</span>`}
        ${o?l`<span class="clip-badge">${_("play")}</span>`:c}
      </button>
    `}_renderComparePair(e,t,n){let s=`View and correct: ${Dn(e.event,this._mode())}, ${pe(e.event.start,this._locale())}`;return l`
      <div class="compare-pair ${n==="full"?"compare-full":"compare-third"}">
        <button type="button" class="compare-tile" aria-label=${`${s}. Before.`} @click=${o=>this._openSheet(e,o.currentTarget)}>
          ${t.before?l`<kibble-image .hass=${this.hass} .asset=${t.before} .cache=${this._imageCache} alt=""></kibble-image>`:c}
          <span class="compare-label">Before</span>
        </button>
        <button type="button" class="compare-tile" aria-label=${`${s}. After.`} @click=${o=>this._openSheet(e,o.currentTarget)}>
          ${t.after?l`<kibble-image .hass=${this.hass} .asset=${t.after} .cache=${this._imageCache} alt=""></kibble-image>`:c}
          <span class="compare-label">After</span>
        </button>
      </div>
    `}_refreshCats(){let e=this.hass,t=this._entryId;!e?.callWS||!t||this._catsQuery.refresh(()=>e.callWS({type:"kibble/cats",entry_id:t}).then(n=>n))}_applySheetDetail(e){let t=this._outbox?.pendingPhotoLabels(),n=this._outbox?.entries.some(s=>s.answer.kind==="ate"&&s.answer.visitUid===e.event.uid)??!1;this._sheetSummary=n?{...e.event,needs_ate:!1}:e.event,this._sheetSamples=e.samples.map(s=>{let o=t?.get(s.uid);return o===void 0?s:Uh(s,o)}),this._sheetSceneSubjects=e.scene_subjects,this._sheetSessionCats=e.cats,this._sheetSamplesFailed=!1,this.requestUpdate()}_loadEventDetail(e,t=!1){let n=this._sheetGroup.find(d=>d.uid===e);n&&(this._sheetSummary=n),t||(this._sheetSamples=null,this._sheetSceneSubjects=[],this._sheetSessionCats=null,this._sheetSamplesFailed=!1);let s=++this._detailGeneration,o=this.hass,a=this._entryId;if(!o?.callWS||!a){this._sheetSamplesFailed=!t;return}o.callWS({type:"kibble/event",entry_id:a,uid:e}).then(d=>{s===this._detailGeneration&&this._applySheetDetail(d)}).catch(()=>{s===this._detailGeneration&&(t||(this._sheetSamplesFailed=!0),this.requestUpdate())})}_openSheet(e,t){if(this.previewEvents!==void 0){this.dispatchEvent(new CustomEvent("timeline-event-selected",{detail:{event:e.event},bubbles:!0,composed:!0}));return}this._sheetTrigger=t,this._sheetGroup=e.events,this._sheetTogether=e.together===!0,this._sheetPhotoUids=new Set,this._sheetSessionCats=null,this._loadEventDetail(e.event.uid)}_joinOutbox(e){e!==this._outbox&&(this._unsubscribeOutbox?.(),this._outbox=e,this._unsubscribeOutbox=e.subscribe(t=>this._onOutbox(t)))}_onOutbox(e){let t=this._outbox,n=this._sheetSummary?.uid;e.type!=="dropped"||!t||!n||(this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Tn(t.drops)},bubbles:!0,composed:!0})),t.clearDrops(),this._loadEventDetail(n,!0))}static{this.styles=x`
    :host {
      display: block;
      --kibble-text-caption: 13px;
      --kibble-text-body: 15px;
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      --kibble-tl-accent: var(--kibble-feed, #de8a3a);
      --kibble-tl-accent-ink: #ffffff;
    }
    ha-card[data-mode="fountain"] {
      --kibble-tl-accent: #0284c7;
      --kibble-tl-accent-ink: #ffffff;
    }
    .container {
      container-type: inline-size;
      padding: 0 0 12px;
      min-width: 0;
    }
    .card-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .card-header.no-title {
      justify-content: stretch;
    }
    .label {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--primary-text-color);
    }
    .filters {
      display: inline-grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      border: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .filters-full {
      display: grid;
      width: 100%;
    }
    .filter-btn {
      appearance: none;
      min-height: 32px;
      padding: 0 11px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--secondary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
    }
    .filter-btn[aria-pressed="true"] {
      background: var(--kibble-tl-accent);
      color: var(--kibble-tl-accent-ink);
    }
    .filter-btn:hover:not([aria-pressed="true"]) {
      color: var(--primary-text-color);
    }
    .filter-btn:focus-visible {
      outline: 2px solid var(--kibble-tl-accent);
      outline-offset: 2px;
    }
    .summary-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
    }
    .cat-pill {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 34px;
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      line-height: 1.2;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .cat-pill:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .cat-pill.active {
      border-color: var(--cat-color);
      background: color-mix(in srgb, var(--cat-color) 16%, transparent);
    }
    .cat-pill:focus-visible {
      outline: 2px solid var(--kibble-tl-accent);
      outline-offset: 2px;
    }
    .cat-pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--cat-color);
      flex: 0 0 auto;
    }
    .cat-pill-name {
      font-weight: 700;
      color: var(--cat-color);
    }
    .cat-pill-stats {
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .preview-review-bar {
      appearance: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: calc(100% - 32px);
      margin: 12px 16px 2px;
      padding: 10px 13px;
      border-radius: 12px;
      border: 1px solid color-mix(in srgb, var(--kibble-tl-accent) 34%, transparent);
      background: color-mix(in srgb, var(--kibble-tl-accent) 11%, transparent);
      color: var(--primary-text-color);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .preview-review-bar:hover {
      background: color-mix(in srgb, var(--kibble-tl-accent) 16%, transparent);
    }
    .preview-review-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 13px;
      min-width: 0;
    }
    .preview-review-copy span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .preview-review-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 26px;
      height: 26px;
      padding: 0 8px;
      border-radius: 999px;
      background: var(--kibble-tl-accent);
      color: var(--kibble-tl-accent-ink);
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      flex: 0 0 auto;
    }
    .volume-badge {
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.13);
      border-radius: 999px;
      padding: 2px 8px;
      white-space: nowrap;
    }
    .review-entry {
      margin: 12px 16px 4px;
    }
    .empty {
      margin: 0;
      padding: 24px 16px;
      color: var(--secondary-text-color);
      font-size: var(--kibble-text-body);
    }
    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 8px 16px;
      padding: 10px 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
      font-size: var(--kibble-text-body);
    }
    .error button {
      flex: 0 0 auto;
      border: 1px solid currentColor;
      background: none;
      color: inherit;
      border-radius: 8px;
      padding: 6px 10px;
      font: inherit;
      cursor: pointer;
      min-height: 36px;
    }
    .error button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* The rail scrolls inside itself by default -- railStyle's own inline max-height (a real
       bounded cap unless a caller opts out with max_height: none) is what actually turns this
       into a scroll container; overflow/scrollbar rules here just style that container once it
       is one. */
    .rail-wrap {
      position: relative;
    }
    .rail {
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--divider-color) transparent;
    }
    .rail::-webkit-scrollbar {
      width: 6px;
    }
    .rail::-webkit-scrollbar-thumb {
      background: var(--divider-color);
      border-radius: 3px;
    }
    /* A soft hint that there is more above/below than the current scroll position shows --
       never blocks a tap (pointer-events: none), never fights the sticky day heading for
       attention (same background colour, so the seam between them is invisible). */
    .edge-fade {
      position: absolute;
      left: 0;
      right: 0;
      height: 28px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease;
    }
    .edge-fade-top {
      top: 0;
      background: linear-gradient(to bottom, var(--ha-card-background, var(--card-background-color, #fff)), transparent);
    }
    .edge-fade-bottom {
      bottom: 0;
      background: linear-gradient(to top, var(--ha-card-background, var(--card-background-color, #fff)), transparent);
    }
    .edge-fade.visible {
      opacity: 1;
    }
    .day-label {
      position: sticky;
      top: 0;
      z-index: 1;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      padding: 18px 16px 8px 96px;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .day-items {
      position: relative;
      margin-left: 96px;
      border-left: 2px solid var(--divider-color);
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 2px 0;
    }
    .row {
      position: relative;
      padding: 0 16px 0 22px;
    }
    @media (prefers-reduced-motion: no-preference) {
      .row-enter {
        animation: kibble-row-enter 420ms cubic-bezier(0.2, 0.7, 0.3, 1);
      }
    }
    @keyframes kibble-row-enter {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .time {
      position: absolute;
      left: -96px;
      width: 80px;
      padding-top: 2px;
      text-align: right;
      font-size: var(--kibble-text-caption);
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    .dot-col {
      position: absolute;
      left: -7px;
      top: 6px;
    }
    .dot {
      display: block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--dot-color);
      box-shadow: 0 0 0 3px var(--ha-card-background, var(--card-background-color, #fff));
    }
    .content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    /* The title and Review chip keep 48 px touch targets, but the negative block margin lets the
     * visible text sit exactly where a normal row's title does (top-aligned with its time). */
    .together-heading {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      margin-block: -14px;
    }
    .together-open {
      display: flex;
      align-items: center;
      flex: 1 1 auto;
      gap: 8px;
      min-width: 0;
      min-height: 48px;
      padding: 0;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .title-open {
      display: block;
      width: 100%;
      border: 0;
      margin: 0;
      padding: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      min-height: 48px;
    }
    .title-open:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    /* A visit nobody has named: the question is the row's action, so it looks like one. */
    .title-open.asks .title-line {
      display: inline-flex;
      flex-wrap: nowrap;
      gap: 4px;
      padding: 8px 4px 8px 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .ask-chevron {
      display: flex;
      font-size: 20px;
      color: var(--secondary-text-color);
    }
    .title-line {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .title {
      font-size: var(--kibble-text-body);
      font-weight: 600;
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }
    .cat-name {
      font-weight: 700;
    }
    .count-badge {
      font-size: var(--kibble-text-caption);
      font-weight: 500;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
      border-radius: 999px;
      padding: 2px 10px;
    }
    .meta {
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .live-badge {
      position: relative;
      width: 12px;
      height: 12px;
      flex: none;
    }
    .live-core {
      position: absolute;
      inset: 2px;
      border-radius: 50%;
      background: var(--dot-color);
    }
    .live-pulse {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1.5px solid var(--dot-color);
      opacity: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      .live-pulse {
        animation: kibble-pulse-ring 1.8s ease-out infinite;
      }
    }
    @keyframes kibble-pulse-ring {
      0% {
        transform: scale(0.7);
        opacity: 0.7;
      }
      100% {
        transform: scale(2);
        opacity: 0;
      }
    }
    .media {
      display: flex;
      gap: 10px;
      margin-top: 4px;
      padding-bottom: 14px;
    }
    .media-eat {
      align-items: stretch;
    }
    .photo-tile {
      position: relative;
      flex: none;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .clip-badge {
      position: absolute;
      left: 4px;
      bottom: 4px;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 14px;
      pointer-events: none;
    }
    span.photo-tile {
      cursor: default;
    }
    .photo-visit {
      width: 78px;
      height: 78px;
    }
    .photo-third {
      width: 30%;
      max-width: 120px;
      aspect-ratio: 1;
    }
    .neutral-icon {
      width: 60%;
      height: 60%;
      color: color-mix(in srgb, var(--primary-text-color) 40%, transparent);
    }
    .compare-pair {
      display: flex;
      gap: 8px;
      min-width: 0;
    }
    .compare-third {
      flex: 1 1 auto;
    }
    .compare-full {
      flex: 1 1 auto;
      width: 100%;
    }
    .compare-tile {
      position: relative;
      flex: 1 1 0;
      height: 130px;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      cursor: pointer;
    }
    .compare-full .compare-tile {
      height: 150px;
    }
    .compare-tile kibble-image {
      width: 100%;
      height: 100%;
    }
    .compare-label {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
    }
    .photo-tile:focus-visible,
    .compare-tile:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .sentinel {
      height: 1px;
      width: 100%;
    }
    .loading-more {
      margin: 0;
      padding: 10px 16px 2px;
      text-align: center;
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
    }
    @container (max-width: 440px) {
      .card-header {
        padding: 12px 14px 10px;
      }
      .summary-strip {
        padding: 9px 14px;
      }
      .day-label {
        padding-left: 74px;
      }
      .day-items {
        margin-left: 74px;
      }
      .row {
        padding: 0 14px 0 18px;
      }
      .time {
        left: -74px;
        width: 60px;
        font-size: 12px;
      }
      .photo-third {
        max-width: 92px;
      }
      .compare-tile {
        height: 108px;
      }
    }
    @container (max-width: 340px) {
      .day-label {
        padding-left: 64px;
      }
      .day-items {
        margin-left: 64px;
      }
      .time {
        left: -64px;
        width: 52px;
        font-size: 11px;
      }
      .compare-tile {
        height: 92px;
      }
    }
  `}};customElements.define("kibble-timeline-card",fr);window.customCards=window.customCards||[];window.customCards.push({type:"kibble-timeline-card",name:"Kibble Timeline",description:"Today's feeds and who's been by, one calm list, newest first, with real photos.",preview:!0});var Vh={items:null,total:0,pageIndex:0,hasNext:!1,hasPrevious:!1,loading:!1,error:null},xi=class{constructor(r,e){this._type=r;this._onChange=e;this.state=Vh;this._cursors=[null];this._key=null;this._generation=0}sync(r,e,t,n){if(e!==this._key){if(this._key=e,this._cursors=[null],!r?.callWS||!e){this.state=Vh;return}this._load(r,t,n,0,++this._generation)}}refresh(r,e,t){!r?.callWS||!this._key||this._load(r,e,t,this.state.pageIndex,++this._generation)}next(r,e,t){!r?.callWS||this.state.loading||!this.state.hasNext||this._load(r,e,t,this.state.pageIndex+1,this._generation)}previous(r,e,t){!r?.callWS||this.state.loading||this.state.pageIndex===0||this._load(r,e,t,this.state.pageIndex-1,this._generation)}async _load(r,e,t,n,s){this.state={...this.state,loading:!0,error:null},this._onChange();try{let o=this._cursors[n]??null,a={type:this._type,limit:t,...e,...o?{cursor:o}:{}},d=await r.callWS(a);if(s!==this._generation)return;this._cursors[n+1]=d.cursor,this.state={items:d.items,total:d.total,pageIndex:n,hasNext:d.has_more,hasPrevious:n>0,loading:!1,error:null}}catch(o){if(s!==this._generation)return;this.state={...this.state,loading:!1,error:G(o)}}this._onChange()}dispose(){this._generation+=1}};function pl(i){let r=i/1048576;if(r<1e3)return`${r<10?r.toFixed(1):Math.round(r)} MB`;let e=r/1024;return`${e<10?e.toFixed(1):Math.round(e)} GB`}function Wh(i){let r=i.retention_days===1?"1 day":`${i.retention_days} days`;return`Using ${pl(i.used_bytes)}, keeping ${r}`}function Kh(i){return i?`Feeder buffer ${pl(i.used_bytes)} of ${pl(i.cap_bytes)}`:null}var Zv="cat_recognition",Xv={learning:"learning",paused:"paused",learned:"learned"};function Jv(i){return i.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function Gh(i,r,e){let t=`cat_recognition_${Jv(e)}`;for(let n of Object.values(i))if(!(n.device_id!==r||n.disabled_by)&&n.entity_id.startsWith("sensor.")&&n.translation_key===Zv&&(n.unique_id?n.unique_id.endsWith(t):n.entity_id.endsWith(`_${t}`)))return n.entity_id}function Qh(i,r){if(!r)return null;let e=i.states[r];if(!e||e.state==="unknown"||e.state==="unavailable")return null;let t=Number(e.state);if(!Number.isFinite(t))return null;let n=Xv[String(e.attributes.learning_state)]??"learning";return{percent:Math.max(0,Math.min(100,t)),state:n}}var ey={nw:"se",ne:"sw",se:"nw",sw:"ne"},ty={se:{x:1,y:1},sw:{x:-1,y:1},ne:{x:1,y:-1},nw:{x:-1,y:-1}},Yh=xo;function ul(i){return Number.isFinite(i.width)&&Number.isFinite(i.height)&&i.width>0&&i.height>0}function xs(i){if(!ul(i))return[0,0,1,1];let{width:r,height:e}=i;if(r===e)return[0,0,1,1];if(r>e){let n=e/r/2;return[.5-n,0,.5+n,1]}let t=r/e/2;return[0,.5-t,1,.5+t]}function Zh(i,r,e){return Vi(i,r,e)}function Xh(i,r,e,t,n=Yh){if(!ul(t))return i;let{width:s,height:o}=t,a=vn(i,ey[r]),d=ty[r],u=Math.abs(e.x-a.x)*s,h=Math.abs(e.y-a.y)*o,p=(d.x>0?1-a.x:a.x)*s,f=(d.y>0?1-a.y:a.y)*o,m=n*Math.min(s,o),b=Math.min(Math.max(u,h,m),p,f),v=Ct(a.x+d.x*(b/s)),g=Ct(a.y+d.y*(b/o));return Ui(a,{x:v,y:g})}function Jh(i,r,e,t=Yh){if(!ul(e)||!Number.isFinite(r)||r<=0)return i;let{width:n,height:s}=e,o=(i[0]+i[2])/2,a=(i[1]+i[3])/2,d=t*Math.min(n,s),u=Math.min(n,s),h=Math.min(u,Math.max(d,et(i)*n*r)),p=h/n/2,f=h/s/2,m=Math.min(1-p,Math.max(p,o)),b=Math.min(1-f,Math.max(f,a));return[m-p,b-f,m+p,b+f]}function hl(i,r){return Math.hypot(i.x-r.x,i.y-r.y)}var iy=[0,0,1,1];function ry(i,r,e=1600){let t=Math.max(i,r);if(t<=0||t<=e)return{width:i,height:r};let n=e/t;return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(r*n))}}async function ef(i){if(typeof createImageBitmap!="function")return null;try{return await createImageBitmap(i,{imageOrientation:"from-image"})}catch{return null}}async function tf(i){if(typeof Image>"u"||typeof URL>"u")return null;let r=URL.createObjectURL(i);try{return await new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("decode failed")),n.src=r})}catch{return null}finally{URL.revokeObjectURL(r)}}async function ws(i){let r=await ef(i)??await tf(i);if(!r)return null;try{let{width:e,height:t}="naturalWidth"in r?{width:r.naturalWidth,height:r.naturalHeight}:{width:r.width,height:r.height};return e>0&&t>0?{width:e,height:t}:null}finally{"close"in r&&r.close()}}async function ks(i,r=iy,e=1600){let t=await ef(i)??await tf(i);if(!t)return i;try{let{width:n,height:s}="naturalWidth"in t?{width:t.naturalWidth,height:t.naturalHeight}:{width:t.width,height:t.height};if(n<=0||s<=0)return i;let[o,a,d,u]=r,h=Math.min(n-1,Math.max(0,Math.round(o*n))),p=Math.min(s-1,Math.max(0,Math.round(a*s))),f=Math.max(1,Math.round((d-o)*n)),m=Math.max(1,Math.round((u-a)*s)),{width:b,height:v}=ry(f,m,e),g=document.createElement("canvas");g.width=b,g.height=v;let k=g.getContext("2d");return k?(k.drawImage(t,h,p,f,m,0,0,b,v),await new Promise(T=>g.toBlob(T,"image/jpeg",.85))??i):i}catch{return i}finally{"close"in t&&t.close()}}function Cs(i,r){return r===i?i.name:`${i.name.replace(/\.[^./\\]+$/,"")||"photo"}.jpg`}var ny={queued:!0,compressing:!0,uploading:!0,added:!1,duplicate:!1,no_cat:!1,error:!1,canceled:!1},sy={queued:!1,compressing:!1,uploading:!1,added:!0,duplicate:!0,no_cat:!0,error:!0,canceled:!0},$s=class{constructor(r,e,t=2){this._handlers=r;this._onChange=e;this._concurrency=t;this._items=new Map;this._order=[];this._controllers=new Map;this._active=0;this._disposed=!1}get items(){return this._order.map(r=>this._items.get(r))}get(r){return this._items.get(r)}enqueue(r){let e=!1;for(let t of r)this._items.has(t)||(this._items.set(t,{id:t,status:"queued",message:null}),this._order.push(t),e=!0);e&&this._onChange()}start(){this._pump()}retry(r){let e=this._items.get(r);!e||e.status!=="error"||(this._items.set(r,{id:r,status:"queued",message:null}),this._onChange(),this._pump())}cancelPending(){let r=!1;for(let e of this._order){let t=this._items.get(e);ny[t.status]&&(t.status==="queued"?(this._items.set(e,{id:e,status:"canceled",message:null}),r=!0):this._controllers.get(e)?.abort())}r&&this._onChange()}get allSettled(){return this._order.length>0&&this._order.every(r=>sy[this._items.get(r).status])}tally(){let r={added:0,duplicate:0,no_cat:0,error:0,canceled:0};for(let e of this._items.values())e.status in r&&(r[e.status]+=1);return r}dispose(){this._disposed=!0;for(let r of this._controllers.values())r.abort()}_pump(){if(!this._disposed)for(;this._active<this._concurrency;){let r=this._order.find(e=>this._items.get(e)?.status==="queued");if(!r)return;this._run(r)}}_run(r){let e=new AbortController;this._controllers.set(r,e),this._active++,this._set(r,"compressing",null),this._handlers.compress(r,e.signal).then(t=>(this._set(r,"uploading",null),this._handlers.upload(r,t,e.signal))).then(t=>{this._set(r,t.status,t.message??null)}).catch(t=>{let n=e.signal.aborted||t instanceof DOMException&&t.name==="AbortError";this._set(r,n?"canceled":"error",n?null:t instanceof Error?t.message:"Couldn't upload this photo.")}).finally(()=>{this._controllers.delete(r),this._active--,this._pump()})}_set(r,e,t){this._items.has(r)&&(this._items.set(r,{id:r,status:e,message:t}),this._onChange())}};async function rf(i,r,e,t){if(i.fetchWithAuth)return i.fetchWithAuth(r,{method:"POST",body:e,signal:t});let n=i.auth?.data.access_token;if(!n||!i.hassUrl)throw new Error("Not authenticated.");let s=new Headers({Authorization:`Bearer ${n}`});return fetch(new URL(r,i.hassUrl),{method:"POST",body:e,headers:s,signal:t})}async function nf(i,r,e,t,n,s){let o=new FormData;o.append("file",t,n);let a=await rf(i,`/api/kibble/${r}/upload/training/${encodeURIComponent(e)}`,o,s);try{return await a.json()}catch{throw new Error(`Upload failed (${a.status}).`)}}async function sf(i,r,e,t,n,s){let o=new FormData;o.append("file",t,n);let a=await rf(i,`/api/kibble/${r}/upload/avatar/${encodeURIComponent(e)}`,o,s);try{return await a.json()}catch{throw new Error(`Upload failed (${a.status}).`)}}var oy=["nw","ne","se","sw"],fl=class extends y{constructor(){super();this._stageRef=A();this._pointers=new Map;this._dragCorner=null;this._dragMoveStart=null;this._pinchStart=null;this._resizeObserver=null;this.imageUrl="",this.naturalWidth=0,this.naturalHeight=0,this.crop=[0,0,1,1],this.circleGuide=!1,this.interactive=!0,this.fitParent=!1}static{this.properties={imageUrl:{type:String},naturalWidth:{type:Number},naturalHeight:{type:Number},crop:{attribute:!1},circleGuide:{type:Boolean},interactive:{type:Boolean},fitParent:{type:Boolean}}}connectedCallback(){super.connectedCallback(),this.fitParent&&this.parentElement&&typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(()=>this._applyParentFit()),this._resizeObserver.observe(this.parentElement))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._resizeObserver=null}updated(e){this.fitParent&&(e.has("naturalWidth")||e.has("naturalHeight"))&&this._applyParentFit()}_applyParentFit(){let e=this.parentElement;if(!e||this.naturalWidth<=0||this.naturalHeight<=0)return;let t=e.clientWidth,n=e.clientHeight;if(t<=0||n<=0)return;let s=Math.min(t/this.naturalWidth,n/this.naturalHeight);this.style.width=`${Math.max(1,this.naturalWidth*s)}px`,this.style.height=`${Math.max(1,this.naturalHeight*s)}px`}_pointToNormalized(e,t){let n=this._stageRef.value?.getBoundingClientRect();return n?Be(e,t,n):null}_emitChange(e){this.crop=e,this.dispatchEvent(new CustomEvent("crop-changed",{detail:{crop:e},bubbles:!0,composed:!0}))}_beginPinch(){this._dragCorner=null,this._dragMoveStart=null;let e=[...this._pointers.values()];e.length<2||(this._pinchStart={distance:hl(e[0],e[1]),crop:this.crop})}_capture(e){this._stageRef.value?.setPointerCapture(e.pointerId);let t=this._pointToNormalized(e.clientX,e.clientY);t&&this._pointers.set(e.pointerId,t)}_onHandlePointerDown(e,t){t.preventDefault(),t.stopPropagation(),this._capture(t),this._pointers.size>=2?this._beginPinch():this._dragCorner=e}_onBodyPointerDown(e){if(!this.interactive)return;if(e.preventDefault(),this._capture(e),this._pointers.size>=2){this._beginPinch();return}let t=this._pointToNormalized(e.clientX,e.clientY);t&&(this._dragMoveStart={point:t,crop:this.crop})}_onPointerMove(e){if(!this._pointers.has(e.pointerId))return;let t=this._pointToNormalized(e.clientX,e.clientY);if(!t)return;this._pointers.set(e.pointerId,t);let n={width:this.naturalWidth,height:this.naturalHeight};if(this._pinchStart&&this._pointers.size>=2){let s=[...this._pointers.values()],o=hl(s[0],s[1]);this._pinchStart.distance>0&&this._emitChange(Jh(this._pinchStart.crop,o/this._pinchStart.distance,n));return}if(this._dragCorner){this._emitChange(Xh(this.crop,this._dragCorner,t,n));return}this._dragMoveStart&&this._emitChange(Zh(this._dragMoveStart.crop,t.x-this._dragMoveStart.point.x,t.y-this._dragMoveStart.point.y))}_onPointerUp(e){this._pointers.delete(e.pointerId),this._pointers.size<2&&(this._pinchStart=null),this._pointers.size===0&&(this._dragCorner=null,this._dragMoveStart=null)}render(){let[e,t,n,s]=this.crop,o=`left:${e*100}%;top:${t*100}%;width:${(n-e)*100}%;height:${(s-t)*100}%;`,a=this.naturalWidth>0&&this.naturalHeight>0?`${this.naturalWidth} / ${this.naturalHeight}`:"1 / 1";return l`
      <div
        class="stage"
        style="aspect-ratio:${a};cursor:${this.interactive?"move":"default"}"
        ${P(this._stageRef)}
        @pointerdown=${d=>this._onBodyPointerDown(d)}
        @pointermove=${d=>this._onPointerMove(d)}
        @pointerup=${d=>this._onPointerUp(d)}
        @pointercancel=${d=>this._onPointerUp(d)}
      >
        ${this.imageUrl?l`<img src=${this.imageUrl} alt="" draggable="false" />`:c}
        <div class="frame" style=${o}>
          ${this.circleGuide?l`<div class="circle-guide"></div>`:c}
          ${this.interactive?oy.map(d=>l`<button type="button" class="handle handle-${d}" aria-label="Resize crop" @pointerdown=${u=>this._onHandlePointerDown(d,u)}></button>`):c}
        </div>
      </div>
    `}static{this.styles=x`
    :host {
      display: block;
      max-width: 100%;
      max-height: 100%;
    }
    .stage {
      position: relative;
      width: 100%;
      overflow: hidden;
      touch-action: none;
      background: #000;
      border-radius: 8px;
    }
    .stage img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      pointer-events: none;
      user-select: none;
    }
    .frame {
      position: absolute;
      box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
      border: 2px solid #fff;
      box-sizing: border-box;
    }
    .circle-guide {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1px dashed rgba(255, 255, 255, 0.85);
      pointer-events: none;
    }
    .handle {
      position: absolute;
      width: 28px;
      height: 28px;
      margin: -14px;
      padding: 0;
      border: none;
      background: none;
      touch-action: none;
      cursor: pointer;
    }
    .handle::after {
      content: "";
      position: absolute;
      inset: 8px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
    }
    .handle-nw {
      left: 0;
      top: 0;
      cursor: nwse-resize;
    }
    .handle-ne {
      right: 0;
      top: 0;
      left: auto;
      cursor: nesw-resize;
    }
    .handle-se {
      right: 0;
      bottom: 0;
      left: auto;
      cursor: nwse-resize;
    }
    .handle-sw {
      left: 0;
      bottom: 0;
      cursor: nesw-resize;
    }
  `}};customElements.define("kibble-crop-editor",fl);var ay=["button:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),ml=class extends y{constructor(){super();this._queue=null;this._tileGeneration=0;this._loadedFiles=null;this._closeButtonRef=A();this._keydownHandler=e=>{if(!this.open)return;if(e.key==="Escape"){e.preventDefault(),this._adjustingId?this._adjustingId=null:this._requestClose();return}if(e.key!=="Tab")return;let t=[...this.renderRoot.querySelectorAll(ay)];if(t.length===0)return;let n=this.renderRoot.querySelector(":focus"),s=n?t.indexOf(n):-1,o=e.shiftKey?s-1:s+1;(s===-1||o<0||o>=t.length)&&(e.preventDefault(),(e.shiftKey?t[t.length-1]:t[0])?.focus())};this.open=!1,this.files=[],this._tiles=[],this._adjustingId=null,this._queueTick=0}static{this.properties={open:{type:Boolean,reflect:!0},hass:{attribute:!1},entryId:{type:String},cat:{type:String},files:{attribute:!1},_tiles:{state:!0},_adjustingId:{state:!0},_queueTick:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),this._disposeTiles(),this._queue?.dispose()}willUpdate(e){e.has("open")&&this.open&&this._closeButtonRef.value?.focus(),this.open&&this.files!==this._loadedFiles&&(this._loadedFiles=this.files,this._resetForFiles(this.files))}_disposeTiles(){for(let e of this._tiles)URL.revokeObjectURL(e.objectUrl)}_resetForFiles(e){this._queue?.dispose(),this._queue=null,this._disposeTiles(),this._adjustingId=null;let t=++this._tileGeneration;this._tiles=e.map((n,s)=>({id:`f${s}`,file:n,objectUrl:URL.createObjectURL(n),naturalSize:null,crop:[0,0,1,1]}));for(let n of this._tiles)ws(n.file).then(s=>{t!==this._tileGeneration||!s||(n.naturalSize=s,n.crop=xs(s),this.requestUpdate())})}_removeTile(e){let t=this._tiles.find(n=>n.id===e);t&&URL.revokeObjectURL(t.objectUrl),this._tiles=this._tiles.filter(n=>n.id!==e)}_onCropChanged(e,t){let n=this._tiles.find(s=>s.id===e);n&&(n.crop=t),this.requestUpdate()}_startUpload(){let e=this.hass,t=this.entryId,n=this.cat;if(!e||!t||!n||this._tiles.length===0||this._queue)return;let s=this._tiles,o=new $s({compress:a=>ks(s.find(d=>d.id===a).file,s.find(d=>d.id===a).crop),upload:async(a,d,u)=>{let h=s.find(f=>f.id===a),p=await nf(e,t,n,d,Cs(h.file,d),u);return{status:p.status,message:p.message}}},()=>{this._queueTick++},2);o.enqueue(s.map(a=>a.id)),o.start(),this._queue=o,this._queueTick++}_requestClose(){this._queue?.cancelPending(),this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))}render(){if(!this.open)return c;let e=this._adjustingId?this._tiles.find(t=>t.id===this._adjustingId):void 0;return l`
      <div class="backdrop" role="dialog" aria-modal="true" aria-label="Add photos">
        <div class="sheet">
          <header>
            <span class="title">Add photos${this.cat?l` of ${this.cat}`:c}</span>
            <button type="button" class="close" ${P(this._closeButtonRef)} @click=${()=>this._requestClose()} aria-label="Close">${_("close")}</button>
          </header>
          ${this._tiles.length===0?l`<p class="empty">No photos chosen.</p>`:l`<div class="grid">${this._tiles.map(t=>this._renderTile(t))}</div>`}
          ${this._renderFooter()}
        </div>
        ${e?this._renderAdjust(e):c}
      </div>
    `}_renderTile(e){let t=this._queue?.get(e.id)?.status,n=this._queue?.get(e.id)?.message??null;return l`
      <div class="tile">
        <button type="button" class="tile-photo" aria-label="Adjust crop" ?disabled=${!!this._queue} @click=${()=>{this._adjustingId=e.id}}>
          <kibble-crop-editor .imageUrl=${e.objectUrl} .naturalWidth=${e.naturalSize?.width??0} .naturalHeight=${e.naturalSize?.height??0} .crop=${e.crop} .interactive=${!1}></kibble-crop-editor>
        </button>
        ${this._queue?c:l`<button type="button" class="remove" aria-label="Remove this photo" @click=${()=>this._removeTile(e.id)}>${"\xD7"}</button>`}
        ${t?this._renderTileStatus(e.id,t,n):c}
      </div>
    `}_renderTileStatus(e,t,n){return t==="queued"?c:t==="compressing"||t==="uploading"?l`<span class="tile-badge busy" aria-label="Uploading">${_("refresh")}</span>`:t==="added"?l`<span class="tile-badge added" aria-label="Added">${_("check")}</span>`:t==="duplicate"?l`<span class="tile-badge muted">Duplicate</span>`:t==="no_cat"?l`<span class="tile-badge muted">Not a cat</span>`:t==="canceled"?l`<span class="tile-badge muted">Canceled</span>`:l`
      <span class="tile-badge error" title=${n??"Couldn't upload this photo."}>
        Failed
        <button type="button" @click=${()=>this._queue?.retry(e)}>Retry</button>
      </span>
    `}_renderFooter(){let e=this._queue;if(e&&e.allSettled)return l`
        <div class="footer">
          <p class="tally">${this._tallyPhrase(e.tally())}</p>
          <button type="button" class="primary" @click=${()=>this._requestClose()}>Done</button>
        </div>
      `;if(e){let t=this._tiles.filter(n=>e.get(n.id)?.status!=="queued"&&e.get(n.id)?.status!=="compressing"&&e.get(n.id)?.status!=="uploading").length;return l`<div class="footer"><p class="progress">Adding ${t} of ${this._tiles.length}\u2026</p></div>`}return l`
      <div class="footer">
        <button type="button" class="primary" ?disabled=${this._tiles.length===0} @click=${()=>this._startUpload()}>Add ${this._tiles.length} photo${this._tiles.length===1?"":"s"}</button>
      </div>
    `}_tallyPhrase(e){let t=[];return e.added&&t.push(`${e.added} added`),e.duplicate&&t.push(`${e.duplicate} duplicate${e.duplicate===1?"":"s"}`),e.no_cat&&t.push(`${e.no_cat} not a cat`),e.error&&t.push(`${e.error} failed`),e.canceled&&t.push(`${e.canceled} canceled`),t.length>0?t.join(", "):"Nothing added."}_renderAdjust(e){return l`
      <div class="adjust">
        <div class="adjust-stage">
          <kibble-crop-editor
            .imageUrl=${e.objectUrl}
            .naturalWidth=${e.naturalSize?.width??0}
            .naturalHeight=${e.naturalSize?.height??0}
            .crop=${e.crop}
            .fitParent=${!0}
            @crop-changed=${t=>this._onCropChanged(e.id,t.detail.crop)}
          ></kibble-crop-editor>
        </div>
        <button type="button" class="adjust-done" @click=${()=>{this._adjustingId=null}}>Done</button>
      </div>
    `}static{this.styles=x`
    :host {
      display: block;
      --kibble-text-caption: 12px;
      --kibble-text-body: 14px;
      --kibble-text-title: 16px;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgba(0, 0, 0, 0.5);
    }
    .sheet {
      width: 100%;
      max-width: 560px;
      max-height: min(88vh, 780px);
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      padding-bottom: max(16px, env(safe-area-inset-bottom));
      box-sizing: border-box;
      border-radius: 16px 16px 0 0;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      overflow-y: auto;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .title {
      font-size: var(--kibble-text-title);
      font-weight: 600;
    }
    .close {
      flex: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .empty {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: var(--kibble-text-body);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
      gap: 10px;
    }
    .tile {
      position: relative;
    }
    .tile-photo {
      display: block;
      width: 100%;
      padding: 0;
      border: none;
      background: none;
      border-radius: 8px;
      overflow: hidden;
      cursor: pointer;
    }
    .tile-photo:disabled {
      cursor: default;
    }
    .remove {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: none;
      background: #222;
      color: #fff;
      font-size: 14px;
      line-height: 1;
      cursor: pointer;
    }
    .tile-badge {
      position: absolute;
      left: 6px;
      bottom: 6px;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .tile-badge.added {
      background: var(--kibble-feed, #43a96a);
    }
    .tile-badge.error {
      background: var(--error-color, #db4437);
      gap: 6px;
    }
    .tile-badge.error button {
      border: none;
      background: rgba(255, 255, 255, 0.25);
      color: #fff;
      border-radius: 999px;
      padding: 1px 8px;
      font: inherit;
      font-size: 10px;
      cursor: pointer;
    }
    @media (prefers-reduced-motion: no-preference) {
      .tile-badge.busy svg {
        animation: kibble-add-photos-spin 0.9s linear infinite;
      }
    }
    @keyframes kibble-add-photos-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .footer {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
      border-top: 1px solid var(--divider-color);
      padding-top: 12px;
    }
    .primary {
      min-height: 44px;
      border-radius: 8px;
      border: none;
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
      font: inherit;
      font-weight: 700;
      font-size: var(--kibble-text-body);
      cursor: pointer;
    }
    .primary:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .progress,
    .tally {
      margin: 0;
      text-align: center;
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
    }
    .adjust {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
      box-sizing: border-box;
      background: rgba(0, 0, 0, 0.94);
    }
    .adjust-stage {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .adjust-stage kibble-crop-editor {
      max-width: 100%;
      max-height: 100%;
    }
    .adjust-done {
      align-self: center;
      min-height: 44px;
      padding: 0 28px;
      border-radius: 999px;
      border: none;
      background: #fff;
      color: #111;
      font: inherit;
      font-weight: 700;
      font-size: var(--kibble-text-body);
      cursor: pointer;
    }
    .close:focus-visible,
    .tile-photo:focus-visible,
    .remove:focus-visible,
    .primary:focus-visible,
    .adjust-done:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `}};customElements.define("kibble-add-photos-sheet",ml);var bl=24,ly=["button:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),gl=class extends y{constructor(){super();this._trainingFeed=new xi("kibble/training",()=>this.requestUpdate());this._uploadObjectUrl="";this._uploadGeneration=0;this._closeButtonRef=A();this._fileInputRef=A();this._keydownHandler=e=>{if(!this.open)return;if(e.key==="Escape"){e.preventDefault(),this._uploadFile?this._cancelUpload():this._requestClose();return}if(e.key!=="Tab")return;let t=[...this.renderRoot.querySelectorAll(ly)];if(t.length===0)return;let n=this.renderRoot.querySelector(":focus"),s=n?t.indexOf(n):-1,o=e.shiftKey?s-1:s+1;(s===-1||o<0||o>=t.length)&&(e.preventDefault(),(e.shiftKey?t[t.length-1]:t[0])?.focus())};this.open=!1,this.cat=null,this._uploadFile=null,this._uploadNaturalSize=null,this._uploadCrop=[0,0,1,1],this._busy=!1,this._error=null}static{this.properties={open:{type:Boolean,reflect:!0},hass:{attribute:!1},entryId:{type:String},cache:{attribute:!1},cat:{attribute:!1},_uploadFile:{state:!0},_uploadNaturalSize:{state:!0},_uploadCrop:{attribute:!1},_busy:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydownHandler)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydownHandler),this._trainingFeed.dispose(),this._cancelUpload()}willUpdate(e){e.has("open")&&this.open&&this._closeButtonRef.value?.focus(),e.has("open")&&!this.open&&(this._cancelUpload(),this._error=null);let t=this.hass,n=this.entryId,s=this.cat;this.open&&t?.callWS&&n&&s&&this._trainingFeed.sync(t,`${n}:${s.name}`,this._feedParams(),bl)}_feedParams(){return{entry_id:this.entryId,cat:this.cat?.name}}_requestClose(){this.dispatchEvent(new CustomEvent("close-requested",{bubbles:!0,composed:!0}))}_emitChanged(e,t){let n=this.cat;n&&this.dispatchEvent(new CustomEvent("avatar-changed",{detail:{cat:n.name,avatar:e,avatarCustom:t},bubbles:!0,composed:!0}))}async _chooseExisting(e){let t=this.hass,n=this.entryId,s=this.cat;if(!(!t?.callWS||!n||!s||!e||this._busy)){this._busy=!0,this._error=null;try{let o=await t.callWS({type:"kibble/cats/avatar/set",entry_id:n,cat:s.name,asset_id:e.id});this._emitChanged(o.avatar,!0),this._requestClose()}catch(o){this._error=G(o)}finally{this._busy=!1}}}async _onReset(){let e=this.hass,t=this.entryId,n=this.cat;if(!(!e?.callWS||!t||!n||this._busy)){this._busy=!0,this._error=null;try{let s=await e.callWS({type:"kibble/cats/avatar/clear",entry_id:t,cat:n.name});this._emitChanged(s.avatar,!1),this._requestClose()}catch(s){this._error=G(s)}finally{this._busy=!1}}}_onFileChosen(e){let t=e.target,n=t.files?.[0]??null;if(t.value="",!n)return;this._uploadFile=n,this._uploadObjectUrl=URL.createObjectURL(n),this._uploadNaturalSize=null,this._uploadCrop=[0,0,1,1];let s=++this._uploadGeneration;ws(n).then(o=>{s!==this._uploadGeneration||!o||(this._uploadNaturalSize=o,this._uploadCrop=xs(o))})}_cancelUpload(){this._uploadObjectUrl&&URL.revokeObjectURL(this._uploadObjectUrl),this._uploadObjectUrl="",this._uploadFile=null,this._uploadNaturalSize=null}async _confirmUpload(){let e=this.hass,t=this.entryId,n=this.cat,s=this._uploadFile;if(!(!e||!t||!n||!s||this._busy)){this._busy=!0,this._error=null;try{let o=await ks(s,this._uploadCrop),a=await sf(e,t,n.name,o,Cs(s,o),new AbortController().signal);if(a.error||!a.avatar){this._error=a.error??"Couldn't save that photo.";return}this._emitChanged(a.avatar,!0),this._requestClose()}catch(o){this._error=o instanceof Error?o.message:"Couldn't save that photo."}finally{this._busy=!1}}}render(){let e=this.cat;return!this.open||!e?c:l`
      <div class="backdrop" role="dialog" aria-modal="true" aria-label=${`Change ${e.name}'s picture`}>
        <div class="sheet">
          <header>
            <span class="title">Change picture</span>
            <button type="button" class="close" ${P(this._closeButtonRef)} @click=${()=>this._requestClose()} aria-label="Close">${_("close")}</button>
          </header>
          ${this._uploadFile?this._renderUploadAdjust():this._renderGrid(e)}
          ${this._error?l`<p class="error">${this._error}</p>`:c}
        </div>
      </div>
    `}_renderGrid(e){let t=this._trainingFeed.state;return l`
      <input type="file" accept="image/*" hidden ${P(this._fileInputRef)} @change=${n=>this._onFileChosen(n)} />
      <div class="grid">
        <button type="button" class="tile upload-tile" ?disabled=${this._busy} @click=${()=>this._fileInputRef.value?.click()}>Upload</button>
        ${(t.items??[]).map(n=>this._renderSampleTile(e,n))}
      </div>
      ${t.error?l`<p class="error">${t.error}</p>`:c}
      ${t.items&&t.items.length===0?l`<p class="empty">No training photos yet -- upload one instead.</p>`:c}
      ${this._renderPager(t)}
      ${e.avatar_custom?l`<button type="button" class="reset" ?disabled=${this._busy} @click=${()=>this._onReset()}>Reset to automatic</button>`:c}
    `}_renderSampleTile(e,t){let n=t.body??t.face,s=!!(n&&e.avatar?.id===n.id);return l`
      <button type="button" class="tile photo-tile ${s?"current":""}" ?disabled=${this._busy||!n} aria-label="Use this photo" @click=${()=>this._chooseExisting(n)}>
        ${n?l`<kibble-image .hass=${this.hass} .asset=${n} .cache=${this.cache} alt=""></kibble-image>`:c}
      </button>
    `}_renderPager(e){return e.items===null||!e.hasNext&&!e.hasPrevious?c:l`
      <div class="pager">
        <button type="button" ?disabled=${!e.hasPrevious||e.loading} @click=${()=>this._trainingFeed.previous(this.hass,this._feedParams(),bl)}>Previous</button>
        <button type="button" ?disabled=${!e.hasNext||e.loading} @click=${()=>this._trainingFeed.next(this.hass,this._feedParams(),bl)}>Next</button>
      </div>
    `}_renderUploadAdjust(){let e=this._uploadNaturalSize;return l`
      <div class="adjust">
        <div class="adjust-stage">
          <kibble-crop-editor
            .imageUrl=${this._uploadObjectUrl}
            .naturalWidth=${e?.width??0}
            .naturalHeight=${e?.height??0}
            .crop=${this._uploadCrop}
            .circleGuide=${!0}
            .fitParent=${!0}
            @crop-changed=${t=>{this._uploadCrop=t.detail.crop}}
          ></kibble-crop-editor>
        </div>
        <div class="adjust-actions">
          <button type="button" class="secondary" ?disabled=${this._busy} @click=${()=>this._cancelUpload()}>Back</button>
          <button type="button" class="primary" ?disabled=${this._busy} @click=${()=>this._confirmUpload()}>Use this photo</button>
        </div>
      </div>
    `}static{this.styles=x`
    :host {
      display: block;
      --kibble-text-caption: 12px;
      --kibble-text-body: 14px;
      --kibble-text-title: 16px;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgba(0, 0, 0, 0.5);
    }
    .sheet {
      width: 100%;
      max-width: 560px;
      max-height: min(88vh, 780px);
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      padding-bottom: max(16px, env(safe-area-inset-bottom));
      box-sizing: border-box;
      border-radius: 16px 16px 0 0;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      overflow-y: auto;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .title {
      font-size: var(--kibble-text-title);
      font-weight: 600;
    }
    .close {
      flex: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
      gap: 10px;
    }
    .tile {
      aspect-ratio: 1;
      padding: 0;
      border: none;
      border-radius: 8px;
      overflow: hidden;
      cursor: pointer;
    }
    .tile:disabled {
      cursor: default;
      opacity: 0.6;
    }
    .photo-tile {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      box-sizing: border-box;
      border: 2px solid transparent;
    }
    .photo-tile.current {
      border-color: var(--kibble-feed, #43a96a);
    }
    .upload-tile {
      border: 2px dashed var(--divider-color);
      background: none;
      color: var(--primary-color, #03a9f4);
      font: inherit;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
    }
    .empty {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: var(--kibble-text-body);
    }
    .pager {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }
    .pager button {
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      border-radius: 8px;
      padding: 0 14px;
      min-height: 36px;
      font: inherit;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
      cursor: pointer;
    }
    .pager button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .reset {
      align-self: center;
      border: none;
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: var(--kibble-text-caption);
      text-decoration: underline;
      cursor: pointer;
      min-height: 32px;
    }
    .reset:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .error {
      margin: 0;
      padding: 8px 10px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
      font-size: var(--kibble-text-caption);
    }
    .adjust {
      display: flex;
      flex-direction: column;
      gap: 14px;
      height: min(70vh, 420px);
    }
    .adjust-stage {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .adjust-stage kibble-crop-editor {
      max-width: 320px;
      max-height: 100%;
    }
    .adjust-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
    }
    .primary,
    .secondary {
      min-height: 44px;
      padding: 0 22px;
      border-radius: 8px;
      border: none;
      font: inherit;
      font-weight: 700;
      font-size: var(--kibble-text-body);
      cursor: pointer;
    }
    .primary {
      background: var(--kibble-feed, #43a96a);
      color: var(--kibble-ink-on-feed, #10301d);
    }
    .secondary {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
    }
    .primary:disabled,
    .secondary:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .close:focus-visible,
    .tile:focus-visible,
    .reset:focus-visible,
    .pager button:focus-visible,
    .primary:focus-visible,
    .secondary:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `}};customElements.define("kibble-avatar-picker",gl);var dy=[{name:"device_id",required:!0,selector:{device:{filter:{integration:"kibble"}}}},{name:"name",selector:{text:{}}}],cy={device_id:"Kibble device",name:"Name (optional)"},_l=class extends y{constructor(){super(...arguments);this._computeLabel=e=>cy[e.name]??e.name}static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){this._config=e}render(){return this._config?customElements.get("ha-form")?l`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${dy}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formValueChanged}
        ></ha-form>
      `:this._renderFallback():c}_renderFallback(){let e=Object.values(this.hass?.entities??{}),t=Object.values(this.hass?.devices??{}).filter(n=>e.some(s=>s.device_id===n.id&&s.platform==="kibble"));return l`
      <div class="fallback">
        <label>
          <span>Kibble device</span>
          <select @change=${n=>this._updateDeviceId(n.target.value)}>
            <option value="" ?selected=${!this._config?.device_id}>Choose a device\u2026</option>
            ${t.map(n=>l`<option value=${n.id} ?selected=${n.id===this._config?.device_id}>${n.name_by_user??n.name}</option>`)}
          </select>
        </label>
        <label>
          <span>Name (optional)</span>
          <input
            type="text"
            .value=${this._config?.name??""}
            @change=${n=>this._updateName(n.target.value)}
          />
        </label>
      </div>
    `}_formValueChanged(e){this._config=e.detail.value,this._fireConfigChanged()}_updateDeviceId(e){this._config&&(this._config={...this._config,device_id:e},this._fireConfigChanged())}_updateName(e){this._config&&(this._config={...this._config,name:e||void 0},this._fireConfigChanged())}_fireConfigChanged(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}static{this.styles=x`
    .fallback {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    select,
    input {
      min-height: 40px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      padding: 0 10px;
      font: inherit;
    }
  `}};customElements.define("kibble-cats-card-editor",_l);var py={deviceId:"",catPresence:[]},dt=24,uy=3e3,hy={learning:"still learning",paused:"learning paused",learned:"learned"},vl=class extends y{constructor(){super();this._entities=py;this._catsQuery=new te(()=>this.requestUpdate(),{retry:mt,timeoutMs:bt});this._trainingFeeds=new Map;this._imageCache=new fe;this._stopReviewListening=null;this._onCatMenuFocusOut=e=>{let t=e.currentTarget,n=e.relatedTarget;(!n||!t.contains(n))&&this._closeCatMenu()};this._onCatMenuKeydown=e=>{if(e.key!=="Escape")return;let t=e.currentTarget.querySelector(".cat-menu-trigger");this._closeCatMenu(),t?.focus()};this._onAvatarChanged=e=>{let{cat:t,avatar:n,avatarCustom:s}=e.detail;this._catsQuery.patch(o=>({...o,cats:o.cats.map(a=>a.name===t?{...a,avatar:n,avatar_custom:s}:a)}))};this._addName="",this._addBusy=!1,this._addError=null,this._actionError=null,this._openMenuFor=null,this._deleteConfirmFor=null,this._expandedTraining=null,this._addPhotosOpen=!1,this._addPhotosCat=null,this._addPhotosFiles=[],this._avatarPickerCat=null}static{this.properties={hass:{attribute:!1},_config:{state:!0},_addName:{state:!0},_addBusy:{state:!0},_addError:{state:!0},_actionError:{state:!0},_openMenuFor:{state:!0},_deleteConfirmFor:{state:!0},_expandedTraining:{state:!0},_addPhotosOpen:{state:!0},_addPhotosCat:{state:!0},_addPhotosFiles:{state:!0},_avatarPickerCat:{state:!0}}}setConfig(e){if(!e.device_id)throw new Error("Kibble Cats card: a device is required. Choose it in the card editor.");this._config=e}getCardSize(){return 8}static getStubConfig(e){return{type:"custom:kibble-cats-card",device_id:Object.values(e.entities??{}).find(n=>n.platform==="kibble")?.device_id??""}}static getConfigElement(){return document.createElement("kibble-cats-card-editor")}connectedCallback(){super.connectedCallback(),this._catsQuery.retryNow(),this._stopReviewListening=ri(()=>this._entryId,()=>{this._refreshCats();let e=this._expandedTraining;e&&this._trainingFeed(e).refresh(this.hass,{entry_id:this._entryId,cat:e},dt)})}disconnectedCallback(){super.disconnectedCallback(),this._stopReviewListening?.(),this._stopReviewListening=null,this._catsQuery.dispose(),this._imageCache.dispose();for(let e of this._trainingFeeds.values())e.dispose();clearTimeout(this._deleteConfirmTimer)}willUpdate(){let e=this._config?.device_id;this.hass&&e&&(this.hass.entities!==this._resolvedEntities||this.hass.devices!==this._resolvedDevices||e!==this._resolvedDeviceId)&&(this._resolvedEntities=this.hass.entities,this._resolvedDevices=this.hass.devices,this._resolvedDeviceId=e,this._entities=Qe(this.hass.entities??{},e),this._entryId=Ye(this.hass.devices??{},e));let t=this.hass?.callWS,n=this._entryId;if(this.hass&&n&&t&&(this._catsQuery.sync(n,()=>t({type:"kibble/cats",entry_id:n}).then(s=>s)),this._expandedTraining)){let s=this._expandedTraining;this._trainingFeed(s).sync(this.hass,`${n}:${s}`,{entry_id:n,cat:s},dt)}}_trainingFeed(e){let t=this._trainingFeeds.get(e);return t||(t=new xi("kibble/training",()=>this.requestUpdate()),this._trainingFeeds.set(e,t)),t}render(){if(!this._config||!this.hass)return c;let e=this._catsQuery.state.data?.cats??[],t=this._catsQuery.state.data?.storage??null,n=t?Kh(t.device_spool):null;return l`
      <ha-card>
        <div class="container">
          ${this._config.name?l`<div class="label">${this._config.name}</div>`:c}
          ${this._actionError?this._renderActionError():c}
          ${this._catsQuery.state.reconnecting?l`<p class="storage-line" role="status"><span>Reconnecting\u2026</span></p>`:c}
          <section class="roster">
            ${this._renderRosterBody(e)}
            ${this._renderAddCat()}
          </section>
          ${this._expandedTraining?this._renderTrainingPanel(this._expandedTraining):c}
          ${e.length>0?l`
                <kibble-review-entry .hass=${this.hass} .entryId=${this._entryId} .cats=${e} .cache=${this._imageCache} .revision=${this._catsQuery.state.data}></kibble-review-entry>
                <kibble-learning-line summary .hass=${this.hass} .entryId=${this._entryId}></kibble-learning-line>
              `:c}
          ${t?l`
                <p class="storage-line">
                  <span>${Wh(t)}</span>
                  ${n?l`<span class="quiet">${n}</span>`:c}
                </p>
              `:c}
        </div>
      </ha-card>
      <input type="file" class="add-photos-file-input" multiple accept="image/*" hidden @change=${s=>this._onAddPhotosChosen(s)} />
      <kibble-add-photos-sheet
        ?open=${this._addPhotosOpen}
        .hass=${this.hass}
        .entryId=${this._entryId}
        .cat=${this._addPhotosCat??void 0}
        .files=${this._addPhotosFiles}
        @close-requested=${()=>this._closeAddPhotos()}
      ></kibble-add-photos-sheet>
      <kibble-avatar-picker
        ?open=${this._avatarPickerCat!==null}
        .hass=${this.hass}
        .entryId=${this._entryId}
        .cache=${this._imageCache}
        .cat=${e.find(s=>s.name===this._avatarPickerCat)??null}
        @close-requested=${()=>this._closeAvatarPicker()}
        @avatar-changed=${this._onAvatarChanged}
      ></kibble-avatar-picker>
    `}_renderRosterBody(e){let{data:t,error:n}=this._catsQuery.state;return t===null?n?l`<div class="error"><span>Couldn\u2019t load your cats.</span><button type="button" @click=${()=>this._catsQuery.retryNow()}>Try again</button></div>`:l`<p class="empty">Loading your cats\u2026</p>`:e.length===0?l`<p class="empty">No cats yet. Add one to start training.</p>`:l`<div class="cat-list">${e.map(s=>this._renderCatTile(s))}</div>`}_renderActionError(){let e=this._actionError;return e?l`
      <div class="error">
        <span>${e.message}</span>
        <button
          type="button"
          @click=${()=>{this._actionError=null,e.retry()}}
        >
          Try again
        </button>
      </div>
    `:c}_renderCatTile(e){let t=new Date,n=e.last_seen!=null?`Seen ${Vt(new Date(e.last_seen*1e3),t)}`:"Not seen yet",s=`${e.meals_today} ${e.meals_today===1?"meal":"meals"} today`,o=e.training.total===0?"Not trained yet":`${e.training.total} ${e.training.total===1?"photo":"photos"} trained`,a=this._config?.device_id,d=this.hass&&a?Gh(this.hass.entities??{},a,e.name):void 0,u=this.hass?Qh(this.hass,d):null;return l`
      <div class="cat-tile">
        <kibble-avatar class=${e.present?"present":""} .hass=${this.hass} .name=${e.name} .colorIndex=${e.color} .asset=${e.avatar} .cache=${this._imageCache}></kibble-avatar>
        <div class="cat-text">
          <span class="cat-name">${e.name}</span>
          <span class="cat-meta">${n}, ${s}</span>
          <span class="cat-meta quiet">${o}</span>
          ${u?l`
                <div class="learning-row">
                  <span class="learning-track" aria-hidden="true"><span class="learning-fill" style="width:${u.percent}%"></span></span>
                </div>
                <span class="learning-state">${u.percent}% recognized, ${hy[u.state]}</span>
              `:c}
        </div>
        <div class="cat-menu" @focusout=${this._onCatMenuFocusOut} @keydown=${this._onCatMenuKeydown}>
          <button
            type="button"
            class="cat-menu-trigger"
            aria-haspopup="menu"
            aria-label=${`Options for ${e.name}`}
            @click=${()=>this._toggleCatMenu(e.name)}
          >
            ${_("dotsVertical")}
          </button>
          ${this._openMenuFor===e.name?this._renderCatMenu(e):c}
        </div>
      </div>
    `}_renderCatMenu(e){let t=this._deleteConfirmFor===e.name,n=this._expandedTraining===e.name;return l`
      <div class="menu" role="menu">
        <button type="button" role="menuitem" @click=${()=>this._openAvatarPicker(e.name)}>Change picture</button>
        <button type="button" role="menuitem" @click=${()=>this._toggleTraining(e.name)}>${n?"Hide training photos":`View training (${e.training.total})`}</button>
        <button type="button" role="menuitem" class="danger ${t?"confirming":""}" @click=${()=>this._onDeleteCatClick(e.name)}>
          ${t?"Tap again to delete":"Delete cat\u2026"}
        </button>
      </div>
    `}_toggleCatMenu(e){this._openMenuFor=this._openMenuFor===e?null:e}_closeCatMenu(){this._openMenuFor=null,clearTimeout(this._deleteConfirmTimer),this._deleteConfirmFor=null}_toggleTraining(e){this._openMenuFor=null,this._expandedTraining=this._expandedTraining===e?null:e}_openAvatarPicker(e){this._openMenuFor=null,this._avatarPickerCat=e}_closeAvatarPicker(){this._avatarPickerCat=null,this._refreshCats()}_onDeleteCatClick(e){if(this._deleteConfirmFor===e){clearTimeout(this._deleteConfirmTimer),this._deleteConfirmFor=null,this._openMenuFor=null,this._deleteCat(e);return}this._deleteConfirmFor=e,this._deleteConfirmTimer=setTimeout(()=>{this._deleteConfirmFor=null,this.requestUpdate()},uy)}_deleteCat(e){let t=this._callWS("kibble/cats/delete",{name:e});t&&t.then(()=>{this._trainingFeeds.delete(e),this._expandedTraining===e&&(this._expandedTraining=null),this._refreshCats()}).catch(n=>{this._actionError={message:`Couldn't delete ${e}. ${G(n)}`,retry:()=>this._deleteCat(e)}})}_renderAddCat(){return l`
      <form class="add-cat" @submit=${this._onAddCatSubmit}>
        <input
          type="text"
          placeholder="Add a cat"
          aria-label="New cat's name"
          .value=${this._addName}
          ?disabled=${this._addBusy}
          @input=${e=>{this._addName=e.target.value}}
        />
        <button type="submit" ?disabled=${this._addBusy||!this._addName.trim()}>Add a cat</button>
        ${this._addError?l`<span class="inline-error">${this._addError}</span>`:c}
      </form>
    `}async _onAddCatSubmit(e){e.preventDefault();let t=this._addName.trim(),n=t?this._callWS("kibble/cats/add",{name:t}):null;if(n){this._addBusy=!0,this._addError=null;try{await n,this._addName="",this._refreshCats()}catch(s){this._addError=G(s)}finally{this._addBusy=!1}}}_renderTrainingPanel(e){let t=this._trainingFeed(e),n=t.state;return l`
      <section class="training">
        <div class="training-heading">
          <span>${e}\u2019s training photos${n.items!==null?` (${n.total})`:""}</span>
          <button type="button" class="icon-button" aria-label="Close training photos" @click=${()=>this._toggleTraining(e)}>${_("close")}</button>
        </div>
        <div class="training-actions">
          <button type="button" class="add-photos-button" @click=${()=>this._openAddPhotos(e)}>Add photos</button>
        </div>
        ${n.error?this._renderPagedError(n.error,()=>t.refresh(this.hass,{entry_id:this._entryId,cat:e},dt)):c}
        ${n.items&&n.items.length===0?l`<p class="empty">No training photos yet.</p>`:c}
        <div class="training-grid">${(n.items??[]).map(s=>this._renderTrainingTile(e,s))}</div>
        ${this._renderPager(n,dt,()=>t.previous(this.hass,{entry_id:this._entryId,cat:e},dt),()=>t.next(this.hass,{entry_id:this._entryId,cat:e},dt))}
      </section>
    `}_renderTrainingTile(e,t){let n=new Date(t.created*1e3).toLocaleDateString();return l`
      <div class="training-tile">
        <span class="training-crops">
          ${t.body?l`<kibble-image .hass=${this.hass} .asset=${t.body} .cache=${this._imageCache} alt=""></kibble-image>`:c}
          ${t.face?l`<kibble-image .hass=${this.hass} .asset=${t.face} .cache=${this._imageCache} alt=""></kibble-image>`:c}
        </span>
        <button type="button" class="remove" aria-label=${`Remove this training photo of ${e}, added ${n}`} @click=${()=>this._removeTraining(e,t.uid)}>
          ${_("close")}
        </button>
      </div>
    `}_removeTraining(e,t){let n=this._callWS("kibble/training/remove",{uids:[t]});n&&n.then(()=>{this._trainingFeed(e).refresh(this.hass,{entry_id:this._entryId,cat:e},dt),this._refreshCats()}).catch(s=>{this._actionError={message:`Couldn't remove this photo. ${G(s)}`,retry:()=>this._removeTraining(e,t)}})}_openAddPhotos(e){this._addPhotosCat=e,this.renderRoot.querySelector(".add-photos-file-input")?.click()}_onAddPhotosChosen(e){let t=e.target,n=t.files?[...t.files]:[];t.value="",n.length!==0&&(this._addPhotosFiles=n,this._addPhotosOpen=!0)}_closeAddPhotos(){this._addPhotosOpen=!1;let e=this._addPhotosCat;this._refreshCats(),e&&this._expandedTraining===e&&this._trainingFeed(e).refresh(this.hass,{entry_id:this._entryId,cat:e},dt)}_renderPager(e,t,n,s){if(e.items===null||!e.hasNext&&!e.hasPrevious)return c;let o=e.pageIndex*t+1,a=e.pageIndex*t+e.items.length;return l`
      <div class="pager">
        <button type="button" ?disabled=${!e.hasPrevious||e.loading} @click=${n}>Previous</button>
        <span>${o}\u2013${a} of ${e.total}</span>
        <button type="button" ?disabled=${!e.hasNext||e.loading} @click=${s}>Next</button>
      </div>
    `}_renderPagedError(e,t){return l`
      <div class="error">
        <span>${e}</span>
        <button type="button" @click=${t}>Try again</button>
      </div>
    `}_refreshCats(){let e=this.hass?.callWS,t=this._entryId;!e||!t||this._catsQuery.refresh(()=>e({type:"kibble/cats",entry_id:t}).then(n=>n))}_callWS(e,t){let n=this.hass?.callWS,s=this._entryId;return!n||!s?null:n({type:e,entry_id:s,...t}).then(o=>o)}static{this.styles=x`
    :host {
      display: block;
      --kibble-text-caption: 12px;
      --kibble-text-body: 14px;
      --kibble-text-title: 16px;
    }
    ha-card {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      overflow: hidden;
    }
    .container {
      container-type: inline-size;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .label {
      font-size: var(--kibble-text-body);
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .empty {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: var(--kibble-text-body);
    }
    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
      color: var(--error-color, #db4437);
      font-size: var(--kibble-text-body);
    }
    .error button,
    .inline-error {
      font-size: var(--kibble-text-caption);
    }
    .error button {
      border: 1px solid currentColor;
      background: none;
      color: inherit;
      border-radius: 8px;
      padding: 6px 10px;
      font: inherit;
      cursor: pointer;
      min-height: 36px;
    }
    .roster {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .cat-list {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .cat-tile {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    kibble-avatar {
      --kibble-avatar-size: 44px;
    }
    kibble-avatar.present {
      border-radius: 50%;
      box-shadow: 0 0 0 2px var(--card-background-color, #fff), 0 0 0 4px var(--primary-color, #03a9f4);
    }
    .cat-text {
      display: flex;
      flex-direction: column;
      line-height: 1.35;
    }
    .cat-name {
      font-size: var(--kibble-text-title);
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .cat-meta {
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
    }
    .cat-meta.quiet {
      opacity: 0.85;
    }
    .learning-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 2px;
    }
    .learning-track {
      flex: 1 1 auto;
      max-width: 96px;
      height: 4px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      overflow: hidden;
    }
    .learning-fill {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--kibble-feed, #43a96a);
    }
    .learning-state {
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .cat-menu {
      position: relative;
      margin-left: auto;
    }
    .cat-menu-trigger {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: none;
      color: var(--secondary-text-color);
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
    }
    .cat-menu-trigger:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .menu {
      position: absolute;
      top: 100%;
      right: 0;
      z-index: 5;
      margin-top: 4px;
      min-width: 180px;
      display: flex;
      flex-direction: column;
      padding: 6px;
      border-radius: 10px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0, 0, 0, 0.25));
    }
    .menu button {
      border: none;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: var(--kibble-text-body);
      text-align: left;
      padding: 10px;
      border-radius: 6px;
      cursor: pointer;
      min-height: 40px;
    }
    .menu button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .menu .danger {
      color: var(--error-color, #db4437);
    }
    .menu .danger.confirming {
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    .cat-menu-trigger:focus-visible,
    .menu button:focus-visible,
    .icon-button:focus-visible,
    .select-toggle:focus-visible,
    .review-thumb:focus-visible,
    .chip:focus-visible,
    .pager button:focus-visible,
    .remove:focus-visible,
    .add-photos-button:focus-visible,
    .add-cat button:focus-visible,
    .add-cat input:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .add-cat {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
    }
    .add-cat input {
      min-height: 40px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      padding: 0 10px;
      font: inherit;
      font-size: var(--kibble-text-body);
    }
    .add-cat button {
      min-height: 40px;
      border-radius: 8px;
      border: none;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      color: var(--primary-color, #03a9f4);
      padding: 0 14px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .add-cat button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .inline-error {
      color: var(--error-color, #db4437);
    }
    .training {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-top: 4px;
      border-top: 1px solid var(--divider-color);
    }
    .training-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: var(--kibble-text-title);
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .training-actions {
      display: flex;
    }
    .add-photos-button {
      min-height: 48px;
      padding: 0 16px;
      border-radius: 8px;
      border: none;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      color: var(--primary-color, #03a9f4);
      font: inherit;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
      cursor: pointer;
    }
    .icon-button {
      width: 48px;
      height: 48px;
      font-size: 20px;
      border-radius: 50%;
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .training-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
      gap: 10px;
    }
    .training-tile {
      position: relative;
    }
    .training-crops {
      display: flex;
      gap: 2px;
      aspect-ratio: 1;
      border-radius: 8px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .remove {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    /* The round button is small on the photo; this keeps its tap target at 44px. */
    .remove::after {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .pager {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
    }
    .pager button {
      border: none;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
      border-radius: 8px;
      padding: 0 14px;
      min-height: 36px;
      font: inherit;
      font-size: var(--kibble-text-caption);
      font-weight: 600;
      cursor: pointer;
    }
    .pager button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .storage-line {
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: var(--kibble-text-caption);
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color);
      padding-top: 12px;
    }
    .storage-line .quiet {
      opacity: 0.75;
    }
    @container (max-width: 360px) {
      .training-grid,
      .review-grid {
        grid-template-columns: repeat(auto-fill, minmax(68px, 1fr));
      }
    }
  `}};customElements.define("kibble-cats-card",vl);window.customCards=window.customCards||[];window.customCards.push({type:"kibble-cats-card",name:"Kibble Cats",description:"Enrolled cats, presence, and the review queue for whatever the feeder couldn't name.",preview:!0});var fy={deviceId:"",catPresence:[]},yl=class extends y{constructor(){super(...arguments);this._entities=fy}static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){if(!e.device_id)throw new Error("Kibble schedule card: `device_id` is required.");this._config=e}getCardSize(){return 4}static getStubConfig(e){return{type:"custom:kibble-schedule-card",device_id:Object.values(e.entities??{}).find(n=>n.platform==="kibble")?.device_id??""}}willUpdate(){let e=this._config?.device_id;this.hass&&e&&(this.hass.entities!==this._resolvedEntities||e!==this._resolvedDeviceId)&&(this._resolvedEntities=this.hass.entities,this._resolvedDeviceId=e,this._entities=Qe(this.hass.entities??{},e))}render(){if(!this._config||!this.hass)return c;let e=this._entities,t=this.hass.states,n=e.schedule?t[e.schedule]:void 0,s=e.hopperDivider!=null&&t[e.hopperDivider]?.state==="off";return l`
      <ha-card>
        ${!n||n.state==="unavailable"?l`<p class="unavailable">The schedule is unavailable right now</p>`:l`<kibble-schedule-editor
              .hass=${this.hass}
              .entries=${jr(n)}
              .singleHopper=${s}
              .deviceId=${e.deviceId}
              .food1=${e.hopperFood1?Qt(t[e.hopperFood1]):null}
              .food2=${e.hopperFood2?Qt(t[e.hopperFood2]):null}
            ></kibble-schedule-editor>`}
      </ha-card>
    `}static{this.styles=x`
    :host {
      display: block;
      /* The tokens the schedule editor draws with; the hero sets the same ones on its own host. */
      --kibble-feed: ${K(Wr)};
      --kibble-ink-on-feed: ${K(Kr)};
      --kibble-amber-dark: ${K(Gt)};
      --kibble-touch-target: 48px;
      --kibble-schedule-size: 14px;
    }
    ha-card {
      display: block;
      padding: 8px 16px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .unavailable {
      margin: 8px 0;
      color: var(--secondary-text-color);
      font-size: var(--kibble-schedule-size, 14px);
    }
  `}};customElements.define("kibble-schedule-card",yl);window.customCards=window.customCards||[];window.customCards.push({type:"kibble-schedule-card",name:"Kibble Schedule",description:"The feeding schedule, already open: add, edit, pause and skip feeds, with or without the hopper divider. For a dashboard pop-up.",preview:!0});var my=34,of=176,by=of-my,gy=207,af=270,_y=af-gy,Ss={ok:"var(--kibble-hydro, #0284c7)",warn:"var(--kibble-amber-dark, #d97706)",alert:"var(--error-color, #db4437)",unknown:"var(--secondary-text-color, #8b98a6)"},xl=class extends y{static{this.properties={darkMode:{type:Boolean},online:{type:Boolean},cleanLevel:{type:String},cleanPercent:{type:Number},cleanInstalled:{attribute:!1},wasteLevel:{type:String},wastePercent:{type:Number},wasteInstalled:{attribute:!1},trayInstalled:{attribute:!1},activity:{type:String},heatingNow:{type:Boolean},childLock:{type:Boolean},nightVision:{type:Boolean},waterTempText:{type:String},hasHeater:{type:Boolean},heaterEnabled:{type:Boolean}}}constructor(){super(),this.darkMode=!1,this.online=!0,this.cleanLevel="unknown",this.cleanPercent=null,this.cleanInstalled=!0,this.wasteLevel="unknown",this.wastePercent=null,this.wasteInstalled=!0,this.trayInstalled=!0,this.activity="idle",this.heatingNow=!1,this.childLock=!1,this.nightVision=!1,this.waterTempText="\u2014",this.hasHeater=!1,this.heaterEnabled=!1}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
    }

    .stage {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px 6px 0;
      min-width: 0;
      background: transparent;
      border: none;
    }

    .art-wrap {
      width: 100%;
      display: flex;
      justify-content: center;
      box-sizing: border-box;
    }

    /* Clean architectural water temperature readout (upgrades to heater toggle when module installed) */
    .temp-badge {
      position: absolute;
      top: 0;
      right: 0;
      z-index: 2;
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 28px;
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      background: color-mix(in srgb, var(--primary-text-color) 5%, var(--ha-card-background, var(--card-background-color, #171e29)));
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
    }

    .temp-badge svg {
      color: var(--kibble-hydro-bright, #38bdf8);
      flex: 0 0 auto;
    }

    button.temp-badge {
      cursor: pointer;
    }

    button.temp-badge:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    }

    button.temp-badge:focus-visible {
      outline: 2px solid var(--kibble-hydro, #0284c7);
      outline-offset: 2px;
    }

    button.temp-badge:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .temp-badge.heater-on {
      border-color: color-mix(in srgb, #f59e0b 52%, transparent);
      background: color-mix(in srgb, #f59e0b 18%, var(--card-background-color, #161b24));
      color: #fbbf24;
    }

    .temp-badge.heater-on svg {
      color: #f59e0b;
    }

    .tank-hit {
      cursor: pointer;
    }

    .stage[data-heating="true"] {
      background:
        radial-gradient(
          ellipse 72% 36% at 50% 68%,
          color-mix(in srgb, #f59e0b 19%, transparent),
          transparent 72%
        ),
        radial-gradient(
          ellipse 74% 40% at 50% 28%,
          color-mix(in srgb, var(--kibble-hydro, #0284c7) 9%, transparent),
          transparent 74%
        ),
        color-mix(in srgb, var(--primary-text-color) 3.6%, transparent);
    }

    .stage[data-online="false"] {
      opacity: 0.62;
    }

    .art {
      width: 100%;
      max-width: 274px;
      height: auto;
      display: block;
      user-select: none;
    }

    /* Physically distinct animation layers */
    .spring-flow,
    .refill-stream,
    .clean-wave,
    .clean-bubbles,
    .drain-drops,
    .waste-wave,
    .heat-wisps {
      opacity: 0;
      transition: opacity 240ms ease;
    }

    /* Circulating / Drinking: center SpringFlow ramp streams into stainless tray */
    .stage[data-activity="circulating"] .spring-flow,
    .stage[data-activity="drinking"] .spring-flow {
      opacity: 1;
    }

    /* Refilling: fresh water drawn from arched 5 L Clean Tank & poured via left spout */
    .stage[data-activity="refilling"] .refill-stream,
    .stage[data-activity="refilling"] .clean-wave,
    .stage[data-activity="refilling"] .clean-bubbles {
      opacity: 1;
    }

    /* Draining: tray drains straight down into bottom 1.8 L Waste Tank */
    .stage[data-activity="draining"] .drain-drops,
    .stage[data-activity="draining"] .waste-wave {
      opacity: 1;
    }

    /* Flushing: full OneWay rinse (left fresh pour + center flow + bottom waste drain) */
    .stage[data-activity="flushing"] .refill-stream,
    .stage[data-activity="flushing"] .spring-flow,
    .stage[data-activity="flushing"] .clean-wave,
    .stage[data-activity="flushing"] .clean-bubbles,
    .stage[data-activity="flushing"] .drain-drops,
    .stage[data-activity="flushing"] .waste-wave {
      opacity: 1;
    }

    .stage[data-heating="true"] .heat-wisps {
      opacity: 1;
    }

    .stage[data-activity="circulating"] .ramp-stream,
    .stage[data-activity="drinking"] .ramp-stream {
      stroke-dasharray: 7 6;
      animation: kf-stream 0.9s linear infinite;
    }

    .stage[data-activity="flushing"] .ramp-stream {
      stroke-dasharray: 9 5;
      animation: kf-stream 0.55s linear infinite;
    }

    .stage[data-activity="refilling"] .refill-jet,
    .stage[data-activity="flushing"] .refill-jet {
      stroke-dasharray: 8 5;
      animation: kf-stream 0.5s linear infinite;
    }

    .stage[data-activity="circulating"] .ripple-ring,
    .stage[data-activity="drinking"] .ripple-ring,
    .stage[data-activity="refilling"] .refill-ripple,
    .stage[data-activity="flushing"] .ripple-ring,
    .stage[data-activity="flushing"] .refill-ripple {
      transform-box: fill-box;
      transform-origin: center;
      animation: kf-ripple 1.65s ease-out infinite;
    }

    .ripple-ring-b {
      animation-delay: 0.8s;
    }

    .stage[data-activity="refilling"] .clean-wave-path,
    .stage[data-activity="flushing"] .clean-wave-path {
      animation: kf-wave 2.3s linear infinite;
    }

    .stage[data-activity="draining"] .waste-wave-path,
    .stage[data-activity="flushing"] .waste-wave-path {
      animation: kf-wave 2.5s linear infinite reverse;
    }

    .stage[data-activity="refilling"] .bubble,
    .stage[data-activity="flushing"] .bubble {
      animation: kf-bubble 2.1s ease-in infinite;
    }
    .bubble-b {
      animation-delay: 0.6s;
      animation-duration: 2.5s;
    }
    .bubble-c {
      animation-delay: 1.15s;
      animation-duration: 1.9s;
    }

    .stage[data-activity="draining"] .drain-drop,
    .stage[data-activity="flushing"] .drain-drop {
      animation: kf-drop 0.82s ease-in infinite;
    }
    .drain-drop-b {
      animation-delay: 0.27s;
    }
    .drain-drop-c {
      animation-delay: 0.54s;
    }

    .stage[data-heating="true"] .heat-wisp {
      animation: kf-heat 2.3s ease-in-out infinite;
    }
    .heat-wisp-b {
      animation-delay: 0.75s;
    }
    .heat-wisp-c {
      animation-delay: 1.5s;
    }

    @keyframes kf-wave {
      from { transform: translateX(0); }
      to { transform: translateX(-28px); }
    }

    @keyframes kf-bubble {
      0% { transform: translateY(0); opacity: 0; }
      20% { opacity: 0.8; }
      100% { transform: translateY(-44px); opacity: 0; }
    }

    @keyframes kf-stream {
      from { stroke-dashoffset: 13; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes kf-ripple {
      0% { transform: scale(0.5); opacity: 0.78; }
      100% { transform: scale(1.48); opacity: 0; }
    }

    @keyframes kf-drop {
      0% { transform: translateY(0); opacity: 0; }
      22% { opacity: 0.88; }
      100% { transform: translateY(34px); opacity: 0; }
    }

    @keyframes kf-heat {
      0% { transform: translateY(3px); opacity: 0; }
      45% { opacity: 0.62; }
      100% { transform: translateY(-8px); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .clean-wave-path,
      .waste-wave-path,
      .bubble,
      .ramp-stream,
      .refill-jet,
      .ripple-ring,
      .refill-ripple,
      .drain-drop,
      .heat-wisp {
        animation: none !important;
      }
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      flex: 0 0 auto;
    }
  `}_selectTank(r){this.dispatchEvent(new CustomEvent("tank-detail-requested",{detail:{tank:r},bubbles:!0,composed:!0}))}_toggleHeater(){this.dispatchEvent(new CustomEvent("heater-toggle-requested",{bubbles:!0,composed:!0}))}render(){let r=Or(this.cleanLevel,this.cleanPercent,this.cleanInstalled),e=Fr(this.wasteLevel,this.wastePercent,this.wasteInstalled),t=this.darkMode,n=!this.online||this.trayInstalled===!1?"offline":this.activity,s=Math.round(r.fillFraction*by),o=of-s,a=Math.round(e.fillFraction*_y),d=af-a,u=r.tone==="alert"?"url(#kf-clean-alert)":r.tone==="warn"?"url(#kf-clean-warn)":"url(#kf-clean-ok)",h=e.tone==="alert"?"url(#kf-waste-alert)":e.tone==="warn"?"url(#kf-waste-warn)":"url(#kf-waste-ok)",p=t?"url(#kf-shell-dark)":"url(#kf-shell-light)",f=t?"url(#kf-face-dark)":"url(#kf-face-light)",m=t?"url(#kf-base-dark)":"url(#kf-base-light)",b=t?"rgba(255,255,255,0.16)":"rgba(15,23,42,0.14)",v=t?"#0d1623":"#e3edf6",g=t?"#cbd5e1":"#64748b",k=t?"#7dd3fc":"#0284c7",I=t?"#bae6fd":"#0ea5e9",T=t?"#283343":"#f4f7fb",M=t?"rgba(255,255,255,0.18)":"rgba(15,23,42,0.14)",N=`Petkit Eversweet Ultra AI fountain: ${r.label} ${r.stateWord}, ${e.label} ${e.stateWord}`;return l`
      <div
        class="stage"
        data-online=${String(this.online)}
        data-activity=${n}
        data-heating=${String(this.heatingNow&&this.online)}
      >
        ${this.hasHeater?l`
              <button
                type="button"
                class=${`temp-badge ${this.heaterEnabled?"heater-on":""}`}
                aria-pressed=${String(this.heaterEnabled)}
                ?disabled=${!this.online}
                @click=${this._toggleHeater}
                aria-label=${`Warm water heater ${this.heaterEnabled?"on":"off"}, current water temperature ${this.waterTempText==="\u2014"?"not available":this.waterTempText}`}
                title="Toggle warm water heater"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z"/></svg>
                <span>${this.waterTempText}</span>
              </button>
            `:this.waterTempText==="\u2014"?c:l`
              <div
                class="temp-badge"
                aria-label=${`Water temperature ${this.waterTempText}`}
                title="Current water temperature"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z"/></svg>
                <span>${this.waterTempText}</span>
              </div>
            `}
        <div class="art-wrap">
          <svg class="art" viewBox="0 0 320 294" role="img" aria-label=${N}>
          <defs>
            <radialGradient id="kf-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.30" />
              <stop offset="68%" stop-color="#000000" stop-opacity="0.10" />
              <stop offset="100%" stop-color="#000000" stop-opacity="0" />
            </radialGradient>

            <linearGradient id="kf-shell-light" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#e5ebf2" />
              <stop offset="16%" stop-color="#ffffff" />
              <stop offset="50%" stop-color="#f7f9fc" />
              <stop offset="84%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#dce4ee" />
            </linearGradient>

            <linearGradient id="kf-shell-dark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#19222e" />
              <stop offset="18%" stop-color="#2a3647" />
              <stop offset="50%" stop-color="#222d3c" />
              <stop offset="82%" stop-color="#2a3647" />
              <stop offset="100%" stop-color="#141c26" />
            </linearGradient>

            <linearGradient id="kf-face-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#e9eff6" />
            </linearGradient>

            <linearGradient id="kf-face-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#202a38" />
              <stop offset="100%" stop-color="#151d28" />
            </linearGradient>

            <linearGradient id="kf-base-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#eef3f8" />
              <stop offset="100%" stop-color="#d5dfe9" />
            </linearGradient>

            <linearGradient id="kf-base-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d2634" />
              <stop offset="100%" stop-color="#111722" />
            </linearGradient>

            <linearGradient id="kf-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#7c8a99" />
              <stop offset="24%" stop-color="#d4dde7" />
              <stop offset="50%" stop-color="#f8fafc" />
              <stop offset="76%" stop-color="#cbd5e1" />
              <stop offset="100%" stop-color="#6b7886" />
            </linearGradient>

            <linearGradient id="kf-ramp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#9aa6b4" />
              <stop offset="100%" stop-color="#5d6977" />
            </linearGradient>

            <linearGradient id="kf-clean-ok" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.90" />
              <stop offset="48%" stop-color="#22b0e8" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#026aa7" stop-opacity="0.96" />
            </linearGradient>

            <linearGradient id="kf-clean-warn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fcd34d" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#d97706" stop-opacity="0.95" />
            </linearGradient>

            <linearGradient id="kf-clean-alert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fca5a5" stop-opacity="0.90" />
              <stop offset="100%" stop-color="#dc2626" stop-opacity="0.95" />
            </linearGradient>

            <linearGradient id="kf-waste-ok" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#475569" stop-opacity="0.88" />
            </linearGradient>

            <linearGradient id="kf-waste-warn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.82" />
              <stop offset="100%" stop-color="#b45309" stop-opacity="0.94" />
            </linearGradient>

            <linearGradient id="kf-waste-alert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f87171" stop-opacity="0.86" />
              <stop offset="100%" stop-color="#b91c1c" stop-opacity="0.96" />
            </linearGradient>

            <radialGradient id="kf-heat-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.54" />
              <stop offset="65%" stop-color="#ea580c" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#ea580c" stop-opacity="0" />
            </radialGradient>

            <!-- Inverted-U arched 5.0 L Clean Water Tank wrapping over top & down both sides -->
            <clipPath id="kf-arch-clean">
              <path d="M54,46 Q54,34 66,34 L254,34 Q266,34 266,46 L266,170 Q266,176 260,176 L242,176 Q237,176 237,170 L237,84 Q237,63 216,63 L104,63 Q83,63 83,84 L83,170 Q83,176 78,176 L60,176 Q54,176 54,170 Z" />
            </clipPath>

            <!-- Translucent 1.8 L Waste Water Tank directly beneath the cantilevered drinking tray -->
            <clipPath id="kf-waste-clip">
              <path d="M77,207 L243,207 L235,263 Q234,270 225,270 L95,270 Q86,270 85,263 Z" />
            </clipPath>
          </defs>

          <!-- Ground shadow -->
          <ellipse cx="160" cy="283" rx="116" ry="8" fill="url(#kf-shadow)" />

          <!-- Side carry handle pivot tab (upper right, signature Eversweet Ultra detail) -->
          <path
            d="M274,34 L284,41 Q288,44 287,50 L283,59 Q281,62 277,60 L274,56 Z"
            fill=${p}
            stroke=${b}
            stroke-width="1.1"
          />
          <circle cx="279" cy="45" r="2.3" fill="none" stroke=${b} stroke-width="1" />

          <!-- Lower base housing flanks (left & right columns supporting the unit + waste tank) -->
          <path
            d="M46,178 L274,178 L274,258 Q274,274 256,274 L64,274 Q46,274 46,258 Z"
            fill=${m}
            stroke=${b}
            stroke-width="1.2"
          />
          <!-- Lower-right base lock notch (matching real side tank latch) -->
          <rect x="256" y="228" width="9" height="18" rx="4.5" fill="none" stroke=${b} stroke-width="1.1" />

          <!-- Upper 5.0 L Clean Water Tank outer shell (lifts slightly if unseated) -->
          <g
            class="tank-hit"
            transform=${r.installed===!1?"translate(0,-6)":""}
            @click=${()=>this._selectTank("clean")}
          >
            <title>${`Clean tank: ${r.stateWord} \u2014 tap for details`}</title>
            <!-- Outer frosted tank shell -->
            <path
              d="M46,36 Q46,20 64,20 L256,20 Q274,20 274,36 L274,174 Q274,182 264,182 L56,182 Q46,182 46,174 Z"
              fill=${p}
              stroke=${r.installed===!1?"#db4437":b}
              stroke-width=${r.installed===!1?"1.6":"1.25"}
              stroke-dasharray=${r.installed===!1?"5 4":"none"}
            />
            <!-- Sleek matte top lid cap -->
            <path
              d="M54,23 Q58,15 74,15 L246,15 Q262,15 266,23 L262,28 L58,28 Z"
              fill=${t?"#2d3a4b":"#ffffff"}
              stroke=${b}
              stroke-width="1"
            />

            <!-- Cutaway frosted glass backdrop of the arched 5.0 L Clean Tank -->
            <path
              d="M54,46 Q54,34 66,34 L254,34 Q266,34 266,46 L266,170 Q266,176 260,176 L242,176 Q237,176 237,170 L237,84 Q237,63 216,63 L104,63 Q83,63 83,84 L83,170 Q83,176 78,176 L60,176 Q54,176 54,170 Z"
              fill=${v}
              stroke=${t?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.10)"}
              stroke-width="1"
            />

            <!-- Live 5.0 L Clean Water level clipped cleanly inside the inverted-U arch -->
            <g clip-path="url(#kf-arch-clean)">
              ${s>0?C`
                    <rect x="52" y=${o} width="216" height=${s+6} fill=${u} />
                    <g class="clean-wave">
                      <path
                        class="clean-wave-path"
                        d="M46,${o+1} Q53,${o-4} 60,${o+1} T74,${o+1} T88,${o+1} T102,${o+1} T116,${o+1} T130,${o+1} T144,${o+1} T158,${o+1} T172,${o+1} T186,${o+1} T200,${o+1} T214,${o+1} T228,${o+1} T242,${o+1} T256,${o+1} T270,${o+1} T284,${o+1} T298,${o+1} L298,${o+12} L46,${o+12} Z"
                        fill="#bae6fd"
                        opacity="0.46"
                      />
                    </g>
                    <g class="clean-bubbles">
                      <circle class="bubble" cx="68" cy="168" r="2.1" fill="#e0f2fe" />
                      <circle class="bubble bubble-b" cx="251" cy="164" r="1.9" fill="#e0f2fe" />
                      <circle class="bubble bubble-c" cx="73" cy="150" r="1.7" fill="#e0f2fe" />
                    </g>
                  `:c}
              <!-- Frosted column specular vertical highlights -->
              <rect x="58" y="42" width="5" height="126" rx="2.5" fill="#ffffff" opacity=${t?"0.10":"0.42"} />
              <rect x="257" y="42" width="5" height="126" rx="2.5" fill="#ffffff" opacity=${t?"0.08":"0.34"} />
            </g>

            <!-- Volumetric ticks along left frosted tank window -->
            <g stroke=${t?"#ffffff":"#334155"} stroke-width="1" stroke-linecap="round" opacity="0.28">
              <line x1="76" y1="62" x2="81" y2="62" />
              <line x1="77" y1="106" x2="81" y2="106" />
              <line x1="76" y1="148" x2="81" y2="148" />
            </g>
          </g>

          <!-- RECESSED INNER FACEPLATE (nested under the arched Clean Tank) -->
          <path
            d="M88,84 Q88,68 104,68 L216,68 Q232,68 232,84 L232,176 L88,176 Z"
            fill=${f}
            stroke=${b}
            stroke-width="1.1"
          />

          <!-- Top Dark Glossy Control & Indicator Pill (matching e.g. mic/cam/wifi + clean/waste icons) -->
          <rect x="97" y="76" width="126" height="27" rx="13.5" fill="#0f172a" stroke="rgba(255,255,255,0.12)" stroke-width="0.9" />
          <!-- Left tiny status LEDs: mic, cam, wifi -->
          <circle cx="111" cy="86" r="1.8" fill=${this.online?"#94a3b8":"#475569"} />
          <circle cx="119" cy="86" r="1.8" fill=${this.online?"#22c55e":"#475569"} />
          <circle cx="115" cy="94" r="1.7" fill=${this.online?"#38bdf8":"#475569"} />
          <!-- Center-left Clean Tank LED button -->
          <circle cx="151" cy="89.5" r="7.5" fill="#1e293b" stroke=${Ss[r.tone]} stroke-width="1.1" />
          <path d="M151,85.2 C151,85.2 154,88.8 154,90.6 A3,3 0 0,1 148,90.6 C148,88.8 151,85.2 151,85.2 Z" fill=${Ss[r.tone]} />
          <!-- Center-right Waste Tank LED button -->
          <circle cx="174" cy="89.5" r="7.5" fill="#1e293b" stroke=${Ss[e.tone]} stroke-width="1.1" />
          <path d="M169.8,90.4 Q171.9,88.2 174,90.4 T178.2,90.4" fill="none" stroke=${Ss[e.tone]} stroke-width="1.3" stroke-linecap="round" />
          <!-- Right child-lock pip -->
          <circle cx="206" cy="89.5" r="2.1" fill=${this.childLock?"#f59e0b":"#334155"} />

          <!-- Left-wall Fresh Water Refill Spout (vertical housing on inner left) -->
          <rect
            x="95"
            y="128"
            width="16"
            height="34"
            rx="4"
            fill=${t?"#283445":"#eef3f8"}
            stroke=${b}
            stroke-width="1"
          />
          <rect x="99" y="162" width="8" height="4.5" rx="2" fill="#7c8a99" />

          <!-- Right-side Sculpted Downward-Angled AI Camera Visor & Lens -->
          <path
            d="M178,113 L214,113 Q223,113 223,122 L223,138 Q223,146 214,146 L186,146 Q175,146 175,134 L175,121 Q175,113 178,113 Z"
            fill=${t?"#263242":"#ffffff"}
            stroke=${b}
            stroke-width="1"
          />
          <ellipse cx="195" cy="130" rx="10.5" ry="9.2" fill="#1e293b" stroke="#64748b" stroke-width="1.1" />
          <circle cx="195" cy="130" r="5.6" fill="#090d16" />
          <circle cx="193" cy="128" r="1.9" fill="#38bdf8" opacity="0.58" />
          ${this.nightVision&&this.online?C`<circle cx="211" cy="129" r="2" fill="#ef4444" opacity="0.72" />`:c}

          <!-- PTC Heater warm thermal glow & rising wisps around the drinking tray -->
          ${this.heatingNow&&this.online?C`
                <ellipse cx="160" cy="204" rx="92" ry="12" fill="url(#kf-heat-glow)" />
                <g class="heat-wisps" fill="none" stroke="#fbbf24" stroke-width="1.3" stroke-linecap="round">
                  <path class="heat-wisp" d="M126,174 Q123,168 127,163" />
                  <path class="heat-wisp heat-wisp-b" d="M160,172 Q163,166 159,161" />
                  <path class="heat-wisp heat-wisp-c" d="M194,174 Q191,168 195,163" />
                </g>
              `:c}

          <!-- BOTTOM: Translucent Frosted 1.8 L Waste Water Tank (directly underneath the drinking tray!) -->
          <g
            class="tank-hit"
            transform=${e.installed===!1?"translate(0,5)":""}
            @click=${()=>this._selectTank("waste")}
          >
            <title>${`Waste tank: ${e.stateWord} \u2014 tap for details`}</title>
            <path
              d="M77,207 L243,207 L235,263 Q234,270 225,270 L95,270 Q86,270 85,263 Z"
              fill=${v}
              stroke=${e.installed===!1?"#db4437":b}
              stroke-width=${e.installed===!1?"1.6":"1.1"}
              stroke-dasharray=${e.installed===!1?"5 4":"none"}
            />
            <g clip-path="url(#kf-waste-clip)">
              ${a>0?C`
                    <rect x="74" y=${d} width="172" height=${a+6} fill=${h} />
                    <g class="waste-wave">
                      <path
                        class="waste-wave-path"
                        d="M70,${d+1} Q77,${d-3} 84,${d+1} T98,${d+1} T112,${d+1} T126,${d+1} T140,${d+1} T154,${d+1} T168,${d+1} T182,${d+1} T196,${d+1} T210,${d+1} T224,${d+1} T238,${d+1} T252,${d+1} T266,${d+1} L266,${d+10} L70,${d+10} Z"
                        fill="#e2e8f0"
                        opacity="0.34"
                      />
                    </g>
                  `:c}
              <!-- Drain droplets falling directly from tray underside into waste tank -->
              <g class="drain-drops">
                <line class="drain-drop" x1="142" y1="208" x2="142" y2="218" stroke=${g} stroke-width="2.6" stroke-linecap="round" />
                <line class="drain-drop drain-drop-b" x1="160" y1="207" x2="160" y2="217" stroke=${g} stroke-width="2.6" stroke-linecap="round" />
                <line class="drain-drop drain-drop-c" x1="178" y1="208" x2="178" y2="218" stroke=${g} stroke-width="2.6" stroke-linecap="round" />
              </g>
              <!-- Subtle frosted specular reflection on front waste window -->
              <rect x="90" y="213" width="6" height="50" rx="3" fill="#ffffff" opacity=${t?"0.09":"0.38"} />
            </g>
            <!-- Waste tank level ticks -->
            <g stroke=${t?"#ffffff":"#334155"} stroke-width="1" stroke-linecap="round" opacity="0.26">
              <line x1="227" y1="220" x2="233" y2="220" />
              <line x1="228" y1="239" x2="232" y2="239" />
              <line x1="225" y1="258" x2="231" y2="258" />
            </g>
          </g>

          <!-- FRONT CANTILEVERED 304 STAINLESS STEEL DRINKING TRAY (above Waste Tank!) -->
          <g transform=${this.trayInstalled===!1?"translate(0,-7)":""} opacity=${this.trayInstalled===!1?"0.62":"1"}>
            <!-- Outer white/frosted cantilevered tray shroud -->
            <path
              d="M54,180 Q54,174 64,174 L256,174 Q266,174 266,180 L259,202 Q256,208 246,208 L74,208 Q64,208 61,202 Z"
              fill=${T}
              stroke=${this.trayInstalled===!1?"#db4437":M}
              stroke-width=${this.trayInstalled===!1?"1.6":"1.15"}
              stroke-dasharray=${this.trayInstalled===!1?"5 4":"none"}
            />
            <!-- Brushed 304 stainless steel shallow inner basin -->
            <rect x="64" y="179" width="192" height="17" rx="8" fill="url(#kf-steel)" stroke="rgba(15,23,42,0.18)" stroke-width="0.8" />
            <!-- Calm water surface inside stainless basin -->
            <ellipse cx="160" cy="187.5" rx="86" ry="5.5" fill="#38bdf8" opacity=${this.online?"0.46":"0.14"} />

            <!-- Center ribbed gray FlowLift / SpringFlow ramp descending into basin -->
            <path
              d="M150,152 L170,152 L166,187 L154,187 Z"
              fill="url(#kf-ramp)"
              stroke="rgba(15,23,42,0.22)"
              stroke-width="0.8"
            />
            <g stroke="rgba(255,255,255,0.26)" stroke-width="0.8">
              <line x1="156" y1="156" x2="157" y2="184" />
              <line x1="160" y1="156" x2="160" y2="184" />
              <line x1="164" y1="156" x2="163" y2="184" />
            </g>

            <!-- Active SpringFlow laminar stream down center gray ramp + concentric ripples -->
            <g class="spring-flow">
              <path
                class="ramp-stream"
                d="M160,155 L160,187"
                fill="none"
                stroke=${k}
                stroke-width="3.4"
                stroke-linecap="round"
              />
              <ellipse class="ripple-ring" cx="160" cy="188" rx="18" ry="3.4" fill="none" stroke=${I} stroke-width="1.5" />
              <ellipse class="ripple-ring ripple-ring-b" cx="160" cy="188" rx="28" ry="4.5" fill="none" stroke=${k} stroke-width="1.2" />
            </g>

            <!-- Active Fresh Refill pour from left refill spout into stainless tray -->
            <g class="refill-stream">
              <path
                class="refill-jet"
                d="M103,166 C103,174 107,181 112,187"
                fill="none"
                stroke=${k}
                stroke-width="3"
                stroke-linecap="round"
              />
              <ellipse class="refill-ripple" cx="112" cy="188" rx="14" ry="2.8" fill="none" stroke=${I} stroke-width="1.4" />
            </g>
          </g>
          </svg>
        </div>
      </div>
    `}};customElements.get("kibble-fountain-art")||customElements.define("kibble-fountain-art",xl);var vy=650,yy=260,xy=450,wl=["#38bdf8","#0284c7","#14b8a6"];function wy(i){let r=1-i;return 1-r*r*r}var ky=l`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,2.69L17.66,8.35C20.78,11.47 20.78,16.53 17.66,19.65C14.53,22.78 9.47,22.78 6.34,19.65C3.22,16.53 3.22,11.47 6.34,8.35L12,2.69M12,5.5L7.76,9.76C5.42,12.1 5.42,15.9 7.76,18.24C10.1,20.58 13.9,20.58 16.24,18.24C18.58,15.9 18.58,12.1 16.24,9.76L12,5.5Z"/></svg>`,Cy=l`<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9,16.17L4.83,12L3.41,13.41L9,19L21,7L19.59,5.59L9,16.17Z"/></svg>`,kl=class extends y{constructor(){super();this._holdState=Ne;this._config=kt;this._pointerId=null;this._rafId=null;this._lastFrameMs=0;this._reducedMotion=!1;this._completed=!1;this._buttonRef=A();this._shockRef=A();this._flashRef=A();this.label="Flush",this.sublabel="Hold",this.disabled=!1,this.pending=!1,this.holdMs=1500}static{this.properties={label:{type:String},sublabel:{type:String},disabled:{type:Boolean},pending:{type:Boolean},holdMs:{type:Number,attribute:"hold-ms"}}}disconnectedCallback(){super.disconnectedCallback(),this._stopLoop(),clearTimeout(this._settleTimer),clearTimeout(this._staticGlowTimer),this._holdState=Ne,this._pointerId=null}firstUpdated(){this._paintProgress(0)}updated(e){if(e.has("disabled")&&this.disabled&&this._release(),e.has("holdMs")){let t=Number.isFinite(this.holdMs)&&this.holdMs>0?this.holdMs:1500;this._config={...kt,durationMs:t}}}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      height: 100%;
    }

    .wrap {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 138px;
    }

    .button {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 100%;
      min-height: 138px;
      padding: 14px 10px;
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      isolation: isolate;
      overflow: visible;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      outline: none;
      font-family: inherit;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, #171e29));
      border: 1px solid color-mix(in srgb, var(--c, #38bdf8) 38%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      --kibble-flush-glow: color-mix(in srgb, var(--c, #38bdf8) 76%, var(--card-background-color, #171e29) 24%);
      box-shadow:
        0 1px 0 0 rgba(255, 255, 255, 0.14) inset,
        0 3px 10px 0 rgba(0, 0, 0, 0.15),
        0 0 calc(var(--p, 0) * 11px) color-mix(in srgb, var(--kibble-flush-glow) calc(var(--p, 0) * 48%), transparent);
      transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, border-color 160ms ease, background 160ms ease;
    }

    .button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--c, #38bdf8) 62%, transparent);
    }

    .button.holding {
      transform: scale(0.972);
    }

    .button.tense {
      animation: kf-hold-tense 80ms linear infinite;
    }

    .button.completed {
      background: linear-gradient(180deg, #14b8a6, #0d9488);
      border-color: transparent;
      color: #ffffff;
      animation: kf-hold-pop 380ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .button.pending:not(.completed) .icon-slot {
      animation: kf-pending-pulse 1.5s ease-in-out infinite;
    }

    .button:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .button:focus-visible {
      outline: 2px solid var(--kibble-hydro, #0284c7);
      outline-offset: 2px;
    }

    /* Clipped interior holding the vertically draining water column */
    .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      overflow: hidden;
      pointer-events: none;
    }

    /* Water column starts FULL (100% height at rest) and empties DOWNWARD as --p goes 0 -> 1 */
    .water-column {
      position: absolute;
      inset: 0;
      transform-origin: bottom center;
      transform: scaleY(calc(1 - var(--p, 0)));
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--c, #38bdf8) 32%, transparent) 0%,
        color-mix(in srgb, var(--c, #38bdf8) 44%, transparent) 55%,
        color-mix(in srgb, var(--c, #38bdf8) 58%, transparent) 100%
      );
      transition: background 180ms ease;
    }

    .button.completed .water-column,
    .button.pending .water-column {
      opacity: 0;
    }

    /* Descending meniscus + animated liquid wave crest riding at top of the remaining water */
    .meniscus {
      position: absolute;
      left: 0;
      right: 0;
      top: calc(var(--p, 0) * 100%);
      height: 3px;
      transform: translateY(-1px);
      background: var(--c, #38bdf8);
      box-shadow: 0 0 10px 1px var(--c, #38bdf8);
      opacity: calc(0.32 + var(--p, 0) * 0.65);
    }

    .wave-crest {
      position: absolute;
      left: -32px;
      right: -32px;
      top: calc(var(--p, 0) * 100% - 7px);
      height: 10px;
      opacity: 0;
      transition: opacity 150ms ease;
    }

    .button.holding .wave-crest {
      opacity: 0.72;
    }

    .button.holding .wave-svg {
      animation: kf-btn-wave 1.15s linear infinite;
    }

    .button.completed .meniscus,
    .button.completed .wave-crest,
    .button.pending .meniscus,
    .button.pending .wave-crest {
      opacity: 0;
    }

    /* Edge shock glow that hugs the rounded tile on each stage crossing & completion */
    .shock {
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      box-shadow: 0 0 0 0 var(--kibble-flush-glow);
    }

    .shock.pulse {
      animation: kf-shock-stage 420ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }

    .shock.pulse-complete {
      animation: kf-shock-complete 560ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }

    .shock.static-glow {
      opacity: 0.7;
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--kibble-flush-glow) 55%, transparent);
    }

    .flash {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      background: rgba(255, 255, 255, 0.55);
    }

    .flash.go {
      animation: kf-flash 380ms ease-out forwards;
    }

    .content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      pointer-events: none;
      text-align: center;
    }

    .icon-slot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
    }

    .main-label {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.15;
      letter-spacing: -0.01em;
    }

    .sub-label {
      font-size: 11.5px;
      font-weight: 500;
      line-height: 1.15;
      opacity: 0.78;
    }

    @keyframes kf-btn-wave {
      from { transform: translateX(0); }
      to { transform: translateX(24px); }
    }

    @keyframes kf-hold-tense {
      0%, 100% { transform: scale(0.972) translateX(0); }
      25% { transform: scale(0.972) translateX(-1px); }
      75% { transform: scale(0.972) translateX(1px); }
    }

    @keyframes kf-hold-pop {
      0% { transform: scale(0.96); }
      45% { transform: scale(1.025); }
      100% { transform: scale(1); }
    }

    @keyframes kf-shock-stage {
      0% { opacity: 0.75; box-shadow: 0 0 0 0 color-mix(in srgb, var(--kibble-flush-glow) 75%, transparent); }
      100% { opacity: 0; box-shadow: 0 0 12px 7px transparent; }
    }

    @keyframes kf-shock-complete {
      0% { opacity: 0.9; box-shadow: 0 0 0 0 color-mix(in srgb, #14b8a6 80%, transparent); }
      100% { opacity: 0; box-shadow: 0 0 18px 10px transparent; }
    }

    @keyframes kf-flash {
      0% { opacity: 0.62; }
      100% { opacity: 0; }
    }

    @keyframes kf-pending-pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.55; transform: scale(0.92); }
    }

    @media (prefers-reduced-motion: reduce) {
      .button.tense,
      .button.completed,
      .button.holding .wave-svg,
      .button.pending .icon-slot,
      .shock.pulse,
      .shock.pulse-complete,
      .flash.go {
        animation: none !important;
      }
    }
  `}_isReducedMotion(){return typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!0}_tierColor(e){let t=this._config.stageThresholds;return e>=(t[2]??.86)?wl[2]:e>=(t[1]??.66)?wl[1]:wl[0]}_paintProgress(e){let t=this._buttonRef.value;if(!t)return;let n=Math.max(0,Math.min(1,e));t.style.setProperty("--p",n.toFixed(4)),t.style.setProperty("--c",this._tierColor(n))}_pulseShock(e){let t=this._shockRef.value;if(t){if(clearTimeout(this._staticGlowTimer),t.classList.remove("pulse","pulse-complete","static-glow"),this._reducedMotion){t.classList.add("static-glow"),this._staticGlowTimer=window.setTimeout(()=>t.classList.remove("static-glow"),e?xy:yy);return}t.offsetWidth,t.classList.add(e?"pulse-complete":"pulse")}}_pulseFlash(){let e=this._flashRef.value;!e||this._reducedMotion||(e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}_startLoop(){if(this._rafId!==null)return;this._lastFrameMs=performance.now();let e=t=>{let n=Math.max(0,Math.min(100,t-this._lastFrameMs));this._lastFrameMs=t,this._holdState=un(this._holdState,n,this._config);let s=Jt(this._holdState,this._config),o=this._holdState.phase==="draining"?this._holdState.releaseProgress*(1-wy(Math.min(1,this._holdState.elapsedMs/this._config.drainMs))):s;this._paintProgress(o);let a=this._buttonRef.value,d=mn(this._holdState,this._config);if(d.length>0&&(this._holdState=bn(this._holdState,d),Y("light"),this._pulseShock(!1)),a&&a.classList.toggle("tense",!this._reducedMotion&&fn(this._holdState,this._config)),this._holdState.phase==="completed"){this._stopLoop(),this._complete();return}if(this._holdState.phase==="idle"){this._stopLoop(),this._paintProgress(0),a?.classList.remove("holding","tense");return}this._rafId=requestAnimationFrame(e)};this._rafId=requestAnimationFrame(e)}_stopLoop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_press(){this.disabled||this.pending||this._completed||(this._reducedMotion=this._isReducedMotion(),this._holdState=pn(),this._buttonRef.value?.classList.add("holding"),this._startLoop())}_release(){this._holdState.phase==="charging"&&(this._holdState=hn(this._holdState,this._config),this._buttonRef.value?.classList.remove("holding","tense"),this._startLoop())}_complete(){this._completed=!0,this._pointerId=null;let e=this._buttonRef.value;e?.classList.remove("holding","tense"),e?.classList.add("completed"),this._paintProgress(1),Y("success"),this._pulseShock(!0),this._pulseFlash(),this.requestUpdate(),this.dispatchEvent(new CustomEvent("flush-confirmed",{bubbles:!0,composed:!0})),clearTimeout(this._settleTimer),this._settleTimer=window.setTimeout(()=>{this._completed=!1,this._holdState=Ne,e?.classList.remove("completed"),this._paintProgress(0),this.requestUpdate()},vy)}_onPointerDown(e){if(!(this.disabled||this.pending||this._completed)&&!(e.pointerType==="mouse"&&e.button!==0)){this._pointerId=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}this._press()}}_onPointerUp(e){this._pointerId!==null&&e.pointerId!==this._pointerId||(this._pointerId=null,this._release())}_onKeyDown(e){e.repeat||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this._press())}_onKeyUp(e){e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this._release())}render(){let e=this._completed,t=e?"Flushing":this.label,n=e?"Starting\u2026":this.pending?"Running\u2026":this.sublabel;return l`
      <div class="wrap">
        <button
          ${P(this._buttonRef)}
          type="button"
          class=${this.pending?"button pending":"button"}
          ?disabled=${this.disabled}
          aria-label=${`${this.label} (${this.sublabel})`}
          @pointerdown=${this._onPointerDown}
          @pointerup=${this._onPointerUp}
          @pointercancel=${this._onPointerUp}
          @lostpointercapture=${this._onPointerUp}
          @keydown=${this._onKeyDown}
          @keyup=${this._onKeyUp}
          @blur=${this._release}
          @contextmenu=${s=>s.preventDefault()}
        >
          <span class="clip" aria-hidden="true">
            <span class="water-column"></span>
            <span class="wave-crest">
              <svg class="wave-svg" width="100%" height="10" viewBox="0 0 120 10" preserveAspectRatio="none">
                <path
                  d="M0,5 Q6,1 12,5 T24,5 T36,5 T48,5 T60,5 T72,5 T84,5 T96,5 T108,5 T120,5 L120,10 L0,10 Z"
                  fill="var(--c, #38bdf8)"
                  opacity="0.55"
                />
              </svg>
            </span>
            <span class="meniscus"></span>
            <span ${P(this._flashRef)} class="flash"></span>
          </span>
          <span ${P(this._shockRef)} class="shock" aria-hidden="true"></span>
          <span class="content">
            <span class="icon-slot">${e?Cy:ky}</span>
            <span class="main-label">${t}</span>
            ${n?l`<span class="sub-label">${n}</span>`:c}
          </span>
        </button>
      </div>
    `}};customElements.get("kibble-flush-button")||customElements.define("kibble-flush-button",kl);var Cl=[{id:"prep",title:"Prepare",shortLabel:"Prep"},{id:"draining",title:"Drain",shortLabel:"Drain"},{id:"add_water",title:"Pour",shortLabel:"Pour"},{id:"circulating",title:"Sanitize",shortLabel:"Sanitize"},{id:"cooling",title:"Cool & rinse",shortLabel:"Rinse"}];function lf(i,r=!1){switch(i){case"draining":return 1;case"add_water":return 2;case"circulating":return 3;case"cooling":return 4;default:return r?4:0}}function $l(i,r,e=64){let t=Number.isFinite(e)&&e>0?e:64,n=2*Math.PI*t;if(typeof i!="number"||!Number.isFinite(i))return{circumference:n,dashOffset:n,pct:0,clockText:"--:--"};let s=Math.max(0,i),o=Math.ceil(s),a=Math.floor(o/60),d=o%60,u=`${String(a).padStart(2,"0")}:${String(d).padStart(2,"0")}`;if(!Number.isFinite(r)||r<=0)return{circumference:n,dashOffset:n,pct:0,clockText:u};let h=Math.min(r,s),p=Math.max(0,Math.min(1,(r-h)/r)),f=Math.round(p*100),m=n*(1-p);return{circumference:n,dashOffset:m,pct:f,clockText:u}}function df(i){return i.online?i.trayInstalled===!1?{allowed:!1,reason:"Seat the metal water tray first"}:i.wasteTankInstalled===!1?{allowed:!1,reason:"Seat the waste tank first"}:i.wasteLevel==="full"?{allowed:!1,reason:"Empty the waste tank first"}:i.waterTempC!==null&&Number.isFinite(i.waterTempC)&&i.waterTempC>=48?{allowed:!1,reason:"Water is still hot \u2014 wait for it to cool first"}:{allowed:!0,reason:null}:{allowed:!1,reason:"Fountain is offline"}}function cf(i,r="F"){if(typeof i!="number"||!Number.isFinite(i))return{text:"\u2014",isHot:!1};let e=i>=45;if(r==="C")return{text:`${i.toFixed(1)} \xB0C`,isHot:e};let t=i*9/5+32;return{text:`${Math.round(t)} \xB0F`,isHot:e}}var $y=["_start_boiling_water_deep_clean","_fountain_deep_clean_start","_fountain_activity","_flush_tray","_fountain_flush","_fountain_clean_level","_fountain_water_temperature"];function Sl(i){if(!i)return null;let r=null;for(let e of Object.values(i)){if(e.disabled_by||!e.device_id)continue;let t=e.translation_key??"",n=e.entity_id;if(t==="fountain_deep_clean_start"||t==="fountain_activity"||n.endsWith("_start_boiling_water_deep_clean")||n.endsWith("_fountain_deep_clean_start"))return e.device_id;!r&&(t.startsWith("fountain_")||$y.some(s=>n.endsWith(s)))&&(r=e.device_id)}return r}var wi=64,Tl=class extends y{constructor(){super();this._entities=null;this._seenCooling=!1;this._lastStage="idle";this._lastHaRemainingS=null;this._tickTimer=null;this._stopConfirmTimer=null;this._busyTimer=null;this._onStart=()=>{this._finishReady=!1,this._pressButton("start",this._entities?.deepCleanStart,"button.founty_start_boiling_water_deep_clean")};this._onConfirmAdded=()=>{this._pressButton("confirm",this._entities?.deepCleanConfirm,"button.founty_confirm_boiling_water_added")};this._onStopImmediate=()=>{this._confirmStopArmed=!1,this._clearStopConfirmTimer(),this._seenCooling=!1,this._pressButton("stop",this._entities?.deepCleanStop,"button.founty_stop_deep_clean")};this._onStopWithHotGuard=e=>{if(!e){this._onStopImmediate();return}if(!this._confirmStopArmed){this._confirmStopArmed=!0,this._clearStopConfirmTimer(),this._stopConfirmTimer=setTimeout(()=>{this._confirmStopArmed=!1,this._stopConfirmTimer=null},6500);return}this._onStopImmediate()};this._onCancelStopArm=()=>{this._confirmStopArmed=!1,this._clearStopConfirmTimer()};this._onFlushAfterFinish=()=>{this._pressButton("flush",this._entities?.flushButton,"button.founty_flush_tray"),this._finishReady=!1};this._onDoneFinish=()=>{this._finishReady=!1};this.embedded=!1,this.previewFinishReady=!1,this._displayRemainingS=null,this._finishReady=!1,this._confirmStopArmed=!1,this._busyAction=null}static{this.properties={hass:{attribute:!1},deviceId:{type:String},tempUnit:{type:String},embedded:{type:Boolean,reflect:!0},previewSnapshot:{attribute:!1},previewFinishReady:{type:Boolean},_config:{state:!0},_displayRemainingS:{state:!0},_finishReady:{state:!0},_confirmStopArmed:{state:!0},_busyAction:{state:!0}}}setConfig(e){this._config={...e},e.embedded!==void 0&&(this.embedded=!!e.embedded)}getCardSize(){return 5}static getStubConfig(e){let t=Sl(e?.entities);return{type:"custom:kibble-deep-clean-card",...t?{device_id:t}:{},temp_unit:"F"}}connectedCallback(){super.connectedCallback(),(this._lastStage==="circulating"||this._lastStage==="cooling")&&this._ensureTicker()}disconnectedCallback(){this._stopTicker(),this._clearStopConfirmTimer(),this._clearBusyTimer(),super.disconnectedCallback()}willUpdate(){this._syncEntities();let{stage:e,haRemainingS:t}=this._readLiveStageAndRemaining();if(e!==this._lastStage&&(this._confirmStopArmed=!1,this._clearStopConfirmTimer(),this._busyAction=null,this._clearBusyTimer()),e==="cooling"?(this._seenCooling=!0,this._finishReady=!1):e==="idle"?this._seenCooling&&(this._finishReady=!0,this._seenCooling=!1):(this._finishReady=!1,e!=="circulating"&&(this._seenCooling=!1)),e==="circulating"||e==="cooling"){let n=e==="circulating"?300:600;(e!==this._lastStage||t!==this._lastHaRemainingS)&&(this._lastHaRemainingS=t,this._displayRemainingS=t??n),this._ensureTicker()}else this._stopTicker(),this._lastHaRemainingS=null,this._displayRemainingS=null;this._lastStage=e}_effectiveDeviceId(){let e=this.deviceId?.trim()||this._config?.device_id?.trim();return e||Sl(this.hass?.entities)}_effectiveTempUnit(){return this.tempUnit??this._config?.temp_unit??"F"}_isEmbedded(){return!!(this.embedded||this._config?.embedded)}_syncEntities(){if(!this.hass?.entities){this._entities=null;return}let e=this._effectiveDeviceId();(this.hass.entities!==this._resolvedHassEntities||e!==this._resolvedDeviceId)&&(this._resolvedHassEntities=this.hass.entities,this._resolvedDeviceId=e,this._entities=e?Lr(this.hass.entities,e):null)}_stateOf(e){if(!e||!this.hass)return;let t=this.hass.states[e]?.state;if(!(t==="unavailable"||t==="unknown"))return t}_boolOf(e){let t=this._stateOf(e);return t===void 0?null:t==="on"||t==="true"}_numOf(e){let t=this._stateOf(e);if(t===void 0)return null;let n=Number(t);return Number.isFinite(n)?n:null}_tempCOf(e){let t=this._numOf(e);return t===null||!e||!this.hass?t:String(this.hass.states[e]?.attributes?.unit_of_measurement??"").includes("F")?(t-32)*5/9:t}_attrNumOf(e,t){if(!e||!this.hass)return null;let n=this.hass.states[e]?.attributes?.[t];if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){let s=Number(n);return Number.isFinite(s)?s:null}return null}_readLiveStageAndRemaining(){if(this.previewSnapshot)return{stage:qt(this.previewSnapshot.deepCleanStage),haRemainingS:this.previewSnapshot.deepCleanRemainingS??null};let e=this._entities?.activity,t=e&&this.hass?this.hass.states[e]?.attributes:void 0;return{stage:qt(t?.deep_clean_stage),haRemainingS:this._attrNumOf(e,"deep_clean_remaining_s")}}_snapshot(){if(this.previewSnapshot){let a=qt(this.previewSnapshot.deepCleanStage);return{found:!0,online:this.previewSnapshot.online??!0,trayInstalled:this.previewSnapshot.trayInstalled??!0,wasteTankInstalled:this.previewSnapshot.wasteTankInstalled??!0,wasteLevel:this.previewSnapshot.wasteLevel??"empty",cleanTankInstalled:this.previewSnapshot.cleanTankInstalled??!0,cleanLevel:this.previewSnapshot.cleanLevel??"full",waterTempC:this.previewSnapshot.waterTempC??22,stage:a,remainingS:this._displayRemainingS??this.previewSnapshot.deepCleanRemainingS??null}}let e=this._entities;if(!e)return{found:!1,online:!1,trayInstalled:null,wasteTankInstalled:null,wasteLevel:"unknown",cleanTankInstalled:null,cleanLevel:"unknown",waterTempC:null,stage:"idle",remainingS:null};let t=e.activity&&this.hass?this.hass.states[e.activity]?.state:void 0,n=t!=="offline"&&t!=="unavailable",{stage:s,haRemainingS:o}=this._readLiveStageAndRemaining();return{found:!0,online:n,trayInstalled:this._boolOf(e.trayInstalled),wasteTankInstalled:this._boolOf(e.wasteInstalled),wasteLevel:Rr(this._stateOf(e.wasteLevel)),cleanTankInstalled:this._boolOf(e.cleanInstalled),cleanLevel:Mr(this._stateOf(e.cleanLevel)),waterTempC:this._tempCOf(e.waterTemp),stage:s,remainingS:this._displayRemainingS??o}}_ensureTicker(){this._tickTimer===null&&(this._tickTimer=setInterval(()=>{this._displayRemainingS!==null&&this._displayRemainingS>0&&(this._displayRemainingS=Math.max(0,this._displayRemainingS-1))},1e3))}_stopTicker(){this._tickTimer!==null&&(clearInterval(this._tickTimer),this._tickTimer=null)}_clearStopConfirmTimer(){this._stopConfirmTimer!==null&&(clearTimeout(this._stopConfirmTimer),this._stopConfirmTimer=null)}_clearBusyTimer(){this._busyTimer!==null&&(clearTimeout(this._busyTimer),this._busyTimer=null)}_pressButton(e,t,n){let s=t??n;this._busyAction=e,this._clearBusyTimer(),this._busyTimer=setTimeout(()=>{this._busyAction=null,this._busyTimer=null},1200),this.dispatchEvent(new CustomEvent("deep-clean-action",{detail:{action:e,entity_id:s},bubbles:!0,composed:!0})),this.hass&&this.hass.callService("button","press",{entity_id:s})}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      overflow-x: hidden;
      --dc-hydro: #0284c7;
      --dc-hydro-bright: #38bdf8;
      --dc-teal: #0d9488;
      --dc-warm: #ea580c;
      --dc-amber: #f59e0b;
      --dc-hot: #dc2626;
      --dc-ok: #16a34a;
      --dc-surface: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
      --dc-surface-strong: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      --dc-border: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      display: block;
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .embedded-root {
      display: block;
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .shell {
      container-type: inline-size;
      width: 100%;
      max-width: 100%;
      overflow-x: hidden;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .embedded-root .shell {
      padding: 4px 0 2px;
    }

    @container (min-width: 480px) {
      .shell {
        padding: 20px;
        gap: 16px;
      }
      .embedded-root .shell {
        padding: 4px 2px 4px;
      }
    }

    /* Card header (standalone only) */
    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
    }

    .head-text {
      min-width: 0;
    }

    .title {
      margin: 0;
      font-size: 17px;
      font-weight: 600;
      line-height: 1.25;
      color: var(--primary-text-color);
    }

    .subtitle {
      margin: 2px 0 0;
      font-size: 13px;
      line-height: 1.35;
      color: var(--secondary-text-color);
    }

    /* 5-step horizontal stepper */
    .stepper {
      position: relative;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 2px;
      width: 100%;
      min-width: 0;
      padding: 4px 0 2px;
    }

    .stepper-track {
      position: absolute;
      top: 16px;
      left: 10%;
      right: 10%;
      height: 2px;
      background: var(--dc-border);
      border-radius: 2px;
      pointer-events: none;
    }

    .stepper-track-fill {
      height: 100%;
      border-radius: 2px;
      background: var(--dc-hydro);
      transition: width 220ms ease, background-color 220ms ease;
    }

    .stepper[data-tone="warm"] .stepper-track-fill {
      background: var(--dc-warm);
    }

    .stepper[data-tone="ok"] .stepper-track-fill {
      background: var(--dc-ok);
    }

    .step {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .step-dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: var(--ha-card-background, var(--card-background-color, #1c1c1e));
      border: 1.5px solid var(--dc-border);
      color: var(--secondary-text-color);
      transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
    }

    .step[data-state="done"] .step-dot {
      background: var(--dc-hydro);
      border-color: var(--dc-hydro);
      color: #fff;
    }

    .stepper[data-tone="warm"] .step[data-state="done"] .step-dot {
      background: var(--dc-warm);
      border-color: var(--dc-warm);
    }

    .stepper[data-tone="ok"] .step[data-state="done"] .step-dot {
      background: var(--dc-ok);
      border-color: var(--dc-ok);
    }

    .step[data-state="active"] .step-dot {
      background: var(--dc-hydro);
      border-color: var(--dc-hydro);
      color: #fff;
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--dc-hydro) 24%, transparent);
    }

    .stepper[data-tone="warm"] .step[data-state="active"] .step-dot {
      background: var(--dc-warm);
      border-color: var(--dc-warm);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--dc-warm) 26%, transparent);
    }

    .step-label {
      font-size: 11px;
      font-weight: 500;
      line-height: 1.2;
      color: var(--secondary-text-color);
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .step[data-state="active"] .step-label {
      color: var(--primary-text-color);
      font-weight: 600;
    }

    .step[data-state="done"] .step-label {
      color: var(--primary-text-color);
    }

    @container (min-width: 440px) {
      .step-dot {
        width: 26px;
        height: 26px;
        font-size: 12px;
      }
      .stepper-track {
        top: 17px;
      }
      .step-label {
        font-size: 12px;
      }
    }

    /* Live telemetry strip: 2 compact pills */
    .telemetry {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      width: 100%;
      min-width: 0;
    }

    .tele-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      min-width: 0;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      transition: background-color 180ms ease, border-color 180ms ease;
    }

    .tele-pill[data-tone="hot"] {
      background: color-mix(in srgb, var(--dc-warm) 13%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 36%, transparent);
    }

    .tele-pill[data-tone="alert"] {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 12%, transparent);
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 34%, transparent);
    }

    .tele-pill[data-tone="ok"] {
      background: color-mix(in srgb, var(--dc-ok) 10%, transparent);
      border-color: color-mix(in srgb, var(--dc-ok) 26%, transparent);
    }

    .tele-icon {
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
    }

    .tele-pill[data-tone="hot"] .tele-icon {
      color: var(--dc-warm);
    }

    .tele-pill[data-tone="alert"] .tele-icon {
      color: var(--error-color, var(--dc-hot));
    }

    .tele-pill[data-tone="ok"] .tele-icon {
      color: var(--dc-ok);
    }

    .tele-copy {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 1px;
    }

    .tele-k {
      font-size: 11px;
      line-height: 1.2;
      color: var(--secondary-text-color);
    }

    .tele-v {
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.25;
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .tele-pill[data-tone="hot"] .tele-v {
      color: color-mix(in srgb, var(--dc-warm) 78%, var(--primary-text-color));
    }

    /* Stage body */
    .stage-body {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      width: 100%;
      min-width: 0;
    }

    .visual-box {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px 0 2px;
      min-width: 0;
    }

    .visual-svg {
      display: block;
      width: 100%;
      height: auto;
    }

    .visual-svg.tray {
      max-width: 230px;
    }

    .visual-svg.pour {
      max-width: 268px;
    }

    .stage-headline {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.35;
      text-align: center;
      color: var(--primary-text-color);
      max-width: 38ch;
    }

    .stage-subtext {
      margin: -6px 0 0;
      font-size: 13.5px;
      line-height: 1.45;
      text-align: center;
      color: var(--secondary-text-color);
      max-width: 44ch;
    }

    /* Callouts */
    .callout {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 11px 12px;
      border-radius: 10px;
      font-size: 13px;
      line-height: 1.45;
      color: var(--primary-text-color);
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      min-width: 0;
    }

    .callout[data-tone="warm"] {
      background: color-mix(in srgb, var(--dc-amber) 12%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 32%, transparent);
    }

    .callout[data-tone="danger"] {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 12%, transparent);
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 36%, transparent);
    }

    .callout[data-tone="cool"] {
      background: color-mix(in srgb, var(--dc-hydro) 10%, transparent);
      border-color: color-mix(in srgb, var(--dc-hydro) 28%, transparent);
    }

    .callout-icon {
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      margin-top: 1px;
      color: var(--dc-warm);
    }

    .callout[data-tone="danger"] .callout-icon {
      color: var(--error-color, var(--dc-hot));
    }

    .callout[data-tone="cool"] .callout-icon {
      color: var(--dc-hydro);
    }

    .callout-copy {
      flex: 1 1 auto;
      min-width: 0;
    }

    .callout-copy p {
      margin: 0;
    }

    .callout-copy p + p {
      margin-top: 4px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
    }

    /* Pre-flight check pills */
    .checks {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      min-width: 0;
    }

    .check-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.2;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      color: var(--primary-text-color);
      max-width: 100%;
    }

    .check-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex: 0 0 auto;
      background: var(--dc-ok);
    }

    .check-pill[data-state="warn"] {
      border-color: color-mix(in srgb, var(--dc-warm) 35%, transparent);
      background: color-mix(in srgb, var(--dc-warm) 10%, transparent);
    }

    .check-pill[data-state="warn"] .check-dot {
      background: var(--dc-warm);
    }

    .check-pill[data-state="fail"] {
      border-color: color-mix(in srgb, var(--error-color, var(--dc-hot)) 38%, transparent);
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 11%, transparent);
    }

    .check-pill[data-state="fail"] .check-dot {
      background: var(--error-color, var(--dc-hot));
    }

    .check-pill[data-state="unknown"] .check-dot {
      background: var(--secondary-text-color);
    }

    /* Circular SVG countdown dial (152px) */
    .dial-wrap {
      position: relative;
      width: 152px;
      height: 152px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .dial-svg {
      width: 152px;
      height: 152px;
      transform: rotate(-90deg);
      display: block;
    }

    .dial-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
      stroke-width: 10;
    }

    .dial-arc {
      fill: none;
      stroke-width: 10;
      stroke-linecap: round;
      transition: stroke-dashoffset 0.75s linear;
    }

    .dial-center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      text-align: center;
      pointer-events: none;
    }

    .dial-clock {
      font-size: 32px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .dial-total {
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }

    /* Draining spinner */
    .spinner-wrap {
      position: relative;
      width: 124px;
      height: 124px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .spinner-svg {
      width: 124px;
      height: 124px;
      display: block;
    }

    .spinner-center {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--dc-hydro);
    }

    @keyframes dc-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes dc-steam {
      0%,
      100% {
        opacity: 0.45;
        transform: translateY(0);
      }
      50% {
        opacity: 0.9;
        transform: translateY(-4px);
      }
    }

    @keyframes dc-pour-flow {
      to {
        stroke-dashoffset: -18;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .spin-ring {
        transform-origin: 62px 62px;
        animation: dc-spin 1.4s linear infinite;
      }
      .steam-line {
        animation: dc-steam 2.6s ease-in-out infinite;
      }
      .steam-line.s2 {
        animation-delay: 0.6s;
      }
      .steam-line.s3 {
        animation-delay: 1.2s;
      }
      .pour-stream {
        animation: dc-pour-flow 0.9s linear infinite;
      }
    }

    /* Live temp badge under dial */
    .temp-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      background: var(--dc-surface);
      border: 1px solid var(--dc-border);
      color: var(--primary-text-color);
    }

    .temp-badge[data-hot="true"] {
      background: color-mix(in srgb, var(--dc-warm) 15%, transparent);
      border-color: color-mix(in srgb, var(--dc-warm) 38%, transparent);
      color: color-mix(in srgb, var(--dc-warm) 80%, var(--primary-text-color));
    }

    /* Finish badge */
    .finish-badge {
      width: 78px;
      height: 78px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--dc-ok) 15%, transparent);
      border: 2px solid color-mix(in srgb, var(--dc-ok) 45%, transparent);
      color: var(--dc-ok);
    }

    /* Buttons */
    .actions {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .btn {
      appearance: none;
      width: 100%;
      min-height: 46px;
      padding: 11px 16px;
      border-radius: 10px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.3;
      text-align: center;
      cursor: pointer;
      transition: opacity 150ms ease, background-color 150ms ease, border-color 150ms ease;
    }

    .btn:focus-visible {
      outline: 2px solid var(--dc-hydro);
      outline-offset: 2px;
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .btn-primary {
      border: none;
      background: var(--dc-hydro);
      color: #ffffff;
    }

    .btn-primary:hover:not(:disabled) {
      opacity: 0.92;
    }

    .btn-warm {
      border: none;
      background: var(--dc-warm);
      color: #ffffff;
    }

    .btn-warm:hover:not(:disabled) {
      opacity: 0.92;
    }

    .btn-outline {
      border: 1.5px solid var(--dc-border);
      background: transparent;
      color: var(--primary-text-color);
    }

    .btn-outline:hover:not(:disabled) {
      background: var(--dc-surface-strong);
    }

    .btn-danger {
      border: 1.5px solid color-mix(in srgb, var(--error-color, var(--dc-hot)) 55%, transparent);
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 14%, transparent);
      color: var(--error-color, var(--dc-hot));
    }

    .btn-danger:hover:not(:disabled) {
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 22%, transparent);
    }

    .btn-quiet {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      min-height: 40px;
      padding: 8px 12px;
      font-weight: 500;
    }

    .btn-quiet:hover:not(:disabled) {
      color: var(--primary-text-color);
      background: var(--dc-surface);
    }

    .gate-note {
      margin: 0;
      font-size: 12.5px;
      line-height: 1.35;
      text-align: center;
      color: var(--error-color, var(--dc-hot));
    }

    .stop-confirm-box {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, var(--dc-hot)) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--error-color, var(--dc-hot)) 34%, transparent);
    }

    .stop-confirm-text {
      margin: 0;
      font-size: 13px;
      line-height: 1.4;
      color: var(--primary-text-color);
    }

    .empty-box {
      padding: 20px 12px;
      text-align: center;
      font-size: 14px;
      line-height: 1.45;
      color: var(--secondary-text-color);
    }
  `}render(){let e=this._isEmbedded(),t=this._renderBody(e);return e?l`<div class="embedded-root">${t}</div>`:l`<ha-card>${t}</ha-card>`}_renderBody(e){if(!this.hass&&!this.previewSnapshot)return l`
        <div class="shell">
          <div class="empty-box">Waiting for Home Assistant…</div>
        </div>
      `;let t=this._snapshot();if(!t.found)return l`
        <div class="shell">
          ${e?c:l`
                <div class="head">
                  <div class="head-text">
                    <h2 class="title">Boiling water deep clean</h2>
                  </div>
                </div>
              `}
          <div class="empty-box">No Kibble fountain found. Add your fountain device in Kibble first.</div>
        </div>
      `;let n=this.previewFinishReady||this._finishReady&&t.stage==="idle",s=lf(t.stage,n),o=cf(t.waterTempC,this._effectiveTempUnit()),a=Mi(t.stage)||o.isHot,d=n?"ok":t.stage==="add_water"||t.stage==="circulating"?"warm":"cool",u=n?100:s/(Cl.length-1)*100,h=a?{tone:"hot",text:"Drain locked \u2014 hot water"}:t.wasteTankInstalled===!1?{tone:"alert",text:"Waste tank removed"}:t.wasteLevel==="full"?{tone:"alert",text:"Waste tank full"}:{tone:"ok",text:"Waste tank ready"},p=n?"Cooled and ready for fresh water":t.stage==="draining"?"Lowering FlowLift and draining tray":t.stage==="add_water"?"Pour boiling water into the metal tray":t.stage==="circulating"?"5-minute hot water sanitization":t.stage==="cooling"?"10-minute automatic safe cool-down":"5-minute hot water sanitize with safe cool-down";return l`
      <div class="shell">
        ${e?c:l`
              <div class="head">
                <div class="head-text">
                  <h2 class="title">Boiling water deep clean</h2>
                  <p class="subtitle">${p}</p>
                </div>
              </div>
            `}

        <!-- 5-step horizontal stepper -->
        <div
          class="stepper"
          data-tone=${d}
          role="list"
          aria-label="Deep clean progress"
        >
          <div class="stepper-track" aria-hidden="true">
            <div class="stepper-track-fill" style="width:${u}%"></div>
          </div>
          ${Cl.map((f,m)=>{let b=n||m<s?"done":m===s?"active":"todo";return l`
              <div
                class="step"
                data-state=${b}
                role="listitem"
                aria-current=${b==="active"?"step":c}
              >
                <span class="step-dot" aria-hidden="true">
                  ${b==="done"?C`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`:m+1}
                </span>
                <span class="step-label" title=${f.title}>${f.shortLabel}</span>
              </div>
            `})}
        </div>

        <!-- Compact 2-pill live telemetry strip -->
        <div class="telemetry">
          <div class="tele-pill" data-tone=${o.isHot?"hot":"neutral"}>
            <span class="tele-icon" aria-hidden="true">
              ${C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0Z"/><path d="M12 17.5v-5"/></svg>`}
            </span>
            <span class="tele-copy">
              <span class="tele-k">Water temp</span>
              <span class="tele-v">${o.text}${o.isHot?" \xB7 Hot":""}</span>
            </span>
          </div>

          <div class="tele-pill" data-tone=${h.tone}>
            <span class="tele-icon" aria-hidden="true">
              ${a?C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><rect x="9.5" y="11" width="5" height="4.5" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg>`:C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><path d="M9 12.2l2 2 4-4.2"/></svg>`}
            </span>
            <span class="tele-copy">
              <span class="tele-k">Tank safety</span>
              <span class="tele-v">${h.text}</span>
            </span>
          </div>
        </div>

        <!-- Active stage panel -->
        ${n?this._renderFinishStage(t.online):t.stage==="draining"?this._renderDrainingStage(t.online):t.stage==="add_water"?this._renderAddWaterStage(t.online):t.stage==="circulating"?this._renderCirculatingStage(t.online,t.remainingS,o):t.stage==="cooling"?this._renderCoolingStage(t.online,t.remainingS,o):this._renderPrepStage(t)}
      </div>
    `}_renderPrepStage(e){let t=df(e),n=e.waterTempC!==null&&Number.isFinite(e.waterTempC)&&e.waterTempC>=48;return l`
      <div class="stage-body">
        <div class="visual-box">
          ${this._renderPrepSvg()}
        </div>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>
              Keep pets away. Pour boiling water only into the <strong>metal water tray</strong> —
              never into the plastic clean tank.
            </p>
            <p>Never force the FlowLift module by hand.</p>
          </div>
        </div>

        <div class="checks" aria-label="Pre-flight checks">
          <span class="check-pill" data-state=${e.online?"ok":"fail"}>
            <span class="check-dot"></span>
            ${e.online?"Fountain online":"Fountain offline"}
          </span>
          <span
            class="check-pill"
            data-state=${e.trayInstalled===!1?"fail":e.trayInstalled===null?"unknown":"ok"}
          >
            <span class="check-dot"></span>
            ${e.trayInstalled===!1?"Metal tray lifted":e.trayInstalled===null?"Metal tray unknown":"Metal tray seated"}
          </span>
          <span
            class="check-pill"
            data-state=${e.wasteTankInstalled===!1||e.wasteLevel==="full"?"fail":e.wasteLevel==="high"?"warn":"ok"}
          >
            <span class="check-dot"></span>
            ${e.wasteTankInstalled===!1?"Waste tank removed":e.wasteLevel==="full"?"Waste tank full":e.wasteLevel==="high"?"Waste tank nearly full":"Waste tank ready"}
          </span>
          ${n?l`
                <span class="check-pill" data-state="fail">
                  <span class="check-dot"></span>
                  Water still hot
                </span>
              `:c}
        </div>

        <div class="actions">
          <button
            type="button"
            class="btn btn-primary"
            ?disabled=${!t.allowed||this._busyAction==="start"}
            @click=${this._onStart}
          >
            ${this._busyAction==="start"?"Starting deep clean\u2026":"Start deep clean"}
          </button>
          ${!t.allowed&&t.reason?l`<p class="gate-note" role="status">${t.reason}</p>`:c}
        </div>
      </div>
    `}_renderDrainingStage(e){return l`
      <div class="stage-body">
        <div class="visual-box">
          <div class="spinner-wrap" role="progressbar" aria-label="Draining water tray">
            <svg class="spinner-svg" viewBox="0 0 124 124" aria-hidden="true">
              <circle
                cx="62"
                cy="62"
                r="52"
                fill="none"
                stroke="color-mix(in srgb, var(--primary-text-color) 11%, transparent)"
                stroke-width="8"
              ></circle>
              <circle
                class="spin-ring"
                cx="62"
                cy="62"
                r="52"
                fill="none"
                stroke="var(--dc-hydro)"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="92 240"
              ></circle>
            </svg>
            <span class="spinner-center" aria-hidden="true">
              ${C`<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 19h14"/></svg>`}
            </span>
          </div>
        </div>

        <h3 class="stage-headline">Draining water tray &amp; lowering FlowLift…</h3>
        <p class="stage-subtext">
          Wait a moment until FlowLift finishes lowering. Never push the FlowLift module by hand.
        </p>

        <div class="actions">
          <button
            type="button"
            class="btn btn-outline"
            ?disabled=${!e||this._busyAction==="stop"}
            @click=${this._onStopImmediate}
          >
            ${this._busyAction==="stop"?"Cancelling\u2026":"Cancel"}
          </button>
        </div>
      </div>
    `}_renderAddWaterStage(e){return l`
      <div class="stage-body">
        <div class="visual-box">
          ${this._renderPourSvg()}
        </div>

        <h3 class="stage-headline">
          FlowLift is lowered. Slowly pour boiling water into the metal water tray up to the MAX line.
        </h3>
        <p class="stage-subtext">
          Founty starts automatically once it senses hot water (113 °F+), or tap below when finished pouring.
        </p>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>Pour directly into the stainless-steel tray — never into the plastic clean water tank.</p>
          </div>
        </div>

        <div class="actions">
          <button
            type="button"
            class="btn btn-warm"
            ?disabled=${!e||this._busyAction==="confirm"}
            @click=${this._onConfirmAdded}
          >
            ${this._busyAction==="confirm"?"Starting 5-min clean\u2026":"I've poured boiling water \u2014 Start 5-min clean"}
          </button>
          <button
            type="button"
            class="btn btn-outline"
            ?disabled=${!e||this._busyAction==="stop"}
            @click=${this._onStopImmediate}
          >
            ${this._busyAction==="stop"?"Cancelling\u2026":"Cancel"}
          </button>
        </div>
      </div>
    `}_renderCirculatingStage(e,t,n){let s=$l(t,300,wi);return l`
      <div class="stage-body">
        <div class="visual-box">
          <div class="dial-wrap" role="timer" aria-label="Sanitizing countdown ${s.clockText}">
            <svg class="dial-svg" viewBox="0 0 152 152" aria-hidden="true">
              <defs>
                <linearGradient id="dc-warm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f59e0b"></stop>
                  <stop offset="100%" stop-color="#ea580c"></stop>
                </linearGradient>
              </defs>
              <circle class="dial-track" cx="76" cy="76" r=${wi}></circle>
              <circle
                class="dial-arc"
                cx="76"
                cy="76"
                r=${wi}
                stroke="url(#dc-warm-grad)"
                stroke-dasharray=${s.circumference}
                stroke-dashoffset=${s.dashOffset}
              ></circle>
            </svg>
            <div class="dial-center">
              <span class="dial-clock">${s.clockText}</span>
              <span class="dial-total">of 05:00</span>
            </div>
          </div>
        </div>

        <h3 class="stage-headline">Sanitizing pump &amp; tray</h3>

        <span class="temp-badge" data-hot=${String(n.isHot)}>
          Water temp ${n.text}
        </span>

        <div class="callout" data-tone="warm">
          <span class="callout-icon" aria-hidden="true">
            ${C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3Z"/><rect x="9.5" y="11" width="5" height="4.5" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>
              Drain locked while water is hot so boiling water never warps the plastic waste tank.
            </p>
            <p>Keep cats away until the cool-down cycle completes.</p>
          </div>
        </div>

        <div class="actions">
          ${this._confirmStopArmed?l`
                <div class="stop-confirm-box" role="alert">
                  <p class="stop-confirm-text">
                    Water is still hot — wait for cool-down before draining so the waste tank isn't damaged.
                    Tap again to stop pump.
                  </p>
                  <button
                    type="button"
                    class="btn btn-danger"
                    ?disabled=${!e||this._busyAction==="stop"}
                    @click=${()=>this._onStopWithHotGuard(!0)}
                  >
                    ${this._busyAction==="stop"?"Stopping\u2026":"Tap again to stop pump"}
                  </button>
                  <button type="button" class="btn btn-quiet" @click=${this._onCancelStopArm}>
                    Keep sanitizing
                  </button>
                </div>
              `:l`
                <button
                  type="button"
                  class="btn btn-outline"
                  ?disabled=${!e||this._busyAction==="stop"}
                  @click=${()=>this._onStopWithHotGuard(!0)}
                >
                  Stop early
                </button>
              `}
        </div>
      </div>
    `}_renderCoolingStage(e,t,n){let s=$l(t,600,wi);return l`
      <div class="stage-body">
        <div class="visual-box">
          <div class="dial-wrap" role="timer" aria-label="Cooling countdown ${s.clockText}">
            <svg class="dial-svg" viewBox="0 0 152 152" aria-hidden="true">
              <defs>
                <linearGradient id="dc-cool-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#38bdf8"></stop>
                  <stop offset="100%" stop-color="#0d9488"></stop>
                </linearGradient>
              </defs>
              <circle class="dial-track" cx="76" cy="76" r=${wi}></circle>
              <circle
                class="dial-arc"
                cx="76"
                cy="76"
                r=${wi}
                stroke="url(#dc-cool-grad)"
                stroke-dasharray=${s.circumference}
                stroke-dashoffset=${s.dashOffset}
              ></circle>
            </svg>
            <div class="dial-center">
              <span class="dial-clock">${s.clockText}</span>
              <span class="dial-total">of 10:00</span>
            </div>
          </div>
        </div>

        <h3 class="stage-headline">Cooling down safely</h3>

        <span class="temp-badge" data-hot=${String(n.isHot)}>
          Water temp ${n.text}
        </span>

        <div class="callout" data-tone="cool">
          <span class="callout-icon" aria-hidden="true">
            ${C`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`}
          </span>
          <div class="callout-copy">
            <p>Fresh water flush unlocks automatically once the water cools down.</p>
          </div>
        </div>

        <div class="actions">
          ${this._confirmStopArmed?l`
                <div class="stop-confirm-box" role="alert">
                  <p class="stop-confirm-text">
                    Water is still hot — wait for cool-down before draining so the waste tank isn't damaged.
                    Tap again to end early.
                  </p>
                  <button
                    type="button"
                    class="btn btn-danger"
                    ?disabled=${!e||this._busyAction==="stop"}
                    @click=${this._onStopImmediate}
                  >
                    ${this._busyAction==="stop"?"Stopping\u2026":"Tap again to stop"}
                  </button>
                  <button type="button" class="btn btn-quiet" @click=${this._onCancelStopArm}>
                    Keep cooling
                  </button>
                </div>
              `:l`
                <button
                  type="button"
                  class="btn btn-outline"
                  ?disabled=${!e||this._busyAction==="stop"}
                  @click=${()=>this._onStopWithHotGuard(n.isHot)}
                >
                  Stop early
                </button>
              `}
        </div>
      </div>
    `}_renderFinishStage(e){return l`
      <div class="stage-body">
        <div class="visual-box">
          <div class="finish-badge" aria-hidden="true">
            ${C`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`}
          </div>
        </div>

        <h3 class="stage-headline">Deep clean complete — water has cooled!</h3>
        <p class="stage-subtext">
          Flush out the cooled water and refill the metal tray with fresh water from the clean tank.
        </p>

        <div class="actions">
          <button
            type="button"
            class="btn btn-primary"
            ?disabled=${!e||this._busyAction==="flush"}
            @click=${this._onFlushAfterFinish}
          >
            ${this._busyAction==="flush"?"Flushing\u2026":"Flush & refill fresh water"}
          </button>
          <button type="button" class="btn btn-outline" @click=${this._onDoneFinish}>
            Done
          </button>
        </div>
      </div>
    `}_renderPrepSvg(){return C`
      <svg class="visual-svg tray" viewBox="0 0 220 116" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dc-steel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
            <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.82"></stop>
            <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
          </linearGradient>
          <linearGradient id="dc-steel-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.58"></stop>
            <stop offset="100%" stop-color="#64748b" stop-opacity="0.32"></stop>
          </linearGradient>
        </defs>

        <!-- Gentle rising steam curves -->
        <path
          class="steam-line s1"
          d="M78 46 C73 36, 83 28, 78 16"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s2"
          d="M110 42 C105 30, 115 22, 110 10"
          stroke="#ea580c"
          stroke-width="2.6"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s3"
          d="M142 46 C137 36, 147 28, 142 16"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
        ></path>

        <!-- Base pedestal hint -->
        <rect
          x="52"
          y="92"
          width="116"
          height="14"
          rx="6"
          fill="currentColor"
          fill-opacity="0.08"
          stroke="currentColor"
          stroke-opacity="0.16"
          stroke-width="1.2"
        ></rect>

        <!-- Cantilevered 304 stainless-steel drinking tray -->
        <path
          d="M28 60 L192 60 L176 92 L44 92 Z"
          fill="url(#dc-steel-body)"
          stroke="currentColor"
          stroke-opacity="0.34"
          stroke-width="1.6"
          stroke-linejoin="round"
        ></path>
        <!-- Crisp top rim -->
        <rect
          x="22"
          y="54"
          width="176"
          height="9"
          rx="4.5"
          fill="url(#dc-steel)"
          stroke="currentColor"
          stroke-opacity="0.38"
          stroke-width="1.4"
        ></rect>
        <!-- Recessed FlowLift center valve -->
        <path
          d="M95 63 L125 63 L120 74 L100 74 Z"
          fill="currentColor"
          fill-opacity="0.14"
          stroke="currentColor"
          stroke-opacity="0.3"
          stroke-width="1.2"
          stroke-linejoin="round"
        ></path>
        <!-- Subtle label caption -->
        <text
          x="110"
          y="86"
          text-anchor="middle"
          font-size="9.5"
          font-weight="600"
          fill="currentColor"
          fill-opacity="0.68"
          font-family="inherit"
        >Metal water tray</text>
      </svg>
    `}_renderPourSvg(){return C`
      <svg class="visual-svg pour" viewBox="0 0 260 138" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dc-hot-water" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.58"></stop>
            <stop offset="100%" stop-color="#ea580c" stop-opacity="0.32"></stop>
          </linearGradient>
          <linearGradient id="dc-tray-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
            <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.85"></stop>
            <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.45"></stop>
          </linearGradient>
        </defs>

        <!-- Tilted geometric kettle (top-left) -->
        <g transform="translate(22 8) rotate(28 40 28)">
          <!-- Kettle handle -->
          <path
            d="M16 14 C4 14, 4 40, 16 40"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="3.2"
            stroke-linecap="round"
            fill="none"
          ></path>
          <!-- Kettle body -->
          <path
            d="M20 12 L56 12 L62 46 C62 49, 59 52, 55 52 L21 52 C17 52, 14 49, 14 46 Z"
            fill="currentColor"
            fill-opacity="0.11"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="1.8"
            stroke-linejoin="round"
          ></path>
          <!-- Lid -->
          <path
            d="M23 12 L53 12 L48 7 L28 7 Z"
            fill="currentColor"
            fill-opacity="0.22"
            stroke="currentColor"
            stroke-opacity="0.52"
            stroke-width="1.4"
            stroke-linejoin="round"
          ></path>
          <!-- Pour spout -->
          <path
            d="M57 18 L72 13 L61 28"
            fill="currentColor"
            fill-opacity="0.12"
            stroke="currentColor"
            stroke-opacity="0.58"
            stroke-width="1.8"
            stroke-linejoin="round"
          ></path>
        </g>

        <!-- Pouring boiling water stream -->
        <path
          d="M90 36 C112 40, 122 62, 124 93"
          stroke="#ea580c"
          stroke-width="4"
          stroke-linecap="round"
          stroke-opacity="0.34"
        ></path>
        <path
          class="pour-stream"
          d="M90 36 C112 40, 122 62, 124 93"
          stroke="#f59e0b"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-dasharray="6 6"
        ></path>

        <!-- Subtle rising heat wisps above tray -->
        <path
          class="steam-line s1"
          d="M158 72 C154 64, 162 58, 158 49"
          stroke="#f59e0b"
          stroke-width="2"
          stroke-linecap="round"
        ></path>
        <path
          class="steam-line s2"
          d="M180 74 C176 66, 184 60, 180 51"
          stroke="#ea580c"
          stroke-width="2"
          stroke-linecap="round"
        ></path>

        <!-- Stainless-steel water tray cutaway (bottom-center/right) -->
        <!-- Hot water fill up to MAX line -->
        <path
          d="M66 95 L206 95 L196 116 L76 116 Z"
          fill="url(#dc-hot-water)"
        ></path>

        <!-- Tray walls -->
        <path
          d="M54 80 L218 80 L199 118 L73 118 Z"
          fill="none"
          stroke="currentColor"
          stroke-opacity="0.46"
          stroke-width="2"
          stroke-linejoin="round"
        ></path>
        <!-- Stainless top rim -->
        <rect
          x="48"
          y="75"
          width="176"
          height="7"
          rx="3.5"
          fill="url(#dc-tray-rim)"
          stroke="currentColor"
          stroke-opacity="0.44"
          stroke-width="1.3"
        ></rect>

        <!-- Lowered FlowLift valve resting low inside tray -->
        <rect
          x="119"
          y="108"
          width="34"
          height="8"
          rx="3"
          fill="currentColor"
          fill-opacity="0.22"
          stroke="currentColor"
          stroke-opacity="0.4"
          stroke-width="1.2"
        ></rect>

        <!-- Highlighted dashed MAX line -->
        <line
          x1="67"
          y1="95"
          x2="205"
          y2="95"
          stroke="#ea580c"
          stroke-width="2"
          stroke-dasharray="5 3"
        ></line>

        <!-- Highlighted MAX badge pill on right -->
        <rect x="210" y="86" width="40" height="18" rx="9" fill="#ea580c"></rect>
        <text
          x="230"
          y="98.5"
          text-anchor="middle"
          font-size="10"
          font-weight="700"
          fill="#ffffff"
          font-family="inherit"
        >MAX</text>

        <!-- Caption beneath tray -->
        <text
          x="136"
          y="133"
          text-anchor="middle"
          font-size="10.5"
          font-weight="600"
          fill="currentColor"
          fill-opacity="0.72"
          font-family="inherit"
        >Stainless-steel water tray</text>
      </svg>
    `}};customElements.get("kibble-deep-clean-card")||customElements.define("kibble-deep-clean-card",Tl);var hf=window.customCards??=[];hf.some(i=>i.type==="kibble-deep-clean-card")||hf.push({type:"kibble-deep-clean-card",name:"Kibble Boiling Water Deep Clean",description:"Guided 5-step boiling water deep clean wizard with live temperature, drain safety lock, and countdown dial for Founty.",preview:!0});var Ty=[{value:"continuous",label:"Flow",hint:Ri.continuous,icon:l`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,2.69L17.66,8.35C20.78,11.47 20.78,16.53 17.66,19.65C14.53,22.78 9.47,22.78 6.34,19.65C3.22,16.53 3.22,11.47 6.34,8.35L12,2.69Z"/></svg>`},{value:"smart",label:"Smart",hint:Ri.smart,icon:l`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19,9L20.25,6.25L23,5L20.25,3.75L19,1L17.75,3.75L15,5L17.75,6.25L19,9M11.5,9.5L9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.75,17.75L15,19L17.75,20.25L19,23L20.25,20.25L23,19L20.25,17.75L19,15Z"/></svg>`},{value:"intermittent",label:"Intermittent",hint:Ri.intermittent,icon:l`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/></svg>`},{value:"off",label:"Off",hint:Ri.off,icon:l`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14,19H18V5H14M6,19H10V5H6V19Z"/></svg>`}],El=class extends y{constructor(){super();this._imageCache=new fe;this._onHashChange=()=>{Yt(window.location.hash,this._config)==="detection-areas"&&(this._detectionAreasOpen=!0)};this._onHeroOverlayIdleChanged=e=>{this._heroControlsVisible=e.detail.visible};this._onMediaAspectChanged=e=>{let{width:t,height:n}=e.detail;t>0&&n>0&&this.style.setProperty("--kibble-hero-aspect",String(t/n))};this._onDrawerKeydown=e=>{if(e.key==="Escape"){e.stopPropagation(),this._closeSettings();return}if(e.key!=="Tab")return;let t=this.renderRoot.querySelector(".drawer");if(!t)return;let n=Array.from(t.querySelectorAll('button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(d=>d.offsetParent!==null);if(!n.length)return;let s=n[0],o=n[n.length-1],a=this.renderRoot.activeElement;e.shiftKey&&a===s?(e.preventDefault(),o.focus()):!e.shiftKey&&a===o&&(e.preventDefault(),s.focus())};this._settingsOpen=!1,this._settingsFocus="general",this._deepCleanOpen=!1,this._detectionAreasOpen=!1,this._heaterModuleOverride=null,this._busyLabel=null,this._heroControlsVisible=!0,this._resetCalibrationArmed=!1}static{this.properties={hass:{attribute:!1},_config:{state:!0},previewSnapshot:{attribute:!1},previewMeta:{attribute:!1},_settingsOpen:{state:!0},_settingsFocus:{state:!0},_deepCleanOpen:{state:!0},_detectionAreasOpen:{state:!0},_heaterModuleOverride:{state:!0},_busyLabel:{state:!0},_heroControlsVisible:{state:!0},_resetCalibrationArmed:{state:!0}}}connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this._onHashChange),window.addEventListener("location-changed",this._onHashChange),this._onHashChange()}_closeDetectionAreas(){this._detectionAreasOpen=!1,Yt(window.location.hash,this._config)==="detection-areas"&&history.replaceState(null,"",`${window.location.pathname}${window.location.search}`)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this._onHashChange),window.removeEventListener("location-changed",this._onHashChange),this._imageCache.dispose(),window.clearTimeout(this._resetCalibrationTimer)}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      --kibble-live: ${K(Qr)};
      --kibble-amber: ${K(Gr)};
      --kibble-amber-dark: ${K(Gt)};
      --kibble-hydro: #0284c7;
      --kibble-hydro-bright: #38bdf8;
      --kibble-hydro-ink: #ffffff;
      --kibble-rhythm: 14px;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      overflow: hidden;
      height: 100%;
      display: block;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .container {
      container-type: inline-size;
      height: 100%;
    }

    /* Matches kibble-card.ts: one continuous card surface (zero seam between video & panel) */
    .root {
      display: grid;
      gap: 0;
      grid-template-columns: 1fr;
      grid-template-areas: "hero" "panel";
    }

    .side {
      display: contents;
    }

    .hero {
      grid-area: hero;
      position: relative;
      overflow: hidden;
      aspect-ratio: var(--kibble-hero-aspect, 16 / 9);
      background: #141923;
      border-radius: var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0;
    }

    .hero-media {
      position: absolute;
      inset: 0;
    }

    .hero-media > * {
      display: block;
      width: 100%;
      height: 100%;
    }

    .hero-placeholder {
      width: 100%;
      height: 100%;
      background:
        radial-gradient(circle at 72% 28%, rgba(56, 189, 248, 0.16), transparent 54%),
        linear-gradient(150deg, #101722 0%, #172334 100%);
    }

    /* Exact kibble-card.ts hero overlays */
    .hero-status {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: calc(100% - 64px);
      width: fit-content;
      padding: 5px 10px 5px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.48);
      color: #fff;
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--kibble-live);
      flex: 0 0 auto;
    }

    .live-dot[hidden] {
      display: none;
    }

    .hero-status-text {
      font-size: 13px;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .hero-review {
      position: absolute;
      top: 44px;
      left: 8px;
      font-size: 13px;
    }

    .gear-button {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.42);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      cursor: pointer;
    }

    @media (prefers-reduced-motion: no-preference) {
      .gear-button {
        transition: opacity 200ms ease, background 150ms ease;
      }
    }

    .gear-button:hover {
      background: rgba(0, 0, 0, 0.62);
    }

    .gear-button:focus-visible {
      outline: 2px solid var(--kibble-hydro-bright);
      outline-offset: 2px;
    }

    .gear-button.idle-hidden {
      opacity: 0;
      pointer-events: none;
    }

    .name-chip {
      position: absolute;
      left: 12px;
      bottom: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.48);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
    }

    .lock-dot {
      color: var(--kibble-amber);
      font-size: 12px;
      font-weight: 600;
    }

    /* Matches kibble-card.ts .panel: calm content column sitting directly on card surface */
    .panel {
      grid-area: panel;
      display: flex;
      flex-direction: column;
      min-height: 0;
      gap: var(--kibble-rhythm);
      width: 100%;
      max-width: 360px;
      margin: 0 auto;
      padding: var(--kibble-rhythm) 16px calc(var(--kibble-rhythm) + 2px);
    }

    .fountain-art {
      flex: 1 1 auto;
      min-height: 0;
    }

    .attention {
      padding: 9px 12px;
      border-radius: 10px;
      font-size: 13px;
      line-height: 1.35;
      font-weight: 500;
    }

    .attention[data-tone="warn"] {
      background: color-mix(in srgb, var(--kibble-amber-dark) 14%, transparent);
      color: var(--primary-text-color);
      border: 1px solid color-mix(in srgb, var(--kibble-amber-dark) 36%, transparent);
    }

    .attention[data-tone="alert"] {
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--primary-text-color);
      border: 1px solid color-mix(in srgb, var(--error-color, #db4437) 36%, transparent);
    }

    /* Twin-height controls deck: vertical Water flow selector + portrait Flush tray button */
    .controls {
      flex: none;
      display: flex;
      flex-direction: column;
      gap: var(--kibble-rhythm);
      width: 100%;
      min-width: 0;
    }

    .controls-deck {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      gap: 10px;
      min-width: 0;
      align-items: stretch;
    }

    .flow-vertical {
      display: grid;
      grid-template-rows: repeat(4, minmax(46px, 1fr));
      gap: 3px;
      padding: 5px;
      border-radius: 14px;
      min-width: 0;
      background: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    .flow-opt {
      appearance: none;
      display: flex;
      align-items: center;
      gap: 9px;
      min-height: 46px;
      min-width: 0;
      padding: 0 10px;
      border: none;
      border-radius: 10px;
      background: transparent;
      color: var(--secondary-text-color);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease, color 150ms ease;
    }

    .flow-opt > svg {
      opacity: 0.72;
      flex: 0 0 auto;
    }

    .flow-opt-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    @media (max-width: 380px) {
      .flow-opt {
        padding: 0 8px;
        gap: 0;
      }

      .flow-opt > svg {
        display: none;
      }
    }

    .flow-opt-label {
      font-size: 13.5px;
      font-weight: 600;
      line-height: 1.15;
      white-space: nowrap;
    }

    .flow-opt-hint {
      font-size: 11.5px;
      font-weight: 500;
      line-height: 1.2;
      opacity: 0.72;
      overflow-wrap: anywhere;
    }

    .flow-opt[aria-pressed="true"] {
      background: var(--kibble-hydro);
      color: var(--kibble-hydro-ink);
      box-shadow: 0 1px 4px rgba(2, 132, 199, 0.28);
    }

    .flow-opt[aria-pressed="true"] > svg,
    .flow-opt[aria-pressed="true"] .flow-opt-hint {
      opacity: 0.94;
    }

    .flow-opt:hover:not([aria-pressed="true"]):not(:disabled) {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6.5%, transparent);
    }

    .flow-opt:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: -2px;
    }

    .flow-opt:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* 560–1099px tablet tier (matches kibble-card.ts): video full width above side-by-side art + controls */
    @container (min-width: 560px) {
      .panel {
        flex-direction: row;
        align-items: center;
        max-width: 680px;
        gap: 18px;
      }
      .fountain-art {
        flex: 0 1 250px;
        max-width: 250px;
      }
      .controls {
        flex: 1 1 0%;
        width: auto;
        min-width: 0;
      }
    }

    /* >= 1100px wide desktop tier (matches kibble-card.ts): 63% video left, 37% panel right */
    @container (min-width: 1100px) {
      .root {
        grid-template-columns: 63% 1fr;
        grid-template-areas: "hero side";
        align-items: stretch;
      }
      .hero {
        grid-area: hero;
        border-radius: var(--ha-card-border-radius, 12px) 0 0 var(--ha-card-border-radius, 12px);
      }
      .side {
        grid-area: side;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-width: 0;
      }
      .panel {
        flex-direction: column;
        align-items: stretch;
        max-width: none;
        gap: var(--kibble-rhythm);
      }
      .fountain-art {
        flex: 1 1 auto;
        max-width: none;
      }
      .controls {
        flex: none;
        width: 100%;
      }
    }

    /* Kibble right-side settings drawer — exact visual match with kibble-settings-dialog.ts */
    .drawer-host {
      position: fixed;
      inset: 0;
      z-index: 100;
    }

    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
    }

    .drawer {
      --_safe-top: max(env(safe-area-inset-top, 0px), var(--kibble-sim-safe-top, 0px));
      --_safe-right: max(env(safe-area-inset-right, 0px), var(--kibble-sim-safe-right, 0px));
      --_safe-bottom: max(env(safe-area-inset-bottom, 0px), var(--kibble-sim-safe-bottom, 0px));
      --_safe-left: max(env(safe-area-inset-left, 0px), var(--kibble-sim-safe-left, 0px));
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: min(420px, 100%);
      max-height: 100dvh;
      background: var(--ha-card-background, var(--card-background-color, #171e29));
      color: var(--primary-text-color);
      box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.35));
      display: flex;
      flex-direction: column;
      overflow: hidden;
      overscroll-behavior: contain;
    }

    /* Phones: a true full-width sheet, no sliver of the dashboard behind it. */
    @media (max-width: 600px) {
      .drawer {
        left: 0;
        width: 100%;
      }
    }

    .drawer header {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 56px;
      padding: calc(var(--_safe-top) + 4px) max(8px, var(--_safe-right)) 4px max(16px, var(--_safe-left));
      border-bottom: 1px solid var(--divider-color);
      background: inherit;
      z-index: 2;
    }

    .drawer h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
    }

    .drawer-close {
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      min-width: 48px;
      min-height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      border-radius: 50%;
    }

    .drawer-close:focus-visible,
    .drawer summary:focus-visible,
    .drawer .toggle-row:focus-visible,
    .drawer .outline-btn:focus-visible,
    .drawer .step-btn:focus-visible,
    .drawer .mini-seg-btn:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .drawer-body {
      flex: 1 1 auto;
      min-height: 0;
      min-width: 0;
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 4px max(16px, var(--_safe-right)) calc(24px + var(--_safe-bottom)) max(16px, var(--_safe-left));
      display: flex;
      flex-direction: column;
    }

    .drawer-body > .attention {
      margin: 12px 0 4px;
    }

    .drawer .sec {
      border-bottom: 1px solid var(--divider-color);
      min-width: 0;
    }

    .drawer .sec > summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 52px;
      cursor: pointer;
    }

    .drawer .sec > summary::-webkit-details-marker {
      display: none;
    }

    .drawer .sec > summary::after {
      content: "";
      flex: 0 0 auto;
      width: 8px;
      height: 8px;
      margin-right: 6px;
      border-right: 2px solid var(--secondary-text-color);
      border-bottom: 2px solid var(--secondary-text-color);
      transform: rotate(45deg);
      transition: transform 150ms ease;
    }

    .drawer .sec[open] > summary::after {
      transform: rotate(-135deg);
    }

    .sec-body {
      padding: 0 0 16px;
      min-width: 0;
    }

    .care-group {
      padding: 6px 0;
      min-width: 0;
    }

    .care-group + .care-group {
      border-top: 1px solid color-mix(in srgb, var(--divider-color) 70%, transparent);
    }

    .drawer h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .drawer .hint {
      margin: 0 0 10px;
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }

    .field-label {
      margin: 8px 0 0;
      font-size: 13px;
      color: var(--secondary-text-color);
    }

    .toggle-row {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: none;
      color: var(--primary-text-color);
      font: inherit;
      padding: 10px 0;
      min-height: 48px;
      cursor: pointer;
    }

    .toggle-row:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .toggle-copy {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      text-align: left;
    }

    .toggle-label {
      font-size: 14.5px;
    }

    .toggle-sub {
      font-size: 12.5px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }

    .toggle-pill {
      width: 42px;
      height: 24px;
      border-radius: 12px;
      background: var(--divider-color);
      position: relative;
      transition: background-color 0.15s ease;
      flex: 0 0 auto;
    }

    .toggle-pill.on {
      background: var(--kibble-hydro);
    }

    .toggle-knob {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--ha-card-background, white);
      transition: transform 0.15s ease;
    }

    .toggle-pill.on .toggle-knob {
      transform: translateX(18px);
    }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(104px, 100%), 1fr));
      gap: 8px;
      margin-top: 10px;
    }

    .action-grid:empty {
      display: none;
    }

    .outline-btn {
      width: 100%;
      min-height: 48px;
      padding: 6px 8px;
      line-height: 1.2;
      border-radius: 8px;
      border: 2px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease;
    }

    .outline-btn:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .outline-btn.quiet {
      border-width: 1px;
      color: var(--secondary-text-color);
      font-weight: 500;
    }

    .outline-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    .primary-btn {
      width: 100%;
      min-height: 46px;
      border-radius: 8px;
      border: none;
      background: var(--kibble-hydro);
      color: var(--kibble-hydro-ink);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 150ms ease;
    }

    .primary-btn:hover:not(:disabled) {
      opacity: 0.92;
    }

    .primary-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    .deep-clean-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      min-height: 54px;
      border-radius: 10px;
      border: 1.5px solid var(--divider-color);
      background: color-mix(in srgb, var(--primary-text-color) 3.5%, transparent);
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease;
    }

    .deep-clean-row[data-active="true"] {
      background: color-mix(in srgb, var(--kibble-amber-dark) 13%, transparent);
      border-color: color-mix(in srgb, var(--kibble-amber-dark) 38%, transparent);
    }

    .deep-clean-row:hover {
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }

    .deep-clean-row[data-active="true"]:hover {
      background: color-mix(in srgb, var(--kibble-amber-dark) 18%, transparent);
    }

    .deep-clean-row:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .deep-clean-row-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .deep-clean-row-title {
      font-size: 14.5px;
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .deep-clean-row-sub {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }

    .deep-clean-row-chevron {
      flex: 0 0 auto;
      font-size: 20px;
      color: var(--secondary-text-color);
      display: flex;
      align-items: center;
    }

    .wizard-host {
      position: fixed;
      inset: 0;
      z-index: 110;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .wizard-sheet {
      position: relative;
      z-index: 1;
      width: min(460px, 100%);
      max-width: 100%;
      max-height: calc(100dvh - 32px);
      background: var(--ha-card-background, var(--card-background-color, #171e29));
      color: var(--primary-text-color);
      border-radius: var(--ha-card-border-radius, 16px);
      box-shadow: var(--ha-card-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.38));
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .wizard-sheet header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color);
      position: sticky;
      top: 0;
      background: inherit;
      z-index: 2;
    }

    .wizard-sheet h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 600;
    }

    .wizard-body {
      padding: 12px 16px 20px;
      overflow-y: auto;
      overflow-x: hidden;
      flex: 1 1 auto;
      min-width: 0;
    }

    @media (max-width: 680px) {
      .wizard-host {
        padding: 0;
      }
      .wizard-sheet {
        width: 100%;
        max-width: 100%;
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0;
      }
      .wizard-sheet header {
        padding-top: calc(12px + env(safe-area-inset-top, 0px));
      }
      .wizard-body {
        padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      }
    }

    .mini-seg {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      margin: 6px 0 10px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }

    .mini-seg-btn {
      appearance: none;
      min-height: 44px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--secondary-text-color);
      font: 600 13px/1 inherit;
      cursor: pointer;
    }

    .mini-seg-btn[aria-pressed="true"] {
      background: var(--kibble-hydro);
      color: #fff;
    }

    .mini-seg-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .stepper-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px 12px;
      min-height: 52px;
      padding: 4px 0;
    }

    .effect-select {
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 7%, var(--card-background-color, transparent));
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 16%, transparent);
      border-radius: 10px;
      padding: 6px 10px;
      cursor: pointer;
    }

    .stepper-label {
      flex: 1 1 130px;
      min-width: 0;
      font-size: 14.5px;
      color: var(--primary-text-color);
    }

    .stepper-ctrl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .step-btn {
      appearance: none;
      width: 44px;
      height: 44px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
      color: var(--primary-text-color);
      font: 600 16px/1 inherit;
      cursor: pointer;
    }

    .step-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .step-val {
      min-width: 64px;
      max-width: 96px;
      text-align: center;
      font-size: 13.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .stat-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .stat-row {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 2px 12px;
      font-size: 14px;
      min-width: 0;
    }

    .stat-v {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      min-width: 0;
      margin-left: auto;
      text-align: right;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .stat-sub {
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }

    .outline-btn[data-armed="true"] {
      border-color: var(--error-color, #db4437);
      color: var(--error-color, #db4437);
    }

    .stat-k {
      flex: 0 0 auto;
      color: var(--secondary-text-color);
    }

    .time-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr));
      gap: 8px;
      padding: 2px 0 8px;
    }

    .time-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
      min-width: 0;
    }

    .time-field input {
      font: inherit;
      font-size: 15px;
      min-height: 44px;
      min-width: 0;
      width: 100%;
      color: var(--primary-text-color);
      color-scheme: inherit;
      background: color-mix(in srgb, var(--primary-text-color) 7%, var(--card-background-color, transparent));
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 16%, transparent);
      border-radius: 10px;
      padding: 6px 10px;
    }

    .time-field input:disabled {
      opacity: 0.45;
    }

    .effect-select {
      min-height: 44px;
      max-width: 100%;
    }

    .step-val[data-empty="true"] {
      font-size: 12.5px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .alert-banner {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .alert-lines {
      flex: 1 1 auto;
      min-width: 0;
    }

    .alert-lines p {
      margin: 0;
    }

    .alert-lines p + p {
      margin-top: 4px;
    }

    .alert-clear {
      flex: 0 0 auto;
      min-width: 64px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1.5px solid color-mix(in srgb, var(--error-color, #db4437) 60%, transparent);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .alert-clear:focus-visible {
      outline: 2px solid var(--kibble-hydro);
      outline-offset: 2px;
    }

    .device-link {
      margin-top: 14px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: none;
      border: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      padding: 8px 0;
      min-height: 44px;
      align-self: flex-start;
    }
  `}setConfig(e){this._config={...e}}getCardSize(){return 6}_resolved(){let e=this._config?.device_id;return!e||!this.hass?.entities?null:Lr(this.hass.entities,e)}_entryId(){let e=this._config?.device_id;if(!(!e||!this.hass?.devices))return Ye(this.hass.devices,e)}_entities(){let e=this._resolved(),t=this._config?.entities;return{camera:this._config?.camera_entity??e?.camera,clean_level:t?.clean_level??e?.cleanLevel,clean_percent:t?.clean_percent,waste_level:t?.waste_level??e?.wasteLevel,waste_percent:t?.waste_percent,flow_mode:t?.flow_mode??e?.flowMode,activity:t?.activity??e?.activity,drinking:e?.drinking,water_temp:t?.water_temp??e?.waterTemp,heater_switch:t?.heater_switch??e?.heaterSwitch,heating_binary:t?.heating_binary??e?.heatingBinary,child_lock:t?.child_lock??e?.childLock,tray_installed:t?.tray_installed??e?.trayInstalled,clean_installed:t?.clean_installed??e?.cleanInstalled,waste_installed:t?.waste_installed??e?.wasteInstalled,cube_days:t?.cube_days??e?.cubeDays,flush_button:t?.flush_button??e?.flushButton,turbo_flush_button:e?.turboFlushButton,drain_button:t?.drain_button??e?.drainButton,refill_button:t?.refill_button??e?.refillButton,reset_cube_button:t?.reset_cube_button??e?.resetCubeButton,reset_lift_button:e?.resetLiftButton,reset_pump_button:e?.resetPumpButton,reset_water_calibration_button:e?.resetWaterCalibrationButton,clean_tank_refilled_button:e?.cleanTankRefilledButton,auto_flush:e?.autoFlush,auto_refill:e?.autoRefill,flush_intensity:e?.flushIntensity,flush_interval:e?.flushInterval,water_change_cycle:e?.waterChangeCycle,clean_tank_light:e?.cleanTankLight,waste_tank_light:e?.wasteTankLight,deep_clean_start:e?.deepCleanStart,deep_clean_confirm:e?.deepCleanConfirm,deep_clean_stop:e?.deepCleanStop,do_not_disturb:e?.doNotDisturb,drink_detection:e?.drinkDetection,status_leds:e?.statusLeds,beeps:e?.beeps,auto_water_change:e?.autoWaterChange,quiet_from:e?.quietFrom,quiet_until:e?.quietUntil,flow_on:e?.flowOnMinutes,flow_off:e?.flowOffMinutes,next_flush:e?.nextFlush,last_refill:e?.lastRefill,problem:e?.problem,clear_alerts_button:e?.clearAlertsButton,firmware:e?.firmware,microphone:e?.microphone,cloud_switch:e?.cloudSwitch,target_temp:e?.targetTemp,night_vision:t?.night_vision??e?.nightVision,time_display:e?.timeDisplay,soc_temp:t?.soc_temp??e?.socTemp,dc_voltage:e?.dcVoltage,last_seen_pet:e?.lastSeenPet}}_stateOf(e){if(!e||!this.hass)return;let t=this.hass.states[e]?.state;if(!(t==="unavailable"||t==="unknown"))return t}_numOf(e){let t=this._stateOf(e);if(t===void 0)return null;let n=Number(t);return Number.isFinite(n)?n:null}_tempCOf(e){let t=this._numOf(e);return t===null||!e||!this.hass?t:String(this.hass.states[e]?.attributes?.unit_of_measurement??"").includes("F")?(t-32)*5/9:t}_boolOf(e){let t=this._stateOf(e);return t===void 0?null:t==="on"||t==="true"}_attrNumOf(e,t){if(!e||!this.hass)return null;let n=this.hass.states[e]?.attributes?.[t];if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"){let s=Number(n);return Number.isFinite(s)?s:null}return null}_snapshot(){if(this.previewSnapshot)return this.previewSnapshot;let e=this._entities(),t=(this._stateOf(e.activity)??"idle").toLowerCase(),s=["idle","circulating","refilling","draining","flushing","drinking","offline"].includes(t)?t:"idle";e.activity&&this.hass?.states[e.activity]?.state==="unavailable"&&(s="offline"),s==="idle"&&this._boolOf(e.drinking)===!0&&(s="drinking");let o=ld(this._stateOf(e.flow_mode)),a=this._boolOf(e.heater_switch)===!0,d=this._numOf(e.clean_percent)??this._attrNumOf(e.clean_level,"percent"),u=this._numOf(e.waste_percent)??this._attrNumOf(e.waste_level,"percent"),h=s==="drinking"?this._stateOf(e.last_seen_pet)??null:null,p=e.activity&&this.hass?this.hass.states[e.activity]?.attributes:void 0,f=qt(p?.deep_clean_stage),m=this._attrNumOf(e.activity,"deep_clean_remaining_s"),b=e.clean_level&&this.hass?this.hass.states[e.clean_level]?.attributes:void 0,v=e.waste_level&&this.hass?this.hass.states[e.waste_level]?.attributes:void 0,g=k=>typeof k?.tracking=="boolean"?k.tracking:null;return{online:s!=="offline",cleanLevel:Mr(this._stateOf(e.clean_level)),cleanPercent:d,wasteLevel:Rr(this._stateOf(e.waste_level)),wastePercent:u,trayInstalled:this._boolOf(e.tray_installed),cleanTankInstalled:this._boolOf(e.clean_installed),wasteTankInstalled:this._boolOf(e.waste_installed),flowMode:o,activity:s,waterTempC:this._tempCOf(e.water_temp),heaterInstalled:!!e.heater_switch,heaterEnabled:a,heatingNow:this._boolOf(e.heating_binary)===!0||a,childLock:this._boolOf(e.child_lock)===!0,cubeDaysLeft:this._numOf(e.cube_days),drinkingNowCat:h,lastDrinkSummary:null,deepCleanStage:f,deepCleanRemainingS:m,cleanLiters:this._attrNumOf(e.clean_level,"estimated_liters"),wasteLiters:this._attrNumOf(e.waste_level,"estimated_liters"),wasteCapacityLiters:this._attrNumOf(e.waste_level,"capacity_liters"),cleanTracking:g(b),wasteTracking:g(v),waterCalibration:fd(b)}}_callService(e,t,n){this.dispatchEvent(new CustomEvent("fountain-action",{detail:{domain:e,service:t,data:n},bubbles:!0,composed:!0})),this.hass&&this.hass.callService(e,t,n)}_setFlowMode(e){let t=this._entities().flow_mode;this._callService("select","select_option",{entity_id:t??"select.founty_water_flow",option:e})}_toggleHeater(e){let t=this._entities().heater_switch;this._callService("switch",e.heaterEnabled?"turn_off":"turn_on",{entity_id:t??"switch.founty_water_heater"})}_toggleChildLock(e){let t=this._entities().child_lock;this._callService("switch",e.childLock?"turn_off":"turn_on",{entity_id:t??"switch.founty_child_lock"})}_setTankLightMode(e,t,n){let s=e??t;n==="Off"?this.hass?.callService("light","turn_off",{entity_id:s}):this.hass?.callService("light","turn_on",{entity_id:s,effect:n})}_tankLightMode(e){if(!e||!this.hass)return"Auto";let t=this.hass.states[e];if(!t||t.state==="off")return"Off";let n=t.attributes?.effect;return typeof n=="string"&&n.trim()?n:"Solid"}_tankLightEffects(e){let t=e?this.hass?.states[e]?.attributes?.effect_list:void 0;return["Off",...Array.isArray(t)&&t.length>0?t.map(String):["Auto","Solid","Slow blink","Blink","Fast blink","Flash"]]}_toggleSwitch(e,t,n){this._callService("switch",n?"turn_off":"turn_on",{entity_id:e??t})}_selectOption(e,t,n){this._callService("select","select_option",{entity_id:e??t,option:n})}_pressButton(e,t){this._callService("button","press",{entity_id:e??t})}_setNumber(e,t,n){this._callService("number","set_value",{entity_id:e??t,value:n})}_heaterModuleActive(e){return this._heaterModuleOverride!==null?this._heaterModuleOverride:this._config?.heater_module!==void 0?!!this._config.heater_module:e.heaterInstalled}_toggleHeaterModule(e){this._heaterModuleOverride=!e,this.dispatchEvent(new CustomEvent("fountain-heater-module-changed",{detail:{enabled:this._heaterModuleOverride},bubbles:!0,composed:!0}))}_resetWaterCalibration(){if(!this._resetCalibrationArmed){this._resetCalibrationArmed=!0,window.clearTimeout(this._resetCalibrationTimer),this._resetCalibrationTimer=window.setTimeout(()=>{this._resetCalibrationArmed=!1},4e3);return}window.clearTimeout(this._resetCalibrationTimer),this._resetCalibrationArmed=!1,this._pressButton(this._entities().reset_water_calibration_button,"button.founty_reset_water_level_calibration")}_onFlushConfirmed(){this._busyLabel="Flushing\u2026",this._pressButton(this._entities().flush_button,"button.founty_flush_tray"),window.setTimeout(()=>{this._busyLabel=null},1800)}_openSettings(e="general"){let t=vc(this._config);if(t){window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}this._settingsFocus=e,this._settingsOpen=!0}_closeSettings(){this._settingsOpen=!1}_openDeepCleanWizard(){if(this._settingsOpen=!1,this._config?.deep_clean_hash){let e=this._config.deep_clean_hash.startsWith("#")?this._config.deep_clean_hash:`#${this._config.deep_clean_hash}`;window.history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}this._deepCleanOpen=!0}_closeDeepCleanWizard(){this._deepCleanOpen=!1}_openDevicePage(){let e=this._config?.device_id;e&&(window.history.pushState(null,"",`/config/devices/device/${e}`),window.dispatchEvent(new CustomEvent("location-changed")),this._settingsOpen=!1)}_resolveTitle(){if(this._config?.name?.trim())return this._config.name.trim();let e=this._config?.device_id,t=this.hass?.devices;if(e&&t?.[e]){let n=t[e].name_by_user||t[e].name;if(n?.trim())return n.trim()}return"Founty"}render(){let e=this._entities(),t=this._snapshot(),n=!!this.hass?.themes?.darkMode,s=this._resolveTitle(),o=gd(t),a=cd(t),d=pd(t),u=this._config?.temp_unit??"F",h=Dr(t.waterTempC,u),p=this._heaterModuleActive(t),f=Or(t.cleanLevel,t.cleanPercent,t.cleanTankInstalled),m=Fr(t.wasteLevel,t.wastePercent,t.wasteTankInstalled),b=this._entryId(),v=this._config?.scrypted_id??this._config?.scrypted_device_id,g=!!this._busyLabel||t.activity==="flushing"||t.activity==="draining"||t.activity==="refilling",k=t.activity==="flushing"?"Flushing":t.activity==="draining"?"Draining":t.activity==="refilling"?"Refilling":"Flush tray",I=!d.allowed&&!g?d.reason??"Unavailable":"Hold to flush";return l`
      <ha-card>
        <div class="container">
          <div class="root">
            <!-- Flush 16:9 Live Camera Hero (matches kibble-card.ts) -->
            <div class="hero">
              <div class="hero-media">
                ${this.hass&&(e.camera||v)?l`
                      <kibble-live-hero
                        .hass=${this.hass}
                        .cache=${this._imageCache}
                        .cameraEntity=${e.camera}
                        .scryptedId=${v}
                        .entryId=${b}
                        .externalPin=${this._settingsOpen||this._deepCleanOpen}
                        @overlay-idle-changed=${this._onHeroOverlayIdleChanged}
                        @media-aspect-changed=${this._onMediaAspectChanged}
                      ></kibble-live-hero>
                    `:l`<div class="hero-placeholder"></div>`}
              </div>

              <div class="hero-status">
                <span class="live-dot" ?hidden=${!t.online}></span>
                <span class="hero-status-text">${o}</span>
              </div>

              ${this.hass&&b?l`
                    <div class="hero-review">
                      <kibble-review-entry
                        variant="chip"
                        deviceMode="fountain"
                        .hass=${this.hass}
                        .entryId=${b}
                        .cache=${this._imageCache}
                      ></kibble-review-entry>
                    </div>
                  `:c}

              <button
                type="button"
                class="gear-button ${this._heroControlsVisible?"":"idle-hidden"}"
                aria-label="Settings"
                @click=${()=>this._openSettings("general")}
              >
                ${_("cog")}
              </button>

              <div class="name-chip">
                <span>${s}</span>
                ${t.childLock?l`<span class="lock-dot">· Locked</span>`:c}
              </div>
            </div>

            <!-- Calm Side/Bottom Hardware & Controls Panel (matches kibble-card.ts) -->
            <div class="side">
              <div class="panel">
                <kibble-fountain-art
                  class="fountain-art"
                  .darkMode=${n}
                  .online=${t.online}
                  .cleanLevel=${t.cleanLevel}
                  .cleanPercent=${t.cleanPercent}
                  .cleanInstalled=${t.cleanTankInstalled}
                  .wasteLevel=${t.wasteLevel}
                  .wastePercent=${t.wastePercent}
                  .wasteInstalled=${t.wasteTankInstalled}
                  .trayInstalled=${t.trayInstalled}
                  .activity=${t.activity}
                  .heatingNow=${p&&t.heatingNow}
                  .childLock=${t.childLock}
                  .nightVision=${this.previewMeta?.nightVision==="night"}
                  .waterTempText=${h}
                  .hasHeater=${p}
                  .heaterEnabled=${t.heaterEnabled}
                  @tank-detail-requested=${T=>this._openSettings(T.detail.tank)}
                  @heater-toggle-requested=${()=>this._toggleHeater(t)}
                ></kibble-fountain-art>

                <div class="controls">
                  ${this._renderAlertBanner(e)}
                  ${a?l`<div class="attention" data-tone=${a.tone} role="status">${a.message}</div>`:c}

                  <div class="controls-deck">
                    <div class="flow-vertical" role="group" aria-label="Water flow mode">
                      ${Ty.map(T=>l`
                          <button
                            type="button"
                            class="flow-opt"
                            aria-pressed=${String(t.flowMode===T.value)}
                            ?disabled=${!t.online}
                            @click=${()=>this._setFlowMode(T.value)}
                          >
                            ${T.icon}
                            <span class="flow-opt-text">
                              <span class="flow-opt-label">${T.label}</span>
                              <span class="flow-opt-hint">${T.hint}</span>
                            </span>
                          </button>
                        `)}
                    </div>

                    <kibble-flush-button
                      .label=${k}
                      .sublabel=${I}
                      .disabled=${!d.allowed}
                      .pending=${g}
                      @flush-confirmed=${this._onFlushConfirmed}
                    ></kibble-flush-button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>

      ${this._settingsOpen?this._renderSettingsDrawer(t,f,m,h,p,e.camera,b):c}

      ${this._deepCleanOpen?this._renderDeepCleanModal():c}

      ${this.hass&&e.camera&&b?l`
            <kibble-detection-areas-dialog
              .hass=${this.hass}
              .cameraEntity=${e.camera}
              .entryId=${b}
              ?open=${this._detectionAreasOpen}
              @close-requested=${()=>this._closeDetectionAreas()}
            ></kibble-detection-areas-dialog>
          `:c}
    `}_previewMode(){return!!this.previewSnapshot&&!this._config?.device_id}_has(e){return this._previewMode()||!!e}_timeFormat(){let e=this.hass;return vd(e?.locale,e?.config?.time_zone)}_attrOf(e,t){if(!(!e||!this.hass))return this.hass.states[e]?.attributes?.[t]}_timeOf(e){return Us(this._stateOf(e))}_alerts(e){if(this._boolOf(e.problem)!==!0)return[];let t=Ut(this._attrOf(e.problem,"alerts"));return _d(t.length?t:["unknown"])}_renderAlertBanner(e){let t=this._alerts(e);return t.length?l`
      <div class="attention alert-banner" data-tone="alert" role="alert">
        <div class="alert-lines">${t.map(n=>l`<p>${n}</p>`)}</div>
        ${e.clear_alerts_button?l`<button
              type="button"
              class="alert-clear"
              @click=${()=>this._pressButton(e.clear_alerts_button,"button.founty_clear_alerts")}
            >
              Clear
            </button>`:c}
      </div>
    `:c}_toggleRow(e,t,n,s,o={}){if(!this._has(n))return c;let a=this._boolOf(n),d=!!n&&a===null,u=a??o.defaultOn??!1,h=d?"Not available right now":o.sub;return l`
      <button
        type="button"
        class="toggle-row"
        role="switch"
        aria-checked=${String(u)}
        ?disabled=${!e.online||d}
        @click=${()=>this._toggleSwitch(n,s,u)}
      >
        <span class="toggle-copy">
          <span class="toggle-label">${t}</span>
          ${h?l`<span class="toggle-sub">${h}</span>`:c}
        </span>
        <span class="toggle-pill ${u?"on":""}"><span class="toggle-knob"></span></span>
      </button>
    `}_stepperRow(e,t,n,s,o){if(!this._has(n))return c;let a=this._numOf(n),u=a??(!!n&&a===null?null:o.defaultValue),h=!e.online||u===null;return l`
      <div class="stepper-row">
        <span class="stepper-label">${t}</span>
        <div class="stepper-ctrl">
          <button
            type="button"
            class="step-btn"
            aria-label=${`Decrease ${t.toLowerCase()}`}
            ?disabled=${h||(u??0)<=o.min}
            @click=${()=>this._setNumber(n,s,Math.max(o.min,(u??o.min)-1))}
          >
            −
          </button>
          <span class="step-val" data-empty=${String(u===null)}>
            ${u===null?"Unavailable":`${Math.round(u)} ${o.unit}`}
          </span>
          <button
            type="button"
            class="step-btn"
            aria-label=${`Increase ${t.toLowerCase()}`}
            ?disabled=${h||(u??0)>=o.max}
            @click=${()=>this._setNumber(n,s,Math.min(o.max,(u??o.max)+1))}
          >
            +
          </button>
        </div>
      </div>
    `}_onQuietTime(e,t,n){let s=n.target.value;if(Cd(s)===null)return;let o=e==="from"?t.quiet_from:t.quiet_until;o&&this._callService("time","set_value",{entity_id:o,time:`${s}:00`})}_renderQuietHours(e,t,n){let s=this._has(t.quiet_from)&&this._has(t.quiet_until);if(!this._has(t.do_not_disturb)&&!s)return c;let o=Ws(this._stateOf(t.quiet_from)),a=Ws(this._stateOf(t.quiet_until)),d=o!==null&&a!==null,u=d?{from:o,till:a}:this._previewMode()&&!s?{from:1320,till:420}:null,h=u?$d(u.from,u.till,n):null;return l`
      <div class="care-group">
        ${this._toggleRow(e,"Quiet hours",t.do_not_disturb,"switch.founty_quiet_hours",{sub:h?`No beeps, flushes or water changes \xB7 ${h}`:"No beeps, flushes or water changes"})}
        ${s?l`
              <div class="time-row">
                <label class="time-field">
                  <span>From</span>
                  <input
                    type="time"
                    .value=${Vs(o)??""}
                    ?disabled=${!e.online||o===null}
                    @change=${p=>this._onQuietTime("from",t,p)}
                  />
                </label>
                <label class="time-field">
                  <span>Until</span>
                  <input
                    type="time"
                    .value=${Vs(a)??""}
                    ?disabled=${!e.online||a===null}
                    @change=${p=>this._onQuietTime("till",t,p)}
                  />
                </label>
              </div>
              ${d?c:l`<p class="hint">Quiet hours times are not available right now.</p>`}
            `:c}
      </div>
    `}_renderAutomaticCare(e,t){let n=new Date,s=this._timeFormat(),o=this._previewMode(),a=this._boolOf(t.auto_refill)??o,d=this._boolOf(t.auto_flush)??o,u=wd({enabled:a,lastRefill:this._timeOf(t.last_refill),waiting:this._stringAttr(t.last_refill,"waiting_for"),pausedUntil:Us(this._attrOf(t.last_refill,"paused_until")),now:n,fmt:s}),h=kd({enabled:d,nextFlush:this._timeOf(t.next_flush),waiting:this._stringAttr(t.next_flush,"waiting_for"),now:n,fmt:s}),p=(this._stateOf(t.flush_intensity)??(o?"standard":"")).toLowerCase(),f=this._numOf(t.water_change_cycle);return l`
      <div class="care-group">
        ${this._toggleRow(e,"Auto refill",t.auto_refill,"switch.founty_auto_refill",{sub:u})}
      </div>
      <div class="care-group">
        ${this._toggleRow(e,"Auto flush",t.auto_flush,"switch.founty_auto_flush",{sub:h})}
        ${this._stepperRow(e,"Flush every",t.flush_interval,"number.founty_flush_interval",{min:1,max:72,unit:"h",defaultValue:24})}
        ${this._has(t.flush_intensity)?l`
              <p class="field-label">Flush strength</p>
              <div class="mini-seg" role="group" aria-label="Flush strength">
                ${["gentle","standard","turbo"].map(m=>l`
                    <button
                      type="button"
                      class="mini-seg-btn"
                      aria-pressed=${String(p===m)}
                      ?disabled=${!e.online||!!t.flush_intensity&&!this._stateOf(t.flush_intensity)}
                      @click=${()=>this._selectOption(t.flush_intensity,"select.founty_flush_intensity",m)}
                    >
                      ${m==="gentle"?"Gentle":m==="standard"?"Standard":"Turbo"}
                    </button>
                  `)}
              </div>
            `:c}
      </div>
      <div class="care-group">
        ${this._toggleRow(e,"Auto water change",t.auto_water_change,"switch.founty_auto_water_change",{sub:f!==null?`Replaces the tray water at least every ${Math.round(f)} days`:"Replaces the tray water on a schedule"})}
        ${this._stepperRow(e,"Change every",t.water_change_cycle,"number.founty_water_change_cycle",{min:1,max:14,unit:"d",defaultValue:3})}
      </div>
      ${this._renderQuietHours(e,t,s)}
      ${e.flowMode==="intermittent"?l`
            <div class="care-group">
              <p class="field-label">Intermittent flow rhythm</p>
              ${this._stepperRow(e,"Water flows for",t.flow_on,"number.founty_flow_on_time",{min:1,max:60,unit:"min",defaultValue:5})}
              ${this._stepperRow(e,"Then rests for",t.flow_off,"number.founty_flow_pause_time",{min:1,max:60,unit:"min",defaultValue:20})}
            </div>
          `:c}
      <div class="care-group">
        ${this._toggleRow(e,"Beeps",t.beeps,"switch.founty_beeps",{defaultOn:!0})}
      </div>
    `}_stringAttr(e,t){let n=this._attrOf(e,t);return typeof n=="string"&&n.trim()?n.trim().toLowerCase():null}updated(e){e.has("_settingsOpen")&&(this._settingsOpen?this.renderRoot.querySelector(".drawer .drawer-close")?.focus():e.get("_settingsOpen")===!0&&this.renderRoot.querySelector(".gear-button")?.focus())}_renderSettingsDrawer(e,t,n,s,o,a,d){let u=e.cubeDaysLeft!==null?`${Math.max(0,Math.round(e.cubeDaysLeft))} days remaining`:"Not tracked",h=this._settingsFocus==="clean"?t.detail:this._settingsFocus==="waste"?n.detail:null,p=this._entities(),f=this._config?.temp_unit??"F",m=Ks(this.previewMeta?.socTempC,this._tempCOf(p.soc_temp),this._attrNumOf(p.activity,"processor_temperature_c")),b=Sd(m,f),v=Ks(this._numOf(p.dc_voltage),this._attrNumOf(p.activity,"supply_voltage_v")),g=this._stateOf(p.firmware)??this._stringAttrRaw(p.activity,"firmware"),k=g?`${this.previewMeta?.stack??"KibbleOS"} ${g}`:this.previewMeta?.firmware?`${this.previewMeta?.stack??"KibbleOS"} ${this.previewMeta.firmware}`:null,I=this._previewMode(),T=this._tempCOf(p.target_temp)??26,M=e.deepCleanStage??"idle",N=M!=="idle",Q=Mi(M),w=dd(e.deepCleanRemainingS),E=e.wasteCapacityLiters??ud,O=t.installed===!1?null:qs("clean",e.cleanLiters,js,e.cleanTracking),B=n.installed===!1?null:qs("waste",e.wasteLiters,E,e.wasteTracking),F=e.waterCalibration??null,Pe=F?bd(F,e.wasteCapacityLiters):[],Z="Not available",U=(ue,Le,ki,Es,mr=!1)=>this._has(Le)?l`<button
            type="button"
            class="outline-btn ${mr?"quiet":""}"
            ?disabled=${Es}
            @click=${()=>this._pressButton(Le,ki)}
          >
            ${ue}
          </button>`:c,J=(ue,Le,ki)=>`${ue.stateWord} \xB7 ${Le?.text??hd(ue.fillFraction,ki,ue.installed,ue.tone)}`;return l`
      <div class="drawer-host" @keydown=${this._onDrawerKeydown}>
        <div class="backdrop" @click=${this._closeSettings}></div>
        <div class="drawer" role="dialog" aria-modal="true" aria-label="Fountain settings">
          <header>
            <h2>Settings</h2>
            <button type="button" class="drawer-close" aria-label="Close" @click=${this._closeSettings}>
              ${_("close")}
            </button>
          </header>

          <div class="drawer-body">
            ${h?l`<div class="attention" data-tone="warn">${h}</div>`:c}

            <details class="sec" open>
              <summary><h3>Water and tanks</h3></summary>
              <div class="sec-body">
                <div class="stat-list">
                  <div class="stat-row">
                    <span class="stat-k">Clean tank</span>
                    <span class="stat-v">
                      <span>${J(t,O,js)}</span>
                      ${O?.hint?l`<span class="stat-sub">${O.hint}</span>`:c}
                    </span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Waste tank</span>
                    <span class="stat-v">
                      <span>${J(n,B,E)}</span>
                      ${B?.hint?l`<span class="stat-sub">${B.hint}</span>`:c}
                    </span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Water temperature</span>
                    <span class="stat-v"><span>${s==="\u2014"?Z:s}</span></span>
                  </div>
                  <div class="stat-row">
                    <span class="stat-k">Stainless tray</span>
                    <span class="stat-v"><span>${e.trayInstalled===null?Z:e.trayInstalled?"Seated":"Lifted"}</span></span>
                  </div>
                </div>
                <div class="action-grid">
                  ${U("Turbo flush",p.turbo_flush_button,"button.founty_turbo_flush",!e.online||e.cleanLevel==="empty"||e.wasteLevel==="full"||N)}
                  ${U("Manual tray drain",p.drain_button,"button.founty_manual_tray_drain",!e.online||e.wasteLevel==="full"||Q)}
                  ${U("Refill tray",p.refill_button,"button.founty_refill_tray",!e.online||e.cleanLevel==="empty"||N)}
                </div>
              </div>
            </details>

            <details class="sec" open>
              <summary><h3>Automatic care</h3></summary>
              <div class="sec-body">${this._renderAutomaticCare(e,p)}</div>
            </details>

            ${F?l`
                  <details class="sec">
                    <summary><h3>Water level calibration</h3></summary>
                    <div class="sec-body">
                      <p class="hint">
                        ${md(F)}.${Pe.length?l`<br />${Pe.join(". ")}.`:c}
                      </p>
                      <div class="action-grid">
                        ${U("Clean tank refilled",p.clean_tank_refilled_button,"button.founty_clean_tank_refilled",!e.online)}
                        ${this._has(p.reset_water_calibration_button)?l`<button
                              type="button"
                              class="outline-btn quiet"
                              data-armed=${String(this._resetCalibrationArmed)}
                              ?disabled=${!e.online}
                              @click=${this._resetWaterCalibration}
                            >
                              ${this._resetCalibrationArmed?"Tap again to forget what it learned":"Reset calibration"}
                            </button>`:c}
                      </div>
                      <p class="hint">Tap "Clean tank refilled" after topping the tank up to the MAX line through the lid.</p>
                    </div>
                  </details>
                `:c}

            <details class="sec" open>
              <summary><h3>Deep clean</h3></summary>
              <div class="sec-body">
                <button
                  type="button"
                  class="deep-clean-row"
                  data-active=${String(N)}
                  @click=${this._openDeepCleanWizard}
                >
                  <span class="deep-clean-row-copy">
                    <span class="deep-clean-row-title">Boiling water deep clean</span>
                    <span class="deep-clean-row-sub">
                      ${N?w?`${Ir(M)} \u2014 ${w}`:Ir(M):"Guided 5-min sanitize with automatic cool-down"}
                    </span>
                  </span>
                  <span class="deep-clean-row-chevron" aria-hidden="true">${_("chevronRight")}</span>
                </button>
              </div>
            </details>

            <details class="sec">
              <summary><h3>Maintenance and safety</h3></summary>
              <div class="sec-body">
                <button
                  type="button"
                  class="toggle-row"
                  role="switch"
                  aria-checked=${String(o)}
                  @click=${()=>this._toggleHeaterModule(o)}
                >
                  <span class="toggle-copy"><span class="toggle-label">Heater module installed</span></span>
                  <span class="toggle-pill ${o?"on":""}"><span class="toggle-knob"></span></span>
                </button>
                ${o&&this._has(p.target_temp)?l`
                      <div class="stepper-row">
                        <span class="stepper-label">Target water temp</span>
                        <div class="stepper-ctrl">
                          <button type="button" class="step-btn" aria-label="Decrease target temperature"
                            ?disabled=${!e.online||T<=18}
                            @click=${()=>this._setNumber(p.target_temp,"number.founty_target_temperature",Math.max(18,T-1))}>−</button>
                          <span class="step-val">${Dr(T,f)}</span>
                          <button type="button" class="step-btn" aria-label="Increase target temperature"
                            ?disabled=${!e.online||T>=34}
                            @click=${()=>this._setNumber(p.target_temp,"number.founty_target_temperature",Math.min(34,T+1))}>+</button>
                        </div>
                      </div>
                    `:c}
                ${this._toggleRow(e,"Child lock",p.child_lock,"switch.founty_child_lock",{defaultOn:e.childLock})}
                <p class="hint">Fountain Cube C: ${u}</p>
                <div class="action-grid">
                  ${U("Reset Fountain Cube C",p.reset_cube_button,"button.founty_reset_fountain_cube_c",!e.online,!0)}
                  ${U("Reset FlowLift valve",p.reset_lift_button,"button.founty_reset_flowlift_valve",!e.online,!0)}
                  ${U("Reset circulation pump",p.reset_pump_button,"button.founty_reset_circulation_pump",!e.online,!0)}
                </div>
              </div>
            </details>

            <details class="sec">
              <summary><h3>Camera and lights</h3></summary>
              <div class="sec-body">
                ${a&&d?l`<button type="button" class="outline-btn" @click=${()=>{this._detectionAreasOpen=!0}}>Detection areas</button>`:c}
                ${this._toggleRow(e,"Night vision",p.night_vision,"switch.founty_night_vision",{defaultOn:this.previewMeta?.nightVision==="night"})}
                ${this._toggleRow(e,"Video timestamp",p.time_display,"switch.founty_video_timestamp_overlay")}
                ${this._renderTankLightRow(e,"Clean tank red light",p.clean_tank_light,"light.founty_clean_tank_red_light")}
                ${this._renderTankLightRow(e,"Waste tank red light",p.waste_tank_light,"light.founty_waste_tank_red_light")}
                ${this._toggleRow(e,"Status lights",p.status_leds,"switch.founty_status_led_schedule",{defaultOn:!0})}
                ${this._toggleRow(e,"Drinking detection",p.drink_detection,"switch.founty_drinking_detection",{defaultOn:!0})}
                ${this._toggleRow(e,"Microphone",p.microphone,"switch.founty_microphone",{defaultOn:!0})}
              </div>
            </details>

            <details class="sec">
              <summary><h3>Device</h3></summary>
              <div class="sec-body">
                ${this._toggleRow(e,"Petkit cloud",p.cloud_switch,"switch.founty_petkit_cloud")}
                <div class="stat-list">
                  ${k||I?l`<div class="stat-row"><span class="stat-k">Firmware</span><span class="stat-v"><span>${k??Z}</span></span></div>`:c}
                  ${b?l`<div class="stat-row"><span class="stat-k">Processor temperature</span><span class="stat-v"><span>${b}</span></span></div>`:c}
                  ${v!==null?l`<div class="stat-row"><span class="stat-k">Supply voltage</span><span class="stat-v"><span>${v.toFixed(2)} V</span></span></div>`:c}
                </div>
                ${this._config?.device_id?l`<button type="button" class="device-link" @click=${this._openDevicePage}>
                      Open device page ${_("openInNew")}
                    </button>`:c}
              </div>
            </details>
          </div>
        </div>
      </div>
    `}_stringAttrRaw(e,t){let n=this._attrOf(e,t);return typeof n=="string"&&n.trim()?n.trim():null}_renderTankLightRow(e,t,n,s){if(!this._has(n))return c;let o=this._tankLightMode(n);return l`
      <div class="stepper-row">
        <span class="stepper-label">${t}</span>
        <select
          class="effect-select"
          aria-label=${`${t} effect`}
          ?disabled=${!e.online}
          .value=${o}
          @change=${a=>this._setTankLightMode(n,s,a.target.value)}
        >
          ${this._tankLightEffects(n).map(a=>l`<option value=${a} ?selected=${a===o}>${a}</option>`)}
        </select>
      </div>
    `}_renderDeepCleanModal(){return l`
      <div class="wizard-host">
        <div class="backdrop" @click=${this._closeDeepCleanWizard}></div>
        <div class="wizard-sheet" role="dialog" aria-modal="true" aria-label="Boiling water deep clean">
          <header>
            <h2>Boiling water deep clean</h2>
            <button
              type="button"
              class="drawer-close"
              aria-label="Close"
              @click=${this._closeDeepCleanWizard}
            >
              ${_("close")}
            </button>
          </header>
          <div class="wizard-body">
            <kibble-deep-clean-card
              .hass=${this.hass}
              .deviceId=${this._config?.device_id}
              .tempUnit=${this._config?.temp_unit??"F"}
              .embedded=${!0}
              .previewSnapshot=${this.previewSnapshot}
            ></kibble-deep-clean-card>
          </div>
        </div>
      </div>
    `}};customElements.get("kibble-fountain-card")||customElements.define("kibble-fountain-card",El);var ff=window.customCards??=[];ff.some(i=>i.type==="kibble-fountain-card")||ff.push({type:"kibble-fountain-card",name:"Kibble Fountain",description:"Live camera, Eversweet Ultra dual tanks, flow selector, and hold-to-flush control matching Kibble Feeder",preview:!0});var Al=class extends fr{setConfig(r){super.setConfig({...r,mode:r.mode??"fountain",name:r.name??"Founty activity"})}};customElements.get("kibble-fountain-timeline-card")||customElements.define("kibble-fountain-timeline-card",Al);var mf=window.customCards??=[];mf.some(i=>i.type==="kibble-fountain-timeline-card")||mf.push({type:"kibble-fountain-timeline-card",name:"Kibble Fountain Activity",description:"Drinking log, per-cat hydration summary, cat tagging for model training, and tray cycles for Founty",preview:!0});var Pl=200;function gf(i){let r=i.trim().toLowerCase();return r==="kitty"?"kitty":r==="pancake"?"pancake":"generic"}var Ey=/^(#[0-9a-f]{3,8}|rgb\([^)]+\)|rgba\([^)]+\)|hsl\([^)]+\)|hsla\([^)]+\)|var\(--[a-z0-9_-]+(?:,\s*[^)]+)?\))$/i;function _f(i,r){if(typeof i=="number"&&Number.isFinite(i))return q(i);if(typeof i=="string"){let e=i.trim();if(e&&Ey.test(e))return e}return q(r)}function vf(i,r){return i.drinking_now?{label:"Drinking now",tone:"drinking",live:!0}:i.eating_now?{label:"Eating now",tone:"eating",live:!0}:i.present?{label:"Here now",tone:"present",live:!0}:typeof i.last_seen=="number"&&Number.isFinite(i.last_seen)&&i.last_seen>0?{label:`Seen ${Ii(new Date(i.last_seen*1e3),r)}`,tone:"idle",live:!1}:{label:"Not seen yet",tone:"idle",live:!1}}function yf(i,r=25){let e=Number.isFinite(i)&&i>0?i:0,t=Math.min(100,e),n=Math.round(e),s=2*Math.PI*r,o=s*(1-t/100);return{circumference:s,dashOffset:o,fillPct:t,displayPct:n}}function xf(i,r){let e=Number.isFinite(i)&&i>0?Math.round(i):0,t=Number.isFinite(r)&&r>0?Math.round(r):Pl;return{amountText:e>0?`~${e} mL`:"0 mL",goalText:`/ ${t} mL`}}function wf(i,r){let e=Number.isFinite(i.drinks_today)&&i.drinks_today>0?Math.round(i.drinks_today):0;if(e===0)return"No drinks yet today";let t=`${e} drink${e===1?"":"s"}`;return typeof i.last_drink=="number"&&Number.isFinite(i.last_drink)&&i.last_drink>0?`${t} \xB7 last at ${pe(i.last_drink,r)}`:`${t} today`}function Ay(i){if(!Number.isFinite(i)||i<=0)return null;let r=Math.round(i);return r<60?`${r} sec eating`:`${Math.round(r/60)} min eating`}function kf(i,r){let e=Number.isFinite(i.meals_today)&&i.meals_today>0?Math.round(i.meals_today):0,t=typeof i.last_meal=="number"&&Number.isFinite(i.last_meal)&&i.last_meal>0?`Last meal ${Ii(new Date(i.last_meal*1e3),r)}`:null;if(e===0)return{headline:"No meals yet today",detail:t};let n=`${e} meal${e===1?"":"s"} today`,s=Ay(i.eat_s_today);return{headline:s?`${n} \xB7 ${s}`:n,detail:t}}function Cf(i){let r={type:"kibble/household/stats"},e=i?.daily_water_goal_ml;return typeof e=="number"&&Number.isFinite(e)&&e>0&&(r.daily_water_goal_ml=Math.round(e)),r}var Py=new Set(["present","eating","drinking","fountain_drinking","meals_today","last_seen_pet","last_detection"]),Ly=["_present","_eating","_drinking","_meals_today","_last_seen_pet","_last_detection"];function bf(i,r){if(r&&(Py.has(r)||r.endsWith("_present")))return!0;let e=i.indexOf("."),t=e>=0?i.slice(e+1):i;return Ly.some(n=>t.endsWith(n))}function Ts(i){if(!i?.states)return"";let r=[],e=i.entities?Object.values(i.entities):[];if(e.length>0)for(let t of e)t.platform!=="kibble"||t.disabled_by||bf(t.entity_id,t.translation_key)&&r.push(t.entity_id);else for(let t of Object.keys(i.states))bf(t,null)&&r.push(t);return r.sort(),r.map(t=>{let n=i.states[t];return`${t}=${n?.state??""}@${n?.last_updated??""}`}).join("|")}var My=3e4,Ry=400,Ll=25,Ml=class extends y{constructor(){super();this._pollTimer=null;this._debounceTimer=null;this._lastWatchKey=null;this._lastGoalKey=void 0;this._requestGen=0;this._hasInitialFetch=!1;this._data=null,this._loading=!1,this._error=null}static{this.properties={hass:{attribute:!1},_config:{state:!0},previewData:{attribute:!1},_data:{state:!0},_loading:{state:!0},_error:{state:!0}}}setConfig(e){this._config={...e}}getCardSize(){let e=(this.previewData??this._data)?.cats.length??2;return Math.max(3,Math.ceil(e/2)*3)}static getStubConfig(){return{type:"custom:kibble-cat-health-card",daily_water_goal_ml:200}}connectedCallback(){super.connectedCallback(),this._startPolling(),this.hass&&!this.previewData&&(this._hasInitialFetch=!0,this._lastGoalKey=this._config?.daily_water_goal_ml,this._lastWatchKey=Ts(this.hass),this._fetchStats())}disconnectedCallback(){super.disconnectedCallback(),this._stopPolling(),this._clearDebounce(),this._requestGen+=1,this._loading=!1}willUpdate(){if(this.previewData||!this.hass)return;let e=this._config?.daily_water_goal_ml;if(!this._hasInitialFetch){this._hasInitialFetch=!0,this._lastGoalKey=e,this._lastWatchKey=Ts(this.hass),this._fetchStats();return}if(e!==this._lastGoalKey){this._lastGoalKey=e,this._fetchStats();return}let t=Ts(this.hass);t!==this._lastWatchKey&&(this._lastWatchKey=t,this._scheduleDebouncedFetch())}_startPolling(){this._stopPolling(),this._pollTimer=setInterval(()=>{!this.previewData&&this.hass&&this._fetchStats()},My)}_stopPolling(){this._pollTimer!==null&&(clearInterval(this._pollTimer),this._pollTimer=null)}_scheduleDebouncedFetch(){this._clearDebounce(),this._debounceTimer=setTimeout(()=>{this._debounceTimer=null,!this.previewData&&this.hass&&this._fetchStats()},Ry)}_clearDebounce(){this._debounceTimer!==null&&(clearTimeout(this._debounceTimer),this._debounceTimer=null)}async _fetchStats(){let e=this.hass;if(!e?.callWS)return;let t=++this._requestGen;this._data||(this._loading=!0);try{let n=await e.callWS(Cf(this._config));if(t!==this._requestGen)return;this._data={cats:Array.isArray(n?.cats)?n.cats:[],devices:n?.devices??{feeders:0,fountains:0}},this._error=null}catch(n){if(t!==this._requestGen)return;let s=n instanceof Error?n.message:"Could not reach Kibble";this._error=s}finally{t===this._requestGen&&(this._loading=!1)}}_locale(){return this.hass?.locale?.language??this.hass?.language}static{this.styles=x`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      --kibble-hydro: var(--info-color, #38bdf8);
      --kibble-hydro-strong: #0284c7;
      --kibble-nutrition: #f59e0b;
      --kibble-nutrition-ink: #b45309;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    ha-card {
      overflow: hidden;
      display: block;
      padding: 14px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif));
    }

    .card-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      margin: 0 0 12px;
      min-width: 0;
    }

    .card-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.3;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sync-note {
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      flex: 0 0 auto;
    }

    .cat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
      gap: 12px;
      min-width: 0;
      max-width: 100%;
    }

    .cat-tile {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      min-width: 0;
      max-width: 100%;
      border-radius: calc(var(--ha-card-border-radius, 12px) - 2px);
      background: color-mix(in srgb, var(--primary-text-color) 3.2%, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    .cat-top {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .portrait-wrap {
      position: relative;
      width: 68px;
      height: 68px;
      flex: 0 0 68px;
      border-radius: 50%;
    }

    .portrait-wrap svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .portrait-wrap[data-live="drinking"] {
      box-shadow: 0 0 0 2.5px var(--kibble-hydro);
    }

    .portrait-wrap[data-live="eating"] {
      box-shadow: 0 0 0 2.5px var(--kibble-nutrition);
    }

    .portrait-wrap[data-live="present"] {
      box-shadow: 0 0 0 2.5px var(--cat-accent, var(--kibble-hydro));
    }

    .cat-ident {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 5px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .cat-name {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.2;
      color: var(--primary-text-color);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .status-pill[data-tone="drinking"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--kibble-hydro) 18%, transparent);
    }

    .status-pill[data-tone="eating"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--kibble-nutrition) 18%, transparent);
    }

    .status-pill[data-tone="present"] {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--cat-accent, #3fa7a0) 18%, transparent);
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex: 0 0 auto;
      background: currentColor;
    }

    .status-pill[data-tone="drinking"] .status-dot {
      background: var(--kibble-hydro);
    }

    .status-pill[data-tone="eating"] .status-dot {
      background: var(--kibble-nutrition);
    }

    .status-pill[data-tone="present"] .status-dot {
      background: var(--cat-accent, #3fa7a0);
    }

    .status-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Hydration block: crisp circular SVG ring + plain-language metrics */
    .hydration-block {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      min-width: 0;
      background: color-mix(in srgb, var(--kibble-hydro) 8%, transparent);
      border: 1px solid color-mix(in srgb, var(--kibble-hydro) 20%, transparent);
    }

    .ring-box {
      position: relative;
      width: 60px;
      height: 60px;
      flex: 0 0 60px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ring-svg {
      width: 60px;
      height: 60px;
      transform: rotate(-90deg);
    }

    .ring-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      stroke-width: 5.5;
    }

    .ring-progress {
      fill: none;
      stroke: var(--kibble-hydro);
      stroke-width: 5.5;
      stroke-linecap: round;
    }

    @media (prefers-reduced-motion: no-preference) {
      .ring-progress {
        transition: stroke-dashoffset 260ms ease;
      }
    }

    .ring-pct {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
    }

    .hydration-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .block-label {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .hydration-numbers {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 5px;
      line-height: 1.25;
      font-variant-numeric: tabular-nums;
    }

    .hydration-amount {
      font-size: 17px;
      font-weight: 700;
      color: var(--primary-text-color);
    }

    .hydration-goal {
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .hydration-sub {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Nutrition block: warm amber pill row */
    .nutrition-block {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      min-width: 0;
      background: color-mix(in srgb, var(--kibble-nutrition) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--kibble-nutrition) 24%, transparent);
    }

    .nutrition-icon {
      width: 34px;
      height: 34px;
      flex: 0 0 34px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--kibble-nutrition) 18%, transparent);
      color: var(--kibble-nutrition);
    }

    .nutrition-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .nutrition-headline {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .nutrition-detail {
      font-size: 12.5px;
      color: var(--secondary-text-color);
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .state-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 4px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }

    .retry-btn {
      appearance: none;
      padding: 8px 14px;
      min-height: 36px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      flex: 0 0 auto;
    }

    .retry-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  `}_renderPortrait(e,t,n){let s=gf(e),o=`kh-${n}-${s}`;return s==="kitty"?C`
        <svg viewBox="0 0 88 88" role="img" aria-label="${e} portrait">
          <defs>
            <clipPath id="${o}-clip">
              <circle cx="44" cy="44" r="41" />
            </clipPath>
            <linearGradient id="${o}-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c9b498" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#8b735b" stop-opacity="0.16" />
            </linearGradient>
            <linearGradient id="${o}-coat" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stop-color="#c4ae92" />
              <stop offset="58%" stop-color="#9e876e" />
              <stop offset="100%" stop-color="#7c6650" />
            </linearGradient>
            <linearGradient id="${o}-eye" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#d2be56" />
              <stop offset="55%" stop-color="#94b358" />
              <stop offset="100%" stop-color="#648341" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="41" fill="url(#${o}-bg)" />
          <g clip-path="url(#${o}-clip)">
            <!-- Neck & shoulders with mackerel stripes -->
            <path d="M20 88 C23 73 31 66 44 66 C57 66 65 73 68 88 Z" fill="#89725a" />
            <path d="M31 74 C36 77 52 77 57 74" fill="none" stroke="#36281f" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
            <path d="M27 81 C35 84 53 84 61 81" fill="none" stroke="#36281f" stroke-width="2.2" stroke-linecap="round" opacity="0.6" />
            <!-- Sculpted pointed ears with warm tan rims & dusty-pink inner ear -->
            <path d="M23 40 L19 15 C19 13.5 20.8 12.8 22.2 13.8 L38 26 Z" fill="#8e765e" stroke="#c8b092" stroke-width="1.2" stroke-linejoin="round" />
            <path d="M65 40 L69 15 C69 13.5 67.2 12.8 65.8 13.8 L50 26 Z" fill="#8e765e" stroke="#c8b092" stroke-width="1.2" stroke-linejoin="round" />
            <path d="M24.5 34 L22.5 18.8 L34.2 27.6 Z" fill="#deb4a9" opacity="0.88" />
            <path d="M63.5 34 L65.5 18.8 L53.8 27.6 Z" fill="#deb4a9" opacity="0.88" />
            <!-- Soft cream ear tufts -->
            <path d="M27 30 L31 28 M61 30 L57 28" stroke="#efe4d6" stroke-width="1.4" stroke-linecap="round" opacity="0.85" />
            <!-- Head silhouette -->
            <path d="M44 22 C58 22 68 32 68 46 C68 59 58.5 70 44 70 C29.5 70 20 59 20 46 C20 32 30 22 44 22 Z" fill="url(#${o}-coat)" />
            <!-- Subtle sandy crown highlight -->
            <ellipse cx="44" cy="34" rx="14" ry="8" fill="#d3bfa5" opacity="0.38" />
            <!-- Bold dark mackerel tabby forehead M & crown stripes (from avatar_kitty.jpg) -->
            <path d="M44 22.5 L44 34.5" stroke="#2c2119" stroke-width="2.3" stroke-linecap="round" />
            <path d="M38.5 23.5 C39 28 38 32 36 35.5" fill="none" stroke="#2c2119" stroke-width="2.1" stroke-linecap="round" />
            <path d="M49.5 23.5 C49 28 50 32 52 35.5" fill="none" stroke="#2c2119" stroke-width="2.1" stroke-linecap="round" />
            <path d="M33.5 26 C34.5 30 34 33 32 36.5" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.85" />
            <path d="M54.5 26 C53.5 30 54 33 56 36.5" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.85" />
            <!-- Classic cheek stripes sweeping from eye corners -->
            <path d="M22.5 47.5 C26 48 29 49.2 31.5 50.5" fill="none" stroke="#2c2119" stroke-width="1.9" stroke-linecap="round" opacity="0.82" />
            <path d="M23.5 53 C27 53.5 30 54.4 32.5 55.2" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.72" />
            <path d="M65.5 47.5 C62 48 59 49.2 56.5 50.5" fill="none" stroke="#2c2119" stroke-width="1.9" stroke-linecap="round" opacity="0.82" />
            <path d="M64.5 53 C61 53.5 58 54.4 55.5 55.2" fill="none" stroke="#2c2119" stroke-width="1.7" stroke-linecap="round" opacity="0.72" />
            <!-- Light cream muzzle & chin -->
            <path d="M33 55 C33 49.5 38 47 44 47 C50 47 55 49.5 55 55 C55 62.5 50 67.5 44 67.5 C38 67.5 33 62.5 33 55 Z" fill="#efe4d6" />
            <!-- Subtle eye-ring cream highlights -->
            <path d="M29 41.5 C32 39 36.5 39 39.5 41.5" fill="none" stroke="#efe4d6" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
            <path d="M48.5 41.5 C51.5 39 56 39 59 41.5" fill="none" stroke="#efe4d6" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
            <!-- Bright green-amber almond eyes -->
            <path d="M28.5 44.5 C30.8 40.5 37.2 40.5 39.5 44.8 C37.2 48.2 31 48.2 28.5 44.5 Z" fill="url(#${o}-eye)" stroke="#241b15" stroke-width="1.4" stroke-linejoin="round" />
            <path d="M48.5 44.8 C50.8 40.5 57.2 40.5 59.5 44.5 C57 48.2 50.8 48.2 48.5 44.8 Z" fill="url(#${o}-eye)" stroke="#241b15" stroke-width="1.4" stroke-linejoin="round" />
            <!-- Crisp dark pupils & catchlights -->
            <ellipse cx="34.2" cy="44.5" rx="2.1" ry="3.1" fill="#171311" />
            <ellipse cx="53.8" cy="44.5" rx="2.1" ry="3.1" fill="#171311" />
            <circle cx="35.3" cy="43.1" r="1.15" fill="#ffffff" />
            <circle cx="54.9" cy="43.1" r="1.15" fill="#ffffff" />
            <circle cx="33.1" cy="45.8" r="0.55" fill="#ffffff" opacity="0.75" />
            <circle cx="52.7" cy="45.8" r="0.55" fill="#ffffff" opacity="0.75" />
            <!-- Terracotta-pink nose & serene calm mouth -->
            <path d="M40.8 53.2 C42.4 52.3 45.6 52.3 47.2 53.2 L44 56.6 Z" fill="#c77a71" />
            <path d="M44 56.6 L44 58.6 M44 58.6 C42.6 60.4 40.4 60.6 39.2 59.6 M44 58.6 C45.4 60.4 47.6 60.6 48.8 59.6" fill="none" stroke="#4c3a2d" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Delicate whiskers -->
            <path d="M16 54 L31 55.5 M15 58.5 L31 58.2 M72 54 L57 55.5 M73 58.5 L57 58.2" stroke="#f5eee5" stroke-width="1" stroke-linecap="round" opacity="0.72" />
          </g>
          <circle cx="44" cy="44" r="41" fill="none" stroke="#b99e80" stroke-opacity="0.45" stroke-width="1.5" />
        </svg>
      `:s==="pancake"?C`
        <svg viewBox="0 0 88 88" role="img" aria-label="${e} portrait">
          <defs>
            <clipPath id="${o}-clip">
              <circle cx="44" cy="44" r="41" />
            </clipPath>
            <linearGradient id="${o}-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#475569" stop-opacity="0.16" />
            </linearGradient>
            <linearGradient id="${o}-coat" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stop-color="#2c3342" />
              <stop offset="48%" stop-color="#1b202a" />
              <stop offset="100%" stop-color="#11141c" />
            </linearGradient>
            <linearGradient id="${o}-ear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#a69eb0" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#5d5868" stop-opacity="0.52" />
            </linearGradient>
            <linearGradient id="${o}-eye" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fde047" />
              <stop offset="52%" stop-color="#f59e0b" />
              <stop offset="100%" stop-color="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="41" fill="url(#${o}-bg)" />
          <g clip-path="url(#${o}-clip)">
            <!-- Sleek obsidian neck/shoulders with subtle cool slate rim -->
            <path d="M21 88 C24 72 32 66 44 66 C56 66 64 72 67 88 Z" fill="#171b24" />
            <path d="M23.5 87 C26 74.5 32.5 68.5 41 67.2" fill="none" stroke="#64748b" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
            <!-- Tall sculpted ears with cool slate rim highlight & pale inner ear (from avatar_pancake.jpg) -->
            <path d="M23 41 L19.5 11.5 C19.5 9.8 21.5 9.2 22.8 10.4 L38.5 26 Z" fill="#181c26" stroke="#5b6a82" stroke-width="1.25" stroke-linejoin="round" />
            <path d="M65 41 L68.5 11.5 C68.5 9.8 66.5 9.2 65.2 10.4 L49.5 26 Z" fill="#181c26" stroke="#5b6a82" stroke-width="1.25" stroke-linejoin="round" />
            <path d="M25 35 L22.8 15.8 L34.5 27.2 Z" fill="url(#${o}-ear)" />
            <path d="M63 35 L65.2 15.8 L53.5 27.2 Z" fill="url(#${o}-ear)" />
            <!-- Delicate inner ear tufts -->
            <path d="M26.5 31 L30.8 29 M61.5 31 L57.2 29" stroke="#cbd5e1" stroke-width="1.1" stroke-linecap="round" opacity="0.45" />
            <!-- Sleek shorthair head with refined cool-slate rim sheen -->
            <path d="M44 23 C57.5 23 66.8 33 66.8 46.5 C66.8 59.5 57.5 69.8 44 69.8 C30.5 69.8 21.2 59.5 21.2 46.5 C21.2 33 30.5 23 44 23 Z" fill="url(#${o}-coat)" stroke="#526078" stroke-width="1.15" />
            <!-- Soft glossy fur highlight across forehead/crown -->
            <path d="M31 30.5 C36 26.2 52 26.2 57 30.5" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" opacity="0.34" />
            <path d="M24.8 49.5 C25.5 57 30 63.5 37 66.8" fill="none" stroke="#64748b" stroke-width="1.2" stroke-linecap="round" opacity="0.35" />
            <!-- Subtle sculpted muzzle pad plane -->
            <ellipse cx="44" cy="57.8" rx="10.2" ry="7.6" fill="#252c39" opacity="0.7" />
            <!-- Luminous amber-gold almond eyes -->
            <path d="M28.5 45 C30.8 40.6 37.3 40.6 39.6 45.2 C37.2 48.8 30.9 48.8 28.5 45 Z" fill="url(#${o}-eye)" stroke="#090b10" stroke-width="1.35" stroke-linejoin="round" />
            <path d="M48.4 45.2 C50.7 40.6 57.2 40.6 59.5 45 C57.1 48.8 50.8 48.8 48.4 45.2 Z" fill="url(#${o}-eye)" stroke="#090b10" stroke-width="1.35" stroke-linejoin="round" />
            <!-- Crisp dark vertical pupils & specular catchlights -->
            <ellipse cx="34.2" cy="45" rx="2.0" ry="3.2" fill="#0d1016" />
            <ellipse cx="53.8" cy="45" rx="2.0" ry="3.2" fill="#0d1016" />
            <circle cx="35.3" cy="43.5" r="1.2" fill="#ffffff" />
            <circle cx="54.9" cy="43.5" r="1.2" fill="#ffffff" />
            <circle cx="33.1" cy="46.4" r="0.55" fill="#fef3c7" opacity="0.8" />
            <circle cx="52.7" cy="46.4" r="0.55" fill="#fef3c7" opacity="0.8" />
            <!-- Charcoal nose with slate sheen & calm mouth -->
            <path d="M40.9 53.5 C42.5 52.6 45.5 52.6 47.1 53.5 L44 56.8 Z" fill="#323b4c" stroke="#64748b" stroke-width="0.6" />
            <path d="M44 56.8 L44 58.7 M44 58.7 C42.6 60.4 40.6 60.6 39.4 59.6 M44 58.7 C45.4 60.4 47.4 60.6 48.6 59.6" fill="none" stroke="#64748b" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
            <!-- Fine silver-slate whiskers -->
            <path d="M15.5 54 L31 55.6 M14.5 58.5 L31 58.4 M72.5 54 L57 55.6 M73.5 58.5 L57 58.4" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" opacity="0.52" />
          </g>
          <circle cx="44" cy="44" r="41" fill="none" stroke="#64748b" stroke-opacity="0.48" stroke-width="1.5" />
        </svg>
      `:C`
      <svg viewBox="0 0 88 88" role="img" aria-label="${e} portrait">
        <defs>
          <clipPath id="${o}-clip">
            <circle cx="44" cy="44" r="41" />
          </clipPath>
        </defs>
        <circle cx="44" cy="44" r="41" fill="${t}" fill-opacity="0.14" />
        <g clip-path="url(#${o}-clip)">
          <!-- Shoulders -->
          <path d="M21 88 C24 73 32 66 44 66 C56 66 64 73 67 88 Z" fill="${t}" fill-opacity="0.62" />
          <!-- Pointed ears -->
          <path d="M23 41 L19.5 14 C19.5 12.5 21.4 11.8 22.7 12.9 L38.5 26 Z" fill="${t}" fill-opacity="0.82" />
          <path d="M65 41 L68.5 14 C68.5 12.5 66.6 11.8 65.3 12.9 L49.5 26 Z" fill="${t}" fill-opacity="0.82" />
          <path d="M25 35 L23 18.2 L34.5 27.6 Z" fill="#f3d5ce" fill-opacity="0.72" />
          <path d="M63 35 L65 18.2 L53.5 27.6 Z" fill="#f3d5ce" fill-opacity="0.72" />
          <!-- Head silhouette -->
          <path d="M44 22.5 C57.8 22.5 67.2 32.5 67.2 46.2 C67.2 59.2 57.8 69.8 44 69.8 C30.2 69.8 20.8 59.2 20.8 46.2 C20.8 32.5 30.2 22.5 44 22.5 Z" fill="${t}" fill-opacity="0.88" />
          <!-- Soft crown sheen -->
          <path d="M32 29.5 C37 25.8 51 25.8 56 29.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.28" />
          <!-- Light cream muzzle -->
          <path d="M33.5 55.2 C33.5 50 38.2 47.5 44 47.5 C49.8 47.5 54.5 50 54.5 55.2 C54.5 62.2 49.8 67 44 67 C38.2 67 33.5 62.2 33.5 55.2 Z" fill="#f5efe6" fill-opacity="0.92" />
          <!-- Expressive eyes -->
          <path d="M28.8 44.8 C31 40.8 37.2 40.8 39.4 45 C37.1 48.4 31.1 48.4 28.8 44.8 Z" fill="#fbbf24" stroke="#1f2430" stroke-width="1.35" stroke-linejoin="round" />
          <path d="M48.6 45 C50.8 40.8 57 40.8 59.2 44.8 C56.9 48.4 50.9 48.4 48.6 45 Z" fill="#fbbf24" stroke="#1f2430" stroke-width="1.35" stroke-linejoin="round" />
          <ellipse cx="34.2" cy="44.8" rx="2" ry="3" fill="#171923" />
          <ellipse cx="53.8" cy="44.8" rx="2" ry="3" fill="#171923" />
          <circle cx="35.2" cy="43.5" r="1.1" fill="#ffffff" />
          <circle cx="54.8" cy="43.5" r="1.1" fill="#ffffff" />
          <!-- Nose & calm smile -->
          <path d="M41 53.4 C42.5 52.5 45.5 52.5 47 53.4 L44 56.6 Z" fill="#d1847b" />
          <path d="M44 56.6 L44 58.6 M44 58.6 C42.6 60.2 40.6 60.4 39.4 59.5 M44 58.6 C45.4 60.2 47.4 60.4 48.6 59.5" fill="none" stroke="#475569" stroke-width="1.3" stroke-linecap="round" />
          <!-- Whiskers -->
          <path d="M16 54 L31.2 55.6 M15 58.4 L31.2 58.2 M72 54 L56.8 55.6 M73 58.4 L56.8 58.2" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.62" />
        </g>
        <circle cx="44" cy="44" r="41" fill="none" stroke="${t}" stroke-opacity="0.45" stroke-width="1.5" />
      </svg>
    `}_renderCatTile(e,t,n){let s=_f(e.color,t),o=vf(e,n),a=typeof this._config?.daily_water_goal_ml=="number"&&this._config.daily_water_goal_ml>0?this._config.daily_water_goal_ml:typeof e.daily_water_goal_ml=="number"&&e.daily_water_goal_ml>0?e.daily_water_goal_ml:Pl,d=typeof e.hydration_pct=="number"&&Number.isFinite(e.hydration_pct)?e.hydration_pct:a>0?e.water_ml_today/a*100:0,u=yf(d,Ll),h=xf(e.water_ml_today,a),p=wf(e,this._locale()),f=kf(e,n);return l`
      <article class="cat-tile" style=${`--cat-accent:${s}`}>
        <div class="cat-top">
          <div class="portrait-wrap" data-live=${o.live?o.tone:"none"}>
            ${this._renderPortrait(e.name,s,t)}
          </div>
          <div class="cat-ident">
            <h3 class="cat-name">${e.name}</h3>
            <span class="status-pill" data-tone=${o.tone}>
              ${o.live?l`<span class="status-dot" aria-hidden="true"></span>`:c}
              <span class="status-text">${o.label}</span>
            </span>
          </div>
        </div>

        <div class="hydration-block" aria-label="${e.name} hydration">
          <div class="ring-box">
            <svg class="ring-svg" viewBox="0 0 60 60" aria-hidden="true">
              <circle class="ring-track" cx="30" cy="30" r=${Ll} />
              <circle
                class="ring-progress"
                cx="30"
                cy="30"
                r=${Ll}
                stroke-dasharray=${u.circumference.toFixed(2)}
                stroke-dashoffset=${u.dashOffset.toFixed(2)}
              />
            </svg>
            <span class="ring-pct">${u.displayPct}%</span>
          </div>
          <div class="hydration-info">
            <span class="block-label">Hydration today</span>
            <div class="hydration-numbers">
              <span class="hydration-amount">${h.amountText}</span>
              <span class="hydration-goal">${h.goalText}</span>
            </div>
            <span class="hydration-sub">${p}</span>
          </div>
        </div>

        <div class="nutrition-block" aria-label="${e.name} nutrition">
          <div class="nutrition-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5,14C5,11.8 6.8,10 9,10H15C17.2,10 19,11.8 19,14L20.5,18.5C20.8,19.4 20.1,20.5 19.1,20.5H4.9C3.9,20.5 3.2,19.4 3.5,18.5L5,14M8.5,8.5A1.5,1.5 0 0,0 10,7A1.5,1.5 0 0,0 8.5,5.5A1.5,1.5 0 0,0 7,7A1.5,1.5 0 0,0 8.5,8.5M12,7.5A1.5,1.5 0 0,0 13.5,6A1.5,1.5 0 0,0 12,4.5A1.5,1.5 0 0,0 10.5,6A1.5,1.5 0 0,0 12,7.5M15.5,8.5A1.5,1.5 0 0,0 17,7A1.5,1.5 0 0,0 15.5,5.5A1.5,1.5 0 0,0 14,7A1.5,1.5 0 0,0 15.5,8.5Z" />
            </svg>
          </div>
          <div class="nutrition-info">
            <span class="nutrition-headline">${f.headline}</span>
            ${f.detail?l`<span class="nutrition-detail">${f.detail}</span>`:c}
          </div>
        </div>
      </article>
    `}render(){let e=this.previewData??this._data,t=this._config?.title?.trim()??"",n=new Date,s=!!(this._error&&e);return l`
      <ha-card>
        ${t||s?l`
              <div class="card-header">
                ${t?l`<h2 class="card-title">${t}</h2>`:l`<span></span>`}
                ${s?l`<span class="sync-note">Reconnecting…</span>`:c}
              </div>
            `:c}

        ${!e&&this._error?l`
              <div class="state-box" role="alert">
                <span>Couldn't load cat stats.</span>
                <button type="button" class="retry-btn" @click=${()=>void this._fetchStats()}>Try again</button>
              </div>
            `:!e&&this._loading?l`<div class="state-box">Loading cat health stats…</div>`:e&&e.cats.length===0?l`<div class="state-box">No cats enrolled yet. Add a cat in Kibble to track hydration and meals.</div>`:e?l`
                    <div class="cat-grid">
                      ${e.cats.map((o,a)=>this._renderCatTile(o,a,n))}
                    </div>
                  `:l`<div class="state-box">Waiting for Home Assistant…</div>`}
      </ha-card>
    `}};customElements.get("kibble-cat-health-card")||customElements.define("kibble-cat-health-card",Ml);var $f=window.customCards??=[];$f.some(i=>i.type==="kibble-cat-health-card")||$f.push({type:"kibble-cat-health-card",name:"Kibble Cat Health & Hydration",description:"Household cat portraits with live hydration progress rings and daily meal activity across Kibble devices.",preview:!0});var Oy={deviceId:"",catPresence:[]},Sf=[1,2,3,4,5],Fy=Sf.map(i=>({value:String(i),label:String(i)})),Dy=`
  .bubble-button-card-container { background: var(--kibble-feed, #43a96a) !important; height: 56px !important; }
  .bubble-name { font-size: 17px; font-weight: 600; }
  .bubble-name, .bubble-icon { color: var(--kibble-ink-on-amber, #241a07) !important; }
  .bubble-icon-container { background: color-mix(in srgb, var(--kibble-ink-on-amber, #241a07) 12%, transparent) !important; }
`;function Hy(i,r){return`
  .bubble-button-card-container { height: var(--kibble-touch-target, 48px) !important; ${i?"background: var(--kibble-feed, #43a96a) !important;":""} ${r?"opacity: 0.5;":""} }
  .bubble-button-card { padding: 0 !important; }
  .bubble-name-container { margin: 0 !important; width: 100%; justify-content: center; }
  .bubble-name { width: 100%; justify-content: center; text-align: center; font-size: 17px; font-weight: 600; ${i?"color: var(--kibble-ink-on-amber, #241a07) !important;":""} }
`}var zy=`
  .bubble-button-card-container { background: var(--error-color, #d9534f) !important; height: 56px !important; }
  .bubble-name { font-size: 17px; font-weight: 600; }
  .bubble-name, .bubble-icon { color: #fff !important; }
`,Rl=class extends y{constructor(){super();this._entities=Oy;this._wasFeedingForRequest=!1;this._timelineGeneration=0;this._timelineQuery=new te(()=>this.requestUpdate());this._imageCache=new fe;this._catsQuery=new te(()=>this.requestUpdate());this._calibrationQuery=new te(()=>this.requestUpdate());this._calibrationGeneration=0;this._calibrationOpen=!1;this._detectionAreasOpen=!1;this._hopperSheetOpen=!1;this._onBubbleAction=e=>{let t=e.detail,n=t?.config?.[`${t.action}_action`];n?.action!=="fire-dom-event"||!n.kibble||(e.stopPropagation(),n.kibble==="portion"&&typeof n.portion=="number"&&this._entities.feedAmount?this.hass.callService("number","set_value",{value:n.portion},{entity_id:this._entities.feedAmount}):n.kibble==="feed"?this._onFeedActivate():n.kibble==="cancel"?this._onCancelActivate():n.kibble==="calibrate"&&(this._calibrationOpen=!0))};this._onHopper1PortionSelected=e=>{this._setHopperPortion(this._entities.feedAmountHopper1,e)};this._onHopper2PortionSelected=e=>{this._setHopperPortion(this._entities.feedAmountHopper2,e)};this._onFeedActivate=async()=>{if(!this._entities.deviceId||this._feedRequest.phase==="requesting")return;let t=this._singleHopper()?{hopper:"both",amount:this._numberState(this._entities.feedAmount)??1}:_c(this._numberState(this._entities.feedAmountHopper1)??0,this._numberState(this._entities.feedAmountHopper2)??0);if(t){this._clearFeedRequestTimeoutTimer(),this._clearFeedErrorTimer(),this._feedError=null,this._feedRequest=xc(),this._armFeedRequestTimeout(),this._pourSource=t.hopper;try{await this.hass.callService("kibble","feed",{device_id:this._entities.deviceId,hopper:t.hopper,amount:t.amount,...t.amount2!==void 0?{amount2:t.amount2}:{}})}catch{this._clearFeedRequestTimeoutTimer(),this._feedRequest=co(),this._pourSource=null,this._feedError="Try hold again",this._resetFeedErrorAfter(5e3)}}};this._onCancelActivate=()=>{this._entities.deviceId&&this.hass.callService("kibble","cancel_feed",{device_id:this._entities.deviceId})};this._openSettings=()=>{this._notifyHeroActivity();let e=this._config?.settings_hash;if(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));return}this._settingsOpen=!0};this._notifyHeroActivity=()=>{this.renderRoot.querySelector("kibble-live-hero")?.notifyActivity()};this._onHeroOverlayIdleChanged=e=>{this._heroControlsVisible=e.detail.visible};this._onMediaAspectChanged=e=>{let t=e.detail?.ratio;!Number.isFinite(t)||t<=0||this.renderRoot.querySelector(".hero")?.style.setProperty("--kibble-hero-aspect",String(t))};this._closeSettings=()=>{this._settingsOpen=!1};this._onHashChange=()=>{let e=Yt(window.location.hash,this._config);e==="calibrate"&&(this._calibrationOpen=!0),e==="detection-areas"&&(this._detectionAreasOpen=!0)};this._closeCalibration=e=>{e.stopPropagation(),this._calibrationOpen=!1,this._clearPopupHash()};this._closeDetectionAreas=e=>{e.stopPropagation(),this._detectionAreasOpen=!1,this._clearPopupHash()};this._openHopperSheet=()=>{this._hopperSheetOpen=!0};this._closeHopperSheet=e=>{e.stopPropagation(),this._hopperSheetOpen=!1};this._onCalibrationChanged=()=>{this._calibrationGeneration+=1,this.requestUpdate()};this._settingsOpen=!1,this._bubble=!1,this._feedRequest=sn,this._feedError=null,this._pourSource=null,this._heroControlsVisible=!0,zh().then(e=>{this._bubble=e})}static{this.properties={hass:{attribute:!1},_config:{state:!0},_settingsOpen:{state:!0},_calibrationOpen:{state:!0},_detectionAreasOpen:{state:!0},_hopperSheetOpen:{state:!0},_bubble:{state:!0},_feedRequest:{state:!0},_feedError:{state:!0},_pourSource:{state:!0},_heroControlsVisible:{state:!0}}}setConfig(e){if(!e.device_id)throw new Error("Kibble card: a device is required. Choose it in the card editor.");this._config=e}getCardSize(){return 6}static getStubConfig(e){return{type:"custom:kibble-card",device_id:Object.values(e.entities??{}).find(n=>n.platform==="kibble")?.device_id??""}}static getConfigElement(){return document.createElement("kibble-card-editor")}connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this._onHashChange),window.addEventListener("location-changed",this._onHashChange),this._onHashChange(),this._resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect,n=t?.height??this.getBoundingClientRect().height,s=t?.width??this.getBoundingClientRect().width;this.classList.toggle("kiosk",n>=440),this.classList.toggle("compact",s<640&&n>0&&n<=520)}),this._resizeObserver.observe(this)}disconnectedCallback(){window.removeEventListener("hashchange",this._onHashChange),window.removeEventListener("location-changed",this._onHashChange),this._clearFeedRequestTimeoutTimer(),this._clearFeedErrorTimer(),super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._imageCache.dispose()}willUpdate(){let e=this._config?.device_id;this.classList.toggle("dual-hopper",this.hass?!this._singleHopper():!1),this.classList.toggle("has-alert",this._alertLines().length>0),this.hass&&e&&(this.hass.entities!==this._resolvedEntities||this.hass.devices!==this._resolvedDevices||e!==this._resolvedDeviceId)&&(this._resolvedEntities=this.hass.entities,this._resolvedDevices=this.hass.devices,this._resolvedDeviceId=e,this._entities=Qe(this.hass.entities??{},e),this._entryId=Ye(this.hass.devices??{},e));let t=this.hass?.callWS;if(this.hass&&this._entryId&&t&&this._entities.lastSeenPet){let n=this._entryId;this._catsQuery.sync(Ad(this.hass,[this._entities.lastSeenPet]),()=>t({type:"kibble/cats",entry_id:n}).then(s=>s))}if(this.hass&&this._entryId&&t&&this._entities.bowlFill){let n=this._entryId;this._calibrationQuery.sync(`${n}:${this._calibrationGeneration}`,()=>t({type:"kibble/calibration",entry_id:n}).then(s=>s))}if(this.hass&&this._entities.feeding){let n=this.hass.states[this._entities.feeding]?.state==="on";n!==this._wasFeedingForRequest&&(this._wasFeedingForRequest=n,this._feedRequest=kc(this._feedRequest,n),n?(this._clearFeedRequestTimeoutTimer(),this._feedError=null):this._pourSource=null,this._timelineGeneration+=1)}if(this.hass&&this._entryId&&t){let n=this._entryId;this._timelineQuery.sync(`${n}:${this._timelineGeneration}`,()=>t({type:"kibble/timeline",entry_id:n,limit:5}).then(s=>s))}}_alertLines(){let e=this._entities.problem,t=e?this.hass?.states[e]:void 0;return!t||t.state!=="on"?[]:Ed(t.attributes)}_renderAlertBanner(){let e=this._alertLines();if(!e.length)return c;let t=this._entities.problem,s=Ut(t?this.hass.states[t]?.attributes?.alerts:void 0).some(a=>a==="meal_missed"||a==="meal_short"),o=this._entities.clearAlertsButton;return l`
      <div class="alert-banner" role="alert">
        <div class="alert-lines">${e.map(a=>l`<p>${a}</p>`)}</div>
        ${s&&o?l`<button type="button" class="alert-clear" @click=${()=>this.hass.callService("button","press",{},{entity_id:o})}>
              Clear
            </button>`:c}
      </div>
    `}render(){if(!this._config||!this.hass)return c;let e=this._entities,t=e.feeding?this.hass.states[e.feeding]?.state:void 0,s=[e.feeding,e.bowlFill,e.schedule].filter(J=>!!J).map(J=>this.hass.states[J]?.state),o=sd(s,t),a=t==="on",d=this._numberState(e.bowlFill),u=e.bowlFill?this.hass.states[e.bowlFill]?.attributes?.source??null:null,h=oc(this._calibrationQuery.state.data),p=no(e.hopperLevel1&&this.hass.states[e.hopperLevel1]?.state),f=no(e.hopperLevel2&&this.hass.states[e.hopperLevel2]?.state),m=e.hopperRemaining1?so(this.hass.states[e.hopperRemaining1]):null,b=e.hopperRemaining2?so(this.hass.states[e.hopperRemaining2]):null,v=this._singleHopper(),g=e.hopperFood1?Qt(this.hass.states[e.hopperFood1]):null,k=e.hopperFood2?Qt(this.hass.states[e.hopperFood2]):null,I=this._scheduleEntries(),T=this._numberState(e.feedAmount)??1,M=this._numberState(e.feedAmountHopper1)??0,N=this._numberState(e.feedAmountHopper2)??0,Q=v?T:M+N,w=this._heroOverlay(o),E=this._feedError??(this._feedRequest.phase==="requesting"?"Requesting\u2026":"Hold to feed"),O=a?"Feeding":E,B=!v&&M===0&&N===0,F=o==="unreachable"||!a&&this._feedRequest.phase==="requesting"||B,Pe=!a&&this._feedRequest.phase==="requesting",Z=this.hass.themes?.darkMode===!0,U=yc(this._timelineQuery.state.data?.items??[],v);return l`
      <ha-card>
        <div class="container">
          ${this._renderAlertBanner()}
          <div class="root">
            <div class="hero">
              <div class="hero-media">
                <kibble-live-hero
                  .hass=${this.hass}
                  .cats=${this._catsQuery.state.data?.cats??[]}
                  .cache=${this._imageCache}
                  .cameraEntity=${e.camera}
                  .scryptedId=${this._config.scrypted_id}
                  .entryId=${this._entryId}
                  .overlayEntity=${e.detectionOverlaySwitch}
                  .callCatsEntity=${e.callCatsButton}
                  .externalPin=${this._settingsOpen}
                  @overlay-idle-changed=${this._onHeroOverlayIdleChanged}
                  @media-aspect-changed=${this._onMediaAspectChanged}
                ></kibble-live-hero>
              </div>
              <div class="hero-status">
                <span class="live-dot" ?hidden=${!w.live}></span>
                ${w.catName?l`<kibble-avatar
                      .hass=${this.hass}
                      .name=${w.catName}
                      .colorIndex=${w.colorIndex}
                      .asset=${w.avatarAsset}
                      .cache=${this._imageCache}
                    ></kibble-avatar>`:c}
                <span class="hero-status-text" data-tone=${w.tone}>${w.text}</span>
              </div>
              <div class="hero-review">
                <kibble-review-entry
                  variant="chip"
                  .hass=${this.hass}
                  .entryId=${this._entryId}
                  .cats=${this._catsQuery.state.data?.cats??[]}
                  .cache=${this._imageCache}
                  .revision=${this._timelineQuery.state.data}
                ></kibble-review-entry>
              </div>
              <button
                class="gear-button ${this._heroControlsVisible?"":"idle-hidden"}"
                aria-label="Settings"
                @click=${this._openSettings}
                @focus=${this._notifyHeroActivity}
              >
                ${_("cog")}
              </button>
              ${this._config.name?l`<div class="name-chip">${this._config.name}</div>`:c}
            </div>
            <div class="side">
            <div class="panel">
            <kibble-bowl
              class="bowl-art"
              .fill=${d}
              .fillSource=${u}
              .calibration=${h}
              .hopperLevel1=${p}
              .hopperLevel2=${f}
              .hopperRemaining1=${m}
              .hopperRemaining2=${b}
              .singleHopper=${v}
              .food1=${g}
              .food2=${k}
              .feeding=${a}
              .portions=${Q}
              .darkMode=${Z}
              .bowlMix=${U}
              .pourSource=${this._pourSource}
              @hopper-detail-requested=${this._openHopperSheet}
            ></kibble-bowl>
            <div class="controls" @hass-action=${this._onBubbleAction}>
              <!-- Always this card's own controls, never a Bubble Card row.
                   Delegating the feed action to Bubble looked native on a Bubble dashboard
                   and behaved badly everywhere it mattered: no hold animation (Bubble has
                   none to drive), and on Android a long press raised the OS text-selection
                   magnifier because that row suppresses neither selection nor the callout.
                   A press-and-hold control has to own its own pointer handling. -->
              ${v?l`
                    <kibble-segmented-picker
                      class="picker-full"
                      .value=${String(T)}
                      .options=${Fy}
                      group-label="Feed amount, portions"
                      ?disabled=${o==="unreachable"||a}
                      @option-selected=${this._onPortionSelected}
                    ></kibble-segmented-picker>
                    <kibble-stepper
                      class="picker-compact"
                      .value=${T}
                      ?disabled=${o==="unreachable"||a}
                      @value-selected=${this._onPortionSelected}
                    ></kibble-stepper>
                  `:l`
                    <div class="hopper-row">
                      <span class="hopper-row-label">${g??"Hopper 1"}</span>
                      <kibble-stepper
                        .value=${M}
                        .min=${0}
                        .max=${5}
                        aria-label="${g??"Hopper 1"} portions"
                        ?disabled=${o==="unreachable"||a}
                        @value-selected=${this._onHopper1PortionSelected}
                      ></kibble-stepper>
                    </div>
                    <div class="hopper-row">
                      <span class="hopper-row-label">${k??"Hopper 2"}</span>
                      <kibble-stepper
                        .value=${N}
                        .min=${0}
                        .max=${5}
                        aria-label="${k??"Hopper 2"} portions"
                        ?disabled=${o==="unreachable"||a}
                        @value-selected=${this._onHopper2PortionSelected}
                      ></kibble-stepper>
                    </div>
                  `}
              <kibble-hold-button
                .label=${O}
                .variant=${a?"cancel":"feed"}
                ?disabled=${F}
                ?pending=${Pe}
                @activate=${a?this._onCancelActivate:this._onFeedActivate}
              ></kibble-hold-button>
            </div>
            </div>
            ${this._config.schedule_hash?c:l`<kibble-schedule-summary
                  class="schedule-row"
                  .hass=${this.hass}
                  .entries=${I}
                  .singleHopper=${v}
                  .deviceId=${e.deviceId}
                  .food1=${g}
                  .food2=${k}
                ></kibble-schedule-summary>`}
            </div>
          </div>
        </div>
      </ha-card>
      <kibble-settings-dialog
        .hass=${this.hass}
        .entities=${e}
        .entryId=${this._entryId}
        .singleHopper=${v}
        .food1=${g}
        .food2=${k}
        ?open=${this._settingsOpen}
        @close-requested=${this._closeSettings}
        @calibration-changed=${this._onCalibrationChanged}
      ></kibble-settings-dialog>
      <kibble-hopper-sheet
        .hass=${this.hass}
        .entities=${e}
        ?open=${this._hopperSheetOpen}
        .hopperLevel1=${p}
        .hopperLevel2=${f}
        .hopperRemaining1=${m}
        .hopperRemaining2=${b}
        .singleHopper=${v}
        .food1=${g}
        .food2=${k}
        @close-requested=${this._closeHopperSheet}
      ></kibble-hopper-sheet>
      <kibble-calibration-dialog
        .hass=${this.hass}
        .entryId=${this._entryId}
        .singleHopper=${v}
        .food1=${g}
        .food2=${k}
        ?open=${this._calibrationOpen}
        @close-requested=${this._closeCalibration}
        @calibration-changed=${this._onCalibrationChanged}
      ></kibble-calibration-dialog>
      <kibble-detection-areas-dialog
        .hass=${this.hass}
        .cameraEntity=${e.camera}
        .entryId=${this._entryId}
        ?open=${this._detectionAreasOpen}
        @close-requested=${this._closeDetectionAreas}
      ></kibble-detection-areas-dialog>
    `}_numberState(e){if(!e)return null;let t=Number(this.hass.states[e]?.state);return Number.isFinite(t)?t:null}_heroOverlay(e){let t=this._entities.camera,n=t?this.hass.states[t]:void 0,s=n!==void 0&&n.state!=="unavailable";if(e==="unreachable")return{text:Bs(e,null),tone:"error",live:s,catName:null,colorIndex:null,avatarAsset:null};if(e==="dispensing")return{text:Bs(e,null),tone:"amber",live:s,catName:null,colorIndex:null,avatarAsset:null};let o=this._catSeen(),a=this._entities.eating,d=a!==void 0&&this.hass.states[a]?.state==="on";if(!o)return{text:d?"Eating now":"Ready to feed",tone:"normal",live:s,catName:null,colorIndex:null,avatarAsset:null};let u=this._catsQuery.state.data?.cats.find(h=>h.name===o.name)??null;return{text:d?`${o.name} is eating`:`${o.name} seen ${o.relative}`,tone:"normal",live:s,catName:o.name,colorIndex:u?.color??null,avatarAsset:u?.avatar??null}}_catSeen(){let e=this._entities.lastSeenPet,t=e?this.hass.states[e]:void 0;if(!t||t.state==="unavailable"||t.state.toLowerCase()==="unknown")return null;let n=t.attributes?.last_identified,s=typeof n=="string"?new Date(n):new Date(t.last_changed),o=Number.isNaN(s.getTime())?new Date(t.last_changed):s;return{name:t.state,relative:Vt(o,new Date)}}_scheduleEntries(){let e=this._entities.schedule;return jr(e?this.hass.states[e]:void 0)}_portionConfigs(e,t){let n={action:"none"};return Sf.map(s=>{let o={tap_action:t?n:{action:"fire-dom-event",kibble:"portion",portion:s},double_tap_action:n,hold_action:n};return{card_type:"button",button_type:"name",name:String(s),show_icon:!1,show_state:!1,styles:Hy(s===e,t),...o,button_action:o}})}_feedRowConfig(e,t){let n={action:"none"},s={tap_action:e&&!t?{action:"fire-dom-event",kibble:"cancel"}:n,double_tap_action:n,hold_action:!e&&!t?{action:"fire-dom-event",kibble:"feed"}:n};return{card_type:"button",button_type:"name",name:t?"Feeder unreachable":e?"Feeding\u2026 tap to cancel":"Hold to feed",icon:e?"mdi:stop-circle-outline":"mdi:bowl-mix",styles:e?zy:Dy,...s,button_action:s}}_onPortionSelected(e){this._setHopperPortion(this._entities.feedAmount,e)}_setHopperPortion(e,t){if(!e)return;let n=Number(t.detail.value);Number.isFinite(n)&&this.hass.callService("number","set_value",{value:n},{entity_id:e})}_singleHopper(){let e=this._entities.hopperDivider;return e!=null&&this.hass.states[e]?.state==="off"}_armFeedRequestTimeout(){this._clearFeedRequestTimeoutTimer(),this._feedRequestTimeoutTimer=setTimeout(()=>{this._feedRequestTimeoutTimer=void 0,this._feedRequest.phase==="requesting"&&(this._feedRequest=wc(this._feedRequest,on.timeoutMs,on),this._pourSource=null,this._feedError="No response from the feeder",this._resetFeedErrorAfter(5e3))},on.timeoutMs)}_clearFeedRequestTimeoutTimer(){this._feedRequestTimeoutTimer!==void 0&&clearTimeout(this._feedRequestTimeoutTimer),this._feedRequestTimeoutTimer=void 0}_resetFeedErrorAfter(e){this._clearFeedErrorTimer(),this._feedErrorTimer=setTimeout(()=>{this._feedErrorTimer=void 0,this._feedError=null,this._feedRequest=co()},e)}_clearFeedErrorTimer(){this._feedErrorTimer!==void 0&&clearTimeout(this._feedErrorTimer),this._feedErrorTimer=void 0}_clearPopupHash(){Yt(window.location.hash,this._config)!==null&&history.replaceState(null,"",`${window.location.pathname}${window.location.search}`)}static{this.styles=x`
    :host {
      display: block;
      height: 100%;
      --kibble-amber: ${K(Gr)};
      --kibble-amber-dark: ${K(Gt)};
      /* The feed action, deliberately not the food's amber -- see the token's own doc. */
      --kibble-feed: ${K(Wr)};
      --kibble-feed-dark: ${K(Yd)};
      --kibble-ink-on-feed: ${K(Kr)};
      --kibble-ink-on-amber: ${K(Zd)};
      --kibble-live: ${K(Qr)};
      --kibble-touch-target: 48px;
      --kibble-feed-button-height: 56px;
      --kibble-number-size: 34px;
      --kibble-feed-label-size: 18px;
      --kibble-status-size: 22px;
      --kibble-segment-size: 16px;
      --kibble-schedule-size: 14px;
      /* The one vertical rhythm every gap and every section's own top padding is built from --
       * the art, the chips, the choice row, the stepper, and the pill all breathe by the same
       * amount, so nothing in the hero reads as an accident of whichever element happened to
       * need a number. */
      --kibble-rhythm: 14px;
    }
    :host(.kiosk) {
      --kibble-touch-target: 60px;
      --kibble-feed-button-height: 72px;
      --kibble-number-size: 42px;
      --kibble-feed-label-size: 22px;
      --kibble-status-size: 27px;
      --kibble-segment-size: 20px;
      --kibble-schedule-size: 17px;
    }
    ha-card {
      overflow: hidden;
      height: 100%;
      display: block;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .container {
      container-type: inline-size;
      height: 100%;
    }
    /* The alert strip: the card's own top edge, error-tinted, above the video. */
    .alert-banner {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0;
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, var(--card-background-color, #fff));
      border-bottom: 1px solid color-mix(in srgb, var(--error-color, #db4437) 36%, transparent);
      color: var(--primary-text-color);
      font-size: 13px;
      line-height: 1.35;
      font-weight: 500;
    }
    .alert-lines {
      flex: 1 1 auto;
      min-width: 0;
    }
    .alert-lines p {
      margin: 0;
    }
    .alert-lines p + p {
      margin-top: 4px;
    }
    .alert-clear {
      flex: 0 0 auto;
      min-width: 64px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1.5px solid color-mix(in srgb, var(--error-color, #db4437) 60%, transparent);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .alert-clear:focus-visible {
      outline: 2px solid var(--kibble-amber-dark, #de8a3a);
      outline-offset: 2px;
    }
    :host(.has-alert) .hero {
      border-top-left-radius: 0 !important;
      border-top-right-radius: 0 !important;
    }
    /* One column: the card is exactly as tall as its content, never a scroll box inside the
     * dashboard's own scroll. The two-column layout below boxes itself to the video instead.
     * Zero row gap on purpose: the video and the panel below it are one continuous card
     * surface, not two stacked tiles -- the hero's own square bottom corners (below) are what
     * make that continuity read as intentional rather than a seam. Every panel/schedule gets
     * its own top padding instead, off the same --kibble-rhythm scale. */
    .root {
      display: grid;
      gap: 0;
      grid-template-columns: 1fr;
      grid-template-areas: "hero" "panel" "schedule";
    }
    /* .side only exists as a grid area at >= 960px container width -- display: contents
     * unwraps it entirely below that so .panel/.schedule-row place directly into .root's own
     * "panel"/"schedule" areas, exactly as if .side were never in the markup at all. The
     * @container (min-width: 960px) block below turns it back into a real grid container once
     * there is a second column for it to own. */
    .side {
      display: contents;
    }
    /* Always the stream's true aspect ratio -- --kibble-hero-aspect starts at the sane 16/9
     * default every real feeder stream actually is (main 1920x1080, sub 1280x720) and is
     * overwritten by _onMediaAspectChanged the moment kibble-live-hero reports the real
     * media size, so the box never guesses a ratio the video itself does not have. */
    .hero {
      grid-area: hero;
      position: relative;
      overflow: hidden;
      aspect-ratio: var(--kibble-hero-aspect, 16 / 9);
      background: #1c1c1c;
      /* Square where the panel continues directly below -- rounded only at the top, so the
       * video and the card's own surface read as one shape, not two abutted rectangles. */
      border-radius: var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0;
    }
    .hero-media {
      position: absolute;
      inset: 0;
    }
    /* Fills .hero exactly; kibble-live-hero never crops beyond this box on its own (it
     * object-fit: contains the actual video/image internally), so there is no object-fit to
     * set here -- it would do nothing anyway, since this child is a custom element, never a
     * replaced one. */
    .hero-media > * {
      display: block;
      width: 100%;
      height: 100%;
    }
    .hero-placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #bbb;
      font-size: 14px;
    }
    /* The live dot + latest cat + avatar: the one thing this restyle puts front and center --
     * "who has been by" belongs on the video itself, not buried in a footer row. */
    .hero-status {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: calc(100% - 56px);
      width: fit-content;
      padding: 5px 10px 5px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
    }
    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--kibble-live);
      flex: 0 0 auto;
    }
    .live-dot[hidden] {
      display: none;
    }
    .hero-status kibble-avatar {
      --kibble-avatar-size: 20px;
    }
    /* Visits waiting for a name, right under "who was seen": one tap opens the review queue. */
    .hero-review {
      position: absolute;
      top: 44px;
      left: 8px;
      font-size: 13px;
    }
    :host(.compact) .hero-review {
      display: none;
    }
    .hero-status-text {
      font-size: 13px;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .hero-status-text[data-tone="amber"] {
      color: var(--kibble-amber);
    }
    .hero-status-text[data-tone="error"] {
      color: var(--error-color, #ff8a80);
    }
    .gear-button {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.4);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      cursor: pointer;
    }
    /* Mirrors <kibble-live-hero>'s own controls/topbar fade (overlay-idle-changed, forwarded by
       _onHeroOverlayIdleChanged) since this button overlaps the hero's video from outside its
       shadow DOM and shares none of its CSS. No transition property outside the no-preference
       query, so a reduced-motion user's browser snaps the opacity instantly. */
    @media (prefers-reduced-motion: no-preference) {
      .gear-button {
        transition: opacity 200ms ease;
      }
    }
    .gear-button.idle-hidden {
      opacity: 0;
      pointer-events: none;
    }
    .name-chip {
      position: absolute;
      left: 12px;
      bottom: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
    }
    /* The one calm panel: the art, the chips (drawn inside kibble-bowl itself), the hopper
     * choice, the portion stepper, and the pill -- one shared content width and one left edge,
     * so the art's own centre lines up with the pill's. Never touched by the container queries
     * below: the same rule places it under the video on a narrow card and beside it on a wide
     * one, capped and centred either way so it never grows into a giant balloon on a big
     * screen. kibble-bowl is the one child allowed to shrink (flex: 1 1 auto) when the wide
     * layout's own height budget is tight; the controls beneath it never do. */
    .panel {
      grid-area: panel;
      display: flex;
      flex-direction: column;
      min-height: 0;
      gap: var(--kibble-rhythm);
      width: 100%;
      max-width: 340px;
      margin: 0 auto;
      box-sizing: border-box;
      padding: var(--kibble-rhythm) 16px calc(var(--kibble-rhythm) + 2px);
    }
    .bowl-art {
      flex: 1 1 auto;
      min-height: 0;
    }
    .controls {
      flex: none;
      display: flex;
      flex-direction: column;
      gap: var(--kibble-rhythm);
      width: 100%;
      container-type: inline-size;
      container-name: feed-controls;
    }
    .controls .picker-full {
      display: none;
    }
    .controls .picker-compact {
      display: block;
    }
    @container feed-controls (min-width: 280px) {
      .controls .picker-full {
        display: block;
      }
      .controls .picker-compact {
        display: none;
      }
    }
    /* One dual-hopper row: the hopper's label left, its stepper right. Both rows share one
     * column edge, so the steppers line up whatever the food names' lengths, and each row is
     * one control tall, so two rows plus the Hold button never grow the hero. */
    .hopper-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      column-gap: 12px;
    }
    .hopper-row-label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--kibble-segment-size);
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .schedule-row {
      grid-area: schedule;
      padding: var(--kibble-rhythm) 16px 6px;
    }
    :host(.compact) {
      --kibble-rhythm: 8px;
    }
    :host(.compact) .hero {
      aspect-ratio: auto;
      height: 80px;
    }
    :host(.compact) .hero-status-text {
      font-size: 12px;
    }

    /* 560-959px (dual-hopper: 560-1279px, see the two @container blocks below -- two stepper
     * rows plus the hold button need more height at the same video width, so dual mode keeps
     * this layout until there is room): the video is full width above ONE row -- the bowl art
     * and the feed controls side by side, vertically centred. .root itself stays the
     * single-column stacked grid (only .panel's own internal direction changes) since the
     * video still spans the whole card width in this tier, exactly like the narrower stacked
     * layout above it. Unconditional -- both hopper modes want a row here, only where they
     * leave it differs. */
    @container (min-width: 560px) {
      .panel {
        flex-direction: row;
        align-items: center;
        max-width: 640px;
      }
      .bowl-art {
        flex: 0 1 220px;
        max-width: 220px;
      }
      .controls {
        flex: 1 1 0%;
        width: auto;
        min-width: 0;
      }
    }
    /* >=1100px, single-hopper only (:host(.dual-hopper) gets the same rules at a higher
     * threshold, below): two real columns, video left, panel/schedule stacked right -- .panel
     * reverts to the vertical layout the narrower tiers use (undoing the 560px row above),
     * since it now has its own dedicated column instead of sitting below a full-width video.
     * The video column is ~63% of the card width at its own true ratio (.hero's aspect-ratio,
     * set above): that fixed width plus the aspect ratio gives it a definite, intrinsic
     * height, which is what actually sets the row's height -- align-self: start (rather than
     * the default stretch) keeps the box at exactly that height instead of being stretched to
     * match .side if the panel ever needs more room than the video does. .side keeps the
     * default stretch and matches whatever height that turns out to be; .bowl-art's own
     * flex: 1 1 auto; min-height: 0 (unchanged from the base rule below) is what actually
     * absorbs the difference, since it is the one flexible child in that column -- and
     * kibble-bowl.ts's own .art{min-height:0} is what lets it genuinely shrink that far
     * without kibble-bowl's non-shrinking .calibrated/.chips ever losing their own space.
     * 1100px, not 960px: below it the shrunk art drops under ~70px (measured ~22px at 960,
     * ~45px at 1024) -- legible chips are not enough on their own if the illustration above
     * them has shrunk to a speck, so single mode stays in the 560px row tier (where bowl-art
     * is sized from its own width, never height-squeezed) until there is room for both.
     * .panel's overflow-y: auto and .bowl-art's overflow: hidden are a last-resort safety net
     * for a combination this tight and single mode alone should essentially never reach. */
    @container (min-width: 1100px) {
      :host(:not(.dual-hopper)) .root {
        grid-template-columns: 63% 1fr;
        grid-template-rows: calc(100cqw * 0.63 / var(--kibble-hero-aspect, 1.7778));
        grid-template-areas: "hero side";
        height: auto;
        overflow: visible;
      }
      :host(:not(.dual-hopper)) .hero {
        grid-area: hero;
        align-self: start;
        border-radius: var(--ha-card-border-radius, 12px) 0 0 var(--ha-card-border-radius, 12px);
      }
      :host(:not(.dual-hopper)) .side {
        grid-area: side;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
      }
      :host(:not(.dual-hopper)) .panel {
        flex-direction: column;
        max-width: 340px;
        overflow-y: auto;
      }
      :host(:not(.dual-hopper)) .bowl-art {
        flex: 1 1 auto;
        max-width: none;
        overflow: hidden;
      }
      :host(:not(.dual-hopper)) .controls {
        flex: none;
        width: 100%;
      }
      :host(:not(.dual-hopper)) .panel,
      :host(:not(.dual-hopper)) .schedule-row {
        grid-area: unset;
      }
      :host(:not(.dual-hopper)) .schedule-row {
        align-self: start;
      }
    }
    /* >=1440px, dual-hopper only: identical layout to the single-hopper >=1100px tier above,
     * just a later threshold, for the same ~70px-minimum-art reason. Measured, not guessed: at
     * a true 16:9 video and 63% width, two stepper rows plus the hold button plus kibble-bowl's
     * own non-shrinking hopper-status chips (and, once calibration exists, its
     * calibrated-percent line) leave art around 183px at 960-1200px (comfortable) but the
     * SAME numbers only apply while dual stays in the row tier below -- once forced into this
     * column tier, dual needs noticeably more width than single before art clears ~70px again
     * (measured ~78px right at 1440, well under 70 at 1280) since it is negotiating for space
     * against a taller controls block (two stepper rows, not one). Below this threshold dual
     * mode stays in the 560px row tier above instead, where bowl-art is sized from its own
     * width and never height-squeezed at all. */
    @container (min-width: 1440px) {
      :host(.dual-hopper) .root {
        grid-template-columns: 63% 1fr;
        grid-template-rows: calc(100cqw * 0.63 / var(--kibble-hero-aspect, 1.7778));
        grid-template-areas: "hero side";
        height: auto;
        overflow: visible;
      }
      :host(.dual-hopper) .hero {
        grid-area: hero;
        align-self: start;
        border-radius: var(--ha-card-border-radius, 12px) 0 0 var(--ha-card-border-radius, 12px);
      }
      :host(.dual-hopper) .side {
        grid-area: side;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
      }
      :host(.dual-hopper) .panel {
        flex-direction: column;
        max-width: 340px;
        overflow-y: auto;
      }
      :host(.dual-hopper) .bowl-art {
        flex: 1 1 auto;
        max-width: none;
        overflow: hidden;
      }
      :host(.dual-hopper) .controls {
        flex: none;
        width: 100%;
      }
      :host(.dual-hopper) .panel,
      :host(.dual-hopper) .schedule-row {
        grid-area: unset;
      }
      :host(.dual-hopper) .schedule-row {
        align-self: start;
      }
    }
  `}};console.info(`%c KIBBLE-CARD %c ${Gd} `,"background:#43A96A;color:#10301D;font-weight:700","background:#10301D;color:#fff");customElements.define("kibble-card",Rl);window.customCards=window.customCards||[];window.customCards.push({type:"kibble-card",name:"Kibble",description:"The full daily control surface for a Kibble Petkit feeder: live camera, who's been by, feed, and schedule.",preview:!0});export{Rl as KibbleCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/async-directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
