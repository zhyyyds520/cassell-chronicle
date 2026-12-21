var G1=Object.defineProperty;var V1=(o,e,i)=>e in o?G1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Xt=(o,e,i)=>V1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var vd={exports:{}},pl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function X1(){if(h_)return pl;h_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:c}}return pl.Fragment=e,pl.jsx=i,pl.jsxs=i,pl}var d_;function k1(){return d_||(d_=1,vd.exports=X1()),vd.exports}var Rt=k1(),_d={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function q1(){if(p_)return ae;p_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=S&&w[S]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function z(w,Z,pt){this.props=w,this.context=Z,this.refs=y,this.updater=pt||A}z.prototype.isReactComponent={},z.prototype.setState=function(w,Z){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,Z,"setState")},z.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function P(){}P.prototype=z.prototype;function N(w,Z,pt){this.props=w,this.context=Z,this.refs=y,this.updater=pt||A}var q=N.prototype=new P;q.constructor=N,M(q,z.prototype),q.isPureReactComponent=!0;var V=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(w,Z,pt){var lt=pt.ref;return{$$typeof:o,type:w,key:Z,ref:lt!==void 0?lt:null,props:pt}}function H(w,Z){return C(w.type,Z,w.props)}function ut(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function st(w){var Z={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(pt){return Z[pt]})}var gt=/\/+/g;function ht(w,Z){return typeof w=="object"&&w!==null&&w.key!=null?st(""+w.key):Z.toString(36)}function W(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(L,L):(w.status="pending",w.then(function(Z){w.status==="pending"&&(w.status="fulfilled",w.value=Z)},function(Z){w.status==="pending"&&(w.status="rejected",w.reason=Z)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function at(w,Z,pt,lt,Tt){var kt=typeof w;(kt==="undefined"||kt==="boolean")&&(w=null);var Dt=!1;if(w===null)Dt=!0;else switch(kt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(w.$$typeof){case o:case e:Dt=!0;break;case v:return Dt=w._init,at(Dt(w._payload),Z,pt,lt,Tt)}}if(Dt)return Tt=Tt(w),Dt=lt===""?"."+ht(w,0):lt,V(Tt)?(pt="",Dt!=null&&(pt=Dt.replace(gt,"$&/")+"/"),at(Tt,Z,pt,"",function(re){return re})):Tt!=null&&(ut(Tt)&&(Tt=H(Tt,pt+(Tt.key==null||w&&w.key===Tt.key?"":(""+Tt.key).replace(gt,"$&/")+"/")+Dt)),Z.push(Tt)),1;Dt=0;var At=lt===""?".":lt+":";if(V(w))for(var Bt=0;Bt<w.length;Bt++)lt=w[Bt],kt=At+ht(lt,Bt),Dt+=at(lt,Z,pt,kt,Tt);else if(Bt=E(w),typeof Bt=="function")for(w=Bt.call(w),Bt=0;!(lt=w.next()).done;)lt=lt.value,kt=At+ht(lt,Bt++),Dt+=at(lt,Z,pt,kt,Tt);else if(kt==="object"){if(typeof w.then=="function")return at(W(w),Z,pt,lt,Tt);throw Z=String(w),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Q(w,Z,pt){if(w==null)return w;var lt=[],Tt=0;return at(w,lt,"","",function(kt){return Z.call(pt,kt,Tt++)}),lt}function xt(w){if(w._status===-1){var Z=w._result,pt=Z();pt.then(function(lt){(w._status===0||w._status===-1)&&(w._status=1,w._result=lt,pt.status===void 0&&(pt.status="fulfilled",pt.value=lt))},function(lt){(w._status===0||w._status===-1)&&(w._status=2,w._result=lt,pt.status===void 0&&(pt.status="rejected",pt.reason=lt))}),w._status===-1&&(w._status=0,w._result=pt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Gt(w){var Z=I.T,pt={};pt.types=Z!==null?Z.types:null,I.T=pt;try{var lt=w(),Tt=I.S;Tt!==null&&Tt(pt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(L,St)}catch(kt){St(kt)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),I.T=Z}}function ie(w){var Z=I.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[w]:pt.indexOf(w)===-1&&pt.push(w)}else Gt(ie.bind(null,w))}var Re={map:Q,forEach:function(w,Z,pt){Q(w,function(){Z.apply(this,arguments)},pt)},count:function(w){var Z=0;return Q(w,function(){Z++}),Z},toArray:function(w){return Q(w,function(Z){return Z})||[]},only:function(w){if(!ut(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ae.Activity=p,ae.Children=Re,ae.Component=z,ae.Fragment=i,ae.Profiler=l,ae.PureComponent=N,ae.StrictMode=r,ae.Suspense=m,ae.ViewTransition=_,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,ae.__COMPILER_RUNTIME={__proto__:null,c:function(w){return I.H.useMemoCache(w)}},ae.addTransitionType=ie,ae.cache=function(w){return function(){return w.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(w,Z,pt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var lt=M({},w.props),Tt=w.key;if(Z!=null)for(kt in Z.key!==void 0&&(Tt=""+Z.key),Z)!D.call(Z,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&Z.ref===void 0||(lt[kt]=Z[kt]);var kt=arguments.length-2;if(kt===1)lt.children=pt;else if(1<kt){for(var Dt=Array(kt),At=0;At<kt;At++)Dt[At]=arguments[At+2];lt.children=Dt}return C(w.type,Tt,lt)},ae.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:c,_context:w},w},ae.createElement=function(w,Z,pt){var lt,Tt={},kt=null;if(Z!=null)for(lt in Z.key!==void 0&&(kt=""+Z.key),Z)D.call(Z,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Tt[lt]=Z[lt]);var Dt=arguments.length-2;if(Dt===1)Tt.children=pt;else if(1<Dt){for(var At=Array(Dt),Bt=0;Bt<Dt;Bt++)At[Bt]=arguments[Bt+2];Tt.children=At}if(w&&w.defaultProps)for(lt in Dt=w.defaultProps,Dt)Tt[lt]===void 0&&(Tt[lt]=Dt[lt]);return C(w,kt,Tt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(w){return{$$typeof:h,render:w}},ae.isValidElement=ut,ae.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:xt}},ae.memo=function(w,Z){return{$$typeof:g,type:w,compare:Z===void 0?null:Z}},ae.startTransition=Gt,ae.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},ae.use=function(w){return I.H.use(w)},ae.useActionState=function(w,Z,pt){return I.H.useActionState(w,Z,pt)},ae.useCallback=function(w,Z){return I.H.useCallback(w,Z)},ae.useContext=function(w){return I.H.useContext(w)},ae.useDebugValue=function(){},ae.useDeferredValue=function(w,Z){return I.H.useDeferredValue(w,Z)},ae.useEffect=function(w,Z){return I.H.useEffect(w,Z)},ae.useEffectEvent=function(w){return I.H.useEffectEvent(w)},ae.useId=function(){return I.H.useId()},ae.useImperativeHandle=function(w,Z,pt){return I.H.useImperativeHandle(w,Z,pt)},ae.useInsertionEffect=function(w,Z){return I.H.useInsertionEffect(w,Z)},ae.useLayoutEffect=function(w,Z){return I.H.useLayoutEffect(w,Z)},ae.useMemo=function(w,Z){return I.H.useMemo(w,Z)},ae.useOptimistic=function(w,Z){return I.H.useOptimistic(w,Z)},ae.useReducer=function(w,Z,pt){return I.H.useReducer(w,Z,pt)},ae.useRef=function(w){return I.H.useRef(w)},ae.useState=function(w){return I.H.useState(w)},ae.useSyncExternalStore=function(w,Z,pt){return I.H.useSyncExternalStore(w,Z,pt)},ae.useTransition=function(){return I.H.useTransition()},ae.version="19.3.1",ae}var m_;function qp(){return m_||(m_=1,_d.exports=q1()),_d.exports}var An=qp(),xd={exports:{}},ml={},Sd={exports:{}},yd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function Y1(){return g_||(g_=1,(function(o){function e(W,at){var Q=W.length;W.push(at);t:for(;0<Q;){var xt=Q-1>>>1,St=W[xt];if(0<l(St,at))W[xt]=at,W[Q]=St,Q=xt;else break t}}function i(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var at=W[0],Q=W.pop();if(Q!==at){W[0]=Q;t:for(var xt=0,St=W.length,Gt=St>>>1;xt<Gt;){var ie=2*(xt+1)-1,Re=W[ie],w=ie+1,Z=W[w];if(0>l(Re,Q))w<St&&0>l(Z,Re)?(W[xt]=Z,W[w]=Q,xt=w):(W[xt]=Re,W[ie]=Q,xt=ie);else if(w<St&&0>l(Z,Q))W[xt]=Z,W[w]=Q,xt=w;else break t}}return at}function l(W,at){var Q=W.sortIndex-at.sortIndex;return Q!==0?Q:W.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],g=[],v=1,p=null,_=3,S=!1,E=!1,A=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function N(W){for(var at=i(g);at!==null;){if(at.callback===null)r(g);else if(at.startTime<=W)r(g),at.sortIndex=at.expirationTime,e(m,at);else break;at=i(g)}}function q(W){if(A=!1,N(W),!E)if(i(m)!==null)E=!0,V||(V=!0,ut());else{var at=i(g);at!==null&&ht(q,at.startTime-W)}}var V=!1,L=-1,I=5,D=-1;function C(){return M?!0:!(o.unstable_now()-D<I)}function H(){if(M=!1,V){var W=o.unstable_now();D=W;var at=!0;try{t:{E=!1,A&&(A=!1,z(L),L=-1),S=!0;var Q=_;try{e:{for(N(W),p=i(m);p!==null&&!(p.expirationTime>W&&C());){var xt=p.callback;if(typeof xt=="function"){p.callback=null,_=p.priorityLevel;var St=xt(p.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){p.callback=St,N(W),at=!0;break e}p===i(m)&&r(m),N(W)}else r(m);p=i(m)}if(p!==null)at=!0;else{var Gt=i(g);Gt!==null&&ht(q,Gt.startTime-W),at=!1}}break t}finally{p=null,_=Q,S=!1}at=void 0}}finally{at?ut():V=!1}}}var ut;if(typeof P=="function")ut=function(){P(H)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,gt=st.port2;st.port1.onmessage=H,ut=function(){gt.postMessage(null)}}else ut=function(){y(H,0)};function ht(W,at){L=y(function(){W(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(W){switch(_){case 1:case 2:case 3:var at=3;break;default:at=_}var Q=_;_=at;try{return W()}finally{_=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,at){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Q=_;_=W;try{return at()}finally{_=Q}},o.unstable_scheduleCallback=function(W,at,Q){var xt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?xt+Q:xt):Q=xt,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,W={id:v++,callback:at,priorityLevel:W,startTime:Q,expirationTime:St,sortIndex:-1},Q>xt?(W.sortIndex=Q,e(g,W),i(m)===null&&W===i(g)&&(A?(z(L),L=-1):A=!0,ht(q,Q-xt))):(W.sortIndex=St,e(m,W),E||S||(E=!0,V||(V=!0,ut()))),W},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(W){var at=_;return function(){var Q=_;_=at;try{return W.apply(this,arguments)}finally{_=Q}}}})(yd)),yd}var v_;function W1(){return v_||(v_=1,Sd.exports=Y1()),Sd.exports}var Md={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function Z1(){if(__)return Pn;__=1;var o=qp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:v,containerInfo:p,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Pn.browser=function(v){return{$$typeof:c,_reason:v}},Pn.createPortal=function(v,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,_)},Pn.flushSync=function(v){var p=m.T,_=r.p;try{if(m.T=null,r.p=2,v)return v()}finally{m.T=p,r.p=_,r.d.f()}},Pn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},Pn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Pn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var _=p.as,S=g(_,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):_==="script"&&r.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Pn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=g(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},Pn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,S=g(_,p.crossOrigin);r.d.L(v,_,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Pn.preloadModule=function(v,p){if(typeof v=="string")if(p){var _=g(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},Pn.requestFormReset=function(v){r.d.r(v)},Pn.unstable_batchedUpdates=function(v,p){return v(p)},Pn.useFormState=function(v,p,_){return m.H.useFormState(v,p,_)},Pn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var x_;function j1(){if(x_)return Md.exports;x_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=Z1(),Md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function K1(){if(S_)return ml;S_=1;var o=W1(),e=qp(),i=j1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var x=!1,T=u.child;T;){if(T===a){x=!0,a=u,s=f;break}if(T===s){x=!0,s=u,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,s=u;break}if(T===s){x=!0,s=f,a=u;break}T=T.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,z=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function N(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(y=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function V(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ut=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),ie=Symbol.for("react.legacy_hidden"),Re=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case st:return"Profiler";case ut:return"StrictMode";case at:return"Suspense";case Q:return"SuspenseList";case Gt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ht:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Dt=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},F=[],pn=-1;function se(t){return{current:t}}function Qt(t){0>pn||(t.current=F[pn],F[pn]=null,pn--)}function Ct(t,n){pn++,F[pn]=t.current,t.current=n}var Me=se(null),Yt=se(null),U=se(null),b=se(null);function tt(t,n){switch(Ct(U,n),Ct(Yt,t),Ct(Me,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?yv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=yv(n),t=Mv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(Me),Ct(Me,t)}function mt(){Qt(Me),Qt(Yt),Qt(U)}function _t(t){var n=t.memoizedState;n!==null&&(ks._currentValue=n.memoizedState,Ct(b,t)),n=Me.current;var a=Mv(n,t.type);n!==a&&(Ct(Yt,t),Ct(Me,a))}function dt(t){Yt.current===t&&(Qt(Me),Qt(Yt)),b.current===t&&(Qt(b),ks._currentValue=re)}var Wt,Lt;function Pt(t){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+t+Lt}var _e=!1;function Mt(t,n){if(!t||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(wt){var X=wt}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(wt){X=wt}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){X=wt}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(wt){if(wt&&X&&typeof wt.stack=="string")return[wt.stack,X.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var O=x.split(`
`),Y=T.split(`
`);for(u=s=0;s<O.length&&!O[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Y.length&&!Y[u].includes("DetermineComponentFrameRoot");)u++;if(s===O.length||u===Y.length)for(s=O.length-1,u=Y.length-1;1<=s&&0<=u&&O[s]!==Y[u];)u--;for(;1<=s&&0<=u;s--,u--)if(O[s]!==Y[u]){if(s!==1||u!==1)do if(s--,u--,0>u||O[s]!==Y[u]){var et=`
`+O[s].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=s&&0<=u);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ee=Object.prototype.hasOwnProperty,Ht=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,le=o.unstable_shouldYield,Fe=o.unstable_requestPaint,G=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ot=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,It=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Je=o.log,xn=o.unstable_setDisableYieldValue,Ce=null,Ke=null;function Sn(t){if(typeof Je=="function"&&xn(t),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(Ce,t)}catch{}}var Bn=Math.clz32?Math.clz32:Eo,zl=Math.log,aa=Math.LN2;function Eo(t){return t>>>=0,t===0?32:31-(zl(t)/aa|0)|0}var Er=256,Tr=262144,ra=4194304;function Xi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function sa(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~f,s!==0?u=Xi(s):(x&=T,x!==0?u=Xi(x):a||(a=T&~t,a!==0&&(u=Xi(a))))):(T=s&~f,T!==0?u=Xi(T):x!==0?u=Xi(x):a||(a=s&~t,a!==0&&(u=Xi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function To(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Bn(a),u=1<<s;n|=t[s],a&=~u}return n}function kc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Il(){var t=ra;return ra<<=1,(ra&62914560)===0&&(ra=4194304),t}function bo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function br(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function qc(t,n,a,s,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,O=t.expirationTimes,Y=t.hiddenUpdates;for(a=x&~a;0<a;){var et=31-Bn(a),ft=1<<et;T[et]=0,O[et]=-1;var X=Y[et];if(X!==null)for(Y[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}a&=~ft}s!==0&&Bl(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Bl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Bn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Bn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function j(t,n){var a=n&-n;return a=(a&42)!==0?1:it(a),(a&(t.suspendedLanes|n))!==0?0:a}function it(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function yt(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var bt=Math.random().toString(36).slice(2),Et="__reactFiber$"+bt,Ut="__reactProps$"+bt,Jt="__reactContainer$"+bt,ne="__reactEvents$"+bt,Kt="__reactListeners$"+bt,we="__reactHandles$"+bt,Ue="__reactResources$"+bt,Ye="__reactMarker$"+bt,Xe="__reactLoad$"+bt;function xe(t){delete t[Et],delete t[Ut],delete t[Kt],delete t[we]}function Zt(t){var n;if(n=t[Et])return n;for(var a=t.parentNode;a;){if(n=a[Jt]||a[Et]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Fv(t);t!==null;){if(a=t[Et])return a;t=Fv(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Et]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function yn(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Qe(t){t[Ye]=!0}function Fn(t){t[Xe]=void 0}var Ia=new Set,ke={};function ln(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Ia.add(n[t])}var Cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},os={};function oa(t){return ee.call(os,t)?!0:ee.call(wn,t)?!1:Cn.test(t)?os[t]=!0:(wn[t]=!0,!1)}var Ne=!1;function om(){var t=Ne;return Ne=!1,t}function Fl(t,n,a){if(oa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Hl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function la(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function oS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Yc(t){if(!t._valueTracker){var n=lm(t)?"checked":"value";t._valueTracker=oS(t,n,""+t[n])}}function um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=lm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var lS=/[\n"\\]/g;function _i(t){return t.replace(lS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(t,n,a,s,u,f,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+si(n)):t.value!==""+si(n)&&(t.value=""+si(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Zc(t,si(t.value)):Zc(t,si(n)):a!=null?Zc(t,si(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+si(T):t.removeAttribute("name")}function cm(t,n,a,s,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Yc(t);return}a=a!=null?""+si(a):"",n=n!=null?""+si(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Yc(t)}function Zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ls(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+si(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function fm(t,n,a){if(n!=null&&(n=""+si(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+si(a):""}function hm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Dt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=si(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Yc(t)}function us(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var uS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||uS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function pm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(dm(t,u,s),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&dm(t,f,n[f])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(t){return fS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var Kc=null;function Qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var cs=null,fs=null;function mm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Wc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ut]||null;if(!u)throw Error(r(90));Wc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&um(s)}break t;case"textarea":fm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ls(t,!!a.multiple,n,!1)}}}var Jc=!1;function gm(t,n,a){if(Jc)return t(n,a);Jc=!0;try{var s=t(n);return s}finally{if(Jc=!1,(cs!==null||fs!==null)&&(Gu(),cs&&(n=cs,t=fs,fs=cs=null,mm(n),t)))for(n=0;n<t.length;n++)mm(t[n])}}function Ao(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ut]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=!1;if(ua)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){$c=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{$c=!1}var Ba=null,tf=null,Vl=null;function vm(){if(Vl)return Vl;var t,n=tf,a=n.length,s,u="value"in Ba?Ba.value:Ba.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===u[f-s];s++);return Vl=u.slice(t,1<s?1-s:void 0)}function Xl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function kl(){return!0}function _m(){return!1}function Yn(t){function n(a,s,u,f,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?kl:_m,this.isPropagationStopped=_m,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ql=Yn(Fa),Co=L({},Fa,{view:0,detail:0}),hS=Yn(Co),ef,nf,wo,Yl=L({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wo&&(wo&&t.type==="mousemove"?(ef=t.screenX-wo.screenX,nf=t.screenY-wo.screenY):nf=ef=0,wo=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),xm=Yn(Yl),dS=L({},Yl,{dataTransfer:0}),pS=Yn(dS),mS=L({},Co,{relatedTarget:0}),af=Yn(mS),gS=L({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),vS=Yn(gS),_S=L({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),xS=Yn(_S),SS=L({},Fa,{data:0}),Sm=Yn(SS),yS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},MS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ES={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function TS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ES[t])?!!n[t]:!1}function rf(){return TS}var bS=L({},Co,{key:function(t){if(t.key){var n=yS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?MS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(t){return t.type==="keypress"?Xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),AS=Yn(bS),RS=L({},Yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ym=Yn(RS),CS=L({},Fa,{submitter:0}),wS=Yn(CS),DS=L({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),US=Yn(DS),NS=L({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),LS=Yn(NS),OS=L({},Yl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),PS=Yn(OS),zS=L({},Fa,{newState:0,oldState:0,source:0}),IS=Yn(zS),BS=[9,13,27,32],sf=ua&&"CompositionEvent"in window,Do=null;ua&&"documentMode"in document&&(Do=document.documentMode);var FS=ua&&"TextEvent"in window&&!Do,Mm=ua&&(!sf||Do&&8<Do&&11>=Do),Em=" ",Tm=!1;function bm(t,n){switch(t){case"keyup":return BS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var hs=!1;function HS(t,n){switch(t){case"compositionend":return Am(n);case"keypress":return n.which!==32?null:(Tm=!0,Em);case"textInput":return t=n.data,t===Em&&Tm?null:t;default:return null}}function GS(t,n){if(hs)return t==="compositionend"||!sf&&bm(t,n)?(t=vm(),Vl=tf=Ba=null,hs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mm&&n.locale!=="ko"?null:n.data;default:return null}}var VS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!VS[t.type]:n==="textarea"}function Cm(t,n,a,s){cs?fs?fs.push(s):fs=[s]:cs=s,n=Wu(n,"onChange"),0<n.length&&(a=new ql("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Uo=null,No=null;function XS(t){mv(t,0)}function Wl(t){var n=Ee(t);if(um(n))return t}function wm(t,n){if(t==="change")return n}var Dm=!1;if(ua){var of;if(ua){var lf="oninput"in document;if(!lf){var Um=document.createElement("div");Um.setAttribute("oninput","return;"),lf=typeof Um.oninput=="function"}of=lf}else of=!1;Dm=of&&(!document.documentMode||9<document.documentMode)}function Nm(){Uo&&(Uo.detachEvent("onpropertychange",Lm),No=Uo=null)}function Lm(t){if(t.propertyName==="value"&&Wl(No)){var n=[];Cm(n,No,t,Qc(t)),gm(XS,n)}}function kS(t,n,a){t==="focusin"?(Nm(),Uo=n,No=a,Uo.attachEvent("onpropertychange",Lm)):t==="focusout"&&Nm()}function qS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wl(No)}function YS(t,n){if(t==="click")return Wl(n)}function WS(t,n){if(t==="input"||t==="change")return Wl(n)}function ZS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var oi=typeof Object.is=="function"?Object.is:ZS;function Lo(t,n){if(oi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!ee.call(n,u)||!oi(t[u],n[u]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=Om(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Om(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Im(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jS=ua&&"documentMode"in document&&11>=document.documentMode,ds=null,ff=null,Oo=null,hf=!1;function Bm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||ds==null||ds!==uf(s)||(s=ds,"selectionStart"in s&&cf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Oo&&Lo(Oo,s)||(Oo=s,s=Wu(ff,"onSelect"),0<s.length&&(n=new ql("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ds)))}function Ar(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ps={animationend:Ar("Animation","AnimationEnd"),animationiteration:Ar("Animation","AnimationIteration"),animationstart:Ar("Animation","AnimationStart"),transitionrun:Ar("Transition","TransitionRun"),transitionstart:Ar("Transition","TransitionStart"),transitioncancel:Ar("Transition","TransitionCancel"),transitionend:Ar("Transition","TransitionEnd")},df={},Fm={};ua&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function Rr(t){if(df[t])return df[t];if(!ps[t])return t;var n=ps[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Fm)return df[t]=n[a];return t}var Hm=Rr("animationend"),Gm=Rr("animationiteration"),Vm=Rr("animationstart"),KS=Rr("transitionrun"),QS=Rr("transitionstart"),JS=Rr("transitioncancel"),Xm=Rr("transitionend"),km=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function Di(t,n){km.set(t,n),ln(n,[t])}var $S=0;function ca(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Oi.identifierPrefix;var a=$S++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Os;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function fa(t,n){return t=qm(t),n=qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Zl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],ms=0,mf=0;function jl(){for(var t=ms,n=mf=ms=0;n<t;){var a=xi[n];xi[n++]=null;var s=xi[n];xi[n++]=null;var u=xi[n];xi[n++]=null;var f=xi[n];if(xi[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}f!==0&&Ym(a,u,f)}}function Kl(t,n,a,s){xi[ms++]=t,xi[ms++]=n,xi[ms++]=a,xi[ms++]=s,mf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function gf(t,n,a,s){return Kl(t,n,a,s),Ql(t)}function Cr(t,n){return Kl(t,null,null,n),Ql(t)}function Ym(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Bn(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Ql(t){if(50<nl)throw nl=0,Hu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var gs={};function ty(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,n,a,s){return new ty(t,n,a,s)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=ti(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Wm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Jl(t,n,a,s,u,f){var x=0;if(s=t,typeof s=="function")vf(s)&&(x=1);else if(typeof s=="string")x=C1(t,a,Me.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Gt:return t=ti(31,a,n,u),t.elementType=Gt,t.lanes=f,t;case H:return wr(a.children,u,f,n);case ut:x=8,u|=24;break;case st:return t=ti(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case at:return t=ti(13,a,n,u),t.elementType=at,t.lanes=f,t;case Q:return t=ti(19,a,n,u),t.elementType=Q,t.lanes=f,t;case ie:case w:return t=u|32,t=ti(30,a,n,t),t.elementType=w,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ht:x=10;break t;case gt:x=9;break t;case W:x=11;break t;case xt:x=14;break t;case St:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=ti(x,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function wr(t,n,a,s){return t=ti(7,t,s,n),t.lanes=a,t}function _f(t,n,a){return t=ti(6,t,null,n),t.lanes=a,t}function Zm(t){var n=ti(18,null,null,0);return n.stateNode=t,n}function xf(t,n,a){return n=ti(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var jm=new WeakMap;function Si(t,n){if(typeof t=="object"&&t!==null){var a=jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},jm.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var vs=[],_s=0,$l=null,Po=0,yi=[],Mi=0,Ha=null,qi=1,Yi="";function da(t,n){vs[_s++]=Po,vs[_s++]=$l,$l=t,Po=n}function Km(t,n,a){yi[Mi++]=qi,yi[Mi++]=Yi,yi[Mi++]=Ha,Ha=t;var s=qi;t=Yi;var u=32-Bn(s)-1;s&=~(1<<u),a+=1;var f=32-Bn(n)+u;if(30<f){var x=u-u%5;f=(s&(1<<x)-1).toString(32),s>>=x,u-=x,qi=1<<32-Bn(n)+u|a<<u|s,Yi=f+t}else qi=1<<f|a<<u|s,Yi=t}function tu(t){t.return!==null&&(da(t,1),Km(t,1,0))}function Sf(t){for(;t===$l;)$l=vs[--_s],vs[_s]=null,Po=vs[--_s],vs[_s]=null;for(;t===Ha;)Ha=yi[--Mi],yi[Mi]=null,Yi=yi[--Mi],yi[Mi]=null,qi=yi[--Mi],yi[Mi]=null}function Qm(t,n){yi[Mi++]=qi,yi[Mi++]=Yi,yi[Mi++]=Ha,qi=n.id,Yi=n.overflow,Ha=t}var Mn=null,We=null,pe=!1,Ga=null,Ei=!1,yf=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(Si(n,t)),yf}function Jm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Et]=t,n[Ut]=s,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<al.length;a++)ye(al[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),cm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),hm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||xv(n.textContent,a)?(s.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),s.onScroll!=null&&ye("scroll",n),s.onScrollEnd!=null&&ye("scrollend",n),s.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||Va(t,!0)}function eu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Mn=Mn.return}}function xs(t){if(t!==Mn)return!1;if(!pe)return eu(t),pe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qh(t.type,t.memoizedProps)),a=!a),a&&We&&Va(t),eu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=Bv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=Bv(t)}else n===27?(n=We,ar(t.type)?(t=sd,sd=null,We=t):We=n):We=Mn?bi(t.stateNode.nextSibling):null;return!0}function Dr(){We=Mn=null,pe=!1}function Mf(){var t=Ga;return t!==null&&(ii===null?ii=t:ii.push.apply(ii,t),Ga=null),t}function zo(t){Ga===null?Ga=[t]:Ga.push(t)}var Ef=se(null),Ur=null,pa=null;function Xa(t,n,a){Ct(Ef,n._currentValue),n._currentValue=a}function ma(t){t._currentValue=Ef.current,Qt(Ef)}function nu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var O=0;O<n.length;O++)if(T.context===n[O]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),nu(f.return,a,t),s||(x=null);break t}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),nu(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),nu(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Nr(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var T=u.type;oi(u.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(u===b.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(ks):t=[ks])}u=u.return}return t!==null&&Tf(n,t,a,s),n.flags|=262144,t!==null}function iu(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Lr(t){Ur=t,pa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return $m(Ur,t)}function au(t,n){return Ur===null&&Lr(t),$m(t,n)}function $m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},pa===null){if(t===null)throw Error(r(308));pa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else pa=pa.next=n;return a}var ey=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ny=o.unstable_scheduleCallback,iy=o.unstable_NormalPriority,un={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new ey,data:new Map,refCount:0}}function Io(t){t.refCount--,t.refCount===0&&ny(iy,function(){t.controller.abort()})}function t0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Bo=null;function ay(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Fo=null,Af=0,Or=0,Ss=null;function ry(t,n){if(Fo===null){var a=Fo=[];Af=0,Or=Vh(),Ss={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Af++,n.then(e0,e0),n}function e0(){if(--Af===0&&(Bo=null,Fo!==null)){Ss!==null&&(Ss.status="fulfilled");var t=Fo;Fo=null,Or=0,Ss=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var n0=At.S;At.S=function(t,n){if(Zg=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ry(t,n),Bo!==null)for(var a=Bs;a!==null;)t0(a,Bo),a=a.next;if(a=t.types,a!==null){for(var s=Bs;s!==null;)t0(s,a),s=s.next;if(Or!==0){s=Bo,s===null&&(s=Bo=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}n0!==null&&n0(t,n)};var Pr=se(null);function Rf(){var t=Pr.current;return t!==null?t:qe.pooledCache}function ru(t,n){n===null?Ct(Pr,Pr.current):Ct(Pr,n.pool)}function i0(){var t=Rf();return t===null?null:{parent:un._currentValue,pool:t}}var ys=Error(r(460)),Cf=Error(r(474)),su=Error(r(542)),ou={then:function(){}};function a0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function r0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ki,ki);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t}throw Ir=n,ys}}function zr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ir=a,ys):a}}var Ir=null;function s0(){if(Ir===null)throw Error(r(459));var t=Ir;return Ir=null,t}function o0(t){if(t===ys||t===su)throw Error(r(483))}var Ms=null,Ho=0;function lu(t){var n=Ho;return Ho+=1,Ms===null&&(Ms=[]),r0(Ms,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function uu(t,n){throw n.$$typeof===I?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function l0(t){function n(k,B){if(t){var J=k.deletions;J===null?(k.deletions=[B],k.flags|=16):J.push(B)}}function a(k,B){if(!t)return null;for(;B!==null;)n(k,B),B=B.sibling;return null}function s(k){for(var B=new Map;k!==null;)k.key===null?B.set(k.index,k):B.set(k.key,k),k=k.sibling;return B}function u(k,B){return k=ha(k,B),k.index=0,k.sibling=null,k}function f(k,B,J){return k.index=J,t?(J=k.alternate,J!==null?(J=J.index,J<B?(k.flags|=2,B):J):(k.flags|=134217730,B)):(k.flags|=1048576,B)}function x(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function T(k,B,J,ct){return B===null||B.tag!==6?(B=_f(J,k.mode,ct),B.return=k,B):(B=u(B,J),B.return=k,B)}function O(k,B,J,ct){var Ft=J.type;return Ft===H?(k=et(k,B,J.props.children,ct,J.key),ka(k,J),k):B!==null&&(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&zr(Ft)===B.type)?(B=u(B,J.props),ka(B,J),B.return=k,B):(B=Jl(J.type,J.key,J.props,null,k.mode,ct),ka(B,J),B.return=k,B)}function Y(k,B,J,ct){return B===null||B.tag!==4||B.stateNode.containerInfo!==J.containerInfo||B.stateNode.implementation!==J.implementation?(B=xf(J,k.mode,ct),B.return=k,B):(B=u(B,J.children||[]),B.return=k,B)}function et(k,B,J,ct,Ft){return B===null||B.tag!==7?(B=wr(J,k.mode,ct,Ft),B.return=k,B):(B=u(B,J),B.return=k,B)}function ft(k,B,J){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=_f(""+B,k.mode,J),B.return=k,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case D:return J=Jl(B.type,B.key,B.props,null,k.mode,J),ka(J,B),J.return=k,J;case C:return B=xf(B,k.mode,J),B.return=k,B;case St:return B=zr(B),ft(k,B,J)}if(Dt(B)||lt(B))return B=wr(B,k.mode,J,null),B.return=k,B;if(typeof B.then=="function")return ft(k,lu(B),J);if(B.$$typeof===ht)return ft(k,au(k,B),J);uu(k,B)}return null}function X(k,B,J,ct){var Ft=B!==null?B.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ft!==null?null:T(k,B,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ft?O(k,B,J,ct):null;case C:return J.key===Ft?Y(k,B,J,ct):null;case St:return J=zr(J),X(k,B,J,ct)}if(Dt(J)||lt(J))return Ft!==null?null:et(k,B,J,ct,null);if(typeof J.then=="function")return X(k,B,lu(J),ct);if(J.$$typeof===ht)return X(k,B,au(k,J),ct);uu(k,J)}return null}function $(k,B,J,ct,Ft){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return k=k.get(J)||null,T(B,k,""+ct,Ft);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case D:return k=k.get(ct.key===null?J:ct.key)||null,O(B,k,ct,Ft);case C:return k=k.get(ct.key===null?J:ct.key)||null,Y(B,k,ct,Ft);case St:return ct=zr(ct),$(k,B,J,ct,Ft)}if(Dt(ct)||lt(ct))return k=k.get(J)||null,et(B,k,ct,Ft,null);if(typeof ct.then=="function")return $(k,B,J,lu(ct),Ft);if(ct.$$typeof===ht)return $(k,B,J,au(B,ct),Ft);uu(B,ct)}return null}function wt(k,B,J,ct){for(var Ft=null,be=null,jt=B,te=B=0,hn=null;jt!==null&&te<J.length;te++){jt.index>te?(hn=jt,jt=null):hn=jt.sibling;var De=X(k,jt,J[te],ct);if(De===null){jt===null&&(jt=hn);break}t&&jt&&De.alternate===null&&n(k,jt),B=f(De,B,te),be===null?Ft=De:be.sibling=De,be=De,jt=hn}if(te===J.length)return a(k,jt),pe&&da(k,te),Ft;if(jt===null){for(;te<J.length;te++)jt=ft(k,J[te],ct),jt!==null&&(B=f(jt,B,te),be===null?Ft=jt:be.sibling=jt,be=jt);return pe&&da(k,te),Ft}for(jt=s(jt);te<J.length;te++)hn=$(jt,k,te,J[te],ct),hn!==null&&(t&&(De=hn.alternate,De!==null&&jt.delete(De.key===null?te:De.key)),B=f(hn,B,te),be===null?Ft=hn:be.sibling=hn,be=hn);return t&&jt.forEach(function(ur){return n(k,ur)}),pe&&da(k,te),Ft}function qt(k,B,J,ct){if(J==null)throw Error(r(151));for(var Ft=null,be=null,jt=B,te=B=0,hn=null,De=J.next();jt!==null&&!De.done;te++,De=J.next()){jt.index>te?(hn=jt,jt=null):hn=jt.sibling;var ur=X(k,jt,De.value,ct);if(ur===null){jt===null&&(jt=hn);break}t&&jt&&ur.alternate===null&&n(k,jt),B=f(ur,B,te),be===null?Ft=ur:be.sibling=ur,be=ur,jt=hn}if(De.done)return a(k,jt),pe&&da(k,te),Ft;if(jt===null){for(;!De.done;te++,De=J.next())De=ft(k,De.value,ct),De!==null&&(B=f(De,B,te),be===null?Ft=De:be.sibling=De,be=De);return pe&&da(k,te),Ft}for(jt=s(jt);!De.done;te++,De=J.next())De=$(jt,k,te,De.value,ct),De!==null&&(t&&(hn=De.alternate,hn!==null&&jt.delete(hn.key===null?te:hn.key)),B=f(De,B,te),be===null?Ft=De:be.sibling=De,be=De);return t&&jt.forEach(function(H1){return n(k,H1)}),pe&&da(k,te),Ft}function ce(k,B,J,ct){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ft=J.key;B!==null;){if(B.key===Ft){if(Ft=J.type,Ft===H){if(B.tag===7){a(k,B.sibling),ct=u(B,J.props.children),ka(ct,J),ct.return=k,k=ct;break t}}else if(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&zr(Ft)===B.type){a(k,B.sibling),ct=u(B,J.props),ka(ct,J),ct.return=k,k=ct;break t}a(k,B);break}else n(k,B);B=B.sibling}J.type===H?(ct=wr(J.props.children,k.mode,ct,J.key),ka(ct,J),ct.return=k,k=ct):(ct=Jl(J.type,J.key,J.props,null,k.mode,ct),ka(ct,J),ct.return=k,k=ct)}return x(k);case C:t:{for(Ft=J.key;B!==null;){if(B.key===Ft)if(B.tag===4&&B.stateNode.containerInfo===J.containerInfo&&B.stateNode.implementation===J.implementation){a(k,B.sibling),ct=u(B,J.children||[]),ct.return=k,k=ct;break t}else{a(k,B);break}else n(k,B);B=B.sibling}ct=xf(J,k.mode,ct),ct.return=k,k=ct}return x(k);case St:return J=zr(J),ce(k,B,J,ct)}if(Dt(J))return wt(k,B,J,ct);if(lt(J)){if(Ft=lt(J),typeof Ft!="function")throw Error(r(150));return J=Ft.call(J),qt(k,B,J,ct)}if(typeof J.then=="function")return ce(k,B,lu(J),ct);if(J.$$typeof===ht)return ce(k,B,au(k,J),ct);uu(k,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,B!==null&&B.tag===6?(a(k,B.sibling),ct=u(B,J),ct.return=k,k=ct):(a(k,B),ct=_f(J,k.mode,ct),ct.return=k,k=ct),x(k)):a(k,B)}return function(k,B,J,ct){try{Ho=0;var Ft=ce(k,B,J,ct);return Ms=null,Ft}catch(jt){if(jt===ys||jt===su)throw jt;var be=ti(29,jt,null,k.mode);return be.lanes=ct,be.return=k,be}finally{}}}var Br=l0(!0),u0=l0(!1),qa=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Ql(t),Ym(t,null,a),n}return Kl(t,s,n,a),Ql(t)}function Go(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function Vo(){if(Nf){var t=Ss;if(t!==null)throw t}}function Xo(t,n,a,s){Nf=!1;var u=t.updateQueue;qa=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var O=T,Y=O.next;O.next=null,x===null?f=Y:x.next=Y,x=O;var et=t.alternate;et!==null&&(et=et.updateQueue,T=et.lastBaseUpdate,T!==x&&(T===null?et.firstBaseUpdate=Y:T.next=Y,et.lastBaseUpdate=O))}if(f!==null){var ft=u.baseState;x=0,et=Y=O=null,T=f;do{var X=T.lane&-536870913,$=X!==T.lane;if($?(Te&X)===X:(s&X)===X){X!==0&&X===Or&&(Nf=!0),et!==null&&(et=et.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var wt=t,qt=T;X=n;var ce=a;switch(qt.tag){case 1:if(wt=qt.payload,typeof wt=="function"){ft=wt.call(ce,ft,X);break t}ft=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=qt.payload,X=typeof wt=="function"?wt.call(ce,ft,X):wt,X==null)break t;ft=L({},ft,X);break t;case 2:qa=!0}}X=T.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=u.callbacks,$===null?u.callbacks=[X]:$.push(X))}else $={lane:X,tag:T.tag,payload:T.payload,callback:T.callback,next:null},et===null?(Y=et=$,O=ft):et=et.next=$,x|=X;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;$=T,T=$.next,$.next=null,u.lastBaseUpdate=$,u.shared.pending=null}}while(!0);et===null&&(O=ft),u.baseState=O,u.firstBaseUpdate=Y,u.lastBaseUpdate=et,f===null&&(u.shared.lanes=0),tr|=x,t.lanes=x,t.memoizedState=ft}}function c0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function f0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)c0(a[t],n)}var Za=se(null),cu=se(0);function h0(t,n){t=Sa,Ct(cu,t),Ct(Za,n),Sa=t|n.baseLanes}function Lf(){Ct(cu,Sa),Ct(Za,Za.current)}function Of(){Sa=cu.current,Qt(Za),Qt(cu)}var Un=se(null),Hn=null;function ja(t){var n=t.alternate;Ct(Nn,Nn.current&1),Ct(Un,t),Hn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Hn=t)}function Pf(t){Ct(Nn,Nn.current),Ct(Un,t),Hn===null&&(Hn=t)}function d0(t){t.tag===22?(Ct(Nn,Nn.current),Ct(Un,t),Hn===null&&(Hn=t)):Ka()}function Ka(){Ct(Nn,Nn.current),Ct(Un,Un.current)}function li(t){Qt(Un),Hn===t&&(Hn=null),Qt(Nn)}var Nn=se(0);function ko(t,n){Ct(Un,Un.current),Ct(Nn,n)}function zf(t){Qt(Nn),Qt(Un),Hn===t&&(Hn=null)}function fu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ad(a)||rd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ga=0,ue=null,He=null,cn=null,hu=!1,Es=!1,Fr=!1,du=0,qo=0,Ts=null,oy=0;function nn(){throw Error(r(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!oi(t[a],n[a]))return!1;return!0}function Bf(t,n,a,s,u,f){return ga=f,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?K0:Q0,Fr=!1,f=a(s,u),Fr=!1,Es&&(f=m0(n,a,s,u)),p0(t),f}function p0(t){At.H=Su;var n=He!==null&&He.next!==null;if(ga=0,cn=He=ue=null,hu=!1,qo=0,Ts=null,n)throw Error(r(300));t===null||fn||(t=t.dependencies,t!==null&&iu(t)&&(fn=!0))}function m0(t,n,a,s){ue=t;var u=0;do{if(Es&&(Ts=null),qo=0,Es=!1,25<=u)throw Error(r(301));if(u+=1,cn=He=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=my,f=n(a,s)}while(Es);return f}function ly(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?Yo(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(ue.flags|=1024),n}function Ff(){var t=du!==0;return du=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(hu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}hu=!1}ga=0,cn=He=ue=null,Es=!1,qo=du=0,Ts=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ue.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(He===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=cn===null?ue.memoizedState:cn.next;if(n!==null)cn=n,He=t;else{if(t===null)throw ue.alternate===null?Error(r(467)):Error(r(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},cn===null?ue.memoizedState=cn=t:cn=cn.next=t}return cn}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var n=qo;return qo+=1,Ts===null&&(Ts=[]),t=r0(Ts,t,n),n=ue,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?K0:Q0),t}function mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===Z)return;if(t.$$typeof===ht)return Dn(t)}throw Error(r(438,String(t)))}function Vf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ue.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pu(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Re;return n.index++,a}function va(t,n){return typeof n=="function"?n(t):n}function gu(t){var n=rn();return Xf(n,He,t)}function Xf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=x=null,O=null,Y=n,et=!1;do{var ft=Y.lane&-536870913;if(ft!==Y.lane?(Te&ft)===ft:(ga&ft)===ft){var X=Y.revertLane;if(X===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),ft===Or&&(et=!0);else if((ga&X)===X){Y=Y.next,X===Or&&(et=!0);continue}else ft={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},O===null?(T=O=ft,x=f):O=O.next=ft,ue.lanes|=X,tr|=X;ft=Y.action,Fr&&a(f,ft),f=Y.hasEagerState?Y.eagerState:a(f,ft)}else X={lane:ft,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},O===null?(T=O=X,x=f):O=O.next=X,ue.lanes|=ft,tr|=ft;Y=Y.next}while(Y!==null&&Y!==n);if(O===null?x=f:O.next=T,!oi(f,t.memoizedState)&&(fn=!0,et&&(a=Ss,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=O,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function kf(t){var n=rn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);oi(f,n.memoizedState)||(fn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function g0(t,n,a){var s=ue,u=rn(),f=pe;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!oi((He||u).memoizedState,a);if(x&&(u.memoizedState=a,fn=!0),u=u.queue,Wf(x0.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||x||cn!==null&&(cn.memoizedState.tag&1)!==0,bs(t?9:8,{destroy:void 0},_0.bind(null,s,u,a,n),null),t){if(s.flags|=2048,qe===null)throw Error(r(349));f||(ga&127)!==0||v0(s,n,a)}return a}function v0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=pu(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function _0(t,n,a,s){n.value=a,n.getSnapshot=s,S0(n)&&y0(t)}function x0(t,n,a){return a(function(){S0(n)&&y0(t)})}function S0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!oi(t,a)}catch{return!0}}function y0(t){var n=Cr(t,2);n!==null&&ai(n,t,2)}function qf(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Fr){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:t},n}function M0(t,n,a,s){return t.baseState=a,Xf(t,He,typeof s=="function"?s:va)}function uy(t,n,a,s,u){if(xu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};At.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,E0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function E0(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=At.T,x={};x.types=f!==null?f.types:null,At.T=x;try{var T=a(u,s),O=At.S;O!==null&&O(x,T),T0(t,n,T)}catch(Y){Yf(t,n,Y)}finally{f!==null&&x.types!==null&&(f.types=x.types),At.T=f}}else try{f=a(u,s),T0(t,n,f)}catch(Y){Yf(t,n,Y)}}function T0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){b0(t,n,s)},function(s){return Yf(t,n,s)}):b0(t,n,a)}function b0(t,n,a){n.status="fulfilled",n.value=a,A0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,E0(t,a)))}function Yf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,A0(n),n=n.next;while(n!==s)}t.action=null}function A0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function R0(t,n){return n}function C0(t,n){if(pe){var a=qe.formState;if(a!==null){t:{var s=ue;if(pe){if(We){e:{for(var u=We,f=Ei;u.nodeType!==8;){if(!f){u=null;break e}if(u=bi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){We=bi(u.nextSibling),s=u.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R0,lastRenderedState:n},a.queue=s,a=W0.bind(null,ue,s),s.dispatch=a,s=qf(!1),f=Jf.bind(null,ue,!1,s.queue),s=Wn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=uy.bind(null,ue,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function w0(t){var n=rn();return D0(n,He,t)}function D0(t,n,a){if(n=Xf(t,n,R0)[0],t=gu(va)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Yo(n)}catch(x){throw x===ys?su:x}else s=n;n=rn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,bs(9,{destroy:void 0},cy.bind(null,u,a),null)),[s,f,t]}function cy(t,n){t.action=n}function U0(t){var n=rn(),a=He;if(a!==null)return D0(n,a,t);rn(),n=n.memoizedState,a=rn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function bs(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ue.updateQueue,n===null&&(n=pu(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function N0(){return rn().memoizedState}function vu(t,n,a,s){var u=Wn();ue.flags|=t,u.memoizedState=bs(1|n,{destroy:void 0},a,s===void 0?null:s)}function _u(t,n,a,s){var u=rn();s=s===void 0?null:s;var f=u.memoizedState.inst;He!==null&&s!==null&&If(s,He.memoizedState.deps)?u.memoizedState=bs(n,f,a,s):(ue.flags|=t,u.memoizedState=bs(1|n,f,a,s))}function L0(t,n){vu(8390656,8,t,n)}function Wf(t,n){_u(2048,8,t,n)}function fy(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=pu(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function O0(t){var n=rn().memoizedState;return fy({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function P0(t,n){return _u(4,2,t,n)}function z0(t,n){return _u(4,4,t,n)}function I0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function B0(t,n,a){a=a!=null?a.concat([t]):null,_u(4,4,I0.bind(null,n,t),a)}function Zf(){}function F0(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&If(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function H0(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&If(n,s[1]))return s[0];if(s=t(),Fr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[s,n],s}function jf(t,n,a){return a===void 0||(ga&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kg(),ue.lanes|=t,tr|=t,a)}function G0(t,n,a,s){return oi(a,n)?a:Za.current!==null?(t=jf(t,a,s),oi(t,n)||(fn=!0),t):(ga&106)===0||(ga&1073741824)!==0&&(Te&261930)===0?(fn=!0,t.memoizedState=a):(t=Kg(),ue.lanes|=t,tr|=t,n)}function V0(t,n,a,s,u){var f=Bt.p;Bt.p=f!==0&&8>f?f:8;var x=At.T,T={};T.types=x!==null?x.types:null,At.T=T,Jf(t,!1,n,a);try{var O=u(),Y=At.S;if(Y!==null&&Y(T,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var et=sy(O,s);Wo(t,n,et,hi(t))}else Wo(t,n,s,hi(t))}catch(ft){Wo(t,n,{then:function(){},status:"rejected",reason:ft},hi())}finally{Bt.p=f,x!==null&&T.types!==null&&(x.types=T.types),At.T=x}}function hy(){}function Kf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=X0(t).queue;V0(t,u,n,re,a===null?hy:function(){return k0(t),a(s)})}function X0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function k0(t){var n=X0(t);n.next===null&&(n=t.alternate.memoizedState),Wo(t,n.next.queue,{},hi())}function Qf(){return Dn(ks)}function q0(){return rn().memoizedState}function Y0(){return rn().memoizedState}function dy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();t=Ya(a);var s=Wa(n,t,a);s!==null&&(ai(s,n,a),Go(s,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function py(t,n,a){var s=hi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xu(t)?Z0(n,a):(a=gf(t,n,a,s),a!==null&&(ai(a,t,s),j0(a,n,s)))}function W0(t,n,a){var s=hi();Wo(t,n,a,s)}function Wo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xu(t))Z0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(u.hasEagerState=!0,u.eagerState=T,oi(T,x))return Kl(t,n,u,0),qe===null&&jl(),!1}catch{}finally{}if(a=gf(t,n,u,s),a!==null)return ai(a,t,s),j0(a,n,s),!0}return!1}function Jf(t,n,a,s){if(s={lane:2,revertLane:Vh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},xu(t)){if(n)throw Error(r(479))}else n=gf(t,a,s,2),n!==null&&ai(n,t,2)}function xu(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function Z0(t,n){Es=hu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function j0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}var Su={readContext:Dn,use:mu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},K0={readContext:Dn,use:mu,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:L0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,vu(4194308,4,I0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return vu(4194308,4,t,n)},useInsertionEffect:function(t,n){vu(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var s=t();if(Fr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Wn();if(a!==void 0){var u=a(n);if(Fr){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=py.bind(null,ue,t),[s.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=W0.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zf,useDeferredValue:function(t,n){var a=Wn();return jf(a,t,n)},useTransition:function(){var t=qf(!1);return t=V0.bind(null,ue,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ue,u=Wn();if(pe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),qe===null)throw Error(r(349));(Te&127)!==0||v0(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,L0(x0.bind(null,s,f,t),[t]),s.flags|=2048,bs(9,{destroy:void 0},_0.bind(null,s,f,a,n),null),a},useId:function(){var t=Wn(),n=qe.identifierPrefix;if(pe){var a=Yi,s=qi;a=(s&~(1<<32-Bn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=du++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=oy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:C0,useActionState:C0,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return Wn().memoizedState=dy.bind(null,ue)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Q0={readContext:Dn,use:mu,useCallback:F0,useContext:Dn,useEffect:Wf,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:gu,useRef:N0,useState:function(){return gu(va)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=rn();return G0(a,He.memoizedState,t,n)},useTransition:function(){var t=gu(va)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:g0,useId:q0,useHostTransitionStatus:Qf,useFormState:w0,useActionState:w0,useOptimistic:function(t,n){var a=rn();return M0(a,He,t,n)},useMemoCache:Vf,useCacheRefresh:Y0,useEffectEvent:O0},my={readContext:Dn,use:mu,useCallback:F0,useContext:Dn,useEffect:Wf,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:kf,useRef:N0,useState:function(){return kf(va)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=rn();return He===null?jf(a,t,n):G0(a,He.memoizedState,t,n)},useTransition:function(){var t=kf(va)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:g0,useId:q0,useHostTransitionStatus:Qf,useFormState:U0,useActionState:U0,useOptimistic:function(t,n){var a=rn();return He!==null?M0(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:Y0,useEffectEvent:O0};function $f(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var th={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=hi(),u=Ya(s);u.payload=n,a!=null&&(u.callback=a),n=Wa(t,u,s),n!==null&&(ai(n,t,s),Go(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=hi(),u=Ya(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Wa(t,u,s),n!==null&&(ai(n,t,s),Go(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=hi(),s=Ya(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&(ai(n,t,a),Go(n,t,a))}};function J0(t,n,a,s,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,x):n.prototype&&n.prototype.isPureReactComponent?!Lo(a,s)||!Lo(u,f):!0}function $0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&th.enqueueReplaceState(n,n.state,null)}function Hr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function tg(t){Zl(t)}function eg(t){console.error(t)}function ng(t){Zl(t)}function yu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function ig(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function eh(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){yu(t,n)},a}function ag(t){return t=Ya(t),t.tag=3,t}function rg(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){ig(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){ig(n,a,s),typeof u!="function"&&(er===null?er=new Set([this]):er.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function gy(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Nr(n,a,u,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Vu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===ou?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Fh(t,s,u)),!1;case 22:return a.flags|=65536,s===ou?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Fh(t,s,u)),!1}throw Error(r(435,a.tag))}return Fh(t,s,u),Vu(),!1}if(pe)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==yf&&(t=Error(r(422),{cause:s}),zo(Si(t,a)))):(s!==yf&&(n=Error(r(423),{cause:s}),zo(Si(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=Si(s,a),u=eh(t.stateNode,s,u),Uf(t,u),an!==4&&(an=2)),!1;var f=Error(r(520),{cause:s});if(f=Si(f,a),el===null?el=[f]:el.push(f),an!==4&&(an=2),n===null)return!0;s=Si(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=eh(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(er===null||!er.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=ag(u),rg(u,t,a,s),Uf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nh=Error(r(461)),fn=!1;function gn(t,n,a,s){n.child=t===null?u0(n,null,a,s):Br(n,t.child,a,s)}function sg(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var x={};for(var T in s)T!=="ref"&&(x[T]=s[T])}else x=s;return Lr(n),s=Bf(t,n,a,x,f,u),T=Ff(),t!==null&&!fn?(Hf(t,n,u),_a(t,n,u)):(pe&&T&&tu(n),n.flags|=1,gn(t,n,s,u),n.child)}function og(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!vf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,lg(t,n,f,s,u)):(t=Jl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ch(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Lo,a(x,s)&&t.ref===n.ref)return _a(t,n,u)}return n.flags|=1,t=ha(f,s),t.ref=n.ref,t.return=n,n.child=t}function lg(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Lo(f,s)&&t.ref===n.ref)if(fn=!1,n.pendingProps=s=f,ch(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,_a(t,n,u)}return ih(t,n,a,s,u)}function ug(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return cg(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ru(n,f!==null?f.cachePool:null),f!==null?h0(n,f):Lf(),d0(n);else return s=n.lanes=536870912,cg(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(ru(n,f.cachePool),h0(n,f),Ka(),n.memoizedState=null):(t!==null&&ru(n,null),Lf(),Ka());return gn(t,n,u,a),n.child}function Zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cg(t,n,a,s,u){var f=Rf();return f=f===null?null:{parent:un._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ru(n,null),Lf(),d0(n),t!==null&&Nr(t,n,s,!0),n.childLanes=u,null}function Mu(t,n){return n=Eu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function fg(t,n,a){return Br(n,t.child,null,a),t=Mu(n,n.pendingProps),t.flags|=2,li(n),n.memoizedState=null,t}function vy(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(s.mode==="hidden")return t=Mu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(Pf(n),(t=We)?(t=Iv(t,Ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return Mu(n,s)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Pf(n),u)if(n.flags&256)n.flags&=-257,n=fg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||Nr(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(Za.current===null){if(s=qe,s!==null&&(x=j(s,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Cr(t,x),ai(s,t,x),nh;Vu()}n=fg(t,n,a)}else t=f.treeContext,We=bi(x.nextSibling),Mn=n,pe=!0,Ga=null,Ei=!1,t!==null&&Qm(n,t),n=Mu(n,s),n.flags|=134221824;return n}return t=ha(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function As(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ih(t,n,a,s,u){return Lr(n),a=Bf(t,n,a,s,void 0,u),s=Ff(),t!==null&&!fn?(Hf(t,n,u),_a(t,n,u)):(pe&&s&&tu(n),n.flags|=1,gn(t,n,a,u),n.child)}function hg(t,n,a,s,u,f){return Lr(n),n.updateQueue=null,a=m0(n,s,a,u),p0(t),s=Ff(),t!==null&&!fn?(Hf(t,n,f),_a(t,n,f)):(pe&&s&&tu(n),n.flags|=1,gn(t,n,a,f),n.child)}function dg(t,n,a,s,u){if(Lr(n),n.stateNode===null){var f=gs,x=a.contextType;typeof x=="object"&&x!==null&&(f=Dn(x)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=th,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},wf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Dn(x):gs,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&($f(n,a,x,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&th.enqueueReplaceState(f,f.state,null),Xo(n,s,f,u),Vo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,O=Hr(a,T);f.props=O;var Y=f.context,et=a.contextType;x=gs,typeof et=="object"&&et!==null&&(x=Dn(et));var ft=a.getDerivedStateFromProps;et=typeof ft=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,et||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||Y!==x)&&$0(n,f,s,x),qa=!1;var X=n.memoizedState;f.state=X,Xo(n,s,f,u),Vo(),Y=n.memoizedState,T||X!==Y||qa?(typeof ft=="function"&&($f(n,a,ft,s),Y=n.memoizedState),(O=qa||J0(n,a,O,s,X,Y,x))?(et||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Y),f.props=s,f.state=Y,f.context=x,s=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Df(t,n),x=n.memoizedProps,et=Hr(a,x),f.props=et,ft=n.pendingProps,X=f.context,Y=a.contextType,O=gs,typeof Y=="object"&&Y!==null&&(O=Dn(Y)),T=a.getDerivedStateFromProps,(Y=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ft||X!==O)&&$0(n,f,s,O),qa=!1,X=n.memoizedState,f.state=X,Xo(n,s,f,u),Vo();var $=n.memoizedState;x!==ft||X!==$||qa||t!==null&&t.dependencies!==null&&iu(t.dependencies)?(typeof T=="function"&&($f(n,a,T,s),$=n.memoizedState),(et=qa||J0(n,a,et,s,X,$,O)||t!==null&&t.dependencies!==null&&iu(t.dependencies))?(Y||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,$,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,$,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=$),f.props=s,f.state=$,f.context=O,s=et):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,As(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Br(n,t.child,null,u),n.child=Br(n,null,a,u)):gn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=_a(t,n,u),t}function pg(t,n,a,s){return Dr(),n.flags|=256,gn(t,n,a,s),n.child}var ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rh(t){return{baseLanes:t,cachePool:i0()}}function sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=fi),t}function mg(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(u?ja(n):Ka(),(t=We)?(t=Iv(t,Ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw Va(n);return rd(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(Ka(),u=n.mode,f=Eu({mode:"hidden",children:f},u),s=wr(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=rh(a),s.childLanes=sh(t,x,a),n.memoizedState=ah,Zo(null,s)):(ja(n),oh(n,f))}var T=t.memoizedState;if(T!==null){var O=T.dehydrated;if(O!==null)return _y(t,n,f,x,s,O,T,a)}return u?(Ka(),u=s.fallback,f=n.mode,T=t.child,O=T.sibling,s=ha(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,O!==null?u=ha(O,u):(u=wr(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Zo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=rh(a):(f=u.cachePool,f!==null?(T=un._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=i0(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=sh(t,x,a),n.memoizedState=ah,Zo(t.child,s)):(ja(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function oh(t,n){return n=Eu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Eu(t,n){return t=ti(22,t,null,n),t.lanes=0,t}function Tu(t,n,a){return Br(n,t.child,null,a),t=oh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function _y(t,n,a,s,u,f,x,T){if(a)return n.flags&256?(ja(n),n.flags&=-257,Tu(t,n,T)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),f=u.fallback,x=n.mode,u=Eu({mode:"visible",children:u.children},x),f=wr(f,x,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Br(n,t.child,null,T),u=n.child,u.memoizedState=rh(T),u.childLanes=sh(t,s,T),n.memoizedState=ah,Zo(null,u));if(ja(n),rd(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var O=s.dgst;return s=O,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,zo({value:u,source:null,stack:null})),Tu(t,n,T)}if(fn||Nr(t,n,T,!1),s=(T&t.childLanes)!==0,fn||s){if(Za.current!==null)return Tu(t,n,T);if(s=qe,s!==null&&(u=j(s,T),u!==0&&u!==x.retryLane))throw x.retryLane=u,Cr(t,u),ai(s,t,u),nh;return ad(f)||Vu(),Tu(t,n,T)}return ad(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,We=bi(f.nextSibling),Mn=n,pe=!0,Ga=null,Ei=!1,t!==null&&Qm(n,t),n=oh(n,u.children),n.flags|=134221824,n)}function gg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),nu(t.return,n,a)}function vg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&fu(a)===null&&(n=t),t=t.sibling}return n}function bu(t,n,a,s,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function lh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function uh(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var x=Nn.current;if(n.flags&128)return ko(n,x),null;var T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,ko(n,x),u==="backwards"&&t!==null?(lh(t),gn(t,n,s,a),lh(t)):gn(t,n,s,a),s=pe?Po:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&gg(t,a,n);else if(t.tag===19)gg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=vg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,lh(n)),bu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&fu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}bu(n,!0,a,null,f,s);break;case"together":bu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=vg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bu(n,!1,u,a,f,s)}return n.child}function _g(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),gn(t,n,s.children,a),n.child}function _a(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),tr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Nr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ch(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&iu(t)))}function xy(t,n,a){switch(n.tag){case 3:tt(n,n.stateNode.containerInfo),Xa(n,un,t.memoizedState.cache),Dr();break;case 27:case 5:_t(n);break;case 4:tt(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ja(n),n.flags|=128,null;s=Nr(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?mg(t,n,a):(ja(n),t=_a(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return uh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Nr(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return uh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ko(n,Nn.current),s)break;return null;case 22:return n.lanes=0,ug(t,n,a,n.pendingProps);case 24:Xa(n,un,t.memoizedState.cache)}return _a(t,n,a)}function xg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ch(t,a)&&(n.flags&128)===0)return fn=!1,xy(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,pe&&(n.flags&1048576)!==0&&Km(n,Po,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=zr(n.elementType),n.type=t,typeof t=="function")vf(t)?(s=Hr(t,s),n.tag=1,n=dg(null,n,t,s,a)):(n.tag=0,n=ih(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===W){n.tag=11,n=sg(null,n,t,s,a);break t}else if(u===xt){n.tag=14,n=og(null,n,t,s,a);break t}else if(u===ht){n.tag=10,n.type=t,n=_g(null,n,a);break t}}throw n=kt(t)||t,Error(r(306,n,""))}}return n;case 0:return ih(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Hr(s,n.pendingProps),dg(t,n,s,u,a);case 3:t:{if(tt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Df(t,n),Xo(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Xa(n,un,s),s!==f.cache&&Tf(n,[un],a,!0),Vo(),s=x.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=pg(t,n,s,a);break t}else if(s!==u){u=Si(Error(r(424)),n),zo(u),n=pg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=bi(t.firstChild),Mn=n,pe=!0,Ga=null,Ei=!0,a=u0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Dr(),s===u){n=_a(t,n,a);break t}gn(t,n,s,a)}n=n.child}return n;case 26:return As(t,n),t===null?(a=kv(n.type,null,n.pendingProps,null))?n.memoizedState=a:pe||(n.stateNode=Ev(n.type,n.pendingProps,U.current,n)):n.memoizedState=kv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _t(n),t===null&&pe&&(s=n.stateNode=Hv(n.type,n.pendingProps,U.current),Mn=n,Ei=!0,u=We,ar(n.type)?(sd=u,We=bi(s.firstChild)):We=u),gn(t,n,n.pendingProps.children,a),As(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((u=s=We)&&(s=d1(s,n.type,n.pendingProps,Ei),s!==null?(n.stateNode=s,Mn=n,We=bi(s.firstChild),Ei=!1,u=!0):u=!1),u||Va(n)),_t(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,s=f.children,Qh(u,f)?s=null:x!==null&&Qh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Bf(t,n,ly,null,null,a),ks._currentValue=u),As(t,n),gn(t,n,s,a),n.child;case 6:return t===null&&pe&&((t=a=We)&&(a=p1(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,Mn=n,We=null,t=!0):t=!1),t||Va(n)),null;case 13:return mg(t,n,a);case 4:return tt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Br(n,null,s,a):gn(t,n,s,a),n.child;case 11:return sg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,As(t,n),gn(t,n,s,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return _g(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Lr(n),u=Dn(u),s=s(u),n.flags|=1,gn(t,n,s,a),n.child;case 14:return og(t,n,n.type,n.pendingProps,a);case 15:return lg(t,n,n.type,n.pendingProps,a);case 19:return uh(t,n,a);case 31:return vy(t,n,a);case 22:return ug(t,n,a,n.pendingProps);case 24:return Lr(n),s=Dn(un),t===null?(u=Rf(),u===null&&(u=qe,f=bf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},wf(n),Xa(n,un,u)):((t.lanes&a)!==0&&(Df(t,n),Xo(n,null,null,a),Vo()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Xa(n,un,s)):(s=f.cache,Xa(n,un,s),s!==u.cache&&Tf(n,[un],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&tu(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:As(t,n),gn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function fh(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Zv(n,s):Zv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(tv())t.flags|=8192;else throw Ir=ou,Cf}else t.flags&=-16777217}function Sg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!jv(n))if(tv())t.flags|=8192;else throw Ir=ou,Cf}function Au(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Il():536870912,t.lanes|=n,Us|=n)}function jo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Sy(t,n,a){var s=n.pendingProps;switch(Sf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ma(un),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(xs(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),Ze(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(xa(n),f!==null?(Ze(n),Sg(n,f)):(Ze(n),fh(n,u,null,s,a))):f?f!==t.memoizedState?(xa(n),Ze(n),Sg(n,f)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),Ze(n),fh(n,u,t,s,a)),null;case 27:if(dt(n),a=U.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=Me.current,xs(n)?Jm(n):(t=Hv(u,s,a),n.stateNode=t,xa(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(dt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(f=Me.current,xs(n))Jm(n);else{var x=sl(U.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}f[Et]=n,f[Ut]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(On(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return Ze(n),n.subtreeFlags&=-33554433,fh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=U.current,xs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Et]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||xv(t.nodeValue,a)),t||Va(n,!0)}else t=sl(t).createTextNode(s),t[Et]=n,n.stateNode=t}return Ze(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=xs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Et]=n}else Dr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ze(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=xs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Et]=n}else Dr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),u=!1}else u=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Au(n,n.updateQueue),Ze(n),null);case 4:return mt(),t===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return ma(n.type),Ze(n),null;case 19:if(zf(n),s=n.memoizedState,s===null)return Ze(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)jo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=fu(t),f!==null){for(n.flags|=128,jo(s,!1),t=f.updateQueue,n.updateQueue=t,Au(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Wm(a,t),a=a.sibling;return ko(n,Nn.current&1|2),pe&&da(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&G()>Bu&&(n.flags|=128,u=!0,jo(s,!1),n.lanes=4194304)}else{if(!u)if(t=fu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Au(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!pe)return Ze(n),null}else 2*G()-s.renderingStartTime>Bu&&a!==536870912&&(n.flags|=128,u=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=G(),t.sibling=null,f=Nn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||pe?ko(n,f):(a=f,Ct(Un,n),Ct(Nn,a),Hn===null&&(Hn=n)),pe&&da(n,s.treeForkCount),t}return Ze(n),null;case 22:case 23:return li(n),Of(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&Au(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Qt(Pr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ma(un),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(r(156,n.tag))}function yy(t,n){switch(Sf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ma(un),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return dt(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(r(340));Dr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(li(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Dr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return ma(n.type),null;case 22:case 23:return li(n),Of(),t!==null&&Qt(Pr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ma(un),null;case 25:return null;default:return null}}function yg(t,n){switch(Sf(n),n.tag){case 3:ma(un),mt();break;case 26:case 27:case 5:dt(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:zf(n);break;case 10:ma(n.type);break;case 22:case 23:li(n),Of(),t!==null&&Qt(Pr);break;case 24:ma(un)}}function Ko(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,x=a.inst;s=f(),x.destroy=s}a=a.next}while(a!==u)}}catch(T){Ie(n,n.return,T)}}function Qa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var x=s.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=n;var O=a,Y=T;try{Y()}catch(et){Ie(u,O,et)}}}s=s.next}while(s!==f)}}catch(et){Ie(n,n.return,et)}}function Mg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{f0(n,a)}catch(s){Ie(t,t.return,s)}}}function Eg(t,n,a){a.props=Hr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ie(t,n,s)}}function Wi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=ca(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Dv(f)),s=u.ref;break;case 7:if(t.stateNode===null){var x=new di(t);p(t.child,!1,f1,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){Ie(t,n,T)}}function Ln(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ie(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ie(t,n,u)}else a.current=null}function Ru(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)zv(t.stateNode,n[a])}function Tg(t){for(var n=t.return;n!==null&&(dh(n)&&zv(t.stateNode,n.stateNode),!hh(n));)n=n.return}function Qo(t){for(var n=t.return;n!==null&&(dh(n)&&h1(t.stateNode,n.stateNode),!hh(n));)n=n.return}function hh(t){return t.tag===5||t.tag===3||t.tag===27}function dh(t){return t&&t.tag===7&&t.stateNode!==null}function ph(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ie(t,t.return,u)}}function mh(t,n,a){try{var s=t.stateNode;Wy(s,t.type,a,n),s[Ut]=n}catch(u){Ie(t,t.return,u)}}function bg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ar(t.type)||t.tag===4}function gh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||bg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ar(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki)),Ru(t,s),Ne=!0;else if(u!==4&&(u===27&&(Ru(t,s),s=null,ar(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vh(t,n,a,s),t=t.sibling;t!==null;)vh(t,n,a,s),t=t.sibling}function Cu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Ru(t,s),Ne=!0;else if(u!==4&&(u===27&&(Ru(t,s),s=null,ar(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Cu(t,n,a,s),t=t.sibling;t!==null;)Cu(t,n,a,s),t=t.sibling}function Ag(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);On(n,s,a),n[Et]=t,n[Ut]=a}catch(f){Ie(t,t.return,f)}}var wu=!1,ui=null;function Rg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(wu=!0)}var Zi=null;function Cg(){var t=Zi;return Zi=null,t}var ei=0;function Rs(t,n,a,s,u){return ei=0,wg(t.child,n,a,s,u)}function wg(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var T=td(x);s.push(T),T.view&&(f=!0)}else f||td(x).view&&(f=!0);wu=!0,Cv(x,ei===0?n:n+"_"+ei,a),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||wg(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function ji(t,n){for(;t!==null;)t.tag===5?wv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ji(t.child,n)),t=t.sibling}function Du(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Du(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=fa(n.default,n.share),n!=="none"&&(Rs(t,a,n,null,!1)||ji(t.child,!1))}t=t.sibling}}function _h(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=ca(s,a),f=fa(s.default,a.paired?s.share:s.enter);f!=="none"?Rs(t,u,f,null,!1)?(Du(t),a.paired||n||Ps(t,s.onEnter)):ji(t.child,!1):Du(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t,n),t=t.sibling;else Du(t)}function xh(t){if(ui!==null&&ui.size!==0){var n=ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=fa(a.default,a.share);if(f!=="none"&&(Rs(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Ps(t,a.onShare)):ji(t.child,!1)),n.delete(s),n.size===0)break}}}xh(t)}t=t.sibling}}}function Sh(t){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode),s=ui!==null?ui.get(a):void 0,u=fa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Rs(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ui.delete(a),Ps(t,n.onShare)):Ps(t,n.onExit):ji(t.child,!1)),ui!==null&&xh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sh(t),t=t.sibling;else ui!==null&&xh(t)}function Dg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode);n=fa(n.default,n.update),t.flags&=-5,n!=="none"&&Rs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Dg(t);t=t.sibling}}function yh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ji(t.child,!1))}yh(t)}t=t.sibling}}function Uu(t){if(t.tag===30)t.stateNode.paired=null,ji(t.child,!1),yh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uu(t),t=t.sibling;else yh(t)}function Ug(t){for(t=t.child;t!==null;)t.tag===30?ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ug(t),t=t.sibling}function Mh(t,n,a,s,u,f,x){for(var T=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&ei<f.length){var Y=f[ei],et=td(O);(Y.view||et.view)&&(T=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=Y.rect;var X=et.rect;ft=ft.y!==X.y||ft.x!==X.x||ft.height!==X.height||ft.width!==X.width}ft&&(t.flags|=4),et.abs?et=!Y.abs:(Y=Y.rect,et=et.rect,et=Y.height!==et.height||Y.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Cv(O,ei===0?a:a+"_"+ei,u),T&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(O,ei===0?s:s+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Mh(t,n.child,a,s,u,f,x)&&(T=!0));n=n.sibling}return T}function Ng(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=ca(a,s),f=fa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;ei=0,u=Mh(s,T,u,u,f,x,!1),(t.flags&4)!==0&&u&&Ps(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ng(t);t=t.sibling}}var En=!1,Pe=!1,Ki=!1,Eh=!1,Lg=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Qi=!1,Jo=!1,Nu=!1,Th=!1;function My(t,n,a){if(t=t.containerInfo,jh=qs,t=Im(t),cf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var T=0,O=-1,Y=-1,et=0,ft=0,X=t,$=null;e:for(;;){for(var wt;X!==s||f!==0&&X.nodeType!==3||(O=T+f),X!==x||u!==0&&X.nodeType!==3||(Y=T+u),X.nodeType===3&&(T+=X.nodeValue.length),(wt=X.firstChild)!==null;)$=X,X=wt;for(;;){if(X===t)break e;if($===s&&++et===f&&(O=T),$===x&&++ft===u&&(Y=T),(wt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=wt}s=O===-1||Y===-1?null:{start:O,end:Y}}else s=null}s=s||{start:0,end:0}}else s=null;for(Kh={focusedElem:t,selectionRange:s},qs=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&Sh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Rg(t),Lu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Sh(s),Lu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&Rg(t),Lu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&Dg(t),Lu(a))}}ui=null}function Lu(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var x=Hr(n.type,u);a=f.getSnapshotBeforeUpdate(x,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){Ie(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)id(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":id(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ca(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=fa(u.default,u.update),u!=="none"&&Rs(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function Og(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ji(t,a),s&4&&Ko(5,a);break;case 1:if(Ji(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ie(a,a.return,x)}else{var u=Hr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ie(a,a.return,x)}}s&64&&Mg(a),s&512&&Wi(a,a.return);break;case 3:if(Ji(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{f0(t,n)}catch(x){Ie(a,a.return,x)}}break;case 27:n===null&&s&4&&Ag(a);case 26:case 5:Ji(t,a),n===null&&s&4&&ph(a),s&512&&Wi(a,a.return);break;case 12:Ji(t,a);break;case 31:Ji(t,a),s&4&&Bg(t,a);break;case 13:Ji(t,a),s&4&&Fg(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Oy.bind(null,a),m1(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var f=n!==null&&n.memoizedState!==null||Pe;n=En,u=Pe,En=s,(Pe=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Li(t,a,s)):Ji(t,a),En=n,Pe=u}break;case 30:Ji(t,a),s&512&&Wi(a,a.return);break;case 7:s&512&&Wi(a,a.return);default:Ji(t,a)}}function bh(t,n){for(t=t.child;t!==null;)Pg(t,n),t=t.sibling}function Pg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(O){Ie(t,t.return,O)}Ah(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(O){Ie(t,t.return,O)}break;case 18:try{var T=t.stateNode;n?Rv(T,!0):Rv(t.stateNode,!1)}catch(O){Ie(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&bh(t,n);break;default:bh(t,n)}}function Ah(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Pg(a,s);break t;case 22:a.memoizedState===null&&Ah(a,s);break t;default:Ah(a,s)}}t=t.sibling}}function zg(t){var n=t.alternate;n!==null&&(t.alternate=null,zg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,ni=!1;function Ui(t,n,a){for(a=a.child;a!==null;)Ig(t,n,a),a=a.sibling}function Ig(t,n,a){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(Ce,a)}catch{}switch(a.tag){case 26:Pe||Ln(a,n),Ui(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Ln(a,n),Qo(a);var s=tn,u=ni;ar(a.type)&&(tn=a.stateNode,ni=!1),Ui(t,n,a),Gv(a.stateNode,a.type,a.memoizedProps),tn=s,ni=u;break;case 5:Pe||Ln(a,n),Qo(a);case 6:if(a.tag===6&&Qo(a),s=tn,u=ni,tn=null,Ui(t,n,a),tn=s,ni=u,tn!==null)if(ni)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ne=!0}catch(f){Ie(a,n,f)}else try{tn.removeChild(a.stateNode),Ne=!0}catch(f){Ie(a,n,f)}break;case 18:tn!==null&&(ni?(t=tn,Av(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ys(t)):Av(tn,a.stateNode));break;case 4:s=tn,u=ni,tn=a.stateNode.containerInfo,ni=!0,Ui(t,n,a),tn=s,ni=u;break;case 0:case 11:case 14:case 15:Qa(2,a,n),Pe||Qa(4,a,n),Ui(t,n,a);break;case 1:Pe||(Ln(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Eg(a,n,s)),Ui(t,n,a);break;case 21:Ui(t,n,a);break;case 22:Pe=(s=Pe)||a.memoizedState!==null,Ui(t,n,a),Pe=s;break;case 30:Ln(a,n),Ui(t,n,a);break;case 7:Pe||Ln(a,n),Ui(t,n,a);break;default:Ui(t,n,a)}}function Bg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ys(t)}catch(a){Ie(n,n.return,a)}}}function Fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ys(t)}catch(a){Ie(n,n.return,a)}}function Ey(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Lg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Lg),n;default:throw Error(r(435,t.tag))}}function Ou(t,n){var a=Ey(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Py.bind(null,t,s);s.then(u,u)}})}function Zn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],x=t,T=n,O=T;t:for(;O!==null;){switch(O.tag){case 27:if(ar(O.type)){tn=O.stateNode,ni=!1;break t}break;case 5:tn=O.stateNode,ni=!1;break t;case 3:case 4:tn=O.stateNode.containerInfo,ni=!0;break t}O=O.return}if(tn===null)throw Error(r(160));Ig(x,T,f),tn=null,ni=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Hg(n,t,a),n=n.sibling}var Ni=null;function Hg(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var x=s[f];x.ref.impl=x.nextImpl}Zn(n,t,a),jn(t),u&4&&(Qa(3,t,t.return),Ko(3,t),Qa(5,t,t.return));break;case 1:Zn(n,t,a),jn(t),u&512&&(Pe||s===null||Ln(s,s.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ni,Zn(n,t,a),jn(t),u&512&&(Pe||s===null||Ln(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=Ev(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ye]||s[Et]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),On(s,n,a),s[Et]=t,Qe(s),n=s;break t;case"link":if(f=Wv("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}s=u.createElement(n),On(s,n,a),u.head.appendChild(s);break;case"meta":if(f=Wv("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}s=u.createElement(n),On(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Et]=t,Qe(s),n=s}t.stateNode=n}else En||cd(f,t.type,t.stateNode);else t.stateNode=Yv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Pe||n.parentNode.removeChild(n)):u.count--,a===null?En||cd(f,t.type,t.stateNode):Yv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&mh(t,t.memoizedProps,s.memoizedProps);break;case 27:Zn(n,t,a),jn(t),u&512&&(Pe||s===null||Ln(s,s.return)),s!==null&&u&4&&mh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Ki,Ki=!1,Zn(n,t,a),Ki=f,jn(t),u&512&&(Pe||s===null||Ln(s,s.return)),t.flags&32){n=t.stateNode;try{us(n,""),Ne=!0}catch(et){Ie(t,t.return,et)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,mh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Eh=!0);break;case 6:if(Zn(n,t,a),jn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(et){Ie(t,t.return,et)}}break;case 3:if(Ne=!1,ju=null,f=Ni,Ni=ol(n.containerInfo),Zn(n,t,a),Ni=f,jn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Ys(n.containerInfo)}catch(et){Ie(t,t.return,et)}Eh&&(Eh=!1,Gg(t)),Ne=!1;break;case 4:u=Ki,Ki=En,s=om(),f=Ni,Ni=ol(t.stateNode.containerInfo),Zn(n,t,a),jn(t),Ni=f,Ne&&Jo&&(Nu=!0),Ne=s,Ki=u;break;case 12:Zn(n,t,a),jn(t);break;case 31:Zn(n,t,a),jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 13:Zn(n,t,a),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Iu=G()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 22:f=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var T=En,O=Pe,Y=Ki;En=T||f,Ki=Y||f,Pe=O||x,Zn(n,t,a),Pe=O,Ki=Y,En=T,jn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||x||En||Pe||(n=x||Pe,a=En,s=Pe,En=f||En,Pe=n,Ja(t,2),En=a,Pe=s),!f&&Ki||bh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ou(t,a))));break;case 19:Zn(n,t,a),jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 30:u&512&&(Pe||s===null||Ln(s,s.return)),u=om(),f=Jo,x=(a&335544064)===a,T=t.memoizedProps,Jo=x&&fa(T.default,T.update)!=="none",Zn(n,t,a),jn(t),x&&s!==null&&Ne&&(t.flags|=4),Jo=f,Ne=u;break;case 21:break;case 7:u&512&&(Pe||s===null||Ln(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Zn(n,t,a),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(bg(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(dh(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(hh(u))break;u=u.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,O=gh(t);Cu(t,O,T,x);break;case 5:var Y=a.stateNode;a.flags&32&&(us(Y,""),a.flags&=-33);var et=gh(t);Cu(t,et,Y,x);break;case 3:case 4:var ft=a.stateNode.containerInfo,X=gh(t);vh(t,X,ft,x);break;default:throw Error(r(161))}}catch($){Ie(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Gg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Gg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qs=!0,n.reset(),qs=!1),t=t.sibling}}function Cs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vg(n,t),n=n.sibling;else Ng(n)}function Vg(t,n){var a=t.alternate;if(a===null)_h(t,!1);else switch(t.tag){case 3:if(Th=Qi=!1,Cg(),Cs(n,t),!Qi&&!Nu){if(t=Zi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];wv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}Zi=null;break;case 5:Cs(n,t);break;case 4:s=Qi,Qi=!1,Cs(n,t),Qi&&(Nu=!0),Qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_h(t,!1):Cs(n,t));break;case 30:s=Qi,u=Cg(),Qi=!1,Cs(n,t),Qi&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=ca(f,x),x=ca(a.memoizedProps,x);var T=fa(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ei=0,n=Mh(t,a,n,x,T,f,!0),ei!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ps(t,t.memoizedProps.onUpdate),Zi=u):u!==null&&(u.push.apply(u,Zi),Zi=u),Qi=(t.flags&32)!==0?!0:s;break;default:Cs(n,t)}}function Ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Og(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:Ln(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Eg(a,a.return,u),Ja(a,s);break;case 27:(s&2)!==0&&Gv(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||Qo(a),Ja(a,s);break;case 6:Qo(a);break;case 26:Ln(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Pe||u.parentNode.removeChild(u),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:Ln(a,a.return),Ja(a,s);break;case 7:Ln(a,a.return);default:Ja(a,s)}t=t.sibling}}function Li(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,x=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Li(u,f,a),Ko(4,f);break;case 1:if(Li(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(et){Ie(s,s.return,et)}if(s=f,u=s.updateQueue,u!==null){var O=s.stateNode;try{var Y=u.shared.hiddenCallbacks;if(Y!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Y.length;u++)c0(Y[u],O)}catch(et){Ie(s,s.return,et)}}T&&x&64&&Mg(f),Wi(f,f.return);break;case 27:(a&2)!==0&&Ag(f);case 5:f.tag!==5&&f.tag!==27||Tg(f),Li(u,f,a),T&&s===null&&x&4&&ph(f),Wi(f,f.return);break;case 6:Tg(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||En||cd(ol(O.ownerDocument),f.type,O),Li(u,f,a),T&&s===null&&x&4&&ph(f),Wi(f,f.return);break;case 12:Li(u,f,a);break;case 31:Li(u,f,a),T&&x&4&&Bg(u,f);break;case 13:Li(u,f,a),T&&x&4&&Fg(u,f);break;case 22:f.memoizedState===null&&Li(u,f,a),Wi(f,f.return);break;case 30:Li(u,f,a),Wi(f,f.return);break;case 7:Wi(f,f.return);default:Li(u,f,a)}n=n.sibling}}function Rh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Io(a))}function Ch(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Io(t))}function Ti(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Xg(t,n,a,s),n=n.sibling;else u&&Ug(n)}function Xg(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Uu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(t,n,a,s),f&2048&&Ko(9,n);break;case 1:Ti(t,n,a,s);break;case 3:Ti(t,n,a,s),u&&Th&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Io(f)));break;case 12:if(f&2048){Ti(t,n,a,s),f=n.stateNode;try{var x=n.memoizedProps,T=x.id,O=x.onPostCommit;typeof O=="function"&&O(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Y){Ie(n,n.return,Y)}}else Ti(t,n,a,s);break;case 31:Ti(t,n,a,s);break;case 13:Ti(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Uu(T),x._visibility&2?Ti(t,n,a,s):$o(t,n)):(u&&T!==null&&T.memoizedState!==null&&Uu(n),x._visibility&2?Ti(t,n,a,s):(x._visibility|=2,ws(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Rh(T,n);break;case 24:Ti(t,n,a,s),f&2048&&Ch(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(ji(f.child,!0),ji(n.child,!0))),Ti(t,n,a,s);break;default:Ti(t,n,a,s)}}function ws(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,T=a,O=s,Y=x.flags;switch(x.tag){case 0:case 11:case 15:ws(f,x,T,O,u),Ko(8,x);break;case 23:break;case 22:var et=x.stateNode;x.memoizedState!==null?et._visibility&2?ws(f,x,T,O,u):$o(f,x):(et._visibility|=2,ws(f,x,T,O,u)),u&&Y&2048&&Rh(x.alternate,x);break;case 24:ws(f,x,T,O,u),u&&Y&2048&&Ch(x.alternate,x);break;default:ws(f,x,T,O,u)}n=n.sibling}}function $o(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:$o(a,s),u&2048&&Rh(s.alternate,s);break;case 24:$o(a,s),u&2048&&Ch(s.alternate,s);break;default:$o(a,s)}n=n.sibling}}var Gr=8192;function Vr(t,n,a){if(t.subtreeFlags&Gr)for(t=t.child;t!==null;)kg(t,n,a),t=t.sibling}function kg(t,n,a){switch(t.tag){case 26:Vr(t,n,a),t.flags&Gr&&(t.memoizedState!==null?w1(a,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Qv(a,t)));break;case 5:Vr(t,n,a),t.flags&Gr&&(t=t.stateNode,(n&335544128)===n&&Qv(a,t));break;case 3:case 4:var s=Ni;Ni=ol(t.stateNode.containerInfo),Vr(t,n,a),Ni=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Gr,Gr=16777216,Vr(t,n,a),Gr=s):Vr(t,n,a));break;case 30:if((t.flags&Gr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ui===null&&(ui=new Map),ui.set(s,u)}Vr(t,n,a);break;default:Vr(t,n,a)}}function qg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function tl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Wg(s,t)}qg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Yg(t),t=t.sibling}function Yg(t){switch(t.tag){case 0:case 11:case 15:tl(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:tl(t);break;case 12:tl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Pu(t)):tl(t);break;default:tl(t)}}function Pu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Wg(s,t)}qg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Pu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pu(n));break;default:Pu(n)}t=t.sibling}}function Wg(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Io(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var u=s.sibling,f=s.return;if(zg(s),s===a){Tn=null;break t}if(u!==null){u.return=f,Tn=u;break t}Tn=f}}}var Ty={getCacheForType:function(t){var n=Dn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Dn(un).controller.signal}},by=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,Se=null,Te=0,ze=0,ci=null,$a=!1,Ds=!1,wh=!1,Sa=0,an=0,tr=0,Xr=0,zu=0,fi=0,Us=0,el=null,ii=null,Dh=!1,Iu=0,Zg=0,Bu=1/0,Fu=null,er=null,en=0,Oi=null,kr=null,$i=0,Uh=0,Nh=null,jg=null,Ns=null,Ls=null,Os=null,nl=0,Hu=null;function hi(){return(Oe&2)!==0&&Te!==0?Te&-Te:At.T!==null?Vh():K()}function Kg(){if(fi===0)if((Te&536870912)===0||pe){var t=Tr;Tr<<=1,(Tr&3932160)===0&&(Tr=262144),fi=t}else fi=536870912;return t=Un.current,t!==null&&(t.flags|=32),fi}function Ps(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Dv(ca(t.memoizedProps,a))),Ls===null&&(Ls=[]),Ls.push(n.bind(null,s))}}function ai(t,n,a){(t===qe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(zs(t,0),nr(t,Te,fi,!1)),br(t,a),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(Xr|=a),an===4&&nr(t,Te,fi,!1)),ta(t))}function Qg(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),u=s?Cy(t,n):Oh(t,n,!0),f=s;do{if(u===0){Ds&&!s&&nr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Ay(a)){u=Oh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=t;u=el;var O=T.current.memoizedState.isDehydrated;if(O&&(zs(T,x).flags|=256),x=Oh(T,x,!1),x!==2&&x!==6){if(wh&&!O){T.errorRecoveryDisabledLanes|=f,Xr|=f,u=4;break t}f=ii,ii=u,f!==null&&(ii===null?ii=f:ii.push.apply(ii,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){zs(t,0),nr(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:nr(s,n,fi,!$a);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Iu+300-G(),10<u)){if(nr(s,n,fi,!$a),sa(s,0,!0)!==0)break t;$i=n,s.timeoutHandle=$h(Jg.bind(null,s,a,ii,Fu,Dh,n,fi,Xr,Us,$a,f,"Throttled",-0,0),u);break t}Jg(s,a,ii,Fu,Dh,n,fi,Xr,Us,$a,f,null,-0,0)}}break}while(!0);ta(t)}function Jg(t,n,a,s,u,f,x,T,O,Y,et,ft,X,$){t.timeoutHandle=-1;var wt=n.subtreeFlags,qt=(f&335544064)===f;if(ft=null,(qt||wt&8192||(wt&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},ui=null,kg(n,f,ft),qt&&(wt=ft,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=cl.bind(wt),qt.finished.then(wt,wt))),wt=(f&62914560)===f?Iu-G():(f&4194048)===f?Zg-G():0,wt=D1(ft,wt),wt!==null)){$i=f,t.cancelPendingCommit=wt(sv.bind(null,t,n,f,a,s,u,x,T,O,Y,et,ft,null,X,$)),nr(t,f,x,!Y);return}sv(t,n,f,a,s,u,x,T,O,Y,et,ft)}function Ay(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!oi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function nr(t,n,a,s){n=To(t,n),n&=~zu,n&=~Xr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-Bn(u),x=1<<f;s[f]=-1,u&=~x}a!==0&&Bl(t,a,n)}function Gu(){return(Oe&6)===0?(il(0),!1):!0}function Lh(){if(Se!==null){if(ze===0)var t=Se.return;else t=Se,pa=Ur=null,Gf(t),Ms=null,Ho=0,t=Se;for(;t!==null;)yg(t.alternate,t),t=t.return;Se=null}}function zs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Ky(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),$i=0,Lh(),qe=t,Se=a=ha(t.current,null),Te=n,ze=0,ci=null,$a=!1,Ds=za(t,n),wh=!1,Us=fi=zu=Xr=tr=an=0,ii=el=null,Dh=!1,Sa=To(t,n),jl(),a}function $g(t,n){ue=null,At.H=Su,n===ys||n===su?(n=s0(),ze=3):n===Cf?(n=s0(),ze=4):ze=n===nh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ci=n,Se===null&&(an=1,yu(t,Si(n,t.current)))}function tv(){var t=Un.current;return t===null?!0:(Te&4194048)===Te?Hn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Hn:!1}function ev(){var t=At.H;return At.H=Su,t===null?Su:t}function nv(){var t=At.A;return At.A=Ty,t}function Vu(){an=4,$a||(Te&4194048)!==Te&&Un.current!==null||(Ds=!0),(tr&134217727)===0&&(Xr&134217727)===0||qe===null||nr(qe,Te,fi,!1)}function Oh(t,n,a){var s=Oe;Oe|=2;var u=ev(),f=nv();(qe!==t||Te!==n)&&(Fu=null,zs(t,n)),n=!1;var x=an;t:do try{if(ze!==0&&Se!==null){var T=Se,O=ci;switch(ze){case 8:Lh(),x=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var Y=ze;if(ze=0,ci=null,Is(t,T,O,Y),a&&Ds){x=0;break t}break;default:Y=ze,ze=0,ci=null,Is(t,T,O,Y)}}Ry(),x=an;break}catch(et){$g(t,et)}while(!0);return n&&t.shellSuspendCounter++,pa=Ur=null,Oe=s,At.H=u,At.A=f,Se===null&&(qe=null,Te=0,jl()),x}function Ry(){for(;Se!==null;)iv(Se)}function Cy(t,n){var a=Oe;Oe|=2;var s=ev(),u=nv();qe!==t||Te!==n?(Fu=null,Bu=G()+500,zs(t,n)):Ds=za(t,n);t:do try{if(ze!==0&&Se!==null){n=Se;var f=ci;e:switch(ze){case 1:ze=0,ci=null,Is(t,n,f,1);break;case 2:case 9:if(a0(f)){ze=0,ci=null,av(n);break}n=function(){ze!==2&&ze!==9||qe!==t||(ze=7),ta(t)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:a0(f)?(ze=0,ci=null,av(n)):(ze=0,ci=null,Is(t,n,f,7));break;case 5:var x=null;switch(Se.tag){case 26:x=Se.memoizedState;case 5:case 27:var T=Se;if(x?jv(x):T.stateNode.complete){ze=0,ci=null;var O=T.sibling;if(O!==null)Se=O;else{var Y=T.return;Y!==null?(Se=Y,Xu(Y)):Se=null}break e}}ze=0,ci=null,Is(t,n,f,5);break;case 6:ze=0,ci=null,Is(t,n,f,6);break;case 8:Lh(),an=6;break t;default:throw Error(r(462))}}wy();break}catch(et){$g(t,et)}while(!0);return pa=Ur=null,At.H=s,At.A=u,Oe=a,Se!==null?0:(qe=null,Te=0,jl(),an)}function wy(){for(;Se!==null&&!le();)iv(Se)}function iv(t){var n=xg(t.alternate,t,Sa);t.memoizedProps=t.pendingProps,n===null?Xu(t):Se=n}function av(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=hg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Gf(n);var s=n;s===Mn&&(pe?(eu(s),s.tag===5&&s.stateNode!=null&&(We=s.stateNode)):(eu(s),pe=!0));default:yg(a,n),n=Se=Wm(n,Sa),n=xg(a,n,Sa)}t.memoizedProps=t.pendingProps,n===null?Xu(t):Se=n}function Is(t,n,a,s){pa=Ur=null,Gf(n),Ms=null,Ho=0;var u=n.return;try{if(gy(t,u,n,a,Te)){an=1,yu(t,Si(a,t.current)),Se=null;return}}catch(f){if(u!==null)throw Se=u,f;an=1,yu(t,Si(a,t.current)),Se=null;return}n.flags&32768?(pe||s===1?t=!0:Ds||(Te&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Un.current,s!==null&&s.tag===13&&(s.flags|=16384))),rv(n,t)):Xu(n)}function Xu(t){var n=t;do{if((n.flags&32768)!==0){rv(n,$a);return}t=n.return;var a=Sy(n.alternate,n,Sa);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);an===0&&(an=5)}function rv(t,n){do{var a=yy(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);an=6,Se=null}function sv(t,n,a,s,u,f,x,T,O,Y,et,ft){t.cancelPendingCommit=null;do ku();while(en!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===qe&&(Se=qe=null,Te=0),kr=n,Oi=t,$i=a,Nh=u,jg=s,Dy(t,n,a,x,T,O,ft)}}function Dy(t,n,a,s,u,f,x){var T=n.lanes|n.childLanes;if(Uh=T,T|=mf,qc(t,a,T,s,u,f),Ls=null,(a&335544064)===a?(Os=ay(t),s=10262):(Os=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,zy(Ot,function(){return Bh(),null})):(t.callbackNode=null,t.callbackPriority=0),wu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null,u=Bt.p,Bt.p=2,f=Oe,Oe|=4;try{My(t,n,a)}finally{Oe=f,Bt.p=u,At.T=s}}en=1,wu?Ns=n1(x,t.containerInfo,Os,Ph,zh,Ny,Ih,Bh,Uy):(Ph(),zh(),Ih())}function Uy(t){if(en!==0){var n=Oi.onRecoverableError;n(t,{componentStack:null})}}function Ny(){en===3&&(en=0,Vg(kr,Oi),en=4)}function Ph(){if(en===1){en=0;var t=Oi,n=kr,a=$i,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null;var u=Bt.p;Bt.p=2;var f=Oe;Oe|=4;try{Jo=Nu=!1,Hg(n,t,a),a=Kh;var x=Im(t.containerInfo),T=a.focusedElem,O=a.selectionRange;if(x!==T&&T&&T.ownerDocument&&zm(T.ownerDocument.documentElement,T)){if(O!==null&&cf(T)){var Y=O.start,et=O.end;if(et===void 0&&(et=Y),"selectionStart"in T)T.selectionStart=Y,T.selectionEnd=Math.min(et,T.value.length);else{var ft=T.ownerDocument||document,X=ft&&ft.defaultView||window;if(X.getSelection){var $=X.getSelection(),wt=T.textContent.length,qt=Math.min(O.start,wt),ce=O.end===void 0?qt:Math.min(O.end,wt);!$.extend&&qt>ce&&(x=ce,ce=qt,qt=x);var k=Pm(T,qt),B=Pm(T,ce);if(k&&B&&($.rangeCount!==1||$.anchorNode!==k.node||$.anchorOffset!==k.offset||$.focusNode!==B.node||$.focusOffset!==B.offset)){var J=ft.createRange();J.setStart(k.node,k.offset),$.removeAllRanges(),qt>ce?($.addRange(J),$.extend(B.node,B.offset)):(J.setEnd(B.node,B.offset),$.addRange(J))}}}}for(ft=[],$=T;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ft.length;T++){var ct=ft[T];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}qs=!!jh,Kh=jh=null}finally{Oe=f,Bt.p=u,At.T=s}}t.current=n,en=2}}function zh(){if(en===2){en=0;var t=Oi,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var s=Bt.p;Bt.p=2;var u=Oe;Oe|=4;try{Og(t,n.alternate,n)}finally{Oe=u,Bt.p=s,At.T=a}}en=3}}function Ih(){if(en===4||en===3){en=0;var t=Ns;Ns=null,Fe();var n=Oi,a=kr,s=$i,u=jg,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,kr=Oi=null,ov(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(er=null),rt(s),a=a.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(Ce,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=Bt.p,Bt.p=2,At.T=null;try{for(var x=n.onRecoverableError,T=0;T<u.length;T++){var O=u[T];x(O.value,{componentStack:O.stack})}}finally{At.T=a,Bt.p=f}}if(u=Ls,x=Os,Os=null,u!==null&&(Ls=null,x===null&&(x=[]),t!==null))for(O=0;O<u.length;O++)a=(0,u[O])(x),a!==void 0&&t.finished.finally(a);($i&3)!==0&&ku(),ta(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Hu?nl++:(nl=0,Hu=n):(nl=0,Hu=null),il(0)}}function ov(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Io(n)))}function ku(){return Ns!==null&&(Ns.skipTransition(),Ns=null),Ph(),zh(),Ih(),Bh()}function Bh(){if(en!==5)return!1;var t=Oi,n=Uh;Uh=0;var a=rt($i),s=At.T,u=Bt.p;try{Bt.p=32>a?32:a,At.T=null,a=Nh,Nh=null;var f=Oi,x=$i;if(en=0,kr=Oi=null,$i=0,(Oe&6)!==0)throw Error(r(331));var T=Oe;if(Oe|=4,Yg(f.current),Xg(f,f.current,x,a),Oe=T,il(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(Ce,f)}catch{}return!0}finally{Bt.p=u,At.T=s,ov(t,n)}}function lv(t,n,a){n=Si(a,n),n=eh(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(br(t,2),ta(t))}function Ie(t,n,a){if(t.tag===3)lv(t,t,a);else for(;n!==null;){if(n.tag===3){lv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(er===null||!er.has(s))){t=Si(a,t),a=ag(2),s=Wa(n,a,2),s!==null&&(rg(a,s,n,t),br(s,2),ta(s));break}}n=n.return}}function Fh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new by;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(wh=!0,u.add(a),t=Ly.bind(null,t,n,a),n.then(t,t))}function Ly(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qe===t&&(Te&a)===a&&((an===4||an===3&&(Te&62914560)===Te&&300>G()-Iu)&&(Oe&2)===0?zs(t,0):zu|=a,Us===Te&&(Us=0)),ta(t)}function uv(t,n){n===0&&(n=Il()),t=Cr(t,n),t!==null&&(br(t,n),ta(t))}function Oy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),uv(t,a)}function Py(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),uv(t,a)}function zy(t,n){return Ht(t,n)}var Bs=null,Fs=null,Hh=!1,qu=!1,Gh=!1,ir=0;function ta(t){t!==Fs&&t.next===null&&(Fs===null?Bs=Fs=t:Fs=Fs.next=t),qu=!0,Hh||(Hh=!0,By())}function il(t,n){if(!Gh&&qu){Gh=!0;do for(var a=!1,s=Bs;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var x=s.suspendedLanes,T=s.pingedLanes;f=(1<<31-Bn(42|t)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,dv(s,f))}else f=Te,f=sa(s,s===qe?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||za(s,f)||(a=!0,dv(s,f));s=s.next}while(a);Gh=!1}}function Iy(){cv()}function cv(){qu=Hh=!1;var t=0;ir!==0&&jy()&&(t=ir);for(var n=G(),a=null,s=Bs;s!==null;){var u=s.next,f=fv(s,n);f===0?(s.next=null,a===null?Bs=u:a.next=u,u===null&&(Fs=a)):(a=s,(t!==0||(f&3)!==0)&&(qu=!0)),s=u}en!==0&&en!==5||il(t),ir!==0&&(ir=0)}function fv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Bn(f),T=1<<x,O=u[x];O===-1?((T&a)===0||(T&s)!==0)&&(u[x]=kc(T,n)):O<=n&&(t.expiredLanes|=T),f&=~T}if(n=qe,a=Te,a=sa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ge(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ge(s),rt(a)){case 2:case 8:a=vt;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return s=hv.bind(null,t),a=Ht(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ge(s),t.callbackPriority=2,t.callbackNode=null,2}function hv(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ku()&&t.callbackNode!==a)return null;var s=Te;return s=sa(t,t===qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Qg(t,s,n),fv(t,G()),t.callbackNode!=null&&t.callbackNode===a?hv.bind(null,t):null)}function dv(t,n){if(ku())return null;Qg(t,n,!0)}function By(){Qy(function(){(Oe&6)!==0?Ht(ot,Iy):cv()})}function Vh(){if(ir===0){var t=Or;t===0&&(t=Er,Er<<=1,(Er&261888)===0&&(Er=256)),ir=t}return ir}function pv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gl(t)}function Fy(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=pv((u[Ut]||null).action),x=s.submitter;x&&(n=(n=x[Ut]||null)?pv(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new ql("action","action",null,s,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ir!==0){var O=new FormData(u,x);Kf(a,{pending:!0,data:O,method:u.method,action:f},null,O)}}else typeof f=="function"&&(T.preventDefault(),O=new FormData(u,x),Kf(a,{pending:!0,data:O,method:u.method,action:f},f,O))},currentTarget:u}]})}}for(var Xh=0;Xh<pf.length;Xh++){var kh=pf[Xh],Hy=kh.toLowerCase(),Gy=kh[0].toUpperCase()+kh.slice(1);Di(Hy,"on"+Gy)}Di(Hm,"onAnimationEnd"),Di(Gm,"onAnimationIteration"),Di(Vm,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(KS,"onTransitionRun"),Di(QS,"onTransitionStart"),Di(JS,"onTransitionCancel"),Di(Xm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var al="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(al));function mv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var x=s.length-1;0<=x;x--){var T=s[x],O=T.instance,Y=T.currentTarget;if(T=T.listener,O!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Y;try{f(u)}catch(et){Zl(et)}u.currentTarget=null,f=O}else for(x=0;x<s.length;x++){if(T=s[x],O=T.instance,Y=T.currentTarget,T=T.listener,O!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Y;try{f(u)}catch(et){Zl(et)}u.currentTarget=null,f=O}}}}function ye(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||(gv(n,t,2,!1),a.add(s))}function qh(t,n,a){var s=0;n&&(s|=4),gv(a,t,s,n)}var Yu="_reactListening"+Math.random().toString(36).slice(2);function Yh(t){if(!t[Yu]){t[Yu]=!0,Ia.forEach(function(a){a!=="selectionchange"&&(Vy.has(a)||qh(a,!1,t),qh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Yu]||(n[Yu]=!0,qh("selectionchange",!1,n))}}function gv(t,n,a,s){switch(r_(n)){case 2:var u=O1;break;case 8:u=P1;break;default:u=hd}a=u.bind(null,n,a,t),u=void 0,!$c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Wh(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var T=s.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=s.return;x!==null;){var O=x.tag;if((O===3||O===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=Zt(T),x===null)return;if(O=x.tag,O===5||O===6||O===26||O===27){s=f=x;continue t}T=T.parentNode}}s=s.return}gm(function(){var Y=f,et=Qc(a),ft=[];t:{var X=km.get(t);if(X!==void 0){var $=ql,wt=t;switch(t){case"keypress":if(Xl(a)===0)break t;case"keydown":case"keyup":$=AS;break;case"focusin":wt="focus",$=af;break;case"focusout":wt="blur",$=af;break;case"beforeblur":case"afterblur":$=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=pS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=US;break;case Hm:case Gm:case Vm:$=vS;break;case Xm:$=LS;break;case"scroll":case"scrollend":$=hS;break;case"wheel":$=PS;break;case"copy":case"cut":case"paste":$=xS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=ym;break;case"submit":$=wS;break;case"toggle":case"beforetoggle":$=IS}var qt=(n&4)!==0,ce=!qt&&(t==="scroll"||t==="scrollend"),k=qt?X!==null?X+"Capture":null:X;qt=[];for(var B=Y,J;B!==null;){var ct=B;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||k===null||(ct=Ao(B,k),ct!=null&&qt.push(rl(B,ct,J))),ce)break;B=B.return}0<qt.length&&(X=new $(X,wt,null,a,et),ft.push({event:X,listeners:qt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&a!==Kc&&(wt=a.relatedTarget||a.fromElement)&&(Zt(wt)||wt[Jt]))break t;(X||$)&&(wt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=a.relatedTarget||a.toElement,X=Y,$=$?Zt($):null,$!==null&&(ce=c($),qt=$.tag,$!==ce||qt!==5&&qt!==27&&qt!==6)&&($=null)):(X=null,$=Y),X!==$&&(qt=xm,ct="onMouseLeave",k="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(qt=ym,ct="onPointerLeave",k="onPointerEnter",B="pointer"),ce=X==null?wt:Ee(X),J=$==null?wt:Ee($),wt=new qt(ct,B+"leave",X,a,et),wt.target=ce,wt.relatedTarget=J,ct=null,Zt(et)===Y&&(qt=new qt(k,B+"enter",$,a,et),qt.target=J,qt.relatedTarget=ce,ct=qt),ce=ct,qt=X&&$?V(X,$,Xy):null,X!==null&&vv(ft,wt,X,qt,!1),$!==null&&ce!==null&&vv(ft,ce,$,qt,!0)))}t:{if(X=Y?Ee(Y):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=wm;else if(Rm(X))if(Dm)Ft=WS;else{Ft=qS;var be=kS}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Y&&jc(Y.elementType)&&(Ft=wm):Ft=YS;if(Ft&&(Ft=Ft(t,Y))){Cm(ft,Ft,a,et);break t}be&&be(t,X,Y)}switch(be=Y?Ee(Y):window,t){case"focusin":(Rm(be)||be.contentEditable==="true")&&(ds=be,ff=Y,Oo=null);break;case"focusout":Oo=ff=ds=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Bm(ft,a,et);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":Bm(ft,a,et)}var jt;if(sf)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else hs?bm(t,a)&&(te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(te="onCompositionStart");te&&(Mm&&a.locale!=="ko"&&(hs||te!=="onCompositionStart"?te==="onCompositionEnd"&&hs&&(jt=vm()):(Ba=et,tf="value"in Ba?Ba.value:Ba.textContent,hs=!0)),be=Wu(Y,te),0<be.length&&(te=new Sm(te,t,null,a,et),ft.push({event:te,listeners:be}),jt?te.data=jt:(jt=Am(a),jt!==null&&(te.data=jt)))),(jt=FS?HS(t,a):GS(t,a))&&(te=Wu(Y,"onBeforeInput"),0<te.length&&(be=new Sm("onBeforeInput","beforeinput",null,a,et),ft.push({event:be,listeners:te}),be.data=jt)),Fy(ft,t,Y,a,et)}mv(ft,n)})}function rl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Wu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ao(t,a),u!=null&&s.unshift(rl(t,u,f)),u=Ao(t,n),u!=null&&s.push(rl(t,u,f))),t.tag===3)return s;t=t.return}return[]}function Xy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function vv(t,n,a,s,u){for(var f=n._reactName,x=[];a!==null&&a!==s;){var T=a,O=T.alternate,Y=T.stateNode;if(T=T.tag,O!==null&&O===s)break;T!==5&&T!==26&&T!==27||Y===null||(O=Y,u?(Y=Ao(a,f),Y!=null&&x.unshift(rl(a,Y,O))):u||(Y=Ao(a,f),Y!=null&&x.push(rl(a,Y,O)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var ky=/\r\n?/g,qy=/\u0000|\uFFFD/g;function _v(t){return(typeof t=="string"?t:""+t).replace(ky,`
`).replace(qy,"")}function xv(t,n){return n=_v(n),_v(t)===n}function Be(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||us(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&us(t,""+s);else return;break;case"className":Hl(t,"class",s);break;case"tabIndex":Hl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Hl(t,a,s);break;case"style":pm(t,s,f);return;case"data":if(n!=="object"){Hl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Gl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Gl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=ki);return;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Gl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Fl(t,"popover",s);break;case"xlinkActuate":la(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":la(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":la(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":la(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":la(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":la(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":la(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":la(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":la(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Fl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,Fl(t,a,s);else return}Ne=!0}function Zh(t,n,a,s,u,f){switch(a){case"style":pm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")us(t,s);else if(typeof s=="number"||typeof s=="bigint")us(t,""+s);else return;break;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"onClick":s!=null&&(t.onclick=ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Fl(t,a,s)}return}Ne=!0}function On(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,f,x,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),s&&Be(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var T=f=x=u=null,O=null,Y=null;for(s in a)if(a.hasOwnProperty(s)){var et=a[s];if(et!=null)switch(s){case"name":u=et;break;case"type":x=et;break;case"checked":O=et;break;case"defaultChecked":Y=et;break;case"value":f=et;break;case"defaultValue":T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:Be(t,n,s,et,a,null)}}cm(t,f,T,O,Y,x,u,!1);return;case"select":ye("invalid",t),s=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":s=T;default:Be(t,n,u,T,a,null)}n=f,a=x,t.multiple=!!s,n!=null?ls(t,!!s,n,!1):a!=null&&ls(t,!!s,a,!0);return;case"textarea":ye("invalid",t),f=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":s=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:Be(t,n,x,T,a,null)}hm(t,s,u,f);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(s=a[O],s!=null))switch(O){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Be(t,n,O,s,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(s=0;s<al.length;s++)ye(al[s],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in a)if(a.hasOwnProperty(Y)&&(s=a[Y],s!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,Y,s,a,null)}return;default:if(jc(n)){for(et in a)a.hasOwnProperty(et)&&(s=a[et],s!==void 0&&Zh(t,n,et,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&Be(t,n,T,s,a,null))}var Yy={};function Wy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,O=null,Y=null,et=null;for($ in a){var ft=a[$];if(a.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":O=ft;default:s.hasOwnProperty($)||Be(t,n,$,null,s,ft)}}for(var X in s){var $=s[X];if(ft=a[X],s.hasOwnProperty(X)&&($!=null||ft!=null))switch(X){case"type":$!==ft&&(Ne=!0),f=$;break;case"name":$!==ft&&(Ne=!0),u=$;break;case"checked":$!==ft&&(Ne=!0),Y=$;break;case"defaultChecked":$!==ft&&(Ne=!0),et=$;break;case"value":$!==ft&&(Ne=!0),x=$;break;case"defaultValue":$!==ft&&(Ne=!0),T=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(r(137,n));break;default:$!==ft&&Be(t,n,X,$,s,ft)}}Wc(t,x,T,O,Y,et,f,u);return;case"select":$=x=T=X=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":$=O;default:s.hasOwnProperty(f)||Be(t,n,f,null,s,O)}for(u in s)if(f=s[u],O=a[u],s.hasOwnProperty(u)&&(f!=null||O!=null))switch(u){case"value":f!==O&&(Ne=!0),X=f;break;case"defaultValue":f!==O&&(Ne=!0),T=f;break;case"multiple":f!==O&&(Ne=!0),x=f;default:f!==O&&Be(t,n,u,f,s,O)}n=T,a=x,s=$,X!=null?ls(t,!!a,X,!1):!!s!=!!a&&(n!=null?ls(t,!!a,n,!0):ls(t,!!a,a?[]:"",!1));return;case"textarea":$=X=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Be(t,n,T,null,s,u)}for(x in s)if(u=s[x],f=a[x],s.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(Ne=!0),X=u;break;case"defaultValue":u!==f&&(Ne=!0),$=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Be(t,n,x,u,s,f)}fm(t,X,$);return;case"option":for(var wt in a)if(X=a[wt],a.hasOwnProperty(wt)&&X!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Be(t,n,wt,null,s,X)}for(O in s)if(X=s[O],$=a[O],s.hasOwnProperty(O)&&X!==$&&(X!=null||$!=null))switch(O){case"selected":X!==$&&(Ne=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Be(t,n,O,X,s,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)X=a[qt],a.hasOwnProperty(qt)&&X!=null&&!s.hasOwnProperty(qt)&&Be(t,n,qt,null,s,X);for(Y in s)if(X=s[Y],$=a[Y],s.hasOwnProperty(Y)&&X!==$&&(X!=null||$!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(r(137,n));break;default:Be(t,n,Y,X,s,$)}return;default:if(jc(n)){for(var ce in a)X=a[ce],a.hasOwnProperty(ce)&&X!==void 0&&!s.hasOwnProperty(ce)&&Zh(t,n,ce,void 0,s,X);for(et in s)X=s[et],$=a[et],!s.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||Zh(t,n,et,X,s,$);return}}for(var k in a)X=a[k],a.hasOwnProperty(k)&&X!=null&&!s.hasOwnProperty(k)&&Be(t,n,k,null,s,X);for(ft in s)X=s[ft],$=a[ft],!s.hasOwnProperty(ft)||X===$||X==null&&$==null||Be(t,n,ft,X,s,$)}function Sv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&Sv(x)){for(x=0,T=u.responseEnd,s+=1;s<a.length;s++){var O=a[s],Y=O.startTime;if(Y>T)break;var et=O.transferSize,ft=O.initiatorType;et&&Sv(ft)&&(O=O.responseEnd,x+=et*(O<T?1:(T-Y)/(O-Y)))}if(--s,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,Kh=null;function sl(t){return t.nodeType===9?t:t.ownerDocument}function yv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Ev(t,n,a,s){return a=sl(a).createElement(t),a[Et]=s,a[Ut]=n,On(a,t,n),Qe(a),a}function Qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jh=null;function jy(){var t=window.event;return t&&t.type==="popstate"?t===Jh?!1:(Jh=t,!0):(Jh=null,!1)}var $h=typeof setTimeout=="function"?setTimeout:void 0,Ky=typeof clearTimeout=="function"?clearTimeout:void 0,Tv=typeof Promise=="function"?Promise:void 0,bv=typeof requestAnimationFrame=="function"?requestAnimationFrame:$h,Qy=typeof queueMicrotask=="function"?queueMicrotask:typeof Tv<"u"?function(t){return Tv.resolve(null).then(t).catch(Jy)}:$h;function Jy(t){setTimeout(function(){throw t})}function ar(t){return t==="head"}function Av(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Ys(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")od(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,od(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[Ye]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&od(t.ownerDocument.body);a=u}while(a);Ys(n)}function Rv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Cv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function wv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function $y(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function td(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return $y(n,a,t)}function t1(t){return t.documentElement.clientHeight}function e1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function n1(t,n,a,s,u,f,x,T,O){var Y=n.nodeType===9?n:n.ownerDocument;try{var et=Y.startViewTransition({update:function(){var X=Y.defaultView,$=X.navigation&&X.navigation.transition,wt=Y.fonts.status;s();var qt=[];if(wt==="loaded"&&(t1(Y),Y.fonts.status==="loading"&&qt.push(Y.fonts.ready)),wt=qt.length,t!==null)for(var ce=t.suspenseyImages,k=0,B=0;B<ce.length;B++){var J=ce[B];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<X.innerHeight&&ct.left<X.innerWidth){if(k+=Kv(J),k>Ku){qt.length=wt;break}J=new Promise(e1.bind(J)),qt.push(J)}}}if(0<qt.length)return X=Promise.race([Promise.all(qt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(u,u),($?Promise.allSettled([$.finished,X]):X).then(f,f);if(u(),$)return $.finished.then(f,f);f()},types:a});Y.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var X=Y.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var wt=X[$],qt=wt.effect,ce=qt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){ft.push(wt),wt=qt.getKeyframes();for(var k=ce=void 0,B=!0,J=0;J<wt.length;J++){var ct=wt[J],Ft=ct.width;if(ce===void 0)ce=Ft;else if(ce!==Ft){B=!1;break}if(Ft=ct.height,k===void 0)k=Ft;else if(k!==Ft){B=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}B&&ce!==void 0&&k!==void 0&&(qt.setKeyframes(wt),B=getComputedStyle(qt.target,qt.pseudoElement),B.width!==ce||B.height!==k)&&(B=wt[0],B.width=ce,B.height=k,B=wt[wt.length-1],B.width=ce,B.height=k,qt.setKeyframes(wt))}}x()},function(X){Y.__reactViewTransition===et&&(Y.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&O(X)}finally{s(),u(),x()}}),et.finished.finally(function(){for(var X=0;X<ft.length;X++)ft[X].cancel();Y.__reactViewTransition===et&&(Y.__reactViewTransition=null),T()}),et}catch{return s(),u(),x(),null}}function qr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}qr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},qr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dv(t){return{name:t,group:new qr("group",t),imagePair:new qr("image-pair",t),old:new qr("old",t),new:new qr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Nv(f,t,n,a)===-1){var x=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(O){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),s!==null&&(u=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Hs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),p(this._fragmentFiber.child,!1,i1,t,T,s)}this._eventListeners=f}};function i1(t,n,a,s){return M(t).addEventListener(n,a,s),!1}di.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Nv(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Hs(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,a1,t,a,u),s.splice(n,1),f!==null&&f()}};function a1(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Hs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Uv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Nv(t,n,a,s){if(t.length===0)return-1;s=Uv(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Uv(f.optionsOrUseCapture)===s)return u}return-1}di.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Hs(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Hs(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},di.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Lv,t,void 0,void 0)};function Lv(t,n){return t.tag===6?!1:(t=M(t),g1(t,n))}di.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,ed,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Lv(n[a],t);a--);};function ed(t,n){return n.push(t),!1}di.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=sl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,r1,t,void 0,void 0))};function r1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,s1,t,void 0,void 0)};function s1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}di.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,o1,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function o1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Pi=[],nd=!1;function l1(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),nd||(nd=!0,v1(function(){nd=!1;var s=Pi;Pi=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}di.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,u1,t,void 0,void 0),t};function u1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,ed,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),O=x&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||O||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||c1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function c1(t,n,a,s,u){var f=Zt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=V(a,f,q),n===null?n=!1:(p(n,!0,P,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=V(s,f,q),n===null?n=!1:(p(n,!0,N,f,s),f=y,z=y=null,n=f!==null)),n):!1}function Ov(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,ed,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||_(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),Ov(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),Ov(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function f1(t,n){return t=M(t),Pv(t,n),!1}function Pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function zv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Hs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,T=0;T<Pi.length;T++){var O=Pi[T];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Pi[x++]=O)}Pi.length=x,f.observe(t)}),Pv(t,n))}function h1(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Hs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?l1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":id(a),xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function d1(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=bi(t.nextSibling),t===null)break}return null}function p1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=bi(t.nextSibling),t===null))return null;return t}function Iv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=bi(t.nextSibling),t===null))return null;return t}function ad(t){return t.data==="$?"||t.data==="$~"}function rd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function m1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function bi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sd=null;function Bv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return bi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Fv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function g1(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function v1(t){bv(function(){bv(function(n){return t(n)})})}function Hv(t,n,a){switch(n=sl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Gv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Be(t,n,s,null,Yy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ki&&(t.onclick=null),xe(t)}function od(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xe(t)}var Ai=new Map,Vv=new Set;function ol(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=Bt.d;Bt.d={f:_1,r:x1,D:S1,C:y1,L:M1,m:E1,X:b1,S:T1,M:A1};function _1(){var t=ya.f(),n=Gu();return t||n}function x1(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?k0(n):ya.r(t)}var Gs=typeof document>"u"?null:document;function Xv(t,n,a){var s=Gs;if(s&&typeof n=="string"&&n){var u=_i(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Vv.has(u)||(Vv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),On(n,"link",t),Qe(n),s.head.appendChild(n)))}}function S1(t){ya.D(t),Xv("dns-prefetch",t,null)}function y1(t,n){ya.C(t,n),Xv("preconnect",t,n)}function M1(t,n,a){ya.L(t,n,a);var s=Gs;if(s&&t&&n){var u='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+_i(a.imageSizes)+'"]')):u+='[href="'+_i(t)+'"]';var f=u;switch(n){case"style":f=Vs(t);break;case"script":f=Xs(t)}if(!(Ai.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ai.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(ll(f))||n==="script"&&s.querySelector(ul(f))))){var x=s.createElement("link");On(x,"link",t),n==="style"&&(x[Xe]=!0,x.onload=x.onerror=function(){Fn(x)}),Qe(x),s.head.appendChild(x)}}}function E1(t,n){ya.m(t,n);var a=Gs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+_i(s)+'"][href="'+_i(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Xs(t)}if(!Ai.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ai.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ul(f)))return}s=a.createElement("link"),On(s,"link",t),Qe(s),a.head.appendChild(s)}}}function T1(t,n,a){ya.S(t,n,a);var s=Gs;if(s&&t){var u=yn(s).hoistableStyles,f=Vs(t);n=n||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=s.querySelector(ll(f)))T.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ai.get(f))&&ld(t,a);var O=x=s.createElement("link");Qe(O),On(O,"link",t),O._p=new Promise(function(Y,et){O.onload=Y,O.onerror=et}),O.addEventListener("load",function(){T.loading|=1}),O.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Zu(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function b1(t,n){ya.X(t,n);var a=Gs;if(a&&t){var s=yn(a).hoistableScripts,u=Xs(t),f=s.get(u);f||(f=a.querySelector(ul(u)),f||(t=L({src:t,async:!0},n),(n=Ai.get(u))&&ud(t,n),f=a.createElement("script"),Qe(f),On(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function A1(t,n){ya.M(t,n);var a=Gs;if(a&&t){var s=yn(a).hoistableScripts,u=Xs(t),f=s.get(u);f||(f=a.querySelector(ul(u)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ai.get(u))&&ud(t,n),f=a.createElement("script"),Qe(f),On(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function kv(t,n,a,s){var u=(u=U.current)?ol(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Vs(a.href),n=yn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Vs(a.href);var f=yn(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(ll(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ai.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(t,f)),R1(u,t,f,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xs(a),n=yn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Vs(t){return'href="'+_i(t)+'"'}function ll(t){return'link[rel="stylesheet"]['+t+"]"}function qv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function R1(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Xe]=!0,n.onload=n.onerror=Fn.bind(null,n),On(n,"link",a),Qe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Xs(t){return'[src="'+_i(t)+'"]'}function ul(t){return"script[async]"+t}function Yv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(s)return n.instance=s,Qe(s),s;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Qe(s),On(s,"style",u),Zu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Vs(a.href);var f=t.querySelector(ll(u));if(f)return n.state.loading|=4,n.instance=f,Qe(f),f;s=qv(a),(u=Ai.get(u))&&ld(s,u),f=(t.ownerDocument||t).createElement("link"),Qe(f);var x=f;return x._p=new Promise(function(T,O){x.onload=T,x.onerror=O}),On(f,"link",s),n.state.loading|=4,Zu(f,a.precedence,t),n.instance=f;case"script":return f=Xs(a.src),(u=t.querySelector(ul(f)))?(n.instance=u,Qe(u),u):(s=a,(u=Ai.get(f))&&(s=L({},a),ud(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Qe(u),On(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Zu(s,a.precedence,t));return n.instance}function Zu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,x=0;x<s.length;x++){var T=s[x];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ld(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ju=null;function Wv(t,n,a){if(ju===null){var s=new Map,u=ju=new Map;u.set(a,s)}else u=ju,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ye]||f[Et]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var T=s.get(x);T?T.push(f):s.set(x,[f])}}return s}function cd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function C1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function jv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Kv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Qv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Kv(n),t.suspenseyImages.push(n)),t=U1.bind(t),n.decode().then(t,t))}function w1(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Vs(s.href),f=n.querySelector(ll(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=cl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Qe(f);return}f=n.ownerDocument||n,s=qv(s),(u=Ai.get(u))&&ld(s,u),f=f.createElement("link"),Qe(f);var x=f;x._p=new Promise(function(T,O){x.onload=T,x.onerror=O}),On(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=cl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ku=0;function D1(t,n){return t.stylesheets&&t.count===0&&Ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Ku===0&&(Ku=62500*Zy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Ku?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Jv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function cl(){this.count--,Jv(this)}function U1(){this.imgCount--,Jv(this)}var Qu=null;function Ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qu=new Map,n.forEach(N1,t),Qu=null,cl.call(t))}function N1(t,n){if(!(n.state.loading&4)){var a=Qu.get(t);if(a)var s=a.get(null);else{a=new Map,Qu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||s,f===s&&a.set(null,u),a.set(x,u),this.count++,s=cl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var ks={$$typeof:ht,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function L1(t,n,a,s,u,f,x,T,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bo(0),this.hiddenUpdates=bo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function $v(t,n,a,s,u,f,x,T,O,Y,et,ft){return t=new L1(t,n,a,x,O,Y,et,ft,T),n=1,f===!0&&(n|=24),f=ti(3,null,null,n),t.current=f,f.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},wf(f),t}function t_(t){return t?(t=gs,t):gs}function e_(t,n,a,s,u,f){u=t_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ya(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Wa(t,s,n),a!==null&&(ai(a,t,n),Go(a,t,n))}function n_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fd(t,n){n_(t,n),(t=t.alternate)&&n_(t,n)}function i_(t){if(t.tag===13||t.tag===31){var n=Cr(t,67108864);n!==null&&ai(n,t,67108864),fd(t,67108864)}}function a_(t){if(t.tag===13||t.tag===31){var n=hi();n=it(n);var a=Cr(t,n);a!==null&&ai(a,t,n),fd(t,n)}}var qs=!0;function O1(t,n,a,s){var u=At.T;At.T=null;var f=Bt.p;try{Bt.p=2,hd(t,n,a,s)}finally{Bt.p=f,At.T=u}}function P1(t,n,a,s){var u=At.T;At.T=null;var f=Bt.p;try{Bt.p=8,hd(t,n,a,s)}finally{Bt.p=f,At.T=u}}function hd(t,n,a,s){if(qs){var u=dd(s);if(u===null)Wh(t,n,s,$u,a),s_(t,s);else if(I1(u,t,n,a,s))s.stopPropagation();else if(s_(t,s),n&4&&-1<z1.indexOf(t)){for(;u!==null;){var f=$e(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Xi(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var O=1<<31-Bn(x);T.entanglements[1]|=O,x&=~O}ta(f),(Oe&6)===0&&(Bu=G()+500,il(0))}}break;case 31:case 13:T=Cr(f,2),T!==null&&ai(T,f,2),Gu(),fd(f,2)}if(f=dd(s),f===null&&Wh(t,n,s,$u,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Wh(t,n,s,null,a)}}function dd(t){return t=Qc(t),pd(t)}var $u=null;function pd(t){if($u=null,t=Zt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return $u=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ot:return 2;case vt:return 8;case Ot:case It:return 32;case oe:return 268435456;default:return 32}default:return 32}}var md=!1,rr=null,sr=null,or=null,fl=new Map,hl=new Map,lr=[],z1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function s_(t,n){switch(t){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":fl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(n.pointerId)}}function dl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&i_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function I1(t,n,a,s,u){switch(n){case"focusin":return rr=dl(rr,t,n,a,s,u),!0;case"dragenter":return sr=dl(sr,t,n,a,s,u),!0;case"mouseover":return or=dl(or,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return fl.set(f,dl(fl.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,hl.set(f,dl(hl.get(f)||null,t,n,a,s,u)),!0}return!1}function o_(t){var n=Zt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,yt(t.priority,function(){a_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,yt(t.priority,function(){a_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Kc=s,a.target.dispatchEvent(s),Kc=null}else return n=$e(a),n!==null&&i_(n),t.blockedOn=a,!1;n.shift()}return!0}function l_(t,n,a){tc(t)&&a.delete(n)}function B1(){md=!1,rr!==null&&tc(rr)&&(rr=null),sr!==null&&tc(sr)&&(sr=null),or!==null&&tc(or)&&(or=null),fl.forEach(l_),hl.forEach(l_)}function ec(t,n){t.blockedOn===n&&(t.blockedOn=null,md||(md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,B1)))}var nc=null;function u_(t){nc!==t&&(nc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nc===t&&(nc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(pd(s||a)===null)continue;break}var f=$e(a);f!==null&&(t.splice(n,3),n-=3,Kf(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Ys(t){function n(O){return ec(O,t)}rr!==null&&ec(rr,t),sr!==null&&ec(sr,t),or!==null&&ec(or,t),fl.forEach(n),hl.forEach(n);for(var a=0;a<lr.length;a++){var s=lr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)o_(a),a.blockedOn===null&&lr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],x=u[Ut]||null;if(typeof f=="function")x||u_(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Ut]||null)T=x.formAction;else if(pd(u)!==null)continue}else T=x.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),u_(a)}}}function c_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function gd(t){this._internalRoot=t}ic.prototype.render=gd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=hi();e_(a,s,t,n,null,null)},ic.prototype.unmount=gd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;e_(t.current,2,null,t,null,null),Gu(),n[Jt]=null}};function ic(t){this._internalRoot=t}ic.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<lr.length&&n!==0&&n<lr[a].priority;a++);lr.splice(a,0,t),a===0&&o_(t)}};var f_=e.version;if(f_!=="19.3.1")throw Error(r(527,f_,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var F1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{Ce=ac.inject(F1),Ke=ac}catch{}}return ml.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=tg,f=eg,x=ng;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=$v(t,1,!1,null,null,a,s,null,u,f,x,c_),t[Jt]=n.current,Yh(t),new gd(n)},ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=tg,x=eg,T=ng,O=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=$v(t,1,!0,n,a??null,s,u,O,f,x,T,c_),n.context=t_(null),a=n.current,s=hi(),s=it(s),u=Ya(s),u.callback=null,Wa(a,u,s),a=s,n.current.lanes=a,br(n,a),ta(n),t[Jt]=n.current,Yh(t),new ic(n)},ml.version="19.3.1",ml}var y_;function Q1(){if(y_)return xd.exports;y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=K1(),xd.exports}var J1=Q1();const Gn=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],M_={mingfei:0,zihang:4};class $1{constructor(){Xt(this,"ctx",null);Xt(this,"masterGain",null);Xt(this,"dryBus",null);Xt(this,"wetBus",null);Xt(this,"padGain",null);Xt(this,"chimeTimer",null);Xt(this,"enabled",!1);Xt(this,"rainBus",null);Xt(this,"steamBus",null);Xt(this,"impact",null);Xt(this,"lastHeat",0);Xt(this,"padFilter");Xt(this,"hush",!1);Xt(this,"scene","");Xt(this,"previous",0);Xt(this,"thunderAt",1/0);Xt(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;for(const[e,i]of this.ringing){const r=i.context.currentTime,l=i.gain;if(typeof l.cancelAndHoldAtTime=="function")l.cancelAndHoldAtTime(r);else{const c=l.value;l.cancelScheduledValues(r),l.setValueAtTime(c,r)}l.linearRampToValueAtTime(0,r+.06),e.stop(r+.07)}this.ringing.clear()}note(e){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const r=i.currentTime,l=(c,d,h,m)=>{const g=i.createGain();g.gain.setValueAtTime(1e-5,r),g.gain.exponentialRampToValueAtTime(d,r+(m?.26:.035)),g.gain.exponentialRampToValueAtTime(1e-5,r+h),(m?c.connect(m):c).connect(g).connect(this.masterGain),this.ringing.set(c,g),c.onended=()=>{this.ringing.delete(c),c.disconnect(),g.disconnect(),m==null||m.disconnect()},c.start(r),c.stop(r+h)};if(e==="bell")for(const[c,d,h]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const m=i.createOscillator();m.frequency.value=c,l(m,d,h)}else{const c=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let g=0;g<h.length;g++)h[g]=Math.random()*2-1;c.buffer=d;const m=i.createBiquadFilter();m.frequency.setValueAtTime(198,r),m.frequency.exponentialRampToValueAtTime(72,r+2),l(c,.85,3,m)}}ambience(e,i,r,l){var h,m;const c=this.scene!==e||i<this.previous;(c||!this.enabled||document.hidden)&&this.silenceEvents();const d=e==="mingfei"&&r&&this.enabled;if(d!==this.hush&&this.ctx){this.hush=d;const g=this.ctx.currentTime;(h=this.padGain)==null||h.gain.setTargetAtTime(d?.0478:.085,g,.15),(m=this.padFilter)==null||m.frequency.setTargetAtTime(d?255:580,g,.15)}!c&&this.enabled&&!document.hidden&&(e==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),e==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=e,this.previous=i}storm(e,i,r){var d,h,m;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),v=g.getChannelData(0);for(let _=0;_<v.length;_++)v[_]=2*Math.random()-1;const p=l.createBufferSource();p.buffer=g,p.loop=!0;for(const _ of[!0,!1]){const S=l.createBiquadFilter();S.type=_?"bandpass":"lowpass",S.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,p.connect(S).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}p.start()}const c=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,c,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*r:0,c,.06),e&&r>.35&&this.lastHeat<=.35){const g=l.createOscillator(),v=l.createGain();g.frequency.setValueAtTime(126,c),g.frequency.exponentialRampToValueAtTime(42,c+.46),v.gain.setValueAtTime(.001,c),v.gain.exponentialRampToValueAtTime(.48,c+.04),v.gain.exponentialRampToValueAtTime(.001,c+.7),g.connect(v).connect(this.masterGain),g.start(),g.stop(c+.72),this.impact=g,g.onended=()=>{this.impact===g&&(this.impact=null)}}e||(m=this.impact)==null||m.stop(),this.lastHeat=e?r:0}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,r){const l=Math.floor(e.sampleRate*i),c=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=c.getChannelData(d);for(let m=0;m<l;m++){const g=m/l;h[m]=(Math.random()*2-1)*Math.pow(1-g,r)}}return c}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",this.padFilter=e,e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,r)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=r===1?"triangle":"sine",l.frequency.value=i;const c=this.ctx.createGain();c.gain.value=r===0?.34:.22,l.connect(c),c.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,r=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+r,c=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),m=this.ctx.createBiquadFilter();c.type="triangle",c.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),m.type="lowpass",m.frequency.setValueAtTime(Math.min(3400,e*5.2),l),m.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const g=this.ctx.createGain();g.gain.value=.28,c.connect(m),d.connect(g),g.connect(m),m.connect(h),h.connect(this.dryBus),c.start(l),d.start(l),c.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush)return;const r=Gn[Math.floor(Math.random()*Gn.length)];this.pluckHarp(r*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((r,l)=>{const c=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();c.type=l===0?"sine":"triangle",c.frequency.setValueAtTime(r.freq,i),h.type="lowpass",h.frequency.setValueAtTime(r.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,r.freq*1.1),i+r.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(r.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+r.dur),c.connect(h),h.connect(d),d.connect(this.dryBus),c.start(i),c.stop(i+r.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const r=M_[e]??0;[Gn[r%Gn.length],Gn[(r+2)%Gn.length],Gn[(r+4)%Gn.length]*2].forEach((c,d)=>this.pluckHarp(c,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const r=M_[e]??0;[Gn[r%Gn.length],Gn[(r+3)%Gn.length],Gn[(r+4)%Gn.length]*2,Gn[(r+6)%Gn.length]*2].forEach((c,d)=>this.pluckHarp(c,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const Ci=new $1,Yr={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},Ed={id:"academy",mood:"academy",imageUrl:"/cassell-chronicle/assets/cinema/empty91.webp",depthUrl:"/cassell-chronicle/assets/cinema/academy-worldtree-depth.webp",focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Td={id:"courtyard",mood:"academy",imageUrl:"/cassell-chronicle/assets/cinema/norma-fx.webp",depthUrl:"/cassell-chronicle/assets/cinema/norma-courtyard-depth.webp",focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},bd=["mingfei","zihang"],Ws={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:"/cassell-chronicle/assets/cinema/dawn-fx.webp",depthUrl:"/cassell-chronicle/assets/cinema/mingfei-dawn-depth.webp",focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:"/cassell-chronicle/assets/cinema/zihang-thunder-v83.webp",depthUrl:"/cassell-chronicle/assets/cinema/zihang-rain-depth.webp",focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="175",tM=0,E_=1,eM=2,Ex=1,nM=2,Ra=3,yr=0,ri=1,Ca=2,xr=0,fo=1,T_=2,b_=3,A_=4,iM=5,es=100,aM=101,rM=102,sM=103,oM=104,lM=200,uM=201,cM=202,fM=203,rp=204,sp=205,hM=206,dM=207,pM=208,mM=209,gM=210,vM=211,_M=212,xM=213,SM=214,op=0,lp=1,up=2,mo=3,cp=4,fp=5,hp=6,dp=7,Tx=0,yM=1,MM=2,Sr=0,EM=1,TM=2,bM=3,AM=4,RM=5,CM=6,wM=7,bx=300,go=301,vo=302,pp=303,mp=304,Gc=306,gp=1e3,Gi=1001,vp=1002,gi=1003,DM=1004,rc=1005,$n=1006,Ad=1007,_r=1008,La=1009,Ax=1010,Rx=1011,Tl=1012,Wp=1013,as=1014,Da=1015,Ul=1016,Zp=1017,jp=1018,bl=1020,Cx=35902,wx=1021,Dx=1022,Vi=1023,Ux=1024,Nx=1025,Al=1026,Rl=1027,Lx=1028,Kp=1029,Ox=1030,Qp=1031,Jp=1033,Dc=33776,Uc=33777,Nc=33778,Lc=33779,_p=35840,xp=35841,Sp=35842,yp=35843,Mp=36196,Ep=37492,Tp=37496,bp=37808,Ap=37809,Rp=37810,Cp=37811,wp=37812,Dp=37813,Up=37814,Np=37815,Lp=37816,Op=37817,Pp=37818,zp=37819,Ip=37820,Bp=37821,Oc=36492,Fp=36494,Hp=36495,Px=36283,Gp=36284,Vp=36285,Xp=36286,UM=3200,NM=3201,LM=0,OM=1,wa="",Jn="srgb",_o="srgb-linear",Ic="linear",Ge="srgb",Zs=7680,R_=519,PM=512,zM=513,IM=514,zx=515,BM=516,FM=517,HM=518,GM=519,C_=35044,w_="300 es",Ua=2e3,Bc=2001;class So{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let D_=1234567;const Ml=Math.PI/180,Cl=180/Math.PI;function yo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function ve(o,e,i){return Math.max(e,Math.min(i,o))}function $p(o,e){return(o%e+e)%e}function VM(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function XM(o,e,i){return o!==e?(i-o)/(e-o):0}function El(o,e,i){return(1-i)*o+i*e}function kM(o,e,i,r){return El(o,e,1-Math.exp(-i*r))}function qM(o,e=1){return e-Math.abs($p(o,e*2)-e)}function YM(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function WM(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function ZM(o,e){return o+Math.floor(Math.random()*(e-o+1))}function jM(o,e){return o+Math.random()*(e-o)}function KM(o){return o*(.5-Math.random())}function QM(o){o!==void 0&&(D_=o);let e=D_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function JM(o){return o*Ml}function $M(o){return o*Cl}function tE(o){return(o&o-1)===0&&o!==0}function eE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function nE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function iE(o,e,i,r,l){const c=Math.cos,d=Math.sin,h=c(i/2),m=d(i/2),g=c((e+r)/2),v=d((e+r)/2),p=c((e-r)/2),_=d((e-r)/2),S=c((r-e)/2),E=d((r-e)/2);switch(l){case"XYX":o.set(h*v,m*p,m*_,h*g);break;case"YZY":o.set(m*_,h*v,m*p,h*g);break;case"ZXZ":o.set(m*p,m*_,h*v,h*g);break;case"XZX":o.set(h*v,m*E,m*S,h*g);break;case"YXY":o.set(m*S,h*v,m*E,h*g);break;case"ZYZ":o.set(m*E,m*S,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function lo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Kn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const sc={DEG2RAD:Ml,RAD2DEG:Cl,generateUUID:yo,clamp:ve,euclideanModulo:$p,mapLinear:VM,inverseLerp:XM,lerp:El,damp:kM,pingpong:qM,smoothstep:YM,smootherstep:WM,randInt:ZM,randFloat:jM,randFloatSpread:KM,seededRandom:QM,degToRad:JM,radToDeg:$M,isPowerOfTwo:tE,ceilPowerOfTwo:eE,floorPowerOfTwo:nE,setQuaternionFromProperEuler:iE,normalize:Kn,denormalize:lo};class Ae{constructor(e=0,i=0){Ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*l+e.x,this.y=c*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,r,l,c,d,h,m,g){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,h,m,g)}set(e,i,r,l,c,d,h,m,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=r,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],h=r[3],m=r[6],g=r[1],v=r[4],p=r[7],_=r[2],S=r[5],E=r[8],A=l[0],M=l[3],y=l[6],z=l[1],P=l[4],N=l[7],q=l[2],V=l[5],L=l[8];return c[0]=d*A+h*z+m*q,c[3]=d*M+h*P+m*V,c[6]=d*y+h*N+m*L,c[1]=g*A+v*z+p*q,c[4]=g*M+v*P+p*V,c[7]=g*y+v*N+p*L,c[2]=_*A+S*z+E*q,c[5]=_*M+S*P+E*V,c[8]=_*y+S*N+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8];return i*d*v-i*h*g-r*c*v+r*h*m+l*c*g-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=v*d-h*g,_=h*m-v*c,S=g*c-d*m,E=i*p+r*_+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=p*A,e[1]=(l*g-v*r)*A,e[2]=(h*r-l*d)*A,e[3]=_*A,e[4]=(v*i-l*m)*A,e[5]=(l*c-h*i)*A,e[6]=S*A,e[7]=(r*m-g*i)*A,e[8]=(d*i-r*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,d,h){const m=Math.cos(c),g=Math.sin(c);return this.set(r*m,r*g,-r*(m*d+g*h)+d+e,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Rd.makeScale(e,i)),this}rotate(e){return this.premultiply(Rd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Rd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rd=new fe;function Ix(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function wl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function aE(){const o=wl("canvas");return o.style.display="block",o}const U_={};function Pc(o){o in U_||(U_[o]=!0,console.warn(o))}function rE(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function sE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const N_=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L_=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lE(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Ge&&(l.r=Na(l.r),l.g=Na(l.g),l.b=Na(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ge&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===wa?Ic:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[_o]:{primaries:e,whitePoint:r,transfer:Ic,toXYZ:N_,fromXYZ:L_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:r,transfer:Ge,toXYZ:N_,fromXYZ:L_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),o}const Le=lE();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let js;class uE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{js===void 0&&(js=wl("canvas")),js.width=e.width,js.height=e.height;const l=js.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=js}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=wl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Na(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Na(i[r]/255)*255):i[r]=Na(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cE=0;class tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=yo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Cd(l[d].image)):c.push(Cd(l[d]))}else c=Cd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fE=0;class In extends So{constructor(e=In.DEFAULT_IMAGE,i=In.DEFAULT_MAPPING,r=Gi,l=Gi,c=$n,d=_r,h=Vi,m=La,g=In.DEFAULT_ANISOTROPY,v=wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=yo(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gp:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case vp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gp:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case vp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=bx;In.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,g=m[0],v=m[4],p=m[8],_=m[1],S=m[5],E=m[9],A=m[2],M=m[6],y=m[10];if(Math.abs(v-_)<.01&&Math.abs(p-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(p+A)<.1&&Math.abs(E+M)<.1&&Math.abs(g+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(g+1)/2,N=(S+1)/2,q=(y+1)/2,V=(v+_)/4,L=(p+A)/4,I=(E+M)/4;return P>N&&P>q?P<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(P),l=V/r,c=L/r):N>q?N<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),r=V/l,c=I/l):q<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),r=L/c,l=I/c),this.set(r,l,c,i),this}let z=Math.sqrt((M-E)*(M-E)+(p-A)*(p-A)+(_-v)*(_-v));return Math.abs(z)<.001&&(z=1),this.x=(M-E)/z,this.y=(p-A)/z,this.z=(_-v)/z,this.w=Math.acos((g+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this.w=ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this.w=ve(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hE extends So{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new In(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new tm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends hE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Bx extends In{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dE extends In{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,d,h){let m=r[l+0],g=r[l+1],v=r[l+2],p=r[l+3];const _=c[d+0],S=c[d+1],E=c[d+2],A=c[d+3];if(h===0){e[i+0]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=_,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(p!==A||m!==_||g!==S||v!==E){let M=1-h;const y=m*_+g*S+v*E+p*A,z=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const q=Math.sqrt(P),V=Math.atan2(q,y*z);M=Math.sin(M*V)/q,h=Math.sin(h*V)/q}const N=h*z;if(m=m*M+_*N,g=g*M+S*N,v=v*M+E*N,p=p*M+A*N,M===1-h){const q=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=q,g*=q,v*=q,p*=q}}e[i]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,c,d){const h=r[l],m=r[l+1],g=r[l+2],v=r[l+3],p=c[d],_=c[d+1],S=c[d+2],E=c[d+3];return e[i]=h*E+v*p+m*S-g*_,e[i+1]=m*E+v*_+g*p-h*S,e[i+2]=g*E+v*S+h*_-m*p,e[i+3]=v*E-h*p-m*_-g*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,m=Math.sin,g=h(r/2),v=h(l/2),p=h(c/2),_=m(r/2),S=m(l/2),E=m(c/2);switch(d){case"XYZ":this._x=_*v*p+g*S*E,this._y=g*S*p-_*v*E,this._z=g*v*E+_*S*p,this._w=g*v*p-_*S*E;break;case"YXZ":this._x=_*v*p+g*S*E,this._y=g*S*p-_*v*E,this._z=g*v*E-_*S*p,this._w=g*v*p+_*S*E;break;case"ZXY":this._x=_*v*p-g*S*E,this._y=g*S*p+_*v*E,this._z=g*v*E+_*S*p,this._w=g*v*p-_*S*E;break;case"ZYX":this._x=_*v*p-g*S*E,this._y=g*S*p+_*v*E,this._z=g*v*E-_*S*p,this._w=g*v*p+_*S*E;break;case"YZX":this._x=_*v*p+g*S*E,this._y=g*S*p+_*v*E,this._z=g*v*E-_*S*p,this._w=g*v*p-_*S*E;break;case"XZY":this._x=_*v*p-g*S*E,this._y=g*S*p-_*v*E,this._z=g*v*E+_*S*p,this._w=g*v*p+_*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],g=i[2],v=i[6],p=i[10],_=r+h+p;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(v-m)*S,this._y=(c-g)*S,this._z=(d-l)*S}else if(r>h&&r>p){const S=2*Math.sqrt(1+r-h-p);this._w=(v-m)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(c+g)/S}else if(h>p){const S=2*Math.sqrt(1+h-r-p);this._w=(c-g)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(m+v)/S}else{const S=2*Math.sqrt(1+p-r-h);this._w=(d-l)/S,this._x=(c+g)/S,this._y=(m+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,d=e._w,h=i._x,m=i._y,g=i._z,v=i._w;return this._x=r*v+d*h+l*g-c*m,this._y=l*v+d*m+c*h-r*g,this._z=c*v+d*g+r*m-l*h,this._w=d*v-r*h-l*m-c*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,h),p=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=d*p+this._w*_,this._x=r*p+this._x*_,this._y=l*p+this._y*_,this._z=c*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,r=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(O_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(O_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,d=e.y,h=e.z,m=e.w,g=2*(d*l-h*r),v=2*(h*i-c*l),p=2*(c*r-d*i);return this.x=i+m*g+d*p-h*v,this.y=r+m*v+h*g-c*p,this.z=l+m*p+c*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-r*m,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wd=new nt,O_=new Nl;class Ll{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,zi):zi.fromBufferAttribute(c,d),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),oc.copy(r.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gl),lc.subVectors(this.max,gl),Ks.subVectors(e.a,gl),Qs.subVectors(e.b,gl),Js.subVectors(e.c,gl),cr.subVectors(Qs,Ks),fr.subVectors(Js,Qs),Wr.subVectors(Ks,Js);let i=[0,-cr.z,cr.y,0,-fr.z,fr.y,0,-Wr.z,Wr.y,cr.z,0,-cr.x,fr.z,0,-fr.x,Wr.z,0,-Wr.x,-cr.y,cr.x,0,-fr.y,fr.x,0,-Wr.y,Wr.x,0];return!Dd(i,Ks,Qs,Js,lc)||(i=[1,0,0,0,1,0,0,0,1],!Dd(i,Ks,Qs,Js,lc))?!1:(uc.crossVectors(cr,fr),i=[uc.x,uc.y,uc.z],Dd(i,Ks,Qs,Js,lc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ma=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],zi=new nt,oc=new Ll,Ks=new nt,Qs=new nt,Js=new nt,cr=new nt,fr=new nt,Wr=new nt,gl=new nt,lc=new nt,uc=new nt,Zr=new nt;function Dd(o,e,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){Zr.fromArray(o,c);const h=l.x*Math.abs(Zr.x)+l.y*Math.abs(Zr.y)+l.z*Math.abs(Zr.z),m=e.dot(Zr),g=i.dot(Zr),v=r.dot(Zr);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>h)return!1}return!0}const pE=new Ll,vl=new nt,Ud=new nt;class em{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):pE.setFromPoints(e).getCenter(r);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vl.subVectors(e,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(vl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vl.copy(e.center).add(Ud)),this.expandByPoint(vl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ea=new nt,Nd=new nt,cc=new nt,hr=new nt,Ld=new nt,fc=new nt,Od=new nt;class mE{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ea)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ea.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ea.copy(this.origin).addScaledVector(this.direction,i),Ea.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Nd.copy(e).add(i).multiplyScalar(.5),cc.copy(i).sub(e).normalize(),hr.copy(this.origin).sub(Nd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(cc),h=hr.dot(this.direction),m=-hr.dot(cc),g=hr.lengthSq(),v=Math.abs(1-d*d);let p,_,S,E;if(v>0)if(p=d*m-h,_=d*h-m,E=c*v,p>=0)if(_>=-E)if(_<=E){const A=1/v;p*=A,_*=A,S=p*(p+d*_+2*h)+_*(d*p+_+2*m)+g}else _=c,p=Math.max(0,-(d*_+h)),S=-p*p+_*(_+2*m)+g;else _=-c,p=Math.max(0,-(d*_+h)),S=-p*p+_*(_+2*m)+g;else _<=-E?(p=Math.max(0,-(-d*c+h)),_=p>0?-c:Math.min(Math.max(-c,-m),c),S=-p*p+_*(_+2*m)+g):_<=E?(p=0,_=Math.min(Math.max(-c,-m),c),S=_*(_+2*m)+g):(p=Math.max(0,-(d*c+h)),_=p>0?c:Math.min(Math.max(-c,-m),c),S=-p*p+_*(_+2*m)+g);else _=d>0?-c:c,p=Math.max(0,-(d*_+h)),S=-p*p+_*(_+2*m)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Nd).addScaledVector(cc,_),S}intersectSphere(e,i){Ea.subVectors(e.center,this.origin);const r=Ea.dot(this.direction),l=Ea.dot(Ea)-r*r,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,d,h,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,_=this.origin;return g>=0?(r=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(r=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(c=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-_.z)*p,m=(e.max.z-_.z)*p):(h=(e.max.z-_.z)*p,m=(e.min.z-_.z)*p),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ea)!==null}intersectTriangle(e,i,r,l,c){Ld.subVectors(i,e),fc.subVectors(r,e),Od.crossVectors(Ld,fc);let d=this.direction.dot(Od),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;hr.subVectors(this.origin,e);const m=h*this.direction.dot(fc.crossVectors(hr,fc));if(m<0)return null;const g=h*this.direction.dot(Ld.cross(hr));if(g<0||m+g>d)return null;const v=-h*hr.dot(Od);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,l,c,d,h,m,g,v,p,_,S,E,A,M){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,h,m,g,v,p,_,S,E,A,M)}set(e,i,r,l,c,d,h,m,g,v,p,_,S,E,A,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=c,y[5]=d,y[9]=h,y[13]=m,y[2]=g,y[6]=v,y[10]=p,y[14]=_,y[3]=S,y[7]=E,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/$s.setFromMatrixColumn(e,0).length(),c=1/$s.setFromMatrixColumn(e,1).length(),d=1/$s.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),g=Math.sin(l),v=Math.cos(c),p=Math.sin(c);if(e.order==="XYZ"){const _=d*v,S=d*p,E=h*v,A=h*p;i[0]=m*v,i[4]=-m*p,i[8]=g,i[1]=S+E*g,i[5]=_-A*g,i[9]=-h*m,i[2]=A-_*g,i[6]=E+S*g,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,S=m*p,E=g*v,A=g*p;i[0]=_+A*h,i[4]=E*h-S,i[8]=d*g,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=S*h-E,i[6]=A+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,S=m*p,E=g*v,A=g*p;i[0]=_-A*h,i[4]=-d*p,i[8]=E+S*h,i[1]=S+E*h,i[5]=d*v,i[9]=A-_*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,S=d*p,E=h*v,A=h*p;i[0]=m*v,i[4]=E*g-S,i[8]=_*g+A,i[1]=m*p,i[5]=A*g+_,i[9]=S*g-E,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,S=d*g,E=h*m,A=h*g;i[0]=m*v,i[4]=A-_*p,i[8]=E*p+S,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=S*p+E,i[10]=_-A*p}else if(e.order==="XZY"){const _=d*m,S=d*g,E=h*m,A=h*g;i[0]=m*v,i[4]=-p,i[8]=g*v,i[1]=_*p+A,i[5]=d*v,i[9]=S*p-E,i[2]=E*p-S,i[6]=h*v,i[10]=A*p+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gE,e,vE)}lookAt(e,i,r){const l=this.elements;return pi.subVectors(e,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),dr.crossVectors(r,pi),dr.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),dr.crossVectors(r,pi)),dr.normalize(),hc.crossVectors(pi,dr),l[0]=dr.x,l[4]=hc.x,l[8]=pi.x,l[1]=dr.y,l[5]=hc.y,l[9]=pi.y,l[2]=dr.z,l[6]=hc.z,l[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],h=r[4],m=r[8],g=r[12],v=r[1],p=r[5],_=r[9],S=r[13],E=r[2],A=r[6],M=r[10],y=r[14],z=r[3],P=r[7],N=r[11],q=r[15],V=l[0],L=l[4],I=l[8],D=l[12],C=l[1],H=l[5],ut=l[9],st=l[13],gt=l[2],ht=l[6],W=l[10],at=l[14],Q=l[3],xt=l[7],St=l[11],Gt=l[15];return c[0]=d*V+h*C+m*gt+g*Q,c[4]=d*L+h*H+m*ht+g*xt,c[8]=d*I+h*ut+m*W+g*St,c[12]=d*D+h*st+m*at+g*Gt,c[1]=v*V+p*C+_*gt+S*Q,c[5]=v*L+p*H+_*ht+S*xt,c[9]=v*I+p*ut+_*W+S*St,c[13]=v*D+p*st+_*at+S*Gt,c[2]=E*V+A*C+M*gt+y*Q,c[6]=E*L+A*H+M*ht+y*xt,c[10]=E*I+A*ut+M*W+y*St,c[14]=E*D+A*st+M*at+y*Gt,c[3]=z*V+P*C+N*gt+q*Q,c[7]=z*L+P*H+N*ht+q*xt,c[11]=z*I+P*ut+N*W+q*St,c[15]=z*D+P*st+N*at+q*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],d=e[1],h=e[5],m=e[9],g=e[13],v=e[2],p=e[6],_=e[10],S=e[14],E=e[3],A=e[7],M=e[11],y=e[15];return E*(+c*m*p-l*g*p-c*h*_+r*g*_+l*h*S-r*m*S)+A*(+i*m*S-i*g*_+c*d*_-l*d*S+l*g*v-c*m*v)+M*(+i*g*p-i*h*S-c*d*p+r*d*S+c*h*v-r*g*v)+y*(-l*h*v-i*m*p+i*h*_+l*d*p-r*d*_+r*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=e[9],_=e[10],S=e[11],E=e[12],A=e[13],M=e[14],y=e[15],z=p*M*g-A*_*g+A*m*S-h*M*S-p*m*y+h*_*y,P=E*_*g-v*M*g-E*m*S+d*M*S+v*m*y-d*_*y,N=v*A*g-E*p*g+E*h*S-d*A*S-v*h*y+d*p*y,q=E*p*m-v*A*m-E*h*_+d*A*_+v*h*M-d*p*M,V=i*z+r*P+l*N+c*q;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/V;return e[0]=z*L,e[1]=(A*_*c-p*M*c-A*l*S+r*M*S+p*l*y-r*_*y)*L,e[2]=(h*M*c-A*m*c+A*l*g-r*M*g-h*l*y+r*m*y)*L,e[3]=(p*m*c-h*_*c-p*l*g+r*_*g+h*l*S-r*m*S)*L,e[4]=P*L,e[5]=(v*M*c-E*_*c+E*l*S-i*M*S-v*l*y+i*_*y)*L,e[6]=(E*m*c-d*M*c-E*l*g+i*M*g+d*l*y-i*m*y)*L,e[7]=(d*_*c-v*m*c+v*l*g-i*_*g-d*l*S+i*m*S)*L,e[8]=N*L,e[9]=(E*p*c-v*A*c-E*r*S+i*A*S+v*r*y-i*p*y)*L,e[10]=(d*A*c-E*h*c+E*r*g-i*A*g-d*r*y+i*h*y)*L,e[11]=(v*h*c-d*p*c-v*r*g+i*p*g+d*r*S-i*h*S)*L,e[12]=q*L,e[13]=(v*A*l-E*p*l+E*r*_-i*A*_-v*r*M+i*p*M)*L,e[14]=(E*h*l-d*A*l-E*r*m+i*A*m+d*r*M-i*h*M)*L,e[15]=(d*p*l-v*h*l+v*r*m-i*p*m-d*r*_+i*h*_)*L,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=e.x,h=e.y,m=e.z,g=c*d,v=c*h;return this.set(g*d+r,g*h-l*m,g*m+l*h,0,g*h+l*m,v*h+r,v*m-l*d,0,g*m-l*h,v*m+l*d,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,d){return this.set(1,r,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,g=c+c,v=d+d,p=h+h,_=c*g,S=c*v,E=c*p,A=d*v,M=d*p,y=h*p,z=m*g,P=m*v,N=m*p,q=r.x,V=r.y,L=r.z;return l[0]=(1-(A+y))*q,l[1]=(S+N)*q,l[2]=(E-P)*q,l[3]=0,l[4]=(S-N)*V,l[5]=(1-(_+y))*V,l[6]=(M+z)*V,l[7]=0,l[8]=(E+P)*L,l[9]=(M-z)*L,l[10]=(1-(_+A))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=$s.set(l[0],l[1],l[2]).length();const d=$s.set(l[4],l[5],l[6]).length(),h=$s.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ii.copy(this);const g=1/c,v=1/d,p=1/h;return Ii.elements[0]*=g,Ii.elements[1]*=g,Ii.elements[2]*=g,Ii.elements[4]*=v,Ii.elements[5]*=v,Ii.elements[6]*=v,Ii.elements[8]*=p,Ii.elements[9]*=p,Ii.elements[10]*=p,i.setFromRotationMatrix(Ii),r.x=c,r.y=d,r.z=h,this}makePerspective(e,i,r,l,c,d,h=Ua){const m=this.elements,g=2*c/(i-e),v=2*c/(r-l),p=(i+e)/(i-e),_=(r+l)/(r-l);let S,E;if(h===Ua)S=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===Bc)S=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=S,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,c,d,h=Ua){const m=this.elements,g=1/(i-e),v=1/(r-l),p=1/(d-c),_=(i+e)*g,S=(r+l)*v;let E,A;if(h===Ua)E=(d+c)*p,A=-2*p;else if(h===Bc)E=c*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-S,m[2]=0,m[6]=0,m[10]=A,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const $s=new nt,Ii=new on,gE=new nt(0,0,0),vE=new nt(1,1,1),dr=new nt,hc=new nt,pi=new nt,P_=new on,z_=new Nl;class Oa{constructor(e=0,i=0,r=0,l=Oa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],m=l[1],g=l[5],v=l[9],p=l[2],_=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,c),this._z=0);break;case"ZXY":this._x=Math.asin(ve(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(ve(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return P_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oa.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _E=0;const I_=new nt,to=new Nl,Ta=new on,dc=new nt,_l=new nt,xE=new nt,SE=new Nl,B_=new nt(1,0,0),F_=new nt(0,1,0),H_=new nt(0,0,1),G_={type:"added"},yE={type:"removed"},eo={type:"childadded",child:null},Pd={type:"childremoved",child:null};class vi extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vi.DEFAULT_UP.clone();const e=new nt,i=new Oa,r=new Nl,l=new nt(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new fe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=vi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(F_,e)}rotateZ(e){return this.rotateOnAxis(H_,e)}translateOnAxis(e,i){return I_.copy(e).applyQuaternion(this.quaternion),this.position.add(I_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(F_,e)}translateZ(e){return this.translateOnAxis(H_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?dc.copy(e):dc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(_l,dc,this.up):Ta.lookAt(dc,_l,this.up),this.quaternion.setFromRotationMatrix(Ta),l&&(Ta.extractRotation(l.matrixWorld),to.setFromRotationMatrix(Ta),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G_),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(yE),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G_),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,xE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,SE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];c(e.shapes,p)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),g=d(e.textures),v=d(e.images),p=d(e.shapes),_=d(e.skeletons),S=d(e.animations),E=d(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=l,r;function d(h){const m=[];for(const g in h){const v=h[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}vi.DEFAULT_UP=new nt(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new nt,ba=new nt,zd=new nt,Aa=new nt,no=new nt,io=new nt,V_=new nt,Id=new nt,Bd=new nt,Fd=new nt,Hd=new sn,Gd=new sn,Vd=new sn;class Hi{constructor(e=new nt,i=new nt,r=new nt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Bi.subVectors(e,i),l.cross(Bi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Bi.subVectors(l,i),ba.subVectors(r,i),zd.subVectors(e,i);const d=Bi.dot(Bi),h=Bi.dot(ba),m=Bi.dot(zd),g=ba.dot(ba),v=ba.dot(zd),p=d*g-h*h;if(p===0)return c.set(0,0,0),null;const _=1/p,S=(g*m-h*v)*_,E=(d*v-h*m)*_;return c.set(1-S-E,E,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(e,i,r,l,c,d,h,m){return this.getBarycoord(e,i,r,l,Aa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Aa.x),m.addScaledVector(d,Aa.y),m.addScaledVector(h,Aa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,d){return Hd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),Hd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,r),Vd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Hd,c.x),d.addScaledVector(Gd,c.y),d.addScaledVector(Vd,c.z),d}static isFrontFacing(e,i,r,l){return Bi.subVectors(r,i),ba.subVectors(e,i),Bi.cross(ba).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Bi.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Hi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Hi.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let d,h;no.subVectors(l,r),io.subVectors(c,r),Id.subVectors(e,r);const m=no.dot(Id),g=io.dot(Id);if(m<=0&&g<=0)return i.copy(r);Bd.subVectors(e,l);const v=no.dot(Bd),p=io.dot(Bd);if(v>=0&&p<=v)return i.copy(l);const _=m*p-v*g;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(r).addScaledVector(no,d);Fd.subVectors(e,c);const S=no.dot(Fd),E=io.dot(Fd);if(E>=0&&S<=E)return i.copy(c);const A=S*g-m*E;if(A<=0&&g>=0&&E<=0)return h=g/(g-E),i.copy(r).addScaledVector(io,h);const M=v*E-S*p;if(M<=0&&p-v>=0&&S-E>=0)return V_.subVectors(c,l),h=(p-v)/(p-v+(S-E)),i.copy(l).addScaledVector(V_,h);const y=1/(M+A+_);return d=A*y,h=_*y,i.copy(r).addScaledVector(no,d).addScaledVector(io,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Xd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ve{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=r,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Le.workingColorSpace){if(e=$p(e,1),i=ve(i,0,1),r=ve(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=Xd(d,c,e+1/3),this.g=Xd(d,c,e),this.b=Xd(d,c,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=Jn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Jn){const r=Hx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Le.fromWorkingColorSpace(Xn.copy(this),e),Math.round(ve(Xn.r*255,0,255))*65536+Math.round(ve(Xn.g*255,0,255))*256+Math.round(ve(Xn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Xn.copy(this),i);const r=Xn.r,l=Xn.g,c=Xn.b,d=Math.max(r,l,c),h=Math.min(r,l,c);let m,g;const v=(h+d)/2;if(h===d)m=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case r:m=(l-c)/p+(l<c?6:0);break;case l:m=(c-r)/p+2;break;case c:m=(r-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Jn){Le.fromWorkingColorSpace(Xn.copy(this),e);const i=Xn.r,r=Xn.g,l=Xn.b;return e!==Jn?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+i,pr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(pr),e.getHSL(pc);const r=El(pr.h,pc.h,i),l=El(pr.s,pc.s,i),c=El(pr.l,pc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Ve;Ve.NAMES=Hx;let ME=0;class Vc extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=fo,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=sp,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(r.blending=this.blending),this.side!==yr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==rp&&(r.blendSrc=this.blendSrc),this.blendDst!==sp&&(r.blendDst=this.blendDst),this.blendEquation!==es&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==R_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gx extends Vc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oa,this.combine=Tx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new nt,mc=new Ae;let EE=0;class ia{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=C_,this.updateRanges=[],this.gpuType=Da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)mc.fromBufferAttribute(this,i),mc.applyMatrix3(e),this.setXY(i,mc.x,mc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=lo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Kn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=lo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=lo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=lo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=lo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),l=Kn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),l=Kn(l,this.array),c=Kn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==C_&&(e.usage=this.usage),e}}class Vx extends ia{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Xx extends ia{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class is extends ia{constructor(e,i,r){super(new Float32Array(e),i,r)}}let TE=0;const Ri=new on,kd=new vi,ao=new nt,mi=new Ll,xl=new Ll,bn=new nt;class ss extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ix(e)?Xx:Vx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new fe().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,i,r){return Ri.makeTranslation(e,i,r),this.applyMatrix4(Ri),this}scale(e,i,r){return Ri.makeScale(e,i,r),this.applyMatrix4(Ri),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new is(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ll);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new em);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];xl.setFromBufferAttribute(h),this.morphTargetsRelative?(bn.addVectors(mi.min,xl.min),mi.expandByPoint(bn),bn.addVectors(mi.max,xl.max),mi.expandByPoint(bn)):(mi.expandByPoint(xl.min),mi.expandByPoint(xl.max))}mi.getCenter(r);let l=0;for(let c=0,d=e.count;c<d;c++)bn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)bn.fromBufferAttribute(h,g),m&&(ao.fromBufferAttribute(e,g),bn.add(ao)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ia(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let I=0;I<r.count;I++)h[I]=new nt,m[I]=new nt;const g=new nt,v=new nt,p=new nt,_=new Ae,S=new Ae,E=new Ae,A=new nt,M=new nt;function y(I,D,C){g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),_.fromBufferAttribute(c,I),S.fromBufferAttribute(c,D),E.fromBufferAttribute(c,C),v.sub(g),p.sub(g),S.sub(_),E.sub(_);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(H),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(H),h[I].add(A),h[D].add(A),h[C].add(A),m[I].add(M),m[D].add(M),m[C].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let I=0,D=z.length;I<D;++I){const C=z[I],H=C.start,ut=C.count;for(let st=H,gt=H+ut;st<gt;st+=3)y(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const P=new nt,N=new nt,q=new nt,V=new nt;function L(I){q.fromBufferAttribute(l,I),V.copy(q);const D=h[I];P.copy(D),P.sub(q.multiplyScalar(q.dot(D))).normalize(),N.crossVectors(V,D);const H=N.dot(m[I])<0?-1:1;d.setXYZW(I,P.x,P.y,P.z,H)}for(let I=0,D=z.length;I<D;++I){const C=z[I],H=C.start,ut=C.count;for(let st=H,gt=H+ut;st<gt;st+=3)L(e.getX(st+0)),L(e.getX(st+1)),L(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ia(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const l=new nt,c=new nt,d=new nt,h=new nt,m=new nt,g=new nt,v=new nt,p=new nt;if(e)for(let _=0,S=e.count;_<S;_+=3){const E=e.getX(_+0),A=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),v.subVectors(d,c),p.subVectors(l,c),v.cross(p),h.fromBufferAttribute(r,E),m.fromBufferAttribute(r,A),g.fromBufferAttribute(r,M),h.add(v),m.add(v),g.add(v),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(A,m.x,m.y,m.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,S=i.count;_<S;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,c),p.subVectors(l,c),v.cross(p),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(h,m){const g=h.array,v=h.itemSize,p=h.normalized,_=new g.constructor(m.length*v);let S=0,E=0;for(let A=0,M=m.length;A<M;A++){h.isInterleavedBufferAttribute?S=m[A]*h.data.stride+h.offset:S=m[A]*v;for(let y=0;y<v;y++)_[E++]=g[S++]}return new ia(_,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ss,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=e(m,r);i.setAttribute(h,g)}const c=this.morphAttributes;for(const h in c){const m=[],g=c[h];for(let v=0,p=g.length;v<p;v++){const _=g[v],S=e(_,r);m.push(S)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const g=r[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,_=g.length;p<_;p++){const S=g[p];v.push(S.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],p=c[g];for(let _=0,S=p.length;_<S;_++)v.push(p[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const X_=new on,jr=new mE,gc=new em,k_=new nt,vc=new nt,_c=new nt,xc=new nt,qd=new nt,Sc=new nt,q_=new nt,yc=new nt;class na extends vi{constructor(e=new ss,i=new Gx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Sc.set(0,0,0);for(let m=0,g=c.length;m<g;m++){const v=h[m],p=c[m];v!==0&&(qd.fromBufferAttribute(p,e),d?Sc.addScaledVector(qd,v):Sc.addScaledVector(qd.sub(i),v))}i.add(Sc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),gc.copy(r.boundingSphere),gc.applyMatrix4(c),jr.copy(e.ray).recast(e.near),!(gc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(gc,k_)===null||jr.origin.distanceToSquared(k_)>(e.far-e.near)**2))&&(X_.copy(c).invert(),jr.copy(e.ray).applyMatrix4(X_),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,jr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,p=c.attributes.normal,_=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=_.length;E<A;E++){const M=_[E],y=d[M.materialIndex],z=Math.max(M.start,S.start),P=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let N=z,q=P;N<q;N+=3){const V=h.getX(N),L=h.getX(N+1),I=h.getX(N+2);l=Mc(this,y,e,r,g,v,p,V,L,I),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(h.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const z=h.getX(M),P=h.getX(M+1),N=h.getX(M+2);l=Mc(this,d,e,r,g,v,p,z,P,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,A=_.length;E<A;E++){const M=_[E],y=d[M.materialIndex],z=Math.max(M.start,S.start),P=Math.min(m.count,Math.min(M.start+M.count,S.start+S.count));for(let N=z,q=P;N<q;N+=3){const V=N,L=N+1,I=N+2;l=Mc(this,y,e,r,g,v,p,V,L,I),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(m.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const z=M,P=M+1,N=M+2;l=Mc(this,d,e,r,g,v,p,z,P,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function bE(o,e,i,r,l,c,d,h){let m;if(e.side===ri?m=r.intersectTriangle(d,c,l,!0,h):m=r.intersectTriangle(l,c,d,e.side===yr,h),m===null)return null;yc.copy(h),yc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(yc);return g<i.near||g>i.far?null:{distance:g,point:yc.clone(),object:o}}function Mc(o,e,i,r,l,c,d,h,m,g){o.getVertexPosition(h,vc),o.getVertexPosition(m,_c),o.getVertexPosition(g,xc);const v=bE(o,e,i,r,vc,_c,xc,q_);if(v){const p=new nt;Hi.getBarycoord(q_,vc,_c,xc,p),l&&(v.uv=Hi.getInterpolatedAttribute(l,h,m,g,p,new Ae)),c&&(v.uv1=Hi.getInterpolatedAttribute(c,h,m,g,p,new Ae)),d&&(v.normal=Hi.getInterpolatedAttribute(d,h,m,g,p,new nt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:m,c:g,normal:new nt,materialIndex:0};Hi.getNormal(vc,_c,xc,_.normal),v.face=_,v.barycoord=p}return v}class Ol extends ss{constructor(e=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],g=[],v=[],p=[];let _=0,S=0;E("z","y","x",-1,-1,r,i,e,d,c,0),E("z","y","x",1,-1,r,i,-e,d,c,1),E("x","z","y",1,1,e,r,i,l,d,2),E("x","z","y",1,-1,e,r,-i,l,d,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new is(g,3)),this.setAttribute("normal",new is(v,3)),this.setAttribute("uv",new is(p,2));function E(A,M,y,z,P,N,q,V,L,I,D){const C=N/L,H=q/I,ut=N/2,st=q/2,gt=V/2,ht=L+1,W=I+1;let at=0,Q=0;const xt=new nt;for(let St=0;St<W;St++){const Gt=St*H-st;for(let ie=0;ie<ht;ie++){const Re=ie*C-ut;xt[A]=Re*z,xt[M]=Gt*P,xt[y]=gt,g.push(xt.x,xt.y,xt.z),xt[A]=0,xt[M]=0,xt[y]=V>0?1:-1,v.push(xt.x,xt.y,xt.z),p.push(ie/L),p.push(1-St/I),at+=1}}for(let St=0;St<I;St++)for(let Gt=0;Gt<L;Gt++){const ie=_+Gt+ht*St,Re=_+Gt+ht*(St+1),w=_+(Gt+1)+ht*(St+1),Z=_+(Gt+1)+ht*St;m.push(ie,Re,Z),m.push(Re,w,Z),Q+=6}h.addGroup(S,Q,D),S+=Q,_+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Qn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const l in r)e[l]=r[l]}return e}function AE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function kx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const RE={clone:xo,merge:Qn};var CE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pa extends Vc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CE,this.fragmentShader=wE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=AE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class qx extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ua}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new nt,Y_=new Ae,W_=new Ae;class Fi extends qx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Cl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,i){return this.getViewBounds(e,Y_,W_),i.subVectors(W_,Y_)}setViewOffset(e,i,r,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ml*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*r/g,l*=d.width/m,r*=d.height/g}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ro=-90,so=1;class DE extends vi{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Fi(ro,so,e,i);l.layers=this.layers,this.add(l);const c=new Fi(ro,so,e,i);c.layers=this.layers,this.add(c);const d=new Fi(ro,so,e,i);d.layers=this.layers,this.add(d);const h=new Fi(ro,so,e,i);h.layers=this.layers,this.add(h);const m=new Fi(ro,so,e,i);m.layers=this.layers,this.add(m);const g=new Fi(ro,so,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,h,m]=i;for(const g of i)this.remove(g);if(e===Ua)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,g,v]=this.children,p=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(p,_,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Yx extends In{constructor(e=[],i=go,r,l,c,d,h,m,g,v){super(e,i,r,l,c,d,h,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class UE extends rs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Yx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:$n}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ol(5,5,5),c=new Pa({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:xr});c.uniforms.tEquirect.value=i;const d=new na(l,c),h=i.minFilter;return i.minFilter===_r&&(i.minFilter=$n),new DE(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(c)}}class Ec extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NE={type:"move"};class Yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ec,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ec,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ec,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,r),y=this._getHandJoint(g,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],_=v.position.distanceTo(p.position),S=.02,E=.005;g.inputState.pinching&&_>S+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=S-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(NE)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Ec;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class LE extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oa,this.environmentIntensity=1,this.environmentRotation=new Oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Z_ extends In{constructor(e=null,i=1,r=1,l,c,d,h,m,g=gi,v=gi,p,_){super(null,d,h,m,g,v,l,c,p,_),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wd=new nt,OE=new nt,PE=new fe;class $r{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Wd.subVectors(r,i).cross(OE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Wd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||PE.getNormalMatrix(e),l=this.coplanarPoint(Wd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kr=new em,Tc=new nt;class Wx{constructor(e=new $r,i=new $r,r=new $r,l=new $r,c=new $r,d=new $r){this.planes=[e,i,r,l,c,d]}set(e,i,r,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ua){const r=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],m=l[3],g=l[4],v=l[5],p=l[6],_=l[7],S=l[8],E=l[9],A=l[10],M=l[11],y=l[12],z=l[13],P=l[14],N=l[15];if(r[0].setComponents(m-c,_-g,M-S,N-y).normalize(),r[1].setComponents(m+c,_+g,M+S,N+y).normalize(),r[2].setComponents(m+d,_+v,M+E,N+z).normalize(),r[3].setComponents(m-d,_-v,M-E,N-z).normalize(),r[4].setComponents(m-h,_-p,M-A,N-P).normalize(),i===Ua)r[5].setComponents(m+h,_+p,M+A,N+P).normalize();else if(i===Bc)r[5].setComponents(h,p,A,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){return Kr.center.set(0,0,0),Kr.radius=.7071067811865476,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Tc.x=l.normal.x>0?e.max.x:e.min.x,Tc.y=l.normal.y>0?e.max.y:e.min.y,Tc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zx extends In{constructor(e,i,r,l,c,d,h,m,g){super(e,i,r,l,c,d,h,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jx extends In{constructor(e,i,r=as,l,c,d,h=gi,m=gi,g,v=Al){if(v!==Al&&v!==Rl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,d,h,m,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class zE{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let d;i?d=i:d=e*r[c-1];let h=0,m=c-1,g;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),g=r[l]-d,g<0)h=l+1;else if(g>0)m=l-1;else{m=l;break}if(l=m,r[l]===d)return l/(c-1);const v=r[l],_=r[l+1]-v,S=(d-v)/_;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const d=this.getPoint(l),h=this.getPoint(c),m=i||(d.isVector2?new Ae:new nt);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new nt,l=[],c=[],d=[],h=new nt,m=new on;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new nt)}c[0]=new nt,d[0]=new nt;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),p=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,r.set(1,0,0)),p<=g&&(g=p,r.set(0,1,0)),_<=g&&r.set(0,0,1),h.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],h),d[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),d[S]=d[S-1].clone(),h.crossVectors(l[S-1],l[S]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(ve(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(m.makeRotationAxis(h,E))}d[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(ve(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(h.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(m.makeRotationAxis(l[E],S*E)),d[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function nm(){let o=0,e=0,i=0,r=0;function l(c,d,h,m){o=c,e=h,i=-3*c+3*d-2*h-m,r=2*c-2*d+h+m}return{initCatmullRom:function(c,d,h,m,g){l(d,h,g*(h-c),g*(m-d))},initNonuniformCatmullRom:function(c,d,h,m,g,v,p){let _=(d-c)/g-(h-c)/(g+v)+(h-d)/v,S=(h-d)/v-(m-d)/(v+p)+(m-h)/p;_*=v,S*=v,l(d,h,_,S)},calc:function(c){const d=c*c,h=d*c;return o+e*c+i*d+r*h}}}const bc=new nt,Zd=new nm,jd=new nm,Kd=new nm;class IE extends zE{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new nt){const r=i,l=this.points,c=l.length,d=(c-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let g,v;this.closed||h>0?g=l[(h-1)%c]:(bc.subVectors(l[0],l[1]).add(l[0]),g=bc);const p=l[h%c],_=l[(h+1)%c];if(this.closed||h+2<c?v=l[(h+2)%c]:(bc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=bc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(p),S),A=Math.pow(p.distanceToSquared(_),S),M=Math.pow(_.distanceToSquared(v),S);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Zd.initNonuniformCatmullRom(g.x,p.x,_.x,v.x,E,A,M),jd.initNonuniformCatmullRom(g.y,p.y,_.y,v.y,E,A,M),Kd.initNonuniformCatmullRom(g.z,p.z,_.z,v.z,E,A,M)}else this.curveType==="catmullrom"&&(Zd.initCatmullRom(g.x,p.x,_.x,v.x,this.tension),jd.initCatmullRom(g.y,p.y,_.y,v.y,this.tension),Kd.initCatmullRom(g.z,p.z,_.z,v.z,this.tension));return r.set(Zd.calc(m),jd.calc(m),Kd.calc(m)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new nt().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Pl extends ss{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(r),m=Math.floor(l),g=h+1,v=m+1,p=e/h,_=i/m,S=[],E=[],A=[],M=[];for(let y=0;y<v;y++){const z=y*_-d;for(let P=0;P<g;P++){const N=P*p-c;E.push(N,-z,0),A.push(0,0,1),M.push(P/h),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let z=0;z<h;z++){const P=z+g*y,N=z+g*(y+1),q=z+1+g*(y+1),V=z+1+g*y;S.push(P,N,V),S.push(N,q,V)}this.setIndex(S),this.setAttribute("position",new is(E,3)),this.setAttribute("normal",new is(A,3)),this.setAttribute("uv",new is(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.width,e.height,e.widthSegments,e.heightSegments)}}class BE extends Vc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=UM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FE extends Vc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const j_={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class HE{constructor(e,i,r){const l=this;let c=!1,d=0,h=0,m;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.itemStart=function(v){h++,c===!1&&l.onStart!==void 0&&l.onStart(v,d,h),c=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,p){return g.push(v,p),this},this.removeHandler=function(v){const p=g.indexOf(v);return p!==-1&&g.splice(p,2),this},this.getHandler=function(v){for(let p=0,_=g.length;p<_;p+=2){const S=g[p],E=g[p+1];if(S.global&&(S.lastIndex=0),S.test(v))return E}return null}}}const GE=new HE;class im{constructor(e){this.manager=e!==void 0?e:GE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,c){r.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}im.DEFAULT_MATERIAL_NAME="__DEFAULT";class VE extends im{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,d=j_.get(e);if(d!==void 0)return c.manager.itemStart(e),setTimeout(function(){i&&i(d),c.manager.itemEnd(e)},0),d;const h=wl("img");function m(){v(),j_.add(e,this),i&&i(this),c.manager.itemEnd(e)}function g(p){v(),l&&l(p),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),c.manager.itemStart(e),h.src=e,h}}class XE extends im{constructor(e){super(e)}load(e,i,r,l){const c=new In,d=new VE(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}class Kx extends qx{constructor(e=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,d=r+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,d=c+g*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class kE extends Fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class qE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=K_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=K_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function K_(){return performance.now()}function Q_(o,e,i,r){const l=YE(r);switch(i){case wx:return o*e;case Ux:return o*e;case Nx:return o*e*2;case Lx:return o*e/l.components*l.byteLength;case Kp:return o*e/l.components*l.byteLength;case Ox:return o*e*2/l.components*l.byteLength;case Qp:return o*e*2/l.components*l.byteLength;case Dx:return o*e*3/l.components*l.byteLength;case Vi:return o*e*4/l.components*l.byteLength;case Jp:return o*e*4/l.components*l.byteLength;case Dc:case Uc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:case yp:return Math.max(o,16)*Math.max(e,8)/4;case _p:case Sp:return Math.max(o,8)*Math.max(e,8)/2;case Mp:case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Px:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Vp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function YE(o){switch(o){case La:case Ax:return{byteLength:1,components:1};case Tl:case Rx:case Ul:return{byteLength:2,components:1};case Zp:case jp:return{byteLength:2,components:4};case as:case Wp:case Da:return{byteLength:4,components:1};case Cx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qx(){let o=null,e=!1,i=null,r=null;function l(c,d){i(c,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function WE(o){const e=new WeakMap;function i(h,m){const g=h.array,v=h.usage,p=g.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,g,v),h.onUploadCallback();let S;if(g instanceof Float32Array)S=o.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)S=o.SHORT;else if(g instanceof Uint32Array)S=o.UNSIGNED_INT;else if(g instanceof Int32Array)S=o.INT;else if(g instanceof Int8Array)S=o.BYTE;else if(g instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:S,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,m,g){const v=m.array,p=m.updateRanges;if(o.bindBuffer(g,h),p.length===0)o.bufferSubData(g,0,v);else{p.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<p.length;S++){const E=p[_],A=p[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++_,p[_]=A)}p.length=_+1;for(let S=0,E=p.length;S<E;S++){const A=p[S];o.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(o.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,m),g.version=h.version}}return{get:l,remove:c,update:d}}var ZE=`#ifdef USE_ALPHAHASH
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
}`,he={alphahash_fragment:ZE,alphahash_pars_fragment:jE,alphamap_fragment:KE,alphamap_pars_fragment:QE,alphatest_fragment:JE,alphatest_pars_fragment:$E,aomap_fragment:tT,aomap_pars_fragment:eT,batching_pars_vertex:nT,batching_vertex:iT,begin_vertex:aT,beginnormal_vertex:rT,bsdfs:sT,iridescence_fragment:oT,bumpmap_pars_fragment:lT,clipping_planes_fragment:uT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:fT,clipping_planes_vertex:hT,color_fragment:dT,color_pars_fragment:pT,color_pars_vertex:mT,color_vertex:gT,common:vT,cube_uv_reflection_fragment:_T,defaultnormal_vertex:xT,displacementmap_pars_vertex:ST,displacementmap_vertex:yT,emissivemap_fragment:MT,emissivemap_pars_fragment:ET,colorspace_fragment:TT,colorspace_pars_fragment:bT,envmap_fragment:AT,envmap_common_pars_fragment:RT,envmap_pars_fragment:CT,envmap_pars_vertex:wT,envmap_physical_pars_fragment:HT,envmap_vertex:DT,fog_vertex:UT,fog_pars_vertex:NT,fog_fragment:LT,fog_pars_fragment:OT,gradientmap_pars_fragment:PT,lightmap_pars_fragment:zT,lights_lambert_fragment:IT,lights_lambert_pars_fragment:BT,lights_pars_begin:FT,lights_toon_fragment:GT,lights_toon_pars_fragment:VT,lights_phong_fragment:XT,lights_phong_pars_fragment:kT,lights_physical_fragment:qT,lights_physical_pars_fragment:YT,lights_fragment_begin:WT,lights_fragment_maps:ZT,lights_fragment_end:jT,logdepthbuf_fragment:KT,logdepthbuf_pars_fragment:QT,logdepthbuf_pars_vertex:JT,logdepthbuf_vertex:$T,map_fragment:tb,map_pars_fragment:eb,map_particle_fragment:nb,map_particle_pars_fragment:ib,metalnessmap_fragment:ab,metalnessmap_pars_fragment:rb,morphinstance_vertex:sb,morphcolor_vertex:ob,morphnormal_vertex:lb,morphtarget_pars_vertex:ub,morphtarget_vertex:cb,normal_fragment_begin:fb,normal_fragment_maps:hb,normal_pars_fragment:db,normal_pars_vertex:pb,normal_vertex:mb,normalmap_pars_fragment:gb,clearcoat_normal_fragment_begin:vb,clearcoat_normal_fragment_maps:_b,clearcoat_pars_fragment:xb,iridescence_pars_fragment:Sb,opaque_fragment:yb,packing:Mb,premultiplied_alpha_fragment:Eb,project_vertex:Tb,dithering_fragment:bb,dithering_pars_fragment:Ab,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Cb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Db,shadowmap_vertex:Ub,shadowmask_pars_fragment:Nb,skinbase_vertex:Lb,skinning_pars_vertex:Ob,skinning_vertex:Pb,skinnormal_vertex:zb,specularmap_fragment:Ib,specularmap_pars_fragment:Bb,tonemapping_fragment:Fb,tonemapping_pars_fragment:Hb,transmission_fragment:Gb,transmission_pars_fragment:Vb,uv_pars_fragment:Xb,uv_pars_vertex:kb,uv_vertex:qb,worldpos_vertex:Yb,background_vert:Wb,background_frag:Zb,backgroundCube_vert:jb,backgroundCube_frag:Kb,cube_vert:Qb,cube_frag:Jb,depth_vert:$b,depth_frag:tA,distanceRGBA_vert:eA,distanceRGBA_frag:nA,equirect_vert:iA,equirect_frag:aA,linedashed_vert:rA,linedashed_frag:sA,meshbasic_vert:oA,meshbasic_frag:lA,meshlambert_vert:uA,meshlambert_frag:cA,meshmatcap_vert:fA,meshmatcap_frag:hA,meshnormal_vert:dA,meshnormal_frag:pA,meshphong_vert:mA,meshphong_frag:gA,meshphysical_vert:vA,meshphysical_frag:_A,meshtoon_vert:xA,meshtoon_frag:SA,points_vert:yA,points_frag:MA,shadow_vert:EA,shadow_frag:TA,sprite_vert:bA,sprite_frag:AA},Nt={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ea={basic:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ve(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Qn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Qn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ve(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Qn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Qn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Qn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Qn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Qn([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Qn([Nt.lights,Nt.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ea.physical={uniforms:Qn([ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Ac={r:0,b:0,g:0},Qr=new Oa,RA=new on;function CA(o,e,i,r,l,c,d){const h=new Ve(0);let m=c===!0?0:1,g,v,p=null,_=0,S=null;function E(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:e).get(N)),N}function A(P){let N=!1;const q=E(P);q===null?y(h,m):q&&q.isColor&&(y(q,1),N=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,d):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(P,N){const q=E(N);q&&(q.isCubeTexture||q.mapping===Gc)?(v===void 0&&(v=new na(new Ol(1,1,1),new Pa({name:"BackgroundCubeMaterial",uniforms:xo(ea.backgroundCube.uniforms),vertexShader:ea.backgroundCube.vertexShader,fragmentShader:ea.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(V,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Qr.copy(N.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),v.material.uniforms.envMap.value=q,v.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(RA.makeRotationFromEuler(Qr)),v.material.toneMapped=Le.getTransfer(q.colorSpace)!==Ge,(p!==q||_!==q.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=q,_=q.version,S=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):q&&q.isTexture&&(g===void 0&&(g=new na(new Pl(2,2),new Pa({name:"BackgroundMaterial",uniforms:xo(ea.background.uniforms),vertexShader:ea.background.vertexShader,fragmentShader:ea.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=q,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=Le.getTransfer(q.colorSpace)!==Ge,q.matrixAutoUpdate===!0&&q.updateMatrix(),g.material.uniforms.uvTransform.value.copy(q.matrix),(p!==q||_!==q.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,p=q,_=q.version,S=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function y(P,N){P.getRGB(Ac,kx(o)),r.buffers.color.setClear(Ac.r,Ac.g,Ac.b,N,d)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,N=1){h.set(P),m=N,y(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(P){m=P,y(h,m)},render:A,addToRenderList:M,dispose:z}}function wA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=_(null);let c=l,d=!1;function h(C,H,ut,st,gt){let ht=!1;const W=p(st,ut,H);c!==W&&(c=W,g(c.object)),ht=S(C,st,ut,gt),ht&&E(C,st,ut,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,N(C,H,ut,st),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function m(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,H,ut){const st=ut.wireframe===!0;let gt=r[C.id];gt===void 0&&(gt={},r[C.id]=gt);let ht=gt[H.id];ht===void 0&&(ht={},gt[H.id]=ht);let W=ht[st];return W===void 0&&(W=_(m()),ht[st]=W),W}function _(C){const H=[],ut=[],st=[];for(let gt=0;gt<i;gt++)H[gt]=0,ut[gt]=0,st[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ut,attributeDivisors:st,object:C,attributes:{},index:null}}function S(C,H,ut,st){const gt=c.attributes,ht=H.attributes;let W=0;const at=ut.getAttributes();for(const Q in at)if(at[Q].location>=0){const St=gt[Q];let Gt=ht[Q];if(Gt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Gt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Gt=C.instanceColor)),St===void 0||St.attribute!==Gt||Gt&&St.data!==Gt.data)return!0;W++}return c.attributesNum!==W||c.index!==st}function E(C,H,ut,st){const gt={},ht=H.attributes;let W=0;const at=ut.getAttributes();for(const Q in at)if(at[Q].location>=0){let St=ht[Q];St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Gt={};Gt.attribute=St,St&&St.data&&(Gt.data=St.data),gt[Q]=Gt,W++}c.attributes=gt,c.attributesNum=W,c.index=st}function A(){const C=c.newAttributes;for(let H=0,ut=C.length;H<ut;H++)C[H]=0}function M(C){y(C,0)}function y(C,H){const ut=c.newAttributes,st=c.enabledAttributes,gt=c.attributeDivisors;ut[C]=1,st[C]===0&&(o.enableVertexAttribArray(C),st[C]=1),gt[C]!==H&&(o.vertexAttribDivisor(C,H),gt[C]=H)}function z(){const C=c.newAttributes,H=c.enabledAttributes;for(let ut=0,st=H.length;ut<st;ut++)H[ut]!==C[ut]&&(o.disableVertexAttribArray(ut),H[ut]=0)}function P(C,H,ut,st,gt,ht,W){W===!0?o.vertexAttribIPointer(C,H,ut,gt,ht):o.vertexAttribPointer(C,H,ut,st,gt,ht)}function N(C,H,ut,st){A();const gt=st.attributes,ht=ut.getAttributes(),W=H.defaultAttributeValues;for(const at in ht){const Q=ht[at];if(Q.location>=0){let xt=gt[at];if(xt===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const St=xt.normalized,Gt=xt.itemSize,ie=e.get(xt);if(ie===void 0)continue;const Re=ie.buffer,w=ie.type,Z=ie.bytesPerElement,pt=w===o.INT||w===o.UNSIGNED_INT||xt.gpuType===Wp;if(xt.isInterleavedBufferAttribute){const lt=xt.data,Tt=lt.stride,kt=xt.offset;if(lt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Q.locationSize;Dt++)y(Q.location+Dt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<Q.locationSize;Dt++)M(Q.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let Dt=0;Dt<Q.locationSize;Dt++)P(Q.location+Dt,Gt/Q.locationSize,w,St,Tt*Z,(kt+Gt/Q.locationSize*Dt)*Z,pt)}else{if(xt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)y(Q.location+lt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let lt=0;lt<Q.locationSize;lt++)P(Q.location+lt,Gt/Q.locationSize,w,St,Gt*Z,Gt/Q.locationSize*lt*Z,pt)}}else if(W!==void 0){const St=W[at];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}z()}function q(){I();for(const C in r){const H=r[C];for(const ut in H){const st=H[ut];for(const gt in st)v(st[gt].object),delete st[gt];delete H[ut]}delete r[C]}}function V(C){if(r[C.id]===void 0)return;const H=r[C.id];for(const ut in H){const st=H[ut];for(const gt in st)v(st[gt].object),delete st[gt];delete H[ut]}delete r[C.id]}function L(C){for(const H in r){const ut=r[H];if(ut[C.id]===void 0)continue;const st=ut[C.id];for(const gt in st)v(st[gt].object),delete st[gt];delete ut[C.id]}}function I(){D(),d=!0,c!==l&&(c=l,g(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:D,dispose:q,releaseStatesOfGeometry:V,releaseStatesOfProgram:L,initAttributes:A,enableAttribute:M,disableUnusedAttributes:z}}function DA(o,e,i){let r;function l(g){r=g}function c(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function d(g,v,p){p!==0&&(o.drawArraysInstanced(r,g,v,p),i.update(v,r,p))}function h(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,p);let S=0;for(let E=0;E<p;E++)S+=v[E];i.update(S,r,1)}function m(g,v,p,_){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<g.length;E++)d(g[E],v[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(r,g,0,v,0,_,0,p);let E=0;for(let A=0;A<p;A++)E+=v[A]*_[A];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function UA(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(L){return!(L!==Vi&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const I=L===Ul&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==La&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Da&&!I)}function m(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,V=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:N,vertexTextures:q,maxSamples:V}}function NA(o){const e=this;let i=null,r=0,l=!1,c=!1;const d=new $r,h=new fe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const S=p.length!==0||_||r!==0||l;return l=_,r=p.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(p,_){i=v(p,_,0)},this.setState=function(p,_,S){const E=p.clippingPlanes,A=p.clipIntersection,M=p.clipShadows,y=o.get(p);if(!l||E===null||E.length===0||c&&!M)c?v(null):g();else{const z=c?0:r,P=z*4;let N=y.clippingState||null;m.value=N,N=v(E,_,P,S);for(let q=0;q!==P;++q)N[q]=i[q];y.clippingState=N,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=z}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,_,S,E){const A=p!==null?p.length:0;let M=null;if(A!==0){if(M=m.value,E!==!0||M===null){const y=S+A*4,z=_.matrixWorldInverse;h.getNormalMatrix(z),(M===null||M.length<y)&&(M=new Float32Array(y));for(let P=0,N=S;P!==A;++P,N+=4)d.copy(p[P]).applyMatrix4(z,h),d.normal.toArray(M,N),M[N+3]=d.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function LA(o){let e=new WeakMap;function i(d,h){return h===pp?d.mapping=go:h===mp&&(d.mapping=vo),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===pp||h===mp)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new UE(m.height);return g.fromEquirectangularTexture(o,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const uo=4,J_=[.125,.215,.35,.446,.526,.582],ns=20,Qd=new Kx,$_=new Ve;let Jd=null,$d=0,tp=0,ep=!1;const ts=(1+Math.sqrt(5))/2,oo=1/ts,tx=[new nt(-ts,oo,0),new nt(ts,oo,0),new nt(-oo,0,ts),new nt(oo,0,ts),new nt(0,ts,-oo),new nt(0,ts,oo),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],OA=new nt;class ex{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:d=256,position:h=OA}=c;Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ax(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ix(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jd,$d,tp),this._renderer.xr.enabled=ep,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===go||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Ul,format:Vi,colorSpace:_o,depthBuffer:!1},l=nx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nx(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PA(c)),this._blurMaterial=zA(c,e,i)}return l}_compileMaterial(e){const i=new na(this._lodPlanes[0],e);this._renderer.compile(i,Qd)}_sceneToCubeUV(e,i,r,l,c){const m=new Fi(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,S=p.toneMapping;p.getClearColor($_),p.toneMapping=Sr,p.autoClear=!1;const E=new Gx({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),A=new na(new Ol,E);let M=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,M=!0):(E.color.copy($_),M=!0);for(let z=0;z<6;z++){const P=z%3;P===0?(m.up.set(0,g[z],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[z],c.y,c.z)):P===1?(m.up.set(0,0,g[z]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[z],c.z)):(m.up.set(0,g[z],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[z]));const N=this._cubeSize;Rc(l,P*N,z>2?N:0,N,N),p.setRenderTarget(l),M&&p.render(A,m),p.render(e,m)}A.geometry.dispose(),A.material.dispose(),p.toneMapping=S,p.autoClear=_,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===go||e.mapping===vo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ax()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ix());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new na(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;Rc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,Qd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=tx[(l-c-1)%tx.length];this._blur(e,c-1,c,d,h)}i.autoClear=r}_blur(e,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",c),this._halfBlur(d,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,d,h){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new na(this._lodPlanes[l],g),_=g.uniforms,S=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*ns-1),A=c/E,M=isFinite(c)?1+Math.floor(v*A):ns;M>ns&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ns}`);const y=[];let z=0;for(let L=0;L<ns;++L){const I=L/A,D=Math.exp(-I*I/2);y.push(D),L===0?z+=D:L<M&&(z+=2*D)}for(let L=0;L<y.length;L++)y[L]=y[L]/z;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=y,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:P}=this;_.dTheta.value=E,_.mipInt.value=P-r;const N=this._sizeLods[l],q=3*N*(l>P-uo?l-P+uo:0),V=4*(this._cubeSize-N);Rc(i,q,V,3*N,2*N),m.setRenderTarget(i),m.render(p,Qd)}}function PA(o){const e=[],i=[],r=[];let l=o;const c=o-uo+1+J_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>o-uo?m=J_[d-o+uo-1]:d===0&&(m=0),r.push(m);const g=1/(h-2),v=-g,p=1+g,_=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,E=6,A=3,M=2,y=1,z=new Float32Array(A*E*S),P=new Float32Array(M*E*S),N=new Float32Array(y*E*S);for(let V=0;V<S;V++){const L=V%3*2/3-1,I=V>2?0:-1,D=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];z.set(D,A*E*V),P.set(_,M*E*V);const C=[V,V,V,V,V,V];N.set(C,y*E*V)}const q=new ss;q.setAttribute("position",new ia(z,A)),q.setAttribute("uv",new ia(P,M)),q.setAttribute("faceIndex",new ia(N,y)),e.push(q),l>uo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function nx(o,e,i){const r=new rs(o,e,i);return r.texture.mapping=Gc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function zA(o,e,i){const r=new Float32Array(ns),l=new nt(0,1,0);return new Pa({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:am(),fragmentShader:`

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
		`,blending:xr,depthTest:!1,depthWrite:!1})}function ix(){return new Pa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:am(),fragmentShader:`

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
		`,blending:xr,depthTest:!1,depthWrite:!1})}function ax(){return new Pa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:am(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xr,depthTest:!1,depthWrite:!1})}function am(){return`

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
	`}function IA(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const m=h.mapping,g=m===pp||m===mp,v=m===go||m===vo;if(g||v){let p=e.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new ex(o)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return g&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new ex(o)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function l(h){let m=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&m++;return m===g}function c(h){const m=h.target;m.removeEventListener("dispose",c);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function BA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Pc("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function FA(o,e,i,r){const l={},c=new WeakMap;function d(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const S=c.get(_);S&&(e.remove(S),c.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(p,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(p){const _=p.attributes;for(const S in _)e.update(_[S],o.ARRAY_BUFFER)}function g(p){const _=[],S=p.index,E=p.attributes.position;let A=0;if(S!==null){const z=S.array;A=S.version;for(let P=0,N=z.length;P<N;P+=3){const q=z[P+0],V=z[P+1],L=z[P+2];_.push(q,V,V,L,L,q)}}else if(E!==void 0){const z=E.array;A=E.version;for(let P=0,N=z.length/3-1;P<N;P+=3){const q=P+0,V=P+1,L=P+2;_.push(q,V,V,L,L,q)}}else return;const M=new(Ix(_)?Xx:Vx)(_,1);M.version=A;const y=c.get(p);y&&e.remove(y),c.set(p,M)}function v(p){const _=c.get(p);if(_){const S=p.index;S!==null&&_.version<S.version&&g(p)}else g(p);return c.get(p)}return{get:h,update:m,getWireframeAttribute:v}}function HA(o,e,i){let r;function l(_){r=_}let c,d;function h(_){c=_.type,d=_.bytesPerElement}function m(_,S){o.drawElements(r,S,c,_*d),i.update(S,r,1)}function g(_,S,E){E!==0&&(o.drawElementsInstanced(r,S,c,_*d,E),i.update(S,r,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,_,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,r,1)}function p(_,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<_.length;y++)g(_[y]/d,S[y],A[y]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,_,0,A,0,E);let y=0;for(let z=0;z<E;z++)y+=S[z]*A[z];i.update(y,r,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function GA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function VA(o,e,i){const r=new WeakMap,l=new sn;function c(d,h,m){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let _=r.get(h);if(_===void 0||_.count!==p){let C=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var S=C;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let N=0;E===!0&&(N=1),A===!0&&(N=2),M===!0&&(N=3);let q=h.attributes.position.count*N,V=1;q>e.maxTextureSize&&(V=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const L=new Float32Array(q*V*4*p),I=new Bx(L,q,V,p);I.type=Da,I.needsUpdate=!0;const D=N*4;for(let H=0;H<p;H++){const ut=y[H],st=z[H],gt=P[H],ht=q*V*4*H;for(let W=0;W<ut.count;W++){const at=W*D;E===!0&&(l.fromBufferAttribute(ut,W),L[ht+at+0]=l.x,L[ht+at+1]=l.y,L[ht+at+2]=l.z,L[ht+at+3]=0),A===!0&&(l.fromBufferAttribute(st,W),L[ht+at+4]=l.x,L[ht+at+5]=l.y,L[ht+at+6]=l.z,L[ht+at+7]=0),M===!0&&(l.fromBufferAttribute(gt,W),L[ht+at+8]=l.x,L[ht+at+9]=l.y,L[ht+at+10]=l.z,L[ht+at+11]=gt.itemSize===4?l.w:1)}}_={count:p,texture:I,size:new Ae(q,V)},r.set(h,_),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const A=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function XA(o,e,i,r){let l=new WeakMap;function c(m){const g=r.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==g&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return p}function d(){l=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:d}}const Jx=new In,rx=new jx(1,1),$x=new Bx,tS=new dE,eS=new Yx,sx=[],ox=[],lx=new Float32Array(16),ux=new Float32Array(9),cx=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=sx[l];if(c===void 0&&(c=new Float32Array(l),sx[l]=c),e!==0){r.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Xc(o,e){let i=ox[e];i===void 0&&(i=new Int32Array(e),ox[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function kA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function YA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function WA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function ZA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;cx.set(r),o.uniformMatrix2fv(this.addr,!1,cx),_n(i,r)}}function jA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;ux.set(r),o.uniformMatrix3fv(this.addr,!1,ux),_n(i,r)}}function KA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;lx.set(r),o.uniformMatrix4fv(this.addr,!1,lx),_n(i,r)}}function QA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function t2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function e2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function n2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function a2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function r2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(rx.compareFunction=zx,c=rx):c=Jx,i.setTexture2D(e||c,l)}function s2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||tS,l)}function o2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||eS,l)}function l2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||$x,l)}function u2(o){switch(o){case 5126:return kA;case 35664:return qA;case 35665:return YA;case 35666:return WA;case 35674:return ZA;case 35675:return jA;case 35676:return KA;case 5124:case 35670:return QA;case 35667:case 35671:return JA;case 35668:case 35672:return $A;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return l2}}function c2(o,e){o.uniform1fv(this.addr,e)}function f2(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function h2(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function d2(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function p2(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function m2(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function g2(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function v2(o,e){o.uniform1iv(this.addr,e)}function _2(o,e){o.uniform2iv(this.addr,e)}function x2(o,e){o.uniform3iv(this.addr,e)}function S2(o,e){o.uniform4iv(this.addr,e)}function y2(o,e){o.uniform1uiv(this.addr,e)}function M2(o,e){o.uniform2uiv(this.addr,e)}function E2(o,e){o.uniform3uiv(this.addr,e)}function T2(o,e){o.uniform4uiv(this.addr,e)}function b2(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);vn(r,c)||(o.uniform1iv(this.addr,c),_n(r,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Jx,c[d])}function A2(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);vn(r,c)||(o.uniform1iv(this.addr,c),_n(r,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||tS,c[d])}function R2(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);vn(r,c)||(o.uniform1iv(this.addr,c),_n(r,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||eS,c[d])}function C2(o,e,i){const r=this.cache,l=e.length,c=Xc(i,l);vn(r,c)||(o.uniform1iv(this.addr,c),_n(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||$x,c[d])}function w2(o){switch(o){case 5126:return c2;case 35664:return f2;case 35665:return h2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return S2;case 5125:return y2;case 36294:return M2;case 36295:return E2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}class D2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=u2(i.type)}}class U2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=w2(i.type)}}class N2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],r)}}}const np=/(\w+)(\])?(\[|\.)?/g;function fx(o,e){o.seq.push(e),o.map[e.id]=e}function L2(o,e,i){const r=o.name,l=r.length;for(np.lastIndex=0;;){const c=np.exec(r),d=np.lastIndex;let h=c[1];const m=c[2]==="]",g=c[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){fx(i,g===void 0?new D2(h,o,e):new U2(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new N2(h),fx(i,p)),i=p}}}class zc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);L2(c,d,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function hx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const O2=37297;let P2=0;function z2(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const dx=new fe;function I2(o){Le._getMatrix(dx,Le.workingColorSpace,o);const e=`mat3( ${dx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Ic:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function px(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+z2(o.getShaderSource(e),d)}else return l}function B2(o,e){const i=I2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function F2(o,e){let i;switch(e){case EM:i="Linear";break;case TM:i="Reinhard";break;case bM:i="Cineon";break;case AM:i="ACESFilmic";break;case CM:i="AgX";break;case wM:i="Neutral";break;case RM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new nt;function H2(){Le.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),e=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function V2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function X2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function yl(o){return o!==""}function mx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(k2,Y2)}const q2=new Map;function Y2(o,e){let i=he[e];if(i===void 0){const r=q2.get(e);if(r!==void 0)i=he[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return kp(i)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vx(o){return o.replace(W2,Z2)}function Z2(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function _x(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function j2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ex?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===nM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function K2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case vo:e="ENVMAP_TYPE_CUBE";break;case Gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case vo:e="ENVMAP_MODE_REFRACTION";break}return e}function J2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tx:e="ENVMAP_BLENDING_MULTIPLY";break;case yM:e="ENVMAP_BLENDING_MIX";break;case MM:e="ENVMAP_BLENDING_ADD";break}return e}function $2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function t3(o,e,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=j2(i),g=K2(i),v=Q2(i),p=J2(i),_=$2(i),S=G2(i),E=V2(c),A=l.createProgram();let M,y,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),y.length>0&&(y+=`
`)):(M=[_x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),y=[_x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Sr?"#define TONE_MAPPING":"",i.toneMapping!==Sr?he.tonemapping_pars_fragment:"",i.toneMapping!==Sr?F2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,B2("linearToOutputTexel",i.outputColorSpace),H2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),d=kp(d),d=mx(d,i),d=gx(d,i),h=kp(h),h=mx(h,i),h=gx(h,i),d=vx(d),h=vx(h),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===w_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===w_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=z+M+d,N=z+y+h,q=hx(l,l.VERTEX_SHADER,P),V=hx(l,l.FRAGMENT_SHADER,N);l.attachShader(A,q),l.attachShader(A,V),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function L(H){if(o.debug.checkShaderErrors){const ut=l.getProgramInfoLog(A).trim(),st=l.getShaderInfoLog(q).trim(),gt=l.getShaderInfoLog(V).trim();let ht=!0,W=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,q,V);else{const at=px(l,q,"vertex"),Q=px(l,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ut+`
`+at+`
`+Q)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(st===""||gt==="")&&(W=!1);W&&(H.diagnostics={runnable:ht,programLog:ut,vertexShader:{log:st,prefix:M},fragmentShader:{log:gt,prefix:y}})}l.deleteShader(q),l.deleteShader(V),I=new zc(l,A),D=X2(l,A)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,O2)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=P2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=q,this.fragmentShader=V,this}let e3=0;class n3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new i3(e),i.set(e,r)),r}}class i3{constructor(e){this.id=e3++,this.code=e,this.usedTimes=0}}function a3(o,e,i,r,l,c,d){const h=new Fx,m=new n3,g=new Set,v=[],p=l.logarithmicDepthBuffer,_=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return g.add(D),D===0?"uv":`uv${D}`}function M(D,C,H,ut,st){const gt=ut.fog,ht=st.geometry,W=D.isMeshStandardMaterial?ut.environment:null,at=(D.isMeshStandardMaterial?i:e).get(D.envMap||W),Q=at&&at.mapping===Gc?at.image.height:null,xt=E[D.type];D.precision!==null&&(S=l.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const St=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Gt=St!==void 0?St.length:0;let ie=0;ht.morphAttributes.position!==void 0&&(ie=1),ht.morphAttributes.normal!==void 0&&(ie=2),ht.morphAttributes.color!==void 0&&(ie=3);let Re,w,Z,pt;if(xt){const Ce=ea[xt];Re=Ce.vertexShader,w=Ce.fragmentShader}else Re=D.vertexShader,w=D.fragmentShader,m.update(D),Z=m.getVertexShaderID(D),pt=m.getFragmentShaderID(D);const lt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),kt=st.isInstancedMesh===!0,Dt=st.isBatchedMesh===!0,At=!!D.map,Bt=!!D.matcap,re=!!at,F=!!D.aoMap,pn=!!D.lightMap,se=!!D.bumpMap,Qt=!!D.normalMap,Ct=!!D.displacementMap,Me=!!D.emissiveMap,Yt=!!D.metalnessMap,U=!!D.roughnessMap,b=D.anisotropy>0,tt=D.clearcoat>0,mt=D.dispersion>0,_t=D.iridescence>0,dt=D.sheen>0,Wt=D.transmission>0,Lt=b&&!!D.anisotropyMap,Pt=tt&&!!D.clearcoatMap,_e=tt&&!!D.clearcoatNormalMap,Mt=tt&&!!D.clearcoatRoughnessMap,Vt=_t&&!!D.iridescenceMap,$t=_t&&!!D.iridescenceThicknessMap,ee=dt&&!!D.sheenColorMap,Ht=dt&&!!D.sheenRoughnessMap,ge=!!D.specularMap,le=!!D.specularColorMap,Fe=!!D.specularIntensityMap,G=Wt&&!!D.transmissionMap,zt=Wt&&!!D.thicknessMap,ot=!!D.gradientMap,vt=!!D.alphaMap,Ot=D.alphaTest>0,It=!!D.alphaHash,oe=!!D.extensions;let Je=Sr;D.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Je=o.toneMapping);const xn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Re,fragmentShader:w,defines:D.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:Dt,batchingColor:Dt&&st._colorsTexture!==null,instancing:kt,instancingColor:kt&&st.instanceColor!==null,instancingMorph:kt&&st.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_o,alphaToCoverage:!!D.alphaToCoverage,map:At,matcap:Bt,envMap:re,envMapMode:re&&at.mapping,envMapCubeUVHeight:Q,aoMap:F,lightMap:pn,bumpMap:se,normalMap:Qt,displacementMap:_&&Ct,emissiveMap:Me,normalMapObjectSpace:Qt&&D.normalMapType===OM,normalMapTangentSpace:Qt&&D.normalMapType===LM,metalnessMap:Yt,roughnessMap:U,anisotropy:b,anisotropyMap:Lt,clearcoat:tt,clearcoatMap:Pt,clearcoatNormalMap:_e,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:_t,iridescenceMap:Vt,iridescenceThicknessMap:$t,sheen:dt,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:ge,specularColorMap:le,specularIntensityMap:Fe,transmission:Wt,transmissionMap:G,thicknessMap:zt,gradientMap:ot,opaque:D.transparent===!1&&D.blending===fo&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:It,combine:D.combine,mapUv:At&&A(D.map.channel),aoMapUv:F&&A(D.aoMap.channel),lightMapUv:pn&&A(D.lightMap.channel),bumpMapUv:se&&A(D.bumpMap.channel),normalMapUv:Qt&&A(D.normalMap.channel),displacementMapUv:Ct&&A(D.displacementMap.channel),emissiveMapUv:Me&&A(D.emissiveMap.channel),metalnessMapUv:Yt&&A(D.metalnessMap.channel),roughnessMapUv:U&&A(D.roughnessMap.channel),anisotropyMapUv:Lt&&A(D.anisotropyMap.channel),clearcoatMapUv:Pt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:_e&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&A(D.sheenRoughnessMap.channel),specularMapUv:ge&&A(D.specularMap.channel),specularColorMapUv:le&&A(D.specularColorMap.channel),specularIntensityMapUv:Fe&&A(D.specularIntensityMap.channel),transmissionMapUv:G&&A(D.transmissionMap.channel),thicknessMapUv:zt&&A(D.thicknessMap.channel),alphaMapUv:vt&&A(D.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Qt||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ht.attributes.uv&&(At||vt),fog:!!gt,useFog:D.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:At&&D.map.isVideoTexture===!0&&Le.getTransfer(D.map.colorSpace)===Ge,decodeVideoTextureEmissive:Me&&D.emissiveMap.isVideoTexture===!0&&Le.getTransfer(D.emissiveMap.colorSpace)===Ge,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ca,flipSided:D.side===ri,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Dt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xn.vertexUv1s=g.has(1),xn.vertexUv2s=g.has(2),xn.vertexUv3s=g.has(3),g.clear(),xn}function y(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(z(C,D),P(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function z(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function P(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function N(D){const C=E[D.type];let H;if(C){const ut=ea[C];H=RE.clone(ut.uniforms)}else H=D.uniforms;return H}function q(D,C){let H;for(let ut=0,st=v.length;ut<st;ut++){const gt=v[ut];if(gt.cacheKey===C){H=gt,++H.usedTimes;break}}return H===void 0&&(H=new t3(o,C,D,c),v.push(H)),H}function V(D){if(--D.usedTimes===0){const C=v.indexOf(D);v[C]=v[v.length-1],v.pop(),D.destroy()}}function L(D){m.remove(D)}function I(){m.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:N,acquireProgram:q,releaseProgram:V,releaseShaderCache:L,programs:v,dispose:I}}function r3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function s3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sx(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function d(p,_,S,E,A,M){let y=o[e];return y===void 0?(y={id:p.id,object:p,geometry:_,material:S,groupOrder:E,renderOrder:p.renderOrder,z:A,group:M},o[e]=y):(y.id=p.id,y.object=p,y.geometry=_,y.material=S,y.groupOrder=E,y.renderOrder=p.renderOrder,y.z=A,y.group=M),e++,y}function h(p,_,S,E,A,M){const y=d(p,_,S,E,A,M);S.transmission>0?r.push(y):S.transparent===!0?l.push(y):i.push(y)}function m(p,_,S,E,A,M){const y=d(p,_,S,E,A,M);S.transmission>0?r.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function g(p,_){i.length>1&&i.sort(p||s3),r.length>1&&r.sort(_||xx),l.length>1&&l.sort(_||xx)}function v(){for(let p=e,_=o.length;p<_;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:m,finish:v,sort:g}}function o3(){let o=new WeakMap;function e(r,l){const c=o.get(r);let d;return c===void 0?(d=new Sx,o.set(r,[d])):l>=c.length?(d=new Sx,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function l3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new Ve};break;case"SpotLight":i={position:new nt,direction:new nt,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":i={color:new Ve,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function u3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let c3=0;function f3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function h3(o){const e=new l3,i=u3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new nt);const l=new nt,c=new on,d=new on;function h(g){let v=0,p=0,_=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let S=0,E=0,A=0,M=0,y=0,z=0,P=0,N=0,q=0,V=0,L=0;g.sort(f3);for(let D=0,C=g.length;D<C;D++){const H=g[D],ut=H.color,st=H.intensity,gt=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=ut.r*st,p+=ut.g*st,_+=ut.b*st;else if(H.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(H.sh.coefficients[W],st);L++}else if(H.isDirectionalLight){const W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const at=H.shadow,Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,r.directionalShadow[S]=Q,r.directionalShadowMap[S]=ht,r.directionalShadowMatrix[S]=H.shadow.matrix,z++}r.directional[S]=W,S++}else if(H.isSpotLight){const W=e.get(H);W.position.setFromMatrixPosition(H.matrixWorld),W.color.copy(ut).multiplyScalar(st),W.distance=gt,W.coneCos=Math.cos(H.angle),W.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),W.decay=H.decay,r.spot[A]=W;const at=H.shadow;if(H.map&&(r.spotLightMap[q]=H.map,q++,at.updateMatrices(H),H.castShadow&&V++),r.spotLightMatrix[A]=at.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ht,N++}A++}else if(H.isRectAreaLight){const W=e.get(H);W.color.copy(ut).multiplyScalar(st),W.halfWidth.set(H.width*.5,0,0),W.halfHeight.set(0,H.height*.5,0),r.rectArea[M]=W,M++}else if(H.isPointLight){const W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),W.distance=H.distance,W.decay=H.decay,H.castShadow){const at=H.shadow,Q=i.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,r.pointShadow[E]=Q,r.pointShadowMap[E]=ht,r.pointShadowMatrix[E]=H.shadow.matrix,P++}r.point[E]=W,E++}else if(H.isHemisphereLight){const W=e.get(H);W.skyColor.copy(H.color).multiplyScalar(st),W.groundColor.copy(H.groundColor).multiplyScalar(st),r.hemi[y]=W,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Nt.LTC_FLOAT_1,r.rectAreaLTC2=Nt.LTC_FLOAT_2):(r.rectAreaLTC1=Nt.LTC_HALF_1,r.rectAreaLTC2=Nt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=_;const I=r.hash;(I.directionalLength!==S||I.pointLength!==E||I.spotLength!==A||I.rectAreaLength!==M||I.hemiLength!==y||I.numDirectionalShadows!==z||I.numPointShadows!==P||I.numSpotShadows!==N||I.numSpotMaps!==q||I.numLightProbes!==L)&&(r.directional.length=S,r.spot.length=A,r.rectArea.length=M,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=z,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=N+q-V,r.spotLightMap.length=q,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=L,I.directionalLength=S,I.pointLength=E,I.spotLength=A,I.rectAreaLength=M,I.hemiLength=y,I.numDirectionalShadows=z,I.numPointShadows=P,I.numSpotShadows=N,I.numSpotMaps=q,I.numLightProbes=L,r.version=c3++)}function m(g,v){let p=0,_=0,S=0,E=0,A=0;const M=v.matrixWorldInverse;for(let y=0,z=g.length;y<z;y++){const P=g[y];if(P.isDirectionalLight){const N=r.directional[p];N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),p++}else if(P.isSpotLight){const N=r.spot[S];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),S++}else if(P.isRectAreaLight){const N=r.rectArea[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),d.identity(),c.copy(P.matrixWorld),c.premultiply(M),d.extractRotation(c),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),E++}else if(P.isPointLight){const N=r.point[_];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(M),_++}else if(P.isHemisphereLight){const N=r.hemi[A];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(M),A++}}}return{setup:h,setupView:m,state:r}}function yx(o){const e=new h3(o),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function d(v){r.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:d}}function d3(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new yx(o),e.set(l,[h])):c>=d.length?(h=new yx(o),d.push(h)):h=d[c],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const p3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m3=`uniform sampler2D shadow_pass;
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
}`;function g3(o,e,i){let r=new Wx;const l=new Ae,c=new Ae,d=new sn,h=new BE({depthPacking:NM}),m=new FE,g={},v=i.maxTextureSize,p={[yr]:ri,[ri]:yr,[Ca]:Ca},_=new Pa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:p3,fragmentShader:m3}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new ss;E.setAttribute("position",new ia(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new na(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ex;let y=this.type;this.render=function(V,L,I){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||V.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(xr),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const st=y!==Ra&&this.type===Ra,gt=y===Ra&&this.type!==Ra;for(let ht=0,W=V.length;ht<W;ht++){const at=V[ht],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const xt=Q.getFrameExtents();if(l.multiply(xt),c.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/xt.x),l.x=c.x*xt.x,Q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/xt.y),l.y=c.y*xt.y,Q.mapSize.y=c.y)),Q.map===null||st===!0||gt===!0){const Gt=this.type!==Ra?{minFilter:gi,magFilter:gi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new rs(l.x,l.y,Gt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Gt=0;Gt<St;Gt++){const ie=Q.getViewport(Gt);d.set(c.x*ie.x,c.y*ie.y,c.x*ie.z,c.y*ie.w),ut.viewport(d),Q.updateMatrices(at,Gt),r=Q.getFrustum(),N(L,I,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===Ra&&z(Q,I),Q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(D,C,H)};function z(V,L){const I=e.update(A);_.defines.VSM_SAMPLES!==V.blurSamples&&(_.defines.VSM_SAMPLES=V.blurSamples,S.defines.VSM_SAMPLES=V.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new rs(l.x,l.y)),_.uniforms.shadow_pass.value=V.map.texture,_.uniforms.resolution.value=V.mapSize,_.uniforms.radius.value=V.radius,o.setRenderTarget(V.mapPass),o.clear(),o.renderBufferDirect(L,null,I,_,A,null),S.uniforms.shadow_pass.value=V.mapPass.texture,S.uniforms.resolution.value=V.mapSize,S.uniforms.radius.value=V.radius,o.setRenderTarget(V.map),o.clear(),o.renderBufferDirect(L,null,I,S,A,null)}function P(V,L,I,D){let C=null;const H=I.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(H!==void 0)C=H;else if(C=I.isPointLight===!0?m:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const ut=C.uuid,st=L.uuid;let gt=g[ut];gt===void 0&&(gt={},g[ut]=gt);let ht=gt[st];ht===void 0&&(ht=C.clone(),gt[st]=ht,L.addEventListener("dispose",q)),C=ht}if(C.visible=L.visible,C.wireframe=L.wireframe,D===Ra?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:p[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ut=o.properties.get(C);ut.light=I}return C}function N(V,L,I,D,C){if(V.visible===!1)return;if(V.layers.test(L.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&C===Ra)&&(!V.frustumCulled||r.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,V.matrixWorld);const st=e.update(V),gt=V.material;if(Array.isArray(gt)){const ht=st.groups;for(let W=0,at=ht.length;W<at;W++){const Q=ht[W],xt=gt[Q.materialIndex];if(xt&&xt.visible){const St=P(V,xt,D,C);V.onBeforeShadow(o,V,L,I,st,St,Q),o.renderBufferDirect(I,null,st,St,V,Q),V.onAfterShadow(o,V,L,I,st,St,Q)}}}else if(gt.visible){const ht=P(V,gt,D,C);V.onBeforeShadow(o,V,L,I,st,ht,null),o.renderBufferDirect(I,null,st,ht,V,null),V.onAfterShadow(o,V,L,I,st,ht,null)}}const ut=V.children;for(let st=0,gt=ut.length;st<gt;st++)N(ut[st],L,I,D,C)}function q(V){V.target.removeEventListener("dispose",q);for(const I in g){const D=g[I],C=V.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const v3={[op]:lp,[up]:hp,[cp]:dp,[mo]:fp,[lp]:op,[hp]:up,[dp]:cp,[fp]:mo};function _3(o,e){function i(){let G=!1;const zt=new sn;let ot=null;const vt=new sn(0,0,0,0);return{setMask:function(Ot){ot!==Ot&&!G&&(o.colorMask(Ot,Ot,Ot,Ot),ot=Ot)},setLocked:function(Ot){G=Ot},setClear:function(Ot,It,oe,Je,xn){xn===!0&&(Ot*=Je,It*=Je,oe*=Je),zt.set(Ot,It,oe,Je),vt.equals(zt)===!1&&(o.clearColor(Ot,It,oe,Je),vt.copy(zt))},reset:function(){G=!1,ot=null,vt.set(-1,0,0,0)}}}function r(){let G=!1,zt=!1,ot=null,vt=null,Ot=null;return{setReversed:function(It){if(zt!==It){const oe=e.get("EXT_clip_control");It?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),zt=It;const Je=Ot;Ot=null,this.setClear(Je)}},getReversed:function(){return zt},setTest:function(It){It?lt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(It){ot!==It&&!G&&(o.depthMask(It),ot=It)},setFunc:function(It){if(zt&&(It=v3[It]),vt!==It){switch(It){case op:o.depthFunc(o.NEVER);break;case lp:o.depthFunc(o.ALWAYS);break;case up:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case cp:o.depthFunc(o.EQUAL);break;case fp:o.depthFunc(o.GEQUAL);break;case hp:o.depthFunc(o.GREATER);break;case dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){G=It},setClear:function(It){Ot!==It&&(zt&&(It=1-It),o.clearDepth(It),Ot=It)},reset:function(){G=!1,ot=null,vt=null,Ot=null,zt=!1}}}function l(){let G=!1,zt=null,ot=null,vt=null,Ot=null,It=null,oe=null,Je=null,xn=null;return{setTest:function(Ce){G||(Ce?lt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ce){zt!==Ce&&!G&&(o.stencilMask(Ce),zt=Ce)},setFunc:function(Ce,Ke,Sn){(ot!==Ce||vt!==Ke||Ot!==Sn)&&(o.stencilFunc(Ce,Ke,Sn),ot=Ce,vt=Ke,Ot=Sn)},setOp:function(Ce,Ke,Sn){(It!==Ce||oe!==Ke||Je!==Sn)&&(o.stencilOp(Ce,Ke,Sn),It=Ce,oe=Ke,Je=Sn)},setLocked:function(Ce){G=Ce},setClear:function(Ce){xn!==Ce&&(o.clearStencil(Ce),xn=Ce)},reset:function(){G=!1,zt=null,ot=null,vt=null,Ot=null,It=null,oe=null,Je=null,xn=null}}}const c=new i,d=new r,h=new l,m=new WeakMap,g=new WeakMap;let v={},p={},_=new WeakMap,S=[],E=null,A=!1,M=null,y=null,z=null,P=null,N=null,q=null,V=null,L=new Ve(0,0,0),I=0,D=!1,C=null,H=null,ut=null,st=null,gt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,at=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=at>=2);let xt=null,St={};const Gt=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),Re=new sn().fromArray(Gt),w=new sn().fromArray(ie);function Z(G,zt,ot,vt){const Ot=new Uint8Array(4),It=o.createTexture();o.bindTexture(G,It),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ot;oe++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(zt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return It}const pt={};pt[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),lt(o.DEPTH_TEST),d.setFunc(mo),se(!1),Qt(E_),lt(o.CULL_FACE),F(xr);function lt(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function Tt(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function kt(G,zt){return p[G]!==zt?(o.bindFramebuffer(G,zt),p[G]=zt,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=zt),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(G,zt){let ot=S,vt=!1;if(G){ot=_.get(zt),ot===void 0&&(ot=[],_.set(zt,ot));const Ot=G.textures;if(ot.length!==Ot.length||ot[0]!==o.COLOR_ATTACHMENT0){for(let It=0,oe=Ot.length;It<oe;It++)ot[It]=o.COLOR_ATTACHMENT0+It;ot.length=Ot.length,vt=!0}}else ot[0]!==o.BACK&&(ot[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ot)}function At(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const Bt={[es]:o.FUNC_ADD,[aM]:o.FUNC_SUBTRACT,[rM]:o.FUNC_REVERSE_SUBTRACT};Bt[sM]=o.MIN,Bt[oM]=o.MAX;const re={[lM]:o.ZERO,[uM]:o.ONE,[cM]:o.SRC_COLOR,[rp]:o.SRC_ALPHA,[gM]:o.SRC_ALPHA_SATURATE,[pM]:o.DST_COLOR,[hM]:o.DST_ALPHA,[fM]:o.ONE_MINUS_SRC_COLOR,[sp]:o.ONE_MINUS_SRC_ALPHA,[mM]:o.ONE_MINUS_DST_COLOR,[dM]:o.ONE_MINUS_DST_ALPHA,[vM]:o.CONSTANT_COLOR,[_M]:o.ONE_MINUS_CONSTANT_COLOR,[xM]:o.CONSTANT_ALPHA,[SM]:o.ONE_MINUS_CONSTANT_ALPHA};function F(G,zt,ot,vt,Ot,It,oe,Je,xn,Ce){if(G===xr){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(lt(o.BLEND),A=!0),G!==iM){if(G!==M||Ce!==D){if((y!==es||N!==es)&&(o.blendEquation(o.FUNC_ADD),y=es,N=es),Ce)switch(G){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.ONE,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}z=null,P=null,q=null,V=null,L.set(0,0,0),I=0,M=G,D=Ce}return}Ot=Ot||zt,It=It||ot,oe=oe||vt,(zt!==y||Ot!==N)&&(o.blendEquationSeparate(Bt[zt],Bt[Ot]),y=zt,N=Ot),(ot!==z||vt!==P||It!==q||oe!==V)&&(o.blendFuncSeparate(re[ot],re[vt],re[It],re[oe]),z=ot,P=vt,q=It,V=oe),(Je.equals(L)===!1||xn!==I)&&(o.blendColor(Je.r,Je.g,Je.b,xn),L.copy(Je),I=xn),M=G,D=!1}function pn(G,zt){G.side===Ca?Tt(o.CULL_FACE):lt(o.CULL_FACE);let ot=G.side===ri;zt&&(ot=!ot),se(ot),G.blending===fo&&G.transparent===!1?F(xr):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),c.setMask(G.colorWrite);const vt=G.stencilWrite;h.setTest(vt),vt&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Me(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function Qt(G){G!==tM?(lt(o.CULL_FACE),G!==H&&(G===E_?o.cullFace(o.BACK):G===eM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),H=G}function Ct(G){G!==ut&&(W&&o.lineWidth(G),ut=G)}function Me(G,zt,ot){G?(lt(o.POLYGON_OFFSET_FILL),(st!==zt||gt!==ot)&&(o.polygonOffset(zt,ot),st=zt,gt=ot)):Tt(o.POLYGON_OFFSET_FILL)}function Yt(G){G?lt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function U(G){G===void 0&&(G=o.TEXTURE0+ht-1),xt!==G&&(o.activeTexture(G),xt=G)}function b(G,zt,ot){ot===void 0&&(xt===null?ot=o.TEXTURE0+ht-1:ot=xt);let vt=St[ot];vt===void 0&&(vt={type:void 0,texture:void 0},St[ot]=vt),(vt.type!==G||vt.texture!==zt)&&(xt!==ot&&(o.activeTexture(ot),xt=ot),o.bindTexture(G,zt||pt[G]),vt.type=G,vt.texture=zt)}function tt(){const G=St[xt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function mt(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(G){Re.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Re.copy(G))}function Ht(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function ge(G,zt){let ot=g.get(zt);ot===void 0&&(ot=new WeakMap,g.set(zt,ot));let vt=ot.get(G);vt===void 0&&(vt=o.getUniformBlockIndex(zt,G.name),ot.set(G,vt))}function le(G,zt){const vt=g.get(zt).get(G);m.get(zt)!==vt&&(o.uniformBlockBinding(zt,vt,G.__bindingPointIndex),m.set(zt,vt))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},p={},_=new WeakMap,S=[],E=null,A=!1,M=null,y=null,z=null,P=null,N=null,q=null,V=null,L=new Ve(0,0,0),I=0,D=!1,C=null,H=null,ut=null,st=null,gt=null,Re.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:lt,disable:Tt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:At,setBlending:F,setMaterial:pn,setFlipSided:se,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:Me,setScissorTest:Yt,activeTexture:U,bindTexture:b,unbindTexture:tt,compressedTexImage2D:mt,compressedTexImage3D:_t,texImage2D:Vt,texImage3D:$t,updateUBOMapping:ge,uniformBlockBinding:le,texStorage2D:_e,texStorage3D:Mt,texSubImage2D:dt,texSubImage3D:Wt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:ee,viewport:Ht,reset:Fe}}function x3(o,e,i,r,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ae,v=new WeakMap;let p;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,b){return S?new OffscreenCanvas(U,b):wl("canvas")}function A(U,b,tt){let mt=1;const _t=Yt(U);if((_t.width>tt||_t.height>tt)&&(mt=tt/Math.max(_t.width,_t.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(mt*_t.width),Wt=Math.floor(mt*_t.height);p===void 0&&(p=E(dt,Wt));const Lt=b?E(dt,Wt):p;return Lt.width=dt,Lt.height=Wt,Lt.getContext("2d").drawImage(U,0,0,dt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+dt+"x"+Wt+")."),Lt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function M(U){return U.generateMipmaps}function y(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,b,tt,mt,_t=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=b;if(b===o.RED&&(tt===o.FLOAT&&(dt=o.R32F),tt===o.HALF_FLOAT&&(dt=o.R16F),tt===o.UNSIGNED_BYTE&&(dt=o.R8)),b===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.R8UI),tt===o.UNSIGNED_SHORT&&(dt=o.R16UI),tt===o.UNSIGNED_INT&&(dt=o.R32UI),tt===o.BYTE&&(dt=o.R8I),tt===o.SHORT&&(dt=o.R16I),tt===o.INT&&(dt=o.R32I)),b===o.RG&&(tt===o.FLOAT&&(dt=o.RG32F),tt===o.HALF_FLOAT&&(dt=o.RG16F),tt===o.UNSIGNED_BYTE&&(dt=o.RG8)),b===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),tt===o.UNSIGNED_INT&&(dt=o.RG32UI),tt===o.BYTE&&(dt=o.RG8I),tt===o.SHORT&&(dt=o.RG16I),tt===o.INT&&(dt=o.RG32I)),b===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),tt===o.UNSIGNED_INT&&(dt=o.RGB32UI),tt===o.BYTE&&(dt=o.RGB8I),tt===o.SHORT&&(dt=o.RGB16I),tt===o.INT&&(dt=o.RGB32I)),b===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),tt===o.BYTE&&(dt=o.RGBA8I),tt===o.SHORT&&(dt=o.RGBA16I),tt===o.INT&&(dt=o.RGBA32I)),b===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),b===o.RGBA){const Wt=_t?Ic:Le.getTransfer(mt);tt===o.FLOAT&&(dt=o.RGBA32F),tt===o.HALF_FLOAT&&(dt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(dt=Wt===Ge?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function N(U,b){let tt;return U?b===null||b===as||b===bl?tt=o.DEPTH24_STENCIL8:b===Da?tt=o.DEPTH32F_STENCIL8:b===Tl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===as||b===bl?tt=o.DEPTH_COMPONENT24:b===Da?tt=o.DEPTH_COMPONENT32F:b===Tl&&(tt=o.DEPTH_COMPONENT16),tt}function q(U,b){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==gi&&U.minFilter!==$n?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function V(U){const b=U.target;b.removeEventListener("dispose",V),I(b),b.isVideoTexture&&v.delete(b)}function L(U){const b=U.target;b.removeEventListener("dispose",L),C(b)}function I(U){const b=r.get(U);if(b.__webglInit===void 0)return;const tt=U.source,mt=_.get(tt);if(mt){const _t=mt[b.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&D(U),Object.keys(mt).length===0&&_.delete(tt)}r.remove(U)}function D(U){const b=r.get(U);o.deleteTexture(b.__webglTexture);const tt=U.source,mt=_.get(tt);delete mt[b.__cacheKey],d.memory.textures--}function C(U){const b=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(b.__webglFramebuffer[mt]))for(let _t=0;_t<b.__webglFramebuffer[mt].length;_t++)o.deleteFramebuffer(b.__webglFramebuffer[mt][_t]);else o.deleteFramebuffer(b.__webglFramebuffer[mt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let mt=0;mt<b.__webglFramebuffer.length;mt++)o.deleteFramebuffer(b.__webglFramebuffer[mt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let mt=0;mt<b.__webglColorRenderbuffer.length;mt++)b.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[mt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const tt=U.textures;for(let mt=0,_t=tt.length;mt<_t;mt++){const dt=r.get(tt[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),d.memory.textures--),r.remove(tt[mt])}r.remove(U)}let H=0;function ut(){H=0}function st(){const U=H;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),H+=1,U}function gt(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function ht(U,b){const tt=r.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(tt,U,b);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+b)}function W(U,b){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+b)}function at(U,b){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,b);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+b)}function Q(U,b){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){Z(tt,U,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+b)}const xt={[gp]:o.REPEAT,[Gi]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},St={[gi]:o.NEAREST,[DM]:o.NEAREST_MIPMAP_NEAREST,[rc]:o.NEAREST_MIPMAP_LINEAR,[$n]:o.LINEAR,[Ad]:o.LINEAR_MIPMAP_NEAREST,[_r]:o.LINEAR_MIPMAP_LINEAR},Gt={[PM]:o.NEVER,[GM]:o.ALWAYS,[zM]:o.LESS,[zx]:o.LEQUAL,[IM]:o.EQUAL,[HM]:o.GEQUAL,[BM]:o.GREATER,[FM]:o.NOTEQUAL};function ie(U,b){if(b.type===Da&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$n||b.magFilter===Ad||b.magFilter===rc||b.magFilter===_r||b.minFilter===$n||b.minFilter===Ad||b.minFilter===rc||b.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,xt[b.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,xt[b.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,xt[b.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gi||b.minFilter!==rc&&b.minFilter!==_r||b.type===Da&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Re(U,b){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",V));const mt=b.source;let _t=_.get(mt);_t===void 0&&(_t={},_.set(mt,_t));const dt=gt(b);if(dt!==U.__cacheKey){_t[dt]===void 0&&(_t[dt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),_t[dt].usedTimes++;const Wt=_t[U.__cacheKey];Wt!==void 0&&(_t[U.__cacheKey].usedTimes--,Wt.usedTimes===0&&D(b)),U.__cacheKey=dt,U.__webglTexture=_t[dt].texture}return tt}function w(U,b,tt){let mt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(mt=o.TEXTURE_3D);const _t=Re(U,b),dt=b.source;i.bindTexture(mt,U.__webglTexture,o.TEXTURE0+tt);const Wt=r.get(dt);if(dt.version!==Wt.__version||_t===!0){i.activeTexture(o.TEXTURE0+tt);const Lt=Le.getPrimaries(Le.workingColorSpace),Pt=b.colorSpace===wa?null:Le.getPrimaries(b.colorSpace),_e=b.colorSpace===wa||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Mt=A(b.image,!1,l.maxTextureSize);Mt=Me(b,Mt);const Vt=c.convert(b.format,b.colorSpace),$t=c.convert(b.type);let ee=P(b.internalFormat,Vt,$t,b.colorSpace,b.isVideoTexture);ie(mt,b);let Ht;const ge=b.mipmaps,le=b.isVideoTexture!==!0,Fe=Wt.__version===void 0||_t===!0,G=dt.dataReady,zt=q(b,Mt);if(b.isDepthTexture)ee=N(b.format===Rl,b.type),Fe&&(le?i.texStorage2D(o.TEXTURE_2D,1,ee,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Vt,$t,null));else if(b.isDataTexture)if(ge.length>0){le&&Fe&&i.texStorage2D(o.TEXTURE_2D,zt,ee,ge[0].width,ge[0].height);for(let ot=0,vt=ge.length;ot<vt;ot++)Ht=ge[ot],le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,$t,Ht.data):i.texImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Vt,$t,Ht.data);b.generateMipmaps=!1}else le?(Fe&&i.texStorage2D(o.TEXTURE_2D,zt,ee,Mt.width,Mt.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,$t,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Vt,$t,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,ge[0].width,ge[0].height,Mt.depth);for(let ot=0,vt=ge.length;ot<vt;ot++)if(Ht=ge[ot],b.format!==Vi)if(Vt!==null)if(le){if(G)if(b.layerUpdates.size>0){const Ot=Q_(Ht.width,Ht.height,b.format,b.type);for(const It of b.layerUpdates){const oe=Ht.data.subarray(It*Ot/Ht.data.BYTES_PER_ELEMENT,(It+1)*Ot/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,It,Ht.width,Ht.height,1,Vt,oe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,Ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ot,ee,Ht.width,Ht.height,Mt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,$t,Ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ot,ee,Ht.width,Ht.height,Mt.depth,0,Vt,$t,Ht.data)}else{le&&Fe&&i.texStorage2D(o.TEXTURE_2D,zt,ee,ge[0].width,ge[0].height);for(let ot=0,vt=ge.length;ot<vt;ot++)Ht=ge[ot],b.format!==Vi?Vt!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,Ht.data):i.compressedTexImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ht.width,Ht.height,Vt,$t,Ht.data):i.texImage2D(o.TEXTURE_2D,ot,ee,Ht.width,Ht.height,0,Vt,$t,Ht.data)}else if(b.isDataArrayTexture)if(le){if(Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,Mt.width,Mt.height,Mt.depth),G)if(b.layerUpdates.size>0){const ot=Q_(Mt.width,Mt.height,b.format,b.type);for(const vt of b.layerUpdates){const Ot=Mt.data.subarray(vt*ot/Mt.data.BYTES_PER_ELEMENT,(vt+1)*ot/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Vt,$t,Ot)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Mt.width,Mt.height,Mt.depth,0,Vt,$t,Mt.data);else if(b.isData3DTexture)le?(Fe&&i.texStorage3D(o.TEXTURE_3D,zt,ee,Mt.width,Mt.height,Mt.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Mt.width,Mt.height,Mt.depth,0,Vt,$t,Mt.data);else if(b.isFramebufferTexture){if(Fe)if(le)i.texStorage2D(o.TEXTURE_2D,zt,ee,Mt.width,Mt.height);else{let ot=Mt.width,vt=Mt.height;for(let Ot=0;Ot<zt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ee,ot,vt,0,Vt,$t,null),ot>>=1,vt>>=1}}else if(ge.length>0){if(le&&Fe){const ot=Yt(ge[0]);i.texStorage2D(o.TEXTURE_2D,zt,ee,ot.width,ot.height)}for(let ot=0,vt=ge.length;ot<vt;ot++)Ht=ge[ot],le?G&&i.texSubImage2D(o.TEXTURE_2D,ot,0,0,Vt,$t,Ht):i.texImage2D(o.TEXTURE_2D,ot,ee,Vt,$t,Ht);b.generateMipmaps=!1}else if(le){if(Fe){const ot=Yt(Mt);i.texStorage2D(o.TEXTURE_2D,zt,ee,ot.width,ot.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ee,Vt,$t,Mt);M(b)&&y(mt),Wt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Z(U,b,tt){if(b.image.length!==6)return;const mt=Re(U,b),_t=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+tt);const dt=r.get(_t);if(_t.version!==dt.__version||mt===!0){i.activeTexture(o.TEXTURE0+tt);const Wt=Le.getPrimaries(Le.workingColorSpace),Lt=b.colorSpace===wa?null:Le.getPrimaries(b.colorSpace),Pt=b.colorSpace===wa||Wt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!_e&&!Mt?Vt[vt]=A(b.image[vt],!0,l.maxCubemapSize):Vt[vt]=Mt?b.image[vt].image:b.image[vt],Vt[vt]=Me(b,Vt[vt]);const $t=Vt[0],ee=c.convert(b.format,b.colorSpace),Ht=c.convert(b.type),ge=P(b.internalFormat,ee,Ht,b.colorSpace),le=b.isVideoTexture!==!0,Fe=dt.__version===void 0||mt===!0,G=_t.dataReady;let zt=q(b,$t);ie(o.TEXTURE_CUBE_MAP,b);let ot;if(_e){le&&Fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ge,$t.width,$t.height);for(let vt=0;vt<6;vt++){ot=Vt[vt].mipmaps;for(let Ot=0;Ot<ot.length;Ot++){const It=ot[Ot];b.format!==Vi?ee!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ee,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,ge,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ee,Ht,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,ge,It.width,It.height,0,ee,Ht,It.data)}}}else{if(ot=b.mipmaps,le&&Fe){ot.length>0&&zt++;const vt=Yt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ge,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,ee,Ht,Vt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,Vt[vt].width,Vt[vt].height,0,ee,Ht,Vt[vt].data);for(let Ot=0;Ot<ot.length;Ot++){const oe=ot[Ot].image[vt].image;le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,oe.width,oe.height,ee,Ht,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,ge,oe.width,oe.height,0,ee,Ht,oe.data)}}else{le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ee,Ht,Vt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,ee,Ht,Vt[vt]);for(let Ot=0;Ot<ot.length;Ot++){const It=ot[Ot];le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ee,Ht,It.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,ge,ee,Ht,It.image[vt])}}}M(b)&&y(o.TEXTURE_CUBE_MAP),dt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function pt(U,b,tt,mt,_t,dt){const Wt=c.convert(tt.format,tt.colorSpace),Lt=c.convert(tt.type),Pt=P(tt.internalFormat,Wt,Lt,tt.colorSpace),_e=r.get(b),Mt=r.get(tt);if(Mt.__renderTarget=b,!_e.__hasExternalTextures){const Vt=Math.max(1,b.width>>dt),$t=Math.max(1,b.height>>dt);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,dt,Pt,Vt,$t,b.depth,0,Wt,Lt,null):i.texImage2D(_t,dt,Pt,Vt,$t,0,Wt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,0,se(b)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(U,b,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),b.depthBuffer){const mt=b.depthTexture,_t=mt&&mt.isDepthTexture?mt.type:null,dt=N(b.stencilBuffer,_t),Wt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=se(b);Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,dt,b.width,b.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,dt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,dt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Wt,o.RENDERBUFFER,U)}else{const mt=b.textures;for(let _t=0;_t<mt.length;_t++){const dt=mt[_t],Wt=c.convert(dt.format,dt.colorSpace),Lt=c.convert(dt.type),Pt=P(dt.internalFormat,Wt,Lt,dt.colorSpace),_e=se(b);tt&&Qt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,Pt,b.width,b.height):Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(b.depthTexture);mt.__renderTarget=b,(!mt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ht(b.depthTexture,0);const _t=mt.__webglTexture,dt=se(b);if(b.depthTexture.format===Al)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0);else if(b.depthTexture.format===Rl)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function kt(U){const b=r.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),mt){const _t=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,mt.removeEventListener("dispose",_t)};mt.addEventListener("dispose",_t),b.__depthDisposeCallback=_t}b.__boundDepthTexture=mt}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,U)}else if(tt){b.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[mt]),b.__webglDepthbuffer[mt]===void 0)b.__webglDepthbuffer[mt]=o.createRenderbuffer(),lt(b.__webglDepthbuffer[mt],U,!1);else{const _t=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,dt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),lt(b.__webglDepthbuffer,U,!1);else{const mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,_t)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(U,b,tt){const mt=r.get(U);b!==void 0&&pt(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&kt(U)}function At(U){const b=U.texture,tt=r.get(U),mt=r.get(b);U.addEventListener("dispose",L);const _t=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Wt=_t.length>1;if(Wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=b.version,d.memory.textures++),dt){tt.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)tt.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Wt)for(let Lt=0,Pt=_t.length;Lt<Pt;Lt++){const _e=r.get(_t[Lt]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Qt(U)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Lt=0;Lt<_t.length;Lt++){const Pt=_t[Lt];tt.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt]);const _e=c.convert(Pt.format,Pt.colorSpace),Mt=c.convert(Pt.type),Vt=P(Pt.internalFormat,_e,Mt,Pt.colorSpace,U.isXRRenderTarget===!0),$t=se(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Vt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(tt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ie(o.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Lt][Pt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else pt(tt.__webglFramebuffer[Lt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let Lt=0,Pt=_t.length;Lt<Pt;Lt++){const _e=_t[Lt],Mt=r.get(_e);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ie(o.TEXTURE_2D,_e),pt(tt.__webglFramebuffer,U,_e,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),M(_e)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,mt.__webglTexture),ie(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Pt],U,b,o.COLOR_ATTACHMENT0,Lt,Pt);else pt(tt.__webglFramebuffer,U,b,o.COLOR_ATTACHMENT0,Lt,0);M(b)&&y(Lt),i.unbindTexture()}U.depthBuffer&&kt(U)}function Bt(U){const b=U.textures;for(let tt=0,mt=b.length;tt<mt;tt++){const _t=b[tt];if(M(_t)){const dt=z(U),Wt=r.get(_t).__webglTexture;i.bindTexture(dt,Wt),y(dt),i.unbindTexture()}}}const re=[],F=[];function pn(U){if(U.samples>0){if(Qt(U)===!1){const b=U.textures,tt=U.width,mt=U.height;let _t=o.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Wt=r.get(U),Lt=b.length>1;if(Lt)for(let Pt=0;Pt<b.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Pt]);const _e=r.get(b[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,_t,o.NEAREST),m===!0&&(re.length=0,F.length=0,re.push(o.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(dt),F.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<b.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Pt]);const _e=r.get(b[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&m){const b=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function se(U){return Math.min(l.maxSamples,U.samples)}function Qt(U){const b=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(U){const b=d.render.frame;v.get(U)!==b&&(v.set(U,b),U.update())}function Me(U,b){const tt=U.colorSpace,mt=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==_o&&tt!==wa&&(Le.getTransfer(tt)===Ge?(mt!==Vi||_t!==La)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}function Yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=st,this.resetTextureUnits=ut,this.setTexture2D=ht,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=Dt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Qt}function S3(o,e){function i(r,l=wa){let c;const d=Le.getTransfer(l);if(r===La)return o.UNSIGNED_BYTE;if(r===Zp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Cx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Ax)return o.BYTE;if(r===Rx)return o.SHORT;if(r===Tl)return o.UNSIGNED_SHORT;if(r===Wp)return o.INT;if(r===as)return o.UNSIGNED_INT;if(r===Da)return o.FLOAT;if(r===Ul)return o.HALF_FLOAT;if(r===wx)return o.ALPHA;if(r===Dx)return o.RGB;if(r===Vi)return o.RGBA;if(r===Ux)return o.LUMINANCE;if(r===Nx)return o.LUMINANCE_ALPHA;if(r===Al)return o.DEPTH_COMPONENT;if(r===Rl)return o.DEPTH_STENCIL;if(r===Lx)return o.RED;if(r===Kp)return o.RED_INTEGER;if(r===Ox)return o.RG;if(r===Qp)return o.RG_INTEGER;if(r===Jp)return o.RGBA_INTEGER;if(r===Dc||r===Uc||r===Nc||r===Lc)if(d===Ge)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Dc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Dc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Uc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_p||r===xp||r===Sp||r===yp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===_p)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mp||r===Ep||r===Tp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Mp||r===Ep)return d===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Tp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np||r===Lp||r===Op||r===Pp||r===zp||r===Ip||r===Bp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===bp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ap)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Up)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Np)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Op)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ip)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bp)return d===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oc||r===Fp||r===Hp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Oc)return d===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Px||r===Gp||r===Vp||r===Xp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Oc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Gp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M3=`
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

}`;class E3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new In,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Pa({vertexShader:y3,fragmentShader:M3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new na(new Pl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T3 extends So{constructor(e,i){super();const r=this;let l=null,c=1,d=null,h="local-floor",m=1,g=null,v=null,p=null,_=null,S=null,E=null;const A=new E3,M=i.getContextAttributes();let y=null,z=null;const P=[],N=[],q=new Ae;let V=null;const L=new Fi;L.viewport=new sn;const I=new Fi;I.viewport=new sn;const D=[L,I],C=new kE;let H=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getGripSpace()},this.getHand=function(w){let Z=P[w];return Z===void 0&&(Z=new Yd,P[w]=Z),Z.getHandSpace()};function st(w){const Z=N.indexOf(w.inputSource);if(Z===-1)return;const pt=P[Z];pt!==void 0&&(pt.update(w.inputSource,w.frame,g||d),pt.dispatchEvent({type:w.type,data:w.inputSource}))}function gt(){l.removeEventListener("select",st),l.removeEventListener("selectstart",st),l.removeEventListener("selectend",st),l.removeEventListener("squeeze",st),l.removeEventListener("squeezestart",st),l.removeEventListener("squeezeend",st),l.removeEventListener("end",gt),l.removeEventListener("inputsourceschange",ht);for(let w=0;w<P.length;w++){const Z=N[w];Z!==null&&(N[w]=null,P[w].disconnect(Z))}H=null,ut=null,A.reset(),e.setRenderTarget(y),S=null,_=null,p=null,l=null,z=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(V),e.setSize(q.width,q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){c=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(w){g=w},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",st),l.addEventListener("selectstart",st),l.addEventListener("selectend",st),l.addEventListener("squeeze",st),l.addEventListener("squeezestart",st),l.addEventListener("squeezeend",st),l.addEventListener("end",gt),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(q),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,lt=null,Tt=null;M.depth&&(Tt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=M.stencil?Rl:Al,lt=M.stencil?bl:as);const kt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:c};p=new XRWebGLBinding(l,i),_=p.createProjectionLayer(kt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),z=new rs(_.textureWidth,_.textureHeight,{format:Vi,type:La,depthTexture:new jx(_.textureWidth,_.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),z=new rs(S.framebufferWidth,S.framebufferHeight,{format:Vi,type:La,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),Re.setContext(l),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ht(w){for(let Z=0;Z<w.removed.length;Z++){const pt=w.removed[Z],lt=N.indexOf(pt);lt>=0&&(N[lt]=null,P[lt].disconnect(pt))}for(let Z=0;Z<w.added.length;Z++){const pt=w.added[Z];let lt=N.indexOf(pt);if(lt===-1){for(let kt=0;kt<P.length;kt++)if(kt>=N.length){N.push(pt),lt=kt;break}else if(N[kt]===null){N[kt]=pt,lt=kt;break}if(lt===-1)break}const Tt=P[lt];Tt&&Tt.connect(pt)}}const W=new nt,at=new nt;function Q(w,Z,pt){W.setFromMatrixPosition(Z.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);const lt=W.distanceTo(at),Tt=Z.projectionMatrix.elements,kt=pt.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),At=Tt[14]/(Tt[10]+1),Bt=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],F=(Tt[8]-1)/Tt[0],pn=(kt[8]+1)/kt[0],se=Dt*F,Qt=Dt*pn,Ct=lt/(-F+pn),Me=Ct*-F;if(Z.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Me),w.translateZ(Ct),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Tt[10]===-1)w.projectionMatrix.copy(Z.projectionMatrix),w.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Yt=Dt+Ct,U=At+Ct,b=se-Me,tt=Qt+(lt-Me),mt=Bt*At/U*Yt,_t=re*At/U*Yt;w.projectionMatrix.makePerspective(b,tt,mt,_t,Yt,U),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function xt(w,Z){Z===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(Z.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let Z=w.near,pt=w.far;A.texture!==null&&(A.depthNear>0&&(Z=A.depthNear),A.depthFar>0&&(pt=A.depthFar)),C.near=I.near=L.near=Z,C.far=I.far=L.far=pt,(H!==C.near||ut!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,ut=C.far),L.layers.mask=w.layers.mask|2,I.layers.mask=w.layers.mask|4,C.layers.mask=L.layers.mask|I.layers.mask;const lt=w.parent,Tt=C.cameras;xt(C,lt);for(let kt=0;kt<Tt.length;kt++)xt(Tt[kt],lt);Tt.length===2?Q(C,L,I):C.projectionMatrix.copy(L.projectionMatrix),St(w,C,lt)};function St(w,Z,pt){pt===null?w.matrix.copy(Z.matrixWorld):(w.matrix.copy(pt.matrixWorld),w.matrix.invert(),w.matrix.multiply(Z.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(Z.projectionMatrix),w.projectionMatrixInverse.copy(Z.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Cl*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&S===null))return m},this.setFoveation=function(w){m=w,_!==null&&(_.fixedFoveation=w),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=w)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let Gt=null;function ie(w,Z){if(v=Z.getViewerPose(g||d),E=Z,v!==null){const pt=v.views;S!==null&&(e.setRenderTargetFramebuffer(z,S.framebuffer),e.setRenderTarget(z));let lt=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let Dt=0;Dt<pt.length;Dt++){const At=pt[Dt];let Bt=null;if(S!==null)Bt=S.getViewport(At);else{const F=p.getViewSubImage(_,At);Bt=F.viewport,Dt===0&&(e.setRenderTargetTextures(z,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(z))}let re=D[Dt];re===void 0&&(re=new Fi,re.layers.enable(Dt),re.viewport=new sn,D[Dt]=re),re.matrix.fromArray(At.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(At.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Dt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(re)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Dt=p.getDepthInformation(pt[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(e,Dt,l.renderState)}}for(let pt=0;pt<P.length;pt++){const lt=N[pt],Tt=P[pt];lt!==null&&Tt!==void 0&&Tt.update(lt,Z,g||d)}Gt&&Gt(w,Z),Z.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Z}),E=null}const Re=new Qx;Re.setAnimationLoop(ie),this.setAnimationLoop=function(w){Gt=w},this.dispose=function(){}}}const Jr=new Oa,b3=new on;function A3(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,kx(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,z,P,N){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),p(M,y)):y.isMeshPhongMaterial?(c(M,y),v(M,y)):y.isMeshStandardMaterial?(c(M,y),_(M,y),y.isMeshPhysicalMaterial&&S(M,y,N)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),A(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(d(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?m(M,y,z,P):y.isSpriteMaterial?g(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ri&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ri&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const z=e.get(y),P=z.envMap,N=z.envMapRotation;P&&(M.envMap.value=P,Jr.copy(N),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),M.envMapRotation.value.setFromMatrix4(b3.makeRotationFromEuler(Jr)),M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,z,P){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*z,M.scale.value=P*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function p(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function _(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,z){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ri&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){const z=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function R3(o,e,i,r){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(z,P){const N=P.program;r.uniformBlockBinding(z,N)}function g(z,P){let N=l[z.id];N===void 0&&(E(z),N=v(z),l[z.id]=N,z.addEventListener("dispose",M));const q=P.program;r.updateUBOMapping(z,q);const V=e.render.frame;c[z.id]!==V&&(_(z),c[z.id]=V)}function v(z){const P=p();z.__bindingPointIndex=P;const N=o.createBuffer(),q=z.__size,V=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,q,V),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,N),N}function p(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(z){const P=l[z.id],N=z.uniforms,q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let V=0,L=N.length;V<L;V++){const I=Array.isArray(N[V])?N[V]:[N[V]];for(let D=0,C=I.length;D<C;D++){const H=I[D];if(S(H,V,D,q)===!0){const ut=H.__offset,st=Array.isArray(H.value)?H.value:[H.value];let gt=0;for(let ht=0;ht<st.length;ht++){const W=st[ht],at=A(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,ut+gt,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,gt),gt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(z,P,N,q){const V=z.value,L=P+"_"+N;if(q[L]===void 0)return typeof V=="number"||typeof V=="boolean"?q[L]=V:q[L]=V.clone(),!0;{const I=q[L];if(typeof V=="number"||typeof V=="boolean"){if(I!==V)return q[L]=V,!0}else if(I.equals(V)===!1)return I.copy(V),!0}return!1}function E(z){const P=z.uniforms;let N=0;const q=16;for(let L=0,I=P.length;L<I;L++){const D=Array.isArray(P[L])?P[L]:[P[L]];for(let C=0,H=D.length;C<H;C++){const ut=D[C],st=Array.isArray(ut.value)?ut.value:[ut.value];for(let gt=0,ht=st.length;gt<ht;gt++){const W=st[gt],at=A(W),Q=N%q,xt=Q%at.boundary,St=Q+xt;N+=xt,St!==0&&q-St<at.storage&&(N+=q-St),ut.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=N,N+=at.storage}}}const V=N%q;return V>0&&(N+=q-V),z.__size=N,z.__cache={},this}function A(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function M(z){const P=z.target;P.removeEventListener("dispose",M);const N=d.indexOf(P.__bindingPointIndex);d.splice(N,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function y(){for(const z in l)o.deleteBuffer(l[z]);d=[],l={},c={}}return{bind:m,update:g,dispose:y}}class C3{constructor(e={}){const{canvas:i=aE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,y=null;const z=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let q=!1;this._outputColorSpace=Jn;let V=0,L=0,I=null,D=-1,C=null;const H=new sn,ut=new sn;let st=null;const gt=new Ve(0);let ht=0,W=i.width,at=i.height,Q=1,xt=null,St=null;const Gt=new sn(0,0,W,at),ie=new sn(0,0,W,at);let Re=!1;const w=new Wx;let Z=!1,pt=!1;const lt=new on,Tt=new on,kt=new nt,Dt=new sn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function re(){return I===null?Q:1}let F=r;function pn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",It,!1),F===null){const j="webgl2";if(F=pn(j,R),F===null)throw pn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Qt,Ct,Me,Yt,U,b,tt,mt,_t,dt,Wt,Lt,Pt,_e,Mt,Vt,$t,ee,Ht,ge,le,Fe,G;function zt(){se=new BA(F),se.init(),le=new S3(F,se),Qt=new UA(F,se,e,le),Ct=new _3(F,se),Qt.reverseDepthBuffer&&_&&Ct.buffers.depth.setReversed(!0),Me=new GA(F),Yt=new r3,U=new x3(F,se,Ct,Yt,Qt,le,Me),b=new LA(N),tt=new IA(N),mt=new WE(F),Fe=new wA(F,mt),_t=new FA(F,mt,Me,Fe),dt=new XA(F,_t,mt,Me),ee=new VA(F,Qt,U),Mt=new NA(Yt),Wt=new a3(N,b,tt,se,Qt,Fe,Mt),Lt=new A3(N,Yt),Pt=new o3,_e=new d3(se),$t=new CA(N,b,tt,Ct,dt,S,m),Vt=new g3(N,dt,Qt),G=new R3(F,Me,Qt,Ct),Ht=new DA(F,se,Me),ge=new HA(F,se,Me),Me.programs=Wt.programs,N.capabilities=Qt,N.extensions=se,N.properties=Yt,N.renderLists=Pt,N.shadowMap=Vt,N.state=Ct,N.info=Me}zt();const ot=new T3(N,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(W,at,!1))},this.getSize=function(R){return R.set(W,at)},this.setSize=function(R,j,it=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,at=j,i.width=Math.floor(R*Q),i.height=Math.floor(j*Q),it===!0&&(i.style.width=R+"px",i.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(W*Q,at*Q).floor()},this.setDrawingBufferSize=function(R,j,it){W=R,at=j,Q=it,i.width=Math.floor(R*it),i.height=Math.floor(j*it),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,j,it,rt){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,j,it,rt),Ct.viewport(H.copy(Gt).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,j,it,rt){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,j,it,rt),Ct.scissor(ut.copy(ie).multiplyScalar(Q).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Ct.setScissorTest(Re=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,it=!0){let rt=0;if(R){let K=!1;if(I!==null){const yt=I.texture.format;K=yt===Jp||yt===Qp||yt===Kp}if(K){const yt=I.texture.type,bt=yt===La||yt===as||yt===Tl||yt===bl||yt===Zp||yt===jp,Et=$t.getClearColor(),Ut=$t.getClearAlpha(),Jt=Et.r,ne=Et.g,Kt=Et.b;bt?(E[0]=Jt,E[1]=ne,E[2]=Kt,E[3]=Ut,F.clearBufferuiv(F.COLOR,0,E)):(A[0]=Jt,A[1]=ne,A[2]=Kt,A[3]=Ut,F.clearBufferiv(F.COLOR,0,A))}else rt|=F.COLOR_BUFFER_BIT}j&&(rt|=F.DEPTH_BUFFER_BIT),it&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",It,!1),$t.dispose(),Pt.dispose(),_e.dispose(),Yt.dispose(),b.dispose(),tt.dispose(),dt.dispose(),Fe.dispose(),G.dispose(),Wt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Bn),ot.removeEventListener("sessionend",zl),aa.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const R=Me.autoReset,j=Vt.enabled,it=Vt.autoUpdate,rt=Vt.needsUpdate,K=Vt.type;zt(),Me.autoReset=R,Vt.enabled=j,Vt.autoUpdate=it,Vt.needsUpdate=rt,Vt.type=K}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const j=R.target;j.removeEventListener("dispose",oe),Je(j)}function Je(R){xn(R),Yt.remove(R)}function xn(R){const j=Yt.get(R).programs;j!==void 0&&(j.forEach(function(it){Wt.releaseProgram(it)}),R.isShaderMaterial&&Wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,it,rt,K,yt){j===null&&(j=At);const bt=K.isMesh&&K.matrixWorld.determinant()<0,Et=kc(R,j,it,rt,K);Ct.setMaterial(rt,bt);let Ut=it.index,Jt=1;if(rt.wireframe===!0){if(Ut=_t.getWireframeAttribute(it),Ut===void 0)return;Jt=2}const ne=it.drawRange,Kt=it.attributes.position;let we=ne.start*Jt,Ue=(ne.start+ne.count)*Jt;yt!==null&&(we=Math.max(we,yt.start*Jt),Ue=Math.min(Ue,(yt.start+yt.count)*Jt)),Ut!==null?(we=Math.max(we,0),Ue=Math.min(Ue,Ut.count)):Kt!=null&&(we=Math.max(we,0),Ue=Math.min(Ue,Kt.count));const Ye=Ue-we;if(Ye<0||Ye===1/0)return;Fe.setup(K,rt,Et,it,Ut);let Xe,xe=Ht;if(Ut!==null&&(Xe=mt.get(Ut),xe=ge,xe.setIndex(Xe)),K.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*re()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(K.isLine){let Zt=rt.linewidth;Zt===void 0&&(Zt=1),Ct.setLineWidth(Zt*re()),K.isLineSegments?xe.setMode(F.LINES):K.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else K.isPoints?xe.setMode(F.POINTS):K.isSprite&&xe.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Pc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Zt=K._multiDrawStarts,$e=K._multiDrawCounts,Ee=K._multiDrawCount,yn=Ut?mt.get(Ut).bytesPerElement:1,Qe=Yt.get(rt).currentProgram.getUniforms();for(let Fn=0;Fn<Ee;Fn++)Qe.setValue(F,"_gl_DrawID",Fn),xe.render(Zt[Fn]/yn,$e[Fn])}else if(K.isInstancedMesh)xe.renderInstances(we,Ye,K.count);else if(it.isInstancedBufferGeometry){const Zt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,$e=Math.min(it.instanceCount,Zt);xe.renderInstances(we,Ye,$e)}else xe.render(we,Ye)};function Ce(R,j,it){R.transparent===!0&&R.side===Ca&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,sa(R,j,it),R.side=yr,R.needsUpdate=!0,sa(R,j,it),R.side=Ca):sa(R,j,it)}this.compile=function(R,j,it=null){it===null&&(it=R),y=_e.get(it),y.init(j),P.push(y),it.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),R!==it&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();const rt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let bt=0;bt<yt.length;bt++){const Et=yt[bt];Ce(Et,it,K),rt.add(Et)}else Ce(yt,it,K),rt.add(yt)}),y=P.pop(),rt},this.compileAsync=function(R,j,it=null){const rt=this.compile(R,j,it);return new Promise(K=>{function yt(){if(rt.forEach(function(bt){Yt.get(bt).currentProgram.isReady()&&rt.delete(bt)}),rt.size===0){K(R);return}setTimeout(yt,10)}se.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ke=null;function Sn(R){Ke&&Ke(R)}function Bn(){aa.stop()}function zl(){aa.start()}const aa=new Qx;aa.setAnimationLoop(Sn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(R){Ke=R,ot.setAnimationLoop(R),R===null?aa.stop():aa.start()},ot.addEventListener("sessionstart",Bn),ot.addEventListener("sessionend",zl),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(j),j=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,j,I),y=_e.get(R,P.length),y.init(j),P.push(y),Tt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(Tt),pt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,pt),M=Pt.get(R,z.length),M.init(),z.push(M),ot.enabled===!0&&ot.isPresenting===!0){const yt=N.xr.getDepthSensingMesh();yt!==null&&Eo(yt,j,-1/0,N.sortObjects)}Eo(R,j,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(xt,St),Bt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Bt&&$t.addToRenderList(M,R),this.info.render.frame++,Z===!0&&Mt.beginShadows();const it=y.state.shadowsArray;Vt.render(it,R,j),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=M.opaque,K=M.transmissive;if(y.setupLights(),j.isArrayCamera){const yt=j.cameras;if(K.length>0)for(let bt=0,Et=yt.length;bt<Et;bt++){const Ut=yt[bt];Tr(rt,K,R,Ut)}Bt&&$t.render(R);for(let bt=0,Et=yt.length;bt<Et;bt++){const Ut=yt[bt];Er(M,R,Ut,Ut.viewport)}}else K.length>0&&Tr(rt,K,R,j),Bt&&$t.render(R),Er(M,R,j);I!==null&&L===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(N,R,j),Fe.resetDefaultState(),D=-1,C=null,P.pop(),P.length>0?(y=P[P.length-1],Z===!0&&Mt.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,z.pop(),z.length>0?M=z[z.length-1]:M=null};function Eo(R,j,it,rt){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){rt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const bt=dt.update(R),Et=R.material;Et.visible&&M.push(R,bt,Et,it,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const bt=dt.update(R),Et=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Dt.copy(bt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Et)){const Ut=bt.groups;for(let Jt=0,ne=Ut.length;Jt<ne;Jt++){const Kt=Ut[Jt],we=Et[Kt.materialIndex];we&&we.visible&&M.push(R,bt,we,it,Dt.z,Kt)}}else Et.visible&&M.push(R,bt,Et,it,Dt.z,null)}}const yt=R.children;for(let bt=0,Et=yt.length;bt<Et;bt++)Eo(yt[bt],j,it,rt)}function Er(R,j,it,rt){const K=R.opaque,yt=R.transmissive,bt=R.transparent;y.setupLightsView(it),Z===!0&&Mt.setGlobalState(N.clippingPlanes,it),rt&&Ct.viewport(H.copy(rt)),K.length>0&&ra(K,j,it),yt.length>0&&ra(yt,j,it),bt.length>0&&ra(bt,j,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Tr(R,j,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[rt.id]===void 0&&(y.state.transmissionRenderTarget[rt.id]=new rs(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ul:La,minFilter:_r,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const yt=y.state.transmissionRenderTarget[rt.id],bt=rt.viewport||H;yt.setSize(bt.z*N.transmissionResolutionScale,bt.w*N.transmissionResolutionScale);const Et=N.getRenderTarget();N.setRenderTarget(yt),N.getClearColor(gt),ht=N.getClearAlpha(),ht<1&&N.setClearColor(16777215,.5),N.clear(),Bt&&$t.render(it);const Ut=N.toneMapping;N.toneMapping=Sr;const Jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),y.setupLightsView(rt),Z===!0&&Mt.setGlobalState(N.clippingPlanes,rt),ra(R,it,rt),U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt),se.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Kt=0,we=j.length;Kt<we;Kt++){const Ue=j[Kt],Ye=Ue.object,Xe=Ue.geometry,xe=Ue.material,Zt=Ue.group;if(xe.side===Ca&&Ye.layers.test(rt.layers)){const $e=xe.side;xe.side=ri,xe.needsUpdate=!0,Xi(Ye,it,rt,Xe,xe,Zt),xe.side=$e,xe.needsUpdate=!0,ne=!0}}ne===!0&&(U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt))}N.setRenderTarget(Et),N.setClearColor(gt,ht),Jt!==void 0&&(rt.viewport=Jt),N.toneMapping=Ut}function ra(R,j,it){const rt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,yt=R.length;K<yt;K++){const bt=R[K],Et=bt.object,Ut=bt.geometry,Jt=bt.group;let ne=bt.material;ne.allowOverride===!0&&rt!==null&&(ne=rt),Et.layers.test(it.layers)&&Xi(Et,j,it,Ut,ne,Jt)}}function Xi(R,j,it,rt,K,yt){R.onBeforeRender(N,j,it,rt,K,yt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(N,j,it,rt,R,yt),K.transparent===!0&&K.side===Ca&&K.forceSinglePass===!1?(K.side=ri,K.needsUpdate=!0,N.renderBufferDirect(it,j,rt,K,R,yt),K.side=yr,K.needsUpdate=!0,N.renderBufferDirect(it,j,rt,K,R,yt),K.side=Ca):N.renderBufferDirect(it,j,rt,K,R,yt),R.onAfterRender(N,j,it,rt,K,yt)}function sa(R,j,it){j.isScene!==!0&&(j=At);const rt=Yt.get(R),K=y.state.lights,yt=y.state.shadowsArray,bt=K.state.version,Et=Wt.getParameters(R,K.state,yt,j,it),Ut=Wt.getProgramCacheKey(Et);let Jt=rt.programs;rt.environment=R.isMeshStandardMaterial?j.environment:null,rt.fog=j.fog,rt.envMap=(R.isMeshStandardMaterial?tt:b).get(R.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",oe),Jt=new Map,rt.programs=Jt);let ne=Jt.get(Ut);if(ne!==void 0){if(rt.currentProgram===ne&&rt.lightsStateVersion===bt)return To(R,Et),ne}else Et.uniforms=Wt.getUniforms(R),R.onBeforeCompile(Et,N),ne=Wt.acquireProgram(Et,Ut),Jt.set(Ut,ne),rt.uniforms=Et.uniforms;const Kt=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),To(R,Et),rt.needsLights=bo(R),rt.lightsStateVersion=bt,rt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=ne,rt.uniformsList=null,ne}function za(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=zc.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function To(R,j){const it=Yt.get(R);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function kc(R,j,it,rt,K){j.isScene!==!0&&(j=At),U.resetTextureUnits();const yt=j.fog,bt=rt.isMeshStandardMaterial?j.environment:null,Et=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_o,Ut=(rt.isMeshStandardMaterial?tt:b).get(rt.envMap||bt),Jt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ne=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Kt=!!it.morphAttributes.position,we=!!it.morphAttributes.normal,Ue=!!it.morphAttributes.color;let Ye=Sr;rt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ye=N.toneMapping);const Xe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,xe=Xe!==void 0?Xe.length:0,Zt=Yt.get(rt),$e=y.state.lights;if(Z===!0&&(pt===!0||R!==C)){const Cn=R===C&&rt.id===D;Mt.setState(rt,R,Cn)}let Ee=!1;rt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==$e.state.version||Zt.outputColorSpace!==Et||K.isBatchedMesh&&Zt.batching===!1||!K.isBatchedMesh&&Zt.batching===!0||K.isBatchedMesh&&Zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Zt.instancing===!1||!K.isInstancedMesh&&Zt.instancing===!0||K.isSkinnedMesh&&Zt.skinning===!1||!K.isSkinnedMesh&&Zt.skinning===!0||K.isInstancedMesh&&Zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Zt.instancingMorph===!1&&K.morphTexture!==null||Zt.envMap!==Ut||rt.fog===!0&&Zt.fog!==yt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Mt.numPlanes||Zt.numIntersection!==Mt.numIntersection)||Zt.vertexAlphas!==Jt||Zt.vertexTangents!==ne||Zt.morphTargets!==Kt||Zt.morphNormals!==we||Zt.morphColors!==Ue||Zt.toneMapping!==Ye||Zt.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,Zt.__version=rt.version);let yn=Zt.currentProgram;Ee===!0&&(yn=sa(rt,j,K));let Qe=!1,Fn=!1,Ia=!1;const ke=yn.getUniforms(),ln=Zt.uniforms;if(Ct.useProgram(yn.program)&&(Qe=!0,Fn=!0,Ia=!0),rt.id!==D&&(D=rt.id,Fn=!0),Qe||C!==R){Ct.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),sE(lt),oE(lt),ke.setValue(F,"projectionMatrix",lt)):ke.setValue(F,"projectionMatrix",R.projectionMatrix),ke.setValue(F,"viewMatrix",R.matrixWorldInverse);const wn=ke.map.cameraPosition;wn!==void 0&&wn.setValue(F,kt.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&ke.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ke.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,Fn=!0,Ia=!0)}if(K.isSkinnedMesh){ke.setOptional(F,K,"bindMatrix"),ke.setOptional(F,K,"bindMatrixInverse");const Cn=K.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),ke.setValue(F,"boneTexture",Cn.boneTexture,U))}K.isBatchedMesh&&(ke.setOptional(F,K,"batchingTexture"),ke.setValue(F,"batchingTexture",K._matricesTexture,U),ke.setOptional(F,K,"batchingIdTexture"),ke.setValue(F,"batchingIdTexture",K._indirectTexture,U),ke.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&ke.setValue(F,"batchingColorTexture",K._colorsTexture,U));const mn=it.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ee.update(K,it,yn),(Fn||Zt.receiveShadow!==K.receiveShadow)&&(Zt.receiveShadow=K.receiveShadow,ke.setValue(F,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&j.environment!==null&&(ln.envMapIntensity.value=j.environmentIntensity),Fn&&(ke.setValue(F,"toneMappingExposure",N.toneMappingExposure),Zt.needsLights&&Il(ln,Ia),yt&&rt.fog===!0&&Lt.refreshFogUniforms(ln,yt),Lt.refreshMaterialUniforms(ln,rt,Q,at,y.state.transmissionRenderTarget[R.id]),zc.upload(F,za(Zt),ln,U)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(zc.upload(F,za(Zt),ln,U),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ke.setValue(F,"center",K.center),ke.setValue(F,"modelViewMatrix",K.modelViewMatrix),ke.setValue(F,"normalMatrix",K.normalMatrix),ke.setValue(F,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Cn=rt.uniformsGroups;for(let wn=0,os=Cn.length;wn<os;wn++){const oa=Cn[wn];G.update(oa,yn),G.bind(oa,yn)}}return yn}function Il(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function bo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,j,it){const rt=Yt.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Yt.get(R.texture).__webglTexture=j,Yt.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const it=Yt.get(R);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0};const br=F.createFramebuffer();this.setRenderTarget=function(R,j=0,it=0){I=R,V=j,L=it;let rt=!0,K=null,yt=!1,bt=!1;if(R){const Ut=Yt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Ut.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Ut.__hasExternalTextures)U.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Kt=R.depthTexture;if(Ut.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(bt=!0);const ne=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[j])?K=ne[j][it]:K=ne[j],yt=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?K=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[it]:K=ne,H.copy(R.viewport),ut.copy(R.scissor),st=R.scissorTest}else H.copy(Gt).multiplyScalar(Q).floor(),ut.copy(ie).multiplyScalar(Q).floor(),st=Re;if(it!==0&&(K=br),Ct.bindFramebuffer(F.FRAMEBUFFER,K)&&rt&&Ct.drawBuffers(R,K),Ct.viewport(H),Ct.scissor(ut),Ct.setScissorTest(st),yt){const Ut=Yt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,it)}else if(bt){const Ut=Yt.get(R.texture),Jt=j;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,it,Jt)}else if(R!==null&&it!==0){const Ut=Yt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,it)}D=-1},this.readRenderTargetPixels=function(R,j,it,rt,K,yt,bt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){Ct.bindFramebuffer(F.FRAMEBUFFER,Et);try{const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-rt&&it>=0&&it<=R.height-K&&F.readPixels(j,it,rt,K,le.convert(Jt),le.convert(ne),yt)}finally{const Ut=I!==null?Yt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,j,it,rt,K,yt,bt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et)if(j>=0&&j<=R.width-rt&&it>=0&&it<=R.height-K){Ct.bindFramebuffer(F.FRAMEBUFFER,Et);const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(j,it,rt,K,le.convert(Jt),le.convert(ne),0);const we=I!==null?Yt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,we);const Ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rE(F,Ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.deleteBuffer(Kt),F.deleteSync(Ue),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,it=0){const rt=Math.pow(2,-it),K=Math.floor(R.image.width*rt),yt=Math.floor(R.image.height*rt),bt=j!==null?j.x:0,Et=j!==null?j.y:0;U.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,bt,Et,K,yt),Ct.unbindTexture()};const qc=F.createFramebuffer(),Bl=F.createFramebuffer();this.copyTextureToTexture=function(R,j,it=null,rt=null,K=0,yt=null){yt===null&&(K!==0?(Pc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=K,K=0):yt=0);let bt,Et,Ut,Jt,ne,Kt,we,Ue,Ye;const Xe=R.isCompressedTexture?R.mipmaps[yt]:R.image;if(it!==null)bt=it.max.x-it.min.x,Et=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,ne=it.min.y,Kt=it.isBox3?it.min.z:0;else{const mn=Math.pow(2,-K);bt=Math.floor(Xe.width*mn),Et=Math.floor(Xe.height*mn),R.isDataArrayTexture?Ut=Xe.depth:R.isData3DTexture?Ut=Math.floor(Xe.depth*mn):Ut=1,Jt=0,ne=0,Kt=0}rt!==null?(we=rt.x,Ue=rt.y,Ye=rt.z):(we=0,Ue=0,Ye=0);const xe=le.convert(j.format),Zt=le.convert(j.type);let $e;j.isData3DTexture?(U.setTexture3D(j,0),$e=F.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(U.setTexture2DArray(j,0),$e=F.TEXTURE_2D_ARRAY):(U.setTexture2D(j,0),$e=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,j.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,j.unpackAlignment);const Ee=F.getParameter(F.UNPACK_ROW_LENGTH),yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Qe=F.getParameter(F.UNPACK_SKIP_PIXELS),Fn=F.getParameter(F.UNPACK_SKIP_ROWS),Ia=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ne),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const ke=R.isDataArrayTexture||R.isData3DTexture,ln=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const mn=Yt.get(R),Cn=Yt.get(j),wn=Yt.get(mn.__renderTarget),os=Yt.get(Cn.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let oa=0;oa<Ut;oa++)ke&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,K,Kt+oa),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(j).__webglTexture,yt,Ye+oa)),F.blitFramebuffer(Jt,ne,bt,Et,we,Ue,bt,Et,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Yt.has(R)){const mn=Yt.get(R),Cn=Yt.get(j);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,qc),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bl);for(let wn=0;wn<Ut;wn++)ke?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,K,Kt+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,K),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Cn.__webglTexture,yt,Ye+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Cn.__webglTexture,yt),K!==0?F.blitFramebuffer(Jt,ne,bt,Et,we,Ue,bt,Et,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D($e,yt,we,Ue,Ye+wn,Jt,ne,bt,Et):F.copyTexSubImage2D($e,yt,we,Ue,Jt,ne,bt,Et);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?R.isDataTexture||R.isData3DTexture?F.texSubImage3D($e,yt,we,Ue,Ye,bt,Et,Ut,xe,Zt,Xe.data):j.isCompressedArrayTexture?F.compressedTexSubImage3D($e,yt,we,Ue,Ye,bt,Et,Ut,xe,Xe.data):F.texSubImage3D($e,yt,we,Ue,Ye,bt,Et,Ut,xe,Zt,Xe):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,we,Ue,bt,Et,xe,Zt,Xe.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,we,Ue,Xe.width,Xe.height,xe,Xe.data):F.texSubImage2D(F.TEXTURE_2D,yt,we,Ue,bt,Et,xe,Zt,Xe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ee),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ia),yt===0&&j.generateMipmaps&&F.generateMipmap($e),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,j,it=null,rt=null,K=0){return Pc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,it,rt,K)},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){V=0,L=0,I=null,Ct.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const{sin:de,cos:Mr,PI:wi,max:po,min:Dl,floor:w3}=Math,nS=2*wi,rm=o=>Dl(1,po(0,o)),me=(o,e,i)=>{const r=rm((i-o)/(e-o));return r*r*(3-2*r)},qn=o=>o-w3(o),je=o=>qn(7317*de(o*71.31+2.387));function kn(o,e,i,r,l,c,d){o.strokeStyle=d,o.lineWidth=c,o.beginPath(),o.moveTo(e,i),o.lineTo(r,l),o.stroke()}function zn(o,e,i,r,l,c,d=0){o.beginPath(),o.ellipse(e,i,r,l,0,0,nS),d?(o.strokeStyle=c,o.lineWidth=d,o.stroke()):(o.fillStyle=c,o.fill())}function Rn(o,e,i,r,l,c){o.save(),o.translate(e,i),o.scale(r,l);const d=o.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,c),d.addColorStop(1,"transparent"),o.fillStyle=d,o.fillRect(-1,-1,2,2),o.restore()}const Fc=new IE([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([o,e])=>new nt(o,e,0)));Fc.arcLengthDivisions=2048;const vr=Fc.getLength(),Sl=vr/22;function ip(o){const e=rm(o/vr);return Fc.getPointAt(e).addScaledVector(Fc.getTangentAt(e),o-e*vr)}function D3(o,e){const i=(e<3?e-3:(e-3)%64.64)*Sl,r=(e-3+64.64)%64.64,l=r>63?r-64.64:r;if(l>-.85&&l<.65&&(o.save(),o.globalAlpha=me(-.85,0,l)*me(.65,.08,l),o.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),Rn(o,1804,865,29,52,"#ffc16e"),o.restore()),i<0||i>vr*2.12+2)return;o.save(),o.beginPath(),o.moveTo(20,760),o.lineTo(1760,760),o.lineTo(1803,835),o.lineTo(1812,886),o.lineTo(1860,1020),o.lineTo(20,1020),o.clip();const c=(1.12*vr-128)/22;for(let h=23;h>=0;h--){const m=h===0?78:h===1?50:c,g=i-(h===0?39:h===1?103:128+(h-1.5)*c);if(g<-m||g>vr+m)continue;const v=ip(g-m*.34),p=ip(g+m*.34);o.save(),o.translate((v.x+p.x)/2,(v.y+p.y)/2),o.rotate(Math.atan2(v.y-p.y,v.x-p.x)),o.translate(-m/2,-1),o.fillStyle="#181c25",o.fillRect(0,-5,m+.6,4);for(let _=0;_<4;_++)zn(o,m*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(o.fillStyle="#241d21",o.fillRect(1,-15,m-2,11),o.fillStyle="#36323a",o.fillRect(1,-16,m-2,2),kn(o,2,-16,m-2,-16,.9,"#efc69a"),h>=2){for(let _=0;_<10;_++){const S=5+_*7.5;o.fillStyle=je(h*19+_)>.33?"#e1ae6a":"#765342",o.fillRect(S,-13,5,6),o.fillStyle="#593727",o.fillRect(S+2,-13,.7,6)}kn(o,2,-5,m-2,-5,.8,"#b3906b"),h===23&&Rn(o,1,-7,7,6,"#ff5422")}else if(!h){o.fillStyle="#161a22",o.fillRect(2,-17,56,13),o.fillRect(58,-21,18,16),o.fillRect(9,-25,5,10),o.fillRect(7,-26,9,3),o.fillStyle="#efbb77",o.fillRect(64,-18,6,6);for(let _=0;_<3;_++)zn(o,17+_*11,-5,5,5,"#574948",1);Rn(o,2,-10,11,6,"#ffe1aa")}o.restore()}o.restore();const d=o.createLinearGradient(100,0,350,0);if(d.addColorStop(0,"black"),d.addColorStop(1,"transparent"),o.save(),o.globalCompositeOperation="destination-out",o.fillStyle=d,o.fillRect(0,700,350,380),o.restore(),i>12&&i<vr+3.4*Sl)for(let h=0;h<46;h++){const m=3.4*qn(h/46+e/3.4);if(m*Sl>i-12||i-12-m*Sl>vr)continue;const g=ip(i-12-m*Sl);o.save(),o.globalAlpha=.55*(1-m/3.4)*me(115,330,g.x),Rn(o,g.x-10*m-m*m*(3+2*de(e*.95)),g.y-25-26*m+de(h*3)*m*4,9+m*15,6+m*10,"#fff9ed"),o.restore()}}function sm(o,e,i,r,l){o.save(),o.translate(e,i),o.rotate(.7+de(l)*1.25),o.scale(r,r*(.13+.87*Math.abs(Mr(l*.73)))),o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(0,-.76,1,0),o.quadraticCurveTo(.2,.72,-1,0),o.fillStyle=Mr(l*.73)>0?"#f0ba59":"#b27632",o.fill(),kn(o,-1,0,.8,0,.06,"#fff1b5"),o.restore()}const U3=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function N3(o,e){o.save(),o.clip(U3),Rn(o,925-520*qn(e/17),490,137,119,"rgba(29,55,91,.17)"),o.restore(),D3(o,e);for(let i=0;i<56;i++){const r=i%3,l=2200*qn(je(i)-e*[1,3,7][r]/2200)-140,c=[375,715,1015][r]+je(i+21)*122+14*de(e*.35+i);Rn(o,l,c,120+je(i)*146,30+45*je(i+9),"rgba(209,228,252,"+(.06+.09*(1+de(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const r=qn(e/13+i*.51);o.globalAlpha=de(wi*r),sm(o,1e3-80*r+18*de(e+i),452+r*202,5,e+i)}o.globalAlpha=1,Rn(o,917+55*de(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*de(e))+")");for(let i=0;i<38;i++)zn(o,1130+je(i)*435+de(i+e)*10,440*qn(je(i+5)-e*.024),.7+L3(i),1,"rgba(255,245,205,.52)")}function L3(o){return je(o+118)}function iS(o,e,i){const r=i?e%23:e%29,l=r-(i?r<6?3.2:r<14?10:18:r<10?5.6:r<19?14:25),c=me(0,i?.09:.075,l)*me(i?.28:.245,.115,l);if(!c)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,m,g,v,p]of d)o.save(),o.translate(h,m),o.rotate(p),o.beginPath(),o.moveTo(-g,0),o.quadraticCurveTo(0,-v*2.7,g,0),o.quadraticCurveTo(0,v*(-2.7+5*c),-g,0),o.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",o.fill(),o.beginPath(),o.moveTo(-g,0),o.quadraticCurveTo(0,v*(-2.2+4*c),g,0),o.lineWidth=i?1.35:h>1120?1.3:2.2,o.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",o.stroke(),o.restore()}const O3=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function P3(o,e){const i=e%14,r=me(.3,4,i),l=me(4,12,i),c=788+47*de(3*r*wi)*(1-r)-141*l,d=233+481*r+46*l;if(o.save(),o.globalAlpha=me(.3,1,i)*me(12,11,i),i>=4){o.clip(O3);for(const m of[0,.42]){const g=(i-4-m)/2.4;g>0&&g<1&&(o.save(),o.globalAlpha=.75*(1-g),zn(o,788,714,72*g,22*g,"#fff3c9",1.9),zn(o,788,716,72*g,22*g,"#31556da0",1.3),o.restore())}}o.translate(c,d);const h=me(3.75,4.16,i);h>0&&zn(o,1,3,16*h,3,"#24364799"),o.scale(1,1-.34*h),sm(o,0,0,17,Dl(4,i)*2.25+.17*de(i*1.8)),o.restore()}function z3(o,e){P3(o,e),iS(o,e,!0);for(const i of[!1,!0]){o.save(),o.translate(i?1393:1540,i?925:276),o.rotate(i?.12:.18);const r=i?108:107,l=i?48:24;for(let c=0;c<84;c++){const d=nS*(c/84+e/(i?-32:12)),h=r*Mr(d),m=l*de(d);if(i&&h<12&&h>-38&&m<-25||!i&&m<0&&Math.abs(h)<88)continue;const g=(e+5.7-(i?.32:0))%6;if(g<1.2){const p=Mr(d-(1.72-g*1.86));p>.948&&(o.save(),o.globalAlpha=me(.948,1,p)*de(wi*g/1.2),kn(o,h*.95,m*.95,h*1.05,m*1.05,4,"#dbffff"),Rn(o,h,m,13,8,"#72f4ff"),o.restore())}const v=c%7===0?.88:.951;kn(o,h*v,m*v,h,m,c%7?1.1:2.4,c%7?"#88e8fcbb":"#efffff"),c%28===0&&Rn(o,h,m,16,11,"#91efff")}if(i){const c=qn(e/7);o.globalAlpha=.65*de(c*wi),zn(o,0,0,r*c,l*c,"#adfcff",2)}o.restore()}Rn(o,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*de(e*.91))+")");for(let i=0;i<2;i++){const r=qn((e-i*.26)/8.8)*3.5;r<1&&(o.globalAlpha=.7*de(r*wi),zn(o,738,505,96*r,23*r,"#fff2ca",1.5),o.globalAlpha=1)}Rn(o,521,577,14,26,"rgba(255,236,176,"+(.2+.15*de(e))+")")}const aS=o=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+o+".png",e},Hc=aS("prince89"),rS=aS("guestSource"),I3=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let gr;function B3(o){if(!gr){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});F3(i);const r=i.getImageData(0,0,440,587);for(let h=0;h<r.data.length;h+=4){const[m,g,v]=[r.data[h],r.data[h+1],r.data[h+2]];v>155&&g>140&&v-m>18&&(r.data[h+3]=0)}i.putImageData(r,0,0),gr=document.createElement("canvas"),gr.width=440,gr.height=670;const l=gr.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const m=h-220,g=378-.31*m,v=178-.135*m;l.drawImage(e,h,0,1,165,h,v-165,1,165),l.drawImage(e,h,165,1,200,h,v,1,g-v),l.drawImage(e,h,365,1,222,h,g,1,222)}const c=document.createElement("canvas");c.width=440,c.height=670;const d=c.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const m=.135*Dl(0,h-330);d.drawImage(gr,0,h,440,1,m,h,440,1)}gr=c}o.drawImage(gr,1377,466,286,381*670/587)}function F3(o){o.save(),o.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");o.clip(e),o.drawImage(Hc,0,0,440,587),o.restore(),o.clip(I3,"evenodd"),o.drawImage(rS,0,0,440,587),o.strokeStyle="rgba(38,29,31,.75)",o.lineWidth=4,o.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),o.restore()}const sS=[],co=document.createElement("canvas");function H3(o){if(co.width===540||!o.naturalWidth)return;co.width=540,co.height=590;const e=co.getContext("2d",{willReadFrequently:!0});e.drawImage(o,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),r=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],c=new Float32Array(r),d=[];for(let h=0;h<590;h++)for(let m=0;m<540;m++)r[(h*540+m)*4+3]=0;for(const[h,m,g,v,p]of l){const _=Mr(p),S=de(p);for(let E=po(1,m-g-v);E<Dl(589,m+g+v);E++)for(let A=po(1,h-g-v);A<Dl(539,h+g+v);A++){const M=A-h,y=E-m,z=Math.pow(Math.abs((M*_+y*S)/g),4)+Math.pow(Math.abs((y*_-M*S)/v),4);if(z>2.65)continue;const P=(E*540+A)*4;r[P+3]===0&&d.push(P),r[P+3]=po(r[P+3],255*me(2.65,1,z))}}for(const h of d){const m=Math.floor(h/2160),g=h/4%540,v=(m*540+(m>470?328:g>260?207:109))*4;for(let p=0;p<3;p++)c[h+p]=r[v+p]}for(let h=0;h<130;h++)for(const m of d)for(let g=m;g<m+3;g++){const v=(c[g-4]+c[g+4]+c[g-2160]+c[g+2160])*.25;c[g]+=1.88*(v-c[g])}for(const h of d)for(let m=0;m<3;m++)r[h+m]=c[h+m]+(je(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,m,g,v]of[[1466,476,84,84],[1334,629,181,63]]){const p=document.createElement("canvas");p.width=g,p.height=v;const _=p.getContext("2d",{willReadFrequently:!0});_.drawImage(o,h,m,g,v,0,0,g,v);const S=_.getImageData(0,0,g,v);for(let E=0;E<g*v;E++){const A=E*4,M=((m-120+Math.floor(E/g))*540+h-1200+E%g)*4;S.data[A+3]=r[M+3]*me(9,43,r[M+2]-S.data[A+2])}_.putImageData(S,0,0),sS.push(p)}}function Mx(o,e,i,r,l){o.save(),o.translate(e,i),o.scale(r,r),o.rotate(-.24);const c=me(-.55,.28,Mr(l*.153)),d=de(l)*.79*c+.36+.12*(1-c);for(const h of[-1,1]){o.save(),o.scale(h,1),o.rotate(.1*Mr(l));const m=-d*.48;o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(.18,m*.8,.5,m);for(let v=1;v<=6;v++)o.quadraticCurveTo(.54-v*.045,m+v*.026+.018,.51-v*.045,m+v*.019);o.quadraticCurveTo(.1,.12,0,.06);const g=o.createLinearGradient(0,0,.43,m);g.addColorStop(0,h===1?"#fae2c3":"#c99e76"),g.addColorStop(1,"#fffdf5"),o.fillStyle=g,o.fill(),o.strokeStyle="#fff7dc",o.lineWidth=.009,o.stroke(),o.restore()}o.fillStyle="#fff7e1",o.beginPath(),o.moveTo(-.23,.12),o.lineTo(-.19,.2),o.lineTo(.07,.03),o.fill(),zn(o,0,.03,.12,.054,"#fff7e9"),zn(o,.106,-.015,.042,.04,"#fff8ee"),kn(o,.14,-.018,.184,-.012,.016,"#d39a54"),o.restore()}function G3(o,e,i,r,l,c,d,h){const m=d%16,g=(h%13-3.1)/.85;if(g>0&&g<1){o.save(),o.globalAlpha=de(wi*g);const v=1085+37*g,p=683-43*g;kn(o,v-3,p+4,v+3,p-4,1.7,"#fff5c9"),Rn(o,v,p,9,6,"#ffe19a"),o.restore()}(e%29<l||e%29>l+.26)&&iS(o,e,!1),co.width===540&&o.drawImage(co,1200,120),sS.forEach((v,p)=>{const _=qn(c/(10+p*3)+(p?.77:.59));o.save(),o.globalAlpha=me(0,.14,_)*me(1,.81,_)*(1-i*me(390,460,_*855)),o.translate(1435+105*de(_*6+p)+p*68,855*_),o.rotate(1.15*de(_*8+p));const S=Mr(_*17);o.scale(.94,p===0?.1+.9*Math.abs(S):.79+.21*S),p===0&&S<0&&(o.globalAlpha*=1-.36*me(0,.25,-S)),o.drawImage(v,-v.width/2,-v.height/2),o.restore()});for(let v=0;v<5;v++){let p=qn((c+1.4*v)/8.7);o.globalAlpha=de(p*wi)*.94;const _=v<2?420+132*v+95*de(5*p+v):1210+68*v+p*150+60*de(5*p+v);i&&_>1360&&p>.35&&p<.8&&(o.globalAlpha*=1-i),sm(o,_,-12+1140*p,15+v*4,c*1.7+v)}o.globalAlpha=1;for(let v=0;v<7;v++){const p=qn(d/12.4+v/7);o.globalAlpha=me(0,.12,p)*me(1,.87,p)*(1-i*.78*me(340,440,490-460*p)),Mx(o,1302+363*p+74*de(v*8+p*2),465+v*9-498*p-52*de(4*p+v),[38,64,49,85,46,58,36][v],v*3+11*d-3.45*de(3.1*d+v))}if(!r&&m>2&&m<3&&(o.globalAlpha=.78*de(wi*(m-2))*(1-me(0,.45,i)),Mx(o,1970-530*(m-2),345-375*(m-2),246,d*11)),o.globalAlpha=1,!i&&m>7&&m<9){const v=(m-7)/2;o.globalAlpha=de(v*wi)*.65,Rn(o,1110,606+65*v,19,13,"#fff4b6"),o.globalAlpha=1}if(i>0&&Hc.naturalWidth){if(o.save(),o.translate(1534,707),o.rotate(-.31),o.globalAlpha=i*.74,zn(o,0,2,56,3,"rgba(16,20,30,.35)"),o.restore(),o.save(),o.globalAlpha=me(.12,.81,i),i<1){o.beginPath();for(let v=0;v<2;v++)for(let p=0;p<=60;p++){const _=5*(v?60-p:p);o.lineTo(1372+_,702+(v?1:-1)*(i*(v?215:340)+8*de(_*.17)+5*de(_*.47)))}o.clip()}rS.naturalWidth?B3(o):o.drawImage(Hc,1377,466,286,381),o.restore()}}function V3(o,e,i,r,l,c,d){const h=e%19,m=h>4&&h<4.85&&r<0?de((h-4)*3.69)**2:0,g=e%6.7;if(g<1.2){const p=po(0,g-.82)**2;zn(o,1075-160*p,356+1490*p,2,1+g*3,"#bef2ffb3")}m&&(o.globalAlpha=m,Rn(o,636,91,520,275,"#a3dcffab"),Rn(o,1070,366,120,80,"#a4e6ff88"),kn(o,711,992,910,858,3,"#c9efff"),o.globalAlpha=1);for(let p=0;p<(d?100:240);p++){const _=p<9?i:p<125?.85*i+.15*e:.68*i+.32*e,E=qn(_*(.45+.5*je(p+3))+je(p+7))*1250-80,A=2100*je(p)-200+E*.215;if(A>1100&&A<1490&&E<405)continue;const M=me(1300,1690,A)*me(550,930,E),y=me(.13,.79,M*l);if(y>=1)continue;const z=p<9?3.4:1.1,P=((p<9?118:59)*c+2)*(1-y);kn(o,A,E,A-P*.215,E-P,z,M>.4?"#ffd6936a":p<9?"#cce6ff8c":"#c3e2ff48"),p<9&&c<.65&&zn(o,A,E,3.6,6.3,"#dcfaffae",1.3)}for(let p=0;p<12;p++){const _=qn(i*1.52+je(p)),S=p===0?737:p===1?862:560+405*je(p+12),E=p===0?610:p===1?323:655-(S-560)*.85+210*(je(p+27)-.5);if(_<.53){const A=(.53-_)*560;kn(o,E-A*.215-5,S-A-22,E-A*.215,S-A,1.4,"#c9eaff85");continue}if(o.globalAlpha=(1-_)*1.55,zn(o,E,S,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),p<2){const A=(_-.53)*46;for(const M of[-1,1])kn(o,E+M*A,S-1,E+M*A+7,S-1,2.2,"#ffcf8c"),kn(o,E+M*A-4,S+2,E+M*A+4,S+2,2,"#362b36")}o.globalAlpha=1}const v=i%5.6-1;if(v>0&&v<1.83){const p=me(0,1.38,v),_=po(0,v-1.38),S=1009-30*p+_*10,E=735+47*p+_*_*704;o.save(),o.globalAlpha=me(0,.6,v)*me(1.83,1.64,v),zn(o,S,E,3.5,5+_*13,"#263346"),zn(o,S-1,E-2,1.8,3,"#caecff"),o.restore()}if(r>.32&&r<1.84){const p=me(.32,1.86,r),_=1615+39*p,S=678+185*p;o.globalAlpha=me(.32,.54,r)*me(1.84,1.53,r),zn(o,_,S,4,9,"#a0bedb",1.5),Rn(o,_+1,S+4,6,6,r>1?"#ffb245":"#fff"),o.globalAlpha=1}Rn(o,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let p=0;p<15;p++){const _=qn(e*(.7+je(p)*.5)+je(p)),S=1490+je(p)*276+95*_,E=1010-(S-1490)*.52-_*90;o.globalAlpha=de(wi*_)*(.45+l*.5),kn(o,S,E,S+2+l*15,E-5-l*19,1+je(p)*2,"#ffb44e")}if(o.globalAlpha=1,l>0){o.save(),o.globalAlpha=l;for(let p=0;p<19;p++){const _=qn(e*1.45+je(p)),S=de(wi*_),E=1485+205*je(p+23),A=1017-(E-1485)*.52,M=35+S*(45+125*je(p+6)),y=M*(.26+.76*je(p)),z=28*de(e*9+p*2);o.beginPath(),o.moveTo(E,A),o.bezierCurveTo(E+M*.35,A-5-z,E+M*.47,A-y*.86+z,E+M,A-y),o.bezierCurveTo(E+M*.51,A-y*.76+z,E+M*.48,A+19-z,E,A),o.fillStyle=p%3?"#ff721fb0":"#ffda74bb",o.fill(),o.strokeStyle="#ffde8ca6",o.lineWidth=1.6,o.stroke()}for(let p=0;p<33;p++){const _=qn(e*1.32+je(p)),S=1502+280*je(p+44)+90*_,E=1020-(S-1500)*.47-180*_;kn(o,S,E,S+10,E-13,2,"#ffc46adc")}for(let p=0;p<12;p++)Rn(o,1650+p*14+de(e*6+p)*23,900-p*27,45,80,"#fff1d637");kn(o,804,932,921,853,4,"#ffdc85");for(let p=0;p<30;p++){const _=715+p*9,S=803-p*5+12*de(p+e*3);kn(o,S,_,S+47*je(p),_,3,"#ffab5759")}o.restore()}}class X3{constructor(){Xt(this,"canvas",document.createElement("canvas"));Xt(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));Xt(this,"texture",new Zx(this.canvas));Xt(this,"guest",!1);Xt(this,"p",0);Xt(this,"t",0);Xt(this,"rain",0);Xt(this,"speed",1);Xt(this,"power",0);Xt(this,"age",-1);Xt(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));Xt(this,"last",-2);Xt(this,"quietUntil",0);Xt(this,"leaves",0);Xt(this,"birds",0);Xt(this,"breeze",0);Xt(this,"dawnActive",!1);Xt(this,"lastGuestToggle",-1/0);Xt(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=$n}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}trigger(e){if(e==="mingfei"&&Hc.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const r=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=r&&l<r+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):!1}draw(e,i,r){this.t+=i;const l=this.reduced.matches,c=innerWidth<700;this.p=l?Number(this.guest):rm(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=e==="mingfei",this.dawnActive&&!l&&(this.leaves+=i*(1-me(.52,1,this.p)),this.birds+=i*(1-.966*me(.26,.78,this.p)),this.breeze+=i*(1-.87*me(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=me(1.23,1.59,d)*me(3.21,1.76,d),this.speed=1-.88*me(.35,1.1,d)*me(3.6,2.32,d),this.rain+=i*this.speed,this.t-this.last<1/(c?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const h=this.c,m=l?0:this.t;h.clearRect(0,0,1920,1088),h.save(),e==="academy"&&N3(h,l?11:m),e==="courtyard"&&z3(h,m),e==="mingfei"&&(r==null?void 0:r.naturalWidth)===1920&&H3(r),e==="mingfei"&&G3(h,m,this.p,c,this.skipBlink,l?0:this.leaves,l?0:this.birds,l?0:this.breeze),e==="zihang"&&!l&&V3(h,m,this.rain,d<0&&m<this.quietUntil?5:d,this.power,this.speed,c),h.restore(),this.texture.needsUpdate=!0}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function ap(o,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(o*e)))}function wc(o){return o==="dawn"?1:o==="rain_fire"?2:0}class k3{constructor(e,i){Xt(this,"container");Xt(this,"renderer");Xt(this,"scene");Xt(this,"camera");Xt(this,"quadMat");Xt(this,"loader",new XE);Xt(this,"cache",new Map);Xt(this,"pending",new Map);Xt(this,"disposed",!1);Xt(this,"rescue");Xt(this,"fallbackColor");Xt(this,"fallbackDepth");Xt(this,"disposables",[]);Xt(this,"rafId",0);Xt(this,"clock",new qE);Xt(this,"pointerTarget",new Ae(0,0));Xt(this,"pointerSmooth",new Ae(0,0));Xt(this,"dragOffset",new Ae(0,0));Xt(this,"isDragging",!1);Xt(this,"lastDrag",{x:0,y:0});Xt(this,"currentConfig");Xt(this,"transitionProgress",1);Xt(this,"transitionDuration",1.35);Xt(this,"art",new X3);Xt(this,"oldLayer",new Zx(document.createElement("canvas")));Xt(this,"focusSmooth",new Ae(.64,.56));Xt(this,"lastFrame",0);Xt(this,"animate",()=>{this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),r=this.currentConfig.id;this.art.draw(r,i,this.quadMat.uniforms.uTexCurr.value.image),Ci.ambience(r,this.art.t,this.art.guest,this.art.flashAllowed),Ci.storm(r==="zihang",this.art.speed,this.art.power),this.quadMat.uniforms.uMode.value=r==="courtyard"?3:wc(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const l=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,l),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const c=new Ae(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);r==="mingfei"&&innerWidth/innerHeight<.8&&(c.x+=this.art.p*.05),this.focusSmooth.copy(c);const d=sc.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),h=sc.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(d,h),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.rescue){const m=this.quadMat.uniforms.uTexCurr.value.image;m!=null&&m.naturalWidth&&(this.rescue.canvas.style.objectPosition=c.x*100+"% 50%",this.rescue.drawImage(m,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const r=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new C3({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(ap(r,l)),this.renderer.setSize(r,l),this.renderer.outputColorSpace=Jn,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=$n,this.disposables.push(this.oldLayer),this.scene=new LE,this.camera=new Kx(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new Z_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=Jn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new Z_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.quadMat=new Pa({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:r/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:wc(i.mood)},uMoodPrev:{value:wc(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new Ae(0,0)},uFocus:{value:new Ae(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new Ae},uAwaken:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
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
      `});const c=new Pl(2,2),d=new na(c,this.quadMat);this.scene.add(d),this.disposables.push(c,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,r){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const c=this.pending.get(e.id);if(c){c.push(()=>{const _=this.cache.get(e.id);_?i==null||i(_):r==null||r()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const _ of d)_()};let m=null,g=null,v=1920/1088;const p=()=>{if(!m||!g)return;const _={color:m,depth:g,aspect:v};this.cache.set(e.id,_),h(),i==null||i(_)};this.loader.load(e.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=Jn,_.minFilter=_r,_.magFilter=$n,_.anisotropy=8,_.wrapS=Gi,_.wrapT=Gi;const S=_.image;S!=null&&S.width&&(S!=null&&S.height)&&(v=S.width/S.height),m=_,this.disposables.push(_),p()},void 0,()=>{this.disposed||(h(),r==null||r())}),this.loader.load(e.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=wa,_.minFilter=$n,_.magFilter=$n,_.wrapS=Gi,_.wrapT=Gi,g=_,this.disposables.push(_),p()},void 0,()=>{g=this.fallbackDepth,p()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=wc(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const i=this.oldLayer.image.getContext("2d");i.clearRect(0,0,1920,1088),i.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.reset(),this.loadSceneAssets(e,r=>{this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=r.color,this.quadMat.uniforms.uDepthCurr.value=r.depth,this.quadMat.uniforms.uImgAspectCurr.value=r.aspect)})}triggerAwaken(){return this.art.trigger(this.currentConfig.id)}bindEvents(){const e=this.renderer.domElement,i=p=>{const _=e.getBoundingClientRect(),S=(p.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((p.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(S,E),this.isDragging){const A=(p.clientX-this.lastDrag.x)/Math.max(1,_.width),M=-(p.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:p.clientX,y:p.clientY},this.dragOffset.x=sc.clamp(this.dragOffset.x+A*2.2,-.85,.85),this.dragOffset.y=sc.clamp(this.dragOffset.y+M*1.8,-.6,.6)}},r=p=>{this.isDragging=!0,this.lastDrag={x:p.clientX,y:p.clientY}},l=()=>{this.isDragging=!1},c=()=>{document.hidden&&Ci.ambience("",0,!1,!1)};document.addEventListener("visibilitychange",c);const d=()=>{const p=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==ap(p,_)&&this.renderer.setPixelRatio(ap(p,_)),this.renderer.setSize(p,_),this.quadMat.uniforms.uAspect.value=p/_},h=this.renderer.domElement,m=()=>{if(this.rescue)return;const p=document.createElement("canvas");p.width=1920,p.height=1088,p.style.objectFit="cover";const _=p.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,h.style.display="none",this.container.appendChild(p))},g=()=>{var p;(p=this.rescue)==null||p.canvas.remove(),this.rescue=void 0,h.style.display=""};h.addEventListener("webglcontextlost",m),h.addEventListener("webglcontextrestored",g),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",r),window.addEventListener("pointerup",l);const v=new ResizeObserver(d);v.observe(this.container),window.addEventListener("resize",d),this.disposables.push({dispose:()=>{h.removeEventListener("webglcontextlost",m),h.removeEventListener("webglcontextrestored",g),g(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",r),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",c),v.disconnect(),window.removeEventListener("resize",d)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();Ci.ambience("",0,!1,!1),Ci.storm(!1,1,0),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function q3(){const o=An.useRef(null),e=An.useRef(null),[i,r]=An.useState("academy"),[l,c]=An.useState("mingfei"),d=An.useRef(0),[h,m]=An.useState(""),[g,v]=An.useState(!1),[p,_]=An.useState(!1),[S,E]=An.useState(!1);An.useEffect(()=>{const L=o.current;if(!L)return;const I=new k3(L,Ed);return I.preloadScenes([Td,Ws.mingfei.scene,Ws.zihang.scene]),e.current=I,()=>{I.dispose(),e.current=null}},[]);const A=An.useCallback((L,I=!1)=>{const D=e.current;if(!D)return;const C=++d.current;m("正在载入场景…"),D.whenReady(L,H=>{if(!(d.current!==C||e.current!==D)){if(!H){m("画面未载入，请重新点击。");return}if(m(""),_(!1),E(!1),D.transitionTo(L),L.id==="academy"||L.id==="courtyard")r(L.id);else if(r("character"),c(L.id),I){Ci.playSceneTransition(L.id);return}Ci.playPortalChime()}})},[]),M=An.useCallback(()=>A(Ws[l].scene),[A,l]),y=An.useCallback(()=>A(Td),[A]),z=An.useCallback(()=>A(Ed),[A]),P=An.useCallback(()=>{const L=e.current;!L||i!=="character"||!L.triggerAwaken()||(E(L.guest),L.guest&&Ci.playAwakenChord(l))},[l,i]),N=An.useCallback(L=>{L===l&&i==="character"?P():A(Ws[L].scene,!0)},[l,P,i,A]);An.useEffect(()=>{const L=I=>{if(I.target instanceof HTMLInputElement||I.target instanceof HTMLTextAreaElement)return;if(I.repeat){I.preventDefault();return}const D=I.key.toLowerCase();if(D==="m"){v(Ci.toggle());return}if(D==="h"){_(C=>!C);return}if(I.key==="Escape"){p?_(!1):i==="character"?y():i==="courtyard"&&z();return}if(!(I.target instanceof HTMLButtonElement&&(D==="enter"||D===" "&&i!=="character"))){if(i!=="character"){I.key==="Enter"&&(I.preventDefault(),i==="academy"?y():M());return}if(I.key==="1"||I.key==="2"){const C=bd[Number(I.key)-1];C&&N(C)}else(I.key===" "||I.code==="Space")&&(I.preventDefault(),P())}};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[M,y,z,N,P,i,p]);const q=Ws[l],V=i==="academy"?Ed:i==="courtyard"?Td:q.scene;return Rt.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":V.id,"data-guest":String(S),style:{"--accent":V.accentHex,"--secondary":V.secondaryHex,"--scrim-rgb":V.scrimRgb},children:[Rt.jsx("div",{ref:o,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Rt.jsx("div",{className:"editorial-scrim","data-zen":String(p),"aria-hidden":"true"}),Rt.jsxs("div",{className:"editorial-layer","data-zen":String(p),children:[Rt.jsxs("header",{className:"top-bar",children:[Rt.jsx("div",{className:"top-left",children:i!=="academy"?Rt.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?y:z,children:[Rt.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Rt.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Rt.jsx("kbd",{children:"Esc"})]}):Rt.jsx("span",{className:"motto-mark",children:Yr.latinMotto})}),Rt.jsxs("div",{className:"top-right",children:[Rt.jsxs("button",{type:"button",className:"ghost-link","data-active":String(g),onClick:()=>v(Ci.toggle()),children:[Rt.jsx("span",{children:g?"声景 · 鸣响":"声景"}),Rt.jsx("kbd",{children:"M"})]}),Rt.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{Ci.playUiTick(),_(!0)},children:[Rt.jsx("span",{children:"纯净观赏"}),Rt.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Rt.jsxs("main",{className:"editorial-main fade-reveal",children:[Rt.jsxs("div",{className:"crest-eyebrow",children:[Rt.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Rt.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Rt.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Rt.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Rt.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Rt.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Rt.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Rt.jsx("span",{children:Yr.eyebrow})]}),Rt.jsx("h1",{className:"hero-title",children:Yr.titleZh}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:Yr.subtitleZh})]}),Rt.jsx("p",{className:"hero-lead",children:Yr.lead}),Rt.jsx("dl",{className:"facts-strip",children:Yr.facts.map(L=>Rt.jsxs("div",{className:"fact-item",children:[Rt.jsxs("dt",{children:[L.index," · ",L.label]}),Rt.jsx("dd",{children:L.value})]},L.index))}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:y,children:[Rt.jsx("span",{children:Yr.enterCta}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Rt.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Rt.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Rt.jsx("h1",{className:"hero-title",children:"诺玛"}),Rt.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>M(),children:[Rt.jsx("span",{children:"步入言灵人物志"}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Rt.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Rt.jsxs("div",{className:"char-meta-eyebrow",children:[Rt.jsx("span",{children:q.chapterLabel}),Rt.jsx("span",{className:"sep",children:"/"}),Rt.jsxs("span",{className:"accent-text",children:[q.bloodlineLabel," · 「",q.yanlingName,"」"]})]}),Rt.jsxs("div",{className:"char-heading-block",children:[Rt.jsx("span",{className:"ghost-index","aria-hidden":"true",children:q.order}),Rt.jsx("h1",{className:"hero-title char-title",children:q.nameZh}),Rt.jsxs("p",{className:"char-en",children:[q.nameEn," · ",q.yanlingCode]})]}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:q.sceneTitle})]}),Rt.jsxs("blockquote",{className:"char-quote",children:["“",q.quote,"”"]}),Rt.jsx("p",{className:"char-lore",children:q.loreNote}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:P,children:[Rt.jsx("span",{children:l==="mingfei"?S?"送别路鸣泽":"唤出小恶魔":q.awakenLabel}),Rt.jsx("kbd",{children:"Space"})]})})]},q.id),Rt.jsx("footer",{className:"bottom-bar",children:i==="academy"?Rt.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Rt.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Rt.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[bd.map((L,I)=>{const D=Ws[L],C=L===l;return Rt.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(C),onClick:()=>N(L),children:[Rt.jsx("span",{className:"tab-idx",children:D.order}),Rt.jsx("span",{className:"tab-name",children:D.nameZh}),Rt.jsxs("span",{className:"tab-yanling",children:["「",D.yanlingName,"」"]}),I<bd.length-1&&Rt.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},L)}),Rt.jsxs("span",{className:"nav-hint",children:["数字键 1–2 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":"空格 君焰"]})]})})]}),h&&Rt.jsx("div",{className:"scene-notice",role:"status",children:h}),p&&Rt.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{Ci.playUiTick(),_(!1)},children:"显示文字 · H"})]})}J1.createRoot(document.getElementById("root")).render(Rt.jsx(An.StrictMode,{children:Rt.jsx(q3,{})}));
