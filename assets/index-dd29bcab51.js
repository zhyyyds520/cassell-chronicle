var GM=Object.defineProperty;var VM=(o,e,i)=>e in o?GM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var jt=(o,e,i)=>VM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var vd={exports:{}},dl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f_;function XM(){if(f_)return dl;f_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return dl.Fragment=e,dl.jsx=i,dl.jsxs=i,dl}var h_;function kM(){return h_||(h_=1,vd.exports=XM()),vd.exports}var Rt=kM(),_d={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function qM(){if(d_)return ae;d_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=y&&w[y]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function z(w,Z,pt){this.props=w,this.context=Z,this.refs=S,this.updater=pt||A}z.prototype.isReactComponent={},z.prototype.setState=function(w,Z){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,Z,"setState")},z.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function P(){}P.prototype=z.prototype;function N(w,Z,pt){this.props=w,this.context=Z,this.refs=S,this.updater=pt||A}var q=N.prototype=new P;q.constructor=N,M(q,z.prototype),q.isPureReactComponent=!0;var V=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(w,Z,pt){var lt=pt.ref;return{$$typeof:o,type:w,key:Z,ref:lt!==void 0?lt:null,props:pt}}function H(w,Z){return C(w.type,Z,w.props)}function ut(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function st(w){var Z={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(pt){return Z[pt]})}var gt=/\/+/g;function ht(w,Z){return typeof w=="object"&&w!==null&&w.key!=null?st(""+w.key):Z.toString(36)}function W(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(L,L):(w.status="pending",w.then(function(Z){w.status==="pending"&&(w.status="fulfilled",w.value=Z)},function(Z){w.status==="pending"&&(w.status="rejected",w.reason=Z)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function at(w,Z,pt,lt,Tt){var Xt=typeof w;(Xt==="undefined"||Xt==="boolean")&&(w=null);var Dt=!1;if(w===null)Dt=!0;else switch(Xt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(w.$$typeof){case o:case e:Dt=!0;break;case m:return Dt=w._init,at(Dt(w._payload),Z,pt,lt,Tt)}}if(Dt)return Tt=Tt(w),Dt=lt===""?"."+ht(w,0):lt,V(Tt)?(pt="",Dt!=null&&(pt=Dt.replace(gt,"$&/")+"/"),at(Tt,Z,pt,"",function(re){return re})):Tt!=null&&(ut(Tt)&&(Tt=H(Tt,pt+(Tt.key==null||w&&w.key===Tt.key?"":(""+Tt.key).replace(gt,"$&/")+"/")+Dt)),Z.push(Tt)),1;Dt=0;var At=lt===""?".":lt+":";if(V(w))for(var Bt=0;Bt<w.length;Bt++)lt=w[Bt],Xt=At+ht(lt,Bt),Dt+=at(lt,Z,pt,Xt,Tt);else if(Bt=E(w),typeof Bt=="function")for(w=Bt.call(w),Bt=0;!(lt=w.next()).done;)lt=lt.value,Xt=At+ht(lt,Bt++),Dt+=at(lt,Z,pt,Xt,Tt);else if(Xt==="object"){if(typeof w.then=="function")return at(W(w),Z,pt,lt,Tt);throw Z=String(w),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Q(w,Z,pt){if(w==null)return w;var lt=[],Tt=0;return at(w,lt,"","",function(Xt){return Z.call(pt,Xt,Tt++)}),lt}function xt(w){if(w._status===-1){var Z=w._result,pt=Z();pt.then(function(lt){(w._status===0||w._status===-1)&&(w._status=1,w._result=lt,pt.status===void 0&&(pt.status="fulfilled",pt.value=lt))},function(lt){(w._status===0||w._status===-1)&&(w._status=2,w._result=lt,pt.status===void 0&&(pt.status="rejected",pt.reason=lt))}),w._status===-1&&(w._status=0,w._result=pt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Gt(w){var Z=I.T,pt={};pt.types=Z!==null?Z.types:null,I.T=pt;try{var lt=w(),Tt=I.S;Tt!==null&&Tt(pt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(L,St)}catch(Xt){St(Xt)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),I.T=Z}}function ie(w){var Z=I.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[w]:pt.indexOf(w)===-1&&pt.push(w)}else Gt(ie.bind(null,w))}var be={map:Q,forEach:function(w,Z,pt){Q(w,function(){Z.apply(this,arguments)},pt)},count:function(w){var Z=0;return Q(w,function(){Z++}),Z},toArray:function(w){return Q(w,function(Z){return Z})||[]},only:function(w){if(!ut(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ae.Activity=g,ae.Children=be,ae.Component=z,ae.Fragment=i,ae.Profiler=l,ae.PureComponent=N,ae.StrictMode=s,ae.Suspense=p,ae.ViewTransition=x,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,ae.__COMPILER_RUNTIME={__proto__:null,c:function(w){return I.H.useMemoCache(w)}},ae.addTransitionType=ie,ae.cache=function(w){return function(){return w.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(w,Z,pt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var lt=M({},w.props),Tt=w.key;if(Z!=null)for(Xt in Z.key!==void 0&&(Tt=""+Z.key),Z)!D.call(Z,Xt)||Xt==="key"||Xt==="__self"||Xt==="__source"||Xt==="ref"&&Z.ref===void 0||(lt[Xt]=Z[Xt]);var Xt=arguments.length-2;if(Xt===1)lt.children=pt;else if(1<Xt){for(var Dt=Array(Xt),At=0;At<Xt;At++)Dt[At]=arguments[At+2];lt.children=Dt}return C(w.type,Tt,lt)},ae.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:c,_context:w},w},ae.createElement=function(w,Z,pt){var lt,Tt={},Xt=null;if(Z!=null)for(lt in Z.key!==void 0&&(Xt=""+Z.key),Z)D.call(Z,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Tt[lt]=Z[lt]);var Dt=arguments.length-2;if(Dt===1)Tt.children=pt;else if(1<Dt){for(var At=Array(Dt),Bt=0;Bt<Dt;Bt++)At[Bt]=arguments[Bt+2];Tt.children=At}if(w&&w.defaultProps)for(lt in Dt=w.defaultProps,Dt)Tt[lt]===void 0&&(Tt[lt]=Dt[lt]);return C(w,Xt,Tt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(w){return{$$typeof:h,render:w}},ae.isValidElement=ut,ae.lazy=function(w){return{$$typeof:m,_payload:{_status:-1,_result:w},_init:xt}},ae.memo=function(w,Z){return{$$typeof:v,type:w,compare:Z===void 0?null:Z}},ae.startTransition=Gt,ae.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},ae.use=function(w){return I.H.use(w)},ae.useActionState=function(w,Z,pt){return I.H.useActionState(w,Z,pt)},ae.useCallback=function(w,Z){return I.H.useCallback(w,Z)},ae.useContext=function(w){return I.H.useContext(w)},ae.useDebugValue=function(){},ae.useDeferredValue=function(w,Z){return I.H.useDeferredValue(w,Z)},ae.useEffect=function(w,Z){return I.H.useEffect(w,Z)},ae.useEffectEvent=function(w){return I.H.useEffectEvent(w)},ae.useId=function(){return I.H.useId()},ae.useImperativeHandle=function(w,Z,pt){return I.H.useImperativeHandle(w,Z,pt)},ae.useInsertionEffect=function(w,Z){return I.H.useInsertionEffect(w,Z)},ae.useLayoutEffect=function(w,Z){return I.H.useLayoutEffect(w,Z)},ae.useMemo=function(w,Z){return I.H.useMemo(w,Z)},ae.useOptimistic=function(w,Z){return I.H.useOptimistic(w,Z)},ae.useReducer=function(w,Z,pt){return I.H.useReducer(w,Z,pt)},ae.useRef=function(w){return I.H.useRef(w)},ae.useState=function(w){return I.H.useState(w)},ae.useSyncExternalStore=function(w,Z,pt){return I.H.useSyncExternalStore(w,Z,pt)},ae.useTransition=function(){return I.H.useTransition()},ae.version="19.3.1",ae}var p_;function qp(){return p_||(p_=1,_d.exports=qM()),_d.exports}var An=qp(),xd={exports:{}},pl={},Sd={exports:{}},yd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function YM(){return m_||(m_=1,(function(o){function e(W,at){var Q=W.length;W.push(at);t:for(;0<Q;){var xt=Q-1>>>1,St=W[xt];if(0<l(St,at))W[xt]=at,W[Q]=St,Q=xt;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var at=W[0],Q=W.pop();if(Q!==at){W[0]=Q;t:for(var xt=0,St=W.length,Gt=St>>>1;xt<Gt;){var ie=2*(xt+1)-1,be=W[ie],w=ie+1,Z=W[w];if(0>l(be,Q))w<St&&0>l(Z,be)?(W[xt]=Z,W[w]=Q,xt=w):(W[xt]=be,W[ie]=Q,xt=ie);else if(w<St&&0>l(Z,Q))W[xt]=Z,W[w]=Q,xt=w;else break t}}return at}function l(W,at){var Q=W.sortIndex-at.sortIndex;return Q!==0?Q:W.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],v=[],m=1,g=null,x=3,y=!1,E=!1,A=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function N(W){for(var at=i(v);at!==null;){if(at.callback===null)s(v);else if(at.startTime<=W)s(v),at.sortIndex=at.expirationTime,e(p,at);else break;at=i(v)}}function q(W){if(A=!1,N(W),!E)if(i(p)!==null)E=!0,V||(V=!0,ut());else{var at=i(v);at!==null&&ht(q,at.startTime-W)}}var V=!1,L=-1,I=5,D=-1;function C(){return M?!0:!(o.unstable_now()-D<I)}function H(){if(M=!1,V){var W=o.unstable_now();D=W;var at=!0;try{t:{E=!1,A&&(A=!1,z(L),L=-1),y=!0;var Q=x;try{e:{for(N(W),g=i(p);g!==null&&!(g.expirationTime>W&&C());){var xt=g.callback;if(typeof xt=="function"){g.callback=null,x=g.priorityLevel;var St=xt(g.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){g.callback=St,N(W),at=!0;break e}g===i(p)&&s(p),N(W)}else s(p);g=i(p)}if(g!==null)at=!0;else{var Gt=i(v);Gt!==null&&ht(q,Gt.startTime-W),at=!1}}break t}finally{g=null,x=Q,y=!1}at=void 0}}finally{at?ut():V=!1}}}var ut;if(typeof P=="function")ut=function(){P(H)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,gt=st.port2;st.port1.onmessage=H,ut=function(){gt.postMessage(null)}}else ut=function(){S(H,0)};function ht(W,at){L=S(function(){W(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(W){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var Q=x;x=at;try{return W()}finally{x=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,at){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Q=x;x=W;try{return at()}finally{x=Q}},o.unstable_scheduleCallback=function(W,at,Q){var xt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?xt+Q:xt):Q=xt,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,W={id:m++,callback:at,priorityLevel:W,startTime:Q,expirationTime:St,sortIndex:-1},Q>xt?(W.sortIndex=Q,e(v,W),i(p)===null&&W===i(v)&&(A?(z(L),L=-1):A=!0,ht(q,Q-xt))):(W.sortIndex=St,e(p,W),E||y||(E=!0,V||(V=!0,ut()))),W},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(W){var at=x;return function(){var Q=x;x=at;try{return W.apply(this,arguments)}finally{x=Q}}}})(yd)),yd}var g_;function WM(){return g_||(g_=1,Sd.exports=YM()),Sd.exports}var Md={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function ZM(){if(v_)return On;v_=1;var o=qp();function e(m){var g="https://react.dev/errors/"+m;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(m,g,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:m,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(m,g){if(m==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(m){return{$$typeof:c,_reason:m}},On.createPortal=function(m,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(m,g,null,x)},On.flushSync=function(m){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,m)return m()}finally{p.T=g,s.p=x,s.d.f()}},On.preconnect=function(m,g){typeof m=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(m,g))},On.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},On.preinit=function(m,g){if(typeof m=="string"&&g&&typeof g.as=="string"){var x=g.as,y=v(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,A=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(m,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(m,{crossOrigin:y,integrity:E,fetchPriority:A,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},On.preinitModule=function(m,g){if(typeof m=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=v(g.as,g.crossOrigin);s.d.M(m,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(m)},On.preload=function(m,g){if(typeof m=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,y=v(x,g.crossOrigin);s.d.L(m,x,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},On.preloadModule=function(m,g){if(typeof m=="string")if(g){var x=v(g.as,g.crossOrigin);s.d.m(m,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(m)},On.requestFormReset=function(m){s.d.r(m)},On.unstable_batchedUpdates=function(m,g){return m(g)},On.useFormState=function(m,g,x){return p.H.useFormState(m,g,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var __;function jM(){if(__)return Md.exports;__=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=ZM(),Md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function KM(){if(x_)return pl;x_=1;var o=WM(),e=qp(),i=jM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,T=u.child;T;){if(T===a){_=!0,a=u,r=f;break}if(T===r){_=!0,r=u,a=f;break}T=T.sibling}if(!_){for(T=f.child;T;){if(T===a){_=!0,a=f,r=u;break}if(T===r){_=!0,r=f,a=u;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function m(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=m(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function P(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function N(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(S=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function V(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ut=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),ie=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case st:return"Profiler";case ut:return"StrictMode";case at:return"Suspense";case Q:return"SuspenseList";case Gt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ht:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Xt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Xt(t(n))}catch{}}return null}var Dt=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},F=[],pn=-1;function se(t){return{current:t}}function Qt(t){0>pn||(t.current=F[pn],F[pn]=null,pn--)}function Ct(t,n){pn++,F[pn]=t.current,t.current=n}var Se=se(null),qt=se(null),U=se(null),b=se(null);function tt(t,n){switch(Ct(U,n),Ct(qt,t),Ct(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Sv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Sv(n),t=yv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(Se),Ct(Se,t)}function mt(){Qt(Se),Qt(qt),Qt(U)}function _t(t){var n=t.memoizedState;n!==null&&(Xs._currentValue=n.memoizedState,Ct(b,t)),n=Se.current;var a=yv(n,t.type);n!==a&&(Ct(qt,t),Ct(Se,a))}function dt(t){qt.current===t&&(Qt(Se),Qt(qt)),b.current===t&&(Qt(b),Xs._currentValue=re)}var Yt,Lt;function Pt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Lt}var ge=!1;function Mt(t,n){if(!t||ge)return"";ge=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(wt){var X=wt}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(wt){X=wt}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){X=wt}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(wt){if(wt&&X&&typeof wt.stack=="string")return[wt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],T=f[1];if(_&&T){var O=_.split(`
`),Y=T.split(`
`);for(u=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Y.length&&!Y[u].includes("DetermineComponentFrameRoot");)u++;if(r===O.length||u===Y.length)for(r=O.length-1,u=Y.length-1;1<=r&&0<=u&&O[r]!==Y[u];)u--;for(;1<=r&&0<=u;r--,u--)if(O[r]!==Y[u]){if(r!==1||u!==1)do if(r--,u--,0>u||O[r]!==Y[u]){var et=`
`+O[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=u);break}}}finally{ge=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ee=Object.prototype.hasOwnProperty,Ht=o.unstable_scheduleCallback,pe=o.unstable_cancelCallback,le=o.unstable_shouldYield,Be=o.unstable_requestPaint,G=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ot=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,It=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Qe=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,je=null;function Sn(t){if(typeof Qe=="function"&&xn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:Mo,Ol=Math.log,na=Math.LN2;function Mo(t){return t>>>=0,t===0?32:31-(Ol(t)/na|0)|0}var yr=256,Mr=262144,ia=4194304;function Gi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function aa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=Gi(r):(_&=T,_!==0?u=Gi(_):a||(a=T&~t,a!==0&&(u=Gi(a))))):(T=r&~f,T!==0?u=Gi(T):_!==0?u=Gi(_):a||(a=r&~t,a!==0&&(u=Gi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-zn(a),u=1<<r;n|=t[r],a&=~u}return n}function kc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pl(){var t=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),t}function To(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Er(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function qc(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,O=t.expirationTimes,Y=t.hiddenUpdates;for(a=_&~a;0<a;){var et=31-zn(a),ft=1<<et;T[et]=0,O[et]=-1;var X=Y[et];if(X!==null)for(Y[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}a&=~ft}r!==0&&zl(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function zl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-zn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-zn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function j(t,n){var a=n&-n;return a=(a&42)!==0?1:it(a),(a&(t.suspendedLanes|n))!==0?0:a}function it(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:a_(t.type))}function yt(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var bt=Math.random().toString(36).slice(2),Et="__reactFiber$"+bt,Ut="__reactProps$"+bt,Jt="__reactContainer$"+bt,ne="__reactEvents$"+bt,Kt="__reactListeners$"+bt,Re="__reactHandles$"+bt,De="__reactResources$"+bt,qe="__reactMarker$"+bt,Ve="__reactLoad$"+bt;function ve(t){delete t[Et],delete t[Ut],delete t[Kt],delete t[Re]}function Wt(t){var n;if(n=t[Et])return n;for(var a=t.parentNode;a;){if(n=a[Jt]||a[Et]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Bv(t);t!==null;){if(a=t[Et])return a;t=Bv(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Et]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ye(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function yn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[qe]=!0}function In(t){t[Ve]=void 0}var Ia=new Set,Xe={};function ln(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ia.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},ss={};function ra(t){return ee.call(ss,t)?!0:ee.call(Cn,t)?!1:Rn.test(t)?ss[t]=!0:(Cn[t]=!0,!1)}var Ue=!1;function sm(){var t=Ue;return Ue=!1,t}function Il(t,n,a){if(ra(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Bl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ai(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function om(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function oS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Yc(t){if(!t._valueTracker){var n=om(t)?"checked":"value";t._valueTracker=oS(t,n,""+t[n])}}function lm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=om(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var lS=/[\n"\\]/g;function gi(t){return t.replace(lS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(t,n,a,r,u,f,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ai(n)):t.value!==""+ai(n)&&(t.value=""+ai(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Zc(t,ai(t.value)):Zc(t,ai(n)):a!=null?Zc(t,ai(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ai(T):t.removeAttribute("name")}function um(t,n,a,r,u,f,_,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Yc(t);return}a=a!=null?""+ai(a):"",n=n!=null?""+ai(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Yc(t)}function Zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function os(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ai(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function cm(t,n,a){if(n!=null&&(n=""+ai(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ai(a):""}function fm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ai(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Yc(t)}function ls(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var uS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||uS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function dm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(hm(t,u,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&hm(t,f,n[f])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fl(t){return fS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Kc=null;function Qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var us=null,cs=null;function pm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Wc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Ut]||null;if(!u)throw Error(s(90));Wc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&lm(r)}break t;case"textarea":cm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&os(t,!!a.multiple,n,!1)}}}var Jc=!1;function mm(t,n,a){if(Jc)return t(n,a);Jc=!0;try{var r=t(n);return r}finally{if(Jc=!1,(us!==null||cs!==null)&&(Fu(),us&&(n=us,t=cs,cs=us=null,pm(n),t)))for(n=0;n<t.length;n++)pm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=!1;if(oa)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){$c=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{$c=!1}var Ba=null,tf=null,Hl=null;function gm(){if(Hl)return Hl;var t,n=tf,a=n.length,r,u="value"in Ba?Ba.value:Ba.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Hl=u.slice(t,1<r?1-r:void 0)}function Gl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Vl(){return!0}function vm(){return!1}function Vn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vl:vm,this.isPropagationStopped=vm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=Vn(Fa),Ro=L({},Fa,{view:0,detail:0}),hS=Vn(Ro),ef,nf,Co,kl=L({},Ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Co&&(Co&&t.type==="mousemove"?(ef=t.screenX-Co.screenX,nf=t.screenY-Co.screenY):nf=ef=0,Co=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),_m=Vn(kl),dS=L({},kl,{dataTransfer:0}),pS=Vn(dS),mS=L({},Ro,{relatedTarget:0}),af=Vn(mS),gS=L({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),vS=Vn(gS),_S=L({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),xS=Vn(_S),SS=L({},Fa,{data:0}),xm=Vn(SS),yS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},MS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ES={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function TS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ES[t])?!!n[t]:!1}function rf(){return TS}var bS=L({},Ro,{key:function(t){if(t.key){var n=yS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Gl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?MS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(t){return t.type==="keypress"?Gl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),AS=Vn(bS),RS=L({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=Vn(RS),CS=L({},Fa,{submitter:0}),wS=Vn(CS),DS=L({},Ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),US=Vn(DS),NS=L({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),LS=Vn(NS),OS=L({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),PS=Vn(OS),zS=L({},Fa,{newState:0,oldState:0,source:0}),IS=Vn(zS),BS=[9,13,27,32],sf=oa&&"CompositionEvent"in window,wo=null;oa&&"documentMode"in document&&(wo=document.documentMode);var FS=oa&&"TextEvent"in window&&!wo,ym=oa&&(!sf||wo&&8<wo&&11>=wo),Mm=" ",Em=!1;function Tm(t,n){switch(t){case"keyup":return BS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function HS(t,n){switch(t){case"compositionend":return bm(n);case"keypress":return n.which!==32?null:(Em=!0,Mm);case"textInput":return t=n.data,t===Mm&&Em?null:t;default:return null}}function GS(t,n){if(fs)return t==="compositionend"||!sf&&Tm(t,n)?(t=gm(),Hl=tf=Ba=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ym&&n.locale!=="ko"?null:n.data;default:return null}}var VS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!VS[t.type]:n==="textarea"}function Rm(t,n,a,r){us?cs?cs.push(r):cs=[r]:us=r,n=qu(n,"onChange"),0<n.length&&(a=new Xl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Do=null,Uo=null;function XS(t){pv(t,0)}function ql(t){var n=ye(t);if(lm(n))return t}function Cm(t,n){if(t==="change")return n}var wm=!1;if(oa){var of;if(oa){var lf="oninput"in document;if(!lf){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),lf=typeof Dm.oninput=="function"}of=lf}else of=!1;wm=of&&(!document.documentMode||9<document.documentMode)}function Um(){Do&&(Do.detachEvent("onpropertychange",Nm),Uo=Do=null)}function Nm(t){if(t.propertyName==="value"&&ql(Uo)){var n=[];Rm(n,Uo,t,Qc(t)),mm(XS,n)}}function kS(t,n,a){t==="focusin"?(Um(),Do=n,Uo=a,Do.attachEvent("onpropertychange",Nm)):t==="focusout"&&Um()}function qS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ql(Uo)}function YS(t,n){if(t==="click")return ql(n)}function WS(t,n){if(t==="input"||t==="change")return ql(n)}function ZS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ri=typeof Object.is=="function"?Object.is:ZS;function No(t,n){if(ri(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ee.call(n,u)||!ri(t[u],n[u]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Om(t,n){var a=Lm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Lm(a)}}function Pm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Pm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function zm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jS=oa&&"documentMode"in document&&11>=document.documentMode,hs=null,ff=null,Lo=null,hf=!1;function Im(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||hs==null||hs!==uf(r)||(r=hs,"selectionStart"in r&&cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Lo&&No(Lo,r)||(Lo=r,r=qu(ff,"onSelect"),0<r.length&&(n=new Xl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=hs)))}function Tr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ds={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionrun:Tr("Transition","TransitionRun"),transitionstart:Tr("Transition","TransitionStart"),transitioncancel:Tr("Transition","TransitionCancel"),transitionend:Tr("Transition","TransitionEnd")},df={},Bm={};oa&&(Bm=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function br(t){if(df[t])return df[t];if(!ds[t])return t;var n=ds[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Bm)return df[t]=n[a];return t}var Fm=br("animationend"),Hm=br("animationiteration"),Gm=br("animationstart"),KS=br("transitionrun"),QS=br("transitionstart"),JS=br("transitioncancel"),Vm=br("transitionend"),Xm=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function Ci(t,n){Xm.set(t,n),ln(n,[t])}var $S=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=$S++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function km(t){if(t==null||typeof t=="string")return t;var n=null,a=Ls;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ua(t,n){return t=km(t),n=km(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],ps=0,mf=0;function Wl(){for(var t=ps,n=mf=ps=0;n<t;){var a=vi[n];vi[n++]=null;var r=vi[n];vi[n++]=null;var u=vi[n];vi[n++]=null;var f=vi[n];if(vi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&qm(a,u,f)}}function Zl(t,n,a,r){vi[ps++]=t,vi[ps++]=n,vi[ps++]=a,vi[ps++]=r,mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gf(t,n,a,r){return Zl(t,n,a,r),jl(t)}function Ar(t,n){return Zl(t,null,null,n),jl(t)}function qm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-zn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function jl(t){if(50<el)throw el=0,Bu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ms={};function ty(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,n,a,r){return new ty(t,n,a,r)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=Qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ym(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")vf(r)&&(_=1);else if(typeof r=="string")_=CM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Gt:return t=Qn(31,a,n,u),t.elementType=Gt,t.lanes=f,t;case H:return Rr(a.children,u,f,n);case ut:_=8,u|=24;break;case st:return t=Qn(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case at:return t=Qn(13,a,n,u),t.elementType=at,t.lanes=f,t;case Q:return t=Qn(19,a,n,u),t.elementType=Q,t.lanes=f,t;case ie:case w:return t=u|32,t=Qn(30,a,n,t),t.elementType=w,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:_=10;break t;case gt:_=9;break t;case W:_=11;break t;case xt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Qn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Rr(t,n,a,r){return t=Qn(7,t,r,n),t.lanes=a,t}function _f(t,n,a){return t=Qn(6,t,null,n),t.lanes=a,t}function Wm(t){var n=Qn(18,null,null,0);return n.stateNode=t,n}function xf(t,n,a){return n=Qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Zm=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=Zm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},Zm.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var gs=[],vs=0,Ql=null,Oo=0,xi=[],Si=0,Ha=null,Xi=1,ki="";function fa(t,n){gs[vs++]=Oo,gs[vs++]=Ql,Ql=t,Oo=n}function jm(t,n,a){xi[Si++]=Xi,xi[Si++]=ki,xi[Si++]=Ha,Ha=t;var r=Xi;t=ki;var u=32-zn(r)-1;r&=~(1<<u),a+=1;var f=32-zn(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Xi=1<<32-zn(n)+u|a<<u|r,ki=f+t}else Xi=1<<f|a<<u|r,ki=t}function Jl(t){t.return!==null&&(fa(t,1),jm(t,1,0))}function Sf(t){for(;t===Ql;)Ql=gs[--vs],gs[vs]=null,Oo=gs[--vs],gs[vs]=null;for(;t===Ha;)Ha=xi[--Si],xi[Si]=null,ki=xi[--Si],xi[Si]=null,Xi=xi[--Si],xi[Si]=null}function Km(t,n){xi[Si++]=Xi,xi[Si++]=ki,xi[Si++]=Ha,Xi=n.id,ki=n.overflow,Ha=t}var Mn=null,Ye=null,de=!1,Ga=null,yi=!1,yf=Error(s(519));function Va(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Po(_i(n,t)),yf}function Qm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Et]=t,n[Ut]=r,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)xe(il[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),um(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),fm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||_v(n.textContent,a)?(r.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),r.onScroll!=null&&xe("scroll",n),r.onScrollEnd!=null&&xe("scrollend",n),r.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Va(t,!0)}function $l(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Mn=Mn.return}}function _s(t){if(t!==Mn)return!1;if(!de)return $l(t),de=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qh(t.type,t.memoizedProps)),a=!a),a&&Ye&&Va(t),$l(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=Iv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=Iv(t)}else n===27?(n=Ye,ar(t.type)?(t=sd,sd=null,Ye=t):Ye=n):Ye=Mn?Ei(t.stateNode.nextSibling):null;return!0}function Cr(){Ye=Mn=null,de=!1}function Mf(){var t=Ga;return t!==null&&(ti===null?ti=t:ti.push.apply(ti,t),Ga=null),t}function Po(t){Ga===null?Ga=[t]:Ga.push(t)}var Ef=se(null),wr=null,ha=null;function Xa(t,n,a){Ct(Ef,n._currentValue),n._currentValue=a}function da(t){t._currentValue=Ef.current,Qt(Ef)}function tu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var O=0;O<n.length;O++)if(T.context===n[O]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),tu(f.return,a,t),r||(_=null);break t}f=T.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),tu(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),tu(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Dr(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=u.type;ri(u.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(u===b.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Xs):t=[Xs])}u=u.return}return t!==null&&Tf(n,t,a,r),n.flags|=262144,t!==null}function eu(t){for(t=t.firstContext;t!==null;){if(!ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ur(t){wr=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Jm(wr,t)}function nu(t,n){return wr===null&&Ur(t),Jm(t,n)}function Jm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(s(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var ey=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ny=o.unstable_scheduleCallback,iy=o.unstable_NormalPriority,un={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new ey,data:new Map,refCount:0}}function zo(t){t.refCount--,t.refCount===0&&ny(iy,function(){t.controller.abort()})}function $m(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Io=null;function ay(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,Af=0,Nr=0,xs=null;function ry(t,n){if(Bo===null){var a=Bo=[];Af=0,Nr=Vh(),xs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Af++,n.then(t0,t0),n}function t0(){if(--Af===0&&(Io=null,Bo!==null)){xs!==null&&(xs.status="fulfilled");var t=Bo;Bo=null,Nr=0,xs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var e0=At.S;At.S=function(t,n){if(Wg=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ry(t,n),Io!==null)for(var a=Is;a!==null;)$m(a,Io),a=a.next;if(a=t.types,a!==null){for(var r=Is;r!==null;)$m(r,a),r=r.next;if(Nr!==0){r=Io,r===null&&(r=Io=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}e0!==null&&e0(t,n)};var Lr=se(null);function Rf(){var t=Lr.current;return t!==null?t:ke.pooledCache}function iu(t,n){n===null?Ct(Lr,Lr.current):Ct(Lr,n.pool)}function n0(){var t=Rf();return t===null?null:{parent:un._currentValue,pool:t}}var Ss=Error(s(460)),Cf=Error(s(474)),au=Error(s(542)),ru={then:function(){}};function i0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function a0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,s0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,s0(t),t}throw Pr=n,Ss}}function Or(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pr=a,Ss):a}}var Pr=null;function r0(){if(Pr===null)throw Error(s(459));var t=Pr;return Pr=null,t}function s0(t){if(t===Ss||t===au)throw Error(s(483))}var ys=null,Fo=0;function su(t){var n=Fo;return Fo+=1,ys===null&&(ys=[]),a0(ys,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ou(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function o0(t){function n(k,B){if(t){var J=k.deletions;J===null?(k.deletions=[B],k.flags|=16):J.push(B)}}function a(k,B){if(!t)return null;for(;B!==null;)n(k,B),B=B.sibling;return null}function r(k){for(var B=new Map;k!==null;)k.key===null?B.set(k.index,k):B.set(k.key,k),k=k.sibling;return B}function u(k,B){return k=ca(k,B),k.index=0,k.sibling=null,k}function f(k,B,J){return k.index=J,t?(J=k.alternate,J!==null?(J=J.index,J<B?(k.flags|=2,B):J):(k.flags|=134217730,B)):(k.flags|=1048576,B)}function _(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function T(k,B,J,ct){return B===null||B.tag!==6?(B=_f(J,k.mode,ct),B.return=k,B):(B=u(B,J),B.return=k,B)}function O(k,B,J,ct){var Ft=J.type;return Ft===H?(k=et(k,B,J.props.children,ct,J.key),ka(k,J),k):B!==null&&(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&Or(Ft)===B.type)?(B=u(B,J.props),ka(B,J),B.return=k,B):(B=Kl(J.type,J.key,J.props,null,k.mode,ct),ka(B,J),B.return=k,B)}function Y(k,B,J,ct){return B===null||B.tag!==4||B.stateNode.containerInfo!==J.containerInfo||B.stateNode.implementation!==J.implementation?(B=xf(J,k.mode,ct),B.return=k,B):(B=u(B,J.children||[]),B.return=k,B)}function et(k,B,J,ct,Ft){return B===null||B.tag!==7?(B=Rr(J,k.mode,ct,Ft),B.return=k,B):(B=u(B,J),B.return=k,B)}function ft(k,B,J){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=_f(""+B,k.mode,J),B.return=k,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case D:return J=Kl(B.type,B.key,B.props,null,k.mode,J),ka(J,B),J.return=k,J;case C:return B=xf(B,k.mode,J),B.return=k,B;case St:return B=Or(B),ft(k,B,J)}if(Dt(B)||lt(B))return B=Rr(B,k.mode,J,null),B.return=k,B;if(typeof B.then=="function")return ft(k,su(B),J);if(B.$$typeof===ht)return ft(k,nu(k,B),J);ou(k,B)}return null}function X(k,B,J,ct){var Ft=B!==null?B.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ft!==null?null:T(k,B,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ft?O(k,B,J,ct):null;case C:return J.key===Ft?Y(k,B,J,ct):null;case St:return J=Or(J),X(k,B,J,ct)}if(Dt(J)||lt(J))return Ft!==null?null:et(k,B,J,ct,null);if(typeof J.then=="function")return X(k,B,su(J),ct);if(J.$$typeof===ht)return X(k,B,nu(k,J),ct);ou(k,J)}return null}function $(k,B,J,ct,Ft){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return k=k.get(J)||null,T(B,k,""+ct,Ft);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case D:return k=k.get(ct.key===null?J:ct.key)||null,O(B,k,ct,Ft);case C:return k=k.get(ct.key===null?J:ct.key)||null,Y(B,k,ct,Ft);case St:return ct=Or(ct),$(k,B,J,ct,Ft)}if(Dt(ct)||lt(ct))return k=k.get(J)||null,et(B,k,ct,Ft,null);if(typeof ct.then=="function")return $(k,B,J,su(ct),Ft);if(ct.$$typeof===ht)return $(k,B,J,nu(B,ct),Ft);ou(B,ct)}return null}function wt(k,B,J,ct){for(var Ft=null,Ee=null,Zt=B,te=B=0,hn=null;Zt!==null&&te<J.length;te++){Zt.index>te?(hn=Zt,Zt=null):hn=Zt.sibling;var we=X(k,Zt,J[te],ct);if(we===null){Zt===null&&(Zt=hn);break}t&&Zt&&we.alternate===null&&n(k,Zt),B=f(we,B,te),Ee===null?Ft=we:Ee.sibling=we,Ee=we,Zt=hn}if(te===J.length)return a(k,Zt),de&&fa(k,te),Ft;if(Zt===null){for(;te<J.length;te++)Zt=ft(k,J[te],ct),Zt!==null&&(B=f(Zt,B,te),Ee===null?Ft=Zt:Ee.sibling=Zt,Ee=Zt);return de&&fa(k,te),Ft}for(Zt=r(Zt);te<J.length;te++)hn=$(Zt,k,te,J[te],ct),hn!==null&&(t&&(we=hn.alternate,we!==null&&Zt.delete(we.key===null?te:we.key)),B=f(hn,B,te),Ee===null?Ft=hn:Ee.sibling=hn,Ee=hn);return t&&Zt.forEach(function(ur){return n(k,ur)}),de&&fa(k,te),Ft}function kt(k,B,J,ct){if(J==null)throw Error(s(151));for(var Ft=null,Ee=null,Zt=B,te=B=0,hn=null,we=J.next();Zt!==null&&!we.done;te++,we=J.next()){Zt.index>te?(hn=Zt,Zt=null):hn=Zt.sibling;var ur=X(k,Zt,we.value,ct);if(ur===null){Zt===null&&(Zt=hn);break}t&&Zt&&ur.alternate===null&&n(k,Zt),B=f(ur,B,te),Ee===null?Ft=ur:Ee.sibling=ur,Ee=ur,Zt=hn}if(we.done)return a(k,Zt),de&&fa(k,te),Ft;if(Zt===null){for(;!we.done;te++,we=J.next())we=ft(k,we.value,ct),we!==null&&(B=f(we,B,te),Ee===null?Ft=we:Ee.sibling=we,Ee=we);return de&&fa(k,te),Ft}for(Zt=r(Zt);!we.done;te++,we=J.next())we=$(Zt,k,te,we.value,ct),we!==null&&(t&&(hn=we.alternate,hn!==null&&Zt.delete(hn.key===null?te:hn.key)),B=f(we,B,te),Ee===null?Ft=we:Ee.sibling=we,Ee=we);return t&&Zt.forEach(function(HM){return n(k,HM)}),de&&fa(k,te),Ft}function ce(k,B,J,ct){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ft=J.key;B!==null;){if(B.key===Ft){if(Ft=J.type,Ft===H){if(B.tag===7){a(k,B.sibling),ct=u(B,J.props.children),ka(ct,J),ct.return=k,k=ct;break t}}else if(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&Or(Ft)===B.type){a(k,B.sibling),ct=u(B,J.props),ka(ct,J),ct.return=k,k=ct;break t}a(k,B);break}else n(k,B);B=B.sibling}J.type===H?(ct=Rr(J.props.children,k.mode,ct,J.key),ka(ct,J),ct.return=k,k=ct):(ct=Kl(J.type,J.key,J.props,null,k.mode,ct),ka(ct,J),ct.return=k,k=ct)}return _(k);case C:t:{for(Ft=J.key;B!==null;){if(B.key===Ft)if(B.tag===4&&B.stateNode.containerInfo===J.containerInfo&&B.stateNode.implementation===J.implementation){a(k,B.sibling),ct=u(B,J.children||[]),ct.return=k,k=ct;break t}else{a(k,B);break}else n(k,B);B=B.sibling}ct=xf(J,k.mode,ct),ct.return=k,k=ct}return _(k);case St:return J=Or(J),ce(k,B,J,ct)}if(Dt(J))return wt(k,B,J,ct);if(lt(J)){if(Ft=lt(J),typeof Ft!="function")throw Error(s(150));return J=Ft.call(J),kt(k,B,J,ct)}if(typeof J.then=="function")return ce(k,B,su(J),ct);if(J.$$typeof===ht)return ce(k,B,nu(k,J),ct);ou(k,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,B!==null&&B.tag===6?(a(k,B.sibling),ct=u(B,J),ct.return=k,k=ct):(a(k,B),ct=_f(J,k.mode,ct),ct.return=k,k=ct),_(k)):a(k,B)}return function(k,B,J,ct){try{Fo=0;var Ft=ce(k,B,J,ct);return ys=null,Ft}catch(Zt){if(Zt===Ss||Zt===au)throw Zt;var Ee=Qn(29,Zt,null,k.mode);return Ee.lanes=ct,Ee.return=k,Ee}finally{}}}var zr=o0(!0),l0=o0(!1),qa=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=jl(t),qm(t,null,a),n}return Zl(t,r,n,a),jl(t)}function Ho(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}function Uf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function Go(){if(Nf){var t=xs;if(t!==null)throw t}}function Vo(t,n,a,r){Nf=!1;var u=t.updateQueue;qa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var O=T,Y=O.next;O.next=null,_===null?f=Y:_.next=Y,_=O;var et=t.alternate;et!==null&&(et=et.updateQueue,T=et.lastBaseUpdate,T!==_&&(T===null?et.firstBaseUpdate=Y:T.next=Y,et.lastBaseUpdate=O))}if(f!==null){var ft=u.baseState;_=0,et=Y=O=null,T=f;do{var X=T.lane&-536870913,$=X!==T.lane;if($?(Me&X)===X:(r&X)===X){X!==0&&X===Nr&&(Nf=!0),et!==null&&(et=et.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var wt=t,kt=T;X=n;var ce=a;switch(kt.tag){case 1:if(wt=kt.payload,typeof wt=="function"){ft=wt.call(ce,ft,X);break t}ft=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=kt.payload,X=typeof wt=="function"?wt.call(ce,ft,X):wt,X==null)break t;ft=L({},ft,X);break t;case 2:qa=!0}}X=T.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=u.callbacks,$===null?u.callbacks=[X]:$.push(X))}else $={lane:X,tag:T.tag,payload:T.payload,callback:T.callback,next:null},et===null?(Y=et=$,O=ft):et=et.next=$,_|=X;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;$=T,T=$.next,$.next=null,u.lastBaseUpdate=$,u.shared.pending=null}}while(!0);et===null&&(O=ft),u.baseState=O,u.firstBaseUpdate=Y,u.lastBaseUpdate=et,f===null&&(u.shared.lanes=0),tr|=_,t.lanes=_,t.memoizedState=ft}}function u0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function c0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)u0(a[t],n)}var Za=se(null),lu=se(0);function f0(t,n){t=_a,Ct(lu,t),Ct(Za,n),_a=t|n.baseLanes}function Lf(){Ct(lu,_a),Ct(Za,Za.current)}function Of(){_a=lu.current,Qt(Za),Qt(lu)}var Dn=se(null),Bn=null;function ja(t){var n=t.alternate;Ct(Un,Un.current&1),Ct(Dn,t),Bn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Bn=t)}function Pf(t){Ct(Un,Un.current),Ct(Dn,t),Bn===null&&(Bn=t)}function h0(t){t.tag===22?(Ct(Un,Un.current),Ct(Dn,t),Bn===null&&(Bn=t)):Ka()}function Ka(){Ct(Un,Un.current),Ct(Dn,Dn.current)}function si(t){Qt(Dn),Bn===t&&(Bn=null),Qt(Un)}var Un=se(0);function Xo(t,n){Ct(Dn,Dn.current),Ct(Un,n)}function zf(t){Qt(Un),Qt(Dn),Bn===t&&(Bn=null)}function uu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ad(a)||rd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,ue=null,Fe=null,cn=null,cu=!1,Ms=!1,Ir=!1,fu=0,ko=0,Es=null,oy=0;function en(){throw Error(s(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ri(t[a],n[a]))return!1;return!0}function Bf(t,n,a,r,u,f){return pa=f,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?j0:K0,Ir=!1,f=a(r,u),Ir=!1,Ms&&(f=p0(n,a,r,u)),d0(t),f}function d0(t){At.H=_u;var n=Fe!==null&&Fe.next!==null;if(pa=0,cn=Fe=ue=null,cu=!1,ko=0,Es=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&eu(t)&&(fn=!0))}function p0(t,n,a,r){ue=t;var u=0;do{if(Ms&&(Es=null),ko=0,Ms=!1,25<=u)throw Error(s(301));if(u+=1,cn=Fe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=my,f=n(a,r)}while(Ms);return f}function ly(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?qo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Ff(){var t=fu!==0;return fu=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(cu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}cu=!1}pa=0,cn=Fe=ue=null,Ms=!1,ko=fu=0,Es=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ue.memoizedState=cn=t:cn=cn.next=t,cn}function an(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?ue.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?ue.memoizedState=cn=t:cn=cn.next=t}return cn}function hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(t){var n=ko;return ko+=1,Es===null&&(Es=[]),t=a0(Es,t,n),n=ue,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?j0:K0),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return qo(t);if(t.$$typeof===Z)return;if(t.$$typeof===ht)return wn(t)}throw Error(s(438,String(t)))}function Vf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=hu(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=be;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function pu(t){var n=an();return Xf(n,Fe,t)}function Xf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=_=null,O=null,Y=n,et=!1;do{var ft=Y.lane&-536870913;if(ft!==Y.lane?(Me&ft)===ft:(pa&ft)===ft){var X=Y.revertLane;if(X===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),ft===Nr&&(et=!0);else if((pa&X)===X){Y=Y.next,X===Nr&&(et=!0);continue}else ft={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},O===null?(T=O=ft,_=f):O=O.next=ft,ue.lanes|=X,tr|=X;ft=Y.action,Ir&&a(f,ft),f=Y.hasEagerState?Y.eagerState:a(f,ft)}else X={lane:ft,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},O===null?(T=O=X,_=f):O=O.next=X,ue.lanes|=ft,tr|=ft;Y=Y.next}while(Y!==null&&Y!==n);if(O===null?_=f:O.next=T,!ri(f,t.memoizedState)&&(fn=!0,et&&(a=xs,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=O,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function kf(t){var n=an(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ri(f,n.memoizedState)||(fn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function m0(t,n,a){var r=ue,u=an(),f=de;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ri((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,fn=!0),u=u.queue,Wf(_0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||cn!==null&&(cn.memoizedState.tag&1)!==0,Ts(t?9:8,{destroy:void 0},v0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));f||(pa&127)!==0||g0(r,n,a)}return a}function g0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=hu(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function v0(t,n,a,r){n.value=a,n.getSnapshot=r,x0(n)&&S0(t)}function _0(t,n,a){return a(function(){x0(n)&&S0(t)})}function x0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ri(t,a)}catch{return!0}}function S0(t){var n=Ar(t,2);n!==null&&ei(n,t,2)}function qf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Ir){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function y0(t,n,a,r){return t.baseState=a,Xf(t,Fe,typeof r=="function"?r:ma)}function uy(t,n,a,r,u){if(vu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};At.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,M0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function M0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=At.T,_={};_.types=f!==null?f.types:null,At.T=_;try{var T=a(u,r),O=At.S;O!==null&&O(_,T),E0(t,n,T)}catch(Y){Yf(t,n,Y)}finally{f!==null&&_.types!==null&&(f.types=_.types),At.T=f}}else try{f=a(u,r),E0(t,n,f)}catch(Y){Yf(t,n,Y)}}function E0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){T0(t,n,r)},function(r){return Yf(t,n,r)}):T0(t,n,a)}function T0(t,n,a){n.status="fulfilled",n.value=a,b0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,M0(t,a)))}function Yf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,b0(n),n=n.next;while(n!==r)}t.action=null}function b0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function A0(t,n){return n}function R0(t,n){if(de){var a=ke.formState;if(a!==null){t:{var r=ue;if(de){if(Ye){e:{for(var u=Ye,f=yi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ye=Ei(u.nextSibling),r=u.data==="F!";break t}}Va(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:A0,lastRenderedState:n},a.queue=r,a=Y0.bind(null,ue,r),r.dispatch=a,r=qf(!1),f=Jf.bind(null,ue,!1,r.queue),r=Xn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=uy.bind(null,ue,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function C0(t){var n=an();return w0(n,Fe,t)}function w0(t,n,a){if(n=Xf(t,n,A0)[0],t=pu(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=qo(n)}catch(_){throw _===Ss?au:_}else r=n;n=an();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Ts(9,{destroy:void 0},cy.bind(null,u,a),null)),[r,f,t]}function cy(t,n){t.action=n}function D0(t){var n=an(),a=Fe;if(a!==null)return w0(n,a,t);an(),n=n.memoizedState,a=an();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ts(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=hu(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function U0(){return an().memoizedState}function mu(t,n,a,r){var u=Xn();ue.flags|=t,u.memoizedState=Ts(1|n,{destroy:void 0},a,r===void 0?null:r)}function gu(t,n,a,r){var u=an();r=r===void 0?null:r;var f=u.memoizedState.inst;Fe!==null&&r!==null&&If(r,Fe.memoizedState.deps)?u.memoizedState=Ts(n,f,a,r):(ue.flags|=t,u.memoizedState=Ts(1|n,f,a,r))}function N0(t,n){mu(8390656,8,t,n)}function Wf(t,n){gu(2048,8,t,n)}function fy(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=hu(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function L0(t){var n=an().memoizedState;return fy({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function O0(t,n){return gu(4,2,t,n)}function P0(t,n){return gu(4,4,t,n)}function z0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function I0(t,n,a){a=a!=null?a.concat([t]):null,gu(4,4,z0.bind(null,n,t),a)}function Zf(){}function B0(t,n){var a=an();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&If(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function F0(t,n){var a=an();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&If(n,r[1]))return r[0];if(r=t(),Ir){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function jf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=jg(),ue.lanes|=t,tr|=t,a)}function H0(t,n,a,r){return ri(a,n)?a:Za.current!==null?(t=jf(t,a,r),ri(t,n)||(fn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Me&261930)===0?(fn=!0,t.memoizedState=a):(t=jg(),ue.lanes|=t,tr|=t,n)}function G0(t,n,a,r,u){var f=Bt.p;Bt.p=f!==0&&8>f?f:8;var _=At.T,T={};T.types=_!==null?_.types:null,At.T=T,Jf(t,!1,n,a);try{var O=u(),Y=At.S;if(Y!==null&&Y(T,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var et=sy(O,r);Yo(t,n,et,ci(t))}else Yo(t,n,r,ci(t))}catch(ft){Yo(t,n,{then:function(){},status:"rejected",reason:ft},ci())}finally{Bt.p=f,_!==null&&T.types!==null&&(_.types=T.types),At.T=_}}function hy(){}function Kf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=V0(t).queue;G0(t,u,n,re,a===null?hy:function(){return X0(t),a(r)})}function V0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function X0(t){var n=V0(t);n.next===null&&(n=t.alternate.memoizedState),Yo(t,n.next.queue,{},ci())}function Qf(){return wn(Xs)}function k0(){return an().memoizedState}function q0(){return an().memoizedState}function dy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=Ya(a);var r=Wa(n,t,a);r!==null&&(ei(r,n,a),Ho(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function py(t,n,a){var r=ci();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},vu(t)?W0(n,a):(a=gf(t,n,a,r),a!==null&&(ei(a,t,r),Z0(a,n,r)))}function Y0(t,n,a){var r=ci();Yo(t,n,a,r)}function Yo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(vu(t))W0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,T=f(_,a);if(u.hasEagerState=!0,u.eagerState=T,ri(T,_))return Zl(t,n,u,0),ke===null&&Wl(),!1}catch{}finally{}if(a=gf(t,n,u,r),a!==null)return ei(a,t,r),Z0(a,n,r),!0}return!1}function Jf(t,n,a,r){if(r={lane:2,revertLane:Vh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},vu(t)){if(n)throw Error(s(479))}else n=gf(t,a,r,2),n!==null&&ei(n,t,2)}function vu(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function W0(t,n){Ms=cu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Z0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}var _u={readContext:wn,use:du,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},j0={readContext:wn,use:du,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:N0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,mu(4194308,4,z0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return mu(4194308,4,t,n)},useInsertionEffect:function(t,n){mu(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Ir){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var u=a(n);if(Ir){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=py.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=Y0.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zf,useDeferredValue:function(t,n){var a=Xn();return jf(a,t,n)},useTransition:function(){var t=qf(!1);return t=G0.bind(null,ue,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ue,u=Xn();if(de){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Me&127)!==0||g0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,N0(_0.bind(null,r,f,t),[t]),r.flags|=2048,Ts(9,{destroy:void 0},v0.bind(null,r,f,a,n),null),a},useId:function(){var t=Xn(),n=ke.identifierPrefix;if(de){var a=ki,r=Xi;a=(r&~(1<<32-zn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=fu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=oy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:R0,useActionState:R0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return Xn().memoizedState=dy.bind(null,ue)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},K0={readContext:wn,use:du,useCallback:B0,useContext:wn,useEffect:Wf,useImperativeHandle:I0,useInsertionEffect:O0,useLayoutEffect:P0,useMemo:F0,useReducer:pu,useRef:U0,useState:function(){return pu(ma)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=an();return H0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=pu(ma)[0],n=an().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:m0,useId:k0,useHostTransitionStatus:Qf,useFormState:C0,useActionState:C0,useOptimistic:function(t,n){var a=an();return y0(a,Fe,t,n)},useMemoCache:Vf,useCacheRefresh:q0,useEffectEvent:L0},my={readContext:wn,use:du,useCallback:B0,useContext:wn,useEffect:Wf,useImperativeHandle:I0,useInsertionEffect:O0,useLayoutEffect:P0,useMemo:F0,useReducer:kf,useRef:U0,useState:function(){return kf(ma)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=an();return Fe===null?jf(a,t,n):H0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=kf(ma)[0],n=an().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:m0,useId:k0,useHostTransitionStatus:Qf,useFormState:D0,useActionState:D0,useOptimistic:function(t,n){var a=an();return Fe!==null?y0(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:q0,useEffectEvent:L0};function $f(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var th={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ci(),u=Ya(r);u.payload=n,a!=null&&(u.callback=a),n=Wa(t,u,r),n!==null&&(ei(n,t,r),Ho(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ci(),u=Ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Wa(t,u,r),n!==null&&(ei(n,t,r),Ho(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Wa(t,r,a),n!==null&&(ei(n,t,a),Ho(n,t,a))}};function Q0(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!No(a,r)||!No(u,f):!0}function J0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&th.enqueueReplaceState(n,n.state,null)}function Br(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function $0(t){Yl(t)}function tg(t){console.error(t)}function eg(t){Yl(t)}function xu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ng(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function eh(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){xu(t,n)},a}function ig(t){return t=Ya(t),t.tag=3,t}function ag(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){ng(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){ng(n,a,r),typeof u!="function"&&(er===null?er=new Set([this]):er.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function gy(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Dr(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Hu():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Fh(t,r,u)),!1;case 22:return a.flags|=65536,r===ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Fh(t,r,u)),!1}throw Error(s(435,a.tag))}return Fh(t,r,u),Hu(),!1}if(de)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==yf&&(t=Error(s(422),{cause:r}),Po(_i(t,a)))):(r!==yf&&(n=Error(s(423),{cause:r}),Po(_i(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=_i(r,a),u=eh(t.stateNode,r,u),Uf(t,u),nn!==4&&(nn=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),tl===null?tl=[f]:tl.push(f),nn!==4&&(nn=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=eh(a.stateNode,r,t),Uf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(er===null||!er.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=ig(u),ag(u,t,a,r),Uf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nh=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?l0(n,null,a,r):zr(n,t.child,a,r)}function rg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Ur(n),r=Bf(t,n,a,_,f,u),T=Ff(),t!==null&&!fn?(Hf(t,n,u),ga(t,n,u)):(de&&T&&Jl(n),n.flags|=1,gn(t,n,r,u),n.child)}function sg(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!vf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,og(t,n,f,r,u)):(t=Kl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ch(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(_,r)&&t.ref===n.ref)return ga(t,n,u)}return n.flags|=1,t=ca(f,r),t.ref=n.ref,t.return=n,n.child=t}function og(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(No(f,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=f,ch(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ga(t,n,u)}return ih(t,n,a,r,u)}function lg(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return ug(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&iu(n,f!==null?f.cachePool:null),f!==null?f0(n,f):Lf(),h0(n);else return r=n.lanes=536870912,ug(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(iu(n,f.cachePool),f0(n,f),Ka(),n.memoizedState=null):(t!==null&&iu(n,null),Lf(),Ka());return gn(t,n,u,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ug(t,n,a,r,u){var f=Rf();return f=f===null?null:{parent:un._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&iu(n,null),Lf(),h0(n),t!==null&&Dr(t,n,r,!0),n.childLanes=u,null}function Su(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function cg(t,n,a){return zr(n,t.child,null,a),t=Su(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function vy(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(de){if(r.mode==="hidden")return t=Su(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Pf(n),(t=Ye)?(t=zv(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Wm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return Su(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Pf(n),u)if(n.flags&256)n.flags&=-257,n=cg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Dr(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(Za.current===null){if(r=ke,r!==null&&(_=j(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ar(t,_),ei(r,t,_),nh;Hu()}n=cg(t,n,a)}else t=f.treeContext,Ye=Ei(_.nextSibling),Mn=n,de=!0,Ga=null,yi=!1,t!==null&&Km(n,t),n=Su(n,r),n.flags|=134221824;return n}return t=ca(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function bs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ih(t,n,a,r,u){return Ur(n),a=Bf(t,n,a,r,void 0,u),r=Ff(),t!==null&&!fn?(Hf(t,n,u),ga(t,n,u)):(de&&r&&Jl(n),n.flags|=1,gn(t,n,a,u),n.child)}function fg(t,n,a,r,u,f){return Ur(n),n.updateQueue=null,a=p0(n,r,a,u),d0(t),r=Ff(),t!==null&&!fn?(Hf(t,n,f),ga(t,n,f)):(de&&r&&Jl(n),n.flags|=1,gn(t,n,a,f),n.child)}function hg(t,n,a,r,u){if(Ur(n),n.stateNode===null){var f=ms,_=a.contextType;typeof _=="object"&&_!==null&&(f=wn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=th,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},wf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?wn(_):ms,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&($f(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&th.enqueueReplaceState(f,f.state,null),Vo(n,r,f,u),Go(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,O=Br(a,T);f.props=O;var Y=f.context,et=a.contextType;_=ms,typeof et=="object"&&et!==null&&(_=wn(et));var ft=a.getDerivedStateFromProps;et=typeof ft=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,et||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||Y!==_)&&J0(n,f,r,_),qa=!1;var X=n.memoizedState;f.state=X,Vo(n,r,f,u),Go(),Y=n.memoizedState,T||X!==Y||qa?(typeof ft=="function"&&($f(n,a,ft,r),Y=n.memoizedState),(O=qa||Q0(n,a,O,r,X,Y,_))?(et||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Y),f.props=r,f.state=Y,f.context=_,r=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Df(t,n),_=n.memoizedProps,et=Br(a,_),f.props=et,ft=n.pendingProps,X=f.context,Y=a.contextType,O=ms,typeof Y=="object"&&Y!==null&&(O=wn(Y)),T=a.getDerivedStateFromProps,(Y=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==ft||X!==O)&&J0(n,f,r,O),qa=!1,X=n.memoizedState,f.state=X,Vo(n,r,f,u),Go();var $=n.memoizedState;_!==ft||X!==$||qa||t!==null&&t.dependencies!==null&&eu(t.dependencies)?(typeof T=="function"&&($f(n,a,T,r),$=n.memoizedState),(et=qa||Q0(n,a,et,r,X,$,O)||t!==null&&t.dependencies!==null&&eu(t.dependencies))?(Y||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,$,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,$,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=O,r=et):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,bs(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=zr(n,t.child,null,u),n.child=zr(n,null,a,u)):gn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ga(t,n,u),t}function dg(t,n,a,r){return Cr(),n.flags|=256,gn(t,n,a,r),n.child}var ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rh(t){return{baseLanes:t,cachePool:n0()}}function sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ui),t}function pg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(de){if(u?ja(n):Ka(),(t=Ye)?(t=zv(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Wm(t),a.return=n,n.child=a,Mn=n,Ye=null)):t=null,t===null)throw Va(n);return rd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Ka(),u=n.mode,f=yu({mode:"hidden",children:f},u),r=Rr(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=rh(a),r.childLanes=sh(t,_,a),n.memoizedState=ah,Wo(null,r)):(ja(n),oh(n,f))}var T=t.memoizedState;if(T!==null){var O=T.dehydrated;if(O!==null)return _y(t,n,f,_,r,O,T,a)}return u?(Ka(),u=r.fallback,f=n.mode,T=t.child,O=T.sibling,r=ca(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,O!==null?u=ca(O,u):(u=Rr(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Wo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=rh(a):(f=u.cachePool,f!==null?(T=un._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=n0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=sh(t,_,a),n.memoizedState=ah,Wo(t.child,r)):(ja(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function oh(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=Qn(22,t,null,n),t.lanes=0,t}function Mu(t,n,a){return zr(n,t.child,null,a),t=oh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function _y(t,n,a,r,u,f,_,T){if(a)return n.flags&256?(ja(n),n.flags&=-257,Mu(t,n,T)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),f=u.fallback,_=n.mode,u=yu({mode:"visible",children:u.children},_),f=Rr(f,_,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,zr(n,t.child,null,T),u=n.child,u.memoizedState=rh(T),u.childLanes=sh(t,r,T),n.memoizedState=ah,Wo(null,u));if(ja(n),rd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Po({value:u,source:null,stack:null})),Mu(t,n,T)}if(fn||Dr(t,n,T,!1),r=(T&t.childLanes)!==0,fn||r){if(Za.current!==null)return Mu(t,n,T);if(r=ke,r!==null&&(u=j(r,T),u!==0&&u!==_.retryLane))throw _.retryLane=u,Ar(t,u),ei(r,t,u),nh;return ad(f)||Hu(),Mu(t,n,T)}return ad(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ye=Ei(f.nextSibling),Mn=n,de=!0,Ga=null,yi=!1,t!==null&&Km(n,t),n=oh(n,u.children),n.flags|=134221824,n)}function mg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),tu(t.return,n,a)}function gg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&uu(a)===null&&(n=t),t=t.sibling}return n}function Eu(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function lh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function uh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Un.current;if(n.flags&128)return Xo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Xo(n,_),u==="backwards"&&t!==null?(lh(t),gn(t,n,r,a),lh(t)):gn(t,n,r,a),r=de?Oo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&mg(t,a,n);else if(t.tag===19)mg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=gg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,lh(n)),Eu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&uu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Eu(n,!0,a,null,f,r);break;case"together":Eu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=gg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Eu(n,!1,u,a,f,r)}return n.child}function vg(t,n,a){var r=n.pendingProps;return Xa(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),tr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Dr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ch(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&eu(t)))}function xy(t,n,a){switch(n.tag){case 3:tt(n,n.stateNode.containerInfo),Xa(n,un,t.memoizedState.cache),Cr();break;case 27:case 5:_t(n);break;case 4:tt(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ja(n),n.flags|=128,null;r=Dr(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?pg(t,n,a):(ja(n),t=ga(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return uh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Dr(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return uh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Xo(n,Un.current),r)break;return null;case 22:return n.lanes=0,lg(t,n,a,n.pendingProps);case 24:Xa(n,un,t.memoizedState.cache)}return ga(t,n,a)}function _g(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ch(t,a)&&(n.flags&128)===0)return fn=!1,xy(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,de&&(n.flags&1048576)!==0&&jm(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Or(n.elementType),n.type=t,typeof t=="function")vf(t)?(r=Br(t,r),n.tag=1,n=hg(null,n,t,r,a)):(n.tag=0,n=ih(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===W){n.tag=11,n=rg(null,n,t,r,a);break t}else if(u===xt){n.tag=14,n=sg(null,n,t,r,a);break t}else if(u===ht){n.tag=10,n.type=t,n=vg(null,n,a);break t}}throw n=Xt(t)||t,Error(s(306,n,""))}}return n;case 0:return ih(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Br(r,n.pendingProps),hg(t,n,r,u,a);case 3:t:{if(tt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Df(t,n),Vo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Xa(n,un,r),r!==f.cache&&Tf(n,[un],a,!0),Go(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=dg(t,n,r,a);break t}else if(r!==u){u=_i(Error(s(424)),n),Po(u),n=dg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=Ei(t.firstChild),Mn=n,de=!0,Ga=null,yi=!0,a=l0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cr(),r===u){n=ga(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return bs(t,n),t===null?(a=Xv(n.type,null,n.pendingProps,null))?n.memoizedState=a:de||(n.stateNode=Mv(n.type,n.pendingProps,U.current,n)):n.memoizedState=Xv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _t(n),t===null&&de&&(r=n.stateNode=Fv(n.type,n.pendingProps,U.current),Mn=n,yi=!0,u=Ye,ar(n.type)?(sd=u,Ye=Ei(r.firstChild)):Ye=u),gn(t,n,n.pendingProps.children,a),bs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&de&&((u=r=Ye)&&(r=dM(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,Mn=n,Ye=Ei(r.firstChild),yi=!1,u=!0):u=!1),u||Va(n)),_t(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Qh(u,f)?r=null:_!==null&&Qh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Bf(t,n,ly,null,null,a),Xs._currentValue=u),bs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&de&&((t=a=Ye)&&(a=pM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Mn=n,Ye=null,t=!0):t=!1),t||Va(n)),null;case 13:return pg(t,n,a);case 4:return tt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=zr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return rg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,bs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return vg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ur(n),u=wn(u),r=r(u),n.flags|=1,gn(t,n,r,a),n.child;case 14:return sg(t,n,n.type,n.pendingProps,a);case 15:return og(t,n,n.type,n.pendingProps,a);case 19:return uh(t,n,a);case 31:return vy(t,n,a);case 22:return lg(t,n,a,n.pendingProps);case 24:return Ur(n),r=wn(un),t===null?(u=Rf(),u===null&&(u=ke,f=bf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},wf(n),Xa(n,un,u)):((t.lanes&a)!==0&&(Df(t,n),Vo(n,null,null,a),Go()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Xa(n,un,r)):(r=f.cache,Xa(n,un,r),r!==u.cache&&Tf(n,[un],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:de&&Jl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:bs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function va(t){t.flags|=4}function fh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Wv(n,r):Wv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if($g())t.flags|=8192;else throw Pr=ru,Cf}else t.flags&=-16777217}function xg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Zv(n))if($g())t.flags|=8192;else throw Pr=ru,Cf}function Tu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Pl():536870912,t.lanes|=n,Ds|=n)}function Zo(t,n){if(!de)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Sy(t,n,a){var r=n.pendingProps;switch(Sf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),da(un),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(_s(n)?va(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),We(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(va(n),f!==null?(We(n),xg(n,f)):(We(n),fh(n,u,null,r,a))):f?f!==t.memoizedState?(va(n),We(n),xg(n,f)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&va(n),We(n),fh(n,u,t,r,a)),null;case 27:if(dt(n),a=U.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=Se.current,_s(n)?Qm(n):(t=Fv(u,r,a),n.stateNode=t,va(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(dt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(f=Se.current,_s(n))Qm(n);else{var _=rl(U.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Et]=n,f[Ut]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&va(n)}}return We(n),n.subtreeFlags&=-33554433,fh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=U.current,_s(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Et]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||_v(t.nodeValue,a)),t||Va(n,!0)}else t=rl(t).createTextNode(r),t[Et]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=_s(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Et]=n}else Cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=_s(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Et]=n}else Cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Tu(n,n.updateQueue),We(n),null);case 4:return mt(),t===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return da(n.type),We(n),null;case 19:if(zf(n),r=n.memoizedState,r===null)return We(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Zo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=uu(t),f!==null){for(n.flags|=128,Zo(r,!1),t=f.updateQueue,n.updateQueue=t,Tu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ym(a,t),a=a.sibling;return Xo(n,Un.current&1|2),de&&fa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&G()>zu&&(n.flags|=128,u=!0,Zo(r,!1),n.lanes=4194304)}else{if(!u)if(t=uu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Tu(n,t),Zo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!de)return We(n),null}else 2*G()-r.renderingStartTime>zu&&a!==536870912&&(n.flags|=128,u=!0,Zo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,f=Un.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||de?Xo(n,f):(a=f,Ct(Dn,n),Ct(Un,a),Bn===null&&(Bn=n)),de&&fa(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return si(n),Of(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&Tu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Qt(Lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(un),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function yy(t,n){switch(Sf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(un),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return dt(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(s(340));Cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return da(n.type),null;case 22:case 23:return si(n),Of(),t!==null&&Qt(Lr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(un),null;case 25:return null;default:return null}}function Sg(t,n){switch(Sf(n),n.tag){case 3:da(un),mt();break;case 26:case 27:case 5:dt(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:zf(n);break;case 10:da(n.type);break;case 22:case 23:si(n),Of(),t!==null&&Qt(Lr);break;case 24:da(un)}}function jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(T){ze(n,n.return,T)}}function Qa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,u=n;var O=a,Y=T;try{Y()}catch(et){ze(u,O,et)}}}r=r.next}while(r!==f)}}catch(et){ze(n,n.return,et)}}function yg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{c0(n,a)}catch(r){ze(t,t.return,r)}}}function Mg(t,n,a){a.props=Br(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=la(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=wv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new fi(t);g(t.child,!1,fM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){ze(t,n,T)}}function Nn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function bu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Pv(t.stateNode,n[a])}function Eg(t){for(var n=t.return;n!==null&&(dh(n)&&Pv(t.stateNode,n.stateNode),!hh(n));)n=n.return}function Ko(t){for(var n=t.return;n!==null&&(dh(n)&&hM(t.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(t){return t.tag===5||t.tag===3||t.tag===27}function dh(t){return t&&t.tag===7&&t.stateNode!==null}function ph(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function mh(t,n,a){try{var r=t.stateNode;Wy(r,t.type,a,n),r[Ut]=n}catch(u){ze(t,t.return,u)}}function Tg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ar(t.type)||t.tag===4}function gh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Tg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ar(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),bu(t,r),Ue=!0;else if(u!==4&&(u===27&&(bu(t,r),r=null,ar(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vh(t,n,a,r),t=t.sibling;t!==null;)vh(t,n,a,r),t=t.sibling}function Au(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),bu(t,r),Ue=!0;else if(u!==4&&(u===27&&(bu(t,r),r=null,ar(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Au(t,n,a,r),t=t.sibling;t!==null;)Au(t,n,a,r),t=t.sibling}function bg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[Et]=t,n[Ut]=a}catch(f){ze(t,t.return,f)}}var Ru=!1,oi=null;function Ag(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ru=!0)}var Yi=null;function Rg(){var t=Yi;return Yi=null,t}var Jn=0;function As(t,n,a,r,u){return Jn=0,Cg(t.child,n,a,r,u)}function Cg(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=td(_);r.push(T),T.view&&(f=!0)}else f||td(_).view&&(f=!0);Ru=!0,Rv(_,Jn===0?n:n+"_"+Jn,a),Jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Cg(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Wi(t,n){for(;t!==null;)t.tag===5?Cv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Cu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Cu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ua(n.default,n.share),n!=="none"&&(As(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function _h(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=la(r,a),f=ua(r.default,a.paired?r.share:r.enter);f!=="none"?As(t,u,f,null,!1)?(Cu(t),a.paired||n||Os(t,r.onEnter)):Wi(t.child,!1):Cu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t,n),t=t.sibling;else Cu(t)}function xh(t){if(oi!==null&&oi.size!==0){var n=oi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ua(a.default,a.share);if(f!=="none"&&(As(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Os(t,a.onShare)):Wi(t.child,!1)),n.delete(r),n.size===0)break}}}xh(t)}t=t.sibling}}}function Sh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),r=oi!==null?oi.get(a):void 0,u=ua(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(As(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,oi.delete(a),Os(t,n.onShare)):Os(t,n.onExit):Wi(t.child,!1)),oi!==null&&xh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sh(t),t=t.sibling;else oi!==null&&xh(t)}function wg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ua(n.default,n.update),t.flags&=-5,n!=="none"&&As(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&wg(t);t=t.sibling}}function yh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}yh(t)}t=t.sibling}}function wu(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),yh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wu(t),t=t.sibling;else yh(t)}function Dg(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Dg(t),t=t.sibling}function Mh(t,n,a,r,u,f,_){for(var T=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&Jn<f.length){var Y=f[Jn],et=td(O);(Y.view||et.view)&&(T=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=Y.rect;var X=et.rect;ft=ft.y!==X.y||ft.x!==X.x||ft.height!==X.height||ft.width!==X.width}ft&&(t.flags|=4),et.abs?et=!Y.abs:(Y=Y.rect,et=et.rect,et=Y.height!==et.height||Y.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Rv(O,Jn===0?a:a+"_"+Jn,u),T&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(O,Jn===0?r:r+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Mh(t,n.child,a,r,u,f,_)&&(T=!0));n=n.sibling}return T}function Ug(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=la(a,r),f=ua(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Jn=0,u=Mh(r,T,u,u,f,_,!1),(t.flags&4)!==0&&u&&Os(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ug(t);t=t.sibling}}var En=!1,Oe=!1,Zi=!1,Eh=!1,Ng=typeof WeakSet=="function"?WeakSet:Set,Tn=null,ji=!1,Qo=!1,Du=!1,Th=!1;function My(t,n,a){if(t=t.containerInfo,jh=ks,t=zm(t),cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,O=-1,Y=-1,et=0,ft=0,X=t,$=null;e:for(;;){for(var wt;X!==r||f!==0&&X.nodeType!==3||(O=T+f),X!==_||u!==0&&X.nodeType!==3||(Y=T+u),X.nodeType===3&&(T+=X.nodeValue.length),(wt=X.firstChild)!==null;)$=X,X=wt;for(;;){if(X===t)break e;if($===r&&++et===f&&(O=T),$===_&&++ft===u&&(Y=T),(wt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=wt}r=O===-1||Y===-1?null:{start:O,end:Y}}else r=null}r=r||{start:0,end:0}}else r=null;for(Kh={focusedElem:t,selectionRange:r},ks=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Sh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Ag(t),Uu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Sh(r),Uu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Ag(t),Uu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Tn=r):(a&&wg(t),Uu(a))}}oi=null}function Uu(t){for(;Tn!==null;){var n=Tn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Br(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){ze(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)id(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":id(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=la(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ua(u.default,u.update),u!=="none"&&As(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Tn=r;break}Tn=n.return}}function Lg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),r&4&&jo(5,a);break;case 1:if(Ki(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Br(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}r&64&&yg(a),r&512&&qi(a,a.return);break;case 3:if(Ki(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{c0(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&r&4&&bg(a);case 26:case 5:Ki(t,a),n===null&&r&4&&ph(a),r&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),r&4&&Ig(t,a);break;case 13:Ki(t,a),r&4&&Bg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Oy.bind(null,a),mM(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var f=n!==null&&n.memoizedState!==null||Oe;n=En,u=Oe,En=r,(Oe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ui(t,a,r)):Ki(t,a),En=n,Oe=u}break;case 30:Ki(t,a),r&512&&qi(a,a.return);break;case 7:r&512&&qi(a,a.return);default:Ki(t,a)}}function bh(t,n){for(t=t.child;t!==null;)Og(t,n),t=t.sibling}function Og(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(O){ze(t,t.return,O)}Ah(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(O){ze(t,t.return,O)}break;case 18:try{var T=t.stateNode;n?Av(T,!0):Av(t.stateNode,!1)}catch(O){ze(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&bh(t,n);break;default:bh(t,n)}}function Ah(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Og(a,r);break t;case 22:a.memoizedState===null&&Ah(a,r);break t;default:Ah(a,r)}}t=t.sibling}}function Pg(t){var n=t.alternate;n!==null&&(t.alternate=null,Pg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,$n=!1;function wi(t,n,a){for(a=a.child;a!==null;)zg(t,n,a),a=a.sibling}function zg(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Oe||Nn(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Nn(a,n),Ko(a);var r=$e,u=$n;ar(a.type)&&($e=a.stateNode,$n=!1),wi(t,n,a),Hv(a.stateNode,a.type,a.memoizedProps),$e=r,$n=u;break;case 5:Oe||Nn(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),r=$e,u=$n,$e=null,wi(t,n,a),$e=r,$n=u,$e!==null)if($n)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ue=!0}catch(f){ze(a,n,f)}else try{$e.removeChild(a.stateNode),Ue=!0}catch(f){ze(a,n,f)}break;case 18:$e!==null&&($n?(t=$e,bv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),qs(t)):bv($e,a.stateNode));break;case 4:r=$e,u=$n,$e=a.stateNode.containerInfo,$n=!0,wi(t,n,a),$e=r,$n=u;break;case 0:case 11:case 14:case 15:Qa(2,a,n),Oe||Qa(4,a,n),wi(t,n,a);break;case 1:Oe||(Nn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Mg(a,n,r)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:Oe=(r=Oe)||a.memoizedState!==null,wi(t,n,a),Oe=r;break;case 30:Nn(a,n),wi(t,n,a);break;case 7:Oe||Nn(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function Ig(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qs(t)}catch(a){ze(n,n.return,a)}}}function Bg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qs(t)}catch(a){ze(n,n.return,a)}}function Ey(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ng),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ng),n;default:throw Error(s(435,t.tag))}}function Nu(t,n){var a=Ey(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Py.bind(null,t,r);r.then(u,u)}})}function kn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,T=n,O=T;t:for(;O!==null;){switch(O.tag){case 27:if(ar(O.type)){$e=O.stateNode,$n=!1;break t}break;case 5:$e=O.stateNode,$n=!1;break t;case 3:case 4:$e=O.stateNode.containerInfo,$n=!0;break t}O=O.return}if($e===null)throw Error(s(160));zg(_,T,f),$e=null,$n=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Fg(n,t,a),n=n.sibling}var Di=null;function Fg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}kn(n,t,a),qn(t),u&4&&(Qa(3,t,t.return),jo(3,t),Qa(5,t,t.return));break;case 1:kn(n,t,a),qn(t),u&512&&(Oe||r===null||Nn(r,r.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Di,kn(n,t,a),qn(t),u&512&&(Oe||r===null||Nn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=Mv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[qe]||r[Et]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[Et]=t,Ke(r),n=r;break t;case"link":if(f=Yv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Yv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Et]=t,Ke(r),n=r}t.stateNode=n}else En||cd(f,t.type,t.stateNode);else t.stateNode=qv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?En||cd(f,t.type,t.stateNode):qv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&mh(t,t.memoizedProps,r.memoizedProps);break;case 27:kn(n,t,a),qn(t),u&512&&(Oe||r===null||Nn(r,r.return)),r!==null&&u&4&&mh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Zi,Zi=!1,kn(n,t,a),Zi=f,qn(t),u&512&&(Oe||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{ls(n,""),Ue=!0}catch(et){ze(t,t.return,et)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,mh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Eh=!0);break;case 6:if(kn(n,t,a),qn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(et){ze(t,t.return,et)}}break;case 3:if(Ue=!1,Wu=null,f=Di,Di=sl(n.containerInfo),kn(n,t,a),Di=f,qn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{qs(n.containerInfo)}catch(et){ze(t,t.return,et)}Eh&&(Eh=!1,Hg(t)),Ue=!1;break;case 4:u=Zi,Zi=En,r=sm(),f=Di,Di=sl(t.stateNode.containerInfo),kn(n,t,a),qn(t),Di=f,Ue&&Qo&&(Du=!0),Ue=r,Zi=u;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Pu=G()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=En,O=Oe,Y=Zi;En=T||f,Zi=Y||f,Oe=O||_,kn(n,t,a),Oe=O,Zi=Y,En=T,qn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||En||Oe||(n=_||Oe,a=En,r=Oe,En=f||En,Oe=n,Ja(t,2),En=a,Oe=r),!f&&Zi||bh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nu(t,a))));break;case 19:kn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 30:u&512&&(Oe||r===null||Nn(r,r.return)),u=sm(),f=Qo,_=(a&335544064)===a,T=t.memoizedProps,Qo=_&&ua(T.default,T.update)!=="none",kn(n,t,a),qn(t),_&&r!==null&&Ue&&(t.flags|=4),Qo=f,Ue=u;break;case 21:break;case 7:u&512&&(Oe||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Tg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(dh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(hh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,O=gh(t);Au(t,O,T,_);break;case 5:var Y=a.stateNode;a.flags&32&&(ls(Y,""),a.flags&=-33);var et=gh(t);Au(t,et,Y,_);break;case 3:case 4:var ft=a.stateNode.containerInfo,X=gh(t);vh(t,X,ft,_);break;default:throw Error(s(161))}}catch($){ze(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Hg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Hg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),t=t.sibling}}function Rs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Gg(n,t),n=n.sibling;else Ug(n)}function Gg(t,n){var a=t.alternate;if(a===null)_h(t,!1);else switch(t.tag){case 3:if(Th=ji=!1,Rg(),Rs(n,t),!ji&&!Du){if(t=Yi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Cv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}Yi=null;break;case 5:Rs(n,t);break;case 4:r=ji,ji=!1,Rs(n,t),ji&&(Du=!0),ji=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_h(t,!1):Rs(n,t));break;case 30:r=ji,u=Rg(),ji=!1,Rs(n,t),ji&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=la(f,_),_=la(a.memoizedProps,_);var T=ua(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Jn=0,n=Mh(t,a,n,_,T,f,!0),Jn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Os(t,t.memoizedProps.onUpdate),Yi=u):u!==null&&(u.push.apply(u,Yi),Yi=u),ji=(t.flags&32)!==0?!0:r;break;default:Rs(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Lg(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,r);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Mg(a,a.return,u),Ja(a,r);break;case 27:(r&2)!==0&&Hv(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),Ja(a,r);break;case 6:Ko(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),Ja(a,r);break;case 22:a.memoizedState===null&&Ja(a,r);break;case 30:Nn(a,a.return),Ja(a,r);break;case 7:Nn(a,a.return);default:Ja(a,r)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ui(u,f,a),jo(4,f);break;case 1:if(Ui(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(et){ze(r,r.return,et)}if(r=f,u=r.updateQueue,u!==null){var O=r.stateNode;try{var Y=u.shared.hiddenCallbacks;if(Y!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Y.length;u++)u0(Y[u],O)}catch(et){ze(r,r.return,et)}}T&&_&64&&yg(f),qi(f,f.return);break;case 27:(a&2)!==0&&bg(f);case 5:f.tag!==5&&f.tag!==27||Eg(f),Ui(u,f,a),T&&r===null&&_&4&&ph(f),qi(f,f.return);break;case 6:Eg(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||En||cd(sl(O.ownerDocument),f.type,O),Ui(u,f,a),T&&r===null&&_&4&&ph(f),qi(f,f.return);break;case 12:Ui(u,f,a);break;case 31:Ui(u,f,a),T&&_&4&&Ig(u,f);break;case 13:Ui(u,f,a),T&&_&4&&Bg(u,f);break;case 22:f.memoizedState===null&&Ui(u,f,a),qi(f,f.return);break;case 30:Ui(u,f,a),qi(f,f.return);break;case 7:qi(f,f.return);default:Ui(u,f,a)}n=n.sibling}}function Rh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&zo(a))}function Ch(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&zo(t))}function Mi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Vg(t,n,a,r),n=n.sibling;else u&&Dg(n)}function Vg(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,r),f&2048&&jo(9,n);break;case 1:Mi(t,n,a,r);break;case 3:Mi(t,n,a,r),u&&Th&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&zo(f)));break;case 12:if(f&2048){Mi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,T=_.id,O=_.onPostCommit;typeof O=="function"&&O(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Y){ze(n,n.return,Y)}}else Mi(t,n,a,r);break;case 31:Mi(t,n,a,r);break;case 13:Mi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&wu(T),_._visibility&2?Mi(t,n,a,r):Jo(t,n)):(u&&T!==null&&T.memoizedState!==null&&wu(n),_._visibility&2?Mi(t,n,a,r):(_._visibility|=2,Cs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Rh(T,n);break;case 24:Mi(t,n,a,r),f&2048&&Ch(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Wi(f.child,!0),Wi(n.child,!0))),Mi(t,n,a,r);break;default:Mi(t,n,a,r)}}function Cs(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,T=a,O=r,Y=_.flags;switch(_.tag){case 0:case 11:case 15:Cs(f,_,T,O,u),jo(8,_);break;case 23:break;case 22:var et=_.stateNode;_.memoizedState!==null?et._visibility&2?Cs(f,_,T,O,u):Jo(f,_):(et._visibility|=2,Cs(f,_,T,O,u)),u&&Y&2048&&Rh(_.alternate,_);break;case 24:Cs(f,_,T,O,u),u&&Y&2048&&Ch(_.alternate,_);break;default:Cs(f,_,T,O,u)}n=n.sibling}}function Jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Jo(a,r),u&2048&&Rh(r.alternate,r);break;case 24:Jo(a,r),u&2048&&Ch(r.alternate,r);break;default:Jo(a,r)}n=n.sibling}}var Fr=8192;function Hr(t,n,a){if(t.subtreeFlags&Fr)for(t=t.child;t!==null;)Xg(t,n,a),t=t.sibling}function Xg(t,n,a){switch(t.tag){case 26:Hr(t,n,a),t.flags&Fr&&(t.memoizedState!==null?wM(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Kv(a,t)));break;case 5:Hr(t,n,a),t.flags&Fr&&(t=t.stateNode,(n&335544128)===n&&Kv(a,t));break;case 3:case 4:var r=Di;Di=sl(t.stateNode.containerInfo),Hr(t,n,a),Di=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Fr,Fr=16777216,Hr(t,n,a),Fr=r):Hr(t,n,a));break;case 30:if((t.flags&Fr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,oi===null&&(oi=new Map),oi.set(r,u)}Hr(t,n,a);break;default:Hr(t,n,a)}}function kg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function $o(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Yg(r,t)}kg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qg(t),t=t.sibling}function qg(t){switch(t.tag){case 0:case 11:case 15:$o(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:$o(t);break;case 12:$o(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Lu(t)):$o(t);break;default:$o(t)}}function Lu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Yg(r,t)}kg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Lu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Lu(n));break;default:Lu(n)}t=t.sibling}}function Yg(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:zo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Tn=r;else t:for(a=t;Tn!==null;){r=Tn;var u=r.sibling,f=r.return;if(Pg(r),r===a){Tn=null;break t}if(u!==null){u.return=f,Tn=u;break t}Tn=f}}}var Ty={getCacheForType:function(t){var n=wn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(un).controller.signal}},by=typeof WeakMap=="function"?WeakMap:Map,Le=0,ke=null,_e=null,Me=0,Pe=0,li=null,$a=!1,ws=!1,wh=!1,_a=0,nn=0,tr=0,Gr=0,Ou=0,ui=0,Ds=0,tl=null,ti=null,Dh=!1,Pu=0,Wg=0,zu=1/0,Iu=null,er=null,tn=0,Ni=null,Vr=null,Qi=0,Uh=0,Nh=null,Zg=null,Us=null,Ns=null,Ls=null,el=0,Bu=null;function ci(){return(Le&2)!==0&&Me!==0?Me&-Me:At.T!==null?Vh():K()}function jg(){if(ui===0)if((Me&536870912)===0||de){var t=Mr;Mr<<=1,(Mr&3932160)===0&&(Mr=262144),ui=t}else ui=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ui}function Os(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=wv(la(t.memoizedProps,a))),Ns===null&&(Ns=[]),Ns.push(n.bind(null,r))}}function ei(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Ps(t,0),nr(t,Me,ui,!1)),Er(t,a),((Le&2)===0||t!==ke)&&(t===ke&&((Le&2)===0&&(Gr|=a),nn===4&&nr(t,Me,ui,!1)),Ji(t))}function Kg(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),u=r?Cy(t,n):Oh(t,n,!0),f=r;do{if(u===0){ws&&!r&&nr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Ay(a)){u=Oh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;u=tl;var O=T.current.memoizedState.isDehydrated;if(O&&(Ps(T,_).flags|=256),_=Oh(T,_,!1),_!==2&&_!==6){if(wh&&!O){T.errorRecoveryDisabledLanes|=f,Gr|=f,u=4;break t}f=ti,ti=u,f!==null&&(ti===null?ti=f:ti.push.apply(ti,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ps(t,0),nr(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:nr(r,n,ui,!$a);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Pu+300-G(),10<u)){if(nr(r,n,ui,!$a),aa(r,0,!0)!==0)break t;Qi=n,r.timeoutHandle=$h(Qg.bind(null,r,a,ti,Iu,Dh,n,ui,Gr,Ds,$a,f,"Throttled",-0,0),u);break t}Qg(r,a,ti,Iu,Dh,n,ui,Gr,Ds,$a,f,null,-0,0)}}break}while(!0);Ji(t)}function Qg(t,n,a,r,u,f,_,T,O,Y,et,ft,X,$){t.timeoutHandle=-1;var wt=n.subtreeFlags,kt=(f&335544064)===f;if(ft=null,(kt||wt&8192||(wt&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},oi=null,Xg(n,f,ft),kt&&(wt=ft,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=ul.bind(wt),kt.finished.then(wt,wt))),wt=(f&62914560)===f?Pu-G():(f&4194048)===f?Wg-G():0,wt=DM(ft,wt),wt!==null)){Qi=f,t.cancelPendingCommit=wt(rv.bind(null,t,n,f,a,r,u,_,T,O,Y,et,ft,null,X,$)),nr(t,f,_,!Y);return}rv(t,n,f,a,r,u,_,T,O,Y,et,ft)}function Ay(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ri(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function nr(t,n,a,r){n=Eo(t,n),n&=~Ou,n&=~Gr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-zn(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&zl(t,a,n)}function Fu(){return(Le&6)===0?(nl(0),!1):!0}function Lh(){if(_e!==null){if(Pe===0)var t=_e.return;else t=_e,ha=wr=null,Gf(t),ys=null,Fo=0,t=_e;for(;t!==null;)Sg(t.alternate,t),t=t.return;_e=null}}function Ps(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Ky(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,Lh(),ke=t,_e=a=ca(t.current,null),Me=n,Pe=0,li=null,$a=!1,ws=za(t,n),wh=!1,Ds=ui=Ou=Gr=tr=nn=0,ti=tl=null,Dh=!1,_a=Eo(t,n),Wl(),a}function Jg(t,n){ue=null,At.H=_u,n===Ss||n===au?(n=r0(),Pe=3):n===Cf?(n=r0(),Pe=4):Pe=n===nh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,_e===null&&(nn=1,xu(t,_i(n,t.current)))}function $g(){var t=Dn.current;return t===null?!0:(Me&4194048)===Me?Bn===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Bn:!1}function tv(){var t=At.H;return At.H=_u,t===null?_u:t}function ev(){var t=At.A;return At.A=Ty,t}function Hu(){nn=4,$a||(Me&4194048)!==Me&&Dn.current!==null||(ws=!0),(tr&134217727)===0&&(Gr&134217727)===0||ke===null||nr(ke,Me,ui,!1)}function Oh(t,n,a){var r=Le;Le|=2;var u=tv(),f=ev();(ke!==t||Me!==n)&&(Iu=null,Ps(t,n)),n=!1;var _=nn;t:do try{if(Pe!==0&&_e!==null){var T=_e,O=li;switch(Pe){case 8:Lh(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var Y=Pe;if(Pe=0,li=null,zs(t,T,O,Y),a&&ws){_=0;break t}break;default:Y=Pe,Pe=0,li=null,zs(t,T,O,Y)}}Ry(),_=nn;break}catch(et){Jg(t,et)}while(!0);return n&&t.shellSuspendCounter++,ha=wr=null,Le=r,At.H=u,At.A=f,_e===null&&(ke=null,Me=0,Wl()),_}function Ry(){for(;_e!==null;)nv(_e)}function Cy(t,n){var a=Le;Le|=2;var r=tv(),u=ev();ke!==t||Me!==n?(Iu=null,zu=G()+500,Ps(t,n)):ws=za(t,n);t:do try{if(Pe!==0&&_e!==null){n=_e;var f=li;e:switch(Pe){case 1:Pe=0,li=null,zs(t,n,f,1);break;case 2:case 9:if(i0(f)){Pe=0,li=null,iv(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Ji(t)},f.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:i0(f)?(Pe=0,li=null,iv(n)):(Pe=0,li=null,zs(t,n,f,7));break;case 5:var _=null;switch(_e.tag){case 26:_=_e.memoizedState;case 5:case 27:var T=_e;if(_?Zv(_):T.stateNode.complete){Pe=0,li=null;var O=T.sibling;if(O!==null)_e=O;else{var Y=T.return;Y!==null?(_e=Y,Gu(Y)):_e=null}break e}}Pe=0,li=null,zs(t,n,f,5);break;case 6:Pe=0,li=null,zs(t,n,f,6);break;case 8:Lh(),nn=6;break t;default:throw Error(s(462))}}wy();break}catch(et){Jg(t,et)}while(!0);return ha=wr=null,At.H=r,At.A=u,Le=a,_e!==null?0:(ke=null,Me=0,Wl(),nn)}function wy(){for(;_e!==null&&!le();)nv(_e)}function nv(t){var n=_g(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Gu(t):_e=n}function iv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=fg(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=fg(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:Gf(n);var r=n;r===Mn&&(de?($l(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):($l(r),de=!0));default:Sg(a,n),n=_e=Ym(n,_a),n=_g(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Gu(t):_e=n}function zs(t,n,a,r){ha=wr=null,Gf(n),ys=null,Fo=0;var u=n.return;try{if(gy(t,u,n,a,Me)){nn=1,xu(t,_i(a,t.current)),_e=null;return}}catch(f){if(u!==null)throw _e=u,f;nn=1,xu(t,_i(a,t.current)),_e=null;return}n.flags&32768?(de||r===1?t=!0:ws||(Me&536870912)!==0?t=!1:($a=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),av(n,t)):Gu(n)}function Gu(t){var n=t;do{if((n.flags&32768)!==0){av(n,$a);return}t=n.return;var a=Sy(n.alternate,n,_a);if(a!==null){_e=a;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);nn===0&&(nn=5)}function av(t,n){do{var a=yy(t.alternate,t);if(a!==null){a.flags&=32767,_e=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=a}while(t!==null);nn=6,_e=null}function rv(t,n,a,r,u,f,_,T,O,Y,et,ft){t.cancelPendingCommit=null;do Vu();while(tn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(_e=ke=null,Me=0),Vr=n,Ni=t,Qi=a,Nh=u,Zg=r,Dy(t,n,a,_,T,O,ft)}}function Dy(t,n,a,r,u,f,_){var T=n.lanes|n.childLanes;if(Uh=T,T|=mf,qc(t,a,T,r,u,f),Ns=null,(a&335544064)===a?(Ls=ay(t),r=10262):(Ls=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,zy(Ot,function(){return Bh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ru=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,u=Bt.p,Bt.p=2,f=Le,Le|=4;try{My(t,n,a)}finally{Le=f,Bt.p=u,At.T=r}}tn=1,Ru?Us=nM(_,t.containerInfo,Ls,Ph,zh,Ny,Ih,Bh,Uy):(Ph(),zh(),Ih())}function Uy(t){if(tn!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function Ny(){tn===3&&(tn=0,Gg(Vr,Ni),tn=4)}function Ph(){if(tn===1){tn=0;var t=Ni,n=Vr,a=Qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var u=Bt.p;Bt.p=2;var f=Le;Le|=4;try{Qo=Du=!1,Fg(n,t,a),a=Kh;var _=zm(t.containerInfo),T=a.focusedElem,O=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&Pm(T.ownerDocument.documentElement,T)){if(O!==null&&cf(T)){var Y=O.start,et=O.end;if(et===void 0&&(et=Y),"selectionStart"in T)T.selectionStart=Y,T.selectionEnd=Math.min(et,T.value.length);else{var ft=T.ownerDocument||document,X=ft&&ft.defaultView||window;if(X.getSelection){var $=X.getSelection(),wt=T.textContent.length,kt=Math.min(O.start,wt),ce=O.end===void 0?kt:Math.min(O.end,wt);!$.extend&&kt>ce&&(_=ce,ce=kt,kt=_);var k=Om(T,kt),B=Om(T,ce);if(k&&B&&($.rangeCount!==1||$.anchorNode!==k.node||$.anchorOffset!==k.offset||$.focusNode!==B.node||$.focusOffset!==B.offset)){var J=ft.createRange();J.setStart(k.node,k.offset),$.removeAllRanges(),kt>ce?($.addRange(J),$.extend(B.node,B.offset)):(J.setEnd(B.node,B.offset),$.addRange(J))}}}}for(ft=[],$=T;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ft.length;T++){var ct=ft[T];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}ks=!!jh,Kh=jh=null}finally{Le=f,Bt.p=u,At.T=r}}t.current=n,tn=2}}function zh(){if(tn===2){tn=0;var t=Ni,n=Vr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var r=Bt.p;Bt.p=2;var u=Le;Le|=4;try{Lg(t,n.alternate,n)}finally{Le=u,Bt.p=r,At.T=a}}tn=3}}function Ih(){if(tn===4||tn===3){tn=0;var t=Us;Us=null,Be();var n=Ni,a=Vr,r=Qi,u=Zg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?tn=5:(tn=0,Vr=Ni=null,sv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(er=null),rt(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=Bt.p,Bt.p=2,At.T=null;try{for(var _=n.onRecoverableError,T=0;T<u.length;T++){var O=u[T];_(O.value,{componentStack:O.stack})}}finally{At.T=a,Bt.p=f}}if(u=Ns,_=Ls,Ls=null,u!==null&&(Ns=null,_===null&&(_=[]),t!==null))for(O=0;O<u.length;O++)a=(0,u[O])(_),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Vu(),Ji(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Bu?el++:(el=0,Bu=n):(el=0,Bu=null),nl(0)}}function sv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,zo(n)))}function Vu(){return Us!==null&&(Us.skipTransition(),Us=null),Ph(),zh(),Ih(),Bh()}function Bh(){if(tn!==5)return!1;var t=Ni,n=Uh;Uh=0;var a=rt(Qi),r=At.T,u=Bt.p;try{Bt.p=32>a?32:a,At.T=null,a=Nh,Nh=null;var f=Ni,_=Qi;if(tn=0,Vr=Ni=null,Qi=0,(Le&6)!==0)throw Error(s(331));var T=Le;if(Le|=4,qg(f.current),Vg(f,f.current,_,a),Le=T,nl(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{Bt.p=u,At.T=r,sv(t,n)}}function ov(t,n,a){n=_i(a,n),n=eh(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Er(t,2),Ji(t))}function ze(t,n,a){if(t.tag===3)ov(t,t,a);else for(;n!==null;){if(n.tag===3){ov(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(er===null||!er.has(r))){t=_i(a,t),a=ig(2),r=Wa(n,a,2),r!==null&&(ag(a,r,n,t),Er(r,2),Ji(r));break}}n=n.return}}function Fh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new by;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(wh=!0,u.add(a),t=Ly.bind(null,t,n,a),n.then(t,t))}function Ly(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Me&a)===a&&((nn===4||nn===3&&(Me&62914560)===Me&&300>G()-Pu)&&(Le&2)===0?Ps(t,0):Ou|=a,Ds===Me&&(Ds=0)),Ji(t)}function lv(t,n){n===0&&(n=Pl()),t=Ar(t,n),t!==null&&(Er(t,n),Ji(t))}function Oy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),lv(t,a)}function Py(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),lv(t,a)}function zy(t,n){return Ht(t,n)}var Is=null,Bs=null,Hh=!1,Xu=!1,Gh=!1,ir=0;function Ji(t){t!==Bs&&t.next===null&&(Bs===null?Is=Bs=t:Bs=Bs.next=t),Xu=!0,Hh||(Hh=!0,By())}function nl(t,n){if(!Gh&&Xu){Gh=!0;do for(var a=!1,r=Is;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-zn(42|t)+1)-1,f&=u&~(_&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,hv(r,f))}else f=Me,f=aa(r,r===ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||za(r,f)||(a=!0,hv(r,f));r=r.next}while(a);Gh=!1}}function Iy(){uv()}function uv(){Xu=Hh=!1;var t=0;ir!==0&&jy()&&(t=ir);for(var n=G(),a=null,r=Is;r!==null;){var u=r.next,f=cv(r,n);f===0?(r.next=null,a===null?Is=u:a.next=u,u===null&&(Bs=a)):(a=r,(t!==0||(f&3)!==0)&&(Xu=!0)),r=u}tn!==0&&tn!==5||nl(t),ir!==0&&(ir=0)}function cv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-zn(f),T=1<<_,O=u[_];O===-1?((T&a)===0||(T&r)!==0)&&(u[_]=kc(T,n)):O<=n&&(t.expiredLanes|=T),f&=~T}if(n=ke,a=Me,a=aa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&pe(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&pe(r),rt(a)){case 2:case 8:a=vt;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return r=fv.bind(null,t),a=Ht(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&pe(r),t.callbackPriority=2,t.callbackNode=null,2}function fv(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Vu()&&t.callbackNode!==a)return null;var r=Me;return r=aa(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Kg(t,r,n),cv(t,G()),t.callbackNode!=null&&t.callbackNode===a?fv.bind(null,t):null)}function hv(t,n){if(Vu())return null;Kg(t,n,!0)}function By(){Qy(function(){(Le&6)!==0?Ht(ot,Iy):uv()})}function Vh(){if(ir===0){var t=Nr;t===0&&(t=yr,yr<<=1,(yr&261888)===0&&(yr=256)),ir=t}return ir}function dv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fl(t)}function Fy(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=dv((u[Ut]||null).action),_=r.submitter;_&&(n=(n=_[Ut]||null)?dv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var T=new Xl("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ir!==0){var O=new FormData(u,_);Kf(a,{pending:!0,data:O,method:u.method,action:f},null,O)}}else typeof f=="function"&&(T.preventDefault(),O=new FormData(u,_),Kf(a,{pending:!0,data:O,method:u.method,action:f},f,O))},currentTarget:u}]})}}for(var Xh=0;Xh<pf.length;Xh++){var kh=pf[Xh],Hy=kh.toLowerCase(),Gy=kh[0].toUpperCase()+kh.slice(1);Ci(Hy,"on"+Gy)}Ci(Fm,"onAnimationEnd"),Ci(Hm,"onAnimationIteration"),Ci(Gm,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(KS,"onTransitionRun"),Ci(QS,"onTransitionStart"),Ci(JS,"onTransitionCancel"),Ci(Vm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function pv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],O=T.instance,Y=T.currentTarget;if(T=T.listener,O!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Y;try{f(u)}catch(et){Yl(et)}u.currentTarget=null,f=O}else for(_=0;_<r.length;_++){if(T=r[_],O=T.instance,Y=T.currentTarget,T=T.listener,O!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Y;try{f(u)}catch(et){Yl(et)}u.currentTarget=null,f=O}}}}function xe(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var r=t+"__bubble";a.has(r)||(mv(n,t,2,!1),a.add(r))}function qh(t,n,a){var r=0;n&&(r|=4),mv(a,t,r,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Yh(t){if(!t[ku]){t[ku]=!0,Ia.forEach(function(a){a!=="selectionchange"&&(Vy.has(a)||qh(a,!1,t),qh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,qh("selectionchange",!1,n))}}function mv(t,n,a,r){switch(a_(n)){case 2:var u=OM;break;case 8:u=PM;break;default:u=hd}a=u.bind(null,n,a,t),u=void 0,!$c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Wh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===u)break;if(_===4)for(_=r.return;_!==null;){var O=_.tag;if((O===3||O===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;T!==null;){if(_=Wt(T),_===null)return;if(O=_.tag,O===5||O===6||O===26||O===27){r=f=_;continue t}T=T.parentNode}}r=r.return}mm(function(){var Y=f,et=Qc(a),ft=[];t:{var X=Xm.get(t);if(X!==void 0){var $=Xl,wt=t;switch(t){case"keypress":if(Gl(a)===0)break t;case"keydown":case"keyup":$=AS;break;case"focusin":wt="focus",$=af;break;case"focusout":wt="blur",$=af;break;case"beforeblur":case"afterblur":$=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=_m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=pS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=US;break;case Fm:case Hm:case Gm:$=vS;break;case Vm:$=LS;break;case"scroll":case"scrollend":$=hS;break;case"wheel":$=PS;break;case"copy":case"cut":case"paste":$=xS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Sm;break;case"submit":$=wS;break;case"toggle":case"beforetoggle":$=IS}var kt=(n&4)!==0,ce=!kt&&(t==="scroll"||t==="scrollend"),k=kt?X!==null?X+"Capture":null:X;kt=[];for(var B=Y,J;B!==null;){var ct=B;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||k===null||(ct=bo(B,k),ct!=null&&kt.push(al(B,ct,J))),ce)break;B=B.return}0<kt.length&&(X=new $(X,wt,null,a,et),ft.push({event:X,listeners:kt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&a!==Kc&&(wt=a.relatedTarget||a.fromElement)&&(Wt(wt)||wt[Jt]))break t;(X||$)&&(wt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=a.relatedTarget||a.toElement,X=Y,$=$?Wt($):null,$!==null&&(ce=c($),kt=$.tag,$!==ce||kt!==5&&kt!==27&&kt!==6)&&($=null)):(X=null,$=Y),X!==$&&(kt=_m,ct="onMouseLeave",k="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(kt=Sm,ct="onPointerLeave",k="onPointerEnter",B="pointer"),ce=X==null?wt:ye(X),J=$==null?wt:ye($),wt=new kt(ct,B+"leave",X,a,et),wt.target=ce,wt.relatedTarget=J,ct=null,Wt(et)===Y&&(kt=new kt(k,B+"enter",$,a,et),kt.target=J,kt.relatedTarget=ce,ct=kt),ce=ct,kt=X&&$?V(X,$,Xy):null,X!==null&&gv(ft,wt,X,kt,!1),$!==null&&ce!==null&&gv(ft,ce,$,kt,!0)))}t:{if(X=Y?ye(Y):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=Cm;else if(Am(X))if(wm)Ft=WS;else{Ft=qS;var Ee=kS}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Y&&jc(Y.elementType)&&(Ft=Cm):Ft=YS;if(Ft&&(Ft=Ft(t,Y))){Rm(ft,Ft,a,et);break t}Ee&&Ee(t,X,Y)}switch(Ee=Y?ye(Y):window,t){case"focusin":(Am(Ee)||Ee.contentEditable==="true")&&(hs=Ee,ff=Y,Lo=null);break;case"focusout":Lo=ff=hs=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Im(ft,a,et);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":Im(ft,a,et)}var Zt;if(sf)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else fs?Tm(t,a)&&(te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(te="onCompositionStart");te&&(ym&&a.locale!=="ko"&&(fs||te!=="onCompositionStart"?te==="onCompositionEnd"&&fs&&(Zt=gm()):(Ba=et,tf="value"in Ba?Ba.value:Ba.textContent,fs=!0)),Ee=qu(Y,te),0<Ee.length&&(te=new xm(te,t,null,a,et),ft.push({event:te,listeners:Ee}),Zt?te.data=Zt:(Zt=bm(a),Zt!==null&&(te.data=Zt)))),(Zt=FS?HS(t,a):GS(t,a))&&(te=qu(Y,"onBeforeInput"),0<te.length&&(Ee=new xm("onBeforeInput","beforeinput",null,a,et),ft.push({event:Ee,listeners:te}),Ee.data=Zt)),Fy(ft,t,Y,a,et)}pv(ft,n)})}function al(t,n,a){return{instance:t,listener:n,currentTarget:a}}function qu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=bo(t,a),u!=null&&r.unshift(al(t,u,f)),u=bo(t,n),u!=null&&r.push(al(t,u,f))),t.tag===3)return r;t=t.return}return[]}function Xy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function gv(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var T=a,O=T.alternate,Y=T.stateNode;if(T=T.tag,O!==null&&O===r)break;T!==5&&T!==26&&T!==27||Y===null||(O=Y,u?(Y=bo(a,f),Y!=null&&_.unshift(al(a,Y,O))):u||(Y=bo(a,f),Y!=null&&_.push(al(a,Y,O)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var ky=/\r\n?/g,qy=/\u0000|\uFFFD/g;function vv(t){return(typeof t=="string"?t:""+t).replace(ky,`
`).replace(qy,"")}function _v(t,n){return n=vv(n),vv(t)===n}function Ie(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ls(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ls(t,""+r);else return;break;case"className":Bl(t,"class",r);break;case"tabIndex":Bl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(t,a,r);break;case"style":dm(t,r,f);return;case"data":if(n!=="object"){Bl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",u.name,u,null),Ie(t,n,"formEncType",u.formEncType,u,null),Ie(t,n,"formMethod",u.formMethod,u,null),Ie(t,n,"formTarget",u.formTarget,u,null)):(Ie(t,n,"encType",u.encType,u,null),Ie(t,n,"method",u.method,u,null),Ie(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Vi);return;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Fl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Il(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Il(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,Il(t,a,r);else return}Ue=!0}function Zh(t,n,a,r,u,f){switch(a){case"style":dm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ls(t,r);else if(typeof r=="number"||typeof r=="bigint")ls(t,""+r);else return;break;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Il(t,a,r)}return}Ue=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,f,_,a,null)}}u&&Ie(t,n,"srcSet",a.srcSet,a,null),r&&Ie(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var T=f=_=u=null,O=null,Y=null;for(r in a)if(a.hasOwnProperty(r)){var et=a[r];if(et!=null)switch(r){case"name":u=et;break;case"type":_=et;break;case"checked":O=et;break;case"defaultChecked":Y=et;break;case"value":f=et;break;case"defaultValue":T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:Ie(t,n,r,et,a,null)}}um(t,f,T,O,Y,_,u,!1);return;case"select":xe("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Ie(t,n,u,T,a,null)}n=f,a=_,t.multiple=!!r,n!=null?os(t,!!r,n,!1):a!=null&&os(t,!!r,a,!0);return;case"textarea":xe("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ie(t,n,_,T,a,null)}fm(t,r,u,f);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(r=a[O],r!=null))switch(O){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,O,r,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(r=0;r<il.length;r++)xe(il[r],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in a)if(a.hasOwnProperty(Y)&&(r=a[Y],r!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,Y,r,a,null)}return;default:if(jc(n)){for(et in a)a.hasOwnProperty(et)&&(r=a[et],r!==void 0&&Zh(t,n,et,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ie(t,n,T,r,a,null))}var Yy={};function Wy(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,T=null,O=null,Y=null,et=null;for($ in a){var ft=a[$];if(a.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":O=ft;default:r.hasOwnProperty($)||Ie(t,n,$,null,r,ft)}}for(var X in r){var $=r[X];if(ft=a[X],r.hasOwnProperty(X)&&($!=null||ft!=null))switch(X){case"type":$!==ft&&(Ue=!0),f=$;break;case"name":$!==ft&&(Ue=!0),u=$;break;case"checked":$!==ft&&(Ue=!0),Y=$;break;case"defaultChecked":$!==ft&&(Ue=!0),et=$;break;case"value":$!==ft&&(Ue=!0),_=$;break;case"defaultValue":$!==ft&&(Ue=!0),T=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:$!==ft&&Ie(t,n,X,$,r,ft)}}Wc(t,_,T,O,Y,et,f,u);return;case"select":$=_=T=X=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":$=O;default:r.hasOwnProperty(f)||Ie(t,n,f,null,r,O)}for(u in r)if(f=r[u],O=a[u],r.hasOwnProperty(u)&&(f!=null||O!=null))switch(u){case"value":f!==O&&(Ue=!0),X=f;break;case"defaultValue":f!==O&&(Ue=!0),T=f;break;case"multiple":f!==O&&(Ue=!0),_=f;default:f!==O&&Ie(t,n,u,f,r,O)}n=T,a=_,r=$,X!=null?os(t,!!a,X,!1):!!r!=!!a&&(n!=null?os(t,!!a,n,!0):os(t,!!a,a?[]:"",!1));return;case"textarea":$=X=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ie(t,n,T,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Ue=!0),X=u;break;case"defaultValue":u!==f&&(Ue=!0),$=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ie(t,n,_,u,r,f)}cm(t,X,$);return;case"option":for(var wt in a)if(X=a[wt],a.hasOwnProperty(wt)&&X!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Ie(t,n,wt,null,r,X)}for(O in r)if(X=r[O],$=a[O],r.hasOwnProperty(O)&&X!==$&&(X!=null||$!=null))switch(O){case"selected":X!==$&&(Ue=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Ie(t,n,O,X,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)X=a[kt],a.hasOwnProperty(kt)&&X!=null&&!r.hasOwnProperty(kt)&&Ie(t,n,kt,null,r,X);for(Y in r)if(X=r[Y],$=a[Y],r.hasOwnProperty(Y)&&X!==$&&(X!=null||$!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,n));break;default:Ie(t,n,Y,X,r,$)}return;default:if(jc(n)){for(var ce in a)X=a[ce],a.hasOwnProperty(ce)&&X!==void 0&&!r.hasOwnProperty(ce)&&Zh(t,n,ce,void 0,r,X);for(et in r)X=r[et],$=a[et],!r.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||Zh(t,n,et,X,r,$);return}}for(var k in a)X=a[k],a.hasOwnProperty(k)&&X!=null&&!r.hasOwnProperty(k)&&Ie(t,n,k,null,r,X);for(ft in r)X=r[ft],$=a[ft],!r.hasOwnProperty(ft)||X===$||X==null&&$==null||Ie(t,n,ft,X,r,$)}function xv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,T=u.duration;if(f&&T&&xv(_)){for(_=0,T=u.responseEnd,r+=1;r<a.length;r++){var O=a[r],Y=O.startTime;if(Y>T)break;var et=O.transferSize,ft=O.initiatorType;et&&xv(ft)&&(O=O.responseEnd,_+=et*(O<T?1:(T-Y)/(O-Y)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,Kh=null;function rl(t){return t.nodeType===9?t:t.ownerDocument}function Sv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Mv(t,n,a,r){return a=rl(a).createElement(t),a[Et]=r,a[Ut]=n,Ln(a,t,n),Ke(a),a}function Qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jh=null;function jy(){var t=window.event;return t&&t.type==="popstate"?t===Jh?!1:(Jh=t,!0):(Jh=null,!1)}var $h=typeof setTimeout=="function"?setTimeout:void 0,Ky=typeof clearTimeout=="function"?clearTimeout:void 0,Ev=typeof Promise=="function"?Promise:void 0,Tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:$h,Qy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ev<"u"?function(t){return Ev.resolve(null).then(t).catch(Jy)}:$h;function Jy(t){setTimeout(function(){throw t})}function ar(t){return t==="head"}function bv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),qs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")od(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,od(a);for(var f=a.firstChild;f;){var _=f.nextSibling,T=f.nodeName;f[qe]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&od(t.ownerDocument.body);a=u}while(a);qs(n)}function Av(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Rv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Cv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function $y(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function td(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return $y(n,a,t)}function tM(t){return t.documentElement.clientHeight}function eM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function nM(t,n,a,r,u,f,_,T,O){var Y=n.nodeType===9?n:n.ownerDocument;try{var et=Y.startViewTransition({update:function(){var X=Y.defaultView,$=X.navigation&&X.navigation.transition,wt=Y.fonts.status;r();var kt=[];if(wt==="loaded"&&(tM(Y),Y.fonts.status==="loading"&&kt.push(Y.fonts.ready)),wt=kt.length,t!==null)for(var ce=t.suspenseyImages,k=0,B=0;B<ce.length;B++){var J=ce[B];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<X.innerHeight&&ct.left<X.innerWidth){if(k+=jv(J),k>Zu){kt.length=wt;break}J=new Promise(eM.bind(J)),kt.push(J)}}}if(0<kt.length)return X=Promise.race([Promise.all(kt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(u,u),($?Promise.allSettled([$.finished,X]):X).then(f,f);if(u(),$)return $.finished.then(f,f);f()},types:a});Y.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var X=Y.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var wt=X[$],kt=wt.effect,ce=kt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){ft.push(wt),wt=kt.getKeyframes();for(var k=ce=void 0,B=!0,J=0;J<wt.length;J++){var ct=wt[J],Ft=ct.width;if(ce===void 0)ce=Ft;else if(ce!==Ft){B=!1;break}if(Ft=ct.height,k===void 0)k=Ft;else if(k!==Ft){B=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}B&&ce!==void 0&&k!==void 0&&(kt.setKeyframes(wt),B=getComputedStyle(kt.target,kt.pseudoElement),B.width!==ce||B.height!==k)&&(B=wt[0],B.width=ce,B.height=k,B=wt[wt.length-1],B.width=ce,B.height=k,kt.setKeyframes(wt))}}_()},function(X){Y.__reactViewTransition===et&&(Y.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&O(X)}finally{r(),u(),_()}}),et.finished.finally(function(){for(var X=0;X<ft.length;X++)ft[X].cancel();Y.__reactViewTransition===et&&(Y.__reactViewTransition=null),T()}),et}catch{return r(),u(),_(),null}}function Xr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Xr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function wv(t){return{name:t,group:new Xr("group",t),imagePair:new Xr("image-pair",t),old:new Xr("old",t),new:new Xr("new",t)}}function fi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Uv(f,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(O){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Fs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),g(this._fragmentFiber.child,!1,iM,t,T,r)}this._eventListeners=f}};function iM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}fi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Uv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Fs(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,aM,t,a,u),r.splice(n,1),f!==null&&f()}};function aM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Fs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Dv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Uv(t,n,a,r){if(t.length===0)return-1;r=Dv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Dv(f.optionsOrUseCapture)===r)return u}return-1}fi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Fs(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Fs(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},fi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Nv,t,void 0,void 0)};function Nv(t,n){return t.tag===6?!1:(t=M(t),gM(t,n))}fi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,ed,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Nv(n[a],t);a--);};function ed(t,n){return n.push(t),!1}fi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=rl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,rM,t,void 0,void 0))};function rM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,sM,t,void 0,void 0)};function sM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}fi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,oM,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var r=Li[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Li[n++]=r}Li.length=n}};function oM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Li=[],nd=!1;function lM(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),nd||(nd=!0,vM(function(){nd=!1;var r=Li;Li=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}fi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,uM,t,void 0,void 0),t};function uM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}fi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},fi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,ed,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),O=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||O||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cM(t,n,a,r,u){var f=Wt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=V(a,f,q),n===null?n=!1:(g(n,!0,P,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=V(r,f,q),n===null?n=!1:(g(n,!0,N,f,r),f=S,z=S=null,n=f!==null)),n):!1}function Lv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,ed,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Lv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Lv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function fM(t,n){return t=M(t),Ov(t,n),!1}function Ov(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Pv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Fs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,T=0;T<Li.length;T++){var O=Li[T];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Li[_++]=O)}Li.length=_,f.observe(t)}),Ov(t,n))}function hM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Fs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?lM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":id(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function dM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function pM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function zv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function ad(t){return t.data==="$?"||t.data==="$~"}function rd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function mM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sd=null;function Iv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Bv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function gM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function vM(t){Tv(function(){Tv(function(n){return t(n)})})}function Fv(t,n,a){switch(n=rl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Hv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ie(t,n,r,null,Yy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),ve(t)}function od(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var Ti=new Map,Gv=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Bt.d;Bt.d={f:_M,r:xM,D:SM,C:yM,L:MM,m:EM,X:bM,S:TM,M:AM};function _M(){var t=xa.f(),n=Fu();return t||n}function xM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?X0(n):xa.r(t)}var Hs=typeof document>"u"?null:document;function Vv(t,n,a){var r=Hs;if(r&&typeof n=="string"&&n){var u=gi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Gv.has(u)||(Gv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",t),Ke(n),r.head.appendChild(n)))}}function SM(t){xa.D(t),Vv("dns-prefetch",t,null)}function yM(t,n){xa.C(t,n),Vv("preconnect",t,n)}function MM(t,n,a){xa.L(t,n,a);var r=Hs;if(r&&t&&n){var u='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+gi(a.imageSizes)+'"]')):u+='[href="'+gi(t)+'"]';var f=u;switch(n){case"style":f=Gs(t);break;case"script":f=Vs(t)}if(!(Ti.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(ol(f))||n==="script"&&r.querySelector(ll(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){In(_)}),Ke(_),r.head.appendChild(_)}}}function EM(t,n){xa.m(t,n);var a=Hs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+gi(r)+'"][href="'+gi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Vs(t)}if(!Ti.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ti.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(f)))return}r=a.createElement("link"),Ln(r,"link",t),Ke(r),a.head.appendChild(r)}}}function TM(t,n,a){xa.S(t,n,a);var r=Hs;if(r&&t){var u=yn(r).hoistableStyles,f=Gs(t);n=n||"default";var _=u.get(f);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(ol(f)))T.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(f))&&ld(t,a);var O=_=r.createElement("link");Ke(O),Ln(O,"link",t),O._p=new Promise(function(Y,et){O.onload=Y,O.onerror=et}),O.addEventListener("load",function(){T.loading|=1}),O.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Yu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},u.set(f,_)}}}function bM(t,n){xa.X(t,n);var a=Hs;if(a&&t){var r=yn(a).hoistableScripts,u=Vs(t),f=r.get(u);f||(f=a.querySelector(ll(u)),f||(t=L({src:t,async:!0},n),(n=Ti.get(u))&&ud(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function AM(t,n){xa.M(t,n);var a=Hs;if(a&&t){var r=yn(a).hoistableScripts,u=Vs(t),f=r.get(u);f||(f=a.querySelector(ll(u)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ti.get(u))&&ud(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Xv(t,n,a,r){var u=(u=U.current)?sl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gs(a.href),n=yn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Gs(a.href);var f=yn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(ol(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Ti.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,f)),RM(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vs(a),n=yn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Gs(t){return'href="'+gi(t)+'"'}function ol(t){return'link[rel="stylesheet"]['+t+"]"}function kv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function RM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=In.bind(null,n),Ln(n,"link",a),Ke(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Vs(t){return'[src="'+gi(t)+'"]'}function ll(t){return"script[async]"+t}function qv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(r)return n.instance=r,Ke(r),r;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ke(r),Ln(r,"style",u),Yu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Gs(a.href);var f=t.querySelector(ol(u));if(f)return n.state.loading|=4,n.instance=f,Ke(f),f;r=kv(a),(u=Ti.get(u))&&ld(r,u),f=(t.ownerDocument||t).createElement("link"),Ke(f);var _=f;return _._p=new Promise(function(T,O){_.onload=T,_.onerror=O}),Ln(f,"link",r),n.state.loading|=4,Yu(f,a.precedence,t),n.instance=f;case"script":return f=Vs(a.src),(u=t.querySelector(ll(f)))?(n.instance=u,Ke(u),u):(r=a,(u=Ti.get(f))&&(r=L({},a),ud(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ke(u),Ln(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yu(r,a.precedence,t));return n.instance}function Yu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ld(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Wu=null;function Yv(t,n,a){if(Wu===null){var r=new Map,u=Wu=new Map;u.set(a,r)}else u=Wu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[qe]||f[Et]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(f):r.set(_,[f])}}return r}function cd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function CM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Wv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Zv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function jv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Kv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=jv(n),t.suspenseyImages.push(n)),t=UM.bind(t),n.decode().then(t,t))}function wM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Gs(r.href),f=n.querySelector(ol(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ul.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ke(f);return}f=n.ownerDocument||n,r=kv(r),(u=Ti.get(u))&&ld(r,u),f=f.createElement("link"),Ke(f);var _=f;_._p=new Promise(function(T,O){_.onload=T,_.onerror=O}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ul.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Zu=0;function DM(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Zu===0&&(Zu=62500*Zy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Zu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Qv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ul(){this.count--,Qv(this)}function UM(){this.imgCount--,Qv(this)}var ju=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(NM,t),ju=null,ul.call(t))}function NM(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=ul.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Xs={$$typeof:ht,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function LM(t,n,a,r,u,f,_,T,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=To(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=To(0),this.hiddenUpdates=To(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function Jv(t,n,a,r,u,f,_,T,O,Y,et,ft){return t=new LM(t,n,a,_,O,Y,et,ft,T),n=1,f===!0&&(n|=24),f=Qn(3,null,null,n),t.current=f,f.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},wf(f),t}function $v(t){return t?(t=ms,t):ms}function t_(t,n,a,r,u,f){u=$v(u),r.context===null?r.context=u:r.pendingContext=u,r=Ya(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Wa(t,r,n),a!==null&&(ei(a,t,n),Ho(a,t,n))}function e_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fd(t,n){e_(t,n),(t=t.alternate)&&e_(t,n)}function n_(t){if(t.tag===13||t.tag===31){var n=Ar(t,67108864);n!==null&&ei(n,t,67108864),fd(t,67108864)}}function i_(t){if(t.tag===13||t.tag===31){var n=ci();n=it(n);var a=Ar(t,n);a!==null&&ei(a,t,n),fd(t,n)}}var ks=!0;function OM(t,n,a,r){var u=At.T;At.T=null;var f=Bt.p;try{Bt.p=2,hd(t,n,a,r)}finally{Bt.p=f,At.T=u}}function PM(t,n,a,r){var u=At.T;At.T=null;var f=Bt.p;try{Bt.p=8,hd(t,n,a,r)}finally{Bt.p=f,At.T=u}}function hd(t,n,a,r){if(ks){var u=dd(r);if(u===null)Wh(t,n,r,Qu,a),r_(t,r);else if(IM(u,t,n,a,r))r.stopPropagation();else if(r_(t,r),n&4&&-1<zM.indexOf(t)){for(;u!==null;){var f=Je(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Gi(f.pendingLanes);if(_!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var O=1<<31-zn(_);T.entanglements[1]|=O,_&=~O}Ji(f),(Le&6)===0&&(zu=G()+500,nl(0))}}break;case 31:case 13:T=Ar(f,2),T!==null&&ei(T,f,2),Fu(),fd(f,2)}if(f=dd(r),f===null&&Wh(t,n,r,Qu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Wh(t,n,r,null,a)}}function dd(t){return t=Qc(t),pd(t)}var Qu=null;function pd(t){if(Qu=null,t=Wt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function a_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ot:return 2;case vt:return 8;case Ot:case It:return 32;case oe:return 268435456;default:return 32}default:return 32}}var md=!1,rr=null,sr=null,or=null,cl=new Map,fl=new Map,lr=[],zM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function r_(t,n){switch(t){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function hl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Je(n),n!==null&&n_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function IM(t,n,a,r,u){switch(n){case"focusin":return rr=hl(rr,t,n,a,r,u),!0;case"dragenter":return sr=hl(sr,t,n,a,r,u),!0;case"mouseover":return or=hl(or,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return cl.set(f,hl(cl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,fl.set(f,hl(fl.get(f)||null,t,n,a,r,u)),!0}return!1}function s_(t){var n=Wt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,yt(t.priority,function(){i_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,yt(t.priority,function(){i_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Kc=r,a.target.dispatchEvent(r),Kc=null}else return n=Je(a),n!==null&&n_(n),t.blockedOn=a,!1;n.shift()}return!0}function o_(t,n,a){Ju(t)&&a.delete(n)}function BM(){md=!1,rr!==null&&Ju(rr)&&(rr=null),sr!==null&&Ju(sr)&&(sr=null),or!==null&&Ju(or)&&(or=null),cl.forEach(o_),fl.forEach(o_)}function $u(t,n){t.blockedOn===n&&(t.blockedOn=null,md||(md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,BM)))}var tc=null;function l_(t){tc!==t&&(tc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){tc===t&&(tc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(pd(r||a)===null)continue;break}var f=Je(a);f!==null&&(t.splice(n,3),n-=3,Kf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function qs(t){function n(O){return $u(O,t)}rr!==null&&$u(rr,t),sr!==null&&$u(sr,t),or!==null&&$u(or,t),cl.forEach(n),fl.forEach(n);for(var a=0;a<lr.length;a++){var r=lr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)s_(a),a.blockedOn===null&&lr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Ut]||null;if(typeof f=="function")_||l_(a);else if(_){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Ut]||null)T=_.formAction;else if(pd(u)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),l_(a)}}}function u_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function gd(t){this._internalRoot=t}ec.prototype.render=gd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ci();t_(a,r,t,n,null,null)},ec.prototype.unmount=gd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;t_(t.current,2,null,t,null,null),Fu(),n[Jt]=null}};function ec(t){this._internalRoot=t}ec.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<lr.length&&n!==0&&n<lr[a].priority;a++);lr.splice(a,0,t),a===0&&s_(t)}};var c_=e.version;if(c_!=="19.3.1")throw Error(s(527,c_,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?m(t):null,t=t===null?null:t.stateNode,t};var FM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Ae=nc.inject(FM),je=nc}catch{}}return pl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=$0,f=tg,_=eg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=Jv(t,1,!1,null,null,a,r,null,u,f,_,u_),t[Jt]=n.current,Yh(t),new gd(n)},pl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=$0,_=tg,T=eg,O=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=Jv(t,1,!0,n,a??null,r,u,O,f,_,T,u_),n.context=$v(null),a=n.current,r=ci(),r=it(r),u=Ya(r),u.callback=null,Wa(a,u,r),a=r,n.current.lanes=a,Er(n,a),Ji(n),t[Jt]=n.current,Yh(t),new ec(n)},pl.version="19.3.1",pl}var S_;function QM(){if(S_)return xd.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=KM(),xd.exports}var JM=QM();const Fn=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],y_={mingfei:0,zihang:4};class $M{constructor(){jt(this,"ctx",null);jt(this,"masterGain",null);jt(this,"dryBus",null);jt(this,"wetBus",null);jt(this,"padGain",null);jt(this,"chimeTimer",null);jt(this,"enabled",!1);jt(this,"rainBus",null);jt(this,"steamBus",null);jt(this,"impact",null);jt(this,"lastHeat",0)}storm(e,i,s){var d,h,p;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const v=l.createBuffer(1,l.sampleRate*4,l.sampleRate),m=v.getChannelData(0);for(let x=0;x<m.length;x++)m[x]=2*Math.random()-1;const g=l.createBufferSource();g.buffer=v,g.loop=!0;for(const x of[!0,!1]){const y=l.createBiquadFilter();y.type=x?"bandpass":"lowpass",y.frequency.value=x?2850:760;const E=l.createGain();E.gain.value=0,g.connect(y).connect(E).connect(this.masterGain),x?this.rainBus=E:this.steamBus=E}g.start()}const c=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,c,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*s:0,c,.06),e&&s>.35&&this.lastHeat<=.35){const v=l.createOscillator(),m=l.createGain();v.frequency.setValueAtTime(126,c),v.frequency.exponentialRampToValueAtTime(42,c+.46),m.gain.setValueAtTime(.001,c),m.gain.exponentialRampToValueAtTime(.48,c+.04),m.gain.exponentialRampToValueAtTime(.001,c+.7),v.connect(m).connect(this.masterGain),v.start(),v.stop(c+.72),this.impact=v,v.onended=()=>{this.impact===v&&(this.impact=null)}}e||(p=this.impact)==null||p.stop(),this.lastHeat=e?s:0}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,s){const l=Math.floor(e.sampleRate*i),c=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=c.getChannelData(d);for(let p=0;p<l;p++){const v=p/l;h[p]=(Math.random()*2-1)*Math.pow(1-v,s)}}return c}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,s)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=s===1?"triangle":"sine",l.frequency.value=i;const c=this.ctx.createGain();c.gain.value=s===0?.34:.22,l.connect(c),c.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,s=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+s,c=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),p=this.ctx.createBiquadFilter();c.type="triangle",c.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),p.type="lowpass",p.frequency.setValueAtTime(Math.min(3400,e*5.2),l),p.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const v=this.ctx.createGain();v.gain.value=.28,c.connect(p),d.connect(v),v.connect(p),p.connect(h),h.connect(this.dryBus),c.start(l),d.start(l),c.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled;const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled)return;const s=Fn[Math.floor(Math.random()*Fn.length)];this.pluckHarp(s*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((s,l)=>{const c=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();c.type=l===0?"sine":"triangle",c.frequency.setValueAtTime(s.freq,i),h.type="lowpass",h.frequency.setValueAtTime(s.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,s.freq*1.1),i+s.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(s.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+s.dur),c.connect(h),h.connect(d),d.connect(this.dryBus),c.start(i),c.stop(i+s.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=y_[e]??0;[Fn[s%Fn.length],Fn[(s+2)%Fn.length],Fn[(s+4)%Fn.length]*2].forEach((c,d)=>this.pluckHarp(c,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=y_[e]??0;[Fn[s%Fn.length],Fn[(s+3)%Fn.length],Fn[(s+4)%Fn.length]*2,Fn[(s+6)%Fn.length]*2].forEach((c,d)=>this.pluckHarp(c,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const Aa=new $M,kr={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},Ed={id:"academy",mood:"academy",imageUrl:"/cassell-chronicle/assets/cinema/empty91.webp",depthUrl:"/cassell-chronicle/assets/cinema/academy-worldtree-depth.webp",focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Td={id:"courtyard",mood:"academy",imageUrl:"/cassell-chronicle/assets/cinema/norma-fx.webp",depthUrl:"/cassell-chronicle/assets/cinema/norma-courtyard-depth.webp",focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},bd=["mingfei","zihang"],Ys={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:"/cassell-chronicle/assets/cinema/dawn-fx.webp",depthUrl:"/cassell-chronicle/assets/cinema/mingfei-dawn-depth.webp",focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:"/cassell-chronicle/assets/cinema/zihang-thunder-v83.webp",depthUrl:"/cassell-chronicle/assets/cinema/zihang-rain-depth.webp",focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="175",t1=0,M_=1,e1=2,Mx=1,n1=2,ba=3,Sr=0,ii=1,Ra=2,_r=0,co=1,E_=2,T_=3,b_=4,i1=5,$r=100,a1=101,r1=102,s1=103,o1=104,l1=200,u1=201,c1=202,f1=203,rp=204,sp=205,h1=206,d1=207,p1=208,m1=209,g1=210,v1=211,_1=212,x1=213,S1=214,op=0,lp=1,up=2,ho=3,cp=4,fp=5,hp=6,dp=7,Ex=0,y1=1,M1=2,xr=0,E1=1,T1=2,b1=3,A1=4,R1=5,C1=6,w1=7,Tx=300,po=301,mo=302,pp=303,mp=304,Gc=306,gp=1e3,Fi=1001,vp=1002,pi=1003,D1=1004,ic=1005,Kn=1006,Ad=1007,vr=1008,La=1009,bx=1010,Ax=1011,El=1012,Wp=1013,is=1014,wa=1015,wl=1016,Zp=1017,jp=1018,Tl=1020,Rx=35902,Cx=1021,wx=1022,Hi=1023,Dx=1024,Ux=1025,bl=1026,Al=1027,Nx=1028,Kp=1029,Lx=1030,Qp=1031,Jp=1033,wc=33776,Dc=33777,Uc=33778,Nc=33779,_p=35840,xp=35841,Sp=35842,yp=35843,Mp=36196,Ep=37492,Tp=37496,bp=37808,Ap=37809,Rp=37810,Cp=37811,wp=37812,Dp=37813,Up=37814,Np=37815,Lp=37816,Op=37817,Pp=37818,zp=37819,Ip=37820,Bp=37821,Lc=36492,Fp=36494,Hp=36495,Ox=36283,Gp=36284,Vp=36285,Xp=36286,U1=3200,N1=3201,L1=0,O1=1,Ca="",Zn="srgb",go="srgb-linear",zc="linear",He="srgb",Ws=7680,A_=519,P1=512,z1=513,I1=514,Px=515,B1=516,F1=517,H1=518,G1=519,R_=35044,C_="300 es",Da=2e3,Ic=2001;class xo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let w_=1234567;const Sl=Math.PI/180,Rl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function me(o,e,i){return Math.max(e,Math.min(i,o))}function $p(o,e){return(o%e+e)%e}function V1(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function X1(o,e,i){return o!==e?(i-o)/(e-o):0}function yl(o,e,i){return(1-i)*o+i*e}function k1(o,e,i,s){return yl(o,e,1-Math.exp(-i*s))}function q1(o,e=1){return e-Math.abs($p(o,e*2)-e)}function Y1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function W1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function Z1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function j1(o,e){return o+Math.random()*(e-o)}function K1(o){return o*(.5-Math.random())}function Q1(o){o!==void 0&&(w_=o);let e=w_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J1(o){return o*Sl}function $1(o){return o*Rl}function tE(o){return(o&o-1)===0&&o!==0}function eE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function nE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function iE(o,e,i,s,l){const c=Math.cos,d=Math.sin,h=c(i/2),p=d(i/2),v=c((e+s)/2),m=d((e+s)/2),g=c((e-s)/2),x=d((e-s)/2),y=c((s-e)/2),E=d((s-e)/2);switch(l){case"XYX":o.set(h*m,p*g,p*x,h*v);break;case"YZY":o.set(p*x,h*m,p*g,h*v);break;case"ZXZ":o.set(p*g,p*x,h*m,h*v);break;case"XZX":o.set(h*m,p*E,p*y,h*v);break;case"YXY":o.set(p*y,h*m,p*E,h*v);break;case"ZYZ":o.set(p*E,p*y,h*m,h*v);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function oo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ac={DEG2RAD:Sl,RAD2DEG:Rl,generateUUID:So,clamp:me,euclideanModulo:$p,mapLinear:V1,inverseLerp:X1,lerp:yl,damp:k1,pingpong:q1,smoothstep:Y1,smootherstep:W1,randInt:Z1,randFloat:j1,randFloatSpread:K1,seededRandom:Q1,degToRad:J1,radToDeg:$1,isPowerOfTwo:tE,ceilPowerOfTwo:eE,floorPowerOfTwo:nE,setQuaternionFromProperEuler:iE,normalize:Yn,denormalize:oo};class Te{constructor(e=0,i=0){Te.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=me(this.x,e.x,i.x),this.y=me(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=me(this.x,e,i),this.y=me(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,s,l,c,d,h,p,v){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,v)}set(e,i,s,l,c,d,h,p,v){const m=this.elements;return m[0]=e,m[1]=l,m[2]=h,m[3]=i,m[4]=c,m[5]=p,m[6]=s,m[7]=d,m[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],v=s[1],m=s[4],g=s[7],x=s[2],y=s[5],E=s[8],A=l[0],M=l[3],S=l[6],z=l[1],P=l[4],N=l[7],q=l[2],V=l[5],L=l[8];return c[0]=d*A+h*z+p*q,c[3]=d*M+h*P+p*V,c[6]=d*S+h*N+p*L,c[1]=v*A+m*z+g*q,c[4]=v*M+m*P+g*V,c[7]=v*S+m*N+g*L,c[2]=x*A+y*z+E*q,c[5]=x*M+y*P+E*V,c[8]=x*S+y*N+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],v=e[7],m=e[8];return i*d*m-i*h*v-s*c*m+s*h*p+l*c*v-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],v=e[7],m=e[8],g=m*d-h*v,x=h*p-m*c,y=v*c-d*p,E=i*g+s*x+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=g*A,e[1]=(l*v-m*s)*A,e[2]=(h*s-l*d)*A,e[3]=x*A,e[4]=(m*i-l*p)*A,e[5]=(l*c-h*i)*A,e[6]=y*A,e[7]=(s*p-v*i)*A,e[8]=(d*i-s*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const p=Math.cos(c),v=Math.sin(c);return this.set(s*p,s*v,-s*(p*d+v*h)+d+e,-l*v,l*p,-l*(-v*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Rd.makeScale(e,i)),this}rotate(e){return this.premultiply(Rd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Rd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rd=new fe;function zx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Cl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function aE(){const o=Cl("canvas");return o.style.display="block",o}const D_={};function Oc(o){o in D_||(D_[o]=!0,console.warn(o))}function rE(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function sE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const U_=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N_=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lE(){const o={enabled:!0,workingColorSpace:go,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===He&&(l.r=Ua(l.r),l.g=Ua(l.g),l.b=Ua(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===He&&(l.r=fo(l.r),l.g=fo(l.g),l.b=fo(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ca?zc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[go]:{primaries:e,whitePoint:s,transfer:zc,toXYZ:U_,fromXYZ:N_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:s,transfer:He,toXYZ:U_,fromXYZ:N_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),o}const Ne=lE();function Ua(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function fo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Zs;class uE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Zs===void 0&&(Zs=Cl("canvas")),Zs.width=e.width,Zs.height=e.height;const l=Zs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Zs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Cl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Ua(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ua(i[s]/255)*255):i[s]=Ua(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cE=0;class tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Cd(l[d].image)):c.push(Cd(l[d]))}else c=Cd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fE=0;class Pn extends xo{constructor(e=Pn.DEFAULT_IMAGE,i=Pn.DEFAULT_MAPPING,s=Fi,l=Fi,c=Kn,d=vr,h=Hi,p=La,v=Pn.DEFAULT_ANISOTROPY,m=Ca){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=So(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=v,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gp:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case vp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gp:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case vp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Tx;Pn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,v=p[0],m=p[4],g=p[8],x=p[1],y=p[5],E=p[9],A=p[2],M=p[6],S=p[10];if(Math.abs(m-x)<.01&&Math.abs(g-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(m+x)<.1&&Math.abs(g+A)<.1&&Math.abs(E+M)<.1&&Math.abs(v+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(v+1)/2,N=(y+1)/2,q=(S+1)/2,V=(m+x)/4,L=(g+A)/4,I=(E+M)/4;return P>N&&P>q?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=V/s,c=L/s):N>q?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=V/l,c=I/l):q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),s=L/c,l=I/c),this.set(s,l,c,i),this}let z=Math.sqrt((M-E)*(M-E)+(g-A)*(g-A)+(x-m)*(x-m));return Math.abs(z)<.001&&(z=1),this.x=(M-E)/z,this.y=(g-A)/z,this.z=(x-m)/z,this.w=Math.acos((v+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=me(this.x,e.x,i.x),this.y=me(this.y,e.y,i.y),this.z=me(this.z,e.z,i.z),this.w=me(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=me(this.x,e,i),this.y=me(this.y,e,i),this.z=me(this.z,e,i),this.w=me(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hE extends xo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Pn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new tm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends hE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ix extends Pn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dE extends Pn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let p=s[l+0],v=s[l+1],m=s[l+2],g=s[l+3];const x=c[d+0],y=c[d+1],E=c[d+2],A=c[d+3];if(h===0){e[i+0]=p,e[i+1]=v,e[i+2]=m,e[i+3]=g;return}if(h===1){e[i+0]=x,e[i+1]=y,e[i+2]=E,e[i+3]=A;return}if(g!==A||p!==x||v!==y||m!==E){let M=1-h;const S=p*x+v*y+m*E+g*A,z=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const q=Math.sqrt(P),V=Math.atan2(q,S*z);M=Math.sin(M*V)/q,h=Math.sin(h*V)/q}const N=h*z;if(p=p*M+x*N,v=v*M+y*N,m=m*M+E*N,g=g*M+A*N,M===1-h){const q=1/Math.sqrt(p*p+v*v+m*m+g*g);p*=q,v*=q,m*=q,g*=q}}e[i]=p,e[i+1]=v,e[i+2]=m,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],p=s[l+1],v=s[l+2],m=s[l+3],g=c[d],x=c[d+1],y=c[d+2],E=c[d+3];return e[i]=h*E+m*g+p*y-v*x,e[i+1]=p*E+m*x+v*g-h*y,e[i+2]=v*E+m*y+h*x-p*g,e[i+3]=m*E-h*g-p*x-v*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,v=h(s/2),m=h(l/2),g=h(c/2),x=p(s/2),y=p(l/2),E=p(c/2);switch(d){case"XYZ":this._x=x*m*g+v*y*E,this._y=v*y*g-x*m*E,this._z=v*m*E+x*y*g,this._w=v*m*g-x*y*E;break;case"YXZ":this._x=x*m*g+v*y*E,this._y=v*y*g-x*m*E,this._z=v*m*E-x*y*g,this._w=v*m*g+x*y*E;break;case"ZXY":this._x=x*m*g-v*y*E,this._y=v*y*g+x*m*E,this._z=v*m*E+x*y*g,this._w=v*m*g-x*y*E;break;case"ZYX":this._x=x*m*g-v*y*E,this._y=v*y*g+x*m*E,this._z=v*m*E-x*y*g,this._w=v*m*g+x*y*E;break;case"YZX":this._x=x*m*g+v*y*E,this._y=v*y*g+x*m*E,this._z=v*m*E-x*y*g,this._w=v*m*g-x*y*E;break;case"XZY":this._x=x*m*g-v*y*E,this._y=v*y*g-x*m*E,this._z=v*m*E+x*y*g,this._w=v*m*g+x*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],v=i[2],m=i[6],g=i[10],x=s+h+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(m-p)*y,this._y=(c-v)*y,this._z=(d-l)*y}else if(s>h&&s>g){const y=2*Math.sqrt(1+s-h-g);this._w=(m-p)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(c+v)/y}else if(h>g){const y=2*Math.sqrt(1+h-s-g);this._w=(c-v)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(p+m)/y}else{const y=2*Math.sqrt(1+g-s-h);this._w=(d-l)/y,this._x=(c+v)/y,this._y=(p+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(me(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,p=i._y,v=i._z,m=i._w;return this._x=s*m+d*h+l*v-c*p,this._y=l*m+d*p+c*h-s*v,this._z=c*m+d*v+s*p-l*h,this._w=d*m-s*h-l*p-c*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const y=1-i;return this._w=y*d+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const v=Math.sqrt(p),m=Math.atan2(v,h),g=Math.sin((1-i)*m)/v,x=Math.sin(i*m)/v;return this._w=d*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,s=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,v=2*(d*l-h*s),m=2*(h*i-c*l),g=2*(c*s-d*i);return this.x=i+p*v+d*g-h*m,this.y=s+p*m+h*v-c*g,this.z=l+p*g+c*m-d*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=me(this.x,e.x,i.x),this.y=me(this.y,e.y,i.y),this.z=me(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=me(this.x,e,i),this.y=me(this.y,e,i),this.z=me(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wd=new nt,L_=new Dl;class Ul{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Oi):Oi.fromBufferAttribute(c,d),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),rc.copy(s.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),sc.subVectors(this.max,ml),js.subVectors(e.a,ml),Ks.subVectors(e.b,ml),Qs.subVectors(e.c,ml),cr.subVectors(Ks,js),fr.subVectors(Qs,Ks),qr.subVectors(js,Qs);let i=[0,-cr.z,cr.y,0,-fr.z,fr.y,0,-qr.z,qr.y,cr.z,0,-cr.x,fr.z,0,-fr.x,qr.z,0,-qr.x,-cr.y,cr.x,0,-fr.y,fr.x,0,-qr.y,qr.x,0];return!Dd(i,js,Ks,Qs,sc)||(i=[1,0,0,0,1,0,0,0,1],!Dd(i,js,Ks,Qs,sc))?!1:(oc.crossVectors(cr,fr),i=[oc.x,oc.y,oc.z],Dd(i,js,Ks,Qs,sc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sa=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Oi=new nt,rc=new Ul,js=new nt,Ks=new nt,Qs=new nt,cr=new nt,fr=new nt,qr=new nt,ml=new nt,sc=new nt,oc=new nt,Yr=new nt;function Dd(o,e,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){Yr.fromArray(o,c);const h=l.x*Math.abs(Yr.x)+l.y*Math.abs(Yr.y)+l.z*Math.abs(Yr.z),p=e.dot(Yr),v=i.dot(Yr),m=s.dot(Yr);if(Math.max(-Math.max(p,v,m),Math.min(p,v,m))>h)return!1}return!0}const pE=new Ul,gl=new nt,Ud=new nt;class em{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):pE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(gl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Ud)),this.expandByPoint(gl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new nt,Nd=new nt,lc=new nt,hr=new nt,Ld=new nt,uc=new nt,Od=new nt;class mE{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Nd.copy(e).add(i).multiplyScalar(.5),lc.copy(i).sub(e).normalize(),hr.copy(this.origin).sub(Nd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(lc),h=hr.dot(this.direction),p=-hr.dot(lc),v=hr.lengthSq(),m=Math.abs(1-d*d);let g,x,y,E;if(m>0)if(g=d*p-h,x=d*h-p,E=c*m,g>=0)if(x>=-E)if(x<=E){const A=1/m;g*=A,x*=A,y=g*(g+d*x+2*h)+x*(d*g+x+2*p)+v}else x=c,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*p)+v;else x=-c,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*p)+v;else x<=-E?(g=Math.max(0,-(-d*c+h)),x=g>0?-c:Math.min(Math.max(-c,-p),c),y=-g*g+x*(x+2*p)+v):x<=E?(g=0,x=Math.min(Math.max(-c,-p),c),y=x*(x+2*p)+v):(g=Math.max(0,-(d*c+h)),x=g>0?c:Math.min(Math.max(-c,-p),c),y=-g*g+x*(x+2*p)+v);else x=d>0?-c:c,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Nd).addScaledVector(lc,x),y}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const s=ya.dot(this.direction),l=ya.dot(ya)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,p;const v=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,x=this.origin;return v>=0?(s=(e.min.x-x.x)*v,l=(e.max.x-x.x)*v):(s=(e.max.x-x.x)*v,l=(e.min.x-x.x)*v),m>=0?(c=(e.min.y-x.y)*m,d=(e.max.y-x.y)*m):(c=(e.max.y-x.y)*m,d=(e.min.y-x.y)*m),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(h=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,s,l,c){Ld.subVectors(i,e),uc.subVectors(s,e),Od.crossVectors(Ld,uc);let d=this.direction.dot(Od),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;hr.subVectors(this.origin,e);const p=h*this.direction.dot(uc.crossVectors(hr,uc));if(p<0)return null;const v=h*this.direction.dot(Ld.cross(hr));if(v<0||p+v>d)return null;const m=-h*hr.dot(Od);return m<0?null:this.at(m/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,s,l,c,d,h,p,v,m,g,x,y,E,A,M){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,p,v,m,g,x,y,E,A,M)}set(e,i,s,l,c,d,h,p,v,m,g,x,y,E,A,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=d,S[9]=h,S[13]=p,S[2]=v,S[6]=m,S[10]=g,S[14]=x,S[3]=y,S[7]=E,S[11]=A,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Js.setFromMatrixColumn(e,0).length(),c=1/Js.setFromMatrixColumn(e,1).length(),d=1/Js.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),v=Math.sin(l),m=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=d*m,y=d*g,E=h*m,A=h*g;i[0]=p*m,i[4]=-p*g,i[8]=v,i[1]=y+E*v,i[5]=x-A*v,i[9]=-h*p,i[2]=A-x*v,i[6]=E+y*v,i[10]=d*p}else if(e.order==="YXZ"){const x=p*m,y=p*g,E=v*m,A=v*g;i[0]=x+A*h,i[4]=E*h-y,i[8]=d*v,i[1]=d*g,i[5]=d*m,i[9]=-h,i[2]=y*h-E,i[6]=A+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*m,y=p*g,E=v*m,A=v*g;i[0]=x-A*h,i[4]=-d*g,i[8]=E+y*h,i[1]=y+E*h,i[5]=d*m,i[9]=A-x*h,i[2]=-d*v,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*m,y=d*g,E=h*m,A=h*g;i[0]=p*m,i[4]=E*v-y,i[8]=x*v+A,i[1]=p*g,i[5]=A*v+x,i[9]=y*v-E,i[2]=-v,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,y=d*v,E=h*p,A=h*v;i[0]=p*m,i[4]=A-x*g,i[8]=E*g+y,i[1]=g,i[5]=d*m,i[9]=-h*m,i[2]=-v*m,i[6]=y*g+E,i[10]=x-A*g}else if(e.order==="XZY"){const x=d*p,y=d*v,E=h*p,A=h*v;i[0]=p*m,i[4]=-g,i[8]=v*m,i[1]=x*g+A,i[5]=d*m,i[9]=y*g-E,i[2]=E*g-y,i[6]=h*m,i[10]=A*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gE,e,vE)}lookAt(e,i,s){const l=this.elements;return hi.subVectors(e,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),dr.crossVectors(s,hi),dr.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),dr.crossVectors(s,hi)),dr.normalize(),cc.crossVectors(hi,dr),l[0]=dr.x,l[4]=cc.x,l[8]=hi.x,l[1]=dr.y,l[5]=cc.y,l[9]=hi.y,l[2]=dr.z,l[6]=cc.z,l[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],v=s[12],m=s[1],g=s[5],x=s[9],y=s[13],E=s[2],A=s[6],M=s[10],S=s[14],z=s[3],P=s[7],N=s[11],q=s[15],V=l[0],L=l[4],I=l[8],D=l[12],C=l[1],H=l[5],ut=l[9],st=l[13],gt=l[2],ht=l[6],W=l[10],at=l[14],Q=l[3],xt=l[7],St=l[11],Gt=l[15];return c[0]=d*V+h*C+p*gt+v*Q,c[4]=d*L+h*H+p*ht+v*xt,c[8]=d*I+h*ut+p*W+v*St,c[12]=d*D+h*st+p*at+v*Gt,c[1]=m*V+g*C+x*gt+y*Q,c[5]=m*L+g*H+x*ht+y*xt,c[9]=m*I+g*ut+x*W+y*St,c[13]=m*D+g*st+x*at+y*Gt,c[2]=E*V+A*C+M*gt+S*Q,c[6]=E*L+A*H+M*ht+S*xt,c[10]=E*I+A*ut+M*W+S*St,c[14]=E*D+A*st+M*at+S*Gt,c[3]=z*V+P*C+N*gt+q*Q,c[7]=z*L+P*H+N*ht+q*xt,c[11]=z*I+P*ut+N*W+q*St,c[15]=z*D+P*st+N*at+q*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],v=e[13],m=e[2],g=e[6],x=e[10],y=e[14],E=e[3],A=e[7],M=e[11],S=e[15];return E*(+c*p*g-l*v*g-c*h*x+s*v*x+l*h*y-s*p*y)+A*(+i*p*y-i*v*x+c*d*x-l*d*y+l*v*m-c*p*m)+M*(+i*v*g-i*h*y-c*d*g+s*d*y+c*h*m-s*v*m)+S*(-l*h*m-i*p*g+i*h*x+l*d*g-s*d*x+s*p*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],v=e[7],m=e[8],g=e[9],x=e[10],y=e[11],E=e[12],A=e[13],M=e[14],S=e[15],z=g*M*v-A*x*v+A*p*y-h*M*y-g*p*S+h*x*S,P=E*x*v-m*M*v-E*p*y+d*M*y+m*p*S-d*x*S,N=m*A*v-E*g*v+E*h*y-d*A*y-m*h*S+d*g*S,q=E*g*p-m*A*p-E*h*x+d*A*x+m*h*M-d*g*M,V=i*z+s*P+l*N+c*q;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/V;return e[0]=z*L,e[1]=(A*x*c-g*M*c-A*l*y+s*M*y+g*l*S-s*x*S)*L,e[2]=(h*M*c-A*p*c+A*l*v-s*M*v-h*l*S+s*p*S)*L,e[3]=(g*p*c-h*x*c-g*l*v+s*x*v+h*l*y-s*p*y)*L,e[4]=P*L,e[5]=(m*M*c-E*x*c+E*l*y-i*M*y-m*l*S+i*x*S)*L,e[6]=(E*p*c-d*M*c-E*l*v+i*M*v+d*l*S-i*p*S)*L,e[7]=(d*x*c-m*p*c+m*l*v-i*x*v-d*l*y+i*p*y)*L,e[8]=N*L,e[9]=(E*g*c-m*A*c-E*s*y+i*A*y+m*s*S-i*g*S)*L,e[10]=(d*A*c-E*h*c+E*s*v-i*A*v-d*s*S+i*h*S)*L,e[11]=(m*h*c-d*g*c-m*s*v+i*g*v+d*s*y-i*h*y)*L,e[12]=q*L,e[13]=(m*A*l-E*g*l+E*s*x-i*A*x-m*s*M+i*g*M)*L,e[14]=(E*h*l-d*A*l-E*s*p+i*A*p+d*s*M-i*h*M)*L,e[15]=(d*g*l-m*h*l+m*s*p-i*g*p-d*s*x+i*h*x)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,p=e.z,v=c*d,m=c*h;return this.set(v*d+s,v*h-l*p,v*p+l*h,0,v*h+l*p,m*h+s,m*p-l*d,0,v*p-l*h,m*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,v=c+c,m=d+d,g=h+h,x=c*v,y=c*m,E=c*g,A=d*m,M=d*g,S=h*g,z=p*v,P=p*m,N=p*g,q=s.x,V=s.y,L=s.z;return l[0]=(1-(A+S))*q,l[1]=(y+N)*q,l[2]=(E-P)*q,l[3]=0,l[4]=(y-N)*V,l[5]=(1-(x+S))*V,l[6]=(M+z)*V,l[7]=0,l[8]=(E+P)*L,l[9]=(M-z)*L,l[10]=(1-(x+A))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Js.set(l[0],l[1],l[2]).length();const d=Js.set(l[4],l[5],l[6]).length(),h=Js.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Pi.copy(this);const v=1/c,m=1/d,g=1/h;return Pi.elements[0]*=v,Pi.elements[1]*=v,Pi.elements[2]*=v,Pi.elements[4]*=m,Pi.elements[5]*=m,Pi.elements[6]*=m,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,i.setFromRotationMatrix(Pi),s.x=c,s.y=d,s.z=h,this}makePerspective(e,i,s,l,c,d,h=Da){const p=this.elements,v=2*c/(i-e),m=2*c/(s-l),g=(i+e)/(i-e),x=(s+l)/(s-l);let y,E;if(h===Da)y=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===Ic)y=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=m,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=Da){const p=this.elements,v=1/(i-e),m=1/(s-l),g=1/(d-c),x=(i+e)*v,y=(s+l)*m;let E,A;if(h===Da)E=(d+c)*g,A=-2*g;else if(h===Ic)E=c*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Js=new nt,Pi=new on,gE=new nt(0,0,0),vE=new nt(1,1,1),dr=new nt,cc=new nt,hi=new nt,O_=new on,P_=new Dl;class Oa{constructor(e=0,i=0,s=0,l=Oa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],v=l[5],m=l[9],g=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-me(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-d,v)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,v));break;case"YZX":this._z=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,v),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return O_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return P_.setFromEuler(this),this.setFromQuaternion(P_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oa.DEFAULT_ORDER="XYZ";class Bx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _E=0;const z_=new nt,$s=new Dl,Ma=new on,fc=new nt,vl=new nt,xE=new nt,SE=new Dl,I_=new nt(1,0,0),B_=new nt(0,1,0),F_=new nt(0,0,1),H_={type:"added"},yE={type:"removed"},to={type:"childadded",child:null},Pd={type:"childremoved",child:null};class mi extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mi.DEFAULT_UP.clone();const e=new nt,i=new Oa,s=new Dl,l=new nt(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new fe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=mi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $s.setFromAxisAngle(e,i),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,i){return $s.setFromAxisAngle(e,i),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(I_,e)}rotateY(e){return this.rotateOnAxis(B_,e)}rotateZ(e){return this.rotateOnAxis(F_,e)}translateOnAxis(e,i){return z_.copy(e).applyQuaternion(this.quaternion),this.position.add(z_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(I_,e)}translateY(e){return this.translateOnAxis(B_,e)}translateZ(e){return this.translateOnAxis(F_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?fc.copy(e):fc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(vl,fc,this.up):Ma.lookAt(fc,vl,this.up),this.quaternion.setFromRotationMatrix(Ma),l&&(Ma.extractRotation(l.matrixWorld),$s.setFromRotationMatrix(Ma),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H_),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(yE),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H_),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,xE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,SE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let v=0,m=p.length;v<m;v++){const g=p[v];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,v=this.material.length;p<v;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),v=d(e.textures),m=d(e.images),g=d(e.shapes),x=d(e.skeletons),y=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),m.length>0&&(s.images=m),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const p=[];for(const v in h){const m=h[v];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}mi.DEFAULT_UP=new nt(0,1,0);mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new nt,Ea=new nt,zd=new nt,Ta=new nt,eo=new nt,no=new nt,G_=new nt,Id=new nt,Bd=new nt,Fd=new nt,Hd=new sn,Gd=new sn,Vd=new sn;class Bi{constructor(e=new nt,i=new nt,s=new nt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),zi.subVectors(e,i),l.cross(zi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){zi.subVectors(l,i),Ea.subVectors(s,i),zd.subVectors(e,i);const d=zi.dot(zi),h=zi.dot(Ea),p=zi.dot(zd),v=Ea.dot(Ea),m=Ea.dot(zd),g=d*v-h*h;if(g===0)return c.set(0,0,0),null;const x=1/g,y=(v*p-h*m)*x,E=(d*m-h*p)*x;return c.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,i,s,l,c,d,h,p){return this.getBarycoord(e,i,s,l,Ta)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ta.x),p.addScaledVector(d,Ta.y),p.addScaledVector(h,Ta.z),p)}static getInterpolatedAttribute(e,i,s,l,c,d){return Hd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),Hd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,s),Vd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Hd,c.x),d.addScaledVector(Gd,c.y),d.addScaledVector(Vd,c.z),d}static isFrontFacing(e,i,s,l){return zi.subVectors(s,i),Ea.subVectors(e,i),zi.cross(Ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),zi.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Bi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;eo.subVectors(l,s),no.subVectors(c,s),Id.subVectors(e,s);const p=eo.dot(Id),v=no.dot(Id);if(p<=0&&v<=0)return i.copy(s);Bd.subVectors(e,l);const m=eo.dot(Bd),g=no.dot(Bd);if(m>=0&&g<=m)return i.copy(l);const x=p*g-m*v;if(x<=0&&p>=0&&m<=0)return d=p/(p-m),i.copy(s).addScaledVector(eo,d);Fd.subVectors(e,c);const y=eo.dot(Fd),E=no.dot(Fd);if(E>=0&&y<=E)return i.copy(c);const A=y*v-p*E;if(A<=0&&v>=0&&E<=0)return h=v/(v-E),i.copy(s).addScaledVector(no,h);const M=m*E-y*g;if(M<=0&&g-m>=0&&y-E>=0)return G_.subVectors(c,l),h=(g-m)/(g-m+(y-E)),i.copy(l).addScaledVector(G_,h);const S=1/(M+A+x);return d=A*S,h=x*S,i.copy(s).addScaledVector(eo,d).addScaledVector(no,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},hc={h:0,s:0,l:0};function Xd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ge{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=$p(e,1),i=me(i,0,1),s=me(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Xd(d,c,e+1/3),this.g=Xd(d,c,e),this.b=Xd(d,c,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=Zn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Zn){const s=Fx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Ne.fromWorkingColorSpace(Gn.copy(this),e),Math.round(me(Gn.r*255,0,255))*65536+Math.round(me(Gn.g*255,0,255))*256+Math.round(me(Gn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,c=Gn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,v;const m=(h+d)/2;if(h===d)p=0,v=0;else{const g=d-h;switch(v=m<=.5?g/(d+h):g/(2-d-h),d){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=v,e.l=m,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Zn){Ne.fromWorkingColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,l=Gn.b;return e!==Zn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+i,pr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(pr),e.getHSL(hc);const s=yl(pr.h,hc.h,i),l=yl(pr.s,hc.s,i),c=yl(pr.l,hc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Ge;Ge.NAMES=Fx;let ME=0;class Vc extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=So(),this.name="",this.type="Material",this.blending=co,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=sp,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(s.blending=this.blending),this.side!==Sr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==rp&&(s.blendSrc=this.blendSrc),this.blendDst!==sp&&(s.blendDst=this.blendDst),this.blendEquation!==$r&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Hx extends Vc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oa,this.combine=Ex,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new nt,dc=new Te;let EE=0;class ea{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=R_,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)dc.fromBufferAttribute(this,i),dc.applyMatrix3(e),this.setXY(i,dc.x,dc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=oo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=oo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=oo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=oo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=oo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),c=Yn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R_&&(e.usage=this.usage),e}}class Gx extends ea{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Vx extends ea{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ns extends ea{constructor(e,i,s){super(new Float32Array(e),i,s)}}let TE=0;const bi=new on,kd=new mi,io=new nt,di=new Ul,_l=new Ul,bn=new nt;class rs extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zx(e)?Vx:Gx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new fe().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,s){return bi.makeTranslation(e,i,s),this.applyMatrix4(bi),this}scale(e,i,s){return bi.makeScale(e,i,s),this.applyMatrix4(bi),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ns(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];di.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new em);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];_l.setFromBufferAttribute(h),this.morphTargetsRelative?(bn.addVectors(di.min,_l.min),di.expandByPoint(bn),bn.addVectors(di.max,_l.max),di.expandByPoint(bn)):(di.expandByPoint(_l.min),di.expandByPoint(_l.max))}di.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)bn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(bn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let v=0,m=h.count;v<m;v++)bn.fromBufferAttribute(h,v),p&&(io.fromBufferAttribute(e,v),bn.add(io)),l=Math.max(l,s.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let I=0;I<s.count;I++)h[I]=new nt,p[I]=new nt;const v=new nt,m=new nt,g=new nt,x=new Te,y=new Te,E=new Te,A=new nt,M=new nt;function S(I,D,C){v.fromBufferAttribute(s,I),m.fromBufferAttribute(s,D),g.fromBufferAttribute(s,C),x.fromBufferAttribute(c,I),y.fromBufferAttribute(c,D),E.fromBufferAttribute(c,C),m.sub(v),g.sub(v),y.sub(x),E.sub(x);const H=1/(y.x*E.y-E.x*y.y);isFinite(H)&&(A.copy(m).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(H),M.copy(g).multiplyScalar(y.x).addScaledVector(m,-E.x).multiplyScalar(H),h[I].add(A),h[D].add(A),h[C].add(A),p[I].add(M),p[D].add(M),p[C].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let I=0,D=z.length;I<D;++I){const C=z[I],H=C.start,ut=C.count;for(let st=H,gt=H+ut;st<gt;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const P=new nt,N=new nt,q=new nt,V=new nt;function L(I){q.fromBufferAttribute(l,I),V.copy(q);const D=h[I];P.copy(D),P.sub(q.multiplyScalar(q.dot(D))).normalize(),N.crossVectors(V,D);const H=N.dot(p[I])<0?-1:1;d.setXYZW(I,P.x,P.y,P.z,H)}for(let I=0,D=z.length;I<D;++I){const C=z[I],H=C.start,ut=C.count;for(let st=H,gt=H+ut;st<gt;st+=3)L(e.getX(st+0)),L(e.getX(st+1)),L(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const l=new nt,c=new nt,d=new nt,h=new nt,p=new nt,v=new nt,m=new nt,g=new nt;if(e)for(let x=0,y=e.count;x<y;x+=3){const E=e.getX(x+0),A=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),m.subVectors(d,c),g.subVectors(l,c),m.cross(g),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),v.fromBufferAttribute(s,M),h.add(m),p.add(m),v.add(m),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(M,v.x,v.y,v.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),m.subVectors(d,c),g.subVectors(l,c),m.cross(g),s.setXYZ(x+0,m.x,m.y,m.z),s.setXYZ(x+1,m.x,m.y,m.z),s.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(h,p){const v=h.array,m=h.itemSize,g=h.normalized,x=new v.constructor(p.length*m);let y=0,E=0;for(let A=0,M=p.length;A<M;A++){h.isInterleavedBufferAttribute?y=p[A]*h.data.stride+h.offset:y=p[A]*m;for(let S=0;S<m;S++)x[E++]=v[y++]}return new ea(x,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new rs,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],v=e(p,s);i.setAttribute(h,v)}const c=this.morphAttributes;for(const h in c){const p=[],v=c[h];for(let m=0,g=v.length;m<g;m++){const x=v[m],y=e(x,s);p.push(y)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const v=d[h];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const v=s[p];e.data.attributes[p]=v.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],m=[];for(let g=0,x=v.length;g<x;g++){const y=v[g];m.push(y.toJSON(e.data))}m.length>0&&(l[p]=m,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const v in l){const m=l[v];this.setAttribute(v,m.clone(i))}const c=e.morphAttributes;for(const v in c){const m=[],g=c[v];for(let x=0,y=g.length;x<y;x++)m.push(g[x].clone(i));this.morphAttributes[v]=m}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let v=0,m=d.length;v<m;v++){const g=d[v];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const V_=new on,Wr=new mE,pc=new em,X_=new nt,mc=new nt,gc=new nt,vc=new nt,qd=new nt,_c=new nt,k_=new nt,xc=new nt;class ta extends mi{constructor(e=new rs,i=new Hx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){_c.set(0,0,0);for(let p=0,v=c.length;p<v;p++){const m=h[p],g=c[p];m!==0&&(qd.fromBufferAttribute(g,e),d?_c.addScaledVector(qd,m):_c.addScaledVector(qd.sub(i),m))}i.add(_c)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),pc.copy(s.boundingSphere),pc.applyMatrix4(c),Wr.copy(e.ray).recast(e.near),!(pc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(pc,X_)===null||Wr.origin.distanceToSquared(X_)>(e.far-e.near)**2))&&(V_.copy(c).invert(),Wr.copy(e.ray).applyMatrix4(V_),!(s.boundingBox!==null&&Wr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Wr)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,v=c.attributes.uv,m=c.attributes.uv1,g=c.attributes.normal,x=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=x.length;E<A;E++){const M=x[E],S=d[M.materialIndex],z=Math.max(M.start,y.start),P=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let N=z,q=P;N<q;N+=3){const V=h.getX(N),L=h.getX(N+1),I=h.getX(N+2);l=Sc(this,S,e,s,v,m,g,V,L,I),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),A=Math.min(h.count,y.start+y.count);for(let M=E,S=A;M<S;M+=3){const z=h.getX(M),P=h.getX(M+1),N=h.getX(M+2);l=Sc(this,d,e,s,v,m,g,z,P,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,A=x.length;E<A;E++){const M=x[E],S=d[M.materialIndex],z=Math.max(M.start,y.start),P=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let N=z,q=P;N<q;N+=3){const V=N,L=N+1,I=N+2;l=Sc(this,S,e,s,v,m,g,V,L,I),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),A=Math.min(p.count,y.start+y.count);for(let M=E,S=A;M<S;M+=3){const z=M,P=M+1,N=M+2;l=Sc(this,d,e,s,v,m,g,z,P,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function bE(o,e,i,s,l,c,d,h){let p;if(e.side===ii?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,e.side===Sr,h),p===null)return null;xc.copy(h),xc.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(xc);return v<i.near||v>i.far?null:{distance:v,point:xc.clone(),object:o}}function Sc(o,e,i,s,l,c,d,h,p,v){o.getVertexPosition(h,mc),o.getVertexPosition(p,gc),o.getVertexPosition(v,vc);const m=bE(o,e,i,s,mc,gc,vc,k_);if(m){const g=new nt;Bi.getBarycoord(k_,mc,gc,vc,g),l&&(m.uv=Bi.getInterpolatedAttribute(l,h,p,v,g,new Te)),c&&(m.uv1=Bi.getInterpolatedAttribute(c,h,p,v,g,new Te)),d&&(m.normal=Bi.getInterpolatedAttribute(d,h,p,v,g,new nt),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const x={a:h,b:p,c:v,normal:new nt,materialIndex:0};Bi.getNormal(mc,gc,vc,x.normal),m.face=x,m.barycoord=g}return m}class Nl extends rs{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],v=[],m=[],g=[];let x=0,y=0;E("z","y","x",-1,-1,s,i,e,d,c,0),E("z","y","x",1,-1,s,i,-e,d,c,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new ns(v,3)),this.setAttribute("normal",new ns(m,3)),this.setAttribute("uv",new ns(g,2));function E(A,M,S,z,P,N,q,V,L,I,D){const C=N/L,H=q/I,ut=N/2,st=q/2,gt=V/2,ht=L+1,W=I+1;let at=0,Q=0;const xt=new nt;for(let St=0;St<W;St++){const Gt=St*H-st;for(let ie=0;ie<ht;ie++){const be=ie*C-ut;xt[A]=be*z,xt[M]=Gt*P,xt[S]=gt,v.push(xt.x,xt.y,xt.z),xt[A]=0,xt[M]=0,xt[S]=V>0?1:-1,m.push(xt.x,xt.y,xt.z),g.push(ie/L),g.push(1-St/I),at+=1}}for(let St=0;St<I;St++)for(let Gt=0;Gt<L;Gt++){const ie=x+Gt+ht*St,be=x+Gt+ht*(St+1),w=x+(Gt+1)+ht*(St+1),Z=x+(Gt+1)+ht*St;p.push(ie,be,Z),p.push(be,w,Z),Q+=6}h.addGroup(y,Q,D),y+=Q,x+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const l in s)e[l]=s[l]}return e}function AE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const RE={clone:vo,merge:Wn};var CE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pa extends Vc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CE,this.fragmentShader=wE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=AE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class kx extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Da}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new nt,q_=new Te,Y_=new Te;class Ii extends kx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Rl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,i){return this.getViewBounds(e,q_,Y_),i.subVectors(Y_,q_)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,v=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/v,l*=d.width/p,s*=d.height/v}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ao=-90,ro=1;class DE extends mi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ii(ao,ro,e,i);l.layers=this.layers,this.add(l);const c=new Ii(ao,ro,e,i);c.layers=this.layers,this.add(c);const d=new Ii(ao,ro,e,i);d.layers=this.layers,this.add(d);const h=new Ii(ao,ro,e,i);h.layers=this.layers,this.add(h);const p=new Ii(ao,ro,e,i);p.layers=this.layers,this.add(p);const v=new Ii(ao,ro,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const v of i)this.remove(v);if(e===Da)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,v,m]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,v),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,m),e.setRenderTarget(g,x,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class qx extends Pn{constructor(e=[],i=po,s,l,c,d,h,p,v,m){super(e,i,s,l,c,d,h,p,v,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class UE extends as{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new qx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Kn}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Nl(5,5,5),c=new Pa({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ii,blending:_r});c.uniforms.tEquirect.value=i;const d=new ta(l,c),h=i.minFilter;return i.minFilter===vr&&(i.minFilter=Kn),new DE(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}class yc extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NE={type:"move"};class Yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){d=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),S=this._getHandJoint(v,A);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const m=v.joints["index-finger-tip"],g=v.joints["thumb-tip"],x=m.position.distanceTo(g.position),y=.02,E=.005;v.inputState.pinching&&x>y+E?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=y-E&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(NE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),v!==null&&(v.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new yc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class LE extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oa,this.environmentIntensity=1,this.environmentRotation=new Oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class W_ extends Pn{constructor(e=null,i=1,s=1,l,c,d,h,p,v=pi,m=pi,g,x){super(null,d,h,p,v,m,l,c,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wd=new nt,OE=new nt,PE=new fe;class Qr{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Wd.subVectors(s,i).cross(OE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Wd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||PE.getNormalMatrix(e),l=this.coplanarPoint(Wd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new em,Mc=new nt;class Yx{constructor(e=new Qr,i=new Qr,s=new Qr,l=new Qr,c=new Qr,d=new Qr){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Da){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],v=l[4],m=l[5],g=l[6],x=l[7],y=l[8],E=l[9],A=l[10],M=l[11],S=l[12],z=l[13],P=l[14],N=l[15];if(s[0].setComponents(p-c,x-v,M-y,N-S).normalize(),s[1].setComponents(p+c,x+v,M+y,N+S).normalize(),s[2].setComponents(p+d,x+m,M+E,N+z).normalize(),s[3].setComponents(p-d,x-m,M-E,N-z).normalize(),s[4].setComponents(p-h,x-g,M-A,N-P).normalize(),i===Da)s[5].setComponents(p+h,x+g,M+A,N+P).normalize();else if(i===Ic)s[5].setComponents(h,g,A,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Mc.x=l.normal.x>0?e.max.x:e.min.x,Mc.y=l.normal.y>0?e.max.y:e.min.y,Mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wx extends Pn{constructor(e,i,s,l,c,d,h,p,v){super(e,i,s,l,c,d,h,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zx extends Pn{constructor(e,i,s=is,l,c,d,h=pi,p=pi,v,m=bl){if(m!==bl&&m!==Al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,d,h,p,m,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class zE{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let d=1;d<=e;d++)s=this.getPoint(d/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let d;i?d=i:d=e*s[c-1];let h=0,p=c-1,v;for(;h<=p;)if(l=Math.floor(h+(p-h)/2),v=s[l]-d,v<0)h=l+1;else if(v>0)p=l-1;else{p=l;break}if(l=p,s[l]===d)return l/(c-1);const m=s[l],x=s[l+1]-m,y=(d-m)/x;return(l+y)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const d=this.getPoint(l),h=this.getPoint(c),p=i||(d.isVector2?new Te:new nt);return p.copy(h).sub(d).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new nt,l=[],c=[],d=[],h=new nt,p=new on;for(let y=0;y<=e;y++){const E=y/e;l[y]=this.getTangentAt(E,new nt)}c[0]=new nt,d[0]=new nt;let v=Number.MAX_VALUE;const m=Math.abs(l[0].x),g=Math.abs(l[0].y),x=Math.abs(l[0].z);m<=v&&(v=m,s.set(1,0,0)),g<=v&&(v=g,s.set(0,1,0)),x<=v&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],h),d[0].crossVectors(l[0],c[0]);for(let y=1;y<=e;y++){if(c[y]=c[y-1].clone(),d[y]=d[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(me(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(p.makeRotationAxis(h,E))}d[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(me(c[0].dot(c[e]),-1,1));y/=e,l[0].dot(h.crossVectors(c[0],c[e]))>0&&(y=-y);for(let E=1;E<=e;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],y*E)),d[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function nm(){let o=0,e=0,i=0,s=0;function l(c,d,h,p){o=c,e=h,i=-3*c+3*d-2*h-p,s=2*c-2*d+h+p}return{initCatmullRom:function(c,d,h,p,v){l(d,h,v*(h-c),v*(p-d))},initNonuniformCatmullRom:function(c,d,h,p,v,m,g){let x=(d-c)/v-(h-c)/(v+m)+(h-d)/m,y=(h-d)/m-(p-d)/(m+g)+(p-h)/g;x*=m,y*=m,l(d,h,x,y)},calc:function(c){const d=c*c,h=d*c;return o+e*c+i*d+s*h}}}const Ec=new nt,Zd=new nm,jd=new nm,Kd=new nm;class IE extends zE{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new nt){const s=i,l=this.points,c=l.length,d=(c-(this.closed?0:1))*e;let h=Math.floor(d),p=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:p===0&&h===c-1&&(h=c-2,p=1);let v,m;this.closed||h>0?v=l[(h-1)%c]:(Ec.subVectors(l[0],l[1]).add(l[0]),v=Ec);const g=l[h%c],x=l[(h+1)%c];if(this.closed||h+2<c?m=l[(h+2)%c]:(Ec.subVectors(l[c-1],l[c-2]).add(l[c-1]),m=Ec),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(v.distanceToSquared(g),y),A=Math.pow(g.distanceToSquared(x),y),M=Math.pow(x.distanceToSquared(m),y);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Zd.initNonuniformCatmullRom(v.x,g.x,x.x,m.x,E,A,M),jd.initNonuniformCatmullRom(v.y,g.y,x.y,m.y,E,A,M),Kd.initNonuniformCatmullRom(v.z,g.z,x.z,m.z,E,A,M)}else this.curveType==="catmullrom"&&(Zd.initCatmullRom(v.x,g.x,x.x,m.x,this.tension),jd.initCatmullRom(v.y,g.y,x.y,m.y,this.tension),Kd.initCatmullRom(v.z,g.z,x.z,m.z,this.tension));return s.set(Zd.calc(p),jd.calc(p),Kd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new nt().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Ll extends rs{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),v=h+1,m=p+1,g=e/h,x=i/p,y=[],E=[],A=[],M=[];for(let S=0;S<m;S++){const z=S*x-d;for(let P=0;P<v;P++){const N=P*g-c;E.push(N,-z,0),A.push(0,0,1),M.push(P/h),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let z=0;z<h;z++){const P=z+v*S,N=z+v*(S+1),q=z+1+v*(S+1),V=z+1+v*S;y.push(P,N,V),y.push(N,q,V)}this.setIndex(y),this.setAttribute("position",new ns(E,3)),this.setAttribute("normal",new ns(A,3)),this.setAttribute("uv",new ns(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.widthSegments,e.heightSegments)}}class BE extends Vc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FE extends Vc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Z_={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class HE{constructor(e,i,s){const l=this;let c=!1,d=0,h=0,p;const v=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(m){h++,c===!1&&l.onStart!==void 0&&l.onStart(m,d,h),c=!0},this.itemEnd=function(m){d++,l.onProgress!==void 0&&l.onProgress(m,d,h),d===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(m){l.onError!==void 0&&l.onError(m)},this.resolveURL=function(m){return p?p(m):m},this.setURLModifier=function(m){return p=m,this},this.addHandler=function(m,g){return v.push(m,g),this},this.removeHandler=function(m){const g=v.indexOf(m);return g!==-1&&v.splice(g,2),this},this.getHandler=function(m){for(let g=0,x=v.length;g<x;g+=2){const y=v[g],E=v[g+1];if(y.global&&(y.lastIndex=0),y.test(m))return E}return null}}}const GE=new HE;class im{constructor(e){this.manager=e!==void 0?e:GE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,c){s.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}im.DEFAULT_MATERIAL_NAME="__DEFAULT";class VE extends im{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,d=Z_.get(e);if(d!==void 0)return c.manager.itemStart(e),setTimeout(function(){i&&i(d),c.manager.itemEnd(e)},0),d;const h=Cl("img");function p(){m(),Z_.add(e,this),i&&i(this),c.manager.itemEnd(e)}function v(g){m(),l&&l(g),c.manager.itemError(e),c.manager.itemEnd(e)}function m(){h.removeEventListener("load",p,!1),h.removeEventListener("error",v,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",v,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),c.manager.itemStart(e),h.src=e,h}}class XE extends im{constructor(e){super(e)}load(e,i,s,l){const c=new Pn,d=new VE(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},s,l),c}}class jx extends kx{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=v*this.view.offsetX,d=c+v*this.view.width,h-=m*this.view.offsetY,p=h-m*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class kE extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class qE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=j_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=j_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function j_(){return performance.now()}function K_(o,e,i,s){const l=YE(s);switch(i){case Cx:return o*e;case Dx:return o*e;case Ux:return o*e*2;case Nx:return o*e/l.components*l.byteLength;case Kp:return o*e/l.components*l.byteLength;case Lx:return o*e*2/l.components*l.byteLength;case Qp:return o*e*2/l.components*l.byteLength;case wx:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case Jp:return o*e*4/l.components*l.byteLength;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Nc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:case yp:return Math.max(o,16)*Math.max(e,8)/4;case _p:case Sp:return Math.max(o,8)*Math.max(e,8)/2;case Mp:case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ox:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Vp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function YE(o){switch(o){case La:case bx:return{byteLength:1,components:1};case El:case Ax:case wl:return{byteLength:2,components:1};case Zp:case jp:return{byteLength:2,components:4};case is:case Wp:case wa:return{byteLength:4,components:1};case Rx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kx(){let o=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function WE(o){const e=new WeakMap;function i(h,p){const v=h.array,m=h.usage,g=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,m),h.onUploadCallback();let y;if(v instanceof Float32Array)y=o.FLOAT;else if(v instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)y=o.SHORT;else if(v instanceof Uint32Array)y=o.UNSIGNED_INT;else if(v instanceof Int32Array)y=o.INT;else if(v instanceof Int8Array)y=o.BYTE;else if(v instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:y,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,p,v){const m=p.array,g=p.updateRanges;if(o.bindBuffer(v,h),g.length===0)o.bufferSubData(v,0,m);else{g.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<g.length;y++){const E=g[x],A=g[y];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,g[x]=A)}g.length=x+1;for(let y=0,E=g.length;y<E;y++){const A=g[y];o.bufferSubData(v,A.start*m.BYTES_PER_ELEMENT,m,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,i(h,p));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,h,p),v.version=h.version}}return{get:l,remove:c,update:d}}var ZE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jE=`#ifdef USE_ALPHAHASH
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
#endif`,KE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$E=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tT=`#ifdef USE_AOMAP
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
#endif`,eT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nT=`#ifdef USE_BATCHING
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
#endif`,iT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oT=`#ifdef USE_IRIDESCENCE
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
#endif`,lT=`#ifdef USE_BUMPMAP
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
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vT=`#define PI 3.141592653589793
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
} // validated`,_T=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xT=`vec3 transformedNormal = objectNormal;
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
#endif`,ST=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ET=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TT="gl_FragColor = linearToOutputTexel( gl_FragColor );",bT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AT=`#ifdef USE_ENVMAP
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
#endif`,RT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,CT=`#ifdef USE_ENVMAP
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
#endif`,wT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DT=`#ifdef USE_ENVMAP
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
#endif`,UT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PT=`#ifdef USE_GRADIENTMAP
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
}`,zT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FT=`uniform bool receiveShadow;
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
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qT=`PhysicalMaterial material;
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
#endif`,YT=`struct PhysicalMaterial {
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
}`,WT=`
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
#endif`,ZT=`#if defined( RE_IndirectDiffuse )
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
#endif`,jT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$T=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ib=`#if defined( USE_POINTS_UV )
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
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ob=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ub=`#ifdef USE_MORPHTARGETS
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
#endif`,cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gb=`#ifdef USE_NORMALMAP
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
#endif`,vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_b=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nb=`float getShadowMask() {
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
}`,Lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Pb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,Ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gb=`#ifdef USE_TRANSMISSION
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
#endif`,Vb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`#include <common>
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
}`,tA=`#if DEPTH_PACKING == 3200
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
}`,eA=`#define DISTANCE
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
}`,nA=`#define DISTANCE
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rA=`uniform float scale;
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
}`,sA=`uniform vec3 diffuse;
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
}`,oA=`#include <common>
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
}`,lA=`uniform vec3 diffuse;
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
}`,uA=`#define LAMBERT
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
}`,cA=`#define LAMBERT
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
}`,fA=`#define MATCAP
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
}`,hA=`#define MATCAP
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
}`,dA=`#define NORMAL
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
}`,pA=`#define NORMAL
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
}`,mA=`#define PHONG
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
}`,gA=`#define PHONG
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
}`,vA=`#define STANDARD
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
}`,_A=`#define STANDARD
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
}`,xA=`#define TOON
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
}`,SA=`#define TOON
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
}`,yA=`uniform float size;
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
}`,MA=`uniform vec3 diffuse;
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
}`,EA=`#include <common>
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
}`,TA=`uniform vec3 color;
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
}`,bA=`uniform float rotation;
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
}`,AA=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ZE,alphahash_pars_fragment:jE,alphamap_fragment:KE,alphamap_pars_fragment:QE,alphatest_fragment:JE,alphatest_pars_fragment:$E,aomap_fragment:tT,aomap_pars_fragment:eT,batching_pars_vertex:nT,batching_vertex:iT,begin_vertex:aT,beginnormal_vertex:rT,bsdfs:sT,iridescence_fragment:oT,bumpmap_pars_fragment:lT,clipping_planes_fragment:uT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:fT,clipping_planes_vertex:hT,color_fragment:dT,color_pars_fragment:pT,color_pars_vertex:mT,color_vertex:gT,common:vT,cube_uv_reflection_fragment:_T,defaultnormal_vertex:xT,displacementmap_pars_vertex:ST,displacementmap_vertex:yT,emissivemap_fragment:MT,emissivemap_pars_fragment:ET,colorspace_fragment:TT,colorspace_pars_fragment:bT,envmap_fragment:AT,envmap_common_pars_fragment:RT,envmap_pars_fragment:CT,envmap_pars_vertex:wT,envmap_physical_pars_fragment:HT,envmap_vertex:DT,fog_vertex:UT,fog_pars_vertex:NT,fog_fragment:LT,fog_pars_fragment:OT,gradientmap_pars_fragment:PT,lightmap_pars_fragment:zT,lights_lambert_fragment:IT,lights_lambert_pars_fragment:BT,lights_pars_begin:FT,lights_toon_fragment:GT,lights_toon_pars_fragment:VT,lights_phong_fragment:XT,lights_phong_pars_fragment:kT,lights_physical_fragment:qT,lights_physical_pars_fragment:YT,lights_fragment_begin:WT,lights_fragment_maps:ZT,lights_fragment_end:jT,logdepthbuf_fragment:KT,logdepthbuf_pars_fragment:QT,logdepthbuf_pars_vertex:JT,logdepthbuf_vertex:$T,map_fragment:tb,map_pars_fragment:eb,map_particle_fragment:nb,map_particle_pars_fragment:ib,metalnessmap_fragment:ab,metalnessmap_pars_fragment:rb,morphinstance_vertex:sb,morphcolor_vertex:ob,morphnormal_vertex:lb,morphtarget_pars_vertex:ub,morphtarget_vertex:cb,normal_fragment_begin:fb,normal_fragment_maps:hb,normal_pars_fragment:db,normal_pars_vertex:pb,normal_vertex:mb,normalmap_pars_fragment:gb,clearcoat_normal_fragment_begin:vb,clearcoat_normal_fragment_maps:_b,clearcoat_pars_fragment:xb,iridescence_pars_fragment:Sb,opaque_fragment:yb,packing:Mb,premultiplied_alpha_fragment:Eb,project_vertex:Tb,dithering_fragment:bb,dithering_pars_fragment:Ab,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Cb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Db,shadowmap_vertex:Ub,shadowmask_pars_fragment:Nb,skinbase_vertex:Lb,skinning_pars_vertex:Ob,skinning_vertex:Pb,skinnormal_vertex:zb,specularmap_fragment:Ib,specularmap_pars_fragment:Bb,tonemapping_fragment:Fb,tonemapping_pars_fragment:Hb,transmission_fragment:Gb,transmission_pars_fragment:Vb,uv_pars_fragment:Xb,uv_pars_vertex:kb,uv_vertex:qb,worldpos_vertex:Yb,background_vert:Wb,background_frag:Zb,backgroundCube_vert:jb,backgroundCube_frag:Kb,cube_vert:Qb,cube_frag:Jb,depth_vert:$b,depth_frag:tA,distanceRGBA_vert:eA,distanceRGBA_frag:nA,equirect_vert:iA,equirect_frag:aA,linedashed_vert:rA,linedashed_frag:sA,meshbasic_vert:oA,meshbasic_frag:lA,meshlambert_vert:uA,meshlambert_frag:cA,meshmatcap_vert:fA,meshmatcap_frag:hA,meshnormal_vert:dA,meshnormal_frag:pA,meshphong_vert:mA,meshphong_frag:gA,meshphysical_vert:vA,meshphysical_frag:_A,meshtoon_vert:xA,meshtoon_frag:SA,points_vert:yA,points_frag:MA,shadow_vert:EA,shadow_frag:TA,sprite_vert:bA,sprite_frag:AA},Nt={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},$i={basic:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Wn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Wn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Wn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Wn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Wn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Wn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Wn([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Wn([Nt.lights,Nt.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$i.physical={uniforms:Wn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Tc={r:0,b:0,g:0},jr=new Oa,RA=new on;function CA(o,e,i,s,l,c,d){const h=new Ge(0);let p=c===!0?0:1,v,m,g=null,x=0,y=null;function E(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:e).get(N)),N}function A(P){let N=!1;const q=E(P);q===null?S(h,p):q&&q.isColor&&(S(q,1),N=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?s.buffers.color.setClear(0,0,0,1,d):V==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(P,N){const q=E(N);q&&(q.isCubeTexture||q.mapping===Gc)?(m===void 0&&(m=new ta(new Nl(1,1,1),new Pa({name:"BackgroundCubeMaterial",uniforms:vo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(V,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(m)),jr.copy(N.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),m.material.uniforms.envMap.value=q,m.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(RA.makeRotationFromEuler(jr)),m.material.toneMapped=Ne.getTransfer(q.colorSpace)!==He,(g!==q||x!==q.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,g=q,x=q.version,y=o.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null)):q&&q.isTexture&&(v===void 0&&(v=new ta(new Ll(2,2),new Pa({name:"BackgroundMaterial",uniforms:vo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(v)),v.material.uniforms.t2D.value=q,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.toneMapped=Ne.getTransfer(q.colorSpace)!==He,q.matrixAutoUpdate===!0&&q.updateMatrix(),v.material.uniforms.uvTransform.value.copy(q.matrix),(g!==q||x!==q.version||y!==o.toneMapping)&&(v.material.needsUpdate=!0,g=q,x=q.version,y=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null))}function S(P,N){P.getRGB(Tc,Xx(o)),s.buffers.color.setClear(Tc.r,Tc.g,Tc.b,N,d)}function z(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,N=1){h.set(P),p=N,S(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,S(h,p)},render:A,addToRenderList:M,dispose:z}}function wA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,d=!1;function h(C,H,ut,st,gt){let ht=!1;const W=g(st,ut,H);c!==W&&(c=W,v(c.object)),ht=y(C,st,ut,gt),ht&&E(C,st,ut,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,N(C,H,ut,st),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function p(){return o.createVertexArray()}function v(C){return o.bindVertexArray(C)}function m(C){return o.deleteVertexArray(C)}function g(C,H,ut){const st=ut.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let ht=gt[H.id];ht===void 0&&(ht={},gt[H.id]=ht);let W=ht[st];return W===void 0&&(W=x(p()),ht[st]=W),W}function x(C){const H=[],ut=[],st=[];for(let gt=0;gt<i;gt++)H[gt]=0,ut[gt]=0,st[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ut,attributeDivisors:st,object:C,attributes:{},index:null}}function y(C,H,ut,st){const gt=c.attributes,ht=H.attributes;let W=0;const at=ut.getAttributes();for(const Q in at)if(at[Q].location>=0){const St=gt[Q];let Gt=ht[Q];if(Gt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Gt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Gt=C.instanceColor)),St===void 0||St.attribute!==Gt||Gt&&St.data!==Gt.data)return!0;W++}return c.attributesNum!==W||c.index!==st}function E(C,H,ut,st){const gt={},ht=H.attributes;let W=0;const at=ut.getAttributes();for(const Q in at)if(at[Q].location>=0){let St=ht[Q];St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Gt={};Gt.attribute=St,St&&St.data&&(Gt.data=St.data),gt[Q]=Gt,W++}c.attributes=gt,c.attributesNum=W,c.index=st}function A(){const C=c.newAttributes;for(let H=0,ut=C.length;H<ut;H++)C[H]=0}function M(C){S(C,0)}function S(C,H){const ut=c.newAttributes,st=c.enabledAttributes,gt=c.attributeDivisors;ut[C]=1,st[C]===0&&(o.enableVertexAttribArray(C),st[C]=1),gt[C]!==H&&(o.vertexAttribDivisor(C,H),gt[C]=H)}function z(){const C=c.newAttributes,H=c.enabledAttributes;for(let ut=0,st=H.length;ut<st;ut++)H[ut]!==C[ut]&&(o.disableVertexAttribArray(ut),H[ut]=0)}function P(C,H,ut,st,gt,ht,W){W===!0?o.vertexAttribIPointer(C,H,ut,gt,ht):o.vertexAttribPointer(C,H,ut,st,gt,ht)}function N(C,H,ut,st){A();const gt=st.attributes,ht=ut.getAttributes(),W=H.defaultAttributeValues;for(const at in ht){const Q=ht[at];if(Q.location>=0){let xt=gt[at];if(xt===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const St=xt.normalized,Gt=xt.itemSize,ie=e.get(xt);if(ie===void 0)continue;const be=ie.buffer,w=ie.type,Z=ie.bytesPerElement,pt=w===o.INT||w===o.UNSIGNED_INT||xt.gpuType===Wp;if(xt.isInterleavedBufferAttribute){const lt=xt.data,Tt=lt.stride,Xt=xt.offset;if(lt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Q.locationSize;Dt++)S(Q.location+Dt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<Q.locationSize;Dt++)M(Q.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Dt=0;Dt<Q.locationSize;Dt++)P(Q.location+Dt,Gt/Q.locationSize,w,St,Tt*Z,(Xt+Gt/Q.locationSize*Dt)*Z,pt)}else{if(xt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)S(Q.location+lt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let lt=0;lt<Q.locationSize;lt++)P(Q.location+lt,Gt/Q.locationSize,w,St,Gt*Z,Gt/Q.locationSize*lt*Z,pt)}}else if(W!==void 0){const St=W[at];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}z()}function q(){I();for(const C in s){const H=s[C];for(const ut in H){const st=H[ut];for(const gt in st)m(st[gt].object),delete st[gt];delete H[ut]}delete s[C]}}function V(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const ut in H){const st=H[ut];for(const gt in st)m(st[gt].object),delete st[gt];delete H[ut]}delete s[C.id]}function L(C){for(const H in s){const ut=s[H];if(ut[C.id]===void 0)continue;const st=ut[C.id];for(const gt in st)m(st[gt].object),delete st[gt];delete ut[C.id]}}function I(){D(),d=!0,c!==l&&(c=l,v(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:D,dispose:q,releaseStatesOfGeometry:V,releaseStatesOfProgram:L,initAttributes:A,enableAttribute:M,disableUnusedAttributes:z}}function DA(o,e,i){let s;function l(v){s=v}function c(v,m){o.drawArrays(s,v,m),i.update(m,s,1)}function d(v,m,g){g!==0&&(o.drawArraysInstanced(s,v,m,g),i.update(m,s,g))}function h(v,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,m,0,g);let y=0;for(let E=0;E<g;E++)y+=m[E];i.update(y,s,1)}function p(v,m,g,x){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<v.length;E++)d(v[E],m[E],x[E]);else{y.multiDrawArraysInstancedWEBGL(s,v,0,m,0,x,0,g);let E=0;for(let A=0;A<g;A++)E+=m[A]*x[A];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function UA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(L){return!(L!==Hi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const I=L===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==La&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==wa&&!I)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const m=p(v);m!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",m,"instead."),v=m);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,V=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:v,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:N,vertexTextures:q,maxSamples:V}}function NA(o){const e=this;let i=null,s=0,l=!1,c=!1;const d=new Qr,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||s!==0||l;return l=x,s=g.length,y},this.beginShadows=function(){c=!0,m(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=m(g,x,0)},this.setState=function(g,x,y){const E=g.clippingPlanes,A=g.clipIntersection,M=g.clipShadows,S=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?m(null):v();else{const z=c?0:s,P=z*4;let N=S.clippingState||null;p.value=N,N=m(E,x,P,y);for(let q=0;q!==P;++q)N[q]=i[q];S.clippingState=N,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=z}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(g,x,y,E){const A=g!==null?g.length:0;let M=null;if(A!==0){if(M=p.value,E!==!0||M===null){const S=y+A*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(M===null||M.length<S)&&(M=new Float32Array(S));for(let P=0,N=y;P!==A;++P,N+=4)d.copy(g[P]).applyMatrix4(z,h),d.normal.toArray(M,N),M[N+3]=d.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function LA(o){let e=new WeakMap;function i(d,h){return h===pp?d.mapping=po:h===mp&&(d.mapping=mo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===pp||h===mp)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new UE(p.height);return v.fromEquirectangularTexture(o,d),e.set(d,v),d.addEventListener("dispose",l),i(v.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const lo=4,Q_=[.125,.215,.35,.446,.526,.582],ts=20,Qd=new jx,J_=new Ge;let Jd=null,$d=0,tp=0,ep=!1;const Jr=(1+Math.sqrt(5))/2,so=1/Jr,$_=[new nt(-Jr,so,0),new nt(Jr,so,0),new nt(-so,0,Jr),new nt(so,0,Jr),new nt(0,Jr,-so),new nt(0,Jr,so),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],OA=new nt;class tx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=OA}=c;Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jd,$d,tp),this._renderer.xr.enabled=ep,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:wl,format:Hi,colorSpace:go,depthBuffer:!1},l=ex(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ex(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PA(c)),this._blurMaterial=zA(c,e,i)}return l}_compileMaterial(e){const i=new ta(this._lodPlanes[0],e);this._renderer.compile(i,Qd)}_sceneToCubeUV(e,i,s,l,c){const p=new Ii(90,1,i,s),v=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(J_),g.toneMapping=xr,g.autoClear=!1;const E=new Hx({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),A=new ta(new Nl,E);let M=!1;const S=e.background;S?S.isColor&&(E.color.copy(S),e.background=null,M=!0):(E.color.copy(J_),M=!0);for(let z=0;z<6;z++){const P=z%3;P===0?(p.up.set(0,v[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+m[z],c.y,c.z)):P===1?(p.up.set(0,0,v[z]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+m[z],c.z)):(p.up.set(0,v[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+m[z]));const N=this._cubeSize;bc(l,P*N,z>2?N:0,N,N),g.setRenderTarget(l),M&&g.render(A,p),g.render(e,p)}A.geometry.dispose(),A.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===po||e.mapping===mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nx());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new ta(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;bc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,Qd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=$_[(l-c-1)%$_.length];this._blur(e,c-1,c,d,h)}i.autoClear=s}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const p=this._renderer,v=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new ta(this._lodPlanes[l],v),x=v.uniforms,y=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*ts-1),A=c/E,M=isFinite(c)?1+Math.floor(m*A):ts;M>ts&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ts}`);const S=[];let z=0;for(let L=0;L<ts;++L){const I=L/A,D=Math.exp(-I*I/2);S.push(D),L===0?z+=D:L<M&&(z+=2*D)}for(let L=0;L<S.length;L++)S[L]=S[L]/z;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:P}=this;x.dTheta.value=E,x.mipInt.value=P-s;const N=this._sizeLods[l],q=3*N*(l>P-lo?l-P+lo:0),V=4*(this._cubeSize-N);bc(i,q,V,3*N,2*N),p.setRenderTarget(i),p.render(g,Qd)}}function PA(o){const e=[],i=[],s=[];let l=o;const c=o-lo+1+Q_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-lo?p=Q_[d-o+lo-1]:d===0&&(p=0),s.push(p);const v=1/(h-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,E=6,A=3,M=2,S=1,z=new Float32Array(A*E*y),P=new Float32Array(M*E*y),N=new Float32Array(S*E*y);for(let V=0;V<y;V++){const L=V%3*2/3-1,I=V>2?0:-1,D=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];z.set(D,A*E*V),P.set(x,M*E*V);const C=[V,V,V,V,V,V];N.set(C,S*E*V)}const q=new rs;q.setAttribute("position",new ea(z,A)),q.setAttribute("uv",new ea(P,M)),q.setAttribute("faceIndex",new ea(N,S)),e.push(q),l>lo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ex(o,e,i){const s=new as(o,e,i);return s.texture.mapping=Gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function bc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function zA(o,e,i){const s=new Float32Array(ts),l=new nt(0,1,0);return new Pa({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:am(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function nx(){return new Pa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:am(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function ix(){return new Pa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:am(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function am(){return`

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
	`}function IA(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,v=p===pp||p===mp,m=p===po||p===mo;if(v||m){let g=e.get(h);const x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new tx(o)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return v&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new tx(o)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function l(h){let p=0;const v=6;for(let m=0;m<v;m++)h[m]!==void 0&&p++;return p===v}function c(h){const p=h.target;p.removeEventListener("dispose",c);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function BA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Oc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function FA(o,e,i,s){const l={},c=new WeakMap;function d(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",d),delete l[x.id];const y=c.get(x);y&&(e.remove(y),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(g,x){return l[x.id]===!0||(x.addEventListener("dispose",d),l[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const y in x)e.update(x[y],o.ARRAY_BUFFER)}function v(g){const x=[],y=g.index,E=g.attributes.position;let A=0;if(y!==null){const z=y.array;A=y.version;for(let P=0,N=z.length;P<N;P+=3){const q=z[P+0],V=z[P+1],L=z[P+2];x.push(q,V,V,L,L,q)}}else if(E!==void 0){const z=E.array;A=E.version;for(let P=0,N=z.length/3-1;P<N;P+=3){const q=P+0,V=P+1,L=P+2;x.push(q,V,V,L,L,q)}}else return;const M=new(zx(x)?Vx:Gx)(x,1);M.version=A;const S=c.get(g);S&&e.remove(S),c.set(g,M)}function m(g){const x=c.get(g);if(x){const y=g.index;y!==null&&x.version<y.version&&v(g)}else v(g);return c.get(g)}return{get:h,update:p,getWireframeAttribute:m}}function HA(o,e,i){let s;function l(x){s=x}let c,d;function h(x){c=x.type,d=x.bytesPerElement}function p(x,y){o.drawElements(s,y,c,x*d),i.update(y,s,1)}function v(x,y,E){E!==0&&(o.drawElementsInstanced(s,y,c,x*d,E),i.update(y,s,E))}function m(x,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,x,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,s,1)}function g(x,y,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)v(x[S]/d,y[S],A[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,c,x,0,A,0,E);let S=0;for(let z=0;z<E;z++)S+=y[z]*A[z];i.update(S,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=v,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function GA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function VA(o,e,i){const s=new WeakMap,l=new sn;function c(d,h,p){const v=d.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let x=s.get(h);if(x===void 0||x.count!==g){let C=function(){I.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let N=0;E===!0&&(N=1),A===!0&&(N=2),M===!0&&(N=3);let q=h.attributes.position.count*N,V=1;q>e.maxTextureSize&&(V=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const L=new Float32Array(q*V*4*g),I=new Ix(L,q,V,g);I.type=wa,I.needsUpdate=!0;const D=N*4;for(let H=0;H<g;H++){const ut=S[H],st=z[H],gt=P[H],ht=q*V*4*H;for(let W=0;W<ut.count;W++){const at=W*D;E===!0&&(l.fromBufferAttribute(ut,W),L[ht+at+0]=l.x,L[ht+at+1]=l.y,L[ht+at+2]=l.z,L[ht+at+3]=0),A===!0&&(l.fromBufferAttribute(st,W),L[ht+at+4]=l.x,L[ht+at+5]=l.y,L[ht+at+6]=l.z,L[ht+at+7]=0),M===!0&&(l.fromBufferAttribute(gt,W),L[ht+at+8]=l.x,L[ht+at+9]=l.y,L[ht+at+10]=l.z,L[ht+at+11]=gt.itemSize===4?l.w:1)}}x={count:g,texture:I,size:new Te(q,V)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<v.length;M++)E+=v[M];const A=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function XA(o,e,i,s){let l=new WeakMap;function c(p){const v=s.render.frame,m=p.geometry,g=e.get(p,m);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==v&&(x.update(),l.set(x,v))}return g}function d(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:c,dispose:d}}const Qx=new Pn,ax=new Zx(1,1),Jx=new Ix,$x=new dE,tS=new qx,rx=[],sx=[],ox=new Float32Array(16),lx=new Float32Array(9),ux=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=rx[l];if(c===void 0&&(c=new Float32Array(l),rx[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Xc(o,e){let i=sx[e];i===void 0&&(i=new Int32Array(e),sx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function kA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function YA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function WA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function ZA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;ux.set(s),o.uniformMatrix2fv(this.addr,!1,ux),_n(i,s)}}function jA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;lx.set(s),o.uniformMatrix3fv(this.addr,!1,lx),_n(i,s)}}function KA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,s))return;ox.set(s),o.uniformMatrix4fv(this.addr,!1,ox),_n(i,s)}}function QA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function t2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function e2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function n2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function a2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function r2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(ax.compareFunction=Px,c=ax):c=Qx,i.setTexture2D(e||c,l)}function s2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||$x,l)}function o2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||tS,l)}function l2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Jx,l)}function u2(o){switch(o){case 5126:return kA;case 35664:return qA;case 35665:return YA;case 35666:return WA;case 35674:return ZA;case 35675:return jA;case 35676:return KA;case 5124:case 35670:return QA;case 35667:case 35671:return JA;case 35668:case 35672:return $A;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return l2}}function c2(o,e){o.uniform1fv(this.addr,e)}function f2(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function h2(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function d2(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function p2(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function m2(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function g2(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function v2(o,e){o.uniform1iv(this.addr,e)}function _2(o,e){o.uniform2iv(this.addr,e)}function x2(o,e){o.uniform3iv(this.addr,e)}function S2(o,e){o.uniform4iv(this.addr,e)}function y2(o,e){o.uniform1uiv(this.addr,e)}function M2(o,e){o.uniform2uiv(this.addr,e)}function E2(o,e){o.uniform3uiv(this.addr,e)}function T2(o,e){o.uniform4uiv(this.addr,e)}function b2(o,e,i){const s=this.cache,l=e.length,c=Xc(i,l);vn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Qx,c[d])}function A2(o,e,i){const s=this.cache,l=e.length,c=Xc(i,l);vn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||$x,c[d])}function R2(o,e,i){const s=this.cache,l=e.length,c=Xc(i,l);vn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||tS,c[d])}function C2(o,e,i){const s=this.cache,l=e.length,c=Xc(i,l);vn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Jx,c[d])}function w2(o){switch(o){case 5126:return c2;case 35664:return f2;case 35665:return h2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return S2;case 5125:return y2;case 36294:return M2;case 36295:return E2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}class D2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=u2(i.type)}}class U2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=w2(i.type)}}class N2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const np=/(\w+)(\])?(\[|\.)?/g;function cx(o,e){o.seq.push(e),o.map[e.id]=e}function L2(o,e,i){const s=o.name,l=s.length;for(np.lastIndex=0;;){const c=np.exec(s),d=np.lastIndex;let h=c[1];const p=c[2]==="]",v=c[3];if(p&&(h=h|0),v===void 0||v==="["&&d+2===l){cx(i,v===void 0?new D2(h,o,e):new U2(h,o,e));break}else{let g=i.map[h];g===void 0&&(g=new N2(h),cx(i,g)),i=g}}}class Pc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);L2(c,d,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function fx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const O2=37297;let P2=0;function z2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const hx=new fe;function I2(o){Ne._getMatrix(hx,Ne.workingColorSpace,o);const e=`mat3( ${hx.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case zc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function dx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+z2(o.getShaderSource(e),d)}else return l}function B2(o,e){const i=I2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function F2(o,e){let i;switch(e){case E1:i="Linear";break;case T1:i="Reinhard";break;case b1:i="Cineon";break;case A1:i="ACESFilmic";break;case C1:i="AgX";break;case w1:i="Neutral";break;case R1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ac=new nt;function H2(){Ne.getLuminanceCoefficients(Ac);const o=Ac.x.toFixed(4),e=Ac.y.toFixed(4),i=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function V2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function X2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function xl(o){return o!==""}function px(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(k2,Y2)}const q2=new Map;function Y2(o,e){let i=he[e];if(i===void 0){const s=q2.get(e);if(s!==void 0)i=he[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return kp(i)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(o){return o.replace(W2,Z2)}function Z2(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function vx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Mx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===n1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function K2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function J2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ex:e="ENVMAP_BLENDING_MULTIPLY";break;case y1:e="ENVMAP_BLENDING_MIX";break;case M1:e="ENVMAP_BLENDING_ADD";break}return e}function $2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function tR(o,e,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=j2(i),v=K2(i),m=Q2(i),g=J2(i),x=$2(i),y=G2(i),E=V2(c),A=l.createProgram();let M,S,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),S.length>0&&(S+=`
`)):(M=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),S=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==xr?"#define TONE_MAPPING":"",i.toneMapping!==xr?he.tonemapping_pars_fragment:"",i.toneMapping!==xr?F2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,B2("linearToOutputTexel",i.outputColorSpace),H2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),d=kp(d),d=px(d,i),d=mx(d,i),h=kp(h),h=px(h,i),h=mx(h,i),d=gx(d),h=gx(h),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=z+M+d,N=z+S+h,q=fx(l,l.VERTEX_SHADER,P),V=fx(l,l.FRAGMENT_SHADER,N);l.attachShader(A,q),l.attachShader(A,V),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function L(H){if(o.debug.checkShaderErrors){const ut=l.getProgramInfoLog(A).trim(),st=l.getShaderInfoLog(q).trim(),gt=l.getShaderInfoLog(V).trim();let ht=!0,W=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,q,V);else{const at=dx(l,q,"vertex"),Q=dx(l,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ut+`
`+at+`
`+Q)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(st===""||gt==="")&&(W=!1);W&&(H.diagnostics={runnable:ht,programLog:ut,vertexShader:{log:st,prefix:M},fragmentShader:{log:gt,prefix:S}})}l.deleteShader(q),l.deleteShader(V),I=new Pc(l,A),D=X2(l,A)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,O2)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=P2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=q,this.fragmentShader=V,this}let eR=0;class nR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new iR(e),i.set(e,s)),s}}class iR{constructor(e){this.id=eR++,this.code=e,this.usedTimes=0}}function aR(o,e,i,s,l,c,d){const h=new Bx,p=new nR,v=new Set,m=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return v.add(D),D===0?"uv":`uv${D}`}function M(D,C,H,ut,st){const gt=ut.fog,ht=st.geometry,W=D.isMeshStandardMaterial?ut.environment:null,at=(D.isMeshStandardMaterial?i:e).get(D.envMap||W),Q=at&&at.mapping===Gc?at.image.height:null,xt=E[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const St=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Gt=St!==void 0?St.length:0;let ie=0;ht.morphAttributes.position!==void 0&&(ie=1),ht.morphAttributes.normal!==void 0&&(ie=2),ht.morphAttributes.color!==void 0&&(ie=3);let be,w,Z,pt;if(xt){const Ae=$i[xt];be=Ae.vertexShader,w=Ae.fragmentShader}else be=D.vertexShader,w=D.fragmentShader,p.update(D),Z=p.getVertexShaderID(D),pt=p.getFragmentShaderID(D);const lt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Xt=st.isInstancedMesh===!0,Dt=st.isBatchedMesh===!0,At=!!D.map,Bt=!!D.matcap,re=!!at,F=!!D.aoMap,pn=!!D.lightMap,se=!!D.bumpMap,Qt=!!D.normalMap,Ct=!!D.displacementMap,Se=!!D.emissiveMap,qt=!!D.metalnessMap,U=!!D.roughnessMap,b=D.anisotropy>0,tt=D.clearcoat>0,mt=D.dispersion>0,_t=D.iridescence>0,dt=D.sheen>0,Yt=D.transmission>0,Lt=b&&!!D.anisotropyMap,Pt=tt&&!!D.clearcoatMap,ge=tt&&!!D.clearcoatNormalMap,Mt=tt&&!!D.clearcoatRoughnessMap,Vt=_t&&!!D.iridescenceMap,$t=_t&&!!D.iridescenceThicknessMap,ee=dt&&!!D.sheenColorMap,Ht=dt&&!!D.sheenRoughnessMap,pe=!!D.specularMap,le=!!D.specularColorMap,Be=!!D.specularIntensityMap,G=Yt&&!!D.transmissionMap,zt=Yt&&!!D.thicknessMap,ot=!!D.gradientMap,vt=!!D.alphaMap,Ot=D.alphaTest>0,It=!!D.alphaHash,oe=!!D.extensions;let Qe=xr;D.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const xn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:be,fragmentShader:w,defines:D.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:Dt,batchingColor:Dt&&st._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&st.instanceColor!==null,instancingMorph:Xt&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:go,alphaToCoverage:!!D.alphaToCoverage,map:At,matcap:Bt,envMap:re,envMapMode:re&&at.mapping,envMapCubeUVHeight:Q,aoMap:F,lightMap:pn,bumpMap:se,normalMap:Qt,displacementMap:x&&Ct,emissiveMap:Se,normalMapObjectSpace:Qt&&D.normalMapType===O1,normalMapTangentSpace:Qt&&D.normalMapType===L1,metalnessMap:qt,roughnessMap:U,anisotropy:b,anisotropyMap:Lt,clearcoat:tt,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:_t,iridescenceMap:Vt,iridescenceThicknessMap:$t,sheen:dt,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:pe,specularColorMap:le,specularIntensityMap:Be,transmission:Yt,transmissionMap:G,thicknessMap:zt,gradientMap:ot,opaque:D.transparent===!1&&D.blending===co&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:It,combine:D.combine,mapUv:At&&A(D.map.channel),aoMapUv:F&&A(D.aoMap.channel),lightMapUv:pn&&A(D.lightMap.channel),bumpMapUv:se&&A(D.bumpMap.channel),normalMapUv:Qt&&A(D.normalMap.channel),displacementMapUv:Ct&&A(D.displacementMap.channel),emissiveMapUv:Se&&A(D.emissiveMap.channel),metalnessMapUv:qt&&A(D.metalnessMap.channel),roughnessMapUv:U&&A(D.roughnessMap.channel),anisotropyMapUv:Lt&&A(D.anisotropyMap.channel),clearcoatMapUv:Pt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:ge&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&A(D.sheenRoughnessMap.channel),specularMapUv:pe&&A(D.specularMap.channel),specularColorMapUv:le&&A(D.specularColorMap.channel),specularIntensityMapUv:Be&&A(D.specularIntensityMap.channel),transmissionMapUv:G&&A(D.transmissionMap.channel),thicknessMapUv:zt&&A(D.thicknessMap.channel),alphaMapUv:vt&&A(D.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Qt||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ht.attributes.uv&&(At||vt),fog:!!gt,useFog:D.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:At&&D.map.isVideoTexture===!0&&Ne.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:Se&&D.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ra,flipSided:D.side===ii,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xn.vertexUv1s=v.has(1),xn.vertexUv2s=v.has(2),xn.vertexUv3s=v.has(3),v.clear(),xn}function S(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(z(C,D),P(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function z(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function P(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function N(D){const C=E[D.type];let H;if(C){const ut=$i[C];H=RE.clone(ut.uniforms)}else H=D.uniforms;return H}function q(D,C){let H;for(let ut=0,st=m.length;ut<st;ut++){const gt=m[ut];if(gt.cacheKey===C){H=gt,++H.usedTimes;break}}return H===void 0&&(H=new tR(o,C,D,c),m.push(H)),H}function V(D){if(--D.usedTimes===0){const C=m.indexOf(D);m[C]=m[m.length-1],m.pop(),D.destroy()}}function L(D){p.remove(D)}function I(){p.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:N,acquireProgram:q,releaseProgram:V,releaseShaderCache:L,programs:m,dispose:I}}function rR(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function sR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function _x(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xx(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(g,x,y,E,A,M){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:x,material:y,groupOrder:E,renderOrder:g.renderOrder,z:A,group:M},o[e]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=y,S.groupOrder=E,S.renderOrder=g.renderOrder,S.z=A,S.group=M),e++,S}function h(g,x,y,E,A,M){const S=d(g,x,y,E,A,M);y.transmission>0?s.push(S):y.transparent===!0?l.push(S):i.push(S)}function p(g,x,y,E,A,M){const S=d(g,x,y,E,A,M);y.transmission>0?s.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function v(g,x){i.length>1&&i.sort(g||sR),s.length>1&&s.sort(x||_x),l.length>1&&l.sort(x||_x)}function m(){for(let g=e,x=o.length;g<x;g++){const y=o[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:m,sort:v}}function oR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let d;return c===void 0?(d=new xx,o.set(s,[d])):l>=c.length?(d=new xx,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function lR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new Ge};break;case"SpotLight":i={position:new nt,direction:new nt,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function uR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let cR=0;function fR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function hR(o){const e=new lR,i=uR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new nt);const l=new nt,c=new on,d=new on;function h(v){let m=0,g=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let y=0,E=0,A=0,M=0,S=0,z=0,P=0,N=0,q=0,V=0,L=0;v.sort(fR);for(let D=0,C=v.length;D<C;D++){const H=v[D],ut=H.color,st=H.intensity,gt=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)m+=ut.r*st,g+=ut.g*st,x+=ut.b*st;else if(H.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(H.sh.coefficients[W],st);L++}else if(H.isDirectionalLight){const W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const at=H.shadow,Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.directionalShadow[y]=Q,s.directionalShadowMap[y]=ht,s.directionalShadowMatrix[y]=H.shadow.matrix,z++}s.directional[y]=W,y++}else if(H.isSpotLight){const W=e.get(H);W.position.setFromMatrixPosition(H.matrixWorld),W.color.copy(ut).multiplyScalar(st),W.distance=gt,W.coneCos=Math.cos(H.angle),W.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),W.decay=H.decay,s.spot[A]=W;const at=H.shadow;if(H.map&&(s.spotLightMap[q]=H.map,q++,at.updateMatrices(H),H.castShadow&&V++),s.spotLightMatrix[A]=at.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.spotShadow[A]=Q,s.spotShadowMap[A]=ht,N++}A++}else if(H.isRectAreaLight){const W=e.get(H);W.color.copy(ut).multiplyScalar(st),W.halfWidth.set(H.width*.5,0,0),W.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=W,M++}else if(H.isPointLight){const W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),W.distance=H.distance,W.decay=H.decay,H.castShadow){const at=H.shadow,Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,s.pointShadow[E]=Q,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=H.shadow.matrix,P++}s.point[E]=W,E++}else if(H.isHemisphereLight){const W=e.get(H);W.skyColor.copy(H.color).multiplyScalar(st),W.groundColor.copy(H.groundColor).multiplyScalar(st),s.hemi[S]=W,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=g,s.ambient[2]=x;const I=s.hash;(I.directionalLength!==y||I.pointLength!==E||I.spotLength!==A||I.rectAreaLength!==M||I.hemiLength!==S||I.numDirectionalShadows!==z||I.numPointShadows!==P||I.numSpotShadows!==N||I.numSpotMaps!==q||I.numLightProbes!==L)&&(s.directional.length=y,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=N+q-V,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=V,s.numLightProbes=L,I.directionalLength=y,I.pointLength=E,I.spotLength=A,I.rectAreaLength=M,I.hemiLength=S,I.numDirectionalShadows=z,I.numPointShadows=P,I.numSpotShadows=N,I.numSpotMaps=q,I.numLightProbes=L,s.version=cR++)}function p(v,m){let g=0,x=0,y=0,E=0,A=0;const M=m.matrixWorldInverse;for(let S=0,z=v.length;S<z;S++){const P=v[S];if(P.isDirectionalLight){const N=s.directional[g];N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),g++}else if(P.isSpotLight){const N=s.spot[y];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),y++}else if(P.isRectAreaLight){const N=s.rectArea[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),d.identity(),c.copy(P.matrixWorld),c.premultiply(M),d.extractRotation(c),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),E++}else if(P.isPointLight){const N=s.point[x];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),x++}else if(P.isHemisphereLight){const N=s.hemi[A];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(M),A++}}}return{setup:h,setupView:p,state:s}}function Sx(o){const e=new hR(o),i=[],s=[];function l(m){v.camera=m,i.length=0,s.length=0}function c(m){i.push(m)}function d(m){s.push(m)}function h(){e.setup(i)}function p(m){e.setupView(i,m)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:v,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function dR(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new Sx(o),e.set(l,[h])):c>=d.length?(h=new Sx(o),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const pR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mR=`uniform sampler2D shadow_pass;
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
}`;function gR(o,e,i){let s=new Yx;const l=new Te,c=new Te,d=new sn,h=new BE({depthPacking:N1}),p=new FE,v={},m=i.maxTextureSize,g={[Sr]:ii,[ii]:Sr,[Ra]:Ra},x=new Pa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:pR,fragmentShader:mR}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new rs;E.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new ta(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mx;let S=this.type;this.render=function(V,L,I){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||V.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(_r),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const st=S!==ba&&this.type===ba,gt=S===ba&&this.type!==ba;for(let ht=0,W=V.length;ht<W;ht++){const at=V[ht],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const xt=Q.getFrameExtents();if(l.multiply(xt),c.copy(Q.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/xt.x),l.x=c.x*xt.x,Q.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/xt.y),l.y=c.y*xt.y,Q.mapSize.y=c.y)),Q.map===null||st===!0||gt===!0){const Gt=this.type!==ba?{minFilter:pi,magFilter:pi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new as(l.x,l.y,Gt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Gt=0;Gt<St;Gt++){const ie=Q.getViewport(Gt);d.set(c.x*ie.x,c.y*ie.y,c.x*ie.z,c.y*ie.w),ut.viewport(d),Q.updateMatrices(at,Gt),s=Q.getFrustum(),N(L,I,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===ba&&z(Q,I),Q.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(D,C,H)};function z(V,L){const I=e.update(A);x.defines.VSM_SAMPLES!==V.blurSamples&&(x.defines.VSM_SAMPLES=V.blurSamples,y.defines.VSM_SAMPLES=V.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new as(l.x,l.y)),x.uniforms.shadow_pass.value=V.map.texture,x.uniforms.resolution.value=V.mapSize,x.uniforms.radius.value=V.radius,o.setRenderTarget(V.mapPass),o.clear(),o.renderBufferDirect(L,null,I,x,A,null),y.uniforms.shadow_pass.value=V.mapPass.texture,y.uniforms.resolution.value=V.mapSize,y.uniforms.radius.value=V.radius,o.setRenderTarget(V.map),o.clear(),o.renderBufferDirect(L,null,I,y,A,null)}function P(V,L,I,D){let C=null;const H=I.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(H!==void 0)C=H;else if(C=I.isPointLight===!0?p:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const ut=C.uuid,st=L.uuid;let gt=v[ut];gt===void 0&&(gt={},v[ut]=gt);let ht=gt[st];ht===void 0&&(ht=C.clone(),gt[st]=ht,L.addEventListener("dispose",q)),C=ht}if(C.visible=L.visible,C.wireframe=L.wireframe,D===ba?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:g[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ut=o.properties.get(C);ut.light=I}return C}function N(V,L,I,D,C){if(V.visible===!1)return;if(V.layers.test(L.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&C===ba)&&(!V.frustumCulled||s.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,V.matrixWorld);const st=e.update(V),gt=V.material;if(Array.isArray(gt)){const ht=st.groups;for(let W=0,at=ht.length;W<at;W++){const Q=ht[W],xt=gt[Q.materialIndex];if(xt&&xt.visible){const St=P(V,xt,D,C);V.onBeforeShadow(o,V,L,I,st,St,Q),o.renderBufferDirect(I,null,st,St,V,Q),V.onAfterShadow(o,V,L,I,st,St,Q)}}}else if(gt.visible){const ht=P(V,gt,D,C);V.onBeforeShadow(o,V,L,I,st,ht,null),o.renderBufferDirect(I,null,st,ht,V,null),V.onAfterShadow(o,V,L,I,st,ht,null)}}const ut=V.children;for(let st=0,gt=ut.length;st<gt;st++)N(ut[st],L,I,D,C)}function q(V){V.target.removeEventListener("dispose",q);for(const I in v){const D=v[I],C=V.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const vR={[op]:lp,[up]:hp,[cp]:dp,[ho]:fp,[lp]:op,[hp]:up,[dp]:cp,[fp]:ho};function _R(o,e){function i(){let G=!1;const zt=new sn;let ot=null;const vt=new sn(0,0,0,0);return{setMask:function(Ot){ot!==Ot&&!G&&(o.colorMask(Ot,Ot,Ot,Ot),ot=Ot)},setLocked:function(Ot){G=Ot},setClear:function(Ot,It,oe,Qe,xn){xn===!0&&(Ot*=Qe,It*=Qe,oe*=Qe),zt.set(Ot,It,oe,Qe),vt.equals(zt)===!1&&(o.clearColor(Ot,It,oe,Qe),vt.copy(zt))},reset:function(){G=!1,ot=null,vt.set(-1,0,0,0)}}}function s(){let G=!1,zt=!1,ot=null,vt=null,Ot=null;return{setReversed:function(It){if(zt!==It){const oe=e.get("EXT_clip_control");It?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),zt=It;const Qe=Ot;Ot=null,this.setClear(Qe)}},getReversed:function(){return zt},setTest:function(It){It?lt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(It){ot!==It&&!G&&(o.depthMask(It),ot=It)},setFunc:function(It){if(zt&&(It=vR[It]),vt!==It){switch(It){case op:o.depthFunc(o.NEVER);break;case lp:o.depthFunc(o.ALWAYS);break;case up:o.depthFunc(o.LESS);break;case ho:o.depthFunc(o.LEQUAL);break;case cp:o.depthFunc(o.EQUAL);break;case fp:o.depthFunc(o.GEQUAL);break;case hp:o.depthFunc(o.GREATER);break;case dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){G=It},setClear:function(It){Ot!==It&&(zt&&(It=1-It),o.clearDepth(It),Ot=It)},reset:function(){G=!1,ot=null,vt=null,Ot=null,zt=!1}}}function l(){let G=!1,zt=null,ot=null,vt=null,Ot=null,It=null,oe=null,Qe=null,xn=null;return{setTest:function(Ae){G||(Ae?lt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){zt!==Ae&&!G&&(o.stencilMask(Ae),zt=Ae)},setFunc:function(Ae,je,Sn){(ot!==Ae||vt!==je||Ot!==Sn)&&(o.stencilFunc(Ae,je,Sn),ot=Ae,vt=je,Ot=Sn)},setOp:function(Ae,je,Sn){(It!==Ae||oe!==je||Qe!==Sn)&&(o.stencilOp(Ae,je,Sn),It=Ae,oe=je,Qe=Sn)},setLocked:function(Ae){G=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){G=!1,zt=null,ot=null,vt=null,Ot=null,It=null,oe=null,Qe=null,xn=null}}}const c=new i,d=new s,h=new l,p=new WeakMap,v=new WeakMap;let m={},g={},x=new WeakMap,y=[],E=null,A=!1,M=null,S=null,z=null,P=null,N=null,q=null,V=null,L=new Ge(0,0,0),I=0,D=!1,C=null,H=null,ut=null,st=null,gt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,at=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=at>=2);let xt=null,St={};const Gt=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),be=new sn().fromArray(Gt),w=new sn().fromArray(ie);function Z(G,zt,ot,vt){const Ot=new Uint8Array(4),It=o.createTexture();o.bindTexture(G,It),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ot;oe++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(zt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return It}const pt={};pt[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),lt(o.DEPTH_TEST),d.setFunc(ho),se(!1),Qt(M_),lt(o.CULL_FACE),F(_r);function lt(G){m[G]!==!0&&(o.enable(G),m[G]=!0)}function Tt(G){m[G]!==!1&&(o.disable(G),m[G]=!1)}function Xt(G,zt){return g[G]!==zt?(o.bindFramebuffer(G,zt),g[G]=zt,G===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=zt),G===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(G,zt){let ot=y,vt=!1;if(G){ot=x.get(zt),ot===void 0&&(ot=[],x.set(zt,ot));const Ot=G.textures;if(ot.length!==Ot.length||ot[0]!==o.COLOR_ATTACHMENT0){for(let It=0,oe=Ot.length;It<oe;It++)ot[It]=o.COLOR_ATTACHMENT0+It;ot.length=Ot.length,vt=!0}}else ot[0]!==o.BACK&&(ot[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ot)}function At(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const Bt={[$r]:o.FUNC_ADD,[a1]:o.FUNC_SUBTRACT,[r1]:o.FUNC_REVERSE_SUBTRACT};Bt[s1]=o.MIN,Bt[o1]=o.MAX;const re={[l1]:o.ZERO,[u1]:o.ONE,[c1]:o.SRC_COLOR,[rp]:o.SRC_ALPHA,[g1]:o.SRC_ALPHA_SATURATE,[p1]:o.DST_COLOR,[h1]:o.DST_ALPHA,[f1]:o.ONE_MINUS_SRC_COLOR,[sp]:o.ONE_MINUS_SRC_ALPHA,[m1]:o.ONE_MINUS_DST_COLOR,[d1]:o.ONE_MINUS_DST_ALPHA,[v1]:o.CONSTANT_COLOR,[_1]:o.ONE_MINUS_CONSTANT_COLOR,[x1]:o.CONSTANT_ALPHA,[S1]:o.ONE_MINUS_CONSTANT_ALPHA};function F(G,zt,ot,vt,Ot,It,oe,Qe,xn,Ae){if(G===_r){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(lt(o.BLEND),A=!0),G!==i1){if(G!==M||Ae!==D){if((S!==$r||N!==$r)&&(o.blendEquation(o.FUNC_ADD),S=$r,N=$r),Ae)switch(G){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case E_:o.blendFunc(o.ONE,o.ONE);break;case T_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case E_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case T_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}z=null,P=null,q=null,V=null,L.set(0,0,0),I=0,M=G,D=Ae}return}Ot=Ot||zt,It=It||ot,oe=oe||vt,(zt!==S||Ot!==N)&&(o.blendEquationSeparate(Bt[zt],Bt[Ot]),S=zt,N=Ot),(ot!==z||vt!==P||It!==q||oe!==V)&&(o.blendFuncSeparate(re[ot],re[vt],re[It],re[oe]),z=ot,P=vt,q=It,V=oe),(Qe.equals(L)===!1||xn!==I)&&(o.blendColor(Qe.r,Qe.g,Qe.b,xn),L.copy(Qe),I=xn),M=G,D=!1}function pn(G,zt){G.side===Ra?Tt(o.CULL_FACE):lt(o.CULL_FACE);let ot=G.side===ii;zt&&(ot=!ot),se(ot),G.blending===co&&G.transparent===!1?F(_r):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),c.setMask(G.colorWrite);const vt=G.stencilWrite;h.setTest(vt),vt&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Se(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function Qt(G){G!==t1?(lt(o.CULL_FACE),G!==H&&(G===M_?o.cullFace(o.BACK):G===e1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),H=G}function Ct(G){G!==ut&&(W&&o.lineWidth(G),ut=G)}function Se(G,zt,ot){G?(lt(o.POLYGON_OFFSET_FILL),(st!==zt||gt!==ot)&&(o.polygonOffset(zt,ot),st=zt,gt=ot)):Tt(o.POLYGON_OFFSET_FILL)}function qt(G){G?lt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function U(G){G===void 0&&(G=o.TEXTURE0+ht-1),xt!==G&&(o.activeTexture(G),xt=G)}function b(G,zt,ot){ot===void 0&&(xt===null?ot=o.TEXTURE0+ht-1:ot=xt);let vt=St[ot];vt===void 0&&(vt={type:void 0,texture:void 0},St[ot]=vt),(vt.type!==G||vt.texture!==zt)&&(xt!==ot&&(o.activeTexture(ot),xt=ot),o.bindTexture(G,zt||pt[G]),vt.type=G,vt.texture=zt)}function tt(){const G=St[xt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function mt(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(G){be.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),be.copy(G))}function Ht(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function pe(G,zt){let ot=v.get(zt);ot===void 0&&(ot=new WeakMap,v.set(zt,ot));let vt=ot.get(G);vt===void 0&&(vt=o.getUniformBlockIndex(zt,G.name),ot.set(G,vt))}function le(G,zt){const vt=v.get(zt).get(G);p.get(zt)!==vt&&(o.uniformBlockBinding(zt,vt,G.__bindingPointIndex),p.set(zt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),m={},xt=null,St={},g={},x=new WeakMap,y=[],E=null,A=!1,M=null,S=null,z=null,P=null,N=null,q=null,V=null,L=new Ge(0,0,0),I=0,D=!1,C=null,H=null,ut=null,st=null,gt=null,be.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:lt,disable:Tt,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:At,setBlending:F,setMaterial:pn,setFlipSided:se,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:Se,setScissorTest:qt,activeTexture:U,bindTexture:b,unbindTexture:tt,compressedTexImage2D:mt,compressedTexImage3D:_t,texImage2D:Vt,texImage3D:$t,updateUBOMapping:pe,uniformBlockBinding:le,texStorage2D:ge,texStorage3D:Mt,texSubImage2D:dt,texSubImage3D:Yt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:ee,viewport:Ht,reset:Be}}function xR(o,e,i,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Te,m=new WeakMap;let g;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,b){return y?new OffscreenCanvas(U,b):Cl("canvas")}function A(U,b,tt){let mt=1;const _t=qt(U);if((_t.width>tt||_t.height>tt)&&(mt=tt/Math.max(_t.width,_t.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(mt*_t.width),Yt=Math.floor(mt*_t.height);g===void 0&&(g=E(dt,Yt));const Lt=b?E(dt,Yt):g;return Lt.width=dt,Lt.height=Yt,Lt.getContext("2d").drawImage(U,0,0,dt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+dt+"x"+Yt+")."),Lt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function M(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,b,tt,mt,_t=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=b;if(b===o.RED&&(tt===o.FLOAT&&(dt=o.R32F),tt===o.HALF_FLOAT&&(dt=o.R16F),tt===o.UNSIGNED_BYTE&&(dt=o.R8)),b===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.R8UI),tt===o.UNSIGNED_SHORT&&(dt=o.R16UI),tt===o.UNSIGNED_INT&&(dt=o.R32UI),tt===o.BYTE&&(dt=o.R8I),tt===o.SHORT&&(dt=o.R16I),tt===o.INT&&(dt=o.R32I)),b===o.RG&&(tt===o.FLOAT&&(dt=o.RG32F),tt===o.HALF_FLOAT&&(dt=o.RG16F),tt===o.UNSIGNED_BYTE&&(dt=o.RG8)),b===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),tt===o.UNSIGNED_INT&&(dt=o.RG32UI),tt===o.BYTE&&(dt=o.RG8I),tt===o.SHORT&&(dt=o.RG16I),tt===o.INT&&(dt=o.RG32I)),b===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),tt===o.UNSIGNED_INT&&(dt=o.RGB32UI),tt===o.BYTE&&(dt=o.RGB8I),tt===o.SHORT&&(dt=o.RGB16I),tt===o.INT&&(dt=o.RGB32I)),b===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),tt===o.BYTE&&(dt=o.RGBA8I),tt===o.SHORT&&(dt=o.RGBA16I),tt===o.INT&&(dt=o.RGBA32I)),b===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),b===o.RGBA){const Yt=_t?zc:Ne.getTransfer(mt);tt===o.FLOAT&&(dt=o.RGBA32F),tt===o.HALF_FLOAT&&(dt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(dt=Yt===He?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function N(U,b){let tt;return U?b===null||b===is||b===Tl?tt=o.DEPTH24_STENCIL8:b===wa?tt=o.DEPTH32F_STENCIL8:b===El&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===is||b===Tl?tt=o.DEPTH_COMPONENT24:b===wa?tt=o.DEPTH_COMPONENT32F:b===El&&(tt=o.DEPTH_COMPONENT16),tt}function q(U,b){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==pi&&U.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function V(U){const b=U.target;b.removeEventListener("dispose",V),I(b),b.isVideoTexture&&m.delete(b)}function L(U){const b=U.target;b.removeEventListener("dispose",L),C(b)}function I(U){const b=s.get(U);if(b.__webglInit===void 0)return;const tt=U.source,mt=x.get(tt);if(mt){const _t=mt[b.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&D(U),Object.keys(mt).length===0&&x.delete(tt)}s.remove(U)}function D(U){const b=s.get(U);o.deleteTexture(b.__webglTexture);const tt=U.source,mt=x.get(tt);delete mt[b.__cacheKey],d.memory.textures--}function C(U){const b=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(b.__webglFramebuffer[mt]))for(let _t=0;_t<b.__webglFramebuffer[mt].length;_t++)o.deleteFramebuffer(b.__webglFramebuffer[mt][_t]);else o.deleteFramebuffer(b.__webglFramebuffer[mt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let mt=0;mt<b.__webglFramebuffer.length;mt++)o.deleteFramebuffer(b.__webglFramebuffer[mt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let mt=0;mt<b.__webglColorRenderbuffer.length;mt++)b.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[mt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const tt=U.textures;for(let mt=0,_t=tt.length;mt<_t;mt++){const dt=s.get(tt[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),d.memory.textures--),s.remove(tt[mt])}s.remove(U)}let H=0;function ut(){H=0}function st(){const U=H;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),H+=1,U}function gt(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function ht(U,b){const tt=s.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(tt,U,b);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+b)}function W(U,b){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+b)}function at(U,b){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,b);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+b)}function Q(U,b){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){Z(tt,U,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+b)}const xt={[gp]:o.REPEAT,[Fi]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},St={[pi]:o.NEAREST,[D1]:o.NEAREST_MIPMAP_NEAREST,[ic]:o.NEAREST_MIPMAP_LINEAR,[Kn]:o.LINEAR,[Ad]:o.LINEAR_MIPMAP_NEAREST,[vr]:o.LINEAR_MIPMAP_LINEAR},Gt={[P1]:o.NEVER,[G1]:o.ALWAYS,[z1]:o.LESS,[Px]:o.LEQUAL,[I1]:o.EQUAL,[H1]:o.GEQUAL,[B1]:o.GREATER,[F1]:o.NOTEQUAL};function ie(U,b){if(b.type===wa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===Ad||b.magFilter===ic||b.magFilter===vr||b.minFilter===Kn||b.minFilter===Ad||b.minFilter===ic||b.minFilter===vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,xt[b.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,xt[b.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,xt[b.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pi||b.minFilter!==ic&&b.minFilter!==vr||b.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function be(U,b){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",V));const mt=b.source;let _t=x.get(mt);_t===void 0&&(_t={},x.set(mt,_t));const dt=gt(b);if(dt!==U.__cacheKey){_t[dt]===void 0&&(_t[dt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),_t[dt].usedTimes++;const Yt=_t[U.__cacheKey];Yt!==void 0&&(_t[U.__cacheKey].usedTimes--,Yt.usedTimes===0&&D(b)),U.__cacheKey=dt,U.__webglTexture=_t[dt].texture}return tt}function w(U,b,tt){let mt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(mt=o.TEXTURE_3D);const _t=be(U,b),dt=b.source;i.bindTexture(mt,U.__webglTexture,o.TEXTURE0+tt);const Yt=s.get(dt);if(dt.version!==Yt.__version||_t===!0){i.activeTexture(o.TEXTURE0+tt);const Lt=Ne.getPrimaries(Ne.workingColorSpace),Pt=b.colorSpace===Ca?null:Ne.getPrimaries(b.colorSpace),ge=b.colorSpace===Ca||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Mt=A(b.image,!1,l.maxTextureSize);Mt=Se(b,Mt);const Vt=c.convert(b.format,b.colorSpace),$t=c.convert(b.type);let ee=P(b.internalFormat,Vt,$t,b.colorSpace,b.isVideoTexture);ie(mt,b);let Ht;const pe=b.mipmaps,le=b.isVideoTexture!==!0,Be=Yt.__version===void 0||_t===!0,G=dt.dataReady,zt=q(b,Mt);if(b.isDepthTexture)ee=N(b.format===Al,b.type),Be&&(le?i.texStorage2D(o.TEXTURE_2D,1,ee,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Vt,$t,null));else if(b.isDataTexture)if(pe.length>0){le&&Be&&i.texStorage2D(o.TEXTURE_2D,zt,ee,pe[0].width,pe[0].height);for(let ot=0,vt=pe.length;ot<vt;ot++)Ht=pe[ot],le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,$t,Ht.data):i.texImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Vt,$t,Ht.data);b.generateMipmaps=!1}else le?(Be&&i.texStorage2D(o.TEXTURE_2D,zt,ee,Mt.width,Mt.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,$t,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Vt,$t,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,pe[0].width,pe[0].height,Mt.depth);for(let ot=0,vt=pe.length;ot<vt;ot++)if(Ht=pe[ot],b.format!==Hi)if(Vt!==null)if(le){if(G)if(b.layerUpdates.size>0){const Ot=K_(Ht.width,Ht.height,b.format,b.type);for(const It of b.layerUpdates){const oe=Ht.data.subarray(It*Ot/Ht.data.BYTES_PER_ELEMENT,(It+1)*Ot/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,It,Ht.width,Ht.height,1,Vt,oe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,Ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ot,ee,Ht.width,Ht.height,Mt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,$t,Ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ot,ee,Ht.width,Ht.height,Mt.depth,0,Vt,$t,Ht.data)}else{le&&Be&&i.texStorage2D(o.TEXTURE_2D,zt,ee,pe[0].width,pe[0].height);for(let ot=0,vt=pe.length;ot<vt;ot++)Ht=pe[ot],b.format!==Hi?Vt!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,Ht.data):i.compressedTexImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,$t,Ht.data):i.texImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Vt,$t,Ht.data)}else if(b.isDataArrayTexture)if(le){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,Mt.width,Mt.height,Mt.depth),G)if(b.layerUpdates.size>0){const ot=K_(Mt.width,Mt.height,b.format,b.type);for(const vt of b.layerUpdates){const Ot=Mt.data.subarray(vt*ot/Mt.data.BYTES_PER_ELEMENT,(vt+1)*ot/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Vt,$t,Ot)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Mt.width,Mt.height,Mt.depth,0,Vt,$t,Mt.data);else if(b.isData3DTexture)le?(Be&&i.texStorage3D(o.TEXTURE_3D,zt,ee,Mt.width,Mt.height,Mt.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Mt.width,Mt.height,Mt.depth,0,Vt,$t,Mt.data);else if(b.isFramebufferTexture){if(Be)if(le)i.texStorage2D(o.TEXTURE_2D,zt,ee,Mt.width,Mt.height);else{let ot=Mt.width,vt=Mt.height;for(let Ot=0;Ot<zt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ee,ot,vt,0,Vt,$t,null),ot>>=1,vt>>=1}}else if(pe.length>0){if(le&&Be){const ot=qt(pe[0]);i.texStorage2D(o.TEXTURE_2D,zt,ee,ot.width,ot.height)}for(let ot=0,vt=pe.length;ot<vt;ot++)Ht=pe[ot],le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Vt,$t,Ht):i.texImage2D(o.TEXTURE_2D,ot,ee,Vt,$t,Ht);b.generateMipmaps=!1}else if(le){if(Be){const ot=qt(Mt);i.texStorage2D(o.TEXTURE_2D,zt,ee,ot.width,ot.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ee,Vt,$t,Mt);M(b)&&S(mt),Yt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Z(U,b,tt){if(b.image.length!==6)return;const mt=be(U,b),_t=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+tt);const dt=s.get(_t);if(_t.version!==dt.__version||mt===!0){i.activeTexture(o.TEXTURE0+tt);const Yt=Ne.getPrimaries(Ne.workingColorSpace),Lt=b.colorSpace===Ca?null:Ne.getPrimaries(b.colorSpace),Pt=b.colorSpace===Ca||Yt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ge=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!ge&&!Mt?Vt[vt]=A(b.image[vt],!0,l.maxCubemapSize):Vt[vt]=Mt?b.image[vt].image:b.image[vt],Vt[vt]=Se(b,Vt[vt]);const $t=Vt[0],ee=c.convert(b.format,b.colorSpace),Ht=c.convert(b.type),pe=P(b.internalFormat,ee,Ht,b.colorSpace),le=b.isVideoTexture!==!0,Be=dt.__version===void 0||mt===!0,G=_t.dataReady;let zt=q(b,$t);ie(o.TEXTURE_CUBE_MAP,b);let ot;if(ge){le&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,pe,$t.width,$t.height);for(let vt=0;vt<6;vt++){ot=Vt[vt].mipmaps;for(let Ot=0;Ot<ot.length;Ot++){const It=ot[Ot];b.format!==Hi?ee!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ee,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,pe,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ee,Ht,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,pe,It.width,It.height,0,ee,Ht,It.data)}}}else{if(ot=b.mipmaps,le&&Be){ot.length>0&&zt++;const vt=qt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,pe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,ee,Ht,Vt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,Vt[vt].width,Vt[vt].height,0,ee,Ht,Vt[vt].data);for(let Ot=0;Ot<ot.length;Ot++){const oe=ot[Ot].image[vt].image;le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,oe.width,oe.height,ee,Ht,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,pe,oe.width,oe.height,0,ee,Ht,oe.data)}}else{le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ee,Ht,Vt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,ee,Ht,Vt[vt]);for(let Ot=0;Ot<ot.length;Ot++){const It=ot[Ot];le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ee,Ht,It.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,pe,ee,Ht,It.image[vt])}}}M(b)&&S(o.TEXTURE_CUBE_MAP),dt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function pt(U,b,tt,mt,_t,dt){const Yt=c.convert(tt.format,tt.colorSpace),Lt=c.convert(tt.type),Pt=P(tt.internalFormat,Yt,Lt,tt.colorSpace),ge=s.get(b),Mt=s.get(tt);if(Mt.__renderTarget=b,!ge.__hasExternalTextures){const Vt=Math.max(1,b.width>>dt),$t=Math.max(1,b.height>>dt);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,dt,Pt,Vt,$t,b.depth,0,Yt,Lt,null):i.texImage2D(_t,dt,Pt,Vt,$t,0,Yt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,0,se(b)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(U,b,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),b.depthBuffer){const mt=b.depthTexture,_t=mt&&mt.isDepthTexture?mt.type:null,dt=N(b.stencilBuffer,_t),Yt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=se(b);Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,dt,b.width,b.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,dt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,dt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,U)}else{const mt=b.textures;for(let _t=0;_t<mt.length;_t++){const dt=mt[_t],Yt=c.convert(dt.format,dt.colorSpace),Lt=c.convert(dt.type),Pt=P(dt.internalFormat,Yt,Lt,dt.colorSpace),ge=se(b);tt&&Qt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,Pt,b.width,b.height):Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(b.depthTexture);mt.__renderTarget=b,(!mt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ht(b.depthTexture,0);const _t=mt.__webglTexture,dt=se(b);if(b.depthTexture.format===bl)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0);else if(b.depthTexture.format===Al)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function Xt(U){const b=s.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),mt){const _t=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,mt.removeEventListener("dispose",_t)};mt.addEventListener("dispose",_t),b.__depthDisposeCallback=_t}b.__boundDepthTexture=mt}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,U)}else if(tt){b.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[mt]),b.__webglDepthbuffer[mt]===void 0)b.__webglDepthbuffer[mt]=o.createRenderbuffer(),lt(b.__webglDepthbuffer[mt],U,!1);else{const _t=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,dt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),lt(b.__webglDepthbuffer,U,!1);else{const mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,_t)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(U,b,tt){const mt=s.get(U);b!==void 0&&pt(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Xt(U)}function At(U){const b=U.texture,tt=s.get(U),mt=s.get(b);U.addEventListener("dispose",L);const _t=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Yt=_t.length>1;if(Yt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=b.version,d.memory.textures++),dt){tt.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)tt.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Lt=0,Pt=_t.length;Lt<Pt;Lt++){const ge=s.get(_t[Lt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Qt(U)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Lt=0;Lt<_t.length;Lt++){const Pt=_t[Lt];tt.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt]);const ge=c.convert(Pt.format,Pt.colorSpace),Mt=c.convert(Pt.type),Vt=P(Pt.internalFormat,ge,Mt,Pt.colorSpace,U.isXRRenderTarget===!0),$t=se(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Vt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(tt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ie(o.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Lt][Pt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else pt(tt.__webglFramebuffer[Lt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(b)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Lt=0,Pt=_t.length;Lt<Pt;Lt++){const ge=_t[Lt],Mt=s.get(ge);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ie(o.TEXTURE_2D,ge),pt(tt.__webglFramebuffer,U,ge,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),M(ge)&&S(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,mt.__webglTexture),ie(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Pt],U,b,o.COLOR_ATTACHMENT0,Lt,Pt);else pt(tt.__webglFramebuffer,U,b,o.COLOR_ATTACHMENT0,Lt,0);M(b)&&S(Lt),i.unbindTexture()}U.depthBuffer&&Xt(U)}function Bt(U){const b=U.textures;for(let tt=0,mt=b.length;tt<mt;tt++){const _t=b[tt];if(M(_t)){const dt=z(U),Yt=s.get(_t).__webglTexture;i.bindTexture(dt,Yt),S(dt),i.unbindTexture()}}}const re=[],F=[];function pn(U){if(U.samples>0){if(Qt(U)===!1){const b=U.textures,tt=U.width,mt=U.height;let _t=o.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(U),Lt=b.length>1;if(Lt)for(let Pt=0;Pt<b.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const ge=s.get(b[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,_t,o.NEAREST),p===!0&&(re.length=0,F.length=0,re.push(o.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(dt),F.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<b.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const ge=s.get(b[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const b=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function se(U){return Math.min(l.maxSamples,U.samples)}function Qt(U){const b=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(U){const b=d.render.frame;m.get(U)!==b&&(m.set(U,b),U.update())}function Se(U,b){const tt=U.colorSpace,mt=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==go&&tt!==Ca&&(Ne.getTransfer(tt)===He?(mt!==Hi||_t!==La)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(v.width=U.naturalWidth||U.width,v.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(v.width=U.displayWidth,v.height=U.displayHeight):(v.width=U.width,v.height=U.height),v}this.allocateTextureUnit=st,this.resetTextureUnits=ut,this.setTexture2D=ht,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=Dt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Qt}function SR(o,e){function i(s,l=Ca){let c;const d=Ne.getTransfer(l);if(s===La)return o.UNSIGNED_BYTE;if(s===Zp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Rx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===bx)return o.BYTE;if(s===Ax)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===Wp)return o.INT;if(s===is)return o.UNSIGNED_INT;if(s===wa)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===Cx)return o.ALPHA;if(s===wx)return o.RGB;if(s===Hi)return o.RGBA;if(s===Dx)return o.LUMINANCE;if(s===Ux)return o.LUMINANCE_ALPHA;if(s===bl)return o.DEPTH_COMPONENT;if(s===Al)return o.DEPTH_STENCIL;if(s===Nx)return o.RED;if(s===Kp)return o.RED_INTEGER;if(s===Lx)return o.RG;if(s===Qp)return o.RG_INTEGER;if(s===Jp)return o.RGBA_INTEGER;if(s===wc||s===Dc||s===Uc||s===Nc)if(d===He)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===wc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===wc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Dc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_p||s===xp||s===Sp||s===yp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===_p)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Mp||s===Ep||s===Tp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Mp||s===Ep)return d===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Tp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===Pp||s===zp||s===Ip||s===Bp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===bp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ap)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Rp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Up)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Np)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Lp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Op)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Pp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===zp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ip)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Bp)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lc||s===Fp||s===Hp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Lc)return d===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ox||s===Gp||s===Vp||s===Xp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Lc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Gp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Xp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const yR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MR=`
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

}`;class ER{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Pn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Pa({vertexShader:yR,fragmentShader:MR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ta(new Ll(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TR extends xo{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,v=null,m=null,g=null,x=null,y=null,E=null;const A=new ER,M=i.getContextAttributes();let S=null,z=null;const P=[],N=[],q=new Te;let V=null;const L=new Ii;L.viewport=new sn;const I=new Ii;I.viewport=new sn;const D=[L,I],C=new kE;let H=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getGripSpace()},this.getHand=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getHandSpace()};function st(w){const Z=N.indexOf(w.inputSource);if(Z===-1)return;const pt=P[Z];pt!==void 0&&(pt.update(w.inputSource,w.frame,v||d),pt.dispatchEvent({type:w.type,data:w.inputSource}))}function gt(){l.removeEventListener("select",st),l.removeEventListener("selectstart",st),l.removeEventListener("selectend",st),l.removeEventListener("squeeze",st),l.removeEventListener("squeezestart",st),l.removeEventListener("squeezeend",st),l.removeEventListener("end",gt),l.removeEventListener("inputsourceschange",ht);for(let w=0;w<P.length;w++){const Z=N[w];Z!==null&&(N[w]=null,P[w].disconnect(Z))}H=null,ut=null,A.reset(),e.setRenderTarget(S),y=null,x=null,g=null,l=null,z=null,be.stop(),s.isPresenting=!1,e.setPixelRatio(V),e.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){c=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||d},this.setReferenceSpace=function(w){v=w},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(S=e.getRenderTarget(),l.addEventListener("select",st),l.addEventListener("selectstart",st),l.addEventListener("selectend",st),l.addEventListener("squeeze",st),l.addEventListener("squeezestart",st),l.addEventListener("squeezeend",st),l.addEventListener("end",gt),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(q),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,lt=null,Tt=null;M.depth&&(Tt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=M.stencil?Al:bl,lt=M.stencil?Tl:is);const Xt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:c};g=new XRWebGLBinding(l,i),x=g.createProjectionLayer(Xt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),z=new as(x.textureWidth,x.textureHeight,{format:Hi,type:La,depthTexture:new Zx(x.textureWidth,x.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),z=new as(y.framebufferWidth,y.framebufferHeight,{format:Hi,type:La,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(p),v=null,d=await l.requestReferenceSpace(h),be.setContext(l),be.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ht(w){for(let Z=0;Z<w.removed.length;Z++){const pt=w.removed[Z],lt=N.indexOf(pt);lt>=0&&(N[lt]=null,P[lt].disconnect(pt))}for(let Z=0;Z<w.added.length;Z++){const pt=w.added[Z];let lt=N.indexOf(pt);if(lt===-1){for(let Xt=0;Xt<P.length;Xt++)if(Xt>=N.length){N.push(pt),lt=Xt;break}else if(N[Xt]===null){N[Xt]=pt,lt=Xt;break}if(lt===-1)break}const Tt=P[lt];Tt&&Tt.connect(pt)}}const W=new nt,at=new nt;function Q(w,Z,pt){W.setFromMatrixPosition(Z.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);const lt=W.distanceTo(at),Tt=Z.projectionMatrix.elements,Xt=pt.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),At=Tt[14]/(Tt[10]+1),Bt=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],F=(Tt[8]-1)/Tt[0],pn=(Xt[8]+1)/Xt[0],se=Dt*F,Qt=Dt*pn,Ct=lt/(-F+pn),Se=Ct*-F;if(Z.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Se),w.translateZ(Ct),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Tt[10]===-1)w.projectionMatrix.copy(Z.projectionMatrix),w.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const qt=Dt+Ct,U=At+Ct,b=se-Se,tt=Qt+(lt-Se),mt=Bt*At/U*qt,_t=re*At/U*qt;w.projectionMatrix.makePerspective(b,tt,mt,_t,qt,U),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function xt(w,Z){Z===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(Z.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let Z=w.near,pt=w.far;A.texture!==null&&(A.depthNear>0&&(Z=A.depthNear),A.depthFar>0&&(pt=A.depthFar)),C.near=I.near=L.near=Z,C.far=I.far=L.far=pt,(H!==C.near||ut!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,ut=C.far),L.layers.mask=w.layers.mask|2,I.layers.mask=w.layers.mask|4,C.layers.mask=L.layers.mask|I.layers.mask;const lt=w.parent,Tt=C.cameras;xt(C,lt);for(let Xt=0;Xt<Tt.length;Xt++)xt(Tt[Xt],lt);Tt.length===2?Q(C,L,I):C.projectionMatrix.copy(L.projectionMatrix),St(w,C,lt)};function St(w,Z,pt){pt===null?w.matrix.copy(Z.matrixWorld):(w.matrix.copy(pt.matrixWorld),w.matrix.invert(),w.matrix.multiply(Z.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(Z.projectionMatrix),w.projectionMatrixInverse.copy(Z.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Rl*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=w)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let Gt=null;function ie(w,Z){if(m=Z.getViewerPose(v||d),E=Z,m!==null){const pt=m.views;y!==null&&(e.setRenderTargetFramebuffer(z,y.framebuffer),e.setRenderTarget(z));let lt=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let Dt=0;Dt<pt.length;Dt++){const At=pt[Dt];let Bt=null;if(y!==null)Bt=y.getViewport(At);else{const F=g.getViewSubImage(x,At);Bt=F.viewport,Dt===0&&(e.setRenderTargetTextures(z,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(z))}let re=D[Dt];re===void 0&&(re=new Ii,re.layers.enable(Dt),re.viewport=new sn,D[Dt]=re),re.matrix.fromArray(At.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(At.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Dt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(re)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&g){const Dt=g.getDepthInformation(pt[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(e,Dt,l.renderState)}}for(let pt=0;pt<P.length;pt++){const lt=N[pt],Tt=P[pt];lt!==null&&Tt!==void 0&&Tt.update(lt,Z,v||d)}Gt&&Gt(w,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),E=null}const be=new Kx;be.setAnimationLoop(ie),this.setAnimationLoop=function(w){Gt=w},this.dispose=function(){}}}const Kr=new Oa,bR=new on;function AR(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,Xx(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,z,P,N){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),g(M,S)):S.isMeshPhongMaterial?(c(M,S),m(M,S)):S.isMeshStandardMaterial?(c(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,N)):S.isMeshMatcapMaterial?(c(M,S),E(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),A(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?p(M,S,z,P):S.isSpriteMaterial?v(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ii&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ii&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const z=e.get(S),P=z.envMap,N=z.envMapRotation;P&&(M.envMap.value=P,Kr.copy(N),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),M.envMapRotation.value.setFromMatrix4(bR.makeRotationFromEuler(Kr)),M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,z,P){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*z,M.scale.value=P*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function v(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,z){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ii&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function A(M,S){const z=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function RR(o,e,i,s){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(z,P){const N=P.program;s.uniformBlockBinding(z,N)}function v(z,P){let N=l[z.id];N===void 0&&(E(z),N=m(z),l[z.id]=N,z.addEventListener("dispose",M));const q=P.program;s.updateUBOMapping(z,q);const V=e.render.frame;c[z.id]!==V&&(x(z),c[z.id]=V)}function m(z){const P=g();z.__bindingPointIndex=P;const N=o.createBuffer(),q=z.__size,V=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,q,V),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,N),N}function g(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const P=l[z.id],N=z.uniforms,q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let V=0,L=N.length;V<L;V++){const I=Array.isArray(N[V])?N[V]:[N[V]];for(let D=0,C=I.length;D<C;D++){const H=I[D];if(y(H,V,D,q)===!0){const ut=H.__offset,st=Array.isArray(H.value)?H.value:[H.value];let gt=0;for(let ht=0;ht<st.length;ht++){const W=st[ht],at=A(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,ut+gt,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,gt),gt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(z,P,N,q){const V=z.value,L=P+"_"+N;if(q[L]===void 0)return typeof V=="number"||typeof V=="boolean"?q[L]=V:q[L]=V.clone(),!0;{const I=q[L];if(typeof V=="number"||typeof V=="boolean"){if(I!==V)return q[L]=V,!0}else if(I.equals(V)===!1)return I.copy(V),!0}return!1}function E(z){const P=z.uniforms;let N=0;const q=16;for(let L=0,I=P.length;L<I;L++){const D=Array.isArray(P[L])?P[L]:[P[L]];for(let C=0,H=D.length;C<H;C++){const ut=D[C],st=Array.isArray(ut.value)?ut.value:[ut.value];for(let gt=0,ht=st.length;gt<ht;gt++){const W=st[gt],at=A(W),Q=N%q,xt=Q%at.boundary,St=Q+xt;N+=xt,St!==0&&q-St<at.storage&&(N+=q-St),ut.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=N,N+=at.storage}}}const V=N%q;return V>0&&(N+=q-V),z.__size=N,z.__cache={},this}function A(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function M(z){const P=z.target;P.removeEventListener("dispose",M);const N=d.indexOf(P.__bindingPointIndex);d.splice(N,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function S(){for(const z in l)o.deleteBuffer(l[z]);d=[],l={},c={}}return{bind:p,update:v,dispose:S}}class CR{constructor(e={}){const{canvas:i=aE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,S=null;const z=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let q=!1;this._outputColorSpace=Zn;let V=0,L=0,I=null,D=-1,C=null;const H=new sn,ut=new sn;let st=null;const gt=new Ge(0);let ht=0,W=i.width,at=i.height,Q=1,xt=null,St=null;const Gt=new sn(0,0,W,at),ie=new sn(0,0,W,at);let be=!1;const w=new Yx;let Z=!1,pt=!1;const lt=new on,Tt=new on,Xt=new nt,Dt=new sn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function re(){return I===null?Q:1}let F=s;function pn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",It,!1),F===null){const j="webgl2";if(F=pn(j,R),F===null)throw pn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Qt,Ct,Se,qt,U,b,tt,mt,_t,dt,Yt,Lt,Pt,ge,Mt,Vt,$t,ee,Ht,pe,le,Be,G;function zt(){se=new BA(F),se.init(),le=new SR(F,se),Qt=new UA(F,se,e,le),Ct=new _R(F,se),Qt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),Se=new GA(F),qt=new rR,U=new xR(F,se,Ct,qt,Qt,le,Se),b=new LA(N),tt=new IA(N),mt=new WE(F),Be=new wA(F,mt),_t=new FA(F,mt,Se,Be),dt=new XA(F,_t,mt,Se),ee=new VA(F,Qt,U),Mt=new NA(qt),Yt=new aR(N,b,tt,se,Qt,Be,Mt),Lt=new AR(N,qt),Pt=new oR,ge=new dR(se),$t=new CA(N,b,tt,Ct,dt,y,p),Vt=new gR(N,dt,Qt),G=new RR(F,Se,Qt,Ct),Ht=new DA(F,se,Se),pe=new HA(F,se,Se),Se.programs=Yt.programs,N.capabilities=Qt,N.extensions=se,N.properties=qt,N.renderLists=Pt,N.shadowMap=Vt,N.state=Ct,N.info=Se}zt();const ot=new TR(N,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(W,at,!1))},this.getSize=function(R){return R.set(W,at)},this.setSize=function(R,j,it=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,at=j,i.width=Math.floor(R*Q),i.height=Math.floor(j*Q),it===!0&&(i.style.width=R+"px",i.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(W*Q,at*Q).floor()},this.setDrawingBufferSize=function(R,j,it){W=R,at=j,Q=it,i.width=Math.floor(R*it),i.height=Math.floor(j*it),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,j,it,rt){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,j,it,rt),Ct.viewport(H.copy(Gt).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,j,it,rt){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,j,it,rt),Ct.scissor(ut.copy(ie).multiplyScalar(Q).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){Ct.setScissorTest(be=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,it=!0){let rt=0;if(R){let K=!1;if(I!==null){const yt=I.texture.format;K=yt===Jp||yt===Qp||yt===Kp}if(K){const yt=I.texture.type,bt=yt===La||yt===is||yt===El||yt===Tl||yt===Zp||yt===jp,Et=$t.getClearColor(),Ut=$t.getClearAlpha(),Jt=Et.r,ne=Et.g,Kt=Et.b;bt?(E[0]=Jt,E[1]=ne,E[2]=Kt,E[3]=Ut,F.clearBufferuiv(F.COLOR,0,E)):(A[0]=Jt,A[1]=ne,A[2]=Kt,A[3]=Ut,F.clearBufferiv(F.COLOR,0,A))}else rt|=F.COLOR_BUFFER_BIT}j&&(rt|=F.DEPTH_BUFFER_BIT),it&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",It,!1),$t.dispose(),Pt.dispose(),ge.dispose(),qt.dispose(),b.dispose(),tt.dispose(),dt.dispose(),Be.dispose(),G.dispose(),Yt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",zn),ot.removeEventListener("sessionend",Ol),na.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const R=Se.autoReset,j=Vt.enabled,it=Vt.autoUpdate,rt=Vt.needsUpdate,K=Vt.type;zt(),Se.autoReset=R,Vt.enabled=j,Vt.autoUpdate=it,Vt.needsUpdate=rt,Vt.type=K}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const j=R.target;j.removeEventListener("dispose",oe),Qe(j)}function Qe(R){xn(R),qt.remove(R)}function xn(R){const j=qt.get(R).programs;j!==void 0&&(j.forEach(function(it){Yt.releaseProgram(it)}),R.isShaderMaterial&&Yt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,it,rt,K,yt){j===null&&(j=At);const bt=K.isMesh&&K.matrixWorld.determinant()<0,Et=kc(R,j,it,rt,K);Ct.setMaterial(rt,bt);let Ut=it.index,Jt=1;if(rt.wireframe===!0){if(Ut=_t.getWireframeAttribute(it),Ut===void 0)return;Jt=2}const ne=it.drawRange,Kt=it.attributes.position;let Re=ne.start*Jt,De=(ne.start+ne.count)*Jt;yt!==null&&(Re=Math.max(Re,yt.start*Jt),De=Math.min(De,(yt.start+yt.count)*Jt)),Ut!==null?(Re=Math.max(Re,0),De=Math.min(De,Ut.count)):Kt!=null&&(Re=Math.max(Re,0),De=Math.min(De,Kt.count));const qe=De-Re;if(qe<0||qe===1/0)return;Be.setup(K,rt,Et,it,Ut);let Ve,ve=Ht;if(Ut!==null&&(Ve=mt.get(Ut),ve=pe,ve.setIndex(Ve)),K.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*re()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(K.isLine){let Wt=rt.linewidth;Wt===void 0&&(Wt=1),Ct.setLineWidth(Wt*re()),K.isLineSegments?ve.setMode(F.LINES):K.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else K.isPoints?ve.setMode(F.POINTS):K.isSprite&&ve.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Oc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Wt=K._multiDrawStarts,Je=K._multiDrawCounts,ye=K._multiDrawCount,yn=Ut?mt.get(Ut).bytesPerElement:1,Ke=qt.get(rt).currentProgram.getUniforms();for(let In=0;In<ye;In++)Ke.setValue(F,"_gl_DrawID",In),ve.render(Wt[In]/yn,Je[In])}else if(K.isInstancedMesh)ve.renderInstances(Re,qe,K.count);else if(it.isInstancedBufferGeometry){const Wt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Je=Math.min(it.instanceCount,Wt);ve.renderInstances(Re,qe,Je)}else ve.render(Re,qe)};function Ae(R,j,it){R.transparent===!0&&R.side===Ra&&R.forceSinglePass===!1?(R.side=ii,R.needsUpdate=!0,aa(R,j,it),R.side=Sr,R.needsUpdate=!0,aa(R,j,it),R.side=Ra):aa(R,j,it)}this.compile=function(R,j,it=null){it===null&&(it=R),S=ge.get(it),S.init(j),P.push(S),it.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),R!==it&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const rt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let bt=0;bt<yt.length;bt++){const Et=yt[bt];Ae(Et,it,K),rt.add(Et)}else Ae(yt,it,K),rt.add(yt)}),S=P.pop(),rt},this.compileAsync=function(R,j,it=null){const rt=this.compile(R,j,it);return new Promise(K=>{function yt(){if(rt.forEach(function(bt){qt.get(bt).currentProgram.isReady()&&rt.delete(bt)}),rt.size===0){K(R);return}setTimeout(yt,10)}se.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let je=null;function Sn(R){je&&je(R)}function zn(){na.stop()}function Ol(){na.start()}const na=new Kx;na.setAnimationLoop(Sn),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(R){je=R,ot.setAnimationLoop(R),R===null?na.stop():na.start()},ot.addEventListener("sessionstart",zn),ot.addEventListener("sessionend",Ol),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(j),j=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,j,I),S=ge.get(R,P.length),S.init(j),P.push(S),Tt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(Tt),pt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,pt),M=Pt.get(R,z.length),M.init(),z.push(M),ot.enabled===!0&&ot.isPresenting===!0){const yt=N.xr.getDepthSensingMesh();yt!==null&&Mo(yt,j,-1/0,N.sortObjects)}Mo(R,j,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(xt,St),Bt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Bt&&$t.addToRenderList(M,R),this.info.render.frame++,Z===!0&&Mt.beginShadows();const it=S.state.shadowsArray;Vt.render(it,R,j),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=M.opaque,K=M.transmissive;if(S.setupLights(),j.isArrayCamera){const yt=j.cameras;if(K.length>0)for(let bt=0,Et=yt.length;bt<Et;bt++){const Ut=yt[bt];Mr(rt,K,R,Ut)}Bt&&$t.render(R);for(let bt=0,Et=yt.length;bt<Et;bt++){const Ut=yt[bt];yr(M,R,Ut,Ut.viewport)}}else K.length>0&&Mr(rt,K,R,j),Bt&&$t.render(R),yr(M,R,j);I!==null&&L===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(N,R,j),Be.resetDefaultState(),D=-1,C=null,P.pop(),P.length>0?(S=P[P.length-1],Z===!0&&Mt.setGlobalState(N.clippingPlanes,S.state.camera)):S=null,z.pop(),z.length>0?M=z[z.length-1]:M=null};function Mo(R,j,it,rt){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){rt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const bt=dt.update(R),Et=R.material;Et.visible&&M.push(R,bt,Et,it,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const bt=dt.update(R),Et=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Dt.copy(bt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Et)){const Ut=bt.groups;for(let Jt=0,ne=Ut.length;Jt<ne;Jt++){const Kt=Ut[Jt],Re=Et[Kt.materialIndex];Re&&Re.visible&&M.push(R,bt,Re,it,Dt.z,Kt)}}else Et.visible&&M.push(R,bt,Et,it,Dt.z,null)}}const yt=R.children;for(let bt=0,Et=yt.length;bt<Et;bt++)Mo(yt[bt],j,it,rt)}function yr(R,j,it,rt){const K=R.opaque,yt=R.transmissive,bt=R.transparent;S.setupLightsView(it),Z===!0&&Mt.setGlobalState(N.clippingPlanes,it),rt&&Ct.viewport(H.copy(rt)),K.length>0&&ia(K,j,it),yt.length>0&&ia(yt,j,it),bt.length>0&&ia(bt,j,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Mr(R,j,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[rt.id]===void 0&&(S.state.transmissionRenderTarget[rt.id]=new as(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?wl:La,minFilter:vr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const yt=S.state.transmissionRenderTarget[rt.id],bt=rt.viewport||H;yt.setSize(bt.z*N.transmissionResolutionScale,bt.w*N.transmissionResolutionScale);const Et=N.getRenderTarget();N.setRenderTarget(yt),N.getClearColor(gt),ht=N.getClearAlpha(),ht<1&&N.setClearColor(16777215,.5),N.clear(),Bt&&$t.render(it);const Ut=N.toneMapping;N.toneMapping=xr;const Jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),Z===!0&&Mt.setGlobalState(N.clippingPlanes,rt),ia(R,it,rt),U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt),se.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Kt=0,Re=j.length;Kt<Re;Kt++){const De=j[Kt],qe=De.object,Ve=De.geometry,ve=De.material,Wt=De.group;if(ve.side===Ra&&qe.layers.test(rt.layers)){const Je=ve.side;ve.side=ii,ve.needsUpdate=!0,Gi(qe,it,rt,Ve,ve,Wt),ve.side=Je,ve.needsUpdate=!0,ne=!0}}ne===!0&&(U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt))}N.setRenderTarget(Et),N.setClearColor(gt,ht),Jt!==void 0&&(rt.viewport=Jt),N.toneMapping=Ut}function ia(R,j,it){const rt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,yt=R.length;K<yt;K++){const bt=R[K],Et=bt.object,Ut=bt.geometry,Jt=bt.group;let ne=bt.material;ne.allowOverride===!0&&rt!==null&&(ne=rt),Et.layers.test(it.layers)&&Gi(Et,j,it,Ut,ne,Jt)}}function Gi(R,j,it,rt,K,yt){R.onBeforeRender(N,j,it,rt,K,yt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(N,j,it,rt,R,yt),K.transparent===!0&&K.side===Ra&&K.forceSinglePass===!1?(K.side=ii,K.needsUpdate=!0,N.renderBufferDirect(it,j,rt,K,R,yt),K.side=Sr,K.needsUpdate=!0,N.renderBufferDirect(it,j,rt,K,R,yt),K.side=Ra):N.renderBufferDirect(it,j,rt,K,R,yt),R.onAfterRender(N,j,it,rt,K,yt)}function aa(R,j,it){j.isScene!==!0&&(j=At);const rt=qt.get(R),K=S.state.lights,yt=S.state.shadowsArray,bt=K.state.version,Et=Yt.getParameters(R,K.state,yt,j,it),Ut=Yt.getProgramCacheKey(Et);let Jt=rt.programs;rt.environment=R.isMeshStandardMaterial?j.environment:null,rt.fog=j.fog,rt.envMap=(R.isMeshStandardMaterial?tt:b).get(R.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",oe),Jt=new Map,rt.programs=Jt);let ne=Jt.get(Ut);if(ne!==void 0){if(rt.currentProgram===ne&&rt.lightsStateVersion===bt)return Eo(R,Et),ne}else Et.uniforms=Yt.getUniforms(R),R.onBeforeCompile(Et,N),ne=Yt.acquireProgram(Et,Ut),Jt.set(Ut,ne),rt.uniforms=Et.uniforms;const Kt=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),Eo(R,Et),rt.needsLights=To(R),rt.lightsStateVersion=bt,rt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=ne,rt.uniformsList=null,ne}function za(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Pc.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Eo(R,j){const it=qt.get(R);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function kc(R,j,it,rt,K){j.isScene!==!0&&(j=At),U.resetTextureUnits();const yt=j.fog,bt=rt.isMeshStandardMaterial?j.environment:null,Et=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:go,Ut=(rt.isMeshStandardMaterial?tt:b).get(rt.envMap||bt),Jt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ne=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Kt=!!it.morphAttributes.position,Re=!!it.morphAttributes.normal,De=!!it.morphAttributes.color;let qe=xr;rt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qe=N.toneMapping);const Ve=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ve=Ve!==void 0?Ve.length:0,Wt=qt.get(rt),Je=S.state.lights;if(Z===!0&&(pt===!0||R!==C)){const Rn=R===C&&rt.id===D;Mt.setState(rt,R,Rn)}let ye=!1;rt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Je.state.version||Wt.outputColorSpace!==Et||K.isBatchedMesh&&Wt.batching===!1||!K.isBatchedMesh&&Wt.batching===!0||K.isBatchedMesh&&Wt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Wt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Wt.instancing===!1||!K.isInstancedMesh&&Wt.instancing===!0||K.isSkinnedMesh&&Wt.skinning===!1||!K.isSkinnedMesh&&Wt.skinning===!0||K.isInstancedMesh&&Wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Wt.instancingMorph===!1&&K.morphTexture!==null||Wt.envMap!==Ut||rt.fog===!0&&Wt.fog!==yt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Mt.numPlanes||Wt.numIntersection!==Mt.numIntersection)||Wt.vertexAlphas!==Jt||Wt.vertexTangents!==ne||Wt.morphTargets!==Kt||Wt.morphNormals!==Re||Wt.morphColors!==De||Wt.toneMapping!==qe||Wt.morphTargetsCount!==ve)&&(ye=!0):(ye=!0,Wt.__version=rt.version);let yn=Wt.currentProgram;ye===!0&&(yn=aa(rt,j,K));let Ke=!1,In=!1,Ia=!1;const Xe=yn.getUniforms(),ln=Wt.uniforms;if(Ct.useProgram(yn.program)&&(Ke=!0,In=!0,Ia=!0),rt.id!==D&&(D=rt.id,In=!0),Ke||C!==R){Ct.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),sE(lt),oE(lt),Xe.setValue(F,"projectionMatrix",lt)):Xe.setValue(F,"projectionMatrix",R.projectionMatrix),Xe.setValue(F,"viewMatrix",R.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,Xt.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,In=!0,Ia=!0)}if(K.isSkinnedMesh){Xe.setOptional(F,K,"bindMatrix"),Xe.setOptional(F,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(F,"boneTexture",Rn.boneTexture,U))}K.isBatchedMesh&&(Xe.setOptional(F,K,"batchingTexture"),Xe.setValue(F,"batchingTexture",K._matricesTexture,U),Xe.setOptional(F,K,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",K._indirectTexture,U),Xe.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",K._colorsTexture,U));const mn=it.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ee.update(K,it,yn),(In||Wt.receiveShadow!==K.receiveShadow)&&(Wt.receiveShadow=K.receiveShadow,Xe.setValue(F,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&j.environment!==null&&(ln.envMapIntensity.value=j.environmentIntensity),In&&(Xe.setValue(F,"toneMappingExposure",N.toneMappingExposure),Wt.needsLights&&Pl(ln,Ia),yt&&rt.fog===!0&&Lt.refreshFogUniforms(ln,yt),Lt.refreshMaterialUniforms(ln,rt,Q,at,S.state.transmissionRenderTarget[R.id]),Pc.upload(F,za(Wt),ln,U)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Pc.upload(F,za(Wt),ln,U),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Xe.setValue(F,"center",K.center),Xe.setValue(F,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(F,"normalMatrix",K.normalMatrix),Xe.setValue(F,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Rn=rt.uniformsGroups;for(let Cn=0,ss=Rn.length;Cn<ss;Cn++){const ra=Rn[Cn];G.update(ra,yn),G.bind(ra,yn)}}return yn}function Pl(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function To(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,j,it){const rt=qt.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),qt.get(R.texture).__webglTexture=j,qt.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const it=qt.get(R);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0};const Er=F.createFramebuffer();this.setRenderTarget=function(R,j=0,it=0){I=R,V=j,L=it;let rt=!0,K=null,yt=!1,bt=!1;if(R){const Ut=qt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Ut.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Ut.__hasExternalTextures)U.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Kt=R.depthTexture;if(Ut.__boundDepthTexture!==Kt){if(Kt!==null&&qt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(bt=!0);const ne=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[j])?K=ne[j][it]:K=ne[j],yt=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?K=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[it]:K=ne,H.copy(R.viewport),ut.copy(R.scissor),st=R.scissorTest}else H.copy(Gt).multiplyScalar(Q).floor(),ut.copy(ie).multiplyScalar(Q).floor(),st=be;if(it!==0&&(K=Er),Ct.bindFramebuffer(F.FRAMEBUFFER,K)&&rt&&Ct.drawBuffers(R,K),Ct.viewport(H),Ct.scissor(ut),Ct.setScissorTest(st),yt){const Ut=qt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,it)}else if(bt){const Ut=qt.get(R.texture),Jt=j;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,it,Jt)}else if(R!==null&&it!==0){const Ut=qt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,it)}D=-1},this.readRenderTargetPixels=function(R,j,it,rt,K,yt,bt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){Ct.bindFramebuffer(F.FRAMEBUFFER,Et);try{const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-rt&&it>=0&&it<=R.height-K&&F.readPixels(j,it,rt,K,le.convert(Jt),le.convert(ne),yt)}finally{const Ut=I!==null?qt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,j,it,rt,K,yt,bt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et)if(j>=0&&j<=R.width-rt&&it>=0&&it<=R.height-K){Ct.bindFramebuffer(F.FRAMEBUFFER,Et);const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(j,it,rt,K,le.convert(Jt),le.convert(ne),0);const Re=I!==null?qt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Re);const De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rE(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.deleteBuffer(Kt),F.deleteSync(De),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,it=0){const rt=Math.pow(2,-it),K=Math.floor(R.image.width*rt),yt=Math.floor(R.image.height*rt),bt=j!==null?j.x:0,Et=j!==null?j.y:0;U.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,bt,Et,K,yt),Ct.unbindTexture()};const qc=F.createFramebuffer(),zl=F.createFramebuffer();this.copyTextureToTexture=function(R,j,it=null,rt=null,K=0,yt=null){yt===null&&(K!==0?(Oc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=K,K=0):yt=0);let bt,Et,Ut,Jt,ne,Kt,Re,De,qe;const Ve=R.isCompressedTexture?R.mipmaps[yt]:R.image;if(it!==null)bt=it.max.x-it.min.x,Et=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,ne=it.min.y,Kt=it.isBox3?it.min.z:0;else{const mn=Math.pow(2,-K);bt=Math.floor(Ve.width*mn),Et=Math.floor(Ve.height*mn),R.isDataArrayTexture?Ut=Ve.depth:R.isData3DTexture?Ut=Math.floor(Ve.depth*mn):Ut=1,Jt=0,ne=0,Kt=0}rt!==null?(Re=rt.x,De=rt.y,qe=rt.z):(Re=0,De=0,qe=0);const ve=le.convert(j.format),Wt=le.convert(j.type);let Je;j.isData3DTexture?(U.setTexture3D(j,0),Je=F.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(U.setTexture2DArray(j,0),Je=F.TEXTURE_2D_ARRAY):(U.setTexture2D(j,0),Je=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,j.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,j.unpackAlignment);const ye=F.getParameter(F.UNPACK_ROW_LENGTH),yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ke=F.getParameter(F.UNPACK_SKIP_PIXELS),In=F.getParameter(F.UNPACK_SKIP_ROWS),Ia=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ne),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Xe=R.isDataArrayTexture||R.isData3DTexture,ln=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const mn=qt.get(R),Rn=qt.get(j),Cn=qt.get(mn.__renderTarget),ss=qt.get(Rn.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let ra=0;ra<Ut;ra++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,K,Kt+ra),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,yt,qe+ra)),F.blitFramebuffer(Jt,ne,bt,Et,Re,De,bt,Et,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||qt.has(R)){const mn=qt.get(R),Rn=qt.get(j);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,qc),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,zl);for(let Cn=0;Cn<Ut;Cn++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,K,Kt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,K),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,yt,qe+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,yt),K!==0?F.blitFramebuffer(Jt,ne,bt,Et,Re,De,bt,Et,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(Je,yt,Re,De,qe+Cn,Jt,ne,bt,Et):F.copyTexSubImage2D(Je,yt,Re,De,Jt,ne,bt,Et);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Je,yt,Re,De,qe,bt,Et,Ut,ve,Wt,Ve.data):j.isCompressedArrayTexture?F.compressedTexSubImage3D(Je,yt,Re,De,qe,bt,Et,Ut,ve,Ve.data):F.texSubImage3D(Je,yt,Re,De,qe,bt,Et,Ut,ve,Wt,Ve):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Re,De,bt,Et,ve,Wt,Ve.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Re,De,Ve.width,Ve.height,ve,Ve.data):F.texSubImage2D(F.TEXTURE_2D,yt,Re,De,bt,Et,ve,Wt,Ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,ye),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,In),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ia),yt===0&&j.generateMipmaps&&F.generateMipmap(Je),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,j,it=null,rt=null,K=0){return Oc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,it,rt,K)},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){V=0,L=0,I=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const{sin:Ce,cos:_o,PI:Na,max:Ml,min:Bc,floor:wR}=Math,eS=2*Na,rm=o=>Bc(1,Ml(0,o)),rn=(o,e,i)=>{const s=rm((i-o)/(e-o));return s*s*(3-2*s)},jn=o=>o-wR(o),Ze=o=>jn(7317*Ce(o*71.31+2.387));function Ai(o,e,i,s,l,c,d){o.strokeStyle=d,o.lineWidth=c,o.beginPath(),o.moveTo(e,i),o.lineTo(s,l),o.stroke()}function Ri(o,e,i,s,l,c,d=0){o.beginPath(),o.ellipse(e,i,s,l,0,0,eS),d?(o.strokeStyle=c,o.lineWidth=d,o.stroke()):(o.fillStyle=c,o.fill())}function ni(o,e,i,s,l,c){o.save(),o.translate(e,i),o.scale(s,l);const d=o.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,c),d.addColorStop(1,"transparent"),o.fillStyle=d,o.fillRect(-1,-1,2,2),o.restore()}const Fc=new IE([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([o,e])=>new nt(o,e,0)));Fc.arcLengthDivisions=2048;const es=Fc.getLength(),ip=es/22;function Rc(o){const e=rm(o/es);return Fc.getPointAt(e).addScaledVector(Fc.getTangentAt(e),o-e*es)}function DR(o,e){const i=(e<3?e-3:(e-3)%64.64)*ip;if(i<0||i>es*2.12+2)return;o.save(),o.beginPath(),o.moveTo(20,760),o.lineTo(1760,760),o.lineTo(1803,835),o.lineTo(1812,886),o.lineTo(1860,1020),o.lineTo(20,1020),o.clip();const s=(1.12*es-128)/22;for(let c=23;c>=0;c--){const d=c===0?78:c===1?50:s,h=i-(c===0?39:c===1?103:128+(c-1.5)*s);if(h<-d||h>es+d)continue;const p=Rc(h-d*.34),v=Rc(h+d*.34);o.save(),o.translate((p.x+v.x)/2,(p.y+v.y)/2),o.rotate(Math.atan2(p.y-v.y,p.x-v.x)),o.translate(-d/2,-1),o.fillStyle="#181c25",o.fillRect(0,-5,d+.6,4);for(let m=0;m<4;m++)Ri(o,d*(m<2?.13+m*.1:.76+(m-2)*.1),-2,2.3,2,"#12151c");if(o.fillStyle="#241d21",o.fillRect(1,-15,d-2,11),o.fillStyle="#36323a",o.fillRect(1,-16,d-2,2),Ai(o,2,-16,d-2,-16,.9,"#efc69a"),c>=2){for(let m=0;m<10;m++){const g=5+m*7.5;o.fillStyle=Ze(c*19+m)>.33?"#e1ae6a":"#765342",o.fillRect(g,-13,5,6),o.fillStyle="#593727",o.fillRect(g+2,-13,.7,6)}Ai(o,2,-5,d-2,-5,.8,"#b3906b"),c===23&&ni(o,1,-7,7,6,"#ff5422")}else if(!c){o.fillStyle="#161a22",o.fillRect(2,-17,56,13),o.fillRect(58,-21,18,16),o.fillRect(9,-25,5,10),o.fillRect(7,-26,9,3),o.fillStyle="#efbb77",o.fillRect(64,-18,6,6);for(let m=0;m<3;m++)Ri(o,17+m*11,-5,5,5,"#574948",1);ni(o,2,-10,11,6,"#ffe1aa")}o.restore()}o.restore();const l=o.createLinearGradient(100,0,350,0);if(l.addColorStop(0,"black"),l.addColorStop(1,"transparent"),o.save(),o.globalCompositeOperation="destination-out",o.fillStyle=l,o.fillRect(0,700,350,380),o.restore(),i>12&&i<es)for(let c=0;c<46;c++){const d=3.4*jn(c/46+e/3.4);if(d*ip>i-12)continue;const h=Rc(i-12-d*ip);o.save(),o.globalAlpha=.55*(1-d/3.4)*rn(115,330,Rc(i).x),ni(o,h.x-10*d,h.y-25-26*d+Ce(c*3)*d*4,9+d*15,6+d*10,"#fff9ed"),o.restore()}}function nS(o,e,i,s,l){o.save(),o.translate(e,i),o.rotate(.7+Ce(l)*1.25),o.scale(s,s*(.13+.87*Math.abs(_o(l*.73)))),o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(0,-.76,1,0),o.quadraticCurveTo(.2,.72,-1,0),o.fillStyle=_o(l*.73)>0?"#f0ba59":"#b27632",o.fill(),Ai(o,-1,0,.8,0,.06,"#fff1b5"),o.restore()}function UR(o,e){DR(o,e);for(let i=0;i<56;i++){const s=i%3,l=2200*jn(Ze(i)-e*[1,3,7][s]/2200)-140,c=[375,715,1015][s]+Ze(i+21)*122+14*Ce(e*.35+i);ni(o,l,c,120+Ze(i)*146,30+45*Ze(i+9),"rgba(209,228,252,"+(.06+.09*(1+Ce(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const s=jn(e/13+i*.51);o.globalAlpha=Ce(Na*s),nS(o,1e3-80*s+18*Ce(e+i),452+s*202,5,e+i)}o.globalAlpha=1,ni(o,917+55*Ce(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*Ce(e))+")");for(let i=0;i<38;i++)Ri(o,1130+Ze(i)*435+Ce(i+e)*10,440*jn(Ze(i+5)-e*.024),.7+NR(i),1,"rgba(255,245,205,.52)")}function NR(o){return Ze(o+118)}function iS(o,e,i){const s=i?e%23:e%29,l=s-(i?s<6?3.2:s<14?10:18:s<10?5.6:s<19?14:25),c=rn(0,i?.09:.075,l)*rn(i?.28:.245,.115,l);if(!c)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,p,v,m,g]of d)o.save(),o.translate(h,p),o.rotate(g),o.beginPath(),o.moveTo(-v,0),o.quadraticCurveTo(0,-m*2.7,v,0),o.quadraticCurveTo(0,m*(-2.7+5*c),-v,0),o.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",o.fill(),o.beginPath(),o.moveTo(-v,0),o.quadraticCurveTo(0,m*(-2.2+4*c),v,0),o.lineWidth=i?1.35:h>1120?1.3:2.2,o.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",o.stroke(),o.restore()}function LR(o,e){iS(o,e,!0);for(const i of[!1,!0]){o.save(),o.translate(i?1393:1540,i?925:276),o.rotate(i?.12:.18);const s=i?108:107,l=i?48:24;for(let c=0;c<84;c++){const d=eS*(c/84+e/(i?-32:12)),h=s*_o(d),p=l*Ce(d);if(i&&h<12&&h>-38&&p<-25||!i&&p<0&&Math.abs(h)<88)continue;const v=c%7===0?.88:.951;Ai(o,h*v,p*v,h,p,c%7?1.1:2.4,c%7?"#88e8fcbb":"#efffff"),c%28===0&&ni(o,h,p,16,11,"#91efff")}if(i){const c=jn(e/7);o.globalAlpha=.65*Ce(c*Na),Ri(o,0,0,s*c,l*c,"#adfcff",2)}o.restore()}ni(o,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*Ce(e*.91))+")");for(let i=0;i<2;i++){const s=jn((e-i*.26)/8.8)*3.5;s<1&&(o.globalAlpha=.7*Ce(s*Na),Ri(o,738,505,96*s,23*s,"#fff2ca",1.5),o.globalAlpha=1)}ni(o,521,577,14,26,"rgba(255,236,176,"+(.2+.15*Ce(e))+")")}const aS=o=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+o+".png",e},Hc=aS("prince89"),rS=aS("guestSource"),OR=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let gr;function PR(o){if(!gr){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});zR(i);const s=i.getImageData(0,0,440,587);for(let h=0;h<s.data.length;h+=4){const[p,v,m]=[s.data[h],s.data[h+1],s.data[h+2]];m>155&&v>140&&m-p>18&&(s.data[h+3]=0)}i.putImageData(s,0,0),gr=document.createElement("canvas"),gr.width=440,gr.height=670;const l=gr.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const p=h-220,v=378-.31*p,m=178-.135*p;l.drawImage(e,h,0,1,165,h,m-165,1,165),l.drawImage(e,h,165,1,200,h,m,1,v-m),l.drawImage(e,h,365,1,222,h,v,1,222)}const c=document.createElement("canvas");c.width=440,c.height=670;const d=c.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const p=.135*Bc(0,h-330);d.drawImage(gr,0,h,440,1,p,h,440,1)}gr=c}o.drawImage(gr,1377,466,286,381*670/587)}function zR(o){o.save(),o.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");o.clip(e),o.drawImage(Hc,0,0,440,587),o.restore(),o.clip(OR,"evenodd"),o.drawImage(rS,0,0,440,587),o.strokeStyle="rgba(38,29,31,.75)",o.lineWidth=4,o.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),o.restore()}const sS=[],uo=document.createElement("canvas");function IR(o){if(uo.width===540||!o.naturalWidth)return;uo.width=540,uo.height=590;const e=uo.getContext("2d",{willReadFrequently:!0});e.drawImage(o,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),s=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],c=new Float32Array(s),d=[];for(let h=0;h<590;h++)for(let p=0;p<540;p++)s[(h*540+p)*4+3]=0;for(const[h,p,v,m,g]of l){const x=_o(g),y=Ce(g);for(let E=Ml(1,p-v-m);E<Bc(589,p+v+m);E++)for(let A=Ml(1,h-v-m);A<Bc(539,h+v+m);A++){const M=A-h,S=E-p,z=Math.pow(Math.abs((M*x+S*y)/v),4)+Math.pow(Math.abs((S*x-M*y)/m),4);if(z>2.65)continue;const P=(E*540+A)*4;s[P+3]===0&&d.push(P),s[P+3]=Ml(s[P+3],255*rn(2.65,1,z))}}for(const h of d){const p=Math.floor(h/2160),v=h/4%540,m=(p*540+(p>470?328:v>260?207:109))*4;for(let g=0;g<3;g++)c[h+g]=s[m+g]}for(let h=0;h<130;h++)for(const p of d)for(let v=p;v<p+3;v++){const m=(c[v-4]+c[v+4]+c[v-2160]+c[v+2160])*.25;c[v]+=1.88*(m-c[v])}for(const h of d)for(let p=0;p<3;p++)s[h+p]=c[h+p]+(Ze(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,p,v,m]of[[1466,476,84,84],[1334,629,181,63]]){const g=document.createElement("canvas");g.width=v,g.height=m;const x=g.getContext("2d",{willReadFrequently:!0});x.drawImage(o,h,p,v,m,0,0,v,m);const y=x.getImageData(0,0,v,m);for(let E=0;E<v*m;E++){const A=E*4,M=((p-120+Math.floor(E/v))*540+h-1200+E%v)*4;y.data[A+3]=s[M+3]*rn(9,43,s[M+2]-y.data[A+2])}x.putImageData(y,0,0),sS.push(g)}}function yx(o,e,i,s,l){o.save(),o.translate(e,i),o.scale(s,s),o.rotate(-.24);const c=Ce(l)*.79+.36;for(const d of[-1,1]){o.save(),o.scale(d,1),o.rotate(.1*_o(l));const h=-c*.48;o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(.18,h*.8,.5,h);for(let v=1;v<=6;v++)o.quadraticCurveTo(.54-v*.045,h+v*.026+.018,.51-v*.045,h+v*.019);o.quadraticCurveTo(.1,.12,0,.06);const p=o.createLinearGradient(0,0,.43,h);p.addColorStop(0,d===1?"#fae2c3":"#c99e76"),p.addColorStop(1,"#fffdf5"),o.fillStyle=p,o.fill(),o.strokeStyle="#fff7dc",o.lineWidth=.009,o.stroke(),o.restore()}o.fillStyle="#fff7e1",o.beginPath(),o.moveTo(-.23,.12),o.lineTo(-.19,.2),o.lineTo(.07,.03),o.fill(),Ri(o,0,.03,.12,.054,"#fff7e9"),Ri(o,.106,-.015,.042,.04,"#fff8ee"),Ai(o,.14,-.018,.184,-.012,.016,"#d39a54"),o.restore()}function BR(o,e,i,s,l){const c=e%16;(e%29<l||e%29>l+.26)&&iS(o,e,!1),uo.width===540&&o.drawImage(uo,1200,120),sS.forEach((d,h)=>{const p=jn(e/(10+h*3)+(h?.77:.59));o.save(),o.globalAlpha=rn(0,.14,p)*rn(1,.81,p)*(1-i*rn(390,460,p*855)),o.translate(1435+105*Ce(p*6+h)+h*68,855*p),o.rotate(1.15*Ce(p*8+h)),o.scale(.94,.79+.21*_o(p*17)),o.drawImage(d,-d.width/2,-d.height/2),o.restore()});for(let d=0;d<5;d++){let h=jn((e+1.4*d)/8.7);o.globalAlpha=Ce(h*Na)*.94;const p=d<2?420+132*d+95*Ce(5*h+d):1210+68*d+h*150+60*Ce(5*h+d);i&&p>1360&&h>.35&&h<.8&&(o.globalAlpha*=1-i),nS(o,p,-12+1140*h,15+d*4,e*1.7+d)}o.globalAlpha=1;for(let d=0;d<7;d++){const h=jn(e/12.4+d/7);o.globalAlpha=rn(0,.12,h)*rn(1,.87,h)*(1-i*.78*rn(340,440,490-460*h)),yx(o,1302+363*h+74*Ce(d*8+h*2),465+d*9-498*h-52*Ce(4*h+d),[38,64,49,85,46,58,36][d],d*3+11*e-3.45*Ce(3.1*e+d))}if(!s&&c>2&&c<3&&!i&&(o.globalAlpha=.78*Ce(Na*(c-2)),yx(o,1970-530*(c-2),345-375*(c-2),246,e*11)),o.globalAlpha=1,!i&&c>7&&c<9){const d=(c-7)/2;o.globalAlpha=Ce(d*Na)*.65,ni(o,1110,606+65*d,19,13,"#fff4b6"),o.globalAlpha=1}if(i>0&&Hc.naturalWidth){if(o.save(),o.translate(1534,707),o.rotate(-.31),o.globalAlpha=i*.74,Ri(o,0,2,56,3,"rgba(16,20,30,.35)"),o.restore(),o.save(),o.globalAlpha=rn(.12,.81,i),i<1){o.beginPath();for(let d=0;d<2;d++)for(let h=0;h<=60;h++){const p=5*(d?60-h:h);o.lineTo(1372+p,702+(d?1:-1)*(i*(d?215:340)+8*Ce(p*.17)+5*Ce(p*.47)))}o.clip()}rS.naturalWidth?PR(o):o.drawImage(Hc,1377,466,286,381),o.restore()}}function FR(o,e,i,s,l,c,d){const h=e%19,p=h>4&&h<4.85&&s<0?Ce((h-4)*3.69)**2:0,v=e%6.7;if(v<1.2){const m=Ml(0,v-.82)**2;Ri(o,1075-160*m,356+1490*m,2,1+v*3,"#bef2ffb3")}p&&(o.globalAlpha=p,ni(o,636,91,520,275,"#a3dcffab"),ni(o,1070,366,120,80,"#a4e6ff88"),Ai(o,711,992,910,858,3,"#c9efff"),o.globalAlpha=1);for(let m=0;m<(d?100:240);m++){const g=m<9?i:m<125?.85*i+.15*e:.68*i+.32*e,y=jn(g*(.45+.5*Ze(m+3))+Ze(m+7))*1250-80,E=2100*Ze(m)-200+y*.215;if(E>1100&&E<1490&&y<405)continue;const A=rn(1300,1690,E)*rn(550,930,y);if(A*l>.6)continue;const M=m<9?3.4:1.1,S=(m<9?118:59)*c+2;Ai(o,E,y,E-S*.215,y-S,M,A>.4?"#ffd6936a":m<9?"#cce6ff8c":"#c3e2ff48"),m<9&&c<.65&&Ri(o,E,y,3.6,6.3,"#dcfaffae",1.3)}for(let m=0;m<12;m++){const g=jn(i*1.52+Ze(m)),x=560+405*Ze(m+12),y=655-(x-560)*.85+210*(Ze(m+27)-.5);if(g<.53){const E=(.53-g)*560;Ai(o,y-E*.215-5,x-E-22,y-E*.215,x-E,1.4,"#c9eaff85");continue}o.globalAlpha=(1-g)*1.55,Ri(o,y,x,1+36*(g-.53),.5+7*(g-.53),"#ffdfad",1.5),o.globalAlpha=1}if(s>.32&&s<1.84){const m=rn(.32,1.86,s),g=1615+39*m,x=678+185*m;o.globalAlpha=rn(.32,.54,s)*rn(1.84,1.53,s),Ri(o,g,x,4,9,"#a0bedb",1.5),ni(o,g+1,x+4,6,6,s>1?"#ffb245":"#fff"),o.globalAlpha=1}ni(o,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let m=0;m<15;m++){const g=jn(e*(.7+Ze(m)*.5)+Ze(m)),x=1490+Ze(m)*276+95*g,y=1010-(x-1490)*.52-g*90;o.globalAlpha=Ce(Na*g)*(.45+l*.5),Ai(o,x,y,x+2+l*15,y-5-l*19,1+Ze(m)*2,"#ffb44e")}if(o.globalAlpha=1,l>0){o.save(),o.globalAlpha=l;for(let m=0;m<19;m++){const g=jn(e*1.45+Ze(m)),x=Ce(Na*g),y=1485+205*Ze(m+23),E=1017-(y-1485)*.52,A=35+x*(45+125*Ze(m+6)),M=A*(.26+.76*Ze(m)),S=28*Ce(e*9+m*2);o.beginPath(),o.moveTo(y,E),o.bezierCurveTo(y+A*.35,E-5-S,y+A*.47,E-M*.86+S,y+A,E-M),o.bezierCurveTo(y+A*.51,E-M*.76+S,y+A*.48,E+19-S,y,E),o.fillStyle=m%3?"#ff721fb0":"#ffda74bb",o.fill(),o.strokeStyle="#ffde8ca6",o.lineWidth=1.6,o.stroke()}for(let m=0;m<33;m++){const g=jn(e*1.32+Ze(m)),x=1502+280*Ze(m+44)+90*g,y=1020-(x-1500)*.47-180*g;Ai(o,x,y,x+10,y-13,2,"#ffc46adc")}for(let m=0;m<12;m++)ni(o,1650+m*14+Ce(e*6+m)*23,900-m*27,45,80,"#fff1d637");Ai(o,804,932,921,853,4,"#ffdc85");for(let m=0;m<30;m++){const g=715+m*9,x=803-m*5+12*Ce(m+e*3);Ai(o,x,g,x+47*Ze(m),g,3,"#ffab5759")}o.restore()}}class HR{constructor(){jt(this,"canvas",document.createElement("canvas"));jt(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));jt(this,"texture",new Wx(this.canvas));jt(this,"guest",!1);jt(this,"p",0);jt(this,"t",0);jt(this,"rain",0);jt(this,"speed",1);jt(this,"power",0);jt(this,"age",-1);jt(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));jt(this,"last",-2);jt(this,"quietUntil",0);jt(this,"lastGuestToggle",-1/0);jt(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=Kn}reset(){this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}trigger(e){if(e==="mingfei"&&Hc.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const s=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=s&&l<s+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):!1}draw(e,i,s){this.t+=i;const l=this.reduced.matches,c=innerWidth<700;this.p=l?Number(this.guest):rm(this.p+i*(this.guest?1/1.05:-1/.45)),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=rn(1.23,1.59,d)*rn(3.21,1.76,d),this.speed=1-.88*rn(.35,1.1,d)*rn(3.6,2.32,d),this.rain+=i*this.speed,this.t-this.last<1/(c?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const h=this.c,p=l?0:this.t;h.clearRect(0,0,1920,1088),h.save(),e==="academy"&&UR(h,l?11:p),e==="courtyard"&&LR(h,p),e==="mingfei"&&(s==null?void 0:s.naturalWidth)===1920&&IR(s),e==="mingfei"&&BR(h,p,this.p,c,this.skipBlink),e==="zihang"&&!l&&FR(h,p,this.rain,d<0&&p<this.quietUntil?5:d,this.power,this.speed,c),h.restore(),this.texture.needsUpdate=!0}get time(){return this.reduced.matches?0:this.t}}function ap(o,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(o*e)))}function Cc(o){return o==="dawn"?1:o==="rain_fire"?2:0}class GR{constructor(e,i){jt(this,"container");jt(this,"renderer");jt(this,"scene");jt(this,"camera");jt(this,"quadMat");jt(this,"loader",new XE);jt(this,"cache",new Map);jt(this,"pending",new Map);jt(this,"disposed",!1);jt(this,"rescue");jt(this,"fallbackColor");jt(this,"fallbackDepth");jt(this,"disposables",[]);jt(this,"rafId",0);jt(this,"clock",new qE);jt(this,"pointerTarget",new Te(0,0));jt(this,"pointerSmooth",new Te(0,0));jt(this,"dragOffset",new Te(0,0));jt(this,"isDragging",!1);jt(this,"lastDrag",{x:0,y:0});jt(this,"currentConfig");jt(this,"transitionProgress",1);jt(this,"transitionDuration",1.35);jt(this,"art",new HR);jt(this,"oldLayer",new Wx(document.createElement("canvas")));jt(this,"focusSmooth",new Te(.64,.56));jt(this,"lastFrame",0);jt(this,"animate",()=>{this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),s=this.currentConfig.id;this.art.draw(s,i,this.quadMat.uniforms.uTexCurr.value.image),Aa.storm(s==="zihang",this.art.speed,this.art.power),this.quadMat.uniforms.uMode.value=s==="courtyard"?3:Cc(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const l=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,l),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const c=new Te(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);s==="mingfei"&&innerWidth/innerHeight<.8&&(c.x+=this.art.p*.05),this.focusSmooth.copy(c);const d=ac.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),h=ac.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(d,h),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.rescue){const p=this.quadMat.uniforms.uTexCurr.value.image;p!=null&&p.naturalWidth&&(this.rescue.canvas.style.objectPosition=c.x*100+"% 50%",this.rescue.drawImage(p,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const s=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new CR({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(ap(s,l)),this.renderer.setSize(s,l),this.renderer.outputColorSpace=Zn,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=Kn,this.disposables.push(this.oldLayer),this.scene=new LE,this.camera=new jx(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new W_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=Zn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new W_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.quadMat=new Pa({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:s/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Cc(i.mood)},uMoodPrev:{value:Cc(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new Te(0,0)},uFocus:{value:new Te(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new Te},uAwaken:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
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
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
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
 }
 return col;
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

 }else if(mode>2.5){
 float pool=softZone(p,vec2(603.,511.),vec2(289.,61.));
 float side=smoothstep(963.,990.,x)*(1.-smoothstep(1190.,1270.,x))*smoothstep(481.,525.,y)*(1.-smoothstep(595.,651.,y))*smoothstep(1275.,1300.,x+.5*y);
 float nearPool=softZone(p,vec2(305.,693.),vec2(188.,39.));
 float roots=softZone(p,vec2(592.,485.),vec2(113.,60.));
 side*=smoothstep(1055.,1090.,x)*(1.-smoothstep(1170.,1215.,x));
 float wave=max(pool*(1.-roots),max(side,nearPool));
 wave=max(wave,.26*softZone(p,vec2(465.,405.),vec2(91.,24.)));
 float w=sin(y*.24+t*2.4+x*.032)+.6*sin(y*.53-t*1.6-x*.043);
 dx=2.7*w*wave;dy=1.19*w*wave;
 dx+=wind*(4.8*softZone(p,vec2(726.,92.),vec2(196.,204.))+2.*softZone(p,vec2(460.,127.),vec2(197.,158.))+softZone(p,vec2(1549.,225.),vec2(94.,43.)));
 float hair=max(softZone(p,vec2(1240.,672.),vec2(100.,183.)),softZone(p,vec2(1566.,679.),vec2(101.,186.)));
 dx+=1.2*wind*softZone(p,vec2(1502.,451.),vec2(33.,24.));
 dx+=hair*(4.9*sin(t*1.56+y*.009)+1.4*sin(t*2.+x*.05));
 dy+=hair*2.4*sin(t*1.56+y*.009);
 dx+=sin(t*1.52+y*.016)*3.4*softZone(p,vec2(1401.,644.),vec2(194.,102.))*(1.-softZone(p,vec2(1393.,698.),vec2(43.,136.)));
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
          if (mood > 1.5) {
            vec2 heatCenter = vec2(.862,.123);
            float hDist = length((displaced - heatCenter) * vec2(1.0, 1.55));
            float heatMask = exp(-hDist * hDist * 139.0) * (0.45 + awakenVal * 1.25);
            float shimmer = sin(displaced.y * 64.0 - timeVal * 6.2 + displaced.x * 18.0);
            displaced.x += shimmer * 0.0014 * heatMask;
          }

          if(activeLayer)displaced=windUv(displaced,timeVal,uMode);
          vec2 safeUv = clamp(displaced, 0.002, 0.998);
          vec3 col = texture2D(colorTex, safeUv).rgb;

          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          if(activeLayer)col=weather(col,safeUv,timeVal,uMode);
          vec4 art=activeLayer?texture2D(uArt,safeUv):texture2D(uOldArt,safeUv);col=mix(col,art.rgb,art.a);
          float lift = mood > 1.5 ? 0.29 : 0.22;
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
          } else {
            float heat=softZone(safeUv,vec2(.835,.109),vec2(.14,.19));
            col+=heat*(.05+.15*awakenVal)*vec3(1.,.45,.12);
          }
          return col;
        }

        void main() {
          float breathX = sin(uTime * 0.36) * 0.14;
          float breathY = cos(uTime * 0.27) * 0.08;
          vec2 camShift = vec2(uPointer.x + breathX, uPointer.y + breathY);

          float easeMix = uMix * uMix * (3.0 - 2.0 * uMix);
          float zoomCurr = 1.046;
          vec2 uvCurr = coverUv(vUv, uAspect, uImgAspectCurr, zoomCurr, uFocus);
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
      `});const c=new Ll(2,2),d=new ta(c,this.quadMat);this.scene.add(d),this.disposables.push(c,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,s){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const c=this.pending.get(e.id);if(c){c.push(()=>{const x=this.cache.get(e.id);x?i==null||i(x):s==null||s()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const x of d)x()};let p=null,v=null,m=1920/1088;const g=()=>{if(!p||!v)return;const x={color:p,depth:v,aspect:m};this.cache.set(e.id,x),h(),i==null||i(x)};this.loader.load(e.imageUrl,x=>{if(this.disposed){x.dispose();return}x.colorSpace=Zn,x.minFilter=vr,x.magFilter=Kn,x.anisotropy=8,x.wrapS=Fi,x.wrapT=Fi;const y=x.image;y!=null&&y.width&&(y!=null&&y.height)&&(m=y.width/y.height),p=x,this.disposables.push(x),g()},void 0,()=>{this.disposed||(h(),s==null||s())}),this.loader.load(e.depthUrl,x=>{if(this.disposed){x.dispose();return}x.colorSpace=Ca,x.minFilter=Kn,x.magFilter=Kn,x.wrapS=Fi,x.wrapT=Fi,v=x,this.disposables.push(x),g()},void 0,()=>{v=this.fallbackDepth,g()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=Cc(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const i=this.oldLayer.image.getContext("2d");i.clearRect(0,0,1920,1088),i.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.reset(),this.loadSceneAssets(e,s=>{this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=s.color,this.quadMat.uniforms.uDepthCurr.value=s.depth,this.quadMat.uniforms.uImgAspectCurr.value=s.aspect)})}triggerAwaken(){return this.art.trigger(this.currentConfig.id)}bindEvents(){const e=this.renderer.domElement,i=m=>{const g=e.getBoundingClientRect(),x=(m.clientX-g.left)/Math.max(1,g.width)*2-1,y=-((m.clientY-g.top)/Math.max(1,g.height)*2-1);if(this.pointerTarget.set(x,y),this.isDragging){const E=(m.clientX-this.lastDrag.x)/Math.max(1,g.width),A=-(m.clientY-this.lastDrag.y)/Math.max(1,g.height);this.lastDrag={x:m.clientX,y:m.clientY},this.dragOffset.x=ac.clamp(this.dragOffset.x+E*2.2,-.85,.85),this.dragOffset.y=ac.clamp(this.dragOffset.y+A*1.8,-.6,.6)}},s=m=>{this.isDragging=!0,this.lastDrag={x:m.clientX,y:m.clientY}},l=()=>{this.isDragging=!1},c=()=>{const m=Math.max(1,this.container.clientWidth),g=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==ap(m,g)&&this.renderer.setPixelRatio(ap(m,g)),this.renderer.setSize(m,g),this.quadMat.uniforms.uAspect.value=m/g},d=this.renderer.domElement,h=()=>{if(this.rescue)return;const m=document.createElement("canvas");m.width=1920,m.height=1088,m.style.objectFit="cover";const g=m.getContext("2d",{willReadFrequently:!0});g&&(this.rescue=g,d.style.display="none",this.container.appendChild(m))},p=()=>{var m;(m=this.rescue)==null||m.canvas.remove(),this.rescue=void 0,d.style.display=""};d.addEventListener("webglcontextlost",h),d.addEventListener("webglcontextrestored",p),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",s),window.addEventListener("pointerup",l);const v=new ResizeObserver(c);v.observe(this.container),window.addEventListener("resize",c),this.disposables.push({dispose:()=>{d.removeEventListener("webglcontextlost",h),d.removeEventListener("webglcontextrestored",p),p(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",s),window.removeEventListener("pointerup",l),v.disconnect(),window.removeEventListener("resize",c)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();Aa.storm(!1,1,0),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function VR(){const o=An.useRef(null),e=An.useRef(null),[i,s]=An.useState("academy"),[l,c]=An.useState("mingfei"),d=An.useRef(0),[h,p]=An.useState(""),[v,m]=An.useState(!1),[g,x]=An.useState(!1),[y,E]=An.useState(!1);An.useEffect(()=>{const L=o.current;if(!L)return;const I=new GR(L,Ed);return I.preloadScenes([Td,Ys.mingfei.scene,Ys.zihang.scene]),e.current=I,()=>{I.dispose(),e.current=null}},[]);const A=An.useCallback((L,I=!1)=>{const D=e.current;if(!D)return;const C=++d.current;p("正在载入场景…"),D.whenReady(L,H=>{if(!(d.current!==C||e.current!==D)){if(!H){p("画面未载入，请重新点击。");return}if(p(""),x(!1),E(!1),D.transitionTo(L),L.id==="academy"||L.id==="courtyard")s(L.id);else if(s("character"),c(L.id),I){Aa.playSceneTransition(L.id);return}Aa.playPortalChime()}})},[]),M=An.useCallback(()=>A(Ys[l].scene),[A,l]),S=An.useCallback(()=>A(Td),[A]),z=An.useCallback(()=>A(Ed),[A]),P=An.useCallback(()=>{const L=e.current;!L||i!=="character"||!L.triggerAwaken()||(E(L.guest),L.guest&&Aa.playAwakenChord(l))},[l,i]),N=An.useCallback(L=>{L===l&&i==="character"?P():A(Ys[L].scene,!0)},[l,P,i,A]);An.useEffect(()=>{const L=I=>{if(I.target instanceof HTMLInputElement||I.target instanceof HTMLTextAreaElement)return;if(I.repeat){I.preventDefault();return}const D=I.key.toLowerCase();if(D==="m"){m(Aa.toggle());return}if(D==="h"){x(C=>!C);return}if(I.key==="Escape"){g?x(!1):i==="character"?S():i==="courtyard"&&z();return}if(!(I.target instanceof HTMLButtonElement&&(D==="enter"||D===" "&&i!=="character"))){if(i!=="character"){I.key==="Enter"&&(I.preventDefault(),i==="academy"?S():M());return}if(I.key==="1"||I.key==="2"){const C=bd[Number(I.key)-1];C&&N(C)}else(I.key===" "||I.code==="Space")&&(I.preventDefault(),P())}};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[M,S,z,N,P,i,g]);const q=Ys[l],V=i==="academy"?Ed:i==="courtyard"?Td:q.scene;return Rt.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":V.id,"data-guest":String(y),style:{"--accent":V.accentHex,"--secondary":V.secondaryHex,"--scrim-rgb":V.scrimRgb},children:[Rt.jsx("div",{ref:o,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Rt.jsx("div",{className:"editorial-scrim","data-zen":String(g),"aria-hidden":"true"}),Rt.jsxs("div",{className:"editorial-layer","data-zen":String(g),children:[Rt.jsxs("header",{className:"top-bar",children:[Rt.jsx("div",{className:"top-left",children:i!=="academy"?Rt.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?S:z,children:[Rt.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Rt.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Rt.jsx("kbd",{children:"Esc"})]}):Rt.jsx("span",{className:"motto-mark",children:kr.latinMotto})}),Rt.jsxs("div",{className:"top-right",children:[Rt.jsxs("button",{type:"button",className:"ghost-link","data-active":String(v),onClick:()=>m(Aa.toggle()),children:[Rt.jsx("span",{children:v?"声景 · 鸣响":"声景"}),Rt.jsx("kbd",{children:"M"})]}),Rt.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{Aa.playUiTick(),x(!0)},children:[Rt.jsx("span",{children:"纯净观赏"}),Rt.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Rt.jsxs("main",{className:"editorial-main fade-reveal",children:[Rt.jsxs("div",{className:"crest-eyebrow",children:[Rt.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Rt.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Rt.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Rt.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Rt.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Rt.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Rt.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Rt.jsx("span",{children:kr.eyebrow})]}),Rt.jsx("h1",{className:"hero-title",children:kr.titleZh}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:kr.subtitleZh})]}),Rt.jsx("p",{className:"hero-lead",children:kr.lead}),Rt.jsx("dl",{className:"facts-strip",children:kr.facts.map(L=>Rt.jsxs("div",{className:"fact-item",children:[Rt.jsxs("dt",{children:[L.index," · ",L.label]}),Rt.jsx("dd",{children:L.value})]},L.index))}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:S,children:[Rt.jsx("span",{children:kr.enterCta}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Rt.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Rt.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Rt.jsx("h1",{className:"hero-title",children:"诺玛"}),Rt.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>M(),children:[Rt.jsx("span",{children:"步入言灵人物志"}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Rt.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Rt.jsxs("div",{className:"char-meta-eyebrow",children:[Rt.jsx("span",{children:q.chapterLabel}),Rt.jsx("span",{className:"sep",children:"/"}),Rt.jsxs("span",{className:"accent-text",children:[q.bloodlineLabel," · 「",q.yanlingName,"」"]})]}),Rt.jsxs("div",{className:"char-heading-block",children:[Rt.jsx("span",{className:"ghost-index","aria-hidden":"true",children:q.order}),Rt.jsx("h1",{className:"hero-title char-title",children:q.nameZh}),Rt.jsxs("p",{className:"char-en",children:[q.nameEn," · ",q.yanlingCode]})]}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:q.sceneTitle})]}),Rt.jsxs("blockquote",{className:"char-quote",children:["“",q.quote,"”"]}),Rt.jsx("p",{className:"char-lore",children:q.loreNote}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:P,children:[Rt.jsx("span",{children:l==="mingfei"?y?"送别路鸣泽":"唤出小恶魔":q.awakenLabel}),Rt.jsx("kbd",{children:"Space"})]})})]},q.id),Rt.jsx("footer",{className:"bottom-bar",children:i==="academy"?Rt.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Rt.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Rt.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[bd.map((L,I)=>{const D=Ys[L],C=L===l;return Rt.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(C),onClick:()=>N(L),children:[Rt.jsx("span",{className:"tab-idx",children:D.order}),Rt.jsx("span",{className:"tab-name",children:D.nameZh}),Rt.jsxs("span",{className:"tab-yanling",children:["「",D.yanlingName,"」"]}),I<bd.length-1&&Rt.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},L)}),Rt.jsxs("span",{className:"nav-hint",children:["数字键 1–2 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":"空格 君焰"]})]})})]}),h&&Rt.jsx("div",{className:"scene-notice",role:"status",children:h}),g&&Rt.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{Aa.playUiTick(),x(!1)},children:"显示文字 · H"})]})}JM.createRoot(document.getElementById("root")).render(Rt.jsx(An.StrictMode,{children:Rt.jsx(VR,{})}));
