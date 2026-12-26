var aS=Object.defineProperty;var rS=(r,e,i)=>e in r?aS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var st=(r,e,i)=>rS(r,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var bd={exports:{}},Sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y1;function sS(){if(y1)return Sl;y1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Sl.Fragment=e,Sl.jsx=i,Sl.jsxs=i,Sl}var S1;function oS(){return S1||(S1=1,bd.exports=sS()),bd.exports}var Nt=oS(),Ad={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M1;function lS(){if(M1)return ue;M1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(L){return L===null||typeof L!="object"?null:(L=y&&L[y]||L["@@iterator"],typeof L=="function"?L:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function D(L,j,yt){this.props=L,this.context=j,this.refs=S,this.updater=yt||T}D.prototype.isReactComponent={},D.prototype.setState=function(L,j){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,j,"setState")},D.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function C(){}C.prototype=D.prototype;function b(L,j,yt){this.props=L,this.context=j,this.refs=S,this.updater=yt||T}var z=b.prototype=new C;z.constructor=b,M(z,D.prototype),z.isPureReactComponent=!0;var H=Array.isArray;function R(){}var V={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function w(L,j,yt){var mt=yt.ref;return{$$typeof:r,type:L,key:j,ref:mt!==void 0?mt:null,props:yt}}function q(L,j){return w(L.type,j,L.props)}function ct(L){return typeof L=="object"&&L!==null&&L.$$typeof===r}function W(L){var j={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(yt){return j[yt]})}var K=/\/+/g;function X(L,j){return typeof L=="object"&&L!==null&&L.key!=null?W(""+L.key):j.toString(36)}function B(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(R,R):(L.status="pending",L.then(function(j){L.status==="pending"&&(L.status="fulfilled",L.value=j)},function(j){L.status==="pending"&&(L.status="rejected",L.reason=j)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function F(L,j,yt,mt,wt){var Yt=typeof L;(Yt==="undefined"||Yt==="boolean")&&(L=null);var zt=!1;if(L===null)zt=!0;else switch(Yt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(L.$$typeof){case r:case e:zt=!0;break;case v:return zt=L._init,F(zt(L._payload),j,yt,mt,wt)}}if(zt)return wt=wt(L),zt=mt===""?"."+X(L,0):mt,H(wt)?(yt="",zt!=null&&(yt=zt.replace(K,"$&/")+"/"),F(wt,j,yt,"",function(he){return he})):wt!=null&&(ct(wt)&&(wt=q(wt,yt+(wt.key==null||L&&L.key===wt.key?"":(""+wt.key).replace(K,"$&/")+"/")+zt)),j.push(wt)),1;zt=0;var Lt=mt===""?".":mt+":";if(H(L))for(var qt=0;qt<L.length;qt++)mt=L[qt],Yt=Lt+X(mt,qt),zt+=F(mt,j,yt,Yt,wt);else if(qt=E(L),typeof qt=="function")for(L=qt.call(L),qt=0;!(mt=L.next()).done;)mt=mt.value,Yt=Lt+X(mt,qt++),zt+=F(mt,j,yt,Yt,wt);else if(Yt==="object"){if(typeof L.then=="function")return F(B(L),j,yt,mt,wt);throw j=String(L),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return zt}function P(L,j,yt){if(L==null)return L;var mt=[],wt=0;return F(L,mt,"","",function(Yt){return j.call(yt,Yt,wt++)}),mt}function k(L){if(L._status===-1){var j=L._result,yt=j();yt.then(function(mt){(L._status===0||L._status===-1)&&(L._status=1,L._result=mt,yt.status===void 0&&(yt.status="fulfilled",yt.value=mt))},function(mt){(L._status===0||L._status===-1)&&(L._status=2,L._result=mt,yt.status===void 0&&(yt.status="rejected",yt.reason=mt))}),L._status===-1&&(L._status=0,L._result=yt)}if(L._status===1)return L._result.default;throw L._result}var it=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function ht(L){var j=V.T,yt={};yt.types=j!==null?j.types:null,V.T=yt;try{var mt=L(),wt=V.S;wt!==null&&wt(yt,mt),typeof mt=="object"&&mt!==null&&typeof mt.then=="function"&&mt.then(R,it)}catch(Yt){it(Yt)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),V.T=j}}function Et(L){var j=V.T;if(j!==null){var yt=j.types;yt===null?j.types=[L]:yt.indexOf(L)===-1&&yt.push(L)}else ht(Et.bind(null,L))}var Zt={map:P,forEach:function(L,j,yt){P(L,function(){j.apply(this,arguments)},yt)},count:function(L){var j=0;return P(L,function(){j++}),j},toArray:function(L){return P(L,function(j){return j})||[]},only:function(L){if(!ct(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return ue.Activity=p,ue.Children=Zt,ue.Component=D,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=b,ue.StrictMode=s,ue.Suspense=m,ue.ViewTransition=_,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,ue.__COMPILER_RUNTIME={__proto__:null,c:function(L){return V.H.useMemoCache(L)}},ue.addTransitionType=Et,ue.cache=function(L){return function(){return L.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(L,j,yt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var mt=M({},L.props),wt=L.key;if(j!=null)for(Yt in j.key!==void 0&&(wt=""+j.key),j)!N.call(j,Yt)||Yt==="key"||Yt==="__self"||Yt==="__source"||Yt==="ref"&&j.ref===void 0||(mt[Yt]=j[Yt]);var Yt=arguments.length-2;if(Yt===1)mt.children=yt;else if(1<Yt){for(var zt=Array(Yt),Lt=0;Lt<Yt;Lt++)zt[Lt]=arguments[Lt+2];mt.children=zt}return w(L.type,wt,mt)},ue.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},ue.createElement=function(L,j,yt){var mt,wt={},Yt=null;if(j!=null)for(mt in j.key!==void 0&&(Yt=""+j.key),j)N.call(j,mt)&&mt!=="key"&&mt!=="__self"&&mt!=="__source"&&(wt[mt]=j[mt]);var zt=arguments.length-2;if(zt===1)wt.children=yt;else if(1<zt){for(var Lt=Array(zt),qt=0;qt<zt;qt++)Lt[qt]=arguments[qt+2];wt.children=Lt}if(L&&L.defaultProps)for(mt in zt=L.defaultProps,zt)wt[mt]===void 0&&(wt[mt]=zt[mt]);return w(L,Yt,wt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(L){return{$$typeof:h,render:L}},ue.isValidElement=ct,ue.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:k}},ue.memo=function(L,j){return{$$typeof:g,type:L,compare:j===void 0?null:j}},ue.startTransition=ht,ue.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},ue.use=function(L){return V.H.use(L)},ue.useActionState=function(L,j,yt){return V.H.useActionState(L,j,yt)},ue.useCallback=function(L,j){return V.H.useCallback(L,j)},ue.useContext=function(L){return V.H.useContext(L)},ue.useDebugValue=function(){},ue.useDeferredValue=function(L,j){return V.H.useDeferredValue(L,j)},ue.useEffect=function(L,j){return V.H.useEffect(L,j)},ue.useEffectEvent=function(L){return V.H.useEffectEvent(L)},ue.useId=function(){return V.H.useId()},ue.useImperativeHandle=function(L,j,yt){return V.H.useImperativeHandle(L,j,yt)},ue.useInsertionEffect=function(L,j){return V.H.useInsertionEffect(L,j)},ue.useLayoutEffect=function(L,j){return V.H.useLayoutEffect(L,j)},ue.useMemo=function(L,j){return V.H.useMemo(L,j)},ue.useOptimistic=function(L,j){return V.H.useOptimistic(L,j)},ue.useReducer=function(L,j,yt){return V.H.useReducer(L,j,yt)},ue.useRef=function(L){return V.H.useRef(L)},ue.useState=function(L){return V.H.useState(L)},ue.useSyncExternalStore=function(L,j,yt){return V.H.useSyncExternalStore(L,j,yt)},ue.useTransition=function(){return V.H.useTransition()},ue.version="19.3.1",ue}var E1;function tp(){return E1||(E1=1,Ad.exports=lS()),Ad.exports}var Un=tp(),Cd={exports:{}},Ml={},Rd={exports:{}},wd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T1;function cS(){return T1||(T1=1,(function(r){function e(B,F){var P=B.length;B.push(F);t:for(;0<P;){var k=P-1>>>1,it=B[k];if(0<l(it,F))B[k]=F,B[P]=it,P=k;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var F=B[0],P=B.pop();if(P!==F){B[0]=P;t:for(var k=0,it=B.length,ht=it>>>1;k<ht;){var Et=2*(k+1)-1,Zt=B[Et],L=Et+1,j=B[L];if(0>l(Zt,P))L<it&&0>l(j,Zt)?(B[k]=j,B[L]=P,k=L):(B[k]=Zt,B[Et]=P,k=Et);else if(L<it&&0>l(j,P))B[k]=j,B[L]=P,k=L;else break t}}return F}function l(B,F){var P=B.sortIndex-F.sortIndex;return P!==0?P:B.id-F.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],g=[],v=1,p=null,_=3,y=!1,E=!1,T=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function b(B){for(var F=i(g);F!==null;){if(F.callback===null)s(g);else if(F.startTime<=B)s(g),F.sortIndex=F.expirationTime,e(m,F);else break;F=i(g)}}function z(B){if(T=!1,b(B),!E)if(i(m)!==null)E=!0,H||(H=!0,ct());else{var F=i(g);F!==null&&X(z,F.startTime-B)}}var H=!1,R=-1,V=5,N=-1;function w(){return M?!0:!(r.unstable_now()-N<V)}function q(){if(M=!1,H){var B=r.unstable_now();N=B;var F=!0;try{t:{E=!1,T&&(T=!1,D(R),R=-1),y=!0;var P=_;try{e:{for(b(B),p=i(m);p!==null&&!(p.expirationTime>B&&w());){var k=p.callback;if(typeof k=="function"){p.callback=null,_=p.priorityLevel;var it=k(p.expirationTime<=B);if(B=r.unstable_now(),typeof it=="function"){p.callback=it,b(B),F=!0;break e}p===i(m)&&s(m),b(B)}else s(m);p=i(m)}if(p!==null)F=!0;else{var ht=i(g);ht!==null&&X(z,ht.startTime-B),F=!1}}break t}finally{p=null,_=P,y=!1}F=void 0}}finally{F?ct():H=!1}}}var ct;if(typeof C=="function")ct=function(){C(q)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,K=W.port2;W.port1.onmessage=q,ct=function(){K.postMessage(null)}}else ct=function(){S(q,0)};function X(B,F){R=S(function(){B(r.unstable_now())},F)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(B){switch(_){case 1:case 2:case 3:var F=3;break;default:F=_}var P=_;_=F;try{return B()}finally{_=P}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(B,F){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var P=_;_=B;try{return F()}finally{_=P}},r.unstable_scheduleCallback=function(B,F,P){var k=r.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?k+P:k):P=k,B){case 1:var it=-1;break;case 2:it=250;break;case 5:it=1073741823;break;case 4:it=1e4;break;default:it=5e3}return it=P+it,B={id:v++,callback:F,priorityLevel:B,startTime:P,expirationTime:it,sortIndex:-1},P>k?(B.sortIndex=P,e(g,B),i(m)===null&&B===i(g)&&(T?(D(R),R=-1):T=!0,X(z,P-k))):(B.sortIndex=it,e(m,B),E||y||(E=!0,H||(H=!0,ct()))),B},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(B){var F=_;return function(){var P=_;_=F;try{return B.apply(this,arguments)}finally{_=P}}}})(wd)),wd}var b1;function uS(){return b1||(b1=1,Rd.exports=cS()),Rd.exports}var Dd={exports:{}},Qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A1;function fS(){if(A1)return Qn;A1=1;var r=tp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:v,containerInfo:p,implementation:_}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Qn.browser=function(v){return{$$typeof:u,_reason:v}},Qn.createPortal=function(v,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,_)},Qn.flushSync=function(v){var p=m.T,_=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=p,s.p=_,s.d.f()}},Qn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Qn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Qn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,T=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:y,integrity:E,fetchPriority:T,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Qn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Qn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin);s.d.L(v,_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Qn.preloadModule=function(v,p){if(typeof v=="string")if(p){var _=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Qn.requestFormReset=function(v){s.d.r(v)},Qn.unstable_batchedUpdates=function(v,p){return v(p)},Qn.useFormState=function(v,p,_){return m.H.useFormState(v,p,_)},Qn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var C1;function hS(){if(C1)return Dd.exports;C1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Dd.exports=fS(),Dd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R1;function dS(){if(R1)return Ml;R1=1;var r=uS(),e=tp(),i=hS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,o=f;break}if(A===o){x=!0,o=c,a=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===a){x=!0,a=f,o=c;break}if(A===o){x=!0,o=f,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,o))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,D=null;function C(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function b(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(S=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var R=Object.assign,V=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),X=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),it=Symbol.for("react.lazy"),ht=Symbol.for("react.activity"),Et=Symbol.for("react.legacy_hidden"),Zt=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),yt=Symbol.iterator;function mt(t){return t===null||typeof t!="object"?null:(t=yt&&t[yt]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Symbol.for("react.client.reference");function Yt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===wt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case W:return"Profiler";case ct:return"StrictMode";case F:return"Suspense";case P:return"SuspenseList";case ht:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case X:return t.displayName||"Context";case K:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case k:return n=t.displayName||null,n!==null?n:Yt(t.type)||"Memo";case it:n=t._payload,t=t._init;try{return Yt(t(n))}catch{}}return null}var zt=Array.isArray,Lt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he={pending:!1,data:null,method:null,action:null},Z=[],Rn=-1;function de(t){return{current:t}}function ne(t){0>Rn||(t.current=Z[Rn],Z[Rn]=null,Rn--)}function Ot(t,n){Rn++,Z[Rn]=t.current,t.current=n}var we=de(null),Kt=de(null),I=de(null),U=de(null);function ot(t,n){switch(Ot(I,n),Ot(Kt,t),Ot(we,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?wv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=wv(n),t=Dv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(we),Ot(we,t)}function Mt(){ne(we),ne(Kt),ne(I)}function At(t){var n=t.memoizedState;n!==null&&(Js._currentValue=n.memoizedState,Ot(U,t)),n=we.current;var a=Dv(n,t.type);n!==a&&(Ot(Kt,t),Ot(we,a))}function St(t){Kt.current===t&&(ne(we),ne(Kt)),U.current===t&&(ne(U),Js._currentValue=he)}var Jt,It;function Vt(t){if(Jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Jt=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jt+t+It}var be=!1;function Rt(t,n){if(!t||be)return"";be=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Pt){var J=Pt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Pt){J=Pt}_t=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){J=Pt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Pt){if(Pt&&J&&typeof Pt.stack=="string")return[Pt.stack,J.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var G=x.split(`
`),tt=A.split(`
`);for(c=o=0;o<G.length&&!G[o].includes("DetermineComponentFrameRoot");)o++;for(;c<tt.length&&!tt[c].includes("DetermineComponentFrameRoot");)c++;if(o===G.length||c===tt.length)for(o=G.length-1,c=tt.length-1;1<=o&&0<=c&&G[o]!==tt[c];)c--;for(;1<=o&&0<=c;o--,c--)if(G[o]!==tt[c]){if(o!==1||c!==1)do if(o--,c--,0>c||G[o]!==tt[c]){var lt=`
`+G[o].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=o&&0<=c);break}}}finally{be=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Rt(t.type,!1);case 11:return Rt(t.type.render,!1);case 1:return Rt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function re(t){try{var n="",a=null;do n+=jt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var oe=Object.prototype.hasOwnProperty,Wt=r.unstable_scheduleCallback,Ee=r.unstable_cancelCallback,me=r.unstable_shouldYield,Ye=r.unstable_requestPaint,Q=r.unstable_now,Gt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,Tt=r.unstable_UserBlockingPriority,Ht=r.unstable_NormalPriority,kt=r.unstable_LowPriority,pe=r.unstable_IdlePriority,ln=r.log,Pn=r.unstable_setDisableYieldValue,Ne=null,sn=null;function zn(t){if(typeof ln=="function"&&Pn(t),sn&&typeof sn.setStrictMode=="function")try{sn.setStrictMode(Ne,t)}catch{}}var Kn=Math.clz32?Math.clz32:Do,ql=Math.log,pa=Math.LN2;function Do(t){return t>>>=0,t===0?32:31-(ql(t)/pa|0)|0}var Ur=256,Lr=262144,ma=4194304;function Ji(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ga(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~f,o!==0?c=Ji(o):(x&=A,x!==0?c=Ji(x):a||(a=A&~t,a!==0&&(c=Ji(a))))):(A=o&~f,A!==0?c=Ji(A):x!==0?c=Ji(x):a||(a=o&~t,a!==0&&(c=Ji(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Xa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Uo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Kn(a),c=1<<o;n|=t[o],a&=~c}return n}function Ju(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xl(){var t=ma;return ma<<=1,(ma&62914560)===0&&(ma=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Nr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function $u(t,n,a,o,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,G=t.expirationTimes,tt=t.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Kn(a),_t=1<<lt;A[lt]=0,G[lt]=-1;var J=tt[lt];if(J!==null)for(tt[lt]=null,lt=0;lt<J.length;lt++){var rt=J[lt];rt!==null&&(rt.lane&=-536870913)}a&=~_t}o!==0&&Wl(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Wl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Kn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function O(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Kn(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function et(t,n){var a=n&-n;return a=(a&42)!==0?1:ft(a),(a&(t.suspendedLanes|n))!==0?0:a}function ft(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function dt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function nt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:d1(t.type))}function Ct(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Ut=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ut,Bt="__reactProps$"+Ut,ie="__reactContainer$"+Ut,le="__reactEvents$"+Ut,ee="__reactListeners$"+Ut,Oe="__reactHandles$"+Ut,ze="__reactResources$"+Ut,en="__reactMarker$"+Ut,Je="__reactLoad$"+Ut;function Ae(t){delete t[Dt],delete t[Bt],delete t[ee],delete t[Oe]}function $t(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Yv(t);t!==null;){if(a=t[Dt])return a;t=Yv(t)}return n}t=a,a=t.parentNode}return null}function cn(t){if(t=t[Dt]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function De(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Bn(t){var n=t[ze];return n||(n=t[ze]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function on(t){t[en]=!0}function Jn(t){t[Je]=void 0}var Wa=new Set,$e={};function Mn(t,n){wn(t,n),wn(t+"Capture",n)}function wn(t,n){for($e[t]=n,t=0;t<n.length;t++)Wa.add(n[t])}var kn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qn={},ms={};function va(t){return oe.call(ms,t)?!0:oe.call(qn,t)?!1:kn.test(t)?ms[t]=!0:(qn[t]=!0,!1)}var Fe=!1;function mp(){var t=Fe;return Fe=!1,t}function Yl(t,n,a){if(va(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function _a(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function mi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function gp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function T_(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function tf(t){if(!t._valueTracker){var n=gp(t)?"checked":"value";t._valueTracker=T_(t,n,""+t[n])}}function vp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=gp(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var b_=/[\n"\\]/g;function Ci(t){return t.replace(b_,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ef(t,n,a,o,c,f,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+mi(n)):t.value!==""+mi(n)&&(t.value=""+mi(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?nf(t,mi(t.value)):nf(t,mi(n)):a!=null?nf(t,mi(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+mi(A):t.removeAttribute("name")}function _p(t,n,a,o,c,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){tf(t);return}a=a!=null?""+mi(a):"",n=n!=null?""+mi(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),tf(t)}function nf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function gs(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+mi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function xp(t,n,a){if(n!=null&&(n=""+mi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+mi(a):""}function yp(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(zt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=mi(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),tf(t)}function vs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var A_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sp(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||A_.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Mp(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Fe=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(Sp(t,c,o),Fe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Sp(t,f,n[f])}function af(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var C_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),R_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(t){return R_.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function $i(){}var rf=null;function sf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _s=null,xs=null;function Ep(t){var n=cn(t);if(n&&(t=n.stateNode)){var a=t[Bt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ef(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Bt]||null;if(!c)throw Error(s(90));ef(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&vp(o)}break t;case"textarea":xp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&gs(t,!!a.multiple,n,!1)}}}var of=!1;function Tp(t,n,a){if(of)return t(n,a);of=!0;try{var o=t(n);return o}finally{if(of=!1,(_s!==null||xs!==null)&&(jc(),_s&&(n=_s,t=xs,xs=_s=null,Ep(n),t)))for(n=0;n<t.length;n++)Ep(t[n])}}function No(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Bt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lf=!1;if(xa)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){lf=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{lf=!1}var Ya=null,cf=null,Ql=null;function bp(){if(Ql)return Ql;var t,n=cf,a=n.length,o,c="value"in Ya?Ya.value:Ya.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(o=1;o<=x&&n[a-o]===c[f-o];o++);return Ql=c.slice(t,1<o?1-o:void 0)}function Kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Ap(){return!1}function ii(t){function n(a,o,c,f,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Ap,this.isPropagationStopped=Ap,this}return R(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=ii(Za),Po=R({},Za,{view:0,detail:0}),w_=ii(Po),uf,ff,zo,tc=R({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:df,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(uf=t.screenX-zo.screenX,ff=t.screenY-zo.screenY):ff=uf=0,zo=t),uf)},movementY:function(t){return"movementY"in t?t.movementY:ff}}),Cp=ii(tc),D_=R({},tc,{dataTransfer:0}),U_=ii(D_),L_=R({},Po,{relatedTarget:0}),hf=ii(L_),N_=R({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),O_=ii(N_),P_=R({},Za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),z_=ii(P_),B_=R({},Za,{data:0}),Rp=ii(B_),F_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},I_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},H_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function V_(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=H_[t])?!!n[t]:!1}function df(){return V_}var G_=R({},Po,{key:function(t){if(t.key){var n=F_[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?I_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:df,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),k_=ii(G_),q_=R({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wp=ii(q_),X_=R({},Za,{submitter:0}),W_=ii(X_),Y_=R({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:df}),Z_=ii(Y_),j_=R({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Q_=ii(j_),K_=R({},tc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),J_=ii(K_),$_=R({},Za,{newState:0,oldState:0,source:0}),tx=ii($_),ex=[9,13,27,32],pf=xa&&"CompositionEvent"in window,Bo=null;xa&&"documentMode"in document&&(Bo=document.documentMode);var nx=xa&&"TextEvent"in window&&!Bo,Dp=xa&&(!pf||Bo&&8<Bo&&11>=Bo),Up=" ",Lp=!1;function Np(t,n){switch(t){case"keyup":return ex.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Op(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ys=!1;function ix(t,n){switch(t){case"compositionend":return Op(n);case"keypress":return n.which!==32?null:(Lp=!0,Up);case"textInput":return t=n.data,t===Up&&Lp?null:t;default:return null}}function ax(t,n){if(ys)return t==="compositionend"||!pf&&Np(t,n)?(t=bp(),Ql=cf=Ya=null,ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dp&&n.locale!=="ko"?null:n.data;default:return null}}var rx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!rx[t.type]:n==="textarea"}function zp(t,n,a,o){_s?xs?xs.push(o):xs=[o]:_s=o,n=eu(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Fo=null,Io=null;function sx(t){Ev(t,0)}function ec(t){var n=De(t);if(vp(n))return t}function Bp(t,n){if(t==="change")return n}var Fp=!1;if(xa){var mf;if(xa){var gf="oninput"in document;if(!gf){var Ip=document.createElement("div");Ip.setAttribute("oninput","return;"),gf=typeof Ip.oninput=="function"}mf=gf}else mf=!1;Fp=mf&&(!document.documentMode||9<document.documentMode)}function Hp(){Fo&&(Fo.detachEvent("onpropertychange",Vp),Io=Fo=null)}function Vp(t){if(t.propertyName==="value"&&ec(Io)){var n=[];zp(n,Io,t,sf(t)),Tp(sx,n)}}function ox(t,n,a){t==="focusin"?(Hp(),Fo=n,Io=a,Fo.attachEvent("onpropertychange",Vp)):t==="focusout"&&Hp()}function lx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ec(Io)}function cx(t,n){if(t==="click")return ec(n)}function ux(t,n){if(t==="input"||t==="change")return ec(n)}function fx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var gi=typeof Object.is=="function"?Object.is:fx;function Ho(t,n){if(gi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!oe.call(n,c)||!gi(t[c],n[c]))return!1}return!0}function vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Gp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function kp(t,n){var a=Gp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gp(a)}}function qp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Xp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vf(t.document)}return n}function _f(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var hx=xa&&"documentMode"in document&&11>=document.documentMode,Ss=null,xf=null,Vo=null,yf=!1;function Wp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;yf||Ss==null||Ss!==vf(o)||(o=Ss,"selectionStart"in o&&_f(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Vo&&Ho(Vo,o)||(Vo=o,o=eu(xf,"onSelect"),0<o.length&&(n=new $l("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Ss)))}function Or(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ms={animationend:Or("Animation","AnimationEnd"),animationiteration:Or("Animation","AnimationIteration"),animationstart:Or("Animation","AnimationStart"),transitionrun:Or("Transition","TransitionRun"),transitionstart:Or("Transition","TransitionStart"),transitioncancel:Or("Transition","TransitionCancel"),transitionend:Or("Transition","TransitionEnd")},Sf={},Yp={};xa&&(Yp=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Pr(t){if(Sf[t])return Sf[t];if(!Ms[t])return t;var n=Ms[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Yp)return Sf[t]=n[a];return t}var Zp=Pr("animationend"),jp=Pr("animationiteration"),Qp=Pr("animationstart"),dx=Pr("transitionrun"),px=Pr("transitionstart"),mx=Pr("transitioncancel"),Kp=Pr("transitionend"),Jp=new Map,Mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mf.push("scrollEnd");function Fi(t,n){Jp.set(t,n),Mn(n,[t])}var gx=0;function ya(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=gx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function $p(t){if(t==null||typeof t=="string")return t;var n=null,a=Gs;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Sa(t,n){return t=$p(t),n=$p(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ri=[],Es=0,Ef=0;function ic(){for(var t=Es,n=Ef=Es=0;n<t;){var a=Ri[n];Ri[n++]=null;var o=Ri[n];Ri[n++]=null;var c=Ri[n];Ri[n++]=null;var f=Ri[n];if(Ri[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}f!==0&&tm(a,c,f)}}function ac(t,n,a,o){Ri[Es++]=t,Ri[Es++]=n,Ri[Es++]=a,Ri[Es++]=o,Ef|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Tf(t,n,a,o){return ac(t,n,a,o),rc(t)}function zr(t,n){return ac(t,null,null,n),rc(t)}function tm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Kn(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function rc(t){if(50<cl)throw cl=0,Zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ts={};function vx(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(t,n,a,o){return new vx(t,n,a,o)}function bf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ma(t,n){var a=t.alternate;return a===null?(a=ci(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function em(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function sc(t,n,a,o,c,f){var x=0;if(o=t,typeof o=="function")bf(o)&&(x=1);else if(typeof o=="string")x=Xy(t,a,we.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case ht:return t=ci(31,a,n,c),t.elementType=ht,t.lanes=f,t;case q:return Br(a.children,c,f,n);case ct:x=8,c|=24;break;case W:return t=ci(12,a,n,c|2),t.elementType=W,t.lanes=f,t;case F:return t=ci(13,a,n,c),t.elementType=F,t.lanes=f,t;case P:return t=ci(19,a,n,c),t.elementType=P,t.lanes=f,t;case Et:case L:return t=c|32,t=ci(30,a,n,t),t.elementType=L,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case X:x=10;break t;case K:x=9;break t;case B:x=11;break t;case k:x=14;break t;case it:x=16,o=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=ci(x,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Br(t,n,a,o){return t=ci(7,t,o,n),t.lanes=a,t}function Af(t,n,a){return t=ci(6,t,null,n),t.lanes=a,t}function nm(t){var n=ci(18,null,null,0);return n.stateNode=t,n}function Cf(t,n,a){return n=ci(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var im=new WeakMap;function wi(t,n){if(typeof t=="object"&&t!==null){var a=im.get(t);return a!==void 0?a:(n={value:t,source:n,stack:re(n)},im.set(t,n),n)}return{value:t,source:n,stack:re(n)}}var bs=[],As=0,oc=null,Go=0,Di=[],Ui=0,ja=null,ta=1,ea="";function Ea(t,n){bs[As++]=Go,bs[As++]=oc,oc=t,Go=n}function am(t,n,a){Di[Ui++]=ta,Di[Ui++]=ea,Di[Ui++]=ja,ja=t;var o=ta;t=ea;var c=32-Kn(o)-1;o&=~(1<<c),a+=1;var f=32-Kn(n)+c;if(30<f){var x=c-c%5;f=(o&(1<<x)-1).toString(32),o>>=x,c-=x,ta=1<<32-Kn(n)+c|a<<c|o,ea=f+t}else ta=1<<f|a<<c|o,ea=t}function lc(t){t.return!==null&&(Ea(t,1),am(t,1,0))}function Rf(t){for(;t===oc;)oc=bs[--As],bs[As]=null,Go=bs[--As],bs[As]=null;for(;t===ja;)ja=Di[--Ui],Di[Ui]=null,ea=Di[--Ui],Di[Ui]=null,ta=Di[--Ui],Di[Ui]=null}function rm(t,n){Di[Ui++]=ta,Di[Ui++]=ea,Di[Ui++]=ja,ta=n.id,ea=n.overflow,ja=t}var Fn=null,nn=null,ye=!1,Qa=null,Li=!1,wf=Error(s(519));function Ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(wi(n,t)),wf}function sm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Dt]=t,n[Bt]=o,a){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)Re(fl[a],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),_p(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),yp(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Cv(n.textContent,a)?(o.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),o.onScroll!=null&&Re("scroll",n),o.onScrollEnd!=null&&Re("scrollend",n),o.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||Ka(t,!0)}function cc(t){for(Fn=t.return;Fn;)switch(Fn.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Fn=Fn.return}}function Cs(t){if(t!==Fn)return!1;if(!ye)return cc(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||rd(t.type,t.memoizedProps)),a=!a),a&&nn&&Ka(t),cc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));nn=Wv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));nn=Wv(t)}else n===27?(n=nn,dr(t.type)?(t=pd,pd=null,nn=t):nn=n):nn=Fn?Oi(t.stateNode.nextSibling):null;return!0}function Fr(){nn=Fn=null,ye=!1}function Df(){var t=Qa;return t!==null&&(hi===null?hi=t:hi.push.apply(hi,t),Qa=null),t}function ko(t){Qa===null?Qa=[t]:Qa.push(t)}var Uf=de(null),Ir=null,Ta=null;function Ja(t,n,a){Ot(Uf,n._currentValue),n._currentValue=a}function ba(t){t._currentValue=Uf.current,ne(Uf)}function uc(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=c;for(var G=0;G<n.length;G++)if(A.context===n[G]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),uc(f.return,a,t),o||(x=null);break t}f=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),uc(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),uc(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hr(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;gi(c.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(c===U.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Js):t=[Js])}c=c.return}return t!==null&&Lf(n,t,a,o),n.flags|=262144,t!==null}function fc(t){for(t=t.firstContext;t!==null;){if(!gi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Vr(t){Ir=t,Ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Xn(t){return om(Ir,t)}function hc(t,n){return Ir===null&&Vr(t),om(t,n)}function om(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ta===null){if(t===null)throw Error(s(308));Ta=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ta=Ta.next=n;return a}var _x=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},xx=r.unstable_scheduleCallback,yx=r.unstable_NormalPriority,En={$$typeof:X,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nf(){return{controller:new _x,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&xx(yx,function(){t.controller.abort()})}function lm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var Xo=null;function Sx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Of=0,Gr=0,Rs=null;function Mx(t,n){if(Wo===null){var a=Wo=[];Of=0,Gr=Qh(),Rs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Of++,n.then(cm,cm),n}function cm(){if(--Of===0&&(Xo=null,Wo!==null)){Rs!==null&&(Rs.status="fulfilled");var t=Wo;Wo=null,Gr=0,Rs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ex(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var um=Lt.S;Lt.S=function(t,n){if(nv=Q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Mx(t,n),Xo!==null)for(var a=Ws;a!==null;)lm(a,Xo),a=a.next;if(a=t.types,a!==null){for(var o=Ws;o!==null;)lm(o,a),o=o.next;if(Gr!==0){o=Xo,o===null&&(o=Xo=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}um!==null&&um(t,n)};var kr=de(null);function Pf(){var t=kr.current;return t!==null?t:tn.pooledCache}function dc(t,n){n===null?Ot(kr,kr.current):Ot(kr,n.pool)}function fm(){var t=Pf();return t===null?null:{parent:En._currentValue,pool:t}}var ws=Error(s(460)),zf=Error(s(474)),pc=Error(s(542)),mc={then:function(){}};function hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function dm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,mm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then($i,$i);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,mm(t),t}throw Xr=n,ws}}function qr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xr=a,ws):a}}var Xr=null;function pm(){if(Xr===null)throw Error(s(459));var t=Xr;return Xr=null,t}function mm(t){if(t===ws||t===pc)throw Error(s(483))}var Ds=null,Yo=0;function gc(t){var n=Yo;return Yo+=1,Ds===null&&(Ds=[]),dm(Ds,t,n)}function $a(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function vc(t,n){throw n.$$typeof===V?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function gm(t){function n($,Y){if(t){var at=$.deletions;at===null?($.deletions=[Y],$.flags|=16):at.push(Y)}}function a($,Y){if(!t)return null;for(;Y!==null;)n($,Y),Y=Y.sibling;return null}function o($){for(var Y=new Map;$!==null;)$.key===null?Y.set($.index,$):Y.set($.key,$),$=$.sibling;return Y}function c($,Y){return $=Ma($,Y),$.index=0,$.sibling=null,$}function f($,Y,at){return $.index=at,t?(at=$.alternate,at!==null?(at=at.index,at<Y?($.flags|=2,Y):at):($.flags|=134217730,Y)):($.flags|=1048576,Y)}function x($){return t&&$.alternate===null&&($.flags|=134217730),$}function A($,Y,at,vt){return Y===null||Y.tag!==6?(Y=Af(at,$.mode,vt),Y.return=$,Y):(Y=c(Y,at),Y.return=$,Y)}function G($,Y,at,vt){var Xt=at.type;return Xt===q?($=lt($,Y,at.props.children,vt,at.key),$a($,at),$):Y!==null&&(Y.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===it&&qr(Xt)===Y.type)?(Y=c(Y,at.props),$a(Y,at),Y.return=$,Y):(Y=sc(at.type,at.key,at.props,null,$.mode,vt),$a(Y,at),Y.return=$,Y)}function tt($,Y,at,vt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==at.containerInfo||Y.stateNode.implementation!==at.implementation?(Y=Cf(at,$.mode,vt),Y.return=$,Y):(Y=c(Y,at.children||[]),Y.return=$,Y)}function lt($,Y,at,vt,Xt){return Y===null||Y.tag!==7?(Y=Br(at,$.mode,vt,Xt),Y.return=$,Y):(Y=c(Y,at),Y.return=$,Y)}function _t($,Y,at){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=Af(""+Y,$.mode,at),Y.return=$,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case N:return at=sc(Y.type,Y.key,Y.props,null,$.mode,at),$a(at,Y),at.return=$,at;case w:return Y=Cf(Y,$.mode,at),Y.return=$,Y;case it:return Y=qr(Y),_t($,Y,at)}if(zt(Y)||mt(Y))return Y=Br(Y,$.mode,at,null),Y.return=$,Y;if(typeof Y.then=="function")return _t($,gc(Y),at);if(Y.$$typeof===X)return _t($,hc($,Y),at);vc($,Y)}return null}function J($,Y,at,vt){var Xt=Y!==null?Y.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return Xt!==null?null:A($,Y,""+at,vt);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case N:return at.key===Xt?G($,Y,at,vt):null;case w:return at.key===Xt?tt($,Y,at,vt):null;case it:return at=qr(at),J($,Y,at,vt)}if(zt(at)||mt(at))return Xt!==null?null:lt($,Y,at,vt,null);if(typeof at.then=="function")return J($,Y,gc(at),vt);if(at.$$typeof===X)return J($,Y,hc($,at),vt);vc($,at)}return null}function rt($,Y,at,vt,Xt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return $=$.get(at)||null,A(Y,$,""+vt,Xt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case N:return $=$.get(vt.key===null?at:vt.key)||null,G(Y,$,vt,Xt);case w:return $=$.get(vt.key===null?at:vt.key)||null,tt(Y,$,vt,Xt);case it:return vt=qr(vt),rt($,Y,at,vt,Xt)}if(zt(vt)||mt(vt))return $=$.get(at)||null,lt(Y,$,vt,Xt,null);if(typeof vt.then=="function")return rt($,Y,at,gc(vt),Xt);if(vt.$$typeof===X)return rt($,Y,at,hc(Y,vt),Xt);vc(Y,vt)}return null}function Pt($,Y,at,vt){for(var Xt=null,Le=null,te=Y,se=Y=0,An=null;te!==null&&se<at.length;se++){te.index>se?(An=te,te=null):An=te.sibling;var Pe=J($,te,at[se],vt);if(Pe===null){te===null&&(te=An);break}t&&te&&Pe.alternate===null&&n($,te),Y=f(Pe,Y,se),Le===null?Xt=Pe:Le.sibling=Pe,Le=Pe,te=An}if(se===at.length)return a($,te),ye&&Ea($,se),Xt;if(te===null){for(;se<at.length;se++)te=_t($,at[se],vt),te!==null&&(Y=f(te,Y,se),Le===null?Xt=te:Le.sibling=te,Le=te);return ye&&Ea($,se),Xt}for(te=o(te);se<at.length;se++)An=rt(te,$,se,at[se],vt),An!==null&&(t&&(Pe=An.alternate,Pe!==null&&te.delete(Pe.key===null?se:Pe.key)),Y=f(An,Y,se),Le===null?Xt=An:Le.sibling=An,Le=An);return t&&te.forEach(function(_r){return n($,_r)}),ye&&Ea($,se),Xt}function Qt($,Y,at,vt){if(at==null)throw Error(s(151));for(var Xt=null,Le=null,te=Y,se=Y=0,An=null,Pe=at.next();te!==null&&!Pe.done;se++,Pe=at.next()){te.index>se?(An=te,te=null):An=te.sibling;var _r=J($,te,Pe.value,vt);if(_r===null){te===null&&(te=An);break}t&&te&&_r.alternate===null&&n($,te),Y=f(_r,Y,se),Le===null?Xt=_r:Le.sibling=_r,Le=_r,te=An}if(Pe.done)return a($,te),ye&&Ea($,se),Xt;if(te===null){for(;!Pe.done;se++,Pe=at.next())Pe=_t($,Pe.value,vt),Pe!==null&&(Y=f(Pe,Y,se),Le===null?Xt=Pe:Le.sibling=Pe,Le=Pe);return ye&&Ea($,se),Xt}for(te=o(te);!Pe.done;se++,Pe=at.next())Pe=rt(te,$,se,Pe.value,vt),Pe!==null&&(t&&(An=Pe.alternate,An!==null&&te.delete(An.key===null?se:An.key)),Y=f(Pe,Y,se),Le===null?Xt=Pe:Le.sibling=Pe,Le=Pe);return t&&te.forEach(function(iS){return n($,iS)}),ye&&Ea($,se),Xt}function ve($,Y,at,vt){if(typeof at=="object"&&at!==null&&at.type===q&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case N:t:{for(var Xt=at.key;Y!==null;){if(Y.key===Xt){if(Xt=at.type,Xt===q){if(Y.tag===7){a($,Y.sibling),vt=c(Y,at.props.children),$a(vt,at),vt.return=$,$=vt;break t}}else if(Y.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===it&&qr(Xt)===Y.type){a($,Y.sibling),vt=c(Y,at.props),$a(vt,at),vt.return=$,$=vt;break t}a($,Y);break}else n($,Y);Y=Y.sibling}at.type===q?(vt=Br(at.props.children,$.mode,vt,at.key),$a(vt,at),vt.return=$,$=vt):(vt=sc(at.type,at.key,at.props,null,$.mode,vt),$a(vt,at),vt.return=$,$=vt)}return x($);case w:t:{for(Xt=at.key;Y!==null;){if(Y.key===Xt)if(Y.tag===4&&Y.stateNode.containerInfo===at.containerInfo&&Y.stateNode.implementation===at.implementation){a($,Y.sibling),vt=c(Y,at.children||[]),vt.return=$,$=vt;break t}else{a($,Y);break}else n($,Y);Y=Y.sibling}vt=Cf(at,$.mode,vt),vt.return=$,$=vt}return x($);case it:return at=qr(at),ve($,Y,at,vt)}if(zt(at))return Pt($,Y,at,vt);if(mt(at)){if(Xt=mt(at),typeof Xt!="function")throw Error(s(150));return at=Xt.call(at),Qt($,Y,at,vt)}if(typeof at.then=="function")return ve($,Y,gc(at),vt);if(at.$$typeof===X)return ve($,Y,hc($,at),vt);vc($,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,Y!==null&&Y.tag===6?(a($,Y.sibling),vt=c(Y,at),vt.return=$,$=vt):(a($,Y),vt=Af(at,$.mode,vt),vt.return=$,$=vt),x($)):a($,Y)}return function($,Y,at,vt){try{Yo=0;var Xt=ve($,Y,at,vt);return Ds=null,Xt}catch(te){if(te===ws||te===pc)throw te;var Le=ci(29,te,null,$.mode);return Le.lanes=vt,Le.return=$,Le}finally{}}}var Wr=gm(!0),vm=gm(!1),tr=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function er(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function nr(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ve&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=rc(t),tm(t,null,a),n}return ac(t,o,n,a),rc(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,O(t,a)}}function If(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Hf=!1;function jo(){if(Hf){var t=Rs;if(t!==null)throw t}}function Qo(t,n,a,o){Hf=!1;var c=t.updateQueue;tr=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var G=A,tt=G.next;G.next=null,x===null?f=tt:x.next=tt,x=G;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==x&&(A===null?lt.firstBaseUpdate=tt:A.next=tt,lt.lastBaseUpdate=G))}if(f!==null){var _t=c.baseState;x=0,lt=tt=G=null,A=f;do{var J=A.lane&-536870913,rt=J!==A.lane;if(rt?(Ue&J)===J:(o&J)===J){J!==0&&J===Gr&&(Hf=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Pt=t,Qt=A;J=n;var ve=a;switch(Qt.tag){case 1:if(Pt=Qt.payload,typeof Pt=="function"){_t=Pt.call(ve,_t,J);break t}_t=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Qt.payload,J=typeof Pt=="function"?Pt.call(ve,_t,J):Pt,J==null)break t;_t=R({},_t,J);break t;case 2:tr=!0}}J=A.callback,J!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[J]:rt.push(J))}else rt={lane:J,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(tt=lt=rt,G=_t):lt=lt.next=rt,x|=J;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;rt=A,A=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);lt===null&&(G=_t),c.baseState=G,c.firstBaseUpdate=tt,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),cr|=x,t.lanes=x,t.memoizedState=_t}}function _m(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function xm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)_m(a[t],n)}var ir=de(null),_c=de(0);function ym(t,n){t=Da,Ot(_c,t),Ot(ir,n),Da=t|n.baseLanes}function Vf(){Ot(_c,Da),Ot(ir,ir.current)}function Gf(){Da=_c.current,ne(ir),ne(_c)}var Wn=de(null),$n=null;function ar(t){var n=t.alternate;Ot(Yn,Yn.current&1),Ot(Wn,t),$n===null&&(n===null||ir.current!==null||n.memoizedState!==null)&&($n=t)}function kf(t){Ot(Yn,Yn.current),Ot(Wn,t),$n===null&&($n=t)}function Sm(t){t.tag===22?(Ot(Yn,Yn.current),Ot(Wn,t),$n===null&&($n=t)):rr()}function rr(){Ot(Yn,Yn.current),Ot(Wn,Wn.current)}function vi(t){ne(Wn),$n===t&&($n=null),ne(Yn)}var Yn=de(0);function Ko(t,n){Ot(Wn,Wn.current),Ot(Yn,n)}function qf(t){ne(Yn),ne(Wn),$n===t&&($n=null)}function xc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||hd(a)||dd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Aa=0,ge=null,Ze=null,Tn=null,yc=!1,Us=!1,Yr=!1,Sc=0,Jo=0,Ls=null,Tx=0;function gn(){throw Error(s(321))}function Xf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!gi(t[a],n[a]))return!1;return!0}function Wf(t,n,a,o,c,f){return Aa=f,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Lt.H=t===null||t.memoizedState===null?ag:rg,Yr=!1,f=a(o,c),Yr=!1,Us&&(f=Em(n,a,o,c)),Mm(t),f}function Mm(t){Lt.H=Rc;var n=Ze!==null&&Ze.next!==null;if(Aa=0,Tn=Ze=ge=null,yc=!1,Jo=0,Ls=null,n)throw Error(s(300));t===null||bn||(t=t.dependencies,t!==null&&fc(t)&&(bn=!0))}function Em(t,n,a,o){ge=t;var c=0;do{if(Us&&(Ls=null),Jo=0,Us=!1,25<=c)throw Error(s(301));if(c+=1,Tn=Ze=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Lt.H=Lx,f=n(a,o)}while(Us);return f}function bx(){var t=Lt.H,n=t.useState()[0];return n=typeof n.then=="function"?$o(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(ge.flags|=1024),n}function Yf(){var t=Sc!==0;return Sc=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function jf(t){if(yc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}yc=!1}Aa=0,Tn=Ze=ge=null,Us=!1,Jo=Sc=0,Ls=null}function ai(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?ge.memoizedState=Tn=t:Tn=Tn.next=t,Tn}function _n(){if(Ze===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=Tn===null?ge.memoizedState:Tn.next;if(n!==null)Tn=n,Ze=t;else{if(t===null)throw ge.alternate===null?Error(s(467)):Error(s(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},Tn===null?ge.memoizedState=Tn=t:Tn=Tn.next=t}return Tn}function Mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(t){var n=Jo;return Jo+=1,Ls===null&&(Ls=[]),t=dm(Ls,t,n),n=ge,(Tn===null?n.memoizedState:Tn.next)===null&&(n=n.alternate,Lt.H=n===null||n.memoizedState===null?ag:rg),t}function Ec(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $o(t);if(t.$$typeof===j)return;if(t.$$typeof===X)return Xn(t)}throw Error(s(438,String(t)))}function Qf(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=ge.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mc(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Zt;return n.index++,a}function Ca(t,n){return typeof n=="function"?n(t):n}function Tc(t){var n=_n();return Kf(n,Ze,t)}function Kf(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=x=null,G=null,tt=n,lt=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(Ue&_t)===_t:(Aa&_t)===_t){var J=tt.revertLane;if(J===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===Gr&&(lt=!0);else if((Aa&J)===J){tt=tt.next,J===Gr&&(lt=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},G===null?(A=G=_t,x=f):G=G.next=_t,ge.lanes|=J,cr|=J;_t=tt.action,Yr&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else J={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},G===null?(A=G=J,x=f):G=G.next=J,ge.lanes|=_t,cr|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(G===null?x=f:G.next=A,!gi(f,t.memoizedState)&&(bn=!0,lt&&(a=Rs,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=G,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Jf(t){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);gi(f,n.memoizedState)||(bn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Tm(t,n,a){var o=ge,c=_n(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!gi((Ze||c).memoizedState,a);if(x&&(c.memoizedState=a,bn=!0),c=c.queue,eh(Cm.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||x||Tn!==null&&(Tn.memoizedState.tag&1)!==0,Ns(t?9:8,{destroy:void 0},Am.bind(null,o,c,a,n),null),t){if(o.flags|=2048,tn===null)throw Error(s(349));f||(Aa&127)!==0||bm(o,n,a)}return a}function bm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=Mc(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Am(t,n,a,o){n.value=a,n.getSnapshot=o,Rm(n)&&wm(t)}function Cm(t,n,a){return a(function(){Rm(n)&&wm(t)})}function Rm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!gi(t,a)}catch{return!0}}function wm(t){var n=zr(t,2);n!==null&&di(n,t,2)}function $f(t){var n=ai();if(typeof t=="function"){var a=t;if(t=a(),Yr){zn(!0);try{a()}finally{zn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},n}function Dm(t,n,a,o){return t.baseState=a,Kf(t,Ze,typeof o=="function"?o:Ca)}function Ax(t,n,a,o,c){if(Cc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Lt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Um(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Um(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=Lt.T,x={};x.types=f!==null?f.types:null,Lt.T=x;try{var A=a(c,o),G=Lt.S;G!==null&&G(x,A),Lm(t,n,A)}catch(tt){th(t,n,tt)}finally{f!==null&&x.types!==null&&(f.types=x.types),Lt.T=f}}else try{f=a(c,o),Lm(t,n,f)}catch(tt){th(t,n,tt)}}function Lm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Nm(t,n,o)},function(o){return th(t,n,o)}):Nm(t,n,a)}function Nm(t,n,a){n.status="fulfilled",n.value=a,Om(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Um(t,a)))}function th(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Om(n),n=n.next;while(n!==o)}t.action=null}function Om(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Pm(t,n){return n}function zm(t,n){if(ye){var a=tn.formState;if(a!==null){t:{var o=ge;if(ye){if(nn){e:{for(var c=nn,f=Li;c.nodeType!==8;){if(!f){c=null;break e}if(c=Oi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){nn=Oi(c.nextSibling),o=c.data==="F!";break t}}Ka(o)}o=!1}o&&(n=a[0])}}return a=ai(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pm,lastRenderedState:n},a.queue=o,a=eg.bind(null,ge,o),o.dispatch=a,o=$f(!1),f=sh.bind(null,ge,!1,o.queue),o=ai(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=Ax.bind(null,ge,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function Bm(t){var n=_n();return Fm(n,Ze,t)}function Fm(t,n,a){if(n=Kf(t,n,Pm)[0],t=Tc(Ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=$o(n)}catch(x){throw x===ws?pc:x}else o=n;n=_n();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Ns(9,{destroy:void 0},Cx.bind(null,c,a),null)),[o,f,t]}function Cx(t,n){t.action=n}function Im(t){var n=_n(),a=Ze;if(a!==null)return Fm(n,a,t);_n(),n=n.memoizedState,a=_n();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Ns(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=ge.updateQueue,n===null&&(n=Mc(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Hm(){return _n().memoizedState}function bc(t,n,a,o){var c=ai();ge.flags|=t,c.memoizedState=Ns(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ac(t,n,a,o){var c=_n();o=o===void 0?null:o;var f=c.memoizedState.inst;Ze!==null&&o!==null&&Xf(o,Ze.memoizedState.deps)?c.memoizedState=Ns(n,f,a,o):(ge.flags|=t,c.memoizedState=Ns(1|n,f,a,o))}function Vm(t,n){bc(8390656,8,t,n)}function eh(t,n){Ac(2048,8,t,n)}function Rx(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=Mc(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Gm(t){var n=_n().memoizedState;return Rx({ref:n,nextImpl:t}),function(){if((Ve&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function km(t,n){return Ac(4,2,t,n)}function qm(t,n){return Ac(4,4,t,n)}function Xm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Wm(t,n,a){a=a!=null?a.concat([t]):null,Ac(4,4,Xm.bind(null,n,t),a)}function nh(){}function Ym(t,n){var a=_n();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Xf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Zm(t,n){var a=_n();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Xf(n,o[1]))return o[0];if(o=t(),Yr){zn(!0);try{t()}finally{zn(!1)}}return a.memoizedState=[o,n],o}function ih(t,n,a){return a===void 0||(Aa&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=av(),ge.lanes|=t,cr|=t,a)}function jm(t,n,a,o){return gi(a,n)?a:ir.current!==null?(t=ih(t,a,o),gi(t,n)||(bn=!0),t):(Aa&106)===0||(Aa&1073741824)!==0&&(Ue&261930)===0?(bn=!0,t.memoizedState=a):(t=av(),ge.lanes|=t,cr|=t,n)}function Qm(t,n,a,o,c){var f=qt.p;qt.p=f!==0&&8>f?f:8;var x=Lt.T,A={};A.types=x!==null?x.types:null,Lt.T=A,sh(t,!1,n,a);try{var G=c(),tt=Lt.S;if(tt!==null&&tt(A,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var lt=Ex(G,o);tl(t,n,lt,Si(t))}else tl(t,n,o,Si(t))}catch(_t){tl(t,n,{then:function(){},status:"rejected",reason:_t},Si())}finally{qt.p=f,x!==null&&A.types!==null&&(x.types=A.types),Lt.T=x}}function wx(){}function ah(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=Km(t).queue;Qm(t,c,n,he,a===null?wx:function(){return Jm(t),a(o)})}function Km(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:he,baseState:he,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:he},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Jm(t){var n=Km(t);n.next===null&&(n=t.alternate.memoizedState),tl(t,n.next.queue,{},Si())}function rh(){return Xn(Js)}function $m(){return _n().memoizedState}function tg(){return _n().memoizedState}function Dx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Si();t=er(a);var o=nr(n,t,a);o!==null&&(di(o,n,a),Zo(o,n,a)),n={cache:Nf()},t.payload=n;return}n=n.return}}function Ux(t,n,a){var o=Si();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cc(t)?ng(n,a):(a=Tf(t,n,a,o),a!==null&&(di(a,t,o),ig(a,n,o)))}function eg(t,n,a){var o=Si();tl(t,n,a,o)}function tl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cc(t))ng(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,a);if(c.hasEagerState=!0,c.eagerState=A,gi(A,x))return ac(t,n,c,0),tn===null&&ic(),!1}catch{}finally{}if(a=Tf(t,n,c,o),a!==null)return di(a,t,o),ig(a,n,o),!0}return!1}function sh(t,n,a,o){if(o={lane:2,revertLane:Qh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Cc(t)){if(n)throw Error(s(479))}else n=Tf(t,a,o,2),n!==null&&di(n,t,2)}function Cc(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function ng(t,n){Us=yc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function ig(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,O(t,a)}}var Rc={readContext:Xn,use:Ec,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},ag={readContext:Xn,use:Ec,useCallback:function(t,n){return ai().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:Vm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,bc(4194308,4,Xm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return bc(4194308,4,t,n)},useInsertionEffect:function(t,n){bc(4,2,t,n)},useMemo:function(t,n){var a=ai();n=n===void 0?null:n;var o=t();if(Yr){zn(!0);try{t()}finally{zn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=ai();if(a!==void 0){var c=a(n);if(Yr){zn(!0);try{a(n)}finally{zn(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=Ux.bind(null,ge,t),[o.memoizedState,t]},useRef:function(t){var n=ai();return t={current:t},n.memoizedState=t},useState:function(t){t=$f(t);var n=t.queue,a=eg.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:nh,useDeferredValue:function(t,n){var a=ai();return ih(a,t,n)},useTransition:function(){var t=$f(!1);return t=Qm.bind(null,ge,t.queue,!0,!1),ai().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=ge,c=ai();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(Ue&127)!==0||bm(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Vm(Cm.bind(null,o,f,t),[t]),o.flags|=2048,Ns(9,{destroy:void 0},Am.bind(null,o,f,a,n),null),a},useId:function(){var t=ai(),n=tn.identifierPrefix;if(ye){var a=ea,o=ta;a=(o&~(1<<32-Kn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Tx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:rh,useFormState:zm,useActionState:zm,useOptimistic:function(t){var n=ai();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sh.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:Qf,useCacheRefresh:function(){return ai().memoizedState=Dx.bind(null,ge)},useEffectEvent:function(t){var n=ai(),a={impl:t};return n.memoizedState=a,function(){if((Ve&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rg={readContext:Xn,use:Ec,useCallback:Ym,useContext:Xn,useEffect:eh,useImperativeHandle:Wm,useInsertionEffect:km,useLayoutEffect:qm,useMemo:Zm,useReducer:Tc,useRef:Hm,useState:function(){return Tc(Ca)},useDebugValue:nh,useDeferredValue:function(t,n){var a=_n();return jm(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Tc(Ca)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:Tm,useId:$m,useHostTransitionStatus:rh,useFormState:Bm,useActionState:Bm,useOptimistic:function(t,n){var a=_n();return Dm(a,Ze,t,n)},useMemoCache:Qf,useCacheRefresh:tg,useEffectEvent:Gm},Lx={readContext:Xn,use:Ec,useCallback:Ym,useContext:Xn,useEffect:eh,useImperativeHandle:Wm,useInsertionEffect:km,useLayoutEffect:qm,useMemo:Zm,useReducer:Jf,useRef:Hm,useState:function(){return Jf(Ca)},useDebugValue:nh,useDeferredValue:function(t,n){var a=_n();return Ze===null?ih(a,t,n):jm(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Jf(Ca)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:Tm,useId:$m,useHostTransitionStatus:rh,useFormState:Im,useActionState:Im,useOptimistic:function(t,n){var a=_n();return Ze!==null?Dm(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Qf,useCacheRefresh:tg,useEffectEvent:Gm};function oh(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:R({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var lh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Si(),c=er(o);c.payload=n,a!=null&&(c.callback=a),n=nr(t,c,o),n!==null&&(di(n,t,o),Zo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Si(),c=er(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=nr(t,c,o),n!==null&&(di(n,t,o),Zo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Si(),o=er(a);o.tag=2,n!=null&&(o.callback=n),n=nr(t,o,a),n!==null&&(di(n,t,a),Zo(n,t,a))}};function sg(t,n,a,o,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,o)||!Ho(c,f):!0}function og(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&lh.enqueueReplaceState(n,n.state,null)}function Zr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=R({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function lg(t){nc(t)}function cg(t){console.error(t)}function ug(t){nc(t)}function wc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function fg(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ch(t,n,a){return a=er(a),a.tag=3,a.payload={element:null},a.callback=function(){wc(t,n)},a}function hg(t){return t=er(t),t.tag=3,t}function dg(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){fg(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){fg(n,a,o),typeof c!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function Nx(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Hr(n,a,c,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return $n===null?Qc():a.alternate===null&&vn===0&&(vn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Yh(t,o,c)),!1;case 22:return a.flags|=65536,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Yh(t,o,c)),!1}throw Error(s(435,a.tag))}return Yh(t,o,c),Qc(),!1}if(ye)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==wf&&(t=Error(s(422),{cause:o}),ko(wi(t,a)))):(o!==wf&&(n=Error(s(423),{cause:o}),ko(wi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=wi(o,a),c=ch(t.stateNode,o,c),If(t,c),vn!==4&&(vn=2)),!1;var f=Error(s(520),{cause:o});if(f=wi(f,a),ll===null?ll=[f]:ll.push(f),vn!==4&&(vn=2),n===null)return!0;o=wi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ch(a.stateNode,o,t),If(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ur===null||!ur.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=hg(c),dg(c,t,a,o),If(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var uh=Error(s(461)),bn=!1;function Dn(t,n,a,o){n.child=t===null?vm(n,null,a,o):Wr(n,t.child,a,o)}function pg(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var A in o)A!=="ref"&&(x[A]=o[A])}else x=o;return Vr(n),o=Wf(t,n,a,x,f,c),A=Yf(),t!==null&&!bn?(Zf(t,n,c),Ra(t,n,c)):(ye&&A&&lc(n),n.flags|=1,Dn(t,n,o,c),n.child)}function mg(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!bf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,gg(t,n,f,o,c)):(t=sc(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!_h(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(x,o)&&t.ref===n.ref)return Ra(t,n,c)}return n.flags|=1,t=Ma(f,o),t.ref=n.ref,t.return=n,n.child=t}function gg(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(Ho(f,o)&&t.ref===n.ref)if(bn=!1,n.pendingProps=o=f,_h(t,c))(t.flags&131072)!==0&&(bn=!0);else return n.lanes=t.lanes,Ra(t,n,c)}return fh(t,n,a,o,c)}function vg(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return _g(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&dc(n,f!==null?f.cachePool:null),f!==null?ym(n,f):Vf(),Sm(n);else return o=n.lanes=536870912,_g(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(dc(n,f.cachePool),ym(n,f),rr(),n.memoizedState=null):(t!==null&&dc(n,null),Vf(),rr());return Dn(t,n,c,a),n.child}function el(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _g(t,n,a,o,c){var f=Pf();return f=f===null?null:{parent:En._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&dc(n,null),Vf(),Sm(n),t!==null&&Hr(t,n,o,!0),n.childLanes=c,null}function Dc(t,n){return n=Uc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function xg(t,n,a){return Wr(n,t.child,null,a),t=Dc(n,n.pendingProps),t.flags|=2,vi(n),n.memoizedState=null,t}function Ox(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(o.mode==="hidden")return t=Dc(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},el(null,t);if(kf(n),(t=nn)?(t=Xv(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=nm(t),a.return=n,n.child=a,Fn=n,nn=null)):t=null,t===null)throw Ka(n);return n.lanes=536870912,null}return Dc(n,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(kf(n),c)if(n.flags&256)n.flags&=-257,n=xg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(bn||Hr(t,n,a,!1),c=(a&t.childLanes)!==0,bn||c){if(ir.current===null){if(o=tn,o!==null&&(x=et(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,zr(t,x),di(o,t,x),uh;Qc()}n=xg(t,n,a)}else t=f.treeContext,nn=Oi(x.nextSibling),Fn=n,ye=!0,Qa=null,Li=!1,t!==null&&rm(n,t),n=Dc(n,o),n.flags|=134221824;return n}return t=Ma(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Os(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function fh(t,n,a,o,c){return Vr(n),a=Wf(t,n,a,o,void 0,c),o=Yf(),t!==null&&!bn?(Zf(t,n,c),Ra(t,n,c)):(ye&&o&&lc(n),n.flags|=1,Dn(t,n,a,c),n.child)}function yg(t,n,a,o,c,f){return Vr(n),n.updateQueue=null,a=Em(n,o,a,c),Mm(t),o=Yf(),t!==null&&!bn?(Zf(t,n,f),Ra(t,n,f)):(ye&&o&&lc(n),n.flags|=1,Dn(t,n,a,f),n.child)}function Sg(t,n,a,o,c){if(Vr(n),n.stateNode===null){var f=Ts,x=a.contextType;typeof x=="object"&&x!==null&&(f=Xn(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=lh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Bf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Xn(x):Ts,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(oh(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&lh.enqueueReplaceState(f,f.state,null),Qo(n,o,f,c),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,G=Zr(a,A);f.props=G;var tt=f.context,lt=a.contextType;x=Ts,typeof lt=="object"&&lt!==null&&(x=Xn(lt));var _t=a.getDerivedStateFromProps;lt=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||tt!==x)&&og(n,f,o,x),tr=!1;var J=n.memoizedState;f.state=J,Qo(n,o,f,c),jo(),tt=n.memoizedState,A||J!==tt||tr?(typeof _t=="function"&&(oh(n,a,_t,o),tt=n.memoizedState),(G=tr||sg(n,a,G,o,J,tt,x))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=x,o=G):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Ff(t,n),x=n.memoizedProps,lt=Zr(a,x),f.props=lt,_t=n.pendingProps,J=f.context,tt=a.contextType,G=Ts,typeof tt=="object"&&tt!==null&&(G=Xn(tt)),A=a.getDerivedStateFromProps,(tt=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||J!==G)&&og(n,f,o,G),tr=!1,J=n.memoizedState,f.state=J,Qo(n,o,f,c),jo();var rt=n.memoizedState;x!==_t||J!==rt||tr||t!==null&&t.dependencies!==null&&fc(t.dependencies)?(typeof A=="function"&&(oh(n,a,A,o),rt=n.memoizedState),(lt=tr||sg(n,a,lt,o,J,rt,G)||t!==null&&t.dependencies!==null&&fc(t.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,rt,G),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,rt,G)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=rt),f.props=o,f.state=rt,f.context=G,o=lt):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Os(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Wr(n,t.child,null,c),n.child=Wr(n,null,a,c)):Dn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ra(t,n,c),t}function Mg(t,n,a,o){return Fr(),n.flags|=256,Dn(t,n,a,o),n.child}var hh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dh(t){return{baseLanes:t,cachePool:fm()}}function ph(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=yi),t}function Eg(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Yn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?ar(n):rr(),(t=nn)?(t=Xv(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ja!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=nm(t),a.return=n,n.child=a,Fn=n,nn=null)):t=null,t===null)throw Ka(n);return dd(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(rr(),c=n.mode,f=Uc({mode:"hidden",children:f},c),o=Br(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=dh(a),o.childLanes=ph(t,x,a),n.memoizedState=hh,el(null,o)):(ar(n),mh(n,f))}var A=t.memoizedState;if(A!==null){var G=A.dehydrated;if(G!==null)return Px(t,n,f,x,o,G,A,a)}return c?(rr(),c=o.fallback,f=n.mode,A=t.child,G=A.sibling,o=Ma(A,{mode:"hidden",children:o.children}),o.subtreeFlags=A.subtreeFlags&1206910976,G!==null?c=Ma(G,c):(c=Br(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,el(null,o),o=n.child,c=t.child.memoizedState,c===null?c=dh(a):(f=c.cachePool,f!==null?(A=En._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=fm(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=ph(t,x,a),n.memoizedState=hh,el(t.child,o)):(ar(n),a=t.child,t=a.sibling,a=Ma(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function mh(t,n){return n=Uc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uc(t,n){return t=ci(22,t,null,n),t.lanes=0,t}function Lc(t,n,a){return Wr(n,t.child,null,a),t=mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Px(t,n,a,o,c,f,x,A){if(a)return n.flags&256?(ar(n),n.flags&=-257,Lc(t,n,A)):n.memoizedState!==null?(rr(),n.child=t.child,n.flags|=128,null):(rr(),f=c.fallback,x=n.mode,c=Uc({mode:"visible",children:c.children},x),f=Br(f,x,A,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Wr(n,t.child,null,A),c=n.child,c.memoizedState=dh(A),c.childLanes=ph(t,o,A),n.memoizedState=hh,el(null,c));if(ar(n),dd(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var G=o.dgst;return o=G,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,ko({value:c,source:null,stack:null})),Lc(t,n,A)}if(bn||Hr(t,n,A,!1),o=(A&t.childLanes)!==0,bn||o){if(ir.current!==null)return Lc(t,n,A);if(o=tn,o!==null&&(c=et(o,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,zr(t,c),di(o,t,c),uh;return hd(f)||Qc(),Lc(t,n,A)}return hd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,nn=Oi(f.nextSibling),Fn=n,ye=!0,Qa=null,Li=!1,t!==null&&rm(n,t),n=mh(n,c.children),n.flags|=134221824,n)}function Tg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),uc(t.return,n,a)}function bg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&xc(a)===null&&(n=t),t=t.sibling}return n}function Nc(t,n,a,o,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function gh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function vh(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var x=Yn.current;if(n.flags&128)return Ko(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,Ko(n,x),c==="backwards"&&t!==null?(gh(t),Dn(t,n,o,a),gh(t)):Dn(t,n,o,a),o=ye?Go:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tg(t,a,n);else if(t.tag===19)Tg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,gh(n)),Nc(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&xc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nc(n,!0,a,null,f,o);break;case"together":Nc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,f,o)}return n.child}function Ag(t,n,a){var o=n.pendingProps;return Ja(n,n.type,o.value),Dn(t,n,o.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),cr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Hr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function _h(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fc(t)))}function zx(t,n,a){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),Ja(n,En,t.memoizedState.cache),Fr();break;case 27:case 5:At(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,kf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ar(n),n.flags|=128,null;o=Hr(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?Eg(t,n,a):(ar(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ar(n);break;case 19:if(n.flags&128)return vh(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Hr(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return vh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ko(n,Yn.current),o)break;return null;case 22:return n.lanes=0,vg(t,n,a,n.pendingProps);case 24:Ja(n,En,t.memoizedState.cache)}return Ra(t,n,a)}function Cg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)bn=!0;else{if(!_h(t,a)&&(n.flags&128)===0)return bn=!1,zx(t,n,a);bn=(t.flags&131072)!==0}else bn=!1,ye&&(n.flags&1048576)!==0&&am(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=qr(n.elementType),n.type=t,typeof t=="function")bf(t)?(o=Zr(t,o),n.tag=1,n=Sg(null,n,t,o,a)):(n.tag=0,n=fh(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===B){n.tag=11,n=pg(null,n,t,o,a);break t}else if(c===k){n.tag=14,n=mg(null,n,t,o,a);break t}else if(c===X){n.tag=10,n.type=t,n=Ag(null,n,a);break t}}throw n=Yt(t)||t,Error(s(306,n,""))}}return n;case 0:return fh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=Zr(o,n.pendingProps),Sg(t,n,o,c,a);case 3:t:{if(ot(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Ff(t,n),Qo(n,o,null,a);var x=n.memoizedState;if(o=x.cache,Ja(n,En,o),o!==f.cache&&Lf(n,[En],a,!0),jo(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Mg(t,n,o,a);break t}else if(o!==c){c=wi(Error(s(424)),n),ko(c),n=Mg(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(nn=Oi(t.firstChild),Fn=n,ye=!0,Qa=null,Li=!0,a=vm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Fr(),o===c){n=Ra(t,n,a);break t}Dn(t,n,o,a)}n=n.child}return n;case 26:return Os(t,n),t===null?(a=Jv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Uv(n.type,n.pendingProps,I.current,n)):n.memoizedState=Jv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return At(n),t===null&&ye&&(o=n.stateNode=Zv(n.type,n.pendingProps,I.current),Fn=n,Li=!0,c=nn,dr(n.type)?(pd=c,nn=Oi(o.firstChild)):nn=c),Dn(t,n,n.pendingProps.children,a),Os(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=o=nn)&&(o=Dy(o,n.type,n.pendingProps,Li),o!==null?(n.stateNode=o,Fn=n,nn=Oi(o.firstChild),Li=!1,c=!0):c=!1),c||Ka(n)),At(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,rd(c,f)?o=null:x!==null&&rd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Wf(t,n,bx,null,null,a),Js._currentValue=c),Os(t,n),Dn(t,n,o,a),n.child;case 6:return t===null&&ye&&((t=a=nn)&&(a=Uy(a,n.pendingProps,Li),a!==null?(n.stateNode=a,Fn=n,nn=null,t=!0):t=!1),t||Ka(n)),null;case 13:return Eg(t,n,a);case 4:return ot(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Wr(n,null,o,a):Dn(t,n,o,a),n.child;case 11:return pg(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Os(t,n),Dn(t,n,o,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return Ag(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,Vr(n),c=Xn(c),o=o(c),n.flags|=1,Dn(t,n,o,a),n.child;case 14:return mg(t,n,n.type,n.pendingProps,a);case 15:return gg(t,n,n.type,n.pendingProps,a);case 19:return vh(t,n,a);case 31:return Ox(t,n,a);case 22:return vg(t,n,a,n.pendingProps);case 24:return Vr(n),o=Xn(En),t===null?(c=Pf(),c===null&&(c=tn,f=Nf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Bf(n),Ja(n,En,c)):((t.lanes&a)!==0&&(Ff(t,n),Qo(n,null,null,a),jo()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ja(n,En,o)):(o=f.cache,Ja(n,En,o),o!==c.cache&&Lf(n,[En],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&lc(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Os(t,n),Dn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function wa(t){t.flags|=4}function xh(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?n1(n,o):n1(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(lv())t.flags|=8192;else throw Xr=mc,zf}else t.flags&=-16777217}function Rg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!i1(n))if(lv())t.flags|=8192;else throw Xr=mc,zf}function Oc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Xl():536870912,t.lanes|=n,Is|=n)}function nl(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function an(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Bx(t,n,a){var o=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(n),null;case 1:return an(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ba(En),Mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Cs(n)?wa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Df())),an(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(wa(n),f!==null?(an(n),Rg(n,f)):(an(n),xh(n,c,null,o,a))):f?f!==t.memoizedState?(wa(n),an(n),Rg(n,f)):(an(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&wa(n),an(n),xh(n,c,t,o,a)),null;case 27:if(St(n),a=I.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}t=we.current,Cs(n)?sm(n):(t=Zv(c,o,a),n.stateNode=t,wa(n))}return an(n),n.subtreeFlags&=-33554433,null;case 5:if(St(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}if(f=we.current,Cs(n))sm(n);else{var x=dl(I.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}f[Dt]=n,f[Bt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(jn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&wa(n)}}return an(n),n.subtreeFlags&=-33554433,xh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=I.current,Cs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=Fn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Cv(t.nodeValue,a)),t||Ka(n,!0)}else t=dl(t).createTextNode(o),t[Dt]=n,n.stateNode=t}return an(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Cs(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),t=!1}else a=Df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(vi(n),n):(vi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return an(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Cs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Dt]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),c=!1}else c=Df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(vi(n),n):(vi(n),null)}return vi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Oc(n,n.updateQueue),an(n),null);case 4:return Mt(),t===null&&td(n.stateNode.containerInfo),n.flags|=67108864,an(n),null;case 10:return ba(n.type),an(n),null;case 19:if(qf(n),o=n.memoizedState,o===null)return an(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)nl(o,!1);else{if(vn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xc(t),f!==null){for(n.flags|=128,nl(o,!1),t=f.updateQueue,n.updateQueue=t,Oc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)em(a,t),a=a.sibling;return Ko(n,Yn.current&1|2),ye&&Ea(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Q()>Wc&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304)}else{if(!c)if(t=xc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Oc(n,t),nl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!ye)return an(n),null}else 2*Q()-o.renderingStartTime>Wc&&a!==536870912&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Q(),t.sibling=null,f=Yn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||ye?Ko(n,f):(a=f,Ot(Wn,n),Ot(Yn,a),$n===null&&($n=n)),ye&&Ea(n,o.treeForkCount),t}return an(n),null;case 22:case 23:return vi(n),Gf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(an(n),n.subtreeFlags&6&&(n.flags|=8192)):an(n),a=n.updateQueue,a!==null&&Oc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&ne(kr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ba(En),an(n),null;case 25:return null;case 30:return n.flags|=33554432,an(n),null}throw Error(s(156,n.tag))}function Fx(t,n){switch(Rf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ba(En),Mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return St(n),null;case 31:if(n.memoizedState!==null){if(vi(n),n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(vi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return qf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Mt(),null;case 10:return ba(n.type),null;case 22:case 23:return vi(n),Gf(),t!==null&&ne(kr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ba(En),null;case 25:return null;default:return null}}function wg(t,n){switch(Rf(n),n.tag){case 3:ba(En),Mt();break;case 26:case 27:case 5:St(n);break;case 4:Mt();break;case 31:n.memoizedState!==null&&vi(n);break;case 13:vi(n);break;case 19:qf(n);break;case 10:ba(n.type);break;case 22:case 23:vi(n),Gf(),t!==null&&ne(kr);break;case 24:ba(En)}}function il(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==c)}}catch(A){Xe(n,n.return,A)}}function sr(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var x=o.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var G=a,tt=A;try{tt()}catch(lt){Xe(c,G,lt)}}}o=o.next}while(o!==f)}}catch(lt){Xe(n,n.return,lt)}}function Dg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{xm(n,a)}catch(o){Xe(t,t.return,o)}}}function Ug(t,n,a){a.props=Zr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Xe(t,n,o)}}function na(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=ya(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Fv(f)),o=c.ref;break;case 7:if(t.stateNode===null){var x=new Mi(t);p(t.child,!1,Ry,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(A){Xe(t,n,A)}}function Zn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Xe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xe(t,n,c)}else a.current=null}function Pc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)qv(t.stateNode,n[a])}function Lg(t){for(var n=t.return;n!==null&&(Sh(n)&&qv(t.stateNode,n.stateNode),!yh(n));)n=n.return}function al(t){for(var n=t.return;n!==null&&(Sh(n)&&wy(t.stateNode,n.stateNode),!yh(n));)n=n.return}function yh(t){return t.tag===5||t.tag===3||t.tag===27}function Sh(t){return t&&t.tag===7&&t.stateNode!==null}function Mh(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Xe(t,t.return,c)}}function Eh(t,n,a){try{var o=t.stateNode;uy(o,t.type,a,n),o[Bt]=n}catch(c){Xe(t,t.return,c)}}function Ng(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&dr(t.type)||t.tag===4}function Th(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ng(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&dr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bh(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i)),Pc(t,o),Fe=!0;else if(c!==4&&(c===27&&(Pc(t,o),o=null,dr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(bh(t,n,a,o),t=t.sibling;t!==null;)bh(t,n,a,o),t=t.sibling}function zc(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Pc(t,o),Fe=!0;else if(c!==4&&(c===27&&(Pc(t,o),o=null,dr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(zc(t,n,a,o),t=t.sibling;t!==null;)zc(t,n,a,o),t=t.sibling}function Og(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);jn(n,o,a),n[Dt]=t,n[Bt]=a}catch(f){Xe(t,t.return,f)}}var Bc=!1,_i=null;function Pg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Bc=!0)}var ia=null;function zg(){var t=ia;return ia=null,t}var ui=0;function Ps(t,n,a,o,c){return ui=0,Bg(t.child,n,a,o,c)}function Bg(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var A=ld(x);o.push(A),A.view&&(f=!0)}else f||ld(x).view&&(f=!0);Bc=!0,zv(x,ui===0?n:n+"_"+ui,a),ui++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Bg(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function aa(t,n){for(;t!==null;)t.tag===5?Bv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||aa(t.child,n)),t=t.sibling}function Fc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Fc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Ps(t,a,n,null,!1)||aa(t.child,!1))}t=t.sibling}}function Ah(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=ya(o,a),f=Sa(o.default,a.paired?o.share:o.enter);f!=="none"?Ps(t,c,f,null,!1)?(Fc(t),a.paired||n||ks(t,o.onEnter)):aa(t.child,!1):Fc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ah(t,n),t=t.sibling;else Fc(t)}function Ch(t){if(_i!==null&&_i.size!==0){var n=_i;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Sa(a.default,a.share);if(f!=="none"&&(Ps(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,ks(t,a.onShare)):aa(t.child,!1)),n.delete(o),n.size===0)break}}}Ch(t)}t=t.sibling}}}function Rh(t){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode),o=_i!==null?_i.get(a):void 0,c=Sa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Ps(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,_i.delete(a),ks(t,n.onShare)):ks(t,n.onExit):aa(t.child,!1)),_i!==null&&Ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t),t=t.sibling;else _i!==null&&Ch(t)}function Fg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode);n=Sa(n.default,n.update),t.flags&=-5,n!=="none"&&Ps(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Fg(t);t=t.sibling}}function wh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,aa(t.child,!1))}wh(t)}t=t.sibling}}function Ic(t){if(t.tag===30)t.stateNode.paired=null,aa(t.child,!1),wh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ic(t),t=t.sibling;else wh(t)}function Ig(t){for(t=t.child;t!==null;)t.tag===30?aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ig(t),t=t.sibling}function Dh(t,n,a,o,c,f,x){for(var A=!1;n!==null;){if(n.tag===5){var G=n.stateNode;if(f!==null&&ui<f.length){var tt=f[ui],lt=ld(G);(tt.view||lt.view)&&(A=!0);var _t;if(_t=(t.flags&4)===0)if(lt.clip)_t=!0;else{_t=tt.rect;var J=lt.rect;_t=_t.y!==J.y||_t.x!==J.x||_t.height!==J.height||_t.width!==J.width}_t&&(t.flags|=4),lt.abs?lt=!tt.abs:(tt=tt.rect,lt=lt.rect,lt=tt.height!==lt.height||tt.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&zv(G,ui===0?a:a+"_"+ui,c),A&&(t.flags&4)!==0||(ia===null&&(ia=[]),ia.push(G,ui===0?o:o+"_"+ui,n.memoizedProps)),ui++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Dh(t,n.child,a,o,c,f,x)&&(A=!0));n=n.sibling}return A}function Hg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=ya(a,o),f=Sa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var A=t.child;ui=0,c=Dh(o,A,c,c,f,x,!1),(t.flags&4)!==0&&c&&ks(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Hg(t);t=t.sibling}}var In=!1,ke=!1,ra=!1,Uh=!1,Vg=typeof WeakSet=="function"?WeakSet:Set,Hn=null,sa=!1,rl=!1,Hc=!1,Lh=!1;function Ix(t,n,a){if(t=t.containerInfo,id=$s,t=Xp(t),_f(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var A=0,G=-1,tt=-1,lt=0,_t=0,J=t,rt=null;e:for(;;){for(var Pt;J!==o||f!==0&&J.nodeType!==3||(G=A+f),J!==x||c!==0&&J.nodeType!==3||(tt=A+c),J.nodeType===3&&(A+=J.nodeValue.length),(Pt=J.firstChild)!==null;)rt=J,J=Pt;for(;;){if(J===t)break e;if(rt===o&&++lt===f&&(G=A),rt===x&&++_t===c&&(tt=A),(Pt=J.nextSibling)!==null)break;J=rt,rt=J.parentNode}J=Pt}o=G===-1||tt===-1?null:{start:G,end:tt}}else o=null}o=o||{start:0,end:0}}else o=null;for(ad={focusedElem:t,selectionRange:o},$s=!1,a=(a&335544064)===a,Hn=n,n=a?9270:1024;Hn!==null;){if(t=Hn,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Rh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Pg(t),Vc(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Rh(o),Vc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Pg(t),Vc(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,Hn=o):(a&&Fg(t),Vc(a))}}_i=null}function Vc(t){for(;Hn!==null;){var n=Hn,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=Zr(n.type,c);a=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){Xe(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)fd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":fd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ya(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Sa(c.default,c.update),c!=="none"&&Ps(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Hn=o;break}Hn=n.return}}function Gg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),o&4&&il(5,a);break;case 1:if(oa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Xe(a,a.return,x)}else{var c=Zr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Xe(a,a.return,x)}}o&64&&Dg(a),o&512&&na(a,a.return);break;case 3:if(oa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{xm(t,n)}catch(x){Xe(a,a.return,x)}}break;case 27:n===null&&o&4&&Og(a);case 26:case 5:oa(t,a),n===null&&o&4&&Mh(a),o&512&&na(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),o&4&&Wg(t,a);break;case 13:oa(t,a),o&4&&Yg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Kx.bind(null,a),Ly(t,a))));break;case 22:if(o=a.memoizedState!==null||In,!o){var f=n!==null&&n.memoizedState!==null||ke;n=In,c=ke,In=o,(ke=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Vi(t,a,o)):oa(t,a),In=n,ke=c}break;case 30:oa(t,a),o&512&&na(a,a.return);break;case 7:o&512&&na(a,a.return);default:oa(t,a)}}function Nh(t,n){for(t=t.child;t!==null;)kg(t,n),t=t.sibling}function kg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(G){Xe(t,t.return,G)}Oh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Fe=!0}catch(G){Xe(t,t.return,G)}break;case 18:try{var A=t.stateNode;n?Pv(A,!0):Pv(t.stateNode,!1)}catch(G){Xe(t,t.return,G)}break;case 22:case 23:t.memoizedState===null&&Nh(t,n);break;default:Nh(t,n)}}function Oh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:kg(a,o);break t;case 22:a.memoizedState===null&&Oh(a,o);break t;default:Oh(a,o)}}t=t.sibling}}function qg(t){var n=t.alternate;n!==null&&(t.alternate=null,qg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var un=null,fi=!1;function Ii(t,n,a){for(a=a.child;a!==null;)Xg(t,n,a),a=a.sibling}function Xg(t,n,a){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:ke||Zn(a,n),Ii(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ke&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ke||Zn(a,n),al(a);var o=un,c=fi;dr(a.type)&&(un=a.stateNode,fi=!1),Ii(t,n,a),jv(a.stateNode,a.type,a.memoizedProps),un=o,fi=c;break;case 5:ke||Zn(a,n),al(a);case 6:if(a.tag===6&&al(a),o=un,c=fi,un=null,Ii(t,n,a),un=o,fi=c,un!==null)if(fi)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(a.stateNode),Fe=!0}catch(f){Xe(a,n,f)}else try{un.removeChild(a.stateNode),Fe=!0}catch(f){Xe(a,n,f)}break;case 18:un!==null&&(fi?(t=un,Ov(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),to(t)):Ov(un,a.stateNode));break;case 4:o=un,c=fi,un=a.stateNode.containerInfo,fi=!0,Ii(t,n,a),un=o,fi=c;break;case 0:case 11:case 14:case 15:sr(2,a,n),ke||sr(4,a,n),Ii(t,n,a);break;case 1:ke||(Zn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Ug(a,n,o)),Ii(t,n,a);break;case 21:Ii(t,n,a);break;case 22:ke=(o=ke)||a.memoizedState!==null,Ii(t,n,a),ke=o;break;case 30:Zn(a,n),Ii(t,n,a);break;case 7:ke||Zn(a,n),Ii(t,n,a);break;default:Ii(t,n,a)}}function Wg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{to(t)}catch(a){Xe(n,n.return,a)}}}function Yg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{to(t)}catch(a){Xe(n,n.return,a)}}function Hx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Vg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Vg),n;default:throw Error(s(435,t.tag))}}function Gc(t,n){var a=Hx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=Jx.bind(null,t,o);o.then(c,c)}})}function ri(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],x=t,A=n,G=A;t:for(;G!==null;){switch(G.tag){case 27:if(dr(G.type)){un=G.stateNode,fi=!1;break t}break;case 5:un=G.stateNode,fi=!1;break t;case 3:case 4:un=G.stateNode.containerInfo,fi=!0;break t}G=G.return}if(un===null)throw Error(s(160));Xg(x,A,f),un=null,fi=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Zg(n,t,a),n=n.sibling}var Hi=null;function Zg(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}ri(n,t,a),si(t),c&4&&(sr(3,t,t.return),il(3,t),sr(5,t,t.return));break;case 1:ri(n,t,a),si(t),c&512&&(ke||o===null||Zn(o,o.return)),c&64&&In&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Hi,ri(n,t,a),si(t),c&512&&(ke||o===null||Zn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(In)t.stateNode=Uv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[en]||o[Dt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),jn(o,n,a),o[Dt]=t,on(o),n=o;break t;case"link":if(f=e1("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}o=c.createElement(n),jn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=e1("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}o=c.createElement(n),jn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[Dt]=t,on(o),n=o}t.stateNode=n}else In||_d(f,t.type,t.stateNode);else t.stateNode=t1(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||ke||n.parentNode.removeChild(n)):c.count--,a===null?In||_d(f,t.type,t.stateNode):t1(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Eh(t,t.memoizedProps,o.memoizedProps);break;case 27:ri(n,t,a),si(t),c&512&&(ke||o===null||Zn(o,o.return)),o!==null&&c&4&&Eh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=ra,ra=!1,ri(n,t,a),ra=f,si(t),c&512&&(ke||o===null||Zn(o,o.return)),t.flags&32){n=t.stateNode;try{vs(n,""),Fe=!0}catch(lt){Xe(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Eh(t,n,o!==null?o.memoizedProps:n)),c&1024&&(Uh=!0);break;case 6:if(ri(n,t,a),si(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Fe=!0}catch(lt){Xe(t,t.return,lt)}}break;case 3:if(Fe=!1,iu=null,f=Hi,Hi=pl(n.containerInfo),ri(n,t,a),Hi=f,si(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{to(n.containerInfo)}catch(lt){Xe(t,t.return,lt)}Uh&&(Uh=!1,jg(t)),Fe=!1;break;case 4:c=ra,ra=In,o=mp(),f=Hi,Hi=pl(t.stateNode.containerInfo),ri(n,t,a),si(t),Hi=f,Fe&&rl&&(Hc=!0),Fe=o,ra=c;break;case 12:ri(n,t,a),si(t);break;case 31:ri(n,t,a),si(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 13:ri(n,t,a),si(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Xc=Q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var A=In,G=ke,tt=ra;In=A||f,ra=tt||f,ke=G||x,ri(n,t,a),ke=G,ra=tt,In=A,si(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||In||ke||(n=x||ke,a=In,o=ke,In=f||In,ke=n,or(t,2),In=a,ke=o),!f&&ra||Nh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(t,a))));break;case 19:ri(n,t,a),si(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 30:c&512&&(ke||o===null||Zn(o,o.return)),c=mp(),f=rl,x=(a&335544064)===a,A=t.memoizedProps,rl=x&&Sa(A.default,A.update)!=="none",ri(n,t,a),si(t),x&&o!==null&&Fe&&(t.flags|=4),rl=f,Fe=c;break;case 21:break;case 7:c&512&&(ke||o===null||Zn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ri(n,t,a),si(t)}}function si(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Ng(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(Sh(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(yh(c))break;c=c.return}var x=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,G=Th(t);zc(t,G,A,x);break;case 5:var tt=a.stateNode;a.flags&32&&(vs(tt,""),a.flags&=-33);var lt=Th(t);zc(t,lt,tt,x);break;case 3:case 4:var _t=a.stateNode.containerInfo,J=Th(t);bh(t,J,_t,x);break;default:throw Error(s(161))}}catch(rt){Xe(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function jg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;jg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,$s=!0,n.reset(),$s=!1),t=t.sibling}}function zs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Qg(n,t),n=n.sibling;else Hg(n)}function Qg(t,n){var a=t.alternate;if(a===null)Ah(t,!1);else switch(t.tag){case 3:if(Lh=sa=!1,zg(),zs(n,t),!sa&&!Hc){if(t=ia,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];Bv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}ia=null;break;case 5:zs(n,t);break;case 4:o=sa,sa=!1,zs(n,t),sa&&(Hc=!0),sa=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Ah(t,!1):zs(n,t));break;case 30:o=sa,c=zg(),sa=!1,zs(n,t),sa&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=ya(f,x),x=ya(a.memoizedProps,x);var A=Sa(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ui=0,n=Dh(t,a,n,x,A,f,!0),ui!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(ks(t,t.memoizedProps.onUpdate),ia=c):c!==null&&(c.push.apply(c,ia),ia=c),sa=(t.flags&32)!==0?!0:o;break;default:zs(n,t)}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Gg(t,n.alternate,n),n=n.sibling}function or(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:sr(4,a,a.return),or(a,o);break;case 1:Zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ug(a,a.return,c),or(a,o);break;case 27:(o&2)!==0&&jv(a.stateNode,a.type,a.memoizedProps);case 5:Zn(a,a.return),a.tag!==5&&a.tag!==27||al(a),or(a,o);break;case 6:al(a);break;case 26:Zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||ke||c.parentNode.removeChild(c),or(a,o);break;case 22:a.memoizedState===null&&or(a,o);break;case 30:Zn(a,a.return),or(a,o);break;case 7:Zn(a,a.return);default:or(a,o)}t=t.sibling}}function Vi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,x=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(c,f,a),il(4,f);break;case 1:if(Vi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Xe(o,o.return,lt)}if(o=f,c=o.updateQueue,c!==null){var G=o.stateNode;try{var tt=c.shared.hiddenCallbacks;if(tt!==null)for(c.shared.hiddenCallbacks=null,c=0;c<tt.length;c++)_m(tt[c],G)}catch(lt){Xe(o,o.return,lt)}}A&&x&64&&Dg(f),na(f,f.return);break;case 27:(a&2)!==0&&Og(f);case 5:f.tag!==5&&f.tag!==27||Lg(f),Vi(c,f,a),A&&o===null&&x&4&&Mh(f),na(f,f.return);break;case 6:Lg(f);break;case 26:G=f.stateNode,f.memoizedState!==null||G===null||In||_d(pl(G.ownerDocument),f.type,G),Vi(c,f,a),A&&o===null&&x&4&&Mh(f),na(f,f.return);break;case 12:Vi(c,f,a);break;case 31:Vi(c,f,a),A&&x&4&&Wg(c,f);break;case 13:Vi(c,f,a),A&&x&4&&Yg(c,f);break;case 22:f.memoizedState===null&&Vi(c,f,a),na(f,f.return);break;case 30:Vi(c,f,a),na(f,f.return);break;case 7:na(f,f.return);default:Vi(c,f,a)}n=n.sibling}}function Ph(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&qo(a))}function zh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qo(t))}function Ni(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Kg(t,n,a,o),n=n.sibling;else c&&Ig(n)}function Kg(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ic(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,o),f&2048&&il(9,n);break;case 1:Ni(t,n,a,o);break;case 3:Ni(t,n,a,o),c&&Lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&qo(f)));break;case 12:if(f&2048){Ni(t,n,a,o),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,G=x.onPostCommit;typeof G=="function"&&G(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(tt){Xe(n,n.return,tt)}}else Ni(t,n,a,o);break;case 31:Ni(t,n,a,o);break;case 13:Ni(t,n,a,o);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Ic(A),x._visibility&2?Ni(t,n,a,o):sl(t,n)):(c&&A!==null&&A.memoizedState!==null&&Ic(n),x._visibility&2?Ni(t,n,a,o):(x._visibility|=2,Bs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Ph(A,n);break;case 24:Ni(t,n,a,o),f&2048&&zh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(aa(f.child,!0),aa(n.child,!0))),Ni(t,n,a,o);break;default:Ni(t,n,a,o)}}function Bs(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,A=a,G=o,tt=x.flags;switch(x.tag){case 0:case 11:case 15:Bs(f,x,A,G,c),il(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Bs(f,x,A,G,c):sl(f,x):(lt._visibility|=2,Bs(f,x,A,G,c)),c&&tt&2048&&Ph(x.alternate,x);break;case 24:Bs(f,x,A,G,c),c&&tt&2048&&zh(x.alternate,x);break;default:Bs(f,x,A,G,c)}n=n.sibling}}function sl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:sl(a,o),c&2048&&Ph(o.alternate,o);break;case 24:sl(a,o),c&2048&&zh(o.alternate,o);break;default:sl(a,o)}n=n.sibling}}var jr=8192;function Qr(t,n,a){if(t.subtreeFlags&jr)for(t=t.child;t!==null;)Jg(t,n,a),t=t.sibling}function Jg(t,n,a){switch(t.tag){case 26:Qr(t,n,a),t.flags&jr&&(t.memoizedState!==null?Wy(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&r1(a,t)));break;case 5:Qr(t,n,a),t.flags&jr&&(t=t.stateNode,(n&335544128)===n&&r1(a,t));break;case 3:case 4:var o=Hi;Hi=pl(t.stateNode.containerInfo),Qr(t,n,a),Hi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=jr,jr=16777216,Qr(t,n,a),jr=o):Qr(t,n,a));break;case 30:if((t.flags&jr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,_i===null&&(_i=new Map),_i.set(o,c)}Qr(t,n,a);break;default:Qr(t,n,a)}}function $g(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ol(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Hn=o,ev(o,t)}$g(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tv(t),t=t.sibling}function tv(t){switch(t.tag){case 0:case 11:case 15:ol(t),t.flags&2048&&sr(9,t,t.return);break;case 3:ol(t);break;case 12:ol(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,kc(t)):ol(t);break;default:ol(t)}}function kc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Hn=o,ev(o,t)}$g(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:sr(8,n,n.return),kc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kc(n));break;default:kc(n)}t=t.sibling}}function ev(t,n){for(;Hn!==null;){var a=Hn;switch(a.tag){case 0:case 11:case 15:sr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:qo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Hn=o;else t:for(a=t;Hn!==null;){o=Hn;var c=o.sibling,f=o.return;if(qg(o),o===a){Hn=null;break t}if(c!==null){c.return=f,Hn=c;break t}Hn=f}}}var Vx={getCacheForType:function(t){var n=Xn(En),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Xn(En).controller.signal}},Gx=typeof WeakMap=="function"?WeakMap:Map,Ve=0,tn=null,Ce=null,Ue=0,qe=0,xi=null,lr=!1,Fs=!1,Bh=!1,Da=0,vn=0,cr=0,Kr=0,qc=0,yi=0,Is=0,ll=null,hi=null,Fh=!1,Xc=0,nv=0,Wc=1/0,Yc=null,ur=null,hn=0,Gi=null,Jr=null,la=0,Ih=0,Hh=null,iv=null,Hs=null,Vs=null,Gs=null,cl=0,Zc=null;function Si(){return(Ve&2)!==0&&Ue!==0?Ue&-Ue:Lt.T!==null?Qh():nt()}function av(){if(yi===0)if((Ue&536870912)===0||ye){var t=Lr;Lr<<=1,(Lr&3932160)===0&&(Lr=262144),yi=t}else yi=536870912;return t=Wn.current,t!==null&&(t.flags|=32),yi}function ks(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=Fv(ya(t.memoizedProps,a))),Vs===null&&(Vs=[]),Vs.push(n.bind(null,o))}}function di(t,n,a){(t===tn&&(qe===2||qe===9)||t.cancelPendingCommit!==null)&&(qs(t,0),fr(t,Ue,yi,!1)),Nr(t,a),((Ve&2)===0||t!==tn)&&(t===tn&&((Ve&2)===0&&(Kr|=a),vn===4&&fr(t,Ue,yi,!1)),ca(t))}function rv(t,n,a){if((Ve&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Xa(t,n),c=o?Xx(t,n):Gh(t,n,!0),f=o;do{if(c===0){Fs&&!o&&fr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!kx(a)){c=Gh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var A=t;c=ll;var G=A.current.memoizedState.isDehydrated;if(G&&(qs(A,x).flags|=256),x=Gh(A,x,!1),x!==2&&x!==6){if(Bh&&!G){A.errorRecoveryDisabledLanes|=f,Kr|=f,c=4;break t}f=hi,hi=c,f!==null&&(hi===null?hi=f:hi.push.apply(hi,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){qs(t,0),fr(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fr(o,n,yi,!lr);break t;case 2:hi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Xc+300-Q(),10<c)){if(fr(o,n,yi,!lr),ga(o,0,!0)!==0)break t;la=n,o.timeoutHandle=od(sv.bind(null,o,a,hi,Yc,Fh,n,yi,Kr,Is,lr,f,"Throttled",-0,0),c);break t}sv(o,a,hi,Yc,Fh,n,yi,Kr,Is,lr,f,null,-0,0)}}break}while(!0);ca(t)}function sv(t,n,a,o,c,f,x,A,G,tt,lt,_t,J,rt){t.timeoutHandle=-1;var Pt=n.subtreeFlags,Qt=(f&335544064)===f;if(_t=null,(Qt||Pt&8192||(Pt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},_i=null,Jg(n,f,_t),Qt&&(Pt=_t,Qt=t.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=vl.bind(Pt),Qt.finished.then(Pt,Pt))),Pt=(f&62914560)===f?Xc-Q():(f&4194048)===f?nv-Q():0,Pt=Yy(_t,Pt),Pt!==null)){la=f,t.cancelPendingCommit=Pt(pv.bind(null,t,n,f,a,o,c,x,A,G,tt,lt,_t,null,J,rt)),fr(t,f,x,!tt);return}pv(t,n,f,a,o,c,x,A,G,tt,lt,_t)}function kx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!gi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fr(t,n,a,o){n=Uo(t,n),n&=~qc,n&=~Kr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-Kn(c),x=1<<f;o[f]=-1,c&=~x}a!==0&&Wl(t,a,n)}function jc(){return(Ve&6)===0?(ul(0),!1):!0}function Vh(){if(Ce!==null){if(qe===0)var t=Ce.return;else t=Ce,Ta=Ir=null,jf(t),Ds=null,Yo=0,t=Ce;for(;t!==null;)wg(t.alternate,t),t=t.return;Ce=null}}function qs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,dy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),la=0,Vh(),tn=t,Ce=a=Ma(t.current,null),Ue=n,qe=0,xi=null,lr=!1,Fs=Xa(t,n),Bh=!1,Is=yi=qc=Kr=cr=vn=0,hi=ll=null,Fh=!1,Da=Uo(t,n),ic(),a}function ov(t,n){ge=null,Lt.H=Rc,n===ws||n===pc?(n=pm(),qe=3):n===zf?(n=pm(),qe=4):qe=n===uh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,xi=n,Ce===null&&(vn=1,wc(t,wi(n,t.current)))}function lv(){var t=Wn.current;return t===null?!0:(Ue&4194048)===Ue?$n===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===$n:!1}function cv(){var t=Lt.H;return Lt.H=Rc,t===null?Rc:t}function uv(){var t=Lt.A;return Lt.A=Vx,t}function Qc(){vn=4,lr||(Ue&4194048)!==Ue&&Wn.current!==null||(Fs=!0),(cr&134217727)===0&&(Kr&134217727)===0||tn===null||fr(tn,Ue,yi,!1)}function Gh(t,n,a){var o=Ve;Ve|=2;var c=cv(),f=uv();(tn!==t||Ue!==n)&&(Yc=null,qs(t,n)),n=!1;var x=vn;t:do try{if(qe!==0&&Ce!==null){var A=Ce,G=xi;switch(qe){case 8:Vh(),x=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var tt=qe;if(qe=0,xi=null,Xs(t,A,G,tt),a&&Fs){x=0;break t}break;default:tt=qe,qe=0,xi=null,Xs(t,A,G,tt)}}qx(),x=vn;break}catch(lt){ov(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Ta=Ir=null,Ve=o,Lt.H=c,Lt.A=f,Ce===null&&(tn=null,Ue=0,ic()),x}function qx(){for(;Ce!==null;)fv(Ce)}function Xx(t,n){var a=Ve;Ve|=2;var o=cv(),c=uv();tn!==t||Ue!==n?(Yc=null,Wc=Q()+500,qs(t,n)):Fs=Xa(t,n);t:do try{if(qe!==0&&Ce!==null){n=Ce;var f=xi;e:switch(qe){case 1:qe=0,xi=null,Xs(t,n,f,1);break;case 2:case 9:if(hm(f)){qe=0,xi=null,hv(n);break}n=function(){qe!==2&&qe!==9||tn!==t||(qe=7),ca(t)},f.then(n,n);break t;case 3:qe=7;break t;case 4:qe=5;break t;case 7:hm(f)?(qe=0,xi=null,hv(n)):(qe=0,xi=null,Xs(t,n,f,7));break;case 5:var x=null;switch(Ce.tag){case 26:x=Ce.memoizedState;case 5:case 27:var A=Ce;if(x?i1(x):A.stateNode.complete){qe=0,xi=null;var G=A.sibling;if(G!==null)Ce=G;else{var tt=A.return;tt!==null?(Ce=tt,Kc(tt)):Ce=null}break e}}qe=0,xi=null,Xs(t,n,f,5);break;case 6:qe=0,xi=null,Xs(t,n,f,6);break;case 8:Vh(),vn=6;break t;default:throw Error(s(462))}}Wx();break}catch(lt){ov(t,lt)}while(!0);return Ta=Ir=null,Lt.H=o,Lt.A=c,Ve=a,Ce!==null?0:(tn=null,Ue=0,ic(),vn)}function Wx(){for(;Ce!==null&&!me();)fv(Ce)}function fv(t){var n=Cg(t.alternate,t,Da);t.memoizedProps=t.pendingProps,n===null?Kc(t):Ce=n}function hv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=yg(a,n,n.pendingProps,n.type,void 0,Ue);break;case 11:n=yg(a,n,n.pendingProps,n.type.render,n.ref,Ue);break;case 5:jf(n);var o=n;o===Fn&&(ye?(cc(o),o.tag===5&&o.stateNode!=null&&(nn=o.stateNode)):(cc(o),ye=!0));default:wg(a,n),n=Ce=em(n,Da),n=Cg(a,n,Da)}t.memoizedProps=t.pendingProps,n===null?Kc(t):Ce=n}function Xs(t,n,a,o){Ta=Ir=null,jf(n),Ds=null,Yo=0;var c=n.return;try{if(Nx(t,c,n,a,Ue)){vn=1,wc(t,wi(a,t.current)),Ce=null;return}}catch(f){if(c!==null)throw Ce=c,f;vn=1,wc(t,wi(a,t.current)),Ce=null;return}n.flags&32768?(ye||o===1?t=!0:Fs||(Ue&536870912)!==0?t=!1:(lr=t=!0,(o===2||o===9||o===3||o===6)&&(o=Wn.current,o!==null&&o.tag===13&&(o.flags|=16384))),dv(n,t)):Kc(n)}function Kc(t){var n=t;do{if((n.flags&32768)!==0){dv(n,lr);return}t=n.return;var a=Bx(n.alternate,n,Da);if(a!==null){Ce=a;return}if(n=n.sibling,n!==null){Ce=n;return}Ce=n=t}while(n!==null);vn===0&&(vn=5)}function dv(t,n){do{var a=Fx(t.alternate,t);if(a!==null){a.flags&=32767,Ce=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=a}while(t!==null);vn=6,Ce=null}function pv(t,n,a,o,c,f,x,A,G,tt,lt,_t){t.cancelPendingCommit=null;do Jc();while(hn!==0);if((Ve&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===tn&&(Ce=tn=null,Ue=0),Jr=n,Gi=t,la=a,Hh=c,iv=o,Yx(t,n,a,x,A,G,_t)}}function Yx(t,n,a,o,c,f,x){var A=n.lanes|n.childLanes;if(Ih=A,A|=Ef,$u(t,a,A,o,c,f),Vs=null,(a&335544064)===a?(Gs=Sx(t),o=10262):(Gs=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,$x(Ht,function(){return Wh(),null})):(t.callbackNode=null,t.callbackPriority=0),Bc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Lt.T,Lt.T=null,c=qt.p,qt.p=2,f=Ve,Ve|=4;try{Ix(t,n,a)}finally{Ve=f,qt.p=c,Lt.T=o}}hn=1,Bc?Hs=xy(x,t.containerInfo,Gs,kh,qh,jx,Xh,Wh,Zx):(kh(),qh(),Xh())}function Zx(t){if(hn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function jx(){hn===3&&(hn=0,Qg(Jr,Gi),hn=4)}function kh(){if(hn===1){hn=0;var t=Gi,n=Jr,a=la,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Lt.T,Lt.T=null;var c=qt.p;qt.p=2;var f=Ve;Ve|=4;try{rl=Hc=!1,Zg(n,t,a),a=ad;var x=Xp(t.containerInfo),A=a.focusedElem,G=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&qp(A.ownerDocument.documentElement,A)){if(G!==null&&_f(A)){var tt=G.start,lt=G.end;if(lt===void 0&&(lt=tt),"selectionStart"in A)A.selectionStart=tt,A.selectionEnd=Math.min(lt,A.value.length);else{var _t=A.ownerDocument||document,J=_t&&_t.defaultView||window;if(J.getSelection){var rt=J.getSelection(),Pt=A.textContent.length,Qt=Math.min(G.start,Pt),ve=G.end===void 0?Qt:Math.min(G.end,Pt);!rt.extend&&Qt>ve&&(x=ve,ve=Qt,Qt=x);var $=kp(A,Qt),Y=kp(A,ve);if($&&Y&&(rt.rangeCount!==1||rt.anchorNode!==$.node||rt.anchorOffset!==$.offset||rt.focusNode!==Y.node||rt.focusOffset!==Y.offset)){var at=_t.createRange();at.setStart($.node,$.offset),rt.removeAllRanges(),Qt>ve?(rt.addRange(at),rt.extend(Y.node,Y.offset)):(at.setEnd(Y.node,Y.offset),rt.addRange(at))}}}}for(_t=[],rt=A;rt=rt.parentNode;)rt.nodeType===1&&_t.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var vt=_t[A];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}$s=!!id,ad=id=null}finally{Ve=f,qt.p=c,Lt.T=o}}t.current=n,hn=2}}function qh(){if(hn===2){hn=0;var t=Gi,n=Jr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Lt.T,Lt.T=null;var o=qt.p;qt.p=2;var c=Ve;Ve|=4;try{Gg(t,n.alternate,n)}finally{Ve=c,qt.p=o,Lt.T=a}}hn=3}}function Xh(){if(hn===4||hn===3){hn=0;var t=Hs;Hs=null,Ye();var n=Gi,a=Jr,o=la,c=iv,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?hn=5:(hn=0,Jr=Gi=null,mv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ur=null),dt(o),a=a.stateNode,sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Lt.T,f=qt.p,qt.p=2,Lt.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var G=c[A];x(G.value,{componentStack:G.stack})}}finally{Lt.T=a,qt.p=f}}if(c=Vs,x=Gs,Gs=null,c!==null&&(Vs=null,x===null&&(x=[]),t!==null))for(G=0;G<c.length;G++)a=(0,c[G])(x),a!==void 0&&t.finished.finally(a);(la&3)!==0&&Jc(),ca(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Zc?cl++:(cl=0,Zc=n):(cl=0,Zc=null),ul(0)}}function mv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,qo(n)))}function Jc(){return Hs!==null&&(Hs.skipTransition(),Hs=null),kh(),qh(),Xh(),Wh()}function Wh(){if(hn!==5)return!1;var t=Gi,n=Ih;Ih=0;var a=dt(la),o=Lt.T,c=qt.p;try{qt.p=32>a?32:a,Lt.T=null,a=Hh,Hh=null;var f=Gi,x=la;if(hn=0,Jr=Gi=null,la=0,(Ve&6)!==0)throw Error(s(331));var A=Ve;if(Ve|=4,tv(f.current),Kg(f,f.current,x,a),Ve=A,ul(0,!1),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(Ne,f)}catch{}return!0}finally{qt.p=c,Lt.T=o,mv(t,n)}}function gv(t,n,a){n=wi(a,n),n=ch(t.stateNode,n,2),t=nr(t,n,2),t!==null&&(Nr(t,2),ca(t))}function Xe(t,n,a){if(t.tag===3)gv(t,t,a);else for(;n!==null;){if(n.tag===3){gv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ur===null||!ur.has(o))){t=wi(a,t),a=hg(2),o=nr(n,a,2),o!==null&&(dg(a,o,n,t),Nr(o,2),ca(o));break}}n=n.return}}function Yh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Gx;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Bh=!0,c.add(a),t=Qx.bind(null,t,n,a),n.then(t,t))}function Qx(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(Ue&a)===a&&((vn===4||vn===3&&(Ue&62914560)===Ue&&300>Q()-Xc)&&(Ve&2)===0?qs(t,0):qc|=a,Is===Ue&&(Is=0)),ca(t)}function vv(t,n){n===0&&(n=Xl()),t=zr(t,n),t!==null&&(Nr(t,n),ca(t))}function Kx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),vv(t,a)}function Jx(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),vv(t,a)}function $x(t,n){return Wt(t,n)}var Ws=null,Ys=null,Zh=!1,$c=!1,jh=!1,hr=0;function ca(t){t!==Ys&&t.next===null&&(Ys===null?Ws=Ys=t:Ys=Ys.next=t),$c=!0,Zh||(Zh=!0,ey())}function ul(t,n){if(!jh&&$c){jh=!0;do for(var a=!1,o=Ws;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var x=o.suspendedLanes,A=o.pingedLanes;f=(1<<31-Kn(42|t)+1)-1,f&=c&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Sv(o,f))}else f=Ue,f=ga(o,o===tn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Xa(o,f)||(a=!0,Sv(o,f));o=o.next}while(a);jh=!1}}function ty(){_v()}function _v(){$c=Zh=!1;var t=0;hr!==0&&hy()&&(t=hr);for(var n=Q(),a=null,o=Ws;o!==null;){var c=o.next,f=xv(o,n);f===0?(o.next=null,a===null?Ws=c:a.next=c,c===null&&(Ys=a)):(a=o,(t!==0||(f&3)!==0)&&($c=!0)),o=c}hn!==0&&hn!==5||ul(t),hr!==0&&(hr=0)}function xv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Kn(f),A=1<<x,G=c[x];G===-1?((A&a)===0||(A&o)!==0)&&(c[x]=Ju(A,n)):G<=n&&(t.expiredLanes|=A),f&=~A}if(n=tn,a=Ue,a=ga(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(qe===2||qe===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Ee(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Xa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Ee(o),dt(a)){case 2:case 8:a=Tt;break;case 32:a=Ht;break;case 268435456:a=pe;break;default:a=Ht}return o=yv.bind(null,t),a=Wt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Ee(o),t.callbackPriority=2,t.callbackNode=null,2}function yv(t,n){if(hn!==0&&hn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Jc()&&t.callbackNode!==a)return null;var o=Ue;return o=ga(t,t===tn?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(rv(t,o,n),xv(t,Q()),t.callbackNode!=null&&t.callbackNode===a?yv.bind(null,t):null)}function Sv(t,n){if(Jc())return null;rv(t,n,!0)}function ey(){py(function(){(Ve&6)!==0?Wt(gt,ty):_v()})}function Qh(){if(hr===0){var t=Gr;t===0&&(t=Ur,Ur<<=1,(Ur&261888)===0&&(Ur=256)),hr=t}return hr}function Mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:jl(t)}function ny(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=Mv((c[Bt]||null).action),x=o.submitter;x&&(n=(n=x[Bt]||null)?Mv(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new $l("action","action",null,o,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(hr!==0){var G=new FormData(c,x);ah(a,{pending:!0,data:G,method:c.method,action:f},null,G)}}else typeof f=="function"&&(A.preventDefault(),G=new FormData(c,x),ah(a,{pending:!0,data:G,method:c.method,action:f},f,G))},currentTarget:c}]})}}for(var Kh=0;Kh<Mf.length;Kh++){var Jh=Mf[Kh],iy=Jh.toLowerCase(),ay=Jh[0].toUpperCase()+Jh.slice(1);Fi(iy,"on"+ay)}Fi(Zp,"onAnimationEnd"),Fi(jp,"onAnimationIteration"),Fi(Qp,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(dx,"onTransitionRun"),Fi(px,"onTransitionStart"),Fi(mx,"onTransitionCancel"),Fi(Kp,"onTransitionEnd"),wn("onMouseEnter",["mouseout","mouseover"]),wn("onMouseLeave",["mouseout","mouseover"]),wn("onPointerEnter",["pointerout","pointerover"]),wn("onPointerLeave",["pointerout","pointerover"]),Mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ry=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function Ev(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var A=o[x],G=A.instance,tt=A.currentTarget;if(A=A.listener,G!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=tt;try{f(c)}catch(lt){nc(lt)}c.currentTarget=null,f=G}else for(x=0;x<o.length;x++){if(A=o[x],G=A.instance,tt=A.currentTarget,A=A.listener,G!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=tt;try{f(c)}catch(lt){nc(lt)}c.currentTarget=null,f=G}}}}function Re(t,n){var a=n[le];a===void 0&&(a=n[le]=new Set);var o=t+"__bubble";a.has(o)||(Tv(n,t,2,!1),a.add(o))}function $h(t,n,a){var o=0;n&&(o|=4),Tv(a,t,o,n)}var tu="_reactListening"+Math.random().toString(36).slice(2);function td(t){if(!t[tu]){t[tu]=!0,Wa.forEach(function(a){a!=="selectionchange"&&(ry.has(a)||$h(a,!1,t),$h(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[tu]||(n[tu]=!0,$h("selectionchange",!1,n))}}function Tv(t,n,a,o){switch(d1(n)){case 2:var c=Ky;break;case 8:c=Jy;break;default:c=yd}a=c.bind(null,n,a,t),c=void 0,!lf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function ed(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var A=o.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=o.return;x!==null;){var G=x.tag;if((G===3||G===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=$t(A),x===null)return;if(G=x.tag,G===5||G===6||G===26||G===27){o=f=x;continue t}A=A.parentNode}}o=o.return}Tp(function(){var tt=f,lt=sf(a),_t=[];t:{var J=Jp.get(t);if(J!==void 0){var rt=$l,Pt=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":rt=k_;break;case"focusin":Pt="focus",rt=hf;break;case"focusout":Pt="blur",rt=hf;break;case"beforeblur":case"afterblur":rt=hf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Cp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=U_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=Z_;break;case Zp:case jp:case Qp:rt=O_;break;case Kp:rt=Q_;break;case"scroll":case"scrollend":rt=w_;break;case"wheel":rt=J_;break;case"copy":case"cut":case"paste":rt=z_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=wp;break;case"submit":rt=W_;break;case"toggle":case"beforetoggle":rt=tx}var Qt=(n&4)!==0,ve=!Qt&&(t==="scroll"||t==="scrollend"),$=Qt?J!==null?J+"Capture":null:J;Qt=[];for(var Y=tt,at;Y!==null;){var vt=Y;if(at=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||at===null||$===null||(vt=No(Y,$),vt!=null&&Qt.push(hl(Y,vt,at))),ve)break;Y=Y.return}0<Qt.length&&(J=new rt(J,Pt,null,a,lt),_t.push({event:J,listeners:Qt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",J=t==="mouseout"||t==="pointerout",rt&&a!==rf&&(Pt=a.relatedTarget||a.fromElement)&&($t(Pt)||Pt[ie]))break t;(J||rt)&&(Pt=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,J?(rt=a.relatedTarget||a.toElement,J=tt,rt=rt?$t(rt):null,rt!==null&&(ve=u(rt),Qt=rt.tag,rt!==ve||Qt!==5&&Qt!==27&&Qt!==6)&&(rt=null)):(J=null,rt=tt),J!==rt&&(Qt=Cp,vt="onMouseLeave",$="onMouseEnter",Y="mouse",(t==="pointerout"||t==="pointerover")&&(Qt=wp,vt="onPointerLeave",$="onPointerEnter",Y="pointer"),ve=J==null?Pt:De(J),at=rt==null?Pt:De(rt),Pt=new Qt(vt,Y+"leave",J,a,lt),Pt.target=ve,Pt.relatedTarget=at,vt=null,$t(lt)===tt&&(Qt=new Qt($,Y+"enter",rt,a,lt),Qt.target=at,Qt.relatedTarget=ve,vt=Qt),ve=vt,Qt=J&&rt?H(J,rt,sy):null,J!==null&&bv(_t,Pt,J,Qt,!1),rt!==null&&ve!==null&&bv(_t,ve,rt,Qt,!0)))}t:{if(J=tt?De(tt):window,rt=J.nodeName&&J.nodeName.toLowerCase(),rt==="select"||rt==="input"&&J.type==="file")var Xt=Bp;else if(Pp(J))if(Fp)Xt=ux;else{Xt=lx;var Le=ox}else rt=J.nodeName,!rt||rt.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?tt&&af(tt.elementType)&&(Xt=Bp):Xt=cx;if(Xt&&(Xt=Xt(t,tt))){zp(_t,Xt,a,lt);break t}Le&&Le(t,J,tt)}switch(Le=tt?De(tt):window,t){case"focusin":(Pp(Le)||Le.contentEditable==="true")&&(Ss=Le,xf=tt,Vo=null);break;case"focusout":Vo=xf=Ss=null;break;case"mousedown":yf=!0;break;case"contextmenu":case"mouseup":case"dragend":yf=!1,Wp(_t,a,lt);break;case"selectionchange":if(hx)break;case"keydown":case"keyup":Wp(_t,a,lt)}var te;if(pf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else ys?Np(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(Dp&&a.locale!=="ko"&&(ys||se!=="onCompositionStart"?se==="onCompositionEnd"&&ys&&(te=bp()):(Ya=lt,cf="value"in Ya?Ya.value:Ya.textContent,ys=!0)),Le=eu(tt,se),0<Le.length&&(se=new Rp(se,t,null,a,lt),_t.push({event:se,listeners:Le}),te?se.data=te:(te=Op(a),te!==null&&(se.data=te)))),(te=nx?ix(t,a):ax(t,a))&&(se=eu(tt,"onBeforeInput"),0<se.length&&(Le=new Rp("onBeforeInput","beforeinput",null,a,lt),_t.push({event:Le,listeners:se}),Le.data=te)),ny(_t,t,tt,a,lt)}Ev(_t,n)})}function hl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function eu(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=No(t,a),c!=null&&o.unshift(hl(t,c,f)),c=No(t,n),c!=null&&o.push(hl(t,c,f))),t.tag===3)return o;t=t.return}return[]}function sy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function bv(t,n,a,o,c){for(var f=n._reactName,x=[];a!==null&&a!==o;){var A=a,G=A.alternate,tt=A.stateNode;if(A=A.tag,G!==null&&G===o)break;A!==5&&A!==26&&A!==27||tt===null||(G=tt,c?(tt=No(a,f),tt!=null&&x.unshift(hl(a,tt,G))):c||(tt=No(a,f),tt!=null&&x.push(hl(a,tt,G)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var oy=/\r\n?/g,ly=/\u0000|\uFFFD/g;function Av(t){return(typeof t=="string"?t:""+t).replace(oy,`
`).replace(ly,"")}function Cv(t,n){return n=Av(n),Av(t)===n}function We(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||vs(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&vs(t,""+o);else return;break;case"className":Zl(t,"class",o);break;case"tabIndex":Zl(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Zl(t,a,o);break;case"style":Mp(t,o,f);return;case"data":if(n!=="object"){Zl(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=jl(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",c.name,c,null),We(t,n,"formEncType",c.formEncType,c,null),We(t,n,"formMethod",c.formMethod,c,null),We(t,n,"formTarget",c.formTarget,c,null)):(We(t,n,"encType",c.encType,c,null),We(t,n,"method",c.method,c,null),We(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=jl(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=$i);return;case"onScroll":o!=null&&Re("scroll",t);return;case"onScrollEnd":o!=null&&Re("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=jl(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Re("beforetoggle",t),Re("toggle",t),Yl(t,"popover",o);break;case"xlinkActuate":_a(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":_a(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":_a(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":_a(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":_a(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":_a(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":_a(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":_a(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":_a(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Yl(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=C_.get(a)||a,Yl(t,a,o);else return}Fe=!0}function nd(t,n,a,o,c,f){switch(a){case"style":Mp(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")vs(t,o);else if(typeof o=="number"||typeof o=="bigint")vs(t,""+o);else return;break;case"onScroll":o!=null&&Re("scroll",t);return;case"onScrollEnd":o!=null&&Re("scrollend",t);return;case"onClick":o!=null&&(t.onclick=$i);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$e.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Bt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break t}Fe=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Yl(t,a,o)}return}Fe=!0}function jn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",t),Re("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,f,x,a,null)}}c&&We(t,n,"srcSet",a.srcSet,a,null),o&&We(t,n,"src",a.src,a,null);return;case"input":Re("invalid",t);var A=f=x=c=null,G=null,tt=null;for(o in a)if(a.hasOwnProperty(o)){var lt=a[o];if(lt!=null)switch(o){case"name":c=lt;break;case"type":x=lt;break;case"checked":G=lt;break;case"defaultChecked":tt=lt;break;case"value":f=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:We(t,n,o,lt,a,null)}}_p(t,f,A,G,tt,x,c,!1);return;case"select":Re("invalid",t),o=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":o=A;default:We(t,n,c,A,a,null)}n=f,a=x,t.multiple=!!o,n!=null?gs(t,!!o,n,!1):a!=null&&gs(t,!!o,a,!0);return;case"textarea":Re("invalid",t),f=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":o=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:We(t,n,x,A,a,null)}yp(t,o,c,f);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(o=a[G],o!=null))switch(G){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:We(t,n,G,o,a,null)}return;case"dialog":Re("beforetoggle",t),Re("toggle",t),Re("cancel",t),Re("close",t);break;case"iframe":case"object":Re("load",t);break;case"video":case"audio":for(o=0;o<fl.length;o++)Re(fl[o],t);break;case"image":Re("error",t),Re("load",t);break;case"details":Re("toggle",t);break;case"embed":case"source":case"link":Re("error",t),Re("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(o=a[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,tt,o,a,null)}return;default:if(af(n)){for(lt in a)a.hasOwnProperty(lt)&&(o=a[lt],o!==void 0&&nd(t,n,lt,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&We(t,n,A,o,a,null))}var cy={};function uy(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,A=null,G=null,tt=null,lt=null;for(rt in a){var _t=a[rt];if(a.hasOwnProperty(rt)&&_t!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":G=_t;default:o.hasOwnProperty(rt)||We(t,n,rt,null,o,_t)}}for(var J in o){var rt=o[J];if(_t=a[J],o.hasOwnProperty(J)&&(rt!=null||_t!=null))switch(J){case"type":rt!==_t&&(Fe=!0),f=rt;break;case"name":rt!==_t&&(Fe=!0),c=rt;break;case"checked":rt!==_t&&(Fe=!0),tt=rt;break;case"defaultChecked":rt!==_t&&(Fe=!0),lt=rt;break;case"value":rt!==_t&&(Fe=!0),x=rt;break;case"defaultValue":rt!==_t&&(Fe=!0),A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==_t&&We(t,n,J,rt,o,_t)}}ef(t,x,A,G,tt,lt,f,c);return;case"select":rt=x=A=J=null;for(f in a)if(G=a[f],a.hasOwnProperty(f)&&G!=null)switch(f){case"value":break;case"multiple":rt=G;default:o.hasOwnProperty(f)||We(t,n,f,null,o,G)}for(c in o)if(f=o[c],G=a[c],o.hasOwnProperty(c)&&(f!=null||G!=null))switch(c){case"value":f!==G&&(Fe=!0),J=f;break;case"defaultValue":f!==G&&(Fe=!0),A=f;break;case"multiple":f!==G&&(Fe=!0),x=f;default:f!==G&&We(t,n,c,f,o,G)}n=A,a=x,o=rt,J!=null?gs(t,!!a,J,!1):!!o!=!!a&&(n!=null?gs(t,!!a,n,!0):gs(t,!!a,a?[]:"",!1));return;case"textarea":rt=J=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:We(t,n,A,null,o,c)}for(x in o)if(c=o[x],f=a[x],o.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Fe=!0),J=c;break;case"defaultValue":c!==f&&(Fe=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&We(t,n,x,c,o,f)}xp(t,J,rt);return;case"option":for(var Pt in a)if(J=a[Pt],a.hasOwnProperty(Pt)&&J!=null&&!o.hasOwnProperty(Pt))switch(Pt){case"selected":t.selected=!1;break;default:We(t,n,Pt,null,o,J)}for(G in o)if(J=o[G],rt=a[G],o.hasOwnProperty(G)&&J!==rt&&(J!=null||rt!=null))switch(G){case"selected":J!==rt&&(Fe=!0),t.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:We(t,n,G,J,o,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)J=a[Qt],a.hasOwnProperty(Qt)&&J!=null&&!o.hasOwnProperty(Qt)&&We(t,n,Qt,null,o,J);for(tt in o)if(J=o[tt],rt=a[tt],o.hasOwnProperty(tt)&&J!==rt&&(J!=null||rt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:We(t,n,tt,J,o,rt)}return;default:if(af(n)){for(var ve in a)J=a[ve],a.hasOwnProperty(ve)&&J!==void 0&&!o.hasOwnProperty(ve)&&nd(t,n,ve,void 0,o,J);for(lt in o)J=o[lt],rt=a[lt],!o.hasOwnProperty(lt)||J===rt||J===void 0&&rt===void 0||nd(t,n,lt,J,o,rt);return}}for(var $ in a)J=a[$],a.hasOwnProperty($)&&J!=null&&!o.hasOwnProperty($)&&We(t,n,$,null,o,J);for(_t in o)J=o[_t],rt=a[_t],!o.hasOwnProperty(_t)||J===rt||J==null&&rt==null||We(t,n,_t,J,o,rt)}function Rv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,x=c.initiatorType,A=c.duration;if(f&&A&&Rv(x)){for(x=0,A=c.responseEnd,o+=1;o<a.length;o++){var G=a[o],tt=G.startTime;if(tt>A)break;var lt=G.transferSize,_t=G.initiatorType;lt&&Rv(_t)&&(G=G.responseEnd,x+=lt*(G<A?1:(A-tt)/(G-tt)))}if(--o,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var id=null,ad=null;function dl(t){return t.nodeType===9?t:t.ownerDocument}function wv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Uv(t,n,a,o){return a=dl(a).createElement(t),a[Dt]=o,a[Bt]=n,jn(a,t,n),on(a),a}function rd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var sd=null;function hy(){var t=window.event;return t&&t.type==="popstate"?t===sd?!1:(sd=t,!0):(sd=null,!1)}var od=typeof setTimeout=="function"?setTimeout:void 0,dy=typeof clearTimeout=="function"?clearTimeout:void 0,Lv=typeof Promise=="function"?Promise:void 0,Nv=typeof requestAnimationFrame=="function"?requestAnimationFrame:od,py=typeof queueMicrotask=="function"?queueMicrotask:typeof Lv<"u"?function(t){return Lv.resolve(null).then(t).catch(my)}:od;function my(t){setTimeout(function(){throw t})}function dr(t){return t==="head"}function Ov(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),to(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,md(a);for(var f=a.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[en]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&md(t.ownerDocument.body);a=c}while(a);to(n)}function Pv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function zv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Bv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function gy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ld(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return gy(n,a,t)}function vy(t){return t.documentElement.clientHeight}function _y(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xy(t,n,a,o,c,f,x,A,G){var tt=n.nodeType===9?n:n.ownerDocument;try{var lt=tt.startViewTransition({update:function(){var J=tt.defaultView,rt=J.navigation&&J.navigation.transition,Pt=tt.fonts.status;o();var Qt=[];if(Pt==="loaded"&&(vy(tt),tt.fonts.status==="loading"&&Qt.push(tt.fonts.ready)),Pt=Qt.length,t!==null)for(var ve=t.suspenseyImages,$=0,Y=0;Y<ve.length;Y++){var at=ve[Y];if(!at.complete){var vt=at.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<J.innerHeight&&vt.left<J.innerWidth){if($+=a1(at),$>au){Qt.length=Pt;break}at=new Promise(_y.bind(at)),Qt.push(at)}}}if(0<Qt.length)return J=Promise.race([Promise.all(Qt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,J]):J).then(f,f);if(c(),rt)return rt.finished.then(f,f);f()},types:a});tt.__reactViewTransition=lt;var _t=[];return lt.ready.then(function(){for(var J=tt.documentElement.getAnimations({subtree:!0}),rt=0;rt<J.length;rt++){var Pt=J[rt],Qt=Pt.effect,ve=Qt.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){_t.push(Pt),Pt=Qt.getKeyframes();for(var $=ve=void 0,Y=!0,at=0;at<Pt.length;at++){var vt=Pt[at],Xt=vt.width;if(ve===void 0)ve=Xt;else if(ve!==Xt){Y=!1;break}if(Xt=vt.height,$===void 0)$=Xt;else if($!==Xt){Y=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}Y&&ve!==void 0&&$!==void 0&&(Qt.setKeyframes(Pt),Y=getComputedStyle(Qt.target,Qt.pseudoElement),Y.width!==ve||Y.height!==$)&&(Y=Pt[0],Y.width=ve,Y.height=$,Y=Pt[Pt.length-1],Y.width=ve,Y.height=$,Qt.setKeyframes(Pt))}}x()},function(J){tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&G(J)}finally{o(),c(),x()}}),lt.finished.finally(function(){for(var J=0;J<_t.length;J++)_t[J].cancel();tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null),A()}),lt}catch{return o(),c(),x(),null}}function $r(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}$r.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:R({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},$r.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},$r.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fv(t){return{name:t,group:new $r("group",t),imagePair:new $r("image-pair",t),old:new $r("old",t),new:new $r("new",t)}}function Mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Mi.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Hv(f,t,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(G){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,G):n.handleEvent(G)}),o!==null&&(c=x.removeEventListener.bind(x,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Zs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),p(this._fragmentFiber.child,!1,yy,t,A,o)}this._eventListeners=f}};function yy(t,n,a,o){return M(t).addEventListener(n,a,o),!1}Mi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Hv(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=Zs(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Sy,t,a,c),o.splice(n,1),f!==null&&f()}};function Sy(t,n,a,o){return M(t).removeEventListener(n,a,o),!1}function Zs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Iv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Hv(t,n,a,o){if(t.length===0)return-1;o=Iv(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Iv(f.optionsOrUseCapture)===o)return c}return-1}Mi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,Zs(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,Zs(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Mi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Vv,t,void 0,void 0)};function Vv(t,n){return t.tag===6?!1:(t=M(t),Ny(t,n))}Mi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,cd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Vv(n[a],t);a--);};function cd(t,n){return n.push(t),!1}Mi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=dl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,My,t,void 0,void 0))};function My(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ey,t,void 0,void 0)};function Ey(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}Mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,Ty,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var o=ki[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):ki[n++]=o}ki.length=n}};function Ty(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var ki=[],ud=!1;function by(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),ud||(ud=!0,Oy(function(){ud=!1;var o=ki;ki=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Mi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ay,t,void 0,void 0),t};function Ay(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}Mi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},Mi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,cd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),G=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||G||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cy(t,n,a,o,c){var f=$t(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=H(a,f,z),n===null?n=!1:(p(n,!0,C,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=H(o,f,z),n===null?n=!1:(p(n,!0,b,f,o),f=S,D=S=null,n=f!==null)),n):!1}function Gv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,cd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=M(o),Gv(t,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=M(c),Gv(c,a)):M(c).scrollIntoView(t),o+=a?-1:1}};function Ry(t,n){return t=M(t),kv(t,n),!1}function kv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function qv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,Zs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,A=0;A<ki.length;A++){var G=ki[A];(G.fragmentInstance!==n||G.observer!==f||G.instance!==t)&&(ki[x++]=G)}ki.length=x,f.observe(t)}),kv(t,n))}function wy(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,Zs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?by(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function fd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fd(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Dy(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[en])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Oi(t.nextSibling),t===null)break}return null}function Uy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oi(t.nextSibling),t===null))return null;return t}function Xv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oi(t.nextSibling),t===null))return null;return t}function hd(t){return t.data==="$?"||t.data==="$~"}function dd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ly(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var pd=null;function Wv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Yv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Ny(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function Oy(t){Nv(function(){Nv(function(n){return t(n)})})}function Zv(t,n,a){switch(n=dl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function jv(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&We(t,n,o,null,cy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===$i&&(t.onclick=null),Ae(t)}function md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var Pi=new Map,Qv=new Set;function pl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=qt.d;qt.d={f:Py,r:zy,D:By,C:Fy,L:Iy,m:Hy,X:Gy,S:Vy,M:ky};function Py(){var t=Ua.f(),n=jc();return t||n}function zy(t){var n=cn(t);n!==null&&n.tag===5&&n.type==="form"?Jm(n):Ua.r(t)}var js=typeof document>"u"?null:document;function Kv(t,n,a){var o=js;if(o&&typeof n=="string"&&n){var c=Ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Qv.has(c)||(Qv.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),jn(n,"link",t),on(n),o.head.appendChild(n)))}}function By(t){Ua.D(t),Kv("dns-prefetch",t,null)}function Fy(t,n){Ua.C(t,n),Kv("preconnect",t,n)}function Iy(t,n,a){Ua.L(t,n,a);var o=js;if(o&&t&&n){var c='link[rel="preload"][as="'+Ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ci(a.imageSizes)+'"]')):c+='[href="'+Ci(t)+'"]';var f=c;switch(n){case"style":f=Qs(t);break;case"script":f=Ks(t)}if(!(Pi.has(f)||(t=R({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Pi.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(ml(f))||n==="script"&&o.querySelector(gl(f))))){var x=o.createElement("link");jn(x,"link",t),n==="style"&&(x[Je]=!0,x.onload=x.onerror=function(){Jn(x)}),on(x),o.head.appendChild(x)}}}function Hy(t,n){Ua.m(t,n);var a=js;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ci(o)+'"][href="'+Ci(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Ks(t)}if(!Pi.has(f)&&(t=R({rel:"modulepreload",href:t},n),Pi.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}o=a.createElement("link"),jn(o,"link",t),on(o),a.head.appendChild(o)}}}function Vy(t,n,a){Ua.S(t,n,a);var o=js;if(o&&t){var c=Bn(o).hoistableStyles,f=Qs(t);n=n||"default";var x=c.get(f);if(!x){var A={loading:0,preload:null};if(x=o.querySelector(ml(f)))A.loading=5;else{t=R({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Pi.get(f))&&gd(t,a);var G=x=o.createElement("link");on(G),jn(G,"link",t),G._p=new Promise(function(tt,lt){G.onload=tt,G.onerror=lt}),G.addEventListener("load",function(){A.loading|=1}),G.addEventListener("error",function(){A.loading|=2}),A.loading|=4,nu(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(f,x)}}}function Gy(t,n){Ua.X(t,n);var a=js;if(a&&t){var o=Bn(a).hoistableScripts,c=Ks(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=R({src:t,async:!0},n),(n=Pi.get(c))&&vd(t,n),f=a.createElement("script"),on(f),jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function ky(t,n){Ua.M(t,n);var a=js;if(a&&t){var o=Bn(a).hoistableScripts,c=Ks(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=R({src:t,async:!0,type:"module"},n),(n=Pi.get(c))&&vd(t,n),f=a.createElement("script"),on(f),jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Jv(t,n,a,o){var c=(c=I.current)?pl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Qs(a.href),n=Bn(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Qs(a.href);var f=Bn(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(ml(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Pi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pi.set(t,f)),qy(c,t,f,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=Bn(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Qs(t){return'href="'+Ci(t)+'"'}function ml(t){return'link[rel="stylesheet"]['+t+"]"}function $v(t){return R({},t,{"data-precedence":t.precedence,precedence:null})}function qy(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Je]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Je]=!0,n.onload=n.onerror=Jn.bind(null,n),jn(n,"link",a),on(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Ks(t){return'[src="'+Ci(t)+'"]'}function gl(t){return"script[async]"+t}function t1(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ci(a.href)+'"]');if(o)return n.instance=o,on(o),o;var c=R({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),on(o),jn(o,"style",c),nu(o,a.precedence,t),n.instance=o;case"stylesheet":c=Qs(a.href);var f=t.querySelector(ml(c));if(f)return n.state.loading|=4,n.instance=f,on(f),f;o=$v(a),(c=Pi.get(c))&&gd(o,c),f=(t.ownerDocument||t).createElement("link"),on(f);var x=f;return x._p=new Promise(function(A,G){x.onload=A,x.onerror=G}),jn(f,"link",o),n.state.loading|=4,nu(f,a.precedence,t),n.instance=f;case"script":return f=Ks(a.src),(c=t.querySelector(gl(f)))?(n.instance=c,on(c),c):(o=a,(c=Pi.get(f))&&(o=R({},a),vd(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),on(c),jn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,nu(o,a.precedence,t));return n.instance}function nu(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,x=0;x<o.length;x++){var A=o[x];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function gd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var iu=null;function e1(t,n,a){if(iu===null){var o=new Map,c=iu=new Map;c.set(a,o)}else c=iu,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[en]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var A=o.get(x);A?A.push(f):o.set(x,[f])}}return o}function _d(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Xy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function n1(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function i1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function a1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function r1(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=a1(n),t.suspenseyImages.push(n)),t=Zy.bind(t),n.decode().then(t,t))}function Wy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Qs(o.href),f=n.querySelector(ml(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,on(f);return}f=n.ownerDocument||n,o=$v(o),(c=Pi.get(c))&&gd(o,c),f=f.createElement("link"),on(f);var x=f;x._p=new Promise(function(A,G){x.onload=A,x.onerror=G}),jn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var au=0;function Yy(t,n){return t.stylesheets&&t.count===0&&su(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&su(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&au===0&&(au=62500*fy());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&su(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>au?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function s1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)su(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,s1(this)}function Zy(){this.imgCount--,s1(this)}var ru=null;function su(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ru=new Map,n.forEach(jy,t),ru=null,vl.call(t))}function jy(t,n){if(!(n.state.loading&4)){var a=ru.get(t);if(a)var o=a.get(null);else{a=new Map,ru.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,c),a.set(x,c),this.count++,o=vl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Js={$$typeof:X,Provider:null,Consumer:null,_currentValue:he,_currentValue2:he,_threadCount:0};function Qy(t,n,a,o,c,f,x,A,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.transitionTypes=null,this.incompleteTransitions=new Map}function o1(t,n,a,o,c,f,x,A,G,tt,lt,_t){return t=new Qy(t,n,a,x,G,tt,lt,_t,A),n=1,f===!0&&(n|=24),f=ci(3,null,null,n),t.current=f,f.stateNode=t,n=Nf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Bf(f),t}function l1(t){return t?(t=Ts,t):Ts}function c1(t,n,a,o,c,f){c=l1(c),o.context===null?o.context=c:o.pendingContext=c,o=er(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=nr(t,o,n),a!==null&&(di(a,t,n),Zo(a,t,n))}function u1(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function xd(t,n){u1(t,n),(t=t.alternate)&&u1(t,n)}function f1(t){if(t.tag===13||t.tag===31){var n=zr(t,67108864);n!==null&&di(n,t,67108864),xd(t,67108864)}}function h1(t){if(t.tag===13||t.tag===31){var n=Si();n=ft(n);var a=zr(t,n);a!==null&&di(a,t,n),xd(t,n)}}var $s=!0;function Ky(t,n,a,o){var c=Lt.T;Lt.T=null;var f=qt.p;try{qt.p=2,yd(t,n,a,o)}finally{qt.p=f,Lt.T=c}}function Jy(t,n,a,o){var c=Lt.T;Lt.T=null;var f=qt.p;try{qt.p=8,yd(t,n,a,o)}finally{qt.p=f,Lt.T=c}}function yd(t,n,a,o){if($s){var c=Sd(o);if(c===null)ed(t,n,o,ou,a),p1(t,o);else if(tS(c,t,n,a,o))o.stopPropagation();else if(p1(t,o),n&4&&-1<$y.indexOf(t)){for(;c!==null;){var f=cn(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ji(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var G=1<<31-Kn(x);A.entanglements[1]|=G,x&=~G}ca(f),(Ve&6)===0&&(Wc=Q()+500,ul(0))}}break;case 31:case 13:A=zr(f,2),A!==null&&di(A,f,2),jc(),xd(f,2)}if(f=Sd(o),f===null&&ed(t,n,o,ou,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else ed(t,n,o,null,a)}}function Sd(t){return t=sf(t),Md(t)}var ou=null;function Md(t){if(ou=null,t=$t(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ou=t,null}function d1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case gt:return 2;case Tt:return 8;case Ht:case kt:return 32;case pe:return 268435456;default:return 32}default:return 32}}var Ed=!1,pr=null,mr=null,gr=null,_l=new Map,xl=new Map,vr=[],$y="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function p1(t,n){switch(t){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function yl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=cn(n),n!==null&&f1(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function tS(t,n,a,o,c){switch(n){case"focusin":return pr=yl(pr,t,n,a,o,c),!0;case"dragenter":return mr=yl(mr,t,n,a,o,c),!0;case"mouseover":return gr=yl(gr,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return _l.set(f,yl(_l.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,xl.set(f,yl(xl.get(f)||null,t,n,a,o,c)),!0}return!1}function m1(t){var n=$t(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Ct(t.priority,function(){h1(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ct(t.priority,function(){h1(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Sd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);rf=o,a.target.dispatchEvent(o),rf=null}else return n=cn(a),n!==null&&f1(n),t.blockedOn=a,!1;n.shift()}return!0}function g1(t,n,a){lu(t)&&a.delete(n)}function eS(){Ed=!1,pr!==null&&lu(pr)&&(pr=null),mr!==null&&lu(mr)&&(mr=null),gr!==null&&lu(gr)&&(gr=null),_l.forEach(g1),xl.forEach(g1)}function cu(t,n){t.blockedOn===n&&(t.blockedOn=null,Ed||(Ed=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,eS)))}var uu=null;function v1(t){uu!==t&&(uu=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){uu===t&&(uu=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(Md(o||a)===null)continue;break}var f=cn(a);f!==null&&(t.splice(n,3),n-=3,ah(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function to(t){function n(G){return cu(G,t)}pr!==null&&cu(pr,t),mr!==null&&cu(mr,t),gr!==null&&cu(gr,t),_l.forEach(n),xl.forEach(n);for(var a=0;a<vr.length;a++){var o=vr[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<vr.length&&(a=vr[0],a.blockedOn===null);)m1(a),a.blockedOn===null&&vr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],x=c[Bt]||null;if(typeof f=="function")x||v1(a);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Bt]||null)A=x.formAction;else if(Md(c)!==null)continue}else A=x.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),v1(a)}}}function _1(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Td(t){this._internalRoot=t}fu.prototype.render=Td.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Si();c1(a,o,t,n,null,null)},fu.prototype.unmount=Td.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;c1(t.current,2,null,t,null,null),jc(),n[ie]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var n=nt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<vr.length&&n!==0&&n<vr[a].priority;a++);vr.splice(a,0,t),a===0&&m1(t)}};var x1=e.version;if(x1!=="19.3.1")throw Error(s(527,x1,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var nS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Lt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hu.isDisabled&&hu.supportsFiber)try{Ne=hu.inject(nS),sn=hu}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=lg,f=cg,x=ug;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=o1(t,1,!1,null,null,a,o,null,c,f,x,_1),t[ie]=n.current,td(t),new Td(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=lg,x=cg,A=ug,G=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=o1(t,1,!0,n,a??null,o,c,G,f,x,A,_1),n.context=l1(null),a=n.current,o=Si(),o=ft(o),c=er(o),c.callback=null,nr(a,c,o),a=o,n.current.lanes=a,Nr(n,a),ca(n),t[ie]=n.current,td(t),new fu(n)},Ml.version="19.3.1",Ml}var w1;function pS(){if(w1)return Cd.exports;w1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Cd.exports=dS(),Cd.exports}var mS=pS();const ti=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],D1={mingfei:0,zihang:4,zero:7,erii:2};class gS{constructor(){st(this,"ctx",null);st(this,"masterGain",null);st(this,"dryBus",null);st(this,"wetBus",null);st(this,"padGain",null);st(this,"chimeTimer",null);st(this,"enabled",!1);st(this,"rainBus",null);st(this,"steamBus",null);st(this,"arcticWindBus",null);st(this,"arcticFrostBus",null);st(this,"eriiWindBus",null);st(this,"eriiWindFilter",null);st(this,"eriiSubBus",null);st(this,"eriiChimeClock",0);st(this,"impact",null);st(this,"lastHeat",0);st(this,"padFilter");st(this,"padDirty",!1);st(this,"hush",!1);st(this,"scene","");st(this,"previous",0);st(this,"thunderAt",1/0);st(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;const e=Array.from(this.ringing.entries());this.ringing.clear();for(const[i,{gain:s,startAt:l}]of e){const u=s.context.currentTime,d=s.gain;if(l>u+.002){d.cancelScheduledValues(u),d.setValueAtTime(1e-5,u);try{i.stop(u)}catch{}try{i.disconnect(),s.disconnect()}catch{}continue}if(typeof d.cancelAndHoldAtTime=="function")d.cancelAndHoldAtTime(u);else{const h=d.value;d.cancelScheduledValues(u),d.setValueAtTime(h,u)}d.linearRampToValueAtTime(0,u+.06);try{i.stop(u+.07)}catch{}}}note(e){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const s=i.currentTime,l=(u,d,h,m)=>{const g=i.createGain();g.gain.setValueAtTime(1e-5,s),g.gain.exponentialRampToValueAtTime(d,s+(m?.26:.035)),g.gain.exponentialRampToValueAtTime(1e-5,s+h),(m?u.connect(m):u).connect(g).connect(this.masterGain),this.ringing.set(u,{gain:g,startAt:s}),u.onended=()=>{this.ringing.delete(u),u.disconnect(),g.disconnect(),m==null||m.disconnect()},u.start(s),u.stop(s+h)};if(e==="bell")for(const[u,d,h]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const m=i.createOscillator();m.frequency.value=u,l(m,d,h)}else{const u=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let g=0;g<h.length;g++)h[g]=Math.random()*2-1;u.buffer=d;const m=i.createBiquadFilter();m.frequency.setValueAtTime(198,s),m.frequency.exponentialRampToValueAtTime(72,s+2),l(u,.85,3,m)}}ambience(e,i,s,l){var h,m,g,v;const u=this.scene!==e||i<this.previous;(u||!this.enabled||document.hidden)&&this.silenceEvents();const d=this.enabled&&(e==="mingfei"&&s||e==="erii"&&s);if((u||d!==this.hush||e!=="erii"&&this.padDirty)&&this.ctx){this.hush=d,(u||e!=="erii")&&(this.padDirty=!1);const p=this.ctx.currentTime;(h=this.padGain)==null||h.gain.cancelScheduledValues(p),(m=this.padFilter)==null||m.frequency.cancelScheduledValues(p),(g=this.padGain)==null||g.gain.setTargetAtTime(d?.036:.085,p,.14),(v=this.padFilter)==null||v.frequency.setTargetAtTime(d?240:580,p,.14)}!u&&this.enabled&&!document.hidden&&(e==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),e==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=e,this.previous=i}storm(e,i,s){var d,h,m;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),v=g.getChannelData(0);for(let _=0;_<v.length;_++)v[_]=2*Math.random()-1;const p=l.createBufferSource();p.buffer=g,p.loop=!0;for(const _ of[!0,!1]){const y=l.createBiquadFilter();y.type=_?"bandpass":"lowpass",y.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,p.connect(y).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}p.start()}const u=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,u,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*s:0,u,.06),e&&s>.35&&this.lastHeat<=.35){const g=l.createOscillator(),v=l.createGain();g.frequency.setValueAtTime(126,u),g.frequency.exponentialRampToValueAtTime(42,u+.46),v.gain.setValueAtTime(.001,u),v.gain.exponentialRampToValueAtTime(.48,u+.04),v.gain.exponentialRampToValueAtTime(.001,u+.7),g.connect(v).connect(this.masterGain),g.start(),g.stop(u+.72),this.impact=g,g.onended=()=>{this.impact===g&&(this.impact=null)}}if(!e)try{(m=this.impact)==null||m.stop()}catch{}this.lastHeat=e?s:0}arctic(e,i,s,l){var m,g;const u=this.ctx;if(!u||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.arcticWindBus){const v=u.createBuffer(1,u.sampleRate*4,u.sampleRate),p=v.getChannelData(0);for(let S=0;S<p.length;S++)p[S]=2*Math.random()-1;const _=u.createBufferSource();_.buffer=v,_.loop=!0;const y=u.createBiquadFilter();y.type="bandpass",y.frequency.value=390,y.Q.value=1.6;const E=u.createGain();E.gain.value=0,_.connect(y).connect(E).connect(this.masterGain),this.arcticWindBus=E;const T=u.createBiquadFilter();T.type="bandpass",T.frequency.value=2550,T.Q.value=2.8;const M=u.createGain();M.gain.value=0,_.connect(T).connect(M).connect(this.masterGain),this.arcticFrostBus=M,_.start()}const d=u.currentTime,h=Math.min(1.6,i*(1+l*.7));(m=this.arcticWindBus)==null||m.gain.setTargetAtTime(e?.095*h:0,d,.12),(g=this.arcticFrostBus)==null||g.gain.setTargetAtTime(e?.022*h+.045*s:0,d,.1)}eriiAmbience(e,i,s,l=!1,u=0){var _,y,E;const d=this.ctx;if(!d||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.eriiWindBus){const T=d.createBuffer(1,d.sampleRate*4,d.sampleRate),M=T.getChannelData(0);let S=0;for(let R=0;R<M.length;R++)S=S*.88+(Math.random()*2-1)*.12,M[R]=S*2.6;const D=d.createBufferSource();D.buffer=T,D.loop=!0;const C=d.createBiquadFilter();C.type="bandpass",C.frequency.value=540,C.Q.value=1.15;const b=d.createGain();b.gain.value=0,D.connect(C).connect(b).connect(this.masterGain),this.eriiWindFilter=C,this.eriiWindBus=b;const z=d.createOscillator();z.type="sine",z.frequency.value=55;const H=d.createGain();H.gain.value=0,z.connect(H).connect(this.masterGain),z.start(),this.eriiSubBus=H,D.start()}const h=d.currentTime,m=(i===0?520:i===1?840:210)+u*360,g=e?l&&u<.05?0:i===0?.048:i===1?.105:.032:0,v=e?Math.min(.19,g+u*.125):0,p=!e||l?0:i===1?.068:i===2?.045:0;if((_=this.eriiWindFilter)==null||_.frequency.setTargetAtTime(m,h,.25),(y=this.eriiWindBus)==null||y.gain.setTargetAtTime(v,h,.09),(E=this.eriiSubBus)==null||E.gain.setTargetAtTime(p,h,.14),e&&i===0&&!l){if(this.eriiChimeClock+=s,this.eriiChimeClock>5.4){this.eriiChimeClock=0;const T=[1174.66,1318.51,1479.98,1760,1975.53],M=T[Math.floor(Math.random()*T.length)];this.scheduleTone(M,.028,0,1.55,"sine"),this.scheduleTone(M*2.003,.011,.015,.9,"sine")}}else this.eriiChimeClock=2}playEriiTap(e){if(!(!this.enabled||!this.ensureContext()||!this.dryBus))if(e==="duck")this.scheduleTone(1479.98,.055,0,.42,"sine"),this.scheduleTone(1760,.048,.075,.55,"sine");else if(e==="dove")this.scheduleTone(1174.66,.036,0,.9,"sine"),this.scheduleTone(1479.98,.032,.09,1.1,"sine"),this.scheduleTone(1760,.024,.19,1.2,"triangle");else if(e==="tower")[587.33,739.99,880,1174.66].forEach((s,l)=>{this.scheduleTone(s,.044-l*.005,l*.07,1.45,"triangle")});else if(e==="slash")this.scheduleTone(2637.02,.058,0,.22,"sawtooth",587.33),this.scheduleTone(1174.66,.042,.02,.85,"triangle",880),this.scheduleTone(146.83,.095,0,.52,"sine",65.41);else if(e==="water")this.scheduleTone(1760,.034,0,.72,"sine",1479.98),this.scheduleTone(880,.026,.06,1.25,"sine");else if(e==="memory"){const s=[880,1174.66,739.99],l=s[Math.floor(Math.random()*s.length)];this.scheduleTone(l,.032,0,1.6,"sine")}else{const s=[1174.66,1318.51,1479.98,1760,1975.53],l=s[Math.floor(Math.random()*s.length)];this.scheduleTone(l,.042,0,1.15,"sine")}}playEriiGale(e=!1){var l,u,d;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(u=this.padGain)==null||u.gain.setTargetAtTime(.018,s+.15,.22),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,s+(e?.45:1.55),.35),e){this.scheduleTone(587.33,.08,.05,1.3,"sine"),this.scheduleTone(293.66,.07,.12,1.5,"triangle");return}[880,1174.66,1318.51,1479.98,1760,2349.32].forEach((h,m)=>{this.scheduleTone(h,.026-m*.002,.04+m*.11,.95,"sine")}),this.scheduleTone(98,.13,.12,1.25,"sine",55),this.scheduleTone(65.41,.14,1.18,.34,"sine",41.2),this.scheduleTone(1975.53,.032,1.36,.32,"triangle",1174.66),this.scheduleTone(146.83,.12,1.4,2.7,"triangle"),this.scheduleTone(220,.09,1.43,2.4,"sine"),this.scheduleTone(440,.044,1.46,2,"sine")}playEriiRedWell(e=!1){var u,d,h,m;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(u=this.padGain)==null||u.gain.cancelScheduledValues(s),(d=this.padFilter)==null||d.frequency.cancelScheduledValues(s),(h=this.padGain)==null||h.gain.setTargetAtTime(.028,s,.08),(m=this.padFilter)==null||m.frequency.setTargetAtTime(220,s,.12),this.scheduleTone(98,.16,.05,1.65,"sine",49),e){this.scheduleTone(587.33,.055,.35,2,"sine");return}[[1174.66,1.15,2.1],[1108.73,1.95,1.9],[880,2.75,2.2],[739.99,3.65,2.3],[587.33,4.55,2.8]].forEach(([g,v,p])=>{this.scheduleTone(g,.046,v,p,"sine"),this.scheduleTone(g*.5,.022,v+.02,p*.9,"triangle")})}playEriiDreamWake(e=!1){var l,u,d,h;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!1,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(u=this.padFilter)==null||u.frequency.cancelScheduledValues(s),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,s+.2,.45),(h=this.padFilter)==null||h.frequency.setTargetAtTime(580,s+.2,.45),e){this.scheduleTone(880,.055,.06,1.4,"sine");return}[587.33,739.99,880,1174.66,1479.98,1760].forEach((m,g)=>{this.scheduleTone(m,.048-g*.004,.12+g*.14,1.85,"sine")})}scheduleTone(e,i,s,l,u="sine",d){const h=this.ctx;if(!h||!this.dryBus||!this.enabled)return;const m=h.currentTime,g=m+s,v=h.createOscillator(),p=h.createGain();v.type=u,v.frequency.setValueAtTime(e,g),d!==void 0&&v.frequency.exponentialRampToValueAtTime(d,g+l*.85),p.gain.setValueAtTime(1e-5,m),s>.001&&p.gain.setValueAtTime(1e-5,g),p.gain.linearRampToValueAtTime(i,g+.028),p.gain.exponentialRampToValueAtTime(1e-5,g+l),v.connect(p).connect(this.dryBus),this.ringing.set(v,{gain:p,startAt:g}),v.onended=()=>{this.ringing.delete(v),v.disconnect(),p.disconnect()},v.start(g),v.stop(g+l+.04)}playZeroTap(e){!this.enabled||!this.ensureContext()||!this.dryBus||(e==="frost"?(this.scheduleTone(1174.66,.055,0,1.35,"sine"),this.scheduleTone(2349.32,.024,.02,.9,"triangle")):e==="moon"?(this.scheduleTone(587.33,.07,0,2.2,"sine"),this.scheduleTone(880,.045,.08,1.9,"triangle"),this.scheduleTone(1479.98,.026,.16,1.5,"sine")):e==="serpent"?(this.scheduleTone(73.42,.16,0,1.75,"sawtooth",43.65),this.scheduleTone(110,.08,.04,1.4,"triangle",65.41)):(this.scheduleTone(3135.96,.045,0,.18,"triangle",1567.98),this.scheduleTone(1760,.036,.04,1.1,"sine")))}playMirrorPupil(e=!1){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;if(e){this.scheduleTone(587.33,.075,.02,1.05,"sine");return}this.scheduleTone(587.33,.11,.04,2.6,"sine"),this.scheduleTone(1762,.035,.06,2.1,"sine"),[739.99,880,1108.73,1174.66,1479.98,1760].forEach((u,d)=>{this.scheduleTone(u,.055-d*.004,.68+d*.15,1.4,"triangle")}),this.scheduleTone(73.42,.15,1.88,2,"sine",65.41),this.scheduleTone(146.83,.11,1.92,1.85,"triangle"),this.scheduleTone(220,.085,1.95,1.75,"sine"),this.scheduleTone(2349.32,.032,2.05,1.35,"sine"),[2959.96,2349.32,3520,2637.02,1975.53,3135.96].forEach((u,d)=>{this.scheduleTone(u,.034,3.18+d*.11,.85,"sine")})}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,s){const l=Math.floor(e.sampleRate*i),u=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=u.getChannelData(d);for(let m=0;m<l;m++){const g=m/l;h[m]=(Math.random()*2-1)*Math.pow(1-g,s)}}return u}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",this.padFilter=e,e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,s)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=s===1?"triangle":"sine",l.frequency.value=i;const u=this.ctx.createGain();u.gain.value=s===0?.34:.22,l.connect(u),u.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,s=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+s,u=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),m=this.ctx.createBiquadFilter();u.type="triangle",u.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),m.type="lowpass",m.frequency.setValueAtTime(Math.min(3400,e*5.2),l),m.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const g=this.ctx.createGain();g.gain.value=.28,u.connect(m),d.connect(g),g.connect(m),m.connect(h),h.connect(this.dryBus),u.start(l),d.start(l),u.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush||this.padDirty||typeof document<"u"&&document.hidden)return;const s=ti[Math.floor(Math.random()*ti.length)];this.pluckHarp(s*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((s,l)=>{const u=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();u.type=l===0?"sine":"triangle",u.frequency.setValueAtTime(s.freq,i),h.type="lowpass",h.frequency.setValueAtTime(s.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,s.freq*1.1),i+s.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(s.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+s.dur),u.connect(h),h.connect(d),d.connect(this.dryBus),u.start(i),u.stop(i+s.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=D1[e]??0;[ti[s%ti.length],ti[(s+2)%ti.length],ti[(s+4)%ti.length]*2].forEach((u,d)=>this.pluckHarp(u,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=D1[e]??0;[ti[s%ti.length],ti[(s+3)%ti.length],ti[(s+4)%ti.length]*2,ti[(s+6)%ti.length]*2].forEach((u,d)=>this.pluckHarp(u,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const fn=new gS,vS="/cassell-chronicle/",Bi=r=>`${vS}assets/cinema/${r}`,ts={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},Ud={id:"academy",mood:"academy",imageUrl:Bi("empty91.webp"),depthUrl:Bi("academy-worldtree-depth.webp"),focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Ld={id:"courtyard",mood:"academy",imageUrl:Bi("norma-fx.webp"),depthUrl:Bi("norma-courtyard-depth.webp"),focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},Nd=["mingfei","zihang","zero","erii"],xr={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:Bi("dawn-fx.webp"),depthUrl:Bi("mingfei-dawn-depth.webp"),focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:Bi("zihang-thunder-v83.webp"),depthUrl:Bi("zihang-rain-depth.webp"),focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}},zero:{id:"zero",order:"03",nameZh:"零",nameEn:"ZERO · RENATA",bloodlineLabel:"S 级血统",yanlingName:"镜瞳",yanlingCode:"NO.???",chapterLabel:"ACT III · 黑天鹅港",sceneTitle:"极夜残垣 · 破冰船与盘踞港湾的古龙",quote:"冰封港湾的尽头只剩废墟与雪，可在她澄澈的镜瞳里，万物法则皆可被无声解析。",loreNote:"从西伯利亚极夜深处走出的冰瓷少女，沉默立于黑天鹅港遗迹与盘踞天穹的黑蛇阴影之前，冷冽而悲悯。",awakenLabel:"觉醒言灵 · 镜瞳",scene:{id:"zero",mood:"arctic_mirror",imageUrl:Bi("zero-harbor-v31.webp"),depthUrl:Bi("zero-harbor-depth.webp"),focusUv:[.68,.54],accentHex:"#B6E0F5",secondaryHex:"#E5CFA2",parallaxStrength:.024,scrimRgb:"8, 12, 22",waterLine:0}},erii:{id:"erii",order:"04",nameZh:"上杉绘梨衣",nameEn:"UESUGI ERII",bloodlineLabel:"白王血裔",yanlingName:"审判",yanlingCode:"NO.111",chapterLabel:"ACT IV · 黑月之潮",sceneTitle:"东京夕照 · 铁塔晚霞与言灵审判",quote:"04.24，和 Sakura 去东京天空树，世界上最暖和的地方在天空树的顶上。",loreNote:"被锁在高塔深处的纯白小怪兽，把短短几天的东京黄昏记成了一整个温柔的世界。",awakenLabel:"觉醒言灵 · 审判",cardSide:"right",scene:{id:"erii",mood:"tokyo_sakura",imageUrl:Bi("erii-dusk-4k.webp"),depthUrl:Bi("erii-dusk-depth.webp"),focusUv:[.3,.56],accentHex:"#FF9E9D",secondaryHex:"#FFB86C",parallaxStrength:.024,scrimRgb:"28, 12, 18",waterLine:0}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ep="175",_S=0,U1=1,xS=2,I2=1,yS=2,Ba=3,Dr=0,pi=1,Fa=2,Rr=0,yo=1,L1=2,N1=3,O1=4,SS=5,cs=100,MS=101,ES=102,TS=103,bS=104,AS=200,CS=201,RS=202,wS=203,p0=204,m0=205,DS=206,US=207,LS=208,NS=209,OS=210,PS=211,zS=212,BS=213,FS=214,g0=0,v0=1,_0=2,Mo=3,x0=4,y0=5,S0=6,M0=7,H2=0,IS=1,HS=2,wr=0,VS=1,GS=2,kS=3,qS=4,XS=5,WS=6,YS=7,V2=300,Eo=301,To=302,E0=303,T0=304,ju=306,b0=1e3,dn=1001,A0=1002,bi=1003,ZS=1004,du=1005,Ge=1006,Od=1007,fa=1008,Ga=1009,G2=1010,k2=1011,Ll=1012,np=1013,hs=1014,Ia=1015,Il=1016,ip=1017,ap=1018,Nl=1020,q2=35902,X2=1021,W2=1022,Ki=1023,Y2=1024,Z2=1025,Ol=1026,Pl=1027,j2=1028,rp=1029,Q2=1030,sp=1031,op=1033,Fu=33776,Iu=33777,Hu=33778,Vu=33779,C0=35840,R0=35841,w0=35842,D0=35843,U0=36196,L0=37492,N0=37496,O0=37808,P0=37809,z0=37810,B0=37811,F0=37812,I0=37813,H0=37814,V0=37815,G0=37816,k0=37817,q0=37818,X0=37819,W0=37820,Y0=37821,Gu=36492,Z0=36494,j0=36495,K2=36283,Q0=36284,K0=36285,J0=36286,jS=3200,QS=3201,KS=0,JS=1,ji="",yn="srgb",bo="srgb-linear",Xu="linear",je="srgb",eo=7680,P1=519,$S=512,tM=513,eM=514,J2=515,nM=516,iM=517,aM=518,rM=519,z1=35044,B1="300 es",Ha=2e3,Wu=2001;class Co{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let F1=1234567;const Dl=Math.PI/180,zl=180/Math.PI;function Ro(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ei[r&255]+ei[r>>8&255]+ei[r>>16&255]+ei[r>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[i&63|128]+ei[i>>8&255]+"-"+ei[i>>16&255]+ei[i>>24&255]+ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]).toLowerCase()}function Te(r,e,i){return Math.max(e,Math.min(i,r))}function lp(r,e){return(r%e+e)%e}function sM(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function oM(r,e,i){return r!==e?(i-r)/(e-r):0}function Ul(r,e,i){return(1-i)*r+i*e}function lM(r,e,i,s){return Ul(r,e,1-Math.exp(-i*s))}function cM(r,e=1){return e-Math.abs(lp(r,e*2)-e)}function uM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function fM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function hM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function dM(r,e){return r+Math.random()*(e-r)}function pM(r){return r*(.5-Math.random())}function mM(r){r!==void 0&&(F1=r);let e=F1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gM(r){return r*Dl}function vM(r){return r*zl}function _M(r){return(r&r-1)===0&&r!==0}function xM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function yM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function SM(r,e,i,s,l){const u=Math.cos,d=Math.sin,h=u(i/2),m=d(i/2),g=u((e+s)/2),v=d((e+s)/2),p=u((e-s)/2),_=d((e-s)/2),y=u((s-e)/2),E=d((s-e)/2);switch(l){case"XYX":r.set(h*v,m*p,m*_,h*g);break;case"YZY":r.set(m*_,h*v,m*p,h*g);break;case"ZXZ":r.set(m*p,m*_,h*v,h*g);break;case"XZX":r.set(h*v,m*E,m*y,h*g);break;case"YXY":r.set(m*y,h*v,m*E,h*g);break;case"ZYZ":r.set(m*E,m*y,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function go(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function oi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const xn={DEG2RAD:Dl,RAD2DEG:zl,generateUUID:Ro,clamp:Te,euclideanModulo:lp,mapLinear:sM,inverseLerp:oM,lerp:Ul,damp:lM,pingpong:cM,smoothstep:uM,smootherstep:fM,randInt:hM,randFloat:dM,randFloatSpread:pM,seededRandom:mM,degToRad:gM,radToDeg:vM,isPowerOfTwo:_M,ceilPowerOfTwo:xM,floorPowerOfTwo:yM,setQuaternionFromProperEuler:SM,normalize:oi,denormalize:go};class Se{constructor(e=0,i=0){Se.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(e,i,s,l,u,d,h,m,g){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,g)}set(e,i,s,l,u,d,h,m,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],m=s[6],g=s[1],v=s[4],p=s[7],_=s[2],y=s[5],E=s[8],T=l[0],M=l[3],S=l[6],D=l[1],C=l[4],b=l[7],z=l[2],H=l[5],R=l[8];return u[0]=d*T+h*D+m*z,u[3]=d*M+h*C+m*H,u[6]=d*S+h*b+m*R,u[1]=g*T+v*D+p*z,u[4]=g*M+v*C+p*H,u[7]=g*S+v*b+p*R,u[2]=_*T+y*D+E*z,u[5]=_*M+y*C+E*H,u[8]=_*S+y*b+E*R,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8];return i*d*v-i*h*g-s*u*v+s*h*m+l*u*g-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=v*d-h*g,_=h*m-v*u,y=g*u-d*m,E=i*p+s*_+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=p*T,e[1]=(l*g-v*s)*T,e[2]=(h*s-l*d)*T,e[3]=_*T,e[4]=(v*i-l*m)*T,e[5]=(l*u-h*i)*T,e[6]=y*T,e[7]=(s*m-g*i)*T,e[8]=(d*i-s*u)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const m=Math.cos(u),g=Math.sin(u);return this.set(s*m,s*g,-s*(m*d+g*h)+d+e,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Pd.makeScale(e,i)),this}rotate(e){return this.premultiply(Pd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Pd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pd=new _e;function $2(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Bl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function MM(){const r=Bl("canvas");return r.style.display="block",r}const I1={};function ku(r){r in I1||(I1[r]=!0,console.warn(r))}function EM(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function TM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const H1=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V1=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function AM(){const r={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===je&&(l.r=Va(l.r),l.g=Va(l.g),l.b=Va(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ji?Xu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[bo]:{primaries:e,whitePoint:s,transfer:Xu,toXYZ:H1,fromXYZ:V1,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:s,transfer:je,toXYZ:H1,fromXYZ:V1,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),r}const He=AM();function Va(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function So(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let no;class CM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{no===void 0&&(no=Bl("canvas")),no.width=e.width,no.height=e.height;const l=no.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=no}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Va(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Va(i[s]/255)*255):i[s]=Va(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let RM=0;class cp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(zd(l[d].image)):u.push(zd(l[d]))}else u=zd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function zd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?CM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wM=0;class Gn extends Co{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,s=dn,l=dn,u=Ge,d=fa,h=Ki,m=Ga,g=Gn.DEFAULT_ANISOTROPY,v=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Ro(),this.name="",this.source=new cp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==V2)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case b0:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case A0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case b0:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case A0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=V2;Gn.DEFAULT_ANISOTROPY=1;class mn{constructor(e=0,i=0,s=0,l=1){mn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,g=m[0],v=m[4],p=m[8],_=m[1],y=m[5],E=m[9],T=m[2],M=m[6],S=m[10];if(Math.abs(v-_)<.01&&Math.abs(p-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(p+T)<.1&&Math.abs(E+M)<.1&&Math.abs(g+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const C=(g+1)/2,b=(y+1)/2,z=(S+1)/2,H=(v+_)/4,R=(p+T)/4,V=(E+M)/4;return C>b&&C>z?C<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(C),l=H/s,u=R/s):b>z?b<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(b),s=H/l,u=V/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=R/u,l=V/u),this.set(s,l,u,i),this}let D=Math.sqrt((M-E)*(M-E)+(p-T)*(p-T)+(_-v)*(_-v));return Math.abs(D)<.001&&(D=1),this.x=(M-E)/D,this.y=(p-T)/D,this.z=(_-v)/D,this.w=Math.acos((g+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class DM extends Co{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new mn(0,0,e,i),this.scissorTest=!1,this.viewport=new mn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new Gn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new cp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends DM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class t_ extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class UM extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let m=s[l+0],g=s[l+1],v=s[l+2],p=s[l+3];const _=u[d+0],y=u[d+1],E=u[d+2],T=u[d+3];if(h===0){e[i+0]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=_,e[i+1]=y,e[i+2]=E,e[i+3]=T;return}if(p!==T||m!==_||g!==y||v!==E){let M=1-h;const S=m*_+g*y+v*E+p*T,D=S>=0?1:-1,C=1-S*S;if(C>Number.EPSILON){const z=Math.sqrt(C),H=Math.atan2(z,S*D);M=Math.sin(M*H)/z,h=Math.sin(h*H)/z}const b=h*D;if(m=m*M+_*b,g=g*M+y*b,v=v*M+E*b,p=p*M+T*b,M===1-h){const z=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=z,g*=z,v*=z,p*=z}}e[i]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],m=s[l+1],g=s[l+2],v=s[l+3],p=u[d],_=u[d+1],y=u[d+2],E=u[d+3];return e[i]=h*E+v*p+m*y-g*_,e[i+1]=m*E+v*_+g*p-h*y,e[i+2]=g*E+v*y+h*_-m*p,e[i+3]=v*E-h*p-m*_-g*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,g=h(s/2),v=h(l/2),p=h(u/2),_=m(s/2),y=m(l/2),E=m(u/2);switch(d){case"XYZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"YXZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"ZXY":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"ZYX":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"YZX":this._x=_*v*p+g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p-_*y*E;break;case"XZY":this._x=_*v*p-g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],g=i[2],v=i[6],p=i[10],_=s+h+p;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-m)*y,this._y=(u-g)*y,this._z=(d-l)*y}else if(s>h&&s>p){const y=2*Math.sqrt(1+s-h-p);this._w=(v-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(u+g)/y}else if(h>p){const y=2*Math.sqrt(1+h-s-p);this._w=(u-g)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+p-s-h);this._w=(d-l)/y,this._x=(u+g)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,g=i._z,v=i._w;return this._x=s*v+d*h+l*g-u*m,this._y=l*v+d*m+u*h-s*g,this._z=u*v+d*g+s*m-l*h,this._w=d*v-s*h-l*m-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=u,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*d+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*u+i*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,h),p=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=d*p+this._w*_,this._x=s*p+this._x*_,this._y=l*p+this._y*_,this._z=u*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(e=0,i=0,s=0){ut.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(G1.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(G1.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,g=2*(d*l-h*s),v=2*(h*i-u*l),p=2*(u*s-d*i);return this.x=i+m*g+d*p-h*v,this.y=s+m*v+h*g-u*p,this.z=l+m*p+u*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bd=new ut,G1=new Hl;class Vl{constructor(e=new ut(1/0,1/0,1/0),i=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(qi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(qi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=qi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,qi):qi.fromBufferAttribute(u,d),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),pu.copy(s.boundingBox)),pu.applyMatrix4(e.matrixWorld),this.union(pu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),mu.subVectors(this.max,El),io.subVectors(e.a,El),ao.subVectors(e.b,El),ro.subVectors(e.c,El),yr.subVectors(ao,io),Sr.subVectors(ro,ao),es.subVectors(io,ro);let i=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-es.z,es.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,es.z,0,-es.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-es.y,es.x,0];return!Fd(i,io,ao,ro,mu)||(i=[1,0,0,0,1,0,0,0,1],!Fd(i,io,ao,ro,mu))?!1:(gu.crossVectors(yr,Sr),i=[gu.x,gu.y,gu.z],Fd(i,io,ao,ro,mu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const La=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],qi=new ut,pu=new Vl,io=new ut,ao=new ut,ro=new ut,yr=new ut,Sr=new ut,es=new ut,El=new ut,mu=new ut,gu=new ut,ns=new ut;function Fd(r,e,i,s,l){for(let u=0,d=r.length-3;u<=d;u+=3){ns.fromArray(r,u);const h=l.x*Math.abs(ns.x)+l.y*Math.abs(ns.y)+l.z*Math.abs(ns.z),m=e.dot(ns),g=i.dot(ns),v=s.dot(ns);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>h)return!1}return!0}const LM=new Vl,Tl=new ut,Id=new ut;class up{constructor(e=new ut,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):LM.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(Id)),this.expandByPoint(Tl.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Na=new ut,Hd=new ut,vu=new ut,Mr=new ut,Vd=new ut,_u=new ut,Gd=new ut;class NM{constructor(e=new ut,i=new ut(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Hd.copy(e).add(i).multiplyScalar(.5),vu.copy(i).sub(e).normalize(),Mr.copy(this.origin).sub(Hd);const u=e.distanceTo(i)*.5,d=-this.direction.dot(vu),h=Mr.dot(this.direction),m=-Mr.dot(vu),g=Mr.lengthSq(),v=Math.abs(1-d*d);let p,_,y,E;if(v>0)if(p=d*m-h,_=d*h-m,E=u*v,p>=0)if(_>=-E)if(_<=E){const T=1/v;p*=T,_*=T,y=p*(p+d*_+2*h)+_*(d*p+_+2*m)+g}else _=u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _=-u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _<=-E?(p=Math.max(0,-(-d*u+h)),_=p>0?-u:Math.min(Math.max(-u,-m),u),y=-p*p+_*(_+2*m)+g):_<=E?(p=0,_=Math.min(Math.max(-u,-m),u),y=_*(_+2*m)+g):(p=Math.max(0,-(d*u+h)),_=p>0?u:Math.min(Math.max(-u,-m),u),y=-p*p+_*(_+2*m)+g);else _=d>0?-u:u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Hd).addScaledVector(vu,_),y}intersectSphere(e,i){Na.subVectors(e.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,_=this.origin;return g>=0?(s=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(s=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(u=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(u=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-_.z)*p,m=(e.max.z-_.z)*p):(h=(e.max.z-_.z)*p,m=(e.min.z-_.z)*p),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,s,l,u){Vd.subVectors(i,e),_u.subVectors(s,e),Gd.crossVectors(Vd,_u);let d=this.direction.dot(Gd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Mr.subVectors(this.origin,e);const m=h*this.direction.dot(_u.crossVectors(Mr,_u));if(m<0)return null;const g=h*this.direction.dot(Vd.cross(Mr));if(g<0||m+g>d)return null;const v=-h*Mr.dot(Gd);return v<0?null:this.at(v/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(e,i,s,l,u,d,h,m,g,v,p,_,y,E,T,M){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,g,v,p,_,y,E,T,M)}set(e,i,s,l,u,d,h,m,g,v,p,_,y,E,T,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=u,S[5]=d,S[9]=h,S[13]=m,S[2]=g,S[6]=v,S[10]=p,S[14]=_,S[3]=y,S[7]=E,S[11]=T,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/so.setFromMatrixColumn(e,0).length(),u=1/so.setFromMatrixColumn(e,1).length(),d=1/so.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),g=Math.sin(l),v=Math.cos(u),p=Math.sin(u);if(e.order==="XYZ"){const _=d*v,y=d*p,E=h*v,T=h*p;i[0]=m*v,i[4]=-m*p,i[8]=g,i[1]=y+E*g,i[5]=_-T*g,i[9]=-h*m,i[2]=T-_*g,i[6]=E+y*g,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,y=m*p,E=g*v,T=g*p;i[0]=_+T*h,i[4]=E*h-y,i[8]=d*g,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=y*h-E,i[6]=T+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,y=m*p,E=g*v,T=g*p;i[0]=_-T*h,i[4]=-d*p,i[8]=E+y*h,i[1]=y+E*h,i[5]=d*v,i[9]=T-_*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,y=d*p,E=h*v,T=h*p;i[0]=m*v,i[4]=E*g-y,i[8]=_*g+T,i[1]=m*p,i[5]=T*g+_,i[9]=y*g-E,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,y=d*g,E=h*m,T=h*g;i[0]=m*v,i[4]=T-_*p,i[8]=E*p+y,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=y*p+E,i[10]=_-T*p}else if(e.order==="XZY"){const _=d*m,y=d*g,E=h*m,T=h*g;i[0]=m*v,i[4]=-p,i[8]=g*v,i[1]=_*p+T,i[5]=d*v,i[9]=y*p-E,i[2]=E*p-y,i[6]=h*v,i[10]=T*p+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OM,e,PM)}lookAt(e,i,s){const l=this.elements;return Ei.subVectors(e,i),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Er.crossVectors(s,Ei),Er.lengthSq()===0&&(Math.abs(s.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Er.crossVectors(s,Ei)),Er.normalize(),xu.crossVectors(Ei,Er),l[0]=Er.x,l[4]=xu.x,l[8]=Ei.x,l[1]=Er.y,l[5]=xu.y,l[9]=Ei.y,l[2]=Er.z,l[6]=xu.z,l[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],m=s[8],g=s[12],v=s[1],p=s[5],_=s[9],y=s[13],E=s[2],T=s[6],M=s[10],S=s[14],D=s[3],C=s[7],b=s[11],z=s[15],H=l[0],R=l[4],V=l[8],N=l[12],w=l[1],q=l[5],ct=l[9],W=l[13],K=l[2],X=l[6],B=l[10],F=l[14],P=l[3],k=l[7],it=l[11],ht=l[15];return u[0]=d*H+h*w+m*K+g*P,u[4]=d*R+h*q+m*X+g*k,u[8]=d*V+h*ct+m*B+g*it,u[12]=d*N+h*W+m*F+g*ht,u[1]=v*H+p*w+_*K+y*P,u[5]=v*R+p*q+_*X+y*k,u[9]=v*V+p*ct+_*B+y*it,u[13]=v*N+p*W+_*F+y*ht,u[2]=E*H+T*w+M*K+S*P,u[6]=E*R+T*q+M*X+S*k,u[10]=E*V+T*ct+M*B+S*it,u[14]=E*N+T*W+M*F+S*ht,u[3]=D*H+C*w+b*K+z*P,u[7]=D*R+C*q+b*X+z*k,u[11]=D*V+C*ct+b*B+z*it,u[15]=D*N+C*W+b*F+z*ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],g=e[13],v=e[2],p=e[6],_=e[10],y=e[14],E=e[3],T=e[7],M=e[11],S=e[15];return E*(+u*m*p-l*g*p-u*h*_+s*g*_+l*h*y-s*m*y)+T*(+i*m*y-i*g*_+u*d*_-l*d*y+l*g*v-u*m*v)+M*(+i*g*p-i*h*y-u*d*p+s*d*y+u*h*v-s*g*v)+S*(-l*h*v-i*m*p+i*h*_+l*d*p-s*d*_+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=e[9],_=e[10],y=e[11],E=e[12],T=e[13],M=e[14],S=e[15],D=p*M*g-T*_*g+T*m*y-h*M*y-p*m*S+h*_*S,C=E*_*g-v*M*g-E*m*y+d*M*y+v*m*S-d*_*S,b=v*T*g-E*p*g+E*h*y-d*T*y-v*h*S+d*p*S,z=E*p*m-v*T*m-E*h*_+d*T*_+v*h*M-d*p*M,H=i*D+s*C+l*b+u*z;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/H;return e[0]=D*R,e[1]=(T*_*u-p*M*u-T*l*y+s*M*y+p*l*S-s*_*S)*R,e[2]=(h*M*u-T*m*u+T*l*g-s*M*g-h*l*S+s*m*S)*R,e[3]=(p*m*u-h*_*u-p*l*g+s*_*g+h*l*y-s*m*y)*R,e[4]=C*R,e[5]=(v*M*u-E*_*u+E*l*y-i*M*y-v*l*S+i*_*S)*R,e[6]=(E*m*u-d*M*u-E*l*g+i*M*g+d*l*S-i*m*S)*R,e[7]=(d*_*u-v*m*u+v*l*g-i*_*g-d*l*y+i*m*y)*R,e[8]=b*R,e[9]=(E*p*u-v*T*u-E*s*y+i*T*y+v*s*S-i*p*S)*R,e[10]=(d*T*u-E*h*u+E*s*g-i*T*g-d*s*S+i*h*S)*R,e[11]=(v*h*u-d*p*u-v*s*g+i*p*g+d*s*y-i*h*y)*R,e[12]=z*R,e[13]=(v*T*l-E*p*l+E*s*_-i*T*_-v*s*M+i*p*M)*R,e[14]=(E*h*l-d*T*l-E*s*m+i*T*m+d*s*M-i*h*M)*R,e[15]=(d*p*l-v*h*l+v*s*m-i*p*m-d*s*_+i*h*_)*R,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,m=e.z,g=u*d,v=u*h;return this.set(g*d+s,g*h-l*m,g*m+l*h,0,g*h+l*m,v*h+s,v*m-l*d,0,g*m-l*h,v*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,g=u+u,v=d+d,p=h+h,_=u*g,y=u*v,E=u*p,T=d*v,M=d*p,S=h*p,D=m*g,C=m*v,b=m*p,z=s.x,H=s.y,R=s.z;return l[0]=(1-(T+S))*z,l[1]=(y+b)*z,l[2]=(E-C)*z,l[3]=0,l[4]=(y-b)*H,l[5]=(1-(_+S))*H,l[6]=(M+D)*H,l[7]=0,l[8]=(E+C)*R,l[9]=(M-D)*R,l[10]=(1-(_+T))*R,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=so.set(l[0],l[1],l[2]).length();const d=so.set(l[4],l[5],l[6]).length(),h=so.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Xi.copy(this);const g=1/u,v=1/d,p=1/h;return Xi.elements[0]*=g,Xi.elements[1]*=g,Xi.elements[2]*=g,Xi.elements[4]*=v,Xi.elements[5]*=v,Xi.elements[6]*=v,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,i.setFromRotationMatrix(Xi),s.x=u,s.y=d,s.z=h,this}makePerspective(e,i,s,l,u,d,h=Ha){const m=this.elements,g=2*u/(i-e),v=2*u/(s-l),p=(i+e)/(i-e),_=(s+l)/(s-l);let y,E;if(h===Ha)y=-(d+u)/(d-u),E=-2*d*u/(d-u);else if(h===Wu)y=-d/(d-u),E=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=y,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=Ha){const m=this.elements,g=1/(i-e),v=1/(s-l),p=1/(d-u),_=(i+e)*g,y=(s+l)*v;let E,T;if(h===Ha)E=(d+u)*p,T=-2*p;else if(h===Wu)E=u*p,T=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-y,m[2]=0,m[6]=0,m[10]=T,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const so=new ut,Xi=new Sn,OM=new ut(0,0,0),PM=new ut(1,1,1),Er=new ut,xu=new ut,Ei=new ut,k1=new Sn,q1=new Hl;class ka{constructor(e=0,i=0,s=0,l=ka.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],g=l[5],v=l[9],p=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,u),this._z=0);break;case"ZXY":this._x=Math.asin(Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,u)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return k1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(k1,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return q1.setFromEuler(this),this.setFromQuaternion(q1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ka.DEFAULT_ORDER="XYZ";class e_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zM=0;const X1=new ut,oo=new Hl,Oa=new Sn,yu=new ut,bl=new ut,BM=new ut,FM=new Hl,W1=new ut(1,0,0),Y1=new ut(0,1,0),Z1=new ut(0,0,1),j1={type:"added"},IM={type:"removed"},lo={type:"childadded",child:null},kd={type:"childremoved",child:null};class Ai extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ai.DEFAULT_UP.clone();const e=new ut,i=new ka,s=new Hl,l=new ut(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Sn},normalMatrix:{value:new _e}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=Ai.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(W1,e)}rotateY(e){return this.rotateOnAxis(Y1,e)}rotateZ(e){return this.rotateOnAxis(Z1,e)}translateOnAxis(e,i){return X1.copy(e).applyQuaternion(this.quaternion),this.position.add(X1.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(W1,e)}translateY(e){return this.translateOnAxis(Y1,e)}translateZ(e){return this.translateOnAxis(Z1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?yu.copy(e):yu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(bl,yu,this.up):Oa.lookAt(yu,bl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),oo.setFromRotationMatrix(Oa),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j1),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(IM),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j1),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,BM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,FM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];u(e.shapes,p)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),g=d(e.textures),v=d(e.images),p=d(e.shapes),_=d(e.skeletons),y=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const m=[];for(const g in h){const v=h[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ai.DEFAULT_UP=new ut(0,1,0);Ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new ut,Pa=new ut,qd=new ut,za=new ut,co=new ut,uo=new ut,Q1=new ut,Xd=new ut,Wd=new ut,Yd=new ut,Zd=new mn,jd=new mn,Qd=new mn;class Qi{constructor(e=new ut,i=new ut,s=new ut){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Wi.subVectors(e,i),l.cross(Wi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Wi.subVectors(l,i),Pa.subVectors(s,i),qd.subVectors(e,i);const d=Wi.dot(Wi),h=Wi.dot(Pa),m=Wi.dot(qd),g=Pa.dot(Pa),v=Pa.dot(qd),p=d*g-h*h;if(p===0)return u.set(0,0,0),null;const _=1/p,y=(g*m-h*v)*_,E=(d*v-h*m)*_;return u.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,u,d,h,m){return this.getBarycoord(e,i,s,l,za)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,za.x),m.addScaledVector(d,za.y),m.addScaledVector(h,za.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return Zd.setScalar(0),jd.setScalar(0),Qd.setScalar(0),Zd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,s),Qd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Zd,u.x),d.addScaledVector(jd,u.y),d.addScaledVector(Qd,u.z),d}static isFrontFacing(e,i,s,l){return Wi.subVectors(s,i),Pa.subVectors(e,i),Wi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Wi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Qi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Qi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Qi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;co.subVectors(l,s),uo.subVectors(u,s),Xd.subVectors(e,s);const m=co.dot(Xd),g=uo.dot(Xd);if(m<=0&&g<=0)return i.copy(s);Wd.subVectors(e,l);const v=co.dot(Wd),p=uo.dot(Wd);if(v>=0&&p<=v)return i.copy(l);const _=m*p-v*g;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(s).addScaledVector(co,d);Yd.subVectors(e,u);const y=co.dot(Yd),E=uo.dot(Yd);if(E>=0&&y<=E)return i.copy(u);const T=y*g-m*E;if(T<=0&&g>=0&&E<=0)return h=g/(g-E),i.copy(s).addScaledVector(uo,h);const M=v*E-y*p;if(M<=0&&p-v>=0&&y-E>=0)return Q1.subVectors(u,l),h=(p-v)/(p-v+(y-E)),i.copy(l).addScaledVector(Q1,h);const S=1/(M+T+_);return d=T*S,h=_*S,i.copy(s).addScaledVector(co,d).addScaledVector(uo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const n_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Su={h:0,s:0,l:0};function Kd(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class Ke{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=He.workingColorSpace){return this.r=e,this.g=i,this.b=s,He.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=He.workingColorSpace){if(e=lp(e,1),i=Te(i,0,1),s=Te(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=Kd(d,u,e+1/3),this.g=Kd(d,u,e),this.b=Kd(d,u,e-1/3)}return He.toWorkingColorSpace(this,l),this}setStyle(e,i=yn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=yn){const s=n_[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return He.fromWorkingColorSpace(ni.copy(this),e),Math.round(Te(ni.r*255,0,255))*65536+Math.round(Te(ni.g*255,0,255))*256+Math.round(Te(ni.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=He.workingColorSpace){He.fromWorkingColorSpace(ni.copy(this),i);const s=ni.r,l=ni.g,u=ni.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let m,g;const v=(h+d)/2;if(h===d)m=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case s:m=(l-u)/p+(l<u?6:0);break;case l:m=(u-s)/p+2;break;case u:m=(s-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,i=He.workingColorSpace){return He.fromWorkingColorSpace(ni.copy(this),i),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=yn){He.fromWorkingColorSpace(ni.copy(this),e);const i=ni.r,s=ni.g,l=ni.b;return e!==yn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+i,Tr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Tr),e.getHSL(Su);const s=Ul(Tr.h,Su.h,i),l=Ul(Tr.s,Su.s,i),u=Ul(Tr.l,Su.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new Ke;Ke.NAMES=n_;let HM=0;class Qu extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=yo,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=p0,this.blendDst=m0,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(s.blending=this.blending),this.side!==Dr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==p0&&(s.blendSrc=this.blendSrc),this.blendDst!==m0&&(s.blendDst=this.blendDst),this.blendEquation!==cs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==P1&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(s.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class i_ extends Qu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ka,this.combine=H2,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cn=new ut,Mu=new Se;let VM=0;class da{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=z1,this.updateRanges=[],this.gpuType=Ia,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(e),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.applyMatrix3(e),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.applyMatrix4(e),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.applyNormalMatrix(e),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.transformDirection(e),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=go(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=oi(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=go(i,this.array)),i}setX(e,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=go(i,this.array)),i}setY(e,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=go(i,this.array)),i}setZ(e,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=go(i,this.array)),i}setW(e,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array),l=oi(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=oi(i,this.array),s=oi(s,this.array),l=oi(l,this.array),u=oi(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==z1&&(e.usage=this.usage),e}}class a_ extends da{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class r_ extends da{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class fs extends da{constructor(e,i,s){super(new Float32Array(e),i,s)}}let GM=0;const zi=new Sn,Jd=new Ai,fo=new ut,Ti=new Vl,Al=new Vl,Vn=new ut;class ps extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($2(e)?r_:a_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new _e().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,i,s){return zi.makeTranslation(e,i,s),this.applyMatrix4(zi),this}scale(e,i,s){return zi.makeScale(e,i,s),this.applyMatrix4(zi),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new fs(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ti.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new up);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(e){const s=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Al.setFromBufferAttribute(h),this.morphTargetsRelative?(Vn.addVectors(Ti.min,Al.min),Ti.expandByPoint(Vn),Vn.addVectors(Ti.max,Al.max),Ti.expandByPoint(Vn)):(Ti.expandByPoint(Al.min),Ti.expandByPoint(Al.max))}Ti.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Vn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Vn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Vn.fromBufferAttribute(h,g),m&&(fo.fromBufferAttribute(e,g),Vn.add(fo)),l=Math.max(l,s.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new da(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let V=0;V<s.count;V++)h[V]=new ut,m[V]=new ut;const g=new ut,v=new ut,p=new ut,_=new Se,y=new Se,E=new Se,T=new ut,M=new ut;function S(V,N,w){g.fromBufferAttribute(s,V),v.fromBufferAttribute(s,N),p.fromBufferAttribute(s,w),_.fromBufferAttribute(u,V),y.fromBufferAttribute(u,N),E.fromBufferAttribute(u,w),v.sub(g),p.sub(g),y.sub(_),E.sub(_);const q=1/(y.x*E.y-E.x*y.y);isFinite(q)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(p,-y.y).multiplyScalar(q),M.copy(p).multiplyScalar(y.x).addScaledVector(v,-E.x).multiplyScalar(q),h[V].add(T),h[N].add(T),h[w].add(T),m[V].add(M),m[N].add(M),m[w].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let V=0,N=D.length;V<N;++V){const w=D[V],q=w.start,ct=w.count;for(let W=q,K=q+ct;W<K;W+=3)S(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const C=new ut,b=new ut,z=new ut,H=new ut;function R(V){z.fromBufferAttribute(l,V),H.copy(z);const N=h[V];C.copy(N),C.sub(z.multiplyScalar(z.dot(N))).normalize(),b.crossVectors(H,N);const q=b.dot(m[V])<0?-1:1;d.setXYZW(V,C.x,C.y,C.z,q)}for(let V=0,N=D.length;V<N;++V){const w=D[V],q=w.start,ct=w.count;for(let W=q,K=q+ct;W<K;W+=3)R(e.getX(W+0)),R(e.getX(W+1)),R(e.getX(W+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new da(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new ut,u=new ut,d=new ut,h=new ut,m=new ut,g=new ut,v=new ut,p=new ut;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),T=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,M),v.subVectors(d,u),p.subVectors(l,u),v.cross(p),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,T),g.fromBufferAttribute(s,M),h.add(v),m.add(v),g.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,m.x,m.y,m.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,u),p.subVectors(l,u),v.cross(p),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Vn.fromBufferAttribute(e,i),Vn.normalize(),e.setXYZ(i,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(h,m){const g=h.array,v=h.itemSize,p=h.normalized,_=new g.constructor(m.length*v);let y=0,E=0;for(let T=0,M=m.length;T<M;T++){h.isInterleavedBufferAttribute?y=m[T]*h.data.stride+h.offset:y=m[T]*v;for(let S=0;S<v;S++)_[E++]=g[y++]}return new da(_,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ps,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=e(m,s);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const m=[],g=u[h];for(let v=0,p=g.length;v<p;v++){const _=g[v],y=e(_,s);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const g=s[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,_=g.length;p<_;p++){const y=g[p];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const u=e.morphAttributes;for(const g in u){const v=[],p=u[g];for(let _=0,y=p.length;_<y;_++)v.push(p[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const K1=new Sn,is=new NM,Eu=new up,J1=new ut,Tu=new ut,bu=new ut,Au=new ut,$d=new ut,Cu=new ut,$1=new ut,Ru=new ut;class ha extends Ai{constructor(e=new ps,i=new i_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Cu.set(0,0,0);for(let m=0,g=u.length;m<g;m++){const v=h[m],p=u[m];v!==0&&($d.fromBufferAttribute(p,e),d?Cu.addScaledVector($d,v):Cu.addScaledVector($d.sub(i),v))}i.add(Cu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Eu.copy(s.boundingSphere),Eu.applyMatrix4(u),is.copy(e.ray).recast(e.near),!(Eu.containsPoint(is.origin)===!1&&(is.intersectSphere(Eu,J1)===null||is.origin.distanceToSquared(J1)>(e.far-e.near)**2))&&(K1.copy(u).invert(),is.copy(e.ray).applyMatrix4(K1),!(s.boundingBox!==null&&is.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,is)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,g=u.attributes.uv,v=u.attributes.uv1,p=u.attributes.normal,_=u.groups,y=u.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=d[M.materialIndex],D=Math.max(M.start,y.start),C=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let b=D,z=C;b<z;b+=3){const H=h.getX(b),R=h.getX(b+1),V=h.getX(b+2);l=wu(this,S,e,s,g,v,p,H,R,V),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let M=E,S=T;M<S;M+=3){const D=h.getX(M),C=h.getX(M+1),b=h.getX(M+2);l=wu(this,d,e,s,g,v,p,D,C,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=d[M.materialIndex],D=Math.max(M.start,y.start),C=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let b=D,z=C;b<z;b+=3){const H=b,R=b+1,V=b+2;l=wu(this,S,e,s,g,v,p,H,R,V),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(m.count,y.start+y.count);for(let M=E,S=T;M<S;M+=3){const D=M,C=M+1,b=M+2;l=wu(this,d,e,s,g,v,p,D,C,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function kM(r,e,i,s,l,u,d,h){let m;if(e.side===pi?m=s.intersectTriangle(d,u,l,!0,h):m=s.intersectTriangle(l,u,d,e.side===Dr,h),m===null)return null;Ru.copy(h),Ru.applyMatrix4(r.matrixWorld);const g=i.ray.origin.distanceTo(Ru);return g<i.near||g>i.far?null:{distance:g,point:Ru.clone(),object:r}}function wu(r,e,i,s,l,u,d,h,m,g){r.getVertexPosition(h,Tu),r.getVertexPosition(m,bu),r.getVertexPosition(g,Au);const v=kM(r,e,i,s,Tu,bu,Au,$1);if(v){const p=new ut;Qi.getBarycoord($1,Tu,bu,Au,p),l&&(v.uv=Qi.getInterpolatedAttribute(l,h,m,g,p,new Se)),u&&(v.uv1=Qi.getInterpolatedAttribute(u,h,m,g,p,new Se)),d&&(v.normal=Qi.getInterpolatedAttribute(d,h,m,g,p,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:m,c:g,normal:new ut,materialIndex:0};Qi.getNormal(Tu,bu,Au,_.normal),v.face=_,v.barycoord=p}return v}class Gl extends ps{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],g=[],v=[],p=[];let _=0,y=0;E("z","y","x",-1,-1,s,i,e,d,u,0),E("z","y","x",1,-1,s,i,-e,d,u,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new fs(g,3)),this.setAttribute("normal",new fs(v,3)),this.setAttribute("uv",new fs(p,2));function E(T,M,S,D,C,b,z,H,R,V,N){const w=b/R,q=z/V,ct=b/2,W=z/2,K=H/2,X=R+1,B=V+1;let F=0,P=0;const k=new ut;for(let it=0;it<B;it++){const ht=it*q-W;for(let Et=0;Et<X;Et++){const Zt=Et*w-ct;k[T]=Zt*D,k[M]=ht*C,k[S]=K,g.push(k.x,k.y,k.z),k[T]=0,k[M]=0,k[S]=H>0?1:-1,v.push(k.x,k.y,k.z),p.push(Et/R),p.push(1-it/V),F+=1}}for(let it=0;it<V;it++)for(let ht=0;ht<R;ht++){const Et=_+ht+X*it,Zt=_+ht+X*(it+1),L=_+(ht+1)+X*(it+1),j=_+(ht+1)+X*it;m.push(Et,Zt,j),m.push(Zt,L,j),P+=6}h.addGroup(y,P,N),y+=P,_+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function li(r){const e={};for(let i=0;i<r.length;i++){const s=Ao(r[i]);for(const l in s)e[l]=s[l]}return e}function qM(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function s_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const XM={clone:Ao,merge:li};var WM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qa extends Qu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WM,this.fragmentShader=YM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=qM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class o_ extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Ha}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new ut,t2=new Se,e2=new Se;class Zi extends o_{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,i){return this.getViewBounds(e,t2,e2),i.subVectors(e2,t2)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Dl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/g,l*=d.width/m,s*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ho=-90,po=1;class ZM extends Ai{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Zi(ho,po,e,i);l.layers=this.layers,this.add(l);const u=new Zi(ho,po,e,i);u.layers=this.layers,this.add(u);const d=new Zi(ho,po,e,i);d.layers=this.layers,this.add(d);const h=new Zi(ho,po,e,i);h.layers=this.layers,this.add(h);const m=new Zi(ho,po,e,i);m.layers=this.layers,this.add(m);const g=new Zi(ho,po,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,m]=i;for(const g of i)this.remove(g);if(e===Ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Wu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,g,v]=this.children,p=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,_,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class l_ extends Gn{constructor(e=[],i=Eo,s,l,u,d,h,m,g,v){super(e,i,s,l,u,d,h,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jM extends ds{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new l_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ge}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Gl(5,5,5),u=new qa({name:"CubemapFromEquirect",uniforms:Ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:pi,blending:Rr});u.uniforms.tEquirect.value=i;const d=new ha(l,u),h=i.minFilter;return i.minFilter===fa&&(i.minFilter=Ge),new ZM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}class Du extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}}const QM={type:"move"};class t0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Du,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Du,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Du,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,s),S=this._getHandJoint(g,T);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],_=v.position.distanceTo(p.position),y=.02,E=.005;g.inputState.pinching&&_>y+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=y-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(QM)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Du;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class KM extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ka,this.environmentIntensity=1,this.environmentRotation=new ka,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class n2 extends Gn{constructor(e=null,i=1,s=1,l,u,d,h,m,g=bi,v=bi,p,_){super(null,d,h,m,g,v,l,u,p,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const e0=new ut,JM=new ut,$M=new _e;class os{constructor(e=new ut(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=e0.subVectors(s,i).cross(JM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(e0),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||$M.getNormalMatrix(e),l=this.coplanarPoint(e0).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new up,Uu=new ut;class c_{constructor(e=new os,i=new os,s=new os,l=new os,u=new os,d=new os){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ha){const s=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],m=l[3],g=l[4],v=l[5],p=l[6],_=l[7],y=l[8],E=l[9],T=l[10],M=l[11],S=l[12],D=l[13],C=l[14],b=l[15];if(s[0].setComponents(m-u,_-g,M-y,b-S).normalize(),s[1].setComponents(m+u,_+g,M+y,b+S).normalize(),s[2].setComponents(m+d,_+v,M+E,b+D).normalize(),s[3].setComponents(m-d,_-v,M-E,b-D).normalize(),s[4].setComponents(m-h,_-p,M-T,b-C).normalize(),i===Ha)s[5].setComponents(m+h,_+p,M+T,b+C).normalize();else if(i===Wu)s[5].setComponents(h,p,T,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Uu.x=l.normal.x>0?e.max.x:e.min.x,Uu.y=l.normal.y>0?e.max.y:e.min.y,Uu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Uu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tE extends Gn{constructor(e,i,s,l,u=Ge,d=Ge,h,m,g){super(e,i,s,l,u,d,h,m,g),this.isVideoTexture=!0,this.generateMipmaps=!1;const v=this;function p(){v.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class u_ extends Gn{constructor(e,i,s,l,u,d,h,m,g){super(e,i,s,l,u,d,h,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class f_ extends Gn{constructor(e,i,s=hs,l,u,d,h=bi,m=bi,g,v=Ol){if(v!==Ol&&v!==Pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,u,d,h,m,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class eE{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let d=1;d<=e;d++)s=this.getPoint(d/e),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const u=s.length;let d;i?d=i:d=e*s[u-1];let h=0,m=u-1,g;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),g=s[l]-d,g<0)h=l+1;else if(g>0)m=l-1;else{m=l;break}if(l=m,s[l]===d)return l/(u-1);const v=s[l],_=s[l+1]-v,y=(d-v)/_;return(l+y)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const d=this.getPoint(l),h=this.getPoint(u),m=i||(d.isVector2?new Se:new ut);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new ut,l=[],u=[],d=[],h=new ut,m=new Sn;for(let y=0;y<=e;y++){const E=y/e;l[y]=this.getTangentAt(E,new ut)}u[0]=new ut,d[0]=new ut;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),p=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,s.set(1,0,0)),p<=g&&(g=p,s.set(0,1,0)),_<=g&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],h),d[0].crossVectors(l[0],u[0]);for(let y=1;y<=e;y++){if(u[y]=u[y-1].clone(),d[y]=d[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(Te(l[y-1].dot(l[y]),-1,1));u[y].applyMatrix4(m.makeRotationAxis(h,E))}d[y].crossVectors(l[y],u[y])}if(i===!0){let y=Math.acos(Te(u[0].dot(u[e]),-1,1));y/=e,l[0].dot(h.crossVectors(u[0],u[e]))>0&&(y=-y);for(let E=1;E<=e;E++)u[E].applyMatrix4(m.makeRotationAxis(l[E],y*E)),d[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function fp(){let r=0,e=0,i=0,s=0;function l(u,d,h,m){r=u,e=h,i=-3*u+3*d-2*h-m,s=2*u-2*d+h+m}return{initCatmullRom:function(u,d,h,m,g){l(d,h,g*(h-u),g*(m-d))},initNonuniformCatmullRom:function(u,d,h,m,g,v,p){let _=(d-u)/g-(h-u)/(g+v)+(h-d)/v,y=(h-d)/v-(m-d)/(v+p)+(m-h)/p;_*=v,y*=v,l(d,h,_,y)},calc:function(u){const d=u*u,h=d*u;return r+e*u+i*d+s*h}}}const Lu=new ut,n0=new fp,i0=new fp,a0=new fp;class nE extends eE{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new ut){const s=i,l=this.points,u=l.length,d=(u-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/u)+1)*u:m===0&&h===u-1&&(h=u-2,m=1);let g,v;this.closed||h>0?g=l[(h-1)%u]:(Lu.subVectors(l[0],l[1]).add(l[0]),g=Lu);const p=l[h%u],_=l[(h+1)%u];if(this.closed||h+2<u?v=l[(h+2)%u]:(Lu.subVectors(l[u-1],l[u-2]).add(l[u-1]),v=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(p),y),T=Math.pow(p.distanceToSquared(_),y),M=Math.pow(_.distanceToSquared(v),y);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),n0.initNonuniformCatmullRom(g.x,p.x,_.x,v.x,E,T,M),i0.initNonuniformCatmullRom(g.y,p.y,_.y,v.y,E,T,M),a0.initNonuniformCatmullRom(g.z,p.z,_.z,v.z,E,T,M)}else this.curveType==="catmullrom"&&(n0.initCatmullRom(g.x,p.x,_.x,v.x,this.tension),i0.initCatmullRom(g.y,p.y,_.y,v.y,this.tension),a0.initCatmullRom(g.z,p.z,_.z,v.z,this.tension));return s.set(n0.calc(m),i0.calc(m),a0.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new ut().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class kl extends ps{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),g=h+1,v=m+1,p=e/h,_=i/m,y=[],E=[],T=[],M=[];for(let S=0;S<v;S++){const D=S*_-d;for(let C=0;C<g;C++){const b=C*p-u;E.push(b,-D,0),T.push(0,0,1),M.push(C/h),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let D=0;D<h;D++){const C=D+g*S,b=D+g*(S+1),z=D+1+g*(S+1),H=D+1+g*S;y.push(C,b,H),y.push(b,z,H)}this.setIndex(y),this.setAttribute("position",new fs(E,3)),this.setAttribute("normal",new fs(T,3)),this.setAttribute("uv",new fs(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.width,e.height,e.widthSegments,e.heightSegments)}}class iE extends Qu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class aE extends Qu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const i2={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class rE{constructor(e,i,s){const l=this;let u=!1,d=0,h=0,m;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(v){h++,u===!1&&l.onStart!==void 0&&l.onStart(v,d,h),u=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,p){return g.push(v,p),this},this.removeHandler=function(v){const p=g.indexOf(v);return p!==-1&&g.splice(p,2),this},this.getHandler=function(v){for(let p=0,_=g.length;p<_;p+=2){const y=g[p],E=g[p+1];if(y.global&&(y.lastIndex=0),y.test(v))return E}return null}}}const sE=new rE;class hp{constructor(e){this.manager=e!==void 0?e:sE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,u){s.load(e,l,i,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}hp.DEFAULT_MATERIAL_NAME="__DEFAULT";class oE extends hp{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,d=i2.get(e);if(d!==void 0)return u.manager.itemStart(e),setTimeout(function(){i&&i(d),u.manager.itemEnd(e)},0),d;const h=Bl("img");function m(){v(),i2.add(e,this),i&&i(this),u.manager.itemEnd(e)}function g(p){v(),l&&l(p),u.manager.itemError(e),u.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),u.manager.itemStart(e),h.src=e,h}}class lE extends hp{constructor(e){super(e)}load(e,i,s,l){const u=new Gn,d=new oE(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class h_ extends o_{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class cE extends Zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class uE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=a2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=a2();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function a2(){return performance.now()}function r2(r,e,i,s){const l=fE(s);switch(i){case X2:return r*e;case Y2:return r*e;case Z2:return r*e*2;case j2:return r*e/l.components*l.byteLength;case rp:return r*e/l.components*l.byteLength;case Q2:return r*e*2/l.components*l.byteLength;case sp:return r*e*2/l.components*l.byteLength;case W2:return r*e*3/l.components*l.byteLength;case Ki:return r*e*4/l.components*l.byteLength;case op:return r*e*4/l.components*l.byteLength;case Fu:case Iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Vu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case R0:case D0:return Math.max(r,16)*Math.max(e,8)/4;case C0:case w0:return Math.max(r,8)*Math.max(e,8)/2;case U0:case L0:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case N0:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case O0:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case P0:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case z0:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case B0:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case F0:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case I0:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case H0:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case V0:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case G0:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case k0:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case q0:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case X0:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case W0:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Y0:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Z0:case j0:return Math.ceil(r/4)*Math.ceil(e/4)*16;case K2:case Q0:return Math.ceil(r/4)*Math.ceil(e/4)*8;case K0:case J0:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fE(r){switch(r){case Ga:case G2:return{byteLength:1,components:1};case Ll:case k2:case Il:return{byteLength:2,components:1};case ip:case ap:return{byteLength:2,components:4};case hs:case np:case Ia:return{byteLength:4,components:1};case q2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ep}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ep);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d_(){let r=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function hE(r){const e=new WeakMap;function i(h,m){const g=h.array,v=h.usage,p=g.byteLength,_=r.createBuffer();r.bindBuffer(m,_),r.bufferData(m,g,v),h.onUploadCallback();let y;if(g instanceof Float32Array)y=r.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=r.SHORT;else if(g instanceof Uint32Array)y=r.UNSIGNED_INT;else if(g instanceof Int32Array)y=r.INT;else if(g instanceof Int8Array)y=r.BYTE;else if(g instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,m,g){const v=m.array,p=m.updateRanges;if(r.bindBuffer(g,h),p.length===0)r.bufferSubData(g,0,v);else{p.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<p.length;y++){const E=p[_],T=p[y];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,p[_]=T)}p.length=_+1;for(let y=0,E=p.length;y<E;y++){const T=p[y];r.bufferSubData(g,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,m),g.version=h.version}}return{get:l,remove:u,update:d}}var dE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_E=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ME=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,AE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,CE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,BE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,FE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,IE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kE="gl_FragColor = linearToOutputTexel( gl_FragColor );",qE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,WE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,YE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ZE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$E=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ST=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,MT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ET=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,UT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,GT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,KT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,JT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ob=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ab=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Db=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ub=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ob=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ib=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:dE,alphahash_pars_fragment:pE,alphamap_fragment:mE,alphamap_pars_fragment:gE,alphatest_fragment:vE,alphatest_pars_fragment:_E,aomap_fragment:xE,aomap_pars_fragment:yE,batching_pars_vertex:SE,batching_vertex:ME,begin_vertex:EE,beginnormal_vertex:TE,bsdfs:bE,iridescence_fragment:AE,bumpmap_pars_fragment:CE,clipping_planes_fragment:RE,clipping_planes_pars_fragment:wE,clipping_planes_pars_vertex:DE,clipping_planes_vertex:UE,color_fragment:LE,color_pars_fragment:NE,color_pars_vertex:OE,color_vertex:PE,common:zE,cube_uv_reflection_fragment:BE,defaultnormal_vertex:FE,displacementmap_pars_vertex:IE,displacementmap_vertex:HE,emissivemap_fragment:VE,emissivemap_pars_fragment:GE,colorspace_fragment:kE,colorspace_pars_fragment:qE,envmap_fragment:XE,envmap_common_pars_fragment:WE,envmap_pars_fragment:YE,envmap_pars_vertex:ZE,envmap_physical_pars_fragment:rT,envmap_vertex:jE,fog_vertex:QE,fog_pars_vertex:KE,fog_fragment:JE,fog_pars_fragment:$E,gradientmap_pars_fragment:tT,lightmap_pars_fragment:eT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:aT,lights_toon_fragment:sT,lights_toon_pars_fragment:oT,lights_phong_fragment:lT,lights_phong_pars_fragment:cT,lights_physical_fragment:uT,lights_physical_pars_fragment:fT,lights_fragment_begin:hT,lights_fragment_maps:dT,lights_fragment_end:pT,logdepthbuf_fragment:mT,logdepthbuf_pars_fragment:gT,logdepthbuf_pars_vertex:vT,logdepthbuf_vertex:_T,map_fragment:xT,map_pars_fragment:yT,map_particle_fragment:ST,map_particle_pars_fragment:MT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:TT,morphinstance_vertex:bT,morphcolor_vertex:AT,morphnormal_vertex:CT,morphtarget_pars_vertex:RT,morphtarget_vertex:wT,normal_fragment_begin:DT,normal_fragment_maps:UT,normal_pars_fragment:LT,normal_pars_vertex:NT,normal_vertex:OT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:BT,clearcoat_pars_fragment:FT,iridescence_pars_fragment:IT,opaque_fragment:HT,packing:VT,premultiplied_alpha_fragment:GT,project_vertex:kT,dithering_fragment:qT,dithering_pars_fragment:XT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:YT,shadowmap_pars_fragment:ZT,shadowmap_pars_vertex:jT,shadowmap_vertex:QT,shadowmask_pars_fragment:KT,skinbase_vertex:JT,skinning_pars_vertex:$T,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:rb,transmission_fragment:sb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:fb,background_vert:hb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:vb,depth_vert:_b,depth_frag:xb,distanceRGBA_vert:yb,distanceRGBA_frag:Sb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:bb,meshbasic_vert:Ab,meshbasic_frag:Cb,meshlambert_vert:Rb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Ub,meshnormal_vert:Lb,meshnormal_frag:Nb,meshphong_vert:Ob,meshphong_frag:Pb,meshphysical_vert:zb,meshphysical_frag:Bb,meshtoon_vert:Fb,meshtoon_frag:Ib,points_vert:Hb,points_frag:Vb,shadow_vert:Gb,shadow_frag:kb,sprite_vert:qb,sprite_frag:Xb},Ft={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ua={basic:{uniforms:li([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:li([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ke(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:li([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:li([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:li([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Ke(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:li([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:li([Ft.points,Ft.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:li([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:li([Ft.common,Ft.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:li([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:li([Ft.sprite,Ft.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:li([Ft.common,Ft.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:li([Ft.lights,Ft.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ua.physical={uniforms:li([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Nu={r:0,b:0,g:0},rs=new ka,Wb=new Sn;function Yb(r,e,i,s,l,u,d){const h=new Ke(0);let m=u===!0?0:1,g,v,p=null,_=0,y=null;function E(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?i:e).get(b)),b}function T(C){let b=!1;const z=E(C);z===null?S(h,m):z&&z.isColor&&(S(z,1),b=!0);const H=r.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(C,b){const z=E(b);z&&(z.isCubeTexture||z.mapping===ju)?(v===void 0&&(v=new ha(new Gl(1,1,1),new qa({name:"BackgroundCubeMaterial",uniforms:Ao(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,R,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),rs.copy(b.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(rs)),v.material.toneMapped=He.getTransfer(z.colorSpace)!==je,(p!==z||_!==z.version||y!==r.toneMapping)&&(v.material.needsUpdate=!0,p=z,_=z.version,y=r.toneMapping),v.layers.enableAll(),C.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(g===void 0&&(g=new ha(new kl(2,2),new qa({name:"BackgroundMaterial",uniforms:Ao(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=z,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.toneMapped=He.getTransfer(z.colorSpace)!==je,z.matrixAutoUpdate===!0&&z.updateMatrix(),g.material.uniforms.uvTransform.value.copy(z.matrix),(p!==z||_!==z.version||y!==r.toneMapping)&&(g.material.needsUpdate=!0,p=z,_=z.version,y=r.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null))}function S(C,b){C.getRGB(Nu,s_(r)),s.buffers.color.setClear(Nu.r,Nu.g,Nu.b,b,d)}function D(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,b=1){h.set(C),m=b,S(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(C){m=C,S(h,m)},render:T,addToRenderList:M,dispose:D}}function Zb(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,d=!1;function h(w,q,ct,W,K){let X=!1;const B=p(W,ct,q);u!==B&&(u=B,g(u.object)),X=y(w,W,ct,K),X&&E(w,W,ct,K),K!==null&&e.update(K,r.ELEMENT_ARRAY_BUFFER),(X||d)&&(d=!1,b(w,q,ct,W),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function m(){return r.createVertexArray()}function g(w){return r.bindVertexArray(w)}function v(w){return r.deleteVertexArray(w)}function p(w,q,ct){const W=ct.wireframe===!0;let K=s[w.id];K===void 0&&(K={},s[w.id]=K);let X=K[q.id];X===void 0&&(X={},K[q.id]=X);let B=X[W];return B===void 0&&(B=_(m()),X[W]=B),B}function _(w){const q=[],ct=[],W=[];for(let K=0;K<i;K++)q[K]=0,ct[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ct,attributeDivisors:W,object:w,attributes:{},index:null}}function y(w,q,ct,W){const K=u.attributes,X=q.attributes;let B=0;const F=ct.getAttributes();for(const P in F)if(F[P].location>=0){const it=K[P];let ht=X[P];if(ht===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;B++}return u.attributesNum!==B||u.index!==W}function E(w,q,ct,W){const K={},X=q.attributes;let B=0;const F=ct.getAttributes();for(const P in F)if(F[P].location>=0){let it=X[P];it===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));const ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),K[P]=ht,B++}u.attributes=K,u.attributesNum=B,u.index=W}function T(){const w=u.newAttributes;for(let q=0,ct=w.length;q<ct;q++)w[q]=0}function M(w){S(w,0)}function S(w,q){const ct=u.newAttributes,W=u.enabledAttributes,K=u.attributeDivisors;ct[w]=1,W[w]===0&&(r.enableVertexAttribArray(w),W[w]=1),K[w]!==q&&(r.vertexAttribDivisor(w,q),K[w]=q)}function D(){const w=u.newAttributes,q=u.enabledAttributes;for(let ct=0,W=q.length;ct<W;ct++)q[ct]!==w[ct]&&(r.disableVertexAttribArray(ct),q[ct]=0)}function C(w,q,ct,W,K,X,B){B===!0?r.vertexAttribIPointer(w,q,ct,K,X):r.vertexAttribPointer(w,q,ct,W,K,X)}function b(w,q,ct,W){T();const K=W.attributes,X=ct.getAttributes(),B=q.defaultAttributeValues;for(const F in X){const P=X[F];if(P.location>=0){let k=K[F];if(k===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){const it=k.normalized,ht=k.itemSize,Et=e.get(k);if(Et===void 0)continue;const Zt=Et.buffer,L=Et.type,j=Et.bytesPerElement,yt=L===r.INT||L===r.UNSIGNED_INT||k.gpuType===np;if(k.isInterleavedBufferAttribute){const mt=k.data,wt=mt.stride,Yt=k.offset;if(mt.isInstancedInterleavedBuffer){for(let zt=0;zt<P.locationSize;zt++)S(P.location+zt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let zt=0;zt<P.locationSize;zt++)M(P.location+zt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let zt=0;zt<P.locationSize;zt++)C(P.location+zt,ht/P.locationSize,L,it,wt*j,(Yt+ht/P.locationSize*zt)*j,yt)}else{if(k.isInstancedBufferAttribute){for(let mt=0;mt<P.locationSize;mt++)S(P.location+mt,k.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let mt=0;mt<P.locationSize;mt++)M(P.location+mt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let mt=0;mt<P.locationSize;mt++)C(P.location+mt,ht/P.locationSize,L,it,ht*j,ht/P.locationSize*mt*j,yt)}}else if(B!==void 0){const it=B[F];if(it!==void 0)switch(it.length){case 2:r.vertexAttrib2fv(P.location,it);break;case 3:r.vertexAttrib3fv(P.location,it);break;case 4:r.vertexAttrib4fv(P.location,it);break;default:r.vertexAttrib1fv(P.location,it)}}}}D()}function z(){V();for(const w in s){const q=s[w];for(const ct in q){const W=q[ct];for(const K in W)v(W[K].object),delete W[K];delete q[ct]}delete s[w]}}function H(w){if(s[w.id]===void 0)return;const q=s[w.id];for(const ct in q){const W=q[ct];for(const K in W)v(W[K].object),delete W[K];delete q[ct]}delete s[w.id]}function R(w){for(const q in s){const ct=s[q];if(ct[w.id]===void 0)continue;const W=ct[w.id];for(const K in W)v(W[K].object),delete W[K];delete ct[w.id]}}function V(){N(),d=!0,u!==l&&(u=l,g(u.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:N,dispose:z,releaseStatesOfGeometry:H,releaseStatesOfProgram:R,initAttributes:T,enableAttribute:M,disableUnusedAttributes:D}}function jb(r,e,i){let s;function l(g){s=g}function u(g,v){r.drawArrays(s,g,v),i.update(v,s,1)}function d(g,v,p){p!==0&&(r.drawArraysInstanced(s,g,v,p),i.update(v,s,p))}function h(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let y=0;for(let E=0;E<p;E++)y+=v[E];i.update(y,s,1)}function m(g,v,p,_){if(p===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<g.length;E++)d(g[E],v[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(s,g,0,v,0,_,0,p);let E=0;for(let T=0;T<p;T++)E+=v[T]*_[T];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Qb(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(R){return!(R!==Ki&&s.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(R){const V=R===Il&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ga&&s.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ia&&!V)}function m(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),D=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),C=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,H=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:b,vertexTextures:z,maxSamples:H}}function Kb(r){const e=this;let i=null,s=0,l=!1,u=!1;const d=new os,h=new _e,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const y=p.length!==0||_||s!==0||l;return l=_,s=p.length,y},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(p,_){i=v(p,_,0)},this.setState=function(p,_,y){const E=p.clippingPlanes,T=p.clipIntersection,M=p.clipShadows,S=r.get(p);if(!l||E===null||E.length===0||u&&!M)u?v(null):g();else{const D=u?0:s,C=D*4;let b=S.clippingState||null;m.value=b,b=v(E,_,C,y);for(let z=0;z!==C;++z)b[z]=i[z];S.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=D}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,_,y,E){const T=p!==null?p.length:0;let M=null;if(T!==0){if(M=m.value,E!==!0||M===null){const S=y+T*4,D=_.matrixWorldInverse;h.getNormalMatrix(D),(M===null||M.length<S)&&(M=new Float32Array(S));for(let C=0,b=y;C!==T;++C,b+=4)d.copy(p[C]).applyMatrix4(D,h),d.normal.toArray(M,b),M[b+3]=d.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function Jb(r){let e=new WeakMap;function i(d,h){return h===E0?d.mapping=Eo:h===T0&&(d.mapping=To),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===E0||h===T0)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new jM(m.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const vo=4,s2=[.125,.215,.35,.446,.526,.582],us=20,r0=new h_,o2=new Ke;let s0=null,o0=0,l0=0,c0=!1;const ls=(1+Math.sqrt(5))/2,mo=1/ls,l2=[new ut(-ls,mo,0),new ut(ls,mo,0),new ut(-mo,0,ls),new ut(mo,0,ls),new ut(0,ls,-mo),new ut(0,ls,mo),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],$b=new ut;class c2{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=$b}=u;s0=this._renderer.getRenderTarget(),o0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(s0,o0,l0),this._renderer.xr.enabled=c0,e.scissorTest=!1,Ou(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Eo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),s0=this._renderer.getRenderTarget(),o0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Il,format:Ki,colorSpace:bo,depthBuffer:!1},l=u2(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u2(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t3(u)),this._blurMaterial=e3(u,e,i)}return l}_compileMaterial(e){const i=new ha(this._lodPlanes[0],e);this._renderer.compile(i,r0)}_sceneToCubeUV(e,i,s,l,u){const m=new Zi(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,y=p.toneMapping;p.getClearColor(o2),p.toneMapping=wr,p.autoClear=!1;const E=new i_({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),T=new ha(new Gl,E);let M=!1;const S=e.background;S?S.isColor&&(E.color.copy(S),e.background=null,M=!0):(E.color.copy(o2),M=!0);for(let D=0;D<6;D++){const C=D%3;C===0?(m.up.set(0,g[D],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[D],u.y,u.z)):C===1?(m.up.set(0,0,g[D]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[D],u.z)):(m.up.set(0,g[D],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[D]));const b=this._cubeSize;Ou(l,C*b,D>2?b:0,b,b),p.setRenderTarget(l),M&&p.render(T,m),p.render(e,m)}T.geometry.dispose(),T.material.dispose(),p.toneMapping=y,p.autoClear=_,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Eo||e.mapping===To;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=h2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f2());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new ha(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;Ou(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,r0)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=l2[(l-u-1)%l2.length];this._blur(e,u-1,u,d,h)}i.autoClear=s}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,h){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new ha(this._lodPlanes[l],g),_=g.uniforms,y=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*us-1),T=u/E,M=isFinite(u)?1+Math.floor(v*T):us;M>us&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${us}`);const S=[];let D=0;for(let R=0;R<us;++R){const V=R/T,N=Math.exp(-V*V/2);S.push(N),R===0?D+=N:R<M&&(D+=2*N)}for(let R=0;R<S.length;R++)S[R]=S[R]/D;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:C}=this;_.dTheta.value=E,_.mipInt.value=C-s;const b=this._sizeLods[l],z=3*b*(l>C-vo?l-C+vo:0),H=4*(this._cubeSize-b);Ou(i,z,H,3*b,2*b),m.setRenderTarget(i),m.render(p,r0)}}function t3(r){const e=[],i=[],s=[];let l=r;const u=r-vo+1+s2.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>r-vo?m=s2[d-r+vo-1]:d===0&&(m=0),s.push(m);const g=1/(h-2),v=-g,p=1+g,_=[v,v,p,v,p,p,v,v,p,p,v,p],y=6,E=6,T=3,M=2,S=1,D=new Float32Array(T*E*y),C=new Float32Array(M*E*y),b=new Float32Array(S*E*y);for(let H=0;H<y;H++){const R=H%3*2/3-1,V=H>2?0:-1,N=[R,V,0,R+2/3,V,0,R+2/3,V+1,0,R,V,0,R+2/3,V+1,0,R,V+1,0];D.set(N,T*E*H),C.set(_,M*E*H);const w=[H,H,H,H,H,H];b.set(w,S*E*H)}const z=new ps;z.setAttribute("position",new da(D,T)),z.setAttribute("uv",new da(C,M)),z.setAttribute("faceIndex",new da(b,S)),e.push(z),l>vo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function u2(r,e,i){const s=new ds(r,e,i);return s.texture.mapping=ju,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ou(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function e3(r,e,i){const s=new Float32Array(us),l=new ut(0,1,0);return new qa({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function f2(){return new qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function h2(){return new qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function dp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function n3(r){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,g=m===E0||m===T0,v=m===Eo||m===To;if(g||v){let p=e.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new c2(r)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new c2(r)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function l(h){let m=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&m++;return m===g}function u(h){const m=h.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function i3(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ku("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function a3(r,e,i,s){const l={},u=new WeakMap;function d(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const y=u.get(_);y&&(e.remove(y),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(p,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(p){const _=p.attributes;for(const y in _)e.update(_[y],r.ARRAY_BUFFER)}function g(p){const _=[],y=p.index,E=p.attributes.position;let T=0;if(y!==null){const D=y.array;T=y.version;for(let C=0,b=D.length;C<b;C+=3){const z=D[C+0],H=D[C+1],R=D[C+2];_.push(z,H,H,R,R,z)}}else if(E!==void 0){const D=E.array;T=E.version;for(let C=0,b=D.length/3-1;C<b;C+=3){const z=C+0,H=C+1,R=C+2;_.push(z,H,H,R,R,z)}}else return;const M=new($2(_)?r_:a_)(_,1);M.version=T;const S=u.get(p);S&&e.remove(S),u.set(p,M)}function v(p){const _=u.get(p);if(_){const y=p.index;y!==null&&_.version<y.version&&g(p)}else g(p);return u.get(p)}return{get:h,update:m,getWireframeAttribute:v}}function r3(r,e,i){let s;function l(_){s=_}let u,d;function h(_){u=_.type,d=_.bytesPerElement}function m(_,y){r.drawElements(s,y,u,_*d),i.update(y,s,1)}function g(_,y,E){E!==0&&(r.drawElementsInstanced(s,y,u,_*d,E),i.update(y,s,E))}function v(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,u,_,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,s,1)}function p(_,y,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)g(_[S]/d,y[S],T[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,u,_,0,T,0,E);let S=0;for(let D=0;D<E;D++)S+=y[D]*T[D];i.update(S,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function s3(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(u/3);break;case r.LINES:i.lines+=h*(u/2);break;case r.LINE_STRIP:i.lines+=h*(u-1);break;case r.LINE_LOOP:i.lines+=h*u;break;case r.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function o3(r,e,i){const s=new WeakMap,l=new mn;function u(d,h,m){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==p){let w=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var y=w;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],C=h.morphAttributes.color||[];let b=0;E===!0&&(b=1),T===!0&&(b=2),M===!0&&(b=3);let z=h.attributes.position.count*b,H=1;z>e.maxTextureSize&&(H=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const R=new Float32Array(z*H*4*p),V=new t_(R,z,H,p);V.type=Ia,V.needsUpdate=!0;const N=b*4;for(let q=0;q<p;q++){const ct=S[q],W=D[q],K=C[q],X=z*H*4*q;for(let B=0;B<ct.count;B++){const F=B*N;E===!0&&(l.fromBufferAttribute(ct,B),R[X+F+0]=l.x,R[X+F+1]=l.y,R[X+F+2]=l.z,R[X+F+3]=0),T===!0&&(l.fromBufferAttribute(W,B),R[X+F+4]=l.x,R[X+F+5]=l.y,R[X+F+6]=l.z,R[X+F+7]=0),M===!0&&(l.fromBufferAttribute(K,B),R[X+F+8]=l.x,R[X+F+9]=l.y,R[X+F+10]=l.z,R[X+F+11]=K.itemSize===4?l.w:1)}}_={count:p,texture:V,size:new Se(z,H)},s.set(h,_),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",T),m.getUniforms().setValue(r,"morphTargetInfluences",g)}m.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:u}}function l3(r,e,i,s){let l=new WeakMap;function u(m){const g=s.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==g&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return p}function d(){l=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:d}}const p_=new Gn,d2=new f_(1,1),m_=new t_,g_=new UM,v_=new l_,p2=[],m2=[],g2=new Float32Array(16),v2=new Float32Array(9),_2=new Float32Array(4);function wo(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=p2[l];if(u===void 0&&(u=new Float32Array(l),p2[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,r[d].toArray(u,h)}return u}function Nn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function On(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Ku(r,e){let i=m2[e];i===void 0&&(i=new Int32Array(e),m2[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function c3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function u3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2fv(this.addr,e),On(i,e)}}function f3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Nn(i,e))return;r.uniform3fv(this.addr,e),On(i,e)}}function h3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4fv(this.addr,e),On(i,e)}}function d3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),On(i,e)}else{if(Nn(i,s))return;_2.set(s),r.uniformMatrix2fv(this.addr,!1,_2),On(i,s)}}function p3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),On(i,e)}else{if(Nn(i,s))return;v2.set(s),r.uniformMatrix3fv(this.addr,!1,v2),On(i,s)}}function m3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),On(i,e)}else{if(Nn(i,s))return;g2.set(s),r.uniformMatrix4fv(this.addr,!1,g2),On(i,s)}}function g3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function v3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2iv(this.addr,e),On(i,e)}}function _3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;r.uniform3iv(this.addr,e),On(i,e)}}function x3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4iv(this.addr,e),On(i,e)}}function y3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function S3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;r.uniform2uiv(this.addr,e),On(i,e)}}function M3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;r.uniform3uiv(this.addr,e),On(i,e)}}function E3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;r.uniform4uiv(this.addr,e),On(i,e)}}function T3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?(d2.compareFunction=J2,u=d2):u=p_,i.setTexture2D(e||u,l)}function b3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||g_,l)}function A3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||v_,l)}function C3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||m_,l)}function R3(r){switch(r){case 5126:return c3;case 35664:return u3;case 35665:return f3;case 35666:return h3;case 35674:return d3;case 35675:return p3;case 35676:return m3;case 5124:case 35670:return g3;case 35667:case 35671:return v3;case 35668:case 35672:return _3;case 35669:case 35673:return x3;case 5125:return y3;case 36294:return S3;case 36295:return M3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return A3;case 36289:case 36303:case 36311:case 36292:return C3}}function w3(r,e){r.uniform1fv(this.addr,e)}function D3(r,e){const i=wo(e,this.size,2);r.uniform2fv(this.addr,i)}function U3(r,e){const i=wo(e,this.size,3);r.uniform3fv(this.addr,i)}function L3(r,e){const i=wo(e,this.size,4);r.uniform4fv(this.addr,i)}function N3(r,e){const i=wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function O3(r,e){const i=wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function P3(r,e){const i=wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function z3(r,e){r.uniform1iv(this.addr,e)}function B3(r,e){r.uniform2iv(this.addr,e)}function F3(r,e){r.uniform3iv(this.addr,e)}function I3(r,e){r.uniform4iv(this.addr,e)}function H3(r,e){r.uniform1uiv(this.addr,e)}function V3(r,e){r.uniform2uiv(this.addr,e)}function G3(r,e){r.uniform3uiv(this.addr,e)}function k3(r,e){r.uniform4uiv(this.addr,e)}function q3(r,e,i){const s=this.cache,l=e.length,u=Ku(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),On(s,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||p_,u[d])}function X3(r,e,i){const s=this.cache,l=e.length,u=Ku(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),On(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||g_,u[d])}function W3(r,e,i){const s=this.cache,l=e.length,u=Ku(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),On(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||v_,u[d])}function Y3(r,e,i){const s=this.cache,l=e.length,u=Ku(i,l);Nn(s,u)||(r.uniform1iv(this.addr,u),On(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||m_,u[d])}function Z3(r){switch(r){case 5126:return w3;case 35664:return D3;case 35665:return U3;case 35666:return L3;case 35674:return N3;case 35675:return O3;case 35676:return P3;case 5124:case 35670:return z3;case 35667:case 35671:return B3;case 35668:case 35672:return F3;case 35669:case 35673:return I3;case 5125:return H3;case 36294:return V3;case 36295:return G3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return X3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return Y3}}class j3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=R3(i.type)}}class Q3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Z3(i.type)}}class K3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const u0=/(\w+)(\])?(\[|\.)?/g;function x2(r,e){r.seq.push(e),r.map[e.id]=e}function J3(r,e,i){const s=r.name,l=s.length;for(u0.lastIndex=0;;){const u=u0.exec(s),d=u0.lastIndex;let h=u[1];const m=u[2]==="]",g=u[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){x2(i,g===void 0?new j3(h,r,e):new Q3(h,r,e));break}else{let p=i.map[h];p===void 0&&(p=new K3(h),x2(i,p)),i=p}}}class qu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);J3(u,d,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function y2(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const $3=37297;let tA=0;function eA(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const S2=new _e;function nA(r){He._getMatrix(S2,He.workingColorSpace,r);const e=`mat3( ${S2.elements.map(i=>i.toFixed(4))} )`;switch(He.getTransfer(r)){case Xu:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function M2(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+eA(r.getShaderSource(e),d)}else return l}function iA(r,e){const i=nA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function aA(r,e){let i;switch(e){case VS:i="Linear";break;case GS:i="Reinhard";break;case kS:i="Cineon";break;case qS:i="ACESFilmic";break;case WS:i="AgX";break;case YS:i="Neutral";break;case XS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Pu=new ut;function rA(){He.getLuminanceCoefficients(Pu);const r=Pu.x.toFixed(4),e=Pu.y.toFixed(4),i=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function oA(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function lA(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),d=u.name;let h=1;u.type===r.FLOAT_MAT2&&(h=2),u.type===r.FLOAT_MAT3&&(h=3),u.type===r.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:r.getAttribLocation(e,d),locationSize:h}}return i}function wl(r){return r!==""}function E2(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function T2(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cA=/^[ \t]*#include +<([\w\d./]+)>/gm;function $0(r){return r.replace(cA,fA)}const uA=new Map;function fA(r,e){let i=xe[e];if(i===void 0){const s=uA.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return $0(i)}const hA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b2(r){return r.replace(hA,dA)}function dA(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function A2(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===I2?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===yS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ba&&(e="SHADOWMAP_TYPE_VSM"),e}function mA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Eo:case To:e="ENVMAP_TYPE_CUBE";break;case ju:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function vA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case H2:e="ENVMAP_BLENDING_MULTIPLY";break;case IS:e="ENVMAP_BLENDING_MIX";break;case HS:e="ENVMAP_BLENDING_ADD";break}return e}function _A(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function xA(r,e,i,s){const l=r.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=pA(i),g=mA(i),v=gA(i),p=vA(i),_=_A(i),y=sA(i),E=oA(u),T=l.createProgram();let M,S,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),S.length>0&&(S+=`
`)):(M=[A2(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),S=[A2(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==wr?"#define TONE_MAPPING":"",i.toneMapping!==wr?xe.tonemapping_pars_fragment:"",i.toneMapping!==wr?aA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,iA("linearToOutputTexel",i.outputColorSpace),rA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),d=$0(d),d=E2(d,i),d=T2(d,i),h=$0(h),h=E2(h,i),h=T2(h,i),d=b2(d),h=b2(h),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===B1?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===B1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const C=D+M+d,b=D+S+h,z=y2(l,l.VERTEX_SHADER,C),H=y2(l,l.FRAGMENT_SHADER,b);l.attachShader(T,z),l.attachShader(T,H),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function R(q){if(r.debug.checkShaderErrors){const ct=l.getProgramInfoLog(T).trim(),W=l.getShaderInfoLog(z).trim(),K=l.getShaderInfoLog(H).trim();let X=!0,B=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,z,H);else{const F=M2(l,z,"vertex"),P=M2(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+ct+`
`+F+`
`+P)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(W===""||K==="")&&(B=!1);B&&(q.diagnostics={runnable:X,programLog:ct,vertexShader:{log:W,prefix:M},fragmentShader:{log:K,prefix:S}})}l.deleteShader(z),l.deleteShader(H),V=new qu(l,T),N=lA(l,T)}let V;this.getUniforms=function(){return V===void 0&&R(this),V};let N;this.getAttributes=function(){return N===void 0&&R(this),N};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(T,$3)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=tA++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=z,this.fragmentShader=H,this}let yA=0;class SA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new MA(e),i.set(e,s)),s}}class MA{constructor(e){this.id=yA++,this.code=e,this.usedTimes=0}}function EA(r,e,i,s,l,u,d){const h=new e_,m=new SA,g=new Set,v=[],p=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return g.add(N),N===0?"uv":`uv${N}`}function M(N,w,q,ct,W){const K=ct.fog,X=W.geometry,B=N.isMeshStandardMaterial?ct.environment:null,F=(N.isMeshStandardMaterial?i:e).get(N.envMap||B),P=F&&F.mapping===ju?F.image.height:null,k=E[N.type];N.precision!==null&&(y=l.getMaxPrecision(N.precision),y!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",y,"instead."));const it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=it!==void 0?it.length:0;let Et=0;X.morphAttributes.position!==void 0&&(Et=1),X.morphAttributes.normal!==void 0&&(Et=2),X.morphAttributes.color!==void 0&&(Et=3);let Zt,L,j,yt;if(k){const Ne=ua[k];Zt=Ne.vertexShader,L=Ne.fragmentShader}else Zt=N.vertexShader,L=N.fragmentShader,m.update(N),j=m.getVertexShaderID(N),yt=m.getFragmentShaderID(N);const mt=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Yt=W.isInstancedMesh===!0,zt=W.isBatchedMesh===!0,Lt=!!N.map,qt=!!N.matcap,he=!!F,Z=!!N.aoMap,Rn=!!N.lightMap,de=!!N.bumpMap,ne=!!N.normalMap,Ot=!!N.displacementMap,we=!!N.emissiveMap,Kt=!!N.metalnessMap,I=!!N.roughnessMap,U=N.anisotropy>0,ot=N.clearcoat>0,Mt=N.dispersion>0,At=N.iridescence>0,St=N.sheen>0,Jt=N.transmission>0,It=U&&!!N.anisotropyMap,Vt=ot&&!!N.clearcoatMap,be=ot&&!!N.clearcoatNormalMap,Rt=ot&&!!N.clearcoatRoughnessMap,jt=At&&!!N.iridescenceMap,re=At&&!!N.iridescenceThicknessMap,oe=St&&!!N.sheenColorMap,Wt=St&&!!N.sheenRoughnessMap,Ee=!!N.specularMap,me=!!N.specularColorMap,Ye=!!N.specularIntensityMap,Q=Jt&&!!N.transmissionMap,Gt=Jt&&!!N.thicknessMap,gt=!!N.gradientMap,Tt=!!N.alphaMap,Ht=N.alphaTest>0,kt=!!N.alphaHash,pe=!!N.extensions;let ln=wr;N.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ln=r.toneMapping);const Pn={shaderID:k,shaderType:N.type,shaderName:N.name,vertexShader:Zt,fragmentShader:L,defines:N.defines,customVertexShaderID:j,customFragmentShaderID:yt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:y,batching:zt,batchingColor:zt&&W._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&W.instanceColor!==null,instancingMorph:Yt&&W.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:mt===null?r.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:bo,alphaToCoverage:!!N.alphaToCoverage,map:Lt,matcap:qt,envMap:he,envMapMode:he&&F.mapping,envMapCubeUVHeight:P,aoMap:Z,lightMap:Rn,bumpMap:de,normalMap:ne,displacementMap:_&&Ot,emissiveMap:we,normalMapObjectSpace:ne&&N.normalMapType===JS,normalMapTangentSpace:ne&&N.normalMapType===KS,metalnessMap:Kt,roughnessMap:I,anisotropy:U,anisotropyMap:It,clearcoat:ot,clearcoatMap:Vt,clearcoatNormalMap:be,clearcoatRoughnessMap:Rt,dispersion:Mt,iridescence:At,iridescenceMap:jt,iridescenceThicknessMap:re,sheen:St,sheenColorMap:oe,sheenRoughnessMap:Wt,specularMap:Ee,specularColorMap:me,specularIntensityMap:Ye,transmission:Jt,transmissionMap:Q,thicknessMap:Gt,gradientMap:gt,opaque:N.transparent===!1&&N.blending===yo&&N.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ht,alphaHash:kt,combine:N.combine,mapUv:Lt&&T(N.map.channel),aoMapUv:Z&&T(N.aoMap.channel),lightMapUv:Rn&&T(N.lightMap.channel),bumpMapUv:de&&T(N.bumpMap.channel),normalMapUv:ne&&T(N.normalMap.channel),displacementMapUv:Ot&&T(N.displacementMap.channel),emissiveMapUv:we&&T(N.emissiveMap.channel),metalnessMapUv:Kt&&T(N.metalnessMap.channel),roughnessMapUv:I&&T(N.roughnessMap.channel),anisotropyMapUv:It&&T(N.anisotropyMap.channel),clearcoatMapUv:Vt&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:be&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:re&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&T(N.sheenRoughnessMap.channel),specularMapUv:Ee&&T(N.specularMap.channel),specularColorMapUv:me&&T(N.specularColorMap.channel),specularIntensityMapUv:Ye&&T(N.specularIntensityMap.channel),transmissionMapUv:Q&&T(N.transmissionMap.channel),thicknessMapUv:Gt&&T(N.thicknessMap.channel),alphaMapUv:Tt&&T(N.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ne||U),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(Lt||Tt),fog:!!K,useFog:N.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:wt,skinning:W.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:r.shadowMap.enabled&&q.length>0,shadowMapType:r.shadowMap.type,toneMapping:ln,decodeVideoTexture:Lt&&N.map.isVideoTexture===!0&&He.getTransfer(N.map.colorSpace)===je,decodeVideoTextureEmissive:we&&N.emissiveMap.isVideoTexture===!0&&He.getTransfer(N.emissiveMap.colorSpace)===je,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Fa,flipSided:N.side===pi,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:pe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&N.extensions.multiDraw===!0||zt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Pn.vertexUv1s=g.has(1),Pn.vertexUv2s=g.has(2),Pn.vertexUv3s=g.has(3),g.clear(),Pn}function S(N){const w=[];if(N.shaderID?w.push(N.shaderID):(w.push(N.customVertexShaderID),w.push(N.customFragmentShaderID)),N.defines!==void 0)for(const q in N.defines)w.push(q),w.push(N.defines[q]);return N.isRawShaderMaterial===!1&&(D(w,N),C(w,N),w.push(r.outputColorSpace)),w.push(N.customProgramCacheKey),w.join()}function D(N,w){N.push(w.precision),N.push(w.outputColorSpace),N.push(w.envMapMode),N.push(w.envMapCubeUVHeight),N.push(w.mapUv),N.push(w.alphaMapUv),N.push(w.lightMapUv),N.push(w.aoMapUv),N.push(w.bumpMapUv),N.push(w.normalMapUv),N.push(w.displacementMapUv),N.push(w.emissiveMapUv),N.push(w.metalnessMapUv),N.push(w.roughnessMapUv),N.push(w.anisotropyMapUv),N.push(w.clearcoatMapUv),N.push(w.clearcoatNormalMapUv),N.push(w.clearcoatRoughnessMapUv),N.push(w.iridescenceMapUv),N.push(w.iridescenceThicknessMapUv),N.push(w.sheenColorMapUv),N.push(w.sheenRoughnessMapUv),N.push(w.specularMapUv),N.push(w.specularColorMapUv),N.push(w.specularIntensityMapUv),N.push(w.transmissionMapUv),N.push(w.thicknessMapUv),N.push(w.combine),N.push(w.fogExp2),N.push(w.sizeAttenuation),N.push(w.morphTargetsCount),N.push(w.morphAttributeCount),N.push(w.numDirLights),N.push(w.numPointLights),N.push(w.numSpotLights),N.push(w.numSpotLightMaps),N.push(w.numHemiLights),N.push(w.numRectAreaLights),N.push(w.numDirLightShadows),N.push(w.numPointLightShadows),N.push(w.numSpotLightShadows),N.push(w.numSpotLightShadowsWithMaps),N.push(w.numLightProbes),N.push(w.shadowMapType),N.push(w.toneMapping),N.push(w.numClippingPlanes),N.push(w.numClipIntersection),N.push(w.depthPacking)}function C(N,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),N.push(h.mask)}function b(N){const w=E[N.type];let q;if(w){const ct=ua[w];q=XM.clone(ct.uniforms)}else q=N.uniforms;return q}function z(N,w){let q;for(let ct=0,W=v.length;ct<W;ct++){const K=v[ct];if(K.cacheKey===w){q=K,++q.usedTimes;break}}return q===void 0&&(q=new xA(r,w,N,u),v.push(q)),q}function H(N){if(--N.usedTimes===0){const w=v.indexOf(N);v[w]=v[v.length-1],v.pop(),N.destroy()}}function R(N){m.remove(N)}function V(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:b,acquireProgram:z,releaseProgram:H,releaseShaderCache:R,programs:v,dispose:V}}function TA(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function bA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function C2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function R2(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(p,_,y,E,T,M){let S=r[e];return S===void 0?(S={id:p.id,object:p,geometry:_,material:y,groupOrder:E,renderOrder:p.renderOrder,z:T,group:M},r[e]=S):(S.id=p.id,S.object=p,S.geometry=_,S.material=y,S.groupOrder=E,S.renderOrder=p.renderOrder,S.z=T,S.group=M),e++,S}function h(p,_,y,E,T,M){const S=d(p,_,y,E,T,M);y.transmission>0?s.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(p,_,y,E,T,M){const S=d(p,_,y,E,T,M);y.transmission>0?s.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function g(p,_){i.length>1&&i.sort(p||bA),s.length>1&&s.sort(_||C2),l.length>1&&l.sort(_||C2)}function v(){for(let p=e,_=r.length;p<_;p++){const y=r[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:h,unshift:m,finish:v,sort:g}}function AA(){let r=new WeakMap;function e(s,l){const u=r.get(s);let d;return u===void 0?(d=new R2,r.set(s,[d])):l>=u.length?(d=new R2,u.push(d)):d=u[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function CA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ut,color:new Ke};break;case"SpotLight":i={position:new ut,direction:new ut,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ut,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ut,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":i={color:new Ke,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return r[e.id]=i,i}}}function RA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let wA=0;function DA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function UA(r){const e=new CA,i=RA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ut);const l=new ut,u=new Sn,d=new Sn;function h(g){let v=0,p=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let y=0,E=0,T=0,M=0,S=0,D=0,C=0,b=0,z=0,H=0,R=0;g.sort(DA);for(let N=0,w=g.length;N<w;N++){const q=g[N],ct=q.color,W=q.intensity,K=q.distance,X=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)v+=ct.r*W,p+=ct.g*W,_+=ct.b*W;else if(q.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(q.sh.coefficients[B],W);R++}else if(q.isDirectionalLight){const B=e.get(q);if(B.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const F=q.shadow,P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,s.directionalShadow[y]=P,s.directionalShadowMap[y]=X,s.directionalShadowMatrix[y]=q.shadow.matrix,D++}s.directional[y]=B,y++}else if(q.isSpotLight){const B=e.get(q);B.position.setFromMatrixPosition(q.matrixWorld),B.color.copy(ct).multiplyScalar(W),B.distance=K,B.coneCos=Math.cos(q.angle),B.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),B.decay=q.decay,s.spot[T]=B;const F=q.shadow;if(q.map&&(s.spotLightMap[z]=q.map,z++,F.updateMatrices(q),q.castShadow&&H++),s.spotLightMatrix[T]=F.matrix,q.castShadow){const P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,s.spotShadow[T]=P,s.spotShadowMap[T]=X,b++}T++}else if(q.isRectAreaLight){const B=e.get(q);B.color.copy(ct).multiplyScalar(W),B.halfWidth.set(q.width*.5,0,0),B.halfHeight.set(0,q.height*.5,0),s.rectArea[M]=B,M++}else if(q.isPointLight){const B=e.get(q);if(B.color.copy(q.color).multiplyScalar(q.intensity),B.distance=q.distance,B.decay=q.decay,q.castShadow){const F=q.shadow,P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,P.shadowCameraNear=F.camera.near,P.shadowCameraFar=F.camera.far,s.pointShadow[E]=P,s.pointShadowMap[E]=X,s.pointShadowMatrix[E]=q.shadow.matrix,C++}s.point[E]=B,E++}else if(q.isHemisphereLight){const B=e.get(q);B.skyColor.copy(q.color).multiplyScalar(W),B.groundColor.copy(q.groundColor).multiplyScalar(W),s.hemi[S]=B,S++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=_;const V=s.hash;(V.directionalLength!==y||V.pointLength!==E||V.spotLength!==T||V.rectAreaLength!==M||V.hemiLength!==S||V.numDirectionalShadows!==D||V.numPointShadows!==C||V.numSpotShadows!==b||V.numSpotMaps!==z||V.numLightProbes!==R)&&(s.directional.length=y,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=b+z-H,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=R,V.directionalLength=y,V.pointLength=E,V.spotLength=T,V.rectAreaLength=M,V.hemiLength=S,V.numDirectionalShadows=D,V.numPointShadows=C,V.numSpotShadows=b,V.numSpotMaps=z,V.numLightProbes=R,s.version=wA++)}function m(g,v){let p=0,_=0,y=0,E=0,T=0;const M=v.matrixWorldInverse;for(let S=0,D=g.length;S<D;S++){const C=g[S];if(C.isDirectionalLight){const b=s.directional[p];b.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),p++}else if(C.isSpotLight){const b=s.spot[y];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),y++}else if(C.isRectAreaLight){const b=s.rectArea[E];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),d.identity(),u.copy(C.matrixWorld),u.premultiply(M),d.extractRotation(u),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(d),b.halfHeight.applyMatrix4(d),E++}else if(C.isPointLight){const b=s.point[_];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),_++}else if(C.isHemisphereLight){const b=s.hemi[T];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(M),T++}}}return{setup:h,setupView:m,state:s}}function w2(r){const e=new UA(r),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function u(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:d}}function LA(r){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new w2(r),e.set(l,[h])):u>=d.length?(h=new w2(r),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const NA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function PA(r,e,i){let s=new c_;const l=new Se,u=new Se,d=new mn,h=new iE({depthPacking:QS}),m=new aE,g={},v=i.maxTextureSize,p={[Dr]:pi,[pi]:Dr,[Fa]:Fa},_=new qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:NA,fragmentShader:OA}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new ps;E.setAttribute("position",new da(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ha(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I2;let S=this.type;this.render=function(H,R,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||H.length===0)return;const N=r.getRenderTarget(),w=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),ct=r.state;ct.setBlending(Rr),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const W=S!==Ba&&this.type===Ba,K=S===Ba&&this.type!==Ba;for(let X=0,B=H.length;X<B;X++){const F=H[X],P=F.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;l.copy(P.mapSize);const k=P.getFrameExtents();if(l.multiply(k),u.copy(P.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/k.x),l.x=u.x*k.x,P.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/k.y),l.y=u.y*k.y,P.mapSize.y=u.y)),P.map===null||W===!0||K===!0){const ht=this.type!==Ba?{minFilter:bi,magFilter:bi}:{};P.map!==null&&P.map.dispose(),P.map=new ds(l.x,l.y,ht),P.map.texture.name=F.name+".shadowMap",P.camera.updateProjectionMatrix()}r.setRenderTarget(P.map),r.clear();const it=P.getViewportCount();for(let ht=0;ht<it;ht++){const Et=P.getViewport(ht);d.set(u.x*Et.x,u.y*Et.y,u.x*Et.z,u.y*Et.w),ct.viewport(d),P.updateMatrices(F,ht),s=P.getFrustum(),b(R,V,P.camera,F,this.type)}P.isPointLightShadow!==!0&&this.type===Ba&&D(P,V),P.needsUpdate=!1}S=this.type,M.needsUpdate=!1,r.setRenderTarget(N,w,q)};function D(H,R){const V=e.update(T);_.defines.VSM_SAMPLES!==H.blurSamples&&(_.defines.VSM_SAMPLES=H.blurSamples,y.defines.VSM_SAMPLES=H.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new ds(l.x,l.y)),_.uniforms.shadow_pass.value=H.map.texture,_.uniforms.resolution.value=H.mapSize,_.uniforms.radius.value=H.radius,r.setRenderTarget(H.mapPass),r.clear(),r.renderBufferDirect(R,null,V,_,T,null),y.uniforms.shadow_pass.value=H.mapPass.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,r.setRenderTarget(H.map),r.clear(),r.renderBufferDirect(R,null,V,y,T,null)}function C(H,R,V,N){let w=null;const q=V.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(q!==void 0)w=q;else if(w=V.isPointLight===!0?m:h,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const ct=w.uuid,W=R.uuid;let K=g[ct];K===void 0&&(K={},g[ct]=K);let X=K[W];X===void 0&&(X=w.clone(),K[W]=X,R.addEventListener("dispose",z)),w=X}if(w.visible=R.visible,w.wireframe=R.wireframe,N===Ba?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:p[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ct=r.properties.get(w);ct.light=V}return w}function b(H,R,V,N,w){if(H.visible===!1)return;if(H.layers.test(R.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&w===Ba)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,H.matrixWorld);const W=e.update(H),K=H.material;if(Array.isArray(K)){const X=W.groups;for(let B=0,F=X.length;B<F;B++){const P=X[B],k=K[P.materialIndex];if(k&&k.visible){const it=C(H,k,N,w);H.onBeforeShadow(r,H,R,V,W,it,P),r.renderBufferDirect(V,null,W,it,H,P),H.onAfterShadow(r,H,R,V,W,it,P)}}}else if(K.visible){const X=C(H,K,N,w);H.onBeforeShadow(r,H,R,V,W,X,null),r.renderBufferDirect(V,null,W,X,H,null),H.onAfterShadow(r,H,R,V,W,X,null)}}const ct=H.children;for(let W=0,K=ct.length;W<K;W++)b(ct[W],R,V,N,w)}function z(H){H.target.removeEventListener("dispose",z);for(const V in g){const N=g[V],w=H.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}const zA={[g0]:v0,[_0]:S0,[x0]:M0,[Mo]:y0,[v0]:g0,[S0]:_0,[M0]:x0,[y0]:Mo};function BA(r,e){function i(){let Q=!1;const Gt=new mn;let gt=null;const Tt=new mn(0,0,0,0);return{setMask:function(Ht){gt!==Ht&&!Q&&(r.colorMask(Ht,Ht,Ht,Ht),gt=Ht)},setLocked:function(Ht){Q=Ht},setClear:function(Ht,kt,pe,ln,Pn){Pn===!0&&(Ht*=ln,kt*=ln,pe*=ln),Gt.set(Ht,kt,pe,ln),Tt.equals(Gt)===!1&&(r.clearColor(Ht,kt,pe,ln),Tt.copy(Gt))},reset:function(){Q=!1,gt=null,Tt.set(-1,0,0,0)}}}function s(){let Q=!1,Gt=!1,gt=null,Tt=null,Ht=null;return{setReversed:function(kt){if(Gt!==kt){const pe=e.get("EXT_clip_control");kt?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),Gt=kt;const ln=Ht;Ht=null,this.setClear(ln)}},getReversed:function(){return Gt},setTest:function(kt){kt?mt(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(kt){gt!==kt&&!Q&&(r.depthMask(kt),gt=kt)},setFunc:function(kt){if(Gt&&(kt=zA[kt]),Tt!==kt){switch(kt){case g0:r.depthFunc(r.NEVER);break;case v0:r.depthFunc(r.ALWAYS);break;case _0:r.depthFunc(r.LESS);break;case Mo:r.depthFunc(r.LEQUAL);break;case x0:r.depthFunc(r.EQUAL);break;case y0:r.depthFunc(r.GEQUAL);break;case S0:r.depthFunc(r.GREATER);break;case M0:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Tt=kt}},setLocked:function(kt){Q=kt},setClear:function(kt){Ht!==kt&&(Gt&&(kt=1-kt),r.clearDepth(kt),Ht=kt)},reset:function(){Q=!1,gt=null,Tt=null,Ht=null,Gt=!1}}}function l(){let Q=!1,Gt=null,gt=null,Tt=null,Ht=null,kt=null,pe=null,ln=null,Pn=null;return{setTest:function(Ne){Q||(Ne?mt(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(Ne){Gt!==Ne&&!Q&&(r.stencilMask(Ne),Gt=Ne)},setFunc:function(Ne,sn,zn){(gt!==Ne||Tt!==sn||Ht!==zn)&&(r.stencilFunc(Ne,sn,zn),gt=Ne,Tt=sn,Ht=zn)},setOp:function(Ne,sn,zn){(kt!==Ne||pe!==sn||ln!==zn)&&(r.stencilOp(Ne,sn,zn),kt=Ne,pe=sn,ln=zn)},setLocked:function(Ne){Q=Ne},setClear:function(Ne){Pn!==Ne&&(r.clearStencil(Ne),Pn=Ne)},reset:function(){Q=!1,Gt=null,gt=null,Tt=null,Ht=null,kt=null,pe=null,ln=null,Pn=null}}}const u=new i,d=new s,h=new l,m=new WeakMap,g=new WeakMap;let v={},p={},_=new WeakMap,y=[],E=null,T=!1,M=null,S=null,D=null,C=null,b=null,z=null,H=null,R=new Ke(0,0,0),V=0,N=!1,w=null,q=null,ct=null,W=null,K=null;const X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,F=0;const P=r.getParameter(r.VERSION);P.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(P)[1]),B=F>=1):P.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),B=F>=2);let k=null,it={};const ht=r.getParameter(r.SCISSOR_BOX),Et=r.getParameter(r.VIEWPORT),Zt=new mn().fromArray(ht),L=new mn().fromArray(Et);function j(Q,Gt,gt,Tt){const Ht=new Uint8Array(4),kt=r.createTexture();r.bindTexture(Q,kt),r.texParameteri(Q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pe=0;pe<gt;pe++)Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?r.texImage3D(Gt,0,r.RGBA,1,1,Tt,0,r.RGBA,r.UNSIGNED_BYTE,Ht):r.texImage2D(Gt+pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ht);return kt}const yt={};yt[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),yt[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),yt[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),mt(r.DEPTH_TEST),d.setFunc(Mo),de(!1),ne(U1),mt(r.CULL_FACE),Z(Rr);function mt(Q){v[Q]!==!0&&(r.enable(Q),v[Q]=!0)}function wt(Q){v[Q]!==!1&&(r.disable(Q),v[Q]=!1)}function Yt(Q,Gt){return p[Q]!==Gt?(r.bindFramebuffer(Q,Gt),p[Q]=Gt,Q===r.DRAW_FRAMEBUFFER&&(p[r.FRAMEBUFFER]=Gt),Q===r.FRAMEBUFFER&&(p[r.DRAW_FRAMEBUFFER]=Gt),!0):!1}function zt(Q,Gt){let gt=y,Tt=!1;if(Q){gt=_.get(Gt),gt===void 0&&(gt=[],_.set(Gt,gt));const Ht=Q.textures;if(gt.length!==Ht.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let kt=0,pe=Ht.length;kt<pe;kt++)gt[kt]=r.COLOR_ATTACHMENT0+kt;gt.length=Ht.length,Tt=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Tt=!0);Tt&&r.drawBuffers(gt)}function Lt(Q){return E!==Q?(r.useProgram(Q),E=Q,!0):!1}const qt={[cs]:r.FUNC_ADD,[MS]:r.FUNC_SUBTRACT,[ES]:r.FUNC_REVERSE_SUBTRACT};qt[TS]=r.MIN,qt[bS]=r.MAX;const he={[AS]:r.ZERO,[CS]:r.ONE,[RS]:r.SRC_COLOR,[p0]:r.SRC_ALPHA,[OS]:r.SRC_ALPHA_SATURATE,[LS]:r.DST_COLOR,[DS]:r.DST_ALPHA,[wS]:r.ONE_MINUS_SRC_COLOR,[m0]:r.ONE_MINUS_SRC_ALPHA,[NS]:r.ONE_MINUS_DST_COLOR,[US]:r.ONE_MINUS_DST_ALPHA,[PS]:r.CONSTANT_COLOR,[zS]:r.ONE_MINUS_CONSTANT_COLOR,[BS]:r.CONSTANT_ALPHA,[FS]:r.ONE_MINUS_CONSTANT_ALPHA};function Z(Q,Gt,gt,Tt,Ht,kt,pe,ln,Pn,Ne){if(Q===Rr){T===!0&&(wt(r.BLEND),T=!1);return}if(T===!1&&(mt(r.BLEND),T=!0),Q!==SS){if(Q!==M||Ne!==N){if((S!==cs||b!==cs)&&(r.blendEquation(r.FUNC_ADD),S=cs,b=cs),Ne)switch(Q){case yo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case L1:r.blendFunc(r.ONE,r.ONE);break;case N1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O1:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case yo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case L1:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case N1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O1:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}D=null,C=null,z=null,H=null,R.set(0,0,0),V=0,M=Q,N=Ne}return}Ht=Ht||Gt,kt=kt||gt,pe=pe||Tt,(Gt!==S||Ht!==b)&&(r.blendEquationSeparate(qt[Gt],qt[Ht]),S=Gt,b=Ht),(gt!==D||Tt!==C||kt!==z||pe!==H)&&(r.blendFuncSeparate(he[gt],he[Tt],he[kt],he[pe]),D=gt,C=Tt,z=kt,H=pe),(ln.equals(R)===!1||Pn!==V)&&(r.blendColor(ln.r,ln.g,ln.b,Pn),R.copy(ln),V=Pn),M=Q,N=!1}function Rn(Q,Gt){Q.side===Fa?wt(r.CULL_FACE):mt(r.CULL_FACE);let gt=Q.side===pi;Gt&&(gt=!gt),de(gt),Q.blending===yo&&Q.transparent===!1?Z(Rr):Z(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),d.setFunc(Q.depthFunc),d.setTest(Q.depthTest),d.setMask(Q.depthWrite),u.setMask(Q.colorWrite);const Tt=Q.stencilWrite;h.setTest(Tt),Tt&&(h.setMask(Q.stencilWriteMask),h.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),h.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),we(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function de(Q){w!==Q&&(Q?r.frontFace(r.CW):r.frontFace(r.CCW),w=Q)}function ne(Q){Q!==_S?(mt(r.CULL_FACE),Q!==q&&(Q===U1?r.cullFace(r.BACK):Q===xS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),q=Q}function Ot(Q){Q!==ct&&(B&&r.lineWidth(Q),ct=Q)}function we(Q,Gt,gt){Q?(mt(r.POLYGON_OFFSET_FILL),(W!==Gt||K!==gt)&&(r.polygonOffset(Gt,gt),W=Gt,K=gt)):wt(r.POLYGON_OFFSET_FILL)}function Kt(Q){Q?mt(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function I(Q){Q===void 0&&(Q=r.TEXTURE0+X-1),k!==Q&&(r.activeTexture(Q),k=Q)}function U(Q,Gt,gt){gt===void 0&&(k===null?gt=r.TEXTURE0+X-1:gt=k);let Tt=it[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},it[gt]=Tt),(Tt.type!==Q||Tt.texture!==Gt)&&(k!==gt&&(r.activeTexture(gt),k=gt),r.bindTexture(Q,Gt||yt[Q]),Tt.type=Q,Tt.texture=Gt)}function ot(){const Q=it[k];Q!==void 0&&Q.type!==void 0&&(r.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Mt(){try{r.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{r.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{r.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Jt(){try{r.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function It(){try{r.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{r.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function be(){try{r.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Rt(){try{r.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function jt(){try{r.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function re(){try{r.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function oe(Q){Zt.equals(Q)===!1&&(r.scissor(Q.x,Q.y,Q.z,Q.w),Zt.copy(Q))}function Wt(Q){L.equals(Q)===!1&&(r.viewport(Q.x,Q.y,Q.z,Q.w),L.copy(Q))}function Ee(Q,Gt){let gt=g.get(Gt);gt===void 0&&(gt=new WeakMap,g.set(Gt,gt));let Tt=gt.get(Q);Tt===void 0&&(Tt=r.getUniformBlockIndex(Gt,Q.name),gt.set(Q,Tt))}function me(Q,Gt){const Tt=g.get(Gt).get(Q);m.get(Gt)!==Tt&&(r.uniformBlockBinding(Gt,Tt,Q.__bindingPointIndex),m.set(Gt,Tt))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},k=null,it={},p={},_=new WeakMap,y=[],E=null,T=!1,M=null,S=null,D=null,C=null,b=null,z=null,H=null,R=new Ke(0,0,0),V=0,N=!1,w=null,q=null,ct=null,W=null,K=null,Zt.set(0,0,r.canvas.width,r.canvas.height),L.set(0,0,r.canvas.width,r.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:mt,disable:wt,bindFramebuffer:Yt,drawBuffers:zt,useProgram:Lt,setBlending:Z,setMaterial:Rn,setFlipSided:de,setCullFace:ne,setLineWidth:Ot,setPolygonOffset:we,setScissorTest:Kt,activeTexture:I,bindTexture:U,unbindTexture:ot,compressedTexImage2D:Mt,compressedTexImage3D:At,texImage2D:jt,texImage3D:re,updateUBOMapping:Ee,uniformBlockBinding:me,texStorage2D:be,texStorage3D:Rt,texSubImage2D:St,texSubImage3D:Jt,compressedTexSubImage2D:It,compressedTexSubImage3D:Vt,scissor:oe,viewport:Wt,reset:Ye}}function FA(r,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Se,v=new WeakMap;let p;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,U){return y?new OffscreenCanvas(I,U):Bl("canvas")}function T(I,U,ot){let Mt=1;const At=Kt(I);if((At.width>ot||At.height>ot)&&(Mt=ot/Math.max(At.width,At.height)),Mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const St=Math.floor(Mt*At.width),Jt=Math.floor(Mt*At.height);p===void 0&&(p=E(St,Jt));const It=U?E(St,Jt):p;return It.width=St,It.height=Jt,It.getContext("2d").drawImage(I,0,0,St,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+St+"x"+Jt+")."),It}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),I;return I}function M(I){return I.generateMipmaps}function S(I){r.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(I,U,ot,Mt,At=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St=U;if(U===r.RED&&(ot===r.FLOAT&&(St=r.R32F),ot===r.HALF_FLOAT&&(St=r.R16F),ot===r.UNSIGNED_BYTE&&(St=r.R8)),U===r.RED_INTEGER&&(ot===r.UNSIGNED_BYTE&&(St=r.R8UI),ot===r.UNSIGNED_SHORT&&(St=r.R16UI),ot===r.UNSIGNED_INT&&(St=r.R32UI),ot===r.BYTE&&(St=r.R8I),ot===r.SHORT&&(St=r.R16I),ot===r.INT&&(St=r.R32I)),U===r.RG&&(ot===r.FLOAT&&(St=r.RG32F),ot===r.HALF_FLOAT&&(St=r.RG16F),ot===r.UNSIGNED_BYTE&&(St=r.RG8)),U===r.RG_INTEGER&&(ot===r.UNSIGNED_BYTE&&(St=r.RG8UI),ot===r.UNSIGNED_SHORT&&(St=r.RG16UI),ot===r.UNSIGNED_INT&&(St=r.RG32UI),ot===r.BYTE&&(St=r.RG8I),ot===r.SHORT&&(St=r.RG16I),ot===r.INT&&(St=r.RG32I)),U===r.RGB_INTEGER&&(ot===r.UNSIGNED_BYTE&&(St=r.RGB8UI),ot===r.UNSIGNED_SHORT&&(St=r.RGB16UI),ot===r.UNSIGNED_INT&&(St=r.RGB32UI),ot===r.BYTE&&(St=r.RGB8I),ot===r.SHORT&&(St=r.RGB16I),ot===r.INT&&(St=r.RGB32I)),U===r.RGBA_INTEGER&&(ot===r.UNSIGNED_BYTE&&(St=r.RGBA8UI),ot===r.UNSIGNED_SHORT&&(St=r.RGBA16UI),ot===r.UNSIGNED_INT&&(St=r.RGBA32UI),ot===r.BYTE&&(St=r.RGBA8I),ot===r.SHORT&&(St=r.RGBA16I),ot===r.INT&&(St=r.RGBA32I)),U===r.RGB&&ot===r.UNSIGNED_INT_5_9_9_9_REV&&(St=r.RGB9_E5),U===r.RGBA){const Jt=At?Xu:He.getTransfer(Mt);ot===r.FLOAT&&(St=r.RGBA32F),ot===r.HALF_FLOAT&&(St=r.RGBA16F),ot===r.UNSIGNED_BYTE&&(St=Jt===je?r.SRGB8_ALPHA8:r.RGBA8),ot===r.UNSIGNED_SHORT_4_4_4_4&&(St=r.RGBA4),ot===r.UNSIGNED_SHORT_5_5_5_1&&(St=r.RGB5_A1)}return(St===r.R16F||St===r.R32F||St===r.RG16F||St===r.RG32F||St===r.RGBA16F||St===r.RGBA32F)&&e.get("EXT_color_buffer_float"),St}function b(I,U){let ot;return I?U===null||U===hs||U===Nl?ot=r.DEPTH24_STENCIL8:U===Ia?ot=r.DEPTH32F_STENCIL8:U===Ll&&(ot=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===hs||U===Nl?ot=r.DEPTH_COMPONENT24:U===Ia?ot=r.DEPTH_COMPONENT32F:U===Ll&&(ot=r.DEPTH_COMPONENT16),ot}function z(I,U){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==bi&&I.minFilter!==Ge?Math.log2(Math.max(U.width,U.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?U.mipmaps.length:1}function H(I){const U=I.target;U.removeEventListener("dispose",H),V(U),U.isVideoTexture&&v.delete(U)}function R(I){const U=I.target;U.removeEventListener("dispose",R),w(U)}function V(I){const U=s.get(I);if(U.__webglInit===void 0)return;const ot=I.source,Mt=_.get(ot);if(Mt){const At=Mt[U.__cacheKey];At.usedTimes--,At.usedTimes===0&&N(I),Object.keys(Mt).length===0&&_.delete(ot)}s.remove(I)}function N(I){const U=s.get(I);r.deleteTexture(U.__webglTexture);const ot=I.source,Mt=_.get(ot);delete Mt[U.__cacheKey],d.memory.textures--}function w(I){const U=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(U.__webglFramebuffer[Mt]))for(let At=0;At<U.__webglFramebuffer[Mt].length;At++)r.deleteFramebuffer(U.__webglFramebuffer[Mt][At]);else r.deleteFramebuffer(U.__webglFramebuffer[Mt]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[Mt])}else{if(Array.isArray(U.__webglFramebuffer))for(let Mt=0;Mt<U.__webglFramebuffer.length;Mt++)r.deleteFramebuffer(U.__webglFramebuffer[Mt]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let Mt=0;Mt<U.__webglColorRenderbuffer.length;Mt++)U.__webglColorRenderbuffer[Mt]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[Mt]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}const ot=I.textures;for(let Mt=0,At=ot.length;Mt<At;Mt++){const St=s.get(ot[Mt]);St.__webglTexture&&(r.deleteTexture(St.__webglTexture),d.memory.textures--),s.remove(ot[Mt])}s.remove(I)}let q=0;function ct(){q=0}function W(){const I=q;return I>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),q+=1,I}function K(I){const U=[];return U.push(I.wrapS),U.push(I.wrapT),U.push(I.wrapR||0),U.push(I.magFilter),U.push(I.minFilter),U.push(I.anisotropy),U.push(I.internalFormat),U.push(I.format),U.push(I.type),U.push(I.generateMipmaps),U.push(I.premultiplyAlpha),U.push(I.flipY),U.push(I.unpackAlignment),U.push(I.colorSpace),U.join()}function X(I,U){const ot=s.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){const Mt=I.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(ot,I,U);return}}i.bindTexture(r.TEXTURE_2D,ot.__webglTexture,r.TEXTURE0+U)}function B(I,U){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){L(ot,I,U);return}i.bindTexture(r.TEXTURE_2D_ARRAY,ot.__webglTexture,r.TEXTURE0+U)}function F(I,U){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){L(ot,I,U);return}i.bindTexture(r.TEXTURE_3D,ot.__webglTexture,r.TEXTURE0+U)}function P(I,U){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){j(ot,I,U);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture,r.TEXTURE0+U)}const k={[b0]:r.REPEAT,[dn]:r.CLAMP_TO_EDGE,[A0]:r.MIRRORED_REPEAT},it={[bi]:r.NEAREST,[ZS]:r.NEAREST_MIPMAP_NEAREST,[du]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[Od]:r.LINEAR_MIPMAP_NEAREST,[fa]:r.LINEAR_MIPMAP_LINEAR},ht={[$S]:r.NEVER,[rM]:r.ALWAYS,[tM]:r.LESS,[J2]:r.LEQUAL,[eM]:r.EQUAL,[aM]:r.GEQUAL,[nM]:r.GREATER,[iM]:r.NOTEQUAL};function Et(I,U){if(U.type===Ia&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Ge||U.magFilter===Od||U.magFilter===du||U.magFilter===fa||U.minFilter===Ge||U.minFilter===Od||U.minFilter===du||U.minFilter===fa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,k[U.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,k[U.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,k[U.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,it[U.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,it[U.minFilter]),U.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ht[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===bi||U.minFilter!==du&&U.minFilter!==fa||U.type===Ia&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||s.get(U).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,l.getMaxAnisotropy())),s.get(U).__currentAnisotropy=U.anisotropy}}}function Zt(I,U){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,U.addEventListener("dispose",H));const Mt=U.source;let At=_.get(Mt);At===void 0&&(At={},_.set(Mt,At));const St=K(U);if(St!==I.__cacheKey){At[St]===void 0&&(At[St]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,ot=!0),At[St].usedTimes++;const Jt=At[I.__cacheKey];Jt!==void 0&&(At[I.__cacheKey].usedTimes--,Jt.usedTimes===0&&N(U)),I.__cacheKey=St,I.__webglTexture=At[St].texture}return ot}function L(I,U,ot){let Mt=r.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(Mt=r.TEXTURE_2D_ARRAY),U.isData3DTexture&&(Mt=r.TEXTURE_3D);const At=Zt(I,U),St=U.source;i.bindTexture(Mt,I.__webglTexture,r.TEXTURE0+ot);const Jt=s.get(St);if(St.version!==Jt.__version||At===!0){i.activeTexture(r.TEXTURE0+ot);const It=He.getPrimaries(He.workingColorSpace),Vt=U.colorSpace===ji?null:He.getPrimaries(U.colorSpace),be=U.colorSpace===ji||It===Vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Rt=T(U.image,!1,l.maxTextureSize);Rt=we(U,Rt);const jt=u.convert(U.format,U.colorSpace),re=u.convert(U.type);let oe=C(U.internalFormat,jt,re,U.colorSpace,U.isVideoTexture);Et(Mt,U);let Wt;const Ee=U.mipmaps,me=U.isVideoTexture!==!0,Ye=Jt.__version===void 0||At===!0,Q=St.dataReady,Gt=z(U,Rt);if(U.isDepthTexture)oe=b(U.format===Pl,U.type),Ye&&(me?i.texStorage2D(r.TEXTURE_2D,1,oe,Rt.width,Rt.height):i.texImage2D(r.TEXTURE_2D,0,oe,Rt.width,Rt.height,0,jt,re,null));else if(U.isDataTexture)if(Ee.length>0){me&&Ye&&i.texStorage2D(r.TEXTURE_2D,Gt,oe,Ee[0].width,Ee[0].height);for(let gt=0,Tt=Ee.length;gt<Tt;gt++)Wt=Ee[gt],me?Q&&i.texSubImage2D(r.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,re,Wt.data):i.texImage2D(r.TEXTURE_2D,gt,oe,Wt.width,Wt.height,0,jt,re,Wt.data);U.generateMipmaps=!1}else me?(Ye&&i.texStorage2D(r.TEXTURE_2D,Gt,oe,Rt.width,Rt.height),Q&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Rt.width,Rt.height,jt,re,Rt.data)):i.texImage2D(r.TEXTURE_2D,0,oe,Rt.width,Rt.height,0,jt,re,Rt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){me&&Ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,oe,Ee[0].width,Ee[0].height,Rt.depth);for(let gt=0,Tt=Ee.length;gt<Tt;gt++)if(Wt=Ee[gt],U.format!==Ki)if(jt!==null)if(me){if(Q)if(U.layerUpdates.size>0){const Ht=r2(Wt.width,Wt.height,U.format,U.type);for(const kt of U.layerUpdates){const pe=Wt.data.subarray(kt*Ht/Wt.data.BYTES_PER_ELEMENT,(kt+1)*Ht/Wt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,gt,0,0,kt,Wt.width,Wt.height,1,jt,pe)}U.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,gt,0,0,0,Wt.width,Wt.height,Rt.depth,jt,Wt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,gt,oe,Wt.width,Wt.height,Rt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Q&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,gt,0,0,0,Wt.width,Wt.height,Rt.depth,jt,re,Wt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,gt,oe,Wt.width,Wt.height,Rt.depth,0,jt,re,Wt.data)}else{me&&Ye&&i.texStorage2D(r.TEXTURE_2D,Gt,oe,Ee[0].width,Ee[0].height);for(let gt=0,Tt=Ee.length;gt<Tt;gt++)Wt=Ee[gt],U.format!==Ki?jt!==null?me?Q&&i.compressedTexSubImage2D(r.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,Wt.data):i.compressedTexImage2D(r.TEXTURE_2D,gt,oe,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Q&&i.texSubImage2D(r.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,re,Wt.data):i.texImage2D(r.TEXTURE_2D,gt,oe,Wt.width,Wt.height,0,jt,re,Wt.data)}else if(U.isDataArrayTexture)if(me){if(Ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,oe,Rt.width,Rt.height,Rt.depth),Q)if(U.layerUpdates.size>0){const gt=r2(Rt.width,Rt.height,U.format,U.type);for(const Tt of U.layerUpdates){const Ht=Rt.data.subarray(Tt*gt/Rt.data.BYTES_PER_ELEMENT,(Tt+1)*gt/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Tt,Rt.width,Rt.height,1,jt,re,Ht)}U.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,jt,re,Rt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,oe,Rt.width,Rt.height,Rt.depth,0,jt,re,Rt.data);else if(U.isData3DTexture)me?(Ye&&i.texStorage3D(r.TEXTURE_3D,Gt,oe,Rt.width,Rt.height,Rt.depth),Q&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,jt,re,Rt.data)):i.texImage3D(r.TEXTURE_3D,0,oe,Rt.width,Rt.height,Rt.depth,0,jt,re,Rt.data);else if(U.isFramebufferTexture){if(Ye)if(me)i.texStorage2D(r.TEXTURE_2D,Gt,oe,Rt.width,Rt.height);else{let gt=Rt.width,Tt=Rt.height;for(let Ht=0;Ht<Gt;Ht++)i.texImage2D(r.TEXTURE_2D,Ht,oe,gt,Tt,0,jt,re,null),gt>>=1,Tt>>=1}}else if(Ee.length>0){if(me&&Ye){const gt=Kt(Ee[0]);i.texStorage2D(r.TEXTURE_2D,Gt,oe,gt.width,gt.height)}for(let gt=0,Tt=Ee.length;gt<Tt;gt++)Wt=Ee[gt],me?Q&&i.texSubImage2D(r.TEXTURE_2D,gt,0,0,jt,re,Wt):i.texImage2D(r.TEXTURE_2D,gt,oe,jt,re,Wt);U.generateMipmaps=!1}else if(me){if(Ye){const gt=Kt(Rt);i.texStorage2D(r.TEXTURE_2D,Gt,oe,gt.width,gt.height)}Q&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,jt,re,Rt)}else i.texImage2D(r.TEXTURE_2D,0,oe,jt,re,Rt);M(U)&&S(Mt),Jt.__version=St.version,U.onUpdate&&U.onUpdate(U)}I.__version=U.version}function j(I,U,ot){if(U.image.length!==6)return;const Mt=Zt(I,U),At=U.source;i.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+ot);const St=s.get(At);if(At.version!==St.__version||Mt===!0){i.activeTexture(r.TEXTURE0+ot);const Jt=He.getPrimaries(He.workingColorSpace),It=U.colorSpace===ji?null:He.getPrimaries(U.colorSpace),Vt=U.colorSpace===ji||Jt===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const be=U.isCompressedTexture||U.image[0].isCompressedTexture,Rt=U.image[0]&&U.image[0].isDataTexture,jt=[];for(let Tt=0;Tt<6;Tt++)!be&&!Rt?jt[Tt]=T(U.image[Tt],!0,l.maxCubemapSize):jt[Tt]=Rt?U.image[Tt].image:U.image[Tt],jt[Tt]=we(U,jt[Tt]);const re=jt[0],oe=u.convert(U.format,U.colorSpace),Wt=u.convert(U.type),Ee=C(U.internalFormat,oe,Wt,U.colorSpace),me=U.isVideoTexture!==!0,Ye=St.__version===void 0||Mt===!0,Q=At.dataReady;let Gt=z(U,re);Et(r.TEXTURE_CUBE_MAP,U);let gt;if(be){me&&Ye&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Gt,Ee,re.width,re.height);for(let Tt=0;Tt<6;Tt++){gt=jt[Tt].mipmaps;for(let Ht=0;Ht<gt.length;Ht++){const kt=gt[Ht];U.format!==Ki?oe!==null?me?Q&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,kt.width,kt.height,oe,kt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,Ee,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,kt.width,kt.height,oe,Wt,kt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,Ee,kt.width,kt.height,0,oe,Wt,kt.data)}}}else{if(gt=U.mipmaps,me&&Ye){gt.length>0&&Gt++;const Tt=Kt(jt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Gt,Ee,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){me?Q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,jt[Tt].width,jt[Tt].height,oe,Wt,jt[Tt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ee,jt[Tt].width,jt[Tt].height,0,oe,Wt,jt[Tt].data);for(let Ht=0;Ht<gt.length;Ht++){const pe=gt[Ht].image[Tt].image;me?Q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,pe.width,pe.height,oe,Wt,pe.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,Ee,pe.width,pe.height,0,oe,Wt,pe.data)}}else{me?Q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,oe,Wt,jt[Tt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ee,oe,Wt,jt[Tt]);for(let Ht=0;Ht<gt.length;Ht++){const kt=gt[Ht];me?Q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,oe,Wt,kt.image[Tt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,Ee,oe,Wt,kt.image[Tt])}}}M(U)&&S(r.TEXTURE_CUBE_MAP),St.__version=At.version,U.onUpdate&&U.onUpdate(U)}I.__version=U.version}function yt(I,U,ot,Mt,At,St){const Jt=u.convert(ot.format,ot.colorSpace),It=u.convert(ot.type),Vt=C(ot.internalFormat,Jt,It,ot.colorSpace),be=s.get(U),Rt=s.get(ot);if(Rt.__renderTarget=U,!be.__hasExternalTextures){const jt=Math.max(1,U.width>>St),re=Math.max(1,U.height>>St);At===r.TEXTURE_3D||At===r.TEXTURE_2D_ARRAY?i.texImage3D(At,St,Vt,jt,re,U.depth,0,Jt,It,null):i.texImage2D(At,St,Vt,jt,re,0,Jt,It,null)}i.bindFramebuffer(r.FRAMEBUFFER,I),ne(U)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,At,Rt.__webglTexture,0,de(U)):(At===r.TEXTURE_2D||At>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Mt,At,Rt.__webglTexture,St),i.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(I,U,ot){if(r.bindRenderbuffer(r.RENDERBUFFER,I),U.depthBuffer){const Mt=U.depthTexture,At=Mt&&Mt.isDepthTexture?Mt.type:null,St=b(U.stencilBuffer,At),Jt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,It=de(U);ne(U)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,It,St,U.width,U.height):ot?r.renderbufferStorageMultisample(r.RENDERBUFFER,It,St,U.width,U.height):r.renderbufferStorage(r.RENDERBUFFER,St,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Jt,r.RENDERBUFFER,I)}else{const Mt=U.textures;for(let At=0;At<Mt.length;At++){const St=Mt[At],Jt=u.convert(St.format,St.colorSpace),It=u.convert(St.type),Vt=C(St.internalFormat,Jt,It,St.colorSpace),be=de(U);ot&&ne(U)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,be,Vt,U.width,U.height):ne(U)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,be,Vt,U.width,U.height):r.renderbufferStorage(r.RENDERBUFFER,Vt,U.width,U.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(I,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,I),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Mt=s.get(U.depthTexture);Mt.__renderTarget=U,(!Mt.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),X(U.depthTexture,0);const At=Mt.__webglTexture,St=de(U);if(U.depthTexture.format===Ol)ne(U)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,At,0,St):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,At,0);else if(U.depthTexture.format===Pl)ne(U)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,At,0,St):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function Yt(I){const U=s.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==I.depthTexture){const Mt=I.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),Mt){const At=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,Mt.removeEventListener("dispose",At)};Mt.addEventListener("dispose",At),U.__depthDisposeCallback=At}U.__boundDepthTexture=Mt}if(I.depthTexture&&!U.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");wt(U.__webglFramebuffer,I)}else if(ot){U.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(i.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer[Mt]),U.__webglDepthbuffer[Mt]===void 0)U.__webglDepthbuffer[Mt]=r.createRenderbuffer(),mt(U.__webglDepthbuffer[Mt],I,!1);else{const At=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=U.__webglDepthbuffer[Mt];r.bindRenderbuffer(r.RENDERBUFFER,St),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,St)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=r.createRenderbuffer(),mt(U.__webglDepthbuffer,I,!1);else{const Mt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=U.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,At),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,At)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function zt(I,U,ot){const Mt=s.get(I);U!==void 0&&yt(Mt.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ot!==void 0&&Yt(I)}function Lt(I){const U=I.texture,ot=s.get(I),Mt=s.get(U);I.addEventListener("dispose",R);const At=I.textures,St=I.isWebGLCubeRenderTarget===!0,Jt=At.length>1;if(Jt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture()),Mt.__version=U.version,d.memory.textures++),St){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(U.mipmaps&&U.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let Vt=0;Vt<U.mipmaps.length;Vt++)ot.__webglFramebuffer[It][Vt]=r.createFramebuffer()}else ot.__webglFramebuffer[It]=r.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<U.mipmaps.length;It++)ot.__webglFramebuffer[It]=r.createFramebuffer()}else ot.__webglFramebuffer=r.createFramebuffer();if(Jt)for(let It=0,Vt=At.length;It<Vt;It++){const be=s.get(At[It]);be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture(),d.memory.textures++)}if(I.samples>0&&ne(I)===!1){ot.__webglMultisampledFramebuffer=r.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<At.length;It++){const Vt=At[It];ot.__webglColorRenderbuffer[It]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);const be=u.convert(Vt.format,Vt.colorSpace),Rt=u.convert(Vt.type),jt=C(Vt.internalFormat,be,Rt,Vt.colorSpace,I.isXRRenderTarget===!0),re=de(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,jt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=r.createRenderbuffer(),mt(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(St){i.bindTexture(r.TEXTURE_CUBE_MAP,Mt.__webglTexture),Et(r.TEXTURE_CUBE_MAP,U);for(let It=0;It<6;It++)if(U.mipmaps&&U.mipmaps.length>0)for(let Vt=0;Vt<U.mipmaps.length;Vt++)yt(ot.__webglFramebuffer[It][Vt],I,U,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+It,Vt);else yt(ot.__webglFramebuffer[It],I,U,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);M(U)&&S(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Jt){for(let It=0,Vt=At.length;It<Vt;It++){const be=At[It],Rt=s.get(be);i.bindTexture(r.TEXTURE_2D,Rt.__webglTexture),Et(r.TEXTURE_2D,be),yt(ot.__webglFramebuffer,I,be,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,0),M(be)&&S(r.TEXTURE_2D)}i.unbindTexture()}else{let It=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(It,Mt.__webglTexture),Et(It,U),U.mipmaps&&U.mipmaps.length>0)for(let Vt=0;Vt<U.mipmaps.length;Vt++)yt(ot.__webglFramebuffer[Vt],I,U,r.COLOR_ATTACHMENT0,It,Vt);else yt(ot.__webglFramebuffer,I,U,r.COLOR_ATTACHMENT0,It,0);M(U)&&S(It),i.unbindTexture()}I.depthBuffer&&Yt(I)}function qt(I){const U=I.textures;for(let ot=0,Mt=U.length;ot<Mt;ot++){const At=U[ot];if(M(At)){const St=D(I),Jt=s.get(At).__webglTexture;i.bindTexture(St,Jt),S(St),i.unbindTexture()}}}const he=[],Z=[];function Rn(I){if(I.samples>0){if(ne(I)===!1){const U=I.textures,ot=I.width,Mt=I.height;let At=r.COLOR_BUFFER_BIT;const St=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Jt=s.get(I),It=U.length>1;if(It)for(let Vt=0;Vt<U.length;Vt++)i.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Vt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Vt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Vt=0;Vt<U.length;Vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(At|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(At|=r.STENCIL_BUFFER_BIT)),It){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);const be=s.get(U[Vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,ot,Mt,0,0,ot,Mt,At,r.NEAREST),m===!0&&(he.length=0,Z.length=0,he.push(r.COLOR_ATTACHMENT0+Vt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(St),Z.push(St),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),It)for(let Vt=0;Vt<U.length;Vt++){i.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Vt,r.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);const be=s.get(U[Vt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Vt,r.TEXTURE_2D,be,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&m){const U=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[U])}}}function de(I){return Math.min(l.maxSamples,I.samples)}function ne(I){const U=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ot(I){const U=d.render.frame;v.get(I)!==U&&(v.set(I,U),I.update())}function we(I,U){const ot=I.colorSpace,Mt=I.format,At=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==bo&&ot!==ji&&(He.getTransfer(ot)===je?(Mt!==Ki||At!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),U}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=W,this.resetTextureUnits=ct,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=P,this.rebindTextures=zt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ne}function IA(r,e){function i(s,l=ji){let u;const d=He.getTransfer(l);if(s===Ga)return r.UNSIGNED_BYTE;if(s===ip)return r.UNSIGNED_SHORT_4_4_4_4;if(s===ap)return r.UNSIGNED_SHORT_5_5_5_1;if(s===q2)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===G2)return r.BYTE;if(s===k2)return r.SHORT;if(s===Ll)return r.UNSIGNED_SHORT;if(s===np)return r.INT;if(s===hs)return r.UNSIGNED_INT;if(s===Ia)return r.FLOAT;if(s===Il)return r.HALF_FLOAT;if(s===X2)return r.ALPHA;if(s===W2)return r.RGB;if(s===Ki)return r.RGBA;if(s===Y2)return r.LUMINANCE;if(s===Z2)return r.LUMINANCE_ALPHA;if(s===Ol)return r.DEPTH_COMPONENT;if(s===Pl)return r.DEPTH_STENCIL;if(s===j2)return r.RED;if(s===rp)return r.RED_INTEGER;if(s===Q2)return r.RG;if(s===sp)return r.RG_INTEGER;if(s===op)return r.RGBA_INTEGER;if(s===Fu||s===Iu||s===Hu||s===Vu)if(d===je)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Fu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Iu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Fu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Iu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===C0||s===R0||s===w0||s===D0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===C0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===R0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===w0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===D0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===U0||s===L0||s===N0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===U0||s===L0)return d===je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===N0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===O0||s===P0||s===z0||s===B0||s===F0||s===I0||s===H0||s===V0||s===G0||s===k0||s===q0||s===X0||s===W0||s===Y0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===O0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===P0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===z0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===B0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===F0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===I0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===H0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===V0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===G0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===k0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===q0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===X0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===W0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Y0)return d===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Gu||s===Z0||s===j0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Gu)return d===je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Z0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===j0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===K2||s===Q0||s===K0||s===J0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Gu)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Q0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===K0)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===J0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Nl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const HA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class GA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Gn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new qa({vertexShader:HA,fragmentShader:VA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ha(new kl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kA extends Co{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",m=1,g=null,v=null,p=null,_=null,y=null,E=null;const T=new GA,M=i.getContextAttributes();let S=null,D=null;const C=[],b=[],z=new Se;let H=null;const R=new Zi;R.viewport=new mn;const V=new Zi;V.viewport=new mn;const N=[R,V],w=new cE;let q=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let j=C[L];return j===void 0&&(j=new t0,C[L]=j),j.getTargetRaySpace()},this.getControllerGrip=function(L){let j=C[L];return j===void 0&&(j=new t0,C[L]=j),j.getGripSpace()},this.getHand=function(L){let j=C[L];return j===void 0&&(j=new t0,C[L]=j),j.getHandSpace()};function W(L){const j=b.indexOf(L.inputSource);if(j===-1)return;const yt=C[j];yt!==void 0&&(yt.update(L.inputSource,L.frame,g||d),yt.dispatchEvent({type:L.type,data:L.inputSource}))}function K(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",K),l.removeEventListener("inputsourceschange",X);for(let L=0;L<C.length;L++){const j=b[L];j!==null&&(b[L]=null,C[L].disconnect(j))}q=null,ct=null,T.reset(),e.setRenderTarget(S),y=null,_=null,p=null,l=null,D=null,Zt.stop(),s.isPresenting=!1,e.setPixelRatio(H),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(L){g=L},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(S=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",K),l.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(z),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,mt=null,wt=null;M.depth&&(wt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,yt=M.stencil?Pl:Ol,mt=M.stencil?Nl:hs);const Yt={colorFormat:i.RGBA8,depthFormat:wt,scaleFactor:u};p=new XRWebGLBinding(l,i),_=p.createProjectionLayer(Yt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new ds(_.textureWidth,_.textureHeight,{format:Ki,type:Ga,depthTexture:new f_(_.textureWidth,_.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,yt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new ds(y.framebufferWidth,y.framebufferHeight,{format:Ki,type:Ga,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),Zt.setContext(l),Zt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function X(L){for(let j=0;j<L.removed.length;j++){const yt=L.removed[j],mt=b.indexOf(yt);mt>=0&&(b[mt]=null,C[mt].disconnect(yt))}for(let j=0;j<L.added.length;j++){const yt=L.added[j];let mt=b.indexOf(yt);if(mt===-1){for(let Yt=0;Yt<C.length;Yt++)if(Yt>=b.length){b.push(yt),mt=Yt;break}else if(b[Yt]===null){b[Yt]=yt,mt=Yt;break}if(mt===-1)break}const wt=C[mt];wt&&wt.connect(yt)}}const B=new ut,F=new ut;function P(L,j,yt){B.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(yt.matrixWorld);const mt=B.distanceTo(F),wt=j.projectionMatrix.elements,Yt=yt.projectionMatrix.elements,zt=wt[14]/(wt[10]-1),Lt=wt[14]/(wt[10]+1),qt=(wt[9]+1)/wt[5],he=(wt[9]-1)/wt[5],Z=(wt[8]-1)/wt[0],Rn=(Yt[8]+1)/Yt[0],de=zt*Z,ne=zt*Rn,Ot=mt/(-Z+Rn),we=Ot*-Z;if(j.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(we),L.translateZ(Ot),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),wt[10]===-1)L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Kt=zt+Ot,I=Lt+Ot,U=de-we,ot=ne+(mt-we),Mt=qt*Lt/I*Kt,At=he*Lt/I*Kt;L.projectionMatrix.makePerspective(U,ot,Mt,At,Kt,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function k(L,j){j===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(j.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let j=L.near,yt=L.far;T.texture!==null&&(T.depthNear>0&&(j=T.depthNear),T.depthFar>0&&(yt=T.depthFar)),w.near=V.near=R.near=j,w.far=V.far=R.far=yt,(q!==w.near||ct!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),q=w.near,ct=w.far),R.layers.mask=L.layers.mask|2,V.layers.mask=L.layers.mask|4,w.layers.mask=R.layers.mask|V.layers.mask;const mt=L.parent,wt=w.cameras;k(w,mt);for(let Yt=0;Yt<wt.length;Yt++)k(wt[Yt],mt);wt.length===2?P(w,R,V):w.projectionMatrix.copy(R.projectionMatrix),it(L,w,mt)};function it(L,j,yt){yt===null?L.matrix.copy(j.matrixWorld):(L.matrix.copy(yt.matrixWorld),L.matrix.invert(),L.matrix.multiply(j.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=zl*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(L){m=L,_!==null&&(_.fixedFoveation=L),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=L)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let ht=null;function Et(L,j){if(v=j.getViewerPose(g||d),E=j,v!==null){const yt=v.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let mt=!1;yt.length!==w.cameras.length&&(w.cameras.length=0,mt=!0);for(let zt=0;zt<yt.length;zt++){const Lt=yt[zt];let qt=null;if(y!==null)qt=y.getViewport(Lt);else{const Z=p.getViewSubImage(_,Lt);qt=Z.viewport,zt===0&&(e.setRenderTargetTextures(D,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(D))}let he=N[zt];he===void 0&&(he=new Zi,he.layers.enable(zt),he.viewport=new mn,N[zt]=he),he.matrix.fromArray(Lt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Lt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(qt.x,qt.y,qt.width,qt.height),zt===0&&(w.matrix.copy(he.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),mt===!0&&w.cameras.push(he)}const wt=l.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const zt=p.getDepthInformation(yt[0]);zt&&zt.isValid&&zt.texture&&T.init(e,zt,l.renderState)}}for(let yt=0;yt<C.length;yt++){const mt=b[yt],wt=C[yt];mt!==null&&wt!==void 0&&wt.update(mt,j,g||d)}ht&&ht(L,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),E=null}const Zt=new d_;Zt.setAnimationLoop(Et),this.setAnimationLoop=function(L){ht=L},this.dispose=function(){}}}const ss=new ka,qA=new Sn;function XA(r,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,s_(r)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,D,C,b){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(M,S):S.isMeshToonMaterial?(u(M,S),p(M,S)):S.isMeshPhongMaterial?(u(M,S),v(M,S)):S.isMeshStandardMaterial?(u(M,S),_(M,S),S.isMeshPhysicalMaterial&&y(M,S,b)):S.isMeshMatcapMaterial?(u(M,S),E(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),T(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?m(M,S,D,C):S.isSpriteMaterial?g(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===pi&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===pi&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const D=e.get(S),C=D.envMap,b=D.envMapRotation;C&&(M.envMap.value=C,ss.copy(b),ss.x*=-1,ss.y*=-1,ss.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),M.envMapRotation.value.setFromMatrix4(qA.makeRotationFromEuler(ss)),M.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,D,C){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*D,M.scale.value=C*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function v(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,D){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===pi&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function T(M,S){const D=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function WA(r,e,i,s){let l={},u={},d=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(D,C){const b=C.program;s.uniformBlockBinding(D,b)}function g(D,C){let b=l[D.id];b===void 0&&(E(D),b=v(D),l[D.id]=b,D.addEventListener("dispose",M));const z=C.program;s.updateUBOMapping(D,z);const H=e.render.frame;u[D.id]!==H&&(_(D),u[D.id]=H)}function v(D){const C=p();D.__bindingPointIndex=C;const b=r.createBuffer(),z=D.__size,H=D.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,z,H),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,C,b),b}function p(){for(let D=0;D<h;D++)if(d.indexOf(D)===-1)return d.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const C=l[D.id],b=D.uniforms,z=D.__cache;r.bindBuffer(r.UNIFORM_BUFFER,C);for(let H=0,R=b.length;H<R;H++){const V=Array.isArray(b[H])?b[H]:[b[H]];for(let N=0,w=V.length;N<w;N++){const q=V[N];if(y(q,H,N,z)===!0){const ct=q.__offset,W=Array.isArray(q.value)?q.value:[q.value];let K=0;for(let X=0;X<W.length;X++){const B=W[X],F=T(B);typeof B=="number"||typeof B=="boolean"?(q.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,ct+K,q.__data)):B.isMatrix3?(q.__data[0]=B.elements[0],q.__data[1]=B.elements[1],q.__data[2]=B.elements[2],q.__data[3]=0,q.__data[4]=B.elements[3],q.__data[5]=B.elements[4],q.__data[6]=B.elements[5],q.__data[7]=0,q.__data[8]=B.elements[6],q.__data[9]=B.elements[7],q.__data[10]=B.elements[8],q.__data[11]=0):(B.toArray(q.__data,K),K+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ct,q.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(D,C,b,z){const H=D.value,R=C+"_"+b;if(z[R]===void 0)return typeof H=="number"||typeof H=="boolean"?z[R]=H:z[R]=H.clone(),!0;{const V=z[R];if(typeof H=="number"||typeof H=="boolean"){if(V!==H)return z[R]=H,!0}else if(V.equals(H)===!1)return V.copy(H),!0}return!1}function E(D){const C=D.uniforms;let b=0;const z=16;for(let R=0,V=C.length;R<V;R++){const N=Array.isArray(C[R])?C[R]:[C[R]];for(let w=0,q=N.length;w<q;w++){const ct=N[w],W=Array.isArray(ct.value)?ct.value:[ct.value];for(let K=0,X=W.length;K<X;K++){const B=W[K],F=T(B),P=b%z,k=P%F.boundary,it=P+k;b+=k,it!==0&&z-it<F.storage&&(b+=z-it),ct.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=b,b+=F.storage}}}const H=b%z;return H>0&&(b+=z-H),D.__size=b,D.__cache={},this}function T(D){const C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),C}function M(D){const C=D.target;C.removeEventListener("dispose",M);const b=d.indexOf(C.__bindingPointIndex);d.splice(b,1),r.deleteBuffer(l[C.id]),delete l[C.id],delete u[C.id]}function S(){for(const D in l)r.deleteBuffer(l[D]);d=[],l={},u={}}return{bind:m,update:g,dispose:S}}class YA{constructor(e={}){const{canvas:i=MM(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,S=null;const D=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let z=!1;this._outputColorSpace=yn;let H=0,R=0,V=null,N=-1,w=null;const q=new mn,ct=new mn;let W=null;const K=new Ke(0);let X=0,B=i.width,F=i.height,P=1,k=null,it=null;const ht=new mn(0,0,B,F),Et=new mn(0,0,B,F);let Zt=!1;const L=new c_;let j=!1,yt=!1;const mt=new Sn,wt=new Sn,Yt=new ut,zt=new mn,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function he(){return V===null?P:1}let Z=s;function Rn(O,et){return i.getContext(O,et)}try{const O={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${ep}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",kt,!1),Z===null){const et="webgl2";if(Z=Rn(et,O),Z===null)throw Rn(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let de,ne,Ot,we,Kt,I,U,ot,Mt,At,St,Jt,It,Vt,be,Rt,jt,re,oe,Wt,Ee,me,Ye,Q;function Gt(){de=new i3(Z),de.init(),me=new IA(Z,de),ne=new Qb(Z,de,e,me),Ot=new BA(Z,de),ne.reverseDepthBuffer&&_&&Ot.buffers.depth.setReversed(!0),we=new s3(Z),Kt=new TA,I=new FA(Z,de,Ot,Kt,ne,me,we),U=new Jb(b),ot=new n3(b),Mt=new hE(Z),Ye=new Zb(Z,Mt),At=new a3(Z,Mt,we,Ye),St=new l3(Z,At,Mt,we),oe=new o3(Z,ne,I),Rt=new Kb(Kt),Jt=new EA(b,U,ot,de,ne,Ye,Rt),It=new XA(b,Kt),Vt=new AA,be=new LA(de),re=new Yb(b,U,ot,Ot,St,y,m),jt=new PA(b,St,ne),Q=new WA(Z,we,ne,Ot),Wt=new jb(Z,de,we),Ee=new r3(Z,de,we),we.programs=Jt.programs,b.capabilities=ne,b.extensions=de,b.properties=Kt,b.renderLists=Vt,b.shadowMap=jt,b.state=Ot,b.info=we}Gt();const gt=new kA(b,Z);this.xr=gt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const O=de.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=de.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(O){O!==void 0&&(P=O,this.setSize(B,F,!1))},this.getSize=function(O){return O.set(B,F)},this.setSize=function(O,et,ft=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=O,F=et,i.width=Math.floor(O*P),i.height=Math.floor(et*P),ft===!0&&(i.style.width=O+"px",i.style.height=et+"px"),this.setViewport(0,0,O,et)},this.getDrawingBufferSize=function(O){return O.set(B*P,F*P).floor()},this.setDrawingBufferSize=function(O,et,ft){B=O,F=et,P=ft,i.width=Math.floor(O*ft),i.height=Math.floor(et*ft),this.setViewport(0,0,O,et)},this.getCurrentViewport=function(O){return O.copy(q)},this.getViewport=function(O){return O.copy(ht)},this.setViewport=function(O,et,ft,dt){O.isVector4?ht.set(O.x,O.y,O.z,O.w):ht.set(O,et,ft,dt),Ot.viewport(q.copy(ht).multiplyScalar(P).round())},this.getScissor=function(O){return O.copy(Et)},this.setScissor=function(O,et,ft,dt){O.isVector4?Et.set(O.x,O.y,O.z,O.w):Et.set(O,et,ft,dt),Ot.scissor(ct.copy(Et).multiplyScalar(P).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(O){Ot.setScissorTest(Zt=O)},this.setOpaqueSort=function(O){k=O},this.setTransparentSort=function(O){it=O},this.getClearColor=function(O){return O.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(O=!0,et=!0,ft=!0){let dt=0;if(O){let nt=!1;if(V!==null){const Ct=V.texture.format;nt=Ct===op||Ct===sp||Ct===rp}if(nt){const Ct=V.texture.type,Ut=Ct===Ga||Ct===hs||Ct===Ll||Ct===Nl||Ct===ip||Ct===ap,Dt=re.getClearColor(),Bt=re.getClearAlpha(),ie=Dt.r,le=Dt.g,ee=Dt.b;Ut?(E[0]=ie,E[1]=le,E[2]=ee,E[3]=Bt,Z.clearBufferuiv(Z.COLOR,0,E)):(T[0]=ie,T[1]=le,T[2]=ee,T[3]=Bt,Z.clearBufferiv(Z.COLOR,0,T))}else dt|=Z.COLOR_BUFFER_BIT}et&&(dt|=Z.DEPTH_BUFFER_BIT),ft&&(dt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),re.dispose(),Vt.dispose(),be.dispose(),Kt.dispose(),U.dispose(),ot.dispose(),St.dispose(),Ye.dispose(),Q.dispose(),Jt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Kn),gt.removeEventListener("sessionend",ql),pa.stop()};function Tt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const O=we.autoReset,et=jt.enabled,ft=jt.autoUpdate,dt=jt.needsUpdate,nt=jt.type;Gt(),we.autoReset=O,jt.enabled=et,jt.autoUpdate=ft,jt.needsUpdate=dt,jt.type=nt}function kt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function pe(O){const et=O.target;et.removeEventListener("dispose",pe),ln(et)}function ln(O){Pn(O),Kt.remove(O)}function Pn(O){const et=Kt.get(O).programs;et!==void 0&&(et.forEach(function(ft){Jt.releaseProgram(ft)}),O.isShaderMaterial&&Jt.releaseShaderCache(O))}this.renderBufferDirect=function(O,et,ft,dt,nt,Ct){et===null&&(et=Lt);const Ut=nt.isMesh&&nt.matrixWorld.determinant()<0,Dt=Ju(O,et,ft,dt,nt);Ot.setMaterial(dt,Ut);let Bt=ft.index,ie=1;if(dt.wireframe===!0){if(Bt=At.getWireframeAttribute(ft),Bt===void 0)return;ie=2}const le=ft.drawRange,ee=ft.attributes.position;let Oe=le.start*ie,ze=(le.start+le.count)*ie;Ct!==null&&(Oe=Math.max(Oe,Ct.start*ie),ze=Math.min(ze,(Ct.start+Ct.count)*ie)),Bt!==null?(Oe=Math.max(Oe,0),ze=Math.min(ze,Bt.count)):ee!=null&&(Oe=Math.max(Oe,0),ze=Math.min(ze,ee.count));const en=ze-Oe;if(en<0||en===1/0)return;Ye.setup(nt,dt,Dt,ft,Bt);let Je,Ae=Wt;if(Bt!==null&&(Je=Mt.get(Bt),Ae=Ee,Ae.setIndex(Je)),nt.isMesh)dt.wireframe===!0?(Ot.setLineWidth(dt.wireframeLinewidth*he()),Ae.setMode(Z.LINES)):Ae.setMode(Z.TRIANGLES);else if(nt.isLine){let $t=dt.linewidth;$t===void 0&&($t=1),Ot.setLineWidth($t*he()),nt.isLineSegments?Ae.setMode(Z.LINES):nt.isLineLoop?Ae.setMode(Z.LINE_LOOP):Ae.setMode(Z.LINE_STRIP)}else nt.isPoints?Ae.setMode(Z.POINTS):nt.isSprite&&Ae.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)ku("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Ae.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const $t=nt._multiDrawStarts,cn=nt._multiDrawCounts,De=nt._multiDrawCount,Bn=Bt?Mt.get(Bt).bytesPerElement:1,on=Kt.get(dt).currentProgram.getUniforms();for(let Jn=0;Jn<De;Jn++)on.setValue(Z,"_gl_DrawID",Jn),Ae.render($t[Jn]/Bn,cn[Jn])}else if(nt.isInstancedMesh)Ae.renderInstances(Oe,en,nt.count);else if(ft.isInstancedBufferGeometry){const $t=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,cn=Math.min(ft.instanceCount,$t);Ae.renderInstances(Oe,en,cn)}else Ae.render(Oe,en)};function Ne(O,et,ft){O.transparent===!0&&O.side===Fa&&O.forceSinglePass===!1?(O.side=pi,O.needsUpdate=!0,ga(O,et,ft),O.side=Dr,O.needsUpdate=!0,ga(O,et,ft),O.side=Fa):ga(O,et,ft)}this.compile=function(O,et,ft=null){ft===null&&(ft=O),S=be.get(ft),S.init(et),C.push(S),ft.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),O!==ft&&O.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights();const dt=new Set;return O.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Ct=nt.material;if(Ct)if(Array.isArray(Ct))for(let Ut=0;Ut<Ct.length;Ut++){const Dt=Ct[Ut];Ne(Dt,ft,nt),dt.add(Dt)}else Ne(Ct,ft,nt),dt.add(Ct)}),S=C.pop(),dt},this.compileAsync=function(O,et,ft=null){const dt=this.compile(O,et,ft);return new Promise(nt=>{function Ct(){if(dt.forEach(function(Ut){Kt.get(Ut).currentProgram.isReady()&&dt.delete(Ut)}),dt.size===0){nt(O);return}setTimeout(Ct,10)}de.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let sn=null;function zn(O){sn&&sn(O)}function Kn(){pa.stop()}function ql(){pa.start()}const pa=new d_;pa.setAnimationLoop(zn),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(O){sn=O,gt.setAnimationLoop(O),O===null?pa.stop():pa.start()},gt.addEventListener("sessionstart",Kn),gt.addEventListener("sessionend",ql),this.render=function(O,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(et),et=gt.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,et,V),S=be.get(O,C.length),S.init(et),C.push(S),wt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),L.setFromProjectionMatrix(wt),yt=this.localClippingEnabled,j=Rt.init(this.clippingPlanes,yt),M=Vt.get(O,D.length),M.init(),D.push(M),gt.enabled===!0&&gt.isPresenting===!0){const Ct=b.xr.getDepthSensingMesh();Ct!==null&&Do(Ct,et,-1/0,b.sortObjects)}Do(O,et,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(k,it),qt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,qt&&re.addToRenderList(M,O),this.info.render.frame++,j===!0&&Rt.beginShadows();const ft=S.state.shadowsArray;jt.render(ft,O,et),j===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=M.opaque,nt=M.transmissive;if(S.setupLights(),et.isArrayCamera){const Ct=et.cameras;if(nt.length>0)for(let Ut=0,Dt=Ct.length;Ut<Dt;Ut++){const Bt=Ct[Ut];Lr(dt,nt,O,Bt)}qt&&re.render(O);for(let Ut=0,Dt=Ct.length;Ut<Dt;Ut++){const Bt=Ct[Ut];Ur(M,O,Bt,Bt.viewport)}}else nt.length>0&&Lr(dt,nt,O,et),qt&&re.render(O),Ur(M,O,et);V!==null&&R===0&&(I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V)),O.isScene===!0&&O.onAfterRender(b,O,et),Ye.resetDefaultState(),N=-1,w=null,C.pop(),C.length>0?(S=C[C.length-1],j===!0&&Rt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,D.pop(),D.length>0?M=D[D.length-1]:M=null};function Do(O,et,ft,dt){if(O.visible===!1)return;if(O.layers.test(et.layers)){if(O.isGroup)ft=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(et);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||L.intersectsSprite(O)){dt&&zt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(wt);const Ut=St.update(O),Dt=O.material;Dt.visible&&M.push(O,Ut,Dt,ft,zt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||L.intersectsObject(O))){const Ut=St.update(O),Dt=O.material;if(dt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),zt.copy(O.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),zt.copy(Ut.boundingSphere.center)),zt.applyMatrix4(O.matrixWorld).applyMatrix4(wt)),Array.isArray(Dt)){const Bt=Ut.groups;for(let ie=0,le=Bt.length;ie<le;ie++){const ee=Bt[ie],Oe=Dt[ee.materialIndex];Oe&&Oe.visible&&M.push(O,Ut,Oe,ft,zt.z,ee)}}else Dt.visible&&M.push(O,Ut,Dt,ft,zt.z,null)}}const Ct=O.children;for(let Ut=0,Dt=Ct.length;Ut<Dt;Ut++)Do(Ct[Ut],et,ft,dt)}function Ur(O,et,ft,dt){const nt=O.opaque,Ct=O.transmissive,Ut=O.transparent;S.setupLightsView(ft),j===!0&&Rt.setGlobalState(b.clippingPlanes,ft),dt&&Ot.viewport(q.copy(dt)),nt.length>0&&ma(nt,et,ft),Ct.length>0&&ma(Ct,et,ft),Ut.length>0&&ma(Ut,et,ft),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Lr(O,et,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[dt.id]===void 0&&(S.state.transmissionRenderTarget[dt.id]=new ds(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Il:Ga,minFilter:fa,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));const Ct=S.state.transmissionRenderTarget[dt.id],Ut=dt.viewport||q;Ct.setSize(Ut.z*b.transmissionResolutionScale,Ut.w*b.transmissionResolutionScale);const Dt=b.getRenderTarget();b.setRenderTarget(Ct),b.getClearColor(K),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),qt&&re.render(ft);const Bt=b.toneMapping;b.toneMapping=wr;const ie=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),S.setupLightsView(dt),j===!0&&Rt.setGlobalState(b.clippingPlanes,dt),ma(O,ft,dt),I.updateMultisampleRenderTarget(Ct),I.updateRenderTargetMipmap(Ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,Oe=et.length;ee<Oe;ee++){const ze=et[ee],en=ze.object,Je=ze.geometry,Ae=ze.material,$t=ze.group;if(Ae.side===Fa&&en.layers.test(dt.layers)){const cn=Ae.side;Ae.side=pi,Ae.needsUpdate=!0,Ji(en,ft,dt,Je,Ae,$t),Ae.side=cn,Ae.needsUpdate=!0,le=!0}}le===!0&&(I.updateMultisampleRenderTarget(Ct),I.updateRenderTargetMipmap(Ct))}b.setRenderTarget(Dt),b.setClearColor(K,X),ie!==void 0&&(dt.viewport=ie),b.toneMapping=Bt}function ma(O,et,ft){const dt=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,Ct=O.length;nt<Ct;nt++){const Ut=O[nt],Dt=Ut.object,Bt=Ut.geometry,ie=Ut.group;let le=Ut.material;le.allowOverride===!0&&dt!==null&&(le=dt),Dt.layers.test(ft.layers)&&Ji(Dt,et,ft,Bt,le,ie)}}function Ji(O,et,ft,dt,nt,Ct){O.onBeforeRender(b,et,ft,dt,nt,Ct),O.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),nt.onBeforeRender(b,et,ft,dt,O,Ct),nt.transparent===!0&&nt.side===Fa&&nt.forceSinglePass===!1?(nt.side=pi,nt.needsUpdate=!0,b.renderBufferDirect(ft,et,dt,nt,O,Ct),nt.side=Dr,nt.needsUpdate=!0,b.renderBufferDirect(ft,et,dt,nt,O,Ct),nt.side=Fa):b.renderBufferDirect(ft,et,dt,nt,O,Ct),O.onAfterRender(b,et,ft,dt,nt,Ct)}function ga(O,et,ft){et.isScene!==!0&&(et=Lt);const dt=Kt.get(O),nt=S.state.lights,Ct=S.state.shadowsArray,Ut=nt.state.version,Dt=Jt.getParameters(O,nt.state,Ct,et,ft),Bt=Jt.getProgramCacheKey(Dt);let ie=dt.programs;dt.environment=O.isMeshStandardMaterial?et.environment:null,dt.fog=et.fog,dt.envMap=(O.isMeshStandardMaterial?ot:U).get(O.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&O.envMap===null?et.environmentRotation:O.envMapRotation,ie===void 0&&(O.addEventListener("dispose",pe),ie=new Map,dt.programs=ie);let le=ie.get(Bt);if(le!==void 0){if(dt.currentProgram===le&&dt.lightsStateVersion===Ut)return Uo(O,Dt),le}else Dt.uniforms=Jt.getUniforms(O),O.onBeforeCompile(Dt,b),le=Jt.acquireProgram(Dt,Bt),ie.set(Bt,le),dt.uniforms=Dt.uniforms;const ee=dt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ee.clippingPlanes=Rt.uniform),Uo(O,Dt),dt.needsLights=Lo(O),dt.lightsStateVersion=Ut,dt.needsLights&&(ee.ambientLightColor.value=nt.state.ambient,ee.lightProbe.value=nt.state.probe,ee.directionalLights.value=nt.state.directional,ee.directionalLightShadows.value=nt.state.directionalShadow,ee.spotLights.value=nt.state.spot,ee.spotLightShadows.value=nt.state.spotShadow,ee.rectAreaLights.value=nt.state.rectArea,ee.ltc_1.value=nt.state.rectAreaLTC1,ee.ltc_2.value=nt.state.rectAreaLTC2,ee.pointLights.value=nt.state.point,ee.pointLightShadows.value=nt.state.pointShadow,ee.hemisphereLights.value=nt.state.hemi,ee.directionalShadowMap.value=nt.state.directionalShadowMap,ee.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,ee.spotShadowMap.value=nt.state.spotShadowMap,ee.spotLightMatrix.value=nt.state.spotLightMatrix,ee.spotLightMap.value=nt.state.spotLightMap,ee.pointShadowMap.value=nt.state.pointShadowMap,ee.pointShadowMatrix.value=nt.state.pointShadowMatrix),dt.currentProgram=le,dt.uniformsList=null,le}function Xa(O){if(O.uniformsList===null){const et=O.currentProgram.getUniforms();O.uniformsList=qu.seqWithValue(et.seq,O.uniforms)}return O.uniformsList}function Uo(O,et){const ft=Kt.get(O);ft.outputColorSpace=et.outputColorSpace,ft.batching=et.batching,ft.batchingColor=et.batchingColor,ft.instancing=et.instancing,ft.instancingColor=et.instancingColor,ft.instancingMorph=et.instancingMorph,ft.skinning=et.skinning,ft.morphTargets=et.morphTargets,ft.morphNormals=et.morphNormals,ft.morphColors=et.morphColors,ft.morphTargetsCount=et.morphTargetsCount,ft.numClippingPlanes=et.numClippingPlanes,ft.numIntersection=et.numClipIntersection,ft.vertexAlphas=et.vertexAlphas,ft.vertexTangents=et.vertexTangents,ft.toneMapping=et.toneMapping}function Ju(O,et,ft,dt,nt){et.isScene!==!0&&(et=Lt),I.resetTextureUnits();const Ct=et.fog,Ut=dt.isMeshStandardMaterial?et.environment:null,Dt=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:bo,Bt=(dt.isMeshStandardMaterial?ot:U).get(dt.envMap||Ut),ie=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,le=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ee=!!ft.morphAttributes.position,Oe=!!ft.morphAttributes.normal,ze=!!ft.morphAttributes.color;let en=wr;dt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(en=b.toneMapping);const Je=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ae=Je!==void 0?Je.length:0,$t=Kt.get(dt),cn=S.state.lights;if(j===!0&&(yt===!0||O!==w)){const kn=O===w&&dt.id===N;Rt.setState(dt,O,kn)}let De=!1;dt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==cn.state.version||$t.outputColorSpace!==Dt||nt.isBatchedMesh&&$t.batching===!1||!nt.isBatchedMesh&&$t.batching===!0||nt.isBatchedMesh&&$t.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&$t.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&$t.instancing===!1||!nt.isInstancedMesh&&$t.instancing===!0||nt.isSkinnedMesh&&$t.skinning===!1||!nt.isSkinnedMesh&&$t.skinning===!0||nt.isInstancedMesh&&$t.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&$t.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&$t.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&$t.instancingMorph===!1&&nt.morphTexture!==null||$t.envMap!==Bt||dt.fog===!0&&$t.fog!==Ct||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Rt.numPlanes||$t.numIntersection!==Rt.numIntersection)||$t.vertexAlphas!==ie||$t.vertexTangents!==le||$t.morphTargets!==ee||$t.morphNormals!==Oe||$t.morphColors!==ze||$t.toneMapping!==en||$t.morphTargetsCount!==Ae)&&(De=!0):(De=!0,$t.__version=dt.version);let Bn=$t.currentProgram;De===!0&&(Bn=ga(dt,et,nt));let on=!1,Jn=!1,Wa=!1;const $e=Bn.getUniforms(),Mn=$t.uniforms;if(Ot.useProgram(Bn.program)&&(on=!0,Jn=!0,Wa=!0),dt.id!==N&&(N=dt.id,Jn=!0),on||w!==O){Ot.buffers.depth.getReversed()?(mt.copy(O.projectionMatrix),TM(mt),bM(mt),$e.setValue(Z,"projectionMatrix",mt)):$e.setValue(Z,"projectionMatrix",O.projectionMatrix),$e.setValue(Z,"viewMatrix",O.matrixWorldInverse);const qn=$e.map.cameraPosition;qn!==void 0&&qn.setValue(Z,Yt.setFromMatrixPosition(O.matrixWorld)),ne.logarithmicDepthBuffer&&$e.setValue(Z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&$e.setValue(Z,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,Jn=!0,Wa=!0)}if(nt.isSkinnedMesh){$e.setOptional(Z,nt,"bindMatrix"),$e.setOptional(Z,nt,"bindMatrixInverse");const kn=nt.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),$e.setValue(Z,"boneTexture",kn.boneTexture,I))}nt.isBatchedMesh&&($e.setOptional(Z,nt,"batchingTexture"),$e.setValue(Z,"batchingTexture",nt._matricesTexture,I),$e.setOptional(Z,nt,"batchingIdTexture"),$e.setValue(Z,"batchingIdTexture",nt._indirectTexture,I),$e.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&$e.setValue(Z,"batchingColorTexture",nt._colorsTexture,I));const wn=ft.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&oe.update(nt,ft,Bn),(Jn||$t.receiveShadow!==nt.receiveShadow)&&($t.receiveShadow=nt.receiveShadow,$e.setValue(Z,"receiveShadow",nt.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Mn.envMap.value=Bt,Mn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&et.environment!==null&&(Mn.envMapIntensity.value=et.environmentIntensity),Jn&&($e.setValue(Z,"toneMappingExposure",b.toneMappingExposure),$t.needsLights&&Xl(Mn,Wa),Ct&&dt.fog===!0&&It.refreshFogUniforms(Mn,Ct),It.refreshMaterialUniforms(Mn,dt,P,F,S.state.transmissionRenderTarget[O.id]),qu.upload(Z,Xa($t),Mn,I)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(qu.upload(Z,Xa($t),Mn,I),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&$e.setValue(Z,"center",nt.center),$e.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),$e.setValue(Z,"normalMatrix",nt.normalMatrix),$e.setValue(Z,"modelMatrix",nt.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const kn=dt.uniformsGroups;for(let qn=0,ms=kn.length;qn<ms;qn++){const va=kn[qn];Q.update(va,Bn),Q.bind(va,Bn)}}return Bn}function Xl(O,et){O.ambientLightColor.needsUpdate=et,O.lightProbe.needsUpdate=et,O.directionalLights.needsUpdate=et,O.directionalLightShadows.needsUpdate=et,O.pointLights.needsUpdate=et,O.pointLightShadows.needsUpdate=et,O.spotLights.needsUpdate=et,O.spotLightShadows.needsUpdate=et,O.rectAreaLights.needsUpdate=et,O.hemisphereLights.needsUpdate=et}function Lo(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(O,et,ft){const dt=Kt.get(O);dt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Kt.get(O.texture).__webglTexture=et,Kt.get(O.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,et){const ft=Kt.get(O);ft.__webglFramebuffer=et,ft.__useDefaultFramebuffer=et===void 0};const Nr=Z.createFramebuffer();this.setRenderTarget=function(O,et=0,ft=0){V=O,H=et,R=ft;let dt=!0,nt=null,Ct=!1,Ut=!1;if(O){const Bt=Kt.get(O);if(Bt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(Z.FRAMEBUFFER,null),dt=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(O);else if(Bt.__hasExternalTextures)I.rebindTextures(O,Kt.get(O.texture).__webglTexture,Kt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const ee=O.depthTexture;if(Bt.__boundDepthTexture!==ee){if(ee!==null&&Kt.has(ee)&&(O.width!==ee.image.width||O.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(O)}}const ie=O.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ut=!0);const le=Kt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(le[et])?nt=le[et][ft]:nt=le[et],Ct=!0):O.samples>0&&I.useMultisampledRTT(O)===!1?nt=Kt.get(O).__webglMultisampledFramebuffer:Array.isArray(le)?nt=le[ft]:nt=le,q.copy(O.viewport),ct.copy(O.scissor),W=O.scissorTest}else q.copy(ht).multiplyScalar(P).floor(),ct.copy(Et).multiplyScalar(P).floor(),W=Zt;if(ft!==0&&(nt=Nr),Ot.bindFramebuffer(Z.FRAMEBUFFER,nt)&&dt&&Ot.drawBuffers(O,nt),Ot.viewport(q),Ot.scissor(ct),Ot.setScissorTest(W),Ct){const Bt=Kt.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt.__webglTexture,ft)}else if(Ut){const Bt=Kt.get(O.texture),ie=et;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Bt.__webglTexture,ft,ie)}else if(O!==null&&ft!==0){const Bt=Kt.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Bt.__webglTexture,ft)}N=-1},this.readRenderTargetPixels=function(O,et,ft,dt,nt,Ct,Ut){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){Ot.bindFramebuffer(Z.FRAMEBUFFER,Dt);try{const Bt=O.texture,ie=Bt.format,le=Bt.type;if(!ne.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=O.width-dt&&ft>=0&&ft<=O.height-nt&&Z.readPixels(et,ft,dt,nt,me.convert(ie),me.convert(le),Ct)}finally{const Bt=V!==null?Kt.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(Z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(O,et,ft,dt,nt,Ct,Ut){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt)if(et>=0&&et<=O.width-dt&&ft>=0&&ft<=O.height-nt){Ot.bindFramebuffer(Z.FRAMEBUFFER,Dt);const Bt=O.texture,ie=Bt.format,le=Bt.type;if(!ne.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ee),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ct.byteLength,Z.STREAM_READ),Z.readPixels(et,ft,dt,nt,me.convert(ie),me.convert(le),0);const Oe=V!==null?Kt.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(Z.FRAMEBUFFER,Oe);const ze=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await EM(Z,ze,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ee),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ct),Z.deleteBuffer(ee),Z.deleteSync(ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,et=null,ft=0){const dt=Math.pow(2,-ft),nt=Math.floor(O.image.width*dt),Ct=Math.floor(O.image.height*dt),Ut=et!==null?et.x:0,Dt=et!==null?et.y:0;I.setTexture2D(O,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ft,0,0,Ut,Dt,nt,Ct),Ot.unbindTexture()};const $u=Z.createFramebuffer(),Wl=Z.createFramebuffer();this.copyTextureToTexture=function(O,et,ft=null,dt=null,nt=0,Ct=null){Ct===null&&(nt!==0?(ku("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=nt,nt=0):Ct=0);let Ut,Dt,Bt,ie,le,ee,Oe,ze,en;const Je=O.isCompressedTexture?O.mipmaps[Ct]:O.image;if(ft!==null)Ut=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Bt=ft.isBox3?ft.max.z-ft.min.z:1,ie=ft.min.x,le=ft.min.y,ee=ft.isBox3?ft.min.z:0;else{const wn=Math.pow(2,-nt);Ut=Math.floor(Je.width*wn),Dt=Math.floor(Je.height*wn),O.isDataArrayTexture?Bt=Je.depth:O.isData3DTexture?Bt=Math.floor(Je.depth*wn):Bt=1,ie=0,le=0,ee=0}dt!==null?(Oe=dt.x,ze=dt.y,en=dt.z):(Oe=0,ze=0,en=0);const Ae=me.convert(et.format),$t=me.convert(et.type);let cn;et.isData3DTexture?(I.setTexture3D(et,0),cn=Z.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(I.setTexture2DArray(et,0),cn=Z.TEXTURE_2D_ARRAY):(I.setTexture2D(et,0),cn=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,et.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,et.unpackAlignment);const De=Z.getParameter(Z.UNPACK_ROW_LENGTH),Bn=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),on=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Jn=Z.getParameter(Z.UNPACK_SKIP_ROWS),Wa=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Je.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Je.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,ie),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,le),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ee);const $e=O.isDataArrayTexture||O.isData3DTexture,Mn=et.isDataArrayTexture||et.isData3DTexture;if(O.isDepthTexture){const wn=Kt.get(O),kn=Kt.get(et),qn=Kt.get(wn.__renderTarget),ms=Kt.get(kn.__renderTarget);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let va=0;va<Bt;va++)$e&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(O).__webglTexture,nt,ee+va),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(et).__webglTexture,Ct,en+va)),Z.blitFramebuffer(ie,le,Ut,Dt,Oe,ze,Ut,Dt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||O.isRenderTargetTexture||Kt.has(O)){const wn=Kt.get(O),kn=Kt.get(et);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,$u),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Wl);for(let qn=0;qn<Bt;qn++)$e?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,wn.__webglTexture,nt,ee+qn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,wn.__webglTexture,nt),Mn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,kn.__webglTexture,Ct,en+qn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,kn.__webglTexture,Ct),nt!==0?Z.blitFramebuffer(ie,le,Ut,Dt,Oe,ze,Ut,Dt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Mn?Z.copyTexSubImage3D(cn,Ct,Oe,ze,en+qn,ie,le,Ut,Dt):Z.copyTexSubImage2D(cn,Ct,Oe,ze,ie,le,Ut,Dt);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Mn?O.isDataTexture||O.isData3DTexture?Z.texSubImage3D(cn,Ct,Oe,ze,en,Ut,Dt,Bt,Ae,$t,Je.data):et.isCompressedArrayTexture?Z.compressedTexSubImage3D(cn,Ct,Oe,ze,en,Ut,Dt,Bt,Ae,Je.data):Z.texSubImage3D(cn,Ct,Oe,ze,en,Ut,Dt,Bt,Ae,$t,Je):O.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ct,Oe,ze,Ut,Dt,Ae,$t,Je.data):O.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ct,Oe,ze,Je.width,Je.height,Ae,Je.data):Z.texSubImage2D(Z.TEXTURE_2D,Ct,Oe,ze,Ut,Dt,Ae,$t,Je);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,De),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Bn),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,on),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Jn),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Wa),Ct===0&&et.generateMipmaps&&Z.generateMipmap(cn),Ot.unbindTexture()},this.copyTextureToTexture3D=function(O,et,ft=null,dt=null,nt=0){return ku('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,et,ft,dt,nt)},this.initRenderTarget=function(O){Kt.get(O).__webglFramebuffer===void 0&&I.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?I.setTextureCube(O,0):O.isData3DTexture?I.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?I.setTexture2DArray(O,0):I.setTexture2D(O,0),Ot.unbindTexture()},this.resetState=function(){H=0,R=0,V=null,Ot.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),i.unpackColorSpace=He._getUnpackColorSpace()}}const ZA="/cassell-chronicle/",Yi=r=>`${ZA}assets/cinema/${r}`;class jA{constructor(e,i,s,l){st(this,"act",0);st(this,"active",!1);st(this,"disposed",!1);st(this,"act1Color",null);st(this,"act1Depth",null);st(this,"act1Aspect",1920/1088);st(this,"act2Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:Yi("erii-judgment.mp4"),webm:Yi("erii-judgment.webm")});st(this,"act2EndStill",null);st(this,"act2EndDepth",null);st(this,"act2EndAspect",2560/1146);st(this,"act2Poster",null);st(this,"act2PosterAspect",1920/860);st(this,"act2Loading",!1);st(this,"act2Started",!1);st(this,"act2Prewarmed",!1);st(this,"act2Held",!1);st(this,"act2HoldMix",0);st(this,"act2FallbackTime",0);st(this,"act3Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:Yi("erii-redwell.mp4"),webm:Yi("erii-redwell.webm")});st(this,"act3EndStill",null);st(this,"act3EndDepth",null);st(this,"act3EndAspect",16/9);st(this,"act3Poster",null);st(this,"act3PosterAspect",16/9);st(this,"act3Loading",!1);st(this,"act3Held",!1);st(this,"act3HoldMix",0);st(this,"act3FallbackTime",0);st(this,"disposables",[]);st(this,"clickShockAge",-1);st(this,"phase","idle");st(this,"phaseTime",0);st(this,"redWellTime",0);st(this,"redWellWaitTime",0);st(this,"redWellDuration",5.57);st(this,"onActChange");st(this,"onAudioEvent");this.loader=e,this.fallbackDepth=i,this.onActChange=s,this.onAudioEvent=l}preload(){this.disposed||(!this.act2Loading&&!this.act2EndStill&&(this.act2Loading=!0,this.loader.load(Yi("erii-judgment-end-4k.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=yn,e.minFilter=fa,e.magFilter=Ge,e.anisotropy=8,e.wrapS=dn,e.wrapT=dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=e,this.disposables.push(e)},void 0,()=>{this.loader.load(Yi("erii-judgment-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=yn,e.minFilter=Ge,e.magFilter=Ge;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=e,this.disposables.push(e)},void 0,()=>{this.act2Loading=!1})}),this.loader.load(Yi("erii-judgment-end-depth.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=ji,e.minFilter=Ge,e.magFilter=Ge,e.wrapS=dn,e.wrapT=dn,this.act2EndDepth=e,this.disposables.push(e)},void 0,()=>{this.act2EndDepth=this.fallbackDepth}),this.loader.load(Yi("erii-judgment-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=yn,e.minFilter=Ge,e.magFilter=Ge,e.wrapS=dn,e.wrapT=dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2PosterAspect=i.width/i.height),this.act2Poster=e,this.disposables.push(e)},void 0,()=>{}),this.initVideoSlot(this.act2Video)),!this.act3Loading&&!this.act3EndStill&&(this.act3Loading=!0,this.loader.load(Yi("erii-redwell-end-4k.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=yn,e.minFilter=fa,e.magFilter=Ge,e.anisotropy=8,e.wrapS=dn,e.wrapT=dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3EndAspect=i.width/i.height),this.act3EndStill=e,this.disposables.push(e)},void 0,()=>{this.act3Loading=!1}),this.loader.load(Yi("erii-redwell-end-depth.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=ji,e.minFilter=Ge,e.magFilter=Ge,e.wrapS=dn,e.wrapT=dn,this.act3EndDepth=e,this.disposables.push(e)},void 0,()=>{this.act3EndDepth=this.fallbackDepth}),this.loader.load(Yi("erii-redwell-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=yn,e.minFilter=Ge,e.magFilter=Ge,e.wrapS=dn,e.wrapT=dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3PosterAspect=i.width/i.height),this.act3Poster=e,this.disposables.push(e)},void 0,()=>{}),this.initVideoSlot(this.act3Video)))}initVideoSlot(e){if(typeof document>"u"||e.el||this.disposed)return;const i=document.createElement("video");i.muted=!0,i.defaultMuted=!0,i.playsInline=!0,i.setAttribute("playsinline",""),i.setAttribute("webkit-playsinline",""),i.loop=e.loop,i.preload="auto",i.crossOrigin="anonymous";const s=document.createElement("source");s.src=e.mp4,s.type="video/mp4",i.appendChild(s);let l=s;if(e.webm){const m=document.createElement("source");m.src=e.webm,m.type="video/webm",i.appendChild(m),l=m}const u=()=>{this.disposed||(e.ready=!0,e.failed=!1,e===this.act3Video&&Number.isFinite(i.duration)&&i.duration>1.2&&(this.redWellDuration=Math.min(12,i.duration)),e.wantPlaying&&i.paused&&!i.ended&&!document.hidden&&this.attemptPlay(e))},d=()=>{this.disposed||(e.failed=!0,e.ready=!1)};i.addEventListener("loadeddata",u),i.addEventListener("canplay",u),l.addEventListener("error",d),i.addEventListener("error",d),i.load();const h=new tE(i);h.colorSpace=yn,h.minFilter=Ge,h.magFilter=Ge,h.generateMipmaps=!1,e.el=i,e.tex=h,this.disposables.push(h)}attemptPlay(e){const i=e.el;if(!i||this.disposed)return;e.blocked=!1;const s=++e.playSeq;try{const l=i.play();l&&typeof l.catch=="function"&&l.catch(u=>{const d=u&&typeof u=="object"&&"name"in u?String(u.name):"";this.disposed||e.playSeq!==s||!e.wantPlaying||d==="AbortError"||(e.blocked=!0)})}catch{e.blocked=!0}}startVideoSlot(e,i){this.initVideoSlot(e);const s=e.el;if(e.wantPlaying=!0,e.blocked=!1,!!s){if(i)try{s.currentTime=0}catch{}this.attemptPlay(e)}}pauseVideoSlot(e,i){e.wantPlaying=!1,e.playSeq++;const s=e.el;if(s){try{s.pause()}catch{}if(i)try{s.currentTime=0}catch{}}}isSlotUsable(e,i){return!!(!i&&e.wantPlaying&&e.ready&&!e.blocked&&!e.failed&&e.el&&e.el.readyState>=2&&e.el.videoWidth>0&&e.tex)}setAct1Assets(e,i,s){this.act1Color=e,this.act1Depth=i,this.act1Aspect=s}notifySlashClick(){this.active&&this.act===1&&(this.clickShockAge=0)}onVisibilityChange(e,i=!1){if(e){if(this.act2Video.el&&!this.act2Video.el.paused){this.act2Video.playSeq++;try{this.act2Video.el.pause()}catch{}}if(this.act3Video.el&&!this.act3Video.el.paused){this.act3Video.playSeq++;try{this.act3Video.el.pause()}catch{}}}else this.active&&!i&&((this.act===1||this.phase==="gale"&&this.act2Prewarmed)&&this.act2Video.wantPlaying&&!this.act2Held&&this.attemptPlay(this.act2Video),this.act===2&&this.act3Video.wantPlaying&&!this.act3Held&&this.attemptPlay(this.act3Video))}enter(e){var i;this.active=!0,this.act=0,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),this.preload(),(i=this.onActChange)==null||i.call(this,0)}leave(){var e;this.active=!1,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!1),this.pauseVideoSlot(this.act3Video,!1),this.act!==0&&(this.act=0,(e=this.onActChange)==null||e.call(this,0))}triggerNext(e){var i,s,l;return!this.active||this.phase!=="idle"?!1:this.act===0?(this.preload(),this.phase="gale",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!0),(i=this.onAudioEvent)==null||i.call(this,"gale"),!0):this.act===1?(this.preload(),this.phase="plunge",this.phaseTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,(s=this.onAudioEvent)==null||s.call(this,"redwell"),!0):this.act===2?(this.phase="wake",this.phaseTime=0,(l=this.onAudioEvent)==null||l.call(this,"wake"),!0):!1}update(e,i){var W,K,X,B,F;let s=0,l=0,u=0,d=0,h=0,m=0,g=0,v=0,p=0,_=0,y=0,E=0,T=0,M=0,S=!1,D=0;if(!this.active)return{act:0,colorTex:null,endStillTex:null,depthTex:null,aspect:1920/1088,focusUv:[.3,.56],isVideoActive:!1,act2HoldMix:0,act3HoldMix:0,holdMix:0,act2VideoTime:0,act3VideoTime:0,galeProg:0,galeDefocus:0,blackout:0,heartbeat:0,sinkOffsetY:0,zoomBoost:0,shakeX:0,shakeY:0,chroma:0,bloomTint:0,shockRadius:0,shockStrength:0,wellPlunge:0,dreamBloom:0,wakeProgress:0,audioDuck:!1,galeWindBoost:0,redWellProgress:0,phase:"idle",phaseTime:0};let C=0;if(this.phase==="gale"){this.phaseTime+=e;const P=i?.75:2.45;if(i){const k=xn.clamp(this.phaseTime/P,0,1);u=Math.sin(k*Math.PI)*.84,k>=.5&&!this.act2Started&&(this.act2Started=!0,this.act=1,this.act2Held=!0,this.act2HoldMix=1,(K=this.onActChange)==null||K.call(this,1))}else{const k=this.phaseTime,it=xn.clamp(k/P,0,1);s=it,D=Math.sin(it*Math.PI);const ht=xn.smoothstep(it,.04,.42),Et=1-xn.smoothstep(it,.54,.88);l=ht*Et;const Zt=(k-1.22)/.16;if(d=Math.exp(-(Zt*Zt)),k>=1.15&&!this.act2Prewarmed){this.act2Prewarmed=!0;const L=this.act2Video.el,j=!L||L.currentTime>.12;this.startVideoSlot(this.act2Video,j)}if(k>=1.24&&!this.act2Started){if(this.act2Started=!0,this.act=1,!this.act2Prewarmed){this.act2Prewarmed=!0;const L=this.act2Video.el,j=!L||L.currentTime>.12;this.startVideoSlot(this.act2Video,j)}(W=this.onActChange)==null||W.call(this,1)}if(k<1.24){const L=xn.smoothstep(k,0,1.18);m=L*.044,h=-L*.016,S=k>.72}else{const L=xn.clamp((k-1.24)/1.21,0,1),j=1-xn.smoothstep(L,0,.95);m=j*.024,h=j*.01,p=j*.08,_=j*.14,S=k<1.44}}this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0,s=0,l=0,D=0,this.act2Started||(this.act2Started=!0,this.act=1,i?(this.act2Held=!0,this.act2HoldMix=1):this.act2Prewarmed||(this.act2Prewarmed=!0,this.startVideoSlot(this.act2Video,!0)),(X=this.onActChange)==null||X.call(this,1)))}else if(this.phase==="plunge"){this.phaseTime+=e;const P=i?.75:1.85,k=xn.clamp(this.phaseTime/P,0,1);i?u=Math.sin(k*Math.PI)*.78:(T=Math.sin(k*Math.PI),h=k<.48?-k*.095:(1-k)*.06,m=T*.055),k>=.48&&this.act!==2&&(this.act=2,this.act3Held=i,this.act3HoldMix=i?1:0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.pauseVideoSlot(this.act2Video,!1),i||this.startVideoSlot(this.act3Video,!0),(B=this.onActChange)==null||B.call(this,2)),this.act===2&&this.updateAct3Playback(e,i),this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0)}else if(this.phase==="wake"){this.phaseTime+=e;const P=i?.85:1.85,k=xn.clamp(this.phaseTime/P,0,1);C=k,M=Math.sin(k*Math.PI),k>=.52&&this.act!==0&&(this.act=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),(F=this.onActChange)==null||F.call(this,0)),this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0)}else this.act===2&&this.updateAct3Playback(e,i);i&&(this.act2Video.wantPlaying&&this.pauseVideoSlot(this.act2Video,!1),this.act3Video.wantPlaying&&this.pauseVideoSlot(this.act3Video,!1),this.act===1?(this.act2Held=!0,this.act2HoldMix=1):this.act===2&&(this.act3Held=!0,this.act3HoldMix=1));let b=0;if(this.act===1){const P=this.act2Video.el,k=this.isSlotUsable(this.act2Video,i);if(!i&&k&&P&&!this.act2Held){b=P.currentTime;const it=Number.isFinite(P.duration)&&P.duration>1?P.duration:5.8;if(b<1.02){const ht=b/1.02;_=Math.max(_,.08+.16*ht);const Et=Math.sin(b*68)*.001*ht;g+=Et,v+=Math.cos(b*54)*8e-4*ht}else if(b<2.72){const ht=(b-1.32)/.24,Et=(b-2.12)/.28,Zt=Math.exp(-(ht*ht)),L=Math.exp(-(Et*Et)),j=Math.max(Zt,L);_=Math.max(_,.2+.18*j),p=Math.max(p,.1+.22*j),g+=Math.sin(b*118)*.0034*j,v+=Math.cos(b*102)*.0026*j}else if(b<3.52){const ht=xn.clamp((b-2.72)/.72,0,1),Et=Math.sin(ht*Math.PI);y=ht*1.48,E=Et*.72,p=Math.max(p,Et*.36),_=Math.max(_,.18+Et*.28),g+=Math.sin(b*145)*.004*Et,v+=Math.cos(b*127)*.0032*Et}else{const ht=1-xn.smoothstep(b,3.52,5.4);_=Math.max(_,.08+.12*ht),p=Math.max(p,.04*ht)}if(P.ended||b>=it-.04){this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++;try{P.pause()}catch{}}}else!i&&!this.act2Held&&(this.act2FallbackTime+=e,(this.act2Video.blocked||this.act2Video.failed||this.act2FallbackTime>2)&&(this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++));if(this.act2Held&&(b=5.8,this.act2HoldMix=Math.min(1,this.act2HoldMix+e/1.1),_=Math.max(_,.08*(1-this.act2HoldMix))),this.clickShockAge>=0&&!i){this.clickShockAge+=e;const it=this.clickShockAge/.48;if(it<1){const ht=Math.sin(it*Math.PI);ht*.36>E&&(y=it*.85,E=ht*.36),p=Math.max(p,ht*.18)}else this.clickShockAge=-1}}let z=this.act1Color,H=null,R=this.act1Depth,V=this.act1Aspect,N=[.3,.56],w=!1;if(this.act===1){H=this.act2EndStill;const P=!this.act2Held&&this.isSlotUsable(this.act2Video,i);if(w=P,P&&this.act2Video.el)z=this.act2Video.tex,R=this.fallbackDepth,V=this.act2Video.el.videoWidth/this.act2Video.el.videoHeight;else if(!this.act2Held)z=this.act2Poster??this.act2EndStill??this.act1Color,R=this.fallbackDepth,V=this.act2Poster?this.act2PosterAspect:this.act2EndAspect;else if(!i&&this.act2HoldMix<.99&&this.act2Video.ready&&this.act2Video.tex&&this.act2Video.el&&this.act2Video.el.readyState>=2&&this.act2EndStill){const k=this.act2Video.el.videoWidth>0&&this.act2Video.el.videoHeight>0?this.act2Video.el.videoWidth/this.act2Video.el.videoHeight:2.2325581395348837;z=this.act2Video.tex,R=this.act2EndDepth??this.fallbackDepth,V=xn.lerp(k,this.act2EndAspect,this.act2HoldMix)}else z=this.act2EndStill??(this.act2Video.ready&&this.act2Video.tex?this.act2Video.tex:this.act1Color),R=this.act2EndStill?this.act2EndDepth??this.fallbackDepth:this.fallbackDepth,V=this.act2EndStill?this.act2EndAspect:1920/860;N=[.42,.5]}else if(this.act===2){H=this.act3EndStill;const P=!this.act3Held&&this.isSlotUsable(this.act3Video,i);w=P,P&&this.act3Video.el?(z=this.act3Video.tex,R=this.fallbackDepth,V=this.act3Video.el.videoWidth/this.act3Video.el.videoHeight):this.act3Held?!i&&this.act3HoldMix<.99&&this.act3Video.ready&&this.act3Video.tex&&this.act3Video.el&&this.act3Video.el.readyState>=2&&this.act3EndStill?(z=this.act3Video.tex,R=this.act3EndDepth??this.fallbackDepth,V=this.act3EndAspect):(z=this.act3EndStill??(this.act3Video.ready&&this.act3Video.tex?this.act3Video.tex:this.act3Poster??this.act1Color),R=this.act3EndStill?this.act3EndDepth??this.fallbackDepth:this.fallbackDepth,V=this.act3EndStill?this.act3EndAspect:16/9):(z=this.act3Poster??this.act3EndStill??this.act1Color,R=this.fallbackDepth,V=this.act3Poster?this.act3PosterAspect:this.act3EndAspect),N=[.48,.5]}const q=this.act===1?this.act2HoldMix:0,ct=this.act===2?this.act3HoldMix:0;return{act:this.act,colorTex:z,endStillTex:H,depthTex:R,aspect:V,focusUv:N,isVideoActive:w,act2HoldMix:q,act3HoldMix:ct,holdMix:this.act===1?q:this.act===2?ct:0,act2VideoTime:b,act3VideoTime:this.act===2?this.redWellTime:0,galeProg:s,galeDefocus:l,blackout:u,heartbeat:d,sinkOffsetY:h,zoomBoost:m,shakeX:g,shakeY:v,chroma:p,bloomTint:_,shockRadius:y,shockStrength:E,wellPlunge:T,dreamBloom:M,wakeProgress:C,audioDuck:S,galeWindBoost:D,redWellProgress:this.act===2?xn.clamp(this.redWellTime/Math.max(1,this.redWellDuration),0,1):0,phase:this.phase,phaseTime:this.phaseTime}}updateAct3Playback(e,i){if(i){this.act3Held=!0,this.act3HoldMix=1,this.redWellTime=this.redWellDuration;return}const s=this.act3Video.el,l=this.isSlotUsable(this.act3Video,!1);if(!this.act3Held)if(l&&s){this.redWellTime=Math.max(this.redWellTime,s.currentTime);const u=Number.isFinite(s.duration)&&s.duration>1.2?s.duration:this.redWellDuration;if(s.ended||s.currentTime>=u-.04){this.act3Held=!0,this.act3Video.wantPlaying=!1,this.act3Video.playSeq++;try{s.pause()}catch{}}}else{if(!this.act3Video.ready&&!this.act3Video.blocked&&!this.act3Video.failed&&this.redWellWaitTime<2.2){this.redWellWaitTime+=e;return}this.act3FallbackTime+=e,(this.act3Video.blocked||this.act3Video.failed||this.act3FallbackTime>2.2)&&(this.act3Held=!0,this.act3Video.wantPlaying=!1,this.act3Video.playSeq++)}this.act3Held&&(this.redWellTime=this.redWellDuration,this.act3HoldMix=Math.min(1,this.act3HoldMix+e/1.1))}teardownVideoSlot(e){if(this.pauseVideoSlot(e,!1),e.el){for(;e.el.firstChild;)e.el.removeChild(e.el.firstChild);e.el.removeAttribute("src"),e.el.load(),e.el=null}e.tex=null,e.ready=!1}dispose(){this.disposed=!0,this.teardownVideoSlot(this.act2Video),this.teardownVideoSlot(this.act3Video);for(const e of this.disposables)e.dispose();this.disposables=[]}}const{sin:pt,cos:Be,PI:fe,max:Qe,min:Fl,floor:__}=Math,Ie=2*fe,pn=r=>Fl(1,Qe(0,r)),bt=(r,e,i)=>{const s=pn((i-r)/(e-r));return s*s*(3-2*s)},Me=r=>r-__(r),xt=r=>Me(7317*pt(r*71.31+2.387));function rn(r,e,i,s,l,u,d){r.strokeStyle=d,r.lineWidth=u,r.beginPath(),r.moveTo(e,i),r.lineTo(s,l),r.stroke()}function ae(r,e,i,s,l,u,d=0){r.beginPath(),r.ellipse(e,i,s,l,0,0,Ie),d?(r.strokeStyle=u,r.lineWidth=d,r.stroke()):(r.fillStyle=u,r.fill())}function ce(r,e,i,s,l,u){r.save(),r.translate(e,i),r.scale(s,l);const d=r.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,u),d.addColorStop(1,"transparent"),r.fillStyle=d,r.fillRect(-1,-1,2,2),r.restore()}const Yu=new nE([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([r,e])=>new ut(r,e,0)));Yu.arcLengthDivisions=2048;const Cr=Yu.getLength(),Cl=Cr/22;function f0(r){const e=pn(r/Cr);return Yu.getPointAt(e).addScaledVector(Yu.getTangentAt(e),r-e*Cr)}function QA(r,e){const i=(e<3?e-3:(e-3)%64.64)*Cl,s=(e-3+64.64)%64.64,l=s>63?s-64.64:s;if(l>-.85&&l<.65&&(r.save(),r.globalAlpha=bt(-.85,0,l)*bt(.65,.08,l),r.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),ce(r,1804,865,29,52,"#ffc16e"),r.restore()),i<0||i>Cr*2.12+2)return;r.save(),r.beginPath(),r.moveTo(20,760),r.lineTo(1760,760),r.lineTo(1803,835),r.lineTo(1812,886),r.lineTo(1860,1020),r.lineTo(20,1020),r.clip();const u=(1.12*Cr-128)/22;for(let h=23;h>=0;h--){const m=h===0?78:h===1?50:u,g=i-(h===0?39:h===1?103:128+(h-1.5)*u);if(g<-m||g>Cr+m)continue;const v=f0(g-m*.34),p=f0(g+m*.34);r.save(),r.translate((v.x+p.x)/2,(v.y+p.y)/2),r.rotate(Math.atan2(v.y-p.y,v.x-p.x)),r.translate(-m/2,-1),r.fillStyle="#181c25",r.fillRect(0,-5,m+.6,4);for(let _=0;_<4;_++)ae(r,m*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(r.fillStyle="#241d21",r.fillRect(1,-15,m-2,11),r.fillStyle="#36323a",r.fillRect(1,-16,m-2,2),rn(r,2,-16,m-2,-16,.9,"#efc69a"),h>=2){for(let _=0;_<10;_++){const y=5+_*7.5;r.fillStyle=xt(h*19+_)>.33?"#e1ae6a":"#765342",r.fillRect(y,-13,5,6),r.fillStyle="#593727",r.fillRect(y+2,-13,.7,6)}rn(r,2,-5,m-2,-5,.8,"#b3906b"),h===23&&ce(r,1,-7,7,6,"#ff5422")}else if(!h){r.fillStyle="#161a22",r.fillRect(2,-17,56,13),r.fillRect(58,-21,18,16),r.fillRect(9,-25,5,10),r.fillRect(7,-26,9,3),r.fillStyle="#efbb77",r.fillRect(64,-18,6,6);for(let _=0;_<3;_++)ae(r,17+_*11,-5,5,5,"#574948",1);ce(r,2,-10,11,6,"#ffe1aa")}r.restore()}r.restore();const d=r.createLinearGradient(100,0,350,0);if(d.addColorStop(0,"black"),d.addColorStop(1,"transparent"),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle=d,r.fillRect(0,700,350,380),r.restore(),i>12&&i<Cr+3.4*Cl)for(let h=0;h<46;h++){const m=3.4*Me(h/46+e/3.4);if(m*Cl>i-12||i-12-m*Cl>Cr)continue;const g=f0(i-12-m*Cl);r.save(),r.globalAlpha=.55*(1-m/3.4)*bt(115,330,g.x),ce(r,g.x-10*m-m*m*(3+2*pt(e*.95)),g.y-25-26*m+pt(h*3)*m*4,9+m*15,6+m*10,"#fff9ed"),r.restore()}}function pp(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(.7+pt(l)*1.25),r.scale(s,s*(.13+.87*Math.abs(Be(l*.73)))),r.beginPath(),r.moveTo(-1,0),r.quadraticCurveTo(0,-.76,1,0),r.quadraticCurveTo(.2,.72,-1,0),r.fillStyle=Be(l*.73)>0?"#f0ba59":"#b27632",r.fill(),rn(r,-1,0,.8,0,.06,"#fff1b5"),r.restore()}const KA=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function JA(r,e){r.save(),r.clip(KA),ce(r,925-520*Me(e/17),490,137,119,"rgba(29,55,91,.17)"),r.restore(),QA(r,e);for(let i=0;i<56;i++){const s=i%3,l=2200*Me(xt(i)-e*[1,3,7][s]/2200)-140,u=[375,715,1015][s]+xt(i+21)*122+14*pt(e*.35+i);ce(r,l,u,120+xt(i)*146,30+45*xt(i+9),"rgba(209,228,252,"+(.06+.09*(1+pt(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const s=Me(e/13+i*.51);r.globalAlpha=pt(fe*s),pp(r,1e3-80*s+18*pt(e+i),452+s*202,5,e+i)}r.globalAlpha=1,ce(r,917+55*pt(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*pt(e))+")");for(let i=0;i<38;i++)ae(r,1130+xt(i)*435+pt(i+e)*10,440*Me(xt(i+5)-e*.024),.7+$A(i),1,"rgba(255,245,205,.52)")}function $A(r){return xt(r+118)}function x_(r,e,i){const s=i?e%23:e%29,l=s-(i?s<6?3.2:s<14?10:18:s<10?5.6:s<19?14:25),u=bt(0,i?.09:.075,l)*bt(i?.28:.245,.115,l);if(!u)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,m,g,v,p]of d)r.save(),r.translate(h,m),r.rotate(p),r.beginPath(),r.moveTo(-g,0),r.quadraticCurveTo(0,-v*2.7,g,0),r.quadraticCurveTo(0,v*(-2.7+5*u),-g,0),r.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",r.fill(),r.beginPath(),r.moveTo(-g,0),r.quadraticCurveTo(0,v*(-2.2+4*u),g,0),r.lineWidth=i?1.35:h>1120?1.3:2.2,r.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",r.stroke(),r.restore()}const t5=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function e5(r,e){const i=e%14,s=bt(.3,4,i),l=bt(4,12,i),u=788+47*pt(3*s*fe)*(1-s)-141*l,d=233+481*s+46*l;if(r.save(),r.globalAlpha=bt(.3,1,i)*bt(12,11,i),i>=4){r.clip(t5);for(const m of[0,.42]){const g=(i-4-m)/2.4;g>0&&g<1&&(r.save(),r.globalAlpha=.75*(1-g),ae(r,788,714,72*g,22*g,"#fff3c9",1.9),ae(r,788,716,72*g,22*g,"#31556da0",1.3),r.restore())}}r.translate(u,d);const h=bt(3.75,4.16,i);h>0&&ae(r,1,3,16*h,3,"#24364799"),r.scale(1,1-.34*h),pp(r,0,0,17,Fl(4,i)*2.25+.17*pt(i*1.8)),r.restore()}function n5(r,e){e5(r,e),x_(r,e,!0);for(const i of[!1,!0]){r.save(),r.translate(i?1393:1540,i?925:276),r.rotate(i?.12:.18);const s=i?108:107,l=i?48:24;for(let u=0;u<84;u++){const d=Ie*(u/84+e/(i?-32:12)),h=s*Be(d),m=l*pt(d);if(i&&h<12&&h>-38&&m<-25||!i&&m<0&&Math.abs(h)<88)continue;const g=(e+5.7-(i?.32:0))%6;if(g<1.2){const p=Be(d-(1.72-g*1.86));p>.948&&(r.save(),r.globalAlpha=bt(.948,1,p)*pt(fe*g/1.2),rn(r,h*.95,m*.95,h*1.05,m*1.05,4,"#dbffff"),ce(r,h,m,13,8,"#72f4ff"),r.restore())}const v=u%7===0?.88:.951;rn(r,h*v,m*v,h,m,u%7?1.1:2.4,u%7?"#88e8fcbb":"#efffff"),u%28===0&&ce(r,h,m,16,11,"#91efff")}if(i){const u=Me(e/7);r.globalAlpha=.65*pt(u*fe),ae(r,0,0,s*u,l*u,"#adfcff",2)}r.restore()}ce(r,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*pt(e*.91))+")");for(let i=0;i<2;i++){const s=Me((e-i*.26)/8.8)*3.5;s<1&&(r.globalAlpha=.7*pt(s*fe),ae(r,738,505,96*s,23*s,"#fff2ca",1.5),r.globalAlpha=1)}ce(r,521,577,14,26,"rgba(255,236,176,"+(.2+.15*pt(e))+")")}const y_=r=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+r+".png",e},Zu=y_("prince89"),S_=y_("guestSource"),i5=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let Ar;function a5(r){if(!Ar){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});r5(i);const s=i.getImageData(0,0,440,587);for(let h=0;h<s.data.length;h+=4){const[m,g,v]=[s.data[h],s.data[h+1],s.data[h+2]];v>155&&g>140&&v-m>18&&(s.data[h+3]=0)}i.putImageData(s,0,0),Ar=document.createElement("canvas"),Ar.width=440,Ar.height=670;const l=Ar.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const m=h-220,g=378-.31*m,v=178-.135*m;l.drawImage(e,h,0,1,165,h,v-165,1,165),l.drawImage(e,h,165,1,200,h,v,1,g-v),l.drawImage(e,h,365,1,222,h,g,1,222)}const u=document.createElement("canvas");u.width=440,u.height=670;const d=u.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const m=.135*Fl(0,h-330);d.drawImage(Ar,0,h,440,1,m,h,440,1)}Ar=u}r.drawImage(Ar,1377,466,286,381*670/587)}function r5(r){r.save(),r.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");r.clip(e),r.drawImage(Zu,0,0,440,587),r.restore(),r.clip(i5,"evenodd"),r.drawImage(S_,0,0,440,587),r.strokeStyle="rgba(38,29,31,.75)",r.lineWidth=4,r.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),r.restore()}const M_=[],_o=document.createElement("canvas");function s5(r){if(_o.width===540||!r.naturalWidth)return;_o.width=540,_o.height=590;const e=_o.getContext("2d",{willReadFrequently:!0});e.drawImage(r,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),s=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],u=new Float32Array(s),d=[];for(let h=0;h<590;h++)for(let m=0;m<540;m++)s[(h*540+m)*4+3]=0;for(const[h,m,g,v,p]of l){const _=Be(p),y=pt(p);for(let E=Qe(1,m-g-v);E<Fl(589,m+g+v);E++)for(let T=Qe(1,h-g-v);T<Fl(539,h+g+v);T++){const M=T-h,S=E-m,D=Math.pow(Math.abs((M*_+S*y)/g),4)+Math.pow(Math.abs((S*_-M*y)/v),4);if(D>2.65)continue;const C=(E*540+T)*4;s[C+3]===0&&d.push(C),s[C+3]=Qe(s[C+3],255*bt(2.65,1,D))}}for(const h of d){const m=Math.floor(h/2160),g=h/4%540,v=(m*540+(m>470?328:g>260?207:109))*4;for(let p=0;p<3;p++)u[h+p]=s[v+p]}for(let h=0;h<130;h++)for(const m of d)for(let g=m;g<m+3;g++){const v=(u[g-4]+u[g+4]+u[g-2160]+u[g+2160])*.25;u[g]+=1.88*(v-u[g])}for(const h of d)for(let m=0;m<3;m++)s[h+m]=u[h+m]+(xt(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,m,g,v]of[[1466,476,84,84],[1334,629,181,63]]){const p=document.createElement("canvas");p.width=g,p.height=v;const _=p.getContext("2d",{willReadFrequently:!0});_.drawImage(r,h,m,g,v,0,0,g,v);const y=_.getImageData(0,0,g,v);for(let E=0;E<g*v;E++){const T=E*4,M=((m-120+Math.floor(E/g))*540+h-1200+E%g)*4;y.data[T+3]=s[M+3]*bt(9,43,s[M+2]-y.data[T+2])}_.putImageData(y,0,0),M_.push(p)}}function D2(r,e,i,s,l){r.save(),r.translate(e,i),r.scale(s,s),r.rotate(-.24);const u=bt(-.55,.28,Be(l*.153)),d=pt(l)*.79*u+.36+.12*(1-u);for(const h of[-1,1]){r.save(),r.scale(h,1),r.rotate(.1*Be(l));const m=-d*.48;r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(.18,m*.8,.5,m);for(let v=1;v<=6;v++)r.quadraticCurveTo(.54-v*.045,m+v*.026+.018,.51-v*.045,m+v*.019);r.quadraticCurveTo(.1,.12,0,.06);const g=r.createLinearGradient(0,0,.43,m);g.addColorStop(0,h===1?"#fae2c3":"#c99e76"),g.addColorStop(1,"#fffdf5"),r.fillStyle=g,r.fill(),r.strokeStyle="#fff7dc",r.lineWidth=.009,r.stroke(),r.restore()}r.fillStyle="#fff7e1",r.beginPath(),r.moveTo(-.23,.12),r.lineTo(-.19,.2),r.lineTo(.07,.03),r.fill(),ae(r,0,.03,.12,.054,"#fff7e9"),ae(r,.106,-.015,.042,.04,"#fff8ee"),rn(r,.14,-.018,.184,-.012,.016,"#d39a54"),r.restore()}function o5(r,e,i,s,l,u,d,h){const m=d%16,g=(h%13-3.1)/.85;if(g>0&&g<1){r.save(),r.globalAlpha=pt(fe*g);const v=1085+37*g,p=683-43*g;rn(r,v-3,p+4,v+3,p-4,1.7,"#fff5c9"),ce(r,v,p,9,6,"#ffe19a"),r.restore()}(e%29<l||e%29>l+.26)&&x_(r,e,!1),_o.width===540&&r.drawImage(_o,1200,120),M_.forEach((v,p)=>{const _=Me(u/(10+p*3)+(p?.77:.59));r.save(),r.globalAlpha=bt(0,.14,_)*bt(1,.81,_)*(1-i*bt(390,460,_*855)),r.translate(1435+105*pt(_*6+p)+p*68,855*_),r.rotate(1.15*pt(_*8+p));const y=Be(_*17);r.scale(.94,p===0?.1+.9*Math.abs(y):.79+.21*y),p===0&&y<0&&(r.globalAlpha*=1-.36*bt(0,.25,-y)),r.drawImage(v,-v.width/2,-v.height/2),r.restore()});for(let v=0;v<5;v++){let p=Me((u+1.4*v)/8.7);r.globalAlpha=pt(p*fe)*.94;const _=v<2?420+132*v+95*pt(5*p+v):1210+68*v+p*150+60*pt(5*p+v);i&&_>1360&&p>.35&&p<.8&&(r.globalAlpha*=1-i),pp(r,_,-12+1140*p,15+v*4,u*1.7+v)}r.globalAlpha=1;for(let v=0;v<7;v++){const p=Me(d/12.4+v/7);r.globalAlpha=bt(0,.12,p)*bt(1,.87,p)*(1-i*.78*bt(340,440,490-460*p)),D2(r,1302+363*p+74*pt(v*8+p*2),465+v*9-498*p-52*pt(4*p+v),[38,64,49,85,46,58,36][v],v*3+11*d-3.45*pt(3.1*d+v))}if(!s&&m>2&&m<3&&(r.globalAlpha=.78*pt(fe*(m-2))*(1-bt(0,.45,i)),D2(r,1970-530*(m-2),345-375*(m-2),246,d*11)),r.globalAlpha=1,!i&&m>7&&m<9){const v=(m-7)/2;r.globalAlpha=pt(v*fe)*.65,ce(r,1110,606+65*v,19,13,"#fff4b6"),r.globalAlpha=1}if(i>0&&Zu.naturalWidth){if(r.save(),r.translate(1534,707),r.rotate(-.31),r.globalAlpha=i*.74,ae(r,0,2,56,3,"rgba(16,20,30,.35)"),r.restore(),r.save(),r.globalAlpha=bt(.12,.81,i),i<1){r.beginPath();for(let v=0;v<2;v++)for(let p=0;p<=60;p++){const _=5*(v?60-p:p);r.lineTo(1372+_,702+(v?1:-1)*(i*(v?215:340)+8*pt(_*.17)+5*pt(_*.47)))}r.clip()}S_.naturalWidth?a5(r):r.drawImage(Zu,1377,466,286,381),r.restore()}}function l5(r,e,i,s,l,u,d){const h=e%19,m=h>4&&h<4.85&&s<0?pt((h-4)*3.69)**2:0,g=e%6.7;if(g<1.2){const p=Qe(0,g-.82)**2;ae(r,1075-160*p,356+1490*p,2,1+g*3,"#bef2ffb3")}m&&(r.globalAlpha=m,ce(r,636,91,520,275,"#a3dcffab"),ce(r,1070,366,120,80,"#a4e6ff88"),rn(r,711,992,910,858,3,"#c9efff"),r.globalAlpha=1);for(let p=0;p<(d?100:240);p++){const _=p<9?i:p<125?.85*i+.15*e:.68*i+.32*e,E=Me(_*(.45+.5*xt(p+3))+xt(p+7))*1250-80,T=2100*xt(p)-200+E*.215;if(T>1100&&T<1490&&E<405)continue;const M=bt(1300,1690,T)*bt(550,930,E),S=bt(.13,.79,M*l);if(S>=1)continue;const D=p<9?3.4:1.1,C=((p<9?118:59)*u+2)*(1-S);rn(r,T,E,T-C*.215,E-C,D,M>.4?"#ffd6936a":p<9?"#cce6ff8c":"#c3e2ff48"),p<9&&u<.65&&ae(r,T,E,3.6,6.3,"#dcfaffae",1.3)}for(let p=0;p<12;p++){const _=Me(i*1.52+xt(p)),y=p===0?737:p===1?862:560+405*xt(p+12),E=p===0?610:p===1?323:655-(y-560)*.85+210*(xt(p+27)-.5);if(_<.53){const T=(.53-_)*560;rn(r,E-T*.215-5,y-T-22,E-T*.215,y-T,1.4,"#c9eaff85");continue}if(r.globalAlpha=(1-_)*1.55,ae(r,E,y,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),p<2){const T=(_-.53)*46;for(const M of[-1,1])rn(r,E+M*T,y-1,E+M*T+7,y-1,2.2,"#ffcf8c"),rn(r,E+M*T-4,y+2,E+M*T+4,y+2,2,"#362b36")}r.globalAlpha=1}const v=i%5.6-1;if(v>0&&v<1.83){const p=bt(0,1.38,v),_=Qe(0,v-1.38),y=1009-30*p+_*10,E=735+47*p+_*_*704;r.save(),r.globalAlpha=bt(0,.6,v)*bt(1.83,1.64,v),ae(r,y,E,3.5,5+_*13,"#263346"),ae(r,y-1,E-2,1.8,3,"#caecff"),r.restore()}if(s>.32&&s<1.84){const p=bt(.32,1.86,s),_=1615+39*p,y=678+185*p;r.globalAlpha=bt(.32,.54,s)*bt(1.84,1.53,s),ae(r,_,y,4,9,"#a0bedb",1.5),ce(r,_+1,y+4,6,6,s>1?"#ffb245":"#fff"),r.globalAlpha=1}ce(r,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let p=0;p<15;p++){const _=Me(e*(.7+xt(p)*.5)+xt(p)),y=1490+xt(p)*276+95*_,E=1010-(y-1490)*.52-_*90;r.globalAlpha=pt(fe*_)*(.45+l*.5),rn(r,y,E,y+2+l*15,E-5-l*19,1+xt(p)*2,"#ffb44e")}if(r.globalAlpha=1,l>0){r.save(),r.globalAlpha=l;for(let p=0;p<19;p++){const _=Me(e*1.45+xt(p)),y=pt(fe*_),E=1485+205*xt(p+23),T=1017-(E-1485)*.52,M=35+y*(45+125*xt(p+6)),S=M*(.26+.76*xt(p)),D=28*pt(e*9+p*2);r.beginPath(),r.moveTo(E,T),r.bezierCurveTo(E+M*.35,T-5-D,E+M*.47,T-S*.86+D,E+M,T-S),r.bezierCurveTo(E+M*.51,T-S*.76+D,E+M*.48,T+19-D,E,T),r.fillStyle=p%3?"#ff721fb0":"#ffda74bb",r.fill(),r.strokeStyle="#ffde8ca6",r.lineWidth=1.6,r.stroke()}for(let p=0;p<33;p++){const _=Me(e*1.32+xt(p)),y=1502+280*xt(p+44)+90*_,E=1020-(y-1500)*.47-180*_;rn(r,y,E,y+10,E-13,2,"#ffc46adc")}for(let p=0;p<12;p++)ce(r,1650+p*14+pt(e*6+p)*23,900-p*27,45,80,"#fff1d637");rn(r,804,932,921,853,4,"#ffdc85");for(let p=0;p<30;p++){const _=715+p*9,y=803-p*5+12*pt(p+e*3);rn(r,y,_,y+47*xt(p),_,3,"#ffab5759")}r.restore()}}const U2=[[82,118,1.2],[128,72,1.3],[218,124,1],[335,58,1.4],[412,56,1.2],[538,44,1.3],[582,84,1.2],[674,48,1.5],[748,138,1.1],[798,42,1.3],[842,62,1.4],[1156,52,1.3],[1834,92,1.1],[272,232,1],[616,186,1.1],[1212,152,1]],L2=[[1790,298,6.8,"rgba(255,112,96,","rgba(255,196,178,"],[296,590,9.4,"rgba(138,224,255,","rgba(225,248,255,"]],N2=[[1274,598],[1398,566],[1522,710],[1178,638],[1400,860]],O2=[[[475,1072],[575,965],[685,882],[762,815],[838,762]],[[358,1082],[455,1004],[548,922],[635,860],[712,812]],[[588,1080],[695,985],[786,916],[864,855],[912,795]]],h0=[[[710,412],[728,336],[775,294],[828,304],[856,355],[852,422]],[[758,415],[774,328],[804,298],[826,352],[818,422]],[[352,470],[372,315],[455,310],[486,445],[618,515],[685,455]],[[1018,224],[1086,178],[1144,245],[1175,370],[1060,445],[986,488],[795,680]],[[142,760],[255,725],[292,608],[352,602],[388,705],[682,688],[630,775],[330,965]],[[1045,134],[972,85],[892,132],[894,248],[982,305],[1160,215],[1365,118],[1610,96],[1810,178]]];function c5(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(l);const u=Math.max(.75,s*.13);r.strokeStyle="rgba(234,247,255,0.9)",r.lineWidth=u,r.lineCap="round";for(let d=0;d<6;d++){const h=d*Ie/6,m=Be(h),g=pt(h);if(r.beginPath(),r.moveTo(0,0),r.lineTo(m*s,g*s),s>=4.2){const v=m*s*.58,p=g*s*.58,_=s*.34;r.moveTo(v,p),r.lineTo(v+Be(h+.62)*_,p+pt(h+.62)*_),r.moveTo(v,p),r.lineTo(v+Be(h-.62)*_,p+pt(h-.62)*_)}r.stroke()}ae(r,0,0,s*.22,s*.22,"rgba(255,253,245,0.95)"),r.restore()}function u5(r,e,i,s,l,u){const d=r.createRadialGradient(e,i,0,e,i,s);u?(d.addColorStop(0,"rgba(255,244,225,"+(l*.85).toFixed(3)+")"),d.addColorStop(.55,"rgba(240,234,245,"+(l*.42).toFixed(3)+")"),d.addColorStop(1,"rgba(220,235,255,0)")):(d.addColorStop(0,"rgba(232,246,255,"+(l*.85).toFixed(3)+")"),d.addColorStop(.52,"rgba(195,228,255,"+(l*.38).toFixed(3)+")"),d.addColorStop(1,"rgba(180,220,255,0)")),r.fillStyle=d,r.beginPath(),r.arc(e,i,s,0,Ie),r.fill()}function xo(r,e,i,s,l,u,d,h,m){r.save(),r.translate(e,i),r.rotate(u),r.globalAlpha=d;const g=r.createLinearGradient(-s,0,s,0);if(g.addColorStop(0,"rgba(180,232,255,0)"),g.addColorStop(.32,m),g.addColorStop(.5,h),g.addColorStop(.68,m),g.addColorStop(1,"rgba(180,232,255,0)"),r.fillStyle=g,r.beginPath(),r.moveTo(-s,0),r.quadraticCurveTo(0,-1.6,s,0),r.quadraticCurveTo(0,1.6,-s,0),r.closePath(),r.fill(),l>1){const v=r.createLinearGradient(0,-l,0,l);v.addColorStop(0,"rgba(255,245,210,0)"),v.addColorStop(.35,m),v.addColorStop(.5,h),v.addColorStop(.65,m),v.addColorStop(1,"rgba(255,245,210,0)"),r.fillStyle=v,r.beginPath(),r.moveTo(0,-l),r.quadraticCurveTo(1.3,0,0,l),r.quadraticCurveTo(-1.3,0,0,-l),r.closePath(),r.fill()}r.restore()}function P2(r,e,i,s=1,l=!1){const u=bt(.22,.44,e)*bt(4.65,3.85,e),d=Qe(0,1-i/.65),h=u*d*s;if(h<=.008)return;const m=l?0:bt(.24,.39,e)*bt(1.18,.48,e),g=l?1:1-.24*bt(.26,.5,e)*bt(4.3,3.6,e),v=[[1278.5,407.2,13.4,8.6,7.8,.1],[1346.5,415.4,14.2,8.5,8.2,.06]];for(const[p,_,y,E,T,M]of v){r.save(),r.translate(p,_),r.rotate(M),r.beginPath(),r.moveTo(-y,-.5),r.quadraticCurveTo(0,-E*1.95,y,-.5),r.quadraticCurveTo(0,E*2.15,-y,-.5),r.closePath(),r.clip();const S=r.createLinearGradient(0,-T,0,T*1.05);S.addColorStop(0,"rgba(42,26,8,"+(.94*h).toFixed(3)+")"),S.addColorStop(.3,"rgba(128,84,22,"+(.92*h).toFixed(3)+")"),S.addColorStop(.56,"rgba(232,182,74,"+(.94*h).toFixed(3)+")"),S.addColorStop(.78,"rgba(255,232,146,"+(.96*h).toFixed(3)+")"),S.addColorStop(.94,"rgba(170,236,255,"+(.92*h).toFixed(3)+")"),S.addColorStop(1,"rgba(54,84,112,"+(.85*h).toFixed(3)+")"),r.fillStyle=S,r.beginPath(),r.ellipse(0,.6,T*1.02,T*1.02,0,0,Ie),r.fill(),r.strokeStyle="rgba(24,30,46,"+(.88*h).toFixed(3)+")",r.lineWidth=1.25,r.beginPath(),r.ellipse(0,.6,T*.99,T*.99,0,0,Ie),r.stroke(),r.save(),r.globalCompositeOperation="lighter";const D=r.createRadialGradient(0,T*.42,.5,0,T*.42,T*.68);D.addColorStop(0,"rgba(255,246,196,"+(.72*h).toFixed(3)+")"),D.addColorStop(.6,"rgba(165,232,255,"+(.42*h).toFixed(3)+")"),D.addColorStop(1,"rgba(165,232,255,0)"),r.fillStyle=D,r.beginPath(),r.arc(0,T*.42,T*.68,0,Ie),r.fill(),r.globalAlpha=.72*h,r.strokeStyle="#ffefc2",r.lineWidth=.65,r.beginPath(),r.arc(0,.6,T*.62,0,Ie),r.stroke();for(let b=0;b<8;b++){const z=b*Ie/8+e*.52;rn(r,Be(z)*T*.4,.6+pt(z)*T*.4,Be(z)*T*.84,.6+pt(z)*T*.84,.5,b%2===0?"#ffeeb8":"#b8ecff")}r.globalCompositeOperation="source-over",r.globalAlpha=.96*h,ae(r,0,.6,T*.34*g,T*.41*g,"#09101d"),ae(r,0,.6,T*.37*g,T*.44*g,"rgba(255,222,126,"+(.82*h).toFixed(3)+")",.65);const C=r.createLinearGradient(0,-T,0,-T*.12);if(C.addColorStop(0,"rgba(16,12,18,"+(.62*h).toFixed(3)+")"),C.addColorStop(1,"rgba(16,12,18,0)"),r.fillStyle=C,r.fillRect(-y,-E*1.2,y*2,E*1.1),ae(r,-T*.36,-T*.3,1.8,1.5,"rgba(255,254,248,0.98)"),ae(r,T*.34,T*.36,.95,.85,"rgba(205,244,255,0.94)"),r.restore(),r.restore(),!l){r.save(),r.globalCompositeOperation="lighter";const b=22+m*72,z=5+m*14;xo(r,p,_+.6,b,z,M+.03,(.46+.46*m)*h,"rgba(255,250,230,0.96)","rgba(244,202,102,0.58)"),xo(r,p-2.4,_-2,9+m*15,9+m*15,M+.78,(.32+.38*m)*h,"rgba(235,252,255,0.92)","rgba(155,228,255,0.48)"),ce(r,p,_+1.5,T*1.28,T*1.15,"rgba(248,208,112,"+(.16*h).toFixed(3)+")"),r.restore()}}}function f5(r,e){if(e<=.005)return;const i=[[1278,407,13.5,9.2,.1,"#ab9591","#3d2f2e"],[1346,415,14.5,8.8,.06,"#ac9797","#392b2c"]];for(const[s,l,u,d,h,m,g]of i){if(r.save(),r.translate(s,l),r.rotate(h),r.beginPath(),r.moveTo(-u,-1),r.quadraticCurveTo(0,-d*2.15,u,-1),r.quadraticCurveTo(0,d*(-1.95+3.7*e),-u,-1),r.fillStyle=m,r.fill(),e>.35){const v=(e-.35)/.65;r.beginPath(),r.moveTo(-u*.9,1.5),r.quadraticCurveTo(0,d*1.45,u*.9,1.5),r.quadraticCurveTo(0,d*(1.45-.85*v),-u*.9,1.5),r.fillStyle=m,r.fill()}r.beginPath(),r.moveTo(-u*1.02,-.8),r.quadraticCurveTo(0,d*(-1.85+3.55*e),u*1.02,-.5),r.lineWidth=1.95,r.lineCap="round",r.strokeStyle=g,r.stroke(),r.restore()}}function h5(r,e,i,s,l,u,d,h,m,g,v,p,_){let y=0;if(!_)if(l>=0)l>=.12&&l<=.32?y=bt(.12,.2,l)*bt(.32,.24,l):l>=4.55&&l<=4.88&&(y=bt(4.55,4.65,l)*bt(4.88,4.71,l));else{const D=e%37,C=[4.8,12.6,21.9,31.4];for(const b of C){const z=D-b;if(z>=0&&z<=.285){y=bt(0,.085,z)*bt(.285,.13,z);break}}}if(l>=0)if(_){const D=bt(0,.32,l)*bt(1.1,.68,l);D>0&&P2(r,.75,0,D,!0)}else P2(r,l,y,1,!1);if(y>.01&&f5(r,y),y<.2&&l<0&&!_){const D=.1+.08*pt(e*.85);r.save(),r.globalCompositeOperation="lighter";for(const[C,b]of[[1278,410],[1346,418]])ce(r,C,b,7.5,4.5,"rgba(165,232,255,"+D.toFixed(3)+")"),ae(r,C-2.6,b-4.8,1.2,1.2,"rgba(240,252,255,"+(.28+.22*pt(e*1.1+C)).toFixed(3)+")");r.restore()}if(!_){r.save(),r.globalCompositeOperation="lighter";for(let C=0;C<U2.length;C++){const[b,z,H]=U2[C],R=.22+.58*(.5+.5*pt(e*(1.1+C%5*.35)+C*2.3));ae(r,b,z,H,H,"rgba(232,244,255,"+R.toFixed(3)+")"),R>.68&&H>1.25&&xo(r,b,z,5.5,5.5,0,(R-.62)*1.4,"#ffffff","rgba(195,232,255,0.5)")}const D=e%21;if(D>4.2&&D<5.35){const C=(D-4.2)/1.15,b=145+C*395,z=52+C*112,H=pt(fe*C)*.72,R=r.createLinearGradient(b-95,z-27,b,z);R.addColorStop(0,"rgba(205,238,255,0)"),R.addColorStop(.7,"rgba(225,244,255,"+(H*.45).toFixed(3)+")"),R.addColorStop(1,"rgba(255,253,245,"+H.toFixed(3)+")"),r.strokeStyle=R,r.lineWidth=1.45,r.beginPath(),r.moveTo(b-95,z-27),r.lineTo(b,z),r.stroke(),ae(r,b,z,1.8,1.8,"rgba(255,253,245,"+H.toFixed(3)+")")}for(let C=0;C<L2.length;C++){const[b,z,H,R,V]=L2[C],N=(e+C*2.4)%H,w=N<1.35?pt(fe*N/1.35):0,q=.14+.68*w*w;ce(r,b,z,13+w*10,13+w*10,R+(q*.52).toFixed(3)+")"),ae(r,b,z,1.6+w*.9,1.6+w*.9,V+(.35+q*.62).toFixed(3)+")")}r.restore()}const E=Qe(d,u*.85),T=_?.25:.34+.18*pt(e*.88)+E*.62;if(r.save(),r.globalCompositeOperation="lighter",ce(r,1018,114,11+E*10,8+E*7,"rgba(255,176,56,"+Math.min(.95,T).toFixed(3)+")"),ae(r,1018,114,2.5+E*1.1,2.2+E*.8,"rgba(255,244,198,"+Math.min(1,.55+T*.5).toFixed(3)+")"),xo(r,1018,114,18+E*54,5+E*12,-.08,Math.min(.92,.26+E*.72),"rgba(255,248,214,0.95)","rgba(255,168,52,0.58)"),r.restore(),!_){const D=p?5:10;for(let C=0;C<D;C++){const b=Me(s*(.08+.04*xt(C+12))+xt(C+5)),z=885+xt(C+3)*680+b*115,H=88+xt(C+19)*175+b*32+pt(e*.95+C)*9,R=pt(fe*b);if(C%3===0){r.save(),r.globalCompositeOperation="lighter";const V=R*(.34+E*.52);ae(r,z,H,1.35,1.35,"rgba(255,204,112,"+V.toFixed(3)+")"),r.restore()}else r.save(),r.translate(z,H),r.rotate(e*.7+C),r.fillStyle="rgba(14,17,26,"+(R*.55).toFixed(3)+")",r.fillRect(-2.4,-1,4.8,2),r.restore()}if(d>.06){const C=h0[h0.length-1];r.save(),r.globalCompositeOperation="lighter";for(let b=0;b<C.length-1;b++){const z=b/(C.length-1),H=Math.exp(-(((z-(1-d))*3.6)**2)),R=d*(.16+.78*H);rn(r,C[b][0],C[b][1],C[b+1][0],C[b+1][1],1.4+H*1.4,"rgba(255,206,108,"+R.toFixed(3)+")")}r.restore()}}if(!_){const D=p?4:8;for(let z=0;z<D;z++){const H=Me(s*(.048+.028*xt(z+81))+z/D),R=z>=D/2,V=R?540+H*640:-140+H*1240,N=R?265+z%4*78+pt(e*.45+z)*10:695+z%4*68+pt(e*.36+z)*14,w=pt(fe*H)*(R?.115:.095);ce(r,V,N,R?115:195,R?14:30,"rgba(210,232,250,"+w.toFixed(3)+")")}const C=Qe(0,pt(e*.56)*pt(e*.21)),b=Qe(C*.46,u*.9);if(b>.05||h>.03){const z=Me(e*.14),H=1-h;r.save(),r.globalCompositeOperation="lighter",r.lineCap="round",r.lineJoin="round";for(let R=0;R<O2.length;R++){const V=O2[R];for(let N=0;N<V.length-1;N++){const w=N/(V.length-1),q=Math.exp(-(((w-z)*3.8)**2)),ct=Math.exp(-(((w-H)*4.2)**2)),W=Math.min(.95,b*(.2+.68*q)+h*(.16+.78*ct));if(W<.04)continue;const K=Qe(q*b,ct*h);rn(r,V[N][0],V[N][1],V[N+1][0],V[N+1][1],1.3+K*1.6,u>.25?"rgba(242,248,255,"+W.toFixed(3)+")":"rgba(186,230,255,"+W.toFixed(3)+")")}}r.restore()}}if(!_&&l<0){const D=e%9.6;if(D>1.2&&D<2.85){const C=(D-1.2)/1.65,b=pt(fe*C)*.19,z=1299+C*38,H=460+C*7-pt(C*fe)*6;ce(r,z,H,13+C*22,8+C*13,"rgba(228,242,255,"+b.toFixed(3)+")")}}if(!_){const D=e%7.6;if(D<.95){const C=__(e/7.6)%N2.length,[b,z]=N2[C],H=pt(fe*D/.95)*.88;r.save(),r.globalCompositeOperation="lighter",xo(r,b,z,15,15,.15,H,"#f4fffc","rgba(128,255,222,0.72)"),ce(r,b,z,12,12,"rgba(155,255,232,"+(H*.55).toFixed(3)+")"),r.restore()}}if(!_){const D=p?26:54,b=D+(p?44:92);for(let R=0;R<b;R++){const V=R>=D,N=V?.115+.075*xt(R+3):.055+.038*xt(R+7),q=Me(i*N+xt(R+11))*1160-35,ct=V?30*pt(i*(1.25+xt(R+5))+R*2.1)+12*Be(i*2.1+R*1.4):12*pt(i*(.95+xt(R+5))+R*1.9),W=Me(xt(R)+s*(V?.032:.013))*2060-70+ct,K=(W-1312)/128,X=(q-412)/104;if(K*K+X*X<1)continue;const B=V?1.85+xt(R+17)*2.45:.85+xt(R+23)*.85,F=V?.55+xt(R+29)*.38:.28+xt(R+31)*.26,P=R%6===0?"rgba(255,244,224,"+F.toFixed(3)+")":"rgba(232,246,255,"+F.toFixed(3)+")";ae(r,W,q,B,B,P),V&&B>3.2&&ce(r,W,q,B*2.4,B*2.4,"rgba(215,240,255,"+(F*.24).toFixed(3)+")")}const z=p?9:22;for(let R=0;R<z;R++){const V=Me(i*(.125+.055*xt(R+41))+xt(R+53)),N=V*1180-45,w=Me(xt(R+61)+s*.042)*2080-80+pt(i*1.5+R*1.7)*44,q=Math.hypot((w-1312)/205,(N-412)/180),ct=pn((q-.85)/.42);if(ct<=.02)continue;r.save(),r.globalAlpha=pt(fe*V)*.84*ct;const W=5.2+xt(R+71)*4.8;c5(r,w,N,W,i*(.75+xt(R))+R),ce(r,w,N,W*2.1,W*2.1,"rgba(202,236,255,0.24)"),r.restore()}const H=p?5:10;for(let R=0;R<H;R++){const V=Me(i*(.165+.06*xt(R+91))+xt(R+97)),N=V*1240-80,w=Me(xt(R+103)+s*.062)*2140-110+pt(i*1.15+R*2.4)*58,q=Math.hypot((w-1345)/280,(N-505)/300),ct=pn((q-.85)/.5);if(ct<=.02)continue;const W=17+xt(R+109)*23,K=pt(fe*V)*(.21+xt(R+113)*.15)*ct;u5(r,w,N,W,K,R%4===0)}}if(!_&&v.length){r.save(),r.globalCompositeOperation="lighter";for(const D of v){const C=Qe(0,1-D.age/.55)*.52;if(C<=.02)continue;const b=1.6+(1-D.age/.55)*1.4;ae(r,D.x,D.y,b,b,"rgba(225,244,255,"+C.toFixed(3)+")"),ce(r,D.x,D.y,7,7,"rgba(182,226,255,"+(C*.55).toFixed(3)+")")}r.restore()}if(!_)for(const D of g){const C=pn(D.age/1.05);if(C>=1)continue;const b=pt(fe*C)*(1-C*.25);r.save(),r.globalCompositeOperation="lighter";const z=16+C*(D.zone==="moon"?115:D.zone==="serpent"?98:82);r.globalAlpha=b*.72,ae(r,D.x,D.y,z,z,D.zone==="serpent"?"#ffcf78":D.zone==="moon"?"#f2f8ff":"#bceaff",1.25*(1-C*.5)),C<.35&&xo(r,D.x,D.y,36*(1-C/.35),18*(1-C/.35),D.x*.03,(1-C/.35)*.85,"#ffffff",D.zone==="serpent"?"rgba(255,204,112,0.65)":"rgba(180,235,255,0.65)");for(let H=0;H<10;H++){const R=H*Ie/10+D.x*.017+(H%2?.14:-.11),V=12+C*(54+H%4*24),N=D.x+Be(R)*V+C*C*28,w=D.y+pt(R)*V+C*C*18,q=(2.6+H%3*1.4)*(1-C*.45);r.save(),r.translate(N,w),r.rotate(R+C*4.5),r.fillStyle=H%3===0?"rgba(255,242,196,"+(b*.88).toFixed(3)+")":"rgba(206,242,255,"+(b*.88).toFixed(3)+")",r.beginPath(),r.moveTo(0,-q),r.lineTo(q*.55,q*.25),r.lineTo(-q*.45,q*.75),r.closePath(),r.fill(),r.restore()}r.restore()}if(l<0||_)return;if(l>=.4&&l<=1.7){const D=pn((l-.4)/1.25),C=24+D*980,b=pt(fe*D)*(1-D*.3)*.72;r.save(),r.globalCompositeOperation="lighter",ae(r,1312,411,C,C*.82,"rgba(232,246,255,"+b.toFixed(3)+")",1.8*(1-D*.5)),ae(r,1312,411,C*.94,C*.77,"rgba(255,232,164,"+(b*.62).toFixed(3)+")",1),r.restore()}const M=bt(.55,1.05,l)*bt(3.85,3.15,l);if(M>.01){r.save(),r.globalCompositeOperation="lighter",r.translate(1312,411);for(const[D,C,b,z,H]of[[188,.24,4,1.15,"rgba(225,244,255,"],[246,-.15,6,.95,"rgba(255,236,176,"]]){r.strokeStyle=H+(.58*M).toFixed(3)+")",r.lineWidth=z;for(let R=0;R<b;R++){const V=R*Ie/b+l*C;r.beginPath(),r.arc(0,0,D,V,V+Ie/b*.58),r.stroke()}for(let R=0;R<24;R++){const V=R*Ie/24+l*C,N=R%6===0,w=D-(N?11:4.5);rn(r,Be(V)*w,pt(V)*w,Be(V)*D,pt(V)*D,N?1.45:.72,N?"rgba(255,236,174,"+(.78*M).toFixed(3)+")":"rgba(188,232,255,"+(.48*M).toFixed(3)+")")}}r.restore()}if(l>=.68&&l<=2.35){const C=1320-pn((l-.68)/1.48)*1240,b=pt(fe*pn((l-.68)/1.67));r.save(),r.globalCompositeOperation="lighter";for(const z of h0)for(let H=0;H<z.length-1;H++){const R=(z[H][0]+z[H+1][0])*.5,V=Math.abs(R-C),N=Math.exp(-((V/175)**2))*b;N<.05||(rn(r,z[H][0],z[H][1],z[H+1][0],z[H+1][1],1.25,"rgba(255,236,172,"+(.72*N).toFixed(3)+")"),ae(r,z[H][0],z[H][1],2.3,2.3,"rgba(196,240,255,"+(.82*N).toFixed(3)+")"))}r.restore()}const S=bt(1.45,1.95,l)*bt(3.65,3.05,l);if(S>.01){if(r.save(),r.globalCompositeOperation="lighter",m==="zihang")for(let D=0;D<28;D++){const C=Me((l-1.45)*.92+xt(D+88)),b=240+xt(D+14)*760+C*58,z=860-xt(D+26)*260-C*125;r.globalAlpha=pt(fe*C)*S*.88,rn(r,b,z,b+6,z-11,1.75,D%3?"#8be8ff":"#fff3c4")}else if(m==="mingfei"){const D=pn((l-1.55)/1.75);if(D>0&&D<1){r.save(),r.globalAlpha=pt(fe*D)*S*.78;const C=160+D*680,b=365-D*175-pt(fe*D)*42;r.translate(C,b),r.scale(76,76),r.rotate(-.24);const z=pt(l*9.5)*.48;r.strokeStyle="#dff6ff",r.lineWidth=.032,r.beginPath(),r.moveTo(-.48,-z),r.quadraticCurveTo(-.15,-.25-z*.5,0,0),r.quadraticCurveTo(.18,-.22-z*.6,.5,-z*.85),r.stroke(),ce(r,0,0,.58,.34,"rgba(195,238,255,0.48)"),r.restore()}}else if(m==="erii")for(let D=0;D<24;D++){const C=Me((l-1.45)*.62+xt(D+131)),b=190+xt(D+44)*860+C*125+pt(l*2.4+D)*18,z=180+xt(D+62)*620+C*75,H=pt(fe*C)*S*.85;H<=.02||(r.save(),r.translate(b,z),r.rotate(l*1.6+D*.9),r.scale(1,.48+.52*Math.abs(Be(l*2.1+D))),r.fillStyle=D%3===0?"rgba(255,214,232,"+H.toFixed(3)+")":"rgba(198,240,255,"+H.toFixed(3)+")",r.beginPath(),r.moveTo(0,-8),r.bezierCurveTo(6.5,-5,7,4,0,8),r.bezierCurveTo(-7,4,-6.5,-5,0,-8),r.fill(),r.restore())}r.restore()}if(l>=3.25&&l<=4.55){const D=pn((l-3.25)/1.3);r.save(),r.globalCompositeOperation="lighter";for(let C=0;C<(p?28:58);C++){const b=110+xt(C+9)*1680,z=90+xt(C+15)*900;if(b>1120&&b<1610&&z>240&&z<1040)continue;const H=190+xt(C+21)*310,R=42+xt(C+33)*125,V=b+H*D*D,N=z+R*D,w=bt(0,.14,D)*(1-D)*.92;if(w<=.02)continue;const q=2.6+xt(C+47)*4.4;r.save(),r.translate(V,N),r.rotate(D*6.5+C*1.3),r.fillStyle=C%3===0?"rgba(255,241,196,"+w.toFixed(3)+")":C%5===0?"rgba(222,206,255,"+w.toFixed(3)+")":"rgba(206,242,255,"+w.toFixed(3)+")",r.beginPath(),r.moveTo(0,-q),r.lineTo(q*.62,q*.1),r.lineTo(-q*.35,q*.85),r.closePath(),r.fill(),r.restore()}r.restore()}}const z2=["Sakura 最好了。","世界很温柔。","04.24 世界上最暖和的地方在天空树的顶上","我们都是小怪兽","Sakura & 绘梨衣のDuck"],B2=[[795,528,.4],[836,542,1.3],[884,518,2.1],[922,554,.8],[962,535,3],[1018,560,1.7],[1066,512,2.6],[1198,548,.5],[1242,526,2.9],[1284,564,1.1],[1336,532,3.6],[1385,556,2.2],[1432,524,.9],[1488,568,2.7],[1536,544,1.5],[1594,578,3.2],[1642,552,.3],[1715,594,2],[855,612,1.8],[948,628,3.4],[1262,624,.7],[1362,636,2.4],[1468,618,1.2],[1568,642,3.8]];function d5(r,e,i,s,l,u){const d=l-i,h=u-s,m=d*d+h*h;if(m<1e-4)return(r-i)*(r-i)+(e-s)*(e-s);const g=pn(((r-i)*d+(e-s)*h)/m),v=i+g*d,p=s+g*h;return(r-v)*(r-v)+(e-p)*(e-p)}let zu=null;function p5(){if(zu||typeof document>"u")return zu;const r=(i,s,l,u)=>{const d=document.createElement("canvas");d.width=64,d.height=64;const h=d.getContext("2d"),m=g=>{h.beginPath(),u?(h.moveTo(-18*g,2*g),h.bezierCurveTo(-10*g,-12*g,11*g,-11*g,19*g,-1*g),h.bezierCurveTo(11*g,10*g,-7*g,12*g,-18*g,2*g)):(h.moveTo(-19*g,3*g),h.bezierCurveTo(-9*g,-11*g,10*g,-11*g,19*g,-3*g),h.lineTo(13*g,0),h.lineTo(18*g,5*g),h.bezierCurveTo(8*g,11*g,-10*g,11*g,-19*g,3*g)),h.closePath()};h.save(),h.translate(32,32),h.rotate(u?-.35:-.22);for(const[g,v,p]of[[1.48,l,.14],[1.3,s,.24],[1.1,s,.38],[.86,i,.58]])h.globalAlpha=p,h.fillStyle=v,m(g),h.fill();return h.restore(),d},e=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const s=i.getContext("2d"),l=s.createRadialGradient(24,24,1,24,24,22);return l.addColorStop(0,"rgba(255,232,175,0.92)"),l.addColorStop(.28,"rgba(255,126,58,0.58)"),l.addColorStop(.65,"rgba(218,56,28,0.18)"),l.addColorStop(1,"rgba(218,56,28,0)"),s.fillStyle=l,s.fillRect(0,0,48,48),i};return zu={pinkBokeh:r("rgba(255,192,204,0.88)","rgba(255,148,168,0.68)","rgba(255,134,158,0.45)",!1),crimsonBokeh:r("rgba(255,58,92,0.92)","rgba(220,16,52,0.72)","rgba(180,8,42,0.45)",!0),emberBokeh:e()},zu}function Rl(r,e,i,s,l,u,d,h=1){if(d<=.015)return;r.save(),r.globalAlpha=d,r.translate(e,i),r.rotate(u),r.scale(h*s,s);const m=bt(-.42,.34,Be(l*.155)),g=pt(l)*.82*m+.32+.14*(1-m);for(const v of[-1,1]){r.save(),r.scale(v,1),r.rotate(.08*Be(l));const p=-g*.54;r.beginPath(),r.moveTo(0,-.02),r.bezierCurveTo(.18,p*.65,.42,p*1.08,.66,p*.94),r.quadraticCurveTo(.56,p*.72+.06,.45,p*.55+.08),r.quadraticCurveTo(.32,p*.36+.09,.18,.07),r.quadraticCurveTo(.08,.09,0,.05),r.closePath();const _=r.createLinearGradient(0,.06,.56,p);v===1?(_.addColorStop(0,"#f4d2cc"),_.addColorStop(.55,"#fff4e6"),_.addColorStop(1,"#fffaf0")):(_.addColorStop(0,"#c78c9c"),_.addColorStop(.65,"#f2c7c2"),_.addColorStop(1,"#ffe6d4")),r.fillStyle=_,r.fill(),r.strokeStyle="rgba(255,236,198,0.85)",r.lineWidth=.014,r.stroke(),r.restore()}r.fillStyle="#ffeae0",r.beginPath(),r.moveTo(-.28,.11),r.lineTo(-.22,.19),r.lineTo(.05,.03),r.closePath(),r.fill(),ae(r,-.01,.025,.135,.048,"#fff2e6"),ae(r,.125,-.018,.04,.036,"#fff7ed"),rn(r,.16,-.022,.205,-.014,.015,"#e8a268"),r.restore()}function E_(r,e,i,s,l,u,d,h){r.save(),r.translate(e,i),r.rotate(l),r.scale(1.18,.32+.68*Math.abs(u)),r.fillStyle=d,r.beginPath(),r.moveTo(-s*.92,s*.12),r.bezierCurveTo(-s*.45,-s*.72,s*.48,-s*.64,s*.96,-s*.06),r.bezierCurveTo(s*.52,s*.56,-s*.35,s*.66,-s*.92,s*.12),r.closePath(),r.fill(),h&&(r.strokeStyle=h,r.lineWidth=.8,r.stroke()),r.restore()}function F2(r,e,i,s,l,u,d,h,m){r.save(),r.translate(e,i),r.rotate(l);const g=.36-.04*d+(.64+.04*d)*Math.abs(u);r.scale(1,g),r.fillStyle=h,r.beginPath();const v=(.85-.35*d)*s,p=(.88-.38*d)*s,_=(.24-.2*d)*s,y=(-.58-.54*d)*s,E=(.95+.13*d)*s;r.moveTo(0,E),r.bezierCurveTo(v,s*.45,p,-s*.55,_,-s*.94),r.lineTo(0,y),r.lineTo(-_,-s*.94),r.bezierCurveTo(-p,-s*.55,-v,s*.45,0,E),r.closePath(),r.fill(),m&&(r.strokeStyle=m,r.lineWidth=.85,r.stroke()),r.restore()}function m5(r,e,i,s,l,u,d,h){r.save(),r.translate(e,i),r.rotate(l),r.scale(1,.36+.64*Math.abs(u)),r.fillStyle=d,r.beginPath(),r.moveTo(0,s*.95),r.bezierCurveTo(s*.85,s*.45,s*.88,-s*.55,s*.24,-s*.92),r.lineTo(0,-s*.58),r.lineTo(-s*.24,-s*.92),r.bezierCurveTo(-s*.88,-s*.55,-s*.85,s*.45,0,s*.95),r.closePath(),r.fill(),r.restore()}function g5(r,e,i){const s=e%6.2,l=!i&&s>5.78&&s<6.08?Math.sin((s-5.78)/.3*fe):0,u=Qe(0,1-l/.62);if(u>.02){r.save(),r.globalCompositeOperation="lighter";const d=(.48+.52*pt(e*1.85))*u;for(const[h,m,g,v]of[[542,369,13,10],[611,365,10,10]])r.save(),r.beginPath(),r.ellipse(h,m,g,v,0,0,Ie),r.clip(),ce(r,h-g*.08,m+v*.34,g*.85,v*.52,"rgba(255,216,158,"+(.34*d).toFixed(3)+")"),ae(r,h-g*.24,m-v*.2,1.8,1.8,"rgba(255,248,236,"+(.58*u).toFixed(3)+")"),r.restore();r.restore()}if(l>.04){r.save();for(const[d,h,m,g]of[[542,368,17,13],[611,364,13,12]]){const v=h-g+l*g*2.02;r.save(),r.beginPath(),r.ellipse(d,h,m+1,g+1,0,0,Ie),r.clip(),r.fillStyle="rgba(232,188,176,"+(.94*l).toFixed(3)+")",r.fillRect(d-m-2,h-g-2,(m+2)*2,v-(h-g-2)),r.strokeStyle="rgba(84,32,48,"+(.86*l).toFixed(3)+")",r.lineWidth=2.1,r.beginPath(),r.moveTo(d-m,v-1.5),r.quadraticCurveTo(d,v+2.5,d+m,v-1.2),r.stroke(),r.restore()}r.restore()}}function v5(r,e,i,s,l,u,d,h,m,g,v,p,_,y,E,T,M,S,D,C,b,z,H,R,V){const N=p5(),w=b>.05?Math.max(0,1-b*1.4):1,q=z>.005?1-bt(.02,.38,z):1,ct=w*q;if(s===0&&(ct>.02||m.length>0)){if(ct>.02){r.save(),r.globalAlpha=ct,r.save(),r.globalCompositeOperation="lighter";const W=.76+.24*pt(e*.68);ce(r,1473,310,360,270,"rgba(255,212,146,"+(.12*W).toFixed(3)+")");const K=[[2.68,920,145,.072,0],[2.84,1100,195,.095,1.3],[2.98,980,125,.064,2.7],[2.54,780,105,.048,4.1]];for(const[P,k,it,ht,Et]of K){const Zt=.68+.32*pt(e*.52+Et);r.save(),r.translate(1473,310),r.rotate(P+pt(e*.18+Et)*.012);const L=r.createLinearGradient(0,0,k,0);L.addColorStop(0,"rgba(255,226,172,"+(ht*Zt).toFixed(3)+")"),L.addColorStop(.52,"rgba(255,180,144,"+(ht*.52*Zt).toFixed(3)+")"),L.addColorStop(1,"rgba(255,158,157,0)"),r.fillStyle=L,r.beginPath(),r.moveTo(0,-it*.22),r.lineTo(k,-it),r.lineTo(k,it*.92),r.lineTo(0,it*.24),r.closePath(),r.fill(),r.restore()}const X=.35+.65*Math.pow(.5+.5*pt(e*1.9),3);ce(r,1134,42,16,16,"rgba(255,96,92,"+(.55*X).toFixed(3)+")"),ae(r,1134,42,2.8,2.8,"rgba(255,218,200,"+(.85*X).toFixed(3)+")");const B=.65+.35*pt(e*1.15);if(ce(r,1138,432,88,36,"rgba(255,196,136,"+(.14*B+p*.26).toFixed(3)+")"),p>.01){const P=670-(1-p)*635;ce(r,1136,P,92,115,"rgba(244,148,255,"+(.34*p).toFixed(3)+")"),ce(r,1136,P+40,66,75,"rgba(255,216,144,"+(.28*p).toFixed(3)+")")}for(let P=0;P<B2.length;P++){const[k,it,ht]=B2[P],Et=.28+.72*(.5+.5*pt(e*(1.2+P%5*.24)+ht));ce(r,k,it,5.5,4.2,"rgba(255,214,142,"+(.26*Et).toFixed(3)+")"),ae(r,k,it,1.25,1.25,"rgba(255,244,210,"+(.64*Et).toFixed(3)+")")}if(!V){const P=R?18:34;for(let k=0;k<P;k++){const it=Me(e*(.018+xt(k+7)*.02)+xt(k+13)),ht=Me(xt(k+19)+e*(.008+xt(k+23)*.012))*1920,Et=80+xt(k+29)*860-pt(e*.9+k)*18,Zt=Math.hypot(ht-575,Et-368),L=bt(75,165,Zt),j=pt(fe*it)*(.22+.26*xt(k+37))*L;if(j<=.02)continue;const yt=1.4+xt(k+41)*2.6;ce(r,ht,Et,yt*3.2,yt*3.2,"rgba(255,224,162,"+(j*.52).toFixed(3)+")"),ae(r,ht,Et,yt*.65,yt*.65,"rgba(255,248,225,"+j.toFixed(3)+")")}}const F=.14+.09*pt(e*2.1)+v*.54;if(ce(r,491,163,48+v*26,40+v*22,"rgba(255,228,128,"+(F*.64).toFixed(3)+")"),v>.04)for(let P=0;P<5;P++){const k=1-v,it=491+(P-2)*18+pt(k*6+P)*7,ht=132-k*(36+P*7),Et=pt(fe*k)*.92;ce(r,it,ht,9,9,"rgba(255,232,146,"+(Et*.55).toFixed(3)+")"),ae(r,it,ht,2.2,2.2,"rgba(255,252,232,"+Et.toFixed(3)+")")}r.restore()}if(!V){if(ct>.02){const K=R?4:7;for(let F=0;F<K;F++){const P=Me(e/18.5+F*.135+.08*xt(F+610)),k=820+P*1160+pt(F*3.1+P*4.5)*42,it=345-P*235+(F-3)*19+Be(P*3.8+F)*18,ht=bt(0,.14,P)*bt(1,.84,P)*.72*ct,Et=26+F%3*7;Rl(r,k,it,Et,F*2.4+e*8.6,-.22,ht,1)}const X=R?2:4;for(let F=0;F<X;F++){const P=Me(e/14.2+F*.24+.31),k=690+P*1320+pt(P*3.2+F*5)*34,it=415-P*315+(F-1.5)*36-pt(P*2.5+F)*22,ht=bt(160,260,Math.hypot(k-550,it-330)),Et=bt(0,.12,P)*bt(1,.86,P)*.88*ht*ct,Zt=44+F%2*14;Rl(r,k,it,Zt,F*3.7+e*9.8,-.24,Et,1)}const B=e%13.5;if(!R&&B>3.2&&B<5.6){const F=(B-3.2)/2.4,P=1960-F*920,k=275-F*265+pt(F*fe)*26,it=pt(F*fe)*.76*ct;Rl(r,P,k,128,e*8.2,.24,it,-1)}}const W=z>.005?1-bt(.16,.47,z):1;for(const K of m){const X=pn(K.age/K.life),B=bt(0,.09,X)*bt(1,.68,X)*.92*w*W;if(B<=.015)continue;const F=Math.atan2(K.vy,Math.abs(K.vx))*.55;Rl(r,K.x,K.y,K.size,K.phase+K.age*14.5,K.vx>=0?F:-F,B,K.vx>=0?1:-1)}for(const K of g){const X=pn(K.age/K.life),B=bt(0,.12,X)*(1-X)*.82*w*W;B<=.02||(r.save(),r.globalAlpha=B,r.translate(K.x,K.y),r.rotate(K.ang+pt(K.age*3.4+K.phase)*.45),r.fillStyle="#fff5e8",r.beginPath(),r.ellipse(0,0,9.5,2.7,0,0,Ie),r.fill(),r.restore())}}ct>.04&&(r.save(),r.globalAlpha=ct,g5(r,e,V),r.restore())}if(s===1&&!V&&w>.02){if(r.save(),r.globalCompositeOperation="lighter",M<.95){const W=z>.005?bt(.58,.9,z):1,K=(1-M)*W;if(K>.01&&T<1.35){const X=bt(.05,.35,T)*bt(1.35,.85,T)*K;for(let B=0;B<(R?8:16);B++){const F=Me(e*(.28+xt(B+620)*.2)+xt(B+631)),P=B%2===0?40+xt(B+641)*340:1480+xt(B+643)*400,k=1040-F*920,it=pt(fe*F)*.44*X;it<=.02||(ce(r,P,k,8,8,"rgba(255,48,82,"+(it*.55).toFixed(3)+")"),ae(r,P,k,1.6,1.6,"rgba(255,232,226,"+it.toFixed(3)+")"))}}if(T>=.98&&T<=2.92){const X=bt(.98,1.22,T)*bt(2.92,2.52,T)*K;for(let B=0;B<(R?10:20);B++){const F=Me(e*(.85+xt(B+653)*.55)+xt(B+661)),P=-80+F*2080+(xt(B+673)-.5)*260,k=960-F*860+(xt(B+683)-.5)*280,it=Math.hypot((P-960)/340,(k-540)/260),ht=bt(.45,1.15,it),Et=pt(fe*F)*.54*X*ht;Et<=.02||rn(r,P,k,P-28,k+14,B%3===0?1.85:1.2,B%3===0?"rgba(255,244,236,"+Et.toFixed(3)+")":"rgba(255,46,80,"+Et.toFixed(3)+")")}}}if(M>.01){for(const[X,B,F,P,k,it]of[[418,505,36,72,.4,"255,136,92"],[585,58,30,64,1.7,"255,52,126"],[1375,530,44,118,2.5,"228,118,255"],[1695,620,46,112,.9,"255,52,96"]]){const ht=.58+.42*pt(e*2.4+k)*Be(e*1.1+k);ce(r,X,B,F,P,"rgba("+it+","+(.14*ht*M).toFixed(3)+")")}const W=.62+.38*pt(e*1.55);ce(r,884,348,82,96,"rgba(255,68,108,"+(.12*W*M).toFixed(3)+")");const K=R?14:26;for(let X=0;X<K;X++){const B=Me(e*(.11+xt(X+55)*.09)+xt(X+71)),F=360+xt(X+83)*1160+B*180+pt(e*1.35+X*1.7)*24,P=990-B*920,k=Math.hypot((F-895)/160,(P-520)/210),it=bt(.45,1.05,k),ht=pt(fe*B)*(.28+.34*xt(X+109))*it*M;if(ht<=.02)continue;const Et=1.3+xt(X+121)*1.5;ce(r,F,P,Et*4.8,Et*4.8,X%4===0?"rgba(255,192,148,"+(ht*.48).toFixed(3)+")":"rgba(255,38,78,"+(ht*.54).toFixed(3)+")"),ae(r,F,P,Et*.72,Et*.72,"rgba(255,238,232,"+(ht*.92).toFixed(3)+")")}}r.restore()}if((s===2||_>.04)&&!V){if(r.save(),r.globalCompositeOperation="lighter",_>.04){for(let W=0;W<(R?22:44);W++){const K=Me(e*1.55+xt(W+301)),X=xt(W+311)*1920,B=K*1160-40,F=pt(fe*K)*_*.52;rn(r,X,B,X-4,B+44,1.35,W%3===0?"rgba(255,78,108,"+(F*.65).toFixed(3)+")":"rgba(156,210,255,"+F.toFixed(3)+")")}for(let W=0;W<(R?14:28);W++){const K=Me(e*(.65+xt(W+701)*.55)+xt(W+719)),X=xt(W+733)*1920+pt(e*4.5+W)*18,B=1120-K*1160,F=2.8+xt(W+743)*6.5,P=pt(fe*K)*_*.55;ae(r,X,B,F,F,"rgba(196,232,255,"+P.toFixed(3)+")",1.2),ae(r,X-F*.3,B-F*.3,F*.25,F*.25,"rgba(242,250,255,"+(P*.85).toFixed(3)+")")}}if(s===2){const W=Qe(D,bt(0,.14,E)),K=bt(3.95,3.1,S)*(1-D);if(D>.01){const B=D;for(const[F,P,k,it,ht,Et]of[[1040,1.92,920,165,.058,.2],[1160,1.99,980,210,.072,1.8],[910,1.88,840,135,.046,3.5]]){const Zt=.66+.34*pt(e*.56+Et);r.save(),r.translate(F,-35),r.rotate(P+pt(e*.19+Et)*.01);const L=r.createLinearGradient(0,0,k,0);L.addColorStop(0,"rgba(192,222,255,"+(ht*Zt*B).toFixed(3)+")"),L.addColorStop(.55,"rgba(156,194,242,"+(ht*.48*Zt*B).toFixed(3)+")"),L.addColorStop(1,"rgba(130,168,225,0)"),r.fillStyle=L,r.beginPath(),r.moveTo(0,-it*.28),r.lineTo(k,-it),r.lineTo(k,it*.94),r.lineTo(0,it*.28),r.closePath(),r.fill(),r.restore()}for(const[F,P,k,it]of[[848,175,28,.4],[1246,56,32,2.1],[1102,988,24,3.7]]){const ht=.45+.55*(.5+.5*pt(e*1.05+it));ce(r,F,P,k,k*.85,"rgba(255,196,128,"+(.16*ht*B).toFixed(3)+")")}for(let F=0;F<3;F++){const P=(e+F*1.62)%4.86,k=[395,825,1345][F]+pt(F*4.1+Math.floor((e+F*1.62)/4.86))*46,it=[988,972,966][F];if(P<.26){const ht=P/.26,Et=it-(1-ht*ht)*260,Zt=pt(ht*fe)*.48*B;rn(r,k+(1-ht)*14,Et-18,k+(1-ht)*8,Et,1.15,"rgba(204,232,255,"+Zt.toFixed(3)+")")}else if(P<2.45){const ht=(P-.26)/2.19;for(const Et of[0,.24]){const Zt=pn((ht-Et)/(1-Et));if(Zt<=0||Zt>=1)continue;const L=(1-Zt)*(1-Zt)*bt(0,.08,Zt)*.44*B,j=8+Zt*84;ae(r,k,it,j,j*.22,"rgba(206,228,255,"+L.toFixed(3)+")",1.25)}}}}for(const B of C){const F=pn(B.age/B.life);for(const P of[0,.22]){const k=pn((F-P)/(1-P));if(k<=0||k>=1)continue;const it=(1-k)*(1-k)*bt(0,.07,k)*.62,ht=10+k*B.maxRx;ae(r,B.x,B.y,ht,ht*.23,"rgba(216,236,255,"+it.toFixed(3)+")",1.4)}}const X=R?16:30;for(let B=0;B<X;B++){const F=Me(e*(.036+xt(B+401)*.028)+xt(B+419)),P=220+xt(B+431)*1460-F*115+pt(e*.82+B)*16,k=24+F*960,it=K<.8?bt(.62,1.18,Math.hypot((P-845)/215,(k-315)/175)):1,ht=pt(fe*F)*(.22+.3*xt(B+443))*Qe(.36,W)*(.55+.45*Qe(K,D*.75))*it;ht<=.02||(ce(r,P,k,6.4,6.4,"rgba(196,226,255,"+(ht*.54).toFixed(3)+")"),ae(r,P,k,1.45,1.45,"rgba(238,248,255,"+ht.toFixed(3)+")"))}if(K>.03){const B=R?8:16;for(let F=0;F<B;F++){const P=Me(e*(.14+xt(F+503)*.11)+xt(F+521)),k=140+xt(F+541)*1640+pt(e*1.4+F)*24,it=1055-P*310,ht=pt(fe*P)*.62*Qe(.35,W)*K;if(!(ht<=.02))if(N&&F%2===0){const Et=22+xt(F+557)*24;r.save(),r.globalAlpha=ht*.72,r.drawImage(N.emberBokeh,k-Et*.5,it-Et*.5,Et,Et),r.restore()}else ce(r,k,it,8.5,8.5,"rgba(255,112,56,"+(ht*.55).toFixed(3)+")"),ae(r,k,it,1.6,1.6,"rgba(255,218,162,"+ht.toFixed(3)+")")}}}r.restore()}if(H>.04&&H<.96&&!V){const W=bt(.04,.24,H)*bt(.96,.68,H);for(let K=0;K<4;K++){const X=pn((H-.02+K*.06)*1.18),B=620+K*245+pt(e*2+K)*32,F=820-X*720-K*32;Rl(r,B,F,46+K%2*16,e*10.5+K*2.1,-.35,W*.82,1)}}if(!V&&w>.02){const W=R?Math.min(54,l.length):l.length;for(let K=0;K<W;K++){const X=l[K];let B=X.layer===0?.52:X.layer===1?.86:.76;if(B*=w,s===0){const k=Math.hypot(X.x-575,X.y-368);B*=Ln(bt(64,162,k),1,bt(.05,.35,z))}else if(s===1){const k=z>.005?1-bt(.58,.98,z):0,it=bt(3.02,3.62,T);if(X.layer===2)if(K%2!==0){if(k<.03)continue;B*=k}else{const ht=Qe(k,Qe(it*.78,M*.78));if(ht<.03)continue;const Et=Math.hypot((X.x-905)/360,(X.y-490)/270);B*=ht*Ln(bt(.48,1.15,Et),1,k)}else if(K>=74){if(k<.02)continue;B*=k}else{const ht=.88*M,Et=Ln(ht,1,k);if(Et<.02)continue;const Zt=Math.hypot((X.x-905)/145,(X.y-445)/145);B*=Et*Ln(bt(.32,1.05,Zt),1,k)}}else if(s===2&&_<.05&&y<.05){const k=D>.05?16:7;if(K>=k)continue;const it=Math.hypot((X.x-845)/220,(X.y-320)/180);B*=(.38+.22*D)*bt(.55,1.15,it)}if(B<=.025)continue;const F=Be(X.phase+i*2.2),P=s===0?bt(.08,.4,z):s===1?1-bt(.05,.35,y):0;if(X.layer===2&&N&&s!==2){const k=X.size*Ln(2.75,3.2,P);r.save(),r.translate(X.x,X.y),r.rotate(X.ang),r.scale(1.12,.78+.22*Math.abs(F)),P<.98&&(r.globalAlpha=B*.62*(1-P),r.drawImage(N.pinkBokeh,-k*.5,-k*.5,k,k)),P>.02&&(r.globalAlpha=B*.85*P,r.drawImage(N.crimsonBokeh,-k*.5,-k*.5,k,k)),r.restore();continue}if(s===2&&y<.45){const k=bt(.08,.42,y),it=Math.round(Ln(235,X.tone===0||X.tone===1?255:232,k)),ht=Math.round(Ln(176,X.tone===0?214:X.tone===1?154:74,k)),Et=Math.round(Ln(192,X.tone===0?224:X.tone===1?168:98,k)),Zt=`rgba(${it},${ht},${Et},${(B*Ln(.8,1,k)).toFixed(3)})`;F2(r,X.x,X.y,X.size,X.ang,F,0,Zt)}else{const k=X.tone===0||X.tone===1?255:232,it=X.tone===0?214:X.tone===1?154:74,ht=X.tone===0?224:X.tone===1?168:98,Et=X.tone===0?248:X.tone===1?202:255,Zt=X.tone===0?26:X.tone===1?12:78,L=X.tone===0?64:X.tone===1?48:108,j=Math.round(Ln(k,Et,P)),yt=Math.round(Ln(it,Zt,P)),mt=Math.round(Ln(ht,L,P)),wt=`rgba(${j},${yt},${mt},${B.toFixed(3)})`,Yt=X.layer>=1?`rgba(255,${Math.round(Ln(238,214,P))},${Math.round(Ln(212,222,P))},${(B*Ln(.42,.35,P)).toFixed(3)})`:void 0;F2(r,X.x,X.y,X.size*Ln(1,1.12,P),X.ang,F,P,wt,Yt)}}}z>.01&&z<.99&&!V&&_5(r,e,z,N,R);for(const W of u){const K=pn(W.age/W.life),X=bt(0,.12,K)*(1-K)*.94*w;if(X<=.02)continue;const B=W.gold?"rgba(255,222,132,"+X.toFixed(3)+")":W.crimson?"rgba(255,34,62,"+X.toFixed(3)+")":"rgba(255,186,198,"+X.toFixed(3)+")";W.crimson?E_(r,W.x,W.y,W.size*1.1,W.ang,Be(W.age*7+W.size),B):m5(r,W.x,W.y,W.size,W.ang,Be(W.age*6+W.size),B)}if(d.length>0){r.save(),r.globalCompositeOperation="lighter";for(const W of d){const K=pn(W.age/.56),X=bt(0,.07,K)*(1-K)*(1-K);if(X<=.02)continue;const B=W.len*(.38+.62*bt(0,.2,K));r.save(),r.translate(W.x,W.y),r.rotate(W.ang);const F=13*(1-K*.65);r.fillStyle="rgba(255,24,58,"+(.48*X).toFixed(3)+")",r.beginPath(),r.moveTo(-B*.5,0),r.quadraticCurveTo(0,-F-12,B*.5,0),r.quadraticCurveTo(0,F-12,-B*.5,0),r.closePath(),r.fill();const P=3.2*(1-K*.55);r.fillStyle="rgba(255,246,238,"+(.96*X).toFixed(3)+")",r.beginPath(),r.moveTo(-B*.46,0),r.quadraticCurveTo(0,-P-12,B*.46,0),r.quadraticCurveTo(0,P-12,-B*.46,0),r.closePath(),r.fill(),r.restore();const k=14+K*82;ae(r,W.x,W.y,k,k*.62,"rgba(255,82,110,"+(.52*X).toFixed(3)+")",1.4)}r.restore()}if(h.length>0&&s===0&&w>.2){r.save(),r.font='500 22px "Noto Serif SC", "Songti SC", Georgia, serif',r.textAlign="center";for(const W of h){const K=pn(W.age/2.2),X=bt(0,.18,K)*bt(1,.64,K)*.92*w;if(X<=.02)continue;const B=W.y-K*44;r.shadowColor="rgba(42,12,24,"+(X*.85).toFixed(3)+")",r.shadowBlur=12,r.fillStyle="rgba(255,244,226,"+X.toFixed(3)+")",r.fillText(W.text,W.x,B)}r.restore()}}function Ln(r,e,i){return r+(e-r)*i}function _5(r,e,i,s,l){const u=l?24:46;for(let m=0;m<u;m++){const g=xt(m+901)*.44,v=(i*1.44-g)/.88;if(v<=0||v>=1)continue;const p=(xt(m+919)-.5)*1420,_=-320+v*2680,y=pt(v*6.4+e*1.8+xt(m+937)*Ie)*(36+38*xt(m+947)),E=960+(_-1020)*.81+(p+y)*.586,T=544-(_-1020)*.586+(p+y)*.81;if(E<-90||E>2010||T<-90||T>1180)continue;const M=bt(0,.14,v)*bt(1,.82,v)*(.72+.24*xt(m+953));if(M<=.02)continue;const S=14+xt(m+967)*20,D=-.58+pt(v*5.2+m)*.85+v*(xt(m+977)-.5)*5.4,C=Be(v*9.5+xt(m+983)*Ie),b=bt(.04,.34,i),z=Math.round(Ln(255,m%3===1?198:252,b)),H=Math.round(Ln(138,m%3===0?22:m%3===1?10:68,b)),R=Math.round(Ln(162,m%3===0?58:m%3===1?44:102,b)),V=`rgba(${z},${H},${R},${M.toFixed(3)})`,N=`rgba(255,222,226,${(M*.38).toFixed(3)})`;E_(r,E,T,S,D,C,V,N)}if(s){const m=l?14:28;for(let g=0;g<m;g++){const v=.04+xt(g+1013)*.42,p=(i*1.38-v)/.82;if(p<=0||p>=1)continue;const _=(xt(g+1031)-.5)*1260,y=-380+p*2780,E=pt(p*4.2+g*1.9)*44,T=960+(y-1010)*.81+(_+E)*.586,M=544-(y-1010)*.586+(_+E)*.81,S=bt(0,.16,p)*bt(1,.8,p)*(.62+.28*xt(g+1049));if(S<=.02)continue;const D=92+xt(g+1061)*128,C=Be(p*6.5+g),b=i<.16&&g%2===0?s.pinkBokeh:s.crimsonBokeh;r.save(),r.globalAlpha=S,r.translate(T,M),r.rotate(-.52+pt(p*3.5+g)*.45),r.scale(1.18,.72+.28*Math.abs(C)),r.drawImage(b,-D*.5,-D*.5,D,D),r.restore()}}r.save(),r.globalCompositeOperation="lighter";const d=pt(fe*pn((i-.04)/.92)),h=l?12:24;for(let m=0;m<h;m++){const g=Me(i*(1.35+xt(m+1087)*.65)+xt(m+1093)),v=(xt(m+1103)-.5)*1360,p=-160+g*2320,_=960+(p-1e3)*.81+v*.586,y=544-(p-1e3)*.586+v*.81,E=pt(fe*g)*d*(.34+.34*xt(m+1117));E<=.02||(ce(r,_,y,9,9,"rgba(255,42,82,"+(E*.55).toFixed(3)+")"),ae(r,_,y,1.7,1.7,"rgba(255,232,226,"+E.toFixed(3)+")"))}r.restore()}class x5{constructor(){st(this,"canvas",document.createElement("canvas"));st(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));st(this,"texture",new u_(this.canvas));st(this,"guest",!1);st(this,"p",0);st(this,"t",0);st(this,"rain",0);st(this,"speed",1);st(this,"power",0);st(this,"age",-1);st(this,"zeroAge",-1);st(this,"zeroSnow",0);st(this,"zeroDrift",0);st(this,"zeroWind",0);st(this,"zeroSnowSpeed",1);st(this,"zeroMirrorPower",0);st(this,"zeroMirrorWave",0);st(this,"zeroDragonGlow",0);st(this,"zeroCracks",[{x:0,y:0,power:0,seed:1.7},{x:0,y:0,power:0,seed:4.9}]);st(this,"zeroCrackSlot",0);st(this,"zeroGust",0);st(this,"zeroDragonPulse",0);st(this,"zeroBayPulse",0);st(this,"zeroPrevChar","");st(this,"zeroClicks",[]);st(this,"zeroTrail",[]);st(this,"lastTrailPos",{x:-999,y:-999});st(this,"eriiWind",0);st(this,"eriiAct",0);st(this,"eriiDuckPulse",0);st(this,"eriiTowerPulse",0);st(this,"eriiPetals",[]);st(this,"eriiBursts",[]);st(this,"eriiSlashes",[]);st(this,"eriiQuotes",[]);st(this,"eriiStartledDoves",[]);st(this,"eriiFeathers",[]);st(this,"eriiRipples",[]);st(this,"eriiLastDoveStartle",0);st(this,"eriiQuoteIdx",0);st(this,"eriiSwipes",[]);st(this,"lastEriiPtr",{x:-999,y:-999,t:0});st(this,"eriiWellPlunge",0);st(this,"eriiDreamBloom",0);st(this,"eriiRedWellProg",0);st(this,"eriiAct2VideoTime",0);st(this,"eriiAct2HoldMix",0);st(this,"eriiAct3VideoTime",0);st(this,"eriiAct3HoldMix",0);st(this,"eriiBlackout",0);st(this,"eriiGaleProg",0);st(this,"eriiWakeProgress",0);st(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));st(this,"last",-2);st(this,"quietUntil",0);st(this,"leaves",0);st(this,"birds",0);st(this,"breeze",0);st(this,"dawnActive",!1);st(this,"lastGuestToggle",-1/0);st(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=Ge,this.initEriiPetals()}initEriiPetals(){this.eriiPetals=[];for(let e=0;e<110;e++){const i=e<30?0:e<88?1:2,s=e%3;this.eriiPetals.push({x:xt(e+11)*1920,y:xt(e+29)*1088,vx:(i===0?36:i===1?68:118)*(.75+.5*xt(e+47)),vy:(i===0?22:i===1?42:70)*(.75+.5*xt(e+59)),size:i===0?4+xt(e+71)*2.8:i===1?7+xt(e+83)*5:13.5+xt(e+97)*7.8,ang:xt(e+107)*Ie,spin:(xt(e+113)-.5)*2.8,phase:xt(e+127)*Ie,layer:i,tone:s})}}enterScene(e,i){e==="zero"&&(i==="mingfei"||i==="zihang"||i==="erii")?this.zeroPrevChar=i:e==="zero"&&i!=="zero"&&(this.zeroPrevChar=""),this.reset()}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.zeroAge=-1,this.zeroSnow=0,this.zeroDrift=0,this.zeroWind=0,this.zeroSnowSpeed=1,this.zeroMirrorPower=0,this.zeroMirrorWave=0,this.zeroDragonGlow=0,this.zeroCracks[0].power=0,this.zeroCracks[1].power=0,this.zeroGust=0,this.zeroDragonPulse=0,this.zeroBayPulse=0,this.zeroClicks=[],this.zeroTrail=[],this.eriiWind=0,this.eriiAct=0,this.eriiDuckPulse=0,this.eriiTowerPulse=0,this.eriiBursts=[],this.eriiSlashes=[],this.eriiQuotes=[],this.eriiStartledDoves=[],this.eriiFeathers=[],this.eriiRipples=[],this.eriiSwipes=[],this.lastEriiPtr={x:-999,y:-999,t:0},this.eriiWellPlunge=0,this.eriiDreamBloom=0,this.eriiRedWellProg=0,this.eriiAct2VideoTime=0,this.eriiAct2HoldMix=0,this.eriiAct3VideoTime=0,this.eriiAct3HoldMix=0,this.eriiBlackout=0,this.eriiGaleProg=0,this.eriiWakeProgress=0,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}syncEriiState(e,i,s,l,u=0,d=0,h=0,m=0,g=0,v=0,p=0){v>.002&&this.eriiGaleProg<=.002&&!this.reduced.matches&&(this.eriiQuotes.length=0,this.spawnStartledDoves(980,315,3),this.spawnStartledDoves(1320,245,2));const _=g>.5&&this.eriiBlackout<=.5;(e!==this.eriiAct||_)&&(v<=.002&&(this.eriiBursts.length=0,this.eriiStartledDoves.length=0,this.eriiFeathers.length=0),this.eriiSlashes.length=0,this.eriiQuotes.length=0,this.eriiRipples.length=0),this.eriiAct=e,this.eriiWellPlunge=i,this.eriiDreamBloom=s,this.eriiRedWellProg=l,this.eriiAct2VideoTime=u,this.eriiAct2HoldMix=d,this.eriiAct3VideoTime=h,this.eriiAct3HoldMix=m,this.eriiBlackout=g,this.eriiGaleProg=v,this.eriiWakeProgress=p}spawnStartledDoves(e,i,s){for(let l=0;l<s;l++){const u=e>1350?-1:1;this.eriiStartledDoves.push({x:e+(Math.random()-.5)*55,y:i+(Math.random()-.5)*40,vx:u*(165+Math.random()*115),vy:-88-Math.random()*75,size:38+Math.random()*24,phase:Math.random()*Ie,age:0,life:3.1+Math.random()*.9})}this.eriiStartledDoves.length>8&&this.eriiStartledDoves.splice(0,this.eriiStartledDoves.length-8);for(let l=0;l<4;l++)this.eriiFeathers.push({x:e+(Math.random()-.5)*45,y:i+(Math.random()-.5)*28,vx:(Math.random()-.5)*45+24,vy:18+Math.random()*26,ang:Math.random()*Ie,phase:Math.random()*Ie,age:0,life:2.6+Math.random()*.8});this.eriiFeathers.length>18&&this.eriiFeathers.splice(0,this.eriiFeathers.length-18)}setPointer(e,i,s){if(!this.reduced.matches){if(e==="zero"){if(Math.hypot(i-this.lastTrailPos.x,s-this.lastTrailPos.y)<32)return;this.lastTrailPos={x:i,y:s},this.zeroTrail.push({x:i,y:s,age:0}),this.zeroTrail.length>7&&this.zeroTrail.shift();return}if(e==="erii"){const l=performance.now();if(this.lastEriiPtr.x>-500&&l-this.lastEriiPtr.t<180){const u=Qe(.012,(l-this.lastEriiPtr.t)/1e3),d=Math.max(-420,Math.min(420,(i-this.lastEriiPtr.x)/u)),h=Math.max(-420,Math.min(420,(s-this.lastEriiPtr.y)/u));Math.hypot(i-this.lastEriiPtr.x,s-this.lastEriiPtr.y)>4&&(this.eriiSwipes.push({x0:this.lastEriiPtr.x,y0:this.lastEriiPtr.y,x1:i,y1:s,vx:d,vy:h}),this.eriiSwipes.length>6&&this.eriiSwipes.shift(),this.eriiAct===0&&this.eriiBlackout<.05&&s<430&&i>720&&Math.hypot(d,h)>290&&l-this.eriiLastDoveStartle>1900&&(this.eriiLastDoveStartle=l,this.spawnStartledDoves(i,s,2)))}this.lastEriiPtr={x:i,y:s,t:l}}}}clickErii(e,i){if(this.reduced.matches||this.eriiBlackout>.02||this.eriiGaleProg>.02||this.eriiWellPlunge>.02||this.eriiDreamBloom>.02)return null;if(this.eriiAct===2){if(Math.hypot((e-845)/225,(i-320)/185)<1)return null;if(i>=820)return this.eriiRipples.push({x:e,y:Math.max(905,Math.min(1062,i)),age:0,life:2.3,maxRx:92+Math.random()*36}),this.eriiRipples.length>6&&this.eriiRipples.shift(),"water";for(let d=0;d<7;d++){const h=Math.random()*Ie,m=24+Math.random()*52;this.eriiBursts.push({x:e,y:i,vx:Be(h)*m+10,vy:pt(h)*m*.6+18,size:5.5+Math.random()*4.2,ang:Math.random()*Ie,spin:(Math.random()-.5)*3.2,age:0,life:1.55+Math.random()*.45,gold:!1,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"memory"}if(this.eriiAct===1){const d=-.52+(Math.random()-.5)*.45;this.eriiSlashes.push({x:e,y:i,ang:d,len:310+Math.random()*140,age:0}),this.eriiSlashes.length>4&&this.eriiSlashes.shift();for(let h=0;h<16;h++){const m=d+(Math.random()-.5)*1.4,g=140+Math.random()*290;this.eriiBursts.push({x:e,y:i,vx:Be(m)*g,vy:pt(m)*g-45,size:7+Math.random()*7,ang:Math.random()*Ie,spin:(Math.random()-.5)*8,age:0,life:.95+Math.random()*.45,gold:h%5===0,crimson:!0})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"slash"}if(Math.hypot((e-575)/108,(i-370)/115)<1)return null;if(Math.hypot(e-491,i-163)<62){this.eriiDuckPulse=1;for(let d=0;d<8;d++){const h=-fe*.5+(d-3.5)*.28,m=65+Math.random()*95;this.eriiBursts.push({x:491+(Math.random()-.5)*26,y:146,vx:Be(h)*m,vy:pt(h)*m-24,size:6+Math.random()*4.5,ang:Math.random()*Ie,spin:(Math.random()-.5)*6,age:0,life:1.15+Math.random()*.35,gold:!0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"duck"}if(e>1035&&e<1235&&i>40&&i<720){this.eriiTowerPulse=1;for(let d=0;d<10;d++)this.eriiBursts.push({x:1136+(Math.random()-.5)*70,y:i+(Math.random()-.5)*80,vx:45+Math.random()*85,vy:-40-Math.random()*60,size:6.5+Math.random()*5,ang:Math.random()*Ie,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:d%2===0,crimson:!1});return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"tower"}if(i<410&&e>740){this.spawnStartledDoves(e,i,3);for(let d=0;d<8;d++){const h=Math.random()*Ie,m=48+Math.random()*95;this.eriiBursts.push({x:e,y:i,vx:Be(h)*m+32,vy:pt(h)*m-16,size:6+Math.random()*4.5,ang:Math.random()*Ie,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:d%3===0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"dove"}for(let d=0;d<12;d++){const h=Math.random()*Ie,m=55+Math.random()*125;this.eriiBursts.push({x:e,y:i,vx:Be(h)*m+38,vy:pt(h)*m-15,size:6.5+Math.random()*5.5,ang:Math.random()*Ie,spin:(Math.random()-.5)*6,age:0,life:1.25+Math.random()*.45,gold:d%4===0,crimson:!1})}this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64);const s=Math.max(240,Math.min(1180,e)),l=Math.max(120,Math.min(820,i)),u=Math.hypot(s-575,l-368)<185?920:s;return this.eriiQuotes.push({x:u,y:l,text:z2[this.eriiQuoteIdx%z2.length],age:0}),this.eriiQuoteIdx++,this.eriiQuotes.length>2&&this.eriiQuotes.shift(),"petal"}click(e,i,s){if(e!=="zero"||this.reduced.matches||Math.hypot((i-1312)/145,(s-412)/135)<1)return null;let l="frost";Math.hypot(i-470,s-171)<115||s<280&&i<740?(l="moon",this.zeroGust=1):i>800&&i<1760&&s>20&&s<330&&!(i>995&&i<1165&&s>175)?(l="serpent",this.zeroDragonPulse=1):s>600&&i<1030&&!(i<640&&s>690&&s<995)&&(l="bay",this.zeroBayPulse=1),this.zeroClicks.push({x:i,y:s,age:0,zone:l}),this.zeroClicks.length>5&&this.zeroClicks.shift();const d=this.zeroCracks[this.zeroCrackSlot];return d.x=i,d.y=s,d.power=1,d.seed+=3.17,this.zeroCrackSlot=1-this.zeroCrackSlot,l}trigger(e){if(e==="mingfei"&&Zu.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const s=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=s&&l<s+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):e==="zero"&&this.zeroAge<0?(this.zeroAge=0,!0):!1}draw(e,i,s){this.t+=i;const l=this.reduced.matches,u=innerWidth<700;this.p=l?Number(this.guest):pn(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=e==="mingfei",this.dawnActive&&!l&&(this.leaves+=i*(1-bt(.52,1,this.p)),this.birds+=i*(1-.966*bt(.26,.78,this.p)),this.breeze+=i*(1-.87*bt(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=bt(1.23,1.59,d)*bt(3.21,1.76,d),this.speed=1-.88*bt(.35,1.1,d)*bt(3.6,2.32,d),this.rain+=i*this.speed,this.zeroAge>=0){this.zeroAge+=i;const v=l?1.15:5.2;this.zeroAge>v&&(this.zeroAge=-1)}const h=this.zeroAge;this.zeroSnowSpeed=h<0||l?1:1-.88*bt(0,.55,h)*bt(4.9,3.25,h),this.zeroMirrorPower=h<0||l?0:bt(.55,1.35,h)*bt(4.35,3.35,h),this.zeroMirrorWave=h<0||l?0:bt(.52,1.85,h)*1.48,this.zeroGust=Qe(0,this.zeroGust-i*.52),this.zeroDragonPulse=Qe(0,this.zeroDragonPulse-i*1.05),this.zeroBayPulse=Qe(0,this.zeroBayPulse-i*.85),this.zeroCracks[0].power=Qe(0,this.zeroCracks[0].power-i*.72),this.zeroCracks[1].power=Qe(0,this.zeroCracks[1].power-i*.72),this.zeroDragonGlow=l?0:Qe(this.zeroDragonPulse,this.zeroMirrorPower*.72),l||(this.zeroWind+=i*(1+this.zeroGust*1.15),this.zeroDrift+=i*this.zeroSnowSpeed*(1+this.zeroGust*1.65),this.zeroSnow+=i*this.zeroSnowSpeed*(1+this.zeroGust*.45));for(let v=this.zeroClicks.length-1;v>=0;v--)this.zeroClicks[v].age+=i,this.zeroClicks[v].age>1.06&&this.zeroClicks.splice(v,1);for(let v=this.zeroTrail.length-1;v>=0;v--)this.zeroTrail[v].age+=i,this.zeroTrail[v].age>.56&&this.zeroTrail.splice(v,1);if(e==="erii"){if(this.eriiDuckPulse=Qe(0,this.eriiDuckPulse-i*1.15),this.eriiTowerPulse=Qe(0,this.eriiTowerPulse-i*.72),!l){const v=pt(fe*this.eriiGaleProg),p=(this.eriiAct===1?1.85-.72*this.eriiAct2HoldMix:this.eriiAct===2?.55:1)+v*2.6;this.eriiWind+=i*p;for(const _ of this.eriiPetals){let y=_.layer===0?44:_.layer===1?78:132,E=_.layer===0?22:_.layer===1?42:70;if(this.eriiGaleProg>.01){const C=pt(fe*pn(this.eriiGaleProg*1.05));y=(_.layer===0?290:_.layer===1?490:720)*(.45+.55*C),E=-(_.layer===0?155:_.layer===1?265:385)*(.45+.55*C)}else if(this.eriiDreamBloom>.08)y=42,E=-125*(.6+_.layer*.35);else if(this.eriiWellPlunge>.08)y=12,E=320*(.7+_.layer*.35);else if(this.eriiAct===1){const C=_.layer===0?195:_.layer===1?330:480,b=-(_.layer===0?92:_.layer===1?156:210),z=_.layer===0?48:_.layer===1?82:124,H=-(_.layer===0?26:_.layer===1?44:66);y=C+(z-C)*this.eriiAct2HoldMix,E=b+(H-b)*this.eriiAct2HoldMix}else this.eriiAct===2&&(y=11,E=24);if(_.layer>=1&&this.eriiSwipes.length>0&&this.eriiAct<2)for(const C of this.eriiSwipes){const b=d5(_.x,_.y,C.x0,C.y0,C.x1,C.y1);if(b<15625){const z=(1-Math.sqrt(b)/125)*.32;_.vx=Math.max(-460,Math.min(620,_.vx+C.vx*z)),_.vy=Math.max(-420,Math.min(420,_.vy+C.vy*z))}}const T=1-Math.exp(-i*(this.eriiGaleProg>.01?5.2:2.4));_.vx+=(y-_.vx)*T,_.vy+=(E-_.vy)*T;const M=this.eriiAct===1?42-18*this.eriiAct2HoldMix:24,S=pt(this.eriiWind*2.1+_.phase)*M;_.x+=(_.vx+S)*i,_.y+=(_.vy+Be(this.eriiWind*1.7+_.phase)*14)*i;const D=this.eriiAct===1?2.2-1.25*this.eriiAct2HoldMix:1;_.ang+=_.spin*i*D,_.x>1970&&(_.x-=2020),_.x<-50&&(_.x+=2020),_.y>1138&&(_.y-=1188),_.y<-50&&(_.y+=1188)}this.eriiSwipes.length=0}for(let v=this.eriiBursts.length-1;v>=0;v--){const p=this.eriiBursts[v];p.age+=i,p.x+=p.vx*i,p.y+=p.vy*i,p.vy+=95*i,p.vx*=1-Math.min(1,i*1.2),p.ang+=p.spin*i,p.age>=p.life&&this.eriiBursts.splice(v,1)}for(let v=this.eriiSlashes.length-1;v>=0;v--)this.eriiSlashes[v].age+=i,this.eriiSlashes[v].age>.56&&this.eriiSlashes.splice(v,1);for(let v=this.eriiQuotes.length-1;v>=0;v--)this.eriiQuotes[v].age+=i,this.eriiQuotes[v].age>2.2&&this.eriiQuotes.splice(v,1);for(let v=this.eriiStartledDoves.length-1;v>=0;v--){const p=this.eriiStartledDoves[v];p.age+=i,p.x+=p.vx*i,p.y+=(p.vy+pt(p.age*4.2+p.phase)*18)*i,p.age>=p.life&&this.eriiStartledDoves.splice(v,1)}for(let v=this.eriiFeathers.length-1;v>=0;v--){const p=this.eriiFeathers[v];p.age+=i,p.x+=(p.vx+pt(p.age*2.8+p.phase)*28)*i,p.y+=p.vy*i,p.age>=p.life&&this.eriiFeathers.splice(v,1)}for(let v=this.eriiRipples.length-1;v>=0;v--)this.eriiRipples[v].age+=i,this.eriiRipples[v].age>=this.eriiRipples[v].life&&this.eriiRipples.splice(v,1)}if(this.t-this.last<1/(u?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const m=this.c,g=l?0:this.t;m.clearRect(0,0,1920,1088),m.save(),e==="academy"&&JA(m,l?11:g),e==="courtyard"&&n5(m,g),e==="mingfei"&&(s==null?void 0:s.naturalWidth)===1920&&s5(s),e==="mingfei"&&o5(m,g,this.p,u,this.skipBlink,l?0:this.leaves,l?0:this.birds,l?0:this.breeze),e==="zihang"&&!l&&l5(m,g,this.rain,d<0&&g<this.quietUntil?5:d,this.power,this.speed,u),e==="zero"&&h5(m,g,this.zeroSnow,this.zeroDrift,h,this.zeroMirrorPower,this.zeroDragonPulse,this.zeroBayPulse,this.zeroPrevChar,this.zeroClicks,this.zeroTrail,u,l),e==="erii"&&v5(m,g,this.eriiWind,this.eriiAct,this.eriiPetals,this.eriiBursts,this.eriiSlashes,this.eriiQuotes,this.eriiStartledDoves,this.eriiFeathers,this.eriiDuckPulse,this.eriiTowerPulse,this.eriiWellPlunge,this.eriiDreamBloom,this.eriiRedWellProg,this.eriiAct2VideoTime,this.eriiAct2HoldMix,this.eriiAct3VideoTime,this.eriiAct3HoldMix,this.eriiRipples,this.eriiBlackout,this.eriiGaleProg,this.eriiWakeProgress,u,l),m.restore(),this.texture.needsUpdate=!0}get isReduced(){return this.reduced.matches}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function d0(r,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(r*e)))}function Bu(r){return r==="dawn"?1:r==="rain_fire"?2:r==="arctic_mirror"?3:r==="tokyo_sakura"?4:0}class y5{constructor(e,i){st(this,"container");st(this,"renderer");st(this,"scene");st(this,"camera");st(this,"quadMat");st(this,"loader",new lE);st(this,"cache",new Map);st(this,"pending",new Map);st(this,"disposed",!1);st(this,"rescue");st(this,"fallbackColor");st(this,"fallbackDepth");st(this,"disposables",[]);st(this,"rafId",0);st(this,"clock",new uE);st(this,"pointerTarget",new Se(0,0));st(this,"pointerSmooth",new Se(0,0));st(this,"dragOffset",new Se(0,0));st(this,"isDragging",!1);st(this,"lastDrag",{x:0,y:0});st(this,"downPos",{x:0,y:0});st(this,"dragDist",0);st(this,"currentConfig");st(this,"transitionProgress",1);st(this,"transitionDuration",1.35);st(this,"art",new x5);st(this,"eriiStage");st(this,"onEriiActChange");st(this,"oldLayer",new u_(document.createElement("canvas")));st(this,"focusSmooth",new Se(.64,.56));st(this,"lastFrame",0);st(this,"animate",()=>{var p;this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),s=this.currentConfig.id,l=this.eriiStage.update(i,this.art.isReduced);if(s==="erii"){l.colorTex&&(this.quadMat.uniforms.uTexCurr.value=l.colorTex),l.depthTex&&(this.quadMat.uniforms.uDepthCurr.value=l.depthTex),this.quadMat.uniforms.uImgAspectCurr.value=l.aspect;const _=l.act2HoldMix*l.act2HoldMix*(3-2*l.act2HoldMix),y=l.act3HoldMix*l.act3HoldMix*(3-2*l.act3HoldMix);this.quadMat.uniforms.uParallaxCurr.value=l.act===0?this.currentConfig.parallaxStrength:l.act===1?this.currentConfig.parallaxStrength*_:this.currentConfig.parallaxStrength*.78*y,this.art.syncEriiState(l.act,l.wellPlunge,l.dreamBloom,l.redWellProgress,l.act2VideoTime,l.act2HoldMix,l.act3VideoTime,l.act3HoldMix,l.blackout,l.galeProg,l.wakeProgress)}this.art.draw(s,i,this.quadMat.uniforms.uTexCurr.value.image),fn.ambience(s,this.art.t,s==="erii"?l.act===2:this.art.guest,this.art.flashAllowed),fn.storm(s==="zihang",this.art.speed,this.art.power),fn.arctic(s==="zero",this.art.zeroSnowSpeed,this.art.zeroMirrorPower,this.art.zeroGust),fn.eriiAmbience(s==="erii",l.act,i,l.audioDuck,l.galeWindBoost),this.quadMat.uniforms.uMode.value=s==="courtyard"?3:s==="zero"?4:s==="erii"?5:Bu(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const u=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,u),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const d=s==="erii"?new Se(l.focusUv[0],l.focusUv[1]):new Se(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);s==="mingfei"&&innerWidth/innerHeight<.8&&(d.x+=this.art.p*.05),this.focusSmooth.copy(d);const h=xn.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),m=xn.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(h,m),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.quadMat.uniforms.uZeroGust.value=this.art.isReduced?0:this.art.zeroGust,this.quadMat.uniforms.uZeroWind.value=this.art.isReduced?0:this.art.zeroWind,this.quadMat.uniforms.uZeroMirror.value=this.art.isReduced?0:this.art.zeroMirrorPower,this.quadMat.uniforms.uZeroMirrorWave.value=this.art.isReduced?0:this.art.zeroMirrorWave,this.quadMat.uniforms.uZeroDragon.value=this.art.isReduced?0:this.art.zeroDragonGlow,this.art.isReduced)this.quadMat.uniforms.uZeroCrackA.value.set(0,0,0,0),this.quadMat.uniforms.uZeroCrackB.value.set(0,0,0,0);else{const _=this.art.zeroCracks[0],y=this.art.zeroCracks[1];this.quadMat.uniforms.uZeroCrackA.value.set(_.x,_.y,_.power,_.seed),this.quadMat.uniforms.uZeroCrackB.value.set(y.x,y.y,y.power,y.seed)}this.quadMat.uniforms.uEriiAct.value=s==="erii"?l.act:0;const g=!!((p=l.colorTex)!=null&&p.isVideoTexture);this.quadMat.uniforms.uEriiVideo.value=s==="erii"&&(l.isVideoActive||g)?1:0;const v=s==="erii"&&(l.act===1||l.act===2)&&!!l.endStillTex&&l.colorTex!==l.endStillTex;if(v&&l.endStillTex&&(this.quadMat.uniforms.uEriiEndTex.value=l.endStillTex),this.quadMat.uniforms.uEriiHasEndTex.value=v?1:0,this.quadMat.uniforms.uEriiAct2Hold.value=s==="erii"?l.act2HoldMix:0,this.quadMat.uniforms.uEriiAct3Hold.value=s==="erii"?l.act3HoldMix:0,this.quadMat.uniforms.uEriiHoldMix.value=s==="erii"?l.holdMix:0,this.quadMat.uniforms.uEriiWind.value=s==="erii"&&!this.art.isReduced?this.art.eriiWind:0,this.quadMat.uniforms.uEriiDuck.value=s==="erii"&&!this.art.isReduced?this.art.eriiDuckPulse:0,this.quadMat.uniforms.uEriiBlackout.value=s==="erii"?l.blackout:0,this.quadMat.uniforms.uEriiHeartbeat.value=s==="erii"?l.heartbeat:0,this.quadMat.uniforms.uEriiGaleProg.value=s==="erii"?l.galeProg:0,this.quadMat.uniforms.uEriiGaleDefocus.value=s==="erii"?l.galeDefocus:0,this.quadMat.uniforms.uEriiChroma.value=s==="erii"?l.chroma:0,this.quadMat.uniforms.uEriiBloomTint.value=s==="erii"?l.bloomTint:0,this.quadMat.uniforms.uEriiShock.value.set(s==="erii"?l.shockRadius:0,s==="erii"?l.shockStrength:0),this.quadMat.uniforms.uEriiShake.value.set(s==="erii"?l.shakeX:0,s==="erii"?l.shakeY:0),this.quadMat.uniforms.uEriiPlunge.value=s==="erii"?l.wellPlunge:0,this.quadMat.uniforms.uEriiBloom.value=s==="erii"?l.dreamBloom:0,this.quadMat.uniforms.uEriiRedWellProg.value=s==="erii"?l.redWellProgress:0,this.quadMat.uniforms.uEriiSinkY.value=s==="erii"?l.sinkOffsetY:0,this.quadMat.uniforms.uEriiZoom.value=s==="erii"?l.zoomBoost:0,this.rescue){const _=this.quadMat.uniforms.uTexCurr.value.image;_&&(_.naturalWidth>0||_.videoWidth>0)&&(this.rescue.canvas.style.objectPosition=d.x*100+"% 50%",this.rescue.drawImage(_,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const s=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new YA({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(d0(s,l)),this.renderer.setSize(s,l),this.renderer.outputColorSpace=yn,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=Ge,this.disposables.push(this.oldLayer),this.scene=new KM,this.camera=new h_(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new n2(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=yn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new n2(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.eriiStage=new jA(this.loader,this.fallbackDepth,h=>{var m;return(m=this.onEriiActChange)==null?void 0:m.call(this,h)},h=>{const m=this.art.isReduced;h==="gale"?fn.playEriiGale(m):h==="redwell"?fn.playEriiRedWell(m):fn.playEriiDreamWake(m)}),this.quadMat=new qa({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:s/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Bu(i.mood)},uMoodPrev:{value:Bu(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new Se(0,0)},uFocus:{value:new Se(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new Se},uAwaken:{value:0},uZeroGust:{value:0},uZeroWind:{value:0},uZeroMirror:{value:0},uZeroMirrorWave:{value:0},uZeroDragon:{value:0},uZeroCrackA:{value:new mn(0,0,0,0)},uZeroCrackB:{value:new mn(0,0,0,0)},uEriiAct:{value:0},uEriiActPrev:{value:0},uEriiVideo:{value:0},uEriiVideoPrev:{value:0},uEriiEndTex:{value:this.fallbackDepth},uEriiHasEndTex:{value:0},uEriiAct2Hold:{value:0},uEriiAct3Hold:{value:0},uEriiHoldMix:{value:0},uEriiWind:{value:0},uEriiDuck:{value:0},uEriiBlackout:{value:0},uEriiHeartbeat:{value:0},uEriiGaleProg:{value:0},uEriiGaleDefocus:{value:0},uEriiChroma:{value:0},uEriiBloomTint:{value:0},uEriiShock:{value:new Se(0,0)},uEriiShake:{value:new Se(0,0)},uEriiPlunge:{value:0},uEriiBloom:{value:0},uEriiRedWellProg:{value:0},uEriiSinkY:{value:0},uEriiZoom:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexCurr;
        uniform sampler2D uDepthCurr;
        uniform sampler2D uTexPrev;
        uniform sampler2D uDepthPrev;
        uniform float uAspect;
        uniform float uImgAspectCurr;
        uniform float uImgAspectPrev;
        uniform float uMoodCurr;
        uniform float uMoodPrev;
        uniform float uWaterCurr;
        uniform float uWaterPrev;
        uniform float uParallaxCurr;
        uniform float uParallaxPrev;
        uniform vec2 uPointer;
        uniform vec2 uFocus;
        uniform float uMix;
        uniform float uTime;
        uniform sampler2D uArt; uniform sampler2D uOldArt;
        uniform float uMode;
        uniform vec2 uOldFocus;
        uniform float uAwaken;
        uniform float uZeroGust;
        uniform float uZeroWind;
        uniform float uZeroMirror;
        uniform float uZeroMirrorWave;
        uniform float uZeroDragon;
        uniform vec4 uZeroCrackA;
        uniform vec4 uZeroCrackB;
        uniform float uEriiAct;
        uniform float uEriiActPrev;
        uniform float uEriiVideo;
        uniform float uEriiVideoPrev;
        uniform sampler2D uEriiEndTex;
        uniform float uEriiHasEndTex;
        uniform float uEriiAct2Hold;
        uniform float uEriiAct3Hold;
        uniform float uEriiHoldMix;
        uniform float uEriiWind;
        uniform float uEriiDuck;
        uniform float uEriiBlackout;
        uniform float uEriiHeartbeat;
        uniform float uEriiGaleProg;
        uniform float uEriiGaleDefocus;
        uniform float uEriiChroma;
        uniform float uEriiBloomTint;
        uniform vec2 uEriiShock;
        uniform vec2 uEriiShake;
        uniform float uEriiPlunge;
        uniform float uEriiBloom;
        uniform float uEriiRedWellProg;
        uniform float uEriiSinkY;
        uniform float uEriiZoom;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        // Exact NaN-free sRGB -> Linear EOTF for THREE.VideoTexture (uploaded as RGBA8 in WebGL2 -> prevents double-gamma washout!)
        vec3 srgbToLinear(vec3 c) {
          vec3 s = clamp(c, 0.0, 1.0);
          return s * (s * (s * 0.305306011 + 0.682171111) + 0.012522878);
        }

        // Aspect-preserving cover UV with overscan and smooth cinema dolly-in around focal point
        vec2 coverUv(vec2 uv, float viewAsp, float imgAsp, float zoom, vec2 focusPt) {
          vec2 p = uv - 0.5;
          if (viewAsp > imgAsp) {
            p.y *= imgAsp / viewAsp;
          } else {
            p.x *= viewAsp / imgAsp;
          }
          // Keep the subject in the crop on narrow screens.
          float spare = 0.5 * max(0.0, 1.0 - viewAsp / imgAsp);
          float shift = clamp(focusPt.x - 0.5, -spare, spare) * smoothstep(0.0, 0.22, spare);
          vec2 base = p + vec2(0.5 + shift, 0.5);
          // Gently zoom toward focusPt so overscan & Awaken dolly feel like a real 50mm cinema lens
          return focusPt + (base - focusPt) / zoom;
        }

        // Smooth 6-step depth-aware parallax sampling (zero plastic geometry, real stereo separation!)
        float softZone(vec2 p,vec2 center,vec2 rad){
 return 1.-smoothstep(.5,1.,length((p-center)/rad));
}
float mistNoise(vec2 q){
 vec2 i=floor(q), f=fract(q);
 f=f*f*(3.-2.*f);
 return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),
            mix(hash12(i+vec2(0,1)),hash12(i+1.),f.x),f.y);
}
float valley(vec2 p){
 return max(softZone(p,vec2(1470.,723.),vec2(277.,118.)),
            softZone(p,vec2(1500.,646.),vec2(208.,103.)));
}
float thunder(vec2 p){
 return max(softZone(p,vec2(185.,128.),vec2(247.,219.)),
 max(softZone(p,vec2(926.,122.),vec2(165.,132.)),
 softZone(p,vec2(1722.,119.),vec2(292.,168.))));
}
vec3 weather(vec3 col, vec2 uv,float t,float mode){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1920.,1088.);
 if(mode<.5){
   float mask=max(valley(p),.68*softZone(p,vec2(946.,1076.),vec2(690.,103.)));
   if(mask>0.){
     vec2 q=p/vec2(119.,39.);
     float vapor=.7*mistNoise(q+vec2(.157*t,.042*t))+.3*mistNoise(q*2.13+vec2(.23*t,-.1*t));
     col=mix(col,vec3(.91,.95,1.),mask*.32*smoothstep(.22,.85,vapor));
   }
   float beam=softZone(p,vec2(1340.,228.),vec2(368.,268.));
   float d=(p.y+.775*p.x-1269.)+3.*sin(t*.66);
   vec3 b=(vec3(d)+vec3(-12.,0.,12.))/14.;
   col+=beam*exp(-b*b)*(.046+.035*sin(t*.81+p.x*.014));
 }else if(mode>1.5 && mode<2.5){
   float mask=thunder(p);
   if(mask>0.)col+=vec3(.045,.074,.1)*mask*(mistNoise(vec2(p.x,p.y+.38*p.x)/vec2(126.,46.)+vec2(-t*.22,t*.04))-.5);
 }else if(mode>3.5 && mode<4.5){
   // ZERO ARCTIC HARBOR: luminous dusk-cloud drift + shimmering moonlit bay mist
   float skyMask=(1.-smoothstep(235.,345.,p.y))*(1.-softZone(p,vec2(470.,171.),vec2(64.,64.)))*(1.-softZone(p,vec2(1005.,120.),vec2(95.,85.)));
   if(skyMask>0.){
     vec2 q=p/vec2(145.,48.);
     float cloud=.65*mistNoise(q+vec2(-t*.075,t*.014))+.35*mistNoise(q*2.1+vec2(-t*.12,-t*.022));
     col+=vec3(.072,.058,.088)*skyMask*(cloud-.5);
   }
   float mistBand=softZone(p,vec2(470.,745.),vec2(530.,165.))*(1.-softZone(p,vec2(1380.,680.),vec2(385.,340.)));
   if(mistBand>0.){
     float vm=mistNoise(p/vec2(155.,38.)+vec2(-t*.115,0.));
     col=mix(col,vec3(.80,.88,.97),mistBand*.14*smoothstep(.22,.80,vm));
   }
 }else if(mode>4.5){
   // ERII 3-ACT ATMOSPHERE: Act 0 sunset peach cloud drift, Act 1 violet-crimson twilight cloud surge
   if(uEriiAct<0.5){
     float skyE=(1.-smoothstep(310.,490.,p.y))*(1.-softZone(p,vec2(550.,340.),vec2(250.,225.)))*(1.-softZone(p,vec2(1473.,310.),vec2(175.,155.)));
     if(skyE>0.){
       vec2 q=p/vec2(180.,56.);
       float cl=.65*mistNoise(q+vec2(uEriiWind*.055,-uEriiWind*.008))+.35*mistNoise(q*2.15+vec2(uEriiWind*.095,uEriiWind*.012));
       col+=vec3(.062,.038,.026)*skyE*(cl-.5);
     }
   }else if(uEriiAct<1.5){
     float skyJ=softZone(p,vec2(960.,275.),vec2(520.,320.));
     if(skyJ>0.){
       vec2 q=p/vec2(150.,52.);
       float cl=.65*mistNoise(q+vec2(-uEriiWind*.095,uEriiWind*.024))+.35*mistNoise(q*2.2+vec2(-uEriiWind*.15,-uEriiWind*.02));
       col+=vec3(.078,.024,.068)*skyJ*(cl-.5);
     }
   }else{
     // ACT 3 RED WELL HELD STILL: cold abyssal mist drifting quietly across upper ruined beams (faces strictly protected!)
     float embLock=max(softZone(p,vec2(945.,265.),vec2(170.,180.)),softZone(p,vec2(725.,335.),vec2(165.,155.)));
     float skyR=(1.-smoothstep(260.,520.,p.y))*(1.-embLock);
     if(skyR>0.){
       vec2 q=p/vec2(168.,54.);
       float cl=.65*mistNoise(q+vec2(uEriiWind*.075,uEriiWind*.018))+.35*mistNoise(q*2.1+vec2(uEriiWind*.115,-uEriiWind*.016));
       col+=vec3(.038,.050,.072)*skyR*(0.42+0.58*uEriiAct3Hold)*(cl-.5);
     }
   }
 }
 return col;
}
vec2 hash22(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}
// Exact polygonal Voronoi glass shatter (WebGL-1 fixed 3x3 + 3x3): returns vec4(distToEdge, cellId.x, cellId.y, distToCenter)
vec4 voronoiGlass(vec2 x){
  vec2 n=floor(x);
  vec2 f=fract(x);
  vec2 mg=vec2(0.0);
  vec2 mr=vec2(0.0);
  float md=8.0;
  for(int j=-1;j<=1;j++){
    for(int i=-1;i<=1;i++){
      vec2 g=vec2(float(i),float(j));
      vec2 o=hash22(n+g);
      vec2 r=g+(.14+.72*o)-f;
      float d=dot(r,r);
      if(d<md){
        md=d;
        mr=r;
        mg=g;
      }
    }
  }
  float edge=8.0;
  for(int j=-1;j<=1;j++){
    for(int i=-1;i<=1;i++){
      vec2 g=mg+vec2(float(i),float(j));
      vec2 o=hash22(n+g);
      vec2 r=g+(.14+.72*o)-f;
      vec2 diff=r-mr;
      float lsq=dot(diff,diff);
      if(lsq>0.0001){
        edge=min(edge,dot(0.5*(mr+r),diff/sqrt(lsq)));
      }
    }
  }
  vec2 cid=hash22(n+mg);
  return vec4(edge,cid.x,cid.y,sqrt(md));
}
vec3 shadeMirrorShard(vec3 baseCol, sampler2D colorTex, vec2 safeUv, vec4 vg, float strength, float t, float waveFlash){
  float edge=vg.x;
  vec2 cid=vg.yz;
  float ang=cid.x*6.28318+sin(t*0.85+cid.y*6.28318)*0.22;
  vec2 tilt=vec2(cos(ang),sin(ang))*(0.55+0.45*cid.y);
  // 1. Per-shard angular crystal refraction + crisp 3-channel spectral dispersion
  vec2 refUv=clamp(safeUv+vec2(tilt.x,-tilt.y)*0.022*strength,0.002,0.998);
  vec2 disp=vec2(tilt.x,-tilt.y)*0.0036*strength;
  float cr=texture2D(colorTex,clamp(refUv+disp,0.002,0.998)).r;
  float cg=texture2D(colorTex,refUv).g;
  float cb=texture2D(colorTex,clamp(refUv-disp,0.002,0.998)).b;
  vec3 refrCol=vec3(cr,cg,cb);
  // 2. Authentic celestial/harbor mirror reflection on ~34% of facets (strictly samples sky/moon/ruins x<=0.54 so Zero's portrait never ghosts onto the left!)
  if(cid.x>0.66){
    vec2 mirUv=vec2(
      clamp(0.05+fract(safeUv.x*0.62+cid.y*0.43)*0.48, 0.03, 0.54),
      clamp(0.95-safeUv.y*0.58+tilt.y*0.07, 0.28, 0.96)
    );
    vec3 mirCol=texture2D(colorTex,mirUv).rgb;
    refrCol=mix(refrCol, mirCol*vec3(0.90,0.99,1.14), 0.34*strength);
  }
  // 3. Razor-thin diamond glass cut seam + ultra-fine champagne-cyan-lavender thin-film iridescent bevel (NO thick honeycomb lead!)
  float facetSheen=smoothstep(0.68,0.98,sin(cid.y*12.56+t*1.45+cid.x*4.0))*0.032*strength;
  float fissure=smoothstep(0.0012,0.0048,edge);
  float bevel=smoothstep(0.0022,0.0068,edge)*(1.0-smoothstep(0.0068,0.022,edge));
  vec3 irid=0.5+0.5*cos(vec3(0.0,1.75,3.35)+edge*110.0+cid.x*6.28318+t*1.5);
  vec3 bevelCol=mix(vec3(0.48,0.76,0.98), irid*0.62, 0.42);
  vec3 outCol=mix(baseCol, refrCol*vec3(0.96,1.02,1.09)+vec3(0.006,0.013,0.024)+vec3(facetSheen), strength*0.90);
  // Crisp hairline dark crystal cut right on the fracture boundary
  outCol*=mix(1.0, 0.44+0.56*fissure, strength);
  // Gleaming razor-sharp crystal edge catchlight + expanding wavefront surge
  outCol+=bevelCol*bevel*strength*(0.88+1.45*waveFlash);
  outCol+=vec3(0.75,0.64,0.34)*waveFlash*(0.12+0.62*bevel);
  return outCol;
}
vec2 windUv(vec2 uv,float t,float mode){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1920.,1088.);
 float x=p.x,y=p.y;
 float wind=(.55+.45*sin(t*.69))*sin(t*1.67+x*.008+y*.003);
 float dx=0.,dy=0.;
 if(mode<.5){
 dx=wind*softZone(p,vec2(928.,415.),vec2(199.,149.))*3.;
 dx+=sin(y*.12+t*3.)*3.*(softZone(p,vec2(1120.,288.),vec2(48.,28.))+softZone(p,vec2(948.,270.),vec2(38.,23.))+softZone(p,vec2(675.,298.),vec2(32.,19.))+softZone(p,vec2(325.,337.),vec2(35.,27.))+softZone(p,vec2(23.,342.),vec2(31.,24.)));
 float sky=(1.-smoothstep(48.,123.,y))*smoothstep(416.,515.,x)*(1.-smoothstep(1450.,1550.,x))*smoothstep(32.,88.,abs(x-1044.));
 dx+=sky*16.*sin(.19*t+x*.004)+valley(p)*13.*sin(.34*t+y*.017);
 dy=valley(p)*4.*sin(t*.45+x*.013)+sin(x*.06+t*2.)*softZone(p,vec2(681.,482.),vec2(61.,43.));
 }else if(mode<1.5){
 dx=wind*4.*softZone(p,vec2(519.,67.),vec2(490.,270.))+1.8*wind*softZone(p,vec2(1102.,258.),vec2(131.,66.))+6.*wind*softZone(p,vec2(749.,1034.),vec2(183.,122.));
 float flutter=softZone(p,vec2(72.,668.),vec2(79.,94.))+softZone(p,vec2(363.,854.),vec2(54.,48.))+softZone(p,vec2(463.,999.),vec2(55.,51.))+softZone(p,vec2(929.,543.),vec2(41.,31.));
 dx+=flutter*5.*sin(t*1.51+x*.018);
 dy+=flutter*6.*cos(t*1.19+y*.016);
 }else if(mode<2.5){
 dx=thunder(p)*12.*sin(t*.34+y*.017);
 dy=thunder(p)*3.5*cos(.43*t+x*.013);

 }else if(mode>2.5 && mode<3.5){
 float pool=softZone(p,vec2(603.,511.),vec2(289.,61.));
 float side=smoothstep(963.,990.,x)*(1.-smoothstep(1190.,1270.,x))*smoothstep(481.,525.,y)*(1.-smoothstep(595.,651.,y))*smoothstep(1275.,1300.,x+.5*y);
 float nearPool=softZone(p,vec2(305.,693.),vec2(188.,39.));
 float roots=softZone(p,vec2(592.,485.),vec2(113.,60.));
 side*=smoothstep(1055.,1090.,x)*(1.-smoothstep(1170.,1215.,x));
 float wave=max(pool*(1.-roots),max(side,nearPool));
 wave=max(wave,.26*softZone(p,vec2(465.,405.),vec2(91.,24.)));
 float w=sin(y*.24+t*2.4+x*.032)+.6*sin(y*.53-t*1.6-x*.043);
 dx=2.7*w*wave;dy=1.19*w*wave;
 float hit=mod(t,14.)-4.;
 if(hit>0. && hit<2.82 && abs(p.x-788.)<81. && abs(p.y-714.)<26.){
   vec2 rel=(p-vec2(788.,714.))/vec2(72.,22.);
   float dist=length(rel);
   float amp=0.;
   for(int ring=0;ring<2;ring++){
     float f=(hit-float(ring)*.42)/2.4;
     float r=(dist-f)*16.;
     amp+=r*max(0.,1.-abs(r)*.6)*smoothstep(0.,.07,f)*(1.-smoothstep(.45,1.,f));
   }
   dy+=2.*amp;dx+=amp*rel.x;
 }
 dx+=wind*(4.8*softZone(p,vec2(726.,92.),vec2(196.,204.))+2.*softZone(p,vec2(460.,127.),vec2(197.,158.))+softZone(p,vec2(1549.,225.),vec2(94.,43.)));
 float hair=max(softZone(p,vec2(1240.,672.),vec2(100.,183.)),softZone(p,vec2(1566.,679.),vec2(101.,186.)));
 dx+=1.2*wind*softZone(p,vec2(1502.,451.),vec2(33.,24.));
 dx+=hair*(4.9*sin(t*1.56+y*.009)+1.4*sin(t*2.+x*.05));
 dy+=hair*2.4*sin(t*1.56+y*.009);
 dx+=sin(t*1.52+y*.016)*3.4*softZone(p,vec2(1401.,644.),vec2(194.,102.))*(1.-softZone(p,vec2(1393.,698.),vec2(43.,136.)));
 }else if(mode>3.5 && mode<4.5){
  // ZERO BLACK SWAN HARBOR: expressive monotonic-phase arctic wind (dusk clouds -> Black Serpent breathing -> flowing hair/tassels/cloak -> bay lunar ripples)
  float startRamp=smoothstep(0.0,0.35,t);
  float gAmp=1.+uZeroGust*0.62;
  float wz=uZeroWind;
  // 1. Upper dusk-pink clouds visible drift (strictly excluding Moon, Serpent head & Cathedral/Tower)
  float skyZ=(1.-smoothstep(185.,295.,y))*(1.-softZone(p,vec2(470.,171.),vec2(66.,66.)))*(1.-softZone(p,vec2(1010.,140.),vec2(145.,120.)))*(1.-softZone(p,vec2(790.,330.),vec2(125.,110.)));
  dx+=skyZ*7.4*sin(wz*.18+x*.0045)*gAmp*startRamp;
  dy+=skyZ*1.8*cos(wz*.21+y*.011)*startRamp;

  // 2. Black Dragon-Serpent deep mythic breathing (strictly masked behind rigid red-brick clock tower & Zero's crown)
  float towerLock=softZone(p,vec2(1090.,335.),vec2(105.,180.));
  float zeroHeadLock=softZone(p,vec2(1335.,395.),vec2(165.,155.));
  float serpNeck=softZone(p,vec2(925.,195.),vec2(115.,125.))*(1.-towerLock);
  float serpTail=softZone(p,vec2(1495.,155.),vec2(335.,150.))*(1.-towerLock)*(1.-zeroHeadLock);
  float serpBreath=sin(t*.62+x*.0065)*startRamp;
  dx+=(serpNeck*2.9+serpTail*4.2)*serpBreath;
  dy+=(serpNeck*2.4+serpTail*3.1)*cos(t*.55+x*.008)*startRamp;

  // 3. Zero's long right-streaming pale-gold hair tips (face/eyes/braid-root strictly locked to 0; monotonic wz)
  float hairWeight=smoothstep(1490.,1730.,x)*softZone(p,vec2(1745.,555.),vec2(275.,195.))*(1.-zeroHeadLock)*startRamp;
  float wHair=sin(wz*1.68+x*.012-y*.009)+.45*sin(wz*2.55+y*.024);
  dx+=hairWeight*5.5*gAmp*wHair;
  dy+=hairWeight*3.1*gAmp*cos(wz*1.52+x*.014);

  // 4. Scarf braided tassels lower tip & billowing right Prussian-blue cloak hem (both silk-lace gloves strictly locked)
  float gloveLock=max(softZone(p,vec2(1210.,585.),vec2(75.,85.)),softZone(p,vec2(1395.,905.),vec2(75.,125.)));
  float tasselZ=softZone(p,vec2(1292.,860.),vec2(64.,62.))*(1.-gloveLock)*startRamp;
  dx+=tasselZ*2.3*gAmp*sin(wz*1.92-0.4+y*.028);
  float cloakZ=smoothstep(1548.,1785.,x)*softZone(p,vec2(1780.,890.),vec2(255.,230.))*(1.-gloveLock)*startRamp;
  dx+=cloakZ*4.7*gAmp*sin(wz*1.38-0.65+y*.011);
  dy+=cloakZ*2.2*gAmp*cos(wz*1.22+x*.009);

  // 5. Frozen mirror bay water channel lunar ripples (icebreaker hull & foreground brick edge 100% fixed)
  float shipLock=softZone(p,vec2(330.,825.),vec2(355.,195.));
  float brickLock=softZone(p,vec2(1015.,980.),vec2(180.,135.));
  float bayZ=max(softZone(p,vec2(790.,765.),vec2(185.,155.)),softZone(p,vec2(175.,620.),vec2(210.,82.)))*(1.-shipLock)*(1.-brickLock)*startRamp;
  dx+=bayZ*2.25*sin(y*.19+t*2.15+x*.025);
  dy+=bayZ*0.65*cos(y*.27-t*1.6+x*.02);
 }else if(mode>4.5){
  float sr=smoothstep(0.0,0.35,t);
  float we=uEriiWind;
  if(uEriiAct<0.5){
   // ACT 1 DUSK: silky crimson hair tails + hair tassels + gentle upper sunset cloud drift (face & duck strictly locked!)
   float galeWhip=1.+0.62*smoothstep(0.0,0.42,uEriiGaleProg);
   float faceLock=softZone(p,vec2(565.,368.),vec2(128.,135.));
   float duckLock=softZone(p,vec2(491.,163.),vec2(64.,56.));
   float tailZone=max(
     softZone(p,vec2(685.,830.),vec2(465.,225.)),
     softZone(p,vec2(315.,880.),vec2(275.,220.))
   )*(1.-faceLock)*(1.-duckLock)*sr;
   float tasselZone=max(
     softZone(p,vec2(325.,530.),vec2(128.,138.)),
     softZone(p,vec2(738.,465.),vec2(98.,142.))
   )*(1.-faceLock)*sr;
   float cloudZone=softZone(p,vec2(1180.,215.),vec2(720.,185.))*(1.-faceLock)*(1.-duckLock)*(1.-softZone(p,vec2(1136.,300.),vec2(95.,310.)))*sr;
   dx+=tailZone*(6.8*sin(we*1.48+x*.009-y*.007)+2.2*sin(we*2.42+y*.02))*galeWhip;
   dy+=tailZone*(3.0*cos(we*1.32+x*.011))*galeWhip;
   dx+=tasselZone*4.4*sin(we*1.92+y*.018)*galeWhip;
   dx+=cloudZone*5.2*sin(we*0.32+y*0.011);
   // Subtle in-place jelly bounce on the yellow duck when clicked (<=2.5% UV squish, zero double-duck ghosting!)
   if(uEriiDuck>0.01){
     float dq=softZone(p,vec2(491.,168.),vec2(46.,40.));
     float sq=sin(uEriiDuck*9.4247)*uEriiDuck*2.4;
     dy+=dq*sq;
   }
  }else if(uEriiAct<1.5 && uEriiAct2Hold>0.01){
   // ACT 2 HELD "CUTTING EVERYTHING" 4K CINEMAGRAPH: tilted capsule katanaLock keeps 100% of straight sword & gold hilt rigid!
   float hm=uEriiAct2Hold*sr;
   vec2 kA=vec2(768.,800.);
   vec2 kB=vec2(928.,238.);
   vec2 kDir=kB-kA;
   float kT=clamp(dot(p-kA,kDir)/dot(kDir,kDir),0.,1.);
   float katanaLock=1.-smoothstep(46.,98.,length(p-(kA+kDir*kT)));
   float luGuard=smoothstep(510.,620.,x);
   float hairTip=softZone(p,vec2(1075.,585.),vec2(160.,185.))*(1.-katanaLock)*hm;
   float skirtEdge=softZone(p,vec2(870.,865.),vec2(205.,170.))*(1.-katanaLock)*luGuard*hm;
   float skyCloud=softZone(p,vec2(960.,195.),vec2(470.,195.))*(1.-katanaLock)*hm;
   dx+=hairTip*(6.8*sin(we*1.92+x*.014-y*.011)+2.2*sin(we*2.82+y*.022));
   dy+=hairTip*(3.1*cos(we*1.68+x*.015));
   dx+=skirtEdge*(5.2*sin(we*1.56+y*.014));
   dy+=skirtEdge*(2.0*cos(we*1.36+x*.012));
   dx+=skyCloud*(5.4*sin(we*0.42+y*0.012));
  }else if(uEriiAct>1.5 && uEriiAct3Hold>0.01){
   // ACT 3 HELD RED WELL EMBRACE 4K CINEMAGRAPH: shallow crimson water ripples + whisper breeze on outer hair/hakama tips (embrace & hands 100% locked!)
   float hm3=uEriiAct3Hold*sr;
   float coreLock=max(
     softZone(p,vec2(860.,435.),vec2(325.,345.)),
     max(softZone(p,vec2(1032.,845.),vec2(108.,84.)),softZone(p,vec2(1735.,835.),vec2(168.,112.)))
   );
   float waterPool=smoothstep(895.,948.,y)*(1.-coreLock)*hm3;
   float hairLeft=softZone(p,vec2(335.,850.),vec2(215.,145.))*(1.-coreLock)*(1.-smoothstep(895.,935.,y))*hm3;
   float hakamaRight=softZone(p,vec2(1415.,695.),vec2(185.,125.))*(1.-coreLock)*hm3;
   dx+=waterPool*(2.6*sin(y*.22+t*2.05+x*.024)+1.1*cos(y*.37-t*1.45));
   dy+=waterPool*(0.72*cos(y*.28-t*1.65+x*.018));
   dx+=hairLeft*(2.9*sin(we*1.65+x*.014-y*.01));
   dy+=hairLeft*(1.4*cos(we*1.42+x*.015));
   dx+=hakamaRight*(2.3*sin(we*1.48+y*.016));
  }
  // Expanding circular refractive shockwave ring synced to Act 2 impact burst & click slashes
  if(uEriiShock.y>0.005){
   vec2 sRel=(uv-vec2(0.48,0.48))*vec2(1.777,1.0);
   float sR=length(sRel);
   float ds=(sR-uEriiShock.x)*11.5;
   float band=exp(-(ds*ds))*uEriiShock.y;
   dx+=band*(sRel.x/(sR+0.04))*26.0;
   dy-=band*(sRel.y/(sR+0.04))*26.0;
  }
  // Radial Red Well deep-water ripple distortion during 2 -> 3 plunge (true isotropic circular wave!)
  if(uEriiPlunge>0.01){
   vec2 rel=(uv-vec2(0.5,0.5))*vec2(1.777,1.0);
   float r=length(rel);
   float rip=sin(r*26.0-t*10.2)*exp(-r*1.85)*uEriiPlunge*24.0;
   dx+=rip*(rel.x/(r+0.05));
   dy-=rip*(rel.y/(r+0.05));
  }
 }
 return uv+vec2(dx,-dy)/vec2(1920.,1088.);
}
vec3 sampleLivingScene(
          sampler2D colorTex,
          sampler2D depthTex,
          vec2 baseUv,
          float parallaxAmp,
          float mood,
          float waterLine,
          vec2 camShift,
          float timeVal,
          float awakenVal, bool activeLayer
        ) {
          // Iterative depth refinement for crisp foreground-over-background separation
          vec2 uv = baseUv;
          float d = texture2D(depthTex, clamp(uv, 0.004, 0.996)).r;
          for (int i = 0; i < 5; i++) {
            vec2 off = camShift * (d - 0.44) * parallaxAmp;
            vec2 testUv = clamp(baseUv - off, 0.004, 0.996);
            float dNext = texture2D(depthTex, testUv).r;
            d = mix(d, dNext, 0.55);
          }
          vec2 displaced = baseUv - camShift * (d - 0.44) * parallaxAmp;

          // Subtle organic water / wet-road reflection shimmer strictly below waterLine
          if (waterLine > 0.01 && displaced.y < waterLine) {
            float wMask = (1.-smoothstep(waterLine-.09,waterLine,displaced.y))*(1.-smoothstep(.32,.39,displaced.x))*smoothstep(.105,.19,displaced.y);
            float wave1 = sin(displaced.y * 92.0 - timeVal * 2.1 + displaced.x * 14.0);
            float wave2 = cos(displaced.y * 148.0 + timeVal * 1.45 - displaced.x * 22.0);
            displaced.x += (wave1 * 0.0014 + wave2 * 0.0008) * wMask;
            displaced.y += wave1 * 0.00055 * wMask;
          }

          // Subtle Junyan localized heat-haze distortion near lower-right embers in rain_fire mood
          if (mood > 1.5 && mood < 2.5) {
            vec2 heatCenter = vec2(.862,.123);
            float hDist = length((displaced - heatCenter) * vec2(1.0, 1.55));
            float heatMask = exp(-hDist * hDist * 139.0) * (0.45 + awakenVal * 1.25);
            float shimmer = sin(displaced.y * 64.0 - timeVal * 6.2 + displaced.x * 18.0);
            displaced.x += shimmer * 0.0014 * heatMask;
          }

          if(activeLayer)displaced=windUv(displaced,timeVal,uMode);
          vec2 safeUv = clamp(displaced, 0.002, 0.998);
          vec3 col = texture2D(colorTex, safeUv).rgb;
          float isVidSample = (mood > 3.5) ? (activeLayer ? uEriiVideo : uEriiVideoPrev) : 0.0;
          if (isVidSample > 0.5) {
            col = srgbToLinear(col);
          }
          // Optical 50mm f/1.4 bokeh lens defocus during Act 1 -> Act 2 Sakura Gale Eclipse!
          if (mood > 3.5 && activeLayer && uEriiGaleDefocus > 0.01) {
            vec2 bScale = vec2(1.0 / max(0.6, uAspect), 1.0) * (0.0095 * uEriiGaleDefocus);
            vec3 acc = col * 1.15;
            float wSum = 1.15;
            for (int k = 0; k < 6; k++) {
              float fk = float(k);
              float ang = fk * 2.39996 + 0.35;
              float rad = 0.52 + 0.48 * fract(fk * 0.618);
              vec2 tUv = clamp(safeUv + vec2(cos(ang), sin(ang)) * bScale * rad, 0.002, 0.998);
              vec3 tap = texture2D(colorTex, tUv).rgb;
              if (isVidSample > 0.5) tap = srgbToLinear(tap);
              float w = 1.0 + dot(tap, vec3(0.35, 0.45, 0.20)) * 1.35;
              acc += tap * w;
              wSum += w;
            }
            col = acc / wSum;
          }
          // True linear-space GPU pixel crossfade from parked Act 2 OR Act 3 video last frame -> 4K held still (0.000% jump on ANY GPU!)
          if (mood > 3.5 && activeLayer && uEriiAct > 0.5 && uEriiHasEndTex > 0.5 && uEriiHoldMix > 0.002) {
            vec3 stillCol = texture2D(uEriiEndTex, safeUv).rgb;
            float hm = uEriiHoldMix * uEriiHoldMix * (3.0 - 2.0 * uEriiHoldMix);
            col = mix(col, stillCol, hm);
          }

          // ZERO V2.1: 3D Depth-Occluded Mirror Dimension + Obsidian Dragon-Scale Rim Glint + Dual Click-to-Shatter
          if (mood > 2.5 && mood < 3.5 && activeLayer) {
            vec2 p1920 = vec2(safeUv.x, 1.0 - safeUv.y) * vec2(1920.0, 1088.0);
            // Pixel-accurate 3D depth occlusion from zero-harbor-depth.webp (Zero's face, streaming hair & billowing right cloak are d=0.65..0.92 vs background 0.00..0.17!)
            float dSafe = texture2D(depthTex, safeUv).r;
            float depthHero = smoothstep(0.32, 0.56, dSafe) * smoothstep(1040.0, 1180.0, p1920.x);
            float headShield = softZone(p1920, vec2(1330.0, 410.0), vec2(175.0, 165.0));
            float hairTipShield = softZone(p1920, vec2(1745.0, 565.0), vec2(215.0, 145.0));
            float heroProtect = 1.0 - max(depthHero, max(headShield, hairTipShield));

            // 1. Black Dragon-Serpent Obsidian Scale-Ridge Metallic Glint (strictly obsidian scales l0<=0.048, masked off clock tower & right radar!)
            float towerGuard = 1.0 - softZone(p1920, vec2(1068.0, 295.0), vec2(115.0, 210.0));
            float radarGuard = 1.0 - softZone(p1920, vec2(1705.0, 275.0), vec2(135.0, 125.0));
            float serpZone = max(softZone(p1920, vec2(965.0, 175.0), vec2(185.0, 145.0)), softZone(p1920, vec2(1470.0, 140.0), vec2(325.0, 130.0))) * towerGuard * radarGuard * heroProtect;
            if (serpZone > 0.02 && (uZeroDragon > 0.01 || timeVal > 0.1)) {
              float l0 = dot(col, vec3(0.299, 0.587, 0.114));
              float l1 = dot(texture2D(colorTex, clamp(safeUv + vec2(0.0014, 0.0018), 0.002, 0.998)).rgb, vec3(0.299, 0.587, 0.114));
              float darkScaleEdge = smoothstep(0.012, 0.055, abs(l1 - l0)) * (1.0 - smoothstep(0.015, 0.048, l0));
              float spinePos = clamp((p1920.x - 840.0) / 960.0, 0.0, 1.0);
              float ds = (fract(timeVal * 0.11) - spinePos) * 5.2;
              float sweep = exp(-(ds * ds));
              float glintPower = serpZone * darkScaleEdge * (0.34 * sweep + uZeroDragon * 1.05);
              col += mix(vec3(0.18, 0.28, 0.40), vec3(0.42, 0.28, 0.08), 0.45 + 0.55 * uZeroDragon) * glintPower;
            }

            // 2. Yanling "Mirror Pupil": Full-Harbor 3D-Occluded Panoramic Voronoi Crystal Mirror Dimension
            if (uZeroMirror > 0.001 && heroProtect > 0.01) {
              vec2 eyeOrigin = vec2(1312.0, 411.0);
              vec2 relEye = p1920 - eyeOrigin;
              float rNorm = length(relEye * vec2(0.76, 1.0)) / 1280.0;
              float waveInside = 1.0 - smoothstep(uZeroMirrorWave - 0.14, uZeroMirrorWave, rNorm);
              float dw = (rNorm - uZeroMirrorWave) * 14.5;
              float waveFlash = exp(-(dw * dw)) * smoothstep(0.02, 0.12, uZeroMirrorWave) * (1.0 - smoothstep(1.22, 1.44, uZeroMirrorWave));
              float shardStr = uZeroMirror * waveInside * heroProtect;
              if (shardStr > 0.004 || waveFlash > 0.02) {
                // Tilted anisotropic crystal lattice (sweeping sharp architectural mirror panes, never uniform honeycomb!)
                vec2 rotP = vec2(relEye.x * 0.92 - relEye.y * 0.39, relEye.x * 0.39 + relEye.y * 0.92);
                vec4 vg = voronoiGlass(rotP / vec2(310.0, 235.0) + vec2(3.7, 1.9));
                col = shadeMirrorShard(col, colorTex, safeUv, vg, shardStr, timeVal, waveFlash * heroProtect * uZeroMirror);
              }
            }

            // 3. Interactive Canvas Click: Dual Concurrent Local Self-Healing Voronoi Mirror Fractures!
            if (uZeroCrackA.z > 0.002 && heroProtect > 0.01) {
              float dA = length(p1920 - uZeroCrackA.xy);
              if (dA < 190.0) {
                float cZone = (1.0 - smoothstep(46.0, 185.0, dA)) * uZeroCrackA.z * heroProtect;
                if (cZone > 0.005) {
                  vec2 rpA = p1920 - uZeroCrackA.xy;
                  vec2 tiltA = vec2(rpA.x * 0.88 - rpA.y * 0.47, rpA.x * 0.47 + rpA.y * 0.88);
                  vec4 vClick = voronoiGlass(tiltA / vec2(88.0, 64.0) + vec2(uZeroCrackA.w, uZeroCrackA.w * 1.7));
                  col = shadeMirrorShard(col, colorTex, safeUv, vClick, cZone, timeVal, cZone * 0.45);
                }
              }
            }
            if (uZeroCrackB.z > 0.002 && heroProtect > 0.01) {
              float dB = length(p1920 - uZeroCrackB.xy);
              if (dB < 190.0) {
                float cZone = (1.0 - smoothstep(46.0, 185.0, dB)) * uZeroCrackB.z * heroProtect;
                if (cZone > 0.005) {
                  vec2 rpB = p1920 - uZeroCrackB.xy;
                  vec2 tiltB = vec2(rpB.x * 0.88 + rpB.y * 0.47, -rpB.x * 0.47 + rpB.y * 0.88);
                  vec4 vClick = voronoiGlass(tiltB / vec2(88.0, 64.0) + vec2(uZeroCrackB.w, uZeroCrackB.w * 1.7));
                  col = shadeMirrorShard(col, colorTex, safeUv, vClick, cZone, timeVal, cZone * 0.45);
                }
              }
            }
          }

          // ERII ACT 2 CINEMA RADIAL CHROMATIC ABERRATION + UNIFIED CRIMSON HARMONIZATION (0% video-to-still color jump!)
          if (mood > 3.5) {
            float eriiActLin = activeLayer ? uEriiAct : uEriiActPrev;
            if (activeLayer && uEriiChroma > 0.005) {
              vec2 toC = safeUv - vec2(0.5, 0.5);
              vec2 off = toC * 0.018 * uEriiChroma;
              vec3 sR = texture2D(colorTex, clamp(safeUv + off, 0.002, 0.998)).rgb;
              vec3 sB = texture2D(colorTex, clamp(safeUv - off, 0.002, 0.998)).rgb;
              if (isVidSample > 0.5) {
                sR = srgbToLinear(sR);
                sB = srgbToLinear(sB);
              }
              vec3 cCol = vec3(sR.r * 1.08, col.g * 0.97, sB.b * 1.02);
              col = mix(col, cCol, clamp(uEriiChroma * 0.75, 0.0, 0.75));
            }
            if (eriiActLin > 0.5 && eriiActLin < 1.5) {
              // Subtle cinema deep-crimson harmonization applied IDENTICALLY to Act 2 video & 4K held still (zero seam!)
              col *= vec3(1.03, 0.93, 0.86);
            }
            if (activeLayer && uEriiBloomTint > 0.005) {
              float redHot = smoothstep(0.32, 0.95, col.r - col.g * 0.35);
              col += vec3(0.96, 0.12, 0.24) * redHot * uEriiBloomTint * 0.22;
            }
          }

          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          if(activeLayer)col=weather(col,safeUv,timeVal,uMode);

          // Act 1 -> Act 2 "SAKURA GALE ECLIPSE" (逆风红樱卷幕 · 暮色吞没):
          // Placed strictly BEFORE uArt so 1) academy/mingfei(cleanSky)/courtyard/zihang/zero stay 100% bit-identical,
          // and 2) 200+ rushing 2D crimson & 50mm bokeh sakura petals in uArt render vividly OVER the velvet-crimson gale curtain!
          if (mood > 3.5 && activeLayer && uEriiGaleProg > 0.001) {
            if (uEriiAct < 0.5) {
              float duskShift = smoothstep(0.02, 0.44, uEriiGaleProg);
              float lumaG = dot(col, vec3(0.299, 0.587, 0.114));
              vec3 crimsonDusk = vec3(
                min(1.0, col.r * 0.88 + lumaG * 0.16),
                col.g * 0.24 + lumaG * 0.02,
                col.b * 0.38 + lumaG * 0.08
              ) * 0.74;
              col = mix(col, crimsonDusk, duskShift * 0.88);
            } else {
              float dawnIn = smoothstep(0.54, 0.94, uEriiGaleProg);
              col = mix(col * vec3(0.86, 0.32, 0.42) + vec3(0.032, 0.004, 0.011), col, dawnIn);
            }

            float dWind = (vUv.x - 0.5) * 0.80 + (vUv.y - 0.5) * 0.60;
            float mWave = (mistNoise(vUv * vec2(3.6, 2.8) - vec2(timeVal * 0.92, timeVal * 0.62)) - 0.5) * 0.24;
            float pDiag = dWind + mWave;
            float leadFront = mix(-1.32, 1.32, smoothstep(0.04, 0.41, uEriiGaleProg));
            float trailFront = mix(-1.32, 1.32, smoothstep(0.58, 0.96, uEriiGaleProg));
            float coverIn = 1.0 - smoothstep(leadFront - 0.46, leadFront + 0.46, pDiag);
            float coverOut = smoothstep(trailFront - 0.46, trailFront + 0.46, pDiag);
            float veilMask = coverIn * coverOut;

            float swirl = mistNoise(vUv * vec2(5.4, 3.8) - vec2(timeVal * 1.85, timeVal * 1.18));
            vec3 galeVeil = vec3(0.026, 0.004, 0.012) + vec3(0.15, 0.013, 0.046) * smoothstep(0.24, 0.88, swirl);
            float rimEdge = veilMask * (1.0 - veilMask) * 4.0;
            galeVeil += vec3(0.36, 0.038, 0.11) * rimEdge;
            if (uEriiHeartbeat > 0.005) {
              float hDist = length((vUv - vec2(0.5, 0.5)) * vec2(1.35, 1.0));
              galeVeil += vec3(0.26, 0.022, 0.058) * exp(-hDist * hDist * 5.2) * uEriiHeartbeat;
            }
            col = mix(col, galeVeil, veilMask);
          }

          vec2 artUv = safeUv;
          if (mood > 3.5 && activeLayer && uEriiGaleProg > 0.001) {
            vec2 galeArtUv = clamp(coverUv(vUv, uAspect, 1920.0 / 1088.0, 1.046, vec2(0.5, 0.5)), 0.002, 0.998);
            float galeUvMix = smoothstep(0.0, 0.18, uEriiGaleProg) * (1.0 - smoothstep(0.82, 1.0, uEriiGaleProg));
            artUv = mix(safeUv, galeArtUv, galeUvMix);
          }
          vec4 art = activeLayer ? texture2D(uArt, artUv) : texture2D(uOldArt, safeUv);
          col = mix(col, art.rgb, art.a);

          float eriiActLift = activeLayer ? uEriiAct : uEriiActPrev;
          float eriiLiftVal = eriiActLift < 0.5 ? mix(0.14, 0.055, smoothstep(0.0, 0.45, activeLayer ? uEriiGaleProg : 0.0)) : 0.055;
          float lift = (mood > 1.5 && mood < 2.5) ? 0.29 : (mood > 2.5 && mood < 3.5 ? 0.08 : (mood > 3.5 ? eriiLiftVal : 0.22));
          col += lift * col * (1.0 - col);

          // Scene-tailored restrained optical atmosphere
          if (mood < 0.5) {
            // ACADEMY: subtle breathing diagonal chalk-gold Tyndall veil from upper-right
            float diag = (safeUv.x * 0.72 + safeUv.y * 0.68);
            float shafts = sin(safeUv.x * 19.0 - safeUv.y * 12.0 + timeVal * 0.22) * 0.5 + 0.5;
            shafts = shafts * shafts;
            float rayMask = smoothstep(0.62, 1.25, diag) * smoothstep(0.28, 0.85, safeUv.y);
            float breath = 0.75 + 0.25 * sin(timeVal * 0.65);
            col += vec3(0.96, 0.84, 0.62) * shafts * rayMask * (0.048 * breath + awakenVal * 0.08);
          } else if (mood < 1.5) {
            // MINGFEI DAWN: warm sunlit chalk-dawn backlight & gentle horizon breath
            vec2 sunPos = vec2(0.84, 0.82);
            float sDist = length((safeUv - sunPos) * vec2(1.0, 1.3));
            float sunHalo = exp(-sDist * sDist * 2.8);
            float shafts = sin(safeUv.x * 16.0 - safeUv.y * 11.0 - timeVal * 0.24) * 0.5 + 0.5;
            col += vec3(1.0, 0.89, 0.68) * sunHalo * (0.065 + 0.03 * shafts + awakenVal * 0.11);
          } else if (mood < 2.5) {
            float heat=softZone(safeUv,vec2(.835,.109),vec2(.14,.19));
            col+=heat*(.05+.15*awakenVal)*vec3(1.,.45,.12);
          } else if (mood < 3.5) {
            // ZERO ARCTIC MIRROR: subtle cold moon-halo breath preserving painterly pastel-dusk palette
            vec2 moonUv = vec2(0.245, 0.843);
            float mDist = length((safeUv - moonUv) * vec2(1.0, 1.0));
            float moonGlow = exp(-mDist * mDist * 26.0) * (0.028 + 0.012 * sin(timeVal * 0.55));
            col += vec3(0.84, 0.90, 1.0) * moonGlow;
          } else {
            // ERII 3-ACT OPTICAL ATMOSPHERE (strictly keyed by activeLayer so departing Act 1/2 frames stay spotless)
            float eriiAct = activeLayer ? uEriiAct : uEriiActPrev;
            if (eriiAct < 0.5) {
              float sunGaleFade = activeLayer ? (1.0 - smoothstep(0.02, 0.36, uEriiGaleProg)) : 1.0;
              vec2 sunUv = vec2(0.767, 0.715);
              float sDist = length((safeUv - sunUv) * vec2(1.25, 1.0));
              float sunHalo = exp(-sDist * sDist * 5.2);
              float breath = (0.78 + 0.22 * sin(timeVal * 0.62)) * sunGaleFade;
              col += vec3(1.0, 0.78, 0.54) * sunHalo * (0.085 * breath);
              // Restrained 50mm anamorphic warm horizontal sunset streak + pointer-reactive subtle bokeh ghost
              if (activeLayer && sunGaleFade > 0.005) {
                float hy = (safeUv.y - sunUv.y) * 32.0;
                float hx = (safeUv.x - sunUv.x) * 2.1;
                float hLine = exp(-(hy * hy)) * exp(-(hx * hx));
                col += vec3(1.0, 0.74, 0.50) * hLine * (0.085 * breath);
                vec2 axis = vec2(0.5, 0.5) - sunUv + camShift * 0.025;
                vec2 b1 = sunUv + axis * 0.72;
                vec2 b2 = sunUv + axis * 1.38;
                float g1d = length((safeUv - b1) * vec2(1.35, 1.0)) * 9.5;
                float g2d = length((safeUv - b2) * vec2(1.35, 1.0)) * 7.2;
                float g1 = exp(-(g1d * g1d));
                float g2 = exp(-(g2d * g2d));
                col += vec3(1.0, 0.80, 0.58) * g1 * 0.042 * breath;
                col += vec3(1.0, 0.64, 0.62) * g2 * 0.032 * breath;
              }
            } else if (eriiAct < 1.5) {
              float galeClear = activeLayer && uEriiGaleProg > 0.001 ? smoothstep(0.58, 0.92, uEriiGaleProg) : 1.0;
              vec2 glowUv = vec2(0.49, 0.45);
              float gDist = length((safeUv - glowUv) * vec2(1.1, 1.0));
              float boost = activeLayer ? uEriiBloomTint : 0.0;
              col += vec3(1.0, 0.18, 0.34) * exp(-gDist * gDist * 4.5) * (0.025 + 0.10 * boost) * galeClear;
              // Held "Cutting Everything" 4K Cinemagraph: pixel-aligned katana edge sweep + painted spatial-cut afterglow
              if (activeLayer && uEriiAct2Hold > 0.01) {
                vec2 bA = vec2(0.404, 0.283);
                vec2 bB = vec2(0.468, 0.737);
                vec2 bDir = bB - bA;
                float bT = clamp(dot(safeUv - bA, bDir) / dot(bDir, bDir), 0.0, 1.0);
                float bDist = length((safeUv - (bA + bDir * bT)) * vec2(1.777, 1.0));
                float dSw = (bT - fract(timeVal * 0.22)) * 4.2;
                float bladePulse = 0.34 + 0.66 * exp(-(dSw * dSw));
                float bladeGlow = exp(-bDist * 145.0) * bladePulse;
                col += mix(vec3(1.0, 0.18, 0.34), vec3(1.0, 0.92, 0.90), 0.45 * bladePulse) * bladeGlow * uEriiAct2Hold * 0.22;

                float cut1 = abs(dot(safeUv - vec2(0.466, 0.683), vec2(0.942, -0.336)));
                float cut2 = abs(dot(safeUv - vec2(0.500, 0.794), vec2(-0.154, 0.988)));
                float cut3 = abs(dot(safeUv - vec2(0.729, 0.388), vec2(-0.789, 0.614)));
                float flow1 = 0.55 + 0.45 * sin(safeUv.y * 16.0 - timeVal * 2.2);
                float flow2 = 0.55 + 0.45 * sin(safeUv.x * 14.0 + timeVal * 1.8);
                float rift = exp(-cut1 * 96.0) * flow1 * smoothstep(0.28, 0.45, safeUv.y)
                           + exp(-cut2 * 112.0) * flow2 * 0.56 * smoothstep(0.32, 0.42, safeUv.x) * (1.0 - smoothstep(0.68, 0.78, safeUv.x))
                           + exp(-cut3 * 106.0) * flow1 * 0.52 * smoothstep(0.56, 0.64, safeUv.x);
                float fgGuard = smoothstep(0.28, 0.38, safeUv.x);
                col += vec3(1.0, 0.24, 0.40) * rift * fgGuard * uEriiAct2Hold * 0.14;
              }
            } else {
              // Deep Red Well cold spotlight vignette + breathing pale-moonlight embrace aura on held 4K still
              float prog = activeLayer ? uEriiRedWellProg : 0.5;
              float cDist = length((safeUv - vec2(0.48, 0.50)) * vec2(1.05, 1.0));
              float vigAmt = mix(0.24, 0.35, smoothstep(0.55, 0.82, prog));
              col *= 1.0 - smoothstep(0.32, 0.94, cDist) * vigAmt;
              if (activeLayer && uEriiAct3Hold > 0.01) {
                float mBreath = 0.64 + 0.36 * sin(timeVal * 0.72);
                float eDist = length((safeUv - vec2(0.46, 0.60)) * vec2(1.15, 1.0));
                col += vec3(0.74, 0.86, 1.0) * exp(-eDist * eDist * 6.2) * (0.048 * mBreath * uEriiAct3Hold);
              }
            }
            if (activeLayer && uEriiPlunge > 0.01) {
              // Cold deep-abyssal blue-black Red Well water curtain descending from top of frame
              float pMask = smoothstep(0.0, 1.0, uEriiPlunge);
              float waterCurtain = smoothstep(1.0 - pMask * 1.35, 1.0 - pMask * 0.65, safeUv.y);
              vec3 abyssWater = mix(vec3(0.04, 0.03, 0.08), vec3(0.02, 0.07, 0.14), waterCurtain);
              col = mix(col, abyssWater, clamp(pMask * 0.78, 0.0, 0.86));
            }
            if (activeLayer && uEriiBloom > 0.01) {
              float bDist = length((safeUv - vec2(0.48, 0.50)) * vec2(1.1, 1.0));
              float rad = exp(-bDist * bDist * 1.45);
              vec3 warmGlow = mix(vec3(1.0, 0.84, 0.68), vec3(1.0, 0.97, 0.90), uEriiBloom);
              col = mix(col, warmGlow, clamp(uEriiBloom * (0.58 + 0.58 * rad), 0.0, 0.96));
            }
            if (activeLayer && uEriiBlackout > 0.002) {
              col = mix(col, vec3(0.022, 0.004, 0.009), uEriiBlackout);
            }
          }
          return col;
        }

        void main() {
          float breathX = sin(uTime * 0.36) * 0.14;
          float breathY = cos(uTime * 0.27) * 0.08;
          vec2 camShift = vec2(uPointer.x + breathX, uPointer.y + breathY);

          float easeMix = uMix * uMix * (3.0 - 2.0 * uMix);
          float zoomCurr = 1.046 + uEriiZoom;
          vec2 uvCurr = coverUv(vUv + vec2(uEriiShake.x, uEriiSinkY + uEriiShake.y), uAspect, uImgAspectCurr, zoomCurr, uFocus);
          vec3 colCurr = sampleLivingScene(
            uTexCurr, uDepthCurr, uvCurr, uParallaxCurr, uMoodCurr, uWaterCurr, camShift, uTime, uAwaken,true
          );

          vec3 col = colCurr;
          if (uMix < 0.999) {
            float zoomPrev = 1.046;
            vec2 uvPrev = coverUv(vUv, uAspect, uImgAspectPrev, zoomPrev, uOldFocus);
            vec3 colPrev = sampleLivingScene(
              uTexPrev, uDepthPrev, uvPrev, uParallaxPrev, uMoodPrev, uWaterPrev, camShift, uTime, 0.0,false
            );
            // Soft directional optical dissolve sweep + whisper light-veil at transition peak
            float sweep = smoothstep(0.0, 1.0, clamp((easeMix * 1.35) - (vUv.x * 0.35), 0.0, 1.0));
            col = mix(colPrev, colCurr, sweep);

          }

          // Subtle cinema vignette + 35mm photographic grain tying painting and optics together
          float dist = length((vUv - 0.5) * vec2(1.08, 1.0));
          float vig = 1.0 - smoothstep(0.46, 0.98, dist) * 0.22;
          col *= vig;

          float grain = (hash12(vUv * vec2(1280.0, 720.0) + fract(uTime * 13.7)) - 0.5) * 0.017;
          col += grain;

          gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
        }
      `});const u=new kl(2,2),d=new ha(u,this.quadMat);this.scene.add(d),this.disposables.push(u,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}get reducedMotion(){return this.art.isReduced}setEriiActListener(e){this.onEriiActChange=e}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,s){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const u=this.pending.get(e.id);if(u){u.push(()=>{const _=this.cache.get(e.id);_?i==null||i(_):s==null||s()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const _ of d)_()};let m=null,g=null,v=1920/1088;const p=()=>{if(!m||!g)return;const _={color:m,depth:g,aspect:v};this.cache.set(e.id,_),h(),i==null||i(_)};this.loader.load(e.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=yn,_.minFilter=fa,_.magFilter=Ge,_.anisotropy=8,_.wrapS=dn,_.wrapT=dn;const y=_.image;y!=null&&y.width&&(y!=null&&y.height)&&(v=y.width/y.height),m=_,this.disposables.push(_),p()},void 0,()=>{this.disposed||(h(),s==null||s())}),this.loader.load(e.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=ji,_.minFilter=Ge,_.magFilter=Ge,_.wrapS=dn,_.wrapT=dn,g=_,this.disposables.push(_),p()},void 0,()=>{g=this.fallbackDepth,p()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value;const i=this.currentConfig.id,s=i==="erii"&&Number(this.quadMat.uniforms.uEriiHasEndTex.value)>.5&&Number(this.quadMat.uniforms.uEriiHoldMix.value)>=.5;s&&(this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uEriiEndTex.value),this.quadMat.uniforms.uEriiActPrev.value=i==="erii"?this.eriiStage.act:0,this.quadMat.uniforms.uEriiVideoPrev.value=i==="erii"&&!s?this.quadMat.uniforms.uEriiVideo.value:0,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=Bu(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const l=this.oldLayer.image.getContext("2d");l.clearRect(0,0,1920,1088),l.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.enterScene(e.id,i),i==="erii"&&e.id!=="erii"&&this.eriiStage.leave(),e.id==="courtyard"&&this.eriiStage.preload(),e.id==="erii"&&this.eriiStage.enter(this.art.isReduced),this.loadSceneAssets(e,u=>{e.id==="erii"&&this.eriiStage.setAct1Assets(u.color,u.depth,u.aspect),this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=u.color,this.quadMat.uniforms.uDepthCurr.value=u.depth,this.quadMat.uniforms.uImgAspectCurr.value=u.aspect)})}triggerAwaken(){return this.currentConfig.id==="erii"?this.transitionProgress<.96?!1:this.eriiStage.triggerNext(this.art.isReduced):this.art.trigger(this.currentConfig.id)}screenToArt(e,i){const s=this.renderer.domElement.getBoundingClientRect(),l=(e-s.left)/Math.max(1,s.width),u=1-(i-s.top)/Math.max(1,s.height),d=s.width/Math.max(1,s.height),h=Number(this.quadMat.uniforms.uImgAspectCurr.value)||16/9,m=Number(this.quadMat.uniforms.uEriiSinkY.value)||0;let g=l-.5,v=u+m-.5;d>h?v*=h/d:g*=d/h;const p=.5*Math.max(0,1-d/h),_=this.focusSmooth.x,y=this.focusSmooth.y,E=xn.clamp(_-.5,-p,p)*xn.smoothstep(p,0,.22),T=g+.5+E,M=v+.5,S=1.046+(Number(this.quadMat.uniforms.uEriiZoom.value)||0),D=xn.clamp(_+(T-_)/S,0,1),C=xn.clamp(y+(M-y)/S,0,1);return[D*1920,(1-C)*1088]}bindEvents(){const e=this.renderer.domElement,i=p=>{const _=e.getBoundingClientRect(),y=(p.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((p.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(y,E),this.currentConfig.id==="zero"||this.currentConfig.id==="erii"){const[T,M]=this.screenToArt(p.clientX,p.clientY);this.art.setPointer(this.currentConfig.id,T,M)}if(this.isDragging){this.dragDist+=Math.hypot(p.clientX-this.lastDrag.x,p.clientY-this.lastDrag.y);const T=(p.clientX-this.lastDrag.x)/Math.max(1,_.width),M=-(p.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:p.clientX,y:p.clientY},this.dragOffset.x=xn.clamp(this.dragOffset.x+T*2.2,-.85,.85),this.dragOffset.y=xn.clamp(this.dragOffset.y+M*1.8,-.6,.6)}},s=p=>{this.isDragging=!0,this.lastDrag={x:p.clientX,y:p.clientY},this.downPos={x:p.clientX,y:p.clientY},this.dragDist=0},l=p=>{const _=this.isDragging;if(this.isDragging=!1,_&&this.dragDist<6&&Math.hypot(p.clientX-this.downPos.x,p.clientY-this.downPos.y)<6){if(this.currentConfig.id==="zero"){const[y,E]=this.screenToArt(p.clientX,p.clientY),T=this.art.click("zero",y,E);T&&fn.playZeroTap(T)}else if(this.currentConfig.id==="erii"){const[y,E]=this.screenToArt(p.clientX,p.clientY),T=this.art.clickErii(y,E);T==="slash"&&this.eriiStage.notifySlashClick(),T&&fn.playEriiTap(T)}}},u=()=>{this.eriiStage.onVisibilityChange(document.hidden,this.art.isReduced),document.hidden&&(fn.ambience("",0,!1,!1),fn.arctic(!1,1,0,0),fn.eriiAmbience(!1,0,0,!1))};document.addEventListener("visibilitychange",u);const d=()=>{const p=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==d0(p,_)&&this.renderer.setPixelRatio(d0(p,_)),this.renderer.setSize(p,_),this.quadMat.uniforms.uAspect.value=p/_},h=this.renderer.domElement,m=()=>{if(this.rescue)return;const p=document.createElement("canvas");p.width=1920,p.height=1088,p.style.objectFit="cover";const _=p.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,h.style.display="none",this.container.appendChild(p))},g=()=>{var p;(p=this.rescue)==null||p.canvas.remove(),this.rescue=void 0,h.style.display=""};h.addEventListener("webglcontextlost",m),h.addEventListener("webglcontextrestored",g),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",s),window.addEventListener("pointerup",l);const v=new ResizeObserver(d);v.observe(this.container),window.addEventListener("resize",d),this.disposables.push({dispose:()=>{h.removeEventListener("webglcontextlost",m),h.removeEventListener("webglcontextrestored",g),g(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",s),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",u),v.disconnect(),window.removeEventListener("resize",d)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();this.eriiStage.dispose(),fn.ambience("",0,!1,!1),fn.storm(!1,1,0),fn.arctic(!1,1,0,0),fn.eriiAmbience(!1,0,0,!1),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function S5(){const r=Un.useRef(null),e=Un.useRef(null),[i,s]=Un.useState("academy"),[l,u]=Un.useState("mingfei"),d=Un.useRef(0),[h,m]=Un.useState(""),[g,v]=Un.useState(!1),[p,_]=Un.useState(!1),[y,E]=Un.useState(!1),[T,M]=Un.useState(0);Un.useEffect(()=>{const F=r.current;if(!F)return;const P=new y5(F,Ud);return P.setEriiActListener(M),P.preloadScenes([Ld,xr.mingfei.scene,xr.zihang.scene,xr.zero.scene,xr.erii.scene]),e.current=P,()=>{P.dispose(),e.current=null}},[]);const S=Un.useCallback((F,P=!1)=>{const k=e.current;if(!k)return;const it=++d.current;m("正在载入场景…"),k.whenReady(F,ht=>{if(!(d.current!==it||e.current!==k)){if(!ht){m("画面未载入，请重新点击。");return}if(m(""),_(!1),E(!1),M(0),k.transitionTo(F),F.id==="academy"||F.id==="courtyard")s(F.id);else if(s("character"),u(F.id),P){fn.playSceneTransition(F.id);return}fn.playPortalChime()}})},[]),D=Un.useCallback(()=>S(xr[l].scene),[S,l]),C=Un.useCallback(()=>S(Ld),[S]),b=Un.useCallback(()=>S(Ud),[S]),z=Un.useCallback(()=>{const F=e.current;if(!(!F||i!=="character"||!F.triggerAwaken()))if(E(F.guest),l==="zero")fn.playMirrorPupil(F.reducedMotion);else{if(l==="erii")return;F.guest&&fn.playAwakenChord(l)}},[l,i]),H=Un.useCallback(F=>{F===l&&i==="character"?z():S(xr[F].scene,!0)},[l,z,i,S]);Un.useEffect(()=>{const F=P=>{if(P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement)return;if(P.repeat){P.preventDefault();return}const k=P.key.toLowerCase();if(k==="m"){v(fn.toggle());return}if(k==="h"){_(it=>!it);return}if(P.key==="Escape"){p?_(!1):i==="character"?C():i==="courtyard"&&b();return}if(!(P.target instanceof HTMLButtonElement&&(k==="enter"||k===" "&&i!=="character"))){if(i!=="character"){P.key==="Enter"&&(P.preventDefault(),i==="academy"?C():D());return}if(P.key==="1"||P.key==="2"||P.key==="3"||P.key==="4"){const it=Nd[Number(P.key)-1];it&&H(it)}else(P.key===" "||P.code==="Space")&&(P.preventDefault(),z())}};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[D,C,b,H,z,i,p]);const R=xr[l],V=i==="academy"?Ud:i==="courtyard"?Ld:R.scene,N=i==="character"&&l==="erii",w=N?T===1?"#FF3D5A":T===2?"#E68398":V.accentHex:V.accentHex,q=N?T===1?"18, 5, 14":T===2?"10, 12, 22":V.scrimRgb:V.scrimRgb,ct=N?T===1?"ACT IV · 言灵觉醒":T===2?"ACT IV · 红井之下":R.chapterLabel:R.chapterLabel,W=N?T===1?"言灵审判 · 东京绯红花暴与太刀斩痕":T===2?"红井终章 · 废墟冷光与小怪兽的怀抱":R.sceneTitle:R.sceneTitle,K=N?T===1?"对于绘梨衣来说，世界上的任何东西到了她手里，都是传递死亡命令的信使。":T===2?"我们都是小怪兽，有一天会被正义的奥特曼杀死……世界很温柔，但世界不喜欢我。":R.quote:R.quote,X=N?T===1?"暮色吞没的东京夕阳背后，白王血裔的红樱风暴席卷倾斜的东京夜空。":T===2?"苍冷光柱落进坍塌的红井废墟，他终究还是紧紧抱住了他的小怪兽。":R.loreNote:R.loreNote,B=l==="mingfei"?y?"送别路鸣泽":"唤出小恶魔":l==="erii"?T===0?"觉醒言灵 · 审判":T===1?"坠入红井终章":"梦回东京夕阳":R.awakenLabel;return Nt.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":V.id,"data-side":i==="character"?R.cardSide??"left":"left","data-erii-act":N?String(T):"0","data-guest":String(y),style:{"--accent":w,"--secondary":V.secondaryHex,"--scrim-rgb":q},children:[Nt.jsx("div",{ref:r,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Nt.jsx("div",{className:"editorial-scrim","data-zen":String(p),"aria-hidden":"true"}),Nt.jsxs("div",{className:"editorial-layer","data-zen":String(p),children:[Nt.jsxs("header",{className:"top-bar",children:[Nt.jsx("div",{className:"top-left",children:i!=="academy"?Nt.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?C:b,children:[Nt.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Nt.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Nt.jsx("kbd",{children:"Esc"})]}):Nt.jsx("span",{className:"motto-mark",children:ts.latinMotto})}),Nt.jsxs("div",{className:"top-right",children:[Nt.jsxs("button",{type:"button",className:"ghost-link","data-active":String(g),onClick:()=>v(fn.toggle()),children:[Nt.jsx("span",{children:g?"声景 · 鸣响":"声景"}),Nt.jsx("kbd",{children:"M"})]}),Nt.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{fn.playUiTick(),_(!0)},children:[Nt.jsx("span",{children:"纯净观赏"}),Nt.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Nt.jsxs("main",{className:"editorial-main fade-reveal",children:[Nt.jsxs("div",{className:"crest-eyebrow",children:[Nt.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Nt.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Nt.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Nt.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Nt.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Nt.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Nt.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Nt.jsx("span",{children:ts.eyebrow})]}),Nt.jsx("h1",{className:"hero-title",children:ts.titleZh}),Nt.jsxs("div",{className:"hairline-row",children:[Nt.jsx("span",{className:"hairline"}),Nt.jsx("p",{className:"hero-subtitle",children:ts.subtitleZh})]}),Nt.jsx("p",{className:"hero-lead",children:ts.lead}),Nt.jsx("dl",{className:"facts-strip",children:ts.facts.map(F=>Nt.jsxs("div",{className:"fact-item",children:[Nt.jsxs("dt",{children:[F.index," · ",F.label]}),Nt.jsx("dd",{children:F.value})]},F.index))}),Nt.jsx("div",{className:"cta-row",children:Nt.jsxs("button",{type:"button",className:"editorial-cta",onClick:C,children:[Nt.jsx("span",{children:ts.enterCta}),Nt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Nt.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Nt.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Nt.jsx("h1",{className:"hero-title",children:"诺玛"}),Nt.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Nt.jsx("div",{className:"cta-row",children:Nt.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>D(),children:[Nt.jsx("span",{children:"步入言灵人物志"}),Nt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Nt.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Nt.jsxs("div",{className:"char-meta-eyebrow",children:[Nt.jsx("span",{children:ct}),Nt.jsx("span",{className:"sep",children:"/"}),Nt.jsxs("span",{className:"accent-text",children:[R.bloodlineLabel," · 「",R.yanlingName,"」"]})]}),Nt.jsxs("div",{className:"char-heading-block",children:[Nt.jsx("span",{className:"ghost-index","aria-hidden":"true",children:R.order}),Nt.jsx("h1",{className:"hero-title char-title",children:R.nameZh}),Nt.jsxs("p",{className:"char-en",children:[R.nameEn," · ",R.yanlingCode]})]}),Nt.jsxs("div",{className:"hairline-row",children:[Nt.jsx("span",{className:"hairline"}),Nt.jsx("p",{className:"hero-subtitle",children:W})]}),Nt.jsxs("blockquote",{className:"char-quote",children:["“",K,"”"]}),Nt.jsx("p",{className:"char-lore",children:X}),Nt.jsx("div",{className:"cta-row",children:Nt.jsxs("button",{type:"button",className:"editorial-cta",onClick:z,children:[Nt.jsx("span",{children:B}),Nt.jsx("kbd",{children:"Space"})]})})]},R.id),Nt.jsx("footer",{className:"bottom-bar",children:i==="academy"?Nt.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Nt.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Nt.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[Nd.map((F,P)=>{const k=xr[F],it=F===l;return Nt.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(it),onClick:()=>H(F),children:[Nt.jsx("span",{className:"tab-idx",children:k.order}),Nt.jsx("span",{className:"tab-name",children:k.nameZh}),Nt.jsxs("span",{className:"tab-yanling",children:["「",k.yanlingName,"」"]}),P<Nd.length-1&&Nt.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},F)}),Nt.jsxs("span",{className:"nav-hint",children:["数字键 1–4 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":l==="zihang"?"空格 君焰":l==="zero"?"空格 镜瞳 · 轻点画面互动":T===0?"空格 红樱审判 · 轻点白鸽、樱花与小黄鸭":T===1?"空格 坠入红井 · 轻点挥出审判斩痕":"空格 梦回东京夕阳 · 轻点水面泛起微澜"]})]})})]}),h&&Nt.jsx("div",{className:"scene-notice",role:"status",children:h}),p&&Nt.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{fn.playUiTick(),_(!1)},children:"显示文字 · H"})]})}mS.createRoot(document.getElementById("root")).render(Nt.jsx(Un.StrictMode,{children:Nt.jsx(S5,{})}));
