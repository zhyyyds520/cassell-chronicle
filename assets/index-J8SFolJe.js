var sS=Object.defineProperty;var rS=(s,e,i)=>e in s?sS(s,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):s[e]=i;var st=(s,e,i)=>rS(s,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var bd={exports:{}},Sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M1;function oS(){if(M1)return Sl;M1=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:u}}return Sl.Fragment=e,Sl.jsx=i,Sl.jsxs=i,Sl}var E1;function lS(){return E1||(E1=1,bd.exports=oS()),bd.exports}var Ut=lS(),Ad={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T1;function cS(){if(T1)return le;T1=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=y&&O[y]||O["@@iterator"],typeof O=="function"?O:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function w(O,tt,_t){this.props=O,this.context=tt,this.refs=S,this.updater=_t||b}w.prototype.isReactComponent={},w.prototype.setState=function(O,tt){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,tt,"setState")},w.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function D(){}D.prototype=w.prototype;function C(O,tt,_t){this.props=O,this.context=tt,this.refs=S,this.updater=_t||b}var F=C.prototype=new D;F.constructor=C,M(F,w.prototype),F.isPureReactComponent=!0;var H=Array.isArray;function U(){}var P={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function T(O,tt,_t){var dt=_t.ref;return{$$typeof:s,type:O,key:tt,ref:dt!==void 0?dt:null,props:_t}}function z(O,tt){return T(O.type,tt,O.props)}function j(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function q(O){var tt={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(_t){return tt[_t]})}var Y=/\/+/g;function Q(O,tt){return typeof O=="object"&&O!==null&&O.key!=null?q(""+O.key):tt.toString(36)}function B(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(U,U):(O.status="pending",O.then(function(tt){O.status==="pending"&&(O.status="fulfilled",O.value=tt)},function(tt){O.status==="pending"&&(O.status="rejected",O.reason=tt)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function G(O,tt,_t,dt,Rt){var Yt=typeof O;(Yt==="undefined"||Yt==="boolean")&&(O=null);var Ot=!1;if(O===null)Ot=!0;else switch(Yt){case"bigint":case"string":case"number":Ot=!0;break;case"object":switch(O.$$typeof){case s:case e:Ot=!0;break;case v:return Ot=O._init,G(Ot(O._payload),tt,_t,dt,Rt)}}if(Ot)return Rt=Rt(O),Ot=dt===""?"."+Q(O,0):dt,H(Rt)?(_t="",Ot!=null&&(_t=Ot.replace(Y,"$&/")+"/"),G(Rt,tt,_t,"",function(ce){return ce})):Rt!=null&&(j(Rt)&&(Rt=z(Rt,_t+(Rt.key==null||O&&O.key===Rt.key?"":(""+Rt.key).replace(Y,"$&/")+"/")+Ot)),tt.push(Rt)),1;Ot=0;var Dt=dt===""?".":dt+":";if(H(O))for(var kt=0;kt<O.length;kt++)dt=O[kt],Yt=Dt+Q(dt,kt),Ot+=G(dt,tt,_t,Yt,Rt);else if(kt=E(O),typeof kt=="function")for(O=kt.call(O),kt=0;!(dt=O.next()).done;)dt=dt.value,Yt=Dt+Q(dt,kt++),Ot+=G(dt,tt,_t,Yt,Rt);else if(Yt==="object"){if(typeof O.then=="function")return G(B(O),tt,_t,dt,Rt);throw tt=String(O),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return Ot}function k(O,tt,_t){if(O==null)return O;var dt=[],Rt=0;return G(O,dt,"","",function(Yt){return tt.call(_t,Yt,Rt++)}),dt}function ft(O){if(O._status===-1){var tt=O._result,_t=tt();_t.then(function(dt){(O._status===0||O._status===-1)&&(O._status=1,O._result=dt,_t.status===void 0&&(_t.status="fulfilled",_t.value=dt))},function(dt){(O._status===0||O._status===-1)&&(O._status=2,O._result=dt,_t.status===void 0&&(_t.status="rejected",_t.reason=dt))}),O._status===-1&&(O._status=0,O._result=_t)}if(O._status===1)return O._result.default;throw O._result}var yt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function zt(O){var tt=P.T,_t={};_t.types=tt!==null?tt.types:null,P.T=_t;try{var dt=O(),Rt=P.S;Rt!==null&&Rt(_t,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(U,yt)}catch(Yt){yt(Yt)}finally{tt!==null&&_t.types!==null&&(tt.types=_t.types),P.T=tt}}function ae(O){var tt=P.T;if(tt!==null){var _t=tt.types;_t===null?tt.types=[O]:_t.indexOf(O)===-1&&_t.push(O)}else zt(ae.bind(null,O))}var Le={map:k,forEach:function(O,tt,_t){k(O,function(){tt.apply(this,arguments)},_t)},count:function(O){var tt=0;return k(O,function(){tt++}),tt},toArray:function(O){return k(O,function(tt){return tt})||[]},only:function(O){if(!j(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return le.Activity=p,le.Children=Le,le.Component=w,le.Fragment=i,le.Profiler=l,le.PureComponent=C,le.StrictMode=r,le.Suspense=m,le.ViewTransition=_,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,le.__COMPILER_RUNTIME={__proto__:null,c:function(O){return P.H.useMemoCache(O)}},le.addTransitionType=ae,le.cache=function(O){return function(){return O.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(O,tt,_t){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var dt=M({},O.props),Rt=O.key;if(tt!=null)for(Yt in tt.key!==void 0&&(Rt=""+tt.key),tt)!A.call(tt,Yt)||Yt==="key"||Yt==="__self"||Yt==="__source"||Yt==="ref"&&tt.ref===void 0||(dt[Yt]=tt[Yt]);var Yt=arguments.length-2;if(Yt===1)dt.children=_t;else if(1<Yt){for(var Ot=Array(Yt),Dt=0;Dt<Yt;Dt++)Ot[Dt]=arguments[Dt+2];dt.children=Ot}return T(O.type,Rt,dt)},le.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},le.createElement=function(O,tt,_t){var dt,Rt={},Yt=null;if(tt!=null)for(dt in tt.key!==void 0&&(Yt=""+tt.key),tt)A.call(tt,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Rt[dt]=tt[dt]);var Ot=arguments.length-2;if(Ot===1)Rt.children=_t;else if(1<Ot){for(var Dt=Array(Ot),kt=0;kt<Ot;kt++)Dt[kt]=arguments[kt+2];Rt.children=Dt}if(O&&O.defaultProps)for(dt in Ot=O.defaultProps,Ot)Rt[dt]===void 0&&(Rt[dt]=Ot[dt]);return T(O,Yt,Rt)},le.createRef=function(){return{current:null}},le.forwardRef=function(O){return{$$typeof:h,render:O}},le.isValidElement=j,le.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:ft}},le.memo=function(O,tt){return{$$typeof:g,type:O,compare:tt===void 0?null:tt}},le.startTransition=zt,le.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},le.use=function(O){return P.H.use(O)},le.useActionState=function(O,tt,_t){return P.H.useActionState(O,tt,_t)},le.useCallback=function(O,tt){return P.H.useCallback(O,tt)},le.useContext=function(O){return P.H.useContext(O)},le.useDebugValue=function(){},le.useDeferredValue=function(O,tt){return P.H.useDeferredValue(O,tt)},le.useEffect=function(O,tt){return P.H.useEffect(O,tt)},le.useEffectEvent=function(O){return P.H.useEffectEvent(O)},le.useId=function(){return P.H.useId()},le.useImperativeHandle=function(O,tt,_t){return P.H.useImperativeHandle(O,tt,_t)},le.useInsertionEffect=function(O,tt){return P.H.useInsertionEffect(O,tt)},le.useLayoutEffect=function(O,tt){return P.H.useLayoutEffect(O,tt)},le.useMemo=function(O,tt){return P.H.useMemo(O,tt)},le.useOptimistic=function(O,tt){return P.H.useOptimistic(O,tt)},le.useReducer=function(O,tt,_t){return P.H.useReducer(O,tt,_t)},le.useRef=function(O){return P.H.useRef(O)},le.useState=function(O){return P.H.useState(O)},le.useSyncExternalStore=function(O,tt,_t){return P.H.useSyncExternalStore(O,tt,_t)},le.useTransition=function(){return P.H.useTransition()},le.version="19.3.1",le}var b1;function np(){return b1||(b1=1,Ad.exports=cS()),Ad.exports}var wn=np(),Cd={exports:{}},Ml={},Rd={exports:{}},wd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A1;function uS(){return A1||(A1=1,(function(s){function e(B,G){var k=B.length;B.push(G);t:for(;0<k;){var ft=k-1>>>1,yt=B[ft];if(0<l(yt,G))B[ft]=G,B[k]=yt,k=ft;else break t}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var G=B[0],k=B.pop();if(k!==G){B[0]=k;t:for(var ft=0,yt=B.length,zt=yt>>>1;ft<zt;){var ae=2*(ft+1)-1,Le=B[ae],O=ae+1,tt=B[O];if(0>l(Le,k))O<yt&&0>l(tt,Le)?(B[ft]=tt,B[O]=k,ft=O):(B[ft]=Le,B[ae]=k,ft=ae);else if(O<yt&&0>l(tt,k))B[ft]=tt,B[O]=k,ft=O;else break t}}return G}function l(B,G){var k=B.sortIndex-G.sortIndex;return k!==0?k:B.id-G.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var m=[],g=[],v=1,p=null,_=3,y=!1,E=!1,b=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function C(B){for(var G=i(g);G!==null;){if(G.callback===null)r(g);else if(G.startTime<=B)r(g),G.sortIndex=G.expirationTime,e(m,G);else break;G=i(g)}}function F(B){if(b=!1,C(B),!E)if(i(m)!==null)E=!0,H||(H=!0,j());else{var G=i(g);G!==null&&Q(F,G.startTime-B)}}var H=!1,U=-1,P=5,A=-1;function T(){return M?!0:!(s.unstable_now()-A<P)}function z(){if(M=!1,H){var B=s.unstable_now();A=B;var G=!0;try{t:{E=!1,b&&(b=!1,w(U),U=-1),y=!0;var k=_;try{e:{for(C(B),p=i(m);p!==null&&!(p.expirationTime>B&&T());){var ft=p.callback;if(typeof ft=="function"){p.callback=null,_=p.priorityLevel;var yt=ft(p.expirationTime<=B);if(B=s.unstable_now(),typeof yt=="function"){p.callback=yt,C(B),G=!0;break e}p===i(m)&&r(m),C(B)}else r(m);p=i(m)}if(p!==null)G=!0;else{var zt=i(g);zt!==null&&Q(F,zt.startTime-B),G=!1}}break t}finally{p=null,_=k,y=!1}G=void 0}}finally{G?j():H=!1}}}var j;if(typeof D=="function")j=function(){D(z)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,Y=q.port2;q.port1.onmessage=z,j=function(){Y.postMessage(null)}}else j=function(){S(z,0)};function Q(B,G){U=S(function(){B(s.unstable_now())},G)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(B){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var k=_;_=G;try{return B()}finally{_=k}},s.unstable_requestPaint=function(){M=!0},s.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var k=_;_=B;try{return G()}finally{_=k}},s.unstable_scheduleCallback=function(B,G,k){var ft=s.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?ft+k:ft):k=ft,B){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=k+yt,B={id:v++,callback:G,priorityLevel:B,startTime:k,expirationTime:yt,sortIndex:-1},k>ft?(B.sortIndex=k,e(g,B),i(m)===null&&B===i(g)&&(b?(w(U),U=-1):b=!0,Q(F,k-ft))):(B.sortIndex=yt,e(m,B),E||y||(E=!0,H||(H=!0,j()))),B},s.unstable_shouldYield=T,s.unstable_wrapCallback=function(B){var G=_;return function(){var k=_;_=G;try{return B.apply(this,arguments)}finally{_=k}}}})(wd)),wd}var C1;function fS(){return C1||(C1=1,Rd.exports=uS()),Rd.exports}var Dd={exports:{}},Qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R1;function hS(){if(R1)return Qn;R1=1;var s=np();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:v,containerInfo:p,implementation:_}}var m=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Qn.browser=function(v){return{$$typeof:u,_reason:v}},Qn.createPortal=function(v,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,_)},Qn.flushSync=function(v){var p=m.T,_=r.p;try{if(m.T=null,r.p=2,v)return v()}finally{m.T=p,r.p=_,r.d.f()}},Qn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},Qn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Qn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:b}):_==="script"&&r.d.X(v,{crossOrigin:y,integrity:E,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Qn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=g(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},Qn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin);r.d.L(v,_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Qn.preloadModule=function(v,p){if(typeof v=="string")if(p){var _=g(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},Qn.requestFormReset=function(v){r.d.r(v)},Qn.unstable_batchedUpdates=function(v,p){return v(p)},Qn.useFormState=function(v,p,_){return m.H.useFormState(v,p,_)},Qn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var w1;function dS(){if(w1)return Dd.exports;w1=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Dd.exports=hS(),Dd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D1;function pS(){if(D1)return Ml;D1=1;var s=fS(),e=np(),i=dS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=c,o=f;else{for(var x=!1,R=c.child;R;){if(R===a){x=!0,a=c,o=f;break}if(R===o){x=!0,o=c,a=f;break}R=R.sibling}if(!x){for(R=f.child;R;){if(R===a){x=!0,a=f,o=c;break}if(R===o){x=!0,o=f,a=c;break}R=R.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||b(n,t,a.child,{foundSelf:!1}),n}function b(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(t,n,a.child,o))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,w=null;function D(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function C(t,n,a){return t===a?(w=t,!1):t===n?(w!==null&&(S=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var U=Object.assign,P=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),Y=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),ft=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),zt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Le=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),_t=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Yt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case q:return"Profiler";case j:return"StrictMode";case G:return"Suspense";case k:return"SuspenseList";case zt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case Q:return t.displayName||"Context";case Y:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ft:return n=t.displayName||null,n!==null?n:Yt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return Yt(t(n))}catch{}}return null}var Ot=Array.isArray,Dt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},W=[],An=-1;function ue(t){return{current:t}}function te(t){0>An||(t.current=W[An],W[An]=null,An--)}function Lt(t,n){An++,W[An]=t.current,t.current=n}var Re=ue(null),jt=ue(null),I=ue(null),L=ue(null);function rt(t,n){switch(Lt(I,n),Lt(jt,t),Lt(Re,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Uv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Uv(n),t=Lv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Re),Lt(Re,t)}function xt(){te(Re),te(jt),te(I)}function Et(t){var n=t.memoizedState;n!==null&&(Jr._currentValue=n.memoizedState,Lt(L,t)),n=Re.current;var a=Lv(n,t.type);n!==a&&(Lt(jt,t),Lt(Re,a))}function vt(t){jt.current===t&&(te(Re),te(jt)),L.current===t&&(te(L),Jr._currentValue=ce)}var Qt,Ft;function Ht(t){if(Qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Qt=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qt+t+Ft}var Te=!1;function At(t,n){if(!t||Te)return"";Te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Nt){var K=Nt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Nt){K=Nt}mt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){K=Nt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Nt){if(Nt&&K&&typeof Nt.stack=="string")return[Nt.stack,K.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],R=f[1];if(x&&R){var V=x.split(`
`),$=R.split(`
`);for(c=o=0;o<V.length&&!V[o].includes("DetermineComponentFrameRoot");)o++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(o===V.length||c===$.length)for(o=V.length-1,c=$.length-1;1<=o&&0<=c&&V[o]!==$[c];)c--;for(;1<=o&&0<=c;o--,c--)if(V[o]!==$[c]){if(o!==1||c!==1)do if(o--,c--,0>c||V[o]!==$[c]){var ot=`
`+V[o].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=o&&0<=c);break}}}finally{Te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ht(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Ht(t.type);case 16:return Ht("Lazy");case 13:return t.child!==n&&n!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Ht("Activity");case 30:return Ht("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var se=Object.prototype.hasOwnProperty,Xt=s.unstable_scheduleCallback,Se=s.unstable_cancelCallback,de=s.unstable_shouldYield,We=s.unstable_requestPaint,Z=s.unstable_now,Vt=s.unstable_getCurrentPriorityLevel,ht=s.unstable_ImmediatePriority,Mt=s.unstable_UserBlockingPriority,It=s.unstable_NormalPriority,Gt=s.unstable_LowPriority,fe=s.unstable_IdlePriority,cn=s.log,On=s.unstable_setDisableYieldValue,Ne=null,rn=null;function Pn(t){if(typeof cn=="function"&&On(t),rn&&typeof rn.setStrictMode=="function")try{rn.setStrictMode(Ne,t)}catch{}}var Jn=Math.clz32?Math.clz32:Do,ql=Math.log,ma=Math.LN2;function Do(t){return t>>>=0,t===0?32:31-(ql(t)/ma|0)|0}var Ns=256,Os=262144,ga=4194304;function ta(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function va(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~f,o!==0?c=ta(o):(x&=R,x!==0?c=ta(x):a||(a=R&~t,a!==0&&(c=ta(a))))):(R=o&~f,R!==0?c=ta(R):x!==0?c=ta(x):a||(a=o&~t,a!==0&&(c=ta(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ya(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Uo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Jn(a),c=1<<o;n|=t[o],a&=~c}return n}function Ju(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xl(){var t=ga;return ga<<=1,(ga&62914560)===0&&(ga=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ps(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function $u(t,n,a,o,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,V=t.expirationTimes,$=t.hiddenUpdates;for(a=x&~a;0<a;){var ot=31-Jn(a),mt=1<<ot;R[ot]=0,V[ot]=-1;var K=$[ot];if(K!==null)for($[ot]=null,ot=0;ot<K.length;ot++){var at=K[ot];at!==null&&(at.lane&=-536870913)}a&=~mt}o!==0&&Wl(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Wl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Jn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function N(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Jn(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function et(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function nt(){var t=kt.p;return t!==0?t:(t=window.event,t===void 0?32:m1(t.type))}function bt(t,n){var a=kt.p;try{return kt.p=t,n()}finally{kt.p=a}}var wt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+wt,Pt="__reactProps$"+wt,ee="__reactContainer$"+wt,re="__reactEvents$"+wt,$t="__reactListeners$"+wt,Oe="__reactHandles$"+wt,ze="__reactResources$"+wt,en="__reactMarker$"+wt,Je="__reactLoad$"+wt;function be(t){delete t[Ct],delete t[Pt],delete t[$t],delete t[Oe]}function Kt(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[ee]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=jv(t);t!==null;){if(a=t[Ct])return a;t=jv(t)}return n}t=a,a=t.parentNode}return null}function un(t){if(t=t[Ct]||t[ee]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function we(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function zn(t){var n=t[ze];return n||(n=t[ze]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function on(t){t[en]=!0}function $n(t){t[Je]=void 0}var Za=new Set,$e={};function xn(t,n){Cn(t,n),Cn(t+"Capture",n)}function Cn(t,n){for($e[t]=n,t=0;t<n.length;t++)Za.add(n[t])}var kn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qn={},mr={};function _a(t){return se.call(mr,t)?!0:se.call(qn,t)?!1:kn.test(t)?mr[t]=!0:(qn[t]=!0,!1)}var Be=!1;function vp(){var t=Be;return Be=!1,t}function Yl(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function xa(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function gi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _p(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function b2(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function tf(t){if(!t._valueTracker){var n=_p(t)?"checked":"value";t._valueTracker=b2(t,n,""+t[n])}}function xp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=_p(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var A2=/[\n"\\]/g;function Ri(t){return t.replace(A2,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ef(t,n,a,o,c,f,x,R){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+gi(n)):t.value!==""+gi(n)&&(t.value=""+gi(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?nf(t,gi(t.value)):nf(t,gi(n)):a!=null?nf(t,gi(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+gi(R):t.removeAttribute("name")}function yp(t,n,a,o,c,f,x,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){tf(t);return}a=a!=null?""+gi(a):"",n=n!=null?""+gi(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),tf(t)}function nf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function gr(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+gi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Sp(t,n,a){if(n!=null&&(n=""+gi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+gi(a):""}function Mp(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(Ot(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=gi(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),tf(t)}function vr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var C2=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ep(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||C2.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Tp(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Be=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(Ep(t,c,o),Be=!0)}else for(var f in n)n.hasOwnProperty(f)&&Ep(t,f,n[f])}function af(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var R2=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),w2=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(t){return w2.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ea(){}var sf=null;function rf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _r=null,xr=null;function bp(t){var n=un(t);if(n&&(t=n.stateNode)){var a=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ef(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ri(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Pt]||null;if(!c)throw Error(r(90));ef(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&xp(o)}break t;case"textarea":Sp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&gr(t,!!a.multiple,n,!1)}}}var of=!1;function Ap(t,n,a){if(of)return t(n,a);of=!0;try{var o=t(n);return o}finally{if(of=!1,(_r!==null||xr!==null)&&(jc(),_r&&(n=_r,t=xr,xr=_r=null,bp(n),t)))for(n=0;n<t.length;n++)bp(t[n])}}function No(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Pt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lf=!1;if(ya)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){lf=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{lf=!1}var ja=null,cf=null,Ql=null;function Cp(){if(Ql)return Ql;var t,n=cf,a=n.length,o,c="value"in ja?ja.value:ja.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(o=1;o<=x&&n[a-o]===c[f-o];o++);return Ql=c.slice(t,1<o?1-o:void 0)}function Kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Rp(){return!1}function ai(t){function n(a,o,c,f,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Rp,this.isPropagationStopped=Rp,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=ai(Qa),Po=U({},Qa,{view:0,detail:0}),D2=ai(Po),uf,ff,zo,tc=U({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:df,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(uf=t.screenX-zo.screenX,ff=t.screenY-zo.screenY):ff=uf=0,zo=t),uf)},movementY:function(t){return"movementY"in t?t.movementY:ff}}),wp=ai(tc),U2=U({},tc,{dataTransfer:0}),L2=ai(U2),N2=U({},Po,{relatedTarget:0}),hf=ai(N2),O2=U({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),P2=ai(O2),z2=U({},Qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),B2=ai(z2),F2=U({},Qa,{data:0}),Dp=ai(F2),I2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},H2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},V2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function G2(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=V2[t])?!!n[t]:!1}function df(){return G2}var k2=U({},Po,{key:function(t){if(t.key){var n=I2[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?H2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:df,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),q2=ai(k2),X2=U({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Up=ai(X2),W2=U({},Qa,{submitter:0}),Y2=ai(W2),Z2=U({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:df}),j2=ai(Z2),Q2=U({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),K2=ai(Q2),J2=U({},tc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$2=ai(J2),tx=U({},Qa,{newState:0,oldState:0,source:0}),ex=ai(tx),nx=[9,13,27,32],pf=ya&&"CompositionEvent"in window,Bo=null;ya&&"documentMode"in document&&(Bo=document.documentMode);var ix=ya&&"TextEvent"in window&&!Bo,Lp=ya&&(!pf||Bo&&8<Bo&&11>=Bo),Np=" ",Op=!1;function Pp(t,n){switch(t){case"keyup":return nx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var yr=!1;function ax(t,n){switch(t){case"compositionend":return zp(n);case"keypress":return n.which!==32?null:(Op=!0,Np);case"textInput":return t=n.data,t===Np&&Op?null:t;default:return null}}function sx(t,n){if(yr)return t==="compositionend"||!pf&&Pp(t,n)?(t=Cp(),Ql=cf=ja=null,yr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Lp&&n.locale!=="ko"?null:n.data;default:return null}}var rx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!rx[t.type]:n==="textarea"}function Fp(t,n,a,o){_r?xr?xr.push(o):xr=[o]:_r=o,n=eu(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Fo=null,Io=null;function ox(t){bv(t,0)}function ec(t){var n=we(t);if(xp(n))return t}function Ip(t,n){if(t==="change")return n}var Hp=!1;if(ya){var mf;if(ya){var gf="oninput"in document;if(!gf){var Vp=document.createElement("div");Vp.setAttribute("oninput","return;"),gf=typeof Vp.oninput=="function"}mf=gf}else mf=!1;Hp=mf&&(!document.documentMode||9<document.documentMode)}function Gp(){Fo&&(Fo.detachEvent("onpropertychange",kp),Io=Fo=null)}function kp(t){if(t.propertyName==="value"&&ec(Io)){var n=[];Fp(n,Io,t,rf(t)),Ap(ox,n)}}function lx(t,n,a){t==="focusin"?(Gp(),Fo=n,Io=a,Fo.attachEvent("onpropertychange",kp)):t==="focusout"&&Gp()}function cx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ec(Io)}function ux(t,n){if(t==="click")return ec(n)}function fx(t,n){if(t==="input"||t==="change")return ec(n)}function hx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var vi=typeof Object.is=="function"?Object.is:hx;function Ho(t,n){if(vi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!se.call(n,c)||!vi(t[c],n[c]))return!1}return!0}function vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Xp(t,n){var a=qp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=qp(a)}}function Wp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Wp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Yp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vf(t.document)}return n}function _f(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var dx=ya&&"documentMode"in document&&11>=document.documentMode,Sr=null,xf=null,Vo=null,yf=!1;function Zp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;yf||Sr==null||Sr!==vf(o)||(o=Sr,"selectionStart"in o&&_f(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Vo&&Ho(Vo,o)||(Vo=o,o=eu(xf,"onSelect"),0<o.length&&(n=new $l("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Sr)))}function zs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Mr={animationend:zs("Animation","AnimationEnd"),animationiteration:zs("Animation","AnimationIteration"),animationstart:zs("Animation","AnimationStart"),transitionrun:zs("Transition","TransitionRun"),transitionstart:zs("Transition","TransitionStart"),transitioncancel:zs("Transition","TransitionCancel"),transitionend:zs("Transition","TransitionEnd")},Sf={},jp={};ya&&(jp=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Bs(t){if(Sf[t])return Sf[t];if(!Mr[t])return t;var n=Mr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in jp)return Sf[t]=n[a];return t}var Qp=Bs("animationend"),Kp=Bs("animationiteration"),Jp=Bs("animationstart"),px=Bs("transitionrun"),mx=Bs("transitionstart"),gx=Bs("transitioncancel"),$p=Bs("transitionend"),tm=new Map,Mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mf.push("scrollEnd");function Vi(t,n){tm.set(t,n),xn(n,[t])}var vx=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Xi.identifierPrefix;var a=vx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function em(t){if(t==null||typeof t=="string")return t;var n=null,a=Gr;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ma(t,n){return t=em(t),n=em(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},wi=[],Er=0,Ef=0;function ic(){for(var t=Er,n=Ef=Er=0;n<t;){var a=wi[n];wi[n++]=null;var o=wi[n];wi[n++]=null;var c=wi[n];wi[n++]=null;var f=wi[n];if(wi[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}f!==0&&nm(a,c,f)}}function ac(t,n,a,o){wi[Er++]=t,wi[Er++]=n,wi[Er++]=a,wi[Er++]=o,Ef|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Tf(t,n,a,o){return ac(t,n,a,o),sc(t)}function Fs(t,n){return ac(t,null,null,n),sc(t)}function nm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Jn(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function sc(t){if(50<cl)throw cl=0,Zc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Tr={};function _x(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(t,n,a,o){return new _x(t,n,a,o)}function bf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ea(t,n){var a=t.alternate;return a===null?(a=ui(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function im(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function rc(t,n,a,o,c,f){var x=0;if(o=t,typeof o=="function")bf(o)&&(x=1);else if(typeof o=="string")x=Wy(t,a,Re.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case zt:return t=ui(31,a,n,c),t.elementType=zt,t.lanes=f,t;case z:return Is(a.children,c,f,n);case j:x=8,c|=24;break;case q:return t=ui(12,a,n,c|2),t.elementType=q,t.lanes=f,t;case G:return t=ui(13,a,n,c),t.elementType=G,t.lanes=f,t;case k:return t=ui(19,a,n,c),t.elementType=k,t.lanes=f,t;case ae:case O:return t=c|32,t=ui(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case Q:x=10;break t;case Y:x=9;break t;case B:x=11;break t;case ft:x=14;break t;case yt:x=16,o=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=ui(x,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Is(t,n,a,o){return t=ui(7,t,o,n),t.lanes=a,t}function Af(t,n,a){return t=ui(6,t,null,n),t.lanes=a,t}function am(t){var n=ui(18,null,null,0);return n.stateNode=t,n}function Cf(t,n,a){return n=ui(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var sm=new WeakMap;function Di(t,n){if(typeof t=="object"&&t!==null){var a=sm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},sm.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var br=[],Ar=0,oc=null,Go=0,Ui=[],Li=0,Ka=null,na=1,ia="";function Ta(t,n){br[Ar++]=Go,br[Ar++]=oc,oc=t,Go=n}function rm(t,n,a){Ui[Li++]=na,Ui[Li++]=ia,Ui[Li++]=Ka,Ka=t;var o=na;t=ia;var c=32-Jn(o)-1;o&=~(1<<c),a+=1;var f=32-Jn(n)+c;if(30<f){var x=c-c%5;f=(o&(1<<x)-1).toString(32),o>>=x,c-=x,na=1<<32-Jn(n)+c|a<<c|o,ia=f+t}else na=1<<f|a<<c|o,ia=t}function lc(t){t.return!==null&&(Ta(t,1),rm(t,1,0))}function Rf(t){for(;t===oc;)oc=br[--Ar],br[Ar]=null,Go=br[--Ar],br[Ar]=null;for(;t===Ka;)Ka=Ui[--Li],Ui[Li]=null,ia=Ui[--Li],Ui[Li]=null,na=Ui[--Li],Ui[Li]=null}function om(t,n){Ui[Li++]=na,Ui[Li++]=ia,Ui[Li++]=Ka,na=n.id,ia=n.overflow,Ka=t}var Bn=null,nn=null,ye=!1,Ja=null,Ni=!1,wf=Error(r(519));function $a(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(Di(n,t)),wf}function lm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Ct]=t,n[Pt]=o,a){case"dialog":Ce("cancel",n),Ce("close",n);break;case"iframe":case"object":case"embed":Ce("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)Ce(fl[a],n);break;case"source":Ce("error",n);break;case"img":case"image":case"link":Ce("error",n),Ce("load",n);break;case"details":Ce("toggle",n);break;case"input":Ce("invalid",n),yp(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Ce("invalid",n);break;case"textarea":Ce("invalid",n),Mp(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||wv(n.textContent,a)?(o.popover!=null&&(Ce("beforetoggle",n),Ce("toggle",n)),o.onScroll!=null&&Ce("scroll",n),o.onScrollEnd!=null&&Ce("scrollend",n),o.onClick!=null&&(n.onclick=ea),n=!0):n=!1,n||$a(t,!0)}function cc(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:Bn=Bn.return}}function Cr(t){if(t!==Bn)return!1;if(!ye)return cc(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||sd(t.type,t.memoizedProps)),a=!a),a&&nn&&$a(t),cc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));nn=Zv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));nn=Zv(t)}else n===27?(n=nn,ms(t.type)?(t=pd,pd=null,nn=t):nn=n):nn=Bn?Pi(t.stateNode.nextSibling):null;return!0}function Hs(){nn=Bn=null,ye=!1}function Df(){var t=Ja;return t!==null&&(di===null?di=t:di.push.apply(di,t),Ja=null),t}function ko(t){Ja===null?Ja=[t]:Ja.push(t)}var Uf=ue(null),Vs=null,ba=null;function ts(t,n,a){Lt(Uf,n._currentValue),n._currentValue=a}function Aa(t){t._currentValue=Uf.current,te(Uf)}function uc(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=c;for(var V=0;V<n.length;V++)if(R.context===n[V]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),uc(f.return,a,t),o||(x=null);break t}f=R.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),uc(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),uc(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Gs(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var R=c.type;vi(c.pendingProps.value,x.value)||(t!==null?t.push(R):t=[R])}}else if(c===L.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Jr):t=[Jr])}c=c.return}return t!==null&&Lf(n,t,a,o),n.flags|=262144,t!==null}function fc(t){for(t=t.firstContext;t!==null;){if(!vi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ks(t){Vs=t,ba=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Xn(t){return cm(Vs,t)}function hc(t,n){return Vs===null&&ks(t),cm(t,n)}function cm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ba===null){if(t===null)throw Error(r(308));ba=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ba=ba.next=n;return a}var xx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},yx=s.unstable_scheduleCallback,Sx=s.unstable_NormalPriority,yn={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nf(){return{controller:new xx,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&yx(Sx,function(){t.controller.abort()})}function um(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var Xo=null;function Mx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Of=0,qs=0,Rr=null;function Ex(t,n){if(Wo===null){var a=Wo=[];Of=0,qs=Qh(),Rr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Of++,n.then(fm,fm),n}function fm(){if(--Of===0&&(Xo=null,Wo!==null)){Rr!==null&&(Rr.status="fulfilled");var t=Wo;Wo=null,qs=0,Rr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Tx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var hm=Dt.S;Dt.S=function(t,n){if(av=Z(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ex(t,n),Xo!==null)for(var a=Wr;a!==null;)um(a,Xo),a=a.next;if(a=t.types,a!==null){for(var o=Wr;o!==null;)um(o,a),o=o.next;if(qs!==0){o=Xo,o===null&&(o=Xo=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}hm!==null&&hm(t,n)};var Xs=ue(null);function Pf(){var t=Xs.current;return t!==null?t:tn.pooledCache}function dc(t,n){n===null?Lt(Xs,Xs.current):Lt(Xs,n.pool)}function dm(){var t=Pf();return t===null?null:{parent:yn._currentValue,pool:t}}var wr=Error(r(460)),zf=Error(r(474)),pc=Error(r(542)),mc={then:function(){}};function pm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function mm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ea,ea),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,vm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ea,ea);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,vm(t),t}throw Ys=n,wr}}function Ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ys=a,wr):a}}var Ys=null;function gm(){if(Ys===null)throw Error(r(459));var t=Ys;return Ys=null,t}function vm(t){if(t===wr||t===pc)throw Error(r(483))}var Dr=null,Yo=0;function gc(t){var n=Yo;return Yo+=1,Dr===null&&(Dr=[]),mm(Dr,t,n)}function es(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function vc(t,n){throw n.$$typeof===P?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function _m(t){function n(J,X){if(t){var it=J.deletions;it===null?(J.deletions=[X],J.flags|=16):it.push(X)}}function a(J,X){if(!t)return null;for(;X!==null;)n(J,X),X=X.sibling;return null}function o(J){for(var X=new Map;J!==null;)J.key===null?X.set(J.index,J):X.set(J.key,J),J=J.sibling;return X}function c(J,X){return J=Ea(J,X),J.index=0,J.sibling=null,J}function f(J,X,it){return J.index=it,t?(it=J.alternate,it!==null?(it=it.index,it<X?(J.flags|=2,X):it):(J.flags|=134217730,X)):(J.flags|=1048576,X)}function x(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function R(J,X,it,pt){return X===null||X.tag!==6?(X=Af(it,J.mode,pt),X.return=J,X):(X=c(X,it),X.return=J,X)}function V(J,X,it,pt){var qt=it.type;return qt===z?(J=ot(J,X,it.props.children,pt,it.key),es(J,it),J):X!==null&&(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===yt&&Ws(qt)===X.type)?(X=c(X,it.props),es(X,it),X.return=J,X):(X=rc(it.type,it.key,it.props,null,J.mode,pt),es(X,it),X.return=J,X)}function $(J,X,it,pt){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=Cf(it,J.mode,pt),X.return=J,X):(X=c(X,it.children||[]),X.return=J,X)}function ot(J,X,it,pt,qt){return X===null||X.tag!==7?(X=Is(it,J.mode,pt,qt),X.return=J,X):(X=c(X,it),X.return=J,X)}function mt(J,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Af(""+X,J.mode,it),X.return=J,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case A:return it=rc(X.type,X.key,X.props,null,J.mode,it),es(it,X),it.return=J,it;case T:return X=Cf(X,J.mode,it),X.return=J,X;case yt:return X=Ws(X),mt(J,X,it)}if(Ot(X)||dt(X))return X=Is(X,J.mode,it,null),X.return=J,X;if(typeof X.then=="function")return mt(J,gc(X),it);if(X.$$typeof===Q)return mt(J,hc(J,X),it);vc(J,X)}return null}function K(J,X,it,pt){var qt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return qt!==null?null:R(J,X,""+it,pt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case A:return it.key===qt?V(J,X,it,pt):null;case T:return it.key===qt?$(J,X,it,pt):null;case yt:return it=Ws(it),K(J,X,it,pt)}if(Ot(it)||dt(it))return qt!==null?null:ot(J,X,it,pt,null);if(typeof it.then=="function")return K(J,X,gc(it),pt);if(it.$$typeof===Q)return K(J,X,hc(J,it),pt);vc(J,it)}return null}function at(J,X,it,pt,qt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return J=J.get(it)||null,R(X,J,""+pt,qt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case A:return J=J.get(pt.key===null?it:pt.key)||null,V(X,J,pt,qt);case T:return J=J.get(pt.key===null?it:pt.key)||null,$(X,J,pt,qt);case yt:return pt=Ws(pt),at(J,X,it,pt,qt)}if(Ot(pt)||dt(pt))return J=J.get(it)||null,ot(X,J,pt,qt,null);if(typeof pt.then=="function")return at(J,X,it,gc(pt),qt);if(pt.$$typeof===Q)return at(J,X,it,hc(X,pt),qt);vc(X,pt)}return null}function Nt(J,X,it,pt){for(var qt=null,Ue=null,Jt=X,ie=X=0,En=null;Jt!==null&&ie<it.length;ie++){Jt.index>ie?(En=Jt,Jt=null):En=Jt.sibling;var Pe=K(J,Jt,it[ie],pt);if(Pe===null){Jt===null&&(Jt=En);break}t&&Jt&&Pe.alternate===null&&n(J,Jt),X=f(Pe,X,ie),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe,Jt=En}if(ie===it.length)return a(J,Jt),ye&&Ta(J,ie),qt;if(Jt===null){for(;ie<it.length;ie++)Jt=mt(J,it[ie],pt),Jt!==null&&(X=f(Jt,X,ie),Ue===null?qt=Jt:Ue.sibling=Jt,Ue=Jt);return ye&&Ta(J,ie),qt}for(Jt=o(Jt);ie<it.length;ie++)En=at(Jt,J,ie,it[ie],pt),En!==null&&(t&&(Pe=En.alternate,Pe!==null&&Jt.delete(Pe.key===null?ie:Pe.key)),X=f(En,X,ie),Ue===null?qt=En:Ue.sibling=En,Ue=En);return t&&Jt.forEach(function(ys){return n(J,ys)}),ye&&Ta(J,ie),qt}function Zt(J,X,it,pt){if(it==null)throw Error(r(151));for(var qt=null,Ue=null,Jt=X,ie=X=0,En=null,Pe=it.next();Jt!==null&&!Pe.done;ie++,Pe=it.next()){Jt.index>ie?(En=Jt,Jt=null):En=Jt.sibling;var ys=K(J,Jt,Pe.value,pt);if(ys===null){Jt===null&&(Jt=En);break}t&&Jt&&ys.alternate===null&&n(J,Jt),X=f(ys,X,ie),Ue===null?qt=ys:Ue.sibling=ys,Ue=ys,Jt=En}if(Pe.done)return a(J,Jt),ye&&Ta(J,ie),qt;if(Jt===null){for(;!Pe.done;ie++,Pe=it.next())Pe=mt(J,Pe.value,pt),Pe!==null&&(X=f(Pe,X,ie),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe);return ye&&Ta(J,ie),qt}for(Jt=o(Jt);!Pe.done;ie++,Pe=it.next())Pe=at(Jt,J,ie,Pe.value,pt),Pe!==null&&(t&&(En=Pe.alternate,En!==null&&Jt.delete(En.key===null?ie:En.key)),X=f(Pe,X,ie),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe);return t&&Jt.forEach(function(aS){return n(J,aS)}),ye&&Ta(J,ie),qt}function me(J,X,it,pt){if(typeof it=="object"&&it!==null&&it.type===z&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case A:t:{for(var qt=it.key;X!==null;){if(X.key===qt){if(qt=it.type,qt===z){if(X.tag===7){a(J,X.sibling),pt=c(X,it.props.children),es(pt,it),pt.return=J,J=pt;break t}}else if(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===yt&&Ws(qt)===X.type){a(J,X.sibling),pt=c(X,it.props),es(pt,it),pt.return=J,J=pt;break t}a(J,X);break}else n(J,X);X=X.sibling}it.type===z?(pt=Is(it.props.children,J.mode,pt,it.key),es(pt,it),pt.return=J,J=pt):(pt=rc(it.type,it.key,it.props,null,J.mode,pt),es(pt,it),pt.return=J,J=pt)}return x(J);case T:t:{for(qt=it.key;X!==null;){if(X.key===qt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(J,X.sibling),pt=c(X,it.children||[]),pt.return=J,J=pt;break t}else{a(J,X);break}else n(J,X);X=X.sibling}pt=Cf(it,J.mode,pt),pt.return=J,J=pt}return x(J);case yt:return it=Ws(it),me(J,X,it,pt)}if(Ot(it))return Nt(J,X,it,pt);if(dt(it)){if(qt=dt(it),typeof qt!="function")throw Error(r(150));return it=qt.call(it),Zt(J,X,it,pt)}if(typeof it.then=="function")return me(J,X,gc(it),pt);if(it.$$typeof===Q)return me(J,X,hc(J,it),pt);vc(J,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(J,X.sibling),pt=c(X,it),pt.return=J,J=pt):(a(J,X),pt=Af(it,J.mode,pt),pt.return=J,J=pt),x(J)):a(J,X)}return function(J,X,it,pt){try{Yo=0;var qt=me(J,X,it,pt);return Dr=null,qt}catch(Jt){if(Jt===wr||Jt===pc)throw Jt;var Ue=ui(29,Jt,null,J.mode);return Ue.lanes=pt,Ue.return=J,Ue}finally{}}}var Zs=_m(!0),xm=_m(!1),ns=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function is(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function as(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ie&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=sc(t),nm(t,null,a),n}return ac(t,o,n,a),sc(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,N(t,a)}}function If(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Hf=!1;function jo(){if(Hf){var t=Rr;if(t!==null)throw t}}function Qo(t,n,a,o){Hf=!1;var c=t.updateQueue;ns=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var V=R,$=V.next;V.next=null,x===null?f=$:x.next=$,x=V;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,R=ot.lastBaseUpdate,R!==x&&(R===null?ot.firstBaseUpdate=$:R.next=$,ot.lastBaseUpdate=V))}if(f!==null){var mt=c.baseState;x=0,ot=$=V=null,R=f;do{var K=R.lane&-536870913,at=K!==R.lane;if(at?(De&K)===K:(o&K)===K){K!==0&&K===qs&&(Hf=!0),ot!==null&&(ot=ot.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Nt=t,Zt=R;K=n;var me=a;switch(Zt.tag){case 1:if(Nt=Zt.payload,typeof Nt=="function"){mt=Nt.call(me,mt,K);break t}mt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Zt.payload,K=typeof Nt=="function"?Nt.call(me,mt,K):Nt,K==null)break t;mt=U({},mt,K);break t;case 2:ns=!0}}K=R.callback,K!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[K]:at.push(K))}else at={lane:K,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ot===null?($=ot=at,V=mt):ot=ot.next=at,x|=K;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;at=R,R=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);ot===null&&(V=mt),c.baseState=V,c.firstBaseUpdate=$,c.lastBaseUpdate=ot,f===null&&(c.shared.lanes=0),fs|=x,t.lanes=x,t.memoizedState=mt}}function ym(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Sm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ym(a[t],n)}var ss=ue(null),_c=ue(0);function Mm(t,n){t=Ua,Lt(_c,t),Lt(ss,n),Ua=t|n.baseLanes}function Vf(){Lt(_c,Ua),Lt(ss,ss.current)}function Gf(){Ua=_c.current,te(ss),te(_c)}var Wn=ue(null),ti=null;function rs(t){var n=t.alternate;Lt(Yn,Yn.current&1),Lt(Wn,t),ti===null&&(n===null||ss.current!==null||n.memoizedState!==null)&&(ti=t)}function kf(t){Lt(Yn,Yn.current),Lt(Wn,t),ti===null&&(ti=t)}function Em(t){t.tag===22?(Lt(Yn,Yn.current),Lt(Wn,t),ti===null&&(ti=t)):os()}function os(){Lt(Yn,Yn.current),Lt(Wn,Wn.current)}function _i(t){te(Wn),ti===t&&(ti=null),te(Yn)}var Yn=ue(0);function Ko(t,n){Lt(Wn,Wn.current),Lt(Yn,n)}function qf(t){te(Yn),te(Wn),ti===t&&(ti=null)}function xc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||hd(a)||dd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ca=0,pe=null,Ye=null,Sn=null,yc=!1,Ur=!1,js=!1,Sc=0,Jo=0,Lr=null,bx=0;function mn(){throw Error(r(321))}function Xf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!vi(t[a],n[a]))return!1;return!0}function Wf(t,n,a,o,c,f){return Ca=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Dt.H=t===null||t.memoizedState===null?rg:og,js=!1,f=a(o,c),js=!1,Ur&&(f=bm(n,a,o,c)),Tm(t),f}function Tm(t){Dt.H=Rc;var n=Ye!==null&&Ye.next!==null;if(Ca=0,Sn=Ye=pe=null,yc=!1,Jo=0,Lr=null,n)throw Error(r(300));t===null||Mn||(t=t.dependencies,t!==null&&fc(t)&&(Mn=!0))}function bm(t,n,a,o){pe=t;var c=0;do{if(Ur&&(Lr=null),Jo=0,Ur=!1,25<=c)throw Error(r(301));if(c+=1,Sn=Ye=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Dt.H=Nx,f=n(a,o)}while(Ur);return f}function Ax(){var t=Dt.H,n=t.useState()[0];return n=typeof n.then=="function"?$o(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(pe.flags|=1024),n}function Yf(){var t=Sc!==0;return Sc=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function jf(t){if(yc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}yc=!1}Ca=0,Sn=Ye=pe=null,Ur=!1,Jo=Sc=0,Lr=null}function si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?pe.memoizedState=Sn=t:Sn=Sn.next=t,Sn}function vn(){if(Ye===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=Sn===null?pe.memoizedState:Sn.next;if(n!==null)Sn=n,Ye=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},Sn===null?pe.memoizedState=Sn=t:Sn=Sn.next=t}return Sn}function Mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(t){var n=Jo;return Jo+=1,Lr===null&&(Lr=[]),t=mm(Lr,t,n),n=pe,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,Dt.H=n===null||n.memoizedState===null?rg:og),t}function Ec(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $o(t);if(t.$$typeof===tt)return;if(t.$$typeof===Q)return Xn(t)}throw Error(r(438,String(t)))}function Qf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=pe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Le;return n.index++,a}function Ra(t,n){return typeof n=="function"?n(t):n}function Tc(t){var n=vn();return Kf(n,Ye,t)}function Kf(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var R=x=null,V=null,$=n,ot=!1;do{var mt=$.lane&-536870913;if(mt!==$.lane?(De&mt)===mt:(Ca&mt)===mt){var K=$.revertLane;if(K===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),mt===qs&&(ot=!0);else if((Ca&K)===K){$=$.next,K===qs&&(ot=!0);continue}else mt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},V===null?(R=V=mt,x=f):V=V.next=mt,pe.lanes|=K,fs|=K;mt=$.action,js&&a(f,mt),f=$.hasEagerState?$.eagerState:a(f,mt)}else K={lane:mt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},V===null?(R=V=K,x=f):V=V.next=K,pe.lanes|=mt,fs|=mt;$=$.next}while($!==null&&$!==n);if(V===null?x=f:V.next=R,!vi(f,t.memoizedState)&&(Mn=!0,ot&&(a=Rr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=V,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Jf(t){var n=vn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);vi(f,n.memoizedState)||(Mn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Am(t,n,a){var o=pe,c=vn(),f=ye;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!vi((Ye||c).memoizedState,a);if(x&&(c.memoizedState=a,Mn=!0),c=c.queue,eh(wm.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||x||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Nr(t?9:8,{destroy:void 0},Rm.bind(null,o,c,a,n),null),t){if(o.flags|=2048,tn===null)throw Error(r(349));f||(Ca&127)!==0||Cm(o,n,a)}return a}function Cm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=Mc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Rm(t,n,a,o){n.value=a,n.getSnapshot=o,Dm(n)&&Um(t)}function wm(t,n,a){return a(function(){Dm(n)&&Um(t)})}function Dm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!vi(t,a)}catch{return!0}}function Um(t){var n=Fs(t,2);n!==null&&pi(n,t,2)}function $f(t){var n=si();if(typeof t=="function"){var a=t;if(t=a(),js){Pn(!0);try{a()}finally{Pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},n}function Lm(t,n,a,o){return t.baseState=a,Kf(t,Ye,typeof o=="function"?o:Ra)}function Cx(t,n,a,o,c){if(Cc(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Dt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Nm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Nm(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=Dt.T,x={};x.types=f!==null?f.types:null,Dt.T=x;try{var R=a(c,o),V=Dt.S;V!==null&&V(x,R),Om(t,n,R)}catch($){th(t,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),Dt.T=f}}else try{f=a(c,o),Om(t,n,f)}catch($){th(t,n,$)}}function Om(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Pm(t,n,o)},function(o){return th(t,n,o)}):Pm(t,n,a)}function Pm(t,n,a){n.status="fulfilled",n.value=a,zm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Nm(t,a)))}function th(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,zm(n),n=n.next;while(n!==o)}t.action=null}function zm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Bm(t,n){return n}function Fm(t,n){if(ye){var a=tn.formState;if(a!==null){t:{var o=pe;if(ye){if(nn){e:{for(var c=nn,f=Ni;c.nodeType!==8;){if(!f){c=null;break e}if(c=Pi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){nn=Pi(c.nextSibling),o=c.data==="F!";break t}}$a(o)}o=!1}o&&(n=a[0])}}return a=si(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bm,lastRenderedState:n},a.queue=o,a=ig.bind(null,pe,o),o.dispatch=a,o=$f(!1),f=rh.bind(null,pe,!1,o.queue),o=si(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=Cx.bind(null,pe,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function Im(t){var n=vn();return Hm(n,Ye,t)}function Hm(t,n,a){if(n=Kf(t,n,Bm)[0],t=Tc(Ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=$o(n)}catch(x){throw x===wr?pc:x}else o=n;n=vn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Nr(9,{destroy:void 0},Rx.bind(null,c,a),null)),[o,f,t]}function Rx(t,n){t.action=n}function Vm(t){var n=vn(),a=Ye;if(a!==null)return Hm(n,a,t);vn(),n=n.memoizedState,a=vn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Nr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=pe.updateQueue,n===null&&(n=Mc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Gm(){return vn().memoizedState}function bc(t,n,a,o){var c=si();pe.flags|=t,c.memoizedState=Nr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ac(t,n,a,o){var c=vn();o=o===void 0?null:o;var f=c.memoizedState.inst;Ye!==null&&o!==null&&Xf(o,Ye.memoizedState.deps)?c.memoizedState=Nr(n,f,a,o):(pe.flags|=t,c.memoizedState=Nr(1|n,f,a,o))}function km(t,n){bc(8390656,8,t,n)}function eh(t,n){Ac(2048,8,t,n)}function wx(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=Mc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function qm(t){var n=vn().memoizedState;return wx({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Xm(t,n){return Ac(4,2,t,n)}function Wm(t,n){return Ac(4,4,t,n)}function Ym(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Zm(t,n,a){a=a!=null?a.concat([t]):null,Ac(4,4,Ym.bind(null,n,t),a)}function nh(){}function jm(t,n){var a=vn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Xf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Qm(t,n){var a=vn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Xf(n,o[1]))return o[0];if(o=t(),js){Pn(!0);try{t()}finally{Pn(!1)}}return a.memoizedState=[o,n],o}function ih(t,n,a){return a===void 0||(Ca&1073741824)!==0&&(De&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=rv(),pe.lanes|=t,fs|=t,a)}function Km(t,n,a,o){return vi(a,n)?a:ss.current!==null?(t=ih(t,a,o),vi(t,n)||(Mn=!0),t):(Ca&106)===0||(Ca&1073741824)!==0&&(De&261930)===0?(Mn=!0,t.memoizedState=a):(t=rv(),pe.lanes|=t,fs|=t,n)}function Jm(t,n,a,o,c){var f=kt.p;kt.p=f!==0&&8>f?f:8;var x=Dt.T,R={};R.types=x!==null?x.types:null,Dt.T=R,rh(t,!1,n,a);try{var V=c(),$=Dt.S;if($!==null&&$(R,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var ot=Tx(V,o);tl(t,n,ot,Mi(t))}else tl(t,n,o,Mi(t))}catch(mt){tl(t,n,{then:function(){},status:"rejected",reason:mt},Mi())}finally{kt.p=f,x!==null&&R.types!==null&&(x.types=R.types),Dt.T=x}}function Dx(){}function ah(t,n,a,o){if(t.tag!==5)throw Error(r(476));var c=$m(t).queue;Jm(t,c,n,ce,a===null?Dx:function(){return tg(t),a(o)})}function $m(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function tg(t){var n=$m(t);n.next===null&&(n=t.alternate.memoizedState),tl(t,n.next.queue,{},Mi())}function sh(){return Xn(Jr)}function eg(){return vn().memoizedState}function ng(){return vn().memoizedState}function Ux(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Mi();t=is(a);var o=as(n,t,a);o!==null&&(pi(o,n,a),Zo(o,n,a)),n={cache:Nf()},t.payload=n;return}n=n.return}}function Lx(t,n,a){var o=Mi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cc(t)?ag(n,a):(a=Tf(t,n,a,o),a!==null&&(pi(a,t,o),sg(a,n,o)))}function ig(t,n,a){var o=Mi();tl(t,n,a,o)}function tl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cc(t))ag(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,R=f(x,a);if(c.hasEagerState=!0,c.eagerState=R,vi(R,x))return ac(t,n,c,0),tn===null&&ic(),!1}catch{}finally{}if(a=Tf(t,n,c,o),a!==null)return pi(a,t,o),sg(a,n,o),!0}return!1}function rh(t,n,a,o){if(o={lane:2,revertLane:Qh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Cc(t)){if(n)throw Error(r(479))}else n=Tf(t,a,o,2),n!==null&&pi(n,t,2)}function Cc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function ag(t,n){Ur=yc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function sg(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,N(t,a)}}var Rc={readContext:Xn,use:Ec,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},rg={readContext:Xn,use:Ec,useCallback:function(t,n){return si().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:km,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,bc(4194308,4,Ym.bind(null,n,t),a)},useLayoutEffect:function(t,n){return bc(4194308,4,t,n)},useInsertionEffect:function(t,n){bc(4,2,t,n)},useMemo:function(t,n){var a=si();n=n===void 0?null:n;var o=t();if(js){Pn(!0);try{t()}finally{Pn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=si();if(a!==void 0){var c=a(n);if(js){Pn(!0);try{a(n)}finally{Pn(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=Lx.bind(null,pe,t),[o.memoizedState,t]},useRef:function(t){var n=si();return t={current:t},n.memoizedState=t},useState:function(t){t=$f(t);var n=t.queue,a=ig.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:nh,useDeferredValue:function(t,n){var a=si();return ih(a,t,n)},useTransition:function(){var t=$f(!1);return t=Jm.bind(null,pe,t.queue,!0,!1),si().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=pe,c=si();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),tn===null)throw Error(r(349));(De&127)!==0||Cm(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,km(wm.bind(null,o,f,t),[t]),o.flags|=2048,Nr(9,{destroy:void 0},Rm.bind(null,o,f,a,n),null),a},useId:function(){var t=si(),n=tn.identifierPrefix;if(ye){var a=ia,o=na;a=(o&~(1<<32-Jn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=bx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:sh,useFormState:Fm,useActionState:Fm,useOptimistic:function(t){var n=si();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=rh.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Qf,useCacheRefresh:function(){return si().memoizedState=Ux.bind(null,pe)},useEffectEvent:function(t){var n=si(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},og={readContext:Xn,use:Ec,useCallback:jm,useContext:Xn,useEffect:eh,useImperativeHandle:Zm,useInsertionEffect:Xm,useLayoutEffect:Wm,useMemo:Qm,useReducer:Tc,useRef:Gm,useState:function(){return Tc(Ra)},useDebugValue:nh,useDeferredValue:function(t,n){var a=vn();return Km(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Tc(Ra)[0],n=vn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:Am,useId:eg,useHostTransitionStatus:sh,useFormState:Im,useActionState:Im,useOptimistic:function(t,n){var a=vn();return Lm(a,Ye,t,n)},useMemoCache:Qf,useCacheRefresh:ng,useEffectEvent:qm},Nx={readContext:Xn,use:Ec,useCallback:jm,useContext:Xn,useEffect:eh,useImperativeHandle:Zm,useInsertionEffect:Xm,useLayoutEffect:Wm,useMemo:Qm,useReducer:Jf,useRef:Gm,useState:function(){return Jf(Ra)},useDebugValue:nh,useDeferredValue:function(t,n){var a=vn();return Ye===null?ih(a,t,n):Km(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Jf(Ra)[0],n=vn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:Am,useId:eg,useHostTransitionStatus:sh,useFormState:Vm,useActionState:Vm,useOptimistic:function(t,n){var a=vn();return Ye!==null?Lm(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Qf,useCacheRefresh:ng,useEffectEvent:qm};function oh(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:U({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var lh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Mi(),c=is(o);c.payload=n,a!=null&&(c.callback=a),n=as(t,c,o),n!==null&&(pi(n,t,o),Zo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Mi(),c=is(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=as(t,c,o),n!==null&&(pi(n,t,o),Zo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Mi(),o=is(a);o.tag=2,n!=null&&(o.callback=n),n=as(t,o,a),n!==null&&(pi(n,t,a),Zo(n,t,a))}};function lg(t,n,a,o,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,o)||!Ho(c,f):!0}function cg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&lh.enqueueReplaceState(n,n.state,null)}function Qs(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=U({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function ug(t){nc(t)}function fg(t){console.error(t)}function hg(t){nc(t)}function wc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function dg(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ch(t,n,a){return a=is(a),a.tag=3,a.payload={element:null},a.callback=function(){wc(t,n)},a}function pg(t){return t=is(t),t.tag=3,t}function mg(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){dg(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){dg(n,a,o),typeof c!="function"&&(hs===null?hs=new Set([this]):hs.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function Ox(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,c,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ti===null?Qc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Yh(t,o,c)),!1;case 22:return a.flags|=65536,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Yh(t,o,c)),!1}throw Error(r(435,a.tag))}return Yh(t,o,c),Qc(),!1}if(ye)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==wf&&(t=Error(r(422),{cause:o}),ko(Di(t,a)))):(o!==wf&&(n=Error(r(423),{cause:o}),ko(Di(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=Di(o,a),c=ch(t.stateNode,o,c),If(t,c),gn!==4&&(gn=2)),!1;var f=Error(r(520),{cause:o});if(f=Di(f,a),ll===null?ll=[f]:ll.push(f),gn!==4&&(gn=2),n===null)return!0;o=Di(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ch(a.stateNode,o,t),If(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(hs===null||!hs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=pg(c),mg(c,t,a,o),If(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var uh=Error(r(461)),Mn=!1;function Rn(t,n,a,o){n.child=t===null?xm(n,null,a,o):Zs(n,t.child,a,o)}function gg(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var R in o)R!=="ref"&&(x[R]=o[R])}else x=o;return ks(n),o=Wf(t,n,a,x,f,c),R=Yf(),t!==null&&!Mn?(Zf(t,n,c),wa(t,n,c)):(ye&&R&&lc(n),n.flags|=1,Rn(t,n,o,c),n.child)}function vg(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!bf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,_g(t,n,f,o,c)):(t=rc(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!_h(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(x,o)&&t.ref===n.ref)return wa(t,n,c)}return n.flags|=1,t=Ea(f,o),t.ref=n.ref,t.return=n,n.child=t}function _g(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(Ho(f,o)&&t.ref===n.ref)if(Mn=!1,n.pendingProps=o=f,_h(t,c))(t.flags&131072)!==0&&(Mn=!0);else return n.lanes=t.lanes,wa(t,n,c)}return fh(t,n,a,o,c)}function xg(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return yg(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&dc(n,f!==null?f.cachePool:null),f!==null?Mm(n,f):Vf(),Em(n);else return o=n.lanes=536870912,yg(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(dc(n,f.cachePool),Mm(n,f),os(),n.memoizedState=null):(t!==null&&dc(n,null),Vf(),os());return Rn(t,n,c,a),n.child}function el(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function yg(t,n,a,o,c){var f=Pf();return f=f===null?null:{parent:yn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&dc(n,null),Vf(),Em(n),t!==null&&Gs(t,n,o,!0),n.childLanes=c,null}function Dc(t,n){return n=Uc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Sg(t,n,a){return Zs(n,t.child,null,a),t=Dc(n,n.pendingProps),t.flags|=2,_i(n),n.memoizedState=null,t}function Px(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(o.mode==="hidden")return t=Dc(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},el(null,t);if(kf(n),(t=nn)?(t=Yv(t,Ni),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=am(t),a.return=n,n.child=a,Bn=n,nn=null)):t=null,t===null)throw $a(n);return n.lanes=536870912,null}return Dc(n,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(kf(n),c)if(n.flags&256)n.flags&=-257,n=Sg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(Mn||Gs(t,n,a,!1),c=(a&t.childLanes)!==0,Mn||c){if(ss.current===null){if(o=tn,o!==null&&(x=et(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Fs(t,x),pi(o,t,x),uh;Qc()}n=Sg(t,n,a)}else t=f.treeContext,nn=Pi(x.nextSibling),Bn=n,ye=!0,Ja=null,Ni=!1,t!==null&&om(n,t),n=Dc(n,o),n.flags|=134221824;return n}return t=Ea(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Or(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function fh(t,n,a,o,c){return ks(n),a=Wf(t,n,a,o,void 0,c),o=Yf(),t!==null&&!Mn?(Zf(t,n,c),wa(t,n,c)):(ye&&o&&lc(n),n.flags|=1,Rn(t,n,a,c),n.child)}function Mg(t,n,a,o,c,f){return ks(n),n.updateQueue=null,a=bm(n,o,a,c),Tm(t),o=Yf(),t!==null&&!Mn?(Zf(t,n,f),wa(t,n,f)):(ye&&o&&lc(n),n.flags|=1,Rn(t,n,a,f),n.child)}function Eg(t,n,a,o,c){if(ks(n),n.stateNode===null){var f=Tr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Xn(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=lh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Bf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Xn(x):Tr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(oh(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&lh.enqueueReplaceState(f,f.state,null),Qo(n,o,f,c),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,V=Qs(a,R);f.props=V;var $=f.context,ot=a.contextType;x=Tr,typeof ot=="object"&&ot!==null&&(x=Xn(ot));var mt=a.getDerivedStateFromProps;ot=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ot||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||$!==x)&&cg(n,f,o,x),ns=!1;var K=n.memoizedState;f.state=K,Qo(n,o,f,c),jo(),$=n.memoizedState,R||K!==$||ns?(typeof mt=="function"&&(oh(n,a,mt,o),$=n.memoizedState),(V=ns||lg(n,a,V,o,K,$,x))?(ot||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),f.props=o,f.state=$,f.context=x,o=V):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Ff(t,n),x=n.memoizedProps,ot=Qs(a,x),f.props=ot,mt=n.pendingProps,K=f.context,$=a.contextType,V=Tr,typeof $=="object"&&$!==null&&(V=Xn($)),R=a.getDerivedStateFromProps,($=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==mt||K!==V)&&cg(n,f,o,V),ns=!1,K=n.memoizedState,f.state=K,Qo(n,o,f,c),jo();var at=n.memoizedState;x!==mt||K!==at||ns||t!==null&&t.dependencies!==null&&fc(t.dependencies)?(typeof R=="function"&&(oh(n,a,R,o),at=n.memoizedState),(ot=ns||lg(n,a,ot,o,K,at,V)||t!==null&&t.dependencies!==null&&fc(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,at,V),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,at,V)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=at),f.props=o,f.state=at,f.context=V,o=ot):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Or(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Zs(n,t.child,null,c),n.child=Zs(n,null,a,c)):Rn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=wa(t,n,c),t}function Tg(t,n,a,o){return Hs(),n.flags|=256,Rn(t,n,a,o),n.child}var hh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dh(t){return{baseLanes:t,cachePool:dm()}}function ph(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Si),t}function bg(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Yn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?rs(n):os(),(t=nn)?(t=Yv(t,Ni),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=am(t),a.return=n,n.child=a,Bn=n,nn=null)):t=null,t===null)throw $a(n);return dd(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(os(),c=n.mode,f=Uc({mode:"hidden",children:f},c),o=Is(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=dh(a),o.childLanes=ph(t,x,a),n.memoizedState=hh,el(null,o)):(rs(n),mh(n,f))}var R=t.memoizedState;if(R!==null){var V=R.dehydrated;if(V!==null)return zx(t,n,f,x,o,V,R,a)}return c?(os(),c=o.fallback,f=n.mode,R=t.child,V=R.sibling,o=Ea(R,{mode:"hidden",children:o.children}),o.subtreeFlags=R.subtreeFlags&1206910976,V!==null?c=Ea(V,c):(c=Is(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,el(null,o),o=n.child,c=t.child.memoizedState,c===null?c=dh(a):(f=c.cachePool,f!==null?(R=yn._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=dm(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=ph(t,x,a),n.memoizedState=hh,el(t.child,o)):(rs(n),a=t.child,t=a.sibling,a=Ea(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function mh(t,n){return n=Uc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uc(t,n){return t=ui(22,t,null,n),t.lanes=0,t}function Lc(t,n,a){return Zs(n,t.child,null,a),t=mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function zx(t,n,a,o,c,f,x,R){if(a)return n.flags&256?(rs(n),n.flags&=-257,Lc(t,n,R)):n.memoizedState!==null?(os(),n.child=t.child,n.flags|=128,null):(os(),f=c.fallback,x=n.mode,c=Uc({mode:"visible",children:c.children},x),f=Is(f,x,R,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Zs(n,t.child,null,R),c=n.child,c.memoizedState=dh(R),c.childLanes=ph(t,o,R),n.memoizedState=hh,el(null,c));if(rs(n),dd(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var V=o.dgst;return o=V,o!==""&&(c=Error(r(419)),c.stack="",c.digest=o,ko({value:c,source:null,stack:null})),Lc(t,n,R)}if(Mn||Gs(t,n,R,!1),o=(R&t.childLanes)!==0,Mn||o){if(ss.current!==null)return Lc(t,n,R);if(o=tn,o!==null&&(c=et(o,R),c!==0&&c!==x.retryLane))throw x.retryLane=c,Fs(t,c),pi(o,t,c),uh;return hd(f)||Qc(),Lc(t,n,R)}return hd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,nn=Pi(f.nextSibling),Bn=n,ye=!0,Ja=null,Ni=!1,t!==null&&om(n,t),n=mh(n,c.children),n.flags|=134221824,n)}function Ag(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),uc(t.return,n,a)}function Cg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&xc(a)===null&&(n=t),t=t.sibling}return n}function Nc(t,n,a,o,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function gh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function vh(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var x=Yn.current;if(n.flags&128)return Ko(n,x),null;var R=(x&2)!==0;if(R?(x=x&1|2,n.flags|=128):x&=1,Ko(n,x),c==="backwards"&&t!==null?(gh(t),Rn(t,n,o,a),gh(t)):Rn(t,n,o,a),o=ye?Go:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ag(t,a,n);else if(t.tag===19)Ag(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Cg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,gh(n)),Nc(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&xc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nc(n,!0,a,null,f,o);break;case"together":Nc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Cg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,f,o)}return n.child}function Rg(t,n,a){var o=n.pendingProps;return ts(n,n.type,o.value),Rn(t,n,o.children,a),n.child}function wa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),fs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Gs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Ea(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ea(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function _h(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fc(t)))}function Bx(t,n,a){switch(n.tag){case 3:rt(n,n.stateNode.containerInfo),ts(n,yn,t.memoizedState.cache),Hs();break;case 27:case 5:Et(n);break;case 4:rt(n,n.stateNode.containerInfo);break;case 10:ts(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,kf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return rs(n),n.flags|=128,null;o=Gs(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?bg(t,n,a):(rs(n),t=wa(t,n,a),t!==null?t.sibling:null)}rs(n);break;case 19:if(n.flags&128)return vh(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Gs(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return vh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ko(n,Yn.current),o)break;return null;case 22:return n.lanes=0,xg(t,n,a,n.pendingProps);case 24:ts(n,yn,t.memoizedState.cache)}return wa(t,n,a)}function wg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Mn=!0;else{if(!_h(t,a)&&(n.flags&128)===0)return Mn=!1,Bx(t,n,a);Mn=(t.flags&131072)!==0}else Mn=!1,ye&&(n.flags&1048576)!==0&&rm(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=Ws(n.elementType),n.type=t,typeof t=="function")bf(t)?(o=Qs(t,o),n.tag=1,n=Eg(null,n,t,o,a)):(n.tag=0,n=fh(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===B){n.tag=11,n=gg(null,n,t,o,a);break t}else if(c===ft){n.tag=14,n=vg(null,n,t,o,a);break t}else if(c===Q){n.tag=10,n.type=t,n=Rg(null,n,a);break t}}throw n=Yt(t)||t,Error(r(306,n,""))}}return n;case 0:return fh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=Qs(o,n.pendingProps),Eg(t,n,o,c,a);case 3:t:{if(rt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Ff(t,n),Qo(n,o,null,a);var x=n.memoizedState;if(o=x.cache,ts(n,yn,o),o!==f.cache&&Lf(n,[yn],a,!0),jo(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Tg(t,n,o,a);break t}else if(o!==c){c=Di(Error(r(424)),n),ko(c),n=Tg(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(nn=Pi(t.firstChild),Bn=n,ye=!0,Ja=null,Ni=!0,a=xm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Hs(),o===c){n=wa(t,n,a);break t}Rn(t,n,o,a)}n=n.child}return n;case 26:return Or(t,n),t===null?(a=t1(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Nv(n.type,n.pendingProps,I.current,n)):n.memoizedState=t1(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Et(n),t===null&&ye&&(o=n.stateNode=Qv(n.type,n.pendingProps,I.current),Bn=n,Ni=!0,c=nn,ms(n.type)?(pd=c,nn=Pi(o.firstChild)):nn=c),Rn(t,n,n.pendingProps.children,a),Or(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=o=nn)&&(o=Uy(o,n.type,n.pendingProps,Ni),o!==null?(n.stateNode=o,Bn=n,nn=Pi(o.firstChild),Ni=!1,c=!0):c=!1),c||$a(n)),Et(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,sd(c,f)?o=null:x!==null&&sd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Wf(t,n,Ax,null,null,a),Jr._currentValue=c),Or(t,n),Rn(t,n,o,a),n.child;case 6:return t===null&&ye&&((t=a=nn)&&(a=Ly(a,n.pendingProps,Ni),a!==null?(n.stateNode=a,Bn=n,nn=null,t=!0):t=!1),t||$a(n)),null;case 13:return bg(t,n,a);case 4:return rt(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Zs(n,null,o,a):Rn(t,n,o,a),n.child;case 11:return gg(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Or(t,n),Rn(t,n,o,a),n.child;case 8:return Rn(t,n,n.pendingProps.children,a),n.child;case 12:return Rn(t,n,n.pendingProps.children,a),n.child;case 10:return Rg(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,ks(n),c=Xn(c),o=o(c),n.flags|=1,Rn(t,n,o,a),n.child;case 14:return vg(t,n,n.type,n.pendingProps,a);case 15:return _g(t,n,n.type,n.pendingProps,a);case 19:return vh(t,n,a);case 31:return Px(t,n,a);case 22:return xg(t,n,a,n.pendingProps);case 24:return ks(n),o=Xn(yn),t===null?(c=Pf(),c===null&&(c=tn,f=Nf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Bf(n),ts(n,yn,c)):((t.lanes&a)!==0&&(Ff(t,n),Qo(n,null,null,a),jo()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ts(n,yn,o)):(o=f.cache,ts(n,yn,o),o!==c.cache&&Lf(n,[yn],a,!0))),Rn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&lc(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Or(t,n),Rn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Da(t){t.flags|=4}function xh(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?a1(n,o):a1(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(uv())t.flags|=8192;else throw Ys=mc,zf}else t.flags&=-16777217}function Dg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!s1(n))if(uv())t.flags|=8192;else throw Ys=mc,zf}function Oc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Xl():536870912,t.lanes|=n,Ir|=n)}function nl(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function an(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Fx(t,n,a){var o=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(n),null;case 1:return an(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Aa(yn),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Cr(n)?Da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Df())),an(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Da(n),f!==null?(an(n),Dg(n,f)):(an(n),xh(n,c,null,o,a))):f?f!==t.memoizedState?(Da(n),an(n),Dg(n,f)):(an(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Da(n),an(n),xh(n,c,t,o,a)),null;case 27:if(vt(n),a=I.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Da(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return an(n),n.subtreeFlags&=-33554433,null}t=Re.current,Cr(n)?lm(n):(t=Qv(c,o,a),n.stateNode=t,Da(n))}return an(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Da(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return an(n),n.subtreeFlags&=-33554433,null}if(f=Re.current,Cr(n))lm(n);else{var x=dl(I.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}f[Ct]=n,f[Pt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(jn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Da(n)}}return an(n),n.subtreeFlags&=-33554433,xh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Da(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=I.current,Cr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=Bn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||wv(t.nodeValue,a)),t||$a(n,!0)}else t=dl(t).createTextNode(o),t[Ct]=n,n.stateNode=t}return an(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Cr(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ct]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),t=!1}else a=Df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(_i(n),n):(_i(n),null);if((n.flags&128)!==0)throw Error(r(558))}return an(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Cr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Ct]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),c=!1}else c=Df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(_i(n),n):(_i(n),null)}return _i(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Oc(n,n.updateQueue),an(n),null);case 4:return xt(),t===null&&td(n.stateNode.containerInfo),n.flags|=67108864,an(n),null;case 10:return Aa(n.type),an(n),null;case 19:if(qf(n),o=n.memoizedState,o===null)return an(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)nl(o,!1);else{if(gn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xc(t),f!==null){for(n.flags|=128,nl(o,!1),t=f.updateQueue,n.updateQueue=t,Oc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)im(a,t),a=a.sibling;return Ko(n,Yn.current&1|2),ye&&Ta(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Z()>Wc&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304)}else{if(!c)if(t=xc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Oc(n,t),nl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!ye)return an(n),null}else 2*Z()-o.renderingStartTime>Wc&&a!==536870912&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Z(),t.sibling=null,f=Yn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||ye?Ko(n,f):(a=f,Lt(Wn,n),Lt(Yn,a),ti===null&&(ti=n)),ye&&Ta(n,o.treeForkCount),t}return an(n),null;case 22:case 23:return _i(n),Gf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(an(n),n.subtreeFlags&6&&(n.flags|=8192)):an(n),a=n.updateQueue,a!==null&&Oc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&te(Xs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Aa(yn),an(n),null;case 25:return null;case 30:return n.flags|=33554432,an(n),null}throw Error(r(156,n.tag))}function Ix(t,n){switch(Rf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Aa(yn),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(_i(n),n.alternate===null)throw Error(r(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(_i(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return qf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return Aa(n.type),null;case 22:case 23:return _i(n),Gf(),t!==null&&te(Xs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Aa(yn),null;case 25:return null;default:return null}}function Ug(t,n){switch(Rf(n),n.tag){case 3:Aa(yn),xt();break;case 26:case 27:case 5:vt(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&_i(n);break;case 13:_i(n);break;case 19:qf(n);break;case 10:Aa(n.type);break;case 22:case 23:_i(n),Gf(),t!==null&&te(Xs);break;case 24:Aa(yn)}}function il(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==c)}}catch(R){qe(n,n.return,R)}}function ls(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var x=o.inst,R=x.destroy;if(R!==void 0){x.destroy=void 0,c=n;var V=a,$=R;try{$()}catch(ot){qe(c,V,ot)}}}o=o.next}while(o!==f)}}catch(ot){qe(n,n.return,ot)}}function Lg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Sm(n,a)}catch(o){qe(t,t.return,o)}}}function Ng(t,n,a){a.props=Qs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){qe(t,n,o)}}function aa(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=Sa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Hv(f)),o=c.ref;break;case 7:if(t.stateNode===null){var x=new Ei(t);p(t.child,!1,wy,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(R){qe(t,n,R)}}function Zn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){qe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){qe(t,n,c)}else a.current=null}function Pc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Wv(t.stateNode,n[a])}function Og(t){for(var n=t.return;n!==null&&(Sh(n)&&Wv(t.stateNode,n.stateNode),!yh(n));)n=n.return}function al(t){for(var n=t.return;n!==null&&(Sh(n)&&Dy(t.stateNode,n.stateNode),!yh(n));)n=n.return}function yh(t){return t.tag===5||t.tag===3||t.tag===27}function Sh(t){return t&&t.tag===7&&t.stateNode!==null}function Mh(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){qe(t,t.return,c)}}function Eh(t,n,a){try{var o=t.stateNode;fy(o,t.type,a,n),o[Pt]=n}catch(c){qe(t,t.return,c)}}function Pg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ms(t.type)||t.tag===4}function Th(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Pg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ms(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bh(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ea)),Pc(t,o),Be=!0;else if(c!==4&&(c===27&&(Pc(t,o),o=null,ms(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(bh(t,n,a,o),t=t.sibling;t!==null;)bh(t,n,a,o),t=t.sibling}function zc(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Pc(t,o),Be=!0;else if(c!==4&&(c===27&&(Pc(t,o),o=null,ms(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(zc(t,n,a,o),t=t.sibling;t!==null;)zc(t,n,a,o),t=t.sibling}function zg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);jn(n,o,a),n[Ct]=t,n[Pt]=a}catch(f){qe(t,t.return,f)}}var Bc=!1,xi=null;function Bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Bc=!0)}var sa=null;function Fg(){var t=sa;return sa=null,t}var fi=0;function Pr(t,n,a,o,c){return fi=0,Ig(t.child,n,a,o,c)}function Ig(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var R=ld(x);o.push(R),R.view&&(f=!0)}else f||ld(x).view&&(f=!0);Bc=!0,Fv(x,fi===0?n:n+"_"+fi,a),fi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Ig(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function ra(t,n){for(;t!==null;)t.tag===5?Iv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ra(t.child,n)),t=t.sibling}function Fc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Fc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Ma(n.default,n.share),n!=="none"&&(Pr(t,a,n,null,!1)||ra(t.child,!1))}t=t.sibling}}function Ah(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=Sa(o,a),f=Ma(o.default,a.paired?o.share:o.enter);f!=="none"?Pr(t,c,f,null,!1)?(Fc(t),a.paired||n||kr(t,o.onEnter)):ra(t.child,!1):Fc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ah(t,n),t=t.sibling;else Fc(t)}function Ch(t){if(xi!==null&&xi.size!==0){var n=xi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Ma(a.default,a.share);if(f!=="none"&&(Pr(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,kr(t,a.onShare)):ra(t.child,!1)),n.delete(o),n.size===0)break}}}Ch(t)}t=t.sibling}}}function Rh(t){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode),o=xi!==null?xi.get(a):void 0,c=Ma(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Pr(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,xi.delete(a),kr(t,n.onShare)):kr(t,n.onExit):ra(t.child,!1)),xi!==null&&Ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t),t=t.sibling;else xi!==null&&Ch(t)}function Hg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode);n=Ma(n.default,n.update),t.flags&=-5,n!=="none"&&Pr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Hg(t);t=t.sibling}}function wh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ra(t.child,!1))}wh(t)}t=t.sibling}}function Ic(t){if(t.tag===30)t.stateNode.paired=null,ra(t.child,!1),wh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ic(t),t=t.sibling;else wh(t)}function Vg(t){for(t=t.child;t!==null;)t.tag===30?ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&Vg(t),t=t.sibling}function Dh(t,n,a,o,c,f,x){for(var R=!1;n!==null;){if(n.tag===5){var V=n.stateNode;if(f!==null&&fi<f.length){var $=f[fi],ot=ld(V);($.view||ot.view)&&(R=!0);var mt;if(mt=(t.flags&4)===0)if(ot.clip)mt=!0;else{mt=$.rect;var K=ot.rect;mt=mt.y!==K.y||mt.x!==K.x||mt.height!==K.height||mt.width!==K.width}mt&&(t.flags|=4),ot.abs?ot=!$.abs:($=$.rect,ot=ot.rect,ot=$.height!==ot.height||$.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Fv(V,fi===0?a:a+"_"+fi,c),R&&(t.flags&4)!==0||(sa===null&&(sa=[]),sa.push(V,fi===0?o:o+"_"+fi,n.memoizedProps)),fi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Dh(t,n.child,a,o,c,f,x)&&(R=!0));n=n.sibling}return R}function Gg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=Sa(a,o),f=Ma(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var R=t.child;fi=0,c=Dh(o,R,c,c,f,x,!1),(t.flags&4)!==0&&c&&kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Gg(t);t=t.sibling}}var Fn=!1,Ve=!1,oa=!1,Uh=!1,kg=typeof WeakSet=="function"?WeakSet:Set,In=null,la=!1,sl=!1,Hc=!1,Lh=!1;function Hx(t,n,a){if(t=t.containerInfo,id=$r,t=Yp(t),_f(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var R=0,V=-1,$=-1,ot=0,mt=0,K=t,at=null;e:for(;;){for(var Nt;K!==o||f!==0&&K.nodeType!==3||(V=R+f),K!==x||c!==0&&K.nodeType!==3||($=R+c),K.nodeType===3&&(R+=K.nodeValue.length),(Nt=K.firstChild)!==null;)at=K,K=Nt;for(;;){if(K===t)break e;if(at===o&&++ot===f&&(V=R),at===x&&++mt===c&&($=R),(Nt=K.nextSibling)!==null)break;K=at,at=K.parentNode}K=Nt}o=V===-1||$===-1?null:{start:V,end:$}}else o=null}o=o||{start:0,end:0}}else o=null;for(ad={focusedElem:t,selectionRange:o},$r=!1,a=(a&335544064)===a,In=n,n=a?9270:1024;In!==null;){if(t=In,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Rh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Bg(t),Vc(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Rh(o),Vc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Bg(t),Vc(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,In=o):(a&&Hg(t),Vc(a))}}xi=null}function Vc(t){for(;In!==null;){var n=In,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=Qs(n.type,c);a=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){qe(n,n.return,R)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)fd(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":fd(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Sa(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Ma(c.default,c.update),c!=="none"&&Pr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,In=o;break}In=n.return}}function qg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ca(t,a),o&4&&il(5,a);break;case 1:if(ca(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){qe(a,a.return,x)}else{var c=Qs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){qe(a,a.return,x)}}o&64&&Lg(a),o&512&&aa(a,a.return);break;case 3:if(ca(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Sm(t,n)}catch(x){qe(a,a.return,x)}}break;case 27:n===null&&o&4&&zg(a);case 26:case 5:ca(t,a),n===null&&o&4&&Mh(a),o&512&&aa(a,a.return);break;case 12:ca(t,a);break;case 31:ca(t,a),o&4&&Zg(t,a);break;case 13:ca(t,a),o&4&&jg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Jx.bind(null,a),Ny(t,a))));break;case 22:if(o=a.memoizedState!==null||Fn,!o){var f=n!==null&&n.memoizedState!==null||Ve;n=Fn,c=Ve,Fn=o,(Ve=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),qi(t,a,o)):ca(t,a),Fn=n,Ve=c}break;case 30:ca(t,a),o&512&&aa(a,a.return);break;case 7:o&512&&aa(a,a.return);default:ca(t,a)}}function Nh(t,n){for(t=t.child;t!==null;)Xg(t,n),t=t.sibling}function Xg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(V){qe(t,t.return,V)}Oh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Be=!0}catch(V){qe(t,t.return,V)}break;case 18:try{var R=t.stateNode;n?Bv(R,!0):Bv(t.stateNode,!1)}catch(V){qe(t,t.return,V)}break;case 22:case 23:t.memoizedState===null&&Nh(t,n);break;default:Nh(t,n)}}function Oh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:Xg(a,o);break t;case 22:a.memoizedState===null&&Oh(a,o);break t;default:Oh(a,o)}}t=t.sibling}}function Wg(t){var n=t.alternate;n!==null&&(t.alternate=null,Wg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&be(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,hi=!1;function Gi(t,n,a){for(a=a.child;a!==null;)Yg(t,n,a),a=a.sibling}function Yg(t,n,a){if(rn&&typeof rn.onCommitFiberUnmount=="function")try{rn.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:Ve||Zn(a,n),Gi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Zn(a,n),al(a);var o=fn,c=hi;ms(a.type)&&(fn=a.stateNode,hi=!1),Gi(t,n,a),Kv(a.stateNode,a.type,a.memoizedProps),fn=o,hi=c;break;case 5:Ve||Zn(a,n),al(a);case 6:if(a.tag===6&&al(a),o=fn,c=hi,fn=null,Gi(t,n,a),fn=o,hi=c,fn!==null)if(hi)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(a.stateNode),Be=!0}catch(f){qe(a,n,f)}else try{fn.removeChild(a.stateNode),Be=!0}catch(f){qe(a,n,f)}break;case 18:fn!==null&&(hi?(t=fn,zv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),to(t)):zv(fn,a.stateNode));break;case 4:o=fn,c=hi,fn=a.stateNode.containerInfo,hi=!0,Gi(t,n,a),fn=o,hi=c;break;case 0:case 11:case 14:case 15:ls(2,a,n),Ve||ls(4,a,n),Gi(t,n,a);break;case 1:Ve||(Zn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Ng(a,n,o)),Gi(t,n,a);break;case 21:Gi(t,n,a);break;case 22:Ve=(o=Ve)||a.memoizedState!==null,Gi(t,n,a),Ve=o;break;case 30:Zn(a,n),Gi(t,n,a);break;case 7:Ve||Zn(a,n),Gi(t,n,a);break;default:Gi(t,n,a)}}function Zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{to(t)}catch(a){qe(n,n.return,a)}}}function jg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{to(t)}catch(a){qe(n,n.return,a)}}function Vx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new kg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new kg),n;default:throw Error(r(435,t.tag))}}function Gc(t,n){var a=Vx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=$x.bind(null,t,o);o.then(c,c)}})}function ri(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],x=t,R=n,V=R;t:for(;V!==null;){switch(V.tag){case 27:if(ms(V.type)){fn=V.stateNode,hi=!1;break t}break;case 5:fn=V.stateNode,hi=!1;break t;case 3:case 4:fn=V.stateNode.containerInfo,hi=!0;break t}V=V.return}if(fn===null)throw Error(r(160));Yg(x,R,f),fn=null,hi=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Qg(n,t,a),n=n.sibling}var ki=null;function Qg(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}ri(n,t,a),oi(t),c&4&&(ls(3,t,t.return),il(3,t),ls(5,t,t.return));break;case 1:ri(n,t,a),oi(t),c&512&&(Ve||o===null||Zn(o,o.return)),c&64&&Fn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=ki,ri(n,t,a),oi(t),c&512&&(Ve||o===null||Zn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Fn)t.stateNode=Nv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[en]||o[Ct]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),jn(o,n,a),o[Ct]=t,on(o),n=o;break t;case"link":if(f=i1("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}o=c.createElement(n),jn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=i1("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}o=c.createElement(n),jn(o,n,a),c.head.appendChild(o);break;default:throw Error(r(468,n))}o[Ct]=t,on(o),n=o}t.stateNode=n}else Fn||_d(f,t.type,t.stateNode);else t.stateNode=n1(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||Ve||n.parentNode.removeChild(n)):c.count--,a===null?Fn||_d(f,t.type,t.stateNode):n1(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Eh(t,t.memoizedProps,o.memoizedProps);break;case 27:ri(n,t,a),oi(t),c&512&&(Ve||o===null||Zn(o,o.return)),o!==null&&c&4&&Eh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=oa,oa=!1,ri(n,t,a),oa=f,oi(t),c&512&&(Ve||o===null||Zn(o,o.return)),t.flags&32){n=t.stateNode;try{vr(n,""),Be=!0}catch(ot){qe(t,t.return,ot)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Eh(t,n,o!==null?o.memoizedProps:n)),c&1024&&(Uh=!0);break;case 6:if(ri(n,t,a),oi(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Be=!0}catch(ot){qe(t,t.return,ot)}}break;case 3:if(Be=!1,iu=null,f=ki,ki=pl(n.containerInfo),ri(n,t,a),ki=f,oi(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{to(n.containerInfo)}catch(ot){qe(t,t.return,ot)}Uh&&(Uh=!1,Kg(t)),Be=!1;break;case 4:c=oa,oa=Fn,o=vp(),f=ki,ki=pl(t.stateNode.containerInfo),ri(n,t,a),oi(t),ki=f,Be&&sl&&(Hc=!0),Be=o,oa=c;break;case 12:ri(n,t,a),oi(t);break;case 31:ri(n,t,a),oi(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 13:ri(n,t,a),oi(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Xc=Z()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var R=Fn,V=Ve,$=oa;Fn=R||f,oa=$||f,Ve=V||x,ri(n,t,a),Ve=V,oa=$,Fn=R,oi(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||Fn||Ve||(n=x||Ve,a=Fn,o=Ve,Fn=f||Fn,Ve=n,cs(t,2),Fn=a,Ve=o),!f&&oa||Nh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gc(t,a))));break;case 19:ri(n,t,a),oi(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gc(t,n)));break;case 30:c&512&&(Ve||o===null||Zn(o,o.return)),c=vp(),f=sl,x=(a&335544064)===a,R=t.memoizedProps,sl=x&&Ma(R.default,R.update)!=="none",ri(n,t,a),oi(t),x&&o!==null&&Be&&(t.flags|=4),sl=f,Be=c;break;case 21:break;case 7:c&512&&(Ve||o===null||Zn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ri(n,t,a),oi(t)}}function oi(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Pg(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(Sh(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(yh(c))break;c=c.return}var x=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var R=a.stateNode,V=Th(t);zc(t,V,R,x);break;case 5:var $=a.stateNode;a.flags&32&&(vr($,""),a.flags&=-33);var ot=Th(t);zc(t,ot,$,x);break;case 3:case 4:var mt=a.stateNode.containerInfo,K=Th(t);bh(t,K,mt,x);break;default:throw Error(r(161))}}catch(at){qe(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Kg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Kg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,$r=!0,n.reset(),$r=!1),t=t.sibling}}function zr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Jg(n,t),n=n.sibling;else Gg(n)}function Jg(t,n){var a=t.alternate;if(a===null)Ah(t,!1);else switch(t.tag){case 3:if(Lh=la=!1,Fg(),zr(n,t),!la&&!Hc){if(t=sa,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];Iv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}sa=null;break;case 5:zr(n,t);break;case 4:o=la,la=!1,zr(n,t),la&&(Hc=!0),la=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Ah(t,!1):zr(n,t));break;case 30:o=la,c=Fg(),la=!1,zr(n,t),la&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=Sa(f,x),x=Sa(a.memoizedProps,x);var R=Ma(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,fi=0,n=Dh(t,a,n,x,R,f,!0),fi!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(kr(t,t.memoizedProps.onUpdate),sa=c):c!==null&&(c.push.apply(c,sa),sa=c),la=(t.flags&32)!==0?!0:o;break;default:zr(n,t)}}function ca(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)qg(t,n.alternate,n),n=n.sibling}function cs(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:ls(4,a,a.return),cs(a,o);break;case 1:Zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ng(a,a.return,c),cs(a,o);break;case 27:(o&2)!==0&&Kv(a.stateNode,a.type,a.memoizedProps);case 5:Zn(a,a.return),a.tag!==5&&a.tag!==27||al(a),cs(a,o);break;case 6:al(a);break;case 26:Zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ve||c.parentNode.removeChild(c),cs(a,o);break;case 22:a.memoizedState===null&&cs(a,o);break;case 30:Zn(a,a.return),cs(a,o);break;case 7:Zn(a,a.return);default:cs(a,o)}t=t.sibling}}function qi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,x=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:qi(c,f,a),il(4,f);break;case 1:if(qi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ot){qe(o,o.return,ot)}if(o=f,c=o.updateQueue,c!==null){var V=o.stateNode;try{var $=c.shared.hiddenCallbacks;if($!==null)for(c.shared.hiddenCallbacks=null,c=0;c<$.length;c++)ym($[c],V)}catch(ot){qe(o,o.return,ot)}}R&&x&64&&Lg(f),aa(f,f.return);break;case 27:(a&2)!==0&&zg(f);case 5:f.tag!==5&&f.tag!==27||Og(f),qi(c,f,a),R&&o===null&&x&4&&Mh(f),aa(f,f.return);break;case 6:Og(f);break;case 26:V=f.stateNode,f.memoizedState!==null||V===null||Fn||_d(pl(V.ownerDocument),f.type,V),qi(c,f,a),R&&o===null&&x&4&&Mh(f),aa(f,f.return);break;case 12:qi(c,f,a);break;case 31:qi(c,f,a),R&&x&4&&Zg(c,f);break;case 13:qi(c,f,a),R&&x&4&&jg(c,f);break;case 22:f.memoizedState===null&&qi(c,f,a),aa(f,f.return);break;case 30:qi(c,f,a),aa(f,f.return);break;case 7:aa(f,f.return);default:qi(c,f,a)}n=n.sibling}}function Ph(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&qo(a))}function zh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qo(t))}function Oi(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)$g(t,n,a,o),n=n.sibling;else c&&Vg(n)}function $g(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ic(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Oi(t,n,a,o),f&2048&&il(9,n);break;case 1:Oi(t,n,a,o);break;case 3:Oi(t,n,a,o),c&&Lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&qo(f)));break;case 12:if(f&2048){Oi(t,n,a,o),f=n.stateNode;try{var x=n.memoizedProps,R=x.id,V=x.onPostCommit;typeof V=="function"&&V(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){qe(n,n.return,$)}}else Oi(t,n,a,o);break;case 31:Oi(t,n,a,o);break;case 13:Oi(t,n,a,o);break;case 23:break;case 22:x=n.stateNode,R=n.alternate,n.memoizedState!==null?(c&&R!==null&&R.memoizedState===null&&Ic(R),x._visibility&2?Oi(t,n,a,o):rl(t,n)):(c&&R!==null&&R.memoizedState!==null&&Ic(n),x._visibility&2?Oi(t,n,a,o):(x._visibility|=2,Br(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Ph(R,n);break;case 24:Oi(t,n,a,o),f&2048&&zh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ra(f.child,!0),ra(n.child,!0))),Oi(t,n,a,o);break;default:Oi(t,n,a,o)}}function Br(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,R=a,V=o,$=x.flags;switch(x.tag){case 0:case 11:case 15:Br(f,x,R,V,c),il(8,x);break;case 23:break;case 22:var ot=x.stateNode;x.memoizedState!==null?ot._visibility&2?Br(f,x,R,V,c):rl(f,x):(ot._visibility|=2,Br(f,x,R,V,c)),c&&$&2048&&Ph(x.alternate,x);break;case 24:Br(f,x,R,V,c),c&&$&2048&&zh(x.alternate,x);break;default:Br(f,x,R,V,c)}n=n.sibling}}function rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:rl(a,o),c&2048&&Ph(o.alternate,o);break;case 24:rl(a,o),c&2048&&zh(o.alternate,o);break;default:rl(a,o)}n=n.sibling}}var Ks=8192;function Js(t,n,a){if(t.subtreeFlags&Ks)for(t=t.child;t!==null;)tv(t,n,a),t=t.sibling}function tv(t,n,a){switch(t.tag){case 26:Js(t,n,a),t.flags&Ks&&(t.memoizedState!==null?Yy(a,ki,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&o1(a,t)));break;case 5:Js(t,n,a),t.flags&Ks&&(t=t.stateNode,(n&335544128)===n&&o1(a,t));break;case 3:case 4:var o=ki;ki=pl(t.stateNode.containerInfo),Js(t,n,a),ki=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Ks,Ks=16777216,Js(t,n,a),Ks=o):Js(t,n,a));break;case 30:if((t.flags&Ks)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,xi===null&&(xi=new Map),xi.set(o,c)}Js(t,n,a);break;default:Js(t,n,a)}}function ev(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ol(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,iv(o,t)}ev(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nv(t),t=t.sibling}function nv(t){switch(t.tag){case 0:case 11:case 15:ol(t),t.flags&2048&&ls(9,t,t.return);break;case 3:ol(t);break;case 12:ol(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,kc(t)):ol(t);break;default:ol(t)}}function kc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];In=o,iv(o,t)}ev(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ls(8,n,n.return),kc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kc(n));break;default:kc(n)}t=t.sibling}}function iv(t,n){for(;In!==null;){var a=In;switch(a.tag){case 0:case 11:case 15:ls(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:qo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,In=o;else t:for(a=t;In!==null;){o=In;var c=o.sibling,f=o.return;if(Wg(o),o===a){In=null;break t}if(c!==null){c.return=f,In=c;break t}In=f}}}var Gx={getCacheForType:function(t){var n=Xn(yn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Xn(yn).controller.signal}},kx=typeof WeakMap=="function"?WeakMap:Map,Ie=0,tn=null,Ae=null,De=0,ke=0,yi=null,us=!1,Fr=!1,Bh=!1,Ua=0,gn=0,fs=0,$s=0,qc=0,Si=0,Ir=0,ll=null,di=null,Fh=!1,Xc=0,av=0,Wc=1/0,Yc=null,hs=null,dn=0,Xi=null,tr=null,ua=0,Ih=0,Hh=null,sv=null,Hr=null,Vr=null,Gr=null,cl=0,Zc=null;function Mi(){return(Ie&2)!==0&&De!==0?De&-De:Dt.T!==null?Qh():nt()}function rv(){if(Si===0)if((De&536870912)===0||ye){var t=Os;Os<<=1,(Os&3932160)===0&&(Os=262144),Si=t}else Si=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Si}function kr(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=Hv(Sa(t.memoizedProps,a))),Vr===null&&(Vr=[]),Vr.push(n.bind(null,o))}}function pi(t,n,a){(t===tn&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(qr(t,0),ds(t,De,Si,!1)),Ps(t,a),((Ie&2)===0||t!==tn)&&(t===tn&&((Ie&2)===0&&($s|=a),gn===4&&ds(t,De,Si,!1)),fa(t))}function ov(t,n,a){if((Ie&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ya(t,n),c=o?Wx(t,n):Gh(t,n,!0),f=o;do{if(c===0){Fr&&!o&&ds(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!qx(a)){c=Gh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var R=t;c=ll;var V=R.current.memoizedState.isDehydrated;if(V&&(qr(R,x).flags|=256),x=Gh(R,x,!1),x!==2&&x!==6){if(Bh&&!V){R.errorRecoveryDisabledLanes|=f,$s|=f,c=4;break t}f=di,di=c,f!==null&&(di===null?di=f:di.push.apply(di,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){qr(t,0),ds(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ds(o,n,Si,!us);break t;case 2:di=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Xc+300-Z(),10<c)){if(ds(o,n,Si,!us),va(o,0,!0)!==0)break t;ua=n,o.timeoutHandle=od(lv.bind(null,o,a,di,Yc,Fh,n,Si,$s,Ir,us,f,"Throttled",-0,0),c);break t}lv(o,a,di,Yc,Fh,n,Si,$s,Ir,us,f,null,-0,0)}}break}while(!0);fa(t)}function lv(t,n,a,o,c,f,x,R,V,$,ot,mt,K,at){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Zt=(f&335544064)===f;if(mt=null,(Zt||Nt&8192||(Nt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},xi=null,tv(n,f,mt),Zt&&(Nt=mt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=vl.bind(Nt),Zt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?Xc-Z():(f&4194048)===f?av-Z():0,Nt=Zy(mt,Nt),Nt!==null)){ua=f,t.cancelPendingCommit=Nt(gv.bind(null,t,n,f,a,o,c,x,R,V,$,ot,mt,null,K,at)),ds(t,f,x,!$);return}gv(t,n,f,a,o,c,x,R,V,$,ot,mt)}function qx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!vi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(t,n,a,o){n=Uo(t,n),n&=~qc,n&=~$s,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-Jn(c),x=1<<f;o[f]=-1,c&=~x}a!==0&&Wl(t,a,n)}function jc(){return(Ie&6)===0?(ul(0),!1):!0}function Vh(){if(Ae!==null){if(ke===0)var t=Ae.return;else t=Ae,ba=Vs=null,jf(t),Dr=null,Yo=0,t=Ae;for(;t!==null;)Ug(t.alternate,t),t=t.return;Ae=null}}function qr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,py(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ua=0,Vh(),tn=t,Ae=a=Ea(t.current,null),De=n,ke=0,yi=null,us=!1,Fr=Ya(t,n),Bh=!1,Ir=Si=qc=$s=fs=gn=0,di=ll=null,Fh=!1,Ua=Uo(t,n),ic(),a}function cv(t,n){pe=null,Dt.H=Rc,n===wr||n===pc?(n=gm(),ke=3):n===zf?(n=gm(),ke=4):ke=n===uh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,yi=n,Ae===null&&(gn=1,wc(t,Di(n,t.current)))}function uv(){var t=Wn.current;return t===null?!0:(De&4194048)===De?ti===null:(De&62914560)===De||(De&536870912)!==0?t===ti:!1}function fv(){var t=Dt.H;return Dt.H=Rc,t===null?Rc:t}function hv(){var t=Dt.A;return Dt.A=Gx,t}function Qc(){gn=4,us||(De&4194048)!==De&&Wn.current!==null||(Fr=!0),(fs&134217727)===0&&($s&134217727)===0||tn===null||ds(tn,De,Si,!1)}function Gh(t,n,a){var o=Ie;Ie|=2;var c=fv(),f=hv();(tn!==t||De!==n)&&(Yc=null,qr(t,n)),n=!1;var x=gn;t:do try{if(ke!==0&&Ae!==null){var R=Ae,V=yi;switch(ke){case 8:Vh(),x=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var $=ke;if(ke=0,yi=null,Xr(t,R,V,$),a&&Fr){x=0;break t}break;default:$=ke,ke=0,yi=null,Xr(t,R,V,$)}}Xx(),x=gn;break}catch(ot){cv(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ba=Vs=null,Ie=o,Dt.H=c,Dt.A=f,Ae===null&&(tn=null,De=0,ic()),x}function Xx(){for(;Ae!==null;)dv(Ae)}function Wx(t,n){var a=Ie;Ie|=2;var o=fv(),c=hv();tn!==t||De!==n?(Yc=null,Wc=Z()+500,qr(t,n)):Fr=Ya(t,n);t:do try{if(ke!==0&&Ae!==null){n=Ae;var f=yi;e:switch(ke){case 1:ke=0,yi=null,Xr(t,n,f,1);break;case 2:case 9:if(pm(f)){ke=0,yi=null,pv(n);break}n=function(){ke!==2&&ke!==9||tn!==t||(ke=7),fa(t)},f.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:pm(f)?(ke=0,yi=null,pv(n)):(ke=0,yi=null,Xr(t,n,f,7));break;case 5:var x=null;switch(Ae.tag){case 26:x=Ae.memoizedState;case 5:case 27:var R=Ae;if(x?s1(x):R.stateNode.complete){ke=0,yi=null;var V=R.sibling;if(V!==null)Ae=V;else{var $=R.return;$!==null?(Ae=$,Kc($)):Ae=null}break e}}ke=0,yi=null,Xr(t,n,f,5);break;case 6:ke=0,yi=null,Xr(t,n,f,6);break;case 8:Vh(),gn=6;break t;default:throw Error(r(462))}}Yx();break}catch(ot){cv(t,ot)}while(!0);return ba=Vs=null,Dt.H=o,Dt.A=c,Ie=a,Ae!==null?0:(tn=null,De=0,ic(),gn)}function Yx(){for(;Ae!==null&&!de();)dv(Ae)}function dv(t){var n=wg(t.alternate,t,Ua);t.memoizedProps=t.pendingProps,n===null?Kc(t):Ae=n}function pv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Mg(a,n,n.pendingProps,n.type,void 0,De);break;case 11:n=Mg(a,n,n.pendingProps,n.type.render,n.ref,De);break;case 5:jf(n);var o=n;o===Bn&&(ye?(cc(o),o.tag===5&&o.stateNode!=null&&(nn=o.stateNode)):(cc(o),ye=!0));default:Ug(a,n),n=Ae=im(n,Ua),n=wg(a,n,Ua)}t.memoizedProps=t.pendingProps,n===null?Kc(t):Ae=n}function Xr(t,n,a,o){ba=Vs=null,jf(n),Dr=null,Yo=0;var c=n.return;try{if(Ox(t,c,n,a,De)){gn=1,wc(t,Di(a,t.current)),Ae=null;return}}catch(f){if(c!==null)throw Ae=c,f;gn=1,wc(t,Di(a,t.current)),Ae=null;return}n.flags&32768?(ye||o===1?t=!0:Fr||(De&536870912)!==0?t=!1:(us=t=!0,(o===2||o===9||o===3||o===6)&&(o=Wn.current,o!==null&&o.tag===13&&(o.flags|=16384))),mv(n,t)):Kc(n)}function Kc(t){var n=t;do{if((n.flags&32768)!==0){mv(n,us);return}t=n.return;var a=Fx(n.alternate,n,Ua);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=t}while(n!==null);gn===0&&(gn=5)}function mv(t,n){do{var a=Ix(t.alternate,t);if(a!==null){a.flags&=32767,Ae=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ae=t;return}Ae=t=a}while(t!==null);gn=6,Ae=null}function gv(t,n,a,o,c,f,x,R,V,$,ot,mt){t.cancelPendingCommit=null;do Jc();while(dn!==0);if((Ie&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===tn&&(Ae=tn=null,De=0),tr=n,Xi=t,ua=a,Hh=c,sv=o,Zx(t,n,a,x,R,V,mt)}}function Zx(t,n,a,o,c,f,x){var R=n.lanes|n.childLanes;if(Ih=R,R|=Ef,$u(t,a,R,o,c,f),Vr=null,(a&335544064)===a?(Gr=Mx(t),o=10262):(Gr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,ty(It,function(){return Wh(),null})):(t.callbackNode=null,t.callbackPriority=0),Bc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Dt.T,Dt.T=null,c=kt.p,kt.p=2,f=Ie,Ie|=4;try{Hx(t,n,a)}finally{Ie=f,kt.p=c,Dt.T=o}}dn=1,Bc?Hr=yy(x,t.containerInfo,Gr,kh,qh,Qx,Xh,Wh,jx):(kh(),qh(),Xh())}function jx(t){if(dn!==0){var n=Xi.onRecoverableError;n(t,{componentStack:null})}}function Qx(){dn===3&&(dn=0,Jg(tr,Xi),dn=4)}function kh(){if(dn===1){dn=0;var t=Xi,n=tr,a=ua,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Dt.T,Dt.T=null;var c=kt.p;kt.p=2;var f=Ie;Ie|=4;try{sl=Hc=!1,Qg(n,t,a),a=ad;var x=Yp(t.containerInfo),R=a.focusedElem,V=a.selectionRange;if(x!==R&&R&&R.ownerDocument&&Wp(R.ownerDocument.documentElement,R)){if(V!==null&&_f(R)){var $=V.start,ot=V.end;if(ot===void 0&&(ot=$),"selectionStart"in R)R.selectionStart=$,R.selectionEnd=Math.min(ot,R.value.length);else{var mt=R.ownerDocument||document,K=mt&&mt.defaultView||window;if(K.getSelection){var at=K.getSelection(),Nt=R.textContent.length,Zt=Math.min(V.start,Nt),me=V.end===void 0?Zt:Math.min(V.end,Nt);!at.extend&&Zt>me&&(x=me,me=Zt,Zt=x);var J=Xp(R,Zt),X=Xp(R,me);if(J&&X&&(at.rangeCount!==1||at.anchorNode!==J.node||at.anchorOffset!==J.offset||at.focusNode!==X.node||at.focusOffset!==X.offset)){var it=mt.createRange();it.setStart(J.node,J.offset),at.removeAllRanges(),Zt>me?(at.addRange(it),at.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),at.addRange(it))}}}}for(mt=[],at=R;at=at.parentNode;)at.nodeType===1&&mt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<mt.length;R++){var pt=mt[R];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}$r=!!id,ad=id=null}finally{Ie=f,kt.p=c,Dt.T=o}}t.current=n,dn=2}}function qh(){if(dn===2){dn=0;var t=Xi,n=tr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Dt.T,Dt.T=null;var o=kt.p;kt.p=2;var c=Ie;Ie|=4;try{qg(t,n.alternate,n)}finally{Ie=c,kt.p=o,Dt.T=a}}dn=3}}function Xh(){if(dn===4||dn===3){dn=0;var t=Hr;Hr=null,We();var n=Xi,a=tr,o=ua,c=sv,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?dn=5:(dn=0,tr=Xi=null,vv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(hs=null),ut(o),a=a.stateNode,rn&&typeof rn.onCommitFiberRoot=="function")try{rn.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Dt.T,f=kt.p,kt.p=2,Dt.T=null;try{for(var x=n.onRecoverableError,R=0;R<c.length;R++){var V=c[R];x(V.value,{componentStack:V.stack})}}finally{Dt.T=a,kt.p=f}}if(c=Vr,x=Gr,Gr=null,c!==null&&(Vr=null,x===null&&(x=[]),t!==null))for(V=0;V<c.length;V++)a=(0,c[V])(x),a!==void 0&&t.finished.finally(a);(ua&3)!==0&&Jc(),fa(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Zc?cl++:(cl=0,Zc=n):(cl=0,Zc=null),ul(0)}}function vv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,qo(n)))}function Jc(){return Hr!==null&&(Hr.skipTransition(),Hr=null),kh(),qh(),Xh(),Wh()}function Wh(){if(dn!==5)return!1;var t=Xi,n=Ih;Ih=0;var a=ut(ua),o=Dt.T,c=kt.p;try{kt.p=32>a?32:a,Dt.T=null,a=Hh,Hh=null;var f=Xi,x=ua;if(dn=0,tr=Xi=null,ua=0,(Ie&6)!==0)throw Error(r(331));var R=Ie;if(Ie|=4,nv(f.current),$g(f,f.current,x,a),Ie=R,ul(0,!1),rn&&typeof rn.onPostCommitFiberRoot=="function")try{rn.onPostCommitFiberRoot(Ne,f)}catch{}return!0}finally{kt.p=c,Dt.T=o,vv(t,n)}}function _v(t,n,a){n=Di(a,n),n=ch(t.stateNode,n,2),t=as(t,n,2),t!==null&&(Ps(t,2),fa(t))}function qe(t,n,a){if(t.tag===3)_v(t,t,a);else for(;n!==null;){if(n.tag===3){_v(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(hs===null||!hs.has(o))){t=Di(a,t),a=pg(2),o=as(n,a,2),o!==null&&(mg(a,o,n,t),Ps(o,2),fa(o));break}}n=n.return}}function Yh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new kx;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Bh=!0,c.add(a),t=Kx.bind(null,t,n,a),n.then(t,t))}function Kx(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(De&a)===a&&((gn===4||gn===3&&(De&62914560)===De&&300>Z()-Xc)&&(Ie&2)===0?qr(t,0):qc|=a,Ir===De&&(Ir=0)),fa(t)}function xv(t,n){n===0&&(n=Xl()),t=Fs(t,n),t!==null&&(Ps(t,n),fa(t))}function Jx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),xv(t,a)}function $x(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),xv(t,a)}function ty(t,n){return Xt(t,n)}var Wr=null,Yr=null,Zh=!1,$c=!1,jh=!1,ps=0;function fa(t){t!==Yr&&t.next===null&&(Yr===null?Wr=Yr=t:Yr=Yr.next=t),$c=!0,Zh||(Zh=!0,ny())}function ul(t,n){if(!jh&&$c){jh=!0;do for(var a=!1,o=Wr;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var x=o.suspendedLanes,R=o.pingedLanes;f=(1<<31-Jn(42|t)+1)-1,f&=c&~(x&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Ev(o,f))}else f=De,f=va(o,o===tn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Ya(o,f)||(a=!0,Ev(o,f));o=o.next}while(a);jh=!1}}function ey(){yv()}function yv(){$c=Zh=!1;var t=0;ps!==0&&dy()&&(t=ps);for(var n=Z(),a=null,o=Wr;o!==null;){var c=o.next,f=Sv(o,n);f===0?(o.next=null,a===null?Wr=c:a.next=c,c===null&&(Yr=a)):(a=o,(t!==0||(f&3)!==0)&&($c=!0)),o=c}dn!==0&&dn!==5||ul(t),ps!==0&&(ps=0)}function Sv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Jn(f),R=1<<x,V=c[x];V===-1?((R&a)===0||(R&o)!==0)&&(c[x]=Ju(R,n)):V<=n&&(t.expiredLanes|=R),f&=~R}if(n=tn,a=De,a=va(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Se(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ya(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Se(o),ut(a)){case 2:case 8:a=Mt;break;case 32:a=It;break;case 268435456:a=fe;break;default:a=It}return o=Mv.bind(null,t),a=Xt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Se(o),t.callbackPriority=2,t.callbackNode=null,2}function Mv(t,n){if(dn!==0&&dn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Jc()&&t.callbackNode!==a)return null;var o=De;return o=va(t,t===tn?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(ov(t,o,n),Sv(t,Z()),t.callbackNode!=null&&t.callbackNode===a?Mv.bind(null,t):null)}function Ev(t,n){if(Jc())return null;ov(t,n,!0)}function ny(){my(function(){(Ie&6)!==0?Xt(ht,ey):yv()})}function Qh(){if(ps===0){var t=qs;t===0&&(t=Ns,Ns<<=1,(Ns&261888)===0&&(Ns=256)),ps=t}return ps}function Tv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:jl(t)}function iy(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=Tv((c[Pt]||null).action),x=o.submitter;x&&(n=(n=x[Pt]||null)?Tv(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var R=new $l("action","action",null,o,c);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(ps!==0){var V=new FormData(c,x);ah(a,{pending:!0,data:V,method:c.method,action:f},null,V)}}else typeof f=="function"&&(R.preventDefault(),V=new FormData(c,x),ah(a,{pending:!0,data:V,method:c.method,action:f},f,V))},currentTarget:c}]})}}for(var Kh=0;Kh<Mf.length;Kh++){var Jh=Mf[Kh],ay=Jh.toLowerCase(),sy=Jh[0].toUpperCase()+Jh.slice(1);Vi(ay,"on"+sy)}Vi(Qp,"onAnimationEnd"),Vi(Kp,"onAnimationIteration"),Vi(Jp,"onAnimationStart"),Vi("dblclick","onDoubleClick"),Vi("focusin","onFocus"),Vi("focusout","onBlur"),Vi(px,"onTransitionRun"),Vi(mx,"onTransitionStart"),Vi(gx,"onTransitionCancel"),Vi($p,"onTransitionEnd"),Cn("onMouseEnter",["mouseout","mouseover"]),Cn("onMouseLeave",["mouseout","mouseover"]),Cn("onPointerEnter",["pointerout","pointerover"]),Cn("onPointerLeave",["pointerout","pointerover"]),xn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xn("onBeforeInput",["compositionend","keypress","textInput","paste"]),xn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ry=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function bv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var R=o[x],V=R.instance,$=R.currentTarget;if(R=R.listener,V!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ot){nc(ot)}c.currentTarget=null,f=V}else for(x=0;x<o.length;x++){if(R=o[x],V=R.instance,$=R.currentTarget,R=R.listener,V!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ot){nc(ot)}c.currentTarget=null,f=V}}}}function Ce(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var o=t+"__bubble";a.has(o)||(Av(n,t,2,!1),a.add(o))}function $h(t,n,a){var o=0;n&&(o|=4),Av(a,t,o,n)}var tu="_reactListening"+Math.random().toString(36).slice(2);function td(t){if(!t[tu]){t[tu]=!0,Za.forEach(function(a){a!=="selectionchange"&&(ry.has(a)||$h(a,!1,t),$h(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[tu]||(n[tu]=!0,$h("selectionchange",!1,n))}}function Av(t,n,a,o){switch(m1(n)){case 2:var c=Jy;break;case 8:c=$y;break;default:c=yd}a=c.bind(null,n,a,t),c=void 0,!lf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function ed(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var R=o.stateNode.containerInfo;if(R===c)break;if(x===4)for(x=o.return;x!==null;){var V=x.tag;if((V===3||V===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;R!==null;){if(x=Kt(R),x===null)return;if(V=x.tag,V===5||V===6||V===26||V===27){o=f=x;continue t}R=R.parentNode}}o=o.return}Ap(function(){var $=f,ot=rf(a),mt=[];t:{var K=tm.get(t);if(K!==void 0){var at=$l,Nt=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":at=q2;break;case"focusin":Nt="focus",at=hf;break;case"focusout":Nt="blur",at=hf;break;case"beforeblur":case"afterblur":at=hf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=L2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=j2;break;case Qp:case Kp:case Jp:at=P2;break;case $p:at=K2;break;case"scroll":case"scrollend":at=D2;break;case"wheel":at=$2;break;case"copy":case"cut":case"paste":at=B2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Up;break;case"submit":at=Y2;break;case"toggle":case"beforetoggle":at=ex}var Zt=(n&4)!==0,me=!Zt&&(t==="scroll"||t==="scrollend"),J=Zt?K!==null?K+"Capture":null:K;Zt=[];for(var X=$,it;X!==null;){var pt=X;if(it=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||it===null||J===null||(pt=No(X,J),pt!=null&&Zt.push(hl(X,pt,it))),me)break;X=X.return}0<Zt.length&&(K=new at(K,Nt,null,a,ot),mt.push({event:K,listeners:Zt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",at&&a!==sf&&(Nt=a.relatedTarget||a.fromElement)&&(Kt(Nt)||Nt[ee]))break t;(K||at)&&(Nt=ot.window===ot?ot:(at=ot.ownerDocument)?at.defaultView||at.parentWindow:window,K?(at=a.relatedTarget||a.toElement,K=$,at=at?Kt(at):null,at!==null&&(me=u(at),Zt=at.tag,at!==me||Zt!==5&&Zt!==27&&Zt!==6)&&(at=null)):(K=null,at=$),K!==at&&(Zt=wp,pt="onMouseLeave",J="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Up,pt="onPointerLeave",J="onPointerEnter",X="pointer"),me=K==null?Nt:we(K),it=at==null?Nt:we(at),Nt=new Zt(pt,X+"leave",K,a,ot),Nt.target=me,Nt.relatedTarget=it,pt=null,Kt(ot)===$&&(Zt=new Zt(J,X+"enter",at,a,ot),Zt.target=it,Zt.relatedTarget=me,pt=Zt),me=pt,Zt=K&&at?H(K,at,oy):null,K!==null&&Cv(mt,Nt,K,Zt,!1),at!==null&&me!==null&&Cv(mt,me,at,Zt,!0)))}t:{if(K=$?we($):window,at=K.nodeName&&K.nodeName.toLowerCase(),at==="select"||at==="input"&&K.type==="file")var qt=Ip;else if(Bp(K))if(Hp)qt=fx;else{qt=cx;var Ue=lx}else at=K.nodeName,!at||at.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&af($.elementType)&&(qt=Ip):qt=ux;if(qt&&(qt=qt(t,$))){Fp(mt,qt,a,ot);break t}Ue&&Ue(t,K,$)}switch(Ue=$?we($):window,t){case"focusin":(Bp(Ue)||Ue.contentEditable==="true")&&(Sr=Ue,xf=$,Vo=null);break;case"focusout":Vo=xf=Sr=null;break;case"mousedown":yf=!0;break;case"contextmenu":case"mouseup":case"dragend":yf=!1,Zp(mt,a,ot);break;case"selectionchange":if(dx)break;case"keydown":case"keyup":Zp(mt,a,ot)}var Jt;if(pf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else yr?Pp(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Lp&&a.locale!=="ko"&&(yr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&yr&&(Jt=Cp()):(ja=ot,cf="value"in ja?ja.value:ja.textContent,yr=!0)),Ue=eu($,ie),0<Ue.length&&(ie=new Dp(ie,t,null,a,ot),mt.push({event:ie,listeners:Ue}),Jt?ie.data=Jt:(Jt=zp(a),Jt!==null&&(ie.data=Jt)))),(Jt=ix?ax(t,a):sx(t,a))&&(ie=eu($,"onBeforeInput"),0<ie.length&&(Ue=new Dp("onBeforeInput","beforeinput",null,a,ot),mt.push({event:Ue,listeners:ie}),Ue.data=Jt)),iy(mt,t,$,a,ot)}bv(mt,n)})}function hl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function eu(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=No(t,a),c!=null&&o.unshift(hl(t,c,f)),c=No(t,n),c!=null&&o.push(hl(t,c,f))),t.tag===3)return o;t=t.return}return[]}function oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Cv(t,n,a,o,c){for(var f=n._reactName,x=[];a!==null&&a!==o;){var R=a,V=R.alternate,$=R.stateNode;if(R=R.tag,V!==null&&V===o)break;R!==5&&R!==26&&R!==27||$===null||(V=$,c?($=No(a,f),$!=null&&x.unshift(hl(a,$,V))):c||($=No(a,f),$!=null&&x.push(hl(a,$,V)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var ly=/\r\n?/g,cy=/\u0000|\uFFFD/g;function Rv(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(cy,"")}function wv(t,n){return n=Rv(n),Rv(t)===n}function Xe(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||vr(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&vr(t,""+o);else return;break;case"className":Zl(t,"class",o);break;case"tabIndex":Zl(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Zl(t,a,o);break;case"style":Tp(t,o,f);return;case"data":if(n!=="object"){Zl(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=jl(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",c.name,c,null),Xe(t,n,"formEncType",c.formEncType,c,null),Xe(t,n,"formMethod",c.formMethod,c,null),Xe(t,n,"formTarget",c.formTarget,c,null)):(Xe(t,n,"encType",c.encType,c,null),Xe(t,n,"method",c.method,c,null),Xe(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=jl(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=ea);return;case"onScroll":o!=null&&Ce("scroll",t);return;case"onScrollEnd":o!=null&&Ce("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=jl(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Ce("beforetoggle",t),Ce("toggle",t),Yl(t,"popover",o);break;case"xlinkActuate":xa(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":xa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":xa(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":xa(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":xa(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":xa(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":xa(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":xa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":xa(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Yl(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=R2.get(a)||a,Yl(t,a,o);else return}Be=!0}function nd(t,n,a,o,c,f){switch(a){case"style":Tp(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")vr(t,o);else if(typeof o=="number"||typeof o=="bigint")vr(t,""+o);else return;break;case"onScroll":o!=null&&Ce("scroll",t);return;case"onScrollEnd":o!=null&&Ce("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$e.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Pt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break t}Be=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Yl(t,a,o)}return}Be=!0}function jn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",t),Ce("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,f,x,a,null)}}c&&Xe(t,n,"srcSet",a.srcSet,a,null),o&&Xe(t,n,"src",a.src,a,null);return;case"input":Ce("invalid",t);var R=f=x=c=null,V=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var ot=a[o];if(ot!=null)switch(o){case"name":c=ot;break;case"type":x=ot;break;case"checked":V=ot;break;case"defaultChecked":$=ot;break;case"value":f=ot;break;case"defaultValue":R=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:Xe(t,n,o,ot,a,null)}}yp(t,f,R,V,$,x,c,!1);return;case"select":Ce("invalid",t),o=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":f=R;break;case"defaultValue":x=R;break;case"multiple":o=R;default:Xe(t,n,c,R,a,null)}n=f,a=x,t.multiple=!!o,n!=null?gr(t,!!o,n,!1):a!=null&&gr(t,!!o,a,!0);return;case"textarea":Ce("invalid",t),f=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(R=a[x],R!=null))switch(x){case"value":o=R;break;case"defaultValue":c=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:Xe(t,n,x,R,a,null)}Mp(t,o,c,f);return;case"option":for(V in a)if(a.hasOwnProperty(V)&&(o=a[V],o!=null))switch(V){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Xe(t,n,V,o,a,null)}return;case"dialog":Ce("beforetoggle",t),Ce("toggle",t),Ce("cancel",t),Ce("close",t);break;case"iframe":case"object":Ce("load",t);break;case"video":case"audio":for(o=0;o<fl.length;o++)Ce(fl[o],t);break;case"image":Ce("error",t),Ce("load",t);break;case"details":Ce("toggle",t);break;case"embed":case"source":case"link":Ce("error",t),Ce("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,$,o,a,null)}return;default:if(af(n)){for(ot in a)a.hasOwnProperty(ot)&&(o=a[ot],o!==void 0&&nd(t,n,ot,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&Xe(t,n,R,o,a,null))}var uy={};function fy(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,R=null,V=null,$=null,ot=null;for(at in a){var mt=a[at];if(a.hasOwnProperty(at)&&mt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":V=mt;default:o.hasOwnProperty(at)||Xe(t,n,at,null,o,mt)}}for(var K in o){var at=o[K];if(mt=a[K],o.hasOwnProperty(K)&&(at!=null||mt!=null))switch(K){case"type":at!==mt&&(Be=!0),f=at;break;case"name":at!==mt&&(Be=!0),c=at;break;case"checked":at!==mt&&(Be=!0),$=at;break;case"defaultChecked":at!==mt&&(Be=!0),ot=at;break;case"value":at!==mt&&(Be=!0),x=at;break;case"defaultValue":at!==mt&&(Be=!0),R=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:at!==mt&&Xe(t,n,K,at,o,mt)}}ef(t,x,R,V,$,ot,f,c);return;case"select":at=x=R=K=null;for(f in a)if(V=a[f],a.hasOwnProperty(f)&&V!=null)switch(f){case"value":break;case"multiple":at=V;default:o.hasOwnProperty(f)||Xe(t,n,f,null,o,V)}for(c in o)if(f=o[c],V=a[c],o.hasOwnProperty(c)&&(f!=null||V!=null))switch(c){case"value":f!==V&&(Be=!0),K=f;break;case"defaultValue":f!==V&&(Be=!0),R=f;break;case"multiple":f!==V&&(Be=!0),x=f;default:f!==V&&Xe(t,n,c,f,o,V)}n=R,a=x,o=at,K!=null?gr(t,!!a,K,!1):!!o!=!!a&&(n!=null?gr(t,!!a,n,!0):gr(t,!!a,a?[]:"",!1));return;case"textarea":at=K=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Xe(t,n,R,null,o,c)}for(x in o)if(c=o[x],f=a[x],o.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Be=!0),K=c;break;case"defaultValue":c!==f&&(Be=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Xe(t,n,x,c,o,f)}Sp(t,K,at);return;case"option":for(var Nt in a)if(K=a[Nt],a.hasOwnProperty(Nt)&&K!=null&&!o.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:Xe(t,n,Nt,null,o,K)}for(V in o)if(K=o[V],at=a[V],o.hasOwnProperty(V)&&K!==at&&(K!=null||at!=null))switch(V){case"selected":K!==at&&(Be=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Xe(t,n,V,K,o,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)K=a[Zt],a.hasOwnProperty(Zt)&&K!=null&&!o.hasOwnProperty(Zt)&&Xe(t,n,Zt,null,o,K);for($ in o)if(K=o[$],at=a[$],o.hasOwnProperty($)&&K!==at&&(K!=null||at!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:Xe(t,n,$,K,o,at)}return;default:if(af(n)){for(var me in a)K=a[me],a.hasOwnProperty(me)&&K!==void 0&&!o.hasOwnProperty(me)&&nd(t,n,me,void 0,o,K);for(ot in o)K=o[ot],at=a[ot],!o.hasOwnProperty(ot)||K===at||K===void 0&&at===void 0||nd(t,n,ot,K,o,at);return}}for(var J in a)K=a[J],a.hasOwnProperty(J)&&K!=null&&!o.hasOwnProperty(J)&&Xe(t,n,J,null,o,K);for(mt in o)K=o[mt],at=a[mt],!o.hasOwnProperty(mt)||K===at||K==null&&at==null||Xe(t,n,mt,K,o,at)}function Dv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,x=c.initiatorType,R=c.duration;if(f&&R&&Dv(x)){for(x=0,R=c.responseEnd,o+=1;o<a.length;o++){var V=a[o],$=V.startTime;if($>R)break;var ot=V.transferSize,mt=V.initiatorType;ot&&Dv(mt)&&(V=V.responseEnd,x+=ot*(V<R?1:(R-$)/(V-$)))}if(--o,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var id=null,ad=null;function dl(t){return t.nodeType===9?t:t.ownerDocument}function Uv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Nv(t,n,a,o){return a=dl(a).createElement(t),a[Ct]=o,a[Pt]=n,jn(a,t,n),on(a),a}function sd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var rd=null;function dy(){var t=window.event;return t&&t.type==="popstate"?t===rd?!1:(rd=t,!0):(rd=null,!1)}var od=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,Ov=typeof Promise=="function"?Promise:void 0,Pv=typeof requestAnimationFrame=="function"?requestAnimationFrame:od,my=typeof queueMicrotask=="function"?queueMicrotask:typeof Ov<"u"?function(t){return Ov.resolve(null).then(t).catch(gy)}:od;function gy(t){setTimeout(function(){throw t})}function ms(t){return t==="head"}function zv(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),to(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,md(a);for(var f=a.firstChild;f;){var x=f.nextSibling,R=f.nodeName;f[en]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&md(t.ownerDocument.body);a=c}while(a);to(n)}function Bv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Fv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Iv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function vy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ld(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return vy(n,a,t)}function _y(t){return t.documentElement.clientHeight}function xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function yy(t,n,a,o,c,f,x,R,V){var $=n.nodeType===9?n:n.ownerDocument;try{var ot=$.startViewTransition({update:function(){var K=$.defaultView,at=K.navigation&&K.navigation.transition,Nt=$.fonts.status;o();var Zt=[];if(Nt==="loaded"&&(_y($),$.fonts.status==="loading"&&Zt.push($.fonts.ready)),Nt=Zt.length,t!==null)for(var me=t.suspenseyImages,J=0,X=0;X<me.length;X++){var it=me[X];if(!it.complete){var pt=it.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<K.innerHeight&&pt.left<K.innerWidth){if(J+=r1(it),J>au){Zt.length=Nt;break}it=new Promise(xy.bind(it)),Zt.push(it)}}}if(0<Zt.length)return K=Promise.race([Promise.all(Zt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,K]):K).then(f,f);if(c(),at)return at.finished.then(f,f);f()},types:a});$.__reactViewTransition=ot;var mt=[];return ot.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),at=0;at<K.length;at++){var Nt=K[at],Zt=Nt.effect,me=Zt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){mt.push(Nt),Nt=Zt.getKeyframes();for(var J=me=void 0,X=!0,it=0;it<Nt.length;it++){var pt=Nt[it],qt=pt.width;if(me===void 0)me=qt;else if(me!==qt){X=!1;break}if(qt=pt.height,J===void 0)J=qt;else if(J!==qt){X=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}X&&me!==void 0&&J!==void 0&&(Zt.setKeyframes(Nt),X=getComputedStyle(Zt.target,Zt.pseudoElement),X.width!==me||X.height!==J)&&(X=Nt[0],X.width=me,X.height=J,X=Nt[Nt.length-1],X.width=me,X.height=J,Zt.setKeyframes(Nt))}}x()},function(K){$.__reactViewTransition===ot&&($.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&V(K)}finally{o(),c(),x()}}),ot.finished.finally(function(){for(var K=0;K<mt.length;K++)mt[K].cancel();$.__reactViewTransition===ot&&($.__reactViewTransition=null),R()}),ot}catch{return o(),c(),x(),null}}function er(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}er.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},er.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},er.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Hv(t){return{name:t,group:new er("group",t),imagePair:new er("image-pair",t),old:new er("old",t),new:new er("new",t)}}function Ei(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ei.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Gv(f,t,n,a)===-1){var x=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(V){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,V):n.handleEvent(V)}),o!==null&&(c=x.removeEventListener.bind(x,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:c}),p(this._fragmentFiber.child,!1,Sy,t,R,o)}this._eventListeners=f}};function Sy(t,n,a,o){return M(t).addEventListener(n,a,o),!1}Ei.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Gv(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=Zr(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,My,t,a,c),o.splice(n,1),f!==null&&f()}};function My(t,n,a,o){return M(t).removeEventListener(n,a,o),!1}function Zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Vv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Gv(t,n,a,o){if(t.length===0)return-1;o=Vv(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Vv(f.optionsOrUseCapture)===o)return c}return-1}Ei.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Ei.prototype.focus=function(t){p(this._fragmentFiber.child,!0,kv,t,void 0,void 0)};function kv(t,n){return t.tag===6?!1:(t=M(t),Oy(t,n))}Ei.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,cd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!kv(n[a],t);a--);};function cd(t,n){return n.push(t),!1}Ei.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=dl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Ey,t,void 0,void 0))};function Ey(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ei.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ty,t,void 0,void 0)};function Ty(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}Ei.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,by,t,void 0,void 0);for(var a=n=0;a<Wi.length;a++){var o=Wi[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Wi[n++]=o}Wi.length=n}};function by(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Wi=[],ud=!1;function Ay(t,n,a){Wi.push({fragmentInstance:t,observer:n,instance:a}),ud||(ud=!0,Py(function(){ud=!1;var o=Wi;Wi=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Ei.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Cy,t,void 0,void 0),t};function Cy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}Ei.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},Ei.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,cd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),R=c.compareDocumentPosition(t),V=x&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||V||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ry(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ry(t,n,a,o,c){var f=Kt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=H(a,f,F),n===null?n=!1:(p(n,!0,D,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=H(o,f,F),n===null?n=!1:(p(n,!0,C,f,o),f=S,w=S=null,n=f!==null)),n):!1}function qv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ei.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,cd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=M(o),qv(t,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=M(c),qv(c,a)):M(c).scrollIntoView(t),o+=a?-1:1}};function wy(t,n){return t=M(t),Xv(t,n),!1}function Xv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Wv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,Zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,R=0;R<Wi.length;R++){var V=Wi[R];(V.fragmentInstance!==n||V.observer!==f||V.instance!==t)&&(Wi[x++]=V)}Wi.length=x,f.observe(t)}),Xv(t,n))}function Dy(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,Zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Ay(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function fd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fd(a),be(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Uy(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[en])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Pi(t.nextSibling),t===null)break}return null}function Ly(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Pi(t.nextSibling),t===null))return null;return t}function Yv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Pi(t.nextSibling),t===null))return null;return t}function hd(t){return t.data==="$?"||t.data==="$~"}function dd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ny(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Pi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var pd=null;function Zv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Pi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function jv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Oy(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function Py(t){Pv(function(){Pv(function(n){return t(n)})})}function Qv(t,n,a){switch(n=dl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Kv(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&Xe(t,n,o,null,uy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ea&&(t.onclick=null),be(t)}function md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);be(t)}var zi=new Map,Jv=new Set;function pl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var La=kt.d;kt.d={f:zy,r:By,D:Fy,C:Iy,L:Hy,m:Vy,X:ky,S:Gy,M:qy};function zy(){var t=La.f(),n=jc();return t||n}function By(t){var n=un(t);n!==null&&n.tag===5&&n.type==="form"?tg(n):La.r(t)}var jr=typeof document>"u"?null:document;function $v(t,n,a){var o=jr;if(o&&typeof n=="string"&&n){var c=Ri(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Jv.has(c)||(Jv.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),jn(n,"link",t),on(n),o.head.appendChild(n)))}}function Fy(t){La.D(t),$v("dns-prefetch",t,null)}function Iy(t,n){La.C(t,n),$v("preconnect",t,n)}function Hy(t,n,a){La.L(t,n,a);var o=jr;if(o&&t&&n){var c='link[rel="preload"][as="'+Ri(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ri(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ri(a.imageSizes)+'"]')):c+='[href="'+Ri(t)+'"]';var f=c;switch(n){case"style":f=Qr(t);break;case"script":f=Kr(t)}if(!(zi.has(f)||(t=U({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),zi.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(ml(f))||n==="script"&&o.querySelector(gl(f))))){var x=o.createElement("link");jn(x,"link",t),n==="style"&&(x[Je]=!0,x.onload=x.onerror=function(){$n(x)}),on(x),o.head.appendChild(x)}}}function Vy(t,n){La.m(t,n);var a=jr;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ri(o)+'"][href="'+Ri(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Kr(t)}if(!zi.has(f)&&(t=U({rel:"modulepreload",href:t},n),zi.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}o=a.createElement("link"),jn(o,"link",t),on(o),a.head.appendChild(o)}}}function Gy(t,n,a){La.S(t,n,a);var o=jr;if(o&&t){var c=zn(o).hoistableStyles,f=Qr(t);n=n||"default";var x=c.get(f);if(!x){var R={loading:0,preload:null};if(x=o.querySelector(ml(f)))R.loading=5;else{t=U({rel:"stylesheet",href:t,"data-precedence":n},a),(a=zi.get(f))&&gd(t,a);var V=x=o.createElement("link");on(V),jn(V,"link",t),V._p=new Promise(function($,ot){V.onload=$,V.onerror=ot}),V.addEventListener("load",function(){R.loading|=1}),V.addEventListener("error",function(){R.loading|=2}),R.loading|=4,nu(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:R},c.set(f,x)}}}function ky(t,n){La.X(t,n);var a=jr;if(a&&t){var o=zn(a).hoistableScripts,c=Kr(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=U({src:t,async:!0},n),(n=zi.get(c))&&vd(t,n),f=a.createElement("script"),on(f),jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function qy(t,n){La.M(t,n);var a=jr;if(a&&t){var o=zn(a).hoistableScripts,c=Kr(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=U({src:t,async:!0,type:"module"},n),(n=zi.get(c))&&vd(t,n),f=a.createElement("script"),on(f),jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function t1(t,n,a,o){var c=(c=I.current)?pl(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Qr(a.href),n=zn(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Qr(a.href);var f=zn(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(ml(t)))?f._p||(x.instance=f,x.state.loading=5):(f=zi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zi.set(t,f)),Xy(c,t,f,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Kr(a),n=zn(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Qr(t){return'href="'+Ri(t)+'"'}function ml(t){return'link[rel="stylesheet"]['+t+"]"}function e1(t){return U({},t,{"data-precedence":t.precedence,precedence:null})}function Xy(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Je]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Je]=!0,n.onload=n.onerror=$n.bind(null,n),jn(n,"link",a),on(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Kr(t){return'[src="'+Ri(t)+'"]'}function gl(t){return"script[async]"+t}function n1(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ri(a.href)+'"]');if(o)return n.instance=o,on(o),o;var c=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),on(o),jn(o,"style",c),nu(o,a.precedence,t),n.instance=o;case"stylesheet":c=Qr(a.href);var f=t.querySelector(ml(c));if(f)return n.state.loading|=4,n.instance=f,on(f),f;o=e1(a),(c=zi.get(c))&&gd(o,c),f=(t.ownerDocument||t).createElement("link"),on(f);var x=f;return x._p=new Promise(function(R,V){x.onload=R,x.onerror=V}),jn(f,"link",o),n.state.loading|=4,nu(f,a.precedence,t),n.instance=f;case"script":return f=Kr(a.src),(c=t.querySelector(gl(f)))?(n.instance=c,on(c),c):(o=a,(c=zi.get(f))&&(o=U({},a),vd(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),on(c),jn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,nu(o,a.precedence,t));return n.instance}function nu(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,x=0;x<o.length;x++){var R=o[x];if(R.dataset.precedence===n)f=R;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function gd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var iu=null;function i1(t,n,a){if(iu===null){var o=new Map,c=iu=new Map;c.set(a,o)}else c=iu,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[en]||f[Ct]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var R=o.get(x);R?R.push(f):o.set(x,[f])}}return o}function _d(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Wy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function a1(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function s1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function r1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function o1(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=r1(n),t.suspenseyImages.push(n)),t=jy.bind(t),n.decode().then(t,t))}function Yy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Qr(o.href),f=n.querySelector(ml(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,on(f);return}f=n.ownerDocument||n,o=e1(o),(c=zi.get(c))&&gd(o,c),f=f.createElement("link"),on(f);var x=f;x._p=new Promise(function(R,V){x.onload=R,x.onerror=V}),jn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var au=0;function Zy(t,n){return t.stylesheets&&t.count===0&&ru(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&au===0&&(au=62500*hy());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ru(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>au?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function l1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ru(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,l1(this)}function jy(){this.imgCount--,l1(this)}var su=null;function ru(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,su=new Map,n.forEach(Qy,t),su=null,vl.call(t))}function Qy(t,n){if(!(n.state.loading&4)){var a=su.get(t);if(a)var o=a.get(null);else{a=new Map,su.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,c),a.set(x,c),this.count++,o=vl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Jr={$$typeof:Q,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function Ky(t,n,a,o,c,f,x,R,V){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.transitionTypes=null,this.incompleteTransitions=new Map}function c1(t,n,a,o,c,f,x,R,V,$,ot,mt){return t=new Ky(t,n,a,x,V,$,ot,mt,R),n=1,f===!0&&(n|=24),f=ui(3,null,null,n),t.current=f,f.stateNode=t,n=Nf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Bf(f),t}function u1(t){return t?(t=Tr,t):Tr}function f1(t,n,a,o,c,f){c=u1(c),o.context===null?o.context=c:o.pendingContext=c,o=is(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=as(t,o,n),a!==null&&(pi(a,t,n),Zo(a,t,n))}function h1(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function xd(t,n){h1(t,n),(t=t.alternate)&&h1(t,n)}function d1(t){if(t.tag===13||t.tag===31){var n=Fs(t,67108864);n!==null&&pi(n,t,67108864),xd(t,67108864)}}function p1(t){if(t.tag===13||t.tag===31){var n=Mi();n=ct(n);var a=Fs(t,n);a!==null&&pi(a,t,n),xd(t,n)}}var $r=!0;function Jy(t,n,a,o){var c=Dt.T;Dt.T=null;var f=kt.p;try{kt.p=2,yd(t,n,a,o)}finally{kt.p=f,Dt.T=c}}function $y(t,n,a,o){var c=Dt.T;Dt.T=null;var f=kt.p;try{kt.p=8,yd(t,n,a,o)}finally{kt.p=f,Dt.T=c}}function yd(t,n,a,o){if($r){var c=Sd(o);if(c===null)ed(t,n,o,ou,a),g1(t,o);else if(eS(c,t,n,a,o))o.stopPropagation();else if(g1(t,o),n&4&&-1<tS.indexOf(t)){for(;c!==null;){var f=un(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=ta(f.pendingLanes);if(x!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;x;){var V=1<<31-Jn(x);R.entanglements[1]|=V,x&=~V}fa(f),(Ie&6)===0&&(Wc=Z()+500,ul(0))}}break;case 31:case 13:R=Fs(f,2),R!==null&&pi(R,f,2),jc(),xd(f,2)}if(f=Sd(o),f===null&&ed(t,n,o,ou,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else ed(t,n,o,null,a)}}function Sd(t){return t=rf(t),Md(t)}var ou=null;function Md(t){if(ou=null,t=Kt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ou=t,null}function m1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vt()){case ht:return 2;case Mt:return 8;case It:case Gt:return 32;case fe:return 268435456;default:return 32}default:return 32}}var Ed=!1,gs=null,vs=null,_s=null,_l=new Map,xl=new Map,xs=[],tS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function g1(t,n){switch(t){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":vs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function yl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=un(n),n!==null&&d1(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function eS(t,n,a,o,c){switch(n){case"focusin":return gs=yl(gs,t,n,a,o,c),!0;case"dragenter":return vs=yl(vs,t,n,a,o,c),!0;case"mouseover":return _s=yl(_s,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return _l.set(f,yl(_l.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,xl.set(f,yl(xl.get(f)||null,t,n,a,o,c)),!0}return!1}function v1(t){var n=Kt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,bt(t.priority,function(){p1(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,bt(t.priority,function(){p1(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Sd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);sf=o,a.target.dispatchEvent(o),sf=null}else return n=un(a),n!==null&&d1(n),t.blockedOn=a,!1;n.shift()}return!0}function _1(t,n,a){lu(t)&&a.delete(n)}function nS(){Ed=!1,gs!==null&&lu(gs)&&(gs=null),vs!==null&&lu(vs)&&(vs=null),_s!==null&&lu(_s)&&(_s=null),_l.forEach(_1),xl.forEach(_1)}function cu(t,n){t.blockedOn===n&&(t.blockedOn=null,Ed||(Ed=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,nS)))}var uu=null;function x1(t){uu!==t&&(uu=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){uu===t&&(uu=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(Md(o||a)===null)continue;break}var f=un(a);f!==null&&(t.splice(n,3),n-=3,ah(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function to(t){function n(V){return cu(V,t)}gs!==null&&cu(gs,t),vs!==null&&cu(vs,t),_s!==null&&cu(_s,t),_l.forEach(n),xl.forEach(n);for(var a=0;a<xs.length;a++){var o=xs[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<xs.length&&(a=xs[0],a.blockedOn===null);)v1(a),a.blockedOn===null&&xs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],x=c[Pt]||null;if(typeof f=="function")x||x1(a);else if(x){var R=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Pt]||null)R=x.formAction;else if(Md(c)!==null)continue}else R=x.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),x1(a)}}}function y1(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Td(t){this._internalRoot=t}fu.prototype.render=Td.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=Mi();f1(a,o,t,n,null,null)},fu.prototype.unmount=Td.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;f1(t.current,2,null,t,null,null),jc(),n[ee]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var n=nt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<xs.length&&n!==0&&n<xs[a].priority;a++);xs.splice(a,0,t),a===0&&v1(t)}};var S1=e.version;if(S1!=="19.3.1")throw Error(r(527,S1,"19.3.1"));kt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var iS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Dt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hu.isDisabled&&hu.supportsFiber)try{Ne=hu.inject(iS),rn=hu}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",c=ug,f=fg,x=hg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=c1(t,1,!1,null,null,a,o,null,c,f,x,y1),t[ee]=n.current,td(t),new Td(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,c="",f=ug,x=fg,R=hg,V=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(V=a.formState)),n=c1(t,1,!0,n,a??null,o,c,V,f,x,R,y1),n.context=u1(null),a=n.current,o=Mi(),o=ct(o),c=is(o),c.callback=null,as(a,c,o),a=o,n.current.lanes=a,Ps(n,a),fa(n),t[ee]=n.current,td(t),new fu(n)},Ml.version="19.3.1",Ml}var U1;function mS(){if(U1)return Cd.exports;U1=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Cd.exports=pS(),Cd.exports}var gS=mS();const ei=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],L1={mingfei:0,zihang:4,zero:7,erii:2};class vS{constructor(){st(this,"ctx",null);st(this,"masterGain",null);st(this,"dryBus",null);st(this,"wetBus",null);st(this,"padGain",null);st(this,"chimeTimer",null);st(this,"enabled",!1);st(this,"rainBus",null);st(this,"steamBus",null);st(this,"arcticWindBus",null);st(this,"arcticFrostBus",null);st(this,"eriiWindBus",null);st(this,"eriiWindFilter",null);st(this,"eriiSubBus",null);st(this,"eriiChimeClock",0);st(this,"impact",null);st(this,"lastHeat",0);st(this,"padFilter");st(this,"padDirty",!1);st(this,"hush",!1);st(this,"scene","");st(this,"previous",0);st(this,"thunderAt",1/0);st(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;const e=Array.from(this.ringing.entries());this.ringing.clear();for(const[i,{gain:r,startAt:l}]of e){const u=r.context.currentTime,d=r.gain;if(l>u+.002){d.cancelScheduledValues(u),d.setValueAtTime(1e-5,u);try{i.stop(u)}catch{}try{i.disconnect(),r.disconnect()}catch{}continue}if(typeof d.cancelAndHoldAtTime=="function")d.cancelAndHoldAtTime(u);else{const h=d.value;d.cancelScheduledValues(u),d.setValueAtTime(h,u)}d.linearRampToValueAtTime(0,u+.06);try{i.stop(u+.07)}catch{}}}note(e){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const r=i.currentTime,l=(u,d,h,m)=>{const g=i.createGain();g.gain.setValueAtTime(1e-5,r),g.gain.exponentialRampToValueAtTime(d,r+(m?.26:.035)),g.gain.exponentialRampToValueAtTime(1e-5,r+h),(m?u.connect(m):u).connect(g).connect(this.masterGain),this.ringing.set(u,{gain:g,startAt:r}),u.onended=()=>{this.ringing.delete(u),u.disconnect(),g.disconnect(),m==null||m.disconnect()},u.start(r),u.stop(r+h)};if(e==="bell")for(const[u,d,h]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const m=i.createOscillator();m.frequency.value=u,l(m,d,h)}else{const u=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let g=0;g<h.length;g++)h[g]=Math.random()*2-1;u.buffer=d;const m=i.createBiquadFilter();m.frequency.setValueAtTime(198,r),m.frequency.exponentialRampToValueAtTime(72,r+2),l(u,.85,3,m)}}ambience(e,i,r,l){var h,m,g,v;const u=this.scene!==e||i<this.previous;(u||!this.enabled||document.hidden)&&this.silenceEvents();const d=this.enabled&&(e==="mingfei"&&r||e==="erii"&&r);if((u||d!==this.hush||e!=="erii"&&this.padDirty)&&this.ctx){this.hush=d,(u||e!=="erii")&&(this.padDirty=!1);const p=this.ctx.currentTime;(h=this.padGain)==null||h.gain.cancelScheduledValues(p),(m=this.padFilter)==null||m.frequency.cancelScheduledValues(p),(g=this.padGain)==null||g.gain.setTargetAtTime(d?.036:.085,p,.14),(v=this.padFilter)==null||v.frequency.setTargetAtTime(d?240:580,p,.14)}!u&&this.enabled&&!document.hidden&&(e==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),e==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=e,this.previous=i}storm(e,i,r){var d,h,m;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),v=g.getChannelData(0);for(let _=0;_<v.length;_++)v[_]=2*Math.random()-1;const p=l.createBufferSource();p.buffer=g,p.loop=!0;for(const _ of[!0,!1]){const y=l.createBiquadFilter();y.type=_?"bandpass":"lowpass",y.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,p.connect(y).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}p.start()}const u=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,u,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*r:0,u,.06),e&&r>.35&&this.lastHeat<=.35){const g=l.createOscillator(),v=l.createGain();g.frequency.setValueAtTime(126,u),g.frequency.exponentialRampToValueAtTime(42,u+.46),v.gain.setValueAtTime(.001,u),v.gain.exponentialRampToValueAtTime(.48,u+.04),v.gain.exponentialRampToValueAtTime(.001,u+.7),g.connect(v).connect(this.masterGain),g.start(),g.stop(u+.72),this.impact=g,g.onended=()=>{this.impact===g&&(this.impact=null)}}if(!e)try{(m=this.impact)==null||m.stop()}catch{}this.lastHeat=e?r:0}arctic(e,i,r,l){var m,g;const u=this.ctx;if(!u||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.arcticWindBus){const v=u.createBuffer(1,u.sampleRate*4,u.sampleRate),p=v.getChannelData(0);for(let S=0;S<p.length;S++)p[S]=2*Math.random()-1;const _=u.createBufferSource();_.buffer=v,_.loop=!0;const y=u.createBiquadFilter();y.type="bandpass",y.frequency.value=390,y.Q.value=1.6;const E=u.createGain();E.gain.value=0,_.connect(y).connect(E).connect(this.masterGain),this.arcticWindBus=E;const b=u.createBiquadFilter();b.type="bandpass",b.frequency.value=2550,b.Q.value=2.8;const M=u.createGain();M.gain.value=0,_.connect(b).connect(M).connect(this.masterGain),this.arcticFrostBus=M,_.start()}const d=u.currentTime,h=Math.min(1.6,i*(1+l*.7));(m=this.arcticWindBus)==null||m.gain.setTargetAtTime(e?.095*h:0,d,.12),(g=this.arcticFrostBus)==null||g.gain.setTargetAtTime(e?.022*h+.045*r:0,d,.1)}eriiAmbience(e,i,r,l=!1){var v,p,_;const u=this.ctx;if(!u||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.eriiWindBus){const y=u.createBuffer(1,u.sampleRate*4,u.sampleRate),E=y.getChannelData(0);let b=0;for(let F=0;F<E.length;F++)b=b*.88+(Math.random()*2-1)*.12,E[F]=b*2.6;const M=u.createBufferSource();M.buffer=y,M.loop=!0;const S=u.createBiquadFilter();S.type="bandpass",S.frequency.value=540,S.Q.value=1.15;const w=u.createGain();w.gain.value=0,M.connect(S).connect(w).connect(this.masterGain),this.eriiWindFilter=S,this.eriiWindBus=w;const D=u.createOscillator();D.type="sine",D.frequency.value=55;const C=u.createGain();C.gain.value=0,D.connect(C).connect(this.masterGain),D.start(),this.eriiSubBus=C,M.start()}const d=u.currentTime,h=i===0?520:i===1?840:210,m=!e||l?0:i===0?.048:i===1?.105:.032,g=!e||l?0:i===1?.068:i===2?.045:0;if((v=this.eriiWindFilter)==null||v.frequency.setTargetAtTime(h,d,.25),(p=this.eriiWindBus)==null||p.gain.setTargetAtTime(m,d,.09),(_=this.eriiSubBus)==null||_.gain.setTargetAtTime(g,d,.14),e&&i===0&&!l){if(this.eriiChimeClock+=r,this.eriiChimeClock>5.4){this.eriiChimeClock=0;const y=[1174.66,1318.51,1479.98,1760,1975.53],E=y[Math.floor(Math.random()*y.length)];this.scheduleTone(E,.028,0,1.55,"sine"),this.scheduleTone(E*2.003,.011,.015,.9,"sine")}}else this.eriiChimeClock=2}playEriiTap(e){if(!(!this.enabled||!this.ensureContext()||!this.dryBus))if(e==="duck")this.scheduleTone(1479.98,.055,0,.42,"sine"),this.scheduleTone(1760,.048,.075,.55,"sine");else if(e==="dove")this.scheduleTone(1174.66,.036,0,.9,"sine"),this.scheduleTone(1479.98,.032,.09,1.1,"sine"),this.scheduleTone(1760,.024,.19,1.2,"triangle");else if(e==="tower")[587.33,739.99,880,1174.66].forEach((r,l)=>{this.scheduleTone(r,.044-l*.005,l*.07,1.45,"triangle")});else if(e==="slash")this.scheduleTone(2637.02,.058,0,.22,"sawtooth",587.33),this.scheduleTone(1174.66,.042,.02,.85,"triangle",880),this.scheduleTone(146.83,.095,0,.52,"sine",65.41);else{const r=[1174.66,1318.51,1479.98,1760,1975.53],l=r[Math.floor(Math.random()*r.length)];this.scheduleTone(l,.042,0,1.15,"sine")}}playEriiShatter(e=!1){var l,u,d;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const r=i.currentTime;if(this.padDirty=!0,(l=this.padGain)==null||l.gain.cancelScheduledValues(r),(u=this.padGain)==null||u.gain.setTargetAtTime(.01,r,.04),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,r+(e?.45:2.9),.35),e){this.scheduleTone(587.33,.08,.05,1.3,"sine"),this.scheduleTone(293.66,.07,.12,1.5,"triangle");return}[[3322.44,.02,.22],[2637.02,.09,.26],[2093,.16,.3]].forEach(([h,m,g])=>{this.scheduleTone(h,.036,m,g,"triangle",h*.88)}),this.scheduleTone(110,.16,.16,1.95,"sine",38.89),[2489.02,2217.46,1864.66,1661.22,1396.91,1108.73].forEach((h,m)=>{this.scheduleTone(h,.022-m*.002,.28+m*.28,.92,"sine",h*.93)}),this.scheduleTone(65.41,.14,2.52,.38,"sine",41.2),this.scheduleTone(2349.32,.036,2.75,.24,"sine",739.99),this.scheduleTone(146.83,.12,2.76,2.8,"triangle"),this.scheduleTone(220,.09,2.79,2.5,"sine"),this.scheduleTone(440,.044,2.82,2.1,"sine")}playEriiRedWell(e=!1){var u,d,h,m;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const r=i.currentTime;if(this.padDirty=!0,(u=this.padGain)==null||u.gain.cancelScheduledValues(r),(d=this.padFilter)==null||d.frequency.cancelScheduledValues(r),(h=this.padGain)==null||h.gain.setTargetAtTime(.028,r,.08),(m=this.padFilter)==null||m.frequency.setTargetAtTime(220,r,.12),this.scheduleTone(98,.16,.05,1.65,"sine",49),e){this.scheduleTone(587.33,.055,.35,2,"sine");return}[[1174.66,1.15,2.1],[1108.73,1.95,1.9],[880,2.75,2.2],[739.99,3.65,2.3],[587.33,4.55,2.8]].forEach(([g,v,p])=>{this.scheduleTone(g,.046,v,p,"sine"),this.scheduleTone(g*.5,.022,v+.02,p*.9,"triangle")})}playEriiDreamWake(e=!1){var l,u,d,h;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const r=i.currentTime;if(this.padDirty=!1,(l=this.padGain)==null||l.gain.cancelScheduledValues(r),(u=this.padFilter)==null||u.frequency.cancelScheduledValues(r),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,r+.2,.45),(h=this.padFilter)==null||h.frequency.setTargetAtTime(580,r+.2,.45),e){this.scheduleTone(880,.055,.06,1.4,"sine");return}[587.33,739.99,880,1174.66,1479.98,1760].forEach((m,g)=>{this.scheduleTone(m,.048-g*.004,.12+g*.14,1.85,"sine")})}scheduleTone(e,i,r,l,u="sine",d){const h=this.ctx;if(!h||!this.dryBus||!this.enabled)return;const m=h.currentTime,g=m+r,v=h.createOscillator(),p=h.createGain();v.type=u,v.frequency.setValueAtTime(e,g),d!==void 0&&v.frequency.exponentialRampToValueAtTime(d,g+l*.85),p.gain.setValueAtTime(1e-5,m),r>.001&&p.gain.setValueAtTime(1e-5,g),p.gain.linearRampToValueAtTime(i,g+.028),p.gain.exponentialRampToValueAtTime(1e-5,g+l),v.connect(p).connect(this.dryBus),this.ringing.set(v,{gain:p,startAt:g}),v.onended=()=>{this.ringing.delete(v),v.disconnect(),p.disconnect()},v.start(g),v.stop(g+l+.04)}playZeroTap(e){!this.enabled||!this.ensureContext()||!this.dryBus||(e==="frost"?(this.scheduleTone(1174.66,.055,0,1.35,"sine"),this.scheduleTone(2349.32,.024,.02,.9,"triangle")):e==="moon"?(this.scheduleTone(587.33,.07,0,2.2,"sine"),this.scheduleTone(880,.045,.08,1.9,"triangle"),this.scheduleTone(1479.98,.026,.16,1.5,"sine")):e==="serpent"?(this.scheduleTone(73.42,.16,0,1.75,"sawtooth",43.65),this.scheduleTone(110,.08,.04,1.4,"triangle",65.41)):(this.scheduleTone(3135.96,.045,0,.18,"triangle",1567.98),this.scheduleTone(1760,.036,.04,1.1,"sine")))}playMirrorPupil(e=!1){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;if(e){this.scheduleTone(587.33,.075,.02,1.05,"sine");return}this.scheduleTone(587.33,.11,.04,2.6,"sine"),this.scheduleTone(1762,.035,.06,2.1,"sine"),[739.99,880,1108.73,1174.66,1479.98,1760].forEach((u,d)=>{this.scheduleTone(u,.055-d*.004,.68+d*.15,1.4,"triangle")}),this.scheduleTone(73.42,.15,1.88,2,"sine",65.41),this.scheduleTone(146.83,.11,1.92,1.85,"triangle"),this.scheduleTone(220,.085,1.95,1.75,"sine"),this.scheduleTone(2349.32,.032,2.05,1.35,"sine"),[2959.96,2349.32,3520,2637.02,1975.53,3135.96].forEach((u,d)=>{this.scheduleTone(u,.034,3.18+d*.11,.85,"sine")})}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,r){const l=Math.floor(e.sampleRate*i),u=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=u.getChannelData(d);for(let m=0;m<l;m++){const g=m/l;h[m]=(Math.random()*2-1)*Math.pow(1-g,r)}}return u}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",this.padFilter=e,e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,r)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=r===1?"triangle":"sine",l.frequency.value=i;const u=this.ctx.createGain();u.gain.value=r===0?.34:.22,l.connect(u),u.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,r=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+r,u=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),m=this.ctx.createBiquadFilter();u.type="triangle",u.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),m.type="lowpass",m.frequency.setValueAtTime(Math.min(3400,e*5.2),l),m.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const g=this.ctx.createGain();g.gain.value=.28,u.connect(m),d.connect(g),g.connect(m),m.connect(h),h.connect(this.dryBus),u.start(l),d.start(l),u.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush||this.padDirty||typeof document<"u"&&document.hidden)return;const r=ei[Math.floor(Math.random()*ei.length)];this.pluckHarp(r*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((r,l)=>{const u=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();u.type=l===0?"sine":"triangle",u.frequency.setValueAtTime(r.freq,i),h.type="lowpass",h.frequency.setValueAtTime(r.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,r.freq*1.1),i+r.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(r.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+r.dur),u.connect(h),h.connect(d),d.connect(this.dryBus),u.start(i),u.stop(i+r.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const r=L1[e]??0;[ei[r%ei.length],ei[(r+2)%ei.length],ei[(r+4)%ei.length]*2].forEach((u,d)=>this.pluckHarp(u,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const r=L1[e]??0;[ei[r%ei.length],ei[(r+3)%ei.length],ei[(r+4)%ei.length]*2,ei[(r+6)%ei.length]*2].forEach((u,d)=>this.pluckHarp(u,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const hn=new vS,_S="/cassell-chronicle/",Fi=s=>`${_S}assets/cinema/${s}`,nr={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},Ud={id:"academy",mood:"academy",imageUrl:Fi("empty91.webp"),depthUrl:Fi("academy-worldtree-depth.webp"),focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Ld={id:"courtyard",mood:"academy",imageUrl:Fi("norma-fx.webp"),depthUrl:Fi("norma-courtyard-depth.webp"),focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},Nd=["mingfei","zihang","zero","erii"],Ss={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:Fi("dawn-fx.webp"),depthUrl:Fi("mingfei-dawn-depth.webp"),focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:Fi("zihang-thunder-v83.webp"),depthUrl:Fi("zihang-rain-depth.webp"),focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}},zero:{id:"zero",order:"03",nameZh:"零",nameEn:"ZERO · RENATA",bloodlineLabel:"S 级血统",yanlingName:"镜瞳",yanlingCode:"NO.???",chapterLabel:"ACT III · 黑天鹅港",sceneTitle:"极夜残垣 · 破冰船与盘踞港湾的古龙",quote:"冰封港湾的尽头只剩废墟与雪，可在她澄澈的镜瞳里，万物法则皆可被无声解析。",loreNote:"从西伯利亚极夜深处走出的冰瓷少女，沉默立于黑天鹅港遗迹与盘踞天穹的黑蛇阴影之前，冷冽而悲悯。",awakenLabel:"觉醒言灵 · 镜瞳",scene:{id:"zero",mood:"arctic_mirror",imageUrl:Fi("zero-harbor-v31.webp"),depthUrl:Fi("zero-harbor-depth.webp"),focusUv:[.68,.54],accentHex:"#B6E0F5",secondaryHex:"#E5CFA2",parallaxStrength:.024,scrimRgb:"8, 12, 22",waterLine:0}},erii:{id:"erii",order:"04",nameZh:"上杉绘梨衣",nameEn:"UESUGI ERII",bloodlineLabel:"白王血裔",yanlingName:"审判",yanlingCode:"NO.111",chapterLabel:"ACT IV · 黑月之潮",sceneTitle:"东京夕照 · 铁塔晚霞与言灵审判",quote:"04.24，和 Sakura 去东京天空树，世界上最暖和的地方在天空树的顶上。",loreNote:"被锁在高塔深处的纯白小怪兽，把短短几天的东京黄昏记成了一整个温柔的世界。",awakenLabel:"觉醒言灵 · 审判",cardSide:"right",scene:{id:"erii",mood:"tokyo_sakura",imageUrl:Fi("erii-dusk-4k.webp"),depthUrl:Fi("erii-dusk-depth.webp"),focusUv:[.3,.56],accentHex:"#FF9E9D",secondaryHex:"#FFB86C",parallaxStrength:.024,scrimRgb:"28, 12, 18",waterLine:0}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ip="175",xS=0,N1=1,yS=2,H_=1,SS=2,Ia=3,Ls=0,mi=1,Qi=2,Ds=0,yo=1,m0=2,O1=3,P1=4,MS=5,fr=100,ES=101,TS=102,bS=103,AS=104,CS=200,RS=201,wS=202,DS=203,g0=204,v0=205,US=206,LS=207,NS=208,OS=209,PS=210,zS=211,BS=212,FS=213,IS=214,_0=0,x0=1,y0=2,Mo=3,S0=4,M0=5,E0=6,T0=7,V_=0,HS=1,VS=2,Us=0,GS=1,kS=2,qS=3,XS=4,WS=5,YS=6,ZS=7,G_=300,Eo=301,To=302,b0=303,A0=304,ju=306,C0=1e3,Dn=1001,R0=1002,Ai=1003,jS=1004,du=1005,Qe=1006,Od=1007,Ha=1008,qa=1009,k_=1010,q_=1011,Ll=1012,ap=1013,dr=1014,Va=1015,Il=1016,sp=1017,rp=1018,Nl=1020,X_=35902,W_=1021,Y_=1022,Ji=1023,Z_=1024,j_=1025,Ol=1026,Pl=1027,Q_=1028,op=1029,K_=1030,lp=1031,cp=1033,Fu=33776,Iu=33777,Hu=33778,Vu=33779,w0=35840,D0=35841,U0=35842,L0=35843,N0=36196,O0=37492,P0=37496,z0=37808,B0=37809,F0=37810,I0=37811,H0=37812,V0=37813,G0=37814,k0=37815,q0=37816,X0=37817,W0=37818,Y0=37819,Z0=37820,j0=37821,Gu=36492,Q0=36494,K0=36495,J_=36283,J0=36284,$0=36285,tp=36286,QS=3200,KS=3201,JS=0,$S=1,da="",bn="srgb",bo="srgb-linear",Xu="linear",Ze="srgb",eo=7680,z1=519,tM=512,eM=513,nM=514,$_=515,iM=516,aM=517,sM=518,rM=519,B1=35044,F1="300 es",Ga=2e3,Wu=2001;class Co{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let I1=1234567;const Dl=Math.PI/180,zl=180/Math.PI;function Ro(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[i&63|128]+ni[i>>8&255]+"-"+ni[i>>16&255]+ni[i>>24&255]+ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]).toLowerCase()}function Ee(s,e,i){return Math.max(e,Math.min(i,s))}function up(s,e){return(s%e+e)%e}function oM(s,e,i,r,l){return r+(s-e)*(l-r)/(i-e)}function lM(s,e,i){return s!==e?(i-s)/(e-s):0}function Ul(s,e,i){return(1-i)*s+i*e}function cM(s,e,i,r){return Ul(s,e,1-Math.exp(-i*r))}function uM(s,e=1){return e-Math.abs(up(s,e*2)-e)}function fM(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*(3-2*s))}function hM(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*s*(s*(s*6-15)+10))}function dM(s,e){return s+Math.floor(Math.random()*(e-s+1))}function pM(s,e){return s+Math.random()*(e-s)}function mM(s){return s*(.5-Math.random())}function gM(s){s!==void 0&&(I1=s);let e=I1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vM(s){return s*Dl}function _M(s){return s*zl}function xM(s){return(s&s-1)===0&&s!==0}function yM(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function SM(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function MM(s,e,i,r,l){const u=Math.cos,d=Math.sin,h=u(i/2),m=d(i/2),g=u((e+r)/2),v=d((e+r)/2),p=u((e-r)/2),_=d((e-r)/2),y=u((r-e)/2),E=d((r-e)/2);switch(l){case"XYX":s.set(h*v,m*p,m*_,h*g);break;case"YZY":s.set(m*_,h*v,m*p,h*g);break;case"ZXZ":s.set(m*p,m*_,h*v,h*g);break;case"XZX":s.set(h*v,m*E,m*y,h*g);break;case"YXY":s.set(m*y,h*v,m*E,h*g);break;case"ZYZ":s.set(m*E,m*y,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function go(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function li(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Kn={DEG2RAD:Dl,RAD2DEG:zl,generateUUID:Ro,clamp:Ee,euclideanModulo:up,mapLinear:oM,inverseLerp:lM,lerp:Ul,damp:cM,pingpong:uM,smoothstep:fM,smootherstep:hM,randInt:dM,randFloat:pM,randFloatSpread:mM,seededRandom:gM,degToRad:vM,radToDeg:_M,isPowerOfTwo:xM,ceilPowerOfTwo:yM,floorPowerOfTwo:SM,setQuaternionFromProperEuler:MM,normalize:li,denormalize:go};class ge{constructor(e=0,i=0){ge.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(e,i,r,l,u,d,h,m,g){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,g)}set(e,i,r,l,u,d,h,m,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=m,v[6]=r,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[3],m=r[6],g=r[1],v=r[4],p=r[7],_=r[2],y=r[5],E=r[8],b=l[0],M=l[3],S=l[6],w=l[1],D=l[4],C=l[7],F=l[2],H=l[5],U=l[8];return u[0]=d*b+h*w+m*F,u[3]=d*M+h*D+m*H,u[6]=d*S+h*C+m*U,u[1]=g*b+v*w+p*F,u[4]=g*M+v*D+p*H,u[7]=g*S+v*C+p*U,u[2]=_*b+y*w+E*F,u[5]=_*M+y*D+E*H,u[8]=_*S+y*C+E*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8];return i*d*v-i*h*g-r*u*v+r*h*m+l*u*g-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=v*d-h*g,_=h*m-v*u,y=g*u-d*m,E=i*p+r*_+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=p*b,e[1]=(l*g-v*r)*b,e[2]=(h*r-l*d)*b,e[3]=_*b,e[4]=(v*i-l*m)*b,e[5]=(l*u-h*i)*b,e[6]=y*b,e[7]=(r*m-g*i)*b,e[8]=(d*i-r*u)*b,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,d,h){const m=Math.cos(u),g=Math.sin(u);return this.set(r*m,r*g,-r*(m*d+g*h)+d+e,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Pd.makeScale(e,i)),this}rotate(e){return this.premultiply(Pd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Pd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pd=new ve;function t2(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function EM(){const s=Bl("canvas");return s.style.display="block",s}const H1={};function ku(s){s in H1||(H1[s]=!0,console.warn(s))}function TM(s,e,i){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}function bM(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function AM(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const V1=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G1=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function CM(){const s={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Ze&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ze&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===da?Xu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[bo]:{primaries:e,whitePoint:r,transfer:Xu,toXYZ:V1,fromXYZ:G1,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:r,transfer:Ze,toXYZ:V1,fromXYZ:G1,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),s}const Fe=CM();function ka(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function So(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let no;class RM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{no===void 0&&(no=Bl("canvas")),no.width=e.width,no.height=e.height;const l=no.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=no}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=ka(u[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ka(i[r]/255)*255):i[r]=ka(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wM=0;class fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(zd(l[d].image)):u.push(zd(l[d]))}else u=zd(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function zd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?RM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DM=0;class Gn extends Co{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=Dn,l=Dn,u=Qe,d=Ha,h=Ji,m=qa,g=Gn.DEFAULT_ANISOTROPY,v=da){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Ro(),this.name="",this.source=new fp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==G_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case C0:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case R0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case C0:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case R0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=G_;Gn.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,i=0,r=0,l=1){pn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const m=e.elements,g=m[0],v=m[4],p=m[8],_=m[1],y=m[5],E=m[9],b=m[2],M=m[6],S=m[10];if(Math.abs(v-_)<.01&&Math.abs(p-b)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(p+b)<.1&&Math.abs(E+M)<.1&&Math.abs(g+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(g+1)/2,C=(y+1)/2,F=(S+1)/2,H=(v+_)/4,U=(p+b)/4,P=(E+M)/4;return D>C&&D>F?D<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(D),l=H/r,u=U/r):C>F?C<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),r=H/l,u=P/l):F<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(F),r=U/u,l=P/u),this.set(r,l,u,i),this}let w=Math.sqrt((M-E)*(M-E)+(p-b)*(p-b)+(_-v)*(_-v));return Math.abs(w)<.001&&(w=1),this.x=(M-E)/w,this.y=(p-b)/w,this.z=(_-v)/w,this.w=Math.acos((g+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class UM extends Co{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Gn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new fp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends UM{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class e2 extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class LM extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,d,h){let m=r[l+0],g=r[l+1],v=r[l+2],p=r[l+3];const _=u[d+0],y=u[d+1],E=u[d+2],b=u[d+3];if(h===0){e[i+0]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=_,e[i+1]=y,e[i+2]=E,e[i+3]=b;return}if(p!==b||m!==_||g!==y||v!==E){let M=1-h;const S=m*_+g*y+v*E+p*b,w=S>=0?1:-1,D=1-S*S;if(D>Number.EPSILON){const F=Math.sqrt(D),H=Math.atan2(F,S*w);M=Math.sin(M*H)/F,h=Math.sin(h*H)/F}const C=h*w;if(m=m*M+_*C,g=g*M+y*C,v=v*M+E*C,p=p*M+b*C,M===1-h){const F=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=F,g*=F,v*=F,p*=F}}e[i]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,u,d){const h=r[l],m=r[l+1],g=r[l+2],v=r[l+3],p=u[d],_=u[d+1],y=u[d+2],E=u[d+3];return e[i]=h*E+v*p+m*y-g*_,e[i+1]=m*E+v*_+g*p-h*y,e[i+2]=g*E+v*y+h*_-m*p,e[i+3]=v*E-h*p-m*_-g*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,g=h(r/2),v=h(l/2),p=h(u/2),_=m(r/2),y=m(l/2),E=m(u/2);switch(d){case"XYZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"YXZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"ZXY":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"ZYX":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"YZX":this._x=_*v*p+g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p-_*y*E;break;case"XZY":this._x=_*v*p-g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],g=i[2],v=i[6],p=i[10],_=r+h+p;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-m)*y,this._y=(u-g)*y,this._z=(d-l)*y}else if(r>h&&r>p){const y=2*Math.sqrt(1+r-h-p);this._w=(v-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(u+g)/y}else if(h>p){const y=2*Math.sqrt(1+h-r-p);this._w=(u-g)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+p-r-h);this._w=(d-l)/y,this._x=(u+g)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,g=i._z,v=i._w;return this._x=r*v+d*h+l*g-u*m,this._y=l*v+d*m+u*h-r*g,this._z=u*v+d*g+r*m-l*h,this._w=d*v-r*h-l*m-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*d+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*u+i*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,h),p=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=d*p+this._w*_,this._x=r*p+this._x*_,this._y=l*p+this._y*_,this._z=u*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,r=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(k1.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(k1.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,g=2*(d*l-h*r),v=2*(h*i-u*l),p=2*(u*r-d*i);return this.x=i+m*g+d*p-h*v,this.y=r+m*v+h*g-u*p,this.z=l+m*p+u*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-r*m,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bd=new lt,k1=new Hl;class Vl{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Yi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Yi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Yi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Yi):Yi.fromBufferAttribute(u,d),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pu.copy(r.boundingBox)),pu.applyMatrix4(e.matrixWorld),this.union(pu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),mu.subVectors(this.max,El),io.subVectors(e.a,El),ao.subVectors(e.b,El),so.subVectors(e.c,El),Ms.subVectors(ao,io),Es.subVectors(so,ao),ir.subVectors(io,so);let i=[0,-Ms.z,Ms.y,0,-Es.z,Es.y,0,-ir.z,ir.y,Ms.z,0,-Ms.x,Es.z,0,-Es.x,ir.z,0,-ir.x,-Ms.y,Ms.x,0,-Es.y,Es.x,0,-ir.y,ir.x,0];return!Fd(i,io,ao,so,mu)||(i=[1,0,0,0,1,0,0,0,1],!Fd(i,io,ao,so,mu))?!1:(gu.crossVectors(Ms,Es),i=[gu.x,gu.y,gu.z],Fd(i,io,ao,so,mu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Na=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Yi=new lt,pu=new Vl,io=new lt,ao=new lt,so=new lt,Ms=new lt,Es=new lt,ir=new lt,El=new lt,mu=new lt,gu=new lt,ar=new lt;function Fd(s,e,i,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){ar.fromArray(s,u);const h=l.x*Math.abs(ar.x)+l.y*Math.abs(ar.y)+l.z*Math.abs(ar.z),m=e.dot(ar),g=i.dot(ar),v=r.dot(ar);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>h)return!1}return!0}const NM=new Vl,Tl=new lt,Id=new lt;class hp{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):NM.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Tl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(Id)),this.expandByPoint(Tl.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oa=new lt,Hd=new lt,vu=new lt,Ts=new lt,Vd=new lt,_u=new lt,Gd=new lt;class OM{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Oa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Oa.copy(this.origin).addScaledVector(this.direction,i),Oa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Hd.copy(e).add(i).multiplyScalar(.5),vu.copy(i).sub(e).normalize(),Ts.copy(this.origin).sub(Hd);const u=e.distanceTo(i)*.5,d=-this.direction.dot(vu),h=Ts.dot(this.direction),m=-Ts.dot(vu),g=Ts.lengthSq(),v=Math.abs(1-d*d);let p,_,y,E;if(v>0)if(p=d*m-h,_=d*h-m,E=u*v,p>=0)if(_>=-E)if(_<=E){const b=1/v;p*=b,_*=b,y=p*(p+d*_+2*h)+_*(d*p+_+2*m)+g}else _=u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _=-u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _<=-E?(p=Math.max(0,-(-d*u+h)),_=p>0?-u:Math.min(Math.max(-u,-m),u),y=-p*p+_*(_+2*m)+g):_<=E?(p=0,_=Math.min(Math.max(-u,-m),u),y=_*(_+2*m)+g):(p=Math.max(0,-(d*u+h)),_=p>0?u:Math.min(Math.max(-u,-m),u),y=-p*p+_*(_+2*m)+g);else _=d>0?-u:u,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Hd).addScaledVector(vu,_),y}intersectSphere(e,i){Oa.subVectors(e.center,this.origin);const r=Oa.dot(this.direction),l=Oa.dot(Oa)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,d,h,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,_=this.origin;return g>=0?(r=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(r=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(u=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(u=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-_.z)*p,m=(e.max.z-_.z)*p):(h=(e.max.z-_.z)*p,m=(e.min.z-_.z)*p),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Oa)!==null}intersectTriangle(e,i,r,l,u){Vd.subVectors(i,e),_u.subVectors(r,e),Gd.crossVectors(Vd,_u);let d=this.direction.dot(Gd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ts.subVectors(this.origin,e);const m=h*this.direction.dot(_u.crossVectors(Ts,_u));if(m<0)return null;const g=h*this.direction.dot(Vd.cross(Ts));if(g<0||m+g>d)return null;const v=-h*Ts.dot(Gd);return v<0?null:this.at(v/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n{constructor(e,i,r,l,u,d,h,m,g,v,p,_,y,E,b,M){_n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,g,v,p,_,y,E,b,M)}set(e,i,r,l,u,d,h,m,g,v,p,_,y,E,b,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=u,S[5]=d,S[9]=h,S[13]=m,S[2]=g,S[6]=v,S[10]=p,S[14]=_,S[3]=y,S[7]=E,S[11]=b,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/ro.setFromMatrixColumn(e,0).length(),u=1/ro.setFromMatrixColumn(e,1).length(),d=1/ro.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),g=Math.sin(l),v=Math.cos(u),p=Math.sin(u);if(e.order==="XYZ"){const _=d*v,y=d*p,E=h*v,b=h*p;i[0]=m*v,i[4]=-m*p,i[8]=g,i[1]=y+E*g,i[5]=_-b*g,i[9]=-h*m,i[2]=b-_*g,i[6]=E+y*g,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,y=m*p,E=g*v,b=g*p;i[0]=_+b*h,i[4]=E*h-y,i[8]=d*g,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=y*h-E,i[6]=b+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,y=m*p,E=g*v,b=g*p;i[0]=_-b*h,i[4]=-d*p,i[8]=E+y*h,i[1]=y+E*h,i[5]=d*v,i[9]=b-_*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,y=d*p,E=h*v,b=h*p;i[0]=m*v,i[4]=E*g-y,i[8]=_*g+b,i[1]=m*p,i[5]=b*g+_,i[9]=y*g-E,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,y=d*g,E=h*m,b=h*g;i[0]=m*v,i[4]=b-_*p,i[8]=E*p+y,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=y*p+E,i[10]=_-b*p}else if(e.order==="XZY"){const _=d*m,y=d*g,E=h*m,b=h*g;i[0]=m*v,i[4]=-p,i[8]=g*v,i[1]=_*p+b,i[5]=d*v,i[9]=y*p-E,i[2]=E*p-y,i[6]=h*v,i[10]=b*p+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(PM,e,zM)}lookAt(e,i,r){const l=this.elements;return Ti.subVectors(e,i),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),bs.crossVectors(r,Ti),bs.lengthSq()===0&&(Math.abs(r.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),bs.crossVectors(r,Ti)),bs.normalize(),xu.crossVectors(Ti,bs),l[0]=bs.x,l[4]=xu.x,l[8]=Ti.x,l[1]=bs.y,l[5]=xu.y,l[9]=Ti.y,l[2]=bs.z,l[6]=xu.z,l[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[4],m=r[8],g=r[12],v=r[1],p=r[5],_=r[9],y=r[13],E=r[2],b=r[6],M=r[10],S=r[14],w=r[3],D=r[7],C=r[11],F=r[15],H=l[0],U=l[4],P=l[8],A=l[12],T=l[1],z=l[5],j=l[9],q=l[13],Y=l[2],Q=l[6],B=l[10],G=l[14],k=l[3],ft=l[7],yt=l[11],zt=l[15];return u[0]=d*H+h*T+m*Y+g*k,u[4]=d*U+h*z+m*Q+g*ft,u[8]=d*P+h*j+m*B+g*yt,u[12]=d*A+h*q+m*G+g*zt,u[1]=v*H+p*T+_*Y+y*k,u[5]=v*U+p*z+_*Q+y*ft,u[9]=v*P+p*j+_*B+y*yt,u[13]=v*A+p*q+_*G+y*zt,u[2]=E*H+b*T+M*Y+S*k,u[6]=E*U+b*z+M*Q+S*ft,u[10]=E*P+b*j+M*B+S*yt,u[14]=E*A+b*q+M*G+S*zt,u[3]=w*H+D*T+C*Y+F*k,u[7]=w*U+D*z+C*Q+F*ft,u[11]=w*P+D*j+C*B+F*yt,u[15]=w*A+D*q+C*G+F*zt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],g=e[13],v=e[2],p=e[6],_=e[10],y=e[14],E=e[3],b=e[7],M=e[11],S=e[15];return E*(+u*m*p-l*g*p-u*h*_+r*g*_+l*h*y-r*m*y)+b*(+i*m*y-i*g*_+u*d*_-l*d*y+l*g*v-u*m*v)+M*(+i*g*p-i*h*y-u*d*p+r*d*y+u*h*v-r*g*v)+S*(-l*h*v-i*m*p+i*h*_+l*d*p-r*d*_+r*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=e[9],_=e[10],y=e[11],E=e[12],b=e[13],M=e[14],S=e[15],w=p*M*g-b*_*g+b*m*y-h*M*y-p*m*S+h*_*S,D=E*_*g-v*M*g-E*m*y+d*M*y+v*m*S-d*_*S,C=v*b*g-E*p*g+E*h*y-d*b*y-v*h*S+d*p*S,F=E*p*m-v*b*m-E*h*_+d*b*_+v*h*M-d*p*M,H=i*w+r*D+l*C+u*F;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/H;return e[0]=w*U,e[1]=(b*_*u-p*M*u-b*l*y+r*M*y+p*l*S-r*_*S)*U,e[2]=(h*M*u-b*m*u+b*l*g-r*M*g-h*l*S+r*m*S)*U,e[3]=(p*m*u-h*_*u-p*l*g+r*_*g+h*l*y-r*m*y)*U,e[4]=D*U,e[5]=(v*M*u-E*_*u+E*l*y-i*M*y-v*l*S+i*_*S)*U,e[6]=(E*m*u-d*M*u-E*l*g+i*M*g+d*l*S-i*m*S)*U,e[7]=(d*_*u-v*m*u+v*l*g-i*_*g-d*l*y+i*m*y)*U,e[8]=C*U,e[9]=(E*p*u-v*b*u-E*r*y+i*b*y+v*r*S-i*p*S)*U,e[10]=(d*b*u-E*h*u+E*r*g-i*b*g-d*r*S+i*h*S)*U,e[11]=(v*h*u-d*p*u-v*r*g+i*p*g+d*r*y-i*h*y)*U,e[12]=F*U,e[13]=(v*b*l-E*p*l+E*r*_-i*b*_-v*r*M+i*p*M)*U,e[14]=(E*h*l-d*b*l-E*r*m+i*b*m+d*r*M-i*h*M)*U,e[15]=(d*p*l-v*h*l+v*r*m-i*p*m-d*r*_+i*h*_)*U,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,d=e.x,h=e.y,m=e.z,g=u*d,v=u*h;return this.set(g*d+r,g*h-l*m,g*m+l*h,0,g*h+l*m,v*h+r,v*m-l*d,0,g*m-l*h,v*m+l*d,u*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,g=u+u,v=d+d,p=h+h,_=u*g,y=u*v,E=u*p,b=d*v,M=d*p,S=h*p,w=m*g,D=m*v,C=m*p,F=r.x,H=r.y,U=r.z;return l[0]=(1-(b+S))*F,l[1]=(y+C)*F,l[2]=(E-D)*F,l[3]=0,l[4]=(y-C)*H,l[5]=(1-(_+S))*H,l[6]=(M+w)*H,l[7]=0,l[8]=(E+D)*U,l[9]=(M-w)*U,l[10]=(1-(_+b))*U,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let u=ro.set(l[0],l[1],l[2]).length();const d=ro.set(l[4],l[5],l[6]).length(),h=ro.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Zi.copy(this);const g=1/u,v=1/d,p=1/h;return Zi.elements[0]*=g,Zi.elements[1]*=g,Zi.elements[2]*=g,Zi.elements[4]*=v,Zi.elements[5]*=v,Zi.elements[6]*=v,Zi.elements[8]*=p,Zi.elements[9]*=p,Zi.elements[10]*=p,i.setFromRotationMatrix(Zi),r.x=u,r.y=d,r.z=h,this}makePerspective(e,i,r,l,u,d,h=Ga){const m=this.elements,g=2*u/(i-e),v=2*u/(r-l),p=(i+e)/(i-e),_=(r+l)/(r-l);let y,E;if(h===Ga)y=-(d+u)/(d-u),E=-2*d*u/(d-u);else if(h===Wu)y=-d/(d-u),E=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=y,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,u,d,h=Ga){const m=this.elements,g=1/(i-e),v=1/(r-l),p=1/(d-u),_=(i+e)*g,y=(r+l)*v;let E,b;if(h===Ga)E=(d+u)*p,b=-2*p;else if(h===Wu)E=u*p,b=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-y,m[2]=0,m[6]=0,m[10]=b,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const ro=new lt,Zi=new _n,PM=new lt(0,0,0),zM=new lt(1,1,1),bs=new lt,xu=new lt,Ti=new lt,q1=new _n,X1=new Hl;class Xa{constructor(e=0,i=0,r=0,l=Xa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],g=l[5],v=l[9],p=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,u)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return q1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q1,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return X1.setFromEuler(this),this.setFromQuaternion(X1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xa.DEFAULT_ORDER="XYZ";class n2{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BM=0;const W1=new lt,oo=new Hl,Pa=new _n,yu=new lt,bl=new lt,FM=new lt,IM=new Hl,Y1=new lt(1,0,0),Z1=new lt(0,1,0),j1=new lt(0,0,1),Q1={type:"added"},HM={type:"removed"},lo={type:"childadded",child:null},kd={type:"childremoved",child:null};class Ci extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ci.DEFAULT_UP.clone();const e=new lt,i=new Xa,r=new Hl,l=new lt(1,1,1);function u(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new _n},normalMatrix:{value:new ve}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=Ci.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new n2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(Y1,e)}rotateY(e){return this.rotateOnAxis(Z1,e)}rotateZ(e){return this.rotateOnAxis(j1,e)}translateOnAxis(e,i){return W1.copy(e).applyQuaternion(this.quaternion),this.position.add(W1.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Y1,e)}translateY(e){return this.translateOnAxis(Z1,e)}translateZ(e){return this.translateOnAxis(j1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?yu.copy(e):yu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pa.lookAt(bl,yu,this.up):Pa.lookAt(yu,bl,this.up),this.quaternion.setFromRotationMatrix(Pa),l&&(Pa.extractRotation(l.matrixWorld),oo.setFromRotationMatrix(Pa),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q1),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(HM),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q1),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,FM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,IM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];u(e.shapes,p)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),g=d(e.textures),v=d(e.images),p=d(e.shapes),_=d(e.skeletons),y=d(e.animations),E=d(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),_.length>0&&(r.skeletons=_),y.length>0&&(r.animations=y),E.length>0&&(r.nodes=E)}return r.object=l,r;function d(h){const m=[];for(const g in h){const v=h[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Ci.DEFAULT_UP=new lt(0,1,0);Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ji=new lt,za=new lt,qd=new lt,Ba=new lt,co=new lt,uo=new lt,K1=new lt,Xd=new lt,Wd=new lt,Yd=new lt,Zd=new pn,jd=new pn,Qd=new pn;class Ki{constructor(e=new lt,i=new lt,r=new lt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),ji.subVectors(e,i),l.cross(ji);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){ji.subVectors(l,i),za.subVectors(r,i),qd.subVectors(e,i);const d=ji.dot(ji),h=ji.dot(za),m=ji.dot(qd),g=za.dot(za),v=za.dot(qd),p=d*g-h*h;if(p===0)return u.set(0,0,0),null;const _=1/p,y=(g*m-h*v)*_,E=(d*v-h*m)*_;return u.set(1-y-E,E,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ba)===null?!1:Ba.x>=0&&Ba.y>=0&&Ba.x+Ba.y<=1}static getInterpolation(e,i,r,l,u,d,h,m){return this.getBarycoord(e,i,r,l,Ba)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Ba.x),m.addScaledVector(d,Ba.y),m.addScaledVector(h,Ba.z),m)}static getInterpolatedAttribute(e,i,r,l,u,d){return Zd.setScalar(0),jd.setScalar(0),Qd.setScalar(0),Zd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,r),Qd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Zd,u.x),d.addScaledVector(jd,u.y),d.addScaledVector(Qd,u.z),d}static isFrontFacing(e,i,r,l){return ji.subVectors(r,i),za.subVectors(e,i),ji.cross(za).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),za.subVectors(this.a,this.b),ji.cross(za).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ki.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,u){return Ki.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return Ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let d,h;co.subVectors(l,r),uo.subVectors(u,r),Xd.subVectors(e,r);const m=co.dot(Xd),g=uo.dot(Xd);if(m<=0&&g<=0)return i.copy(r);Wd.subVectors(e,l);const v=co.dot(Wd),p=uo.dot(Wd);if(v>=0&&p<=v)return i.copy(l);const _=m*p-v*g;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(r).addScaledVector(co,d);Yd.subVectors(e,u);const y=co.dot(Yd),E=uo.dot(Yd);if(E>=0&&y<=E)return i.copy(u);const b=y*g-m*E;if(b<=0&&g>=0&&E<=0)return h=g/(g-E),i.copy(r).addScaledVector(uo,h);const M=v*E-y*p;if(M<=0&&p-v>=0&&y-E>=0)return K1.subVectors(u,l),h=(p-v)/(p-v+(y-E)),i.copy(l).addScaledVector(K1,h);const S=1/(M+b+_);return d=b*S,h=_*S,i.copy(r).addScaledVector(co,d).addScaledVector(uo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const i2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Su={h:0,s:0,l:0};function Kd(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Ke{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Fe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Fe.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Fe.workingColorSpace){if(e=up(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,d=2*r-u;this.r=Kd(d,u,e+1/3),this.g=Kd(d,u,e),this.b=Kd(d,u,e-1/3)}return Fe.toWorkingColorSpace(this,l),this}setStyle(e,i=bn){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bn){const r=i2[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Fe.fromWorkingColorSpace(ii.copy(this),e),Math.round(Ee(ii.r*255,0,255))*65536+Math.round(Ee(ii.g*255,0,255))*256+Math.round(Ee(ii.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Fe.workingColorSpace){Fe.fromWorkingColorSpace(ii.copy(this),i);const r=ii.r,l=ii.g,u=ii.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let m,g;const v=(h+d)/2;if(h===d)m=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case r:m=(l-u)/p+(l<u?6:0);break;case l:m=(u-r)/p+2;break;case u:m=(r-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,i=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(ii.copy(this),i),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=bn){Fe.fromWorkingColorSpace(ii.copy(this),e);const i=ii.r,r=ii.g,l=ii.b;return e!==bn?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(As),this.setHSL(As.h+e,As.s+i,As.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(As),e.getHSL(Su);const r=Ul(As.h,Su.h,i),l=Ul(As.s,Su.s,i),u=Ul(As.l,Su.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ii=new Ke;Ke.NAMES=i2;let VM=0;class Qu extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=yo,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=g0,this.blendDst=v0,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(r.blending=this.blending),this.side!==Ls&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==g0&&(r.blendSrc=this.blendSrc),this.blendDst!==v0&&(r.blendDst=this.blendDst),this.blendEquation!==fr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z1&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class a2 extends Qu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xa,this.combine=V_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tn=new lt,Mu=new ge;let GM=0;class pa{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=B1,this.updateRanges=[],this.gpuType=Va,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(e),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Tn.fromBufferAttribute(this,i),Tn.applyMatrix3(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Tn.fromBufferAttribute(this,i),Tn.applyMatrix4(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Tn.fromBufferAttribute(this,i),Tn.applyNormalMatrix(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Tn.fromBufferAttribute(this,i),Tn.transformDirection(e),this.setXYZ(i,Tn.x,Tn.y,Tn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=go(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=li(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=go(i,this.array)),i}setX(e,i){return this.normalized&&(i=li(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=go(i,this.array)),i}setY(e,i){return this.normalized&&(i=li(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=go(i,this.array)),i}setZ(e,i){return this.normalized&&(i=li(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=go(i,this.array)),i}setW(e,i){return this.normalized&&(i=li(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=li(i,this.array),r=li(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=li(i,this.array),r=li(r,this.array),l=li(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=li(i,this.array),r=li(r,this.array),l=li(l,this.array),u=li(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==B1&&(e.usage=this.usage),e}}class s2 extends pa{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class r2 extends pa{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Un extends pa{constructor(e,i,r){super(new Float32Array(e),i,r)}}let kM=0;const Bi=new _n,Jd=new Ci,fo=new lt,bi=new Vl,Al=new Vl,Hn=new lt;class Wa extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t2(e)?r2:s2)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ve().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,i,r){return Bi.makeTranslation(e,i,r),this.applyMatrix4(Bi),this}scale(e,i,r){return Bi.makeScale(e,i,r),this.applyMatrix4(Bi),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Un(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];bi.setFromBufferAttribute(u),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const r=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Al.setFromBufferAttribute(h),this.morphTargetsRelative?(Hn.addVectors(bi.min,Al.min),bi.expandByPoint(Hn),Hn.addVectors(bi.max,Al.max),bi.expandByPoint(Hn)):(bi.expandByPoint(Al.min),bi.expandByPoint(Al.max))}bi.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)Hn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(Hn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Hn.fromBufferAttribute(h,g),m&&(fo.fromBufferAttribute(e,g),Hn.add(fo)),l=Math.max(l,r.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pa(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let P=0;P<r.count;P++)h[P]=new lt,m[P]=new lt;const g=new lt,v=new lt,p=new lt,_=new ge,y=new ge,E=new ge,b=new lt,M=new lt;function S(P,A,T){g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(u,P),y.fromBufferAttribute(u,A),E.fromBufferAttribute(u,T),v.sub(g),p.sub(g),y.sub(_),E.sub(_);const z=1/(y.x*E.y-E.x*y.y);isFinite(z)&&(b.copy(v).multiplyScalar(E.y).addScaledVector(p,-y.y).multiplyScalar(z),M.copy(p).multiplyScalar(y.x).addScaledVector(v,-E.x).multiplyScalar(z),h[P].add(b),h[A].add(b),h[T].add(b),m[P].add(M),m[A].add(M),m[T].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,A=w.length;P<A;++P){const T=w[P],z=T.start,j=T.count;for(let q=z,Y=z+j;q<Y;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const D=new lt,C=new lt,F=new lt,H=new lt;function U(P){F.fromBufferAttribute(l,P),H.copy(F);const A=h[P];D.copy(A),D.sub(F.multiplyScalar(F.dot(A))).normalize(),C.crossVectors(H,A);const z=C.dot(m[P])<0?-1:1;d.setXYZW(P,D.x,D.y,D.z,z)}for(let P=0,A=w.length;P<A;++P){const T=w[P],z=T.start,j=T.count;for(let q=z,Y=z+j;q<Y;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new pa(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,y=r.count;_<y;_++)r.setXYZ(_,0,0,0);const l=new lt,u=new lt,d=new lt,h=new lt,m=new lt,g=new lt,v=new lt,p=new lt;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),b=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),v.subVectors(d,u),p.subVectors(l,u),v.cross(p),h.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.add(v),m.add(v),g.add(v),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(b,m.x,m.y,m.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,u),p.subVectors(l,u),v.cross(p),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Hn.fromBufferAttribute(e,i),Hn.normalize(),e.setXYZ(i,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(h,m){const g=h.array,v=h.itemSize,p=h.normalized,_=new g.constructor(m.length*v);let y=0,E=0;for(let b=0,M=m.length;b<M;b++){h.isInterleavedBufferAttribute?y=m[b]*h.data.stride+h.offset:y=m[b]*v;for(let S=0;S<v;S++)_[E++]=g[y++]}return new pa(_,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Wa,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=e(m,r);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const m=[],g=u[h];for(let v=0,p=g.length;v<p;v++){const _=g[v],y=e(_,r);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const g=r[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,_=g.length;p<_;p++){const y=g[p];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const u=e.morphAttributes;for(const g in u){const v=[],p=u[g];for(let _=0,y=p.length;_<y;_++)v.push(p[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const J1=new _n,sr=new OM,Eu=new hp,$1=new lt,Tu=new lt,bu=new lt,Au=new lt,$d=new lt,Cu=new lt,t_=new lt,Ru=new lt;class Hi extends Ci{constructor(e=new Wa,i=new a2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Cu.set(0,0,0);for(let m=0,g=u.length;m<g;m++){const v=h[m],p=u[m];v!==0&&($d.fromBufferAttribute(p,e),d?Cu.addScaledVector($d,v):Cu.addScaledVector($d.sub(i),v))}i.add(Cu)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Eu.copy(r.boundingSphere),Eu.applyMatrix4(u),sr.copy(e.ray).recast(e.near),!(Eu.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Eu,$1)===null||sr.origin.distanceToSquared($1)>(e.far-e.near)**2))&&(J1.copy(u).invert(),sr.copy(e.ray).applyMatrix4(J1),!(r.boundingBox!==null&&sr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,sr)))}_computeIntersections(e,i,r){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,g=u.attributes.uv,v=u.attributes.uv1,p=u.attributes.normal,_=u.groups,y=u.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,b=_.length;E<b;E++){const M=_[E],S=d[M.materialIndex],w=Math.max(M.start,y.start),D=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let C=w,F=D;C<F;C+=3){const H=h.getX(C),U=h.getX(C+1),P=h.getX(C+2);l=wu(this,S,e,r,g,v,p,H,U,P),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(h.count,y.start+y.count);for(let M=E,S=b;M<S;M+=3){const w=h.getX(M),D=h.getX(M+1),C=h.getX(M+2);l=wu(this,d,e,r,g,v,p,w,D,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,b=_.length;E<b;E++){const M=_[E],S=d[M.materialIndex],w=Math.max(M.start,y.start),D=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let C=w,F=D;C<F;C+=3){const H=C,U=C+1,P=C+2;l=wu(this,S,e,r,g,v,p,H,U,P),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(m.count,y.start+y.count);for(let M=E,S=b;M<S;M+=3){const w=M,D=M+1,C=M+2;l=wu(this,d,e,r,g,v,p,w,D,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function qM(s,e,i,r,l,u,d,h){let m;if(e.side===mi?m=r.intersectTriangle(d,u,l,!0,h):m=r.intersectTriangle(l,u,d,e.side===Ls,h),m===null)return null;Ru.copy(h),Ru.applyMatrix4(s.matrixWorld);const g=i.ray.origin.distanceTo(Ru);return g<i.near||g>i.far?null:{distance:g,point:Ru.clone(),object:s}}function wu(s,e,i,r,l,u,d,h,m,g){s.getVertexPosition(h,Tu),s.getVertexPosition(m,bu),s.getVertexPosition(g,Au);const v=qM(s,e,i,r,Tu,bu,Au,t_);if(v){const p=new lt;Ki.getBarycoord(t_,Tu,bu,Au,p),l&&(v.uv=Ki.getInterpolatedAttribute(l,h,m,g,p,new ge)),u&&(v.uv1=Ki.getInterpolatedAttribute(u,h,m,g,p,new ge)),d&&(v.normal=Ki.getInterpolatedAttribute(d,h,m,g,p,new lt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:m,c:g,normal:new lt,materialIndex:0};Ki.getNormal(Tu,bu,Au,_.normal),v.face=_,v.barycoord=p}return v}class Gl extends Wa{constructor(e=1,i=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],g=[],v=[],p=[];let _=0,y=0;E("z","y","x",-1,-1,r,i,e,d,u,0),E("z","y","x",1,-1,r,i,-e,d,u,1),E("x","z","y",1,1,e,r,i,l,d,2),E("x","z","y",1,-1,e,r,-i,l,d,3),E("x","y","z",1,-1,e,i,r,l,u,4),E("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(m),this.setAttribute("position",new Un(g,3)),this.setAttribute("normal",new Un(v,3)),this.setAttribute("uv",new Un(p,2));function E(b,M,S,w,D,C,F,H,U,P,A){const T=C/U,z=F/P,j=C/2,q=F/2,Y=H/2,Q=U+1,B=P+1;let G=0,k=0;const ft=new lt;for(let yt=0;yt<B;yt++){const zt=yt*z-q;for(let ae=0;ae<Q;ae++){const Le=ae*T-j;ft[b]=Le*w,ft[M]=zt*D,ft[S]=Y,g.push(ft.x,ft.y,ft.z),ft[b]=0,ft[M]=0,ft[S]=H>0?1:-1,v.push(ft.x,ft.y,ft.z),p.push(ae/U),p.push(1-yt/P),G+=1}}for(let yt=0;yt<P;yt++)for(let zt=0;zt<U;zt++){const ae=_+zt+Q*yt,Le=_+zt+Q*(yt+1),O=_+(zt+1)+Q*(yt+1),tt=_+(zt+1)+Q*yt;m.push(ae,Le,tt),m.push(Le,O,tt),k+=6}h.addGroup(y,k,A),y+=k,_+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function ci(s){const e={};for(let i=0;i<s.length;i++){const r=Ao(s[i]);for(const l in r)e[l]=r[l]}return e}function XM(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function o2(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}const WM={clone:Ao,merge:ci};var YM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends Qu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YM,this.fragmentShader=ZM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=XM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class l2 extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Ga}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cs=new lt,e_=new ge,n_=new ge;class Ii extends l2{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,i){return this.getViewBounds(e,e_,n_),i.subVectors(n_,e_)}setViewOffset(e,i,r,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Dl*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*r/g,l*=d.width/m,r*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ho=-90,po=1;class jM extends Ci{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ii(ho,po,e,i);l.layers=this.layers,this.add(l);const u=new Ii(ho,po,e,i);u.layers=this.layers,this.add(u);const d=new Ii(ho,po,e,i);d.layers=this.layers,this.add(d);const h=new Ii(ho,po,e,i);h.layers=this.layers,this.add(h);const m=new Ii(ho,po,e,i);m.layers=this.layers,this.add(m);const g=new Ii(ho,po,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,d,h,m]=i;for(const g of i)this.remove(g);if(e===Ga)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Wu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,g,v]=this.children,p=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,u),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(p,_,y),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class c2 extends Gn{constructor(e=[],i=Eo,r,l,u,d,h,m,g,v){super(e,i,r,l,u,d,h,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class QM extends pr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new c2(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qe}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Gl(5,5,5),u=new $i({name:"CubemapFromEquirect",uniforms:Ao(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:mi,blending:Ds});u.uniforms.tEquirect.value=i;const d=new Hi(l,u),h=i.minFilter;return i.minFilter===Ha&&(i.minFilter=Qe),new jM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(u)}}class Du extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KM={type:"move"};class t0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Du,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Du,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Du,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const b of e.hand.values()){const M=i.getJointPose(b,r),S=this._getHandJoint(g,b);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],_=v.position.distanceTo(p.position),y=.02,E=.005;g.inputState.pinching&&_>y+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=y-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(KM)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Du;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class u2 extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xa,this.environmentIntensity=1,this.environmentRotation=new Xa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class i_ extends Gn{constructor(e=null,i=1,r=1,l,u,d,h,m,g=Ai,v=Ai,p,_){super(null,d,h,m,g,v,l,u,p,_),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const e0=new lt,JM=new lt,$M=new ve;class cr{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=e0.subVectors(r,i).cross(JM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(e0),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||$M.getNormalMatrix(e),l=this.coplanarPoint(e0).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rr=new hp,Uu=new lt;class f2{constructor(e=new cr,i=new cr,r=new cr,l=new cr,u=new cr,d=new cr){this.planes=[e,i,r,l,u,d]}set(e,i,r,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ga){const r=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],m=l[3],g=l[4],v=l[5],p=l[6],_=l[7],y=l[8],E=l[9],b=l[10],M=l[11],S=l[12],w=l[13],D=l[14],C=l[15];if(r[0].setComponents(m-u,_-g,M-y,C-S).normalize(),r[1].setComponents(m+u,_+g,M+y,C+S).normalize(),r[2].setComponents(m+d,_+v,M+E,C+w).normalize(),r[3].setComponents(m-d,_-v,M-E,C-w).normalize(),r[4].setComponents(m-h,_-p,M-b,C-D).normalize(),i===Ga)r[5].setComponents(m+h,_+p,M+b,C+D).normalize();else if(i===Wu)r[5].setComponents(h,p,b,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),rr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Uu.x=l.normal.x>0?e.max.x:e.min.x,Uu.y=l.normal.y>0?e.max.y:e.min.y,Uu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Uu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tE extends Gn{constructor(e,i,r,l,u=Qe,d=Qe,h,m,g){super(e,i,r,l,u,d,h,m,g),this.isVideoTexture=!0,this.generateMipmaps=!1;const v=this;function p(){v.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class h2 extends Gn{constructor(e,i,r,l,u,d,h,m,g){super(e,i,r,l,u,d,h,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class d2 extends Gn{constructor(e,i,r=dr,l,u,d,h=Ai,m=Ai,g,v=Ol){if(v!==Ol&&v!==Pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,u,d,h,m,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class eE{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),u=0;i.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),u+=r.distanceTo(l),i.push(u),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const u=r.length;let d;i?d=i:d=e*r[u-1];let h=0,m=u-1,g;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),g=r[l]-d,g<0)h=l+1;else if(g>0)m=l-1;else{m=l;break}if(l=m,r[l]===d)return l/(u-1);const v=r[l],_=r[l+1]-v,y=(d-v)/_;return(l+y)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const d=this.getPoint(l),h=this.getPoint(u),m=i||(d.isVector2?new ge:new lt);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new lt,l=[],u=[],d=[],h=new lt,m=new _n;for(let y=0;y<=e;y++){const E=y/e;l[y]=this.getTangentAt(E,new lt)}u[0]=new lt,d[0]=new lt;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),p=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,r.set(1,0,0)),p<=g&&(g=p,r.set(0,1,0)),_<=g&&r.set(0,0,1),h.crossVectors(l[0],r).normalize(),u[0].crossVectors(l[0],h),d[0].crossVectors(l[0],u[0]);for(let y=1;y<=e;y++){if(u[y]=u[y-1].clone(),d[y]=d[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(Ee(l[y-1].dot(l[y]),-1,1));u[y].applyMatrix4(m.makeRotationAxis(h,E))}d[y].crossVectors(l[y],u[y])}if(i===!0){let y=Math.acos(Ee(u[0].dot(u[e]),-1,1));y/=e,l[0].dot(h.crossVectors(u[0],u[e]))>0&&(y=-y);for(let E=1;E<=e;E++)u[E].applyMatrix4(m.makeRotationAxis(l[E],y*E)),d[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function dp(){let s=0,e=0,i=0,r=0;function l(u,d,h,m){s=u,e=h,i=-3*u+3*d-2*h-m,r=2*u-2*d+h+m}return{initCatmullRom:function(u,d,h,m,g){l(d,h,g*(h-u),g*(m-d))},initNonuniformCatmullRom:function(u,d,h,m,g,v,p){let _=(d-u)/g-(h-u)/(g+v)+(h-d)/v,y=(h-d)/v-(m-d)/(v+p)+(m-h)/p;_*=v,y*=v,l(d,h,_,y)},calc:function(u){const d=u*u,h=d*u;return s+e*u+i*d+r*h}}}const Lu=new lt,n0=new dp,i0=new dp,a0=new dp;class nE extends eE{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new lt){const r=i,l=this.points,u=l.length,d=(u-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/u)+1)*u:m===0&&h===u-1&&(h=u-2,m=1);let g,v;this.closed||h>0?g=l[(h-1)%u]:(Lu.subVectors(l[0],l[1]).add(l[0]),g=Lu);const p=l[h%u],_=l[(h+1)%u];if(this.closed||h+2<u?v=l[(h+2)%u]:(Lu.subVectors(l[u-1],l[u-2]).add(l[u-1]),v=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(p),y),b=Math.pow(p.distanceToSquared(_),y),M=Math.pow(_.distanceToSquared(v),y);b<1e-4&&(b=1),E<1e-4&&(E=b),M<1e-4&&(M=b),n0.initNonuniformCatmullRom(g.x,p.x,_.x,v.x,E,b,M),i0.initNonuniformCatmullRom(g.y,p.y,_.y,v.y,E,b,M),a0.initNonuniformCatmullRom(g.z,p.z,_.z,v.z,E,b,M)}else this.curveType==="catmullrom"&&(n0.initCatmullRom(g.x,p.x,_.x,v.x,this.tension),i0.initCatmullRom(g.y,p.y,_.y,v.y,this.tension),a0.initCatmullRom(g.z,p.z,_.z,v.z,this.tension));return r.set(n0.calc(m),i0.calc(m),a0.calc(m)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new lt().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class kl extends Wa{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(r),m=Math.floor(l),g=h+1,v=m+1,p=e/h,_=i/m,y=[],E=[],b=[],M=[];for(let S=0;S<v;S++){const w=S*_-d;for(let D=0;D<g;D++){const C=D*p-u;E.push(C,-w,0),b.push(0,0,1),M.push(D/h),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let w=0;w<h;w++){const D=w+g*S,C=w+g*(S+1),F=w+1+g*(S+1),H=w+1+g*S;y.push(D,C,H),y.push(C,F,H)}this.setIndex(y),this.setAttribute("position",new Un(E,3)),this.setAttribute("normal",new Un(b,3)),this.setAttribute("uv",new Un(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.width,e.height,e.widthSegments,e.heightSegments)}}class iE extends Qu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class aE extends Qu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const a_={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class sE{constructor(e,i,r){const l=this;let u=!1,d=0,h=0,m;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.itemStart=function(v){h++,u===!1&&l.onStart!==void 0&&l.onStart(v,d,h),u=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,p){return g.push(v,p),this},this.removeHandler=function(v){const p=g.indexOf(v);return p!==-1&&g.splice(p,2),this},this.getHandler=function(v){for(let p=0,_=g.length;p<_;p+=2){const y=g[p],E=g[p+1];if(y.global&&(y.lastIndex=0),y.test(v))return E}return null}}}const rE=new sE;class pp{constructor(e){this.manager=e!==void 0?e:rE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,u){r.load(e,l,i,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}pp.DEFAULT_MATERIAL_NAME="__DEFAULT";class oE extends pp{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,d=a_.get(e);if(d!==void 0)return u.manager.itemStart(e),setTimeout(function(){i&&i(d),u.manager.itemEnd(e)},0),d;const h=Bl("img");function m(){v(),a_.add(e,this),i&&i(this),u.manager.itemEnd(e)}function g(p){v(),l&&l(p),u.manager.itemError(e),u.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),u.manager.itemStart(e),h.src=e,h}}class lE extends pp{constructor(e){super(e)}load(e,i,r,l){const u=new Gn,d=new oE(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},r,l),u}}class p2 extends l2{constructor(e=-1,i=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class cE extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class uE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=s_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=s_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function s_(){return performance.now()}function r_(s,e,i,r){const l=fE(r);switch(i){case W_:return s*e;case Z_:return s*e;case j_:return s*e*2;case Q_:return s*e/l.components*l.byteLength;case op:return s*e/l.components*l.byteLength;case K_:return s*e*2/l.components*l.byteLength;case lp:return s*e*2/l.components*l.byteLength;case Y_:return s*e*3/l.components*l.byteLength;case Ji:return s*e*4/l.components*l.byteLength;case cp:return s*e*4/l.components*l.byteLength;case Fu:case Iu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Vu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case D0:case L0:return Math.max(s,16)*Math.max(e,8)/4;case w0:case U0:return Math.max(s,8)*Math.max(e,8)/2;case N0:case O0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case P0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case z0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case B0:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case F0:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case I0:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case H0:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case V0:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case G0:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case k0:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case q0:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case X0:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case W0:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Y0:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Z0:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case j0:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Q0:case K0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case J_:case J0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $0:case tp:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fE(s){switch(s){case qa:case k_:return{byteLength:1,components:1};case Ll:case q_:case Il:return{byteLength:2,components:1};case sp:case rp:return{byteLength:2,components:4};case dr:case ap:case Va:return{byteLength:4,components:1};case X_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ip}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ip);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function m2(){let s=null,e=!1,i=null,r=null;function l(u,d){i(u,d),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){s=u}}}function hE(s){const e=new WeakMap;function i(h,m){const g=h.array,v=h.usage,p=g.byteLength,_=s.createBuffer();s.bindBuffer(m,_),s.bufferData(m,g,v),h.onUploadCallback();let y;if(g instanceof Float32Array)y=s.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=s.SHORT;else if(g instanceof Uint32Array)y=s.UNSIGNED_INT;else if(g instanceof Int32Array)y=s.INT;else if(g instanceof Int8Array)y=s.BYTE;else if(g instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,m,g){const v=m.array,p=m.updateRanges;if(s.bindBuffer(g,h),p.length===0)s.bufferSubData(g,0,v);else{p.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<p.length;y++){const E=p[_],b=p[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++_,p[_]=b)}p.length=_+1;for(let y=0,E=p.length;y<E;y++){const b=p[y];s.bufferSubData(g,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,m),g.version=h.version}}return{get:l,remove:u,update:d}}var dE=`#ifdef USE_ALPHAHASH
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
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,rT=`ToonMaterial material;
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
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
}`,xe={alphahash_fragment:dE,alphahash_pars_fragment:pE,alphamap_fragment:mE,alphamap_pars_fragment:gE,alphatest_fragment:vE,alphatest_pars_fragment:_E,aomap_fragment:xE,aomap_pars_fragment:yE,batching_pars_vertex:SE,batching_vertex:ME,begin_vertex:EE,beginnormal_vertex:TE,bsdfs:bE,iridescence_fragment:AE,bumpmap_pars_fragment:CE,clipping_planes_fragment:RE,clipping_planes_pars_fragment:wE,clipping_planes_pars_vertex:DE,clipping_planes_vertex:UE,color_fragment:LE,color_pars_fragment:NE,color_pars_vertex:OE,color_vertex:PE,common:zE,cube_uv_reflection_fragment:BE,defaultnormal_vertex:FE,displacementmap_pars_vertex:IE,displacementmap_vertex:HE,emissivemap_fragment:VE,emissivemap_pars_fragment:GE,colorspace_fragment:kE,colorspace_pars_fragment:qE,envmap_fragment:XE,envmap_common_pars_fragment:WE,envmap_pars_fragment:YE,envmap_pars_vertex:ZE,envmap_physical_pars_fragment:sT,envmap_vertex:jE,fog_vertex:QE,fog_pars_vertex:KE,fog_fragment:JE,fog_pars_fragment:$E,gradientmap_pars_fragment:tT,lightmap_pars_fragment:eT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:aT,lights_toon_fragment:rT,lights_toon_pars_fragment:oT,lights_phong_fragment:lT,lights_phong_pars_fragment:cT,lights_physical_fragment:uT,lights_physical_pars_fragment:fT,lights_fragment_begin:hT,lights_fragment_maps:dT,lights_fragment_end:pT,logdepthbuf_fragment:mT,logdepthbuf_pars_fragment:gT,logdepthbuf_pars_vertex:vT,logdepthbuf_vertex:_T,map_fragment:xT,map_pars_fragment:yT,map_particle_fragment:ST,map_particle_pars_fragment:MT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:TT,morphinstance_vertex:bT,morphcolor_vertex:AT,morphnormal_vertex:CT,morphtarget_pars_vertex:RT,morphtarget_vertex:wT,normal_fragment_begin:DT,normal_fragment_maps:UT,normal_pars_fragment:LT,normal_pars_vertex:NT,normal_vertex:OT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:BT,clearcoat_pars_fragment:FT,iridescence_pars_fragment:IT,opaque_fragment:HT,packing:VT,premultiplied_alpha_fragment:GT,project_vertex:kT,dithering_fragment:qT,dithering_pars_fragment:XT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:YT,shadowmap_pars_fragment:ZT,shadowmap_pars_vertex:jT,shadowmap_vertex:QT,shadowmask_pars_fragment:KT,skinbase_vertex:JT,skinning_pars_vertex:$T,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:sb,transmission_fragment:rb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:fb,background_vert:hb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:vb,depth_vert:_b,depth_frag:xb,distanceRGBA_vert:yb,distanceRGBA_frag:Sb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:bb,meshbasic_vert:Ab,meshbasic_frag:Cb,meshlambert_vert:Rb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Ub,meshnormal_vert:Lb,meshnormal_frag:Nb,meshphong_vert:Ob,meshphong_frag:Pb,meshphysical_vert:zb,meshphysical_frag:Bb,meshtoon_vert:Fb,meshtoon_frag:Ib,points_vert:Hb,points_frag:Vb,shadow_vert:Gb,shadow_frag:kb,sprite_vert:qb,sprite_frag:Xb},Bt={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ha={basic:{uniforms:ci([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:ci([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ke(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:ci([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:ci([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:ci([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ke(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:ci([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:ci([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:ci([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:ci([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:ci([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:ci([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:ci([Bt.common,Bt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:ci([Bt.lights,Bt.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ha.physical={uniforms:ci([ha.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Nu={r:0,b:0,g:0},or=new Xa,Wb=new _n;function Yb(s,e,i,r,l,u,d){const h=new Ke(0);let m=u===!0?0:1,g,v,p=null,_=0,y=null;function E(D){let C=D.isScene===!0?D.background:null;return C&&C.isTexture&&(C=(D.backgroundBlurriness>0?i:e).get(C)),C}function b(D){let C=!1;const F=E(D);F===null?S(h,m):F&&F.isColor&&(S(F,1),C=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(D,C){const F=E(C);F&&(F.isCubeTexture||F.mapping===ju)?(v===void 0&&(v=new Hi(new Gl(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Ao(ha.backgroundCube.uniforms),vertexShader:ha.backgroundCube.vertexShader,fragmentShader:ha.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),or.copy(C.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(or)),v.material.toneMapped=Fe.getTransfer(F.colorSpace)!==Ze,(p!==F||_!==F.version||y!==s.toneMapping)&&(v.material.needsUpdate=!0,p=F,_=F.version,y=s.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(g===void 0&&(g=new Hi(new kl(2,2),new $i({name:"BackgroundMaterial",uniforms:Ao(ha.background.uniforms),vertexShader:ha.background.vertexShader,fragmentShader:ha.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=F,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.toneMapped=Fe.getTransfer(F.colorSpace)!==Ze,F.matrixAutoUpdate===!0&&F.updateMatrix(),g.material.uniforms.uvTransform.value.copy(F.matrix),(p!==F||_!==F.version||y!==s.toneMapping)&&(g.material.needsUpdate=!0,p=F,_=F.version,y=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function S(D,C){D.getRGB(Nu,o2(s)),r.buffers.color.setClear(Nu.r,Nu.g,Nu.b,C,d)}function w(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,C=1){h.set(D),m=C,S(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(D){m=D,S(h,m)},render:b,addToRenderList:M,dispose:w}}function Zb(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=_(null);let u=l,d=!1;function h(T,z,j,q,Y){let Q=!1;const B=p(q,j,z);u!==B&&(u=B,g(u.object)),Q=y(T,q,j,Y),Q&&E(T,q,j,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,C(T,z,j,q),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function m(){return s.createVertexArray()}function g(T){return s.bindVertexArray(T)}function v(T){return s.deleteVertexArray(T)}function p(T,z,j){const q=j.wireframe===!0;let Y=r[T.id];Y===void 0&&(Y={},r[T.id]=Y);let Q=Y[z.id];Q===void 0&&(Q={},Y[z.id]=Q);let B=Q[q];return B===void 0&&(B=_(m()),Q[q]=B),B}function _(T){const z=[],j=[],q=[];for(let Y=0;Y<i;Y++)z[Y]=0,j[Y]=0,q[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:j,attributeDivisors:q,object:T,attributes:{},index:null}}function y(T,z,j,q){const Y=u.attributes,Q=z.attributes;let B=0;const G=j.getAttributes();for(const k in G)if(G[k].location>=0){const yt=Y[k];let zt=Q[k];if(zt===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(zt=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(zt=T.instanceColor)),yt===void 0||yt.attribute!==zt||zt&&yt.data!==zt.data)return!0;B++}return u.attributesNum!==B||u.index!==q}function E(T,z,j,q){const Y={},Q=z.attributes;let B=0;const G=j.getAttributes();for(const k in G)if(G[k].location>=0){let yt=Q[k];yt===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor));const zt={};zt.attribute=yt,yt&&yt.data&&(zt.data=yt.data),Y[k]=zt,B++}u.attributes=Y,u.attributesNum=B,u.index=q}function b(){const T=u.newAttributes;for(let z=0,j=T.length;z<j;z++)T[z]=0}function M(T){S(T,0)}function S(T,z){const j=u.newAttributes,q=u.enabledAttributes,Y=u.attributeDivisors;j[T]=1,q[T]===0&&(s.enableVertexAttribArray(T),q[T]=1),Y[T]!==z&&(s.vertexAttribDivisor(T,z),Y[T]=z)}function w(){const T=u.newAttributes,z=u.enabledAttributes;for(let j=0,q=z.length;j<q;j++)z[j]!==T[j]&&(s.disableVertexAttribArray(j),z[j]=0)}function D(T,z,j,q,Y,Q,B){B===!0?s.vertexAttribIPointer(T,z,j,Y,Q):s.vertexAttribPointer(T,z,j,q,Y,Q)}function C(T,z,j,q){b();const Y=q.attributes,Q=j.getAttributes(),B=z.defaultAttributeValues;for(const G in Q){const k=Q[G];if(k.location>=0){let ft=Y[G];if(ft===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ft=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ft=T.instanceColor)),ft!==void 0){const yt=ft.normalized,zt=ft.itemSize,ae=e.get(ft);if(ae===void 0)continue;const Le=ae.buffer,O=ae.type,tt=ae.bytesPerElement,_t=O===s.INT||O===s.UNSIGNED_INT||ft.gpuType===ap;if(ft.isInterleavedBufferAttribute){const dt=ft.data,Rt=dt.stride,Yt=ft.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<k.locationSize;Ot++)S(k.location+Ot,dt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)M(k.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Ot=0;Ot<k.locationSize;Ot++)D(k.location+Ot,zt/k.locationSize,O,yt,Rt*tt,(Yt+zt/k.locationSize*Ot)*tt,_t)}else{if(ft.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)S(k.location+dt,ft.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let dt=0;dt<k.locationSize;dt++)M(k.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let dt=0;dt<k.locationSize;dt++)D(k.location+dt,zt/k.locationSize,O,yt,zt*tt,zt/k.locationSize*dt*tt,_t)}}else if(B!==void 0){const yt=B[G];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(k.location,yt);break;case 3:s.vertexAttrib3fv(k.location,yt);break;case 4:s.vertexAttrib4fv(k.location,yt);break;default:s.vertexAttrib1fv(k.location,yt)}}}}w()}function F(){P();for(const T in r){const z=r[T];for(const j in z){const q=z[j];for(const Y in q)v(q[Y].object),delete q[Y];delete z[j]}delete r[T]}}function H(T){if(r[T.id]===void 0)return;const z=r[T.id];for(const j in z){const q=z[j];for(const Y in q)v(q[Y].object),delete q[Y];delete z[j]}delete r[T.id]}function U(T){for(const z in r){const j=r[z];if(j[T.id]===void 0)continue;const q=j[T.id];for(const Y in q)v(q[Y].object),delete q[Y];delete j[T.id]}}function P(){A(),d=!0,u!==l&&(u=l,g(u.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:P,resetDefaultState:A,dispose:F,releaseStatesOfGeometry:H,releaseStatesOfProgram:U,initAttributes:b,enableAttribute:M,disableUnusedAttributes:w}}function jb(s,e,i){let r;function l(g){r=g}function u(g,v){s.drawArrays(r,g,v),i.update(v,r,1)}function d(g,v,p){p!==0&&(s.drawArraysInstanced(r,g,v,p),i.update(v,r,p))}function h(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,p);let y=0;for(let E=0;E<p;E++)y+=v[E];i.update(y,r,1)}function m(g,v,p,_){if(p===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<g.length;E++)d(g[E],v[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(r,g,0,v,0,_,0,p);let E=0;for(let b=0;b<p;b++)E+=v[b]*_[b];i.update(E,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Qb(s,e,i,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(U){return!(U!==Ji&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const P=U===Il&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==qa&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Va&&!P)}function m(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,H=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:C,vertexTextures:F,maxSamples:H}}function Kb(s){const e=this;let i=null,r=0,l=!1,u=!1;const d=new cr,h=new ve,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const y=p.length!==0||_||r!==0||l;return l=_,r=p.length,y},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(p,_){i=v(p,_,0)},this.setState=function(p,_,y){const E=p.clippingPlanes,b=p.clipIntersection,M=p.clipShadows,S=s.get(p);if(!l||E===null||E.length===0||u&&!M)u?v(null):g();else{const w=u?0:r,D=w*4;let C=S.clippingState||null;m.value=C,C=v(E,_,D,y);for(let F=0;F!==D;++F)C[F]=i[F];S.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,_,y,E){const b=p!==null?p.length:0;let M=null;if(b!==0){if(M=m.value,E!==!0||M===null){const S=y+b*4,w=_.matrixWorldInverse;h.getNormalMatrix(w),(M===null||M.length<S)&&(M=new Float32Array(S));for(let D=0,C=y;D!==b;++D,C+=4)d.copy(p[D]).applyMatrix4(w,h),d.normal.toArray(M,C),M[C+3]=d.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,M}}function Jb(s){let e=new WeakMap;function i(d,h){return h===b0?d.mapping=Eo:h===A0&&(d.mapping=To),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===b0||h===A0)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new QM(m.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}const vo=4,o_=[.125,.215,.35,.446,.526,.582],hr=20,s0=new p2,l_=new Ke;let r0=null,o0=0,l0=0,c0=!1;const ur=(1+Math.sqrt(5))/2,mo=1/ur,c_=[new lt(-ur,mo,0),new lt(ur,mo,0),new lt(-mo,0,ur),new lt(mo,0,ur),new lt(0,ur,-mo),new lt(0,ur,mo),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],$b=new lt;class u_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,u={}){const{size:d=256,position:h=$b}=u;r0=this._renderer.getRenderTarget(),o0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(r0,o0,l0),this._renderer.xr.enabled=c0,e.scissorTest=!1,Ou(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Eo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),r0=this._renderer.getRenderTarget(),o0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Il,format:Ji,colorSpace:bo,depthBuffer:!1},l=f_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=f_(e,i,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t3(u)),this._blurMaterial=e3(u,e,i)}return l}_compileMaterial(e){const i=new Hi(this._lodPlanes[0],e);this._renderer.compile(i,s0)}_sceneToCubeUV(e,i,r,l,u){const m=new Ii(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,y=p.toneMapping;p.getClearColor(l_),p.toneMapping=Us,p.autoClear=!1;const E=new a2({name:"PMREM.Background",side:mi,depthWrite:!1,depthTest:!1}),b=new Hi(new Gl,E);let M=!1;const S=e.background;S?S.isColor&&(E.color.copy(S),e.background=null,M=!0):(E.color.copy(l_),M=!0);for(let w=0;w<6;w++){const D=w%3;D===0?(m.up.set(0,g[w],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[w],u.y,u.z)):D===1?(m.up.set(0,0,g[w]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[w],u.z)):(m.up.set(0,g[w],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[w]));const C=this._cubeSize;Ou(l,D*C,w>2?C:0,C,C),p.setRenderTarget(l),M&&p.render(b,m),p.render(e,m)}b.geometry.dispose(),b.material.dispose(),p.toneMapping=y,p.autoClear=_,e.background=S}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Eo||e.mapping===To;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=d_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new Hi(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;Ou(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,s0)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=c_[(l-u-1)%c_.length];this._blur(e,u-1,u,d,h)}i.autoClear=r}_blur(e,i,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,d,h){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Hi(this._lodPlanes[l],g),_=g.uniforms,y=this._sizeLods[r]-1,E=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*hr-1),b=u/E,M=isFinite(u)?1+Math.floor(v*b):hr;M>hr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${hr}`);const S=[];let w=0;for(let U=0;U<hr;++U){const P=U/b,A=Math.exp(-P*P/2);S.push(A),U===0?w+=A:U<M&&(w+=2*A)}for(let U=0;U<S.length;U++)S[U]=S[U]/w;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:D}=this;_.dTheta.value=E,_.mipInt.value=D-r;const C=this._sizeLods[l],F=3*C*(l>D-vo?l-D+vo:0),H=4*(this._cubeSize-C);Ou(i,F,H,3*C,2*C),m.setRenderTarget(i),m.render(p,s0)}}function t3(s){const e=[],i=[],r=[];let l=s;const u=s-vo+1+o_.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>s-vo?m=o_[d-s+vo-1]:d===0&&(m=0),r.push(m);const g=1/(h-2),v=-g,p=1+g,_=[v,v,p,v,p,p,v,v,p,p,v,p],y=6,E=6,b=3,M=2,S=1,w=new Float32Array(b*E*y),D=new Float32Array(M*E*y),C=new Float32Array(S*E*y);for(let H=0;H<y;H++){const U=H%3*2/3-1,P=H>2?0:-1,A=[U,P,0,U+2/3,P,0,U+2/3,P+1,0,U,P,0,U+2/3,P+1,0,U,P+1,0];w.set(A,b*E*H),D.set(_,M*E*H);const T=[H,H,H,H,H,H];C.set(T,S*E*H)}const F=new Wa;F.setAttribute("position",new pa(w,b)),F.setAttribute("uv",new pa(D,M)),F.setAttribute("faceIndex",new pa(C,S)),e.push(F),l>vo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function f_(s,e,i){const r=new pr(s,e,i);return r.texture.mapping=ju,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ou(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function e3(s,e,i){const r=new Float32Array(hr),l=new lt(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:mp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function h_(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function d_(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function mp(){return`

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
	`}function n3(s){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const m=h.mapping,g=m===b0||m===A0,v=m===Eo||m===To;if(g||v){let p=e.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new u_(s)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new u_(s)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function l(h){let m=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&m++;return m===g}function u(h){const m=h.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function i3(s){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&ku("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function a3(s,e,i,r){const l={},u=new WeakMap;function d(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const y=u.get(_);y&&(e.remove(y),u.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(p,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(p){const _=p.attributes;for(const y in _)e.update(_[y],s.ARRAY_BUFFER)}function g(p){const _=[],y=p.index,E=p.attributes.position;let b=0;if(y!==null){const w=y.array;b=y.version;for(let D=0,C=w.length;D<C;D+=3){const F=w[D+0],H=w[D+1],U=w[D+2];_.push(F,H,H,U,U,F)}}else if(E!==void 0){const w=E.array;b=E.version;for(let D=0,C=w.length/3-1;D<C;D+=3){const F=D+0,H=D+1,U=D+2;_.push(F,H,H,U,U,F)}}else return;const M=new(t2(_)?r2:s2)(_,1);M.version=b;const S=u.get(p);S&&e.remove(S),u.set(p,M)}function v(p){const _=u.get(p);if(_){const y=p.index;y!==null&&_.version<y.version&&g(p)}else g(p);return u.get(p)}return{get:h,update:m,getWireframeAttribute:v}}function s3(s,e,i){let r;function l(_){r=_}let u,d;function h(_){u=_.type,d=_.bytesPerElement}function m(_,y){s.drawElements(r,y,u,_*d),i.update(y,r,1)}function g(_,y,E){E!==0&&(s.drawElementsInstanced(r,y,u,_*d,E),i.update(y,r,E))}function v(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,u,_,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,r,1)}function p(_,y,E,b){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)g(_[S]/d,y[S],b[S]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,u,_,0,b,0,E);let S=0;for(let w=0;w<E;w++)S+=y[w]*b[w];i.update(S,r,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function r3(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=h*(u/3);break;case s.LINES:i.lines+=h*(u/2);break;case s.LINE_STRIP:i.lines+=h*(u-1);break;case s.LINE_LOOP:i.lines+=h*u;break;case s.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function o3(s,e,i){const r=new WeakMap,l=new pn;function u(d,h,m){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let _=r.get(h);if(_===void 0||_.count!==p){let T=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",T)};var y=T;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let C=0;E===!0&&(C=1),b===!0&&(C=2),M===!0&&(C=3);let F=h.attributes.position.count*C,H=1;F>e.maxTextureSize&&(H=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const U=new Float32Array(F*H*4*p),P=new e2(U,F,H,p);P.type=Va,P.needsUpdate=!0;const A=C*4;for(let z=0;z<p;z++){const j=S[z],q=w[z],Y=D[z],Q=F*H*4*z;for(let B=0;B<j.count;B++){const G=B*A;E===!0&&(l.fromBufferAttribute(j,B),U[Q+G+0]=l.x,U[Q+G+1]=l.y,U[Q+G+2]=l.z,U[Q+G+3]=0),b===!0&&(l.fromBufferAttribute(q,B),U[Q+G+4]=l.x,U[Q+G+5]=l.y,U[Q+G+6]=l.z,U[Q+G+7]=0),M===!0&&(l.fromBufferAttribute(Y,B),U[Q+G+8]=l.x,U[Q+G+9]=l.y,U[Q+G+10]=l.z,U[Q+G+11]=Y.itemSize===4?l.w:1)}}_={count:p,texture:P,size:new ge(F,H)},r.set(h,_),h.addEventListener("dispose",T)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const b=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(s,"morphTargetBaseInfluence",b),m.getUniforms().setValue(s,"morphTargetInfluences",g)}m.getUniforms().setValue(s,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:u}}function l3(s,e,i,r){let l=new WeakMap;function u(m){const g=r.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==g&&(i.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,s.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return p}function d(){l=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:d}}const g2=new Gn,p_=new d2(1,1),v2=new e2,_2=new LM,x2=new c2,m_=[],g_=[],v_=new Float32Array(16),__=new Float32Array(9),x_=new Float32Array(4);function wo(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let u=m_[l];if(u===void 0&&(u=new Float32Array(l),m_[l]=u),e!==0){r.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,s[d].toArray(u,h)}return u}function Ln(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function Nn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function Ku(s,e){let i=g_[e];i===void 0&&(i=new Int32Array(e),g_[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function c3(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function u3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;s.uniform2fv(this.addr,e),Nn(i,e)}}function f3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Ln(i,e))return;s.uniform3fv(this.addr,e),Nn(i,e)}}function h3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;s.uniform4fv(this.addr,e),Nn(i,e)}}function d3(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ln(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nn(i,e)}else{if(Ln(i,r))return;x_.set(r),s.uniformMatrix2fv(this.addr,!1,x_),Nn(i,r)}}function p3(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ln(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nn(i,e)}else{if(Ln(i,r))return;__.set(r),s.uniformMatrix3fv(this.addr,!1,__),Nn(i,r)}}function m3(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Ln(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nn(i,e)}else{if(Ln(i,r))return;v_.set(r),s.uniformMatrix4fv(this.addr,!1,v_),Nn(i,r)}}function g3(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function v3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;s.uniform2iv(this.addr,e),Nn(i,e)}}function _3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ln(i,e))return;s.uniform3iv(this.addr,e),Nn(i,e)}}function x3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;s.uniform4iv(this.addr,e),Nn(i,e)}}function y3(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function S3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;s.uniform2uiv(this.addr,e),Nn(i,e)}}function M3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ln(i,e))return;s.uniform3uiv(this.addr,e),Nn(i,e)}}function E3(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;s.uniform4uiv(this.addr,e),Nn(i,e)}}function T3(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(p_.compareFunction=$_,u=p_):u=g2,i.setTexture2D(e||u,l)}function b3(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||_2,l)}function A3(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||x2,l)}function C3(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||v2,l)}function R3(s){switch(s){case 5126:return c3;case 35664:return u3;case 35665:return f3;case 35666:return h3;case 35674:return d3;case 35675:return p3;case 35676:return m3;case 5124:case 35670:return g3;case 35667:case 35671:return v3;case 35668:case 35672:return _3;case 35669:case 35673:return x3;case 5125:return y3;case 36294:return S3;case 36295:return M3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return A3;case 36289:case 36303:case 36311:case 36292:return C3}}function w3(s,e){s.uniform1fv(this.addr,e)}function D3(s,e){const i=wo(e,this.size,2);s.uniform2fv(this.addr,i)}function U3(s,e){const i=wo(e,this.size,3);s.uniform3fv(this.addr,i)}function L3(s,e){const i=wo(e,this.size,4);s.uniform4fv(this.addr,i)}function N3(s,e){const i=wo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function O3(s,e){const i=wo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function P3(s,e){const i=wo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function z3(s,e){s.uniform1iv(this.addr,e)}function B3(s,e){s.uniform2iv(this.addr,e)}function F3(s,e){s.uniform3iv(this.addr,e)}function I3(s,e){s.uniform4iv(this.addr,e)}function H3(s,e){s.uniform1uiv(this.addr,e)}function V3(s,e){s.uniform2uiv(this.addr,e)}function G3(s,e){s.uniform3uiv(this.addr,e)}function k3(s,e){s.uniform4uiv(this.addr,e)}function q3(s,e,i){const r=this.cache,l=e.length,u=Ku(i,l);Ln(r,u)||(s.uniform1iv(this.addr,u),Nn(r,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||g2,u[d])}function X3(s,e,i){const r=this.cache,l=e.length,u=Ku(i,l);Ln(r,u)||(s.uniform1iv(this.addr,u),Nn(r,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||_2,u[d])}function W3(s,e,i){const r=this.cache,l=e.length,u=Ku(i,l);Ln(r,u)||(s.uniform1iv(this.addr,u),Nn(r,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||x2,u[d])}function Y3(s,e,i){const r=this.cache,l=e.length,u=Ku(i,l);Ln(r,u)||(s.uniform1iv(this.addr,u),Nn(r,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||v2,u[d])}function Z3(s){switch(s){case 5126:return w3;case 35664:return D3;case 35665:return U3;case 35666:return L3;case 35674:return N3;case 35675:return O3;case 35676:return P3;case 5124:case 35670:return z3;case 35667:case 35671:return B3;case 35668:case 35672:return F3;case 35669:case 35673:return I3;case 5125:return H3;case 36294:return V3;case 36295:return G3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return X3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return Y3}}class j3{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=R3(i.type)}}class Q3{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Z3(i.type)}}class K3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],r)}}}const u0=/(\w+)(\])?(\[|\.)?/g;function y_(s,e){s.seq.push(e),s.map[e.id]=e}function J3(s,e,i){const r=s.name,l=r.length;for(u0.lastIndex=0;;){const u=u0.exec(r),d=u0.lastIndex;let h=u[1];const m=u[2]==="]",g=u[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){y_(i,g===void 0?new j3(h,s,e):new Q3(h,s,e));break}else{let p=i.map[h];p===void 0&&(p=new K3(h),y_(i,p)),i=p}}}class qu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);J3(u,d,this)}}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function S_(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const $3=37297;let tA=0;function eA(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const M_=new ve;function nA(s){Fe._getMatrix(M_,Fe.workingColorSpace,s);const e=`mat3( ${M_.elements.map(i=>i.toFixed(4))} )`;switch(Fe.getTransfer(s)){case Xu:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function E_(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+eA(s.getShaderSource(e),d)}else return l}function iA(s,e){const i=nA(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function aA(s,e){let i;switch(e){case GS:i="Linear";break;case kS:i="Reinhard";break;case qS:i="Cineon";break;case XS:i="ACESFilmic";break;case YS:i="AgX";break;case ZS:i="Neutral";break;case WS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Pu=new lt;function sA(){Fe.getLuminanceCoefficients(Pu);const s=Pu.x.toFixed(4),e=Pu.y.toFixed(4),i=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rA(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function oA(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function lA(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),d=u.name;let h=1;u.type===s.FLOAT_MAT2&&(h=2),u.type===s.FLOAT_MAT3&&(h=3),u.type===s.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:s.getAttribLocation(e,d),locationSize:h}}return i}function wl(s){return s!==""}function T_(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function b_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(s){return s.replace(cA,fA)}const uA=new Map;function fA(s,e){let i=xe[e];if(i===void 0){const r=uA.get(e);if(r!==void 0)i=xe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return ep(i)}const hA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A_(s){return s.replace(hA,dA)}function dA(s,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function C_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pA(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===H_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===SS?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ia&&(e="SHADOWMAP_TYPE_VSM"),e}function mA(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Eo:case To:e="ENVMAP_TYPE_CUBE";break;case ju:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gA(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function vA(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case V_:e="ENVMAP_BLENDING_MULTIPLY";break;case HS:e="ENVMAP_BLENDING_MIX";break;case VS:e="ENVMAP_BLENDING_ADD";break}return e}function _A(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function xA(s,e,i,r){const l=s.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=pA(i),g=mA(i),v=gA(i),p=vA(i),_=_A(i),y=rA(i),E=oA(u),b=l.createProgram();let M,S,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),S.length>0&&(S+=`
`)):(M=[C_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),S=[C_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Us?"#define TONE_MAPPING":"",i.toneMapping!==Us?xe.tonemapping_pars_fragment:"",i.toneMapping!==Us?aA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,iA("linearToOutputTexel",i.outputColorSpace),sA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),d=ep(d),d=T_(d,i),d=b_(d,i),h=ep(h),h=T_(h,i),h=b_(h,i),d=A_(d),h=A_(h),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===F1?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===F1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=w+M+d,C=w+S+h,F=S_(l,l.VERTEX_SHADER,D),H=S_(l,l.FRAGMENT_SHADER,C);l.attachShader(b,F),l.attachShader(b,H),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function U(z){if(s.debug.checkShaderErrors){const j=l.getProgramInfoLog(b).trim(),q=l.getShaderInfoLog(F).trim(),Y=l.getShaderInfoLog(H).trim();let Q=!0,B=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,b,F,H);else{const G=E_(l,F,"vertex"),k=E_(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+j+`
`+G+`
`+k)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(q===""||Y==="")&&(B=!1);B&&(z.diagnostics={runnable:Q,programLog:j,vertexShader:{log:q,prefix:M},fragmentShader:{log:Y,prefix:S}})}l.deleteShader(F),l.deleteShader(H),P=new qu(l,b),A=lA(l,b)}let P;this.getUniforms=function(){return P===void 0&&U(this),P};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(b,$3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=tA++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=F,this.fragmentShader=H,this}let yA=0;class SA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new MA(e),i.set(e,r)),r}}class MA{constructor(e){this.id=yA++,this.code=e,this.usedTimes=0}}function EA(s,e,i,r,l,u,d){const h=new n2,m=new SA,g=new Set,v=[],p=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return g.add(A),A===0?"uv":`uv${A}`}function M(A,T,z,j,q){const Y=j.fog,Q=q.geometry,B=A.isMeshStandardMaterial?j.environment:null,G=(A.isMeshStandardMaterial?i:e).get(A.envMap||B),k=G&&G.mapping===ju?G.image.height:null,ft=E[A.type];A.precision!==null&&(y=l.getMaxPrecision(A.precision),y!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",y,"instead."));const yt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,zt=yt!==void 0?yt.length:0;let ae=0;Q.morphAttributes.position!==void 0&&(ae=1),Q.morphAttributes.normal!==void 0&&(ae=2),Q.morphAttributes.color!==void 0&&(ae=3);let Le,O,tt,_t;if(ft){const Ne=ha[ft];Le=Ne.vertexShader,O=Ne.fragmentShader}else Le=A.vertexShader,O=A.fragmentShader,m.update(A),tt=m.getVertexShaderID(A),_t=m.getFragmentShaderID(A);const dt=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Yt=q.isInstancedMesh===!0,Ot=q.isBatchedMesh===!0,Dt=!!A.map,kt=!!A.matcap,ce=!!G,W=!!A.aoMap,An=!!A.lightMap,ue=!!A.bumpMap,te=!!A.normalMap,Lt=!!A.displacementMap,Re=!!A.emissiveMap,jt=!!A.metalnessMap,I=!!A.roughnessMap,L=A.anisotropy>0,rt=A.clearcoat>0,xt=A.dispersion>0,Et=A.iridescence>0,vt=A.sheen>0,Qt=A.transmission>0,Ft=L&&!!A.anisotropyMap,Ht=rt&&!!A.clearcoatMap,Te=rt&&!!A.clearcoatNormalMap,At=rt&&!!A.clearcoatRoughnessMap,Wt=Et&&!!A.iridescenceMap,ne=Et&&!!A.iridescenceThicknessMap,se=vt&&!!A.sheenColorMap,Xt=vt&&!!A.sheenRoughnessMap,Se=!!A.specularMap,de=!!A.specularColorMap,We=!!A.specularIntensityMap,Z=Qt&&!!A.transmissionMap,Vt=Qt&&!!A.thicknessMap,ht=!!A.gradientMap,Mt=!!A.alphaMap,It=A.alphaTest>0,Gt=!!A.alphaHash,fe=!!A.extensions;let cn=Us;A.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(cn=s.toneMapping);const On={shaderID:ft,shaderType:A.type,shaderName:A.name,vertexShader:Le,fragmentShader:O,defines:A.defines,customVertexShaderID:tt,customFragmentShaderID:_t,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:y,batching:Ot,batchingColor:Ot&&q._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&q.instanceColor!==null,instancingMorph:Yt&&q.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:bo,alphaToCoverage:!!A.alphaToCoverage,map:Dt,matcap:kt,envMap:ce,envMapMode:ce&&G.mapping,envMapCubeUVHeight:k,aoMap:W,lightMap:An,bumpMap:ue,normalMap:te,displacementMap:_&&Lt,emissiveMap:Re,normalMapObjectSpace:te&&A.normalMapType===$S,normalMapTangentSpace:te&&A.normalMapType===JS,metalnessMap:jt,roughnessMap:I,anisotropy:L,anisotropyMap:Ft,clearcoat:rt,clearcoatMap:Ht,clearcoatNormalMap:Te,clearcoatRoughnessMap:At,dispersion:xt,iridescence:Et,iridescenceMap:Wt,iridescenceThicknessMap:ne,sheen:vt,sheenColorMap:se,sheenRoughnessMap:Xt,specularMap:Se,specularColorMap:de,specularIntensityMap:We,transmission:Qt,transmissionMap:Z,thicknessMap:Vt,gradientMap:ht,opaque:A.transparent===!1&&A.blending===yo&&A.alphaToCoverage===!1,alphaMap:Mt,alphaTest:It,alphaHash:Gt,combine:A.combine,mapUv:Dt&&b(A.map.channel),aoMapUv:W&&b(A.aoMap.channel),lightMapUv:An&&b(A.lightMap.channel),bumpMapUv:ue&&b(A.bumpMap.channel),normalMapUv:te&&b(A.normalMap.channel),displacementMapUv:Lt&&b(A.displacementMap.channel),emissiveMapUv:Re&&b(A.emissiveMap.channel),metalnessMapUv:jt&&b(A.metalnessMap.channel),roughnessMapUv:I&&b(A.roughnessMap.channel),anisotropyMapUv:Ft&&b(A.anisotropyMap.channel),clearcoatMapUv:Ht&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:Te&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:se&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&b(A.sheenRoughnessMap.channel),specularMapUv:Se&&b(A.specularMap.channel),specularColorMapUv:de&&b(A.specularColorMap.channel),specularIntensityMapUv:We&&b(A.specularIntensityMap.channel),transmissionMapUv:Z&&b(A.transmissionMap.channel),thicknessMapUv:Vt&&b(A.thicknessMap.channel),alphaMapUv:Mt&&b(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(te||L),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Q.attributes.uv&&(Dt||Mt),fog:!!Y,useFog:A.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Rt,skinning:q.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:ae,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:cn,decodeVideoTexture:Dt&&A.map.isVideoTexture===!0&&Fe.getTransfer(A.map.colorSpace)===Ze,decodeVideoTextureEmissive:Re&&A.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(A.emissiveMap.colorSpace)===Ze,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Qi,flipSided:A.side===mi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:fe&&A.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&A.extensions.multiDraw===!0||Ot)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return On.vertexUv1s=g.has(1),On.vertexUv2s=g.has(2),On.vertexUv3s=g.has(3),g.clear(),On}function S(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const z in A.defines)T.push(z),T.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(w(T,A),D(T,A),T.push(s.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function w(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function D(A,T){h.disableAll(),T.supportsVertexTextures&&h.enable(0),T.instancing&&h.enable(1),T.instancingColor&&h.enable(2),T.instancingMorph&&h.enable(3),T.matcap&&h.enable(4),T.envMap&&h.enable(5),T.normalMapObjectSpace&&h.enable(6),T.normalMapTangentSpace&&h.enable(7),T.clearcoat&&h.enable(8),T.iridescence&&h.enable(9),T.alphaTest&&h.enable(10),T.vertexColors&&h.enable(11),T.vertexAlphas&&h.enable(12),T.vertexUv1s&&h.enable(13),T.vertexUv2s&&h.enable(14),T.vertexUv3s&&h.enable(15),T.vertexTangents&&h.enable(16),T.anisotropy&&h.enable(17),T.alphaHash&&h.enable(18),T.batching&&h.enable(19),T.dispersion&&h.enable(20),T.batchingColor&&h.enable(21),A.push(h.mask),h.disableAll(),T.fog&&h.enable(0),T.useFog&&h.enable(1),T.flatShading&&h.enable(2),T.logarithmicDepthBuffer&&h.enable(3),T.reverseDepthBuffer&&h.enable(4),T.skinning&&h.enable(5),T.morphTargets&&h.enable(6),T.morphNormals&&h.enable(7),T.morphColors&&h.enable(8),T.premultipliedAlpha&&h.enable(9),T.shadowMapEnabled&&h.enable(10),T.doubleSided&&h.enable(11),T.flipSided&&h.enable(12),T.useDepthPacking&&h.enable(13),T.dithering&&h.enable(14),T.transmission&&h.enable(15),T.sheen&&h.enable(16),T.opaque&&h.enable(17),T.pointsUvs&&h.enable(18),T.decodeVideoTexture&&h.enable(19),T.decodeVideoTextureEmissive&&h.enable(20),T.alphaToCoverage&&h.enable(21),A.push(h.mask)}function C(A){const T=E[A.type];let z;if(T){const j=ha[T];z=WM.clone(j.uniforms)}else z=A.uniforms;return z}function F(A,T){let z;for(let j=0,q=v.length;j<q;j++){const Y=v[j];if(Y.cacheKey===T){z=Y,++z.usedTimes;break}}return z===void 0&&(z=new xA(s,T,A,u),v.push(z)),z}function H(A){if(--A.usedTimes===0){const T=v.indexOf(A);v[T]=v[v.length-1],v.pop(),A.destroy()}}function U(A){m.remove(A)}function P(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:C,acquireProgram:F,releaseProgram:H,releaseShaderCache:U,programs:v,dispose:P}}function TA(){let s=new WeakMap;function e(d){return s.has(d)}function i(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,m){s.get(d)[h]=m}function u(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:u}}function bA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function R_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function w_(){const s=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function d(p,_,y,E,b,M){let S=s[e];return S===void 0?(S={id:p.id,object:p,geometry:_,material:y,groupOrder:E,renderOrder:p.renderOrder,z:b,group:M},s[e]=S):(S.id=p.id,S.object=p,S.geometry=_,S.material=y,S.groupOrder=E,S.renderOrder=p.renderOrder,S.z=b,S.group=M),e++,S}function h(p,_,y,E,b,M){const S=d(p,_,y,E,b,M);y.transmission>0?r.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(p,_,y,E,b,M){const S=d(p,_,y,E,b,M);y.transmission>0?r.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function g(p,_){i.length>1&&i.sort(p||bA),r.length>1&&r.sort(_||R_),l.length>1&&l.sort(_||R_)}function v(){for(let p=e,_=s.length;p<_;p++){const y=s[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:h,unshift:m,finish:v,sort:g}}function AA(){let s=new WeakMap;function e(r,l){const u=s.get(r);let d;return u===void 0?(d=new w_,s.set(r,[d])):l>=u.length?(d=new w_,u.push(d)):d=u[l],d}function i(){s=new WeakMap}return{get:e,dispose:i}}function CA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new Ke};break;case"SpotLight":i={position:new lt,direction:new lt,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":i={color:new Ke,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return s[e.id]=i,i}}}function RA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let wA=0;function DA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function UA(s){const e=new CA,i=RA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new lt);const l=new lt,u=new _n,d=new _n;function h(g){let v=0,p=0,_=0;for(let A=0;A<9;A++)r.probe[A].set(0,0,0);let y=0,E=0,b=0,M=0,S=0,w=0,D=0,C=0,F=0,H=0,U=0;g.sort(DA);for(let A=0,T=g.length;A<T;A++){const z=g[A],j=z.color,q=z.intensity,Y=z.distance,Q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)v+=j.r*q,p+=j.g*q,_+=j.b*q;else if(z.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(z.sh.coefficients[B],q);U++}else if(z.isDirectionalLight){const B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const G=z.shadow,k=i.get(z);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,r.directionalShadow[y]=k,r.directionalShadowMap[y]=Q,r.directionalShadowMatrix[y]=z.shadow.matrix,w++}r.directional[y]=B,y++}else if(z.isSpotLight){const B=e.get(z);B.position.setFromMatrixPosition(z.matrixWorld),B.color.copy(j).multiplyScalar(q),B.distance=Y,B.coneCos=Math.cos(z.angle),B.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),B.decay=z.decay,r.spot[b]=B;const G=z.shadow;if(z.map&&(r.spotLightMap[F]=z.map,F++,G.updateMatrices(z),z.castShadow&&H++),r.spotLightMatrix[b]=G.matrix,z.castShadow){const k=i.get(z);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,r.spotShadow[b]=k,r.spotShadowMap[b]=Q,C++}b++}else if(z.isRectAreaLight){const B=e.get(z);B.color.copy(j).multiplyScalar(q),B.halfWidth.set(z.width*.5,0,0),B.halfHeight.set(0,z.height*.5,0),r.rectArea[M]=B,M++}else if(z.isPointLight){const B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),B.distance=z.distance,B.decay=z.decay,z.castShadow){const G=z.shadow,k=i.get(z);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,r.pointShadow[E]=k,r.pointShadowMap[E]=Q,r.pointShadowMatrix[E]=z.shadow.matrix,D++}r.point[E]=B,E++}else if(z.isHemisphereLight){const B=e.get(z);B.skyColor.copy(z.color).multiplyScalar(q),B.groundColor.copy(z.groundColor).multiplyScalar(q),r.hemi[S]=B,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=_;const P=r.hash;(P.directionalLength!==y||P.pointLength!==E||P.spotLength!==b||P.rectAreaLength!==M||P.hemiLength!==S||P.numDirectionalShadows!==w||P.numPointShadows!==D||P.numSpotShadows!==C||P.numSpotMaps!==F||P.numLightProbes!==U)&&(r.directional.length=y,r.spot.length=b,r.rectArea.length=M,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=C+F-H,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=U,P.directionalLength=y,P.pointLength=E,P.spotLength=b,P.rectAreaLength=M,P.hemiLength=S,P.numDirectionalShadows=w,P.numPointShadows=D,P.numSpotShadows=C,P.numSpotMaps=F,P.numLightProbes=U,r.version=wA++)}function m(g,v){let p=0,_=0,y=0,E=0,b=0;const M=v.matrixWorldInverse;for(let S=0,w=g.length;S<w;S++){const D=g[S];if(D.isDirectionalLight){const C=r.directional[p];C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),p++}else if(D.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),y++}else if(D.isRectAreaLight){const C=r.rectArea[E];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),d.identity(),u.copy(D.matrixWorld),u.premultiply(M),d.extractRotation(u),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),E++}else if(D.isPointLight){const C=r.point[_];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),_++}else if(D.isHemisphereLight){const C=r.hemi[b];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(M),b++}}}return{setup:h,setupView:m,state:r}}function D_(s){const e=new UA(s),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function u(v){i.push(v)}function d(v){r.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:d}}function LA(s){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new D_(s),e.set(l,[h])):u>=d.length?(h=new D_(s),d.push(h)):h=d[u],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const NA=`void main() {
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
}`;function PA(s,e,i){let r=new f2;const l=new ge,u=new ge,d=new pn,h=new iE({depthPacking:KS}),m=new aE,g={},v=i.maxTextureSize,p={[Ls]:mi,[mi]:Ls,[Qi]:Qi},_=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:NA,fragmentShader:OA}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new Wa;E.setAttribute("position",new pa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Hi(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H_;let S=this.type;this.render=function(H,U,P){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||H.length===0)return;const A=s.getRenderTarget(),T=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),j=s.state;j.setBlending(Ds),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const q=S!==Ia&&this.type===Ia,Y=S===Ia&&this.type!==Ia;for(let Q=0,B=H.length;Q<B;Q++){const G=H[Q],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ft=k.getFrameExtents();if(l.multiply(ft),u.copy(k.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/ft.x),l.x=u.x*ft.x,k.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/ft.y),l.y=u.y*ft.y,k.mapSize.y=u.y)),k.map===null||q===!0||Y===!0){const zt=this.type!==Ia?{minFilter:Ai,magFilter:Ai}:{};k.map!==null&&k.map.dispose(),k.map=new pr(l.x,l.y,zt),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const yt=k.getViewportCount();for(let zt=0;zt<yt;zt++){const ae=k.getViewport(zt);d.set(u.x*ae.x,u.y*ae.y,u.x*ae.z,u.y*ae.w),j.viewport(d),k.updateMatrices(G,zt),r=k.getFrustum(),C(U,P,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Ia&&w(k,P),k.needsUpdate=!1}S=this.type,M.needsUpdate=!1,s.setRenderTarget(A,T,z)};function w(H,U){const P=e.update(b);_.defines.VSM_SAMPLES!==H.blurSamples&&(_.defines.VSM_SAMPLES=H.blurSamples,y.defines.VSM_SAMPLES=H.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new pr(l.x,l.y)),_.uniforms.shadow_pass.value=H.map.texture,_.uniforms.resolution.value=H.mapSize,_.uniforms.radius.value=H.radius,s.setRenderTarget(H.mapPass),s.clear(),s.renderBufferDirect(U,null,P,_,b,null),y.uniforms.shadow_pass.value=H.mapPass.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,s.setRenderTarget(H.map),s.clear(),s.renderBufferDirect(U,null,P,y,b,null)}function D(H,U,P,A){let T=null;const z=P.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(z!==void 0)T=z;else if(T=P.isPointLight===!0?m:h,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const j=T.uuid,q=U.uuid;let Y=g[j];Y===void 0&&(Y={},g[j]=Y);let Q=Y[q];Q===void 0&&(Q=T.clone(),Y[q]=Q,U.addEventListener("dispose",F)),T=Q}if(T.visible=U.visible,T.wireframe=U.wireframe,A===Ia?T.side=U.shadowSide!==null?U.shadowSide:U.side:T.side=U.shadowSide!==null?U.shadowSide:p[U.side],T.alphaMap=U.alphaMap,T.alphaTest=U.alphaTest,T.map=U.map,T.clipShadows=U.clipShadows,T.clippingPlanes=U.clippingPlanes,T.clipIntersection=U.clipIntersection,T.displacementMap=U.displacementMap,T.displacementScale=U.displacementScale,T.displacementBias=U.displacementBias,T.wireframeLinewidth=U.wireframeLinewidth,T.linewidth=U.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const j=s.properties.get(T);j.light=P}return T}function C(H,U,P,A,T){if(H.visible===!1)return;if(H.layers.test(U.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&T===Ia)&&(!H.frustumCulled||r.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,H.matrixWorld);const q=e.update(H),Y=H.material;if(Array.isArray(Y)){const Q=q.groups;for(let B=0,G=Q.length;B<G;B++){const k=Q[B],ft=Y[k.materialIndex];if(ft&&ft.visible){const yt=D(H,ft,A,T);H.onBeforeShadow(s,H,U,P,q,yt,k),s.renderBufferDirect(P,null,q,yt,H,k),H.onAfterShadow(s,H,U,P,q,yt,k)}}}else if(Y.visible){const Q=D(H,Y,A,T);H.onBeforeShadow(s,H,U,P,q,Q,null),s.renderBufferDirect(P,null,q,Q,H,null),H.onAfterShadow(s,H,U,P,q,Q,null)}}const j=H.children;for(let q=0,Y=j.length;q<Y;q++)C(j[q],U,P,A,T)}function F(H){H.target.removeEventListener("dispose",F);for(const P in g){const A=g[P],T=H.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const zA={[_0]:x0,[y0]:E0,[S0]:T0,[Mo]:M0,[x0]:_0,[E0]:y0,[T0]:S0,[M0]:Mo};function BA(s,e){function i(){let Z=!1;const Vt=new pn;let ht=null;const Mt=new pn(0,0,0,0);return{setMask:function(It){ht!==It&&!Z&&(s.colorMask(It,It,It,It),ht=It)},setLocked:function(It){Z=It},setClear:function(It,Gt,fe,cn,On){On===!0&&(It*=cn,Gt*=cn,fe*=cn),Vt.set(It,Gt,fe,cn),Mt.equals(Vt)===!1&&(s.clearColor(It,Gt,fe,cn),Mt.copy(Vt))},reset:function(){Z=!1,ht=null,Mt.set(-1,0,0,0)}}}function r(){let Z=!1,Vt=!1,ht=null,Mt=null,It=null;return{setReversed:function(Gt){if(Vt!==Gt){const fe=e.get("EXT_clip_control");Gt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),Vt=Gt;const cn=It;It=null,this.setClear(cn)}},getReversed:function(){return Vt},setTest:function(Gt){Gt?dt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(Gt){ht!==Gt&&!Z&&(s.depthMask(Gt),ht=Gt)},setFunc:function(Gt){if(Vt&&(Gt=zA[Gt]),Mt!==Gt){switch(Gt){case _0:s.depthFunc(s.NEVER);break;case x0:s.depthFunc(s.ALWAYS);break;case y0:s.depthFunc(s.LESS);break;case Mo:s.depthFunc(s.LEQUAL);break;case S0:s.depthFunc(s.EQUAL);break;case M0:s.depthFunc(s.GEQUAL);break;case E0:s.depthFunc(s.GREATER);break;case T0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Gt}},setLocked:function(Gt){Z=Gt},setClear:function(Gt){It!==Gt&&(Vt&&(Gt=1-Gt),s.clearDepth(Gt),It=Gt)},reset:function(){Z=!1,ht=null,Mt=null,It=null,Vt=!1}}}function l(){let Z=!1,Vt=null,ht=null,Mt=null,It=null,Gt=null,fe=null,cn=null,On=null;return{setTest:function(Ne){Z||(Ne?dt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Ne){Vt!==Ne&&!Z&&(s.stencilMask(Ne),Vt=Ne)},setFunc:function(Ne,rn,Pn){(ht!==Ne||Mt!==rn||It!==Pn)&&(s.stencilFunc(Ne,rn,Pn),ht=Ne,Mt=rn,It=Pn)},setOp:function(Ne,rn,Pn){(Gt!==Ne||fe!==rn||cn!==Pn)&&(s.stencilOp(Ne,rn,Pn),Gt=Ne,fe=rn,cn=Pn)},setLocked:function(Ne){Z=Ne},setClear:function(Ne){On!==Ne&&(s.clearStencil(Ne),On=Ne)},reset:function(){Z=!1,Vt=null,ht=null,Mt=null,It=null,Gt=null,fe=null,cn=null,On=null}}}const u=new i,d=new r,h=new l,m=new WeakMap,g=new WeakMap;let v={},p={},_=new WeakMap,y=[],E=null,b=!1,M=null,S=null,w=null,D=null,C=null,F=null,H=null,U=new Ke(0,0,0),P=0,A=!1,T=null,z=null,j=null,q=null,Y=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=G>=2);let ft=null,yt={};const zt=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),Le=new pn().fromArray(zt),O=new pn().fromArray(ae);function tt(Z,Vt,ht,Mt){const It=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(Z,Gt),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fe=0;fe<ht;fe++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(Vt,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(Vt+fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Gt}const _t={};_t[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),dt(s.DEPTH_TEST),d.setFunc(Mo),ue(!1),te(N1),dt(s.CULL_FACE),W(Ds);function dt(Z){v[Z]!==!0&&(s.enable(Z),v[Z]=!0)}function Rt(Z){v[Z]!==!1&&(s.disable(Z),v[Z]=!1)}function Yt(Z,Vt){return p[Z]!==Vt?(s.bindFramebuffer(Z,Vt),p[Z]=Vt,Z===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Vt),Z===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Vt),!0):!1}function Ot(Z,Vt){let ht=y,Mt=!1;if(Z){ht=_.get(Vt),ht===void 0&&(ht=[],_.set(Vt,ht));const It=Z.textures;if(ht.length!==It.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,fe=It.length;Gt<fe;Gt++)ht[Gt]=s.COLOR_ATTACHMENT0+Gt;ht.length=It.length,Mt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(ht)}function Dt(Z){return E!==Z?(s.useProgram(Z),E=Z,!0):!1}const kt={[fr]:s.FUNC_ADD,[ES]:s.FUNC_SUBTRACT,[TS]:s.FUNC_REVERSE_SUBTRACT};kt[bS]=s.MIN,kt[AS]=s.MAX;const ce={[CS]:s.ZERO,[RS]:s.ONE,[wS]:s.SRC_COLOR,[g0]:s.SRC_ALPHA,[PS]:s.SRC_ALPHA_SATURATE,[NS]:s.DST_COLOR,[US]:s.DST_ALPHA,[DS]:s.ONE_MINUS_SRC_COLOR,[v0]:s.ONE_MINUS_SRC_ALPHA,[OS]:s.ONE_MINUS_DST_COLOR,[LS]:s.ONE_MINUS_DST_ALPHA,[zS]:s.CONSTANT_COLOR,[BS]:s.ONE_MINUS_CONSTANT_COLOR,[FS]:s.CONSTANT_ALPHA,[IS]:s.ONE_MINUS_CONSTANT_ALPHA};function W(Z,Vt,ht,Mt,It,Gt,fe,cn,On,Ne){if(Z===Ds){b===!0&&(Rt(s.BLEND),b=!1);return}if(b===!1&&(dt(s.BLEND),b=!0),Z!==MS){if(Z!==M||Ne!==A){if((S!==fr||C!==fr)&&(s.blendEquation(s.FUNC_ADD),S=fr,C=fr),Ne)switch(Z){case yo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case m0:s.blendFunc(s.ONE,s.ONE);break;case O1:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case P1:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case yo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case m0:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case O1:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case P1:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}w=null,D=null,F=null,H=null,U.set(0,0,0),P=0,M=Z,A=Ne}return}It=It||Vt,Gt=Gt||ht,fe=fe||Mt,(Vt!==S||It!==C)&&(s.blendEquationSeparate(kt[Vt],kt[It]),S=Vt,C=It),(ht!==w||Mt!==D||Gt!==F||fe!==H)&&(s.blendFuncSeparate(ce[ht],ce[Mt],ce[Gt],ce[fe]),w=ht,D=Mt,F=Gt,H=fe),(cn.equals(U)===!1||On!==P)&&(s.blendColor(cn.r,cn.g,cn.b,On),U.copy(cn),P=On),M=Z,A=!1}function An(Z,Vt){Z.side===Qi?Rt(s.CULL_FACE):dt(s.CULL_FACE);let ht=Z.side===mi;Vt&&(ht=!ht),ue(ht),Z.blending===yo&&Z.transparent===!1?W(Ds):W(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),d.setFunc(Z.depthFunc),d.setTest(Z.depthTest),d.setMask(Z.depthWrite),u.setMask(Z.colorWrite);const Mt=Z.stencilWrite;h.setTest(Mt),Mt&&(h.setMask(Z.stencilWriteMask),h.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),h.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Re(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(Z){T!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),T=Z)}function te(Z){Z!==xS?(dt(s.CULL_FACE),Z!==z&&(Z===N1?s.cullFace(s.BACK):Z===yS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),z=Z}function Lt(Z){Z!==j&&(B&&s.lineWidth(Z),j=Z)}function Re(Z,Vt,ht){Z?(dt(s.POLYGON_OFFSET_FILL),(q!==Vt||Y!==ht)&&(s.polygonOffset(Vt,ht),q=Vt,Y=ht)):Rt(s.POLYGON_OFFSET_FILL)}function jt(Z){Z?dt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function I(Z){Z===void 0&&(Z=s.TEXTURE0+Q-1),ft!==Z&&(s.activeTexture(Z),ft=Z)}function L(Z,Vt,ht){ht===void 0&&(ft===null?ht=s.TEXTURE0+Q-1:ht=ft);let Mt=yt[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},yt[ht]=Mt),(Mt.type!==Z||Mt.texture!==Vt)&&(ft!==ht&&(s.activeTexture(ht),ft=ht),s.bindTexture(Z,Vt||_t[Z]),Mt.type=Z,Mt.texture=Vt)}function rt(){const Z=yt[ft];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function xt(){try{s.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{s.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Qt(){try{s.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Te(){try{s.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{s.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Wt(){try{s.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ne(){try{s.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function se(Z){Le.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),Le.copy(Z))}function Xt(Z){O.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),O.copy(Z))}function Se(Z,Vt){let ht=g.get(Vt);ht===void 0&&(ht=new WeakMap,g.set(Vt,ht));let Mt=ht.get(Z);Mt===void 0&&(Mt=s.getUniformBlockIndex(Vt,Z.name),ht.set(Z,Mt))}function de(Z,Vt){const Mt=g.get(Vt).get(Z);m.get(Vt)!==Mt&&(s.uniformBlockBinding(Vt,Mt,Z.__bindingPointIndex),m.set(Vt,Mt))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},ft=null,yt={},p={},_=new WeakMap,y=[],E=null,b=!1,M=null,S=null,w=null,D=null,C=null,F=null,H=null,U=new Ke(0,0,0),P=0,A=!1,T=null,z=null,j=null,q=null,Y=null,Le.set(0,0,s.canvas.width,s.canvas.height),O.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:dt,disable:Rt,bindFramebuffer:Yt,drawBuffers:Ot,useProgram:Dt,setBlending:W,setMaterial:An,setFlipSided:ue,setCullFace:te,setLineWidth:Lt,setPolygonOffset:Re,setScissorTest:jt,activeTexture:I,bindTexture:L,unbindTexture:rt,compressedTexImage2D:xt,compressedTexImage3D:Et,texImage2D:Wt,texImage3D:ne,updateUBOMapping:Se,uniformBlockBinding:de,texStorage2D:Te,texStorage3D:At,texSubImage2D:vt,texSubImage3D:Qt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:se,viewport:Xt,reset:We}}function FA(s,e,i,r,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ge,v=new WeakMap;let p;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,L){return y?new OffscreenCanvas(I,L):Bl("canvas")}function b(I,L,rt){let xt=1;const Et=jt(I);if((Et.width>rt||Et.height>rt)&&(xt=rt/Math.max(Et.width,Et.height)),xt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const vt=Math.floor(xt*Et.width),Qt=Math.floor(xt*Et.height);p===void 0&&(p=E(vt,Qt));const Ft=L?E(vt,Qt):p;return Ft.width=vt,Ft.height=Qt,Ft.getContext("2d").drawImage(I,0,0,vt,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+vt+"x"+Qt+")."),Ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),I;return I}function M(I){return I.generateMipmaps}function S(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(I,L,rt,xt,Et=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt=L;if(L===s.RED&&(rt===s.FLOAT&&(vt=s.R32F),rt===s.HALF_FLOAT&&(vt=s.R16F),rt===s.UNSIGNED_BYTE&&(vt=s.R8)),L===s.RED_INTEGER&&(rt===s.UNSIGNED_BYTE&&(vt=s.R8UI),rt===s.UNSIGNED_SHORT&&(vt=s.R16UI),rt===s.UNSIGNED_INT&&(vt=s.R32UI),rt===s.BYTE&&(vt=s.R8I),rt===s.SHORT&&(vt=s.R16I),rt===s.INT&&(vt=s.R32I)),L===s.RG&&(rt===s.FLOAT&&(vt=s.RG32F),rt===s.HALF_FLOAT&&(vt=s.RG16F),rt===s.UNSIGNED_BYTE&&(vt=s.RG8)),L===s.RG_INTEGER&&(rt===s.UNSIGNED_BYTE&&(vt=s.RG8UI),rt===s.UNSIGNED_SHORT&&(vt=s.RG16UI),rt===s.UNSIGNED_INT&&(vt=s.RG32UI),rt===s.BYTE&&(vt=s.RG8I),rt===s.SHORT&&(vt=s.RG16I),rt===s.INT&&(vt=s.RG32I)),L===s.RGB_INTEGER&&(rt===s.UNSIGNED_BYTE&&(vt=s.RGB8UI),rt===s.UNSIGNED_SHORT&&(vt=s.RGB16UI),rt===s.UNSIGNED_INT&&(vt=s.RGB32UI),rt===s.BYTE&&(vt=s.RGB8I),rt===s.SHORT&&(vt=s.RGB16I),rt===s.INT&&(vt=s.RGB32I)),L===s.RGBA_INTEGER&&(rt===s.UNSIGNED_BYTE&&(vt=s.RGBA8UI),rt===s.UNSIGNED_SHORT&&(vt=s.RGBA16UI),rt===s.UNSIGNED_INT&&(vt=s.RGBA32UI),rt===s.BYTE&&(vt=s.RGBA8I),rt===s.SHORT&&(vt=s.RGBA16I),rt===s.INT&&(vt=s.RGBA32I)),L===s.RGB&&rt===s.UNSIGNED_INT_5_9_9_9_REV&&(vt=s.RGB9_E5),L===s.RGBA){const Qt=Et?Xu:Fe.getTransfer(xt);rt===s.FLOAT&&(vt=s.RGBA32F),rt===s.HALF_FLOAT&&(vt=s.RGBA16F),rt===s.UNSIGNED_BYTE&&(vt=Qt===Ze?s.SRGB8_ALPHA8:s.RGBA8),rt===s.UNSIGNED_SHORT_4_4_4_4&&(vt=s.RGBA4),rt===s.UNSIGNED_SHORT_5_5_5_1&&(vt=s.RGB5_A1)}return(vt===s.R16F||vt===s.R32F||vt===s.RG16F||vt===s.RG32F||vt===s.RGBA16F||vt===s.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function C(I,L){let rt;return I?L===null||L===dr||L===Nl?rt=s.DEPTH24_STENCIL8:L===Va?rt=s.DEPTH32F_STENCIL8:L===Ll&&(rt=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===dr||L===Nl?rt=s.DEPTH_COMPONENT24:L===Va?rt=s.DEPTH_COMPONENT32F:L===Ll&&(rt=s.DEPTH_COMPONENT16),rt}function F(I,L){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ai&&I.minFilter!==Qe?Math.log2(Math.max(L.width,L.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?L.mipmaps.length:1}function H(I){const L=I.target;L.removeEventListener("dispose",H),P(L),L.isVideoTexture&&v.delete(L)}function U(I){const L=I.target;L.removeEventListener("dispose",U),T(L)}function P(I){const L=r.get(I);if(L.__webglInit===void 0)return;const rt=I.source,xt=_.get(rt);if(xt){const Et=xt[L.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&A(I),Object.keys(xt).length===0&&_.delete(rt)}r.remove(I)}function A(I){const L=r.get(I);s.deleteTexture(L.__webglTexture);const rt=I.source,xt=_.get(rt);delete xt[L.__cacheKey],d.memory.textures--}function T(I){const L=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(L.__webglFramebuffer[xt]))for(let Et=0;Et<L.__webglFramebuffer[xt].length;Et++)s.deleteFramebuffer(L.__webglFramebuffer[xt][Et]);else s.deleteFramebuffer(L.__webglFramebuffer[xt]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[xt])}else{if(Array.isArray(L.__webglFramebuffer))for(let xt=0;xt<L.__webglFramebuffer.length;xt++)s.deleteFramebuffer(L.__webglFramebuffer[xt]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let xt=0;xt<L.__webglColorRenderbuffer.length;xt++)L.__webglColorRenderbuffer[xt]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[xt]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const rt=I.textures;for(let xt=0,Et=rt.length;xt<Et;xt++){const vt=r.get(rt[xt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),d.memory.textures--),r.remove(rt[xt])}r.remove(I)}let z=0;function j(){z=0}function q(){const I=z;return I>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),z+=1,I}function Y(I){const L=[];return L.push(I.wrapS),L.push(I.wrapT),L.push(I.wrapR||0),L.push(I.magFilter),L.push(I.minFilter),L.push(I.anisotropy),L.push(I.internalFormat),L.push(I.format),L.push(I.type),L.push(I.generateMipmaps),L.push(I.premultiplyAlpha),L.push(I.flipY),L.push(I.unpackAlignment),L.push(I.colorSpace),L.join()}function Q(I,L){const rt=r.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){const xt=I.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(rt,I,L);return}}i.bindTexture(s.TEXTURE_2D,rt.__webglTexture,s.TEXTURE0+L)}function B(I,L){const rt=r.get(I);if(I.version>0&&rt.__version!==I.version){O(rt,I,L);return}i.bindTexture(s.TEXTURE_2D_ARRAY,rt.__webglTexture,s.TEXTURE0+L)}function G(I,L){const rt=r.get(I);if(I.version>0&&rt.__version!==I.version){O(rt,I,L);return}i.bindTexture(s.TEXTURE_3D,rt.__webglTexture,s.TEXTURE0+L)}function k(I,L){const rt=r.get(I);if(I.version>0&&rt.__version!==I.version){tt(rt,I,L);return}i.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture,s.TEXTURE0+L)}const ft={[C0]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[R0]:s.MIRRORED_REPEAT},yt={[Ai]:s.NEAREST,[jS]:s.NEAREST_MIPMAP_NEAREST,[du]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Od]:s.LINEAR_MIPMAP_NEAREST,[Ha]:s.LINEAR_MIPMAP_LINEAR},zt={[tM]:s.NEVER,[rM]:s.ALWAYS,[eM]:s.LESS,[$_]:s.LEQUAL,[nM]:s.EQUAL,[sM]:s.GEQUAL,[iM]:s.GREATER,[aM]:s.NOTEQUAL};function ae(I,L){if(L.type===Va&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Qe||L.magFilter===Od||L.magFilter===du||L.magFilter===Ha||L.minFilter===Qe||L.minFilter===Od||L.minFilter===du||L.minFilter===Ha)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ft[L.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ft[L.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ft[L.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,yt[L.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,yt[L.minFilter]),L.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,zt[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ai||L.minFilter!==du&&L.minFilter!==Ha||L.type===Va&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||r.get(L).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,l.getMaxAnisotropy())),r.get(L).__currentAnisotropy=L.anisotropy}}}function Le(I,L){let rt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,L.addEventListener("dispose",H));const xt=L.source;let Et=_.get(xt);Et===void 0&&(Et={},_.set(xt,Et));const vt=Y(L);if(vt!==I.__cacheKey){Et[vt]===void 0&&(Et[vt]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,rt=!0),Et[vt].usedTimes++;const Qt=Et[I.__cacheKey];Qt!==void 0&&(Et[I.__cacheKey].usedTimes--,Qt.usedTimes===0&&A(L)),I.__cacheKey=vt,I.__webglTexture=Et[vt].texture}return rt}function O(I,L,rt){let xt=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(xt=s.TEXTURE_3D);const Et=Le(I,L),vt=L.source;i.bindTexture(xt,I.__webglTexture,s.TEXTURE0+rt);const Qt=r.get(vt);if(vt.version!==Qt.__version||Et===!0){i.activeTexture(s.TEXTURE0+rt);const Ft=Fe.getPrimaries(Fe.workingColorSpace),Ht=L.colorSpace===da?null:Fe.getPrimaries(L.colorSpace),Te=L.colorSpace===da||Ft===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let At=b(L.image,!1,l.maxTextureSize);At=Re(L,At);const Wt=u.convert(L.format,L.colorSpace),ne=u.convert(L.type);let se=D(L.internalFormat,Wt,ne,L.colorSpace,L.isVideoTexture);ae(xt,L);let Xt;const Se=L.mipmaps,de=L.isVideoTexture!==!0,We=Qt.__version===void 0||Et===!0,Z=vt.dataReady,Vt=F(L,At);if(L.isDepthTexture)se=C(L.format===Pl,L.type),We&&(de?i.texStorage2D(s.TEXTURE_2D,1,se,At.width,At.height):i.texImage2D(s.TEXTURE_2D,0,se,At.width,At.height,0,Wt,ne,null));else if(L.isDataTexture)if(Se.length>0){de&&We&&i.texStorage2D(s.TEXTURE_2D,Vt,se,Se[0].width,Se[0].height);for(let ht=0,Mt=Se.length;ht<Mt;ht++)Xt=Se[ht],de?Z&&i.texSubImage2D(s.TEXTURE_2D,ht,0,0,Xt.width,Xt.height,Wt,ne,Xt.data):i.texImage2D(s.TEXTURE_2D,ht,se,Xt.width,Xt.height,0,Wt,ne,Xt.data);L.generateMipmaps=!1}else de?(We&&i.texStorage2D(s.TEXTURE_2D,Vt,se,At.width,At.height),Z&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,At.width,At.height,Wt,ne,At.data)):i.texImage2D(s.TEXTURE_2D,0,se,At.width,At.height,0,Wt,ne,At.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){de&&We&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,se,Se[0].width,Se[0].height,At.depth);for(let ht=0,Mt=Se.length;ht<Mt;ht++)if(Xt=Se[ht],L.format!==Ji)if(Wt!==null)if(de){if(Z)if(L.layerUpdates.size>0){const It=r_(Xt.width,Xt.height,L.format,L.type);for(const Gt of L.layerUpdates){const fe=Xt.data.subarray(Gt*It/Xt.data.BYTES_PER_ELEMENT,(Gt+1)*It/Xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Gt,Xt.width,Xt.height,1,Wt,fe)}L.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,Xt.width,Xt.height,At.depth,Wt,Xt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,se,Xt.width,Xt.height,At.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Z&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,Xt.width,Xt.height,At.depth,Wt,ne,Xt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,ht,se,Xt.width,Xt.height,At.depth,0,Wt,ne,Xt.data)}else{de&&We&&i.texStorage2D(s.TEXTURE_2D,Vt,se,Se[0].width,Se[0].height);for(let ht=0,Mt=Se.length;ht<Mt;ht++)Xt=Se[ht],L.format!==Ji?Wt!==null?de?Z&&i.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,Xt.width,Xt.height,Wt,Xt.data):i.compressedTexImage2D(s.TEXTURE_2D,ht,se,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Z&&i.texSubImage2D(s.TEXTURE_2D,ht,0,0,Xt.width,Xt.height,Wt,ne,Xt.data):i.texImage2D(s.TEXTURE_2D,ht,se,Xt.width,Xt.height,0,Wt,ne,Xt.data)}else if(L.isDataArrayTexture)if(de){if(We&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,se,At.width,At.height,At.depth),Z)if(L.layerUpdates.size>0){const ht=r_(At.width,At.height,L.format,L.type);for(const Mt of L.layerUpdates){const It=At.data.subarray(Mt*ht/At.data.BYTES_PER_ELEMENT,(Mt+1)*ht/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Mt,At.width,At.height,1,Wt,ne,It)}L.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Wt,ne,At.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,se,At.width,At.height,At.depth,0,Wt,ne,At.data);else if(L.isData3DTexture)de?(We&&i.texStorage3D(s.TEXTURE_3D,Vt,se,At.width,At.height,At.depth),Z&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Wt,ne,At.data)):i.texImage3D(s.TEXTURE_3D,0,se,At.width,At.height,At.depth,0,Wt,ne,At.data);else if(L.isFramebufferTexture){if(We)if(de)i.texStorage2D(s.TEXTURE_2D,Vt,se,At.width,At.height);else{let ht=At.width,Mt=At.height;for(let It=0;It<Vt;It++)i.texImage2D(s.TEXTURE_2D,It,se,ht,Mt,0,Wt,ne,null),ht>>=1,Mt>>=1}}else if(Se.length>0){if(de&&We){const ht=jt(Se[0]);i.texStorage2D(s.TEXTURE_2D,Vt,se,ht.width,ht.height)}for(let ht=0,Mt=Se.length;ht<Mt;ht++)Xt=Se[ht],de?Z&&i.texSubImage2D(s.TEXTURE_2D,ht,0,0,Wt,ne,Xt):i.texImage2D(s.TEXTURE_2D,ht,se,Wt,ne,Xt);L.generateMipmaps=!1}else if(de){if(We){const ht=jt(At);i.texStorage2D(s.TEXTURE_2D,Vt,se,ht.width,ht.height)}Z&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Wt,ne,At)}else i.texImage2D(s.TEXTURE_2D,0,se,Wt,ne,At);M(L)&&S(xt),Qt.__version=vt.version,L.onUpdate&&L.onUpdate(L)}I.__version=L.version}function tt(I,L,rt){if(L.image.length!==6)return;const xt=Le(I,L),Et=L.source;i.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+rt);const vt=r.get(Et);if(Et.version!==vt.__version||xt===!0){i.activeTexture(s.TEXTURE0+rt);const Qt=Fe.getPrimaries(Fe.workingColorSpace),Ft=L.colorSpace===da?null:Fe.getPrimaries(L.colorSpace),Ht=L.colorSpace===da||Qt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);const Te=L.isCompressedTexture||L.image[0].isCompressedTexture,At=L.image[0]&&L.image[0].isDataTexture,Wt=[];for(let Mt=0;Mt<6;Mt++)!Te&&!At?Wt[Mt]=b(L.image[Mt],!0,l.maxCubemapSize):Wt[Mt]=At?L.image[Mt].image:L.image[Mt],Wt[Mt]=Re(L,Wt[Mt]);const ne=Wt[0],se=u.convert(L.format,L.colorSpace),Xt=u.convert(L.type),Se=D(L.internalFormat,se,Xt,L.colorSpace),de=L.isVideoTexture!==!0,We=vt.__version===void 0||xt===!0,Z=Et.dataReady;let Vt=F(L,ne);ae(s.TEXTURE_CUBE_MAP,L);let ht;if(Te){de&&We&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,Se,ne.width,ne.height);for(let Mt=0;Mt<6;Mt++){ht=Wt[Mt].mipmaps;for(let It=0;It<ht.length;It++){const Gt=ht[It];L.format!==Ji?se!==null?de?Z&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It,0,0,Gt.width,Gt.height,se,Gt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It,Se,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It,0,0,Gt.width,Gt.height,se,Xt,Gt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It,Se,Gt.width,Gt.height,0,se,Xt,Gt.data)}}}else{if(ht=L.mipmaps,de&&We){ht.length>0&&Vt++;const Mt=jt(Wt[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,Se,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){de?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Wt[Mt].width,Wt[Mt].height,se,Xt,Wt[Mt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Se,Wt[Mt].width,Wt[Mt].height,0,se,Xt,Wt[Mt].data);for(let It=0;It<ht.length;It++){const fe=ht[It].image[Mt].image;de?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It+1,0,0,fe.width,fe.height,se,Xt,fe.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It+1,Se,fe.width,fe.height,0,se,Xt,fe.data)}}else{de?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,se,Xt,Wt[Mt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Se,se,Xt,Wt[Mt]);for(let It=0;It<ht.length;It++){const Gt=ht[It];de?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It+1,0,0,se,Xt,Gt.image[Mt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It+1,Se,se,Xt,Gt.image[Mt])}}}M(L)&&S(s.TEXTURE_CUBE_MAP),vt.__version=Et.version,L.onUpdate&&L.onUpdate(L)}I.__version=L.version}function _t(I,L,rt,xt,Et,vt){const Qt=u.convert(rt.format,rt.colorSpace),Ft=u.convert(rt.type),Ht=D(rt.internalFormat,Qt,Ft,rt.colorSpace),Te=r.get(L),At=r.get(rt);if(At.__renderTarget=L,!Te.__hasExternalTextures){const Wt=Math.max(1,L.width>>vt),ne=Math.max(1,L.height>>vt);Et===s.TEXTURE_3D||Et===s.TEXTURE_2D_ARRAY?i.texImage3D(Et,vt,Ht,Wt,ne,L.depth,0,Qt,Ft,null):i.texImage2D(Et,vt,Ht,Wt,ne,0,Qt,Ft,null)}i.bindFramebuffer(s.FRAMEBUFFER,I),te(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,Et,At.__webglTexture,0,ue(L)):(Et===s.TEXTURE_2D||Et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,Et,At.__webglTexture,vt),i.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(I,L,rt){if(s.bindRenderbuffer(s.RENDERBUFFER,I),L.depthBuffer){const xt=L.depthTexture,Et=xt&&xt.isDepthTexture?xt.type:null,vt=C(L.stencilBuffer,Et),Qt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=ue(L);te(L)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft,vt,L.width,L.height):rt?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,vt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,vt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Qt,s.RENDERBUFFER,I)}else{const xt=L.textures;for(let Et=0;Et<xt.length;Et++){const vt=xt[Et],Qt=u.convert(vt.format,vt.colorSpace),Ft=u.convert(vt.type),Ht=D(vt.internalFormat,Qt,Ft,vt.colorSpace),Te=ue(L);rt&&te(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Ht,L.width,L.height):te(L)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,Ht,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,Ht,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(I,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,I),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=r.get(L.depthTexture);xt.__renderTarget=L,(!xt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),Q(L.depthTexture,0);const Et=xt.__webglTexture,vt=ue(L);if(L.depthTexture.format===Ol)te(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Et,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Et,0);else if(L.depthTexture.format===Pl)te(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Et,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Yt(I){const L=r.get(I),rt=I.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==I.depthTexture){const xt=I.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),xt){const Et=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,xt.removeEventListener("dispose",Et)};xt.addEventListener("dispose",Et),L.__depthDisposeCallback=Et}L.__boundDepthTexture=xt}if(I.depthTexture&&!L.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");Rt(L.__webglFramebuffer,I)}else if(rt){L.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[xt]),L.__webglDepthbuffer[xt]===void 0)L.__webglDepthbuffer[xt]=s.createRenderbuffer(),dt(L.__webglDepthbuffer[xt],I,!1);else{const Et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=L.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,vt)}}else if(i.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),dt(L.__webglDepthbuffer,I,!1);else{const xt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Et),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,Et)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(I,L,rt){const xt=r.get(I);L!==void 0&&_t(xt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),rt!==void 0&&Yt(I)}function Dt(I){const L=I.texture,rt=r.get(I),xt=r.get(L);I.addEventListener("dispose",U);const Et=I.textures,vt=I.isWebGLCubeRenderTarget===!0,Qt=Et.length>1;if(Qt||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=L.version,d.memory.textures++),vt){rt.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(L.mipmaps&&L.mipmaps.length>0){rt.__webglFramebuffer[Ft]=[];for(let Ht=0;Ht<L.mipmaps.length;Ht++)rt.__webglFramebuffer[Ft][Ht]=s.createFramebuffer()}else rt.__webglFramebuffer[Ft]=s.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Ft=0;Ft<L.mipmaps.length;Ft++)rt.__webglFramebuffer[Ft]=s.createFramebuffer()}else rt.__webglFramebuffer=s.createFramebuffer();if(Qt)for(let Ft=0,Ht=Et.length;Ft<Ht;Ft++){const Te=r.get(Et[Ft]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),d.memory.textures++)}if(I.samples>0&&te(I)===!1){rt.__webglMultisampledFramebuffer=s.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Et.length;Ft++){const Ht=Et[Ft];rt.__webglColorRenderbuffer[Ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,rt.__webglColorRenderbuffer[Ft]);const Te=u.convert(Ht.format,Ht.colorSpace),At=u.convert(Ht.type),Wt=D(Ht.internalFormat,Te,At,Ht.colorSpace,I.isXRRenderTarget===!0),ne=ue(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Wt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,rt.__webglColorRenderbuffer[Ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(rt.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(rt.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){i.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),ae(s.TEXTURE_CUBE_MAP,L);for(let Ft=0;Ft<6;Ft++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ht=0;Ht<L.mipmaps.length;Ht++)_t(rt.__webglFramebuffer[Ft][Ht],I,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ht);else _t(rt.__webglFramebuffer[Ft],I,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);M(L)&&S(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Qt){for(let Ft=0,Ht=Et.length;Ft<Ht;Ft++){const Te=Et[Ft],At=r.get(Te);i.bindTexture(s.TEXTURE_2D,At.__webglTexture),ae(s.TEXTURE_2D,Te),_t(rt.__webglFramebuffer,I,Te,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,0),M(Te)&&S(s.TEXTURE_2D)}i.unbindTexture()}else{let Ft=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ft=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ft,xt.__webglTexture),ae(Ft,L),L.mipmaps&&L.mipmaps.length>0)for(let Ht=0;Ht<L.mipmaps.length;Ht++)_t(rt.__webglFramebuffer[Ht],I,L,s.COLOR_ATTACHMENT0,Ft,Ht);else _t(rt.__webglFramebuffer,I,L,s.COLOR_ATTACHMENT0,Ft,0);M(L)&&S(Ft),i.unbindTexture()}I.depthBuffer&&Yt(I)}function kt(I){const L=I.textures;for(let rt=0,xt=L.length;rt<xt;rt++){const Et=L[rt];if(M(Et)){const vt=w(I),Qt=r.get(Et).__webglTexture;i.bindTexture(vt,Qt),S(vt),i.unbindTexture()}}}const ce=[],W=[];function An(I){if(I.samples>0){if(te(I)===!1){const L=I.textures,rt=I.width,xt=I.height;let Et=s.COLOR_BUFFER_BIT;const vt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Qt=r.get(I),Ft=L.length>1;if(Ft)for(let Ht=0;Ht<L.length;Ht++)i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ht=0;Ht<L.length;Ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Et|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Et|=s.STENCIL_BUFFER_BIT)),Ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ht]);const Te=r.get(L[Ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Te,0)}s.blitFramebuffer(0,0,rt,xt,0,0,rt,xt,Et,s.NEAREST),m===!0&&(ce.length=0,W.length=0,ce.push(s.COLOR_ATTACHMENT0+Ht),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ce.push(vt),W.push(vt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ft)for(let Ht=0;Ht<L.length;Ht++){i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ht]);const Te=r.get(L[Ht]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,Te,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&m){const L=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function ue(I){return Math.min(l.maxSamples,I.samples)}function te(I){const L=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Lt(I){const L=d.render.frame;v.get(I)!==L&&(v.set(I,L),I.update())}function Re(I,L){const rt=I.colorSpace,xt=I.format,Et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||rt!==bo&&rt!==da&&(Fe.getTransfer(rt)===Ze?(xt!==Ji||Et!==qa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),L}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=q,this.resetTextureUnits=j,this.setTexture2D=Q,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=Ot,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=te}function IA(s,e){function i(r,l=da){let u;const d=Fe.getTransfer(l);if(r===qa)return s.UNSIGNED_BYTE;if(r===sp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===rp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===X_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===k_)return s.BYTE;if(r===q_)return s.SHORT;if(r===Ll)return s.UNSIGNED_SHORT;if(r===ap)return s.INT;if(r===dr)return s.UNSIGNED_INT;if(r===Va)return s.FLOAT;if(r===Il)return s.HALF_FLOAT;if(r===W_)return s.ALPHA;if(r===Y_)return s.RGB;if(r===Ji)return s.RGBA;if(r===Z_)return s.LUMINANCE;if(r===j_)return s.LUMINANCE_ALPHA;if(r===Ol)return s.DEPTH_COMPONENT;if(r===Pl)return s.DEPTH_STENCIL;if(r===Q_)return s.RED;if(r===op)return s.RED_INTEGER;if(r===K_)return s.RG;if(r===lp)return s.RG_INTEGER;if(r===cp)return s.RGBA_INTEGER;if(r===Fu||r===Iu||r===Hu||r===Vu)if(d===Ze)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Fu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Iu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Fu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Iu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===w0||r===D0||r===U0||r===L0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===w0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===D0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===U0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===L0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===N0||r===O0||r===P0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===N0||r===O0)return d===Ze?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===P0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===z0||r===B0||r===F0||r===I0||r===H0||r===V0||r===G0||r===k0||r===q0||r===X0||r===W0||r===Y0||r===Z0||r===j0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===z0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===B0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===F0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===I0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===H0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===V0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===G0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===k0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===q0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===X0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===W0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Y0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Z0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===j0)return d===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Gu||r===Q0||r===K0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Gu)return d===Ze?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Q0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===K0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===J_||r===J0||r===$0||r===tp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Gu)return u.COMPRESSED_RED_RGTC1_EXT;if(r===J0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$0)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===tp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Nl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const HA=`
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

}`;class GA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Gn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new $i({vertexShader:HA,fragmentShader:VA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Hi(new kl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kA extends Co{constructor(e,i){super();const r=this;let l=null,u=1,d=null,h="local-floor",m=1,g=null,v=null,p=null,_=null,y=null,E=null;const b=new GA,M=i.getContextAttributes();let S=null,w=null;const D=[],C=[],F=new ge;let H=null;const U=new Ii;U.viewport=new pn;const P=new Ii;P.viewport=new pn;const A=[U,P],T=new cE;let z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let tt=D[O];return tt===void 0&&(tt=new t0,D[O]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(O){let tt=D[O];return tt===void 0&&(tt=new t0,D[O]=tt),tt.getGripSpace()},this.getHand=function(O){let tt=D[O];return tt===void 0&&(tt=new t0,D[O]=tt),tt.getHandSpace()};function q(O){const tt=C.indexOf(O.inputSource);if(tt===-1)return;const _t=D[tt];_t!==void 0&&(_t.update(O.inputSource,O.frame,g||d),_t.dispatchEvent({type:O.type,data:O.inputSource}))}function Y(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",Q);for(let O=0;O<D.length;O++){const tt=C[O];tt!==null&&(C[O]=null,D[O].disconnect(tt))}z=null,j=null,b.reset(),e.setRenderTarget(S),y=null,_=null,p=null,l=null,w=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(F.width,F.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){u=O,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(O){g=O},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(S=e.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,dt=null,Rt=null;M.depth&&(Rt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=M.stencil?Pl:Ol,dt=M.stencil?Nl:dr);const Yt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:u};p=new XRWebGLBinding(l,i),_=p.createProjectionLayer(Yt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),w=new pr(_.textureWidth,_.textureHeight,{format:Ji,type:qa,depthTexture:new d2(_.textureWidth,_.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,_t),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new pr(y.framebufferWidth,y.framebufferHeight,{format:Ji,type:qa,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),Le.setContext(l),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(O){for(let tt=0;tt<O.removed.length;tt++){const _t=O.removed[tt],dt=C.indexOf(_t);dt>=0&&(C[dt]=null,D[dt].disconnect(_t))}for(let tt=0;tt<O.added.length;tt++){const _t=O.added[tt];let dt=C.indexOf(_t);if(dt===-1){for(let Yt=0;Yt<D.length;Yt++)if(Yt>=C.length){C.push(_t),dt=Yt;break}else if(C[Yt]===null){C[Yt]=_t,dt=Yt;break}if(dt===-1)break}const Rt=D[dt];Rt&&Rt.connect(_t)}}const B=new lt,G=new lt;function k(O,tt,_t){B.setFromMatrixPosition(tt.matrixWorld),G.setFromMatrixPosition(_t.matrixWorld);const dt=B.distanceTo(G),Rt=tt.projectionMatrix.elements,Yt=_t.projectionMatrix.elements,Ot=Rt[14]/(Rt[10]-1),Dt=Rt[14]/(Rt[10]+1),kt=(Rt[9]+1)/Rt[5],ce=(Rt[9]-1)/Rt[5],W=(Rt[8]-1)/Rt[0],An=(Yt[8]+1)/Yt[0],ue=Ot*W,te=Ot*An,Lt=dt/(-W+An),Re=Lt*-W;if(tt.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Re),O.translateZ(Lt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Rt[10]===-1)O.projectionMatrix.copy(tt.projectionMatrix),O.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const jt=Ot+Lt,I=Dt+Lt,L=ue-Re,rt=te+(dt-Re),xt=kt*Dt/I*jt,Et=ce*Dt/I*jt;O.projectionMatrix.makePerspective(L,rt,xt,Et,jt,I),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ft(O,tt){tt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(tt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let tt=O.near,_t=O.far;b.texture!==null&&(b.depthNear>0&&(tt=b.depthNear),b.depthFar>0&&(_t=b.depthFar)),T.near=P.near=U.near=tt,T.far=P.far=U.far=_t,(z!==T.near||j!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),z=T.near,j=T.far),U.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,T.layers.mask=U.layers.mask|P.layers.mask;const dt=O.parent,Rt=T.cameras;ft(T,dt);for(let Yt=0;Yt<Rt.length;Yt++)ft(Rt[Yt],dt);Rt.length===2?k(T,U,P):T.projectionMatrix.copy(U.projectionMatrix),yt(O,T,dt)};function yt(O,tt,_t){_t===null?O.matrix.copy(tt.matrixWorld):(O.matrix.copy(_t.matrixWorld),O.matrix.invert(),O.matrix.multiply(tt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(tt.projectionMatrix),O.projectionMatrixInverse.copy(tt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=zl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(O){m=O,_!==null&&(_.fixedFoveation=O),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=O)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(T)};let zt=null;function ae(O,tt){if(v=tt.getViewerPose(g||d),E=tt,v!==null){const _t=v.views;y!==null&&(e.setRenderTargetFramebuffer(w,y.framebuffer),e.setRenderTarget(w));let dt=!1;_t.length!==T.cameras.length&&(T.cameras.length=0,dt=!0);for(let Ot=0;Ot<_t.length;Ot++){const Dt=_t[Ot];let kt=null;if(y!==null)kt=y.getViewport(Dt);else{const W=p.getViewSubImage(_,Dt);kt=W.viewport,Ot===0&&(e.setRenderTargetTextures(w,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(w))}let ce=A[Ot];ce===void 0&&(ce=new Ii,ce.layers.enable(Ot),ce.viewport=new pn,A[Ot]=ce),ce.matrix.fromArray(Dt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Dt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(kt.x,kt.y,kt.width,kt.height),Ot===0&&(T.matrix.copy(ce.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),dt===!0&&T.cameras.push(ce)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Ot=p.getDepthInformation(_t[0]);Ot&&Ot.isValid&&Ot.texture&&b.init(e,Ot,l.renderState)}}for(let _t=0;_t<D.length;_t++){const dt=C[_t],Rt=D[_t];dt!==null&&Rt!==void 0&&Rt.update(dt,tt,g||d)}zt&&zt(O,tt),tt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:tt}),E=null}const Le=new m2;Le.setAnimationLoop(ae),this.setAnimationLoop=function(O){zt=O},this.dispose=function(){}}}const lr=new Xa,qA=new _n;function XA(s,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function r(M,S){S.color.getRGB(M.fogColor.value,o2(s)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,w,D,C){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(M,S):S.isMeshToonMaterial?(u(M,S),p(M,S)):S.isMeshPhongMaterial?(u(M,S),v(M,S)):S.isMeshStandardMaterial?(u(M,S),_(M,S),S.isMeshPhysicalMaterial&&y(M,S,C)):S.isMeshMatcapMaterial?(u(M,S),E(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),b(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?m(M,S,w,D):S.isSpriteMaterial?g(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===mi&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===mi&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const w=e.get(S),D=w.envMap,C=w.envMapRotation;D&&(M.envMap.value=D,lr.copy(C),lr.x*=-1,lr.y*=-1,lr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),M.envMapRotation.value.setFromMatrix4(qA.makeRotationFromEuler(lr)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,w,D){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*w,M.scale.value=D*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function v(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,w){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===mi&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=w.texture,M.transmissionSamplerSize.value.set(w.width,w.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function b(M,S){const w=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(w.matrixWorld),M.nearDistance.value=w.shadow.camera.near,M.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function WA(s,e,i,r){let l={},u={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,D){const C=D.program;r.uniformBlockBinding(w,C)}function g(w,D){let C=l[w.id];C===void 0&&(E(w),C=v(w),l[w.id]=C,w.addEventListener("dispose",M));const F=D.program;r.updateUBOMapping(w,F);const H=e.render.frame;u[w.id]!==H&&(_(w),u[w.id]=H)}function v(w){const D=p();w.__bindingPointIndex=D;const C=s.createBuffer(),F=w.__size,H=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,F,H),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,C),C}function p(){for(let w=0;w<h;w++)if(d.indexOf(w)===-1)return d.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(w){const D=l[w.id],C=w.uniforms,F=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let H=0,U=C.length;H<U;H++){const P=Array.isArray(C[H])?C[H]:[C[H]];for(let A=0,T=P.length;A<T;A++){const z=P[A];if(y(z,H,A,F)===!0){const j=z.__offset,q=Array.isArray(z.value)?z.value:[z.value];let Y=0;for(let Q=0;Q<q.length;Q++){const B=q[Q],G=b(B);typeof B=="number"||typeof B=="boolean"?(z.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,j+Y,z.__data)):B.isMatrix3?(z.__data[0]=B.elements[0],z.__data[1]=B.elements[1],z.__data[2]=B.elements[2],z.__data[3]=0,z.__data[4]=B.elements[3],z.__data[5]=B.elements[4],z.__data[6]=B.elements[5],z.__data[7]=0,z.__data[8]=B.elements[6],z.__data[9]=B.elements[7],z.__data[10]=B.elements[8],z.__data[11]=0):(B.toArray(z.__data,Y),Y+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,j,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(w,D,C,F){const H=w.value,U=D+"_"+C;if(F[U]===void 0)return typeof H=="number"||typeof H=="boolean"?F[U]=H:F[U]=H.clone(),!0;{const P=F[U];if(typeof H=="number"||typeof H=="boolean"){if(P!==H)return F[U]=H,!0}else if(P.equals(H)===!1)return P.copy(H),!0}return!1}function E(w){const D=w.uniforms;let C=0;const F=16;for(let U=0,P=D.length;U<P;U++){const A=Array.isArray(D[U])?D[U]:[D[U]];for(let T=0,z=A.length;T<z;T++){const j=A[T],q=Array.isArray(j.value)?j.value:[j.value];for(let Y=0,Q=q.length;Y<Q;Y++){const B=q[Y],G=b(B),k=C%F,ft=k%G.boundary,yt=k+ft;C+=ft,yt!==0&&F-yt<G.storage&&(C+=F-yt),j.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=C,C+=G.storage}}}const H=C%F;return H>0&&(C+=F-H),w.__size=C,w.__cache={},this}function b(w){const D={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(D.boundary=4,D.storage=4):w.isVector2?(D.boundary=8,D.storage=8):w.isVector3||w.isColor?(D.boundary=16,D.storage=12):w.isVector4?(D.boundary=16,D.storage=16):w.isMatrix3?(D.boundary=48,D.storage=48):w.isMatrix4?(D.boundary=64,D.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),D}function M(w){const D=w.target;D.removeEventListener("dispose",M);const C=d.indexOf(D.__bindingPointIndex);d.splice(C,1),s.deleteBuffer(l[D.id]),delete l[D.id],delete u[D.id]}function S(){for(const w in l)s.deleteBuffer(l[w]);d=[],l={},u={}}return{bind:m,update:g,dispose:S}}class YA{constructor(e={}){const{canvas:i=EM(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=d;const E=new Uint32Array(4),b=new Int32Array(4);let M=null,S=null;const w=[],D=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1;this._outputColorSpace=bn;let H=0,U=0,P=null,A=-1,T=null;const z=new pn,j=new pn;let q=null;const Y=new Ke(0);let Q=0,B=i.width,G=i.height,k=1,ft=null,yt=null;const zt=new pn(0,0,B,G),ae=new pn(0,0,B,G);let Le=!1;const O=new f2;let tt=!1,_t=!1;const dt=new _n,Rt=new _n,Yt=new lt,Ot=new pn,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function ce(){return P===null?k:1}let W=r;function An(N,et){return i.getContext(N,et)}try{const N={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${ip}`),i.addEventListener("webglcontextlost",Mt,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),W===null){const et="webgl2";if(W=An(et,N),W===null)throw An(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ue,te,Lt,Re,jt,I,L,rt,xt,Et,vt,Qt,Ft,Ht,Te,At,Wt,ne,se,Xt,Se,de,We,Z;function Vt(){ue=new i3(W),ue.init(),de=new IA(W,ue),te=new Qb(W,ue,e,de),Lt=new BA(W,ue),te.reverseDepthBuffer&&_&&Lt.buffers.depth.setReversed(!0),Re=new r3(W),jt=new TA,I=new FA(W,ue,Lt,jt,te,de,Re),L=new Jb(C),rt=new n3(C),xt=new hE(W),We=new Zb(W,xt),Et=new a3(W,xt,Re,We),vt=new l3(W,Et,xt,Re),se=new o3(W,te,I),At=new Kb(jt),Qt=new EA(C,L,rt,ue,te,We,At),Ft=new XA(C,jt),Ht=new AA,Te=new LA(ue),ne=new Yb(C,L,rt,Lt,vt,y,m),Wt=new PA(C,vt,te),Z=new WA(W,Re,te,Lt),Xt=new jb(W,ue,Re),Se=new s3(W,ue,Re),Re.programs=Qt.programs,C.capabilities=te,C.extensions=ue,C.properties=jt,C.renderLists=Ht,C.shadowMap=Wt,C.state=Lt,C.info=Re}Vt();const ht=new kA(C,W);this.xr=ht,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const N=ue.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ue.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(N){N!==void 0&&(k=N,this.setSize(B,G,!1))},this.getSize=function(N){return N.set(B,G)},this.setSize=function(N,et,ct=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=N,G=et,i.width=Math.floor(N*k),i.height=Math.floor(et*k),ct===!0&&(i.style.width=N+"px",i.style.height=et+"px"),this.setViewport(0,0,N,et)},this.getDrawingBufferSize=function(N){return N.set(B*k,G*k).floor()},this.setDrawingBufferSize=function(N,et,ct){B=N,G=et,k=ct,i.width=Math.floor(N*ct),i.height=Math.floor(et*ct),this.setViewport(0,0,N,et)},this.getCurrentViewport=function(N){return N.copy(z)},this.getViewport=function(N){return N.copy(zt)},this.setViewport=function(N,et,ct,ut){N.isVector4?zt.set(N.x,N.y,N.z,N.w):zt.set(N,et,ct,ut),Lt.viewport(z.copy(zt).multiplyScalar(k).round())},this.getScissor=function(N){return N.copy(ae)},this.setScissor=function(N,et,ct,ut){N.isVector4?ae.set(N.x,N.y,N.z,N.w):ae.set(N,et,ct,ut),Lt.scissor(j.copy(ae).multiplyScalar(k).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(N){Lt.setScissorTest(Le=N)},this.setOpaqueSort=function(N){ft=N},this.setTransparentSort=function(N){yt=N},this.getClearColor=function(N){return N.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(N=!0,et=!0,ct=!0){let ut=0;if(N){let nt=!1;if(P!==null){const bt=P.texture.format;nt=bt===cp||bt===lp||bt===op}if(nt){const bt=P.texture.type,wt=bt===qa||bt===dr||bt===Ll||bt===Nl||bt===sp||bt===rp,Ct=ne.getClearColor(),Pt=ne.getClearAlpha(),ee=Ct.r,re=Ct.g,$t=Ct.b;wt?(E[0]=ee,E[1]=re,E[2]=$t,E[3]=Pt,W.clearBufferuiv(W.COLOR,0,E)):(b[0]=ee,b[1]=re,b[2]=$t,b[3]=Pt,W.clearBufferiv(W.COLOR,0,b))}else ut|=W.COLOR_BUFFER_BIT}et&&(ut|=W.DEPTH_BUFFER_BIT),ct&&(ut|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Mt,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),ne.dispose(),Ht.dispose(),Te.dispose(),jt.dispose(),L.dispose(),rt.dispose(),vt.dispose(),We.dispose(),Z.dispose(),Qt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Jn),ht.removeEventListener("sessionend",ql),ma.stop()};function Mt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const N=Re.autoReset,et=Wt.enabled,ct=Wt.autoUpdate,ut=Wt.needsUpdate,nt=Wt.type;Vt(),Re.autoReset=N,Wt.enabled=et,Wt.autoUpdate=ct,Wt.needsUpdate=ut,Wt.type=nt}function Gt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function fe(N){const et=N.target;et.removeEventListener("dispose",fe),cn(et)}function cn(N){On(N),jt.remove(N)}function On(N){const et=jt.get(N).programs;et!==void 0&&(et.forEach(function(ct){Qt.releaseProgram(ct)}),N.isShaderMaterial&&Qt.releaseShaderCache(N))}this.renderBufferDirect=function(N,et,ct,ut,nt,bt){et===null&&(et=Dt);const wt=nt.isMesh&&nt.matrixWorld.determinant()<0,Ct=Ju(N,et,ct,ut,nt);Lt.setMaterial(ut,wt);let Pt=ct.index,ee=1;if(ut.wireframe===!0){if(Pt=Et.getWireframeAttribute(ct),Pt===void 0)return;ee=2}const re=ct.drawRange,$t=ct.attributes.position;let Oe=re.start*ee,ze=(re.start+re.count)*ee;bt!==null&&(Oe=Math.max(Oe,bt.start*ee),ze=Math.min(ze,(bt.start+bt.count)*ee)),Pt!==null?(Oe=Math.max(Oe,0),ze=Math.min(ze,Pt.count)):$t!=null&&(Oe=Math.max(Oe,0),ze=Math.min(ze,$t.count));const en=ze-Oe;if(en<0||en===1/0)return;We.setup(nt,ut,Ct,ct,Pt);let Je,be=Xt;if(Pt!==null&&(Je=xt.get(Pt),be=Se,be.setIndex(Je)),nt.isMesh)ut.wireframe===!0?(Lt.setLineWidth(ut.wireframeLinewidth*ce()),be.setMode(W.LINES)):be.setMode(W.TRIANGLES);else if(nt.isLine){let Kt=ut.linewidth;Kt===void 0&&(Kt=1),Lt.setLineWidth(Kt*ce()),nt.isLineSegments?be.setMode(W.LINES):nt.isLineLoop?be.setMode(W.LINE_LOOP):be.setMode(W.LINE_STRIP)}else nt.isPoints?be.setMode(W.POINTS):nt.isSprite&&be.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)ku("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))be.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Kt=nt._multiDrawStarts,un=nt._multiDrawCounts,we=nt._multiDrawCount,zn=Pt?xt.get(Pt).bytesPerElement:1,on=jt.get(ut).currentProgram.getUniforms();for(let $n=0;$n<we;$n++)on.setValue(W,"_gl_DrawID",$n),be.render(Kt[$n]/zn,un[$n])}else if(nt.isInstancedMesh)be.renderInstances(Oe,en,nt.count);else if(ct.isInstancedBufferGeometry){const Kt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,un=Math.min(ct.instanceCount,Kt);be.renderInstances(Oe,en,un)}else be.render(Oe,en)};function Ne(N,et,ct){N.transparent===!0&&N.side===Qi&&N.forceSinglePass===!1?(N.side=mi,N.needsUpdate=!0,va(N,et,ct),N.side=Ls,N.needsUpdate=!0,va(N,et,ct),N.side=Qi):va(N,et,ct)}this.compile=function(N,et,ct=null){ct===null&&(ct=N),S=Te.get(ct),S.init(et),D.push(S),ct.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),N!==ct&&N.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights();const ut=new Set;return N.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const bt=nt.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Ct=bt[wt];Ne(Ct,ct,nt),ut.add(Ct)}else Ne(bt,ct,nt),ut.add(bt)}),S=D.pop(),ut},this.compileAsync=function(N,et,ct=null){const ut=this.compile(N,et,ct);return new Promise(nt=>{function bt(){if(ut.forEach(function(wt){jt.get(wt).currentProgram.isReady()&&ut.delete(wt)}),ut.size===0){nt(N);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let rn=null;function Pn(N){rn&&rn(N)}function Jn(){ma.stop()}function ql(){ma.start()}const ma=new m2;ma.setAnimationLoop(Pn),typeof self<"u"&&ma.setContext(self),this.setAnimationLoop=function(N){rn=N,ht.setAnimationLoop(N),N===null?ma.stop():ma.start()},ht.addEventListener("sessionstart",Jn),ht.addEventListener("sessionend",ql),this.render=function(N,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(et),et=ht.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,et,P),S=Te.get(N,D.length),S.init(et),D.push(S),Rt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),O.setFromProjectionMatrix(Rt),_t=this.localClippingEnabled,tt=At.init(this.clippingPlanes,_t),M=Ht.get(N,w.length),M.init(),w.push(M),ht.enabled===!0&&ht.isPresenting===!0){const bt=C.xr.getDepthSensingMesh();bt!==null&&Do(bt,et,-1/0,C.sortObjects)}Do(N,et,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(ft,yt),kt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,kt&&ne.addToRenderList(M,N),this.info.render.frame++,tt===!0&&At.beginShadows();const ct=S.state.shadowsArray;Wt.render(ct,N,et),tt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,nt=M.transmissive;if(S.setupLights(),et.isArrayCamera){const bt=et.cameras;if(nt.length>0)for(let wt=0,Ct=bt.length;wt<Ct;wt++){const Pt=bt[wt];Os(ut,nt,N,Pt)}kt&&ne.render(N);for(let wt=0,Ct=bt.length;wt<Ct;wt++){const Pt=bt[wt];Ns(M,N,Pt,Pt.viewport)}}else nt.length>0&&Os(ut,nt,N,et),kt&&ne.render(N),Ns(M,N,et);P!==null&&U===0&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(C,N,et),We.resetDefaultState(),A=-1,T=null,D.pop(),D.length>0?(S=D[D.length-1],tt===!0&&At.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function Do(N,et,ct,ut){if(N.visible===!1)return;if(N.layers.test(et.layers)){if(N.isGroup)ct=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(et);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){ut&&Ot.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Rt);const wt=vt.update(N),Ct=N.material;Ct.visible&&M.push(N,wt,Ct,ct,Ot.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){const wt=vt.update(N),Ct=N.material;if(ut&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ot.copy(N.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ot.copy(wt.boundingSphere.center)),Ot.applyMatrix4(N.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ct)){const Pt=wt.groups;for(let ee=0,re=Pt.length;ee<re;ee++){const $t=Pt[ee],Oe=Ct[$t.materialIndex];Oe&&Oe.visible&&M.push(N,wt,Oe,ct,Ot.z,$t)}}else Ct.visible&&M.push(N,wt,Ct,ct,Ot.z,null)}}const bt=N.children;for(let wt=0,Ct=bt.length;wt<Ct;wt++)Do(bt[wt],et,ct,ut)}function Ns(N,et,ct,ut){const nt=N.opaque,bt=N.transmissive,wt=N.transparent;S.setupLightsView(ct),tt===!0&&At.setGlobalState(C.clippingPlanes,ct),ut&&Lt.viewport(z.copy(ut)),nt.length>0&&ga(nt,et,ct),bt.length>0&&ga(bt,et,ct),wt.length>0&&ga(wt,et,ct),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Os(N,et,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ut.id]===void 0&&(S.state.transmissionRenderTarget[ut.id]=new pr(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Il:qa,minFilter:Ha,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));const bt=S.state.transmissionRenderTarget[ut.id],wt=ut.viewport||z;bt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);const Ct=C.getRenderTarget();C.setRenderTarget(bt),C.getClearColor(Y),Q=C.getClearAlpha(),Q<1&&C.setClearColor(16777215,.5),C.clear(),kt&&ne.render(ct);const Pt=C.toneMapping;C.toneMapping=Us;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),S.setupLightsView(ut),tt===!0&&At.setGlobalState(C.clippingPlanes,ut),ga(N,ct,ut),I.updateMultisampleRenderTarget(bt),I.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let $t=0,Oe=et.length;$t<Oe;$t++){const ze=et[$t],en=ze.object,Je=ze.geometry,be=ze.material,Kt=ze.group;if(be.side===Qi&&en.layers.test(ut.layers)){const un=be.side;be.side=mi,be.needsUpdate=!0,ta(en,ct,ut,Je,be,Kt),be.side=un,be.needsUpdate=!0,re=!0}}re===!0&&(I.updateMultisampleRenderTarget(bt),I.updateRenderTargetMipmap(bt))}C.setRenderTarget(Ct),C.setClearColor(Y,Q),ee!==void 0&&(ut.viewport=ee),C.toneMapping=Pt}function ga(N,et,ct){const ut=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,bt=N.length;nt<bt;nt++){const wt=N[nt],Ct=wt.object,Pt=wt.geometry,ee=wt.group;let re=wt.material;re.allowOverride===!0&&ut!==null&&(re=ut),Ct.layers.test(ct.layers)&&ta(Ct,et,ct,Pt,re,ee)}}function ta(N,et,ct,ut,nt,bt){N.onBeforeRender(C,et,ct,ut,nt,bt),N.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),nt.onBeforeRender(C,et,ct,ut,N,bt),nt.transparent===!0&&nt.side===Qi&&nt.forceSinglePass===!1?(nt.side=mi,nt.needsUpdate=!0,C.renderBufferDirect(ct,et,ut,nt,N,bt),nt.side=Ls,nt.needsUpdate=!0,C.renderBufferDirect(ct,et,ut,nt,N,bt),nt.side=Qi):C.renderBufferDirect(ct,et,ut,nt,N,bt),N.onAfterRender(C,et,ct,ut,nt,bt)}function va(N,et,ct){et.isScene!==!0&&(et=Dt);const ut=jt.get(N),nt=S.state.lights,bt=S.state.shadowsArray,wt=nt.state.version,Ct=Qt.getParameters(N,nt.state,bt,et,ct),Pt=Qt.getProgramCacheKey(Ct);let ee=ut.programs;ut.environment=N.isMeshStandardMaterial?et.environment:null,ut.fog=et.fog,ut.envMap=(N.isMeshStandardMaterial?rt:L).get(N.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&N.envMap===null?et.environmentRotation:N.envMapRotation,ee===void 0&&(N.addEventListener("dispose",fe),ee=new Map,ut.programs=ee);let re=ee.get(Pt);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===wt)return Uo(N,Ct),re}else Ct.uniforms=Qt.getUniforms(N),N.onBeforeCompile(Ct,C),re=Qt.acquireProgram(Ct,Pt),ee.set(Pt,re),ut.uniforms=Ct.uniforms;const $t=ut.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&($t.clippingPlanes=At.uniform),Uo(N,Ct),ut.needsLights=Lo(N),ut.lightsStateVersion=wt,ut.needsLights&&($t.ambientLightColor.value=nt.state.ambient,$t.lightProbe.value=nt.state.probe,$t.directionalLights.value=nt.state.directional,$t.directionalLightShadows.value=nt.state.directionalShadow,$t.spotLights.value=nt.state.spot,$t.spotLightShadows.value=nt.state.spotShadow,$t.rectAreaLights.value=nt.state.rectArea,$t.ltc_1.value=nt.state.rectAreaLTC1,$t.ltc_2.value=nt.state.rectAreaLTC2,$t.pointLights.value=nt.state.point,$t.pointLightShadows.value=nt.state.pointShadow,$t.hemisphereLights.value=nt.state.hemi,$t.directionalShadowMap.value=nt.state.directionalShadowMap,$t.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,$t.spotShadowMap.value=nt.state.spotShadowMap,$t.spotLightMatrix.value=nt.state.spotLightMatrix,$t.spotLightMap.value=nt.state.spotLightMap,$t.pointShadowMap.value=nt.state.pointShadowMap,$t.pointShadowMatrix.value=nt.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function Ya(N){if(N.uniformsList===null){const et=N.currentProgram.getUniforms();N.uniformsList=qu.seqWithValue(et.seq,N.uniforms)}return N.uniformsList}function Uo(N,et){const ct=jt.get(N);ct.outputColorSpace=et.outputColorSpace,ct.batching=et.batching,ct.batchingColor=et.batchingColor,ct.instancing=et.instancing,ct.instancingColor=et.instancingColor,ct.instancingMorph=et.instancingMorph,ct.skinning=et.skinning,ct.morphTargets=et.morphTargets,ct.morphNormals=et.morphNormals,ct.morphColors=et.morphColors,ct.morphTargetsCount=et.morphTargetsCount,ct.numClippingPlanes=et.numClippingPlanes,ct.numIntersection=et.numClipIntersection,ct.vertexAlphas=et.vertexAlphas,ct.vertexTangents=et.vertexTangents,ct.toneMapping=et.toneMapping}function Ju(N,et,ct,ut,nt){et.isScene!==!0&&(et=Dt),I.resetTextureUnits();const bt=et.fog,wt=ut.isMeshStandardMaterial?et.environment:null,Ct=P===null?C.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bo,Pt=(ut.isMeshStandardMaterial?rt:L).get(ut.envMap||wt),ee=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,re=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!ct.morphAttributes.position,Oe=!!ct.morphAttributes.normal,ze=!!ct.morphAttributes.color;let en=Us;ut.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(en=C.toneMapping);const Je=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,be=Je!==void 0?Je.length:0,Kt=jt.get(ut),un=S.state.lights;if(tt===!0&&(_t===!0||N!==T)){const kn=N===T&&ut.id===A;At.setState(ut,N,kn)}let we=!1;ut.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==un.state.version||Kt.outputColorSpace!==Ct||nt.isBatchedMesh&&Kt.batching===!1||!nt.isBatchedMesh&&Kt.batching===!0||nt.isBatchedMesh&&Kt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Kt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Kt.instancing===!1||!nt.isInstancedMesh&&Kt.instancing===!0||nt.isSkinnedMesh&&Kt.skinning===!1||!nt.isSkinnedMesh&&Kt.skinning===!0||nt.isInstancedMesh&&Kt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Kt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Kt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Kt.instancingMorph===!1&&nt.morphTexture!==null||Kt.envMap!==Pt||ut.fog===!0&&Kt.fog!==bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==At.numPlanes||Kt.numIntersection!==At.numIntersection)||Kt.vertexAlphas!==ee||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==Oe||Kt.morphColors!==ze||Kt.toneMapping!==en||Kt.morphTargetsCount!==be)&&(we=!0):(we=!0,Kt.__version=ut.version);let zn=Kt.currentProgram;we===!0&&(zn=va(ut,et,nt));let on=!1,$n=!1,Za=!1;const $e=zn.getUniforms(),xn=Kt.uniforms;if(Lt.useProgram(zn.program)&&(on=!0,$n=!0,Za=!0),ut.id!==A&&(A=ut.id,$n=!0),on||T!==N){Lt.buffers.depth.getReversed()?(dt.copy(N.projectionMatrix),bM(dt),AM(dt),$e.setValue(W,"projectionMatrix",dt)):$e.setValue(W,"projectionMatrix",N.projectionMatrix),$e.setValue(W,"viewMatrix",N.matrixWorldInverse);const qn=$e.map.cameraPosition;qn!==void 0&&qn.setValue(W,Yt.setFromMatrixPosition(N.matrixWorld)),te.logarithmicDepthBuffer&&$e.setValue(W,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&$e.setValue(W,"isOrthographic",N.isOrthographicCamera===!0),T!==N&&(T=N,$n=!0,Za=!0)}if(nt.isSkinnedMesh){$e.setOptional(W,nt,"bindMatrix"),$e.setOptional(W,nt,"bindMatrixInverse");const kn=nt.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),$e.setValue(W,"boneTexture",kn.boneTexture,I))}nt.isBatchedMesh&&($e.setOptional(W,nt,"batchingTexture"),$e.setValue(W,"batchingTexture",nt._matricesTexture,I),$e.setOptional(W,nt,"batchingIdTexture"),$e.setValue(W,"batchingIdTexture",nt._indirectTexture,I),$e.setOptional(W,nt,"batchingColorTexture"),nt._colorsTexture!==null&&$e.setValue(W,"batchingColorTexture",nt._colorsTexture,I));const Cn=ct.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&se.update(nt,ct,zn),($n||Kt.receiveShadow!==nt.receiveShadow)&&(Kt.receiveShadow=nt.receiveShadow,$e.setValue(W,"receiveShadow",nt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(xn.envMap.value=Pt,xn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&et.environment!==null&&(xn.envMapIntensity.value=et.environmentIntensity),$n&&($e.setValue(W,"toneMappingExposure",C.toneMappingExposure),Kt.needsLights&&Xl(xn,Za),bt&&ut.fog===!0&&Ft.refreshFogUniforms(xn,bt),Ft.refreshMaterialUniforms(xn,ut,k,G,S.state.transmissionRenderTarget[N.id]),qu.upload(W,Ya(Kt),xn,I)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(qu.upload(W,Ya(Kt),xn,I),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&$e.setValue(W,"center",nt.center),$e.setValue(W,"modelViewMatrix",nt.modelViewMatrix),$e.setValue(W,"normalMatrix",nt.normalMatrix),$e.setValue(W,"modelMatrix",nt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const kn=ut.uniformsGroups;for(let qn=0,mr=kn.length;qn<mr;qn++){const _a=kn[qn];Z.update(_a,zn),Z.bind(_a,zn)}}return zn}function Xl(N,et){N.ambientLightColor.needsUpdate=et,N.lightProbe.needsUpdate=et,N.directionalLights.needsUpdate=et,N.directionalLightShadows.needsUpdate=et,N.pointLights.needsUpdate=et,N.pointLightShadows.needsUpdate=et,N.spotLights.needsUpdate=et,N.spotLightShadows.needsUpdate=et,N.rectAreaLights.needsUpdate=et,N.hemisphereLights.needsUpdate=et}function Lo(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,et,ct){const ut=jt.get(N);ut.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),jt.get(N.texture).__webglTexture=et,jt.get(N.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,et){const ct=jt.get(N);ct.__webglFramebuffer=et,ct.__useDefaultFramebuffer=et===void 0};const Ps=W.createFramebuffer();this.setRenderTarget=function(N,et=0,ct=0){P=N,H=et,U=ct;let ut=!0,nt=null,bt=!1,wt=!1;if(N){const Pt=jt.get(N);if(Pt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(W.FRAMEBUFFER,null),ut=!1;else if(Pt.__webglFramebuffer===void 0)I.setupRenderTarget(N);else if(Pt.__hasExternalTextures)I.rebindTextures(N,jt.get(N.texture).__webglTexture,jt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const $t=N.depthTexture;if(Pt.__boundDepthTexture!==$t){if($t!==null&&jt.has($t)&&(N.width!==$t.image.width||N.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(N)}}const ee=N.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(wt=!0);const re=jt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(re[et])?nt=re[et][ct]:nt=re[et],bt=!0):N.samples>0&&I.useMultisampledRTT(N)===!1?nt=jt.get(N).__webglMultisampledFramebuffer:Array.isArray(re)?nt=re[ct]:nt=re,z.copy(N.viewport),j.copy(N.scissor),q=N.scissorTest}else z.copy(zt).multiplyScalar(k).floor(),j.copy(ae).multiplyScalar(k).floor(),q=Le;if(ct!==0&&(nt=Ps),Lt.bindFramebuffer(W.FRAMEBUFFER,nt)&&ut&&Lt.drawBuffers(N,nt),Lt.viewport(z),Lt.scissor(j),Lt.setScissorTest(q),bt){const Pt=jt.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt.__webglTexture,ct)}else if(wt){const Pt=jt.get(N.texture),ee=et;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pt.__webglTexture,ct,ee)}else if(N!==null&&ct!==0){const Pt=jt.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pt.__webglTexture,ct)}A=-1},this.readRenderTargetPixels=function(N,et,ct,ut,nt,bt,wt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){Lt.bindFramebuffer(W.FRAMEBUFFER,Ct);try{const Pt=N.texture,ee=Pt.format,re=Pt.type;if(!te.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=N.width-ut&&ct>=0&&ct<=N.height-nt&&W.readPixels(et,ct,ut,nt,de.convert(ee),de.convert(re),bt)}finally{const Pt=P!==null?jt.get(P).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(N,et,ct,ut,nt,bt,wt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct)if(et>=0&&et<=N.width-ut&&ct>=0&&ct<=N.height-nt){Lt.bindFramebuffer(W.FRAMEBUFFER,Ct);const Pt=N.texture,ee=Pt.format,re=Pt.type;if(!te.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$t),W.bufferData(W.PIXEL_PACK_BUFFER,bt.byteLength,W.STREAM_READ),W.readPixels(et,ct,ut,nt,de.convert(ee),de.convert(re),0);const Oe=P!==null?jt.get(P).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,Oe);const ze=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await TM(W,ze,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$t),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,bt),W.deleteBuffer($t),W.deleteSync(ze),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,et=null,ct=0){const ut=Math.pow(2,-ct),nt=Math.floor(N.image.width*ut),bt=Math.floor(N.image.height*ut),wt=et!==null?et.x:0,Ct=et!==null?et.y:0;I.setTexture2D(N,0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,wt,Ct,nt,bt),Lt.unbindTexture()};const $u=W.createFramebuffer(),Wl=W.createFramebuffer();this.copyTextureToTexture=function(N,et,ct=null,ut=null,nt=0,bt=null){bt===null&&(nt!==0?(ku("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=nt,nt=0):bt=0);let wt,Ct,Pt,ee,re,$t,Oe,ze,en;const Je=N.isCompressedTexture?N.mipmaps[bt]:N.image;if(ct!==null)wt=ct.max.x-ct.min.x,Ct=ct.max.y-ct.min.y,Pt=ct.isBox3?ct.max.z-ct.min.z:1,ee=ct.min.x,re=ct.min.y,$t=ct.isBox3?ct.min.z:0;else{const Cn=Math.pow(2,-nt);wt=Math.floor(Je.width*Cn),Ct=Math.floor(Je.height*Cn),N.isDataArrayTexture?Pt=Je.depth:N.isData3DTexture?Pt=Math.floor(Je.depth*Cn):Pt=1,ee=0,re=0,$t=0}ut!==null?(Oe=ut.x,ze=ut.y,en=ut.z):(Oe=0,ze=0,en=0);const be=de.convert(et.format),Kt=de.convert(et.type);let un;et.isData3DTexture?(I.setTexture3D(et,0),un=W.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(I.setTexture2DArray(et,0),un=W.TEXTURE_2D_ARRAY):(I.setTexture2D(et,0),un=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,et.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,et.unpackAlignment);const we=W.getParameter(W.UNPACK_ROW_LENGTH),zn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),on=W.getParameter(W.UNPACK_SKIP_PIXELS),$n=W.getParameter(W.UNPACK_SKIP_ROWS),Za=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Je.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Je.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ee),W.pixelStorei(W.UNPACK_SKIP_ROWS,re),W.pixelStorei(W.UNPACK_SKIP_IMAGES,$t);const $e=N.isDataArrayTexture||N.isData3DTexture,xn=et.isDataArrayTexture||et.isData3DTexture;if(N.isDepthTexture){const Cn=jt.get(N),kn=jt.get(et),qn=jt.get(Cn.__renderTarget),mr=jt.get(kn.__renderTarget);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let _a=0;_a<Pt;_a++)$e&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,nt,$t+_a),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.get(et).__webglTexture,bt,en+_a)),W.blitFramebuffer(ee,re,wt,Ct,Oe,ze,wt,Ct,W.DEPTH_BUFFER_BIT,W.NEAREST);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(nt!==0||N.isRenderTargetTexture||jt.has(N)){const Cn=jt.get(N),kn=jt.get(et);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,$u),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Wl);for(let qn=0;qn<Pt;qn++)$e?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Cn.__webglTexture,nt,$t+qn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Cn.__webglTexture,nt),xn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,kn.__webglTexture,bt,en+qn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kn.__webglTexture,bt),nt!==0?W.blitFramebuffer(ee,re,wt,Ct,Oe,ze,wt,Ct,W.COLOR_BUFFER_BIT,W.NEAREST):xn?W.copyTexSubImage3D(un,bt,Oe,ze,en+qn,ee,re,wt,Ct):W.copyTexSubImage2D(un,bt,Oe,ze,ee,re,wt,Ct);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else xn?N.isDataTexture||N.isData3DTexture?W.texSubImage3D(un,bt,Oe,ze,en,wt,Ct,Pt,be,Kt,Je.data):et.isCompressedArrayTexture?W.compressedTexSubImage3D(un,bt,Oe,ze,en,wt,Ct,Pt,be,Je.data):W.texSubImage3D(un,bt,Oe,ze,en,wt,Ct,Pt,be,Kt,Je):N.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,bt,Oe,ze,wt,Ct,be,Kt,Je.data):N.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,bt,Oe,ze,Je.width,Je.height,be,Je.data):W.texSubImage2D(W.TEXTURE_2D,bt,Oe,ze,wt,Ct,be,Kt,Je);W.pixelStorei(W.UNPACK_ROW_LENGTH,we),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,zn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,on),W.pixelStorei(W.UNPACK_SKIP_ROWS,$n),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Za),bt===0&&et.generateMipmaps&&W.generateMipmap(un),Lt.unbindTexture()},this.copyTextureToTexture3D=function(N,et,ct=null,ut=null,nt=0){return ku('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,et,ct,ut,nt)},this.initRenderTarget=function(N){jt.get(N).__webglFramebuffer===void 0&&I.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?I.setTextureCube(N,0):N.isData3DTexture?I.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?I.setTexture2DArray(N,0):I.setTexture2D(N,0),Lt.unbindTexture()},this.resetState=function(){H=0,U=0,P=null,Lt.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Fe._getUnpackColorSpace()}}const ZA="/cassell-chronicle/",Fa=s=>`${ZA}assets/cinema/${s}`;function He(s){const e=Math.sin(s*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function jA(s,e,i,r,l){if(s.length<3)return[];const u=[],d=h=>(h[0]-e)*r+(h[1]-i)*l;for(let h=0;h<s.length;h++){const m=s[h],g=s[(h+1)%s.length],v=d(m),p=d(g);if(v<=0&&u.push(m),v<0&&p>0||v>0&&p<0){const _=v/(v-p);u.push([m[0]+(g[0]-m[0])*_,m[1]+(g[1]-m[1])*_])}}return u}function QA(){const s=Math.cos(.44),e=Math.sin(.44),i=[];i.push([-.03,.02]);const r=77,l=2.39996323;for(let h=1;h<=r;h++){const m=h/r,g=Math.pow(m,.68)*1.24+(He(h*11.3+2.1)-.5)*.14,v=h*l+(He(h*17.7+4.3)-.5)*.72,p=Math.cos(v)*g*1.18,_=Math.sin(v)*g*.86,y=p*s-_*e-.03+(He(h*23.1)-.5)*.08,E=p*e+_*s+.02+(He(h*29.3)-.5)*.08;i.push([y,E])}const u=[[-1.04,-1.04],[1.04,-1.04],[1.04,1.04],[-1.04,1.04]],d=[];for(let h=0;h<i.length;h++){const[m,g]=i[h];let v=u;for(let w=0;w<i.length;w++){if(h===w)continue;const[D,C]=i[w],F=(m+D)*.5,H=(g+C)*.5,U=D-m,P=C-g;if(v=jA(v,F,H,U,P),v.length<3)break}if(v.length<3)continue;let p=0,_=0;for(const w of v)p+=w[0],_+=w[1];p/=v.length,_/=v.length;const y=Math.hypot(p+.03,_-.02),E=y>.001?(p+.03)/y:(He(h*11.3)-.5)*2,b=y>.001?(_-.02)/y:(He(h*13.7)-.5)*2,M=new lt(.48+(He(h*17.9)-.5)*.55,-E*.38+(He(h*23.3)-.5)*.55,(He(h*29.1)-.5)*.22).normalize(),S=Math.min(.68,Math.pow(y,.88)*.56+He(h*31.7)*.08);d.push({poly:v,cx:p,cy:_,dist:y,delay:S,vx:-E*(y>.18?.16:.03)+(He(h*37.3)-.5)*.05,vy:-b*.08-(y<.36?.16:.06)+(He(h*41.1)-.5)*.04,vz:y<.42?-1.45-He(h*43.9)*.45:-.95-He(h*43.9)*.4,grav:(y<.45?1.25:1)+He(h*47.3)*.42,rotAxis:M,rotSpeed:.55+He(h*53.1)*.72,seed:He(h*59.7)})}return d}function KA(){const e=[],i=[],r=[],l=[],u=[];for(let h=0;h<90;h++){const m=He(h*13.7+1)*Math.PI*2,g=Math.pow(He(h*19.3+2),.72)*1.02,v=Math.cos(m)*g,p=Math.sin(m)*g,_=.006+He(h*23.1+3)*.015,y=.35+He(h*29.7+4)*.55,E=[[0,_],[-_*y,-_*.65],[_*y*.9,-_*.45]],b=.14+Math.min(.66,g*.52+He(h*31.3)*.1),M=-Math.cos(m)*(.04+He(h*37.9)*.1),S=-.08-He(h*41.7)*.14,w=-.65-He(h*43.1)*.85,D=1.1+He(h*47.9)*.75,C=new lt(He(h*53.3)-.5,He(h*59.1)-.5,He(h*61.7)-.5).normalize(),F=2.8+He(h*67.3)*4.5,H=He(h*71.9);for(const[U,P]of E)e.push(U,P,0),i.push(v,p,g),r.push(M,S,w),l.push(C.x,C.y,C.z),u.push(b,D,F,H)}const d=new Wa;return d.setAttribute("position",new Un(e,3)),d.setAttribute("aCenter",new Un(i,3)),d.setAttribute("aVel",new Un(r,3)),d.setAttribute("aAxis",new Un(l,3)),d.setAttribute("aParam",new Un(u,4)),d}class JA{constructor(e,i,r,l){st(this,"act",0);st(this,"active",!1);st(this,"disposed",!1);st(this,"act1Color",null);st(this,"act1Depth",null);st(this,"act1Aspect",1920/1088);st(this,"liveCamShift",new ge(0,0));st(this,"liveSunBreath",.85);st(this,"act2Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:Fa("erii-judgment.mp4"),webm:Fa("erii-judgment.webm")});st(this,"act2EndStill",null);st(this,"act2EndDepth",null);st(this,"act2EndAspect",1920/860);st(this,"act2Poster",null);st(this,"act2PosterAspect",1920/860);st(this,"act2Loading",!1);st(this,"act2Started",!1);st(this,"act2Prewarmed",!1);st(this,"act2Held",!1);st(this,"act2HoldMix",0);st(this,"act2FallbackTime",0);st(this,"act3Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:Fa("erii-redwell.mp4"),webm:Fa("erii-redwell.webm")});st(this,"act3Poster",null);st(this,"act3PosterAspect",16/9);st(this,"act3Loading",!1);st(this,"baseCamZ",1/Math.tan(21*Math.PI/180));st(this,"shatterScene",new u2);st(this,"shatterCam",new Ii(42,16/9,.1,24));st(this,"shatterMesh");st(this,"shatterMat");st(this,"debrisMesh");st(this,"debrisMat");st(this,"disposables",[]);st(this,"clickShockAge",-1);st(this,"phase","idle");st(this,"phaseTime",0);st(this,"redWellTime",0);st(this,"redWellWaitTime",0);st(this,"redWellDuration",5.65);st(this,"onActChange");st(this,"onAudioEvent");this.loader=e,this.fallbackDepth=i,this.onActChange=r,this.onAudioEvent=l,this.shatterCam.position.set(0,0,this.baseCamZ),this.shatterCam.lookAt(0,0,0);const{geometry:u,material:d}=this.createShatterOverlay();this.shatterMat=d,this.shatterMesh=new Hi(u,d),this.shatterMesh.frustumCulled=!1,this.shatterMesh.visible=!1,this.shatterScene.add(this.shatterMesh),this.disposables.push(u,d);const{geometry:h,material:m}=this.createDebrisOverlay();this.debrisMat=m,this.debrisMesh=new Hi(h,m),this.debrisMesh.frustumCulled=!1,this.debrisMesh.visible=!1,this.shatterScene.add(this.debrisMesh),this.disposables.push(h,m)}createShatterOverlay(){const e=QA(),i=[],r=[],l=[],u=[],d=[],h=[],m=[];for(const p of e){const _=p.poly.length,y=p.cx*1.6,E=p.cy;for(let b=0;b<_;b++){const M=p.poly[b],S=p.poly[(b+1)%_],w=M[0]*1.6,D=M[1],C=S[0]*1.6,F=S[1],H=Math.hypot(C-w,F-D),U=H>1e-6?Math.abs((C-w)*(E-D)-(F-D)*(y-w))/H:.01,P=[[p.cx,p.cy,U],[M[0],M[1],0],[S[0],S[1],0]];for(const[A,T,z]of P)i.push(A,T,0),r.push(A*.5+.5,T*.5+.5),l.push(p.cx,p.cy,p.dist),u.push(p.vx,p.vy,p.vz),d.push(p.rotAxis.x,p.rotAxis.y,p.rotAxis.z),h.push(p.delay,p.grav,p.rotSpeed,z),m.push(p.seed)}}const g=new Wa;g.setAttribute("position",new Un(i,3)),g.setAttribute("uv",new Un(r,2)),g.setAttribute("aCenter",new Un(l,3)),g.setAttribute("aVel",new Un(u,3)),g.setAttribute("aAxis",new Un(d,3)),g.setAttribute("aParam",new Un(h,4)),g.setAttribute("aSeed",new Un(m,1));const v=new $i({transparent:!0,depthWrite:!1,depthTest:!0,side:Qi,uniforms:{uTex:{value:null},uDepth:{value:this.fallbackDepth},uTime:{value:0},uAspect:{value:16/9},uImgAspect:{value:1920/1088},uFocus:{value:new ge(.3,.56)},uCamShift:{value:new ge(0,0)},uParallax:{value:.024},uSunBreath:{value:.85}},vertexShader:`
        attribute vec3 aCenter;
        attribute vec3 aVel;
        attribute vec3 aAxis;
        attribute vec4 aParam;
        attribute float aSeed;
        uniform float uTime;
        uniform float uAspect;
        varying vec2 vScreenUv;
        varying float vEdgeDist;
        varying float vAlpha;
        varying float vWaveFront;
        varying float vCrackSeam;
        varying float vTiltLight;
        varying float vAbyssFog;
        varying float vCrimsonShift;
        varying float vDist;
        varying vec2 vRefractOff;

        vec3 rotAxisAngle(vec3 v, vec3 k, float a) {
          float c = cos(a);
          float s = sin(a);
          return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
        }

        void main() {
          vScreenUv = uv;
          vEdgeDist = aParam.w;
          float delay = aParam.x;
          float grav = aParam.y;
          float rotSpd = aParam.z;
          float dist = aCenter.z;
          vDist = dist;

          // Ultra-crisp, light 0.16s glass crack ("轻裂、干脆清爽") — zero prolonged stiff cracking!
          float crackStart = dist * 0.11 + aSeed * 0.03;
          float crackWave = smoothstep(crackStart, crackStart + 0.07, uTime);
          float dw = (uTime - (crackStart + 0.035)) * 11.0;
          vWaveFront = exp(-(dw * dw)) * smoothstep(0.0, 0.04, uTime);
          vCrackSeam = crackWave * (1.0 - smoothstep(0.55, 1.45, uTime));

          // Smooth Tokyo sunset -> deep blood-crimson dusk color bridge across the long cave-in fall (0.000 shift on Frame 0!)
          vCrimsonShift = smoothstep(0.10, 1.55, uTime + (1.0 - clamp(dist, 0.0, 1.0)) * 0.18) * smoothstep(0.0, 0.22, uTime);

          // Whisper-subtle optical refraction along cracked pane
          float rAng = aSeed * 6.28318;
          vRefractOff = vec2(cos(rAng), sin(rAng)) * 0.0022 * crackWave;

          // Immediate light center-first cave-in ("往下陷" — starting right at 0.10s, extended 2.2s effortless recession!)
          float releaseT = 0.10 + delay;
          float preBow = smoothstep(0.0, 0.14, uTime) * (1.0 - smoothstep(releaseT, releaseT + 0.22, uTime)) * (1.0 - smoothstep(0.0, 1.15, dist));

          // Weightless smooth C1 sink curve: effortless caving backward into -Z depth + gentle downward drift (zero heavy slam!)
          float fallT = max(0.0, uTime - releaseT);
          float sinkEase = (fallT * fallT) / (fallT + 0.52);
          float rotEase = (fallT * fallT) / (fallT + 0.65);

          vec3 localPos = vec3(position.xy - aCenter.xy, 0.0);
          localPos.x *= uAspect;
          // Clean zero-gap edge before release; panes separate naturally through 3D -Z perspective recession!
          float gapScale = 1.0 - 0.0012 * crackWave - 0.005 * smoothstep(0.0, 0.45, fallT);
          localPos *= gapScale;

          float angle = preBow * 0.045 + rotEase * rotSpd * 1.15;
          vec3 rotLocal = rotAxisAngle(localPos, normalize(aAxis), angle);

          vec2 pulledCenter = aCenter.xy * (1.0 - 0.024 * preBow);
          vec3 centerWorld = vec3(pulledCenter.x * uAspect, pulledCenter.y, -0.10 * preBow);

          // Graceful inward-and-downward depth cave-in ("往下陷": recedes smoothly into -Z while drifting lightly downward)
          centerWorld.x += aVel.x * sinkEase * 1.25 * uAspect;
          centerWorld.y += aVel.y * sinkEase - grav * sinkEase * 0.72;
          centerWorld.z += aVel.z * sinkEase - 1.55 * sinkEase - 0.32 * fallT * fallT;

          vTiltLight = abs(sin(angle)) * smoothstep(0.04, 0.42, fallT);
          // Smooth atmospheric fog dissolves receding shards softly into velvet crimson-obsidian (#070103)
          vAbyssFog = smoothstep(0.18, 1.28, fallT);
          // Every shard reaches 0% alpha by fallT = 1.54s (max 0.10 + 0.68 + 1.54 = 2.32s < 2.35s!)
          vAlpha = 1.0 - smoothstep(0.68, 1.54, fallT);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(centerWorld + rotLocal, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTex;
        uniform sampler2D uDepth;
        uniform float uAspect;
        uniform float uImgAspect;
        uniform vec2 uFocus;
        uniform vec2 uCamShift;
        uniform float uParallax;
        uniform float uSunBreath;
        varying vec2 vScreenUv;
        varying float vEdgeDist;
        varying float vAlpha;
        varying float vWaveFront;
        varying float vCrackSeam;
        varying float vTiltLight;
        varying float vAbyssFog;
        varying float vCrimsonShift;
        varying float vDist;
        varying vec2 vRefractOff;

        vec2 coverUv(vec2 uv, float viewAsp, float imgAsp, float zoom, vec2 focusPt) {
          vec2 p = uv - 0.5;
          if (viewAsp > imgAsp) p.y *= imgAsp / viewAsp;
          else p.x *= viewAsp / imgAsp;
          float spare = 0.5 * max(0.0, 1.0 - viewAsp / imgAsp);
          float shift = clamp(focusPt.x - 0.5, -spare, spare) * smoothstep(0.0, 0.22, spare);
          vec2 base = p + vec2(0.5 + shift, 0.5);
          return focusPt + (base - focusPt) / zoom;
        }

        void main() {
          if (vAlpha <= 0.01) discard;
          vec2 baseUv = coverUv(vScreenUv, uAspect, uImgAspect, 1.046, uFocus);
          // Exact Act 1 2.5D depth parallax parity at moment of fracture (0px spatial jump!)
          float d = texture2D(uDepth, clamp(baseUv, 0.004, 0.996)).r;
          for (int i = 0; i < 3; i++) {
            vec2 off = uCamShift * (d - 0.44) * uParallax;
            float dNext = texture2D(uDepth, clamp(baseUv - off, 0.004, 0.996)).r;
            d = mix(d, dNext, 0.55);
          }
          vec2 safeUv = clamp(baseUv - uCamShift * (d - 0.44) * uParallax + vRefractOff, 0.002, 0.998);
          // Subtle glass edge dispersion as tilted shard sinks
          float disp = vTiltLight * 0.0036;
          vec3 col;
          if (disp > 0.0005) {
            col.r = texture2D(uTex, clamp(safeUv + vec2(disp, 0.0), 0.002, 0.998)).r;
            col.g = texture2D(uTex, safeUv).g;
            col.b = texture2D(uTex, clamp(safeUv - vec2(disp, 0.0), 0.002, 0.998)).b;
          } else {
            col = texture2D(uTex, safeUv).rgb;
          }
          // Exact sRGB output encoding + Act 1 lift/sunHalo/anamorphic flare/vignette parity at Frame 0
          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          col += 0.14 * col * (1.0 - col);
          vec2 sunUv = vec2(0.767, 0.715);
          float sDist = length((safeUv - sunUv) * vec2(1.25, 1.0));
          col += vec3(1.0, 0.78, 0.54) * exp(-sDist * sDist * 5.2) * (0.085 * uSunBreath) * (1.0 - vCrimsonShift * 0.75);
          float hy = (safeUv.y - sunUv.y) * 32.0;
          float hx = (safeUv.x - sunUv.x) * 2.1;
          float hLine = exp(-(hy * hy)) * exp(-(hx * hx));
          col += vec3(1.0, 0.74, 0.50) * hLine * (0.085 * uSunBreath) * (1.0 - vCrimsonShift * 0.75);
          vec2 axis = vec2(0.5, 0.5) - sunUv + uCamShift * 0.025;
          vec2 b1 = sunUv + axis * 0.72;
          vec2 b2 = sunUv + axis * 1.38;
          float g1d = length((safeUv - b1) * vec2(1.35, 1.0)) * 9.5;
          float g2d = length((safeUv - b2) * vec2(1.35, 1.0)) * 7.2;
          col += vec3(1.0, 0.80, 0.58) * exp(-(g1d * g1d)) * 0.042 * uSunBreath * (1.0 - vCrimsonShift * 0.75);
          col += vec3(1.0, 0.64, 0.62) * exp(-(g2d * g2d)) * 0.032 * uSunBreath * (1.0 - vCrimsonShift * 0.75);
          float vDistSc = length((vScreenUv - 0.5) * vec2(1.08, 1.0));
          col *= 1.0 - smoothstep(0.46, 0.98, vDistSc) * 0.22;

          // Smooth Tokyo golden sunset -> deep blood-crimson dusk color bridge (eliminates Act 1 -> Act 2 color shock!)
          float luma = dot(col, vec3(0.299, 0.587, 0.114));
          vec3 deepCrimson = vec3(
            min(1.0, col.r * 0.94 + luma * 0.14),
            col.g * 0.26,
            col.b * 0.34
          ) * 0.74;
          col = mix(col, deepCrimson, vCrimsonShift * 0.85);

          // Crisp, ultra-clean glass hairline shimmer on the fast 0.16s fracture wave (clean, minimal, zero heavy borders!)
          float hairline = 1.0 - smoothstep(0.001, 0.0036, vEdgeDist);
          // Whisper-light edge separation without dark heavy jigsaw outlines
          col *= 1.0 - hairline * vCrackSeam * 0.12;
          vec3 frontCol = mix(vec3(1.0, 0.96, 0.94), vec3(0.95, 0.52, 0.58), vCrimsonShift * 0.55);
          col += frontCol * hairline * vWaveFront * 0.44;

          // Subtle soft glass sheen as shard glides away into -Z depth
          col += vec3(0.94, 0.62, 0.66) * vTiltLight * (0.06 + 0.16 * hairline);
          col = mix(col, vec3(0.022, 0.004, 0.009), vAbyssFog * 0.94);
          gl_FragColor = vec4(max(col, vec3(0.0)), vAlpha);
        }
      `});return{geometry:g,material:v}}createDebrisOverlay(){const e=KA(),i=new $i({transparent:!0,depthWrite:!1,depthTest:!0,blending:m0,side:Qi,uniforms:{uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
        attribute vec3 aCenter;
        attribute vec3 aVel;
        attribute vec3 aAxis;
        attribute vec4 aParam;
        uniform float uTime;
        uniform float uAspect;
        varying float vAlpha;
        varying float vGlint;
        varying float vSeed;

        vec3 rotAxisAngle(vec3 v, vec3 k, float a) {
          float c = cos(a);
          float s = sin(a);
          return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
        }

        void main() {
          float releaseT = aParam.x;
          float grav = aParam.y;
          float rotSpd = aParam.z;
          vSeed = aParam.w;
          float ft = max(0.0, uTime - releaseT);
          float born = smoothstep(releaseT, releaseT + 0.10, uTime);
          float die = 1.0 - smoothstep(0.75, 1.38, ft);
          vAlpha = born * die * 0.36;

          float ang = ft * rotSpd + vSeed * 6.283;
          vec3 lp = rotAxisAngle(position, normalize(aAxis), ang);
          float sinkEase = (ft * ft) / (ft + 0.5);
          vec3 cw = vec3(aCenter.x * uAspect, aCenter.y, 0.03);
          cw.x += aVel.x * sinkEase * uAspect;
          cw.y += aVel.y * sinkEase - grav * sinkEase * 0.65;
          cw.z += aVel.z * sinkEase - 1.25 * sinkEase;
          float sa = abs(sin(ang * 1.4));
          vGlint = sa * sa * sa;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(cw + lp, 1.0);
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying float vGlint;
        varying float vSeed;
        void main() {
          if (vAlpha <= 0.01) discard;
          vec3 base = mix(vec3(0.86, 0.22, 0.32), vec3(0.95, 0.78, 0.80), step(0.65, vSeed));
          vec3 col = mix(base, vec3(1.0, 0.88, 0.90), vGlint * 0.65);
          gl_FragColor = vec4(col, vAlpha * (0.38 + 0.62 * vGlint));
        }
      `});return{geometry:e,material:i}}preload(){this.disposed||(!this.act2Loading&&!this.act2EndStill&&(this.act2Loading=!0,this.loader.load(Fa("erii-judgment-end-4k.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=bn,e.minFilter=Ha,e.magFilter=Qe,e.anisotropy=8,e.wrapS=Dn,e.wrapT=Dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=e,this.disposables.push(e)},void 0,()=>{this.loader.load(Fa("erii-judgment-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=bn,e.minFilter=Qe,e.magFilter=Qe;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=e,this.disposables.push(e)},void 0,()=>{this.act2Loading=!1})}),this.loader.load(Fa("erii-judgment-end-depth.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=da,e.minFilter=Qe,e.magFilter=Qe,e.wrapS=Dn,e.wrapT=Dn,this.act2EndDepth=e,this.disposables.push(e)},void 0,()=>{this.act2EndDepth=this.fallbackDepth}),this.loader.load(Fa("erii-judgment-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=bn,e.minFilter=Qe,e.magFilter=Qe,e.wrapS=Dn,e.wrapT=Dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2PosterAspect=i.width/i.height),this.act2Poster=e,this.disposables.push(e)},void 0,()=>{}),this.initVideoSlot(this.act2Video)),!this.act3Loading&&!this.act3Poster&&(this.act3Loading=!0,this.loader.load(Fa("erii-redwell-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=bn,e.minFilter=Qe,e.magFilter=Qe,e.wrapS=Dn,e.wrapT=Dn;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3PosterAspect=i.width/i.height),this.act3Poster=e,this.disposables.push(e)},void 0,()=>{this.act3Loading=!1}),this.initVideoSlot(this.act3Video)))}initVideoSlot(e){if(typeof document>"u"||e.el||this.disposed)return;const i=document.createElement("video");i.muted=!0,i.defaultMuted=!0,i.playsInline=!0,i.setAttribute("playsinline",""),i.setAttribute("webkit-playsinline",""),i.loop=e.loop,i.preload="auto",i.crossOrigin="anonymous";const r=document.createElement("source");r.src=e.mp4,r.type="video/mp4",i.appendChild(r);let l=r;if(e.webm){const m=document.createElement("source");m.src=e.webm,m.type="video/webm",i.appendChild(m),l=m}const u=()=>{this.disposed||(e.ready=!0,e.failed=!1,e===this.act3Video&&Number.isFinite(i.duration)&&i.duration>1.2&&(this.redWellDuration=Math.min(12,i.duration+.25)),e.wantPlaying&&i.paused&&!i.ended&&!document.hidden&&this.attemptPlay(e))},d=()=>{this.disposed||(e.failed=!0,e.ready=!1)};i.addEventListener("loadeddata",u),i.addEventListener("canplay",u),l.addEventListener("error",d),i.addEventListener("error",d),i.load();const h=new tE(i);h.colorSpace=bn,h.minFilter=Qe,h.magFilter=Qe,h.generateMipmaps=!1,e.el=i,e.tex=h,this.disposables.push(h)}attemptPlay(e){const i=e.el;if(!i||this.disposed)return;e.blocked=!1;const r=++e.playSeq;try{const l=i.play();l&&typeof l.catch=="function"&&l.catch(u=>{const d=u&&typeof u=="object"&&"name"in u?String(u.name):"";this.disposed||e.playSeq!==r||!e.wantPlaying||d==="AbortError"||(e.blocked=!0)})}catch{e.blocked=!0}}startVideoSlot(e,i){this.initVideoSlot(e);const r=e.el;if(e.wantPlaying=!0,e.blocked=!1,!!r){if(i)try{r.currentTime=0}catch{}this.attemptPlay(e)}}pauseVideoSlot(e,i){e.wantPlaying=!1,e.playSeq++;const r=e.el;if(r){try{r.pause()}catch{}if(i)try{r.currentTime=0}catch{}}}isSlotUsable(e,i){return!!(!i&&e.wantPlaying&&e.ready&&!e.blocked&&!e.failed&&e.el&&e.el.readyState>=2&&e.el.videoWidth>0&&e.tex)}setAct1Assets(e,i,r,l=.024){this.act1Color=e,this.act1Depth=i,this.act1Aspect=r,this.shatterMat.uniforms.uTex.value=e,this.shatterMat.uniforms.uDepth.value=i,this.shatterMat.uniforms.uImgAspect.value=r,this.shatterMat.uniforms.uParallax.value=l}syncCamera(e,i,r){this.liveCamShift.set(e,i),this.liveSunBreath=.78+.22*Math.sin(r*.62)}notifySlashClick(){this.active&&this.act===1&&(this.clickShockAge=0)}onVisibilityChange(e,i=!1){if(e){if(this.act2Video.el&&!this.act2Video.el.paused){this.act2Video.playSeq++;try{this.act2Video.el.pause()}catch{}}if(this.act3Video.el&&!this.act3Video.el.paused){this.act3Video.playSeq++;try{this.act3Video.el.pause()}catch{}}}else this.active&&!i&&((this.act===1||this.phase==="shatter"&&this.act2Prewarmed)&&this.act2Video.wantPlaying&&!this.act2Held&&this.attemptPlay(this.act2Video),this.act===2&&this.act3Video.wantPlaying&&this.attemptPlay(this.act3Video))}enter(e){var i;this.active=!0,this.act=0,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.shatterCam.position.set(0,0,this.baseCamZ),this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),this.preload(),(i=this.onActChange)==null||i.call(this,0)}leave(){var e;this.active=!1,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.shatterCam.position.set(0,0,this.baseCamZ),this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,this.pauseVideoSlot(this.act2Video,!1),this.pauseVideoSlot(this.act3Video,!1),this.act!==0&&(this.act=0,(e=this.onActChange)==null||e.call(this,0))}triggerNext(e){var i,r,l;return!this.active||this.phase!=="idle"?!1:this.act===0?(this.preload(),this.phase="shatter",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.clickShockAge=-1,this.shatterMat.uniforms.uCamShift.value.copy(this.liveCamShift),this.shatterMat.uniforms.uSunBreath.value=this.liveSunBreath,this.shatterMat.uniforms.uTime.value=0,this.debrisMat.uniforms.uTime.value=0,this.shatterMesh.visible=!e&&!!this.act1Color,this.debrisMesh.visible=!e&&!!this.act1Color,this.pauseVideoSlot(this.act2Video,!0),(i=this.onAudioEvent)==null||i.call(this,"shatter"),!0):this.act===1?(this.preload(),this.phase="plunge",this.phaseTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,(r=this.onAudioEvent)==null||r.call(this,"redwell"),!0):this.act===2?(this.phase="wake",this.phaseTime=0,(l=this.onAudioEvent)==null||l.call(this,"wake"),!0):!1}setAspect(e){this.shatterCam.aspect=e,this.shatterCam.updateProjectionMatrix(),this.shatterMat.uniforms.uAspect.value=e,this.debrisMat.uniforms.uAspect.value=e}update(e,i){var P,A,T,z,j,q;let r=0,l=0,u=0,d=0,h=0,m=0,g=0,v=0,p=0,_=0,y=0,E=0,b=0,M=!1;if(!this.active)return{act:0,colorTex:null,endStillTex:null,depthTex:null,aspect:1920/1088,focusUv:[.3,.56],isVideoActive:!1,act2HoldMix:0,act2VideoTime:0,act3VideoTime:0,blackout:0,heartbeat:0,slashWipe:0,sinkOffsetY:0,zoomBoost:0,shakeX:0,shakeY:0,chroma:0,bloomTint:0,shockRadius:0,shockStrength:0,wellPlunge:0,dreamBloom:0,wakeProgress:0,audioDuck:!1,redWellProgress:0,phase:"idle",phaseTime:0};let S=0;if(this.shatterCam.position.set(0,0,this.baseCamZ),this.phase==="shatter"){this.phaseTime+=e;const Y=i?.75:3.55;if(i){this.shatterMesh.visible=!1,this.debrisMesh.visible=!1;const Q=Kn.clamp(this.phaseTime/Y,0,1);r=Math.sin(Q*Math.PI)*.82,Q>=.5&&!this.act2Started&&(this.act2Started=!0,this.act=1,this.act2Held=!0,this.act2HoldMix=1,(A=this.onActChange)==null||A.call(this,1))}else{const Q=this.phaseTime;if(this.shatterMat.uniforms.uTime.value=Q,this.debrisMat.uniforms.uTime.value=Q,Q<2.35){if(r=1,this.shatterMesh.visible=!!this.act1Color,this.debrisMesh.visible=!!this.act1Color,Q>.12){const B=Kn.clamp((Q-.12)/2.1,0,1);d=-(B*B*(3-2*B))*.045}this.shatterCam.position.set(0,-d*.9,this.baseCamZ),M=!0}else if(Q<2.75){this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,r=1;const B=(Q-2.54)/.13;if(l=Math.exp(-(B*B)),Q>=2.67&&!this.act2Prewarmed){this.act2Prewarmed=!0;const G=this.act2Video.el,k=!G||G.currentTime>.12;this.startVideoSlot(this.act2Video,k)}M=!0}else{if(this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,!this.act2Started){if(this.act2Started=!0,this.act=1,!this.act2Prewarmed){this.act2Prewarmed=!0;const k=this.act2Video.el,ft=!k||k.currentTime>.12;this.startVideoSlot(this.act2Video,ft)}(P=this.onActChange)==null||P.call(this,1)}const B=Kn.clamp((Q-2.75)/.8,0,1);u=B,r=1-Kn.smoothstep(B,.1,.95);const G=Math.sin(Math.min(1,B/.7)*Math.PI);v=G*.08,p=G*.12,h=(1-B)*.018,d=(1-B)*.01}}this.phaseTime>=Y&&(this.phase="idle",this.phaseTime=0,this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,this.act2Started||(this.act2Started=!0,this.act=1,i?(this.act2Held=!0,this.act2HoldMix=1):this.act2Prewarmed||(this.act2Prewarmed=!0,this.startVideoSlot(this.act2Video,!0)),(T=this.onActChange)==null||T.call(this,1)))}else if(this.phase==="plunge"){this.phaseTime+=e;const Y=i?.75:1.85,Q=Kn.clamp(this.phaseTime/Y,0,1);i?r=Math.sin(Q*Math.PI)*.78:(E=Math.sin(Q*Math.PI),d=Q<.48?-Q*.095:(1-Q)*.06,h=E*.055),Q>=.48&&this.act!==2&&(this.act=2,this.redWellTime=0,this.redWellWaitTime=0,this.pauseVideoSlot(this.act2Video,!1),i||this.startVideoSlot(this.act3Video,!0),(z=this.onActChange)==null||z.call(this,2)),this.act===2&&this.advanceRedWellClock(e,i),this.phaseTime>=Y&&(this.phase="idle",this.phaseTime=0)}else if(this.phase==="wake"){this.phaseTime+=e;const Y=i?.85:1.85,Q=Kn.clamp(this.phaseTime/Y,0,1);S=Q,b=Math.sin(Q*Math.PI),Q>=.52&&this.act!==0&&(this.act=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),(j=this.onActChange)==null||j.call(this,0)),this.phaseTime>=Y&&(this.phase="idle",this.phaseTime=0)}else if(this.act===2){this.advanceRedWellClock(e,i);const Y=!!(!i&&this.act3Video.el&&this.act3Video.el.ended);(this.redWellTime>=this.redWellDuration||Y&&this.redWellTime>1.8)&&(this.phase="wake",this.phaseTime=0,(q=this.onAudioEvent)==null||q.call(this,"wake"))}i&&(this.shatterMesh.visible=!1,this.debrisMesh.visible=!1,this.act2Video.wantPlaying&&this.pauseVideoSlot(this.act2Video,!1),this.act3Video.wantPlaying&&this.pauseVideoSlot(this.act3Video,!1),this.act===1&&(this.act2Held=!0,this.act2HoldMix=1));let w=0;if(this.act===1){const Y=this.act2Video.el,Q=this.isSlotUsable(this.act2Video,i);if(!i&&Q&&Y&&!this.act2Held){w=Y.currentTime;const B=Number.isFinite(Y.duration)&&Y.duration>1?Y.duration:5.8;if(w<1.02){const G=w/1.02;p=Math.max(p,.08+.16*G);const k=Math.sin(w*68)*.001*G;m+=k,g+=Math.cos(w*54)*8e-4*G}else if(w<2.72){const G=Math.exp(-Math.pow((w-1.32)/.24,2)),k=Math.exp(-Math.pow((w-2.12)/.28,2)),ft=Math.max(G,k);p=Math.max(p,.2+.18*ft),v=Math.max(v,.1+.22*ft),m+=Math.sin(w*118)*.0034*ft,g+=Math.cos(w*102)*.0026*ft}else if(w<3.52){const G=Kn.clamp((w-2.72)/.72,0,1),k=Math.sin(G*Math.PI);_=G*1.48,y=k*.72,v=Math.max(v,k*.36),p=Math.max(p,.18+k*.28),m+=Math.sin(w*145)*.004*k,g+=Math.cos(w*127)*.0032*k}else{const G=1-Kn.smoothstep(w,3.52,5.4);p=Math.max(p,.08+.12*G),v=Math.max(v,.04*G)}if(Y.ended||w>=B-.04){this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++;try{Y.pause()}catch{}}}else!i&&!this.act2Held&&(this.act2FallbackTime+=e,(this.act2Video.blocked||this.act2Video.failed||this.act2FallbackTime>2)&&(this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++));if(this.act2Held&&(w=5.8,this.act2HoldMix=Math.min(1,this.act2HoldMix+e/1.1)),this.clickShockAge>=0&&!i){this.clickShockAge+=e;const B=this.clickShockAge/.48;if(B<1){const G=Math.sin(B*Math.PI);G*.36>y&&(_=B*.85,y=G*.36),v=Math.max(v,G*.18)}else this.clickShockAge=-1}}let D=this.act1Color,C=this.act1Depth,F=this.act1Aspect,H=[.3,.56],U=!1;if(this.act===1){const Y=!this.act2Held&&this.isSlotUsable(this.act2Video,i);U=Y,Y&&this.act2Video.el?(D=this.act2Video.tex,C=this.fallbackDepth,F=this.act2Video.el.videoWidth/this.act2Video.el.videoHeight):this.act2Held?!i&&this.act2HoldMix<.99&&this.act2Video.ready&&this.act2Video.tex&&this.act2Video.el&&this.act2Video.el.readyState>=2&&this.act2EndStill?(D=this.act2Video.tex,C=this.act2EndDepth??this.fallbackDepth,F=this.act2EndAspect):(D=this.act2EndStill??(this.act2Video.ready&&this.act2Video.tex?this.act2Video.tex:this.act1Color),C=this.act2EndStill?this.act2EndDepth??this.fallbackDepth:this.fallbackDepth,F=this.act2EndStill?this.act2EndAspect:1920/860):(D=this.act2Poster??this.act2EndStill??this.act1Color,C=this.fallbackDepth,F=this.act2Poster?this.act2PosterAspect:this.act2EndAspect),H=[.42,.5]}else if(this.act===2){const Y=this.isSlotUsable(this.act3Video,i);U=Y,D=Y?this.act3Video.tex:this.act3Poster??this.act2EndStill??this.act1Color,C=this.fallbackDepth,F=Y&&this.act3Video.el?this.act3Video.el.videoWidth/this.act3Video.el.videoHeight:this.act3Poster?this.act3PosterAspect:16/9,H=[.48,.5]}return{act:this.act,colorTex:D,endStillTex:this.act===1?this.act2EndStill:null,depthTex:C,aspect:F,focusUv:H,isVideoActive:U,act2HoldMix:this.act===1?this.act2HoldMix:0,act2VideoTime:w,act3VideoTime:this.act===2?this.redWellTime:0,blackout:r,heartbeat:l,slashWipe:u,sinkOffsetY:d,zoomBoost:h,shakeX:m,shakeY:g,chroma:v,bloomTint:p,shockRadius:_,shockStrength:y,wellPlunge:E,dreamBloom:b,wakeProgress:S,audioDuck:M,redWellProgress:this.act===2?Kn.clamp(this.redWellTime/this.redWellDuration,0,1):0,phase:this.phase,phaseTime:this.phaseTime}}advanceRedWellClock(e,i){if(i){this.redWellTime+=e;return}const r=this.act3Video.el;if(!this.act3Video.ready&&!this.act3Video.blocked&&!this.act3Video.failed&&this.redWellWaitTime<1.8){this.redWellWaitTime+=e;return}r&&this.isSlotUsable(this.act3Video,!1)&&!r.paused&&r.currentTime>0?this.redWellTime=Math.max(this.redWellTime,r.currentTime):this.redWellTime+=e}renderOverlay(e){if(!this.active||!this.shatterMesh.visible&&!this.debrisMesh.visible)return;const i=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.shatterScene,this.shatterCam),e.autoClear=i}teardownVideoSlot(e){if(this.pauseVideoSlot(e,!1),e.el){for(;e.el.firstChild;)e.el.removeChild(e.el.firstChild);e.el.removeAttribute("src"),e.el.load(),e.el=null}e.tex=null,e.ready=!1}dispose(){this.disposed=!0,this.teardownVideoSlot(this.act2Video),this.teardownVideoSlot(this.act3Video);for(const e of this.disposables)e.dispose();this.disposables=[]}}const{sin:gt,cos:Ge,PI:_e,max:ln,min:Fl,floor:y2}=Math,je=2*_e,Vn=s=>Fl(1,ln(0,s)),Tt=(s,e,i)=>{const r=Vn((i-s)/(e-s));return r*r*(3-2*r)},Me=s=>s-y2(s),St=s=>Me(7317*gt(s*71.31+2.387));function sn(s,e,i,r,l,u,d){s.strokeStyle=d,s.lineWidth=u,s.beginPath(),s.moveTo(e,i),s.lineTo(r,l),s.stroke()}function oe(s,e,i,r,l,u,d=0){s.beginPath(),s.ellipse(e,i,r,l,0,0,je),d?(s.strokeStyle=u,s.lineWidth=d,s.stroke()):(s.fillStyle=u,s.fill())}function he(s,e,i,r,l,u){s.save(),s.translate(e,i),s.scale(r,l);const d=s.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,u),d.addColorStop(1,"transparent"),s.fillStyle=d,s.fillRect(-1,-1,2,2),s.restore()}const Yu=new nE([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([s,e])=>new lt(s,e,0)));Yu.arcLengthDivisions=2048;const ws=Yu.getLength(),Cl=ws/22;function f0(s){const e=Vn(s/ws);return Yu.getPointAt(e).addScaledVector(Yu.getTangentAt(e),s-e*ws)}function $A(s,e){const i=(e<3?e-3:(e-3)%64.64)*Cl,r=(e-3+64.64)%64.64,l=r>63?r-64.64:r;if(l>-.85&&l<.65&&(s.save(),s.globalAlpha=Tt(-.85,0,l)*Tt(.65,.08,l),s.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),he(s,1804,865,29,52,"#ffc16e"),s.restore()),i<0||i>ws*2.12+2)return;s.save(),s.beginPath(),s.moveTo(20,760),s.lineTo(1760,760),s.lineTo(1803,835),s.lineTo(1812,886),s.lineTo(1860,1020),s.lineTo(20,1020),s.clip();const u=(1.12*ws-128)/22;for(let h=23;h>=0;h--){const m=h===0?78:h===1?50:u,g=i-(h===0?39:h===1?103:128+(h-1.5)*u);if(g<-m||g>ws+m)continue;const v=f0(g-m*.34),p=f0(g+m*.34);s.save(),s.translate((v.x+p.x)/2,(v.y+p.y)/2),s.rotate(Math.atan2(v.y-p.y,v.x-p.x)),s.translate(-m/2,-1),s.fillStyle="#181c25",s.fillRect(0,-5,m+.6,4);for(let _=0;_<4;_++)oe(s,m*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(s.fillStyle="#241d21",s.fillRect(1,-15,m-2,11),s.fillStyle="#36323a",s.fillRect(1,-16,m-2,2),sn(s,2,-16,m-2,-16,.9,"#efc69a"),h>=2){for(let _=0;_<10;_++){const y=5+_*7.5;s.fillStyle=St(h*19+_)>.33?"#e1ae6a":"#765342",s.fillRect(y,-13,5,6),s.fillStyle="#593727",s.fillRect(y+2,-13,.7,6)}sn(s,2,-5,m-2,-5,.8,"#b3906b"),h===23&&he(s,1,-7,7,6,"#ff5422")}else if(!h){s.fillStyle="#161a22",s.fillRect(2,-17,56,13),s.fillRect(58,-21,18,16),s.fillRect(9,-25,5,10),s.fillRect(7,-26,9,3),s.fillStyle="#efbb77",s.fillRect(64,-18,6,6);for(let _=0;_<3;_++)oe(s,17+_*11,-5,5,5,"#574948",1);he(s,2,-10,11,6,"#ffe1aa")}s.restore()}s.restore();const d=s.createLinearGradient(100,0,350,0);if(d.addColorStop(0,"black"),d.addColorStop(1,"transparent"),s.save(),s.globalCompositeOperation="destination-out",s.fillStyle=d,s.fillRect(0,700,350,380),s.restore(),i>12&&i<ws+3.4*Cl)for(let h=0;h<46;h++){const m=3.4*Me(h/46+e/3.4);if(m*Cl>i-12||i-12-m*Cl>ws)continue;const g=f0(i-12-m*Cl);s.save(),s.globalAlpha=.55*(1-m/3.4)*Tt(115,330,g.x),he(s,g.x-10*m-m*m*(3+2*gt(e*.95)),g.y-25-26*m+gt(h*3)*m*4,9+m*15,6+m*10,"#fff9ed"),s.restore()}}function gp(s,e,i,r,l){s.save(),s.translate(e,i),s.rotate(.7+gt(l)*1.25),s.scale(r,r*(.13+.87*Math.abs(Ge(l*.73)))),s.beginPath(),s.moveTo(-1,0),s.quadraticCurveTo(0,-.76,1,0),s.quadraticCurveTo(.2,.72,-1,0),s.fillStyle=Ge(l*.73)>0?"#f0ba59":"#b27632",s.fill(),sn(s,-1,0,.8,0,.06,"#fff1b5"),s.restore()}const t5=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function e5(s,e){s.save(),s.clip(t5),he(s,925-520*Me(e/17),490,137,119,"rgba(29,55,91,.17)"),s.restore(),$A(s,e);for(let i=0;i<56;i++){const r=i%3,l=2200*Me(St(i)-e*[1,3,7][r]/2200)-140,u=[375,715,1015][r]+St(i+21)*122+14*gt(e*.35+i);he(s,l,u,120+St(i)*146,30+45*St(i+9),"rgba(209,228,252,"+(.06+.09*(1+gt(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const r=Me(e/13+i*.51);s.globalAlpha=gt(_e*r),gp(s,1e3-80*r+18*gt(e+i),452+r*202,5,e+i)}s.globalAlpha=1,he(s,917+55*gt(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*gt(e))+")");for(let i=0;i<38;i++)oe(s,1130+St(i)*435+gt(i+e)*10,440*Me(St(i+5)-e*.024),.7+n5(i),1,"rgba(255,245,205,.52)")}function n5(s){return St(s+118)}function S2(s,e,i){const r=i?e%23:e%29,l=r-(i?r<6?3.2:r<14?10:18:r<10?5.6:r<19?14:25),u=Tt(0,i?.09:.075,l)*Tt(i?.28:.245,.115,l);if(!u)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,m,g,v,p]of d)s.save(),s.translate(h,m),s.rotate(p),s.beginPath(),s.moveTo(-g,0),s.quadraticCurveTo(0,-v*2.7,g,0),s.quadraticCurveTo(0,v*(-2.7+5*u),-g,0),s.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",s.fill(),s.beginPath(),s.moveTo(-g,0),s.quadraticCurveTo(0,v*(-2.2+4*u),g,0),s.lineWidth=i?1.35:h>1120?1.3:2.2,s.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",s.stroke(),s.restore()}const i5=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function a5(s,e){const i=e%14,r=Tt(.3,4,i),l=Tt(4,12,i),u=788+47*gt(3*r*_e)*(1-r)-141*l,d=233+481*r+46*l;if(s.save(),s.globalAlpha=Tt(.3,1,i)*Tt(12,11,i),i>=4){s.clip(i5);for(const m of[0,.42]){const g=(i-4-m)/2.4;g>0&&g<1&&(s.save(),s.globalAlpha=.75*(1-g),oe(s,788,714,72*g,22*g,"#fff3c9",1.9),oe(s,788,716,72*g,22*g,"#31556da0",1.3),s.restore())}}s.translate(u,d);const h=Tt(3.75,4.16,i);h>0&&oe(s,1,3,16*h,3,"#24364799"),s.scale(1,1-.34*h),gp(s,0,0,17,Fl(4,i)*2.25+.17*gt(i*1.8)),s.restore()}function s5(s,e){a5(s,e),S2(s,e,!0);for(const i of[!1,!0]){s.save(),s.translate(i?1393:1540,i?925:276),s.rotate(i?.12:.18);const r=i?108:107,l=i?48:24;for(let u=0;u<84;u++){const d=je*(u/84+e/(i?-32:12)),h=r*Ge(d),m=l*gt(d);if(i&&h<12&&h>-38&&m<-25||!i&&m<0&&Math.abs(h)<88)continue;const g=(e+5.7-(i?.32:0))%6;if(g<1.2){const p=Ge(d-(1.72-g*1.86));p>.948&&(s.save(),s.globalAlpha=Tt(.948,1,p)*gt(_e*g/1.2),sn(s,h*.95,m*.95,h*1.05,m*1.05,4,"#dbffff"),he(s,h,m,13,8,"#72f4ff"),s.restore())}const v=u%7===0?.88:.951;sn(s,h*v,m*v,h,m,u%7?1.1:2.4,u%7?"#88e8fcbb":"#efffff"),u%28===0&&he(s,h,m,16,11,"#91efff")}if(i){const u=Me(e/7);s.globalAlpha=.65*gt(u*_e),oe(s,0,0,r*u,l*u,"#adfcff",2)}s.restore()}he(s,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*gt(e*.91))+")");for(let i=0;i<2;i++){const r=Me((e-i*.26)/8.8)*3.5;r<1&&(s.globalAlpha=.7*gt(r*_e),oe(s,738,505,96*r,23*r,"#fff2ca",1.5),s.globalAlpha=1)}he(s,521,577,14,26,"rgba(255,236,176,"+(.2+.15*gt(e))+")")}const M2=s=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+s+".png",e},Zu=M2("prince89"),E2=M2("guestSource"),r5=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let Rs;function o5(s){if(!Rs){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});l5(i);const r=i.getImageData(0,0,440,587);for(let h=0;h<r.data.length;h+=4){const[m,g,v]=[r.data[h],r.data[h+1],r.data[h+2]];v>155&&g>140&&v-m>18&&(r.data[h+3]=0)}i.putImageData(r,0,0),Rs=document.createElement("canvas"),Rs.width=440,Rs.height=670;const l=Rs.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const m=h-220,g=378-.31*m,v=178-.135*m;l.drawImage(e,h,0,1,165,h,v-165,1,165),l.drawImage(e,h,165,1,200,h,v,1,g-v),l.drawImage(e,h,365,1,222,h,g,1,222)}const u=document.createElement("canvas");u.width=440,u.height=670;const d=u.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const m=.135*Fl(0,h-330);d.drawImage(Rs,0,h,440,1,m,h,440,1)}Rs=u}s.drawImage(Rs,1377,466,286,381*670/587)}function l5(s){s.save(),s.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");s.clip(e),s.drawImage(Zu,0,0,440,587),s.restore(),s.clip(r5,"evenodd"),s.drawImage(E2,0,0,440,587),s.strokeStyle="rgba(38,29,31,.75)",s.lineWidth=4,s.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),s.restore()}const T2=[],_o=document.createElement("canvas");function c5(s){if(_o.width===540||!s.naturalWidth)return;_o.width=540,_o.height=590;const e=_o.getContext("2d",{willReadFrequently:!0});e.drawImage(s,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),r=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],u=new Float32Array(r),d=[];for(let h=0;h<590;h++)for(let m=0;m<540;m++)r[(h*540+m)*4+3]=0;for(const[h,m,g,v,p]of l){const _=Ge(p),y=gt(p);for(let E=ln(1,m-g-v);E<Fl(589,m+g+v);E++)for(let b=ln(1,h-g-v);b<Fl(539,h+g+v);b++){const M=b-h,S=E-m,w=Math.pow(Math.abs((M*_+S*y)/g),4)+Math.pow(Math.abs((S*_-M*y)/v),4);if(w>2.65)continue;const D=(E*540+b)*4;r[D+3]===0&&d.push(D),r[D+3]=ln(r[D+3],255*Tt(2.65,1,w))}}for(const h of d){const m=Math.floor(h/2160),g=h/4%540,v=(m*540+(m>470?328:g>260?207:109))*4;for(let p=0;p<3;p++)u[h+p]=r[v+p]}for(let h=0;h<130;h++)for(const m of d)for(let g=m;g<m+3;g++){const v=(u[g-4]+u[g+4]+u[g-2160]+u[g+2160])*.25;u[g]+=1.88*(v-u[g])}for(const h of d)for(let m=0;m<3;m++)r[h+m]=u[h+m]+(St(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,m,g,v]of[[1466,476,84,84],[1334,629,181,63]]){const p=document.createElement("canvas");p.width=g,p.height=v;const _=p.getContext("2d",{willReadFrequently:!0});_.drawImage(s,h,m,g,v,0,0,g,v);const y=_.getImageData(0,0,g,v);for(let E=0;E<g*v;E++){const b=E*4,M=((m-120+Math.floor(E/g))*540+h-1200+E%g)*4;y.data[b+3]=r[M+3]*Tt(9,43,r[M+2]-y.data[b+2])}_.putImageData(y,0,0),T2.push(p)}}function U_(s,e,i,r,l){s.save(),s.translate(e,i),s.scale(r,r),s.rotate(-.24);const u=Tt(-.55,.28,Ge(l*.153)),d=gt(l)*.79*u+.36+.12*(1-u);for(const h of[-1,1]){s.save(),s.scale(h,1),s.rotate(.1*Ge(l));const m=-d*.48;s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(.18,m*.8,.5,m);for(let v=1;v<=6;v++)s.quadraticCurveTo(.54-v*.045,m+v*.026+.018,.51-v*.045,m+v*.019);s.quadraticCurveTo(.1,.12,0,.06);const g=s.createLinearGradient(0,0,.43,m);g.addColorStop(0,h===1?"#fae2c3":"#c99e76"),g.addColorStop(1,"#fffdf5"),s.fillStyle=g,s.fill(),s.strokeStyle="#fff7dc",s.lineWidth=.009,s.stroke(),s.restore()}s.fillStyle="#fff7e1",s.beginPath(),s.moveTo(-.23,.12),s.lineTo(-.19,.2),s.lineTo(.07,.03),s.fill(),oe(s,0,.03,.12,.054,"#fff7e9"),oe(s,.106,-.015,.042,.04,"#fff8ee"),sn(s,.14,-.018,.184,-.012,.016,"#d39a54"),s.restore()}function u5(s,e,i,r,l,u,d,h){const m=d%16,g=(h%13-3.1)/.85;if(g>0&&g<1){s.save(),s.globalAlpha=gt(_e*g);const v=1085+37*g,p=683-43*g;sn(s,v-3,p+4,v+3,p-4,1.7,"#fff5c9"),he(s,v,p,9,6,"#ffe19a"),s.restore()}(e%29<l||e%29>l+.26)&&S2(s,e,!1),_o.width===540&&s.drawImage(_o,1200,120),T2.forEach((v,p)=>{const _=Me(u/(10+p*3)+(p?.77:.59));s.save(),s.globalAlpha=Tt(0,.14,_)*Tt(1,.81,_)*(1-i*Tt(390,460,_*855)),s.translate(1435+105*gt(_*6+p)+p*68,855*_),s.rotate(1.15*gt(_*8+p));const y=Ge(_*17);s.scale(.94,p===0?.1+.9*Math.abs(y):.79+.21*y),p===0&&y<0&&(s.globalAlpha*=1-.36*Tt(0,.25,-y)),s.drawImage(v,-v.width/2,-v.height/2),s.restore()});for(let v=0;v<5;v++){let p=Me((u+1.4*v)/8.7);s.globalAlpha=gt(p*_e)*.94;const _=v<2?420+132*v+95*gt(5*p+v):1210+68*v+p*150+60*gt(5*p+v);i&&_>1360&&p>.35&&p<.8&&(s.globalAlpha*=1-i),gp(s,_,-12+1140*p,15+v*4,u*1.7+v)}s.globalAlpha=1;for(let v=0;v<7;v++){const p=Me(d/12.4+v/7);s.globalAlpha=Tt(0,.12,p)*Tt(1,.87,p)*(1-i*.78*Tt(340,440,490-460*p)),U_(s,1302+363*p+74*gt(v*8+p*2),465+v*9-498*p-52*gt(4*p+v),[38,64,49,85,46,58,36][v],v*3+11*d-3.45*gt(3.1*d+v))}if(!r&&m>2&&m<3&&(s.globalAlpha=.78*gt(_e*(m-2))*(1-Tt(0,.45,i)),U_(s,1970-530*(m-2),345-375*(m-2),246,d*11)),s.globalAlpha=1,!i&&m>7&&m<9){const v=(m-7)/2;s.globalAlpha=gt(v*_e)*.65,he(s,1110,606+65*v,19,13,"#fff4b6"),s.globalAlpha=1}if(i>0&&Zu.naturalWidth){if(s.save(),s.translate(1534,707),s.rotate(-.31),s.globalAlpha=i*.74,oe(s,0,2,56,3,"rgba(16,20,30,.35)"),s.restore(),s.save(),s.globalAlpha=Tt(.12,.81,i),i<1){s.beginPath();for(let v=0;v<2;v++)for(let p=0;p<=60;p++){const _=5*(v?60-p:p);s.lineTo(1372+_,702+(v?1:-1)*(i*(v?215:340)+8*gt(_*.17)+5*gt(_*.47)))}s.clip()}E2.naturalWidth?o5(s):s.drawImage(Zu,1377,466,286,381),s.restore()}}function f5(s,e,i,r,l,u,d){const h=e%19,m=h>4&&h<4.85&&r<0?gt((h-4)*3.69)**2:0,g=e%6.7;if(g<1.2){const p=ln(0,g-.82)**2;oe(s,1075-160*p,356+1490*p,2,1+g*3,"#bef2ffb3")}m&&(s.globalAlpha=m,he(s,636,91,520,275,"#a3dcffab"),he(s,1070,366,120,80,"#a4e6ff88"),sn(s,711,992,910,858,3,"#c9efff"),s.globalAlpha=1);for(let p=0;p<(d?100:240);p++){const _=p<9?i:p<125?.85*i+.15*e:.68*i+.32*e,E=Me(_*(.45+.5*St(p+3))+St(p+7))*1250-80,b=2100*St(p)-200+E*.215;if(b>1100&&b<1490&&E<405)continue;const M=Tt(1300,1690,b)*Tt(550,930,E),S=Tt(.13,.79,M*l);if(S>=1)continue;const w=p<9?3.4:1.1,D=((p<9?118:59)*u+2)*(1-S);sn(s,b,E,b-D*.215,E-D,w,M>.4?"#ffd6936a":p<9?"#cce6ff8c":"#c3e2ff48"),p<9&&u<.65&&oe(s,b,E,3.6,6.3,"#dcfaffae",1.3)}for(let p=0;p<12;p++){const _=Me(i*1.52+St(p)),y=p===0?737:p===1?862:560+405*St(p+12),E=p===0?610:p===1?323:655-(y-560)*.85+210*(St(p+27)-.5);if(_<.53){const b=(.53-_)*560;sn(s,E-b*.215-5,y-b-22,E-b*.215,y-b,1.4,"#c9eaff85");continue}if(s.globalAlpha=(1-_)*1.55,oe(s,E,y,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),p<2){const b=(_-.53)*46;for(const M of[-1,1])sn(s,E+M*b,y-1,E+M*b+7,y-1,2.2,"#ffcf8c"),sn(s,E+M*b-4,y+2,E+M*b+4,y+2,2,"#362b36")}s.globalAlpha=1}const v=i%5.6-1;if(v>0&&v<1.83){const p=Tt(0,1.38,v),_=ln(0,v-1.38),y=1009-30*p+_*10,E=735+47*p+_*_*704;s.save(),s.globalAlpha=Tt(0,.6,v)*Tt(1.83,1.64,v),oe(s,y,E,3.5,5+_*13,"#263346"),oe(s,y-1,E-2,1.8,3,"#caecff"),s.restore()}if(r>.32&&r<1.84){const p=Tt(.32,1.86,r),_=1615+39*p,y=678+185*p;s.globalAlpha=Tt(.32,.54,r)*Tt(1.84,1.53,r),oe(s,_,y,4,9,"#a0bedb",1.5),he(s,_+1,y+4,6,6,r>1?"#ffb245":"#fff"),s.globalAlpha=1}he(s,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let p=0;p<15;p++){const _=Me(e*(.7+St(p)*.5)+St(p)),y=1490+St(p)*276+95*_,E=1010-(y-1490)*.52-_*90;s.globalAlpha=gt(_e*_)*(.45+l*.5),sn(s,y,E,y+2+l*15,E-5-l*19,1+St(p)*2,"#ffb44e")}if(s.globalAlpha=1,l>0){s.save(),s.globalAlpha=l;for(let p=0;p<19;p++){const _=Me(e*1.45+St(p)),y=gt(_e*_),E=1485+205*St(p+23),b=1017-(E-1485)*.52,M=35+y*(45+125*St(p+6)),S=M*(.26+.76*St(p)),w=28*gt(e*9+p*2);s.beginPath(),s.moveTo(E,b),s.bezierCurveTo(E+M*.35,b-5-w,E+M*.47,b-S*.86+w,E+M,b-S),s.bezierCurveTo(E+M*.51,b-S*.76+w,E+M*.48,b+19-w,E,b),s.fillStyle=p%3?"#ff721fb0":"#ffda74bb",s.fill(),s.strokeStyle="#ffde8ca6",s.lineWidth=1.6,s.stroke()}for(let p=0;p<33;p++){const _=Me(e*1.32+St(p)),y=1502+280*St(p+44)+90*_,E=1020-(y-1500)*.47-180*_;sn(s,y,E,y+10,E-13,2,"#ffc46adc")}for(let p=0;p<12;p++)he(s,1650+p*14+gt(e*6+p)*23,900-p*27,45,80,"#fff1d637");sn(s,804,932,921,853,4,"#ffdc85");for(let p=0;p<30;p++){const _=715+p*9,y=803-p*5+12*gt(p+e*3);sn(s,y,_,y+47*St(p),_,3,"#ffab5759")}s.restore()}}const L_=[[82,118,1.2],[128,72,1.3],[218,124,1],[335,58,1.4],[412,56,1.2],[538,44,1.3],[582,84,1.2],[674,48,1.5],[748,138,1.1],[798,42,1.3],[842,62,1.4],[1156,52,1.3],[1834,92,1.1],[272,232,1],[616,186,1.1],[1212,152,1]],N_=[[1790,298,6.8,"rgba(255,112,96,","rgba(255,196,178,"],[296,590,9.4,"rgba(138,224,255,","rgba(225,248,255,"]],O_=[[1274,598],[1398,566],[1522,710],[1178,638],[1400,860]],P_=[[[475,1072],[575,965],[685,882],[762,815],[838,762]],[[358,1082],[455,1004],[548,922],[635,860],[712,812]],[[588,1080],[695,985],[786,916],[864,855],[912,795]]],h0=[[[710,412],[728,336],[775,294],[828,304],[856,355],[852,422]],[[758,415],[774,328],[804,298],[826,352],[818,422]],[[352,470],[372,315],[455,310],[486,445],[618,515],[685,455]],[[1018,224],[1086,178],[1144,245],[1175,370],[1060,445],[986,488],[795,680]],[[142,760],[255,725],[292,608],[352,602],[388,705],[682,688],[630,775],[330,965]],[[1045,134],[972,85],[892,132],[894,248],[982,305],[1160,215],[1365,118],[1610,96],[1810,178]]];function h5(s,e,i,r,l){s.save(),s.translate(e,i),s.rotate(l);const u=Math.max(.75,r*.13);s.strokeStyle="rgba(234,247,255,0.9)",s.lineWidth=u,s.lineCap="round";for(let d=0;d<6;d++){const h=d*je/6,m=Ge(h),g=gt(h);if(s.beginPath(),s.moveTo(0,0),s.lineTo(m*r,g*r),r>=4.2){const v=m*r*.58,p=g*r*.58,_=r*.34;s.moveTo(v,p),s.lineTo(v+Ge(h+.62)*_,p+gt(h+.62)*_),s.moveTo(v,p),s.lineTo(v+Ge(h-.62)*_,p+gt(h-.62)*_)}s.stroke()}oe(s,0,0,r*.22,r*.22,"rgba(255,253,245,0.95)"),s.restore()}function d5(s,e,i,r,l,u){const d=s.createRadialGradient(e,i,0,e,i,r);u?(d.addColorStop(0,"rgba(255,244,225,"+(l*.85).toFixed(3)+")"),d.addColorStop(.55,"rgba(240,234,245,"+(l*.42).toFixed(3)+")"),d.addColorStop(1,"rgba(220,235,255,0)")):(d.addColorStop(0,"rgba(232,246,255,"+(l*.85).toFixed(3)+")"),d.addColorStop(.52,"rgba(195,228,255,"+(l*.38).toFixed(3)+")"),d.addColorStop(1,"rgba(180,220,255,0)")),s.fillStyle=d,s.beginPath(),s.arc(e,i,r,0,je),s.fill()}function xo(s,e,i,r,l,u,d,h,m){s.save(),s.translate(e,i),s.rotate(u),s.globalAlpha=d;const g=s.createLinearGradient(-r,0,r,0);if(g.addColorStop(0,"rgba(180,232,255,0)"),g.addColorStop(.32,m),g.addColorStop(.5,h),g.addColorStop(.68,m),g.addColorStop(1,"rgba(180,232,255,0)"),s.fillStyle=g,s.beginPath(),s.moveTo(-r,0),s.quadraticCurveTo(0,-1.6,r,0),s.quadraticCurveTo(0,1.6,-r,0),s.closePath(),s.fill(),l>1){const v=s.createLinearGradient(0,-l,0,l);v.addColorStop(0,"rgba(255,245,210,0)"),v.addColorStop(.35,m),v.addColorStop(.5,h),v.addColorStop(.65,m),v.addColorStop(1,"rgba(255,245,210,0)"),s.fillStyle=v,s.beginPath(),s.moveTo(0,-l),s.quadraticCurveTo(1.3,0,0,l),s.quadraticCurveTo(-1.3,0,0,-l),s.closePath(),s.fill()}s.restore()}function z_(s,e,i,r=1,l=!1){const u=Tt(.22,.44,e)*Tt(4.65,3.85,e),d=ln(0,1-i/.65),h=u*d*r;if(h<=.008)return;const m=l?0:Tt(.24,.39,e)*Tt(1.18,.48,e),g=l?1:1-.24*Tt(.26,.5,e)*Tt(4.3,3.6,e),v=[[1278.5,407.2,13.4,8.6,7.8,.1],[1346.5,415.4,14.2,8.5,8.2,.06]];for(const[p,_,y,E,b,M]of v){s.save(),s.translate(p,_),s.rotate(M),s.beginPath(),s.moveTo(-y,-.5),s.quadraticCurveTo(0,-E*1.95,y,-.5),s.quadraticCurveTo(0,E*2.15,-y,-.5),s.closePath(),s.clip();const S=s.createLinearGradient(0,-b,0,b*1.05);S.addColorStop(0,"rgba(42,26,8,"+(.94*h).toFixed(3)+")"),S.addColorStop(.3,"rgba(128,84,22,"+(.92*h).toFixed(3)+")"),S.addColorStop(.56,"rgba(232,182,74,"+(.94*h).toFixed(3)+")"),S.addColorStop(.78,"rgba(255,232,146,"+(.96*h).toFixed(3)+")"),S.addColorStop(.94,"rgba(170,236,255,"+(.92*h).toFixed(3)+")"),S.addColorStop(1,"rgba(54,84,112,"+(.85*h).toFixed(3)+")"),s.fillStyle=S,s.beginPath(),s.ellipse(0,.6,b*1.02,b*1.02,0,0,je),s.fill(),s.strokeStyle="rgba(24,30,46,"+(.88*h).toFixed(3)+")",s.lineWidth=1.25,s.beginPath(),s.ellipse(0,.6,b*.99,b*.99,0,0,je),s.stroke(),s.save(),s.globalCompositeOperation="lighter";const w=s.createRadialGradient(0,b*.42,.5,0,b*.42,b*.68);w.addColorStop(0,"rgba(255,246,196,"+(.72*h).toFixed(3)+")"),w.addColorStop(.6,"rgba(165,232,255,"+(.42*h).toFixed(3)+")"),w.addColorStop(1,"rgba(165,232,255,0)"),s.fillStyle=w,s.beginPath(),s.arc(0,b*.42,b*.68,0,je),s.fill(),s.globalAlpha=.72*h,s.strokeStyle="#ffefc2",s.lineWidth=.65,s.beginPath(),s.arc(0,.6,b*.62,0,je),s.stroke();for(let C=0;C<8;C++){const F=C*je/8+e*.52;sn(s,Ge(F)*b*.4,.6+gt(F)*b*.4,Ge(F)*b*.84,.6+gt(F)*b*.84,.5,C%2===0?"#ffeeb8":"#b8ecff")}s.globalCompositeOperation="source-over",s.globalAlpha=.96*h,oe(s,0,.6,b*.34*g,b*.41*g,"#09101d"),oe(s,0,.6,b*.37*g,b*.44*g,"rgba(255,222,126,"+(.82*h).toFixed(3)+")",.65);const D=s.createLinearGradient(0,-b,0,-b*.12);if(D.addColorStop(0,"rgba(16,12,18,"+(.62*h).toFixed(3)+")"),D.addColorStop(1,"rgba(16,12,18,0)"),s.fillStyle=D,s.fillRect(-y,-E*1.2,y*2,E*1.1),oe(s,-b*.36,-b*.3,1.8,1.5,"rgba(255,254,248,0.98)"),oe(s,b*.34,b*.36,.95,.85,"rgba(205,244,255,0.94)"),s.restore(),s.restore(),!l){s.save(),s.globalCompositeOperation="lighter";const C=22+m*72,F=5+m*14;xo(s,p,_+.6,C,F,M+.03,(.46+.46*m)*h,"rgba(255,250,230,0.96)","rgba(244,202,102,0.58)"),xo(s,p-2.4,_-2,9+m*15,9+m*15,M+.78,(.32+.38*m)*h,"rgba(235,252,255,0.92)","rgba(155,228,255,0.48)"),he(s,p,_+1.5,b*1.28,b*1.15,"rgba(248,208,112,"+(.16*h).toFixed(3)+")"),s.restore()}}}function p5(s,e){if(e<=.005)return;const i=[[1278,407,13.5,9.2,.1,"#ab9591","#3d2f2e"],[1346,415,14.5,8.8,.06,"#ac9797","#392b2c"]];for(const[r,l,u,d,h,m,g]of i){if(s.save(),s.translate(r,l),s.rotate(h),s.beginPath(),s.moveTo(-u,-1),s.quadraticCurveTo(0,-d*2.15,u,-1),s.quadraticCurveTo(0,d*(-1.95+3.7*e),-u,-1),s.fillStyle=m,s.fill(),e>.35){const v=(e-.35)/.65;s.beginPath(),s.moveTo(-u*.9,1.5),s.quadraticCurveTo(0,d*1.45,u*.9,1.5),s.quadraticCurveTo(0,d*(1.45-.85*v),-u*.9,1.5),s.fillStyle=m,s.fill()}s.beginPath(),s.moveTo(-u*1.02,-.8),s.quadraticCurveTo(0,d*(-1.85+3.55*e),u*1.02,-.5),s.lineWidth=1.95,s.lineCap="round",s.strokeStyle=g,s.stroke(),s.restore()}}function m5(s,e,i,r,l,u,d,h,m,g,v,p,_){let y=0;if(!_)if(l>=0)l>=.12&&l<=.32?y=Tt(.12,.2,l)*Tt(.32,.24,l):l>=4.55&&l<=4.88&&(y=Tt(4.55,4.65,l)*Tt(4.88,4.71,l));else{const w=e%37,D=[4.8,12.6,21.9,31.4];for(const C of D){const F=w-C;if(F>=0&&F<=.285){y=Tt(0,.085,F)*Tt(.285,.13,F);break}}}if(l>=0)if(_){const w=Tt(0,.32,l)*Tt(1.1,.68,l);w>0&&z_(s,.75,0,w,!0)}else z_(s,l,y,1,!1);if(y>.01&&p5(s,y),y<.2&&l<0&&!_){const w=.1+.08*gt(e*.85);s.save(),s.globalCompositeOperation="lighter";for(const[D,C]of[[1278,410],[1346,418]])he(s,D,C,7.5,4.5,"rgba(165,232,255,"+w.toFixed(3)+")"),oe(s,D-2.6,C-4.8,1.2,1.2,"rgba(240,252,255,"+(.28+.22*gt(e*1.1+D)).toFixed(3)+")");s.restore()}if(!_){s.save(),s.globalCompositeOperation="lighter";for(let D=0;D<L_.length;D++){const[C,F,H]=L_[D],U=.22+.58*(.5+.5*gt(e*(1.1+D%5*.35)+D*2.3));oe(s,C,F,H,H,"rgba(232,244,255,"+U.toFixed(3)+")"),U>.68&&H>1.25&&xo(s,C,F,5.5,5.5,0,(U-.62)*1.4,"#ffffff","rgba(195,232,255,0.5)")}const w=e%21;if(w>4.2&&w<5.35){const D=(w-4.2)/1.15,C=145+D*395,F=52+D*112,H=gt(_e*D)*.72,U=s.createLinearGradient(C-95,F-27,C,F);U.addColorStop(0,"rgba(205,238,255,0)"),U.addColorStop(.7,"rgba(225,244,255,"+(H*.45).toFixed(3)+")"),U.addColorStop(1,"rgba(255,253,245,"+H.toFixed(3)+")"),s.strokeStyle=U,s.lineWidth=1.45,s.beginPath(),s.moveTo(C-95,F-27),s.lineTo(C,F),s.stroke(),oe(s,C,F,1.8,1.8,"rgba(255,253,245,"+H.toFixed(3)+")")}for(let D=0;D<N_.length;D++){const[C,F,H,U,P]=N_[D],A=(e+D*2.4)%H,T=A<1.35?gt(_e*A/1.35):0,z=.14+.68*T*T;he(s,C,F,13+T*10,13+T*10,U+(z*.52).toFixed(3)+")"),oe(s,C,F,1.6+T*.9,1.6+T*.9,P+(.35+z*.62).toFixed(3)+")")}s.restore()}const E=ln(d,u*.85),b=_?.25:.34+.18*gt(e*.88)+E*.62;if(s.save(),s.globalCompositeOperation="lighter",he(s,1018,114,11+E*10,8+E*7,"rgba(255,176,56,"+Math.min(.95,b).toFixed(3)+")"),oe(s,1018,114,2.5+E*1.1,2.2+E*.8,"rgba(255,244,198,"+Math.min(1,.55+b*.5).toFixed(3)+")"),xo(s,1018,114,18+E*54,5+E*12,-.08,Math.min(.92,.26+E*.72),"rgba(255,248,214,0.95)","rgba(255,168,52,0.58)"),s.restore(),!_){const w=p?5:10;for(let D=0;D<w;D++){const C=Me(r*(.08+.04*St(D+12))+St(D+5)),F=885+St(D+3)*680+C*115,H=88+St(D+19)*175+C*32+gt(e*.95+D)*9,U=gt(_e*C);if(D%3===0){s.save(),s.globalCompositeOperation="lighter";const P=U*(.34+E*.52);oe(s,F,H,1.35,1.35,"rgba(255,204,112,"+P.toFixed(3)+")"),s.restore()}else s.save(),s.translate(F,H),s.rotate(e*.7+D),s.fillStyle="rgba(14,17,26,"+(U*.55).toFixed(3)+")",s.fillRect(-2.4,-1,4.8,2),s.restore()}if(d>.06){const D=h0[h0.length-1];s.save(),s.globalCompositeOperation="lighter";for(let C=0;C<D.length-1;C++){const F=C/(D.length-1),H=Math.exp(-(((F-(1-d))*3.6)**2)),U=d*(.16+.78*H);sn(s,D[C][0],D[C][1],D[C+1][0],D[C+1][1],1.4+H*1.4,"rgba(255,206,108,"+U.toFixed(3)+")")}s.restore()}}if(!_){const w=p?4:8;for(let F=0;F<w;F++){const H=Me(r*(.048+.028*St(F+81))+F/w),U=F>=w/2,P=U?540+H*640:-140+H*1240,A=U?265+F%4*78+gt(e*.45+F)*10:695+F%4*68+gt(e*.36+F)*14,T=gt(_e*H)*(U?.115:.095);he(s,P,A,U?115:195,U?14:30,"rgba(210,232,250,"+T.toFixed(3)+")")}const D=ln(0,gt(e*.56)*gt(e*.21)),C=ln(D*.46,u*.9);if(C>.05||h>.03){const F=Me(e*.14),H=1-h;s.save(),s.globalCompositeOperation="lighter",s.lineCap="round",s.lineJoin="round";for(let U=0;U<P_.length;U++){const P=P_[U];for(let A=0;A<P.length-1;A++){const T=A/(P.length-1),z=Math.exp(-(((T-F)*3.8)**2)),j=Math.exp(-(((T-H)*4.2)**2)),q=Math.min(.95,C*(.2+.68*z)+h*(.16+.78*j));if(q<.04)continue;const Y=ln(z*C,j*h);sn(s,P[A][0],P[A][1],P[A+1][0],P[A+1][1],1.3+Y*1.6,u>.25?"rgba(242,248,255,"+q.toFixed(3)+")":"rgba(186,230,255,"+q.toFixed(3)+")")}}s.restore()}}if(!_&&l<0){const w=e%9.6;if(w>1.2&&w<2.85){const D=(w-1.2)/1.65,C=gt(_e*D)*.19,F=1299+D*38,H=460+D*7-gt(D*_e)*6;he(s,F,H,13+D*22,8+D*13,"rgba(228,242,255,"+C.toFixed(3)+")")}}if(!_){const w=e%7.6;if(w<.95){const D=y2(e/7.6)%O_.length,[C,F]=O_[D],H=gt(_e*w/.95)*.88;s.save(),s.globalCompositeOperation="lighter",xo(s,C,F,15,15,.15,H,"#f4fffc","rgba(128,255,222,0.72)"),he(s,C,F,12,12,"rgba(155,255,232,"+(H*.55).toFixed(3)+")"),s.restore()}}if(!_){const w=p?26:54,C=w+(p?44:92);for(let U=0;U<C;U++){const P=U>=w,A=P?.115+.075*St(U+3):.055+.038*St(U+7),z=Me(i*A+St(U+11))*1160-35,j=P?30*gt(i*(1.25+St(U+5))+U*2.1)+12*Ge(i*2.1+U*1.4):12*gt(i*(.95+St(U+5))+U*1.9),q=Me(St(U)+r*(P?.032:.013))*2060-70+j,Y=(q-1312)/128,Q=(z-412)/104;if(Y*Y+Q*Q<1)continue;const B=P?1.85+St(U+17)*2.45:.85+St(U+23)*.85,G=P?.55+St(U+29)*.38:.28+St(U+31)*.26,k=U%6===0?"rgba(255,244,224,"+G.toFixed(3)+")":"rgba(232,246,255,"+G.toFixed(3)+")";oe(s,q,z,B,B,k),P&&B>3.2&&he(s,q,z,B*2.4,B*2.4,"rgba(215,240,255,"+(G*.24).toFixed(3)+")")}const F=p?9:22;for(let U=0;U<F;U++){const P=Me(i*(.125+.055*St(U+41))+St(U+53)),A=P*1180-45,T=Me(St(U+61)+r*.042)*2080-80+gt(i*1.5+U*1.7)*44,z=Math.hypot((T-1312)/205,(A-412)/180),j=Vn((z-.85)/.42);if(j<=.02)continue;s.save(),s.globalAlpha=gt(_e*P)*.84*j;const q=5.2+St(U+71)*4.8;h5(s,T,A,q,i*(.75+St(U))+U),he(s,T,A,q*2.1,q*2.1,"rgba(202,236,255,0.24)"),s.restore()}const H=p?5:10;for(let U=0;U<H;U++){const P=Me(i*(.165+.06*St(U+91))+St(U+97)),A=P*1240-80,T=Me(St(U+103)+r*.062)*2140-110+gt(i*1.15+U*2.4)*58,z=Math.hypot((T-1345)/280,(A-505)/300),j=Vn((z-.85)/.5);if(j<=.02)continue;const q=17+St(U+109)*23,Y=gt(_e*P)*(.21+St(U+113)*.15)*j;d5(s,T,A,q,Y,U%4===0)}}if(!_&&v.length){s.save(),s.globalCompositeOperation="lighter";for(const w of v){const D=ln(0,1-w.age/.55)*.52;if(D<=.02)continue;const C=1.6+(1-w.age/.55)*1.4;oe(s,w.x,w.y,C,C,"rgba(225,244,255,"+D.toFixed(3)+")"),he(s,w.x,w.y,7,7,"rgba(182,226,255,"+(D*.55).toFixed(3)+")")}s.restore()}if(!_)for(const w of g){const D=Vn(w.age/1.05);if(D>=1)continue;const C=gt(_e*D)*(1-D*.25);s.save(),s.globalCompositeOperation="lighter";const F=16+D*(w.zone==="moon"?115:w.zone==="serpent"?98:82);s.globalAlpha=C*.72,oe(s,w.x,w.y,F,F,w.zone==="serpent"?"#ffcf78":w.zone==="moon"?"#f2f8ff":"#bceaff",1.25*(1-D*.5)),D<.35&&xo(s,w.x,w.y,36*(1-D/.35),18*(1-D/.35),w.x*.03,(1-D/.35)*.85,"#ffffff",w.zone==="serpent"?"rgba(255,204,112,0.65)":"rgba(180,235,255,0.65)");for(let H=0;H<10;H++){const U=H*je/10+w.x*.017+(H%2?.14:-.11),P=12+D*(54+H%4*24),A=w.x+Ge(U)*P+D*D*28,T=w.y+gt(U)*P+D*D*18,z=(2.6+H%3*1.4)*(1-D*.45);s.save(),s.translate(A,T),s.rotate(U+D*4.5),s.fillStyle=H%3===0?"rgba(255,242,196,"+(C*.88).toFixed(3)+")":"rgba(206,242,255,"+(C*.88).toFixed(3)+")",s.beginPath(),s.moveTo(0,-z),s.lineTo(z*.55,z*.25),s.lineTo(-z*.45,z*.75),s.closePath(),s.fill(),s.restore()}s.restore()}if(l<0||_)return;if(l>=.4&&l<=1.7){const w=Vn((l-.4)/1.25),D=24+w*980,C=gt(_e*w)*(1-w*.3)*.72;s.save(),s.globalCompositeOperation="lighter",oe(s,1312,411,D,D*.82,"rgba(232,246,255,"+C.toFixed(3)+")",1.8*(1-w*.5)),oe(s,1312,411,D*.94,D*.77,"rgba(255,232,164,"+(C*.62).toFixed(3)+")",1),s.restore()}const M=Tt(.55,1.05,l)*Tt(3.85,3.15,l);if(M>.01){s.save(),s.globalCompositeOperation="lighter",s.translate(1312,411);for(const[w,D,C,F,H]of[[188,.24,4,1.15,"rgba(225,244,255,"],[246,-.15,6,.95,"rgba(255,236,176,"]]){s.strokeStyle=H+(.58*M).toFixed(3)+")",s.lineWidth=F;for(let U=0;U<C;U++){const P=U*je/C+l*D;s.beginPath(),s.arc(0,0,w,P,P+je/C*.58),s.stroke()}for(let U=0;U<24;U++){const P=U*je/24+l*D,A=U%6===0,T=w-(A?11:4.5);sn(s,Ge(P)*T,gt(P)*T,Ge(P)*w,gt(P)*w,A?1.45:.72,A?"rgba(255,236,174,"+(.78*M).toFixed(3)+")":"rgba(188,232,255,"+(.48*M).toFixed(3)+")")}}s.restore()}if(l>=.68&&l<=2.35){const D=1320-Vn((l-.68)/1.48)*1240,C=gt(_e*Vn((l-.68)/1.67));s.save(),s.globalCompositeOperation="lighter";for(const F of h0)for(let H=0;H<F.length-1;H++){const U=(F[H][0]+F[H+1][0])*.5,P=Math.abs(U-D),A=Math.exp(-((P/175)**2))*C;A<.05||(sn(s,F[H][0],F[H][1],F[H+1][0],F[H+1][1],1.25,"rgba(255,236,172,"+(.72*A).toFixed(3)+")"),oe(s,F[H][0],F[H][1],2.3,2.3,"rgba(196,240,255,"+(.82*A).toFixed(3)+")"))}s.restore()}const S=Tt(1.45,1.95,l)*Tt(3.65,3.05,l);if(S>.01){if(s.save(),s.globalCompositeOperation="lighter",m==="zihang")for(let w=0;w<28;w++){const D=Me((l-1.45)*.92+St(w+88)),C=240+St(w+14)*760+D*58,F=860-St(w+26)*260-D*125;s.globalAlpha=gt(_e*D)*S*.88,sn(s,C,F,C+6,F-11,1.75,w%3?"#8be8ff":"#fff3c4")}else if(m==="mingfei"){const w=Vn((l-1.55)/1.75);if(w>0&&w<1){s.save(),s.globalAlpha=gt(_e*w)*S*.78;const D=160+w*680,C=365-w*175-gt(_e*w)*42;s.translate(D,C),s.scale(76,76),s.rotate(-.24);const F=gt(l*9.5)*.48;s.strokeStyle="#dff6ff",s.lineWidth=.032,s.beginPath(),s.moveTo(-.48,-F),s.quadraticCurveTo(-.15,-.25-F*.5,0,0),s.quadraticCurveTo(.18,-.22-F*.6,.5,-F*.85),s.stroke(),he(s,0,0,.58,.34,"rgba(195,238,255,0.48)"),s.restore()}}else if(m==="erii")for(let w=0;w<24;w++){const D=Me((l-1.45)*.62+St(w+131)),C=190+St(w+44)*860+D*125+gt(l*2.4+w)*18,F=180+St(w+62)*620+D*75,H=gt(_e*D)*S*.85;H<=.02||(s.save(),s.translate(C,F),s.rotate(l*1.6+w*.9),s.scale(1,.48+.52*Math.abs(Ge(l*2.1+w))),s.fillStyle=w%3===0?"rgba(255,214,232,"+H.toFixed(3)+")":"rgba(198,240,255,"+H.toFixed(3)+")",s.beginPath(),s.moveTo(0,-8),s.bezierCurveTo(6.5,-5,7,4,0,8),s.bezierCurveTo(-7,4,-6.5,-5,0,-8),s.fill(),s.restore())}s.restore()}if(l>=3.25&&l<=4.55){const w=Vn((l-3.25)/1.3);s.save(),s.globalCompositeOperation="lighter";for(let D=0;D<(p?28:58);D++){const C=110+St(D+9)*1680,F=90+St(D+15)*900;if(C>1120&&C<1610&&F>240&&F<1040)continue;const H=190+St(D+21)*310,U=42+St(D+33)*125,P=C+H*w*w,A=F+U*w,T=Tt(0,.14,w)*(1-w)*.92;if(T<=.02)continue;const z=2.6+St(D+47)*4.4;s.save(),s.translate(P,A),s.rotate(w*6.5+D*1.3),s.fillStyle=D%3===0?"rgba(255,241,196,"+T.toFixed(3)+")":D%5===0?"rgba(222,206,255,"+T.toFixed(3)+")":"rgba(206,242,255,"+T.toFixed(3)+")",s.beginPath(),s.moveTo(0,-z),s.lineTo(z*.62,z*.1),s.lineTo(-z*.35,z*.85),s.closePath(),s.fill(),s.restore()}s.restore()}}const B_=["Sakura 最好了。","世界很温柔。","04.24 世界上最暖和的地方在天空树的顶上","我们都是小怪兽","Sakura & 绘梨衣のDuck"],F_=[[795,528,.4],[836,542,1.3],[884,518,2.1],[922,554,.8],[962,535,3],[1018,560,1.7],[1066,512,2.6],[1198,548,.5],[1242,526,2.9],[1284,564,1.1],[1336,532,3.6],[1385,556,2.2],[1432,524,.9],[1488,568,2.7],[1536,544,1.5],[1594,578,3.2],[1642,552,.3],[1715,594,2],[855,612,1.8],[948,628,3.4],[1262,624,.7],[1362,636,2.4],[1468,618,1.2],[1568,642,3.8]];function g5(s,e,i,r,l,u){const d=l-i,h=u-r,m=d*d+h*h;if(m<1e-4)return(s-i)*(s-i)+(e-r)*(e-r);const g=Vn(((s-i)*d+(e-r)*h)/m),v=i+g*d,p=r+g*h;return(s-v)*(s-v)+(e-p)*(e-p)}let zu=null;function v5(){if(zu||typeof document>"u")return zu;const s=(i,r,l,u)=>{const d=document.createElement("canvas");d.width=64,d.height=64;const h=d.getContext("2d"),m=g=>{h.beginPath(),u?(h.moveTo(-18*g,2*g),h.bezierCurveTo(-10*g,-12*g,11*g,-11*g,19*g,-1*g),h.bezierCurveTo(11*g,10*g,-7*g,12*g,-18*g,2*g)):(h.moveTo(-19*g,3*g),h.bezierCurveTo(-9*g,-11*g,10*g,-11*g,19*g,-3*g),h.lineTo(13*g,0),h.lineTo(18*g,5*g),h.bezierCurveTo(8*g,11*g,-10*g,11*g,-19*g,3*g)),h.closePath()};h.save(),h.translate(32,32),h.rotate(u?-.35:-.22);for(const[g,v,p]of[[1.48,l,.14],[1.3,r,.24],[1.1,r,.38],[.86,i,.58]])h.globalAlpha=p,h.fillStyle=v,m(g),h.fill();return h.restore(),d},e=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const r=i.getContext("2d"),l=r.createRadialGradient(24,24,1,24,24,22);return l.addColorStop(0,"rgba(255,232,175,0.92)"),l.addColorStop(.28,"rgba(255,126,58,0.58)"),l.addColorStop(.65,"rgba(218,56,28,0.18)"),l.addColorStop(1,"rgba(218,56,28,0)"),r.fillStyle=l,r.fillRect(0,0,48,48),i};return zu={pinkBokeh:s("rgba(255,192,204,0.88)","rgba(255,148,168,0.68)","rgba(255,134,158,0.45)",!1),crimsonBokeh:s("rgba(255,58,92,0.92)","rgba(220,16,52,0.72)","rgba(180,8,42,0.45)",!0),emberBokeh:e()},zu}function Rl(s,e,i,r,l,u,d,h=1){if(d<=.015)return;s.save(),s.globalAlpha=d,s.translate(e,i),s.rotate(u),s.scale(h*r,r);const m=Tt(-.42,.34,Ge(l*.155)),g=gt(l)*.82*m+.32+.14*(1-m);for(const v of[-1,1]){s.save(),s.scale(v,1),s.rotate(.08*Ge(l));const p=-g*.54;s.beginPath(),s.moveTo(0,-.02),s.bezierCurveTo(.18,p*.65,.42,p*1.08,.66,p*.94),s.quadraticCurveTo(.56,p*.72+.06,.45,p*.55+.08),s.quadraticCurveTo(.32,p*.36+.09,.18,.07),s.quadraticCurveTo(.08,.09,0,.05),s.closePath();const _=s.createLinearGradient(0,.06,.56,p);v===1?(_.addColorStop(0,"#f4d2cc"),_.addColorStop(.55,"#fff4e6"),_.addColorStop(1,"#fffaf0")):(_.addColorStop(0,"#c78c9c"),_.addColorStop(.65,"#f2c7c2"),_.addColorStop(1,"#ffe6d4")),s.fillStyle=_,s.fill(),s.strokeStyle="rgba(255,236,198,0.85)",s.lineWidth=.014,s.stroke(),s.restore()}s.fillStyle="#ffeae0",s.beginPath(),s.moveTo(-.28,.11),s.lineTo(-.22,.19),s.lineTo(.05,.03),s.closePath(),s.fill(),oe(s,-.01,.025,.135,.048,"#fff2e6"),oe(s,.125,-.018,.04,.036,"#fff7ed"),sn(s,.16,-.022,.205,-.014,.015,"#e8a268"),s.restore()}function I_(s,e,i,r,l,u,d,h){s.save(),s.translate(e,i),s.rotate(l),s.scale(1.18,.32+.68*Math.abs(u)),s.fillStyle=d,s.beginPath(),s.moveTo(-r*.92,r*.12),s.bezierCurveTo(-r*.45,-r*.72,r*.48,-r*.64,r*.96,-r*.06),s.bezierCurveTo(r*.52,r*.56,-r*.35,r*.66,-r*.92,r*.12),s.closePath(),s.fill(),h&&(s.strokeStyle=h,s.lineWidth=.8,s.stroke()),s.restore()}function d0(s,e,i,r,l,u,d,h){s.save(),s.translate(e,i),s.rotate(l),s.scale(1,.36+.64*Math.abs(u)),s.fillStyle=d,s.beginPath(),s.moveTo(0,r*.95),s.bezierCurveTo(r*.85,r*.45,r*.88,-r*.55,r*.24,-r*.92),s.lineTo(0,-r*.58),s.lineTo(-r*.24,-r*.92),s.bezierCurveTo(-r*.88,-r*.55,-r*.85,r*.45,0,r*.95),s.closePath(),s.fill(),h&&(s.strokeStyle=h,s.lineWidth=.85,s.stroke()),s.restore()}function _5(s,e,i){const r=e%6.2,l=!i&&r>5.78&&r<6.08?Math.sin((r-5.78)/.3*_e):0,u=ln(0,1-l/.62);if(u>.02){s.save(),s.globalCompositeOperation="lighter";const d=(.48+.52*gt(e*1.85))*u;for(const[h,m,g,v]of[[542,369,13,10],[611,365,10,10]])s.save(),s.beginPath(),s.ellipse(h,m,g,v,0,0,je),s.clip(),he(s,h-g*.08,m+v*.34,g*.85,v*.52,"rgba(255,216,158,"+(.34*d).toFixed(3)+")"),oe(s,h-g*.24,m-v*.2,1.8,1.8,"rgba(255,248,236,"+(.58*u).toFixed(3)+")"),s.restore();s.restore()}if(l>.04){s.save();for(const[d,h,m,g]of[[542,368,17,13],[611,364,13,12]]){const v=h-g+l*g*2.02;s.save(),s.beginPath(),s.ellipse(d,h,m+1,g+1,0,0,je),s.clip(),s.fillStyle="rgba(232,188,176,"+(.94*l).toFixed(3)+")",s.fillRect(d-m-2,h-g-2,(m+2)*2,v-(h-g-2)),s.strokeStyle="rgba(84,32,48,"+(.86*l).toFixed(3)+")",s.lineWidth=2.1,s.beginPath(),s.moveTo(d-m,v-1.5),s.quadraticCurveTo(d,v+2.5,d+m,v-1.2),s.stroke(),s.restore()}s.restore()}}function x5(s,e,i,r,l,u,d,h,m,g,v,p,_,y,E,b,M,S,w,D,C,F){const H=v5(),U=S>.05&&w<.04?Math.max(0,1-S*1.4):1;if(w>.08&&w<.9&&!F){s.save(),s.globalCompositeOperation="lighter";const P=Tt(.08,.3,w)*Tt(.9,.45,w);for(let A=0;A<(C?6:12);A++){const z=220+St(A+811)*1480+gt(e*2.2+A)*28,j=920-w*(240+St(A+829)*420),q=P*(.22+.28*St(A+839));q<=.02||(he(s,z,j,7,7,"rgba(220,38,68,"+(q*.5).toFixed(3)+")"),oe(s,z,j,1.5,1.5,"rgba(255,214,218,"+q.toFixed(3)+")"))}s.restore()}if(i===0&&U>.02){s.save(),s.globalAlpha=U,s.save(),s.globalCompositeOperation="lighter";const P=.76+.24*gt(e*.68);he(s,1473,310,360,270,"rgba(255,212,146,"+(.12*P).toFixed(3)+")");const A=[[2.68,920,145,.072,0],[2.84,1100,195,.095,1.3],[2.98,980,125,.064,2.7],[2.54,780,105,.048,4.1]];for(const[q,Y,Q,B,G]of A){const k=.68+.32*gt(e*.52+G);s.save(),s.translate(1473,310),s.rotate(q+gt(e*.18+G)*.012);const ft=s.createLinearGradient(0,0,Y,0);ft.addColorStop(0,"rgba(255,226,172,"+(B*k).toFixed(3)+")"),ft.addColorStop(.52,"rgba(255,180,144,"+(B*.52*k).toFixed(3)+")"),ft.addColorStop(1,"rgba(255,158,157,0)"),s.fillStyle=ft,s.beginPath(),s.moveTo(0,-Q*.22),s.lineTo(Y,-Q),s.lineTo(Y,Q*.92),s.lineTo(0,Q*.24),s.closePath(),s.fill(),s.restore()}const T=.35+.65*Math.pow(.5+.5*gt(e*1.9),3);he(s,1134,42,16,16,"rgba(255,96,92,"+(.55*T).toFixed(3)+")"),oe(s,1134,42,2.8,2.8,"rgba(255,218,200,"+(.85*T).toFixed(3)+")");const z=.65+.35*gt(e*1.15);if(he(s,1138,432,88,36,"rgba(255,196,136,"+(.14*z+v*.26).toFixed(3)+")"),v>.01){const q=670-(1-v)*635;he(s,1136,q,92,115,"rgba(244,148,255,"+(.34*v).toFixed(3)+")"),he(s,1136,q+40,66,75,"rgba(255,216,144,"+(.28*v).toFixed(3)+")")}for(let q=0;q<F_.length;q++){const[Y,Q,B]=F_[q],G=.28+.72*(.5+.5*gt(e*(1.2+q%5*.24)+B));he(s,Y,Q,5.5,4.2,"rgba(255,214,142,"+(.26*G).toFixed(3)+")"),oe(s,Y,Q,1.25,1.25,"rgba(255,244,210,"+(.64*G).toFixed(3)+")")}if(!F){const q=C?18:34;for(let Y=0;Y<q;Y++){const Q=Me(e*(.018+St(Y+7)*.02)+St(Y+13)),B=Me(St(Y+19)+e*(.008+St(Y+23)*.012))*1920,G=80+St(Y+29)*860-gt(e*.9+Y)*18,k=Math.hypot(B-575,G-368),ft=Tt(75,165,k),yt=gt(_e*Q)*(.22+.26*St(Y+37))*ft;if(yt<=.02)continue;const zt=1.4+St(Y+41)*2.6;he(s,B,G,zt*3.2,zt*3.2,"rgba(255,224,162,"+(yt*.52).toFixed(3)+")"),oe(s,B,G,zt*.65,zt*.65,"rgba(255,248,225,"+yt.toFixed(3)+")")}}const j=.14+.09*gt(e*2.1)+g*.54;if(he(s,491,163,48+g*26,40+g*22,"rgba(255,228,128,"+(j*.64).toFixed(3)+")"),g>.04)for(let q=0;q<5;q++){const Y=1-g,Q=491+(q-2)*18+gt(Y*6+q)*7,B=132-Y*(36+q*7),G=gt(_e*Y)*.92;he(s,Q,B,9,9,"rgba(255,232,146,"+(G*.55).toFixed(3)+")"),oe(s,Q,B,2.2,2.2,"rgba(255,252,232,"+G.toFixed(3)+")")}if(s.restore(),!F){const q=C?4:7;for(let B=0;B<q;B++){const G=Me(e/18.5+B*.135+.08*St(B+610)),k=820+G*1160+gt(B*3.1+G*4.5)*42,ft=345-G*235+(B-3)*19+Ge(G*3.8+B)*18,yt=Tt(0,.14,G)*Tt(1,.84,G)*.72*U,zt=26+B%3*7;Rl(s,k,ft,zt,B*2.4+e*8.6,-.22,yt,1)}const Y=C?2:4;for(let B=0;B<Y;B++){const G=Me(e/14.2+B*.24+.31),k=690+G*1320+gt(G*3.2+B*5)*34,ft=415-G*315+(B-1.5)*36-gt(G*2.5+B)*22,yt=Tt(160,260,Math.hypot(k-550,ft-330)),zt=Tt(0,.12,G)*Tt(1,.86,G)*.88*yt*U,ae=44+B%2*14;Rl(s,k,ft,ae,B*3.7+e*9.8,-.24,zt,1)}const Q=e%13.5;if(!C&&Q>3.2&&Q<5.6){const B=(Q-3.2)/2.4,G=1960-B*920,k=275-B*265+gt(B*_e)*26,ft=gt(B*_e)*.76*U;Rl(s,G,k,128,e*8.2,.24,ft,-1)}for(const B of h){const G=Vn(B.age/B.life),k=Tt(0,.12,G)*Tt(1,.72,G)*.92*U,ft=Math.atan2(B.vy,Math.abs(B.vx))*.55;Rl(s,B.x,B.y,B.size,B.phase+B.age*13.5,B.vx>=0?ft:-ft,k,B.vx>=0?1:-1)}for(const B of m){const G=Vn(B.age/B.life),k=Tt(0,.12,G)*(1-G)*.82*U;k<=.02||(s.save(),s.globalAlpha=k,s.translate(B.x,B.y),s.rotate(B.ang+gt(B.age*3.4+B.phase)*.45),s.fillStyle="#fff5e8",s.beginPath(),s.ellipse(0,0,9.5,2.7,0,0,je),s.fill(),s.restore())}}_5(s,e,F),s.restore()}if(i===1&&!F&&U>.02){if(s.save(),s.globalCompositeOperation="lighter",b<.95){const P=1-b;if(E<1.35){const A=Tt(.05,.35,E)*Tt(1.35,.85,E)*P;for(let T=0;T<(C?8:16);T++){const z=Me(e*(.28+St(T+620)*.2)+St(T+631)),j=T%2===0?40+St(T+641)*340:1480+St(T+643)*400,q=1040-z*920,Y=gt(_e*z)*.44*A;Y<=.02||(he(s,j,q,8,8,"rgba(255,48,82,"+(Y*.55).toFixed(3)+")"),oe(s,j,q,1.6,1.6,"rgba(255,232,226,"+Y.toFixed(3)+")"))}}if(E>=.98&&E<=2.92){const A=Tt(.98,1.22,E)*Tt(2.92,2.52,E)*P;for(let T=0;T<(C?10:20);T++){const z=Me(e*(.85+St(T+653)*.55)+St(T+661)),j=-80+z*2080+(St(T+673)-.5)*260,q=960-z*860+(St(T+683)-.5)*280,Y=Math.hypot((j-960)/340,(q-540)/260),Q=Tt(.45,1.15,Y),B=gt(_e*z)*.54*A*Q;B<=.02||sn(s,j,q,j-28,q+14,T%3===0?1.85:1.2,T%3===0?"rgba(255,244,236,"+B.toFixed(3)+")":"rgba(255,46,80,"+B.toFixed(3)+")")}}}if(b>.01){for(const[A,T,z,j,q]of[[1725,625,44,115,.5],[1655,445,38,92,2.1],[1455,295,32,74,3.6]]){const Y=.62+.38*gt(e*3.1+q)*Ge(e*1.3+q);he(s,A,T,z,j,"rgba(255,42,84,"+(.11*Y*b).toFixed(3)+")")}const P=C?10:20;for(let A=0;A<P;A++){const T=Me(e*(.34+St(A+55)*.28)+St(A+71)),z=-100+T*2120+(St(A+83)-.5)*260,j=1020-T*940+(St(A+97)-.5)*300,q=Math.hypot((z-920)/310,(j-560)/250),Y=Tt(.55,1.25,q),Q=gt(_e*T)*(.36+.32*St(A+109))*Y*b;Q<=.02||sn(s,z,j,z-18,j+9,1.35,A%3===0?"rgba(255,238,230,"+Q.toFixed(3)+")":"rgba(255,44,74,"+Q.toFixed(3)+")")}}s.restore()}if((i===2||p>.04)&&!F){if(s.save(),s.globalCompositeOperation="lighter",p>.04){for(let P=0;P<(C?22:44);P++){const A=Me(e*1.55+St(P+301)),T=St(P+311)*1920,z=A*1160-40,j=gt(_e*A)*p*.52;sn(s,T,z,T-4,z+44,1.35,P%3===0?"rgba(255,78,108,"+(j*.65).toFixed(3)+")":"rgba(156,210,255,"+j.toFixed(3)+")")}for(let P=0;P<(C?14:28);P++){const A=Me(e*(.65+St(P+701)*.55)+St(P+719)),T=St(P+733)*1920+gt(e*4.5+P)*18,z=1120-A*1160,j=2.8+St(P+743)*6.5,q=gt(_e*A)*p*.55;oe(s,T,z,j,j,"rgba(196,232,255,"+q.toFixed(3)+")",1.2),oe(s,T-j*.3,z-j*.3,j*.25,j*.25,"rgba(242,250,255,"+(q*.85).toFixed(3)+")")}}if(i===2){const P=Tt(0,.14,y)*Tt(1,.88,y),A=Tt(3.95,3.1,M),T=C?14:28;for(let z=0;z<T;z++){const j=Me(e*(.042+St(z+401)*.032)+St(z+419)),q=540+St(z+431)*880-j*120+gt(e*.85+z)*14,Y=30+j*980,Q=A<.8?Tt(110,230,Math.hypot(q-910,Y-420)):1,B=gt(_e*j)*(.2+.28*St(z+443))*ln(.32,P)*(.45+.55*A)*Q;B<=.02||(he(s,q,Y,6.2,6.2,"rgba(196,226,255,"+(B*.52).toFixed(3)+")"),oe(s,q,Y,1.45,1.45,"rgba(238,248,255,"+B.toFixed(3)+")"))}if(A>.03){const z=C?8:16;for(let j=0;j<z;j++){const q=Me(e*(.14+St(j+503)*.11)+St(j+521)),Y=140+St(j+541)*1640+gt(e*1.4+j)*24,Q=1055-q*310,B=gt(_e*q)*.62*ln(.35,P)*A;if(!(B<=.02))if(H&&j%2===0){const G=22+St(j+557)*24;s.save(),s.globalAlpha=B*.72,s.drawImage(H.emberBokeh,Y-G*.5,Q-G*.5,G,G),s.restore()}else he(s,Y,Q,8.5,8.5,"rgba(255,112,56,"+(B*.55).toFixed(3)+")"),oe(s,Y,Q,1.6,1.6,"rgba(255,218,162,"+B.toFixed(3)+")")}}}s.restore()}if(D>.04&&D<.96&&!F){const P=Tt(.04,.24,D)*Tt(.96,.68,D);for(let A=0;A<4;A++){const T=Vn((D-.02+A*.06)*1.18),z=620+A*245+gt(e*2+A)*32,j=820-T*720-A*32;Rl(s,z,j,46+A%2*16,e*10.5+A*2.1,-.35,P*.82,1)}}if(!F&&U>.02){const P=C?Math.min(54,r.length):r.length;for(let A=0;A<P;A++){const T=r[A];let z=T.layer===0?.52:T.layer===1?.86:.76;if(z*=U,i===0){const Y=Math.hypot(T.x-575,T.y-368);z*=Tt(64,162,Y)}else if(i===1){const Y=Tt(3.02,3.62,E);if(T.layer===2){if(A%2!==0)continue;const Q=ln(Y*.72,b*.68);if(Q<.03)continue;const B=Math.hypot((T.x-940)/420,(T.y-540)/310);z*=Q*Tt(.55,1.2,B)}else{if(A>=48||b<.02)continue;const Q=Math.hypot((T.x-920)/300,(T.y-550)/240);z*=.85*b*Tt(.35,1.15,Q)}}else if(i===2&&p<.05&&_<.05){if(A>6)continue;z*=.44}if(z<=.025)continue;const j=Ge(T.phase+e*(i===1?4.8:2.1)),q=i===1&&_<.15;if(T.layer===2&&H&&i!==2){const Y=q?H.crimsonBokeh:H.pinkBokeh,Q=T.size*(q?3.2:2.75);s.save(),s.globalAlpha=z*(q?.85:.62),s.translate(T.x,T.y),s.rotate(T.ang),s.scale(1.12,.78+.22*Math.abs(j)),s.drawImage(Y,-Q*.5,-Q*.5,Q,Q),s.restore();continue}if(q){const Y=T.tone===0?"rgba(248,26,64,"+z.toFixed(3)+")":T.tone===1?"rgba(202,12,48,"+z.toFixed(3)+")":"rgba(255,78,108,"+z.toFixed(3)+")",Q=T.layer>=1?"rgba(255,214,222,"+(z*.35).toFixed(3)+")":void 0;I_(s,T.x,T.y,T.size*1.12,T.ang,j,Y,Q)}else if(i===2&&_<.15){const Y="rgba(235,176,192,"+(z*.8).toFixed(3)+")";d0(s,T.x,T.y,T.size,T.ang,j,Y)}else{const Y=T.tone===0?"rgba(255,214,224,"+z.toFixed(3)+")":T.tone===1?"rgba(255,154,168,"+z.toFixed(3)+")":"rgba(232,74,98,"+z.toFixed(3)+")",Q=T.layer>=1?"rgba(255,238,212,"+(z*.42).toFixed(3)+")":void 0;d0(s,T.x,T.y,T.size,T.ang,j,Y,Q)}}}for(const P of l){const A=Vn(P.age/P.life),T=Tt(0,.12,A)*(1-A)*.94*U;if(T<=.02)continue;const z=P.gold?"rgba(255,222,132,"+T.toFixed(3)+")":P.crimson?"rgba(255,34,62,"+T.toFixed(3)+")":"rgba(255,186,198,"+T.toFixed(3)+")";P.crimson?I_(s,P.x,P.y,P.size*1.1,P.ang,Ge(P.age*7+P.size),z):d0(s,P.x,P.y,P.size,P.ang,Ge(P.age*6+P.size),z)}if(u.length>0){s.save(),s.globalCompositeOperation="lighter";for(const P of u){const A=Vn(P.age/.56),T=Tt(0,.07,A)*(1-A)*(1-A);if(T<=.02)continue;const z=P.len*(.38+.62*Tt(0,.2,A));s.save(),s.translate(P.x,P.y),s.rotate(P.ang);const j=13*(1-A*.65);s.fillStyle="rgba(255,24,58,"+(.48*T).toFixed(3)+")",s.beginPath(),s.moveTo(-z*.5,0),s.quadraticCurveTo(0,-j-12,z*.5,0),s.quadraticCurveTo(0,j-12,-z*.5,0),s.closePath(),s.fill();const q=3.2*(1-A*.55);s.fillStyle="rgba(255,246,238,"+(.96*T).toFixed(3)+")",s.beginPath(),s.moveTo(-z*.46,0),s.quadraticCurveTo(0,-q-12,z*.46,0),s.quadraticCurveTo(0,q-12,-z*.46,0),s.closePath(),s.fill(),s.restore();const Y=14+A*82;oe(s,P.x,P.y,Y,Y*.62,"rgba(255,82,110,"+(.52*T).toFixed(3)+")",1.4)}s.restore()}if(d.length>0&&i===0&&U>.2){s.save(),s.font='500 22px "Noto Serif SC", "Songti SC", Georgia, serif',s.textAlign="center";for(const P of d){const A=Vn(P.age/2.2),T=Tt(0,.18,A)*Tt(1,.64,A)*.92*U;if(T<=.02)continue;const z=P.y-A*44;s.shadowColor="rgba(42,12,24,"+(T*.85).toFixed(3)+")",s.shadowBlur=12,s.fillStyle="rgba(255,244,226,"+T.toFixed(3)+")",s.fillText(P.text,P.x,z)}s.restore()}}class y5{constructor(){st(this,"canvas",document.createElement("canvas"));st(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));st(this,"texture",new h2(this.canvas));st(this,"guest",!1);st(this,"p",0);st(this,"t",0);st(this,"rain",0);st(this,"speed",1);st(this,"power",0);st(this,"age",-1);st(this,"zeroAge",-1);st(this,"zeroSnow",0);st(this,"zeroDrift",0);st(this,"zeroWind",0);st(this,"zeroSnowSpeed",1);st(this,"zeroMirrorPower",0);st(this,"zeroMirrorWave",0);st(this,"zeroDragonGlow",0);st(this,"zeroCracks",[{x:0,y:0,power:0,seed:1.7},{x:0,y:0,power:0,seed:4.9}]);st(this,"zeroCrackSlot",0);st(this,"zeroGust",0);st(this,"zeroDragonPulse",0);st(this,"zeroBayPulse",0);st(this,"zeroPrevChar","");st(this,"zeroClicks",[]);st(this,"zeroTrail",[]);st(this,"lastTrailPos",{x:-999,y:-999});st(this,"eriiWind",0);st(this,"eriiAct",0);st(this,"eriiDuckPulse",0);st(this,"eriiTowerPulse",0);st(this,"eriiPetals",[]);st(this,"eriiBursts",[]);st(this,"eriiSlashes",[]);st(this,"eriiQuotes",[]);st(this,"eriiStartledDoves",[]);st(this,"eriiFeathers",[]);st(this,"eriiLastDoveStartle",0);st(this,"eriiQuoteIdx",0);st(this,"eriiSwipes",[]);st(this,"lastEriiPtr",{x:-999,y:-999,t:0});st(this,"eriiWellPlunge",0);st(this,"eriiDreamBloom",0);st(this,"eriiRedWellProg",0);st(this,"eriiAct2VideoTime",0);st(this,"eriiAct2HoldMix",0);st(this,"eriiAct3VideoTime",0);st(this,"eriiBlackout",0);st(this,"eriiSlashWipe",0);st(this,"eriiWakeProgress",0);st(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));st(this,"last",-2);st(this,"quietUntil",0);st(this,"leaves",0);st(this,"birds",0);st(this,"breeze",0);st(this,"dawnActive",!1);st(this,"lastGuestToggle",-1/0);st(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=Qe,this.initEriiPetals()}initEriiPetals(){this.eriiPetals=[];for(let e=0;e<110;e++){const i=e<30?0:e<88?1:2,r=e%3;this.eriiPetals.push({x:St(e+11)*1920,y:St(e+29)*1088,vx:(i===0?36:i===1?68:118)*(.75+.5*St(e+47)),vy:(i===0?22:i===1?42:70)*(.75+.5*St(e+59)),size:i===0?4+St(e+71)*2.8:i===1?7+St(e+83)*5:13.5+St(e+97)*7.8,ang:St(e+107)*je,spin:(St(e+113)-.5)*2.8,phase:St(e+127)*je,layer:i,tone:r})}}enterScene(e,i){e==="zero"&&(i==="mingfei"||i==="zihang"||i==="erii")?this.zeroPrevChar=i:e==="zero"&&i!=="zero"&&(this.zeroPrevChar=""),this.reset()}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.zeroAge=-1,this.zeroSnow=0,this.zeroDrift=0,this.zeroWind=0,this.zeroSnowSpeed=1,this.zeroMirrorPower=0,this.zeroMirrorWave=0,this.zeroDragonGlow=0,this.zeroCracks[0].power=0,this.zeroCracks[1].power=0,this.zeroGust=0,this.zeroDragonPulse=0,this.zeroBayPulse=0,this.zeroClicks=[],this.zeroTrail=[],this.eriiWind=0,this.eriiAct=0,this.eriiDuckPulse=0,this.eriiTowerPulse=0,this.eriiBursts=[],this.eriiSlashes=[],this.eriiQuotes=[],this.eriiStartledDoves=[],this.eriiFeathers=[],this.eriiSwipes=[],this.lastEriiPtr={x:-999,y:-999,t:0},this.eriiWellPlunge=0,this.eriiDreamBloom=0,this.eriiRedWellProg=0,this.eriiAct2VideoTime=0,this.eriiAct2HoldMix=0,this.eriiAct3VideoTime=0,this.eriiBlackout=0,this.eriiSlashWipe=0,this.eriiWakeProgress=0,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}syncEriiState(e,i,r,l,u=0,d=0,h=0,m=0,g=0,v=0){const p=m>.5&&this.eriiBlackout<=.5;(e!==this.eriiAct||p)&&(this.eriiBursts.length=0,this.eriiSlashes.length=0,this.eriiQuotes.length=0,this.eriiStartledDoves.length=0,this.eriiFeathers.length=0),this.eriiAct=e,this.eriiWellPlunge=i,this.eriiDreamBloom=r,this.eriiRedWellProg=l,this.eriiAct2VideoTime=u,this.eriiAct2HoldMix=d,this.eriiAct3VideoTime=h,this.eriiBlackout=m,this.eriiSlashWipe=g,this.eriiWakeProgress=v}spawnStartledDoves(e,i,r){for(let l=0;l<r;l++){const u=e>1350?-1:1;this.eriiStartledDoves.push({x:e+(Math.random()-.5)*55,y:i+(Math.random()-.5)*40,vx:u*(165+Math.random()*115),vy:-88-Math.random()*75,size:38+Math.random()*24,phase:Math.random()*je,age:0,life:3.1+Math.random()*.9})}this.eriiStartledDoves.length>8&&this.eriiStartledDoves.splice(0,this.eriiStartledDoves.length-8);for(let l=0;l<4;l++)this.eriiFeathers.push({x:e+(Math.random()-.5)*45,y:i+(Math.random()-.5)*28,vx:(Math.random()-.5)*45+24,vy:18+Math.random()*26,ang:Math.random()*je,phase:Math.random()*je,age:0,life:2.6+Math.random()*.8});this.eriiFeathers.length>18&&this.eriiFeathers.splice(0,this.eriiFeathers.length-18)}setPointer(e,i,r){if(!this.reduced.matches){if(e==="zero"){if(Math.hypot(i-this.lastTrailPos.x,r-this.lastTrailPos.y)<32)return;this.lastTrailPos={x:i,y:r},this.zeroTrail.push({x:i,y:r,age:0}),this.zeroTrail.length>7&&this.zeroTrail.shift();return}if(e==="erii"){const l=performance.now();if(this.lastEriiPtr.x>-500&&l-this.lastEriiPtr.t<180){const u=ln(.012,(l-this.lastEriiPtr.t)/1e3),d=Math.max(-420,Math.min(420,(i-this.lastEriiPtr.x)/u)),h=Math.max(-420,Math.min(420,(r-this.lastEriiPtr.y)/u));Math.hypot(i-this.lastEriiPtr.x,r-this.lastEriiPtr.y)>4&&(this.eriiSwipes.push({x0:this.lastEriiPtr.x,y0:this.lastEriiPtr.y,x1:i,y1:r,vx:d,vy:h}),this.eriiSwipes.length>6&&this.eriiSwipes.shift(),this.eriiAct===0&&this.eriiBlackout<.05&&r<430&&i>720&&Math.hypot(d,h)>290&&l-this.eriiLastDoveStartle>1900&&(this.eriiLastDoveStartle=l,this.spawnStartledDoves(i,r,2)))}this.lastEriiPtr={x:i,y:r,t:l}}}}clickErii(e,i){if(this.reduced.matches||this.eriiBlackout>.02||this.eriiSlashWipe>.02||this.eriiWellPlunge>.02||this.eriiDreamBloom>.02||this.eriiAct===2)return null;if(this.eriiAct===1){const d=-.52+(Math.random()-.5)*.45;this.eriiSlashes.push({x:e,y:i,ang:d,len:310+Math.random()*140,age:0}),this.eriiSlashes.length>4&&this.eriiSlashes.shift();for(let h=0;h<16;h++){const m=d+(Math.random()-.5)*1.4,g=140+Math.random()*290;this.eriiBursts.push({x:e,y:i,vx:Ge(m)*g,vy:gt(m)*g-45,size:7+Math.random()*7,ang:Math.random()*je,spin:(Math.random()-.5)*8,age:0,life:.95+Math.random()*.45,gold:h%5===0,crimson:!0})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"slash"}if(Math.hypot((e-575)/108,(i-370)/115)<1)return null;if(Math.hypot(e-491,i-163)<62){this.eriiDuckPulse=1;for(let d=0;d<8;d++){const h=-_e*.5+(d-3.5)*.28,m=65+Math.random()*95;this.eriiBursts.push({x:491+(Math.random()-.5)*26,y:146,vx:Ge(h)*m,vy:gt(h)*m-24,size:6+Math.random()*4.5,ang:Math.random()*je,spin:(Math.random()-.5)*6,age:0,life:1.15+Math.random()*.35,gold:!0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"duck"}if(e>1035&&e<1235&&i>40&&i<720){this.eriiTowerPulse=1;for(let d=0;d<10;d++)this.eriiBursts.push({x:1136+(Math.random()-.5)*70,y:i+(Math.random()-.5)*80,vx:45+Math.random()*85,vy:-40-Math.random()*60,size:6.5+Math.random()*5,ang:Math.random()*je,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:d%2===0,crimson:!1});return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"tower"}if(i<410&&e>740){this.spawnStartledDoves(e,i,3);for(let d=0;d<8;d++){const h=Math.random()*je,m=48+Math.random()*95;this.eriiBursts.push({x:e,y:i,vx:Ge(h)*m+32,vy:gt(h)*m-16,size:6+Math.random()*4.5,ang:Math.random()*je,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:d%3===0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"dove"}for(let d=0;d<12;d++){const h=Math.random()*je,m=55+Math.random()*125;this.eriiBursts.push({x:e,y:i,vx:Ge(h)*m+38,vy:gt(h)*m-15,size:6.5+Math.random()*5.5,ang:Math.random()*je,spin:(Math.random()-.5)*6,age:0,life:1.25+Math.random()*.45,gold:d%4===0,crimson:!1})}this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64);const r=Math.max(240,Math.min(1180,e)),l=Math.max(120,Math.min(820,i)),u=Math.hypot(r-575,l-368)<185?920:r;return this.eriiQuotes.push({x:u,y:l,text:B_[this.eriiQuoteIdx%B_.length],age:0}),this.eriiQuoteIdx++,this.eriiQuotes.length>2&&this.eriiQuotes.shift(),"petal"}click(e,i,r){if(e!=="zero"||this.reduced.matches||Math.hypot((i-1312)/145,(r-412)/135)<1)return null;let l="frost";Math.hypot(i-470,r-171)<115||r<280&&i<740?(l="moon",this.zeroGust=1):i>800&&i<1760&&r>20&&r<330&&!(i>995&&i<1165&&r>175)?(l="serpent",this.zeroDragonPulse=1):r>600&&i<1030&&!(i<640&&r>690&&r<995)&&(l="bay",this.zeroBayPulse=1),this.zeroClicks.push({x:i,y:r,age:0,zone:l}),this.zeroClicks.length>5&&this.zeroClicks.shift();const d=this.zeroCracks[this.zeroCrackSlot];return d.x=i,d.y=r,d.power=1,d.seed+=3.17,this.zeroCrackSlot=1-this.zeroCrackSlot,l}trigger(e){if(e==="mingfei"&&Zu.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const r=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=r&&l<r+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):e==="zero"&&this.zeroAge<0?(this.zeroAge=0,!0):!1}draw(e,i,r){this.t+=i;const l=this.reduced.matches,u=innerWidth<700;this.p=l?Number(this.guest):Vn(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=e==="mingfei",this.dawnActive&&!l&&(this.leaves+=i*(1-Tt(.52,1,this.p)),this.birds+=i*(1-.966*Tt(.26,.78,this.p)),this.breeze+=i*(1-.87*Tt(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=Tt(1.23,1.59,d)*Tt(3.21,1.76,d),this.speed=1-.88*Tt(.35,1.1,d)*Tt(3.6,2.32,d),this.rain+=i*this.speed,this.zeroAge>=0){this.zeroAge+=i;const v=l?1.15:5.2;this.zeroAge>v&&(this.zeroAge=-1)}const h=this.zeroAge;this.zeroSnowSpeed=h<0||l?1:1-.88*Tt(0,.55,h)*Tt(4.9,3.25,h),this.zeroMirrorPower=h<0||l?0:Tt(.55,1.35,h)*Tt(4.35,3.35,h),this.zeroMirrorWave=h<0||l?0:Tt(.52,1.85,h)*1.48,this.zeroGust=ln(0,this.zeroGust-i*.52),this.zeroDragonPulse=ln(0,this.zeroDragonPulse-i*1.05),this.zeroBayPulse=ln(0,this.zeroBayPulse-i*.85),this.zeroCracks[0].power=ln(0,this.zeroCracks[0].power-i*.72),this.zeroCracks[1].power=ln(0,this.zeroCracks[1].power-i*.72),this.zeroDragonGlow=l?0:ln(this.zeroDragonPulse,this.zeroMirrorPower*.72),l||(this.zeroWind+=i*(1+this.zeroGust*1.15),this.zeroDrift+=i*this.zeroSnowSpeed*(1+this.zeroGust*1.65),this.zeroSnow+=i*this.zeroSnowSpeed*(1+this.zeroGust*.45));for(let v=this.zeroClicks.length-1;v>=0;v--)this.zeroClicks[v].age+=i,this.zeroClicks[v].age>1.06&&this.zeroClicks.splice(v,1);for(let v=this.zeroTrail.length-1;v>=0;v--)this.zeroTrail[v].age+=i,this.zeroTrail[v].age>.56&&this.zeroTrail.splice(v,1);if(e==="erii"){if(this.eriiDuckPulse=ln(0,this.eriiDuckPulse-i*1.15),this.eriiTowerPulse=ln(0,this.eriiTowerPulse-i*.72),!l){const v=this.eriiAct===1?1.85:this.eriiAct===2?.55:1;this.eriiWind+=i*v;for(const p of this.eriiPetals){let _=p.layer===0?44:p.layer===1?78:132,y=p.layer===0?22:p.layer===1?42:70;if(this.eriiDreamBloom>.08?(_=42,y=-125*(.6+p.layer*.35)):this.eriiWellPlunge>.08?(_=12,y=320*(.7+p.layer*.35)):this.eriiAct===1?(_=p.layer===0?195:p.layer===1?330:480,y=-(p.layer===0?92:p.layer===1?156:210)):this.eriiAct===2&&(_=12,y=26),p.layer>=1&&this.eriiSwipes.length>0&&this.eriiAct<2)for(const M of this.eriiSwipes){const S=g5(p.x,p.y,M.x0,M.y0,M.x1,M.y1);if(S<15625){const w=(1-Math.sqrt(S)/125)*.32;p.vx=Math.max(-460,Math.min(620,p.vx+M.vx*w)),p.vy=Math.max(-420,Math.min(420,p.vy+M.vy*w))}}const E=1-Math.exp(-i*2.4);p.vx+=(_-p.vx)*E,p.vy+=(y-p.vy)*E;const b=gt(this.eriiWind*2.1+p.phase)*(this.eriiAct===1?42:24);p.x+=(p.vx+b)*i,p.y+=(p.vy+Ge(this.eriiWind*1.7+p.phase)*14)*i,p.ang+=p.spin*i*(this.eriiAct===1?2.2:1),p.x>1970&&(p.x-=2020),p.x<-50&&(p.x+=2020),p.y>1138&&(p.y-=1188),p.y<-50&&(p.y+=1188)}this.eriiSwipes.length=0}for(let v=this.eriiBursts.length-1;v>=0;v--){const p=this.eriiBursts[v];p.age+=i,p.x+=p.vx*i,p.y+=p.vy*i,p.vy+=95*i,p.vx*=1-Math.min(1,i*1.2),p.ang+=p.spin*i,p.age>=p.life&&this.eriiBursts.splice(v,1)}for(let v=this.eriiSlashes.length-1;v>=0;v--)this.eriiSlashes[v].age+=i,this.eriiSlashes[v].age>.56&&this.eriiSlashes.splice(v,1);for(let v=this.eriiQuotes.length-1;v>=0;v--)this.eriiQuotes[v].age+=i,this.eriiQuotes[v].age>2.2&&this.eriiQuotes.splice(v,1);for(let v=this.eriiStartledDoves.length-1;v>=0;v--){const p=this.eriiStartledDoves[v];p.age+=i,p.x+=p.vx*i,p.y+=(p.vy+gt(p.age*4.2+p.phase)*18)*i,p.age>=p.life&&this.eriiStartledDoves.splice(v,1)}for(let v=this.eriiFeathers.length-1;v>=0;v--){const p=this.eriiFeathers[v];p.age+=i,p.x+=(p.vx+gt(p.age*2.8+p.phase)*28)*i,p.y+=p.vy*i,p.age>=p.life&&this.eriiFeathers.splice(v,1)}}if(this.t-this.last<1/(u?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const m=this.c,g=l?0:this.t;m.clearRect(0,0,1920,1088),m.save(),e==="academy"&&e5(m,l?11:g),e==="courtyard"&&s5(m,g),e==="mingfei"&&(r==null?void 0:r.naturalWidth)===1920&&c5(r),e==="mingfei"&&u5(m,g,this.p,u,this.skipBlink,l?0:this.leaves,l?0:this.birds,l?0:this.breeze),e==="zihang"&&!l&&f5(m,g,this.rain,d<0&&g<this.quietUntil?5:d,this.power,this.speed,u),e==="zero"&&m5(m,g,this.zeroSnow,this.zeroDrift,h,this.zeroMirrorPower,this.zeroDragonPulse,this.zeroBayPulse,this.zeroPrevChar,this.zeroClicks,this.zeroTrail,u,l),e==="erii"&&x5(m,g,this.eriiAct,this.eriiPetals,this.eriiBursts,this.eriiSlashes,this.eriiQuotes,this.eriiStartledDoves,this.eriiFeathers,this.eriiDuckPulse,this.eriiTowerPulse,this.eriiWellPlunge,this.eriiDreamBloom,this.eriiRedWellProg,this.eriiAct2VideoTime,this.eriiAct2HoldMix,this.eriiAct3VideoTime,this.eriiBlackout,this.eriiSlashWipe,this.eriiWakeProgress,u,l),m.restore(),this.texture.needsUpdate=!0}get isReduced(){return this.reduced.matches}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function p0(s,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(s*e)))}function Bu(s){return s==="dawn"?1:s==="rain_fire"?2:s==="arctic_mirror"?3:s==="tokyo_sakura"?4:0}class S5{constructor(e,i){st(this,"container");st(this,"renderer");st(this,"scene");st(this,"camera");st(this,"quadMat");st(this,"loader",new lE);st(this,"cache",new Map);st(this,"pending",new Map);st(this,"disposed",!1);st(this,"rescue");st(this,"fallbackColor");st(this,"fallbackDepth");st(this,"disposables",[]);st(this,"rafId",0);st(this,"clock",new uE);st(this,"pointerTarget",new ge(0,0));st(this,"pointerSmooth",new ge(0,0));st(this,"dragOffset",new ge(0,0));st(this,"isDragging",!1);st(this,"lastDrag",{x:0,y:0});st(this,"downPos",{x:0,y:0});st(this,"dragDist",0);st(this,"currentConfig");st(this,"transitionProgress",1);st(this,"transitionDuration",1.35);st(this,"art",new y5);st(this,"eriiStage");st(this,"onEriiActChange");st(this,"oldLayer",new h2(document.createElement("canvas")));st(this,"focusSmooth",new ge(.64,.56));st(this,"lastFrame",0);st(this,"animate",()=>{var p;this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),r=this.currentConfig.id,l=this.eriiStage.update(i,this.art.isReduced);if(r==="erii"){l.colorTex&&(this.quadMat.uniforms.uTexCurr.value=l.colorTex),l.depthTex&&(this.quadMat.uniforms.uDepthCurr.value=l.depthTex),this.quadMat.uniforms.uImgAspectCurr.value=l.aspect;const _=l.act2HoldMix*l.act2HoldMix*(3-2*l.act2HoldMix);this.quadMat.uniforms.uParallaxCurr.value=l.act===0?this.currentConfig.parallaxStrength:l.act===1?this.currentConfig.parallaxStrength*_:0,this.art.syncEriiState(l.act,l.wellPlunge,l.dreamBloom,l.redWellProgress,l.act2VideoTime,l.act2HoldMix,l.act3VideoTime,l.blackout,l.slashWipe,l.wakeProgress)}this.art.draw(r,i,this.quadMat.uniforms.uTexCurr.value.image),hn.ambience(r,this.art.t,r==="erii"?l.act===2:this.art.guest,this.art.flashAllowed),hn.storm(r==="zihang",this.art.speed,this.art.power),hn.arctic(r==="zero",this.art.zeroSnowSpeed,this.art.zeroMirrorPower,this.art.zeroGust),hn.eriiAmbience(r==="erii",l.act,i,l.audioDuck),this.quadMat.uniforms.uMode.value=r==="courtyard"?3:r==="zero"?4:r==="erii"?5:Bu(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const u=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,u),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const d=r==="erii"?new ge(l.focusUv[0],l.focusUv[1]):new ge(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);r==="mingfei"&&innerWidth/innerHeight<.8&&(d.x+=this.art.p*.05),this.focusSmooth.copy(d);const h=Kn.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),m=Kn.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(h,m),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.quadMat.uniforms.uZeroGust.value=this.art.isReduced?0:this.art.zeroGust,this.quadMat.uniforms.uZeroWind.value=this.art.isReduced?0:this.art.zeroWind,this.quadMat.uniforms.uZeroMirror.value=this.art.isReduced?0:this.art.zeroMirrorPower,this.quadMat.uniforms.uZeroMirrorWave.value=this.art.isReduced?0:this.art.zeroMirrorWave,this.quadMat.uniforms.uZeroDragon.value=this.art.isReduced?0:this.art.zeroDragonGlow,this.art.isReduced)this.quadMat.uniforms.uZeroCrackA.value.set(0,0,0,0),this.quadMat.uniforms.uZeroCrackB.value.set(0,0,0,0);else{const _=this.art.zeroCracks[0],y=this.art.zeroCracks[1];this.quadMat.uniforms.uZeroCrackA.value.set(_.x,_.y,_.power,_.seed),this.quadMat.uniforms.uZeroCrackB.value.set(y.x,y.y,y.power,y.seed)}this.quadMat.uniforms.uEriiAct.value=r==="erii"?l.act:0;const g=!!((p=l.colorTex)!=null&&p.isVideoTexture);this.quadMat.uniforms.uEriiVideo.value=r==="erii"&&(l.isVideoActive||g)?1:0;const v=r==="erii"&&l.act===1&&!!l.endStillTex&&l.colorTex!==l.endStillTex;if(v&&l.endStillTex&&(this.quadMat.uniforms.uEriiEndTex.value=l.endStillTex),this.quadMat.uniforms.uEriiHasEndTex.value=v?1:0,this.quadMat.uniforms.uEriiAct2Hold.value=r==="erii"?l.act2HoldMix:0,this.quadMat.uniforms.uEriiWind.value=r==="erii"&&!this.art.isReduced?this.art.eriiWind:0,this.quadMat.uniforms.uEriiDuck.value=r==="erii"&&!this.art.isReduced?this.art.eriiDuckPulse:0,this.quadMat.uniforms.uEriiBlackout.value=r==="erii"?l.blackout:0,this.quadMat.uniforms.uEriiHeartbeat.value=r==="erii"?l.heartbeat:0,this.quadMat.uniforms.uEriiSlashWipe.value=r==="erii"?l.slashWipe:0,this.quadMat.uniforms.uEriiChroma.value=r==="erii"?l.chroma:0,this.quadMat.uniforms.uEriiBloomTint.value=r==="erii"?l.bloomTint:0,this.quadMat.uniforms.uEriiShock.value.set(r==="erii"?l.shockRadius:0,r==="erii"?l.shockStrength:0),this.quadMat.uniforms.uEriiShake.value.set(r==="erii"?l.shakeX:0,r==="erii"?l.shakeY:0),this.quadMat.uniforms.uEriiPlunge.value=r==="erii"?l.wellPlunge:0,this.quadMat.uniforms.uEriiBloom.value=r==="erii"?l.dreamBloom:0,this.quadMat.uniforms.uEriiRedWellProg.value=r==="erii"?l.redWellProgress:0,this.quadMat.uniforms.uEriiSinkY.value=r==="erii"?l.sinkOffsetY:0,this.quadMat.uniforms.uEriiZoom.value=r==="erii"?l.zoomBoost:0,this.eriiStage.syncCamera(h+Math.sin(this.art.time*.36)*.14,m+Math.cos(this.art.time*.27)*.08,this.art.time),this.rescue){const _=this.quadMat.uniforms.uTexCurr.value.image;_&&(_.naturalWidth>0||_.videoWidth>0)&&(this.rescue.canvas.style.objectPosition=d.x*100+"% 50%",this.rescue.drawImage(_,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera),this.eriiStage.renderOverlay(this.renderer)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const r=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new YA({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(p0(r,l)),this.renderer.setSize(r,l),this.renderer.outputColorSpace=bn,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=Qe,this.disposables.push(this.oldLayer),this.scene=new u2,this.camera=new p2(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new i_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=bn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new i_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.eriiStage=new JA(this.loader,this.fallbackDepth,h=>{var m;return(m=this.onEriiActChange)==null?void 0:m.call(this,h)},h=>{const m=this.art.isReduced;h==="shatter"?hn.playEriiShatter(m):h==="redwell"?hn.playEriiRedWell(m):hn.playEriiDreamWake(m)}),this.eriiStage.setAspect(r/l),this.quadMat=new $i({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:r/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Bu(i.mood)},uMoodPrev:{value:Bu(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new ge(0,0)},uFocus:{value:new ge(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new ge},uAwaken:{value:0},uZeroGust:{value:0},uZeroWind:{value:0},uZeroMirror:{value:0},uZeroMirrorWave:{value:0},uZeroDragon:{value:0},uZeroCrackA:{value:new pn(0,0,0,0)},uZeroCrackB:{value:new pn(0,0,0,0)},uEriiAct:{value:0},uEriiActPrev:{value:0},uEriiVideo:{value:0},uEriiVideoPrev:{value:0},uEriiEndTex:{value:this.fallbackDepth},uEriiHasEndTex:{value:0},uEriiAct2Hold:{value:0},uEriiWind:{value:0},uEriiDuck:{value:0},uEriiBlackout:{value:0},uEriiHeartbeat:{value:0},uEriiSlashWipe:{value:0},uEriiChroma:{value:0},uEriiBloomTint:{value:0},uEriiShock:{value:new ge(0,0)},uEriiShake:{value:new ge(0,0)},uEriiPlunge:{value:0},uEriiBloom:{value:0},uEriiRedWellProg:{value:0},uEriiSinkY:{value:0},uEriiZoom:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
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
        uniform float uEriiWind;
        uniform float uEriiDuck;
        uniform float uEriiBlackout;
        uniform float uEriiHeartbeat;
        uniform float uEriiSlashWipe;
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
   dx+=tailZone*(6.8*sin(we*1.48+x*.009-y*.007)+2.2*sin(we*2.42+y*.02));
   dy+=tailZone*(3.0*cos(we*1.32+x*.011));
   dx+=tasselZone*4.4*sin(we*1.92+y*.018);
   dx+=cloudZone*5.2*sin(we*0.32+y*0.011);
   // Subtle in-place jelly bounce on the yellow duck when clicked (<=2.5% UV squish, zero double-duck ghosting!)
   if(uEriiDuck>0.01){
     float dq=softZone(p,vec2(491.,168.),vec2(46.,40.));
     float sq=sin(uEriiDuck*9.4247)*uEriiDuck*2.4;
     dy+=dq*sq;
   }
  }else if(uEriiAct<1.5 && uEriiAct2Hold>0.01){
   // ACT 2 HELD 9.33s "CUTTING EVERYTHING" 4K STILL: subtle high-altitude breeze waking smoothly with act2HoldMix!
   float hm=uEriiAct2Hold*sr;
   float hairTip=softZone(p,vec2(1100.,535.),vec2(220.,175.))*hm;
   float skirtEdge=softZone(p,vec2(880.,775.),vec2(235.,175.))*hm;
   float skyCloud=softZone(p,vec2(960.,210.),vec2(460.,195.))*hm;
   dx+=hairTip*(5.6*sin(we*2.35+x*.015-y*.011));
   dy+=hairTip*(2.6*cos(we*2.05+x*.016));
   dx+=skirtEdge*(4.2*sin(we*1.85+y*.014));
   dx+=skyCloud*(4.6*sin(we*0.44+y*0.013));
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
          // True GPU pixel crossfade from parked Act 2 video last frame -> 4K held still (0.000% jump on ANY GPU!)
          if (mood > 3.5 && activeLayer && uEriiAct > 0.5 && uEriiAct < 1.5 && uEriiHasEndTex > 0.5 && uEriiAct2Hold > 0.002) {
            vec3 stillCol = texture2D(uEriiEndTex, safeUv).rgb;
            float hm = uEriiAct2Hold * uEriiAct2Hold * (3.0 - 2.0 * uEriiAct2Hold);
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
          vec4 art=activeLayer?texture2D(uArt,safeUv):texture2D(uOldArt,safeUv);col=mix(col,art.rgb,art.a);
          float eriiActLift = activeLayer ? uEriiAct : uEriiActPrev;
          float eriiLiftVal = eriiActLift < 0.5 ? 0.14 : 0.055;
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
              vec2 sunUv = vec2(0.767, 0.715);
              float sDist = length((safeUv - sunUv) * vec2(1.25, 1.0));
              float sunHalo = exp(-sDist * sDist * 5.2);
              float breath = 0.78 + 0.22 * sin(timeVal * 0.62);
              col += vec3(1.0, 0.78, 0.54) * sunHalo * (0.085 * breath);
              // Restrained 50mm anamorphic warm horizontal sunset streak + pointer-reactive subtle bokeh ghost
              if (activeLayer) {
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
              vec2 glowUv = vec2(0.49, 0.45);
              float gDist = length((safeUv - glowUv) * vec2(1.1, 1.0));
              float boost = activeLayer ? uEriiBloomTint : 0.0;
              col += vec3(1.0, 0.18, 0.34) * exp(-gDist * gDist * 4.5) * (0.025 + 0.10 * boost);
              // Held 9.33s "Cutting Everything" still: subtle shimmering crimson spatial-rift afterglow along diagonal cuts
              if (activeLayer && uEriiAct2Hold > 0.01) {
                float cut1 = abs((safeUv.x - 0.46) * 0.82 - (safeUv.y - 0.52) * 0.56);
                float cut2 = abs((safeUv.x - 0.54) * 0.44 + (safeUv.y - 0.66) * 0.88 - 0.04);
                float flow1 = 0.55 + 0.45 * sin(safeUv.x * 18.0 - timeVal * 2.6);
                float flow2 = 0.55 + 0.45 * sin(safeUv.x * 14.0 + timeVal * 2.1);
                float rift = exp(-cut1 * 72.0) * flow1 + exp(-cut2 * 85.0) * flow2 * 0.65;
                // Keep Lu Mingfei's dark foreground silhouette clean
                float fgGuard = smoothstep(0.22, 0.38, safeUv.x);
                col += vec3(1.0, 0.24, 0.38) * rift * fgGuard * uEriiAct2Hold * 0.16;
              }
            } else {
              // Deep Red Well cold spotlight vignette tightening gently from ruins wide into intimate embrace close-up
              float prog = activeLayer ? uEriiRedWellProg : 0.5;
              float cDist = length((safeUv - vec2(0.48, 0.50)) * vec2(1.05, 1.0));
              float vigAmt = mix(0.24, 0.36, smoothstep(0.55, 0.82, prog));
              col *= 1.0 - smoothstep(0.32, 0.94, cDist) * vigAmt;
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
            // Phase A/B/C/D 1->2 Quiet Velvet Deep-Crimson Abyss & Clean Feathered Atmospheric Reveal (ZERO neon laser bars!)
            if (activeLayer && (uEriiBlackout > 0.002 || uEriiSlashWipe > 0.002)) {
              vec3 voidCol = vec3(0.022, 0.004, 0.009);
              if (uEriiHeartbeat > 0.005) {
                float hDist = length((safeUv - vec2(0.5, 0.5)) * vec2(1.35, 1.0));
                float core = exp(-hDist * hDist * 6.0) * uEriiHeartbeat;
                voidCol += vec3(0.32, 0.028, 0.06) * core;
              }
              if (uEriiSlashWipe > 0.002) {
                // Clean, wide feathered crimson-twilight dissolve opening smoothly from center outward (zero parallel stripes!)
                float sd = length((safeUv - vec2(0.48, 0.50)) * vec2(0.92, 1.08));
                float openR = mix(-0.30, 1.24, smoothstep(0.0, 0.96, uEriiSlashWipe));
                float maskBlack = smoothstep(openR - 0.28, openR + 0.30, sd);
                float revealTint = smoothstep(0.10, 0.95, uEriiSlashWipe);
                vec3 crimsonBridged = mix(col * vec3(0.84, 0.28, 0.34) + vec3(0.035, 0.004, 0.009), col, revealTint);
                col = mix(crimsonBridged, voidCol, maskBlack * uEriiBlackout);
              } else {
                col = mix(col, voidCol, uEriiBlackout);
              }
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
      `});const u=new kl(2,2),d=new Hi(u,this.quadMat);this.scene.add(d),this.disposables.push(u,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}get reducedMotion(){return this.art.isReduced}setEriiActListener(e){this.onEriiActChange=e}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,r){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const u=this.pending.get(e.id);if(u){u.push(()=>{const _=this.cache.get(e.id);_?i==null||i(_):r==null||r()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const _ of d)_()};let m=null,g=null,v=1920/1088;const p=()=>{if(!m||!g)return;const _={color:m,depth:g,aspect:v};this.cache.set(e.id,_),h(),i==null||i(_)};this.loader.load(e.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=bn,_.minFilter=Ha,_.magFilter=Qe,_.anisotropy=8,_.wrapS=Dn,_.wrapT=Dn;const y=_.image;y!=null&&y.width&&(y!=null&&y.height)&&(v=y.width/y.height),m=_,this.disposables.push(_),p()},void 0,()=>{this.disposed||(h(),r==null||r())}),this.loader.load(e.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=da,_.minFilter=Qe,_.magFilter=Qe,_.wrapS=Dn,_.wrapT=Dn,g=_,this.disposables.push(_),p()},void 0,()=>{g=this.fallbackDepth,p()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value;const i=this.currentConfig.id;this.quadMat.uniforms.uEriiActPrev.value=i==="erii"?this.eriiStage.act:0,this.quadMat.uniforms.uEriiVideoPrev.value=i==="erii"?this.quadMat.uniforms.uEriiVideo.value:0,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=Bu(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const r=this.oldLayer.image.getContext("2d");r.clearRect(0,0,1920,1088),r.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.enterScene(e.id,i),i==="erii"&&e.id!=="erii"&&this.eriiStage.leave(),e.id==="courtyard"&&this.eriiStage.preload(),e.id==="erii"&&this.eriiStage.enter(this.art.isReduced),this.loadSceneAssets(e,l=>{e.id==="erii"&&this.eriiStage.setAct1Assets(l.color,l.depth,l.aspect,e.parallaxStrength),this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=l.color,this.quadMat.uniforms.uDepthCurr.value=l.depth,this.quadMat.uniforms.uImgAspectCurr.value=l.aspect)})}triggerAwaken(){return this.currentConfig.id==="erii"?this.transitionProgress<.96?!1:this.eriiStage.triggerNext(this.art.isReduced):this.art.trigger(this.currentConfig.id)}screenToArt(e,i){const r=this.renderer.domElement.getBoundingClientRect(),l=(e-r.left)/Math.max(1,r.width),u=1-(i-r.top)/Math.max(1,r.height),d=r.width/Math.max(1,r.height),h=Number(this.quadMat.uniforms.uImgAspectCurr.value)||16/9,m=Number(this.quadMat.uniforms.uEriiSinkY.value)||0;let g=l-.5,v=u+m-.5;d>h?v*=h/d:g*=d/h;const p=.5*Math.max(0,1-d/h),_=this.focusSmooth.x,y=this.focusSmooth.y,E=Kn.clamp(_-.5,-p,p)*Kn.smoothstep(p,0,.22),b=g+.5+E,M=v+.5,S=1.046+(Number(this.quadMat.uniforms.uEriiZoom.value)||0),w=Kn.clamp(_+(b-_)/S,0,1),D=Kn.clamp(y+(M-y)/S,0,1);return[w*1920,(1-D)*1088]}bindEvents(){const e=this.renderer.domElement,i=p=>{const _=e.getBoundingClientRect(),y=(p.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((p.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(y,E),this.currentConfig.id==="zero"||this.currentConfig.id==="erii"){const[b,M]=this.screenToArt(p.clientX,p.clientY);this.art.setPointer(this.currentConfig.id,b,M)}if(this.isDragging){this.dragDist+=Math.hypot(p.clientX-this.lastDrag.x,p.clientY-this.lastDrag.y);const b=(p.clientX-this.lastDrag.x)/Math.max(1,_.width),M=-(p.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:p.clientX,y:p.clientY},this.dragOffset.x=Kn.clamp(this.dragOffset.x+b*2.2,-.85,.85),this.dragOffset.y=Kn.clamp(this.dragOffset.y+M*1.8,-.6,.6)}},r=p=>{this.isDragging=!0,this.lastDrag={x:p.clientX,y:p.clientY},this.downPos={x:p.clientX,y:p.clientY},this.dragDist=0},l=p=>{const _=this.isDragging;if(this.isDragging=!1,_&&this.dragDist<6&&Math.hypot(p.clientX-this.downPos.x,p.clientY-this.downPos.y)<6){if(this.currentConfig.id==="zero"){const[y,E]=this.screenToArt(p.clientX,p.clientY),b=this.art.click("zero",y,E);b&&hn.playZeroTap(b)}else if(this.currentConfig.id==="erii"){const[y,E]=this.screenToArt(p.clientX,p.clientY),b=this.art.clickErii(y,E);b==="slash"&&this.eriiStage.notifySlashClick(),b&&hn.playEriiTap(b)}}},u=()=>{this.eriiStage.onVisibilityChange(document.hidden,this.art.isReduced),document.hidden&&(hn.ambience("",0,!1,!1),hn.arctic(!1,1,0,0),hn.eriiAmbience(!1,0,0,!1))};document.addEventListener("visibilitychange",u);const d=()=>{const p=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==p0(p,_)&&this.renderer.setPixelRatio(p0(p,_)),this.renderer.setSize(p,_),this.quadMat.uniforms.uAspect.value=p/_,this.eriiStage.setAspect(p/_)},h=this.renderer.domElement,m=()=>{if(this.rescue)return;const p=document.createElement("canvas");p.width=1920,p.height=1088,p.style.objectFit="cover";const _=p.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,h.style.display="none",this.container.appendChild(p))},g=()=>{var p;(p=this.rescue)==null||p.canvas.remove(),this.rescue=void 0,h.style.display=""};h.addEventListener("webglcontextlost",m),h.addEventListener("webglcontextrestored",g),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",r),window.addEventListener("pointerup",l);const v=new ResizeObserver(d);v.observe(this.container),window.addEventListener("resize",d),this.disposables.push({dispose:()=>{h.removeEventListener("webglcontextlost",m),h.removeEventListener("webglcontextrestored",g),g(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",r),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",u),v.disconnect(),window.removeEventListener("resize",d)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();this.eriiStage.dispose(),hn.ambience("",0,!1,!1),hn.storm(!1,1,0),hn.arctic(!1,1,0,0),hn.eriiAmbience(!1,0,0,!1),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function M5(){const s=wn.useRef(null),e=wn.useRef(null),[i,r]=wn.useState("academy"),[l,u]=wn.useState("mingfei"),d=wn.useRef(0),[h,m]=wn.useState(""),[g,v]=wn.useState(!1),[p,_]=wn.useState(!1),[y,E]=wn.useState(!1),[b,M]=wn.useState(0);wn.useEffect(()=>{const G=s.current;if(!G)return;const k=new S5(G,Ud);return k.setEriiActListener(M),k.preloadScenes([Ld,Ss.mingfei.scene,Ss.zihang.scene,Ss.zero.scene,Ss.erii.scene]),e.current=k,()=>{k.dispose(),e.current=null}},[]);const S=wn.useCallback((G,k=!1)=>{const ft=e.current;if(!ft)return;const yt=++d.current;m("正在载入场景…"),ft.whenReady(G,zt=>{if(!(d.current!==yt||e.current!==ft)){if(!zt){m("画面未载入，请重新点击。");return}if(m(""),_(!1),E(!1),M(0),ft.transitionTo(G),G.id==="academy"||G.id==="courtyard")r(G.id);else if(r("character"),u(G.id),k){hn.playSceneTransition(G.id);return}hn.playPortalChime()}})},[]),w=wn.useCallback(()=>S(Ss[l].scene),[S,l]),D=wn.useCallback(()=>S(Ld),[S]),C=wn.useCallback(()=>S(Ud),[S]),F=wn.useCallback(()=>{const G=e.current;if(!(!G||i!=="character"||!G.triggerAwaken()))if(E(G.guest),l==="zero")hn.playMirrorPupil(G.reducedMotion);else{if(l==="erii")return;G.guest&&hn.playAwakenChord(l)}},[l,i]),H=wn.useCallback(G=>{G===l&&i==="character"?F():S(Ss[G].scene,!0)},[l,F,i,S]);wn.useEffect(()=>{const G=k=>{if(k.target instanceof HTMLInputElement||k.target instanceof HTMLTextAreaElement)return;if(k.repeat){k.preventDefault();return}const ft=k.key.toLowerCase();if(ft==="m"){v(hn.toggle());return}if(ft==="h"){_(yt=>!yt);return}if(k.key==="Escape"){p?_(!1):i==="character"?D():i==="courtyard"&&C();return}if(!(k.target instanceof HTMLButtonElement&&(ft==="enter"||ft===" "&&i!=="character"))){if(i!=="character"){k.key==="Enter"&&(k.preventDefault(),i==="academy"?D():w());return}if(k.key==="1"||k.key==="2"||k.key==="3"||k.key==="4"){const yt=Nd[Number(k.key)-1];yt&&H(yt)}else(k.key===" "||k.code==="Space")&&(k.preventDefault(),F())}};return window.addEventListener("keydown",G),()=>window.removeEventListener("keydown",G)},[w,D,C,H,F,i,p]);const U=Ss[l],P=i==="academy"?Ud:i==="courtyard"?Ld:U.scene,A=i==="character"&&l==="erii",T=A?b===1?"#FF3D5A":b===2?"#E68398":P.accentHex:P.accentHex,z=A?b===1?"18, 5, 14":b===2?"10, 12, 22":P.scrimRgb:P.scrimRgb,j=A?b===1?"ACT IV · 言灵觉醒":b===2?"ACT IV · 红井之下":U.chapterLabel:U.chapterLabel,q=A?b===1?"言灵审判 · 东京绯红花暴与太刀斩痕":b===2?"红井终章 · 废墟冷光与小怪兽的怀抱":U.sceneTitle:U.sceneTitle,Y=A?b===1?"对于绘梨衣来说，世界上的任何东西到了她手里，都是传递死亡命令的信使。":b===2?"我们都是小怪兽，有一天会被正义的奥特曼杀死……世界很温柔，但世界不喜欢我。":U.quote:U.quote,Q=A?b===1?"碎裂的夕阳梦境背后，白王血裔的红樱风暴席卷倾斜的东京夜空。":b===2?"苍冷光柱落进坍塌的红井废墟，他终究还是紧紧抱住了他的小怪兽。":U.loreNote:U.loreNote,B=l==="mingfei"?y?"送别路鸣泽":"唤出小恶魔":l==="erii"?b===0?"觉醒言灵 · 审判":b===1?"坠入红井终章":"梦回东京夕阳":U.awakenLabel;return Ut.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":P.id,"data-side":i==="character"?U.cardSide??"left":"left","data-erii-act":A?String(b):"0","data-guest":String(y),style:{"--accent":T,"--secondary":P.secondaryHex,"--scrim-rgb":z},children:[Ut.jsx("div",{ref:s,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Ut.jsx("div",{className:"editorial-scrim","data-zen":String(p),"aria-hidden":"true"}),Ut.jsxs("div",{className:"editorial-layer","data-zen":String(p),children:[Ut.jsxs("header",{className:"top-bar",children:[Ut.jsx("div",{className:"top-left",children:i!=="academy"?Ut.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?D:C,children:[Ut.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Ut.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Ut.jsx("kbd",{children:"Esc"})]}):Ut.jsx("span",{className:"motto-mark",children:nr.latinMotto})}),Ut.jsxs("div",{className:"top-right",children:[Ut.jsxs("button",{type:"button",className:"ghost-link","data-active":String(g),onClick:()=>v(hn.toggle()),children:[Ut.jsx("span",{children:g?"声景 · 鸣响":"声景"}),Ut.jsx("kbd",{children:"M"})]}),Ut.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{hn.playUiTick(),_(!0)},children:[Ut.jsx("span",{children:"纯净观赏"}),Ut.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Ut.jsxs("main",{className:"editorial-main fade-reveal",children:[Ut.jsxs("div",{className:"crest-eyebrow",children:[Ut.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Ut.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Ut.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Ut.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Ut.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Ut.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Ut.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Ut.jsx("span",{children:nr.eyebrow})]}),Ut.jsx("h1",{className:"hero-title",children:nr.titleZh}),Ut.jsxs("div",{className:"hairline-row",children:[Ut.jsx("span",{className:"hairline"}),Ut.jsx("p",{className:"hero-subtitle",children:nr.subtitleZh})]}),Ut.jsx("p",{className:"hero-lead",children:nr.lead}),Ut.jsx("dl",{className:"facts-strip",children:nr.facts.map(G=>Ut.jsxs("div",{className:"fact-item",children:[Ut.jsxs("dt",{children:[G.index," · ",G.label]}),Ut.jsx("dd",{children:G.value})]},G.index))}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:D,children:[Ut.jsx("span",{children:nr.enterCta}),Ut.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Ut.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Ut.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Ut.jsx("h1",{className:"hero-title",children:"诺玛"}),Ut.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>w(),children:[Ut.jsx("span",{children:"步入言灵人物志"}),Ut.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Ut.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Ut.jsxs("div",{className:"char-meta-eyebrow",children:[Ut.jsx("span",{children:j}),Ut.jsx("span",{className:"sep",children:"/"}),Ut.jsxs("span",{className:"accent-text",children:[U.bloodlineLabel," · 「",U.yanlingName,"」"]})]}),Ut.jsxs("div",{className:"char-heading-block",children:[Ut.jsx("span",{className:"ghost-index","aria-hidden":"true",children:U.order}),Ut.jsx("h1",{className:"hero-title char-title",children:U.nameZh}),Ut.jsxs("p",{className:"char-en",children:[U.nameEn," · ",U.yanlingCode]})]}),Ut.jsxs("div",{className:"hairline-row",children:[Ut.jsx("span",{className:"hairline"}),Ut.jsx("p",{className:"hero-subtitle",children:q})]}),Ut.jsxs("blockquote",{className:"char-quote",children:["“",Y,"”"]}),Ut.jsx("p",{className:"char-lore",children:Q}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:F,children:[Ut.jsx("span",{children:B}),Ut.jsx("kbd",{children:"Space"})]})})]},U.id),Ut.jsx("footer",{className:"bottom-bar",children:i==="academy"?Ut.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Ut.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Ut.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[Nd.map((G,k)=>{const ft=Ss[G],yt=G===l;return Ut.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(yt),onClick:()=>H(G),children:[Ut.jsx("span",{className:"tab-idx",children:ft.order}),Ut.jsx("span",{className:"tab-name",children:ft.nameZh}),Ut.jsxs("span",{className:"tab-yanling",children:["「",ft.yanlingName,"」"]}),k<Nd.length-1&&Ut.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},G)}),Ut.jsxs("span",{className:"nav-hint",children:["数字键 1–4 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":l==="zihang"?"空格 君焰":l==="zero"?"空格 镜瞳 · 轻点画面互动":b===0?"空格 碎屏审判 · 轻点白鸽、樱花与小黄鸭":b===1?"空格 坠入红井 · 轻点挥出审判斩痕":"空格 梦回东京夕阳"]})]})})]}),h&&Ut.jsx("div",{className:"scene-notice",role:"status",children:h}),p&&Ut.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{hn.playUiTick(),_(!1)},children:"显示文字 · H"})]})}gS.createRoot(document.getElementById("root")).render(Ut.jsx(wn.StrictMode,{children:Ut.jsx(M5,{})}));
