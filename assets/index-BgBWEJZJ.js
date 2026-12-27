var BS=Object.defineProperty;var IS=(a,t,i)=>t in a?BS(a,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[t]=i;var et=(a,t,i)=>IS(a,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var _0={exports:{}},tc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M2;function FS(){if(M2)return tc;M2=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var f in l)f!=="key"&&(c[f]=l[f])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:h,ref:l!==void 0?l:null,props:c}}return tc.Fragment=t,tc.jsx=i,tc.jsxs=i,tc}var E2;function HS(){return E2||(E2=1,_0.exports=FS()),_0.exports}var Ut=HS(),x0={exports:{}},fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T2;function VS(){if(T2)return fe;T2=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),x=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=x&&U[x]||U["@@iterator"],typeof U=="function"?U:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function R(U,j,yt){this.props=U,this.context=j,this.refs=S,this.updater=yt||T}R.prototype.isReactComponent={},R.prototype.setState=function(U,j){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,j,"setState")},R.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function C(){}C.prototype=R.prototype;function b(U,j,yt){this.props=U,this.context=j,this.refs=S,this.updater=yt||T}var z=b.prototype=new C;z.constructor=b,M(z,R.prototype),z.isPureReactComponent=!0;var I=Array.isArray;function w(){}var V={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function D(U,j,yt){var mt=yt.ref;return{$$typeof:a,type:U,key:j,ref:mt!==void 0?mt:null,props:yt}}function q(U,j){return D(U.type,j,U.props)}function ct(U){return typeof U=="object"&&U!==null&&U.$$typeof===a}function W(U){var j={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(yt){return j[yt]})}var K=/\/+/g;function X(U,j){return typeof U=="object"&&U!==null&&U.key!=null?W(""+U.key):j.toString(36)}function B(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(w,w):(U.status="pending",U.then(function(j){U.status==="pending"&&(U.status="fulfilled",U.value=j)},function(j){U.status==="pending"&&(U.status="rejected",U.reason=j)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function F(U,j,yt,mt,Rt){var Yt=typeof U;(Yt==="undefined"||Yt==="boolean")&&(U=null);var zt=!1;if(U===null)zt=!0;else switch(Yt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(U.$$typeof){case a:case t:zt=!0;break;case v:return zt=U._init,F(zt(U._payload),j,yt,mt,Rt)}}if(zt)return Rt=Rt(U),zt=mt===""?"."+X(U,0):mt,I(Rt)?(yt="",zt!=null&&(yt=zt.replace(K,"$&/")+"/"),F(Rt,j,yt,"",function(de){return de})):Rt!=null&&(ct(Rt)&&(Rt=q(Rt,yt+(Rt.key==null||U&&U.key===Rt.key?"":(""+Rt.key).replace(K,"$&/")+"/")+zt)),j.push(Rt)),1;zt=0;var Nt=mt===""?".":mt+":";if(I(U))for(var qt=0;qt<U.length;qt++)mt=U[qt],Yt=Nt+X(mt,qt),zt+=F(mt,j,yt,Yt,Rt);else if(qt=E(U),typeof qt=="function")for(U=qt.call(U),qt=0;!(mt=U.next()).done;)mt=mt.value,Yt=Nt+X(mt,qt++),zt+=F(mt,j,yt,Yt,Rt);else if(Yt==="object"){if(typeof U.then=="function")return F(B(U),j,yt,mt,Rt);throw j=String(U),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return zt}function P(U,j,yt){if(U==null)return U;var mt=[],Rt=0;return F(U,mt,"","",function(Yt){return j.call(yt,Yt,Rt++)}),mt}function k(U){if(U._status===-1){var j=U._result,yt=j();yt.then(function(mt){(U._status===0||U._status===-1)&&(U._status=1,U._result=mt,yt.status===void 0&&(yt.status="fulfilled",yt.value=mt))},function(mt){(U._status===0||U._status===-1)&&(U._status=2,U._result=mt,yt.status===void 0&&(yt.status="rejected",yt.reason=mt))}),U._status===-1&&(U._status=0,U._result=yt)}if(U._status===1)return U._result.default;throw U._result}var at=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function ht(U){var j=V.T,yt={};yt.types=j!==null?j.types:null,V.T=yt;try{var mt=U(),Rt=V.S;Rt!==null&&Rt(yt,mt),typeof mt=="object"&&mt!==null&&typeof mt.then=="function"&&mt.then(w,at)}catch(Yt){at(Yt)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),V.T=j}}function Et(U){var j=V.T;if(j!==null){var yt=j.types;yt===null?j.types=[U]:yt.indexOf(U)===-1&&yt.push(U)}else ht(Et.bind(null,U))}var Zt={map:P,forEach:function(U,j,yt){P(U,function(){j.apply(this,arguments)},yt)},count:function(U){var j=0;return P(U,function(){j++}),j},toArray:function(U){return P(U,function(j){return j})||[]},only:function(U){if(!ct(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return fe.Activity=m,fe.Children=Zt,fe.Component=R,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=b,fe.StrictMode=s,fe.Suspense=p,fe.ViewTransition=_,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,fe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return V.H.useMemoCache(U)}},fe.addTransitionType=Et,fe.cache=function(U){return function(){return U.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(U,j,yt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var mt=M({},U.props),Rt=U.key;if(j!=null)for(Yt in j.key!==void 0&&(Rt=""+j.key),j)!N.call(j,Yt)||Yt==="key"||Yt==="__self"||Yt==="__source"||Yt==="ref"&&j.ref===void 0||(mt[Yt]=j[Yt]);var Yt=arguments.length-2;if(Yt===1)mt.children=yt;else if(1<Yt){for(var zt=Array(Yt),Nt=0;Nt<Yt;Nt++)zt[Nt]=arguments[Nt+2];mt.children=zt}return D(U.type,Rt,mt)},fe.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},fe.createElement=function(U,j,yt){var mt,Rt={},Yt=null;if(j!=null)for(mt in j.key!==void 0&&(Yt=""+j.key),j)N.call(j,mt)&&mt!=="key"&&mt!=="__self"&&mt!=="__source"&&(Rt[mt]=j[mt]);var zt=arguments.length-2;if(zt===1)Rt.children=yt;else if(1<zt){for(var Nt=Array(zt),qt=0;qt<zt;qt++)Nt[qt]=arguments[qt+2];Rt.children=Nt}if(U&&U.defaultProps)for(mt in zt=U.defaultProps,zt)Rt[mt]===void 0&&(Rt[mt]=zt[mt]);return D(U,Yt,Rt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(U){return{$$typeof:f,render:U}},fe.isValidElement=ct,fe.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:k}},fe.memo=function(U,j){return{$$typeof:g,type:U,compare:j===void 0?null:j}},fe.startTransition=ht,fe.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},fe.use=function(U){return V.H.use(U)},fe.useActionState=function(U,j,yt){return V.H.useActionState(U,j,yt)},fe.useCallback=function(U,j){return V.H.useCallback(U,j)},fe.useContext=function(U){return V.H.useContext(U)},fe.useDebugValue=function(){},fe.useDeferredValue=function(U,j){return V.H.useDeferredValue(U,j)},fe.useEffect=function(U,j){return V.H.useEffect(U,j)},fe.useEffectEvent=function(U){return V.H.useEffectEvent(U)},fe.useId=function(){return V.H.useId()},fe.useImperativeHandle=function(U,j,yt){return V.H.useImperativeHandle(U,j,yt)},fe.useInsertionEffect=function(U,j){return V.H.useInsertionEffect(U,j)},fe.useLayoutEffect=function(U,j){return V.H.useLayoutEffect(U,j)},fe.useMemo=function(U,j){return V.H.useMemo(U,j)},fe.useOptimistic=function(U,j){return V.H.useOptimistic(U,j)},fe.useReducer=function(U,j,yt){return V.H.useReducer(U,j,yt)},fe.useRef=function(U){return V.H.useRef(U)},fe.useState=function(U){return V.H.useState(U)},fe.useSyncExternalStore=function(U,j,yt){return V.H.useSyncExternalStore(U,j,yt)},fe.useTransition=function(){return V.H.useTransition()},fe.version="19.3.1",fe}var b2;function tm(){return b2||(b2=1,x0.exports=VS()),x0.exports}var Hn=tm(),y0={exports:{}},ec={},S0={exports:{}},M0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A2;function GS(){return A2||(A2=1,(function(a){function t(B,F){var P=B.length;B.push(F);t:for(;0<P;){var k=P-1>>>1,at=B[k];if(0<l(at,F))B[k]=F,B[P]=at,P=k;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var F=B[0],P=B.pop();if(P!==F){B[0]=P;t:for(var k=0,at=B.length,ht=at>>>1;k<ht;){var Et=2*(k+1)-1,Zt=B[Et],U=Et+1,j=B[U];if(0>l(Zt,P))U<at&&0>l(j,Zt)?(B[k]=j,B[U]=P,k=U):(B[k]=Zt,B[Et]=P,k=Et);else if(U<at&&0>l(j,P))B[k]=j,B[U]=P,k=U;else break t}}return F}function l(B,F){var P=B.sortIndex-F.sortIndex;return P!==0?P:B.id-F.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var h=Date,f=h.now();a.unstable_now=function(){return h.now()-f}}var p=[],g=[],v=1,m=null,_=3,x=!1,E=!1,T=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function b(B){for(var F=i(g);F!==null;){if(F.callback===null)s(g);else if(F.startTime<=B)s(g),F.sortIndex=F.expirationTime,t(p,F);else break;F=i(g)}}function z(B){if(T=!1,b(B),!E)if(i(p)!==null)E=!0,I||(I=!0,ct());else{var F=i(g);F!==null&&X(z,F.startTime-B)}}var I=!1,w=-1,V=5,N=-1;function D(){return M?!0:!(a.unstable_now()-N<V)}function q(){if(M=!1,I){var B=a.unstable_now();N=B;var F=!0;try{t:{E=!1,T&&(T=!1,R(w),w=-1),x=!0;var P=_;try{e:{for(b(B),m=i(p);m!==null&&!(m.expirationTime>B&&D());){var k=m.callback;if(typeof k=="function"){m.callback=null,_=m.priorityLevel;var at=k(m.expirationTime<=B);if(B=a.unstable_now(),typeof at=="function"){m.callback=at,b(B),F=!0;break e}m===i(p)&&s(p),b(B)}else s(p);m=i(p)}if(m!==null)F=!0;else{var ht=i(g);ht!==null&&X(z,ht.startTime-B),F=!1}}break t}finally{m=null,_=P,x=!1}F=void 0}}finally{F?ct():I=!1}}}var ct;if(typeof C=="function")ct=function(){C(q)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,K=W.port2;W.port1.onmessage=q,ct=function(){K.postMessage(null)}}else ct=function(){S(q,0)};function X(B,F){w=S(function(){B(a.unstable_now())},F)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(B){B.callback=null},a.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<B?Math.floor(1e3/B):5},a.unstable_getCurrentPriorityLevel=function(){return _},a.unstable_next=function(B){switch(_){case 1:case 2:case 3:var F=3;break;default:F=_}var P=_;_=F;try{return B()}finally{_=P}},a.unstable_requestPaint=function(){M=!0},a.unstable_runWithPriority=function(B,F){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var P=_;_=B;try{return F()}finally{_=P}},a.unstable_scheduleCallback=function(B,F,P){var k=a.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?k+P:k):P=k,B){case 1:var at=-1;break;case 2:at=250;break;case 5:at=1073741823;break;case 4:at=1e4;break;default:at=5e3}return at=P+at,B={id:v++,callback:F,priorityLevel:B,startTime:P,expirationTime:at,sortIndex:-1},P>k?(B.sortIndex=P,t(g,B),i(p)===null&&B===i(g)&&(T?(R(w),w=-1):T=!0,X(z,P-k))):(B.sortIndex=at,t(p,B),E||x||(E=!0,I||(I=!0,ct()))),B},a.unstable_shouldYield=D,a.unstable_wrapCallback=function(B){var F=_;return function(){var P=_;_=F;try{return B.apply(this,arguments)}finally{_=P}}}})(M0)),M0}var C2;function kS(){return C2||(C2=1,S0.exports=GS()),S0.exports}var E0={exports:{}},si={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w2;function qS(){if(w2)return si;w2=1;var a=tm();function t(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function f(v,m,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===h?h:""+x,children:v,containerInfo:m,implementation:_}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return si.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,si.browser=function(v){return{$$typeof:c,_reason:v}},si.createPortal=function(v,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return f(v,m,null,_)},si.flushSync=function(v){var m=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=_,s.d.f()}},si.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},si.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},si.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var _=m.as,x=g(_,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:x,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:x,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},si.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},si.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,x=g(_,m.crossOrigin);s.d.L(v,_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},si.preloadModule=function(v,m){if(typeof v=="string")if(m){var _=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},si.requestFormReset=function(v){s.d.r(v)},si.unstable_batchedUpdates=function(v,m){return v(m)},si.useFormState=function(v,m,_){return p.H.useFormState(v,m,_)},si.useFormStatus=function(){return p.H.useHostTransitionStatus()},si.version="19.3.1",si}var R2;function XS(){if(R2)return E0.exports;R2=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),E0.exports=qS(),E0.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D2;function WS(){if(D2)return ec;D2=1;var a=kS(),t=tm(),i=XS();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,r=n;r&&!r.alternate;)n=r,(n.flags&4098)!==0&&(e=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function f(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var r=e,o=n;;){var u=r.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===r)return p(u),e;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=d;else{for(var y=!1,A=u.child;A;){if(A===r){y=!0,r=u,o=d;break}if(A===o){y=!0,o=u,r=d;break}A=A.sibling}if(!y){for(A=d.child;A;){if(A===r){y=!0,r=d,o=u;break}if(A===o){y=!0,o=d,r=u;break}A=A.sibling}if(!y)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function m(e,n,r,o,u,d){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&r(e,o,u,d)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&m(e.child,n,r,o,u,d))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function x(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],r=_(e);return r===null||T(n,e,r.child,{foundSelf:!1}),n}function T(e,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return e[1]=r,!0;e[0]=r}else if((r.tag!==22||r.memoizedState===null)&&T(e,n,r.child,o))return!0;r=r.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,R=null;function C(e,n,r){return e===r?!0:e===n?(S=e,!0):!1}function b(e,n,r){return e===r?(R=e,!1):e===n?(R!==null&&(S=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function I(e,n,r){for(var o=0,u=e;u;u=r(u))o++;u=0;for(var d=n;d;d=r(d))u++;for(;0<o-u;)e=r(e),o--;for(;0<u-o;)n=r(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=r(e),n=r(n)}return null}var w=Object.assign,V=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),X=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),at=Symbol.for("react.lazy"),ht=Symbol.for("react.activity"),Et=Symbol.for("react.legacy_hidden"),Zt=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),yt=Symbol.iterator;function mt(e){return e===null||typeof e!="object"?null:(e=yt&&e[yt]||e["@@iterator"],typeof e=="function"?e:null)}var Rt=Symbol.for("react.client.reference");function Yt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case W:return"Profiler";case ct:return"StrictMode";case F:return"Suspense";case P:return"SuspenseList";case ht:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case D:return"Portal";case X:return e.displayName||"Context";case K:return(e._context.displayName||"Context")+".Consumer";case B:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case k:return n=e.displayName||null,n!==null?n:Yt(e.type)||"Memo";case at:n=e._payload,e=e._init;try{return Yt(e(n))}catch{}}return null}var zt=Array.isArray,Nt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de={pending:!1,data:null,method:null,action:null},Z=[],Bn=-1;function pe(e){return{current:e}}function ie(e){0>Bn||(e.current=Z[Bn],Z[Bn]=null,Bn--)}function Ot(e,n){Bn++,Z[Bn]=e.current,e.current=n}var Le=pe(null),Kt=pe(null),H=pe(null),L=pe(null);function ot(e,n){switch(Ot(H,n),Ot(Kt,e),Ot(Le,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Lv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Lv(n),e=Uv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ie(Le),Ot(Le,e)}function Mt(){ie(Le),ie(Kt),ie(H)}function At(e){var n=e.memoizedState;n!==null&&(Co._currentValue=n.memoizedState,Ot(L,e)),n=Le.current;var r=Uv(n,e.type);n!==r&&(Ot(Kt,e),Ot(Le,r))}function St(e){Kt.current===e&&(ie(Le),ie(Kt)),L.current===e&&(ie(L),Co._currentValue=de)}var Jt,Ft;function Vt(e){if(Jt===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);Jt=n&&n[1]||"",Ft=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jt+e+Ft}var Ce=!1;function wt(e,n){if(!e||Ce)return"";Ce=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Pt){var J=Pt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(Pt){J=Pt}_t=!1;try{var st=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new e}finally{_t&&(st!==void 0?Object.defineProperty(e.prototype,"props",st):delete e.prototype.props)}}}else{try{throw Error()}catch(Pt){J=Pt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Pt){if(Pt&&J&&typeof Pt.stack=="string")return[Pt.stack,J.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],A=d[1];if(y&&A){var G=y.split(`
`),tt=A.split(`
`);for(u=o=0;o<G.length&&!G[o].includes("DetermineComponentFrameRoot");)o++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(o===G.length||u===tt.length)for(o=G.length-1,u=tt.length-1;1<=o&&0<=u&&G[o]!==tt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(G[o]!==tt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||G[o]!==tt[u]){var lt=`
`+G[o].replace(" at new "," at ");return e.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",e.displayName)),lt}while(1<=o&&0<=u);break}}}finally{Ce=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?Vt(r):""}function jt(e,n){switch(e.tag){case 26:case 27:case 5:return Vt(e.type);case 16:return Vt("Lazy");case 13:return e.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return wt(e.type,!1);case 11:return wt(e.type.render,!1);case 1:return wt(e.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function se(e){try{var n="",r=null;do n+=jt(e,r),r=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var le=Object.prototype.hasOwnProperty,Wt=a.unstable_scheduleCallback,be=a.unstable_cancelCallback,ve=a.unstable_shouldYield,Ke=a.unstable_requestPaint,Q=a.unstable_now,Gt=a.unstable_getCurrentPriorityLevel,gt=a.unstable_ImmediatePriority,Tt=a.unstable_UserBlockingPriority,Ht=a.unstable_NormalPriority,kt=a.unstable_LowPriority,me=a.unstable_IdlePriority,hn=a.log,qn=a.unstable_setDisableYieldValue,Pe=null,un=null;function Xn(e){if(typeof hn=="function"&&qn(e),un&&typeof un.setStrictMode=="function")try{un.setStrictMode(Pe,e)}catch{}}var oi=Math.clz32?Math.clz32:cl,Cc=Math.log,Oa=Math.LN2;function cl(e){return e>>>=0,e===0?32:31-(Cc(e)/Oa|0)|0}var es=256,ns=262144,Pa=4194304;function pa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function za(e,n,r){var o=e.pendingLanes;if(o===0)return 0;var u=0,d=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var A=o&134217727;return A!==0?(o=A&~d,o!==0?u=pa(o):(y&=A,y!==0?u=pa(y):r||(r=A&~e,r!==0&&(u=pa(r))))):(A=o&~d,A!==0?u=pa(A):y!==0?u=pa(y):r||(r=o&~e,r!==0&&(u=pa(r)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:u}function fr(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ul(e,n){(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var o=31-oi(r),u=1<<o;n|=e[o],r&=~u}return n}function Wf(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wc(){var e=Pa;return Pa<<=1,(Pa&62914560)===0&&(Pa=4194304),e}function fl(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function is(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Yf(e,n,r,o,u,d){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var A=e.entanglements,G=e.expirationTimes,tt=e.hiddenUpdates;for(r=y&~r;0<r;){var lt=31-oi(r),_t=1<<lt;A[lt]=0,G[lt]=-1;var J=tt[lt];if(J!==null)for(tt[lt]=null,lt=0;lt<J.length;lt++){var st=J[lt];st!==null&&(st.lane&=-536870913)}r&=~_t}o!==0&&Rc(e,o,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(y&~n))}function Rc(e,n,r){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-oi(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|r&261930}function O(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var o=31-oi(r),u=1<<o;u&n|e[o]&n&&(e[o]|=n),r&=~u}}function nt(e,n){var r=n&-n;return r=(r&42)!==0?1:ft(r),(r&(e.suspendedLanes|n))!==0?0:r}function ft(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function it(){var e=qt.p;return e!==0?e:(e=window.event,e===void 0?32:m2(e.type))}function Ct(e,n){var r=qt.p;try{return qt.p=e,n()}finally{qt.p=r}}var Lt=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Lt,Bt="__reactProps$"+Lt,ae="__reactContainer$"+Lt,ce="__reactEvents$"+Lt,ne="__reactListeners$"+Lt,ze="__reactHandles$"+Lt,Fe="__reactResources$"+Lt,sn="__reactMarker$"+Lt,nn="__reactLoad$"+Lt;function we(e){delete e[Dt],delete e[Bt],delete e[ne],delete e[ze]}function $t(e){var n;if(n=e[Dt])return n;for(var r=e.parentNode;r;){if(n=r[ae]||r[Dt]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=jv(e);e!==null;){if(r=e[Dt])return r;e=jv(e)}return n}e=r,r=e.parentNode}return null}function dn(e){if(e=e[Dt]||e[ae]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ue(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Wn(e){var n=e[Fe];return n||(n=e[Fe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function fn(e){e[sn]=!0}function li(e){e[nn]=void 0}var hr=new Set,an={};function wn(e,n){In(e,n),In(e+"Capture",n)}function In(e,n){for(an[e]=n,e=0;e<n.length;e++)hr.add(n[e])}var $n=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ti={},ks={};function Ba(e){return le.call(ks,e)?!0:le.call(ti,e)?!1:$n.test(e)?ks[e]=!0:(ti[e]=!0,!1)}var Ve=!1;function vm(){var e=Ve;return Ve=!1,e}function Dc(e,n,r){if(Ba(n))if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,r)}}function Lc(e,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,r)}}function Ia(e,n,r,o){if(o===null)e.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(n,r,o)}}function wi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _m(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ix(e,n,r){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){r=""+y,d.call(this,y)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Zf(e){if(!e._valueTracker){var n=_m(e)?"checked":"value";e._valueTracker=ix(e,n,""+e[n])}}function xm(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return e&&(o=_m(e)?e.checked?"true":"false":e.value),e=o,e!==r?(n.setValue(e),!0):!1}var ax=/[\n"\\]/g;function ki(e){return e.replace(ax,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function jf(e,n,r,o,u,d,y,A){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wi(n)):e.value!==""+wi(n)&&(e.value=""+wi(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?y==="number"&&e.value==n?Qf(e,wi(e.value)):Qf(e,wi(n)):r!=null?Qf(e,wi(r)):o!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+wi(A):e.removeAttribute("name")}function ym(e,n,r,o,u,d,y,A){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Zf(e);return}r=r!=null?""+wi(r):"",n=n!=null?""+wi(n):r,A||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=A?e.checked:!!o,e.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),Zf(e)}function Qf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function qs(e,n,r,o){if(e=e.options,n){n={};for(var u=0;u<r.length;u++)n["$"+r[u]]=!0;for(r=0;r<e.length;r++)u=n.hasOwnProperty("$"+e[r].value),e[r].selected!==u&&(e[r].selected=u),u&&o&&(e[r].defaultSelected=!0)}else{for(r=""+wi(r),n=null,u=0;u<e.length;u++){if(e[u].value===r){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Sm(e,n,r){if(n!=null&&(n=""+wi(n),n!==e.value&&(e.value=n),r==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=r!=null?""+wi(r):""}function Mm(e,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(s(92));if(zt(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=wi(n),e.defaultValue=r,o=e.textContent,o===r&&o!==""&&o!==null&&(e.value=o),Zf(e)}function Xs(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var rx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(e,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,r):typeof r!="number"||r===0||rx.has(n)?n==="float"?e.cssFloat=r:e[n]=(""+r).trim():e[n]=r+"px"}function Tm(e,n,r){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Ve=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&r[u]!==o&&(Em(e,u,o),Ve=!0)}else for(var d in n)n.hasOwnProperty(d)&&Em(e,d,n[d])}function Kf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ox=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Uc(e){return ox.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ma(){}var Jf=null;function $f(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ws=null,Ys=null;function bm(e){var n=dn(e);if(n&&(e=n.stateNode)){var r=e[Bt]||null;t:switch(e=n.stateNode,n.type){case"input":if(jf(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+ki(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==e&&o.form===e.form){var u=o[Bt]||null;if(!u)throw Error(s(90));jf(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===e.form&&xm(o)}break t;case"textarea":Sm(e,r.value,r.defaultValue);break t;case"select":n=r.value,n!=null&&qs(e,!!r.multiple,n,!1)}}}var th=!1;function Am(e,n,r){if(th)return e(n,r);th=!0;try{var o=e(n);return o}finally{if(th=!1,(Ws!==null||Ys!==null)&&(Uu(),Ws&&(n=Ws,e=Ys,Ys=Ws=null,bm(n),e)))for(n=0;n<e.length;n++)bm(e[n])}}function hl(e,n){var r=e.stateNode;if(r===null)return null;var o=r[Bt]||null;if(o===null)return null;r=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(s(231,n,typeof r));return r}var Fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),eh=!1;if(Fa)try{var dl={};Object.defineProperty(dl,"passive",{get:function(){eh=!0}}),window.addEventListener("test",dl,dl),window.removeEventListener("test",dl,dl)}catch{eh=!1}var dr=null,nh=null,Nc=null;function Cm(){if(Nc)return Nc;var e,n=nh,r=n.length,o,u="value"in dr?dr.value:dr.textContent,d=u.length;for(e=0;e<r&&n[e]===u[e];e++);var y=r-e;for(o=1;o<=y&&n[r-o]===u[d-o];o++);return Nc=u.slice(e,1<o?1-o:void 0)}function Oc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Pc(){return!0}function wm(){return!1}function di(e){function n(r,o,u,d,y){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(r=e[A],this[A]=r?r(d):d[A]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Pc:wm,this.isPropagationStopped=wm,this}return w(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Pc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Pc)},persist:function(){},isPersistent:Pc}),n}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zc=di(pr),pl=w({},pr,{view:0,detail:0}),lx=di(pl),ih,ah,ml,Bc=w({},pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ml&&(ml&&e.type==="mousemove"?(ih=e.screenX-ml.screenX,ah=e.screenY-ml.screenY):ah=ih=0,ml=e),ih)},movementY:function(e){return"movementY"in e?e.movementY:ah}}),Rm=di(Bc),cx=w({},Bc,{dataTransfer:0}),ux=di(cx),fx=w({},pl,{relatedTarget:0}),rh=di(fx),hx=w({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),dx=di(hx),px=w({},pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),mx=di(px),gx=w({},pr,{data:0}),Dm=di(gx),vx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_x={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=xx[e])?!!n[e]:!1}function sh(){return yx}var Sx=w({},pl,{key:function(e){if(e.key){var n=vx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Oc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_x[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sh,charCode:function(e){return e.type==="keypress"?Oc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Oc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Mx=di(Sx),Ex=w({},Bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lm=di(Ex),Tx=w({},pr,{submitter:0}),bx=di(Tx),Ax=w({},pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sh}),Cx=di(Ax),wx=w({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rx=di(wx),Dx=w({},Bc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lx=di(Dx),Ux=w({},pr,{newState:0,oldState:0,source:0}),Nx=di(Ux),Ox=[9,13,27,32],oh=Fa&&"CompositionEvent"in window,gl=null;Fa&&"documentMode"in document&&(gl=document.documentMode);var Px=Fa&&"TextEvent"in window&&!gl,Um=Fa&&(!oh||gl&&8<gl&&11>=gl),Nm=" ",Om=!1;function Pm(e,n){switch(e){case"keyup":return Ox.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zs=!1;function zx(e,n){switch(e){case"compositionend":return zm(n);case"keypress":return n.which!==32?null:(Om=!0,Nm);case"textInput":return e=n.data,e===Nm&&Om?null:e;default:return null}}function Bx(e,n){if(Zs)return e==="compositionend"||!oh&&Pm(e,n)?(e=Cm(),Nc=nh=dr=null,Zs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Um&&n.locale!=="ko"?null:n.data;default:return null}}var Ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Ix[e.type]:n==="textarea"}function Im(e,n,r,o){Ws?Ys?Ys.push(o):Ys=[o]:Ws=o,n=Iu(n,"onChange"),0<n.length&&(r=new zc("onChange","change",null,r,o),e.push({event:r,listeners:n}))}var vl=null,_l=null;function Fx(e){bv(e,0)}function Ic(e){var n=Ue(e);if(xm(n))return e}function Fm(e,n){if(e==="change")return n}var Hm=!1;if(Fa){var lh;if(Fa){var ch="oninput"in document;if(!ch){var Vm=document.createElement("div");Vm.setAttribute("oninput","return;"),ch=typeof Vm.oninput=="function"}lh=ch}else lh=!1;Hm=lh&&(!document.documentMode||9<document.documentMode)}function Gm(){vl&&(vl.detachEvent("onpropertychange",km),_l=vl=null)}function km(e){if(e.propertyName==="value"&&Ic(_l)){var n=[];Im(n,_l,e,$f(e)),Am(Fx,n)}}function Hx(e,n,r){e==="focusin"?(Gm(),vl=n,_l=r,vl.attachEvent("onpropertychange",km)):e==="focusout"&&Gm()}function Vx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ic(_l)}function Gx(e,n){if(e==="click")return Ic(n)}function kx(e,n){if(e==="input"||e==="change")return Ic(n)}function qx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ri=typeof Object.is=="function"?Object.is:qx;function xl(e,n){if(Ri(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!le.call(n,u)||!Ri(e[u],n[u]))return!1}return!0}function uh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xm(e,n){var r=qm(e);e=0;for(var o;r;){if(r.nodeType===3){if(o=e+r.textContent.length,e<=n&&o>=n)return{node:r,offset:n-e};e=o}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=qm(r)}}function Wm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Wm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ym(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=uh(e.document);n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=uh(e.document)}return n}function fh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Xx=Fa&&"documentMode"in document&&11>=document.documentMode,js=null,hh=null,yl=null,dh=!1;function Zm(e,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;dh||js==null||js!==uh(o)||(o=js,"selectionStart"in o&&fh(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),yl&&xl(yl,o)||(yl=o,o=Iu(hh,"onSelect"),0<o.length&&(n=new zc("onSelect","select",null,n,r),e.push({event:n,listeners:o}),n.target=js)))}function as(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var Qs={animationend:as("Animation","AnimationEnd"),animationiteration:as("Animation","AnimationIteration"),animationstart:as("Animation","AnimationStart"),transitionrun:as("Transition","TransitionRun"),transitionstart:as("Transition","TransitionStart"),transitioncancel:as("Transition","TransitionCancel"),transitionend:as("Transition","TransitionEnd")},ph={},jm={};Fa&&(jm=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function rs(e){if(ph[e])return ph[e];if(!Qs[e])return e;var n=Qs[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in jm)return ph[e]=n[r];return e}var Qm=rs("animationend"),Km=rs("animationiteration"),Jm=rs("animationstart"),Wx=rs("transitionrun"),Yx=rs("transitionstart"),Zx=rs("transitioncancel"),$m=rs("transitionend"),t1=new Map,mh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mh.push("scrollEnd");function $i(e,n){t1.set(e,n),wn(n,[e])}var jx=0;function Ha(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ia.identifierPrefix;var r=jx++;return e="_"+e+"t_"+r.toString(32)+"_",n.autoName=e}function e1(e){if(e==null||typeof e=="string")return e;var n=null,r=vo;if(r!==null)for(var o=0;o<r.length;o++){var u=e[r[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Va(e,n){return e=e1(e),n=e1(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Fc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},qi=[],Ks=0,gh=0;function Hc(){for(var e=Ks,n=gh=Ks=0;n<e;){var r=qi[n];qi[n++]=null;var o=qi[n];qi[n++]=null;var u=qi[n];qi[n++]=null;var d=qi[n];if(qi[n++]=null,o!==null&&u!==null){var y=o.pending;y===null?u.next=u:(u.next=y.next,y.next=u),o.pending=u}d!==0&&n1(r,u,d)}}function Vc(e,n,r,o){qi[Ks++]=e,qi[Ks++]=n,qi[Ks++]=r,qi[Ks++]=o,gh|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function vh(e,n,r,o){return Vc(e,n,r,o),Gc(e)}function ss(e,n){return Vc(e,null,null,n),Gc(e)}function n1(e,n,r){e.lanes|=r;var o=e.alternate;o!==null&&(o.lanes|=r);for(var u=!1,d=e.return;d!==null;)d.childLanes|=r,o=d.alternate,o!==null&&(o.childLanes|=r),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&n!==null&&(u=31-oi(r),e=d.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=r|536870912),d):null}function Gc(e){if(50<Gl)throw Gl=0,Lu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Js={};function Qx(e,n,r,o){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Si(e,n,r,o){return new Qx(e,n,r,o)}function _h(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ga(e,n){var r=e.alternate;return r===null?(r=Si(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&1206910976,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function i1(e,n){e.flags&=1206910978;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,n=r.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function kc(e,n,r,o,u,d){var y=0;if(o=e,typeof o=="function")_h(o)&&(y=1);else if(typeof o=="string")y=TS(e,r,Le.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case ht:return e=Si(31,r,n,u),e.elementType=ht,e.lanes=d,e;case q:return os(r.children,u,d,n);case ct:y=8,u|=24;break;case W:return e=Si(12,r,n,u|2),e.elementType=W,e.lanes=d,e;case F:return e=Si(13,r,n,u),e.elementType=F,e.lanes=d,e;case P:return e=Si(19,r,n,u),e.elementType=P,e.lanes=d,e;case Et:case U:return e=u|32,e=Si(30,r,n,e),e.elementType=U,e.lanes=d,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case X:y=10;break t;case K:y=9;break t;case B:y=11;break t;case k:y=14;break t;case at:y=16,o=null;break t}y=29,r=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Si(y,r,n,u),n.elementType=e,n.type=o,n.lanes=d,n}function os(e,n,r,o){return e=Si(7,e,o,n),e.lanes=r,e}function xh(e,n,r){return e=Si(6,e,null,n),e.lanes=r,e}function a1(e){var n=Si(18,null,null,0);return n.stateNode=e,n}function yh(e,n,r){return n=Si(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var r1=new WeakMap;function Xi(e,n){if(typeof e=="object"&&e!==null){var r=r1.get(e);return r!==void 0?r:(n={value:e,source:n,stack:se(n)},r1.set(e,n),n)}return{value:e,source:n,stack:se(n)}}var $s=[],to=0,qc=null,Sl=0,Wi=[],Yi=0,mr=null,ga=1,va="";function ka(e,n){$s[to++]=Sl,$s[to++]=qc,qc=e,Sl=n}function s1(e,n,r){Wi[Yi++]=ga,Wi[Yi++]=va,Wi[Yi++]=mr,mr=e;var o=ga;e=va;var u=32-oi(o)-1;o&=~(1<<u),r+=1;var d=32-oi(n)+u;if(30<d){var y=u-u%5;d=(o&(1<<y)-1).toString(32),o>>=y,u-=y,ga=1<<32-oi(n)+u|r<<u|o,va=d+e}else ga=1<<d|r<<u|o,va=e}function Xc(e){e.return!==null&&(ka(e,1),s1(e,1,0))}function Sh(e){for(;e===qc;)qc=$s[--to],$s[to]=null,Sl=$s[--to],$s[to]=null;for(;e===mr;)mr=Wi[--Yi],Wi[Yi]=null,va=Wi[--Yi],Wi[Yi]=null,ga=Wi[--Yi],Wi[Yi]=null}function o1(e,n){Wi[Yi++]=ga,Wi[Yi++]=va,Wi[Yi++]=mr,ga=n.id,va=n.overflow,mr=e}var Yn=null,on=null,Me=!1,gr=null,Zi=!1,Mh=Error(s(519));function vr(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ml(Xi(n,e)),Mh}function l1(e){var n=e.stateNode,r=e.type,o=e.memoizedProps;switch(n[Dt]=e,n[Bt]=o,r){case"dialog":De("cancel",n),De("close",n);break;case"iframe":case"object":case"embed":De("load",n);break;case"video":case"audio":for(r=0;r<ql.length;r++)De(ql[r],n);break;case"source":De("error",n);break;case"img":case"image":case"link":De("error",n),De("load",n);break;case"details":De("toggle",n);break;case"input":De("invalid",n),ym(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":De("invalid",n);break;case"textarea":De("invalid",n),Mm(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||Rv(n.textContent,r)?(o.popover!=null&&(De("beforetoggle",n),De("toggle",n)),o.onScroll!=null&&De("scroll",n),o.onScrollEnd!=null&&De("scrollend",n),o.onClick!=null&&(n.onclick=ma),n=!0):n=!1,n||vr(e,!0)}function Wc(e){for(Yn=e.return;Yn;)switch(Yn.tag){case 5:case 31:case 13:Zi=!1;return;case 27:case 3:Zi=!0;return;default:Yn=Yn.return}}function eo(e){if(e!==Yn)return!1;if(!Me)return Wc(e),Me=!0,!1;var n=e.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Jd(e.type,e.memoizedProps)),r=!r),r&&on&&vr(e),Wc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));on=Zv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));on=Zv(e)}else n===27?(n=on,Nr(e.type)?(e=o0,o0=null,on=e):on=n):on=Yn?Qi(e.stateNode.nextSibling):null;return!0}function ls(){on=Yn=null,Me=!1}function Eh(){var e=gr;return e!==null&&(Ti===null?Ti=e:Ti.push.apply(Ti,e),gr=null),e}function Ml(e){gr===null?gr=[e]:gr.push(e)}var Th=pe(null),cs=null,qa=null;function _r(e,n,r){Ot(Th,n._currentValue),n._currentValue=r}function Xa(e){e._currentValue=Th.current,ie(Th)}function Yc(e,n,r){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===r)break;e=e.return}}function bh(e,n,r,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var y=u.child;d=d.firstContext;t:for(;d!==null;){var A=d;d=u;for(var G=0;G<n.length;G++)if(A.context===n[G]){d.lanes|=r,A=d.alternate,A!==null&&(A.lanes|=r),Yc(d.return,r,e),o||(y=null);break t}d=A.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=r,d=y.alternate,d!==null&&(d.lanes|=r),Yc(y,r,e),y=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,y=u.alternate,y!==null&&(y.lanes|=r),Yc(u.return,r,e),y=u.child,y=y!==null?y.sibling:null):y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function us(e,n,r,o){e=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var A=u.type;Ri(u.pendingProps.value,y.value)||(e!==null?e.push(A):e=[A])}}else if(u===L.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Co):e=[Co])}u=u.return}return e!==null&&bh(n,e,r,o),n.flags|=262144,e!==null}function Zc(e){for(e=e.firstContext;e!==null;){if(!Ri(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fs(e){cs=e,qa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ei(e){return c1(cs,e)}function jc(e,n){return cs===null&&fs(e),c1(e,n)}function c1(e,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},qa===null){if(e===null)throw Error(s(308));qa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else qa=qa.next=n;return r}var Kx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(r,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(r){return r()})}},Jx=a.unstable_scheduleCallback,$x=a.unstable_NormalPriority,Rn={$$typeof:X,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ah(){return{controller:new Kx,data:new Map,refCount:0}}function El(e){e.refCount--,e.refCount===0&&Jx($x,function(){e.controller.abort()})}function u1(e,n){if((e.pendingLanes&4194048)!==0){var r=e.transitionTypes;for(r===null&&(r=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];r.indexOf(o)===-1&&r.push(o)}}}var Tl=null;function ty(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var bl=null,Ch=0,hs=0,no=null;function ey(e,n){if(bl===null){var r=bl=[];Ch=0,hs=kd(),no={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Ch++,n.then(f1,f1),n}function f1(){if(--Ch===0&&(Tl=null,bl!==null)){no!==null&&(no.status="fulfilled");var e=bl;bl=null,hs=0,no=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ny(e,n){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<r.length;u++)(0,r[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var h1=Nt.S;Nt.S=function(e,n){if(av=Q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ey(e,n),Tl!==null)for(var r=So;r!==null;)u1(r,Tl),r=r.next;if(r=e.types,r!==null){for(var o=So;o!==null;)u1(o,r),o=o.next;if(hs!==0){o=Tl,o===null&&(o=Tl=[]);for(var u=0;u<r.length;u++){var d=r[u];o.indexOf(d)===-1&&o.push(d)}}}h1!==null&&h1(e,n)};var ds=pe(null);function wh(){var e=ds.current;return e!==null?e:rn.pooledCache}function Qc(e,n){n===null?Ot(ds,ds.current):Ot(ds,n.pool)}function d1(){var e=wh();return e===null?null:{parent:Rn._currentValue,pool:e}}var io=Error(s(460)),Rh=Error(s(474)),Kc=Error(s(542)),Jc={then:function(){}};function p1(e){return e=e.status,e==="fulfilled"||e==="rejected"}function m1(e,n,r){switch(r=e[r],r===void 0?e.push(n):r!==n&&(n.then(ma,ma),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,v1(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(ma,ma);else{if(e=rn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,v1(e),e}throw ms=n,io}}function ps(e){try{var n=e._init;return n(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(ms=r,io):r}}var ms=null;function g1(){if(ms===null)throw Error(s(459));var e=ms;return ms=null,e}function v1(e){if(e===io||e===Kc)throw Error(s(483))}var ao=null,Al=0;function $c(e){var n=Al;return Al+=1,ao===null&&(ao=[]),m1(ao,e,n)}function xr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function tu(e,n){throw n.$$typeof===V?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function _1(e){function n($,Y){if(e){var rt=$.deletions;rt===null?($.deletions=[Y],$.flags|=16):rt.push(Y)}}function r($,Y){if(!e)return null;for(;Y!==null;)n($,Y),Y=Y.sibling;return null}function o($){for(var Y=new Map;$!==null;)$.key===null?Y.set($.index,$):Y.set($.key,$),$=$.sibling;return Y}function u($,Y){return $=Ga($,Y),$.index=0,$.sibling=null,$}function d($,Y,rt){return $.index=rt,e?(rt=$.alternate,rt!==null?(rt=rt.index,rt<Y?($.flags|=2,Y):rt):($.flags|=134217730,Y)):($.flags|=1048576,Y)}function y($){return e&&$.alternate===null&&($.flags|=134217730),$}function A($,Y,rt,vt){return Y===null||Y.tag!==6?(Y=xh(rt,$.mode,vt),Y.return=$,Y):(Y=u(Y,rt),Y.return=$,Y)}function G($,Y,rt,vt){var Xt=rt.type;return Xt===q?($=lt($,Y,rt.props.children,vt,rt.key),xr($,rt),$):Y!==null&&(Y.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===at&&ps(Xt)===Y.type)?(Y=u(Y,rt.props),xr(Y,rt),Y.return=$,Y):(Y=kc(rt.type,rt.key,rt.props,null,$.mode,vt),xr(Y,rt),Y.return=$,Y)}function tt($,Y,rt,vt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==rt.containerInfo||Y.stateNode.implementation!==rt.implementation?(Y=yh(rt,$.mode,vt),Y.return=$,Y):(Y=u(Y,rt.children||[]),Y.return=$,Y)}function lt($,Y,rt,vt,Xt){return Y===null||Y.tag!==7?(Y=os(rt,$.mode,vt,Xt),Y.return=$,Y):(Y=u(Y,rt),Y.return=$,Y)}function _t($,Y,rt){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=xh(""+Y,$.mode,rt),Y.return=$,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case N:return rt=kc(Y.type,Y.key,Y.props,null,$.mode,rt),xr(rt,Y),rt.return=$,rt;case D:return Y=yh(Y,$.mode,rt),Y.return=$,Y;case at:return Y=ps(Y),_t($,Y,rt)}if(zt(Y)||mt(Y))return Y=os(Y,$.mode,rt,null),Y.return=$,Y;if(typeof Y.then=="function")return _t($,$c(Y),rt);if(Y.$$typeof===X)return _t($,jc($,Y),rt);tu($,Y)}return null}function J($,Y,rt,vt){var Xt=Y!==null?Y.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return Xt!==null?null:A($,Y,""+rt,vt);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case N:return rt.key===Xt?G($,Y,rt,vt):null;case D:return rt.key===Xt?tt($,Y,rt,vt):null;case at:return rt=ps(rt),J($,Y,rt,vt)}if(zt(rt)||mt(rt))return Xt!==null?null:lt($,Y,rt,vt,null);if(typeof rt.then=="function")return J($,Y,$c(rt),vt);if(rt.$$typeof===X)return J($,Y,jc($,rt),vt);tu($,rt)}return null}function st($,Y,rt,vt,Xt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return $=$.get(rt)||null,A(Y,$,""+vt,Xt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case N:return $=$.get(vt.key===null?rt:vt.key)||null,G(Y,$,vt,Xt);case D:return $=$.get(vt.key===null?rt:vt.key)||null,tt(Y,$,vt,Xt);case at:return vt=ps(vt),st($,Y,rt,vt,Xt)}if(zt(vt)||mt(vt))return $=$.get(rt)||null,lt(Y,$,vt,Xt,null);if(typeof vt.then=="function")return st($,Y,rt,$c(vt),Xt);if(vt.$$typeof===X)return st($,Y,rt,jc(Y,vt),Xt);tu(Y,vt)}return null}function Pt($,Y,rt,vt){for(var Xt=null,Oe=null,ee=Y,oe=Y=0,Un=null;ee!==null&&oe<rt.length;oe++){ee.index>oe?(Un=ee,ee=null):Un=ee.sibling;var Be=J($,ee,rt[oe],vt);if(Be===null){ee===null&&(ee=Un);break}e&&ee&&Be.alternate===null&&n($,ee),Y=d(Be,Y,oe),Oe===null?Xt=Be:Oe.sibling=Be,Oe=Be,ee=Un}if(oe===rt.length)return r($,ee),Me&&ka($,oe),Xt;if(ee===null){for(;oe<rt.length;oe++)ee=_t($,rt[oe],vt),ee!==null&&(Y=d(ee,Y,oe),Oe===null?Xt=ee:Oe.sibling=ee,Oe=ee);return Me&&ka($,oe),Xt}for(ee=o(ee);oe<rt.length;oe++)Un=st(ee,$,oe,rt[oe],vt),Un!==null&&(e&&(Be=Un.alternate,Be!==null&&ee.delete(Be.key===null?oe:Be.key)),Y=d(Un,Y,oe),Oe===null?Xt=Un:Oe.sibling=Un,Oe=Un);return e&&ee.forEach(function(Ir){return n($,Ir)}),Me&&ka($,oe),Xt}function Qt($,Y,rt,vt){if(rt==null)throw Error(s(151));for(var Xt=null,Oe=null,ee=Y,oe=Y=0,Un=null,Be=rt.next();ee!==null&&!Be.done;oe++,Be=rt.next()){ee.index>oe?(Un=ee,ee=null):Un=ee.sibling;var Ir=J($,ee,Be.value,vt);if(Ir===null){ee===null&&(ee=Un);break}e&&ee&&Ir.alternate===null&&n($,ee),Y=d(Ir,Y,oe),Oe===null?Xt=Ir:Oe.sibling=Ir,Oe=Ir,ee=Un}if(Be.done)return r($,ee),Me&&ka($,oe),Xt;if(ee===null){for(;!Be.done;oe++,Be=rt.next())Be=_t($,Be.value,vt),Be!==null&&(Y=d(Be,Y,oe),Oe===null?Xt=Be:Oe.sibling=Be,Oe=Be);return Me&&ka($,oe),Xt}for(ee=o(ee);!Be.done;oe++,Be=rt.next())Be=st(ee,$,oe,Be.value,vt),Be!==null&&(e&&(Un=Be.alternate,Un!==null&&ee.delete(Un.key===null?oe:Un.key)),Y=d(Be,Y,oe),Oe===null?Xt=Be:Oe.sibling=Be,Oe=Be);return e&&ee.forEach(function(zS){return n($,zS)}),Me&&ka($,oe),Xt}function xe($,Y,rt,vt){if(typeof rt=="object"&&rt!==null&&rt.type===q&&rt.key===null&&rt.props.ref===void 0&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case N:t:{for(var Xt=rt.key;Y!==null;){if(Y.key===Xt){if(Xt=rt.type,Xt===q){if(Y.tag===7){r($,Y.sibling),vt=u(Y,rt.props.children),xr(vt,rt),vt.return=$,$=vt;break t}}else if(Y.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===at&&ps(Xt)===Y.type){r($,Y.sibling),vt=u(Y,rt.props),xr(vt,rt),vt.return=$,$=vt;break t}r($,Y);break}else n($,Y);Y=Y.sibling}rt.type===q?(vt=os(rt.props.children,$.mode,vt,rt.key),xr(vt,rt),vt.return=$,$=vt):(vt=kc(rt.type,rt.key,rt.props,null,$.mode,vt),xr(vt,rt),vt.return=$,$=vt)}return y($);case D:t:{for(Xt=rt.key;Y!==null;){if(Y.key===Xt)if(Y.tag===4&&Y.stateNode.containerInfo===rt.containerInfo&&Y.stateNode.implementation===rt.implementation){r($,Y.sibling),vt=u(Y,rt.children||[]),vt.return=$,$=vt;break t}else{r($,Y);break}else n($,Y);Y=Y.sibling}vt=yh(rt,$.mode,vt),vt.return=$,$=vt}return y($);case at:return rt=ps(rt),xe($,Y,rt,vt)}if(zt(rt))return Pt($,Y,rt,vt);if(mt(rt)){if(Xt=mt(rt),typeof Xt!="function")throw Error(s(150));return rt=Xt.call(rt),Qt($,Y,rt,vt)}if(typeof rt.then=="function")return xe($,Y,$c(rt),vt);if(rt.$$typeof===X)return xe($,Y,jc($,rt),vt);tu($,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,Y!==null&&Y.tag===6?(r($,Y.sibling),vt=u(Y,rt),vt.return=$,$=vt):(r($,Y),vt=xh(rt,$.mode,vt),vt.return=$,$=vt),y($)):r($,Y)}return function($,Y,rt,vt){try{Al=0;var Xt=xe($,Y,rt,vt);return ao=null,Xt}catch(ee){if(ee===io||ee===Kc)throw ee;var Oe=Si(29,ee,null,$.mode);return Oe.lanes=vt,Oe.return=$,Oe}finally{}}}var gs=_1(!0),x1=_1(!1),yr=!1;function Dh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Mr(e,n,r){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Xe&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Gc(e),n1(e,null,r),n}return Vc(e,o,n,r),Gc(e)}function Cl(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,O(e,r)}}function Uh(e,n){var r=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?u=d=y:d=d.next=y,r=r.next}while(r!==null);d===null?u=d=n:d=d.next=n}else u=d=n;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}var Nh=!1;function wl(){if(Nh){var e=no;if(e!==null)throw e}}function Rl(e,n,r,o){Nh=!1;var u=e.updateQueue;yr=!1;var d=u.firstBaseUpdate,y=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var G=A,tt=G.next;G.next=null,y===null?d=tt:y.next=tt,y=G;var lt=e.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==y&&(A===null?lt.firstBaseUpdate=tt:A.next=tt,lt.lastBaseUpdate=G))}if(d!==null){var _t=u.baseState;y=0,lt=tt=G=null,A=d;do{var J=A.lane&-536870913,st=J!==A.lane;if(st?(Ne&J)===J:(o&J)===J){J!==0&&J===hs&&(Nh=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Pt=e,Qt=A;J=n;var xe=r;switch(Qt.tag){case 1:if(Pt=Qt.payload,typeof Pt=="function"){_t=Pt.call(xe,_t,J);break t}_t=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Qt.payload,J=typeof Pt=="function"?Pt.call(xe,_t,J):Pt,J==null)break t;_t=w({},_t,J);break t;case 2:yr=!0}}J=A.callback,J!==null&&(e.flags|=64,st&&(e.flags|=8192),st=u.callbacks,st===null?u.callbacks=[J]:st.push(J))}else st={lane:J,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(tt=lt=st,G=_t):lt=lt.next=st,y|=J;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;st=A,A=st.next,st.next=null,u.lastBaseUpdate=st,u.shared.pending=null}}while(!0);lt===null&&(G=_t),u.baseState=G,u.firstBaseUpdate=tt,u.lastBaseUpdate=lt,d===null&&(u.shared.lanes=0),Rr|=y,e.lanes=y,e.memoizedState=_t}}function y1(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function S1(e,n){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)y1(r[e],n)}var Er=pe(null),eu=pe(0);function M1(e,n){e=Qa,Ot(eu,e),Ot(Er,n),Qa=e|n.baseLanes}function Oh(){Ot(eu,Qa),Ot(Er,Er.current)}function Ph(){Qa=eu.current,ie(Er),ie(eu)}var ni=pe(null),ci=null;function Tr(e){var n=e.alternate;Ot(ii,ii.current&1),Ot(ni,e),ci===null&&(n===null||Er.current!==null||n.memoizedState!==null)&&(ci=e)}function zh(e){Ot(ii,ii.current),Ot(ni,e),ci===null&&(ci=e)}function E1(e){e.tag===22?(Ot(ii,ii.current),Ot(ni,e),ci===null&&(ci=e)):br()}function br(){Ot(ii,ii.current),Ot(ni,ni.current)}function Di(e){ie(ni),ci===e&&(ci=null),ie(ii)}var ii=pe(0);function Dl(e,n){Ot(ni,ni.current),Ot(ii,n)}function Bh(e){ie(ii),ie(ni),ci===e&&(ci=null)}function nu(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r0(r)||s0(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wa=0,_e=null,Je=null,Dn=null,iu=!1,ro=!1,vs=!1,au=0,Ll=0,so=null,iy=0;function yn(){throw Error(s(321))}function Ih(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!Ri(e[r],n[r]))return!1;return!0}function Fh(e,n,r,o,u,d){return Wa=d,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Nt.H=e===null||e.memoizedState===null?sg:og,vs=!1,d=r(o,u),vs=!1,ro&&(d=b1(n,r,o,u)),T1(e),d}function T1(e){Nt.H=fu;var n=Je!==null&&Je.next!==null;if(Wa=0,Dn=Je=_e=null,iu=!1,Ll=0,so=null,n)throw Error(s(300));e===null||Ln||(e=e.dependencies,e!==null&&Zc(e)&&(Ln=!0))}function b1(e,n,r,o){_e=e;var u=0;do{if(ro&&(so=null),Ll=0,ro=!1,25<=u)throw Error(s(301));if(u+=1,Dn=Je=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}Nt.H=fy,d=n(r,o)}while(ro);return d}function ay(){var e=Nt.H,n=e.useState()[0];return n=typeof n.then=="function"?Ul(n):n,e=e.useState()[0],(Je!==null?Je.memoizedState:null)!==e&&(_e.flags|=1024),n}function Hh(){var e=au!==0;return au=0,e}function Vh(e,n,r){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r}function Gh(e){if(iu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}iu=!1}Wa=0,Dn=Je=_e=null,ro=!1,Ll=au=0,so=null}function pi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dn===null?_e.memoizedState=Dn=e:Dn=Dn.next=e,Dn}function En(){if(Je===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=Je.next;var n=Dn===null?_e.memoizedState:Dn.next;if(n!==null)Dn=n,Je=e;else{if(e===null)throw _e.alternate===null?Error(s(467)):Error(s(310));Je=e,e={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},Dn===null?_e.memoizedState=Dn=e:Dn=Dn.next=e}return Dn}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(e){var n=Ll;return Ll+=1,so===null&&(so=[]),e=m1(so,e,n),n=_e,(Dn===null?n.memoizedState:Dn.next)===null&&(n=n.alternate,Nt.H=n===null||n.memoizedState===null?sg:og),e}function su(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ul(e);if(e.$$typeof===j)return;if(e.$$typeof===X)return ei(e)}throw Error(s(438,String(e)))}function kh(e){var n=null,r=_e.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=_e.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=ru(),_e.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(e),o=0;o<e;o++)r[o]=Zt;return n.index++,r}function Ya(e,n){return typeof n=="function"?n(e):n}function ou(e){var n=En();return qh(n,Je,e)}function qh(e,n,r){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=e.baseQueue,d=o.pending;if(d!==null){if(u!==null){var y=u.next;u.next=d.next,d.next=y}n.baseQueue=u=d,o.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{n=u.next;var A=y=null,G=null,tt=n,lt=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(Ne&_t)===_t:(Wa&_t)===_t){var J=tt.revertLane;if(J===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===hs&&(lt=!0);else if((Wa&J)===J){tt=tt.next,J===hs&&(lt=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},G===null?(A=G=_t,y=d):G=G.next=_t,_e.lanes|=J,Rr|=J;_t=tt.action,vs&&r(d,_t),d=tt.hasEagerState?tt.eagerState:r(d,_t)}else J={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},G===null?(A=G=J,y=d):G=G.next=J,_e.lanes|=_t,Rr|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(G===null?y=d:G.next=A,!Ri(d,e.memoizedState)&&(Ln=!0,lt&&(r=no,r!==null)))throw r;e.memoizedState=d,e.baseState=y,e.baseQueue=G,o.lastRenderedState=d}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Xh(e){var n=En(),r=n.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=e;var o=r.dispatch,u=r.pending,d=n.memoizedState;if(u!==null){r.pending=null;var y=u=u.next;do d=e(d,y.action),y=y.next;while(y!==u);Ri(d,n.memoizedState)||(Ln=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,o]}function A1(e,n,r){var o=_e,u=En(),d=Me;if(d){if(r===void 0)throw Error(s(407));r=r()}else r=n();var y=!Ri((Je||u).memoizedState,r);if(y&&(u.memoizedState=r,Ln=!0),u=u.queue,Zh(R1.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||y||Dn!==null&&(Dn.memoizedState.tag&1)!==0,oo(e?9:8,{destroy:void 0},w1.bind(null,o,u,r,n),null),e){if(o.flags|=2048,rn===null)throw Error(s(349));d||(Wa&127)!==0||C1(o,n,r)}return r}function C1(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=_e.updateQueue,n===null?(n=ru(),_e.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function w1(e,n,r,o){n.value=r,n.getSnapshot=o,D1(n)&&L1(e)}function R1(e,n,r){return r(function(){D1(n)&&L1(e)})}function D1(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!Ri(e,r)}catch{return!0}}function L1(e){var n=ss(e,2);n!==null&&bi(n,e,2)}function Wh(e){var n=pi();if(typeof e=="function"){var r=e;if(e=r(),vs){Xn(!0);try{r()}finally{Xn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:e},n}function U1(e,n,r,o){return e.baseState=r,qh(e,Je,typeof o=="function"?o:Ya)}function ry(e,n,r,o,u){if(uu(e))throw Error(s(485));if(e=n.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};Nt.T!==null?r(!0):d.isTransition=!1,o(d),r=n.pending,r===null?(d.next=n.pending=d,N1(n,d)):(d.next=r.next,n.pending=r.next=d)}}function N1(e,n){var r=n.action,o=n.payload,u=e.state;if(n.isTransition){var d=Nt.T,y={};y.types=d!==null?d.types:null,Nt.T=y;try{var A=r(u,o),G=Nt.S;G!==null&&G(y,A),O1(e,n,A)}catch(tt){Yh(e,n,tt)}finally{d!==null&&y.types!==null&&(d.types=y.types),Nt.T=d}}else try{d=r(u,o),O1(e,n,d)}catch(tt){Yh(e,n,tt)}}function O1(e,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){P1(e,n,o)},function(o){return Yh(e,n,o)}):P1(e,n,r)}function P1(e,n,r){n.status="fulfilled",n.value=r,z1(n),e.state=r,n=e.pending,n!==null&&(r=n.next,r===n?e.pending=null:(r=r.next,n.next=r,N1(e,r)))}function Yh(e,n,r){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,z1(n),n=n.next;while(n!==o)}e.action=null}function z1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function B1(e,n){return n}function I1(e,n){if(Me){var r=rn.formState;if(r!==null){t:{var o=_e;if(Me){if(on){e:{for(var u=on,d=Zi;u.nodeType!==8;){if(!d){u=null;break e}if(u=Qi(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){on=Qi(u.nextSibling),o=u.data==="F!";break t}}vr(o)}o=!1}o&&(n=r[0])}}return r=pi(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:B1,lastRenderedState:n},r.queue=o,r=ig.bind(null,_e,o),o.dispatch=r,o=Wh(!1),d=$h.bind(null,_e,!1,o.queue),o=pi(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,r=ry.bind(null,_e,u,d,r),u.dispatch=r,o.memoizedState=e,[n,r,!1]}function F1(e){var n=En();return H1(n,Je,e)}function H1(e,n,r){if(n=qh(e,n,B1)[0],e=ou(Ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Ul(n)}catch(y){throw y===io?Kc:y}else o=n;n=En();var u=n.queue,d=u.dispatch;return r!==n.memoizedState&&(_e.flags|=2048,oo(9,{destroy:void 0},sy.bind(null,u,r),null)),[o,d,e]}function sy(e,n){e.action=n}function V1(e){var n=En(),r=Je;if(r!==null)return H1(n,r,e);En(),n=n.memoizedState,r=En();var o=r.queue.dispatch;return r.memoizedState=e,[n,o,!1]}function oo(e,n,r,o){return e={tag:e,create:r,deps:o,inst:n,next:null},n=_e.updateQueue,n===null&&(n=ru(),_e.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=e.next=e:(o=r.next,r.next=e,e.next=o,n.lastEffect=e),e}function G1(){return En().memoizedState}function lu(e,n,r,o){var u=pi();_e.flags|=e,u.memoizedState=oo(1|n,{destroy:void 0},r,o===void 0?null:o)}function cu(e,n,r,o){var u=En();o=o===void 0?null:o;var d=u.memoizedState.inst;Je!==null&&o!==null&&Ih(o,Je.memoizedState.deps)?u.memoizedState=oo(n,d,r,o):(_e.flags|=e,u.memoizedState=oo(1|n,d,r,o))}function k1(e,n){lu(8390656,8,e,n)}function Zh(e,n){cu(2048,8,e,n)}function oy(e){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=ru(),_e.updateQueue=n,n.events=[e];else{var r=n.events;r===null?n.events=[e]:r.push(e)}}function q1(e){var n=En().memoizedState;return oy({ref:n,nextImpl:e}),function(){if((Xe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function X1(e,n){return cu(4,2,e,n)}function W1(e,n){return cu(4,4,e,n)}function Y1(e,n){if(typeof n=="function"){e=e();var r=n(e);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Z1(e,n,r){r=r!=null?r.concat([e]):null,cu(4,4,Y1.bind(null,n,e),r)}function jh(){}function j1(e,n){var r=En();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&Ih(n,o[1])?o[0]:(r.memoizedState=[e,n],e)}function Q1(e,n){var r=En();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&Ih(n,o[1]))return o[0];if(o=e(),vs){Xn(!0);try{e()}finally{Xn(!1)}}return r.memoizedState=[o,n],o}function Qh(e,n,r){return r===void 0||(Wa&1073741824)!==0&&(Ne&261930)===0?e.memoizedState=n:(e.memoizedState=r,e=sv(),_e.lanes|=e,Rr|=e,r)}function K1(e,n,r,o){return Ri(r,n)?r:Er.current!==null?(e=Qh(e,r,o),Ri(e,n)||(Ln=!0),e):(Wa&106)===0||(Wa&1073741824)!==0&&(Ne&261930)===0?(Ln=!0,e.memoizedState=r):(e=sv(),_e.lanes|=e,Rr|=e,n)}function J1(e,n,r,o,u){var d=qt.p;qt.p=d!==0&&8>d?d:8;var y=Nt.T,A={};A.types=y!==null?y.types:null,Nt.T=A,$h(e,!1,n,r);try{var G=u(),tt=Nt.S;if(tt!==null&&tt(A,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var lt=ny(G,o);Nl(e,n,lt,Oi(e))}else Nl(e,n,o,Oi(e))}catch(_t){Nl(e,n,{then:function(){},status:"rejected",reason:_t},Oi())}finally{qt.p=d,y!==null&&A.types!==null&&(y.types=A.types),Nt.T=y}}function ly(){}function Kh(e,n,r,o){if(e.tag!==5)throw Error(s(476));var u=$1(e).queue;J1(e,u,n,de,r===null?ly:function(){return tg(e),r(o)})}function $1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:de,baseState:de,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:de},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:r},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function tg(e){var n=$1(e);n.next===null&&(n=e.alternate.memoizedState),Nl(e,n.next.queue,{},Oi())}function Jh(){return ei(Co)}function eg(){return En().memoizedState}function ng(){return En().memoizedState}function cy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var r=Oi();e=Sr(r);var o=Mr(n,e,r);o!==null&&(bi(o,n,r),Cl(o,n,r)),n={cache:Ah()},e.payload=n;return}n=n.return}}function uy(e,n,r){var o=Oi();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uu(e)?ag(n,r):(r=vh(e,n,r,o),r!==null&&(bi(r,e,o),rg(r,n,o)))}function ig(e,n,r){var o=Oi();Nl(e,n,r,o)}function Nl(e,n,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(uu(e))ag(n,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,A=d(y,r);if(u.hasEagerState=!0,u.eagerState=A,Ri(A,y))return Vc(e,n,u,0),rn===null&&Hc(),!1}catch{}finally{}if(r=vh(e,n,u,o),r!==null)return bi(r,e,o),rg(r,n,o),!0}return!1}function $h(e,n,r,o){if(o={lane:2,revertLane:kd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},uu(e)){if(n)throw Error(s(479))}else n=vh(e,r,o,2),n!==null&&bi(n,e,2)}function uu(e){var n=e.alternate;return e===_e||n!==null&&n===_e}function ag(e,n){ro=iu=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function rg(e,n,r){if((r&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,O(e,r)}}var fu={readContext:ei,use:su,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useLayoutEffect:yn,useInsertionEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useSyncExternalStore:yn,useId:yn,useHostTransitionStatus:yn,useFormState:yn,useActionState:yn,useOptimistic:yn,useMemoCache:yn,useCacheRefresh:yn,useEffectEvent:yn},sg={readContext:ei,use:su,useCallback:function(e,n){return pi().memoizedState=[e,n===void 0?null:n],e},useContext:ei,useEffect:k1,useImperativeHandle:function(e,n,r){r=r!=null?r.concat([e]):null,lu(4194308,4,Y1.bind(null,n,e),r)},useLayoutEffect:function(e,n){return lu(4194308,4,e,n)},useInsertionEffect:function(e,n){lu(4,2,e,n)},useMemo:function(e,n){var r=pi();n=n===void 0?null:n;var o=e();if(vs){Xn(!0);try{e()}finally{Xn(!1)}}return r.memoizedState=[o,n],o},useReducer:function(e,n,r){var o=pi();if(r!==void 0){var u=r(n);if(vs){Xn(!0);try{r(n)}finally{Xn(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=uy.bind(null,_e,e),[o.memoizedState,e]},useRef:function(e){var n=pi();return e={current:e},n.memoizedState=e},useState:function(e){e=Wh(e);var n=e.queue,r=ig.bind(null,_e,n);return n.dispatch=r,[e.memoizedState,r]},useDebugValue:jh,useDeferredValue:function(e,n){var r=pi();return Qh(r,e,n)},useTransition:function(){var e=Wh(!1);return e=J1.bind(null,_e,e.queue,!0,!1),pi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,r){var o=_e,u=pi();if(Me){if(r===void 0)throw Error(s(407));r=r()}else{if(r=n(),rn===null)throw Error(s(349));(Ne&127)!==0||C1(o,n,r)}u.memoizedState=r;var d={value:r,getSnapshot:n};return u.queue=d,k1(R1.bind(null,o,d,e),[e]),o.flags|=2048,oo(9,{destroy:void 0},w1.bind(null,o,d,r,n),null),r},useId:function(){var e=pi(),n=rn.identifierPrefix;if(Me){var r=va,o=ga;r=(o&~(1<<32-oi(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=au++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=iy++,n="_"+n+"r_"+r.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Jh,useFormState:I1,useActionState:I1,useOptimistic:function(e){var n=pi();n.memoizedState=n.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=$h.bind(null,_e,!0,r),r.dispatch=n,[e,n]},useMemoCache:kh,useCacheRefresh:function(){return pi().memoizedState=cy.bind(null,_e)},useEffectEvent:function(e){var n=pi(),r={impl:e};return n.memoizedState=r,function(){if((Xe&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},og={readContext:ei,use:su,useCallback:j1,useContext:ei,useEffect:Zh,useImperativeHandle:Z1,useInsertionEffect:X1,useLayoutEffect:W1,useMemo:Q1,useReducer:ou,useRef:G1,useState:function(){return ou(Ya)},useDebugValue:jh,useDeferredValue:function(e,n){var r=En();return K1(r,Je.memoizedState,e,n)},useTransition:function(){var e=ou(Ya)[0],n=En().memoizedState;return[typeof e=="boolean"?e:Ul(e),n]},useSyncExternalStore:A1,useId:eg,useHostTransitionStatus:Jh,useFormState:F1,useActionState:F1,useOptimistic:function(e,n){var r=En();return U1(r,Je,e,n)},useMemoCache:kh,useCacheRefresh:ng,useEffectEvent:q1},fy={readContext:ei,use:su,useCallback:j1,useContext:ei,useEffect:Zh,useImperativeHandle:Z1,useInsertionEffect:X1,useLayoutEffect:W1,useMemo:Q1,useReducer:Xh,useRef:G1,useState:function(){return Xh(Ya)},useDebugValue:jh,useDeferredValue:function(e,n){var r=En();return Je===null?Qh(r,e,n):K1(r,Je.memoizedState,e,n)},useTransition:function(){var e=Xh(Ya)[0],n=En().memoizedState;return[typeof e=="boolean"?e:Ul(e),n]},useSyncExternalStore:A1,useId:eg,useHostTransitionStatus:Jh,useFormState:V1,useActionState:V1,useOptimistic:function(e,n){var r=En();return Je!==null?U1(r,Je,e,n):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:kh,useCacheRefresh:ng,useEffectEvent:q1};function td(e,n,r,o){n=e.memoizedState,r=r(o,n),r=r==null?n:w({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ed={enqueueSetState:function(e,n,r){e=e._reactInternals;var o=Oi(),u=Sr(o);u.payload=n,r!=null&&(u.callback=r),n=Mr(e,u,o),n!==null&&(bi(n,e,o),Cl(n,e,o))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var o=Oi(),u=Sr(o);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Mr(e,u,o),n!==null&&(bi(n,e,o),Cl(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Oi(),o=Sr(r);o.tag=2,n!=null&&(o.callback=n),n=Mr(e,o,r),n!==null&&(bi(n,e,r),Cl(n,e,r))}};function lg(e,n,r,o,u,d,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!xl(r,o)||!xl(u,d):!0}function cg(e,n,r,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==e&&ed.enqueueReplaceState(n,n.state,null)}function _s(e,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(e=e.defaultProps){r===n&&(r=w({},r));for(var u in e)r[u]===void 0&&(r[u]=e[u])}return r}function ug(e){Fc(e)}function fg(e){console.error(e)}function hg(e){Fc(e)}function hu(e,n){try{var r=e.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function dg(e,n,r){try{var o=e.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function nd(e,n,r){return r=Sr(r),r.tag=3,r.payload={element:null},r.callback=function(){hu(e,n)},r}function pg(e){return e=Sr(e),e.tag=3,e}function mg(e,n,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;e.payload=function(){return u(d)},e.callback=function(){dg(n,r,o)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){dg(n,r,o),typeof u!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function hy(e,n,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&us(n,r,u,!0),r=ni.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ci===null?Nu():r.alternate===null&&Sn===0&&(Sn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===Jc?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),Hd(e,o,u)),!1;case 22:return r.flags|=65536,o===Jc?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),Hd(e,o,u)),!1}throw Error(s(435,r.tag))}return Hd(e,o,u),Nu(),!1}if(Me)return n=ni.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Mh&&(e=Error(s(422),{cause:o}),Ml(Xi(e,r)))):(o!==Mh&&(n=Error(s(423),{cause:o}),Ml(Xi(n,r))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Xi(o,r),u=nd(e.stateNode,o,u),Uh(e,u),Sn!==4&&(Sn=2)),!1;var d=Error(s(520),{cause:o});if(d=Xi(d,r),Vl===null?Vl=[d]:Vl.push(d),Sn!==4&&(Sn=2),n===null)return!0;o=Xi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,e=u&-u,r.lanes|=e,e=nd(r.stateNode,o,e),Uh(r,e),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Dr===null||!Dr.has(d))))return r.flags|=65536,u&=-u,r.lanes|=u,u=pg(u),mg(u,e,r,o),Uh(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var id=Error(s(461)),Ln=!1;function Fn(e,n,r,o){n.child=e===null?x1(n,null,r,o):gs(n,e.child,r,o)}function gg(e,n,r,o,u){r=r.render;var d=n.ref;if("ref"in o){var y={};for(var A in o)A!=="ref"&&(y[A]=o[A])}else y=o;return fs(n),o=Fh(e,n,r,y,d,u),A=Hh(),e!==null&&!Ln?(Vh(e,n,u),Za(e,n,u)):(Me&&A&&Xc(n),n.flags|=1,Fn(e,n,o,u),n.child)}function vg(e,n,r,o,u){if(e===null){var d=r.type;return typeof d=="function"&&!_h(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,_g(e,n,d,o,u)):(e=kc(r.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!fd(e,u)){var y=d.memoizedProps;if(r=r.compare,r=r!==null?r:xl,r(y,o)&&e.ref===n.ref)return Za(e,n,u)}return n.flags|=1,e=Ga(d,o),e.ref=n.ref,e.return=n,n.child=e}function _g(e,n,r,o,u){if(e!==null){var d=e.memoizedProps;if(xl(d,o)&&e.ref===n.ref)if(Ln=!1,n.pendingProps=o=d,fd(e,u))(e.flags&131072)!==0&&(Ln=!0);else return n.lanes=e.lanes,Za(e,n,u)}return ad(e,n,r,o,u)}function xg(e,n,r,o){var u=o.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return yg(e,n,d,r,o)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qc(n,d!==null?d.cachePool:null),d!==null?M1(n,d):Oh(),E1(n);else return o=n.lanes=536870912,yg(e,n,d!==null?d.baseLanes|r:r,r,o)}else d!==null?(Qc(n,d.cachePool),M1(n,d),br(),n.memoizedState=null):(e!==null&&Qc(n,null),Oh(),br());return Fn(e,n,u,r),n.child}function Ol(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function yg(e,n,r,o,u){var d=wh();return d=d===null?null:{parent:Rn._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},e!==null&&Qc(n,null),Oh(),E1(n),e!==null&&us(e,n,o,!0),n.childLanes=u,null}function du(e,n){return n=pu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Sg(e,n,r){return gs(n,e.child,null,r),e=du(n,n.pendingProps),e.flags|=2,Di(n),n.memoizedState=null,e}function dy(e,n,r){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(o.mode==="hidden")return e=du(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ol(null,e);if(zh(n),(e=on)?(e=Yv(e,Zi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:mr!==null?{id:ga,overflow:va}:null,retryLane:536870912,hydrationErrors:null},r=a1(e),r.return=n,n.child=r,Yn=n,on=null)):e=null,e===null)throw vr(n);return n.lanes=536870912,null}return du(n,o)}var d=e.memoizedState;if(d!==null){var y=d.dehydrated;if(zh(n),u)if(n.flags&256)n.flags&=-257,n=Sg(e,n,r);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Ln||us(e,n,r,!1),u=(r&e.childLanes)!==0,Ln||u){if(Er.current===null){if(o=rn,o!==null&&(y=nt(o,r),y!==0&&y!==d.retryLane))throw d.retryLane=y,ss(e,y),bi(o,e,y),id;Nu()}n=Sg(e,n,r)}else e=d.treeContext,on=Qi(y.nextSibling),Yn=n,Me=!0,gr=null,Zi=!1,e!==null&&o1(n,e),n=du(n,o),n.flags|=134221824;return n}return e=Ga(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function lo(e,n){var r=n.ref;if(r===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(e===null||e.ref!==r)&&(n.flags|=4194816)}}function ad(e,n,r,o,u){return fs(n),r=Fh(e,n,r,o,void 0,u),o=Hh(),e!==null&&!Ln?(Vh(e,n,u),Za(e,n,u)):(Me&&o&&Xc(n),n.flags|=1,Fn(e,n,r,u),n.child)}function Mg(e,n,r,o,u,d){return fs(n),n.updateQueue=null,r=b1(n,o,r,u),T1(e),o=Hh(),e!==null&&!Ln?(Vh(e,n,d),Za(e,n,d)):(Me&&o&&Xc(n),n.flags|=1,Fn(e,n,r,d),n.child)}function Eg(e,n,r,o,u){if(fs(n),n.stateNode===null){var d=Js,y=r.contextType;typeof y=="object"&&y!==null&&(d=ei(y)),d=new r(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=ed,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Dh(n),y=r.contextType,d.context=typeof y=="object"&&y!==null?ei(y):Js,d.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(td(n,r,y,o),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&ed.enqueueReplaceState(d,d.state,null),Rl(n,o,d,u),wl(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){d=n.stateNode;var A=n.memoizedProps,G=_s(r,A);d.props=G;var tt=d.context,lt=r.contextType;y=Js,typeof lt=="object"&&lt!==null&&(y=ei(lt));var _t=r.getDerivedStateFromProps;lt=typeof _t=="function"||typeof d.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(A||tt!==y)&&cg(n,d,o,y),yr=!1;var J=n.memoizedState;d.state=J,Rl(n,o,d,u),wl(),tt=n.memoizedState,A||J!==tt||yr?(typeof _t=="function"&&(td(n,r,_t,o),tt=n.memoizedState),(G=yr||lg(n,r,G,o,J,tt,y))?(lt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),d.props=o,d.state=tt,d.context=y,o=G):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Lh(e,n),y=n.memoizedProps,lt=_s(r,y),d.props=lt,_t=n.pendingProps,J=d.context,tt=r.contextType,G=Js,typeof tt=="object"&&tt!==null&&(G=ei(tt)),A=r.getDerivedStateFromProps,(tt=typeof A=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==_t||J!==G)&&cg(n,d,o,G),yr=!1,J=n.memoizedState,d.state=J,Rl(n,o,d,u),wl();var st=n.memoizedState;y!==_t||J!==st||yr||e!==null&&e.dependencies!==null&&Zc(e.dependencies)?(typeof A=="function"&&(td(n,r,A,o),st=n.memoizedState),(lt=yr||lg(n,r,lt,o,J,st,G)||e!==null&&e.dependencies!==null&&Zc(e.dependencies))?(tt||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,st,G),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,st,G)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=st),d.props=o,d.state=st,d.context=G,o=lt):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),o=!1)}return d=o,lo(e,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&o?(n.child=gs(n,e.child,null,u),n.child=gs(n,null,r,u)):Fn(e,n,r,u),n.memoizedState=d.state,e=n.child):e=Za(e,n,u),e}function Tg(e,n,r,o){return ls(),n.flags|=256,Fn(e,n,r,o),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(e){return{baseLanes:e,cachePool:d1()}}function od(e,n,r){return e=e!==null?e.childLanes&~r:0,n&&(e|=Ni),e}function bg(e,n,r){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(ii.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(u?Tr(n):br(),(e=on)?(e=Yv(e,Zi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:mr!==null?{id:ga,overflow:va}:null,retryLane:536870912,hydrationErrors:null},r=a1(e),r.return=n,n.child=r,Yn=n,on=null)):e=null,e===null)throw vr(n);return s0(e)?n.lanes=32:n.lanes=536870912,null}return d=o.children,o=o.fallback,u?(br(),u=n.mode,d=pu({mode:"hidden",children:d},u),o=os(o,u,r,null),d.return=n,o.return=n,d.sibling=o,n.child=d,o=n.child,o.memoizedState=sd(r),o.childLanes=od(e,y,r),n.memoizedState=rd,Ol(null,o)):(Tr(n),ld(n,d))}var A=e.memoizedState;if(A!==null){var G=A.dehydrated;if(G!==null)return py(e,n,d,y,o,G,A,r)}return u?(br(),u=o.fallback,d=n.mode,A=e.child,G=A.sibling,o=Ga(A,{mode:"hidden",children:o.children}),o.subtreeFlags=A.subtreeFlags&1206910976,G!==null?u=Ga(G,u):(u=os(u,d,r,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Ol(null,o),o=n.child,u=e.child.memoizedState,u===null?u=sd(r):(d=u.cachePool,d!==null?(A=Rn._currentValue,d=d.parent!==A?{parent:A,pool:A}:d):d=d1(),u={baseLanes:u.baseLanes|r,cachePool:d}),o.memoizedState=u,o.childLanes=od(e,y,r),n.memoizedState=rd,Ol(e.child,o)):(Tr(n),r=e.child,e=r.sibling,r=Ga(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=r,n.memoizedState=null,r)}function ld(e,n){return n=pu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function pu(e,n){return e=Si(22,e,null,n),e.lanes=0,e}function mu(e,n,r){return gs(n,e.child,null,r),e=ld(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function py(e,n,r,o,u,d,y,A){if(r)return n.flags&256?(Tr(n),n.flags&=-257,mu(e,n,A)):n.memoizedState!==null?(br(),n.child=e.child,n.flags|=128,null):(br(),d=u.fallback,y=n.mode,u=pu({mode:"visible",children:u.children},y),d=os(d,y,A,null),d.flags|=2,u.return=n,d.return=n,u.sibling=d,n.child=u,gs(n,e.child,null,A),u=n.child,u.memoizedState=sd(A),u.childLanes=od(e,o,A),n.memoizedState=rd,Ol(null,u));if(Tr(n),s0(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var G=o.dgst;return o=G,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,Ml({value:u,source:null,stack:null})),mu(e,n,A)}if(Ln||us(e,n,A,!1),o=(A&e.childLanes)!==0,Ln||o){if(Er.current!==null)return mu(e,n,A);if(o=rn,o!==null&&(u=nt(o,A),u!==0&&u!==y.retryLane))throw y.retryLane=u,ss(e,u),bi(o,e,u),id;return r0(d)||Nu(),mu(e,n,A)}return r0(d)?(n.flags|=192,n.child=e.child,null):(e=y.treeContext,on=Qi(d.nextSibling),Yn=n,Me=!0,gr=null,Zi=!1,e!==null&&o1(n,e),n=ld(n,u.children),n.flags|=134221824,n)}function Ag(e,n,r){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Yc(e.return,n,r)}function Cg(e){for(var n=null;e!==null;){var r=e.alternate;r!==null&&nu(r)===null&&(n=e),e=e.sibling}return n}function gu(e,n,r,o,u,d){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=r,y.tailMode=u,y.treeForkCount=d)}function cd(e){var n=e.child;for(e.child=null;n!==null;){var r=n.sibling;n.sibling=e.child,e.child=n,n=r}}function ud(e,n,r){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var y=ii.current;if(n.flags&128)return Dl(n,y),null;var A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,Dl(n,y),u==="backwards"&&e!==null?(cd(e),Fn(e,n,o,r),cd(e)):Fn(e,n,o,r),o=Me?Sl:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ag(e,r,n);else if(e.tag===19)Ag(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":r=Cg(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null,cd(n)),gu(n,!0,u,null,d,o);break;case"unstable_legacy-backwards":for(r=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&nu(e)===null){n.child=u;break}e=u.sibling,u.sibling=r,r=u,u=e}gu(n,!0,r,null,d,o);break;case"together":gu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=Cg(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null),gu(n,!1,u,r,d,o)}return n.child}function wg(e,n,r){var o=n.pendingProps;return _r(n,n.type,o.value),Fn(e,n,o.children,r),n.child}function Za(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Rr|=n.lanes,(r&n.childLanes)===0)if(e!==null){if(us(e,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,r=Ga(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Ga(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function fd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Zc(e)))}function my(e,n,r){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),_r(n,Rn,e.memoizedState.cache),ls();break;case 27:case 5:At(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:_r(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zh(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Tr(n),n.flags|=128,null;o=us(e,n,r,!1);var u=n.child.childLanes;return o||(r&u)!==0?bg(e,n,r):(Tr(n),e=Za(e,n,r),e!==null?e.sibling:null)}Tr(n);break;case 19:if(n.flags&128)return ud(e,n,r);if(u=(e.flags&128)!==0,o=(r&n.childLanes)!==0,o||(us(e,n,r,!1),o=(r&n.childLanes)!==0),u){if(o)return ud(e,n,r);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Dl(n,ii.current),o)break;return null;case 22:return n.lanes=0,xg(e,n,r,n.pendingProps);case 24:_r(n,Rn,e.memoizedState.cache)}return Za(e,n,r)}function Rg(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps)Ln=!0;else{if(!fd(e,r)&&(n.flags&128)===0)return Ln=!1,my(e,n,r);Ln=(e.flags&131072)!==0}else Ln=!1,Me&&(n.flags&1048576)!==0&&s1(n,Sl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=ps(n.elementType),n.type=e,typeof e=="function")_h(e)?(o=_s(e,o),n.tag=1,n=Eg(null,n,e,o,r)):(n.tag=0,n=ad(null,n,e,o,r));else{if(e!=null){var u=e.$$typeof;if(u===B){n.tag=11,n=gg(null,n,e,o,r);break t}else if(u===k){n.tag=14,n=vg(null,n,e,o,r);break t}else if(u===X){n.tag=10,n.type=e,n=wg(null,n,r);break t}}throw n=Yt(e)||e,Error(s(306,n,""))}}return n;case 0:return ad(e,n,n.type,n.pendingProps,r);case 1:return o=n.type,u=_s(o,n.pendingProps),Eg(e,n,o,u,r);case 3:t:{if(ot(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Lh(e,n),Rl(n,o,null,r);var y=n.memoizedState;if(o=y.cache,_r(n,Rn,o),o!==d.cache&&bh(n,[Rn],r,!0),wl(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=Tg(e,n,o,r);break t}else if(o!==u){u=Xi(Error(s(424)),n),Ml(u),n=Tg(e,n,o,r);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(on=Qi(e.firstChild),Yn=n,Me=!0,gr=null,Zi=!0,r=x1(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(ls(),o===u){n=Za(e,n,r);break t}Fn(e,n,o,r)}n=n.child}return n;case 26:return lo(e,n),e===null?(r=t2(n.type,null,n.pendingProps,null))?n.memoizedState=r:Me||(n.stateNode=Nv(n.type,n.pendingProps,H.current,n)):n.memoizedState=t2(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return At(n),e===null&&Me&&(o=n.stateNode=Qv(n.type,n.pendingProps,H.current),Yn=n,Zi=!0,u=on,Nr(n.type)?(o0=u,on=Qi(o.firstChild)):on=u),Fn(e,n,n.pendingProps.children,r),lo(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((u=o=on)&&(o=cS(o,n.type,n.pendingProps,Zi),o!==null?(n.stateNode=o,Yn=n,on=Qi(o.firstChild),Zi=!1,u=!0):u=!1),u||vr(n)),At(n),u=n.type,d=n.pendingProps,y=e!==null?e.memoizedProps:null,o=d.children,Jd(u,d)?o=null:y!==null&&Jd(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Fh(e,n,ay,null,null,r),Co._currentValue=u),lo(e,n),Fn(e,n,o,r),n.child;case 6:return e===null&&Me&&((e=r=on)&&(r=uS(r,n.pendingProps,Zi),r!==null?(n.stateNode=r,Yn=n,on=null,e=!0):e=!1),e||vr(n)),null;case 13:return bg(e,n,r);case 4:return ot(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=gs(n,null,o,r):Fn(e,n,o,r),n.child;case 11:return gg(e,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,lo(e,n),Fn(e,n,o,r),n.child;case 8:return Fn(e,n,n.pendingProps.children,r),n.child;case 12:return Fn(e,n,n.pendingProps.children,r),n.child;case 10:return wg(e,n,r);case 9:return u=n.type._context,o=n.pendingProps.children,fs(n),u=ei(u),o=o(u),n.flags|=1,Fn(e,n,o,r),n.child;case 14:return vg(e,n,n.type,n.pendingProps,r);case 15:return _g(e,n,n.type,n.pendingProps,r);case 19:return ud(e,n,r);case 31:return dy(e,n,r);case 22:return xg(e,n,r,n.pendingProps);case 24:return fs(n),o=ei(Rn),e===null?(u=wh(),u===null&&(u=rn,d=Ah(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=r),u=d),n.memoizedState={parent:o,cache:u},Dh(n),_r(n,Rn,u)):((e.lanes&r)!==0&&(Lh(e,n),Rl(n,null,null,r),wl()),u=e.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),_r(n,Rn,o)):(o=d.cache,_r(n,Rn,o),o!==u.cache&&bh(n,[Rn],r,!0))),Fn(e,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Me&&Xc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:lo(e,n),Fn(e,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ja(e){e.flags|=4}function hd(e,n,r,o,u){var d;if((d=(e.mode&32)!==0)&&(d=r===null?a2(n,o):a2(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),d){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(uv())e.flags|=8192;else throw ms=Jc,Rh}else e.flags&=-16777217}function Dg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!r2(n))if(uv())e.flags|=8192;else throw ms=Jc,Rh}function vu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?wc():536870912,e.lanes|=n,po|=n)}function Pl(e,n){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null}}function ln(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,o=0;if(n)for(var u=e.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=r,n}function gy(e,n,r){var o=n.pendingProps;switch(Sh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(n),null;case 1:return ln(n),null;case 3:return r=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Xa(Rn),Mt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(eo(n)?ja(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Eh())),ln(n),null;case 26:var u=n.type,d=n.memoizedState;return e===null?(ja(n),d!==null?(ln(n),Dg(n,d)):(ln(n),hd(n,u,null,o,r))):d?d!==e.memoizedState?(ja(n),ln(n),Dg(n,d)):(ln(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&ja(n),ln(n),hd(n,u,e,o,r)),null;case 27:if(St(n),r=H.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ja(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ln(n),n.subtreeFlags&=-33554433,null}e=Le.current,eo(n)?l1(n):(e=Qv(u,o,r),n.stateNode=e,ja(n))}return ln(n),n.subtreeFlags&=-33554433,null;case 5:if(St(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ja(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ln(n),n.subtreeFlags&=-33554433,null}if(d=Le.current,eo(n))l1(n);else{var y=Wl(H.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(u,{is:o.is}):y.createElement(u)}}d[Dt]=n,d[Bt]=o;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;t:switch(ri(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ja(n)}}return ln(n),n.subtreeFlags&=-33554433,hd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,r),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ja(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=H.current,eo(n)){if(e=n.stateNode,r=n.memoizedProps,o=null,u=Yn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Dt]=n,e=!!(e.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||Rv(e.nodeValue,r)),e||vr(n,!0)}else e=Wl(e).createTextNode(o),e[Dt]=n,n.stateNode=e}return ln(n),null;case 31:if(r=n.memoizedState,e===null||e.memoizedState!==null){if(o=eo(n),r!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Dt]=n}else ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ln(n),e=!1}else r=Eh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return n.flags&256?(Di(n),n):(Di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return ln(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=eo(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Dt]=n}else ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ln(n),u=!1}else u=Eh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Di(n),n):(Di(n),null)}return Di(n),(n.flags&128)!==0?(n.lanes=r,n):(r=o!==null,e=e!==null&&e.memoizedState!==null,r&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),r!==e&&r&&(n.child.flags|=8192),vu(n,n.updateQueue),ln(n),null);case 4:return Mt(),e===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,ln(n),null;case 10:return Xa(n.type),ln(n),null;case 19:if(Bh(n),o=n.memoizedState,o===null)return ln(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)Pl(o,!1);else{if(Sn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=nu(e),d!==null){for(n.flags|=128,Pl(o,!1),e=d.updateQueue,n.updateQueue=e,vu(n,e),n.subtreeFlags=0,e=r,r=n.child;r!==null;)i1(r,e),r=r.sibling;return Dl(n,ii.current&1|2),Me&&ka(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&Q()>Ru&&(n.flags|=128,u=!0,Pl(o,!1),n.lanes=4194304)}else{if(!u)if(e=nu(d),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,vu(n,e),Pl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!d.alternate&&!Me)return ln(n),null}else 2*Q()-o.renderingStartTime>Ru&&r!==536870912&&(n.flags|=128,u=!0,Pl(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(e=o.last,e!==null?e.sibling=d:n.child=d,o.last=d)}if(o.tail!==null){e=o.tail;t:{for(r=e;r!==null;){if(r.alternate!==null){r=!1;break t}r=r.sibling}r=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Q(),e.sibling=null,d=ii.current,d=u?d&1|2:d&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||Me?Dl(n,d):(r=d,Ot(ni,n),Ot(ii,r),ci===null&&(ci=n)),Me&&ka(n,o.treeForkCount),e}return ln(n),null;case 22:case 23:return Di(n),Ph(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(r&536870912)!==0&&(n.flags&128)===0&&(ln(n),n.subtreeFlags&6&&(n.flags|=8192)):ln(n),r=n.updateQueue,r!==null&&vu(n,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),e!==null&&ie(ds),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Xa(Rn),ln(n),null;case 25:return null;case 30:return n.flags|=33554432,ln(n),null}throw Error(s(156,n.tag))}function vy(e,n){switch(Sh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Xa(Rn),Mt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return St(n),null;case 31:if(n.memoizedState!==null){if(Di(n),n.alternate===null)throw Error(s(340));ls()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Di(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ls()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Bh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Mt(),null;case 10:return Xa(n.type),null;case 22:case 23:return Di(n),Ph(),e!==null&&ie(ds),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Xa(Rn),null;case 25:return null;default:return null}}function Lg(e,n){switch(Sh(n),n.tag){case 3:Xa(Rn),Mt();break;case 26:case 27:case 5:St(n);break;case 4:Mt();break;case 31:n.memoizedState!==null&&Di(n);break;case 13:Di(n);break;case 19:Bh(n);break;case 10:Xa(n.type);break;case 22:case 23:Di(n),Ph(),e!==null&&ie(ds);break;case 24:Xa(Rn)}}function zl(e,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&e)===e){o=void 0;var d=r.create,y=r.inst;o=d(),y.destroy=o}r=r.next}while(r!==u)}}catch(A){je(n,n.return,A)}}function Ar(e,n,r){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&e)===e){var y=o.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,u=n;var G=r,tt=A;try{tt()}catch(lt){je(u,G,lt)}}}o=o.next}while(o!==d)}}catch(lt){je(n,n.return,lt)}}function Ug(e){var n=e.updateQueue;if(n!==null){var r=e.stateNode;try{S1(n,r)}catch(o){je(e,e.return,o)}}}function Ng(e,n,r){r.props=_s(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(o){je(e,n,o)}}function _a(e,n){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,d=Ha(e.memoizedProps,u);(u.ref===null||u.ref.name!==d)&&(u.ref=Hv(d)),o=u.ref;break;case 7:if(e.stateNode===null){var y=new Pi(e);m(e.child,!1,oS,y,void 0,void 0),e.stateNode=y}o=e.stateNode;break;default:o=e.stateNode}typeof r=="function"?e.refCleanup=r(o):r.current=o}}catch(A){je(e,n,A)}}function ai(e,n){var r=e.ref,o=e.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){je(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){je(e,n,u)}else r.current=null}function _u(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var r=0;r<n.length;r++)Wv(e.stateNode,n[r])}function Og(e){for(var n=e.return;n!==null&&(pd(n)&&Wv(e.stateNode,n.stateNode),!dd(n));)n=n.return}function Bl(e){for(var n=e.return;n!==null&&(pd(n)&&lS(e.stateNode,n.stateNode),!dd(n));)n=n.return}function dd(e){return e.tag===5||e.tag===3||e.tag===27}function pd(e){return e&&e.tag===7&&e.stateNode!==null}function md(e){var n=e.type,r=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break t;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){je(e,e.return,u)}}function gd(e,n,r){try{var o=e.stateNode;ky(o,e.type,r,n),o[Bt]=n}catch(u){je(e,e.return,u)}}function Pg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Nr(e.type)||e.tag===4}function vd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Pg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Nr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _d(e,n,r,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(u),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=ma)),_u(e,o),Ve=!0;else if(u!==4&&(u===27&&(_u(e,o),o=null,Nr(e.type)&&(r=e.stateNode,n=null)),e=e.child,e!==null))for(_d(e,n,r,o),e=e.sibling;e!==null;)_d(e,n,r,o),e=e.sibling}function xu(e,n,r,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?r.insertBefore(u,n):r.appendChild(u),_u(e,o),Ve=!0;else if(u!==4&&(u===27&&(_u(e,o),o=null,Nr(e.type)&&(r=e.stateNode)),e=e.child,e!==null))for(xu(e,n,r,o),e=e.sibling;e!==null;)xu(e,n,r,o),e=e.sibling}function zg(e){var n=e.stateNode,r=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);ri(n,o,r),n[Dt]=e,n[Bt]=r}catch(d){je(e,e.return,d)}}var yu=!1,Li=null;function Bg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(yu=!0)}var xa=null;function Ig(){var e=xa;return xa=null,e}var Mi=0;function co(e,n,r,o,u){return Mi=0,Fg(e.child,n,r,o,u)}function Fg(e,n,r,o,u){for(var d=!1;e!==null;){if(e.tag===5){var y=e.stateNode;if(o!==null){var A=e0(y);o.push(A),A.view&&(d=!0)}else d||e0(y).view&&(d=!0);yu=!0,Iv(y,Mi===0?n:n+"_"+Mi,r),Mi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Fg(e.child,n,r,o,u)&&(d=!0));e=e.sibling}return d}function ya(e,n){for(;e!==null;)e.tag===5?Fv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ya(e.child,n)),e=e.sibling}function Su(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Su(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var r=n.name;n=Va(n.default,n.share),n!=="none"&&(co(e,r,n,null,!1)||ya(e.child,!1))}e=e.sibling}}function xd(e,n){if(e.tag===30){var r=e.stateNode,o=e.memoizedProps,u=Ha(o,r),d=Va(o.default,r.paired?o.share:o.enter);d!=="none"?co(e,u,d,null,!1)?(Su(e),r.paired||n||_o(e,o.onEnter)):ya(e.child,!1):Su(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xd(e,n),e=e.sibling;else Su(e)}function yd(e){if(Li!==null&&Li.size!==0){var n=Li;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var r=e.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var d=Va(r.default,r.share);if(d!=="none"&&(co(e,o,d,null,!1)?(d=e.stateNode,u.paired=d,d.paired=u,_o(e,r.onShare)):ya(e.child,!1)),n.delete(o),n.size===0)break}}}yd(e)}e=e.sibling}}}function Sd(e){if(e.tag===30){var n=e.memoizedProps,r=Ha(n,e.stateNode),o=Li!==null?Li.get(r):void 0,u=Va(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(co(e,r,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,Li.delete(r),_o(e,n.onShare)):_o(e,n.onExit):ya(e.child,!1)),Li!==null&&yd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Sd(e),e=e.sibling;else Li!==null&&yd(e)}function Hg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=Ha(n,e.stateNode);n=Va(n.default,n.update),e.flags&=-5,n!=="none"&&co(e,r,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Hg(e);e=e.sibling}}function Md(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ya(e.child,!1))}Md(e)}e=e.sibling}}function Mu(e){if(e.tag===30)e.stateNode.paired=null,ya(e.child,!1),Md(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Mu(e),e=e.sibling;else Md(e)}function Vg(e){for(e=e.child;e!==null;)e.tag===30?ya(e.child,!1):(e.subtreeFlags&33554432)!==0&&Vg(e),e=e.sibling}function Ed(e,n,r,o,u,d,y){for(var A=!1;n!==null;){if(n.tag===5){var G=n.stateNode;if(d!==null&&Mi<d.length){var tt=d[Mi],lt=e0(G);(tt.view||lt.view)&&(A=!0);var _t;if(_t=(e.flags&4)===0)if(lt.clip)_t=!0;else{_t=tt.rect;var J=lt.rect;_t=_t.y!==J.y||_t.x!==J.x||_t.height!==J.height||_t.width!==J.width}_t&&(e.flags|=4),lt.abs?lt=!tt.abs:(tt=tt.rect,lt=lt.rect,lt=tt.height!==lt.height||tt.width!==lt.width),lt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Iv(G,Mi===0?r:r+"_"+Mi,u),A&&(e.flags&4)!==0||(xa===null&&(xa=[]),xa.push(G,Mi===0?o:o+"_"+Mi,n.memoizedProps)),Mi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?e.flags|=n.flags&32:Ed(e,n.child,r,o,u,d,y)&&(A=!0));n=n.sibling}return A}function Gg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var r=e.memoizedProps,o=e.stateNode,u=Ha(r,o),d=Va(r.default,r.update),y;y=e.memoizedState,e.memoizedState=null,o=e;var A=e.child;Mi=0,u=Ed(o,A,u,u,d,y,!1),(e.flags&4)!==0&&u&&_o(e,r.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Gg(e);e=e.sibling}}var Zn=!1,Ye=!1,Sa=!1,Td=!1,kg=typeof WeakSet=="function"?WeakSet:Set,jn=null,Ma=!1,Il=!1,Eu=!1,bd=!1;function _y(e,n,r){if(e=e.containerInfo,Qd=wo,e=Ym(e),fh(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var d=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break t}var A=0,G=-1,tt=-1,lt=0,_t=0,J=e,st=null;e:for(;;){for(var Pt;J!==o||d!==0&&J.nodeType!==3||(G=A+d),J!==y||u!==0&&J.nodeType!==3||(tt=A+u),J.nodeType===3&&(A+=J.nodeValue.length),(Pt=J.firstChild)!==null;)st=J,J=Pt;for(;;){if(J===e)break e;if(st===o&&++lt===d&&(G=A),st===y&&++_t===u&&(tt=A),(Pt=J.nextSibling)!==null)break;J=st,st=J.parentNode}J=Pt}o=G===-1||tt===-1?null:{start:G,end:tt}}else o=null}o=o||{start:0,end:0}}else o=null;for(Kd={focusedElem:e,selectionRange:o},wo=!1,r=(r&335544064)===r,jn=n,n=r?9270:1024;jn!==null;){if(e=jn,r&&(o=e.deletions,o!==null))for(d=0;d<o.length;d++)r&&Sd(o[d]);if(e.alternate===null&&(e.flags&2)!==0)r&&Bg(e),Tu(r);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Sd(o),Tu(r);continue}else if(o!==null&&o.memoizedState!==null){r&&Bg(e),Tu(r);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,jn=o):(r&&Hg(e),Tu(r))}}Li=null}function Tu(e){for(;jn!==null;){var n=jn,r=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var d=n.stateNode;try{var y=_s(n.type,u);r=d.getSnapshotBeforeUpdate(y,o),d.__reactInternalSnapshotBeforeUpdate=r}catch(A){je(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)a0(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":a0(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=Ha(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=Va(u.default,u.update),u!=="none"&&co(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,jn=o;break}jn=n.return}}function qg(e,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:Ea(e,r),o&4&&zl(5,r);break;case 1:if(Ea(e,r),o&4)if(e=r.stateNode,n===null)try{e.componentDidMount()}catch(y){je(r,r.return,y)}else{var u=_s(r.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){je(r,r.return,y)}}o&64&&Ug(r),o&512&&_a(r,r.return);break;case 3:if(Ea(e,r),o&64&&(e=r.updateQueue,e!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{S1(e,n)}catch(y){je(r,r.return,y)}}break;case 27:n===null&&o&4&&zg(r);case 26:case 5:Ea(e,r),n===null&&o&4&&md(r),o&512&&_a(r,r.return);break;case 12:Ea(e,r);break;case 31:Ea(e,r),o&4&&Zg(e,r);break;case 13:Ea(e,r),o&4&&jg(e,r),o&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=Dy.bind(null,r),fS(e,r))));break;case 22:if(o=r.memoizedState!==null||Zn,!o){var d=n!==null&&n.memoizedState!==null||Ye;n=Zn,u=Ye,Zn=o,(Ye=d)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),na(e,r,o)):Ea(e,r),Zn=n,Ye=u}break;case 30:Ea(e,r),o&512&&_a(r,r.return);break;case 7:o&512&&_a(r,r.return);default:Ea(e,r)}}function Ad(e,n){for(e=e.child;e!==null;)Xg(e,n),e=e.sibling}function Xg(e,n){switch(e.tag){case 5:case 26:try{var r=e.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,d=e.memoizedProps.style,y=d!=null&&d.hasOwnProperty("display")?d.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(G){je(e,e.return,G)}Cd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ve=!0}catch(G){je(e,e.return,G)}break;case 18:try{var A=e.stateNode;n?Bv(A,!0):Bv(e.stateNode,!1)}catch(G){je(e,e.return,G)}break;case 22:case 23:e.memoizedState===null&&Ad(e,n);break;default:Ad(e,n)}}function Cd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var r=e,o=n;switch(r.tag){case 4:Xg(r,o);break t;case 22:r.memoizedState===null&&Cd(r,o);break t;default:Cd(r,o)}}e=e.sibling}}function Wg(e){var n=e.alternate;n!==null&&(e.alternate=null,Wg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&we(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pn=null,Ei=!1;function ta(e,n,r){for(r=r.child;r!==null;)Yg(e,n,r),r=r.sibling}function Yg(e,n,r){if(un&&typeof un.onCommitFiberUnmount=="function")try{un.onCommitFiberUnmount(Pe,r)}catch{}switch(r.tag){case 26:Ye||ai(r,n),ta(e,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Ye&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Ye||ai(r,n),Bl(r);var o=pn,u=Ei;Nr(r.type)&&(pn=r.stateNode,Ei=!1),ta(e,n,r),Kv(r.stateNode,r.type,r.memoizedProps),pn=o,Ei=u;break;case 5:Ye||ai(r,n),Bl(r);case 6:if(r.tag===6&&Bl(r),o=pn,u=Ei,pn=null,ta(e,n,r),pn=o,Ei=u,pn!==null)if(Ei)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(r.stateNode),Ve=!0}catch(d){je(r,n,d)}else try{pn.removeChild(r.stateNode),Ve=!0}catch(d){je(r,n,d)}break;case 18:pn!==null&&(Ei?(e=pn,zv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),Ro(e)):zv(pn,r.stateNode));break;case 4:o=pn,u=Ei,pn=r.stateNode.containerInfo,Ei=!0,ta(e,n,r),pn=o,Ei=u;break;case 0:case 11:case 14:case 15:Ar(2,r,n),Ye||Ar(4,r,n),ta(e,n,r);break;case 1:Ye||(ai(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&Ng(r,n,o)),ta(e,n,r);break;case 21:ta(e,n,r);break;case 22:Ye=(o=Ye)||r.memoizedState!==null,ta(e,n,r),Ye=o;break;case 30:ai(r,n),ta(e,n,r);break;case 7:Ye||ai(r,n),ta(e,n,r);break;default:ta(e,n,r)}}function Zg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ro(e)}catch(r){je(n,n.return,r)}}}function jg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ro(e)}catch(r){je(n,n.return,r)}}function xy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new kg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new kg),n;default:throw Error(s(435,e.tag))}}function bu(e,n){var r=xy(e);n.forEach(function(o){if(!r.has(o)){r.add(o);var u=Ly.bind(null,e,o);o.then(u,u)}})}function mi(e,n,r){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var d=o[u],y=e,A=n,G=A;t:for(;G!==null;){switch(G.tag){case 27:if(Nr(G.type)){pn=G.stateNode,Ei=!1;break t}break;case 5:pn=G.stateNode,Ei=!1;break t;case 3:case 4:pn=G.stateNode.containerInfo,Ei=!0;break t}G=G.return}if(pn===null)throw Error(s(160));Yg(y,A,d),pn=null,Ei=!1,y=d.alternate,y!==null&&(y.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Qg(n,e,r),n=n.sibling}var ea=null;function Qg(e,n,r){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var d=0;d<o.length;d++){var y=o[d];y.ref.impl=y.nextImpl}mi(n,e,r),gi(e),u&4&&(Ar(3,e,e.return),zl(3,e),Ar(5,e,e.return));break;case 1:mi(n,e,r),gi(e),u&512&&(Ye||o===null||ai(o,o.return)),u&64&&Zn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(d=ea,mi(n,e,r),gi(e),u&512&&(Ye||o===null||ai(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=e.memoizedState,o===null)if(r===null)if(e.stateNode===null)if(Zn)e.stateNode=Nv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,r=e.memoizedProps,u=d.ownerDocument||d;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[sn]||o[Dt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),ri(o,n,r),o[Dt]=e,fn(o),n=o;break t;case"link":if(d=i2("link","href",u).get(n+(r.href||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){d.splice(y,1);break e}}o=u.createElement(n),ri(o,n,r),u.head.appendChild(o);break;case"meta":if(d=i2("meta","content",u).get(n+(r.content||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){d.splice(y,1);break e}}o=u.createElement(n),ri(o,n,r),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[Dt]=e,fn(o),n=o}e.stateNode=n}else Zn||f0(d,e.type,e.stateNode);else e.stateNode=n2(d,r,e.memoizedProps);else u!==r?(u===null?(n=o.stateNode,n===null||Ye||n.parentNode.removeChild(n)):u.count--,r===null?Zn||f0(d,e.type,e.stateNode):n2(d,r,e.memoizedProps)):r===null&&e.stateNode!==null&&gd(e,e.memoizedProps,o.memoizedProps);break;case 27:mi(n,e,r),gi(e),u&512&&(Ye||o===null||ai(o,o.return)),o!==null&&u&4&&gd(e,e.memoizedProps,o.memoizedProps);break;case 5:if(d=Sa,Sa=!1,mi(n,e,r),Sa=d,gi(e),u&512&&(Ye||o===null||ai(o,o.return)),e.flags&32){n=e.stateNode;try{Xs(n,""),Ve=!0}catch(lt){je(e,e.return,lt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,gd(e,n,o!==null?o.memoizedProps:n)),u&1024&&(Td=!0);break;case 6:if(mi(n,e,r),gi(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,r=e.stateNode;try{r.nodeValue=n,Ve=!0}catch(lt){je(e,e.return,lt)}}break;case 3:if(Ve=!1,Hu=null,d=ea,ea=Yl(n.containerInfo),mi(n,e,r),ea=d,gi(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ro(n.containerInfo)}catch(lt){je(e,e.return,lt)}Td&&(Td=!1,Kg(e)),Ve=!1;break;case 4:u=Sa,Sa=Zn,o=vm(),d=ea,ea=Yl(e.stateNode.containerInfo),mi(n,e,r),gi(e),ea=d,Ve&&Il&&(Eu=!0),Ve=o,Sa=u;break;case 12:mi(n,e,r),gi(e);break;case 31:mi(n,e,r),gi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 13:mi(n,e,r),gi(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(wu=Q()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 22:d=e.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var A=Zn,G=Ye,tt=Sa;Zn=A||d,Sa=tt||d,Ye=G||y,mi(n,e,r),Ye=G,Sa=tt,Zn=A,gi(e),u&8192&&(n=e.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||o===null||y||Zn||Ye||(n=y||Ye,r=Zn,o=Ye,Zn=d||Zn,Ye=n,Cr(e,2),Zn=r,Ye=o),!d&&Sa||Ad(e,d)),u&4&&(n=e.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,bu(e,r))));break;case 19:mi(n,e,r),gi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 30:u&512&&(Ye||o===null||ai(o,o.return)),u=vm(),d=Il,y=(r&335544064)===r,A=e.memoizedProps,Il=y&&Va(A.default,A.update)!=="none",mi(n,e,r),gi(e),y&&o!==null&&Ve&&(e.flags|=4),Il=d,Ve=u;break;case 21:break;case 7:u&512&&(Ye||o===null||ai(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:mi(n,e,r),gi(e)}}function gi(e){var n=e.flags;if(n&2){try{for(var r,o=e.return;o!==null;){if(Pg(o)){r=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(pd(u)){var d=u.stateNode;o===null?o=[d]:o.push(d)}if(dd(u))break;u=u.return}var y=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var A=r.stateNode,G=vd(e);xu(e,G,A,y);break;case 5:var tt=r.stateNode;r.flags&32&&(Xs(tt,""),r.flags&=-33);var lt=vd(e);xu(e,lt,tt,y);break;case 3:case 4:var _t=r.stateNode.containerInfo,J=vd(e);_d(e,J,_t,y);break;default:throw Error(s(161))}}catch(st){je(e,e.return,st)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Kg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Kg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,wo=!0,n.reset(),wo=!1),e=e.sibling}}function uo(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Jg(n,e),n=n.sibling;else Gg(n)}function Jg(e,n){var r=e.alternate;if(r===null)xd(e,!1);else switch(e.tag){case 3:if(bd=Ma=!1,Ig(),uo(n,e),!Ma&&!Eu){if(e=xa,e!==null)for(var o=0;o<e.length;o+=3){r=e[o];var u=e[o+1];Fv(r,e[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}xa=null;break;case 5:uo(n,e);break;case 4:o=Ma,Ma=!1,uo(n,e),Ma&&(Eu=!0),Ma=o;break;case 22:e.memoizedState===null&&(r.memoizedState!==null?xd(e,!1):uo(n,e));break;case 30:o=Ma,u=Ig(),Ma=!1,uo(n,e),Ma&&(e.flags|=4);var d=e.memoizedProps,y=e.stateNode;n=Ha(d,y),y=Ha(r.memoizedProps,y);var A=Va(d.default,d.update);A==="none"?n=!1:(d=r.memoizedState,r.memoizedState=null,r=e.child,Mi=0,n=Ed(e,r,n,y,A,d,!0),Mi!==(d===null?0:d.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(_o(e,e.memoizedProps.onUpdate),xa=u):u!==null&&(u.push.apply(u,xa),xa=u),Ma=(e.flags&32)!==0?!0:o;break;default:uo(n,e)}}function Ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)qg(e,n.alternate,n),n=n.sibling}function Cr(e,n){for(e=e.child;e!==null;){var r=e,o=n;switch(r.tag){case 0:case 11:case 14:case 15:Ar(4,r,r.return),Cr(r,o);break;case 1:ai(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&Ng(r,r.return,u),Cr(r,o);break;case 27:(o&2)!==0&&Kv(r.stateNode,r.type,r.memoizedProps);case 5:ai(r,r.return),r.tag!==5&&r.tag!==27||Bl(r),Cr(r,o);break;case 6:Bl(r);break;case 26:ai(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Ye||u.parentNode.removeChild(u),Cr(r,o);break;case 22:r.memoizedState===null&&Cr(r,o);break;case 30:ai(r,r.return),Cr(r,o);break;case 7:ai(r,r.return);default:Cr(r,o)}e=e.sibling}}function na(e,n,r){for(r=(n.subtreeFlags&8772)!==0?r:r&-2,n=n.child;n!==null;){var o=n.alternate,u=e,d=n,y=d.flags,A=(r&1)!==0;switch(d.tag){case 0:case 11:case 15:na(u,d,r),zl(4,d);break;case 1:if(na(u,d,r),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){je(o,o.return,lt)}if(o=d,u=o.updateQueue,u!==null){var G=o.stateNode;try{var tt=u.shared.hiddenCallbacks;if(tt!==null)for(u.shared.hiddenCallbacks=null,u=0;u<tt.length;u++)y1(tt[u],G)}catch(lt){je(o,o.return,lt)}}A&&y&64&&Ug(d),_a(d,d.return);break;case 27:(r&2)!==0&&zg(d);case 5:d.tag!==5&&d.tag!==27||Og(d),na(u,d,r),A&&o===null&&y&4&&md(d),_a(d,d.return);break;case 6:Og(d);break;case 26:G=d.stateNode,d.memoizedState!==null||G===null||Zn||f0(Yl(G.ownerDocument),d.type,G),na(u,d,r),A&&o===null&&y&4&&md(d),_a(d,d.return);break;case 12:na(u,d,r);break;case 31:na(u,d,r),A&&y&4&&Zg(u,d);break;case 13:na(u,d,r),A&&y&4&&jg(u,d);break;case 22:d.memoizedState===null&&na(u,d,r),_a(d,d.return);break;case 30:na(u,d,r),_a(d,d.return);break;case 7:_a(d,d.return);default:na(u,d,r)}n=n.sibling}}function wd(e,n){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&El(r))}function Rd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&El(e))}function ji(e,n,r,o){var u=(r&335544064)===r;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)$g(e,n,r,o),n=n.sibling;else u&&Vg(n)}function $g(e,n,r,o){var u=(r&335544064)===r;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:ji(e,n,r,o),d&2048&&zl(9,n);break;case 1:ji(e,n,r,o);break;case 3:ji(e,n,r,o),u&&bd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&El(d)));break;case 12:if(d&2048){ji(e,n,r,o),d=n.stateNode;try{var y=n.memoizedProps,A=y.id,G=y.onPostCommit;typeof G=="function"&&G(A,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(tt){je(n,n.return,tt)}}else ji(e,n,r,o);break;case 31:ji(e,n,r,o);break;case 13:ji(e,n,r,o);break;case 23:break;case 22:y=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Mu(A),y._visibility&2?ji(e,n,r,o):Fl(e,n)):(u&&A!==null&&A.memoizedState!==null&&Mu(n),y._visibility&2?ji(e,n,r,o):(y._visibility|=2,fo(e,n,r,o,(n.subtreeFlags&10256)!==0||!1))),d&2048&&wd(A,n);break;case 24:ji(e,n,r,o),d&2048&&Rd(n.alternate,n);break;case 30:u&&(d=n.alternate,d!==null&&(ya(d.child,!0),ya(n.child,!0))),ji(e,n,r,o);break;default:ji(e,n,r,o)}}function fo(e,n,r,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,y=n,A=r,G=o,tt=y.flags;switch(y.tag){case 0:case 11:case 15:fo(d,y,A,G,u),zl(8,y);break;case 23:break;case 22:var lt=y.stateNode;y.memoizedState!==null?lt._visibility&2?fo(d,y,A,G,u):Fl(d,y):(lt._visibility|=2,fo(d,y,A,G,u)),u&&tt&2048&&wd(y.alternate,y);break;case 24:fo(d,y,A,G,u),u&&tt&2048&&Rd(y.alternate,y);break;default:fo(d,y,A,G,u)}n=n.sibling}}function Fl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=e,o=n,u=o.flags;switch(o.tag){case 22:Fl(r,o),u&2048&&wd(o.alternate,o);break;case 24:Fl(r,o),u&2048&&Rd(o.alternate,o);break;default:Fl(r,o)}n=n.sibling}}var xs=8192;function ys(e,n,r){if(e.subtreeFlags&xs)for(e=e.child;e!==null;)tv(e,n,r),e=e.sibling}function tv(e,n,r){switch(e.tag){case 26:ys(e,n,r),e.flags&xs&&(e.memoizedState!==null?bS(r,ea,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&o2(r,e)));break;case 5:ys(e,n,r),e.flags&xs&&(e=e.stateNode,(n&335544128)===n&&o2(r,e));break;case 3:case 4:var o=ea;ea=Yl(e.stateNode.containerInfo),ys(e,n,r),ea=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=xs,xs=16777216,ys(e,n,r),xs=o):ys(e,n,r));break;case 30:if((e.flags&xs)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,Li===null&&(Li=new Map),Li.set(o,u)}ys(e,n,r);break;default:ys(e,n,r)}}function ev(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Hl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];jn=o,iv(o,e)}ev(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nv(e),e=e.sibling}function nv(e){switch(e.tag){case 0:case 11:case 15:Hl(e),e.flags&2048&&Ar(9,e,e.return);break;case 3:Hl(e);break;case 12:Hl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Au(e)):Hl(e);break;default:Hl(e)}}function Au(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];jn=o,iv(o,e)}ev(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ar(8,n,n.return),Au(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Au(n));break;default:Au(n)}e=e.sibling}}function iv(e,n){for(;jn!==null;){var r=jn;switch(r.tag){case 0:case 11:case 15:Ar(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:El(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,jn=o;else t:for(r=e;jn!==null;){o=jn;var u=o.sibling,d=o.return;if(Wg(o),o===r){jn=null;break t}if(u!==null){u.return=d,jn=u;break t}jn=d}}}var yy={getCacheForType:function(e){var n=ei(Rn),r=n.data.get(e);return r===void 0&&(r=e(),n.data.set(e,r)),r},cacheSignal:function(){return ei(Rn).controller.signal}},Sy=typeof WeakMap=="function"?WeakMap:Map,Xe=0,rn=null,Re=null,Ne=0,Ze=0,Ui=null,wr=!1,ho=!1,Dd=!1,Qa=0,Sn=0,Rr=0,Ss=0,Cu=0,Ni=0,po=0,Vl=null,Ti=null,Ld=!1,wu=0,av=0,Ru=1/0,Du=null,Dr=null,gn=0,ia=null,Ms=null,Ta=0,Ud=0,Nd=null,rv=null,mo=null,go=null,vo=null,Gl=0,Lu=null;function Oi(){return(Xe&2)!==0&&Ne!==0?Ne&-Ne:Nt.T!==null?kd():it()}function sv(){if(Ni===0)if((Ne&536870912)===0||Me){var e=ns;ns<<=1,(ns&3932160)===0&&(ns=262144),Ni=e}else Ni=536870912;return e=ni.current,e!==null&&(e.flags|=32),Ni}function _o(e,n){if(n!=null){var r=e.stateNode,o=r.ref;o===null&&(o=r.ref=Hv(Ha(e.memoizedProps,r))),go===null&&(go=[]),go.push(n.bind(null,o))}}function bi(e,n,r){(e===rn&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)&&(xo(e,0),Lr(e,Ne,Ni,!1)),is(e,r),((Xe&2)===0||e!==rn)&&(e===rn&&((Xe&2)===0&&(Ss|=r),Sn===4&&Lr(e,Ne,Ni,!1)),ba(e))}function ov(e,n,r){if((Xe&6)!==0)throw Error(s(327));var o=!r&&(n&127)===0&&(n&e.expiredLanes)===0||fr(e,n),u=o?Ty(e,n):Pd(e,n,!0),d=o;do{if(u===0){ho&&!o&&Lr(e,n,0,!1);break}else{if(r=e.current.alternate,d&&!My(r)){u=Pd(e,n,!1),d=!1;continue}if(u===2){if(d=n,e.errorRecoveryDisabledLanes&d)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var A=e;u=Vl;var G=A.current.memoizedState.isDehydrated;if(G&&(xo(A,y).flags|=256),y=Pd(A,y,!1),y!==2&&y!==6){if(Dd&&!G){A.errorRecoveryDisabledLanes|=d,Ss|=d,u=4;break t}d=Ti,Ti=u,d!==null&&(Ti===null?Ti=d:Ti.push.apply(Ti,d))}u=y}if(d=!1,u!==2)continue}}if(u===1){xo(e,0),Lr(e,n,0,!0);break}t:{switch(o=e,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Lr(o,n,Ni,!wr);break t;case 2:Ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=wu+300-Q(),10<u)){if(Lr(o,n,Ni,!wr),za(o,0,!0)!==0)break t;Ta=n,o.timeoutHandle=t0(lv.bind(null,o,r,Ti,Du,Ld,n,Ni,Ss,po,wr,d,"Throttled",-0,0),u);break t}lv(o,r,Ti,Du,Ld,n,Ni,Ss,po,wr,d,null,-0,0)}}break}while(!0);ba(e)}function lv(e,n,r,o,u,d,y,A,G,tt,lt,_t,J,st){e.timeoutHandle=-1;var Pt=n.subtreeFlags,Qt=(d&335544064)===d;if(_t=null,(Qt||Pt&8192||(Pt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ma},Li=null,tv(n,d,_t),Qt&&(Pt=_t,Qt=e.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=Ql.bind(Pt),Qt.finished.then(Pt,Pt))),Pt=(d&62914560)===d?wu-Q():(d&4194048)===d?av-Q():0,Pt=AS(_t,Pt),Pt!==null)){Ta=d,e.cancelPendingCommit=Pt(gv.bind(null,e,n,d,r,o,u,y,A,G,tt,lt,_t,null,J,st)),Lr(e,d,y,!tt);return}gv(e,n,d,r,o,u,y,A,G,tt,lt,_t)}function My(e){for(var n=e;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],d=u.getSnapshot;u=u.value;try{if(!Ri(d(),u))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Lr(e,n,r,o){n=ul(e,n),n&=~Cu,n&=~Ss,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var d=31-oi(u),y=1<<d;o[d]=-1,u&=~y}r!==0&&Rc(e,r,n)}function Uu(){return(Xe&6)===0?(kl(0),!1):!0}function Od(){if(Re!==null){if(Ze===0)var e=Re.return;else e=Re,qa=cs=null,Gh(e),ao=null,Al=0,e=Re;for(;e!==null;)Lg(e.alternate,e),e=e.return;Re=null}}function xo(e,n){var r=e.timeoutHandle;return r!==-1&&(e.timeoutHandle=-1,Wy(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Ta=0,Od(),rn=e,Re=r=Ga(e.current,null),Ne=n,Ze=0,Ui=null,wr=!1,ho=fr(e,n),Dd=!1,po=Ni=Cu=Ss=Rr=Sn=0,Ti=Vl=null,Ld=!1,Qa=ul(e,n),Hc(),r}function cv(e,n){_e=null,Nt.H=fu,n===io||n===Kc?(n=g1(),Ze=3):n===Rh?(n=g1(),Ze=4):Ze=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ui=n,Re===null&&(Sn=1,hu(e,Xi(n,e.current)))}function uv(){var e=ni.current;return e===null?!0:(Ne&4194048)===Ne?ci===null:(Ne&62914560)===Ne||(Ne&536870912)!==0?e===ci:!1}function fv(){var e=Nt.H;return Nt.H=fu,e===null?fu:e}function hv(){var e=Nt.A;return Nt.A=yy,e}function Nu(){Sn=4,wr||(Ne&4194048)!==Ne&&ni.current!==null||(ho=!0),(Rr&134217727)===0&&(Ss&134217727)===0||rn===null||Lr(rn,Ne,Ni,!1)}function Pd(e,n,r){var o=Xe;Xe|=2;var u=fv(),d=hv();(rn!==e||Ne!==n)&&(Du=null,xo(e,n)),n=!1;var y=Sn;t:do try{if(Ze!==0&&Re!==null){var A=Re,G=Ui;switch(Ze){case 8:Od(),y=6;break t;case 3:case 2:case 9:case 6:ni.current===null&&(n=!0);var tt=Ze;if(Ze=0,Ui=null,yo(e,A,G,tt),r&&ho){y=0;break t}break;default:tt=Ze,Ze=0,Ui=null,yo(e,A,G,tt)}}Ey(),y=Sn;break}catch(lt){cv(e,lt)}while(!0);return n&&e.shellSuspendCounter++,qa=cs=null,Xe=o,Nt.H=u,Nt.A=d,Re===null&&(rn=null,Ne=0,Hc()),y}function Ey(){for(;Re!==null;)dv(Re)}function Ty(e,n){var r=Xe;Xe|=2;var o=fv(),u=hv();rn!==e||Ne!==n?(Du=null,Ru=Q()+500,xo(e,n)):ho=fr(e,n);t:do try{if(Ze!==0&&Re!==null){n=Re;var d=Ui;e:switch(Ze){case 1:Ze=0,Ui=null,yo(e,n,d,1);break;case 2:case 9:if(p1(d)){Ze=0,Ui=null,pv(n);break}n=function(){Ze!==2&&Ze!==9||rn!==e||(Ze=7),ba(e)},d.then(n,n);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:p1(d)?(Ze=0,Ui=null,pv(n)):(Ze=0,Ui=null,yo(e,n,d,7));break;case 5:var y=null;switch(Re.tag){case 26:y=Re.memoizedState;case 5:case 27:var A=Re;if(y?r2(y):A.stateNode.complete){Ze=0,Ui=null;var G=A.sibling;if(G!==null)Re=G;else{var tt=A.return;tt!==null?(Re=tt,Ou(tt)):Re=null}break e}}Ze=0,Ui=null,yo(e,n,d,5);break;case 6:Ze=0,Ui=null,yo(e,n,d,6);break;case 8:Od(),Sn=6;break t;default:throw Error(s(462))}}by();break}catch(lt){cv(e,lt)}while(!0);return qa=cs=null,Nt.H=o,Nt.A=u,Xe=r,Re!==null?0:(rn=null,Ne=0,Hc(),Sn)}function by(){for(;Re!==null&&!ve();)dv(Re)}function dv(e){var n=Rg(e.alternate,e,Qa);e.memoizedProps=e.pendingProps,n===null?Ou(e):Re=n}function pv(e){var n=e,r=n.alternate;switch(n.tag){case 15:case 0:n=Mg(r,n,n.pendingProps,n.type,void 0,Ne);break;case 11:n=Mg(r,n,n.pendingProps,n.type.render,n.ref,Ne);break;case 5:Gh(n);var o=n;o===Yn&&(Me?(Wc(o),o.tag===5&&o.stateNode!=null&&(on=o.stateNode)):(Wc(o),Me=!0));default:Lg(r,n),n=Re=i1(n,Qa),n=Rg(r,n,Qa)}e.memoizedProps=e.pendingProps,n===null?Ou(e):Re=n}function yo(e,n,r,o){qa=cs=null,Gh(n),ao=null,Al=0;var u=n.return;try{if(hy(e,u,n,r,Ne)){Sn=1,hu(e,Xi(r,e.current)),Re=null;return}}catch(d){if(u!==null)throw Re=u,d;Sn=1,hu(e,Xi(r,e.current)),Re=null;return}n.flags&32768?(Me||o===1?e=!0:ho||(Ne&536870912)!==0?e=!1:(wr=e=!0,(o===2||o===9||o===3||o===6)&&(o=ni.current,o!==null&&o.tag===13&&(o.flags|=16384))),mv(n,e)):Ou(n)}function Ou(e){var n=e;do{if((n.flags&32768)!==0){mv(n,wr);return}e=n.return;var r=gy(n.alternate,n,Qa);if(r!==null){Re=r;return}if(n=n.sibling,n!==null){Re=n;return}Re=n=e}while(n!==null);Sn===0&&(Sn=5)}function mv(e,n){do{var r=vy(e.alternate,e);if(r!==null){r.flags&=32767,Re=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(e=e.sibling,e!==null)){Re=e;return}Re=e=r}while(e!==null);Sn=6,Re=null}function gv(e,n,r,o,u,d,y,A,G,tt,lt,_t){e.cancelPendingCommit=null;do Pu();while(gn!==0);if((Xe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===rn&&(Re=rn=null,Ne=0),Ms=n,ia=e,Ta=r,Nd=u,rv=o,Ay(e,n,r,y,A,G,_t)}}function Ay(e,n,r,o,u,d,y){var A=n.lanes|n.childLanes;if(Ud=A,A|=gh,Yf(e,r,A,o,u,d),go=null,(r&335544064)===r?(vo=ty(e),o=10262):(vo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,Uy(Ht,function(){return Fd(),null})):(e.callbackNode=null,e.callbackPriority=0),yu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Nt.T,Nt.T=null,u=qt.p,qt.p=2,d=Xe,Xe|=4;try{_y(e,n,r)}finally{Xe=d,qt.p=u,Nt.T=o}}gn=1,yu?mo=Jy(y,e.containerInfo,vo,zd,Bd,wy,Id,Fd,Cy):(zd(),Bd(),Id())}function Cy(e){if(gn!==0){var n=ia.onRecoverableError;n(e,{componentStack:null})}}function wy(){gn===3&&(gn=0,Jg(Ms,ia),gn=4)}function zd(){if(gn===1){gn=0;var e=ia,n=Ms,r=Ta,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Nt.T,Nt.T=null;var u=qt.p;qt.p=2;var d=Xe;Xe|=4;try{Il=Eu=!1,Qg(n,e,r),r=Kd;var y=Ym(e.containerInfo),A=r.focusedElem,G=r.selectionRange;if(y!==A&&A&&A.ownerDocument&&Wm(A.ownerDocument.documentElement,A)){if(G!==null&&fh(A)){var tt=G.start,lt=G.end;if(lt===void 0&&(lt=tt),"selectionStart"in A)A.selectionStart=tt,A.selectionEnd=Math.min(lt,A.value.length);else{var _t=A.ownerDocument||document,J=_t&&_t.defaultView||window;if(J.getSelection){var st=J.getSelection(),Pt=A.textContent.length,Qt=Math.min(G.start,Pt),xe=G.end===void 0?Qt:Math.min(G.end,Pt);!st.extend&&Qt>xe&&(y=xe,xe=Qt,Qt=y);var $=Xm(A,Qt),Y=Xm(A,xe);if($&&Y&&(st.rangeCount!==1||st.anchorNode!==$.node||st.anchorOffset!==$.offset||st.focusNode!==Y.node||st.focusOffset!==Y.offset)){var rt=_t.createRange();rt.setStart($.node,$.offset),st.removeAllRanges(),Qt>xe?(st.addRange(rt),st.extend(Y.node,Y.offset)):(rt.setEnd(Y.node,Y.offset),st.addRange(rt))}}}}for(_t=[],st=A;st=st.parentNode;)st.nodeType===1&&_t.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var vt=_t[A];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}wo=!!Qd,Kd=Qd=null}finally{Xe=d,qt.p=u,Nt.T=o}}e.current=n,gn=2}}function Bd(){if(gn===2){gn=0;var e=ia,n=Ms,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=Nt.T,Nt.T=null;var o=qt.p;qt.p=2;var u=Xe;Xe|=4;try{qg(e,n.alternate,n)}finally{Xe=u,qt.p=o,Nt.T=r}}gn=3}}function Id(){if(gn===4||gn===3){gn=0;var e=mo;mo=null,Ke();var n=ia,r=Ms,o=Ta,u=rv,d=(o&335544064)===o?10262:10256;if((r.subtreeFlags&d)!==0||(r.flags&d)!==0?gn=5:(gn=0,Ms=ia=null,vv(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(Dr=null),dt(o),r=r.stateNode,un&&typeof un.onCommitFiberRoot=="function")try{un.onCommitFiberRoot(Pe,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=Nt.T,d=qt.p,qt.p=2,Nt.T=null;try{for(var y=n.onRecoverableError,A=0;A<u.length;A++){var G=u[A];y(G.value,{componentStack:G.stack})}}finally{Nt.T=r,qt.p=d}}if(u=go,y=vo,vo=null,u!==null&&(go=null,y===null&&(y=[]),e!==null))for(G=0;G<u.length;G++)r=(0,u[G])(y),r!==void 0&&e.finished.finally(r);(Ta&3)!==0&&Pu(),ba(n),d=n.pendingLanes,(o&261930)!==0&&(d&42)!==0?n===Lu?Gl++:(Gl=0,Lu=n):(Gl=0,Lu=null),kl(0)}}function vv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,El(n)))}function Pu(){return mo!==null&&(mo.skipTransition(),mo=null),zd(),Bd(),Id(),Fd()}function Fd(){if(gn!==5)return!1;var e=ia,n=Ud;Ud=0;var r=dt(Ta),o=Nt.T,u=qt.p;try{qt.p=32>r?32:r,Nt.T=null,r=Nd,Nd=null;var d=ia,y=Ta;if(gn=0,Ms=ia=null,Ta=0,(Xe&6)!==0)throw Error(s(331));var A=Xe;if(Xe|=4,nv(d.current),$g(d,d.current,y,r),Xe=A,kl(0,!1),un&&typeof un.onPostCommitFiberRoot=="function")try{un.onPostCommitFiberRoot(Pe,d)}catch{}return!0}finally{qt.p=u,Nt.T=o,vv(e,n)}}function _v(e,n,r){n=Xi(r,n),n=nd(e.stateNode,n,2),e=Mr(e,n,2),e!==null&&(is(e,2),ba(e))}function je(e,n,r){if(e.tag===3)_v(e,e,r);else for(;n!==null;){if(n.tag===3){_v(n,e,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Dr===null||!Dr.has(o))){e=Xi(r,e),r=pg(2),o=Mr(n,r,2),o!==null&&(mg(r,o,n,e),is(o,2),ba(o));break}}n=n.return}}function Hd(e,n,r){var o=e.pingCache;if(o===null){o=e.pingCache=new Sy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(r)||(Dd=!0,u.add(r),e=Ry.bind(null,e,n,r),n.then(e,e))}function Ry(e,n,r){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,rn===e&&(Ne&r)===r&&((Sn===4||Sn===3&&(Ne&62914560)===Ne&&300>Q()-wu)&&(Xe&2)===0?xo(e,0):Cu|=r,po===Ne&&(po=0)),ba(e)}function xv(e,n){n===0&&(n=wc()),e=ss(e,n),e!==null&&(is(e,n),ba(e))}function Dy(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),xv(e,r)}function Ly(e,n){var r=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),xv(e,r)}function Uy(e,n){return Wt(e,n)}var So=null,Mo=null,Vd=!1,zu=!1,Gd=!1,Ur=0;function ba(e){e!==Mo&&e.next===null&&(Mo===null?So=Mo=e:Mo=Mo.next=e),zu=!0,Vd||(Vd=!0,Oy())}function kl(e,n){if(!Gd&&zu){Gd=!0;do for(var r=!1,o=So;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var y=o.suspendedLanes,A=o.pingedLanes;d=(1<<31-oi(42|e)+1)-1,d&=u&~(y&~A),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,Ev(o,d))}else d=Ne,d=za(o,o===rn?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||fr(o,d)||(r=!0,Ev(o,d));o=o.next}while(r);Gd=!1}}function Ny(){yv()}function yv(){zu=Vd=!1;var e=0;Ur!==0&&Xy()&&(e=Ur);for(var n=Q(),r=null,o=So;o!==null;){var u=o.next,d=Sv(o,n);d===0?(o.next=null,r===null?So=u:r.next=u,u===null&&(Mo=r)):(r=o,(e!==0||(d&3)!==0)&&(zu=!0)),o=u}gn!==0&&gn!==5||kl(e),Ur!==0&&(Ur=0)}function Sv(e,n){for(var r=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var y=31-oi(d),A=1<<y,G=u[y];G===-1?((A&r)===0||(A&o)!==0)&&(u[y]=Wf(A,n)):G<=n&&(e.expiredLanes|=A),d&=~A}if(n=rn,r=Ne,r=za(e,e===n?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,r===0||e===n&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&be(o),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||fr(e,r)){if(n=r&-r,n===e.callbackPriority)return n;switch(o!==null&&be(o),dt(r)){case 2:case 8:r=Tt;break;case 32:r=Ht;break;case 268435456:r=me;break;default:r=Ht}return o=Mv.bind(null,e),r=Wt(r,o),e.callbackPriority=n,e.callbackNode=r,n}return o!==null&&o!==null&&be(o),e.callbackPriority=2,e.callbackNode=null,2}function Mv(e,n){if(gn!==0&&gn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Pu()&&e.callbackNode!==r)return null;var o=Ne;return o=za(e,e===rn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(ov(e,o,n),Sv(e,Q()),e.callbackNode!=null&&e.callbackNode===r?Mv.bind(null,e):null)}function Ev(e,n){if(Pu())return null;ov(e,n,!0)}function Oy(){Yy(function(){(Xe&6)!==0?Wt(gt,Ny):yv()})}function kd(){if(Ur===0){var e=hs;e===0&&(e=es,es<<=1,(es&261888)===0&&(es=256)),Ur=e}return Ur}function Tv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Uc(e)}function Py(e,n,r,o,u){if(n==="submit"&&r&&r.stateNode===u){var d=Tv((u[Bt]||null).action),y=o.submitter;y&&(n=(n=y[Bt]||null)?Tv(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var A=new zc("action","action",null,o,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ur!==0){var G=new FormData(u,y);Kh(r,{pending:!0,data:G,method:u.method,action:d},null,G)}}else typeof d=="function"&&(A.preventDefault(),G=new FormData(u,y),Kh(r,{pending:!0,data:G,method:u.method,action:d},d,G))},currentTarget:u}]})}}for(var qd=0;qd<mh.length;qd++){var Xd=mh[qd],zy=Xd.toLowerCase(),By=Xd[0].toUpperCase()+Xd.slice(1);$i(zy,"on"+By)}$i(Qm,"onAnimationEnd"),$i(Km,"onAnimationIteration"),$i(Jm,"onAnimationStart"),$i("dblclick","onDoubleClick"),$i("focusin","onFocus"),$i("focusout","onBlur"),$i(Wx,"onTransitionRun"),$i(Yx,"onTransitionStart"),$i(Zx,"onTransitionCancel"),$i($m,"onTransitionEnd"),In("onMouseEnter",["mouseout","mouseover"]),In("onMouseLeave",["mouseout","mouseover"]),In("onPointerEnter",["pointerout","pointerover"]),In("onPointerLeave",["pointerout","pointerover"]),wn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wn("onBeforeInput",["compositionend","keypress","textInput","paste"]),wn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ql));function bv(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var o=e[r],u=o.event;o=o.listeners;t:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var A=o[y],G=A.instance,tt=A.currentTarget;if(A=A.listener,G!==d&&u.isPropagationStopped())break t;d=A,u.currentTarget=tt;try{d(u)}catch(lt){Fc(lt)}u.currentTarget=null,d=G}else for(y=0;y<o.length;y++){if(A=o[y],G=A.instance,tt=A.currentTarget,A=A.listener,G!==d&&u.isPropagationStopped())break t;d=A,u.currentTarget=tt;try{d(u)}catch(lt){Fc(lt)}u.currentTarget=null,d=G}}}}function De(e,n){var r=n[ce];r===void 0&&(r=n[ce]=new Set);var o=e+"__bubble";r.has(o)||(Av(n,e,2,!1),r.add(o))}function Wd(e,n,r){var o=0;n&&(o|=4),Av(r,e,o,n)}var Bu="_reactListening"+Math.random().toString(36).slice(2);function Yd(e){if(!e[Bu]){e[Bu]=!0,hr.forEach(function(r){r!=="selectionchange"&&(Iy.has(r)||Wd(r,!1,e),Wd(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Bu]||(n[Bu]=!0,Wd("selectionchange",!1,n))}}function Av(e,n,r,o){switch(m2(n)){case 2:var u=DS;break;case 8:u=LS;break;default:u=d0}r=u.bind(null,n,r,e),u=void 0,!eh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,r,{capture:!0,passive:u}):e.addEventListener(n,r,!0):u!==void 0?e.addEventListener(n,r,{passive:u}):e.addEventListener(n,r,!1)}function Zd(e,n,r,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var A=o.stateNode.containerInfo;if(A===u)break;if(y===4)for(y=o.return;y!==null;){var G=y.tag;if((G===3||G===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;A!==null;){if(y=$t(A),y===null)return;if(G=y.tag,G===5||G===6||G===26||G===27){o=d=y;continue t}A=A.parentNode}}o=o.return}Am(function(){var tt=d,lt=$f(r),_t=[];t:{var J=t1.get(e);if(J!==void 0){var st=zc,Pt=e;switch(e){case"keypress":if(Oc(r)===0)break t;case"keydown":case"keyup":st=Mx;break;case"focusin":Pt="focus",st=rh;break;case"focusout":Pt="blur",st=rh;break;case"beforeblur":case"afterblur":st=rh;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=Cx;break;case Qm:case Km:case Jm:st=dx;break;case $m:st=Rx;break;case"scroll":case"scrollend":st=lx;break;case"wheel":st=Lx;break;case"copy":case"cut":case"paste":st=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Lm;break;case"submit":st=bx;break;case"toggle":case"beforetoggle":st=Nx}var Qt=(n&4)!==0,xe=!Qt&&(e==="scroll"||e==="scrollend"),$=Qt?J!==null?J+"Capture":null:J;Qt=[];for(var Y=tt,rt;Y!==null;){var vt=Y;if(rt=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||rt===null||$===null||(vt=hl(Y,$),vt!=null&&Qt.push(Xl(Y,vt,rt))),xe)break;Y=Y.return}0<Qt.length&&(J=new st(J,Pt,null,r,lt),_t.push({event:J,listeners:Qt}))}}if((n&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",st&&r!==Jf&&(Pt=r.relatedTarget||r.fromElement)&&($t(Pt)||Pt[ae]))break t;(J||st)&&(Pt=lt.window===lt?lt:(st=lt.ownerDocument)?st.defaultView||st.parentWindow:window,J?(st=r.relatedTarget||r.toElement,J=tt,st=st?$t(st):null,st!==null&&(xe=c(st),Qt=st.tag,st!==xe||Qt!==5&&Qt!==27&&Qt!==6)&&(st=null)):(J=null,st=tt),J!==st&&(Qt=Rm,vt="onMouseLeave",$="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=Lm,vt="onPointerLeave",$="onPointerEnter",Y="pointer"),xe=J==null?Pt:Ue(J),rt=st==null?Pt:Ue(st),Pt=new Qt(vt,Y+"leave",J,r,lt),Pt.target=xe,Pt.relatedTarget=rt,vt=null,$t(lt)===tt&&(Qt=new Qt($,Y+"enter",st,r,lt),Qt.target=rt,Qt.relatedTarget=xe,vt=Qt),xe=vt,Qt=J&&st?I(J,st,Fy):null,J!==null&&Cv(_t,Pt,J,Qt,!1),st!==null&&xe!==null&&Cv(_t,xe,st,Qt,!0)))}t:{if(J=tt?Ue(tt):window,st=J.nodeName&&J.nodeName.toLowerCase(),st==="select"||st==="input"&&J.type==="file")var Xt=Fm;else if(Bm(J))if(Hm)Xt=kx;else{Xt=Vx;var Oe=Hx}else st=J.nodeName,!st||st.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?tt&&Kf(tt.elementType)&&(Xt=Fm):Xt=Gx;if(Xt&&(Xt=Xt(e,tt))){Im(_t,Xt,r,lt);break t}Oe&&Oe(e,J,tt)}switch(Oe=tt?Ue(tt):window,e){case"focusin":(Bm(Oe)||Oe.contentEditable==="true")&&(js=Oe,hh=tt,yl=null);break;case"focusout":yl=hh=js=null;break;case"mousedown":dh=!0;break;case"contextmenu":case"mouseup":case"dragend":dh=!1,Zm(_t,r,lt);break;case"selectionchange":if(Xx)break;case"keydown":case"keyup":Zm(_t,r,lt)}var ee;if(oh)t:{switch(e){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else Zs?Pm(e,r)&&(oe="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(oe="onCompositionStart");oe&&(Um&&r.locale!=="ko"&&(Zs||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Zs&&(ee=Cm()):(dr=lt,nh="value"in dr?dr.value:dr.textContent,Zs=!0)),Oe=Iu(tt,oe),0<Oe.length&&(oe=new Dm(oe,e,null,r,lt),_t.push({event:oe,listeners:Oe}),ee?oe.data=ee:(ee=zm(r),ee!==null&&(oe.data=ee)))),(ee=Px?zx(e,r):Bx(e,r))&&(oe=Iu(tt,"onBeforeInput"),0<oe.length&&(Oe=new Dm("onBeforeInput","beforeinput",null,r,lt),_t.push({event:Oe,listeners:oe}),Oe.data=ee)),Py(_t,e,tt,r,lt)}bv(_t,n)})}function Xl(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Iu(e,n){for(var r=n+"Capture",o=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=hl(e,r),u!=null&&o.unshift(Xl(e,u,d)),u=hl(e,n),u!=null&&o.push(Xl(e,u,d))),e.tag===3)return o;e=e.return}return[]}function Fy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cv(e,n,r,o,u){for(var d=n._reactName,y=[];r!==null&&r!==o;){var A=r,G=A.alternate,tt=A.stateNode;if(A=A.tag,G!==null&&G===o)break;A!==5&&A!==26&&A!==27||tt===null||(G=tt,u?(tt=hl(r,d),tt!=null&&y.unshift(Xl(r,tt,G))):u||(tt=hl(r,d),tt!=null&&y.push(Xl(r,tt,G)))),r=r.return}y.length!==0&&e.push({event:n,listeners:y})}var Hy=/\r\n?/g,Vy=/\u0000|\uFFFD/g;function wv(e){return(typeof e=="string"?e:""+e).replace(Hy,`
`).replace(Vy,"")}function Rv(e,n){return n=wv(n),wv(e)===n}function Qe(e,n,r,o,u,d){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Xs(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Xs(e,""+o);else return;break;case"className":Lc(e,"class",o);break;case"tabIndex":Lc(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Lc(e,r,o);break;case"style":Tm(e,o,d);return;case"data":if(n!=="object"){Lc(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){e.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Uc(o),e.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&Qe(e,n,"name",u.name,u,null),Qe(e,n,"formEncType",u.formEncType,u,null),Qe(e,n,"formMethod",u.formMethod,u,null),Qe(e,n,"formTarget",u.formTarget,u,null)):(Qe(e,n,"encType",u.encType,u,null),Qe(e,n,"method",u.method,u,null),Qe(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Uc(o),e.setAttribute(r,o);break;case"onClick":o!=null&&(e.onclick=ma);return;case"onScroll":o!=null&&De("scroll",e);return;case"onScrollEnd":o!=null&&De("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}r=Uc(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":o===!0?e.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(r,o):e.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(r):e.setAttribute(r,o);break;case"popover":De("beforetoggle",e),De("toggle",e),Dc(e,"popover",o);break;case"xlinkActuate":Ia(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ia(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ia(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ia(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ia(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ia(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ia(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ia(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ia(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Dc(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=sx.get(r)||r,Dc(e,r,o);else return}Ve=!0}function jd(e,n,r,o,u,d){switch(r){case"style":Tm(e,o,d);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"children":if(typeof o=="string")Xs(e,o);else if(typeof o=="number"||typeof o=="bigint")Xs(e,""+o);else return;break;case"onScroll":o!=null&&De("scroll",e);return;case"onScrollEnd":o!=null&&De("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!an.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),d=r.slice(2,u?r.length-7:void 0),n=e[Bt]||null,n=n!=null?n[r]:null,typeof n=="function"&&e.removeEventListener(d,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(d,o,u);break t}Ve=!0,r in e?e[r]=o:o===!0?e.setAttribute(r,""):Dc(e,r,o)}return}Ve=!0}function ri(e,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var o=!1,u=!1,d;for(d in r)if(r.hasOwnProperty(d)){var y=r[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(e,n,d,y,r,null)}}u&&Qe(e,n,"srcSet",r.srcSet,r,null),o&&Qe(e,n,"src",r.src,r,null);return;case"input":De("invalid",e);var A=d=y=u=null,G=null,tt=null;for(o in r)if(r.hasOwnProperty(o)){var lt=r[o];if(lt!=null)switch(o){case"name":u=lt;break;case"type":y=lt;break;case"checked":G=lt;break;case"defaultChecked":tt=lt;break;case"value":d=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Qe(e,n,o,lt,r,null)}}ym(e,d,A,G,tt,y,u,!1);return;case"select":De("invalid",e),o=y=d=null;for(u in r)if(r.hasOwnProperty(u)&&(A=r[u],A!=null))switch(u){case"value":d=A;break;case"defaultValue":y=A;break;case"multiple":o=A;default:Qe(e,n,u,A,r,null)}n=d,r=y,e.multiple=!!o,n!=null?qs(e,!!o,n,!1):r!=null&&qs(e,!!o,r,!0);return;case"textarea":De("invalid",e),d=u=o=null;for(y in r)if(r.hasOwnProperty(y)&&(A=r[y],A!=null))switch(y){case"value":o=A;break;case"defaultValue":u=A;break;case"children":d=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Qe(e,n,y,A,r,null)}Mm(e,o,u,d);return;case"option":for(G in r)if(r.hasOwnProperty(G)&&(o=r[G],o!=null))switch(G){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Qe(e,n,G,o,r,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(o=0;o<ql.length;o++)De(ql[o],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in r)if(r.hasOwnProperty(tt)&&(o=r[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(e,n,tt,o,r,null)}return;default:if(Kf(n)){for(lt in r)r.hasOwnProperty(lt)&&(o=r[lt],o!==void 0&&jd(e,n,lt,o,r,void 0));return}}for(A in r)r.hasOwnProperty(A)&&(o=r[A],o!=null&&Qe(e,n,A,o,r,null))}var Gy={};function ky(e,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,y=null,A=null,G=null,tt=null,lt=null;for(st in r){var _t=r[st];if(r.hasOwnProperty(st)&&_t!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":G=_t;default:o.hasOwnProperty(st)||Qe(e,n,st,null,o,_t)}}for(var J in o){var st=o[J];if(_t=r[J],o.hasOwnProperty(J)&&(st!=null||_t!=null))switch(J){case"type":st!==_t&&(Ve=!0),d=st;break;case"name":st!==_t&&(Ve=!0),u=st;break;case"checked":st!==_t&&(Ve=!0),tt=st;break;case"defaultChecked":st!==_t&&(Ve=!0),lt=st;break;case"value":st!==_t&&(Ve=!0),y=st;break;case"defaultValue":st!==_t&&(Ve=!0),A=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==_t&&Qe(e,n,J,st,o,_t)}}jf(e,y,A,G,tt,lt,d,u);return;case"select":st=y=A=J=null;for(d in r)if(G=r[d],r.hasOwnProperty(d)&&G!=null)switch(d){case"value":break;case"multiple":st=G;default:o.hasOwnProperty(d)||Qe(e,n,d,null,o,G)}for(u in o)if(d=o[u],G=r[u],o.hasOwnProperty(u)&&(d!=null||G!=null))switch(u){case"value":d!==G&&(Ve=!0),J=d;break;case"defaultValue":d!==G&&(Ve=!0),A=d;break;case"multiple":d!==G&&(Ve=!0),y=d;default:d!==G&&Qe(e,n,u,d,o,G)}n=A,r=y,o=st,J!=null?qs(e,!!r,J,!1):!!o!=!!r&&(n!=null?qs(e,!!r,n,!0):qs(e,!!r,r?[]:"",!1));return;case"textarea":st=J=null;for(A in r)if(u=r[A],r.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Qe(e,n,A,null,o,u)}for(y in o)if(u=o[y],d=r[y],o.hasOwnProperty(y)&&(u!=null||d!=null))switch(y){case"value":u!==d&&(Ve=!0),J=u;break;case"defaultValue":u!==d&&(Ve=!0),st=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&Qe(e,n,y,u,o,d)}Sm(e,J,st);return;case"option":for(var Pt in r)if(J=r[Pt],r.hasOwnProperty(Pt)&&J!=null&&!o.hasOwnProperty(Pt))switch(Pt){case"selected":e.selected=!1;break;default:Qe(e,n,Pt,null,o,J)}for(G in o)if(J=o[G],st=r[G],o.hasOwnProperty(G)&&J!==st&&(J!=null||st!=null))switch(G){case"selected":J!==st&&(Ve=!0),e.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:Qe(e,n,G,J,o,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in r)J=r[Qt],r.hasOwnProperty(Qt)&&J!=null&&!o.hasOwnProperty(Qt)&&Qe(e,n,Qt,null,o,J);for(tt in o)if(J=o[tt],st=r[tt],o.hasOwnProperty(tt)&&J!==st&&(J!=null||st!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:Qe(e,n,tt,J,o,st)}return;default:if(Kf(n)){for(var xe in r)J=r[xe],r.hasOwnProperty(xe)&&J!==void 0&&!o.hasOwnProperty(xe)&&jd(e,n,xe,void 0,o,J);for(lt in o)J=o[lt],st=r[lt],!o.hasOwnProperty(lt)||J===st||J===void 0&&st===void 0||jd(e,n,lt,J,o,st);return}}for(var $ in r)J=r[$],r.hasOwnProperty($)&&J!=null&&!o.hasOwnProperty($)&&Qe(e,n,$,null,o,J);for(_t in o)J=o[_t],st=r[_t],!o.hasOwnProperty(_t)||J===st||J==null&&st==null||Qe(e,n,_t,J,o,st)}function Dv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],d=u.transferSize,y=u.initiatorType,A=u.duration;if(d&&A&&Dv(y)){for(y=0,A=u.responseEnd,o+=1;o<r.length;o++){var G=r[o],tt=G.startTime;if(tt>A)break;var lt=G.transferSize,_t=G.initiatorType;lt&&Dv(_t)&&(G=G.responseEnd,y+=lt*(G<A?1:(A-tt)/(G-tt)))}if(--o,n+=8*(d+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qd=null,Kd=null;function Wl(e){return e.nodeType===9?e:e.ownerDocument}function Lv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Uv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Nv(e,n,r,o){return r=Wl(r).createElement(e),r[Dt]=o,r[Bt]=n,ri(r,e,n),fn(r),r}function Jd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function Xy(){var e=window.event;return e&&e.type==="popstate"?e===$d?!1:($d=e,!0):($d=null,!1)}var t0=typeof setTimeout=="function"?setTimeout:void 0,Wy=typeof clearTimeout=="function"?clearTimeout:void 0,Ov=typeof Promise=="function"?Promise:void 0,Pv=typeof requestAnimationFrame=="function"?requestAnimationFrame:t0,Yy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ov<"u"?function(e){return Ov.resolve(null).then(e).catch(Zy)}:t0;function Zy(e){setTimeout(function(){throw e})}function Nr(e){return e==="head"}function zv(e,n){var r=n,o=0;do{var u=r.nextSibling;if(e.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){e.removeChild(u),Ro(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")l0(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,l0(r);for(var d=r.firstChild;d;){var y=d.nextSibling,A=d.nodeName;d[sn]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=y}}else r==="body"&&l0(e.ownerDocument.body);r=u}while(r);Ro(n)}function Bv(e,n){var r=e;e=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=o}while(r)}function Iv(e,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,r!=null&&(e.style.viewTransitionClass=r),r=getComputedStyle(e),r.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var d=n[u];0<d.width&&0<d.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function Fv(e,n){e=e.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(r=n.display,e.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?e.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function jy(e,n,r){return r=r.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function e0(e){var n=e.getBoundingClientRect(),r=getComputedStyle(e);return jy(n,r,e)}function Qy(e){return e.documentElement.clientHeight}function Ky(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Jy(e,n,r,o,u,d,y,A,G){var tt=n.nodeType===9?n:n.ownerDocument;try{var lt=tt.startViewTransition({update:function(){var J=tt.defaultView,st=J.navigation&&J.navigation.transition,Pt=tt.fonts.status;o();var Qt=[];if(Pt==="loaded"&&(Qy(tt),tt.fonts.status==="loading"&&Qt.push(tt.fonts.ready)),Pt=Qt.length,e!==null)for(var xe=e.suspenseyImages,$=0,Y=0;Y<xe.length;Y++){var rt=xe[Y];if(!rt.complete){var vt=rt.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<J.innerHeight&&vt.left<J.innerWidth){if($+=s2(rt),$>Vu){Qt.length=Pt;break}rt=new Promise(Ky.bind(rt)),Qt.push(rt)}}}if(0<Qt.length)return J=Promise.race([Promise.all(Qt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(st?Promise.allSettled([st.finished,J]):J).then(d,d);if(u(),st)return st.finished.then(d,d);d()},types:r});tt.__reactViewTransition=lt;var _t=[];return lt.ready.then(function(){for(var J=tt.documentElement.getAnimations({subtree:!0}),st=0;st<J.length;st++){var Pt=J[st],Qt=Pt.effect,xe=Qt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){_t.push(Pt),Pt=Qt.getKeyframes();for(var $=xe=void 0,Y=!0,rt=0;rt<Pt.length;rt++){var vt=Pt[rt],Xt=vt.width;if(xe===void 0)xe=Xt;else if(xe!==Xt){Y=!1;break}if(Xt=vt.height,$===void 0)$=Xt;else if($!==Xt){Y=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}Y&&xe!==void 0&&$!==void 0&&(Qt.setKeyframes(Pt),Y=getComputedStyle(Qt.target,Qt.pseudoElement),Y.width!==xe||Y.height!==$)&&(Y=Pt[0],Y.width=xe,Y.height=$,Y=Pt[Pt.length-1],Y.width=xe,Y.height=$,Qt.setKeyframes(Pt))}}y()},function(J){tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&G(J)}finally{o(),u(),y()}}),lt.finished.finally(function(){for(var J=0;J<_t.length;J++)_t[J].cancel();tt.__reactViewTransition===lt&&(tt.__reactViewTransition=null),A()}),lt}catch{return o(),u(),y(),null}}function Es(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Es.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:w({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Es.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,r=e.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var d=r[u].effect;d!==null&&d.target===e&&d.pseudoElement===n&&o.push(r[u])}return o},Es.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Hv(e){return{name:e,group:new Es("group",e),imagePair:new Es("image-pair",e),old:new Es("old",e),new:new Es("new",e)}}function Pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Pi.prototype.addEventListener=function(e,n,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(Gv(d,e,n,r)===-1){var y=this,A=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(A=function(G){y.removeEventListener(e,n,r),typeof n=="function"?n.call(this,G):n.handleEvent(G)}),o!==null&&(u=y.removeEventListener.bind(y,e,n,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Eo(r),d.push({type:e,listener:n,optionsOrUseCapture:r,attachedListener:A,cleanup:u}),m(this._fragmentFiber.child,!1,$y,e,A,o)}this._eventListeners=d}};function $y(e,n,r,o){return M(e).addEventListener(n,r,o),!1}Pi.prototype.removeEventListener=function(e,n,r){var o=this._eventListeners;if(o!==null&&(n=Gv(o,e,n,r),n!==-1)){var u=o[n];r=u.attachedListener;var d=u.cleanup;u=Eo(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,tS,e,r,u),o.splice(n,1),d!==null&&d()}};function tS(e,n,r,o){return M(e).removeEventListener(n,r,o),!1}function Eo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Vv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gv(e,n,r,o){if(e.length===0)return-1;o=Vv(o);for(var u=0;u<e.length;u++){var d=e[u];if(d.type===n&&d.listener===r&&Vv(d.optionsOrUseCapture)===o)return u}return-1}Pi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var r=this._eventListeners;if(r!==null&&0<r.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var d=r[u];o.addEventListener(d.type,d.attachedListener,Eo(d.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),r)for(u=0;u<r.length;u++)d=r[u],o.removeEventListener(d.type,d.attachedListener,Eo(d.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Pi.prototype.focus=function(e){m(this._fragmentFiber.child,!0,kv,e,void 0,void 0)};function kv(e,n){return e.tag===6?!1:(e=M(e),hS(e,n))}Pi.prototype.focusLast=function(e){var n=[];m(this._fragmentFiber.child,!0,n0,n,void 0,void 0);for(var r=n.length-1;0<=r&&!kv(n[r],e);r--);};function n0(e,n){return n.push(e),!1}Pi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=M(e),e=Wl(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,eS,e,void 0,void 0))};function eS(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,nS,e,void 0,void 0)};function nS(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}Pi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),m(this._fragmentFiber.child,!1,iS,e,void 0,void 0);for(var r=n=0;r<aa.length;r++){var o=aa[r];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):aa[n++]=o}aa.length=n}};function iS(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var aa=[],i0=!1;function aS(e,n,r){aa.push({fragmentInstance:e,observer:n,instance:r}),i0||(i0=!0,dS(function(){i0=!1;var o=aa;aa=[];for(var u=0;u<o.length;u++){var d=o[u];d.observer.unobserve(d.instance)}}))}Pi.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,rS,e,void 0,void 0),e};function rS(e,n){if(e.tag===6){e=e.stateNode;var r=e.ownerDocument.createRange();r.selectNodeContents(e),n.push.apply(n,r.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}Pi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},Pi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];m(this._fragmentFiber.child,!1,n0,r,void 0,void 0);var o=M(n);if(r.length===0){if(r=o,x(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var u=o=r.compareDocumentPosition(e);return r===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=E(n)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(r).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(r[0]),u=M(r[r.length-1]);var d=x(this._fragmentFiber)?n.parentElement:o;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(e),A=u.compareDocumentPosition(e),G=y&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=o&&d&&y&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||d&&u===e||G||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!d&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||sS(n,this._fragmentFiber,r[0],r[r.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function sS(e,n,r,o,u){var d=$t(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!d)t:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){r=!0;break t}d=d.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=u.ownerDocument,u===d||u===d.documentElement||u===d.body;t:{for(d=n,n=_(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break t}d=d.return}d=!1}return d}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===r)&&(n=I(r,d,z),n===null?n=!1:(m(n,!0,C,d,r),d=S,S=null,n=d!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===o)&&(n=I(o,d,z),n===null?n=!1:(m(n,!0,b,d,o),d=S,R=S=null,n=d!==null)),n):!1}function qv(e,n){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,n0,n,void 0,void 0);var r=e!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=r?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=M(o),qv(e,r);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var u=n[o];u.tag===6?(u=M(u),qv(u,r)):M(u).scrollIntoView(e),o+=r?-1:1}};function oS(e,n){return e=M(e),Xv(e,n),!1}function Xv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Wv(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];e.addEventListener(u.type,u.attachedListener,Eo(u.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){for(var y=0,A=0;A<aa.length;A++){var G=aa[A];(G.fragmentInstance!==n||G.observer!==d||G.instance!==e)&&(aa[y++]=G)}aa.length=y,d.observe(e)}),Xv(e,n))}function lS(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];e.removeEventListener(u.type,u.attachedListener,Eo(u.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){typeof d.rootMargin=="string"?aS(n,d,e):d.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function a0(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":a0(r),we(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function cS(e,n,r,o){for(;e.nodeType===1;){var u=r;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[sn])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=Qi(e.nextSibling),e===null)break}return null}function uS(e,n,r){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Qi(e.nextSibling),e===null))return null;return e}function Yv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Qi(e.nextSibling),e===null))return null;return e}function r0(e){return e.data==="$?"||e.data==="$~"}function s0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function fS(e,n){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Qi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var o0=null;function Zv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(n===0)return Qi(e.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}e=e.nextSibling}return null}function jv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return e;n--}else r!=="/$"&&r!=="/&"||n++}e=e.previousSibling}return null}function hS(e,n){function r(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return o}function dS(e){Pv(function(){Pv(function(n){return e(n)})})}function Qv(e,n,r){switch(n=Wl(r),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Kv(e,n,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&Qe(e,n,o,null,Gy,u)}r.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ma&&(e.onclick=null),we(e)}function l0(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);we(e)}var Ki=new Map,Jv=new Set;function Yl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ka=qt.d;qt.d={f:pS,r:mS,D:gS,C:vS,L:_S,m:xS,X:SS,S:yS,M:MS};function pS(){var e=Ka.f(),n=Uu();return e||n}function mS(e){var n=dn(e);n!==null&&n.tag===5&&n.type==="form"?tg(n):Ka.r(e)}var To=typeof document>"u"?null:document;function $v(e,n,r){var o=To;if(o&&typeof n=="string"&&n){var u=ki(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),Jv.has(u)||(Jv.add(u),e={rel:e,crossOrigin:r,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),ri(n,"link",e),fn(n),o.head.appendChild(n)))}}function gS(e){Ka.D(e),$v("dns-prefetch",e,null)}function vS(e,n){Ka.C(e,n),$v("preconnect",e,n)}function _S(e,n,r){Ka.L(e,n,r);var o=To;if(o&&e&&n){var u='link[rel="preload"][as="'+ki(n)+'"]';n==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+ki(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+ki(r.imageSizes)+'"]')):u+='[href="'+ki(e)+'"]';var d=u;switch(n){case"style":d=bo(e);break;case"script":d=Ao(e)}if(!(Ki.has(d)||(e=w({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:e,as:n},r),Ki.set(d,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Zl(d))||n==="script"&&o.querySelector(jl(d))))){var y=o.createElement("link");ri(y,"link",e),n==="style"&&(y[nn]=!0,y.onload=y.onerror=function(){li(y)}),fn(y),o.head.appendChild(y)}}}function xS(e,n){Ka.m(e,n);var r=To;if(r&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ki(o)+'"][href="'+ki(e)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ao(e)}if(!Ki.has(d)&&(e=w({rel:"modulepreload",href:e},n),Ki.set(d,e),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(jl(d)))return}o=r.createElement("link"),ri(o,"link",e),fn(o),r.head.appendChild(o)}}}function yS(e,n,r){Ka.S(e,n,r);var o=To;if(o&&e){var u=Wn(o).hoistableStyles,d=bo(e);n=n||"default";var y=u.get(d);if(!y){var A={loading:0,preload:null};if(y=o.querySelector(Zl(d)))A.loading=5;else{e=w({rel:"stylesheet",href:e,"data-precedence":n},r),(r=Ki.get(d))&&c0(e,r);var G=y=o.createElement("link");fn(G),ri(G,"link",e),G._p=new Promise(function(tt,lt){G.onload=tt,G.onerror=lt}),G.addEventListener("load",function(){A.loading|=1}),G.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Fu(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:A},u.set(d,y)}}}function SS(e,n){Ka.X(e,n);var r=To;if(r&&e){var o=Wn(r).hoistableScripts,u=Ao(e),d=o.get(u);d||(d=r.querySelector(jl(u)),d||(e=w({src:e,async:!0},n),(n=Ki.get(u))&&u0(e,n),d=r.createElement("script"),fn(d),ri(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function MS(e,n){Ka.M(e,n);var r=To;if(r&&e){var o=Wn(r).hoistableScripts,u=Ao(e),d=o.get(u);d||(d=r.querySelector(jl(u)),d||(e=w({src:e,async:!0,type:"module"},n),(n=Ki.get(u))&&u0(e,n),d=r.createElement("script"),fn(d),ri(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function t2(e,n,r,o){var u=(u=H.current)?Yl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=bo(r.href),n=Wn(u).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=bo(r.href);var d=Wn(u).hoistableStyles,y=d.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,y),(d=u.querySelector(Zl(e)))?d._p||(y.instance=d,y.state.loading=5):(d=Ki.get(e),d||(d={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Ki.set(e,d)),ES(u,e,d,y.state))),n&&o===null)throw Error(s(528,""));return y}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Ao(r),n=Wn(u).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function bo(e){return'href="'+ki(e)+'"'}function Zl(e){return'link[rel="stylesheet"]['+e+"]"}function e2(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function ES(e,n,r,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[nn]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[nn]=!0,n.onload=n.onerror=li.bind(null,n),ri(n,"link",r),fn(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Ao(e){return'[src="'+ki(e)+'"]'}function jl(e){return"script[async]"+e}function n2(e,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+ki(r.href)+'"]');if(o)return n.instance=o,fn(o),o;var u=w({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),fn(o),ri(o,"style",u),Fu(o,r.precedence,e),n.instance=o;case"stylesheet":u=bo(r.href);var d=e.querySelector(Zl(u));if(d)return n.state.loading|=4,n.instance=d,fn(d),d;o=e2(r),(u=Ki.get(u))&&c0(o,u),d=(e.ownerDocument||e).createElement("link"),fn(d);var y=d;return y._p=new Promise(function(A,G){y.onload=A,y.onerror=G}),ri(d,"link",o),n.state.loading|=4,Fu(d,r.precedence,e),n.instance=d;case"script":return d=Ao(r.src),(u=e.querySelector(jl(d)))?(n.instance=u,fn(u),u):(o=r,(u=Ki.get(d))&&(o=w({},r),u0(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),fn(u),ri(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Fu(o,r.precedence,e));return n.instance}function Fu(e,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,y=0;y<o.length;y++){var A=o[y];if(A.dataset.precedence===n)d=A;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(e,n.firstChild))}function c0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function u0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Hu=null;function i2(e,n,r){if(Hu===null){var o=new Map,u=Hu=new Map;u.set(r,o)}else u=Hu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(e))return o;for(o.set(e,null),r=r.getElementsByTagName(e),u=0;u<r.length;u++){var d=r[u];if(!(d[sn]||d[Dt]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=e+y;var A=o.get(y);A?A.push(d):o.set(y,[d])}}return o}function f0(e,n,r){e=e.ownerDocument||e,e.head.insertBefore(r,n==="title"?e.querySelector("head > title"):null)}function TS(e,n,r){if(r===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function a2(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function r2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function s2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function o2(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=s2(n),e.suspenseyImages.push(n)),e=CS.bind(e),n.decode().then(e,e))}function bS(e,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=bo(o.href),d=n.querySelector(Zl(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ql.bind(e),n.then(e,e)),r.state.loading|=4,r.instance=d,fn(d);return}d=n.ownerDocument||n,o=e2(o),(u=Ki.get(u))&&c0(o,u),d=d.createElement("link"),fn(d);var y=d;y._p=new Promise(function(A,G){y.onload=A,y.onerror=G}),ri(d,"link",o),r.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=Ql.bind(e),n.addEventListener("load",r),n.addEventListener("error",r))}}var Vu=0;function AS(e,n){return e.stylesheets&&e.count===0&&ku(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var o=setTimeout(function(){if(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&Vu===0&&(Vu=62500*qy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Vu?50:800)+n);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function l2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ku(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Ql(){this.count--,l2(this)}function CS(){this.imgCount--,l2(this)}var Gu=null;function ku(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gu=new Map,n.forEach(wS,e),Gu=null,Ql.call(e))}function wS(e,n){if(!(n.state.loading&4)){var r=Gu.get(e);if(r)var o=r.get(null);else{r=new Map,Gu.set(e,r);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var y=u[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),o=y)}o&&r.set(null,o)}u=n.instance,y=u.getAttribute("data-precedence"),d=r.get(y)||o,d===o&&r.set(null,u),r.set(y,u),this.count++,o=Ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Co={$$typeof:X,Provider:null,Consumer:null,_currentValue:de,_currentValue2:de,_threadCount:0};function RS(e,n,r,o,u,d,y,A,G){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fl(0),this.hiddenUpdates=fl(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.transitionTypes=null,this.incompleteTransitions=new Map}function c2(e,n,r,o,u,d,y,A,G,tt,lt,_t){return e=new RS(e,n,r,y,G,tt,lt,_t,A),n=1,d===!0&&(n|=24),d=Si(3,null,null,n),e.current=d,d.stateNode=e,n=Ah(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:r,cache:n},Dh(d),e}function u2(e){return e?(e=Js,e):Js}function f2(e,n,r,o,u,d){u=u2(u),o.context===null?o.context=u:o.pendingContext=u,o=Sr(n),o.payload={element:r},d=d===void 0?null:d,d!==null&&(o.callback=d),r=Mr(e,o,n),r!==null&&(bi(r,e,n),Cl(r,e,n))}function h2(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function h0(e,n){h2(e,n),(e=e.alternate)&&h2(e,n)}function d2(e){if(e.tag===13||e.tag===31){var n=ss(e,67108864);n!==null&&bi(n,e,67108864),h0(e,67108864)}}function p2(e){if(e.tag===13||e.tag===31){var n=Oi();n=ft(n);var r=ss(e,n);r!==null&&bi(r,e,n),h0(e,n)}}var wo=!0;function DS(e,n,r,o){var u=Nt.T;Nt.T=null;var d=qt.p;try{qt.p=2,d0(e,n,r,o)}finally{qt.p=d,Nt.T=u}}function LS(e,n,r,o){var u=Nt.T;Nt.T=null;var d=qt.p;try{qt.p=8,d0(e,n,r,o)}finally{qt.p=d,Nt.T=u}}function d0(e,n,r,o){if(wo){var u=p0(o);if(u===null)Zd(e,n,o,qu,r),g2(e,o);else if(NS(u,e,n,r,o))o.stopPropagation();else if(g2(e,o),n&4&&-1<US.indexOf(e)){for(;u!==null;){var d=dn(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=pa(d.pendingLanes);if(y!==0){var A=d;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var G=1<<31-oi(y);A.entanglements[1]|=G,y&=~G}ba(d),(Xe&6)===0&&(Ru=Q()+500,kl(0))}}break;case 31:case 13:A=ss(d,2),A!==null&&bi(A,d,2),Uu(),h0(d,2)}if(d=p0(o),d===null&&Zd(e,n,o,qu,r),d===u)break;u=d}u!==null&&o.stopPropagation()}else Zd(e,n,o,null,r)}}function p0(e){return e=$f(e),m0(e)}var qu=null;function m0(e){if(qu=null,e=$t(e),e!==null){var n=c(e);if(n===null)e=null;else{var r=n.tag;if(r===13){if(e=h(n),e!==null)return e;e=null}else if(r===31){if(e=f(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return qu=e,null}function m2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case gt:return 2;case Tt:return 8;case Ht:case kt:return 32;case me:return 268435456;default:return 32}default:return 32}}var g0=!1,Or=null,Pr=null,zr=null,Kl=new Map,Jl=new Map,Br=[],US="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function g2(e,n){switch(e){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":Pr=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":Kl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jl.delete(n.pointerId)}}function $l(e,n,r,o,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=dn(n),n!==null&&d2(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function NS(e,n,r,o,u){switch(n){case"focusin":return Or=$l(Or,e,n,r,o,u),!0;case"dragenter":return Pr=$l(Pr,e,n,r,o,u),!0;case"mouseover":return zr=$l(zr,e,n,r,o,u),!0;case"pointerover":var d=u.pointerId;return Kl.set(d,$l(Kl.get(d)||null,e,n,r,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Jl.set(d,$l(Jl.get(d)||null,e,n,r,o,u)),!0}return!1}function v2(e){var n=$t(e.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=h(r),n!==null){e.blockedOn=n,Ct(e.priority,function(){p2(r)});return}}else if(n===31){if(n=f(r),n!==null){e.blockedOn=n,Ct(e.priority,function(){p2(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=p0(e.nativeEvent);if(r===null){r=e.nativeEvent;var o=new r.constructor(r.type,r);Jf=o,r.target.dispatchEvent(o),Jf=null}else return n=dn(r),n!==null&&d2(n),e.blockedOn=r,!1;n.shift()}return!0}function _2(e,n,r){Xu(e)&&r.delete(n)}function OS(){g0=!1,Or!==null&&Xu(Or)&&(Or=null),Pr!==null&&Xu(Pr)&&(Pr=null),zr!==null&&Xu(zr)&&(zr=null),Kl.forEach(_2),Jl.forEach(_2)}function Wu(e,n){e.blockedOn===n&&(e.blockedOn=null,g0||(g0=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,OS)))}var Yu=null;function x2(e){Yu!==e&&(Yu=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var n=0;n<e.length;n+=3){var r=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(m0(o||r)===null)continue;break}var d=dn(r);d!==null&&(e.splice(n,3),n-=3,Kh(d,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function Ro(e){function n(G){return Wu(G,e)}Or!==null&&Wu(Or,e),Pr!==null&&Wu(Pr,e),zr!==null&&Wu(zr,e),Kl.forEach(n),Jl.forEach(n);for(var r=0;r<Br.length;r++){var o=Br[r];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Br.length&&(r=Br[0],r.blockedOn===null);)v2(r),r.blockedOn===null&&Br.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],d=r[o+1],y=u[Bt]||null;if(typeof d=="function")y||x2(r);else if(y){var A=null;if(d&&d.hasAttribute("formAction")){if(u=d,y=d[Bt]||null)A=y.formAction;else if(m0(u)!==null)continue}else A=y.action;typeof A=="function"?r[o+1]=A:(r.splice(o,3),o-=3),x2(r)}}}function y2(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function v0(e){this._internalRoot=e}Zu.prototype.render=v0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var r=n.current,o=Oi();f2(r,o,e,n,null,null)},Zu.prototype.unmount=v0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;f2(e.current,2,null,e,null,null),Uu(),n[ae]=null}};function Zu(e){this._internalRoot=e}Zu.prototype.unstable_scheduleHydration=function(e){if(e){var n=it();e={blockedOn:null,target:e,priority:n};for(var r=0;r<Br.length&&n!==0&&n<Br[r].priority;r++);Br.splice(r,0,e),r===0&&v2(e)}};var S2=t.version;if(S2!=="19.3.1")throw Error(s(527,S2,"19.3.1"));qt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var PS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Nt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{Pe=ju.inject(PS),un=ju}catch{}}return ec.createRoot=function(e,n){if(!l(e))throw Error(s(299));var r=!1,o="",u=ug,d=fg,y=hg;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=c2(e,1,!1,null,null,r,o,null,u,d,y,y2),e[ae]=n.current,Yd(e),new v0(n)},ec.hydrateRoot=function(e,n,r){if(!l(e))throw Error(s(299));var o=!1,u="",d=ug,y=fg,A=hg,G=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(A=r.onRecoverableError),r.formState!==void 0&&(G=r.formState)),n=c2(e,1,!0,n,r??null,o,u,G,d,y,A,y2),n.context=u2(null),r=n.current,o=Oi(),o=ft(o),u=Sr(o),u.callback=null,Mr(r,u,o),r=o,n.current.lanes=r,is(n,r),ba(n),e[ae]=n.current,Yd(e),new Zu(n)},ec.version="19.3.1",ec}var L2;function YS(){if(L2)return y0.exports;L2=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),y0.exports=WS(),y0.exports}var ZS=YS();const ui=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],U2={mingfei:0,zihang:4,zero:7,erii:2,nono:4};class jS{constructor(){et(this,"ctx",null);et(this,"masterGain",null);et(this,"dryBus",null);et(this,"wetBus",null);et(this,"padGain",null);et(this,"chimeTimer",null);et(this,"enabled",!1);et(this,"rainBus",null);et(this,"steamBus",null);et(this,"arcticWindBus",null);et(this,"arcticFrostBus",null);et(this,"eriiWindBus",null);et(this,"eriiWindFilter",null);et(this,"eriiSubBus",null);et(this,"eriiChimeClock",0);et(this,"impact",null);et(this,"lastHeat",0);et(this,"padFilter");et(this,"padDirty",!1);et(this,"hush",!1);et(this,"scene","");et(this,"previous",0);et(this,"thunderAt",1/0);et(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;const t=Array.from(this.ringing.entries());this.ringing.clear();for(const[i,{gain:s,startAt:l}]of t){const c=s.context.currentTime,h=s.gain;if(l>c+.002){h.cancelScheduledValues(c),h.setValueAtTime(1e-5,c);try{i.stop(c)}catch{}try{i.disconnect(),s.disconnect()}catch{}continue}if(typeof h.cancelAndHoldAtTime=="function")h.cancelAndHoldAtTime(c);else{const f=h.value;h.cancelScheduledValues(c),h.setValueAtTime(f,c)}h.linearRampToValueAtTime(0,c+.06);try{i.stop(c+.07)}catch{}}}note(t){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const s=i.currentTime,l=(c,h,f,p)=>{const g=i.createGain();g.gain.setValueAtTime(1e-5,s),g.gain.exponentialRampToValueAtTime(h,s+(p?.26:.035)),g.gain.exponentialRampToValueAtTime(1e-5,s+f),(p?c.connect(p):c).connect(g).connect(this.masterGain),this.ringing.set(c,{gain:g,startAt:s}),c.onended=()=>{this.ringing.delete(c),c.disconnect(),g.disconnect(),p==null||p.disconnect()},c.start(s),c.stop(s+f)};if(t==="bell")for(const[c,h,f]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const p=i.createOscillator();p.frequency.value=c,l(p,h,f)}else{const c=i.createBufferSource(),h=i.createBuffer(1,i.sampleRate*3,i.sampleRate),f=h.getChannelData(0);for(let g=0;g<f.length;g++)f[g]=Math.random()*2-1;c.buffer=h;const p=i.createBiquadFilter();p.frequency.setValueAtTime(198,s),p.frequency.exponentialRampToValueAtTime(72,s+2),l(c,.85,3,p)}}ambience(t,i,s,l){var f,p,g,v;const c=this.scene!==t||i<this.previous;(c||!this.enabled||document.hidden)&&this.silenceEvents();const h=this.enabled&&(t==="mingfei"&&s||t==="erii"&&s);if((c||h!==this.hush||t!=="erii"&&this.padDirty)&&this.ctx){this.hush=h,(c||t!=="erii")&&(this.padDirty=!1);const m=this.ctx.currentTime;(f=this.padGain)==null||f.gain.cancelScheduledValues(m),(p=this.padFilter)==null||p.frequency.cancelScheduledValues(m),(g=this.padGain)==null||g.gain.setTargetAtTime(h?.036:.085,m,.14),(v=this.padFilter)==null||v.frequency.setTargetAtTime(h?240:580,m,.14)}!c&&this.enabled&&!document.hidden&&(t==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),t==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=t,this.previous=i}storm(t,i,s){var h,f,p;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(t=!1),t&&!this.rainBus){const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),v=g.getChannelData(0);for(let _=0;_<v.length;_++)v[_]=2*Math.random()-1;const m=l.createBufferSource();m.buffer=g,m.loop=!0;for(const _ of[!0,!1]){const x=l.createBiquadFilter();x.type=_?"bandpass":"lowpass",x.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,m.connect(x).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}m.start()}const c=l.currentTime;if((h=this.rainBus)==null||h.gain.setTargetAtTime(t?.14*i:0,c,.08),(f=this.steamBus)==null||f.gain.setTargetAtTime(t?.42*s:0,c,.06),t&&s>.35&&this.lastHeat<=.35){const g=l.createOscillator(),v=l.createGain();g.frequency.setValueAtTime(126,c),g.frequency.exponentialRampToValueAtTime(42,c+.46),v.gain.setValueAtTime(.001,c),v.gain.exponentialRampToValueAtTime(.48,c+.04),v.gain.exponentialRampToValueAtTime(.001,c+.7),g.connect(v).connect(this.masterGain),g.start(),g.stop(c+.72),this.impact=g,g.onended=()=>{this.impact===g&&(this.impact=null)}}if(!t)try{(p=this.impact)==null||p.stop()}catch{}this.lastHeat=t?s:0}arctic(t,i,s,l){var p,g;const c=this.ctx;if(!c||!this.masterGain)return;if(this.enabled||(t=!1),t&&!this.arcticWindBus){const v=c.createBuffer(1,c.sampleRate*4,c.sampleRate),m=v.getChannelData(0);for(let S=0;S<m.length;S++)m[S]=2*Math.random()-1;const _=c.createBufferSource();_.buffer=v,_.loop=!0;const x=c.createBiquadFilter();x.type="bandpass",x.frequency.value=390,x.Q.value=1.6;const E=c.createGain();E.gain.value=0,_.connect(x).connect(E).connect(this.masterGain),this.arcticWindBus=E;const T=c.createBiquadFilter();T.type="bandpass",T.frequency.value=2550,T.Q.value=2.8;const M=c.createGain();M.gain.value=0,_.connect(T).connect(M).connect(this.masterGain),this.arcticFrostBus=M,_.start()}const h=c.currentTime,f=Math.min(1.6,i*(1+l*.7));(p=this.arcticWindBus)==null||p.gain.setTargetAtTime(t?.095*f:0,h,.12),(g=this.arcticFrostBus)==null||g.gain.setTargetAtTime(t?.022*f+.045*s:0,h,.1)}eriiAmbience(t,i,s,l=!1,c=0){var _,x,E;const h=this.ctx;if(!h||!this.masterGain)return;if(this.enabled||(t=!1),t&&!this.eriiWindBus){const T=h.createBuffer(1,h.sampleRate*4,h.sampleRate),M=T.getChannelData(0);let S=0;for(let w=0;w<M.length;w++)S=S*.88+(Math.random()*2-1)*.12,M[w]=S*2.6;const R=h.createBufferSource();R.buffer=T,R.loop=!0;const C=h.createBiquadFilter();C.type="bandpass",C.frequency.value=540,C.Q.value=1.15;const b=h.createGain();b.gain.value=0,R.connect(C).connect(b).connect(this.masterGain),this.eriiWindFilter=C,this.eriiWindBus=b;const z=h.createOscillator();z.type="sine",z.frequency.value=55;const I=h.createGain();I.gain.value=0,z.connect(I).connect(this.masterGain),z.start(),this.eriiSubBus=I,R.start()}const f=h.currentTime,p=(i===0?520:i===1?840:210)+c*360,g=t?l&&c<.05?0:i===0?.048:i===1?.105:.032:0,v=t?Math.min(.19,g+c*.125):0,m=!t||l?0:i===1?.068:i===2?.045:0;if((_=this.eriiWindFilter)==null||_.frequency.setTargetAtTime(p,f,.25),(x=this.eriiWindBus)==null||x.gain.setTargetAtTime(v,f,.09),(E=this.eriiSubBus)==null||E.gain.setTargetAtTime(m,f,.14),t&&i===0&&!l){if(this.eriiChimeClock+=s,this.eriiChimeClock>5.4){this.eriiChimeClock=0;const T=[1174.66,1318.51,1479.98,1760,1975.53],M=T[Math.floor(Math.random()*T.length)];this.scheduleTone(M,.028,0,1.55,"sine"),this.scheduleTone(M*2.003,.011,.015,.9,"sine")}}else this.eriiChimeClock=2}playEriiTap(t){if(!(!this.enabled||!this.ensureContext()||!this.dryBus))if(t==="duck")this.scheduleTone(1479.98,.055,0,.42,"sine"),this.scheduleTone(1760,.048,.075,.55,"sine");else if(t==="dove")this.scheduleTone(1174.66,.036,0,.9,"sine"),this.scheduleTone(1479.98,.032,.09,1.1,"sine"),this.scheduleTone(1760,.024,.19,1.2,"triangle");else if(t==="tower")[587.33,739.99,880,1174.66].forEach((s,l)=>{this.scheduleTone(s,.044-l*.005,l*.07,1.45,"triangle")});else if(t==="slash")this.scheduleTone(2637.02,.058,0,.22,"sawtooth",587.33),this.scheduleTone(1174.66,.042,.02,.85,"triangle",880),this.scheduleTone(146.83,.095,0,.52,"sine",65.41);else if(t==="water")this.scheduleTone(1760,.034,0,.72,"sine",1479.98),this.scheduleTone(880,.026,.06,1.25,"sine");else if(t==="memory"){const s=[880,1174.66,739.99],l=s[Math.floor(Math.random()*s.length)];this.scheduleTone(l,.032,0,1.6,"sine")}else{const s=[1174.66,1318.51,1479.98,1760,1975.53],l=s[Math.floor(Math.random()*s.length)];this.scheduleTone(l,.042,0,1.15,"sine")}}playEriiGale(t=!1){var l,c,h;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(c=this.padGain)==null||c.gain.setTargetAtTime(.018,s+.15,.22),(h=this.padGain)==null||h.gain.setTargetAtTime(.085,s+(t?.45:1.55),.35),t){this.scheduleTone(587.33,.08,.05,1.3,"sine"),this.scheduleTone(293.66,.07,.12,1.5,"triangle");return}[880,1174.66,1318.51,1479.98,1760,2349.32].forEach((f,p)=>{this.scheduleTone(f,.026-p*.002,.04+p*.11,.95,"sine")}),this.scheduleTone(98,.13,.12,1.25,"sine",55),this.scheduleTone(65.41,.14,1.18,.34,"sine",41.2),this.scheduleTone(1975.53,.032,1.36,.32,"triangle",1174.66),this.scheduleTone(146.83,.12,1.4,2.7,"triangle"),this.scheduleTone(220,.09,1.43,2.4,"sine"),this.scheduleTone(440,.044,1.46,2,"sine")}playEriiRedWell(t=!1){var c,h,f,p;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(c=this.padGain)==null||c.gain.cancelScheduledValues(s),(h=this.padFilter)==null||h.frequency.cancelScheduledValues(s),(f=this.padGain)==null||f.gain.setTargetAtTime(.028,s,.08),(p=this.padFilter)==null||p.frequency.setTargetAtTime(220,s,.12),this.scheduleTone(98,.16,.05,1.65,"sine",49),t){this.scheduleTone(587.33,.055,.35,2,"sine");return}[[1174.66,1.15,2.1],[1108.73,1.95,1.9],[880,2.75,2.2],[739.99,3.65,2.3],[587.33,4.55,2.8]].forEach(([g,v,m])=>{this.scheduleTone(g,.046,v,m,"sine"),this.scheduleTone(g*.5,.022,v+.02,m*.9,"triangle")})}playEriiDreamWake(t=!1){var l,c,h,f;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!1,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(c=this.padFilter)==null||c.frequency.cancelScheduledValues(s),(h=this.padGain)==null||h.gain.setTargetAtTime(.085,s+.2,.45),(f=this.padFilter)==null||f.frequency.setTargetAtTime(580,s+.2,.45),t){this.scheduleTone(880,.055,.06,1.4,"sine");return}[587.33,739.99,880,1174.66,1479.98,1760].forEach((p,g)=>{this.scheduleTone(p,.048-g*.004,.12+g*.14,1.85,"sine")})}scheduleTone(t,i,s,l,c="sine",h){const f=this.ctx;if(!f||!this.dryBus||!this.enabled)return;const p=f.currentTime,g=p+s,v=f.createOscillator(),m=f.createGain();v.type=c,v.frequency.setValueAtTime(t,g),h!==void 0&&v.frequency.exponentialRampToValueAtTime(h,g+l*.85),m.gain.setValueAtTime(1e-5,p),s>.001&&m.gain.setValueAtTime(1e-5,g),m.gain.linearRampToValueAtTime(i,g+.028),m.gain.exponentialRampToValueAtTime(1e-5,g+l),v.connect(m).connect(this.dryBus),this.ringing.set(v,{gain:m,startAt:g}),v.onended=()=>{this.ringing.delete(v),v.disconnect(),m.disconnect()},v.start(g),v.stop(g+l+.04)}playZeroTap(t){!this.enabled||!this.ensureContext()||!this.dryBus||(t==="frost"?(this.scheduleTone(1174.66,.055,0,1.35,"sine"),this.scheduleTone(2349.32,.024,.02,.9,"triangle")):t==="moon"?(this.scheduleTone(587.33,.07,0,2.2,"sine"),this.scheduleTone(880,.045,.08,1.9,"triangle"),this.scheduleTone(1479.98,.026,.16,1.5,"sine")):t==="serpent"?(this.scheduleTone(73.42,.16,0,1.75,"sawtooth",43.65),this.scheduleTone(110,.08,.04,1.4,"triangle",65.41)):(this.scheduleTone(3135.96,.045,0,.18,"triangle",1567.98),this.scheduleTone(1760,.036,.04,1.1,"sine")))}playMirrorPupil(t=!1){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;if(t){this.scheduleTone(587.33,.075,.02,1.05,"sine");return}this.scheduleTone(587.33,.11,.04,2.6,"sine"),this.scheduleTone(1762,.035,.06,2.1,"sine"),[739.99,880,1108.73,1174.66,1479.98,1760].forEach((c,h)=>{this.scheduleTone(c,.055-h*.004,.68+h*.15,1.4,"triangle")}),this.scheduleTone(73.42,.15,1.88,2,"sine",65.41),this.scheduleTone(146.83,.11,1.92,1.85,"triangle"),this.scheduleTone(220,.085,1.95,1.75,"sine"),this.scheduleTone(2349.32,.032,2.05,1.35,"sine"),[2959.96,2349.32,3520,2637.02,1975.53,3135.96].forEach((c,h)=>{this.scheduleTone(c,.034,3.18+h*.11,.85,"sine")})}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(t,i,s){const l=Math.floor(t.sampleRate*i),c=t.createBuffer(2,l,t.sampleRate);for(let h=0;h<2;h++){const f=c.getChannelData(h);for(let p=0;p<l;p++){const g=p/l;f[p]=(Math.random()*2-1)*Math.pow(1-g,s)}}return c}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const t=this.ctx.createBiquadFilter();t.type="lowpass",this.padFilter=t,t.frequency.value=580,this.padGain.connect(t),t.connect(this.dryBus),[146.83,220,293.66].forEach((i,s)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=s===1?"triangle":"sine",l.frequency.value=i;const c=this.ctx.createGain();c.gain.value=s===0?.34:.22,l.connect(c),c.connect(this.padGain),l.start()})}pluckHarp(t,i=.22,s=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+s,c=this.ctx.createOscillator(),h=this.ctx.createOscillator(),f=this.ctx.createGain(),p=this.ctx.createBiquadFilter();c.type="triangle",c.frequency.setValueAtTime(t,l),h.type="sine",h.frequency.setValueAtTime(t*2,l),p.type="lowpass",p.frequency.setValueAtTime(Math.min(3400,t*5.2),l),p.frequency.exponentialRampToValueAtTime(Math.max(240,t*1.1),l+1.8),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(i,l+.016),f.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const g=this.ctx.createGain();g.gain.value=.28,c.connect(p),h.connect(g),g.connect(p),p.connect(f),f.connect(this.dryBus),c.start(l),h.start(l),c.stop(l+2.4),h.stop(l+2.4)}toggle(){const t=this.ensureContext();if(!t||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=t.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush||this.padDirty||typeof document<"u"&&document.hidden)return;const s=ui[Math.floor(Math.random()*ui.length)];this.pluckHarp(s*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const t=this.ensureContext();if(!t||!this.dryBus)return;const i=t.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((s,l)=>{const c=t.createOscillator(),h=t.createGain(),f=t.createBiquadFilter();c.type=l===0?"sine":"triangle",c.frequency.setValueAtTime(s.freq,i),f.type="lowpass",f.frequency.setValueAtTime(s.freq*3.2,i),f.frequency.exponentialRampToValueAtTime(Math.max(110,s.freq*1.1),i+s.dur),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(s.gain,i+.03),h.gain.exponentialRampToValueAtTime(1e-4,i+s.dur),c.connect(f),f.connect(h),h.connect(this.dryBus),c.start(i),c.stop(i+s.dur+.1)})}playSceneTransition(t){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=U2[t]??0;[ui[s%ui.length],ui[(s+2)%ui.length],ui[(s+4)%ui.length]*2].forEach((c,h)=>this.pluckHarp(c,.15-h*.02,h*.09))}playAwakenChord(t){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=U2[t]??0;[ui[s%ui.length],ui[(s+3)%ui.length],ui[(s+4)%ui.length]*2,ui[(s+6)%ui.length]*2].forEach((c,h)=>this.pluckHarp(c,.17-h*.02,h*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const mn=new jS,QS="/cassell-chronicle/",Fi=a=>`${QS}assets/cinema/${a}`,Ts={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},T0={id:"academy",mood:"academy",imageUrl:Fi("empty91.webp"),depthUrl:Fi("academy-worldtree-depth.webp"),focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},b0={id:"courtyard",mood:"academy",imageUrl:Fi("norma-fx.webp"),depthUrl:Fi("norma-courtyard-depth.webp"),focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},A0=["mingfei","zihang","zero","erii","nono"],Fr={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:Fi("dawn-fx.webp"),depthUrl:Fi("mingfei-dawn-depth.webp"),focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:Fi("zihang-thunder-v83.webp"),depthUrl:Fi("zihang-rain-depth.webp"),focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}},zero:{id:"zero",order:"03",nameZh:"零",nameEn:"ZERO · RENATA",bloodlineLabel:"S 级血统",yanlingName:"镜瞳",yanlingCode:"NO.???",chapterLabel:"ACT III · 黑天鹅港",sceneTitle:"极夜残垣 · 破冰船与盘踞港湾的古龙",quote:"冰封港湾的尽头只剩废墟与雪，可在她澄澈的镜瞳里，万物法则皆可被无声解析。",loreNote:"从西伯利亚极夜深处走出的冰瓷少女，沉默立于黑天鹅港遗迹与盘踞天穹的黑蛇阴影之前，冷冽而悲悯。",awakenLabel:"觉醒言灵 · 镜瞳",scene:{id:"zero",mood:"arctic_mirror",imageUrl:Fi("zero-harbor-v31.webp"),depthUrl:Fi("zero-harbor-depth.webp"),focusUv:[.68,.54],accentHex:"#B6E0F5",secondaryHex:"#E5CFA2",parallaxStrength:.024,scrimRgb:"8, 12, 22",waterLine:0}},nono:{id:"nono",order:"05",nameZh:"陈墨瞳",nameEn:"CHEN MOTONG",bloodlineLabel:"诺诺",yanlingName:"侧写",yanlingCode:"NONO",chapterLabel:"ACT V · 泉湖",sceneTitle:"泉湖的第十二声钟",quote:"小白兔，闭上眼睛。我要许愿了。",loreNote:"钟声传到山顶的时候，石头上的手机悄悄亮了一下。",awakenLabel:"侧写 · 时间残响",scene:{id:"nono",mood:"spring_fireworks",imageUrl:Fi("nono-spring-4k.png"),depthUrl:"",focusUv:[.5,.5],accentHex:"#ffd3a5",secondaryHex:"#ffd4ce",parallaxStrength:0,scrimRgb:"10, 16, 29",waterLine:0}},erii:{id:"erii",order:"04",nameZh:"上杉绘梨衣",nameEn:"UESUGI ERII",bloodlineLabel:"白王血裔",yanlingName:"审判",yanlingCode:"NO.111",chapterLabel:"ACT IV · 黑月之潮",sceneTitle:"东京夕照 · 铁塔晚霞与言灵审判",quote:"04.24，和 Sakura 去东京天空树，世界上最暖和的地方在天空树的顶上。",loreNote:"被锁在高塔深处的纯白小怪兽，把短短几天的东京黄昏记成了一整个温柔的世界。",awakenLabel:"觉醒言灵 · 审判",cardSide:"right",scene:{id:"erii",mood:"tokyo_sakura",imageUrl:Fi("erii-dusk-4k.webp"),depthUrl:Fi("erii-dusk-depth.webp"),focusUv:[.3,.56],accentHex:"#FF9E9D",secondaryHex:"#FFB86C",parallaxStrength:.024,scrimRgb:"28, 12, 18",waterLine:0}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const em="175",KS=0,N2=1,JS=2,K_=1,$S=2,ir=3,$r=0,Ci=1,ar=2,jr=0,Jo=1,O2=2,P2=3,z2=4,tM=5,Ns=100,eM=101,nM=102,iM=103,aM=104,rM=200,sM=201,oM=202,lM=203,cp=204,up=205,cM=206,uM=207,fM=208,hM=209,dM=210,pM=211,mM=212,gM=213,vM=214,fp=0,hp=1,dp=2,tl=3,pp=4,mp=5,gp=6,vp=7,J_=0,_M=1,xM=2,Qr=0,yM=1,SM=2,MM=3,EM=4,TM=5,bM=6,AM=7,$_=300,el=301,nl=302,_p=303,xp=304,kf=306,yp=1e3,vn=1001,Sp=1002,Vi=1003,CM=1004,Qu=1005,We=1006,C0=1007,Ra=1008,lr=1009,t3=1010,e3=1011,dc=1012,nm=1013,Fs=1014,rr=1015,Mc=1016,im=1017,am=1018,pc=1020,n3=35902,i3=1021,a3=1022,ha=1023,r3=1024,s3=1025,mc=1026,gc=1027,o3=1028,rm=1029,l3=1030,sm=1031,om=1033,Tf=33776,bf=33777,Af=33778,Cf=33779,Mp=35840,Ep=35841,Tp=35842,bp=35843,Ap=36196,Cp=37492,wp=37496,Rp=37808,Dp=37809,Lp=37810,Up=37811,Np=37812,Op=37813,Pp=37814,zp=37815,Bp=37816,Ip=37817,Fp=37818,Hp=37819,Vp=37820,Gp=37821,wf=36492,kp=36494,qp=36495,c3=36283,Xp=36284,Wp=36285,Yp=36286,wM=3200,RM=3201,DM=0,LM=1,ua="",bn="srgb",il="srgb-linear",Nf="linear",$e="srgb",Do=7680,B2=519,UM=512,NM=513,OM=514,u3=515,PM=516,zM=517,BM=518,IM=519,I2=35044,F2="300 es",sr=2e3,Of=2001;class sl{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let H2=1234567;const uc=Math.PI/180,vc=180/Math.PI;function ol(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(fi[a&255]+fi[a>>8&255]+fi[a>>16&255]+fi[a>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[i&63|128]+fi[i>>8&255]+"-"+fi[i>>16&255]+fi[i>>24&255]+fi[s&255]+fi[s>>8&255]+fi[s>>16&255]+fi[s>>24&255]).toLowerCase()}function Ae(a,t,i){return Math.max(t,Math.min(i,a))}function lm(a,t){return(a%t+t)%t}function FM(a,t,i,s,l){return s+(a-t)*(l-s)/(i-t)}function HM(a,t,i){return a!==t?(i-a)/(t-a):0}function fc(a,t,i){return(1-i)*a+i*t}function VM(a,t,i,s){return fc(a,t,1-Math.exp(-i*s))}function GM(a,t=1){return t-Math.abs(lm(a,t*2)-t)}function kM(a,t,i){return a<=t?0:a>=i?1:(a=(a-t)/(i-t),a*a*(3-2*a))}function qM(a,t,i){return a<=t?0:a>=i?1:(a=(a-t)/(i-t),a*a*a*(a*(a*6-15)+10))}function XM(a,t){return a+Math.floor(Math.random()*(t-a+1))}function WM(a,t){return a+Math.random()*(t-a)}function YM(a){return a*(.5-Math.random())}function ZM(a){a!==void 0&&(H2=a);let t=H2+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jM(a){return a*uc}function QM(a){return a*vc}function KM(a){return(a&a-1)===0&&a!==0}function JM(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function $M(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function tE(a,t,i,s,l){const c=Math.cos,h=Math.sin,f=c(i/2),p=h(i/2),g=c((t+s)/2),v=h((t+s)/2),m=c((t-s)/2),_=h((t-s)/2),x=c((s-t)/2),E=h((s-t)/2);switch(l){case"XYX":a.set(f*v,p*m,p*_,f*g);break;case"YZY":a.set(p*_,f*v,p*m,f*g);break;case"ZXZ":a.set(p*m,p*_,f*v,f*g);break;case"XZX":a.set(f*v,p*E,p*x,f*g);break;case"YXY":a.set(p*x,f*v,p*E,f*g);break;case"ZYZ":a.set(p*E,p*x,f*v,f*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Wo(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function vi(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Tn={DEG2RAD:uc,RAD2DEG:vc,generateUUID:ol,clamp:Ae,euclideanModulo:lm,mapLinear:FM,inverseLerp:HM,lerp:fc,damp:VM,pingpong:GM,smoothstep:kM,smootherstep:qM,randInt:XM,randFloat:WM,randFloatSpread:YM,seededRandom:ZM,degToRad:jM,radToDeg:QM,isPowerOfTwo:KM,ceilPowerOfTwo:JM,floorPowerOfTwo:$M,setQuaternionFromProperEuler:tE,normalize:vi,denormalize:Wo};class Ee{constructor(t=0,i=0){Ee.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,i,s,l,c,h,f,p,g){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,f,p,g)}set(t,i,s,l,c,h,f,p,g){const v=this.elements;return v[0]=t,v[1]=l,v[2]=f,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],f=s[3],p=s[6],g=s[1],v=s[4],m=s[7],_=s[2],x=s[5],E=s[8],T=l[0],M=l[3],S=l[6],R=l[1],C=l[4],b=l[7],z=l[2],I=l[5],w=l[8];return c[0]=h*T+f*R+p*z,c[3]=h*M+f*C+p*I,c[6]=h*S+f*b+p*w,c[1]=g*T+v*R+m*z,c[4]=g*M+v*C+m*I,c[7]=g*S+v*b+m*w,c[2]=_*T+x*R+E*z,c[5]=_*M+x*C+E*I,c[8]=_*S+x*b+E*w,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],f=t[5],p=t[6],g=t[7],v=t[8];return i*h*v-i*f*g-s*c*v+s*f*p+l*c*g-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],f=t[5],p=t[6],g=t[7],v=t[8],m=v*h-f*g,_=f*p-v*c,x=g*c-h*p,E=i*m+s*_+l*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=m*T,t[1]=(l*g-v*s)*T,t[2]=(f*s-l*h)*T,t[3]=_*T,t[4]=(v*i-l*p)*T,t[5]=(l*c-f*i)*T,t[6]=x*T,t[7]=(s*p-g*i)*T,t[8]=(h*i-s*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,f){const p=Math.cos(c),g=Math.sin(c);return this.set(s*p,s*g,-s*(p*h+g*f)+h+t,-l*g,l*p,-l*(-g*h+p*f)+f+i,0,0,1),this}scale(t,i){return this.premultiply(w0.makeScale(t,i)),this}rotate(t){return this.premultiply(w0.makeRotation(-t)),this}translate(t,i){return this.premultiply(w0.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const w0=new ye;function f3(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function _c(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function eE(){const a=_c("canvas");return a.style.display="block",a}const V2={};function Rf(a){a in V2||(V2[a]=!0,console.warn(a))}function nE(a,t,i){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function iE(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function aE(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const G2=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),k2=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const a={enabled:!0,workingColorSpace:il,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===$e&&(l.r=or(l.r),l.g=or(l.g),l.b=or(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===$e&&(l.r=$o(l.r),l.g=$o(l.g),l.b=$o(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ua?Nf:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[il]:{primaries:t,whitePoint:s,transfer:Nf,toXYZ:G2,fromXYZ:k2,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:s,transfer:$e,toXYZ:G2,fromXYZ:k2,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),a}const ke=rE();function or(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function $o(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Lo;class sE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Lo===void 0&&(Lo=_c("canvas")),Lo.width=t.width,Lo.height=t.height;const l=Lo.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Lo}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=_c("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=or(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(or(i[s]/255)*255):i[s]=or(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let oE=0;class cm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=ol(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,f=l.length;h<f;h++)l[h].isDataTexture?c.push(R0(l[h].image)):c.push(R0(l[h]))}else c=R0(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function R0(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?sE.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lE=0;class Jn extends sl{constructor(t=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=vn,l=vn,c=We,h=Ra,f=ha,p=lr,g=Jn.DEFAULT_ANISOTROPY,v=ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=ol(),this.name="",this.source=new cm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yp:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Sp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yp:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Sp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=$_;Jn.DEFAULT_ANISOTROPY=1;class xn{constructor(t=0,i=0,s=0,l=1){xn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,g=p[0],v=p[4],m=p[8],_=p[1],x=p[5],E=p[9],T=p[2],M=p[6],S=p[10];if(Math.abs(v-_)<.01&&Math.abs(m-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(m+T)<.1&&Math.abs(E+M)<.1&&Math.abs(g+x+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const C=(g+1)/2,b=(x+1)/2,z=(S+1)/2,I=(v+_)/4,w=(m+T)/4,V=(E+M)/4;return C>b&&C>z?C<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(C),l=I/s,c=w/s):b>z?b<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(b),s=I/l,c=V/l):z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(z),s=w/c,l=V/c),this.set(s,l,c,i),this}let R=Math.sqrt((M-E)*(M-E)+(m-T)*(m-T)+(_-v)*(_-v));return Math.abs(R)<.001&&(R=1),this.x=(M-E)/R,this.y=(m-T)/R,this.z=(_-v)/R,this.w=Math.acos((g+x+S-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this.w=Ae(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this.w=Ae(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cE extends sl{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new xn(0,0,t,i),this.scissorTest=!1,this.viewport=new xn(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let f=0;f<h;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new cm(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hs extends cE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class h3 extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uE extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ec{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,f){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3];const _=c[h+0],x=c[h+1],E=c[h+2],T=c[h+3];if(f===0){t[i+0]=p,t[i+1]=g,t[i+2]=v,t[i+3]=m;return}if(f===1){t[i+0]=_,t[i+1]=x,t[i+2]=E,t[i+3]=T;return}if(m!==T||p!==_||g!==x||v!==E){let M=1-f;const S=p*_+g*x+v*E+m*T,R=S>=0?1:-1,C=1-S*S;if(C>Number.EPSILON){const z=Math.sqrt(C),I=Math.atan2(z,S*R);M=Math.sin(M*I)/z,f=Math.sin(f*I)/z}const b=f*R;if(p=p*M+_*b,g=g*M+x*b,v=v*M+E*b,m=m*M+T*b,M===1-f){const z=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=z,g*=z,v*=z,m*=z}}t[i]=p,t[i+1]=g,t[i+2]=v,t[i+3]=m}static multiplyQuaternionsFlat(t,i,s,l,c,h){const f=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=c[h],_=c[h+1],x=c[h+2],E=c[h+3];return t[i]=f*E+v*m+p*x-g*_,t[i+1]=p*E+v*_+g*m-f*x,t[i+2]=g*E+v*x+f*_-p*m,t[i+3]=v*E-f*m-p*_-g*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,f=Math.cos,p=Math.sin,g=f(s/2),v=f(l/2),m=f(c/2),_=p(s/2),x=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=_*v*m+g*x*E,this._y=g*x*m-_*v*E,this._z=g*v*E+_*x*m,this._w=g*v*m-_*x*E;break;case"YXZ":this._x=_*v*m+g*x*E,this._y=g*x*m-_*v*E,this._z=g*v*E-_*x*m,this._w=g*v*m+_*x*E;break;case"ZXY":this._x=_*v*m-g*x*E,this._y=g*x*m+_*v*E,this._z=g*v*E+_*x*m,this._w=g*v*m-_*x*E;break;case"ZYX":this._x=_*v*m-g*x*E,this._y=g*x*m+_*v*E,this._z=g*v*E-_*x*m,this._w=g*v*m+_*x*E;break;case"YZX":this._x=_*v*m+g*x*E,this._y=g*x*m+_*v*E,this._z=g*v*E-_*x*m,this._w=g*v*m-_*x*E;break;case"XZY":this._x=_*v*m-g*x*E,this._y=g*x*m-_*v*E,this._z=g*v*E+_*x*m,this._w=g*v*m+_*x*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],f=i[5],p=i[9],g=i[2],v=i[6],m=i[10],_=s+f+m;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(v-p)*x,this._y=(c-g)*x,this._z=(h-l)*x}else if(s>f&&s>m){const x=2*Math.sqrt(1+s-f-m);this._w=(v-p)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(c+g)/x}else if(f>m){const x=2*Math.sqrt(1+f-s-m);this._w=(c-g)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(p+v)/x}else{const x=2*Math.sqrt(1+m-s-f);this._w=(h-l)/x,this._x=(c+g)/x,this._y=(p+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,f=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+h*f+l*g-c*p,this._y=l*v+h*p+c*f-s*g,this._z=c*v+h*g+s*p-l*f,this._w=h*v-s*f-l*p-c*g,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let f=h*t._w+s*t._x+l*t._y+c*t._z;if(f<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,f=-f):this.copy(t),f>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-f*f;if(p<=Number.EPSILON){const x=1-i;return this._w=x*h+i*this._w,this._x=x*s+i*this._x,this._y=x*l+i*this._y,this._z=x*c+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,f),m=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=h*m+this._w*_,this._x=s*m+this._x*_,this._y=l*m+this._y*_,this._z=c*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(t=0,i=0,s=0){ut.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(q2.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(q2.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,f=t.z,p=t.w,g=2*(h*l-f*s),v=2*(f*i-c*l),m=2*(c*s-h*i);return this.x=i+p*g+h*m-f*v,this.y=s+p*v+f*g-c*m,this.z=l+p*m+c*v-h*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,f=i.y,p=i.z;return this.x=l*p-c*f,this.y=c*h-s*p,this.z=s*f-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return D0.copy(this).projectOnVector(t),this.sub(D0)}reflect(t){return this.sub(D0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ae(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const D0=new ut,q2=new Ec;class Tc{constructor(t=new ut(1/0,1/0,1/0),i=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ra.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ra.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ra.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,f=c.count;h<f;h++)t.isMesh===!0?t.getVertexPosition(h,ra):ra.fromBufferAttribute(c,h),ra.applyMatrix4(t.matrixWorld),this.expandByPoint(ra);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ku.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ku.copy(s.boundingBox)),Ku.applyMatrix4(t.matrixWorld),this.union(Ku)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ra),ra.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nc),Ju.subVectors(this.max,nc),Uo.subVectors(t.a,nc),No.subVectors(t.b,nc),Oo.subVectors(t.c,nc),Hr.subVectors(No,Uo),Vr.subVectors(Oo,No),bs.subVectors(Uo,Oo);let i=[0,-Hr.z,Hr.y,0,-Vr.z,Vr.y,0,-bs.z,bs.y,Hr.z,0,-Hr.x,Vr.z,0,-Vr.x,bs.z,0,-bs.x,-Hr.y,Hr.x,0,-Vr.y,Vr.x,0,-bs.y,bs.x,0];return!L0(i,Uo,No,Oo,Ju)||(i=[1,0,0,0,1,0,0,0,1],!L0(i,Uo,No,Oo,Ju))?!1:($u.crossVectors(Hr,Vr),i=[$u.x,$u.y,$u.z],L0(i,Uo,No,Oo,Ju))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ra).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ra).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ja[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ja[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ja[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ja[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ja[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ja[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ja[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ja[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ja),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ja=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],ra=new ut,Ku=new Tc,Uo=new ut,No=new ut,Oo=new ut,Hr=new ut,Vr=new ut,bs=new ut,nc=new ut,Ju=new ut,$u=new ut,As=new ut;function L0(a,t,i,s,l){for(let c=0,h=a.length-3;c<=h;c+=3){As.fromArray(a,c);const f=l.x*Math.abs(As.x)+l.y*Math.abs(As.y)+l.z*Math.abs(As.z),p=t.dot(As),g=i.dot(As),v=s.dot(As);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>f)return!1}return!0}const fE=new Tc,ic=new ut,U0=new ut;class um{constructor(t=new ut,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):fE.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ic.subVectors(t,this.center);const i=ic.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ic,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(U0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ic.copy(t.center).add(U0)),this.expandByPoint(ic.copy(t.center).sub(U0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $a=new ut,N0=new ut,tf=new ut,Gr=new ut,O0=new ut,ef=new ut,P0=new ut;class hE{constructor(t=new ut,i=new ut(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$a)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=$a.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):($a.copy(this.origin).addScaledVector(this.direction,i),$a.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){N0.copy(t).add(i).multiplyScalar(.5),tf.copy(i).sub(t).normalize(),Gr.copy(this.origin).sub(N0);const c=t.distanceTo(i)*.5,h=-this.direction.dot(tf),f=Gr.dot(this.direction),p=-Gr.dot(tf),g=Gr.lengthSq(),v=Math.abs(1-h*h);let m,_,x,E;if(v>0)if(m=h*p-f,_=h*f-p,E=c*v,m>=0)if(_>=-E)if(_<=E){const T=1/v;m*=T,_*=T,x=m*(m+h*_+2*f)+_*(h*m+_+2*p)+g}else _=c,m=Math.max(0,-(h*_+f)),x=-m*m+_*(_+2*p)+g;else _=-c,m=Math.max(0,-(h*_+f)),x=-m*m+_*(_+2*p)+g;else _<=-E?(m=Math.max(0,-(-h*c+f)),_=m>0?-c:Math.min(Math.max(-c,-p),c),x=-m*m+_*(_+2*p)+g):_<=E?(m=0,_=Math.min(Math.max(-c,-p),c),x=_*(_+2*p)+g):(m=Math.max(0,-(h*c+f)),_=m>0?c:Math.min(Math.max(-c,-p),c),x=-m*m+_*(_+2*p)+g);else _=h>0?-c:c,m=Math.max(0,-(h*_+f)),x=-m*m+_*(_+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(N0).addScaledVector(tf,_),x}intersectSphere(t,i){$a.subVectors(t.center,this.origin);const s=$a.dot(this.direction),l=$a.dot($a)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),f=s-h,p=s+h;return p<0?null:f<0?this.at(p,i):this.at(f,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,f,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,_=this.origin;return g>=0?(s=(t.min.x-_.x)*g,l=(t.max.x-_.x)*g):(s=(t.max.x-_.x)*g,l=(t.min.x-_.x)*g),v>=0?(c=(t.min.y-_.y)*v,h=(t.max.y-_.y)*v):(c=(t.max.y-_.y)*v,h=(t.min.y-_.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),m>=0?(f=(t.min.z-_.z)*m,p=(t.max.z-_.z)*m):(f=(t.max.z-_.z)*m,p=(t.min.z-_.z)*m),s>p||f>l)||((f>s||s!==s)&&(s=f),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,$a)!==null}intersectTriangle(t,i,s,l,c){O0.subVectors(i,t),ef.subVectors(s,t),P0.crossVectors(O0,ef);let h=this.direction.dot(P0),f;if(h>0){if(l)return null;f=1}else if(h<0)f=-1,h=-h;else return null;Gr.subVectors(this.origin,t);const p=f*this.direction.dot(ef.crossVectors(Gr,ef));if(p<0)return null;const g=f*this.direction.dot(O0.cross(Gr));if(g<0||p+g>h)return null;const v=-f*Gr.dot(P0);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cn{constructor(t,i,s,l,c,h,f,p,g,v,m,_,x,E,T,M){Cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,f,p,g,v,m,_,x,E,T,M)}set(t,i,s,l,c,h,f,p,g,v,m,_,x,E,T,M){const S=this.elements;return S[0]=t,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=f,S[13]=p,S[2]=g,S[6]=v,S[10]=m,S[14]=_,S[3]=x,S[7]=E,S[11]=T,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cn().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/Po.setFromMatrixColumn(t,0).length(),c=1/Po.setFromMatrixColumn(t,1).length(),h=1/Po.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),f=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(t.order==="XYZ"){const _=h*v,x=h*m,E=f*v,T=f*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=x+E*g,i[5]=_-T*g,i[9]=-f*p,i[2]=T-_*g,i[6]=E+x*g,i[10]=h*p}else if(t.order==="YXZ"){const _=p*v,x=p*m,E=g*v,T=g*m;i[0]=_+T*f,i[4]=E*f-x,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-f,i[2]=x*f-E,i[6]=T+_*f,i[10]=h*p}else if(t.order==="ZXY"){const _=p*v,x=p*m,E=g*v,T=g*m;i[0]=_-T*f,i[4]=-h*m,i[8]=E+x*f,i[1]=x+E*f,i[5]=h*v,i[9]=T-_*f,i[2]=-h*g,i[6]=f,i[10]=h*p}else if(t.order==="ZYX"){const _=h*v,x=h*m,E=f*v,T=f*m;i[0]=p*v,i[4]=E*g-x,i[8]=_*g+T,i[1]=p*m,i[5]=T*g+_,i[9]=x*g-E,i[2]=-g,i[6]=f*p,i[10]=h*p}else if(t.order==="YZX"){const _=h*p,x=h*g,E=f*p,T=f*g;i[0]=p*v,i[4]=T-_*m,i[8]=E*m+x,i[1]=m,i[5]=h*v,i[9]=-f*v,i[2]=-g*v,i[6]=x*m+E,i[10]=_-T*m}else if(t.order==="XZY"){const _=h*p,x=h*g,E=f*p,T=f*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=_*m+T,i[5]=h*v,i[9]=x*m-E,i[2]=E*m-x,i[6]=f*v,i[10]=T*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dE,t,pE)}lookAt(t,i,s){const l=this.elements;return zi.subVectors(t,i),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),kr.crossVectors(s,zi),kr.lengthSq()===0&&(Math.abs(s.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),kr.crossVectors(s,zi)),kr.normalize(),nf.crossVectors(zi,kr),l[0]=kr.x,l[4]=nf.x,l[8]=zi.x,l[1]=kr.y,l[5]=nf.y,l[9]=zi.y,l[2]=kr.z,l[6]=nf.z,l[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],f=s[4],p=s[8],g=s[12],v=s[1],m=s[5],_=s[9],x=s[13],E=s[2],T=s[6],M=s[10],S=s[14],R=s[3],C=s[7],b=s[11],z=s[15],I=l[0],w=l[4],V=l[8],N=l[12],D=l[1],q=l[5],ct=l[9],W=l[13],K=l[2],X=l[6],B=l[10],F=l[14],P=l[3],k=l[7],at=l[11],ht=l[15];return c[0]=h*I+f*D+p*K+g*P,c[4]=h*w+f*q+p*X+g*k,c[8]=h*V+f*ct+p*B+g*at,c[12]=h*N+f*W+p*F+g*ht,c[1]=v*I+m*D+_*K+x*P,c[5]=v*w+m*q+_*X+x*k,c[9]=v*V+m*ct+_*B+x*at,c[13]=v*N+m*W+_*F+x*ht,c[2]=E*I+T*D+M*K+S*P,c[6]=E*w+T*q+M*X+S*k,c[10]=E*V+T*ct+M*B+S*at,c[14]=E*N+T*W+M*F+S*ht,c[3]=R*I+C*D+b*K+z*P,c[7]=R*w+C*q+b*X+z*k,c[11]=R*V+C*ct+b*B+z*at,c[15]=R*N+C*W+b*F+z*ht,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],f=t[5],p=t[9],g=t[13],v=t[2],m=t[6],_=t[10],x=t[14],E=t[3],T=t[7],M=t[11],S=t[15];return E*(+c*p*m-l*g*m-c*f*_+s*g*_+l*f*x-s*p*x)+T*(+i*p*x-i*g*_+c*h*_-l*h*x+l*g*v-c*p*v)+M*(+i*g*m-i*f*x-c*h*m+s*h*x+c*f*v-s*g*v)+S*(-l*f*v-i*p*m+i*f*_+l*h*m-s*h*_+s*p*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],f=t[5],p=t[6],g=t[7],v=t[8],m=t[9],_=t[10],x=t[11],E=t[12],T=t[13],M=t[14],S=t[15],R=m*M*g-T*_*g+T*p*x-f*M*x-m*p*S+f*_*S,C=E*_*g-v*M*g-E*p*x+h*M*x+v*p*S-h*_*S,b=v*T*g-E*m*g+E*f*x-h*T*x-v*f*S+h*m*S,z=E*m*p-v*T*p-E*f*_+h*T*_+v*f*M-h*m*M,I=i*R+s*C+l*b+c*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/I;return t[0]=R*w,t[1]=(T*_*c-m*M*c-T*l*x+s*M*x+m*l*S-s*_*S)*w,t[2]=(f*M*c-T*p*c+T*l*g-s*M*g-f*l*S+s*p*S)*w,t[3]=(m*p*c-f*_*c-m*l*g+s*_*g+f*l*x-s*p*x)*w,t[4]=C*w,t[5]=(v*M*c-E*_*c+E*l*x-i*M*x-v*l*S+i*_*S)*w,t[6]=(E*p*c-h*M*c-E*l*g+i*M*g+h*l*S-i*p*S)*w,t[7]=(h*_*c-v*p*c+v*l*g-i*_*g-h*l*x+i*p*x)*w,t[8]=b*w,t[9]=(E*m*c-v*T*c-E*s*x+i*T*x+v*s*S-i*m*S)*w,t[10]=(h*T*c-E*f*c+E*s*g-i*T*g-h*s*S+i*f*S)*w,t[11]=(v*f*c-h*m*c-v*s*g+i*m*g+h*s*x-i*f*x)*w,t[12]=z*w,t[13]=(v*T*l-E*m*l+E*s*_-i*T*_-v*s*M+i*m*M)*w,t[14]=(E*f*l-h*T*l-E*s*p+i*T*p+h*s*M-i*f*M)*w,t[15]=(h*m*l-v*f*l+v*s*p-i*m*p-h*s*_+i*f*_)*w,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,f=t.y,p=t.z,g=c*h,v=c*f;return this.set(g*h+s,g*f-l*p,g*p+l*f,0,g*f+l*p,v*f+s,v*p-l*h,0,g*p-l*f,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,f=i._z,p=i._w,g=c+c,v=h+h,m=f+f,_=c*g,x=c*v,E=c*m,T=h*v,M=h*m,S=f*m,R=p*g,C=p*v,b=p*m,z=s.x,I=s.y,w=s.z;return l[0]=(1-(T+S))*z,l[1]=(x+b)*z,l[2]=(E-C)*z,l[3]=0,l[4]=(x-b)*I,l[5]=(1-(_+S))*I,l[6]=(M+R)*I,l[7]=0,l[8]=(E+C)*w,l[9]=(M-R)*w,l[10]=(1-(_+T))*w,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=Po.set(l[0],l[1],l[2]).length();const h=Po.set(l[4],l[5],l[6]).length(),f=Po.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],sa.copy(this);const g=1/c,v=1/h,m=1/f;return sa.elements[0]*=g,sa.elements[1]*=g,sa.elements[2]*=g,sa.elements[4]*=v,sa.elements[5]*=v,sa.elements[6]*=v,sa.elements[8]*=m,sa.elements[9]*=m,sa.elements[10]*=m,i.setFromRotationMatrix(sa),s.x=c,s.y=h,s.z=f,this}makePerspective(t,i,s,l,c,h,f=sr){const p=this.elements,g=2*c/(i-t),v=2*c/(s-l),m=(i+t)/(i-t),_=(s+l)/(s-l);let x,E;if(f===sr)x=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(f===Of)x=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=x,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,f=sr){const p=this.elements,g=1/(i-t),v=1/(s-l),m=1/(h-c),_=(i+t)*g,x=(s+l)*v;let E,T;if(f===sr)E=(h+c)*m,T=-2*m;else if(f===Of)E=c*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-x,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const Po=new ut,sa=new Cn,dE=new ut(0,0,0),pE=new ut(1,1,1),kr=new ut,nf=new ut,zi=new ut,X2=new Cn,W2=new Ec;class cr{constructor(t=0,i=0,s=0,l=cr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],g=l[5],v=l[9],m=l[2],_=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-v,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return X2.makeRotationFromQuaternion(t),this.setFromRotationMatrix(X2,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return W2.setFromEuler(this),this.setFromQuaternion(W2,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cr.DEFAULT_ORDER="XYZ";class d3{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mE=0;const Y2=new ut,zo=new Ec,tr=new Cn,af=new ut,ac=new ut,gE=new ut,vE=new Ec,Z2=new ut(1,0,0),j2=new ut(0,1,0),Q2=new ut(0,0,1),K2={type:"added"},_E={type:"removed"},Bo={type:"childadded",child:null},z0={type:"childremoved",child:null};class Gi extends sl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=ol(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gi.DEFAULT_UP.clone();const t=new ut,i=new cr,s=new Ec,l=new ut(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Cn},normalMatrix:{value:new ye}}),this.matrix=new Cn,this.matrixWorld=new Cn,this.matrixAutoUpdate=Gi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new d3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return zo.setFromAxisAngle(t,i),this.quaternion.multiply(zo),this}rotateOnWorldAxis(t,i){return zo.setFromAxisAngle(t,i),this.quaternion.premultiply(zo),this}rotateX(t){return this.rotateOnAxis(Z2,t)}rotateY(t){return this.rotateOnAxis(j2,t)}rotateZ(t){return this.rotateOnAxis(Q2,t)}translateOnAxis(t,i){return Y2.copy(t).applyQuaternion(this.quaternion),this.position.add(Y2.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Z2,t)}translateY(t){return this.translateOnAxis(j2,t)}translateZ(t){return this.translateOnAxis(Q2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?af.copy(t):af.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(ac,af,this.up):tr.lookAt(af,ac,this.up),this.quaternion.setFromRotationMatrix(tr),l&&(tr.extractRotation(l.matrixWorld),zo.setFromRotationMatrix(tr),this.quaternion.premultiply(zo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(K2),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_E),z0.child=t,this.dispatchEvent(z0),z0.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(K2),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,t,gE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,vE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];c(t.shapes,m)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,g=this.material.length;p<g;p++)f.push(c(t.materials,this.material[p]));l.material=f}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let f=0;f<this.children.length;f++)l.children.push(this.children[f].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];l.animations.push(c(t.animations,p))}}if(i){const f=h(t.geometries),p=h(t.materials),g=h(t.textures),v=h(t.images),m=h(t.shapes),_=h(t.skeletons),x=h(t.animations),E=h(t.nodes);f.length>0&&(s.geometries=f),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(f){const p=[];for(const g in f){const v=f[g];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Gi.DEFAULT_UP=new ut(0,1,0);Gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oa=new ut,er=new ut,B0=new ut,nr=new ut,Io=new ut,Fo=new ut,J2=new ut,I0=new ut,F0=new ut,H0=new ut,V0=new xn,G0=new xn,k0=new xn;class fa{constructor(t=new ut,i=new ut,s=new ut){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),oa.subVectors(t,i),l.cross(oa);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){oa.subVectors(l,i),er.subVectors(s,i),B0.subVectors(t,i);const h=oa.dot(oa),f=oa.dot(er),p=oa.dot(B0),g=er.dot(er),v=er.dot(B0),m=h*g-f*f;if(m===0)return c.set(0,0,0),null;const _=1/m,x=(g*p-f*v)*_,E=(h*v-f*p)*_;return c.set(1-x-E,E,x)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(t,i,s,l,c,h,f,p){return this.getBarycoord(t,i,s,l,nr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,nr.x),p.addScaledVector(h,nr.y),p.addScaledVector(f,nr.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return V0.setScalar(0),G0.setScalar(0),k0.setScalar(0),V0.fromBufferAttribute(t,i),G0.fromBufferAttribute(t,s),k0.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(V0,c.x),h.addScaledVector(G0,c.y),h.addScaledVector(k0,c.z),h}static isFrontFacing(t,i,s,l){return oa.subVectors(s,i),er.subVectors(t,i),oa.cross(er).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oa.subVectors(this.c,this.b),er.subVectors(this.a,this.b),oa.cross(er).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return fa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return fa.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return fa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,f;Io.subVectors(l,s),Fo.subVectors(c,s),I0.subVectors(t,s);const p=Io.dot(I0),g=Fo.dot(I0);if(p<=0&&g<=0)return i.copy(s);F0.subVectors(t,l);const v=Io.dot(F0),m=Fo.dot(F0);if(v>=0&&m<=v)return i.copy(l);const _=p*m-v*g;if(_<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Io,h);H0.subVectors(t,c);const x=Io.dot(H0),E=Fo.dot(H0);if(E>=0&&x<=E)return i.copy(c);const T=x*g-p*E;if(T<=0&&g>=0&&E<=0)return f=g/(g-E),i.copy(s).addScaledVector(Fo,f);const M=v*E-x*m;if(M<=0&&m-v>=0&&x-E>=0)return J2.subVectors(c,l),f=(m-v)/(m-v+(x-E)),i.copy(l).addScaledVector(J2,f);const S=1/(M+T+_);return h=T*S,f=_*S,i.copy(s).addScaledVector(Io,h).addScaledVector(Fo,f)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const p3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},rf={h:0,s:0,l:0};function q0(a,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?a+(t-a)*6*i:i<1/2?t:i<2/3?a+(t-a)*6*(2/3-i):a}class en{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=ke.workingColorSpace){return this.r=t,this.g=i,this.b=s,ke.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=ke.workingColorSpace){if(t=lm(t,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=q0(h,c,t+1/3),this.g=q0(h,c,t),this.b=q0(h,c,t-1/3)}return ke.toWorkingColorSpace(this,l),this}setStyle(t,i=bn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],f=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=bn){const s=p3[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ke.fromWorkingColorSpace(hi.copy(this),t),Math.round(Ae(hi.r*255,0,255))*65536+Math.round(Ae(hi.g*255,0,255))*256+Math.round(Ae(hi.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=ke.workingColorSpace){ke.fromWorkingColorSpace(hi.copy(this),i);const s=hi.r,l=hi.g,c=hi.b,h=Math.max(s,l,c),f=Math.min(s,l,c);let p,g;const v=(f+h)/2;if(f===h)p=0,g=0;else{const m=h-f;switch(g=v<=.5?m/(h+f):m/(2-h-f),h){case s:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-s)/m+2;break;case c:p=(s-l)/m+4;break}p/=6}return t.h=p,t.s=g,t.l=v,t}getRGB(t,i=ke.workingColorSpace){return ke.fromWorkingColorSpace(hi.copy(this),i),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=bn){ke.fromWorkingColorSpace(hi.copy(this),t);const i=hi.r,s=hi.g,l=hi.b;return t!==bn?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(qr),this.setHSL(qr.h+t,qr.s+i,qr.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(qr),t.getHSL(rf);const s=fc(qr.h,rf.h,i),l=fc(qr.s,rf.s,i),c=fc(qr.l,rf.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new en;en.NAMES=p3;let xE=0;class qf extends sl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=ol(),this.name="",this.type="Material",this.blending=Jo,this.side=$r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=up,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new en(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Jo&&(s.blending=this.blending),this.side!==$r&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==cp&&(s.blendSrc=this.blendSrc),this.blendDst!==up&&(s.blendDst=this.blendDst),this.blendEquation!==Ns&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==tl&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==B2&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Do&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Do&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Do&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const f in c){const p=c[f];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class m3 extends qf{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new en(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.combine=J_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Nn=new ut,sf=new Ee;let yE=0;class Ua{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=I2,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)sf.fromBufferAttribute(this,i),sf.applyMatrix3(t),this.setXY(i,sf.x,sf.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Wo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=vi(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Wo(i,this.array)),i}setX(t,i){return this.normalized&&(i=vi(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Wo(i,this.array)),i}setY(t,i){return this.normalized&&(i=vi(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Wo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=vi(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Wo(i,this.array)),i}setW(t,i){return this.normalized&&(i=vi(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=vi(i,this.array),s=vi(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=vi(i,this.array),s=vi(s,this.array),l=vi(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=vi(i,this.array),s=vi(s,this.array),l=vi(l,this.array),c=vi(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==I2&&(t.usage=this.usage),t}}class g3 extends Ua{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class v3 extends Ua{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Bs extends Ua{constructor(t,i,s){super(new Float32Array(t),i,s)}}let SE=0;const Ji=new Cn,X0=new Gi,Ho=new ut,Bi=new Tc,rc=new Tc,Qn=new ut;class Vs extends sl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=ol(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f3(t)?v3:g3)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ye().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,i,s){return Ji.makeTranslation(t,i,s),this.applyMatrix4(Ji),this}scale(t,i,s){return Ji.makeScale(t,i,s),this.applyMatrix4(Ji),this}lookAt(t){return X0.lookAt(t),X0.updateMatrix(),this.applyMatrix4(X0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Bs(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Bi.setFromBufferAttribute(c),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new um);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){const s=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const f=i[c];rc.setFromBufferAttribute(f),this.morphTargetsRelative?(Qn.addVectors(Bi.min,rc.min),Bi.expandByPoint(Qn),Qn.addVectors(Bi.max,rc.max),Bi.expandByPoint(Qn)):(Bi.expandByPoint(rc.min),Bi.expandByPoint(rc.max))}Bi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Qn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Qn));if(i)for(let c=0,h=i.length;c<h;c++){const f=i[c],p=this.morphTargetsRelative;for(let g=0,v=f.count;g<v;g++)Qn.fromBufferAttribute(f,g),p&&(Ho.fromBufferAttribute(t,g),Qn.add(Ho)),l=Math.max(l,s.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ua(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),f=[],p=[];for(let V=0;V<s.count;V++)f[V]=new ut,p[V]=new ut;const g=new ut,v=new ut,m=new ut,_=new Ee,x=new Ee,E=new Ee,T=new ut,M=new ut;function S(V,N,D){g.fromBufferAttribute(s,V),v.fromBufferAttribute(s,N),m.fromBufferAttribute(s,D),_.fromBufferAttribute(c,V),x.fromBufferAttribute(c,N),E.fromBufferAttribute(c,D),v.sub(g),m.sub(g),x.sub(_),E.sub(_);const q=1/(x.x*E.y-E.x*x.y);isFinite(q)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(m,-x.y).multiplyScalar(q),M.copy(m).multiplyScalar(x.x).addScaledVector(v,-E.x).multiplyScalar(q),f[V].add(T),f[N].add(T),f[D].add(T),p[V].add(M),p[N].add(M),p[D].add(M))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let V=0,N=R.length;V<N;++V){const D=R[V],q=D.start,ct=D.count;for(let W=q,K=q+ct;W<K;W+=3)S(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const C=new ut,b=new ut,z=new ut,I=new ut;function w(V){z.fromBufferAttribute(l,V),I.copy(z);const N=f[V];C.copy(N),C.sub(z.multiplyScalar(z.dot(N))).normalize(),b.crossVectors(I,N);const q=b.dot(p[V])<0?-1:1;h.setXYZW(V,C.x,C.y,C.z,q)}for(let V=0,N=R.length;V<N;++V){const D=R[V],q=D.start,ct=D.count;for(let W=q,K=q+ct;W<K;W+=3)w(t.getX(W+0)),w(t.getX(W+1)),w(t.getX(W+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ua(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const l=new ut,c=new ut,h=new ut,f=new ut,p=new ut,g=new ut,v=new ut,m=new ut;if(t)for(let _=0,x=t.count;_<x;_+=3){const E=t.getX(_+0),T=t.getX(_+1),M=t.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,M),f.add(v),p.add(v),g.add(v),s.setXYZ(E,f.x,f.y,f.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,x=i.count;_<x;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Qn.fromBufferAttribute(t,i),Qn.normalize(),t.setXYZ(i,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(f,p){const g=f.array,v=f.itemSize,m=f.normalized,_=new g.constructor(p.length*v);let x=0,E=0;for(let T=0,M=p.length;T<M;T++){f.isInterleavedBufferAttribute?x=p[T]*f.data.stride+f.offset:x=p[T]*v;for(let S=0;S<v;S++)_[E++]=g[x++]}return new Ua(_,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Vs,s=this.index.array,l=this.attributes;for(const f in l){const p=l[f],g=t(p,s);i.setAttribute(f,g)}const c=this.morphAttributes;for(const f in c){const p=[],g=c[f];for(let v=0,m=g.length;v<m;v++){const _=g[v],x=t(_,s);p.push(x)}i.morphAttributes[f]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let f=0,p=h.length;f<p;f++){const g=h[f];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(t[g]=p[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];t.data.attributes[p]=g.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,_=g.length;m<_;m++){const x=g[m];v.push(x.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const f=this.boundingSphere;return f!==null&&(t.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=t.morphAttributes;for(const g in c){const v=[],m=c[g];for(let _=0,x=m.length;_<x;_++)v.push(m[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const f=t.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $2=new Cn,Cs=new hE,of=new um,t_=new ut,lf=new ut,cf=new ut,uf=new ut,W0=new ut,ff=new ut,e_=new ut,hf=new ut;class Da extends Gi{constructor(t=new Vs,i=new m3){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const f=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const f=this.morphTargetInfluences;if(c&&f){ff.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=f[p],m=c[p];v!==0&&(W0.fromBufferAttribute(m,t),h?ff.addScaledVector(W0,v):ff.addScaledVector(W0.sub(i),v))}i.add(ff)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),of.copy(s.boundingSphere),of.applyMatrix4(c),Cs.copy(t.ray).recast(t.near),!(of.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(of,t_)===null||Cs.origin.distanceToSquared(t_)>(t.far-t.near)**2))&&($2.copy(c).invert(),Cs.copy(t.ray).applyMatrix4($2),!(s.boundingBox!==null&&Cs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Cs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,f=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,_=c.groups,x=c.drawRange;if(f!==null)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=h[M.materialIndex],R=Math.max(M.start,x.start),C=Math.min(f.count,Math.min(M.start+M.count,x.start+x.count));for(let b=R,z=C;b<z;b+=3){const I=f.getX(b),w=f.getX(b+1),V=f.getX(b+2);l=df(this,S,t,s,g,v,m,I,w,V),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(f.count,x.start+x.count);for(let M=E,S=T;M<S;M+=3){const R=f.getX(M),C=f.getX(M+1),b=f.getX(M+2);l=df(this,h,t,s,g,v,m,R,C,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=h[M.materialIndex],R=Math.max(M.start,x.start),C=Math.min(p.count,Math.min(M.start+M.count,x.start+x.count));for(let b=R,z=C;b<z;b+=3){const I=b,w=b+1,V=b+2;l=df(this,S,t,s,g,v,m,I,w,V),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let M=E,S=T;M<S;M+=3){const R=M,C=M+1,b=M+2;l=df(this,h,t,s,g,v,m,R,C,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ME(a,t,i,s,l,c,h,f){let p;if(t.side===Ci?p=s.intersectTriangle(h,c,l,!0,f):p=s.intersectTriangle(l,c,h,t.side===$r,f),p===null)return null;hf.copy(f),hf.applyMatrix4(a.matrixWorld);const g=i.ray.origin.distanceTo(hf);return g<i.near||g>i.far?null:{distance:g,point:hf.clone(),object:a}}function df(a,t,i,s,l,c,h,f,p,g){a.getVertexPosition(f,lf),a.getVertexPosition(p,cf),a.getVertexPosition(g,uf);const v=ME(a,t,i,s,lf,cf,uf,e_);if(v){const m=new ut;fa.getBarycoord(e_,lf,cf,uf,m),l&&(v.uv=fa.getInterpolatedAttribute(l,f,p,g,m,new Ee)),c&&(v.uv1=fa.getInterpolatedAttribute(c,f,p,g,m,new Ee)),h&&(v.normal=fa.getInterpolatedAttribute(h,f,p,g,m,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:f,b:p,c:g,normal:new ut,materialIndex:0};fa.getNormal(lf,cf,uf,_.normal),v.face=_,v.barycoord=m}return v}class bc extends Vs{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const f=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],v=[],m=[];let _=0,x=0;E("z","y","x",-1,-1,s,i,t,h,c,0),E("z","y","x",1,-1,s,i,-t,h,c,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Bs(g,3)),this.setAttribute("normal",new Bs(v,3)),this.setAttribute("uv",new Bs(m,2));function E(T,M,S,R,C,b,z,I,w,V,N){const D=b/w,q=z/V,ct=b/2,W=z/2,K=I/2,X=w+1,B=V+1;let F=0,P=0;const k=new ut;for(let at=0;at<B;at++){const ht=at*q-W;for(let Et=0;Et<X;Et++){const Zt=Et*D-ct;k[T]=Zt*R,k[M]=ht*C,k[S]=K,g.push(k.x,k.y,k.z),k[T]=0,k[M]=0,k[S]=I>0?1:-1,v.push(k.x,k.y,k.z),m.push(Et/w),m.push(1-at/V),F+=1}}for(let at=0;at<V;at++)for(let ht=0;ht<w;ht++){const Et=_+ht+X*at,Zt=_+ht+X*(at+1),U=_+(ht+1)+X*(at+1),j=_+(ht+1)+X*at;p.push(Et,Zt,j),p.push(Zt,U,j),P+=6}f.addGroup(x,P,N),x+=P,_+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function al(a){const t={};for(const i in a){t[i]={};for(const s in a[i]){const l=a[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function _i(a){const t={};for(let i=0;i<a.length;i++){const s=al(a[i]);for(const l in s)t[l]=s[l]}return t}function EE(a){const t=[];for(let i=0;i<a.length;i++)t.push(a[i].clone());return t}function _3(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const TE={clone:al,merge:_i};var bE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ur extends qf{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bE,this.fragmentShader=AE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=al(t.uniforms),this.uniformsGroups=EE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class x3 extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Cn,this.projectionMatrix=new Cn,this.projectionMatrixInverse=new Cn,this.coordinateSystem=sr}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xr=new ut,n_=new Ee,i_=new Ee;class ca extends x3{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,i){return this.getViewBounds(t,n_,i_),i.subVectors(i_,n_)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(uc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const f=this.filmOffset;f!==0&&(c+=t*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Vo=-90,Go=1;class CE extends Gi{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ca(Vo,Go,t,i);l.layers=this.layers,this.add(l);const c=new ca(Vo,Go,t,i);c.layers=this.layers,this.add(c);const h=new ca(Vo,Go,t,i);h.layers=this.layers,this.add(h);const f=new ca(Vo,Go,t,i);f.layers=this.layers,this.add(f);const p=new ca(Vo,Go,t,i);p.layers=this.layers,this.add(p);const g=new ca(Vo,Go,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,f,p]=i;for(const g of i)this.remove(g);if(t===sr)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Of)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,f,p,g,v]=this.children,m=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,f),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,g),s.texture.generateMipmaps=T,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(m,_,x),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class y3 extends Jn{constructor(t=[],i=el,s,l,c,h,f,p,g,v){super(t,i,s,l,c,h,f,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wE extends Hs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new y3(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:We}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new bc(5,5,5),c=new ur({name:"CubemapFromEquirect",uniforms:al(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Ci,blending:jr});c.uniforms.tEquirect.value=i;const h=new Da(l,c),f=i.minFilter;return i.minFilter===Ra&&(i.minFilter=We),new CE(1,10,this).update(t,h),i.minFilter=f,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}class pf extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RE={type:"move"};class Y0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const f=this._targetRay,p=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,s),S=this._getHandJoint(g,T);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],_=v.position.distanceTo(m.position),x=.02,E=.005;g.inputState.pinching&&_>x+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&_<=x-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(RE)))}return f!==null&&(f.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new pf;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class DE extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cr,this.environmentIntensity=1,this.environmentRotation=new cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class a_ extends Jn{constructor(t=null,i=1,s=1,l,c,h,f,p,g=Vi,v=Vi,m,_){super(null,h,f,p,g,v,l,c,m,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Z0=new ut,LE=new ut,UE=new ye;class Ls{constructor(t=new ut(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Z0.subVectors(s,i).cross(LE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Z0),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||UE.getNormalMatrix(t),l=this.coplanarPoint(Z0).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ws=new um,mf=new ut;class S3{constructor(t=new Ls,i=new Ls,s=new Ls,l=new Ls,c=new Ls,h=new Ls){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const f=this.planes;return f[0].copy(t),f[1].copy(i),f[2].copy(s),f[3].copy(l),f[4].copy(c),f[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=sr){const s=this.planes,l=t.elements,c=l[0],h=l[1],f=l[2],p=l[3],g=l[4],v=l[5],m=l[6],_=l[7],x=l[8],E=l[9],T=l[10],M=l[11],S=l[12],R=l[13],C=l[14],b=l[15];if(s[0].setComponents(p-c,_-g,M-x,b-S).normalize(),s[1].setComponents(p+c,_+g,M+x,b+S).normalize(),s[2].setComponents(p+h,_+v,M+E,b+R).normalize(),s[3].setComponents(p-h,_-v,M-E,b-R).normalize(),s[4].setComponents(p-f,_-m,M-T,b-C).normalize(),i===sr)s[5].setComponents(p+f,_+m,M+T,b+C).normalize();else if(i===Of)s[5].setComponents(f,m,T,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(mf.x=l.normal.x>0?t.max.x:t.min.x,mf.y=l.normal.y>0?t.max.y:t.min.y,mf.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(mf)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class NE extends Jn{constructor(t,i,s,l,c=We,h=We,f,p,g){super(t,i,s,l,c,h,f,p,g),this.isVideoTexture=!0,this.generateMipmaps=!1;const v=this;function m(){v.needsUpdate=!0,t.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class M3 extends Jn{constructor(t,i,s,l,c,h,f,p,g){super(t,i,s,l,c,h,f,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class E3 extends Jn{constructor(t,i,s=Fs,l,c,h,f=Vi,p=Vi,g,v=mc){if(v!==mc&&v!==gc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,h,f,p,v,s,g),this.isDepthTexture=!0,this.image={width:t,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class OE{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=t;h++)s=this.getPoint(h/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=t*s[c-1];let f=0,p=c-1,g;for(;f<=p;)if(l=Math.floor(f+(p-f)/2),g=s[l]-h,g<0)f=l+1;else if(g>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const v=s[l],_=s[l+1]-v,x=(h-v)/_;return(l+x)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),f=this.getPoint(c),p=i||(h.isVector2?new Ee:new ut);return p.copy(f).sub(h).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new ut,l=[],c=[],h=[],f=new ut,p=new Cn;for(let x=0;x<=t;x++){const E=x/t;l[x]=this.getTangentAt(E,new ut)}c[0]=new ut,h[0]=new ut;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),m=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,s.set(1,0,0)),m<=g&&(g=m,s.set(0,1,0)),_<=g&&s.set(0,0,1),f.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],f),h[0].crossVectors(l[0],c[0]);for(let x=1;x<=t;x++){if(c[x]=c[x-1].clone(),h[x]=h[x-1].clone(),f.crossVectors(l[x-1],l[x]),f.length()>Number.EPSILON){f.normalize();const E=Math.acos(Ae(l[x-1].dot(l[x]),-1,1));c[x].applyMatrix4(p.makeRotationAxis(f,E))}h[x].crossVectors(l[x],c[x])}if(i===!0){let x=Math.acos(Ae(c[0].dot(c[t]),-1,1));x/=t,l[0].dot(f.crossVectors(c[0],c[t]))>0&&(x=-x);for(let E=1;E<=t;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],x*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function fm(){let a=0,t=0,i=0,s=0;function l(c,h,f,p){a=c,t=f,i=-3*c+3*h-2*f-p,s=2*c-2*h+f+p}return{initCatmullRom:function(c,h,f,p,g){l(h,f,g*(f-c),g*(p-h))},initNonuniformCatmullRom:function(c,h,f,p,g,v,m){let _=(h-c)/g-(f-c)/(g+v)+(f-h)/v,x=(f-h)/v-(p-h)/(v+m)+(p-f)/m;_*=v,x*=v,l(h,f,_,x)},calc:function(c){const h=c*c,f=h*c;return a+t*c+i*h+s*f}}}const gf=new ut,j0=new fm,Q0=new fm,K0=new fm;class PE extends OE{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new ut){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*t;let f=Math.floor(h),p=h-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/c)+1)*c:p===0&&f===c-1&&(f=c-2,p=1);let g,v;this.closed||f>0?g=l[(f-1)%c]:(gf.subVectors(l[0],l[1]).add(l[0]),g=gf);const m=l[f%c],_=l[(f+1)%c];if(this.closed||f+2<c?v=l[(f+2)%c]:(gf.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=gf),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(m),x),T=Math.pow(m.distanceToSquared(_),x),M=Math.pow(_.distanceToSquared(v),x);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),j0.initNonuniformCatmullRom(g.x,m.x,_.x,v.x,E,T,M),Q0.initNonuniformCatmullRom(g.y,m.y,_.y,v.y,E,T,M),K0.initNonuniformCatmullRom(g.z,m.z,_.z,v.z,E,T,M)}else this.curveType==="catmullrom"&&(j0.initCatmullRom(g.x,m.x,_.x,v.x,this.tension),Q0.initCatmullRom(g.y,m.y,_.y,v.y,this.tension),K0.initCatmullRom(g.z,m.z,_.z,v.z,this.tension));return s.set(j0.calc(p),Q0.calc(p),K0.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new ut().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Ac extends Vs{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,f=Math.floor(s),p=Math.floor(l),g=f+1,v=p+1,m=t/f,_=i/p,x=[],E=[],T=[],M=[];for(let S=0;S<v;S++){const R=S*_-h;for(let C=0;C<g;C++){const b=C*m-c;E.push(b,-R,0),T.push(0,0,1),M.push(C/f),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let R=0;R<f;R++){const C=R+g*S,b=R+g*(S+1),z=R+1+g*(S+1),I=R+1+g*S;x.push(C,b,I),x.push(b,z,I)}this.setIndex(x),this.setAttribute("position",new Bs(E,3)),this.setAttribute("normal",new Bs(T,3)),this.setAttribute("uv",new Bs(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.width,t.height,t.widthSegments,t.heightSegments)}}class zE extends qf{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class BE extends qf{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const r_={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class IE{constructor(t,i,s){const l=this;let c=!1,h=0,f=0,p;const g=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(v){f++,c===!1&&l.onStart!==void 0&&l.onStart(v,h,f),c=!0},this.itemEnd=function(v){h++,l.onProgress!==void 0&&l.onProgress(v,h,f),h===f&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,m){return g.push(v,m),this},this.removeHandler=function(v){const m=g.indexOf(v);return m!==-1&&g.splice(m,2),this},this.getHandler=function(v){for(let m=0,_=g.length;m<_;m+=2){const x=g[m],E=g[m+1];if(x.global&&(x.lastIndex=0),x.test(v))return E}return null}}}const FE=new IE;class hm{constructor(t){this.manager=t!==void 0?t:FE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const s=this;return new Promise(function(l,c){s.load(t,l,i,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}hm.DEFAULT_MATERIAL_NAME="__DEFAULT";class HE extends hm{constructor(t){super(t)}load(t,i,s,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,h=r_.get(t);if(h!==void 0)return c.manager.itemStart(t),setTimeout(function(){i&&i(h),c.manager.itemEnd(t)},0),h;const f=_c("img");function p(){v(),r_.add(t,this),i&&i(this),c.manager.itemEnd(t)}function g(m){v(),l&&l(m),c.manager.itemError(t),c.manager.itemEnd(t)}function v(){f.removeEventListener("load",p,!1),f.removeEventListener("error",g,!1)}return f.addEventListener("load",p,!1),f.addEventListener("error",g,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),c.manager.itemStart(t),f.src=t,f}}class VE extends hm{constructor(t){super(t)}load(t,i,s,l){const c=new Jn,h=new HE(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(t,function(f){c.image=f,c.needsUpdate=!0,i!==void 0&&i(c)},s,l),c}}class T3 extends x3{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,f=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,f-=v*this.view.offsetY,p=f-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,f,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class GE extends ca{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class kE{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=s_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=s_();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function s_(){return performance.now()}function o_(a,t,i,s){const l=qE(s);switch(i){case i3:return a*t;case r3:return a*t;case s3:return a*t*2;case o3:return a*t/l.components*l.byteLength;case rm:return a*t/l.components*l.byteLength;case l3:return a*t*2/l.components*l.byteLength;case sm:return a*t*2/l.components*l.byteLength;case a3:return a*t*3/l.components*l.byteLength;case ha:return a*t*4/l.components*l.byteLength;case om:return a*t*4/l.components*l.byteLength;case Tf:case bf:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Af:case Cf:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ep:case bp:return Math.max(a,16)*Math.max(t,8)/4;case Mp:case Tp:return Math.max(a,8)*Math.max(t,8)/2;case Ap:case Cp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case wp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Rp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Dp:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Lp:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Up:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Np:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Op:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Pp:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case zp:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Bp:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Ip:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Fp:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Hp:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Vp:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Gp:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case wf:case kp:case qp:return Math.ceil(a/4)*Math.ceil(t/4)*16;case c3:case Xp:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Wp:case Yp:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qE(a){switch(a){case lr:case t3:return{byteLength:1,components:1};case dc:case e3:case Mc:return{byteLength:2,components:1};case im:case am:return{byteLength:2,components:4};case Fs:case nm:case rr:return{byteLength:4,components:1};case n3:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:em}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=em);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function b3(){let a=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=a.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=a.requestAnimationFrame(l),t=!0)},stop:function(){a.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){a=c}}}function XE(a){const t=new WeakMap;function i(f,p){const g=f.array,v=f.usage,m=g.byteLength,_=a.createBuffer();a.bindBuffer(p,_),a.bufferData(p,g,v),f.onUploadCallback();let x;if(g instanceof Float32Array)x=a.FLOAT;else if(g instanceof Uint16Array)f.isFloat16BufferAttribute?x=a.HALF_FLOAT:x=a.UNSIGNED_SHORT;else if(g instanceof Int16Array)x=a.SHORT;else if(g instanceof Uint32Array)x=a.UNSIGNED_INT;else if(g instanceof Int32Array)x=a.INT;else if(g instanceof Int8Array)x=a.BYTE;else if(g instanceof Uint8Array)x=a.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)x=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:x,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:m}}function s(f,p,g){const v=p.array,m=p.updateRanges;if(a.bindBuffer(g,f),m.length===0)a.bufferSubData(g,0,v);else{m.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<m.length;x++){const E=m[_],T=m[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,m[_]=T)}m.length=_+1;for(let x=0,E=m.length;x<E;x++){const T=m[x];a.bufferSubData(g,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=t.get(f);p&&(a.deleteBuffer(p.buffer),t.delete(f))}function h(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const v=t.get(f);(!v||v.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=t.get(f);if(g===void 0)t.set(f,i(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,f,p),g.version=f.version}}return{get:l,remove:c,update:h}}var WE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YE=`#ifdef USE_ALPHAHASH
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
#endif`,ZE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JE=`#ifdef USE_AOMAP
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
#endif`,$E=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
#endif`,eT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rT=`#ifdef USE_IRIDESCENCE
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
#endif`,sT=`#ifdef USE_BUMPMAP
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
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mT=`#define PI 3.141592653589793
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
} // validated`,gT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vT=`vec3 transformedNormal = objectNormal;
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
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ET=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TT=`#ifdef USE_ENVMAP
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
#endif`,bT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,AT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wT=`#ifdef USE_ENVMAP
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
#endif`,RT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NT=`#ifdef USE_GRADIENTMAP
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
}`,OT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BT=`uniform bool receiveShadow;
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
#endif`,IT=`#ifdef USE_ENVMAP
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
#endif`,FT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kT=`PhysicalMaterial material;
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
#endif`,qT=`struct PhysicalMaterial {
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
}`,XT=`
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
#endif`,WT=`#if defined( RE_IndirectDiffuse )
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e5=`#if defined( USE_POINTS_UV )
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
#endif`,n5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o5=`#ifdef USE_MORPHTARGETS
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
#endif`,l5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p5=`#ifdef USE_NORMALMAP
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
#endif`,m5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D5=`float getShadowMask() {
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
}`,L5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U5=`#ifdef USE_SKINNING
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
#endif`,N5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O5=`#ifdef USE_SKINNING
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
#endif`,P5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F5=`#ifdef USE_TRANSMISSION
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
#endif`,H5=`#ifdef USE_TRANSMISSION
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
#endif`,V5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W5=`uniform sampler2D t2D;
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
}`,Y5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K5=`#include <common>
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
}`,J5=`#if DEPTH_PACKING == 3200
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
}`,$5=`#define DISTANCE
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
}`,tb=`#define DISTANCE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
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
}`,ab=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,fb=`#define NORMAL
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
}`,hb=`#define NORMAL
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
}`,db=`#define PHONG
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
}`,pb=`#define PHONG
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
}`,mb=`#define STANDARD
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
}`,gb=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,_b=`#define TOON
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
}`,xb=`uniform float size;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Sb=`#include <common>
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
}`,Mb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:WE,alphahash_pars_fragment:YE,alphamap_fragment:ZE,alphamap_pars_fragment:jE,alphatest_fragment:QE,alphatest_pars_fragment:KE,aomap_fragment:JE,aomap_pars_fragment:$E,batching_pars_vertex:tT,batching_vertex:eT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:aT,iridescence_fragment:rT,bumpmap_pars_fragment:sT,clipping_planes_fragment:oT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:fT,color_pars_fragment:hT,color_pars_vertex:dT,color_vertex:pT,common:mT,cube_uv_reflection_fragment:gT,defaultnormal_vertex:vT,displacementmap_pars_vertex:_T,displacementmap_vertex:xT,emissivemap_fragment:yT,emissivemap_pars_fragment:ST,colorspace_fragment:MT,colorspace_pars_fragment:ET,envmap_fragment:TT,envmap_common_pars_fragment:bT,envmap_pars_fragment:AT,envmap_pars_vertex:CT,envmap_physical_pars_fragment:IT,envmap_vertex:wT,fog_vertex:RT,fog_pars_vertex:DT,fog_fragment:LT,fog_pars_fragment:UT,gradientmap_pars_fragment:NT,lightmap_pars_fragment:OT,lights_lambert_fragment:PT,lights_lambert_pars_fragment:zT,lights_pars_begin:BT,lights_toon_fragment:FT,lights_toon_pars_fragment:HT,lights_phong_fragment:VT,lights_phong_pars_fragment:GT,lights_physical_fragment:kT,lights_physical_pars_fragment:qT,lights_fragment_begin:XT,lights_fragment_maps:WT,lights_fragment_end:YT,logdepthbuf_fragment:ZT,logdepthbuf_pars_fragment:jT,logdepthbuf_pars_vertex:QT,logdepthbuf_vertex:KT,map_fragment:JT,map_pars_fragment:$T,map_particle_fragment:t5,map_particle_pars_fragment:e5,metalnessmap_fragment:n5,metalnessmap_pars_fragment:i5,morphinstance_vertex:a5,morphcolor_vertex:r5,morphnormal_vertex:s5,morphtarget_pars_vertex:o5,morphtarget_vertex:l5,normal_fragment_begin:c5,normal_fragment_maps:u5,normal_pars_fragment:f5,normal_pars_vertex:h5,normal_vertex:d5,normalmap_pars_fragment:p5,clearcoat_normal_fragment_begin:m5,clearcoat_normal_fragment_maps:g5,clearcoat_pars_fragment:v5,iridescence_pars_fragment:_5,opaque_fragment:x5,packing:y5,premultiplied_alpha_fragment:S5,project_vertex:M5,dithering_fragment:E5,dithering_pars_fragment:T5,roughnessmap_fragment:b5,roughnessmap_pars_fragment:A5,shadowmap_pars_fragment:C5,shadowmap_pars_vertex:w5,shadowmap_vertex:R5,shadowmask_pars_fragment:D5,skinbase_vertex:L5,skinning_pars_vertex:U5,skinning_vertex:N5,skinnormal_vertex:O5,specularmap_fragment:P5,specularmap_pars_fragment:z5,tonemapping_fragment:B5,tonemapping_pars_fragment:I5,transmission_fragment:F5,transmission_pars_fragment:H5,uv_pars_fragment:V5,uv_pars_vertex:G5,uv_vertex:k5,worldpos_vertex:q5,background_vert:X5,background_frag:W5,backgroundCube_vert:Y5,backgroundCube_frag:Z5,cube_vert:j5,cube_frag:Q5,depth_vert:K5,depth_frag:J5,distanceRGBA_vert:$5,distanceRGBA_frag:tb,equirect_vert:eb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:ab,meshbasic_vert:rb,meshbasic_frag:sb,meshlambert_vert:ob,meshlambert_frag:lb,meshmatcap_vert:cb,meshmatcap_frag:ub,meshnormal_vert:fb,meshnormal_frag:hb,meshphong_vert:db,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:vb,meshtoon_frag:_b,points_vert:xb,points_frag:yb,shadow_vert:Sb,shadow_frag:Mb,sprite_vert:Eb,sprite_frag:Tb},It={common:{diffuse:{value:new en(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new en(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new en(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new en(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},wa={basic:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new en(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new en(0)},specular:{value:new en(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:_i([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new en(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:_i([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new en(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:_i([It.points,It.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:_i([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:_i([It.common,It.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:_i([It.sprite,It.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:_i([It.common,It.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:_i([It.lights,It.fog,{color:{value:new en(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};wa.physical={uniforms:_i([wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new en(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new en(0)},specularColor:{value:new en(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const vf={r:0,b:0,g:0},Rs=new cr,bb=new Cn;function Ab(a,t,i,s,l,c,h){const f=new en(0);let p=c===!0?0:1,g,v,m=null,_=0,x=null;function E(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?i:t).get(b)),b}function T(C){let b=!1;const z=E(C);z===null?S(f,p):z&&z.isColor&&(S(z,1),b=!0);const I=a.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(a.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function M(C,b){const z=E(b);z&&(z.isCubeTexture||z.mapping===kf)?(v===void 0&&(v=new Da(new bc(1,1,1),new ur({name:"BackgroundCubeMaterial",uniforms:al(wa.backgroundCube.uniforms),vertexShader:wa.backgroundCube.vertexShader,fragmentShader:wa.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,w,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Rs.copy(b.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(bb.makeRotationFromEuler(Rs)),v.material.toneMapped=ke.getTransfer(z.colorSpace)!==$e,(m!==z||_!==z.version||x!==a.toneMapping)&&(v.material.needsUpdate=!0,m=z,_=z.version,x=a.toneMapping),v.layers.enableAll(),C.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(g===void 0&&(g=new Da(new Ac(2,2),new ur({name:"BackgroundMaterial",uniforms:al(wa.background.uniforms),vertexShader:wa.background.vertexShader,fragmentShader:wa.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=z,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.toneMapped=ke.getTransfer(z.colorSpace)!==$e,z.matrixAutoUpdate===!0&&z.updateMatrix(),g.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||_!==z.version||x!==a.toneMapping)&&(g.material.needsUpdate=!0,m=z,_=z.version,x=a.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null))}function S(C,b){C.getRGB(vf,_3(a)),s.buffers.color.setClear(vf.r,vf.g,vf.b,b,h)}function R(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return f},setClearColor:function(C,b=1){f.set(C),p=b,S(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(C){p=C,S(f,p)},render:T,addToRenderList:M,dispose:R}}function Cb(a,t){const i=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function f(D,q,ct,W,K){let X=!1;const B=m(W,ct,q);c!==B&&(c=B,g(c.object)),X=x(D,W,ct,K),X&&E(D,W,ct,K),K!==null&&t.update(K,a.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,b(D,q,ct,W),K!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function p(){return a.createVertexArray()}function g(D){return a.bindVertexArray(D)}function v(D){return a.deleteVertexArray(D)}function m(D,q,ct){const W=ct.wireframe===!0;let K=s[D.id];K===void 0&&(K={},s[D.id]=K);let X=K[q.id];X===void 0&&(X={},K[q.id]=X);let B=X[W];return B===void 0&&(B=_(p()),X[W]=B),B}function _(D){const q=[],ct=[],W=[];for(let K=0;K<i;K++)q[K]=0,ct[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ct,attributeDivisors:W,object:D,attributes:{},index:null}}function x(D,q,ct,W){const K=c.attributes,X=q.attributes;let B=0;const F=ct.getAttributes();for(const P in F)if(F[P].location>=0){const at=K[P];let ht=X[P];if(ht===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor)),at===void 0||at.attribute!==ht||ht&&at.data!==ht.data)return!0;B++}return c.attributesNum!==B||c.index!==W}function E(D,q,ct,W){const K={},X=q.attributes;let B=0;const F=ct.getAttributes();for(const P in F)if(F[P].location>=0){let at=X[P];at===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));const ht={};ht.attribute=at,at&&at.data&&(ht.data=at.data),K[P]=ht,B++}c.attributes=K,c.attributesNum=B,c.index=W}function T(){const D=c.newAttributes;for(let q=0,ct=D.length;q<ct;q++)D[q]=0}function M(D){S(D,0)}function S(D,q){const ct=c.newAttributes,W=c.enabledAttributes,K=c.attributeDivisors;ct[D]=1,W[D]===0&&(a.enableVertexAttribArray(D),W[D]=1),K[D]!==q&&(a.vertexAttribDivisor(D,q),K[D]=q)}function R(){const D=c.newAttributes,q=c.enabledAttributes;for(let ct=0,W=q.length;ct<W;ct++)q[ct]!==D[ct]&&(a.disableVertexAttribArray(ct),q[ct]=0)}function C(D,q,ct,W,K,X,B){B===!0?a.vertexAttribIPointer(D,q,ct,K,X):a.vertexAttribPointer(D,q,ct,W,K,X)}function b(D,q,ct,W){T();const K=W.attributes,X=ct.getAttributes(),B=q.defaultAttributeValues;for(const F in X){const P=X[F];if(P.location>=0){let k=K[F];if(k===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){const at=k.normalized,ht=k.itemSize,Et=t.get(k);if(Et===void 0)continue;const Zt=Et.buffer,U=Et.type,j=Et.bytesPerElement,yt=U===a.INT||U===a.UNSIGNED_INT||k.gpuType===nm;if(k.isInterleavedBufferAttribute){const mt=k.data,Rt=mt.stride,Yt=k.offset;if(mt.isInstancedInterleavedBuffer){for(let zt=0;zt<P.locationSize;zt++)S(P.location+zt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let zt=0;zt<P.locationSize;zt++)M(P.location+zt);a.bindBuffer(a.ARRAY_BUFFER,Zt);for(let zt=0;zt<P.locationSize;zt++)C(P.location+zt,ht/P.locationSize,U,at,Rt*j,(Yt+ht/P.locationSize*zt)*j,yt)}else{if(k.isInstancedBufferAttribute){for(let mt=0;mt<P.locationSize;mt++)S(P.location+mt,k.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let mt=0;mt<P.locationSize;mt++)M(P.location+mt);a.bindBuffer(a.ARRAY_BUFFER,Zt);for(let mt=0;mt<P.locationSize;mt++)C(P.location+mt,ht/P.locationSize,U,at,ht*j,ht/P.locationSize*mt*j,yt)}}else if(B!==void 0){const at=B[F];if(at!==void 0)switch(at.length){case 2:a.vertexAttrib2fv(P.location,at);break;case 3:a.vertexAttrib3fv(P.location,at);break;case 4:a.vertexAttrib4fv(P.location,at);break;default:a.vertexAttrib1fv(P.location,at)}}}}R()}function z(){V();for(const D in s){const q=s[D];for(const ct in q){const W=q[ct];for(const K in W)v(W[K].object),delete W[K];delete q[ct]}delete s[D]}}function I(D){if(s[D.id]===void 0)return;const q=s[D.id];for(const ct in q){const W=q[ct];for(const K in W)v(W[K].object),delete W[K];delete q[ct]}delete s[D.id]}function w(D){for(const q in s){const ct=s[q];if(ct[D.id]===void 0)continue;const W=ct[D.id];for(const K in W)v(W[K].object),delete W[K];delete ct[D.id]}}function V(){N(),h=!0,c!==l&&(c=l,g(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:V,resetDefaultState:N,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:w,initAttributes:T,enableAttribute:M,disableUnusedAttributes:R}}function wb(a,t,i){let s;function l(g){s=g}function c(g,v){a.drawArrays(s,g,v),i.update(v,s,1)}function h(g,v,m){m!==0&&(a.drawArraysInstanced(s,g,v,m),i.update(v,s,m))}function f(g,v,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let x=0;for(let E=0;E<m;E++)x+=v[E];i.update(x,s,1)}function p(g,v,m,_){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<g.length;E++)h(g[E],v[E],_[E]);else{x.multiDrawArraysInstancedWEBGL(s,g,0,v,0,_,0,m);let E=0;for(let T=0;T<m;T++)E+=v[T]*_[T];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function Rb(a,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");l=a.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(w){return!(w!==ha&&s.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(w){const V=w===Mc&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==lr&&s.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==rr&&!V)}function p(w){if(w==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_TEXTURE_SIZE),M=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),S=a.getParameter(a.MAX_VERTEX_ATTRIBS),R=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),C=a.getParameter(a.MAX_VARYING_VECTORS),b=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,I=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:f,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:b,vertexTextures:z,maxSamples:I}}function Db(a){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Ls,f=new ye,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const x=m.length!==0||_||s!==0||l;return l=_,s=m.length,x},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,_){i=v(m,_,0)},this.setState=function(m,_,x){const E=m.clippingPlanes,T=m.clipIntersection,M=m.clipShadows,S=a.get(m);if(!l||E===null||E.length===0||c&&!M)c?v(null):g();else{const R=c?0:s,C=R*4;let b=S.clippingState||null;p.value=b,b=v(E,_,C,x);for(let z=0;z!==C;++z)b[z]=i[z];S.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(m,_,x,E){const T=m!==null?m.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const S=x+T*4,R=_.matrixWorldInverse;f.getNormalMatrix(R),(M===null||M.length<S)&&(M=new Float32Array(S));for(let C=0,b=x;C!==T;++C,b+=4)h.copy(m[C]).applyMatrix4(R,f),h.normal.toArray(M,b),M[b+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function Lb(a){let t=new WeakMap;function i(h,f){return f===_p?h.mapping=el:f===xp&&(h.mapping=nl),h}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===_p||f===xp)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new wE(p.height);return g.fromEquirectangularTexture(a,h),t.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const f=h.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const Zo=4,l_=[.125,.215,.35,.446,.526,.582],Os=20,J0=new T3,c_=new en;let $0=null,tp=0,ep=0,np=!1;const Us=(1+Math.sqrt(5))/2,ko=1/Us,u_=[new ut(-Us,ko,0),new ut(Us,ko,0),new ut(-ko,0,Us),new ut(ko,0,Us),new ut(0,Us,-ko),new ut(0,Us,ko),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],Ub=new ut;class f_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:f=Ub}=c;$0=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,f),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($0,tp,ep),this._renderer.xr.enabled=np,t.scissorTest=!1,_f(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===el||t.mapping===nl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$0=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:We,minFilter:We,generateMipmaps:!1,type:Mc,format:ha,colorSpace:il,depthBuffer:!1},l=h_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nb(c)),this._blurMaterial=Ob(c,t,i)}return l}_compileMaterial(t){const i=new Da(this._lodPlanes[0],t);this._renderer.compile(i,J0)}_sceneToCubeUV(t,i,s,l,c){const p=new ca(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,x=m.toneMapping;m.getClearColor(c_),m.toneMapping=Qr,m.autoClear=!1;const E=new m3({name:"PMREM.Background",side:Ci,depthWrite:!1,depthTest:!1}),T=new Da(new bc,E);let M=!1;const S=t.background;S?S.isColor&&(E.color.copy(S),t.background=null,M=!0):(E.color.copy(c_),M=!0);for(let R=0;R<6;R++){const C=R%3;C===0?(p.up.set(0,g[R],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[R],c.y,c.z)):C===1?(p.up.set(0,0,g[R]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[R],c.z)):(p.up.set(0,g[R],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[R]));const b=this._cubeSize;_f(l,C*b,R>2?b:0,b,b),m.setRenderTarget(l),M&&m.render(T,p),m.render(t,p)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=x,m.autoClear=_,t.background=S}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===el||t.mapping===nl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=p_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d_());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Da(this._lodPlanes[0],c),f=c.uniforms;f.envMap.value=t;const p=this._cubeSize;_f(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,J0)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),f=u_[(l-c-1)%u_.length];this._blur(t,c-1,c,h,f)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,f){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Da(this._lodPlanes[l],g),_=g.uniforms,x=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*Os-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):Os;M>Os&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Os}`);const S=[];let R=0;for(let w=0;w<Os;++w){const V=w/T,N=Math.exp(-V*V/2);S.push(N),w===0?R+=N:w<M&&(R+=2*N)}for(let w=0;w<S.length;w++)S[w]=S[w]/R;_.envMap.value=t.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=h==="latitudinal",f&&(_.poleAxis.value=f);const{_lodMax:C}=this;_.dTheta.value=E,_.mipInt.value=C-s;const b=this._sizeLods[l],z=3*b*(l>C-Zo?l-C+Zo:0),I=4*(this._cubeSize-b);_f(i,z,I,3*b,2*b),p.setRenderTarget(i),p.render(m,J0)}}function Nb(a){const t=[],i=[],s=[];let l=a;const c=a-Zo+1+l_.length;for(let h=0;h<c;h++){const f=Math.pow(2,l);i.push(f);let p=1/f;h>a-Zo?p=l_[h-a+Zo-1]:h===0&&(p=0),s.push(p);const g=1/(f-2),v=-g,m=1+g,_=[v,v,m,v,m,m,v,v,m,m,v,m],x=6,E=6,T=3,M=2,S=1,R=new Float32Array(T*E*x),C=new Float32Array(M*E*x),b=new Float32Array(S*E*x);for(let I=0;I<x;I++){const w=I%3*2/3-1,V=I>2?0:-1,N=[w,V,0,w+2/3,V,0,w+2/3,V+1,0,w,V,0,w+2/3,V+1,0,w,V+1,0];R.set(N,T*E*I),C.set(_,M*E*I);const D=[I,I,I,I,I,I];b.set(D,S*E*I)}const z=new Vs;z.setAttribute("position",new Ua(R,T)),z.setAttribute("uv",new Ua(C,M)),z.setAttribute("faceIndex",new Ua(b,S)),t.push(z),l>Zo&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function h_(a,t,i){const s=new Hs(a,t,i);return s.texture.mapping=kf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function _f(a,t,i,s,l){a.viewport.set(t,i,s,l),a.scissor.set(t,i,s,l)}function Ob(a,t,i){const s=new Float32Array(Os),l=new ut(0,1,0);return new ur({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dm(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function d_(){return new ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function p_(){return new ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function dm(){return`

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
	`}function Pb(a){let t=new WeakMap,i=null;function s(f){if(f&&f.isTexture){const p=f.mapping,g=p===_p||p===xp,v=p===el||p===nl;if(g||v){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new f_(a)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new f_(a)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",c),m.texture):null}}}return f}function l(f){let p=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function zb(a){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=a.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Rf("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function Bb(a,t,i,s){const l={},c=new WeakMap;function h(m){const _=m.target;_.index!==null&&t.remove(_.index);for(const E in _.attributes)t.remove(_.attributes[E]);_.removeEventListener("dispose",h),delete l[_.id];const x=c.get(_);x&&(t.remove(x),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function f(m,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function p(m){const _=m.attributes;for(const x in _)t.update(_[x],a.ARRAY_BUFFER)}function g(m){const _=[],x=m.index,E=m.attributes.position;let T=0;if(x!==null){const R=x.array;T=x.version;for(let C=0,b=R.length;C<b;C+=3){const z=R[C+0],I=R[C+1],w=R[C+2];_.push(z,I,I,w,w,z)}}else if(E!==void 0){const R=E.array;T=E.version;for(let C=0,b=R.length/3-1;C<b;C+=3){const z=C+0,I=C+1,w=C+2;_.push(z,I,I,w,w,z)}}else return;const M=new(f3(_)?v3:g3)(_,1);M.version=T;const S=c.get(m);S&&t.remove(S),c.set(m,M)}function v(m){const _=c.get(m);if(_){const x=m.index;x!==null&&_.version<x.version&&g(m)}else g(m);return c.get(m)}return{get:f,update:p,getWireframeAttribute:v}}function Ib(a,t,i){let s;function l(_){s=_}let c,h;function f(_){c=_.type,h=_.bytesPerElement}function p(_,x){a.drawElements(s,x,c,_*h),i.update(x,s,1)}function g(_,x,E){E!==0&&(a.drawElementsInstanced(s,x,c,_*h,E),i.update(x,s,E))}function v(_,x,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,c,_,0,E);let M=0;for(let S=0;S<E;S++)M+=x[S];i.update(M,s,1)}function m(_,x,E,T){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)g(_[S]/h,x[S],T[S]);else{M.multiDrawElementsInstancedWEBGL(s,x,0,c,_,0,T,0,E);let S=0;for(let R=0;R<E;R++)S+=x[R]*T[R];i.update(S,s,1)}}this.setMode=l,this.setIndex=f,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function Fb(a){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,f){switch(i.calls++,h){case a.TRIANGLES:i.triangles+=f*(c/3);break;case a.LINES:i.lines+=f*(c/2);break;case a.LINE_STRIP:i.lines+=f*(c-1);break;case a.LINE_LOOP:i.lines+=f*c;break;case a.POINTS:i.points+=f*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Hb(a,t,i){const s=new WeakMap,l=new xn;function c(h,f,p){const g=h.morphTargetInfluences,v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=v!==void 0?v.length:0;let _=s.get(f);if(_===void 0||_.count!==m){let D=function(){V.dispose(),s.delete(f),f.removeEventListener("dispose",D)};var x=D;_!==void 0&&_.texture.dispose();const E=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],R=f.morphAttributes.normal||[],C=f.morphAttributes.color||[];let b=0;E===!0&&(b=1),T===!0&&(b=2),M===!0&&(b=3);let z=f.attributes.position.count*b,I=1;z>t.maxTextureSize&&(I=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);const w=new Float32Array(z*I*4*m),V=new h3(w,z,I,m);V.type=rr,V.needsUpdate=!0;const N=b*4;for(let q=0;q<m;q++){const ct=S[q],W=R[q],K=C[q],X=z*I*4*q;for(let B=0;B<ct.count;B++){const F=B*N;E===!0&&(l.fromBufferAttribute(ct,B),w[X+F+0]=l.x,w[X+F+1]=l.y,w[X+F+2]=l.z,w[X+F+3]=0),T===!0&&(l.fromBufferAttribute(W,B),w[X+F+4]=l.x,w[X+F+5]=l.y,w[X+F+6]=l.z,w[X+F+7]=0),M===!0&&(l.fromBufferAttribute(K,B),w[X+F+8]=l.x,w[X+F+9]=l.y,w[X+F+10]=l.z,w[X+F+11]=K.itemSize===4?l.w:1)}}_={count:m,texture:V,size:new Ee(z,I)},s.set(f,_),f.addEventListener("dispose",D)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const T=f.morphTargetsRelative?1:1-E;p.getUniforms().setValue(a,"morphTargetBaseInfluence",T),p.getUniforms().setValue(a,"morphTargetInfluences",g)}p.getUniforms().setValue(a,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(a,"morphTargetsTextureSize",_.size)}return{update:c}}function Vb(a,t,i,s){let l=new WeakMap;function c(p){const g=s.render.frame,v=p.geometry,m=t.get(p,v);if(l.get(m)!==g&&(t.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==g&&(i.update(p.instanceMatrix,a.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,a.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const _=p.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return m}function h(){l=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:h}}const A3=new Jn,m_=new E3(1,1),C3=new h3,w3=new uE,R3=new y3,g_=[],v_=[],__=new Float32Array(16),x_=new Float32Array(9),y_=new Float32Array(4);function ll(a,t,i){const s=a[0];if(s<=0||s>0)return a;const l=t*i;let c=g_[l];if(c===void 0&&(c=new Float32Array(l),g_[l]=c),t!==0){s.toArray(c,0);for(let h=1,f=0;h!==t;++h)f+=i,a[h].toArray(c,f)}return c}function Gn(a,t){if(a.length!==t.length)return!1;for(let i=0,s=a.length;i<s;i++)if(a[i]!==t[i])return!1;return!0}function kn(a,t){for(let i=0,s=t.length;i<s;i++)a[i]=t[i]}function Xf(a,t){let i=v_[t];i===void 0&&(i=new Int32Array(t),v_[t]=i);for(let s=0;s!==t;++s)i[s]=a.allocateTextureUnit();return i}function Gb(a,t){const i=this.cache;i[0]!==t&&(a.uniform1f(this.addr,t),i[0]=t)}function kb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gn(i,t))return;a.uniform2fv(this.addr,t),kn(i,t)}}function qb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Gn(i,t))return;a.uniform3fv(this.addr,t),kn(i,t)}}function Xb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gn(i,t))return;a.uniform4fv(this.addr,t),kn(i,t)}}function Wb(a,t){const i=this.cache,s=t.elements;if(s===void 0){if(Gn(i,t))return;a.uniformMatrix2fv(this.addr,!1,t),kn(i,t)}else{if(Gn(i,s))return;y_.set(s),a.uniformMatrix2fv(this.addr,!1,y_),kn(i,s)}}function Yb(a,t){const i=this.cache,s=t.elements;if(s===void 0){if(Gn(i,t))return;a.uniformMatrix3fv(this.addr,!1,t),kn(i,t)}else{if(Gn(i,s))return;x_.set(s),a.uniformMatrix3fv(this.addr,!1,x_),kn(i,s)}}function Zb(a,t){const i=this.cache,s=t.elements;if(s===void 0){if(Gn(i,t))return;a.uniformMatrix4fv(this.addr,!1,t),kn(i,t)}else{if(Gn(i,s))return;__.set(s),a.uniformMatrix4fv(this.addr,!1,__),kn(i,s)}}function jb(a,t){const i=this.cache;i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t)}function Qb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gn(i,t))return;a.uniform2iv(this.addr,t),kn(i,t)}}function Kb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Gn(i,t))return;a.uniform3iv(this.addr,t),kn(i,t)}}function Jb(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gn(i,t))return;a.uniform4iv(this.addr,t),kn(i,t)}}function $b(a,t){const i=this.cache;i[0]!==t&&(a.uniform1ui(this.addr,t),i[0]=t)}function t4(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gn(i,t))return;a.uniform2uiv(this.addr,t),kn(i,t)}}function e4(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Gn(i,t))return;a.uniform3uiv(this.addr,t),kn(i,t)}}function n4(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gn(i,t))return;a.uniform4uiv(this.addr,t),kn(i,t)}}function i4(a,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(m_.compareFunction=u3,c=m_):c=A3,i.setTexture2D(t||c,l)}function a4(a,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||w3,l)}function r4(a,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||R3,l)}function s4(a,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||C3,l)}function o4(a){switch(a){case 5126:return Gb;case 35664:return kb;case 35665:return qb;case 35666:return Xb;case 35674:return Wb;case 35675:return Yb;case 35676:return Zb;case 5124:case 35670:return jb;case 35667:case 35671:return Qb;case 35668:case 35672:return Kb;case 35669:case 35673:return Jb;case 5125:return $b;case 36294:return t4;case 36295:return e4;case 36296:return n4;case 35678:case 36198:case 36298:case 36306:case 35682:return i4;case 35679:case 36299:case 36307:return a4;case 35680:case 36300:case 36308:case 36293:return r4;case 36289:case 36303:case 36311:case 36292:return s4}}function l4(a,t){a.uniform1fv(this.addr,t)}function c4(a,t){const i=ll(t,this.size,2);a.uniform2fv(this.addr,i)}function u4(a,t){const i=ll(t,this.size,3);a.uniform3fv(this.addr,i)}function f4(a,t){const i=ll(t,this.size,4);a.uniform4fv(this.addr,i)}function h4(a,t){const i=ll(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,i)}function d4(a,t){const i=ll(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,i)}function p4(a,t){const i=ll(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,i)}function m4(a,t){a.uniform1iv(this.addr,t)}function g4(a,t){a.uniform2iv(this.addr,t)}function v4(a,t){a.uniform3iv(this.addr,t)}function _4(a,t){a.uniform4iv(this.addr,t)}function x4(a,t){a.uniform1uiv(this.addr,t)}function y4(a,t){a.uniform2uiv(this.addr,t)}function S4(a,t){a.uniform3uiv(this.addr,t)}function M4(a,t){a.uniform4uiv(this.addr,t)}function E4(a,t,i){const s=this.cache,l=t.length,c=Xf(i,l);Gn(s,c)||(a.uniform1iv(this.addr,c),kn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||A3,c[h])}function T4(a,t,i){const s=this.cache,l=t.length,c=Xf(i,l);Gn(s,c)||(a.uniform1iv(this.addr,c),kn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||w3,c[h])}function b4(a,t,i){const s=this.cache,l=t.length,c=Xf(i,l);Gn(s,c)||(a.uniform1iv(this.addr,c),kn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||R3,c[h])}function A4(a,t,i){const s=this.cache,l=t.length,c=Xf(i,l);Gn(s,c)||(a.uniform1iv(this.addr,c),kn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||C3,c[h])}function C4(a){switch(a){case 5126:return l4;case 35664:return c4;case 35665:return u4;case 35666:return f4;case 35674:return h4;case 35675:return d4;case 35676:return p4;case 5124:case 35670:return m4;case 35667:case 35671:return g4;case 35668:case 35672:return v4;case 35669:case 35673:return _4;case 5125:return x4;case 36294:return y4;case 36295:return S4;case 36296:return M4;case 35678:case 36198:case 36298:case 36306:case 35682:return E4;case 35679:case 36299:case 36307:return T4;case 35680:case 36300:case 36308:case 36293:return b4;case 36289:case 36303:case 36311:case 36292:return A4}}class w4{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=o4(i.type)}}class R4{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=C4(i.type)}}class D4{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const f=l[c];f.setValue(t,i[f.id],s)}}}const ip=/(\w+)(\])?(\[|\.)?/g;function S_(a,t){a.seq.push(t),a.map[t.id]=t}function L4(a,t,i){const s=a.name,l=s.length;for(ip.lastIndex=0;;){const c=ip.exec(s),h=ip.lastIndex;let f=c[1];const p=c[2]==="]",g=c[3];if(p&&(f=f|0),g===void 0||g==="["&&h+2===l){S_(i,g===void 0?new w4(f,a,t):new R4(f,a,t));break}else{let m=i.map[f];m===void 0&&(m=new D4(f),S_(i,m)),i=m}}}class Df{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);L4(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const f=i[c],p=s[f.id];p.needsUpdate!==!1&&f.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function M_(a,t,i){const s=a.createShader(t);return a.shaderSource(s,i),a.compileShader(s),s}const U4=37297;let N4=0;function O4(a,t){const i=a.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const f=h+1;s.push(`${f===t?">":" "} ${f}: ${i[h]}`)}return s.join(`
`)}const E_=new ye;function P4(a){ke._getMatrix(E_,ke.workingColorSpace,a);const t=`mat3( ${E_.elements.map(i=>i.toFixed(4))} )`;switch(ke.getTransfer(a)){case Nf:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function T_(a,t,i){const s=a.getShaderParameter(t,a.COMPILE_STATUS),l=a.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+O4(a.getShaderSource(t),h)}else return l}function z4(a,t){const i=P4(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function B4(a,t){let i;switch(t){case yM:i="Linear";break;case SM:i="Reinhard";break;case MM:i="Cineon";break;case EM:i="ACESFilmic";break;case bM:i="AgX";break;case AM:i="Neutral";break;case TM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+a+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xf=new ut;function I4(){ke.getLuminanceCoefficients(xf);const a=xf.x.toFixed(4),t=xf.y.toFixed(4),i=xf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F4(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function H4(a){const t=[];for(const i in a){const s=a[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function V4(a,t){const i={},s=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(t,l),h=c.name;let f=1;c.type===a.FLOAT_MAT2&&(f=2),c.type===a.FLOAT_MAT3&&(f=3),c.type===a.FLOAT_MAT4&&(f=4),i[h]={type:c.type,location:a.getAttribLocation(t,h),locationSize:f}}return i}function cc(a){return a!==""}function b_(a,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function A_(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zp(a){return a.replace(G4,q4)}const k4=new Map;function q4(a,t){let i=Se[t];if(i===void 0){const s=k4.get(t);if(s!==void 0)i=Se[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Zp(i)}const X4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(a){return a.replace(X4,W4)}function W4(a,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function w_(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y4(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===K_?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===$S?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===ir&&(t="SHADOWMAP_TYPE_VSM"),t}function Z4(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case el:case nl:t="ENVMAP_TYPE_CUBE";break;case kf:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j4(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case nl:t="ENVMAP_MODE_REFRACTION";break}return t}function Q4(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case J_:t="ENVMAP_BLENDING_MULTIPLY";break;case _M:t="ENVMAP_BLENDING_MIX";break;case xM:t="ENVMAP_BLENDING_ADD";break}return t}function K4(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function J4(a,t,i,s){const l=a.getContext(),c=i.defines;let h=i.vertexShader,f=i.fragmentShader;const p=Y4(i),g=Z4(i),v=j4(i),m=Q4(i),_=K4(i),x=F4(i),E=H4(c),T=l.createProgram();let M,S,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cc).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cc).join(`
`),S.length>0&&(S+=`
`)):(M=[w_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),S=[w_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Qr?"#define TONE_MAPPING":"",i.toneMapping!==Qr?Se.tonemapping_pars_fragment:"",i.toneMapping!==Qr?B4("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,z4("linearToOutputTexel",i.outputColorSpace),I4(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(cc).join(`
`)),h=Zp(h),h=b_(h,i),h=A_(h,i),f=Zp(f),f=b_(f,i),f=A_(f,i),h=C_(h),f=C_(f),i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===F2?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===F2?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const C=R+M+h,b=R+S+f,z=M_(l,l.VERTEX_SHADER,C),I=M_(l,l.FRAGMENT_SHADER,b);l.attachShader(T,z),l.attachShader(T,I),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function w(q){if(a.debug.checkShaderErrors){const ct=l.getProgramInfoLog(T).trim(),W=l.getShaderInfoLog(z).trim(),K=l.getShaderInfoLog(I).trim();let X=!0,B=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(X=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,T,z,I);else{const F=T_(l,z,"vertex"),P=T_(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+ct+`
`+F+`
`+P)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(W===""||K==="")&&(B=!1);B&&(q.diagnostics={runnable:X,programLog:ct,vertexShader:{log:W,prefix:M},fragmentShader:{log:K,prefix:S}})}l.deleteShader(z),l.deleteShader(I),V=new Df(l,T),N=V4(l,T)}let V;this.getUniforms=function(){return V===void 0&&w(this),V};let N;this.getAttributes=function(){return N===void 0&&w(this),N};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(T,U4)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=N4++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=z,this.fragmentShader=I,this}let $4=0;class tA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new eA(t),i.set(t,s)),s}}class eA{constructor(t){this.id=$4++,this.code=t,this.usedTimes=0}}function nA(a,t,i,s,l,c,h){const f=new d3,p=new tA,g=new Set,v=[],m=l.logarithmicDepthBuffer,_=l.vertexTextures;let x=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return g.add(N),N===0?"uv":`uv${N}`}function M(N,D,q,ct,W){const K=ct.fog,X=W.geometry,B=N.isMeshStandardMaterial?ct.environment:null,F=(N.isMeshStandardMaterial?i:t).get(N.envMap||B),P=F&&F.mapping===kf?F.image.height:null,k=E[N.type];N.precision!==null&&(x=l.getMaxPrecision(N.precision),x!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",x,"instead."));const at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=at!==void 0?at.length:0;let Et=0;X.morphAttributes.position!==void 0&&(Et=1),X.morphAttributes.normal!==void 0&&(Et=2),X.morphAttributes.color!==void 0&&(Et=3);let Zt,U,j,yt;if(k){const Pe=wa[k];Zt=Pe.vertexShader,U=Pe.fragmentShader}else Zt=N.vertexShader,U=N.fragmentShader,p.update(N),j=p.getVertexShaderID(N),yt=p.getFragmentShaderID(N);const mt=a.getRenderTarget(),Rt=a.state.buffers.depth.getReversed(),Yt=W.isInstancedMesh===!0,zt=W.isBatchedMesh===!0,Nt=!!N.map,qt=!!N.matcap,de=!!F,Z=!!N.aoMap,Bn=!!N.lightMap,pe=!!N.bumpMap,ie=!!N.normalMap,Ot=!!N.displacementMap,Le=!!N.emissiveMap,Kt=!!N.metalnessMap,H=!!N.roughnessMap,L=N.anisotropy>0,ot=N.clearcoat>0,Mt=N.dispersion>0,At=N.iridescence>0,St=N.sheen>0,Jt=N.transmission>0,Ft=L&&!!N.anisotropyMap,Vt=ot&&!!N.clearcoatMap,Ce=ot&&!!N.clearcoatNormalMap,wt=ot&&!!N.clearcoatRoughnessMap,jt=At&&!!N.iridescenceMap,se=At&&!!N.iridescenceThicknessMap,le=St&&!!N.sheenColorMap,Wt=St&&!!N.sheenRoughnessMap,be=!!N.specularMap,ve=!!N.specularColorMap,Ke=!!N.specularIntensityMap,Q=Jt&&!!N.transmissionMap,Gt=Jt&&!!N.thicknessMap,gt=!!N.gradientMap,Tt=!!N.alphaMap,Ht=N.alphaTest>0,kt=!!N.alphaHash,me=!!N.extensions;let hn=Qr;N.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(hn=a.toneMapping);const qn={shaderID:k,shaderType:N.type,shaderName:N.name,vertexShader:Zt,fragmentShader:U,defines:N.defines,customVertexShaderID:j,customFragmentShaderID:yt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:x,batching:zt,batchingColor:zt&&W._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&W.instanceColor!==null,instancingMorph:Yt&&W.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:mt===null?a.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:il,alphaToCoverage:!!N.alphaToCoverage,map:Nt,matcap:qt,envMap:de,envMapMode:de&&F.mapping,envMapCubeUVHeight:P,aoMap:Z,lightMap:Bn,bumpMap:pe,normalMap:ie,displacementMap:_&&Ot,emissiveMap:Le,normalMapObjectSpace:ie&&N.normalMapType===LM,normalMapTangentSpace:ie&&N.normalMapType===DM,metalnessMap:Kt,roughnessMap:H,anisotropy:L,anisotropyMap:Ft,clearcoat:ot,clearcoatMap:Vt,clearcoatNormalMap:Ce,clearcoatRoughnessMap:wt,dispersion:Mt,iridescence:At,iridescenceMap:jt,iridescenceThicknessMap:se,sheen:St,sheenColorMap:le,sheenRoughnessMap:Wt,specularMap:be,specularColorMap:ve,specularIntensityMap:Ke,transmission:Jt,transmissionMap:Q,thicknessMap:Gt,gradientMap:gt,opaque:N.transparent===!1&&N.blending===Jo&&N.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ht,alphaHash:kt,combine:N.combine,mapUv:Nt&&T(N.map.channel),aoMapUv:Z&&T(N.aoMap.channel),lightMapUv:Bn&&T(N.lightMap.channel),bumpMapUv:pe&&T(N.bumpMap.channel),normalMapUv:ie&&T(N.normalMap.channel),displacementMapUv:Ot&&T(N.displacementMap.channel),emissiveMapUv:Le&&T(N.emissiveMap.channel),metalnessMapUv:Kt&&T(N.metalnessMap.channel),roughnessMapUv:H&&T(N.roughnessMap.channel),anisotropyMapUv:Ft&&T(N.anisotropyMap.channel),clearcoatMapUv:Vt&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:se&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:le&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&T(N.sheenRoughnessMap.channel),specularMapUv:be&&T(N.specularMap.channel),specularColorMapUv:ve&&T(N.specularColorMap.channel),specularIntensityMapUv:Ke&&T(N.specularIntensityMap.channel),transmissionMapUv:Q&&T(N.transmissionMap.channel),thicknessMapUv:Gt&&T(N.thicknessMap.channel),alphaMapUv:Tt&&T(N.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ie||L),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(Nt||Tt),fog:!!K,useFog:N.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Rt,skinning:W.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:a.shadowMap.enabled&&q.length>0,shadowMapType:a.shadowMap.type,toneMapping:hn,decodeVideoTexture:Nt&&N.map.isVideoTexture===!0&&ke.getTransfer(N.map.colorSpace)===$e,decodeVideoTextureEmissive:Le&&N.emissiveMap.isVideoTexture===!0&&ke.getTransfer(N.emissiveMap.colorSpace)===$e,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===ar,flipSided:N.side===Ci,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:me&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&N.extensions.multiDraw===!0||zt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return qn.vertexUv1s=g.has(1),qn.vertexUv2s=g.has(2),qn.vertexUv3s=g.has(3),g.clear(),qn}function S(N){const D=[];if(N.shaderID?D.push(N.shaderID):(D.push(N.customVertexShaderID),D.push(N.customFragmentShaderID)),N.defines!==void 0)for(const q in N.defines)D.push(q),D.push(N.defines[q]);return N.isRawShaderMaterial===!1&&(R(D,N),C(D,N),D.push(a.outputColorSpace)),D.push(N.customProgramCacheKey),D.join()}function R(N,D){N.push(D.precision),N.push(D.outputColorSpace),N.push(D.envMapMode),N.push(D.envMapCubeUVHeight),N.push(D.mapUv),N.push(D.alphaMapUv),N.push(D.lightMapUv),N.push(D.aoMapUv),N.push(D.bumpMapUv),N.push(D.normalMapUv),N.push(D.displacementMapUv),N.push(D.emissiveMapUv),N.push(D.metalnessMapUv),N.push(D.roughnessMapUv),N.push(D.anisotropyMapUv),N.push(D.clearcoatMapUv),N.push(D.clearcoatNormalMapUv),N.push(D.clearcoatRoughnessMapUv),N.push(D.iridescenceMapUv),N.push(D.iridescenceThicknessMapUv),N.push(D.sheenColorMapUv),N.push(D.sheenRoughnessMapUv),N.push(D.specularMapUv),N.push(D.specularColorMapUv),N.push(D.specularIntensityMapUv),N.push(D.transmissionMapUv),N.push(D.thicknessMapUv),N.push(D.combine),N.push(D.fogExp2),N.push(D.sizeAttenuation),N.push(D.morphTargetsCount),N.push(D.morphAttributeCount),N.push(D.numDirLights),N.push(D.numPointLights),N.push(D.numSpotLights),N.push(D.numSpotLightMaps),N.push(D.numHemiLights),N.push(D.numRectAreaLights),N.push(D.numDirLightShadows),N.push(D.numPointLightShadows),N.push(D.numSpotLightShadows),N.push(D.numSpotLightShadowsWithMaps),N.push(D.numLightProbes),N.push(D.shadowMapType),N.push(D.toneMapping),N.push(D.numClippingPlanes),N.push(D.numClipIntersection),N.push(D.depthPacking)}function C(N,D){f.disableAll(),D.supportsVertexTextures&&f.enable(0),D.instancing&&f.enable(1),D.instancingColor&&f.enable(2),D.instancingMorph&&f.enable(3),D.matcap&&f.enable(4),D.envMap&&f.enable(5),D.normalMapObjectSpace&&f.enable(6),D.normalMapTangentSpace&&f.enable(7),D.clearcoat&&f.enable(8),D.iridescence&&f.enable(9),D.alphaTest&&f.enable(10),D.vertexColors&&f.enable(11),D.vertexAlphas&&f.enable(12),D.vertexUv1s&&f.enable(13),D.vertexUv2s&&f.enable(14),D.vertexUv3s&&f.enable(15),D.vertexTangents&&f.enable(16),D.anisotropy&&f.enable(17),D.alphaHash&&f.enable(18),D.batching&&f.enable(19),D.dispersion&&f.enable(20),D.batchingColor&&f.enable(21),N.push(f.mask),f.disableAll(),D.fog&&f.enable(0),D.useFog&&f.enable(1),D.flatShading&&f.enable(2),D.logarithmicDepthBuffer&&f.enable(3),D.reverseDepthBuffer&&f.enable(4),D.skinning&&f.enable(5),D.morphTargets&&f.enable(6),D.morphNormals&&f.enable(7),D.morphColors&&f.enable(8),D.premultipliedAlpha&&f.enable(9),D.shadowMapEnabled&&f.enable(10),D.doubleSided&&f.enable(11),D.flipSided&&f.enable(12),D.useDepthPacking&&f.enable(13),D.dithering&&f.enable(14),D.transmission&&f.enable(15),D.sheen&&f.enable(16),D.opaque&&f.enable(17),D.pointsUvs&&f.enable(18),D.decodeVideoTexture&&f.enable(19),D.decodeVideoTextureEmissive&&f.enable(20),D.alphaToCoverage&&f.enable(21),N.push(f.mask)}function b(N){const D=E[N.type];let q;if(D){const ct=wa[D];q=TE.clone(ct.uniforms)}else q=N.uniforms;return q}function z(N,D){let q;for(let ct=0,W=v.length;ct<W;ct++){const K=v[ct];if(K.cacheKey===D){q=K,++q.usedTimes;break}}return q===void 0&&(q=new J4(a,D,N,c),v.push(q)),q}function I(N){if(--N.usedTimes===0){const D=v.indexOf(N);v[D]=v[v.length-1],v.pop(),N.destroy()}}function w(N){p.remove(N)}function V(){p.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:b,acquireProgram:z,releaseProgram:I,releaseShaderCache:w,programs:v,dispose:V}}function iA(){let a=new WeakMap;function t(h){return a.has(h)}function i(h){let f=a.get(h);return f===void 0&&(f={},a.set(h,f)),f}function s(h){a.delete(h)}function l(h,f,p){a.get(h)[f]=p}function c(){a=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function aA(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function R_(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function D_(){const a=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(m,_,x,E,T,M){let S=a[t];return S===void 0?(S={id:m.id,object:m,geometry:_,material:x,groupOrder:E,renderOrder:m.renderOrder,z:T,group:M},a[t]=S):(S.id=m.id,S.object=m,S.geometry=_,S.material=x,S.groupOrder=E,S.renderOrder=m.renderOrder,S.z=T,S.group=M),t++,S}function f(m,_,x,E,T,M){const S=h(m,_,x,E,T,M);x.transmission>0?s.push(S):x.transparent===!0?l.push(S):i.push(S)}function p(m,_,x,E,T,M){const S=h(m,_,x,E,T,M);x.transmission>0?s.unshift(S):x.transparent===!0?l.unshift(S):i.unshift(S)}function g(m,_){i.length>1&&i.sort(m||aA),s.length>1&&s.sort(_||R_),l.length>1&&l.sort(_||R_)}function v(){for(let m=t,_=a.length;m<_;m++){const x=a[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:f,unshift:p,finish:v,sort:g}}function rA(){let a=new WeakMap;function t(s,l){const c=a.get(s);let h;return c===void 0?(h=new D_,a.set(s,[h])):l>=c.length?(h=new D_,c.push(h)):h=c[l],h}function i(){a=new WeakMap}return{get:t,dispose:i}}function sA(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ut,color:new en};break;case"SpotLight":i={position:new ut,direction:new ut,color:new en,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ut,color:new en,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ut,skyColor:new en,groundColor:new en};break;case"RectAreaLight":i={color:new en,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return a[t.id]=i,i}}}function oA(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=i,i}}}let lA=0;function cA(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function uA(a){const t=new sA,i=oA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ut);const l=new ut,c=new Cn,h=new Cn;function f(g){let v=0,m=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let x=0,E=0,T=0,M=0,S=0,R=0,C=0,b=0,z=0,I=0,w=0;g.sort(cA);for(let N=0,D=g.length;N<D;N++){const q=g[N],ct=q.color,W=q.intensity,K=q.distance,X=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)v+=ct.r*W,m+=ct.g*W,_+=ct.b*W;else if(q.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(q.sh.coefficients[B],W);w++}else if(q.isDirectionalLight){const B=t.get(q);if(B.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const F=q.shadow,P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,s.directionalShadow[x]=P,s.directionalShadowMap[x]=X,s.directionalShadowMatrix[x]=q.shadow.matrix,R++}s.directional[x]=B,x++}else if(q.isSpotLight){const B=t.get(q);B.position.setFromMatrixPosition(q.matrixWorld),B.color.copy(ct).multiplyScalar(W),B.distance=K,B.coneCos=Math.cos(q.angle),B.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),B.decay=q.decay,s.spot[T]=B;const F=q.shadow;if(q.map&&(s.spotLightMap[z]=q.map,z++,F.updateMatrices(q),q.castShadow&&I++),s.spotLightMatrix[T]=F.matrix,q.castShadow){const P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,s.spotShadow[T]=P,s.spotShadowMap[T]=X,b++}T++}else if(q.isRectAreaLight){const B=t.get(q);B.color.copy(ct).multiplyScalar(W),B.halfWidth.set(q.width*.5,0,0),B.halfHeight.set(0,q.height*.5,0),s.rectArea[M]=B,M++}else if(q.isPointLight){const B=t.get(q);if(B.color.copy(q.color).multiplyScalar(q.intensity),B.distance=q.distance,B.decay=q.decay,q.castShadow){const F=q.shadow,P=i.get(q);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,P.shadowCameraNear=F.camera.near,P.shadowCameraFar=F.camera.far,s.pointShadow[E]=P,s.pointShadowMap[E]=X,s.pointShadowMatrix[E]=q.shadow.matrix,C++}s.point[E]=B,E++}else if(q.isHemisphereLight){const B=t.get(q);B.skyColor.copy(q.color).multiplyScalar(W),B.groundColor.copy(q.groundColor).multiplyScalar(W),s.hemi[S]=B,S++}}M>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=_;const V=s.hash;(V.directionalLength!==x||V.pointLength!==E||V.spotLength!==T||V.rectAreaLength!==M||V.hemiLength!==S||V.numDirectionalShadows!==R||V.numPointShadows!==C||V.numSpotShadows!==b||V.numSpotMaps!==z||V.numLightProbes!==w)&&(s.directional.length=x,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=b+z-I,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=w,V.directionalLength=x,V.pointLength=E,V.spotLength=T,V.rectAreaLength=M,V.hemiLength=S,V.numDirectionalShadows=R,V.numPointShadows=C,V.numSpotShadows=b,V.numSpotMaps=z,V.numLightProbes=w,s.version=lA++)}function p(g,v){let m=0,_=0,x=0,E=0,T=0;const M=v.matrixWorldInverse;for(let S=0,R=g.length;S<R;S++){const C=g[S];if(C.isDirectionalLight){const b=s.directional[m];b.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),m++}else if(C.isSpotLight){const b=s.spot[x];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),x++}else if(C.isRectAreaLight){const b=s.rectArea[E];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),h.identity(),c.copy(C.matrixWorld),c.premultiply(M),h.extractRotation(c),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(h),b.halfHeight.applyMatrix4(h),E++}else if(C.isPointLight){const b=s.point[_];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(M),_++}else if(C.isHemisphereLight){const b=s.hemi[T];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(M),T++}}}return{setup:f,setupView:p,state:s}}function L_(a){const t=new uA(a),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function f(){t.setup(i)}function p(v){t.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:h}}function fA(a){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let f;return h===void 0?(f=new L_(a),t.set(l,[f])):c>=h.length?(f=new L_(a),h.push(f)):f=h[c],f}function s(){t=new WeakMap}return{get:i,dispose:s}}const hA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dA=`uniform sampler2D shadow_pass;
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
}`;function pA(a,t,i){let s=new S3;const l=new Ee,c=new Ee,h=new xn,f=new zE({depthPacking:RM}),p=new BE,g={},v=i.maxTextureSize,m={[$r]:Ci,[Ci]:$r,[ar]:ar},_=new ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:hA,fragmentShader:dA}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new Vs;E.setAttribute("position",new Ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Da(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=K_;let S=this.type;this.render=function(I,w,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const N=a.getRenderTarget(),D=a.getActiveCubeFace(),q=a.getActiveMipmapLevel(),ct=a.state;ct.setBlending(jr),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const W=S!==ir&&this.type===ir,K=S===ir&&this.type!==ir;for(let X=0,B=I.length;X<B;X++){const F=I[X],P=F.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;l.copy(P.mapSize);const k=P.getFrameExtents();if(l.multiply(k),c.copy(P.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/k.x),l.x=c.x*k.x,P.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/k.y),l.y=c.y*k.y,P.mapSize.y=c.y)),P.map===null||W===!0||K===!0){const ht=this.type!==ir?{minFilter:Vi,magFilter:Vi}:{};P.map!==null&&P.map.dispose(),P.map=new Hs(l.x,l.y,ht),P.map.texture.name=F.name+".shadowMap",P.camera.updateProjectionMatrix()}a.setRenderTarget(P.map),a.clear();const at=P.getViewportCount();for(let ht=0;ht<at;ht++){const Et=P.getViewport(ht);h.set(c.x*Et.x,c.y*Et.y,c.x*Et.z,c.y*Et.w),ct.viewport(h),P.updateMatrices(F,ht),s=P.getFrustum(),b(w,V,P.camera,F,this.type)}P.isPointLightShadow!==!0&&this.type===ir&&R(P,V),P.needsUpdate=!1}S=this.type,M.needsUpdate=!1,a.setRenderTarget(N,D,q)};function R(I,w){const V=t.update(T);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Hs(l.x,l.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,a.setRenderTarget(I.mapPass),a.clear(),a.renderBufferDirect(w,null,V,_,T,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,a.setRenderTarget(I.map),a.clear(),a.renderBufferDirect(w,null,V,x,T,null)}function C(I,w,V,N){let D=null;const q=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(q!==void 0)D=q;else if(D=V.isPointLight===!0?p:f,a.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const ct=D.uuid,W=w.uuid;let K=g[ct];K===void 0&&(K={},g[ct]=K);let X=K[W];X===void 0&&(X=D.clone(),K[W]=X,w.addEventListener("dispose",z)),D=X}if(D.visible=w.visible,D.wireframe=w.wireframe,N===ir?D.side=w.shadowSide!==null?w.shadowSide:w.side:D.side=w.shadowSide!==null?w.shadowSide:m[w.side],D.alphaMap=w.alphaMap,D.alphaTest=w.alphaTest,D.map=w.map,D.clipShadows=w.clipShadows,D.clippingPlanes=w.clippingPlanes,D.clipIntersection=w.clipIntersection,D.displacementMap=w.displacementMap,D.displacementScale=w.displacementScale,D.displacementBias=w.displacementBias,D.wireframeLinewidth=w.wireframeLinewidth,D.linewidth=w.linewidth,V.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const ct=a.properties.get(D);ct.light=V}return D}function b(I,w,V,N,D){if(I.visible===!1)return;if(I.layers.test(w.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&D===ir)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const W=t.update(I),K=I.material;if(Array.isArray(K)){const X=W.groups;for(let B=0,F=X.length;B<F;B++){const P=X[B],k=K[P.materialIndex];if(k&&k.visible){const at=C(I,k,N,D);I.onBeforeShadow(a,I,w,V,W,at,P),a.renderBufferDirect(V,null,W,at,I,P),I.onAfterShadow(a,I,w,V,W,at,P)}}}else if(K.visible){const X=C(I,K,N,D);I.onBeforeShadow(a,I,w,V,W,X,null),a.renderBufferDirect(V,null,W,X,I,null),I.onAfterShadow(a,I,w,V,W,X,null)}}const ct=I.children;for(let W=0,K=ct.length;W<K;W++)b(ct[W],w,V,N,D)}function z(I){I.target.removeEventListener("dispose",z);for(const V in g){const N=g[V],D=I.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}const mA={[fp]:hp,[dp]:gp,[pp]:vp,[tl]:mp,[hp]:fp,[gp]:dp,[vp]:pp,[mp]:tl};function gA(a,t){function i(){let Q=!1;const Gt=new xn;let gt=null;const Tt=new xn(0,0,0,0);return{setMask:function(Ht){gt!==Ht&&!Q&&(a.colorMask(Ht,Ht,Ht,Ht),gt=Ht)},setLocked:function(Ht){Q=Ht},setClear:function(Ht,kt,me,hn,qn){qn===!0&&(Ht*=hn,kt*=hn,me*=hn),Gt.set(Ht,kt,me,hn),Tt.equals(Gt)===!1&&(a.clearColor(Ht,kt,me,hn),Tt.copy(Gt))},reset:function(){Q=!1,gt=null,Tt.set(-1,0,0,0)}}}function s(){let Q=!1,Gt=!1,gt=null,Tt=null,Ht=null;return{setReversed:function(kt){if(Gt!==kt){const me=t.get("EXT_clip_control");kt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Gt=kt;const hn=Ht;Ht=null,this.setClear(hn)}},getReversed:function(){return Gt},setTest:function(kt){kt?mt(a.DEPTH_TEST):Rt(a.DEPTH_TEST)},setMask:function(kt){gt!==kt&&!Q&&(a.depthMask(kt),gt=kt)},setFunc:function(kt){if(Gt&&(kt=mA[kt]),Tt!==kt){switch(kt){case fp:a.depthFunc(a.NEVER);break;case hp:a.depthFunc(a.ALWAYS);break;case dp:a.depthFunc(a.LESS);break;case tl:a.depthFunc(a.LEQUAL);break;case pp:a.depthFunc(a.EQUAL);break;case mp:a.depthFunc(a.GEQUAL);break;case gp:a.depthFunc(a.GREATER);break;case vp:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Tt=kt}},setLocked:function(kt){Q=kt},setClear:function(kt){Ht!==kt&&(Gt&&(kt=1-kt),a.clearDepth(kt),Ht=kt)},reset:function(){Q=!1,gt=null,Tt=null,Ht=null,Gt=!1}}}function l(){let Q=!1,Gt=null,gt=null,Tt=null,Ht=null,kt=null,me=null,hn=null,qn=null;return{setTest:function(Pe){Q||(Pe?mt(a.STENCIL_TEST):Rt(a.STENCIL_TEST))},setMask:function(Pe){Gt!==Pe&&!Q&&(a.stencilMask(Pe),Gt=Pe)},setFunc:function(Pe,un,Xn){(gt!==Pe||Tt!==un||Ht!==Xn)&&(a.stencilFunc(Pe,un,Xn),gt=Pe,Tt=un,Ht=Xn)},setOp:function(Pe,un,Xn){(kt!==Pe||me!==un||hn!==Xn)&&(a.stencilOp(Pe,un,Xn),kt=Pe,me=un,hn=Xn)},setLocked:function(Pe){Q=Pe},setClear:function(Pe){qn!==Pe&&(a.clearStencil(Pe),qn=Pe)},reset:function(){Q=!1,Gt=null,gt=null,Tt=null,Ht=null,kt=null,me=null,hn=null,qn=null}}}const c=new i,h=new s,f=new l,p=new WeakMap,g=new WeakMap;let v={},m={},_=new WeakMap,x=[],E=null,T=!1,M=null,S=null,R=null,C=null,b=null,z=null,I=null,w=new en(0,0,0),V=0,N=!1,D=null,q=null,ct=null,W=null,K=null;const X=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,F=0;const P=a.getParameter(a.VERSION);P.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(P)[1]),B=F>=1):P.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),B=F>=2);let k=null,at={};const ht=a.getParameter(a.SCISSOR_BOX),Et=a.getParameter(a.VIEWPORT),Zt=new xn().fromArray(ht),U=new xn().fromArray(Et);function j(Q,Gt,gt,Tt){const Ht=new Uint8Array(4),kt=a.createTexture();a.bindTexture(Q,kt),a.texParameteri(Q,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(Q,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let me=0;me<gt;me++)Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?a.texImage3D(Gt,0,a.RGBA,1,1,Tt,0,a.RGBA,a.UNSIGNED_BYTE,Ht):a.texImage2D(Gt+me,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ht);return kt}const yt={};yt[a.TEXTURE_2D]=j(a.TEXTURE_2D,a.TEXTURE_2D,1),yt[a.TEXTURE_CUBE_MAP]=j(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[a.TEXTURE_2D_ARRAY]=j(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),yt[a.TEXTURE_3D]=j(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),f.setClear(0),mt(a.DEPTH_TEST),h.setFunc(tl),pe(!1),ie(N2),mt(a.CULL_FACE),Z(jr);function mt(Q){v[Q]!==!0&&(a.enable(Q),v[Q]=!0)}function Rt(Q){v[Q]!==!1&&(a.disable(Q),v[Q]=!1)}function Yt(Q,Gt){return m[Q]!==Gt?(a.bindFramebuffer(Q,Gt),m[Q]=Gt,Q===a.DRAW_FRAMEBUFFER&&(m[a.FRAMEBUFFER]=Gt),Q===a.FRAMEBUFFER&&(m[a.DRAW_FRAMEBUFFER]=Gt),!0):!1}function zt(Q,Gt){let gt=x,Tt=!1;if(Q){gt=_.get(Gt),gt===void 0&&(gt=[],_.set(Gt,gt));const Ht=Q.textures;if(gt.length!==Ht.length||gt[0]!==a.COLOR_ATTACHMENT0){for(let kt=0,me=Ht.length;kt<me;kt++)gt[kt]=a.COLOR_ATTACHMENT0+kt;gt.length=Ht.length,Tt=!0}}else gt[0]!==a.BACK&&(gt[0]=a.BACK,Tt=!0);Tt&&a.drawBuffers(gt)}function Nt(Q){return E!==Q?(a.useProgram(Q),E=Q,!0):!1}const qt={[Ns]:a.FUNC_ADD,[eM]:a.FUNC_SUBTRACT,[nM]:a.FUNC_REVERSE_SUBTRACT};qt[iM]=a.MIN,qt[aM]=a.MAX;const de={[rM]:a.ZERO,[sM]:a.ONE,[oM]:a.SRC_COLOR,[cp]:a.SRC_ALPHA,[dM]:a.SRC_ALPHA_SATURATE,[fM]:a.DST_COLOR,[cM]:a.DST_ALPHA,[lM]:a.ONE_MINUS_SRC_COLOR,[up]:a.ONE_MINUS_SRC_ALPHA,[hM]:a.ONE_MINUS_DST_COLOR,[uM]:a.ONE_MINUS_DST_ALPHA,[pM]:a.CONSTANT_COLOR,[mM]:a.ONE_MINUS_CONSTANT_COLOR,[gM]:a.CONSTANT_ALPHA,[vM]:a.ONE_MINUS_CONSTANT_ALPHA};function Z(Q,Gt,gt,Tt,Ht,kt,me,hn,qn,Pe){if(Q===jr){T===!0&&(Rt(a.BLEND),T=!1);return}if(T===!1&&(mt(a.BLEND),T=!0),Q!==tM){if(Q!==M||Pe!==N){if((S!==Ns||b!==Ns)&&(a.blendEquation(a.FUNC_ADD),S=Ns,b=Ns),Pe)switch(Q){case Jo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case O2:a.blendFunc(a.ONE,a.ONE);break;case P2:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case z2:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Jo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case O2:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case P2:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case z2:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}R=null,C=null,z=null,I=null,w.set(0,0,0),V=0,M=Q,N=Pe}return}Ht=Ht||Gt,kt=kt||gt,me=me||Tt,(Gt!==S||Ht!==b)&&(a.blendEquationSeparate(qt[Gt],qt[Ht]),S=Gt,b=Ht),(gt!==R||Tt!==C||kt!==z||me!==I)&&(a.blendFuncSeparate(de[gt],de[Tt],de[kt],de[me]),R=gt,C=Tt,z=kt,I=me),(hn.equals(w)===!1||qn!==V)&&(a.blendColor(hn.r,hn.g,hn.b,qn),w.copy(hn),V=qn),M=Q,N=!1}function Bn(Q,Gt){Q.side===ar?Rt(a.CULL_FACE):mt(a.CULL_FACE);let gt=Q.side===Ci;Gt&&(gt=!gt),pe(gt),Q.blending===Jo&&Q.transparent===!1?Z(jr):Z(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),h.setFunc(Q.depthFunc),h.setTest(Q.depthTest),h.setMask(Q.depthWrite),c.setMask(Q.colorWrite);const Tt=Q.stencilWrite;f.setTest(Tt),Tt&&(f.setMask(Q.stencilWriteMask),f.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),f.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Le(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?mt(a.SAMPLE_ALPHA_TO_COVERAGE):Rt(a.SAMPLE_ALPHA_TO_COVERAGE)}function pe(Q){D!==Q&&(Q?a.frontFace(a.CW):a.frontFace(a.CCW),D=Q)}function ie(Q){Q!==KS?(mt(a.CULL_FACE),Q!==q&&(Q===N2?a.cullFace(a.BACK):Q===JS?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Rt(a.CULL_FACE),q=Q}function Ot(Q){Q!==ct&&(B&&a.lineWidth(Q),ct=Q)}function Le(Q,Gt,gt){Q?(mt(a.POLYGON_OFFSET_FILL),(W!==Gt||K!==gt)&&(a.polygonOffset(Gt,gt),W=Gt,K=gt)):Rt(a.POLYGON_OFFSET_FILL)}function Kt(Q){Q?mt(a.SCISSOR_TEST):Rt(a.SCISSOR_TEST)}function H(Q){Q===void 0&&(Q=a.TEXTURE0+X-1),k!==Q&&(a.activeTexture(Q),k=Q)}function L(Q,Gt,gt){gt===void 0&&(k===null?gt=a.TEXTURE0+X-1:gt=k);let Tt=at[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},at[gt]=Tt),(Tt.type!==Q||Tt.texture!==Gt)&&(k!==gt&&(a.activeTexture(gt),k=gt),a.bindTexture(Q,Gt||yt[Q]),Tt.type=Q,Tt.texture=Gt)}function ot(){const Q=at[k];Q!==void 0&&Q.type!==void 0&&(a.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Mt(){try{a.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{a.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{a.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Jt(){try{a.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ft(){try{a.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{a.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ce(){try{a.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function wt(){try{a.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function jt(){try{a.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function se(){try{a.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function le(Q){Zt.equals(Q)===!1&&(a.scissor(Q.x,Q.y,Q.z,Q.w),Zt.copy(Q))}function Wt(Q){U.equals(Q)===!1&&(a.viewport(Q.x,Q.y,Q.z,Q.w),U.copy(Q))}function be(Q,Gt){let gt=g.get(Gt);gt===void 0&&(gt=new WeakMap,g.set(Gt,gt));let Tt=gt.get(Q);Tt===void 0&&(Tt=a.getUniformBlockIndex(Gt,Q.name),gt.set(Q,Tt))}function ve(Q,Gt){const Tt=g.get(Gt).get(Q);p.get(Gt)!==Tt&&(a.uniformBlockBinding(Gt,Tt,Q.__bindingPointIndex),p.set(Gt,Tt))}function Ke(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),h.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),v={},k=null,at={},m={},_=new WeakMap,x=[],E=null,T=!1,M=null,S=null,R=null,C=null,b=null,z=null,I=null,w=new en(0,0,0),V=0,N=!1,D=null,q=null,ct=null,W=null,K=null,Zt.set(0,0,a.canvas.width,a.canvas.height),U.set(0,0,a.canvas.width,a.canvas.height),c.reset(),h.reset(),f.reset()}return{buffers:{color:c,depth:h,stencil:f},enable:mt,disable:Rt,bindFramebuffer:Yt,drawBuffers:zt,useProgram:Nt,setBlending:Z,setMaterial:Bn,setFlipSided:pe,setCullFace:ie,setLineWidth:Ot,setPolygonOffset:Le,setScissorTest:Kt,activeTexture:H,bindTexture:L,unbindTexture:ot,compressedTexImage2D:Mt,compressedTexImage3D:At,texImage2D:jt,texImage3D:se,updateUBOMapping:be,uniformBlockBinding:ve,texStorage2D:Ce,texStorage3D:wt,texSubImage2D:St,texSubImage3D:Jt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Vt,scissor:le,viewport:Wt,reset:Ke}}function vA(a,t,i,s,l,c,h){const f=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ee,v=new WeakMap;let m;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(H,L){return x?new OffscreenCanvas(H,L):_c("canvas")}function T(H,L,ot){let Mt=1;const At=Kt(H);if((At.width>ot||At.height>ot)&&(Mt=ot/Math.max(At.width,At.height)),Mt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const St=Math.floor(Mt*At.width),Jt=Math.floor(Mt*At.height);m===void 0&&(m=E(St,Jt));const Ft=L?E(St,Jt):m;return Ft.width=St,Ft.height=Jt,Ft.getContext("2d").drawImage(H,0,0,St,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+St+"x"+Jt+")."),Ft}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),H;return H}function M(H){return H.generateMipmaps}function S(H){a.generateMipmap(H)}function R(H){return H.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?a.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function C(H,L,ot,Mt,At=!1){if(H!==null){if(a[H]!==void 0)return a[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let St=L;if(L===a.RED&&(ot===a.FLOAT&&(St=a.R32F),ot===a.HALF_FLOAT&&(St=a.R16F),ot===a.UNSIGNED_BYTE&&(St=a.R8)),L===a.RED_INTEGER&&(ot===a.UNSIGNED_BYTE&&(St=a.R8UI),ot===a.UNSIGNED_SHORT&&(St=a.R16UI),ot===a.UNSIGNED_INT&&(St=a.R32UI),ot===a.BYTE&&(St=a.R8I),ot===a.SHORT&&(St=a.R16I),ot===a.INT&&(St=a.R32I)),L===a.RG&&(ot===a.FLOAT&&(St=a.RG32F),ot===a.HALF_FLOAT&&(St=a.RG16F),ot===a.UNSIGNED_BYTE&&(St=a.RG8)),L===a.RG_INTEGER&&(ot===a.UNSIGNED_BYTE&&(St=a.RG8UI),ot===a.UNSIGNED_SHORT&&(St=a.RG16UI),ot===a.UNSIGNED_INT&&(St=a.RG32UI),ot===a.BYTE&&(St=a.RG8I),ot===a.SHORT&&(St=a.RG16I),ot===a.INT&&(St=a.RG32I)),L===a.RGB_INTEGER&&(ot===a.UNSIGNED_BYTE&&(St=a.RGB8UI),ot===a.UNSIGNED_SHORT&&(St=a.RGB16UI),ot===a.UNSIGNED_INT&&(St=a.RGB32UI),ot===a.BYTE&&(St=a.RGB8I),ot===a.SHORT&&(St=a.RGB16I),ot===a.INT&&(St=a.RGB32I)),L===a.RGBA_INTEGER&&(ot===a.UNSIGNED_BYTE&&(St=a.RGBA8UI),ot===a.UNSIGNED_SHORT&&(St=a.RGBA16UI),ot===a.UNSIGNED_INT&&(St=a.RGBA32UI),ot===a.BYTE&&(St=a.RGBA8I),ot===a.SHORT&&(St=a.RGBA16I),ot===a.INT&&(St=a.RGBA32I)),L===a.RGB&&ot===a.UNSIGNED_INT_5_9_9_9_REV&&(St=a.RGB9_E5),L===a.RGBA){const Jt=At?Nf:ke.getTransfer(Mt);ot===a.FLOAT&&(St=a.RGBA32F),ot===a.HALF_FLOAT&&(St=a.RGBA16F),ot===a.UNSIGNED_BYTE&&(St=Jt===$e?a.SRGB8_ALPHA8:a.RGBA8),ot===a.UNSIGNED_SHORT_4_4_4_4&&(St=a.RGBA4),ot===a.UNSIGNED_SHORT_5_5_5_1&&(St=a.RGB5_A1)}return(St===a.R16F||St===a.R32F||St===a.RG16F||St===a.RG32F||St===a.RGBA16F||St===a.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function b(H,L){let ot;return H?L===null||L===Fs||L===pc?ot=a.DEPTH24_STENCIL8:L===rr?ot=a.DEPTH32F_STENCIL8:L===dc&&(ot=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Fs||L===pc?ot=a.DEPTH_COMPONENT24:L===rr?ot=a.DEPTH_COMPONENT32F:L===dc&&(ot=a.DEPTH_COMPONENT16),ot}function z(H,L){return M(H)===!0||H.isFramebufferTexture&&H.minFilter!==Vi&&H.minFilter!==We?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function I(H){const L=H.target;L.removeEventListener("dispose",I),V(L),L.isVideoTexture&&v.delete(L)}function w(H){const L=H.target;L.removeEventListener("dispose",w),D(L)}function V(H){const L=s.get(H);if(L.__webglInit===void 0)return;const ot=H.source,Mt=_.get(ot);if(Mt){const At=Mt[L.__cacheKey];At.usedTimes--,At.usedTimes===0&&N(H),Object.keys(Mt).length===0&&_.delete(ot)}s.remove(H)}function N(H){const L=s.get(H);a.deleteTexture(L.__webglTexture);const ot=H.source,Mt=_.get(ot);delete Mt[L.__cacheKey],h.memory.textures--}function D(H){const L=s.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),s.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(L.__webglFramebuffer[Mt]))for(let At=0;At<L.__webglFramebuffer[Mt].length;At++)a.deleteFramebuffer(L.__webglFramebuffer[Mt][At]);else a.deleteFramebuffer(L.__webglFramebuffer[Mt]);L.__webglDepthbuffer&&a.deleteRenderbuffer(L.__webglDepthbuffer[Mt])}else{if(Array.isArray(L.__webglFramebuffer))for(let Mt=0;Mt<L.__webglFramebuffer.length;Mt++)a.deleteFramebuffer(L.__webglFramebuffer[Mt]);else a.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&a.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&a.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Mt=0;Mt<L.__webglColorRenderbuffer.length;Mt++)L.__webglColorRenderbuffer[Mt]&&a.deleteRenderbuffer(L.__webglColorRenderbuffer[Mt]);L.__webglDepthRenderbuffer&&a.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const ot=H.textures;for(let Mt=0,At=ot.length;Mt<At;Mt++){const St=s.get(ot[Mt]);St.__webglTexture&&(a.deleteTexture(St.__webglTexture),h.memory.textures--),s.remove(ot[Mt])}s.remove(H)}let q=0;function ct(){q=0}function W(){const H=q;return H>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+l.maxTextures),q+=1,H}function K(H){const L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function X(H,L){const ot=s.get(H);if(H.isVideoTexture&&Ot(H),H.isRenderTargetTexture===!1&&H.version>0&&ot.__version!==H.version){const Mt=H.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(ot,H,L);return}}i.bindTexture(a.TEXTURE_2D,ot.__webglTexture,a.TEXTURE0+L)}function B(H,L){const ot=s.get(H);if(H.version>0&&ot.__version!==H.version){U(ot,H,L);return}i.bindTexture(a.TEXTURE_2D_ARRAY,ot.__webglTexture,a.TEXTURE0+L)}function F(H,L){const ot=s.get(H);if(H.version>0&&ot.__version!==H.version){U(ot,H,L);return}i.bindTexture(a.TEXTURE_3D,ot.__webglTexture,a.TEXTURE0+L)}function P(H,L){const ot=s.get(H);if(H.version>0&&ot.__version!==H.version){j(ot,H,L);return}i.bindTexture(a.TEXTURE_CUBE_MAP,ot.__webglTexture,a.TEXTURE0+L)}const k={[yp]:a.REPEAT,[vn]:a.CLAMP_TO_EDGE,[Sp]:a.MIRRORED_REPEAT},at={[Vi]:a.NEAREST,[CM]:a.NEAREST_MIPMAP_NEAREST,[Qu]:a.NEAREST_MIPMAP_LINEAR,[We]:a.LINEAR,[C0]:a.LINEAR_MIPMAP_NEAREST,[Ra]:a.LINEAR_MIPMAP_LINEAR},ht={[UM]:a.NEVER,[IM]:a.ALWAYS,[NM]:a.LESS,[u3]:a.LEQUAL,[OM]:a.EQUAL,[BM]:a.GEQUAL,[PM]:a.GREATER,[zM]:a.NOTEQUAL};function Et(H,L){if(L.type===rr&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===We||L.magFilter===C0||L.magFilter===Qu||L.magFilter===Ra||L.minFilter===We||L.minFilter===C0||L.minFilter===Qu||L.minFilter===Ra)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(H,a.TEXTURE_WRAP_S,k[L.wrapS]),a.texParameteri(H,a.TEXTURE_WRAP_T,k[L.wrapT]),(H===a.TEXTURE_3D||H===a.TEXTURE_2D_ARRAY)&&a.texParameteri(H,a.TEXTURE_WRAP_R,k[L.wrapR]),a.texParameteri(H,a.TEXTURE_MAG_FILTER,at[L.magFilter]),a.texParameteri(H,a.TEXTURE_MIN_FILTER,at[L.minFilter]),L.compareFunction&&(a.texParameteri(H,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(H,a.TEXTURE_COMPARE_FUNC,ht[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Vi||L.minFilter!==Qu&&L.minFilter!==Ra||L.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||s.get(L).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");a.texParameterf(H,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,l.getMaxAnisotropy())),s.get(L).__currentAnisotropy=L.anisotropy}}}function Zt(H,L){let ot=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",I));const Mt=L.source;let At=_.get(Mt);At===void 0&&(At={},_.set(Mt,At));const St=K(L);if(St!==H.__cacheKey){At[St]===void 0&&(At[St]={texture:a.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),At[St].usedTimes++;const Jt=At[H.__cacheKey];Jt!==void 0&&(At[H.__cacheKey].usedTimes--,Jt.usedTimes===0&&N(L)),H.__cacheKey=St,H.__webglTexture=At[St].texture}return ot}function U(H,L,ot){let Mt=a.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Mt=a.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Mt=a.TEXTURE_3D);const At=Zt(H,L),St=L.source;i.bindTexture(Mt,H.__webglTexture,a.TEXTURE0+ot);const Jt=s.get(St);if(St.version!==Jt.__version||At===!0){i.activeTexture(a.TEXTURE0+ot);const Ft=ke.getPrimaries(ke.workingColorSpace),Vt=L.colorSpace===ua?null:ke.getPrimaries(L.colorSpace),Ce=L.colorSpace===ua||Ft===Vt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,L.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,L.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let wt=T(L.image,!1,l.maxTextureSize);wt=Le(L,wt);const jt=c.convert(L.format,L.colorSpace),se=c.convert(L.type);let le=C(L.internalFormat,jt,se,L.colorSpace,L.isVideoTexture);Et(Mt,L);let Wt;const be=L.mipmaps,ve=L.isVideoTexture!==!0,Ke=Jt.__version===void 0||At===!0,Q=St.dataReady,Gt=z(L,wt);if(L.isDepthTexture)le=b(L.format===gc,L.type),Ke&&(ve?i.texStorage2D(a.TEXTURE_2D,1,le,wt.width,wt.height):i.texImage2D(a.TEXTURE_2D,0,le,wt.width,wt.height,0,jt,se,null));else if(L.isDataTexture)if(be.length>0){ve&&Ke&&i.texStorage2D(a.TEXTURE_2D,Gt,le,be[0].width,be[0].height);for(let gt=0,Tt=be.length;gt<Tt;gt++)Wt=be[gt],ve?Q&&i.texSubImage2D(a.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,se,Wt.data):i.texImage2D(a.TEXTURE_2D,gt,le,Wt.width,Wt.height,0,jt,se,Wt.data);L.generateMipmaps=!1}else ve?(Ke&&i.texStorage2D(a.TEXTURE_2D,Gt,le,wt.width,wt.height),Q&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,wt.width,wt.height,jt,se,wt.data)):i.texImage2D(a.TEXTURE_2D,0,le,wt.width,wt.height,0,jt,se,wt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ve&&Ke&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Gt,le,be[0].width,be[0].height,wt.depth);for(let gt=0,Tt=be.length;gt<Tt;gt++)if(Wt=be[gt],L.format!==ha)if(jt!==null)if(ve){if(Q)if(L.layerUpdates.size>0){const Ht=o_(Wt.width,Wt.height,L.format,L.type);for(const kt of L.layerUpdates){const me=Wt.data.subarray(kt*Ht/Wt.data.BYTES_PER_ELEMENT,(kt+1)*Ht/Wt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,kt,Wt.width,Wt.height,1,jt,me)}L.clearLayerUpdates()}else i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,0,Wt.width,Wt.height,wt.depth,jt,Wt.data)}else i.compressedTexImage3D(a.TEXTURE_2D_ARRAY,gt,le,Wt.width,Wt.height,wt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Q&&i.texSubImage3D(a.TEXTURE_2D_ARRAY,gt,0,0,0,Wt.width,Wt.height,wt.depth,jt,se,Wt.data):i.texImage3D(a.TEXTURE_2D_ARRAY,gt,le,Wt.width,Wt.height,wt.depth,0,jt,se,Wt.data)}else{ve&&Ke&&i.texStorage2D(a.TEXTURE_2D,Gt,le,be[0].width,be[0].height);for(let gt=0,Tt=be.length;gt<Tt;gt++)Wt=be[gt],L.format!==ha?jt!==null?ve?Q&&i.compressedTexSubImage2D(a.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,Wt.data):i.compressedTexImage2D(a.TEXTURE_2D,gt,le,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Q&&i.texSubImage2D(a.TEXTURE_2D,gt,0,0,Wt.width,Wt.height,jt,se,Wt.data):i.texImage2D(a.TEXTURE_2D,gt,le,Wt.width,Wt.height,0,jt,se,Wt.data)}else if(L.isDataArrayTexture)if(ve){if(Ke&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Gt,le,wt.width,wt.height,wt.depth),Q)if(L.layerUpdates.size>0){const gt=o_(wt.width,wt.height,L.format,L.type);for(const Tt of L.layerUpdates){const Ht=wt.data.subarray(Tt*gt/wt.data.BYTES_PER_ELEMENT,(Tt+1)*gt/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Tt,wt.width,wt.height,1,jt,se,Ht)}L.clearLayerUpdates()}else i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,jt,se,wt.data)}else i.texImage3D(a.TEXTURE_2D_ARRAY,0,le,wt.width,wt.height,wt.depth,0,jt,se,wt.data);else if(L.isData3DTexture)ve?(Ke&&i.texStorage3D(a.TEXTURE_3D,Gt,le,wt.width,wt.height,wt.depth),Q&&i.texSubImage3D(a.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,jt,se,wt.data)):i.texImage3D(a.TEXTURE_3D,0,le,wt.width,wt.height,wt.depth,0,jt,se,wt.data);else if(L.isFramebufferTexture){if(Ke)if(ve)i.texStorage2D(a.TEXTURE_2D,Gt,le,wt.width,wt.height);else{let gt=wt.width,Tt=wt.height;for(let Ht=0;Ht<Gt;Ht++)i.texImage2D(a.TEXTURE_2D,Ht,le,gt,Tt,0,jt,se,null),gt>>=1,Tt>>=1}}else if(be.length>0){if(ve&&Ke){const gt=Kt(be[0]);i.texStorage2D(a.TEXTURE_2D,Gt,le,gt.width,gt.height)}for(let gt=0,Tt=be.length;gt<Tt;gt++)Wt=be[gt],ve?Q&&i.texSubImage2D(a.TEXTURE_2D,gt,0,0,jt,se,Wt):i.texImage2D(a.TEXTURE_2D,gt,le,jt,se,Wt);L.generateMipmaps=!1}else if(ve){if(Ke){const gt=Kt(wt);i.texStorage2D(a.TEXTURE_2D,Gt,le,gt.width,gt.height)}Q&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,jt,se,wt)}else i.texImage2D(a.TEXTURE_2D,0,le,jt,se,wt);M(L)&&S(Mt),Jt.__version=St.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function j(H,L,ot){if(L.image.length!==6)return;const Mt=Zt(H,L),At=L.source;i.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+ot);const St=s.get(At);if(At.version!==St.__version||Mt===!0){i.activeTexture(a.TEXTURE0+ot);const Jt=ke.getPrimaries(ke.workingColorSpace),Ft=L.colorSpace===ua?null:ke.getPrimaries(L.colorSpace),Vt=L.colorSpace===ua||Jt===Ft?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,L.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,L.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const Ce=L.isCompressedTexture||L.image[0].isCompressedTexture,wt=L.image[0]&&L.image[0].isDataTexture,jt=[];for(let Tt=0;Tt<6;Tt++)!Ce&&!wt?jt[Tt]=T(L.image[Tt],!0,l.maxCubemapSize):jt[Tt]=wt?L.image[Tt].image:L.image[Tt],jt[Tt]=Le(L,jt[Tt]);const se=jt[0],le=c.convert(L.format,L.colorSpace),Wt=c.convert(L.type),be=C(L.internalFormat,le,Wt,L.colorSpace),ve=L.isVideoTexture!==!0,Ke=St.__version===void 0||Mt===!0,Q=At.dataReady;let Gt=z(L,se);Et(a.TEXTURE_CUBE_MAP,L);let gt;if(Ce){ve&&Ke&&i.texStorage2D(a.TEXTURE_CUBE_MAP,Gt,be,se.width,se.height);for(let Tt=0;Tt<6;Tt++){gt=jt[Tt].mipmaps;for(let Ht=0;Ht<gt.length;Ht++){const kt=gt[Ht];L.format!==ha?le!==null?ve?Q&&i.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,kt.width,kt.height,le,kt.data):i.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,be,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?Q&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,kt.width,kt.height,le,Wt,kt.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,be,kt.width,kt.height,0,le,Wt,kt.data)}}}else{if(gt=L.mipmaps,ve&&Ke){gt.length>0&&Gt++;const Tt=Kt(jt[0]);i.texStorage2D(a.TEXTURE_CUBE_MAP,Gt,be,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(wt){ve?Q&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,jt[Tt].width,jt[Tt].height,le,Wt,jt[Tt].data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,be,jt[Tt].width,jt[Tt].height,0,le,Wt,jt[Tt].data);for(let Ht=0;Ht<gt.length;Ht++){const me=gt[Ht].image[Tt].image;ve?Q&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,me.width,me.height,le,Wt,me.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,be,me.width,me.height,0,le,Wt,me.data)}}else{ve?Q&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,le,Wt,jt[Tt]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,be,le,Wt,jt[Tt]);for(let Ht=0;Ht<gt.length;Ht++){const kt=gt[Ht];ve?Q&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,le,Wt,kt.image[Tt]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,be,le,Wt,kt.image[Tt])}}}M(L)&&S(a.TEXTURE_CUBE_MAP),St.__version=At.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function yt(H,L,ot,Mt,At,St){const Jt=c.convert(ot.format,ot.colorSpace),Ft=c.convert(ot.type),Vt=C(ot.internalFormat,Jt,Ft,ot.colorSpace),Ce=s.get(L),wt=s.get(ot);if(wt.__renderTarget=L,!Ce.__hasExternalTextures){const jt=Math.max(1,L.width>>St),se=Math.max(1,L.height>>St);At===a.TEXTURE_3D||At===a.TEXTURE_2D_ARRAY?i.texImage3D(At,St,Vt,jt,se,L.depth,0,Jt,Ft,null):i.texImage2D(At,St,Vt,jt,se,0,Jt,Ft,null)}i.bindFramebuffer(a.FRAMEBUFFER,H),ie(L)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Mt,At,wt.__webglTexture,0,pe(L)):(At===a.TEXTURE_2D||At>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Mt,At,wt.__webglTexture,St),i.bindFramebuffer(a.FRAMEBUFFER,null)}function mt(H,L,ot){if(a.bindRenderbuffer(a.RENDERBUFFER,H),L.depthBuffer){const Mt=L.depthTexture,At=Mt&&Mt.isDepthTexture?Mt.type:null,St=b(L.stencilBuffer,At),Jt=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ft=pe(L);ie(L)?f.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ft,St,L.width,L.height):ot?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ft,St,L.width,L.height):a.renderbufferStorage(a.RENDERBUFFER,St,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Jt,a.RENDERBUFFER,H)}else{const Mt=L.textures;for(let At=0;At<Mt.length;At++){const St=Mt[At],Jt=c.convert(St.format,St.colorSpace),Ft=c.convert(St.type),Vt=C(St.internalFormat,Jt,Ft,St.colorSpace),Ce=pe(L);ot&&ie(L)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ce,Vt,L.width,L.height):ie(L)?f.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ce,Vt,L.width,L.height):a.renderbufferStorage(a.RENDERBUFFER,Vt,L.width,L.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Rt(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(a.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Mt=s.get(L.depthTexture);Mt.__renderTarget=L,(!Mt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),X(L.depthTexture,0);const At=Mt.__webglTexture,St=pe(L);if(L.depthTexture.format===mc)ie(L)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,At,0,St):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,At,0);else if(L.depthTexture.format===gc)ie(L)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,At,0,St):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function Yt(H){const L=s.get(H),ot=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){const Mt=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Mt){const At=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Mt.removeEventListener("dispose",At)};Mt.addEventListener("dispose",At),L.__depthDisposeCallback=At}L.__boundDepthTexture=Mt}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");Rt(L.__webglFramebuffer,H)}else if(ot){L.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(i.bindFramebuffer(a.FRAMEBUFFER,L.__webglFramebuffer[Mt]),L.__webglDepthbuffer[Mt]===void 0)L.__webglDepthbuffer[Mt]=a.createRenderbuffer(),mt(L.__webglDepthbuffer[Mt],H,!1);else{const At=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,St=L.__webglDepthbuffer[Mt];a.bindRenderbuffer(a.RENDERBUFFER,St),a.framebufferRenderbuffer(a.FRAMEBUFFER,At,a.RENDERBUFFER,St)}}else if(i.bindFramebuffer(a.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=a.createRenderbuffer(),mt(L.__webglDepthbuffer,H,!1);else{const Mt=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,At=L.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,At),a.framebufferRenderbuffer(a.FRAMEBUFFER,Mt,a.RENDERBUFFER,At)}i.bindFramebuffer(a.FRAMEBUFFER,null)}function zt(H,L,ot){const Mt=s.get(H);L!==void 0&&yt(Mt.__webglFramebuffer,H,H.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ot!==void 0&&Yt(H)}function Nt(H){const L=H.texture,ot=s.get(H),Mt=s.get(L);H.addEventListener("dispose",w);const At=H.textures,St=H.isWebGLCubeRenderTarget===!0,Jt=At.length>1;if(Jt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=a.createTexture()),Mt.__version=L.version,h.memory.textures++),St){ot.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(L.mipmaps&&L.mipmaps.length>0){ot.__webglFramebuffer[Ft]=[];for(let Vt=0;Vt<L.mipmaps.length;Vt++)ot.__webglFramebuffer[Ft][Vt]=a.createFramebuffer()}else ot.__webglFramebuffer[Ft]=a.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Ft=0;Ft<L.mipmaps.length;Ft++)ot.__webglFramebuffer[Ft]=a.createFramebuffer()}else ot.__webglFramebuffer=a.createFramebuffer();if(Jt)for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ce=s.get(At[Ft]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=a.createTexture(),h.memory.textures++)}if(H.samples>0&&ie(H)===!1){ot.__webglMultisampledFramebuffer=a.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(a.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Ft=0;Ft<At.length;Ft++){const Vt=At[Ft];ot.__webglColorRenderbuffer[Ft]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ot.__webglColorRenderbuffer[Ft]);const Ce=c.convert(Vt.format,Vt.colorSpace),wt=c.convert(Vt.type),jt=C(Vt.internalFormat,Ce,wt,Vt.colorSpace,H.isXRRenderTarget===!0),se=pe(H);a.renderbufferStorageMultisample(a.RENDERBUFFER,se,jt,H.width,H.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ft,a.RENDERBUFFER,ot.__webglColorRenderbuffer[Ft])}a.bindRenderbuffer(a.RENDERBUFFER,null),H.depthBuffer&&(ot.__webglDepthRenderbuffer=a.createRenderbuffer(),mt(ot.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(a.FRAMEBUFFER,null)}}if(St){i.bindTexture(a.TEXTURE_CUBE_MAP,Mt.__webglTexture),Et(a.TEXTURE_CUBE_MAP,L);for(let Ft=0;Ft<6;Ft++)if(L.mipmaps&&L.mipmaps.length>0)for(let Vt=0;Vt<L.mipmaps.length;Vt++)yt(ot.__webglFramebuffer[Ft][Vt],H,L,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Vt);else yt(ot.__webglFramebuffer[Ft],H,L,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);M(L)&&S(a.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Jt){for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ce=At[Ft],wt=s.get(Ce);i.bindTexture(a.TEXTURE_2D,wt.__webglTexture),Et(a.TEXTURE_2D,Ce),yt(ot.__webglFramebuffer,H,Ce,a.COLOR_ATTACHMENT0+Ft,a.TEXTURE_2D,0),M(Ce)&&S(a.TEXTURE_2D)}i.unbindTexture()}else{let Ft=a.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ft=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(Ft,Mt.__webglTexture),Et(Ft,L),L.mipmaps&&L.mipmaps.length>0)for(let Vt=0;Vt<L.mipmaps.length;Vt++)yt(ot.__webglFramebuffer[Vt],H,L,a.COLOR_ATTACHMENT0,Ft,Vt);else yt(ot.__webglFramebuffer,H,L,a.COLOR_ATTACHMENT0,Ft,0);M(L)&&S(Ft),i.unbindTexture()}H.depthBuffer&&Yt(H)}function qt(H){const L=H.textures;for(let ot=0,Mt=L.length;ot<Mt;ot++){const At=L[ot];if(M(At)){const St=R(H),Jt=s.get(At).__webglTexture;i.bindTexture(St,Jt),S(St),i.unbindTexture()}}}const de=[],Z=[];function Bn(H){if(H.samples>0){if(ie(H)===!1){const L=H.textures,ot=H.width,Mt=H.height;let At=a.COLOR_BUFFER_BIT;const St=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Jt=s.get(H),Ft=L.length>1;if(Ft)for(let Vt=0;Vt<L.length;Vt++)i.bindFramebuffer(a.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Vt,a.RENDERBUFFER,null),i.bindFramebuffer(a.FRAMEBUFFER,Jt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Vt,a.TEXTURE_2D,null,0);i.bindFramebuffer(a.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Vt=0;Vt<L.length;Vt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(At|=a.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(At|=a.STENCIL_BUFFER_BIT)),Ft){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);const Ce=s.get(L[Vt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ce,0)}a.blitFramebuffer(0,0,ot,Mt,0,0,ot,Mt,At,a.NEAREST),p===!0&&(de.length=0,Z.length=0,de.push(a.COLOR_ATTACHMENT0+Vt),H.depthBuffer&&H.resolveDepthBuffer===!1&&(de.push(St),Z.push(St),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Z)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,de))}if(i.bindFramebuffer(a.READ_FRAMEBUFFER,null),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Ft)for(let Vt=0;Vt<L.length;Vt++){i.bindFramebuffer(a.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Vt,a.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);const Ce=s.get(L[Vt]).__webglTexture;i.bindFramebuffer(a.FRAMEBUFFER,Jt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Vt,a.TEXTURE_2D,Ce,0)}i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&p){const L=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[L])}}}function pe(H){return Math.min(l.maxSamples,H.samples)}function ie(H){const L=s.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ot(H){const L=h.render.frame;v.get(H)!==L&&(v.set(H,L),H.update())}function Le(H,L){const ot=H.colorSpace,Mt=H.format,At=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ot!==il&&ot!==ua&&(ke.getTransfer(ot)===$e?(Mt!==ha||At!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),L}function Kt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(g.width=H.naturalWidth||H.width,g.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(g.width=H.displayWidth,g.height=H.displayHeight):(g.width=H.width,g.height=H.height),g}this.allocateTextureUnit=W,this.resetTextureUnits=ct,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=P,this.rebindTextures=zt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Bn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ie}function _A(a,t){function i(s,l=ua){let c;const h=ke.getTransfer(l);if(s===lr)return a.UNSIGNED_BYTE;if(s===im)return a.UNSIGNED_SHORT_4_4_4_4;if(s===am)return a.UNSIGNED_SHORT_5_5_5_1;if(s===n3)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===t3)return a.BYTE;if(s===e3)return a.SHORT;if(s===dc)return a.UNSIGNED_SHORT;if(s===nm)return a.INT;if(s===Fs)return a.UNSIGNED_INT;if(s===rr)return a.FLOAT;if(s===Mc)return a.HALF_FLOAT;if(s===i3)return a.ALPHA;if(s===a3)return a.RGB;if(s===ha)return a.RGBA;if(s===r3)return a.LUMINANCE;if(s===s3)return a.LUMINANCE_ALPHA;if(s===mc)return a.DEPTH_COMPONENT;if(s===gc)return a.DEPTH_STENCIL;if(s===o3)return a.RED;if(s===rm)return a.RED_INTEGER;if(s===l3)return a.RG;if(s===sm)return a.RG_INTEGER;if(s===om)return a.RGBA_INTEGER;if(s===Tf||s===bf||s===Af||s===Cf)if(h===$e)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Tf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Af)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Cf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Tf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Af)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Cf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Mp||s===Ep||s===Tp||s===bp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Mp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ep)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Tp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===bp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ap||s===Cp||s===wp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Ap||s===Cp)return h===$e?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===wp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Rp||s===Dp||s===Lp||s===Up||s===Np||s===Op||s===Pp||s===zp||s===Bp||s===Ip||s===Fp||s===Hp||s===Vp||s===Gp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Rp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Dp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Lp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Up)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Np)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Op)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Pp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===zp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Bp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ip)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Fp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Hp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Vp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Gp)return h===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wf||s===kp||s===qp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===wf)return h===$e?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===kp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===qp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===c3||s===Xp||s===Wp||s===Yp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===wf)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Xp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Wp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pc?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:i}}const xA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yA=`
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

}`;class SA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Jn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ur({vertexShader:xA,fragmentShader:yA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Da(new Ac(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MA extends sl{constructor(t,i){super();const s=this;let l=null,c=1,h=null,f="local-floor",p=1,g=null,v=null,m=null,_=null,x=null,E=null;const T=new SA,M=i.getContextAttributes();let S=null,R=null;const C=[],b=[],z=new Ee;let I=null;const w=new ca;w.viewport=new xn;const V=new ca;V.viewport=new xn;const N=[w,V],D=new GE;let q=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let j=C[U];return j===void 0&&(j=new Y0,C[U]=j),j.getTargetRaySpace()},this.getControllerGrip=function(U){let j=C[U];return j===void 0&&(j=new Y0,C[U]=j),j.getGripSpace()},this.getHand=function(U){let j=C[U];return j===void 0&&(j=new Y0,C[U]=j),j.getHandSpace()};function W(U){const j=b.indexOf(U.inputSource);if(j===-1)return;const yt=C[j];yt!==void 0&&(yt.update(U.inputSource,U.frame,g||h),yt.dispatchEvent({type:U.type,data:U.inputSource}))}function K(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",K),l.removeEventListener("inputsourceschange",X);for(let U=0;U<C.length;U++){const j=b[U];j!==null&&(b[U]=null,C[U].disconnect(j))}q=null,ct=null,T.reset(),t.setRenderTarget(S),x=null,_=null,m=null,l=null,R=null,Zt.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){c=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){f=U,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(S=t.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",K),l.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(z),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,mt=null,Rt=null;M.depth&&(Rt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,yt=M.stencil?gc:mc,mt=M.stencil?pc:Fs);const Yt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:c};m=new XRWebGLBinding(l,i),_=m.createProjectionLayer(Yt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),R=new Hs(_.textureWidth,_.textureHeight,{format:ha,type:lr,depthTexture:new E3(_.textureWidth,_.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,yt),l.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),R=new Hs(x.framebufferWidth,x.framebufferHeight,{format:ha,type:lr,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(f),Zt.setContext(l),Zt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function X(U){for(let j=0;j<U.removed.length;j++){const yt=U.removed[j],mt=b.indexOf(yt);mt>=0&&(b[mt]=null,C[mt].disconnect(yt))}for(let j=0;j<U.added.length;j++){const yt=U.added[j];let mt=b.indexOf(yt);if(mt===-1){for(let Yt=0;Yt<C.length;Yt++)if(Yt>=b.length){b.push(yt),mt=Yt;break}else if(b[Yt]===null){b[Yt]=yt,mt=Yt;break}if(mt===-1)break}const Rt=C[mt];Rt&&Rt.connect(yt)}}const B=new ut,F=new ut;function P(U,j,yt){B.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(yt.matrixWorld);const mt=B.distanceTo(F),Rt=j.projectionMatrix.elements,Yt=yt.projectionMatrix.elements,zt=Rt[14]/(Rt[10]-1),Nt=Rt[14]/(Rt[10]+1),qt=(Rt[9]+1)/Rt[5],de=(Rt[9]-1)/Rt[5],Z=(Rt[8]-1)/Rt[0],Bn=(Yt[8]+1)/Yt[0],pe=zt*Z,ie=zt*Bn,Ot=mt/(-Z+Bn),Le=Ot*-Z;if(j.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Le),U.translateZ(Ot),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Rt[10]===-1)U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Kt=zt+Ot,H=Nt+Ot,L=pe-Le,ot=ie+(mt-Le),Mt=qt*Nt/H*Kt,At=de*Nt/H*Kt;U.projectionMatrix.makePerspective(L,ot,Mt,At,Kt,H),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function k(U,j){j===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(j.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let j=U.near,yt=U.far;T.texture!==null&&(T.depthNear>0&&(j=T.depthNear),T.depthFar>0&&(yt=T.depthFar)),D.near=V.near=w.near=j,D.far=V.far=w.far=yt,(q!==D.near||ct!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,ct=D.far),w.layers.mask=U.layers.mask|2,V.layers.mask=U.layers.mask|4,D.layers.mask=w.layers.mask|V.layers.mask;const mt=U.parent,Rt=D.cameras;k(D,mt);for(let Yt=0;Yt<Rt.length;Yt++)k(Rt[Yt],mt);Rt.length===2?P(D,w,V):D.projectionMatrix.copy(w.projectionMatrix),at(U,D,mt)};function at(U,j,yt){yt===null?U.matrix.copy(j.matrixWorld):(U.matrix.copy(yt.matrixWorld),U.matrix.invert(),U.matrix.multiply(j.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(j.projectionMatrix),U.projectionMatrixInverse.copy(j.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=vc*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(U){p=U,_!==null&&(_.fixedFoveation=U),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=U)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(D)};let ht=null;function Et(U,j){if(v=j.getViewerPose(g||h),E=j,v!==null){const yt=v.views;x!==null&&(t.setRenderTargetFramebuffer(R,x.framebuffer),t.setRenderTarget(R));let mt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,mt=!0);for(let zt=0;zt<yt.length;zt++){const Nt=yt[zt];let qt=null;if(x!==null)qt=x.getViewport(Nt);else{const Z=m.getViewSubImage(_,Nt);qt=Z.viewport,zt===0&&(t.setRenderTargetTextures(R,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(R))}let de=N[zt];de===void 0&&(de=new ca,de.layers.enable(zt),de.viewport=new xn,N[zt]=de),de.matrix.fromArray(Nt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Nt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(qt.x,qt.y,qt.width,qt.height),zt===0&&(D.matrix.copy(de.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),mt===!0&&D.cameras.push(de)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const zt=m.getDepthInformation(yt[0]);zt&&zt.isValid&&zt.texture&&T.init(t,zt,l.renderState)}}for(let yt=0;yt<C.length;yt++){const mt=b[yt],Rt=C[yt];mt!==null&&Rt!==void 0&&Rt.update(mt,j,g||h)}ht&&ht(U,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),E=null}const Zt=new b3;Zt.setAnimationLoop(Et),this.setAnimationLoop=function(U){ht=U},this.dispose=function(){}}}const Ds=new cr,EA=new Cn;function TA(a,t){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,_3(a)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,R,C,b){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),m(M,S)):S.isMeshPhongMaterial?(c(M,S),v(M,S)):S.isMeshStandardMaterial?(c(M,S),_(M,S),S.isMeshPhysicalMaterial&&x(M,S,b)):S.isMeshMatcapMaterial?(c(M,S),E(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),T(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&f(M,S)):S.isPointsMaterial?p(M,S,R,C):S.isSpriteMaterial?g(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===Ci&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===Ci&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const R=t.get(S),C=R.envMap,b=R.envMapRotation;C&&(M.envMap.value=C,Ds.copy(b),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),M.envMapRotation.value.setFromMatrix4(EA.makeRotationFromEuler(Ds)),M.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function f(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,R,C){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*R,M.scale.value=C*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function v(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function m(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function x(M,S,R){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Ci&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=R.texture,M.transmissionSamplerSize.value.set(R.width,R.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function T(M,S){const R=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(R.matrixWorld),M.nearDistance.value=R.shadow.camera.near,M.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function bA(a,t,i,s){let l={},c={},h=[];const f=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,C){const b=C.program;s.uniformBlockBinding(R,b)}function g(R,C){let b=l[R.id];b===void 0&&(E(R),b=v(R),l[R.id]=b,R.addEventListener("dispose",M));const z=C.program;s.updateUBOMapping(R,z);const I=t.render.frame;c[R.id]!==I&&(_(R),c[R.id]=I)}function v(R){const C=m();R.__bindingPointIndex=C;const b=a.createBuffer(),z=R.__size,I=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,b),a.bufferData(a.UNIFORM_BUFFER,z,I),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,C,b),b}function m(){for(let R=0;R<f;R++)if(h.indexOf(R)===-1)return h.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(R){const C=l[R.id],b=R.uniforms,z=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,C);for(let I=0,w=b.length;I<w;I++){const V=Array.isArray(b[I])?b[I]:[b[I]];for(let N=0,D=V.length;N<D;N++){const q=V[N];if(x(q,I,N,z)===!0){const ct=q.__offset,W=Array.isArray(q.value)?q.value:[q.value];let K=0;for(let X=0;X<W.length;X++){const B=W[X],F=T(B);typeof B=="number"||typeof B=="boolean"?(q.__data[0]=B,a.bufferSubData(a.UNIFORM_BUFFER,ct+K,q.__data)):B.isMatrix3?(q.__data[0]=B.elements[0],q.__data[1]=B.elements[1],q.__data[2]=B.elements[2],q.__data[3]=0,q.__data[4]=B.elements[3],q.__data[5]=B.elements[4],q.__data[6]=B.elements[5],q.__data[7]=0,q.__data[8]=B.elements[6],q.__data[9]=B.elements[7],q.__data[10]=B.elements[8],q.__data[11]=0):(B.toArray(q.__data,K),K+=F.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,ct,q.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function x(R,C,b,z){const I=R.value,w=C+"_"+b;if(z[w]===void 0)return typeof I=="number"||typeof I=="boolean"?z[w]=I:z[w]=I.clone(),!0;{const V=z[w];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return z[w]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function E(R){const C=R.uniforms;let b=0;const z=16;for(let w=0,V=C.length;w<V;w++){const N=Array.isArray(C[w])?C[w]:[C[w]];for(let D=0,q=N.length;D<q;D++){const ct=N[D],W=Array.isArray(ct.value)?ct.value:[ct.value];for(let K=0,X=W.length;K<X;K++){const B=W[K],F=T(B),P=b%z,k=P%F.boundary,at=P+k;b+=k,at!==0&&z-at<F.storage&&(b+=z-at),ct.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=b,b+=F.storage}}}const I=b%z;return I>0&&(b+=z-I),R.__size=b,R.__cache={},this}function T(R){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function M(R){const C=R.target;C.removeEventListener("dispose",M);const b=h.indexOf(C.__bindingPointIndex);h.splice(b,1),a.deleteBuffer(l[C.id]),delete l[C.id],delete c[C.id]}function S(){for(const R in l)a.deleteBuffer(l[R]);h=[],l={},c={}}return{bind:p,update:g,dispose:S}}class AA{constructor(t={}){const{canvas:i=eE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=h;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,S=null;const R=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let z=!1;this._outputColorSpace=bn;let I=0,w=0,V=null,N=-1,D=null;const q=new xn,ct=new xn;let W=null;const K=new en(0);let X=0,B=i.width,F=i.height,P=1,k=null,at=null;const ht=new xn(0,0,B,F),Et=new xn(0,0,B,F);let Zt=!1;const U=new S3;let j=!1,yt=!1;const mt=new Cn,Rt=new Cn,Yt=new ut,zt=new xn,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function de(){return V===null?P:1}let Z=s;function Bn(O,nt){return i.getContext(O,nt)}try{const O={alpha:!0,depth:l,stencil:c,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${em}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",kt,!1),Z===null){const nt="webgl2";if(Z=Bn(nt,O),Z===null)throw Bn(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let pe,ie,Ot,Le,Kt,H,L,ot,Mt,At,St,Jt,Ft,Vt,Ce,wt,jt,se,le,Wt,be,ve,Ke,Q;function Gt(){pe=new zb(Z),pe.init(),ve=new _A(Z,pe),ie=new Rb(Z,pe,t,ve),Ot=new gA(Z,pe),ie.reverseDepthBuffer&&_&&Ot.buffers.depth.setReversed(!0),Le=new Fb(Z),Kt=new iA,H=new vA(Z,pe,Ot,Kt,ie,ve,Le),L=new Lb(b),ot=new Pb(b),Mt=new XE(Z),Ke=new Cb(Z,Mt),At=new Bb(Z,Mt,Le,Ke),St=new Vb(Z,At,Mt,Le),le=new Hb(Z,ie,H),wt=new Db(Kt),Jt=new nA(b,L,ot,pe,ie,Ke,wt),Ft=new TA(b,Kt),Vt=new rA,Ce=new fA(pe),se=new Ab(b,L,ot,Ot,St,x,p),jt=new pA(b,St,ie),Q=new bA(Z,Le,ie,Ot),Wt=new wb(Z,pe,Le),be=new Ib(Z,pe,Le),Le.programs=Jt.programs,b.capabilities=ie,b.extensions=pe,b.properties=Kt,b.renderLists=Vt,b.shadowMap=jt,b.state=Ot,b.info=Le}Gt();const gt=new MA(b,Z);this.xr=gt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const O=pe.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=pe.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(O){O!==void 0&&(P=O,this.setSize(B,F,!1))},this.getSize=function(O){return O.set(B,F)},this.setSize=function(O,nt,ft=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=O,F=nt,i.width=Math.floor(O*P),i.height=Math.floor(nt*P),ft===!0&&(i.style.width=O+"px",i.style.height=nt+"px"),this.setViewport(0,0,O,nt)},this.getDrawingBufferSize=function(O){return O.set(B*P,F*P).floor()},this.setDrawingBufferSize=function(O,nt,ft){B=O,F=nt,P=ft,i.width=Math.floor(O*ft),i.height=Math.floor(nt*ft),this.setViewport(0,0,O,nt)},this.getCurrentViewport=function(O){return O.copy(q)},this.getViewport=function(O){return O.copy(ht)},this.setViewport=function(O,nt,ft,dt){O.isVector4?ht.set(O.x,O.y,O.z,O.w):ht.set(O,nt,ft,dt),Ot.viewport(q.copy(ht).multiplyScalar(P).round())},this.getScissor=function(O){return O.copy(Et)},this.setScissor=function(O,nt,ft,dt){O.isVector4?Et.set(O.x,O.y,O.z,O.w):Et.set(O,nt,ft,dt),Ot.scissor(ct.copy(Et).multiplyScalar(P).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(O){Ot.setScissorTest(Zt=O)},this.setOpaqueSort=function(O){k=O},this.setTransparentSort=function(O){at=O},this.getClearColor=function(O){return O.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(O=!0,nt=!0,ft=!0){let dt=0;if(O){let it=!1;if(V!==null){const Ct=V.texture.format;it=Ct===om||Ct===sm||Ct===rm}if(it){const Ct=V.texture.type,Lt=Ct===lr||Ct===Fs||Ct===dc||Ct===pc||Ct===im||Ct===am,Dt=se.getClearColor(),Bt=se.getClearAlpha(),ae=Dt.r,ce=Dt.g,ne=Dt.b;Lt?(E[0]=ae,E[1]=ce,E[2]=ne,E[3]=Bt,Z.clearBufferuiv(Z.COLOR,0,E)):(T[0]=ae,T[1]=ce,T[2]=ne,T[3]=Bt,Z.clearBufferiv(Z.COLOR,0,T))}else dt|=Z.COLOR_BUFFER_BIT}nt&&(dt|=Z.DEPTH_BUFFER_BIT),ft&&(dt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),se.dispose(),Vt.dispose(),Ce.dispose(),Kt.dispose(),L.dispose(),ot.dispose(),St.dispose(),Ke.dispose(),Q.dispose(),Jt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",oi),gt.removeEventListener("sessionend",Cc),Oa.stop()};function Tt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const O=Le.autoReset,nt=jt.enabled,ft=jt.autoUpdate,dt=jt.needsUpdate,it=jt.type;Gt(),Le.autoReset=O,jt.enabled=nt,jt.autoUpdate=ft,jt.needsUpdate=dt,jt.type=it}function kt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function me(O){const nt=O.target;nt.removeEventListener("dispose",me),hn(nt)}function hn(O){qn(O),Kt.remove(O)}function qn(O){const nt=Kt.get(O).programs;nt!==void 0&&(nt.forEach(function(ft){Jt.releaseProgram(ft)}),O.isShaderMaterial&&Jt.releaseShaderCache(O))}this.renderBufferDirect=function(O,nt,ft,dt,it,Ct){nt===null&&(nt=Nt);const Lt=it.isMesh&&it.matrixWorld.determinant()<0,Dt=Wf(O,nt,ft,dt,it);Ot.setMaterial(dt,Lt);let Bt=ft.index,ae=1;if(dt.wireframe===!0){if(Bt=At.getWireframeAttribute(ft),Bt===void 0)return;ae=2}const ce=ft.drawRange,ne=ft.attributes.position;let ze=ce.start*ae,Fe=(ce.start+ce.count)*ae;Ct!==null&&(ze=Math.max(ze,Ct.start*ae),Fe=Math.min(Fe,(Ct.start+Ct.count)*ae)),Bt!==null?(ze=Math.max(ze,0),Fe=Math.min(Fe,Bt.count)):ne!=null&&(ze=Math.max(ze,0),Fe=Math.min(Fe,ne.count));const sn=Fe-ze;if(sn<0||sn===1/0)return;Ke.setup(it,dt,Dt,ft,Bt);let nn,we=Wt;if(Bt!==null&&(nn=Mt.get(Bt),we=be,we.setIndex(nn)),it.isMesh)dt.wireframe===!0?(Ot.setLineWidth(dt.wireframeLinewidth*de()),we.setMode(Z.LINES)):we.setMode(Z.TRIANGLES);else if(it.isLine){let $t=dt.linewidth;$t===void 0&&($t=1),Ot.setLineWidth($t*de()),it.isLineSegments?we.setMode(Z.LINES):it.isLineLoop?we.setMode(Z.LINE_LOOP):we.setMode(Z.LINE_STRIP)}else it.isPoints?we.setMode(Z.POINTS):it.isSprite&&we.setMode(Z.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Rf("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))we.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const $t=it._multiDrawStarts,dn=it._multiDrawCounts,Ue=it._multiDrawCount,Wn=Bt?Mt.get(Bt).bytesPerElement:1,fn=Kt.get(dt).currentProgram.getUniforms();for(let li=0;li<Ue;li++)fn.setValue(Z,"_gl_DrawID",li),we.render($t[li]/Wn,dn[li])}else if(it.isInstancedMesh)we.renderInstances(ze,sn,it.count);else if(ft.isInstancedBufferGeometry){const $t=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,dn=Math.min(ft.instanceCount,$t);we.renderInstances(ze,sn,dn)}else we.render(ze,sn)};function Pe(O,nt,ft){O.transparent===!0&&O.side===ar&&O.forceSinglePass===!1?(O.side=Ci,O.needsUpdate=!0,za(O,nt,ft),O.side=$r,O.needsUpdate=!0,za(O,nt,ft),O.side=ar):za(O,nt,ft)}this.compile=function(O,nt,ft=null){ft===null&&(ft=O),S=Ce.get(ft),S.init(nt),C.push(S),ft.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),O!==ft&&O.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights();const dt=new Set;return O.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Ct=it.material;if(Ct)if(Array.isArray(Ct))for(let Lt=0;Lt<Ct.length;Lt++){const Dt=Ct[Lt];Pe(Dt,ft,it),dt.add(Dt)}else Pe(Ct,ft,it),dt.add(Ct)}),S=C.pop(),dt},this.compileAsync=function(O,nt,ft=null){const dt=this.compile(O,nt,ft);return new Promise(it=>{function Ct(){if(dt.forEach(function(Lt){Kt.get(Lt).currentProgram.isReady()&&dt.delete(Lt)}),dt.size===0){it(O);return}setTimeout(Ct,10)}pe.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let un=null;function Xn(O){un&&un(O)}function oi(){Oa.stop()}function Cc(){Oa.start()}const Oa=new b3;Oa.setAnimationLoop(Xn),typeof self<"u"&&Oa.setContext(self),this.setAnimationLoop=function(O){un=O,gt.setAnimationLoop(O),O===null?Oa.stop():Oa.start()},gt.addEventListener("sessionstart",oi),gt.addEventListener("sessionend",Cc),this.render=function(O,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(nt),nt=gt.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,nt,V),S=Ce.get(O,C.length),S.init(nt),C.push(S),Rt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),U.setFromProjectionMatrix(Rt),yt=this.localClippingEnabled,j=wt.init(this.clippingPlanes,yt),M=Vt.get(O,R.length),M.init(),R.push(M),gt.enabled===!0&&gt.isPresenting===!0){const Ct=b.xr.getDepthSensingMesh();Ct!==null&&cl(Ct,nt,-1/0,b.sortObjects)}cl(O,nt,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(k,at),qt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,qt&&se.addToRenderList(M,O),this.info.render.frame++,j===!0&&wt.beginShadows();const ft=S.state.shadowsArray;jt.render(ft,O,nt),j===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=M.opaque,it=M.transmissive;if(S.setupLights(),nt.isArrayCamera){const Ct=nt.cameras;if(it.length>0)for(let Lt=0,Dt=Ct.length;Lt<Dt;Lt++){const Bt=Ct[Lt];ns(dt,it,O,Bt)}qt&&se.render(O);for(let Lt=0,Dt=Ct.length;Lt<Dt;Lt++){const Bt=Ct[Lt];es(M,O,Bt,Bt.viewport)}}else it.length>0&&ns(dt,it,O,nt),qt&&se.render(O),es(M,O,nt);V!==null&&w===0&&(H.updateMultisampleRenderTarget(V),H.updateRenderTargetMipmap(V)),O.isScene===!0&&O.onAfterRender(b,O,nt),Ke.resetDefaultState(),N=-1,D=null,C.pop(),C.length>0?(S=C[C.length-1],j===!0&&wt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?M=R[R.length-1]:M=null};function cl(O,nt,ft,dt){if(O.visible===!1)return;if(O.layers.test(nt.layers)){if(O.isGroup)ft=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(nt);else if(O.isLight)S.pushLight(O),O.castShadow&&S.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||U.intersectsSprite(O)){dt&&zt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Rt);const Lt=St.update(O),Dt=O.material;Dt.visible&&M.push(O,Lt,Dt,ft,zt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||U.intersectsObject(O))){const Lt=St.update(O),Dt=O.material;if(dt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),zt.copy(O.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),zt.copy(Lt.boundingSphere.center)),zt.applyMatrix4(O.matrixWorld).applyMatrix4(Rt)),Array.isArray(Dt)){const Bt=Lt.groups;for(let ae=0,ce=Bt.length;ae<ce;ae++){const ne=Bt[ae],ze=Dt[ne.materialIndex];ze&&ze.visible&&M.push(O,Lt,ze,ft,zt.z,ne)}}else Dt.visible&&M.push(O,Lt,Dt,ft,zt.z,null)}}const Ct=O.children;for(let Lt=0,Dt=Ct.length;Lt<Dt;Lt++)cl(Ct[Lt],nt,ft,dt)}function es(O,nt,ft,dt){const it=O.opaque,Ct=O.transmissive,Lt=O.transparent;S.setupLightsView(ft),j===!0&&wt.setGlobalState(b.clippingPlanes,ft),dt&&Ot.viewport(q.copy(dt)),it.length>0&&Pa(it,nt,ft),Ct.length>0&&Pa(Ct,nt,ft),Lt.length>0&&Pa(Lt,nt,ft),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function ns(O,nt,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[dt.id]===void 0&&(S.state.transmissionRenderTarget[dt.id]=new Hs(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Mc:lr,minFilter:Ra,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));const Ct=S.state.transmissionRenderTarget[dt.id],Lt=dt.viewport||q;Ct.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);const Dt=b.getRenderTarget();b.setRenderTarget(Ct),b.getClearColor(K),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),qt&&se.render(ft);const Bt=b.toneMapping;b.toneMapping=Qr;const ae=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),S.setupLightsView(dt),j===!0&&wt.setGlobalState(b.clippingPlanes,dt),Pa(O,ft,dt),H.updateMultisampleRenderTarget(Ct),H.updateRenderTargetMipmap(Ct),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ne=0,ze=nt.length;ne<ze;ne++){const Fe=nt[ne],sn=Fe.object,nn=Fe.geometry,we=Fe.material,$t=Fe.group;if(we.side===ar&&sn.layers.test(dt.layers)){const dn=we.side;we.side=Ci,we.needsUpdate=!0,pa(sn,ft,dt,nn,we,$t),we.side=dn,we.needsUpdate=!0,ce=!0}}ce===!0&&(H.updateMultisampleRenderTarget(Ct),H.updateRenderTargetMipmap(Ct))}b.setRenderTarget(Dt),b.setClearColor(K,X),ae!==void 0&&(dt.viewport=ae),b.toneMapping=Bt}function Pa(O,nt,ft){const dt=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,Ct=O.length;it<Ct;it++){const Lt=O[it],Dt=Lt.object,Bt=Lt.geometry,ae=Lt.group;let ce=Lt.material;ce.allowOverride===!0&&dt!==null&&(ce=dt),Dt.layers.test(ft.layers)&&pa(Dt,nt,ft,Bt,ce,ae)}}function pa(O,nt,ft,dt,it,Ct){O.onBeforeRender(b,nt,ft,dt,it,Ct),O.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),it.onBeforeRender(b,nt,ft,dt,O,Ct),it.transparent===!0&&it.side===ar&&it.forceSinglePass===!1?(it.side=Ci,it.needsUpdate=!0,b.renderBufferDirect(ft,nt,dt,it,O,Ct),it.side=$r,it.needsUpdate=!0,b.renderBufferDirect(ft,nt,dt,it,O,Ct),it.side=ar):b.renderBufferDirect(ft,nt,dt,it,O,Ct),O.onAfterRender(b,nt,ft,dt,it,Ct)}function za(O,nt,ft){nt.isScene!==!0&&(nt=Nt);const dt=Kt.get(O),it=S.state.lights,Ct=S.state.shadowsArray,Lt=it.state.version,Dt=Jt.getParameters(O,it.state,Ct,nt,ft),Bt=Jt.getProgramCacheKey(Dt);let ae=dt.programs;dt.environment=O.isMeshStandardMaterial?nt.environment:null,dt.fog=nt.fog,dt.envMap=(O.isMeshStandardMaterial?ot:L).get(O.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&O.envMap===null?nt.environmentRotation:O.envMapRotation,ae===void 0&&(O.addEventListener("dispose",me),ae=new Map,dt.programs=ae);let ce=ae.get(Bt);if(ce!==void 0){if(dt.currentProgram===ce&&dt.lightsStateVersion===Lt)return ul(O,Dt),ce}else Dt.uniforms=Jt.getUniforms(O),O.onBeforeCompile(Dt,b),ce=Jt.acquireProgram(Dt,Bt),ae.set(Bt,ce),dt.uniforms=Dt.uniforms;const ne=dt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ne.clippingPlanes=wt.uniform),ul(O,Dt),dt.needsLights=fl(O),dt.lightsStateVersion=Lt,dt.needsLights&&(ne.ambientLightColor.value=it.state.ambient,ne.lightProbe.value=it.state.probe,ne.directionalLights.value=it.state.directional,ne.directionalLightShadows.value=it.state.directionalShadow,ne.spotLights.value=it.state.spot,ne.spotLightShadows.value=it.state.spotShadow,ne.rectAreaLights.value=it.state.rectArea,ne.ltc_1.value=it.state.rectAreaLTC1,ne.ltc_2.value=it.state.rectAreaLTC2,ne.pointLights.value=it.state.point,ne.pointLightShadows.value=it.state.pointShadow,ne.hemisphereLights.value=it.state.hemi,ne.directionalShadowMap.value=it.state.directionalShadowMap,ne.directionalShadowMatrix.value=it.state.directionalShadowMatrix,ne.spotShadowMap.value=it.state.spotShadowMap,ne.spotLightMatrix.value=it.state.spotLightMatrix,ne.spotLightMap.value=it.state.spotLightMap,ne.pointShadowMap.value=it.state.pointShadowMap,ne.pointShadowMatrix.value=it.state.pointShadowMatrix),dt.currentProgram=ce,dt.uniformsList=null,ce}function fr(O){if(O.uniformsList===null){const nt=O.currentProgram.getUniforms();O.uniformsList=Df.seqWithValue(nt.seq,O.uniforms)}return O.uniformsList}function ul(O,nt){const ft=Kt.get(O);ft.outputColorSpace=nt.outputColorSpace,ft.batching=nt.batching,ft.batchingColor=nt.batchingColor,ft.instancing=nt.instancing,ft.instancingColor=nt.instancingColor,ft.instancingMorph=nt.instancingMorph,ft.skinning=nt.skinning,ft.morphTargets=nt.morphTargets,ft.morphNormals=nt.morphNormals,ft.morphColors=nt.morphColors,ft.morphTargetsCount=nt.morphTargetsCount,ft.numClippingPlanes=nt.numClippingPlanes,ft.numIntersection=nt.numClipIntersection,ft.vertexAlphas=nt.vertexAlphas,ft.vertexTangents=nt.vertexTangents,ft.toneMapping=nt.toneMapping}function Wf(O,nt,ft,dt,it){nt.isScene!==!0&&(nt=Nt),H.resetTextureUnits();const Ct=nt.fog,Lt=dt.isMeshStandardMaterial?nt.environment:null,Dt=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:il,Bt=(dt.isMeshStandardMaterial?ot:L).get(dt.envMap||Lt),ae=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ce=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ne=!!ft.morphAttributes.position,ze=!!ft.morphAttributes.normal,Fe=!!ft.morphAttributes.color;let sn=Qr;dt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(sn=b.toneMapping);const nn=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,we=nn!==void 0?nn.length:0,$t=Kt.get(dt),dn=S.state.lights;if(j===!0&&(yt===!0||O!==D)){const $n=O===D&&dt.id===N;wt.setState(dt,O,$n)}let Ue=!1;dt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==dn.state.version||$t.outputColorSpace!==Dt||it.isBatchedMesh&&$t.batching===!1||!it.isBatchedMesh&&$t.batching===!0||it.isBatchedMesh&&$t.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&$t.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&$t.instancing===!1||!it.isInstancedMesh&&$t.instancing===!0||it.isSkinnedMesh&&$t.skinning===!1||!it.isSkinnedMesh&&$t.skinning===!0||it.isInstancedMesh&&$t.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&$t.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&$t.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&$t.instancingMorph===!1&&it.morphTexture!==null||$t.envMap!==Bt||dt.fog===!0&&$t.fog!==Ct||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==wt.numPlanes||$t.numIntersection!==wt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ce||$t.morphTargets!==ne||$t.morphNormals!==ze||$t.morphColors!==Fe||$t.toneMapping!==sn||$t.morphTargetsCount!==we)&&(Ue=!0):(Ue=!0,$t.__version=dt.version);let Wn=$t.currentProgram;Ue===!0&&(Wn=za(dt,nt,it));let fn=!1,li=!1,hr=!1;const an=Wn.getUniforms(),wn=$t.uniforms;if(Ot.useProgram(Wn.program)&&(fn=!0,li=!0,hr=!0),dt.id!==N&&(N=dt.id,li=!0),fn||D!==O){Ot.buffers.depth.getReversed()?(mt.copy(O.projectionMatrix),iE(mt),aE(mt),an.setValue(Z,"projectionMatrix",mt)):an.setValue(Z,"projectionMatrix",O.projectionMatrix),an.setValue(Z,"viewMatrix",O.matrixWorldInverse);const ti=an.map.cameraPosition;ti!==void 0&&ti.setValue(Z,Yt.setFromMatrixPosition(O.matrixWorld)),ie.logarithmicDepthBuffer&&an.setValue(Z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&an.setValue(Z,"isOrthographic",O.isOrthographicCamera===!0),D!==O&&(D=O,li=!0,hr=!0)}if(it.isSkinnedMesh){an.setOptional(Z,it,"bindMatrix"),an.setOptional(Z,it,"bindMatrixInverse");const $n=it.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),an.setValue(Z,"boneTexture",$n.boneTexture,H))}it.isBatchedMesh&&(an.setOptional(Z,it,"batchingTexture"),an.setValue(Z,"batchingTexture",it._matricesTexture,H),an.setOptional(Z,it,"batchingIdTexture"),an.setValue(Z,"batchingIdTexture",it._indirectTexture,H),an.setOptional(Z,it,"batchingColorTexture"),it._colorsTexture!==null&&an.setValue(Z,"batchingColorTexture",it._colorsTexture,H));const In=ft.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&le.update(it,ft,Wn),(li||$t.receiveShadow!==it.receiveShadow)&&($t.receiveShadow=it.receiveShadow,an.setValue(Z,"receiveShadow",it.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(wn.envMap.value=Bt,wn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&nt.environment!==null&&(wn.envMapIntensity.value=nt.environmentIntensity),li&&(an.setValue(Z,"toneMappingExposure",b.toneMappingExposure),$t.needsLights&&wc(wn,hr),Ct&&dt.fog===!0&&Ft.refreshFogUniforms(wn,Ct),Ft.refreshMaterialUniforms(wn,dt,P,F,S.state.transmissionRenderTarget[O.id]),Df.upload(Z,fr($t),wn,H)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Df.upload(Z,fr($t),wn,H),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&an.setValue(Z,"center",it.center),an.setValue(Z,"modelViewMatrix",it.modelViewMatrix),an.setValue(Z,"normalMatrix",it.normalMatrix),an.setValue(Z,"modelMatrix",it.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const $n=dt.uniformsGroups;for(let ti=0,ks=$n.length;ti<ks;ti++){const Ba=$n[ti];Q.update(Ba,Wn),Q.bind(Ba,Wn)}}return Wn}function wc(O,nt){O.ambientLightColor.needsUpdate=nt,O.lightProbe.needsUpdate=nt,O.directionalLights.needsUpdate=nt,O.directionalLightShadows.needsUpdate=nt,O.pointLights.needsUpdate=nt,O.pointLightShadows.needsUpdate=nt,O.spotLights.needsUpdate=nt,O.spotLightShadows.needsUpdate=nt,O.rectAreaLights.needsUpdate=nt,O.hemisphereLights.needsUpdate=nt}function fl(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(O,nt,ft){const dt=Kt.get(O);dt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Kt.get(O.texture).__webglTexture=nt,Kt.get(O.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,nt){const ft=Kt.get(O);ft.__webglFramebuffer=nt,ft.__useDefaultFramebuffer=nt===void 0};const is=Z.createFramebuffer();this.setRenderTarget=function(O,nt=0,ft=0){V=O,I=nt,w=ft;let dt=!0,it=null,Ct=!1,Lt=!1;if(O){const Bt=Kt.get(O);if(Bt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(Z.FRAMEBUFFER,null),dt=!1;else if(Bt.__webglFramebuffer===void 0)H.setupRenderTarget(O);else if(Bt.__hasExternalTextures)H.rebindTextures(O,Kt.get(O.texture).__webglTexture,Kt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const ne=O.depthTexture;if(Bt.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(O.width!==ne.image.width||O.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(O)}}const ae=O.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Lt=!0);const ce=Kt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ce[nt])?it=ce[nt][ft]:it=ce[nt],Ct=!0):O.samples>0&&H.useMultisampledRTT(O)===!1?it=Kt.get(O).__webglMultisampledFramebuffer:Array.isArray(ce)?it=ce[ft]:it=ce,q.copy(O.viewport),ct.copy(O.scissor),W=O.scissorTest}else q.copy(ht).multiplyScalar(P).floor(),ct.copy(Et).multiplyScalar(P).floor(),W=Zt;if(ft!==0&&(it=is),Ot.bindFramebuffer(Z.FRAMEBUFFER,it)&&dt&&Ot.drawBuffers(O,it),Ot.viewport(q),Ot.scissor(ct),Ot.setScissorTest(W),Ct){const Bt=Kt.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt.__webglTexture,ft)}else if(Lt){const Bt=Kt.get(O.texture),ae=nt;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Bt.__webglTexture,ft,ae)}else if(O!==null&&ft!==0){const Bt=Kt.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Bt.__webglTexture,ft)}N=-1},this.readRenderTargetPixels=function(O,nt,ft,dt,it,Ct,Lt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){Ot.bindFramebuffer(Z.FRAMEBUFFER,Dt);try{const Bt=O.texture,ae=Bt.format,ce=Bt.type;if(!ie.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=O.width-dt&&ft>=0&&ft<=O.height-it&&Z.readPixels(nt,ft,dt,it,ve.convert(ae),ve.convert(ce),Ct)}finally{const Bt=V!==null?Kt.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(Z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(O,nt,ft,dt,it,Ct,Lt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt)if(nt>=0&&nt<=O.width-dt&&ft>=0&&ft<=O.height-it){Ot.bindFramebuffer(Z.FRAMEBUFFER,Dt);const Bt=O.texture,ae=Bt.format,ce=Bt.type;if(!ie.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ne),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ct.byteLength,Z.STREAM_READ),Z.readPixels(nt,ft,dt,it,ve.convert(ae),ve.convert(ce),0);const ze=V!==null?Kt.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(Z.FRAMEBUFFER,ze);const Fe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await nE(Z,Fe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ne),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ct),Z.deleteBuffer(ne),Z.deleteSync(Fe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,nt=null,ft=0){const dt=Math.pow(2,-ft),it=Math.floor(O.image.width*dt),Ct=Math.floor(O.image.height*dt),Lt=nt!==null?nt.x:0,Dt=nt!==null?nt.y:0;H.setTexture2D(O,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ft,0,0,Lt,Dt,it,Ct),Ot.unbindTexture()};const Yf=Z.createFramebuffer(),Rc=Z.createFramebuffer();this.copyTextureToTexture=function(O,nt,ft=null,dt=null,it=0,Ct=null){Ct===null&&(it!==0?(Rf("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=it,it=0):Ct=0);let Lt,Dt,Bt,ae,ce,ne,ze,Fe,sn;const nn=O.isCompressedTexture?O.mipmaps[Ct]:O.image;if(ft!==null)Lt=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Bt=ft.isBox3?ft.max.z-ft.min.z:1,ae=ft.min.x,ce=ft.min.y,ne=ft.isBox3?ft.min.z:0;else{const In=Math.pow(2,-it);Lt=Math.floor(nn.width*In),Dt=Math.floor(nn.height*In),O.isDataArrayTexture?Bt=nn.depth:O.isData3DTexture?Bt=Math.floor(nn.depth*In):Bt=1,ae=0,ce=0,ne=0}dt!==null?(ze=dt.x,Fe=dt.y,sn=dt.z):(ze=0,Fe=0,sn=0);const we=ve.convert(nt.format),$t=ve.convert(nt.type);let dn;nt.isData3DTexture?(H.setTexture3D(nt,0),dn=Z.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(H.setTexture2DArray(nt,0),dn=Z.TEXTURE_2D_ARRAY):(H.setTexture2D(nt,0),dn=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,nt.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,nt.unpackAlignment);const Ue=Z.getParameter(Z.UNPACK_ROW_LENGTH),Wn=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),fn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),li=Z.getParameter(Z.UNPACK_SKIP_ROWS),hr=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,nn.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,nn.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,ae),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ce),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ne);const an=O.isDataArrayTexture||O.isData3DTexture,wn=nt.isDataArrayTexture||nt.isData3DTexture;if(O.isDepthTexture){const In=Kt.get(O),$n=Kt.get(nt),ti=Kt.get(In.__renderTarget),ks=Kt.get($n.__renderTarget);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,ti.__webglFramebuffer),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let Ba=0;Ba<Bt;Ba++)an&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(O).__webglTexture,it,ne+Ba),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(nt).__webglTexture,Ct,sn+Ba)),Z.blitFramebuffer(ae,ce,Lt,Dt,ze,Fe,Lt,Dt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(it!==0||O.isRenderTargetTexture||Kt.has(O)){const In=Kt.get(O),$n=Kt.get(nt);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,Yf),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Rc);for(let ti=0;ti<Bt;ti++)an?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,In.__webglTexture,it,ne+ti):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,In.__webglTexture,it),wn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,$n.__webglTexture,Ct,sn+ti):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,$n.__webglTexture,Ct),it!==0?Z.blitFramebuffer(ae,ce,Lt,Dt,ze,Fe,Lt,Dt,Z.COLOR_BUFFER_BIT,Z.NEAREST):wn?Z.copyTexSubImage3D(dn,Ct,ze,Fe,sn+ti,ae,ce,Lt,Dt):Z.copyTexSubImage2D(dn,Ct,ze,Fe,ae,ce,Lt,Dt);Ot.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else wn?O.isDataTexture||O.isData3DTexture?Z.texSubImage3D(dn,Ct,ze,Fe,sn,Lt,Dt,Bt,we,$t,nn.data):nt.isCompressedArrayTexture?Z.compressedTexSubImage3D(dn,Ct,ze,Fe,sn,Lt,Dt,Bt,we,nn.data):Z.texSubImage3D(dn,Ct,ze,Fe,sn,Lt,Dt,Bt,we,$t,nn):O.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ct,ze,Fe,Lt,Dt,we,$t,nn.data):O.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ct,ze,Fe,nn.width,nn.height,we,nn.data):Z.texSubImage2D(Z.TEXTURE_2D,Ct,ze,Fe,Lt,Dt,we,$t,nn);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ue),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Wn),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,fn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,li),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,hr),Ct===0&&nt.generateMipmaps&&Z.generateMipmap(dn),Ot.unbindTexture()},this.copyTextureToTexture3D=function(O,nt,ft=null,dt=null,it=0){return Rf('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,nt,ft,dt,it)},this.initRenderTarget=function(O){Kt.get(O).__webglFramebuffer===void 0&&H.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?H.setTextureCube(O,0):O.isData3DTexture?H.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?H.setTexture2DArray(O,0):H.setTexture2D(O,0),Ot.unbindTexture()},this.resetState=function(){I=0,w=0,V=null,Ot.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),i.unpackColorSpace=ke._getUnpackColorSpace()}}const CA="/cassell-chronicle/",la=a=>`${CA}assets/cinema/${a}`;class wA{constructor(t,i,s,l){et(this,"act",0);et(this,"active",!1);et(this,"disposed",!1);et(this,"act1Color",null);et(this,"act1Depth",null);et(this,"act1Aspect",1920/1088);et(this,"act2Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:la("erii-judgment.mp4"),webm:la("erii-judgment.webm")});et(this,"act2EndStill",null);et(this,"act2EndDepth",null);et(this,"act2EndAspect",2560/1146);et(this,"act2Poster",null);et(this,"act2PosterAspect",1920/860);et(this,"act2Loading",!1);et(this,"act2Started",!1);et(this,"act2Prewarmed",!1);et(this,"act2Held",!1);et(this,"act2HoldMix",0);et(this,"act2FallbackTime",0);et(this,"act3Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:la("erii-redwell.mp4"),webm:la("erii-redwell.webm")});et(this,"act3EndStill",null);et(this,"act3EndDepth",null);et(this,"act3EndAspect",16/9);et(this,"act3Poster",null);et(this,"act3PosterAspect",16/9);et(this,"act3Loading",!1);et(this,"act3Held",!1);et(this,"act3HoldMix",0);et(this,"act3FallbackTime",0);et(this,"disposables",[]);et(this,"clickShockAge",-1);et(this,"phase","idle");et(this,"phaseTime",0);et(this,"redWellTime",0);et(this,"redWellWaitTime",0);et(this,"redWellDuration",5.57);et(this,"onActChange");et(this,"onAudioEvent");this.loader=t,this.fallbackDepth=i,this.onActChange=s,this.onAudioEvent=l}preload(){this.disposed||(!this.act2Loading&&!this.act2EndStill&&(this.act2Loading=!0,this.loader.load(la("erii-judgment-end-4k.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=bn,t.minFilter=Ra,t.magFilter=We,t.anisotropy=8,t.wrapS=vn,t.wrapT=vn;const i=t.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=t,this.disposables.push(t)},void 0,()=>{this.loader.load(la("erii-judgment-poster.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=bn,t.minFilter=We,t.magFilter=We;const i=t.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2EndAspect=i.width/i.height),this.act2EndStill=t,this.disposables.push(t)},void 0,()=>{this.act2Loading=!1})}),this.loader.load(la("erii-judgment-end-depth.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=ua,t.minFilter=We,t.magFilter=We,t.wrapS=vn,t.wrapT=vn,this.act2EndDepth=t,this.disposables.push(t)},void 0,()=>{this.act2EndDepth=this.fallbackDepth}),this.loader.load(la("erii-judgment-poster.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=bn,t.minFilter=We,t.magFilter=We,t.wrapS=vn,t.wrapT=vn;const i=t.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2PosterAspect=i.width/i.height),this.act2Poster=t,this.disposables.push(t)},void 0,()=>{}),this.initVideoSlot(this.act2Video)),!this.act3Loading&&!this.act3EndStill&&(this.act3Loading=!0,this.loader.load(la("erii-redwell-end-4k.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=bn,t.minFilter=Ra,t.magFilter=We,t.anisotropy=8,t.wrapS=vn,t.wrapT=vn;const i=t.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3EndAspect=i.width/i.height),this.act3EndStill=t,this.disposables.push(t)},void 0,()=>{this.act3Loading=!1}),this.loader.load(la("erii-redwell-end-depth.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=ua,t.minFilter=We,t.magFilter=We,t.wrapS=vn,t.wrapT=vn,this.act3EndDepth=t,this.disposables.push(t)},void 0,()=>{this.act3EndDepth=this.fallbackDepth}),this.loader.load(la("erii-redwell-poster.webp"),t=>{if(this.disposed){t.dispose();return}t.colorSpace=bn,t.minFilter=We,t.magFilter=We,t.wrapS=vn,t.wrapT=vn;const i=t.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3PosterAspect=i.width/i.height),this.act3Poster=t,this.disposables.push(t)},void 0,()=>{}),this.initVideoSlot(this.act3Video)))}initVideoSlot(t){if(typeof document>"u"||t.el||this.disposed)return;const i=document.createElement("video");i.muted=!0,i.defaultMuted=!0,i.playsInline=!0,i.setAttribute("playsinline",""),i.setAttribute("webkit-playsinline",""),i.loop=t.loop,i.preload="auto",i.crossOrigin="anonymous";const s=document.createElement("source");s.src=t.mp4,s.type="video/mp4",i.appendChild(s);let l=s;if(t.webm){const p=document.createElement("source");p.src=t.webm,p.type="video/webm",i.appendChild(p),l=p}const c=()=>{this.disposed||(t.ready=!0,t.failed=!1,t===this.act3Video&&Number.isFinite(i.duration)&&i.duration>1.2&&(this.redWellDuration=Math.min(12,i.duration)),t.wantPlaying&&i.paused&&!i.ended&&!document.hidden&&this.attemptPlay(t))},h=()=>{this.disposed||(t.failed=!0,t.ready=!1)};i.addEventListener("loadeddata",c),i.addEventListener("canplay",c),l.addEventListener("error",h),i.addEventListener("error",h),i.load();const f=new NE(i);f.colorSpace=bn,f.minFilter=We,f.magFilter=We,f.generateMipmaps=!1,t.el=i,t.tex=f,this.disposables.push(f)}attemptPlay(t){const i=t.el;if(!i||this.disposed)return;t.blocked=!1;const s=++t.playSeq;try{const l=i.play();l&&typeof l.catch=="function"&&l.catch(c=>{const h=c&&typeof c=="object"&&"name"in c?String(c.name):"";this.disposed||t.playSeq!==s||!t.wantPlaying||h==="AbortError"||(t.blocked=!0)})}catch{t.blocked=!0}}startVideoSlot(t,i){this.initVideoSlot(t);const s=t.el;if(t.wantPlaying=!0,t.blocked=!1,!!s){if(i)try{s.currentTime=0}catch{}this.attemptPlay(t)}}pauseVideoSlot(t,i){t.wantPlaying=!1,t.playSeq++;const s=t.el;if(s){try{s.pause()}catch{}if(i)try{s.currentTime=0}catch{}}}isSlotUsable(t,i){return!!(!i&&t.wantPlaying&&t.ready&&!t.blocked&&!t.failed&&t.el&&t.el.readyState>=2&&t.el.videoWidth>0&&t.tex)}setAct1Assets(t,i,s){this.act1Color=t,this.act1Depth=i,this.act1Aspect=s}notifySlashClick(){this.active&&this.act===1&&(this.clickShockAge=0)}onVisibilityChange(t,i=!1){if(t){if(this.act2Video.el&&!this.act2Video.el.paused){this.act2Video.playSeq++;try{this.act2Video.el.pause()}catch{}}if(this.act3Video.el&&!this.act3Video.el.paused){this.act3Video.playSeq++;try{this.act3Video.el.pause()}catch{}}}else this.active&&!i&&((this.act===1||this.phase==="gale"&&this.act2Prewarmed)&&this.act2Video.wantPlaying&&!this.act2Held&&this.attemptPlay(this.act2Video),this.act===2&&this.act3Video.wantPlaying&&!this.act3Held&&this.attemptPlay(this.act3Video))}enter(t){var i;this.active=!0,this.act=0,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),this.preload(),(i=this.onActChange)==null||i.call(this,0)}leave(){var t;this.active=!1,this.phase="idle",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!1),this.pauseVideoSlot(this.act3Video,!1),this.act!==0&&(this.act=0,(t=this.onActChange)==null||t.call(this,0))}triggerNext(t){var i,s,l;return!this.active||this.phase!=="idle"?!1:this.act===0?(this.preload(),this.phase="gale",this.phaseTime=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.clickShockAge=-1,this.pauseVideoSlot(this.act2Video,!0),(i=this.onAudioEvent)==null||i.call(this,"gale"),!0):this.act===1?(this.preload(),this.phase="plunge",this.phaseTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.clickShockAge=-1,(s=this.onAudioEvent)==null||s.call(this,"redwell"),!0):this.act===2?(this.phase="wake",this.phaseTime=0,(l=this.onAudioEvent)==null||l.call(this,"wake"),!0):!1}update(t,i){var W,K,X,B,F;let s=0,l=0,c=0,h=0,f=0,p=0,g=0,v=0,m=0,_=0,x=0,E=0,T=0,M=0,S=!1,R=0;if(!this.active)return{act:0,colorTex:null,endStillTex:null,depthTex:null,aspect:1920/1088,focusUv:[.3,.56],isVideoActive:!1,act2HoldMix:0,act3HoldMix:0,holdMix:0,act2VideoTime:0,act3VideoTime:0,galeProg:0,galeDefocus:0,blackout:0,heartbeat:0,sinkOffsetY:0,zoomBoost:0,shakeX:0,shakeY:0,chroma:0,bloomTint:0,shockRadius:0,shockStrength:0,wellPlunge:0,dreamBloom:0,wakeProgress:0,audioDuck:!1,galeWindBoost:0,redWellProgress:0,phase:"idle",phaseTime:0};let C=0;if(this.phase==="gale"){this.phaseTime+=t;const P=i?.75:2.45;if(i){const k=Tn.clamp(this.phaseTime/P,0,1);c=Math.sin(k*Math.PI)*.84,k>=.5&&!this.act2Started&&(this.act2Started=!0,this.act=1,this.act2Held=!0,this.act2HoldMix=1,(K=this.onActChange)==null||K.call(this,1))}else{const k=this.phaseTime,at=Tn.clamp(k/P,0,1);s=at,R=Math.sin(at*Math.PI);const ht=Tn.smoothstep(at,.04,.42),Et=1-Tn.smoothstep(at,.54,.88);l=ht*Et;const Zt=(k-1.22)/.16;if(h=Math.exp(-(Zt*Zt)),k>=1.15&&!this.act2Prewarmed){this.act2Prewarmed=!0;const U=this.act2Video.el,j=!U||U.currentTime>.12;this.startVideoSlot(this.act2Video,j)}if(k>=1.24&&!this.act2Started){if(this.act2Started=!0,this.act=1,!this.act2Prewarmed){this.act2Prewarmed=!0;const U=this.act2Video.el,j=!U||U.currentTime>.12;this.startVideoSlot(this.act2Video,j)}(W=this.onActChange)==null||W.call(this,1)}if(k<1.24){const U=Tn.smoothstep(k,0,1.18);p=U*.044,f=-U*.016,S=k>.72}else{const U=Tn.clamp((k-1.24)/1.21,0,1),j=1-Tn.smoothstep(U,0,.95);p=j*.024,f=j*.01,m=j*.08,_=j*.14,S=k<1.44}}this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0,s=0,l=0,R=0,this.act2Started||(this.act2Started=!0,this.act=1,i?(this.act2Held=!0,this.act2HoldMix=1):this.act2Prewarmed||(this.act2Prewarmed=!0,this.startVideoSlot(this.act2Video,!0)),(X=this.onActChange)==null||X.call(this,1)))}else if(this.phase==="plunge"){this.phaseTime+=t;const P=i?.75:1.85,k=Tn.clamp(this.phaseTime/P,0,1);i?c=Math.sin(k*Math.PI)*.78:(T=Math.sin(k*Math.PI),f=k<.48?-k*.095:(1-k)*.06,p=T*.055),k>=.48&&this.act!==2&&(this.act=2,this.act3Held=i,this.act3HoldMix=i?1:0,this.act3FallbackTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.pauseVideoSlot(this.act2Video,!1),i||this.startVideoSlot(this.act3Video,!0),(B=this.onActChange)==null||B.call(this,2)),this.act===2&&this.updateAct3Playback(t,i),this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0)}else if(this.phase==="wake"){this.phaseTime+=t;const P=i?.85:1.85,k=Tn.clamp(this.phaseTime/P,0,1);C=k,M=Math.sin(k*Math.PI),k>=.52&&this.act!==0&&(this.act=0,this.act2Started=!1,this.act2Prewarmed=!1,this.act2Held=!1,this.act2HoldMix=0,this.act2FallbackTime=0,this.act3Held=!1,this.act3HoldMix=0,this.act3FallbackTime=0,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),(F=this.onActChange)==null||F.call(this,0)),this.phaseTime>=P&&(this.phase="idle",this.phaseTime=0)}else this.act===2&&this.updateAct3Playback(t,i);i&&(this.act2Video.wantPlaying&&this.pauseVideoSlot(this.act2Video,!1),this.act3Video.wantPlaying&&this.pauseVideoSlot(this.act3Video,!1),this.act===1?(this.act2Held=!0,this.act2HoldMix=1):this.act===2&&(this.act3Held=!0,this.act3HoldMix=1));let b=0;if(this.act===1){const P=this.act2Video.el,k=this.isSlotUsable(this.act2Video,i);if(!i&&k&&P&&!this.act2Held){b=P.currentTime;const at=Number.isFinite(P.duration)&&P.duration>1?P.duration:5.8;if(b<1.02){const ht=b/1.02;_=Math.max(_,.08+.16*ht);const Et=Math.sin(b*68)*.001*ht;g+=Et,v+=Math.cos(b*54)*8e-4*ht}else if(b<2.72){const ht=(b-1.32)/.24,Et=(b-2.12)/.28,Zt=Math.exp(-(ht*ht)),U=Math.exp(-(Et*Et)),j=Math.max(Zt,U);_=Math.max(_,.2+.18*j),m=Math.max(m,.1+.22*j),g+=Math.sin(b*118)*.0034*j,v+=Math.cos(b*102)*.0026*j}else if(b<3.52){const ht=Tn.clamp((b-2.72)/.72,0,1),Et=Math.sin(ht*Math.PI);x=ht*1.48,E=Et*.72,m=Math.max(m,Et*.36),_=Math.max(_,.18+Et*.28),g+=Math.sin(b*145)*.004*Et,v+=Math.cos(b*127)*.0032*Et}else{const ht=1-Tn.smoothstep(b,3.52,5.4);_=Math.max(_,.08+.12*ht),m=Math.max(m,.04*ht)}if(P.ended||b>=at-.04){this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++;try{P.pause()}catch{}}}else!i&&!this.act2Held&&(this.act2FallbackTime+=t,(this.act2Video.blocked||this.act2Video.failed||this.act2FallbackTime>2)&&(this.act2Held=!0,this.act2Video.wantPlaying=!1,this.act2Video.playSeq++));if(this.act2Held&&(b=5.8,this.act2HoldMix=Math.min(1,this.act2HoldMix+t/1.1),_=Math.max(_,.08*(1-this.act2HoldMix))),this.clickShockAge>=0&&!i){this.clickShockAge+=t;const at=this.clickShockAge/.48;if(at<1){const ht=Math.sin(at*Math.PI);ht*.36>E&&(x=at*.85,E=ht*.36),m=Math.max(m,ht*.18)}else this.clickShockAge=-1}}let z=this.act1Color,I=null,w=this.act1Depth,V=this.act1Aspect,N=[.3,.56],D=!1;if(this.act===1){I=this.act2EndStill;const P=!this.act2Held&&this.isSlotUsable(this.act2Video,i);if(D=P,P&&this.act2Video.el)z=this.act2Video.tex,w=this.fallbackDepth,V=this.act2Video.el.videoWidth/this.act2Video.el.videoHeight;else if(!this.act2Held)z=this.act2Poster??this.act2EndStill??this.act1Color,w=this.fallbackDepth,V=this.act2Poster?this.act2PosterAspect:this.act2EndAspect;else if(!i&&this.act2HoldMix<.99&&this.act2Video.ready&&this.act2Video.tex&&this.act2Video.el&&this.act2Video.el.readyState>=2&&this.act2EndStill){const k=this.act2Video.el.videoWidth>0&&this.act2Video.el.videoHeight>0?this.act2Video.el.videoWidth/this.act2Video.el.videoHeight:2.2325581395348837;z=this.act2Video.tex,w=this.act2EndDepth??this.fallbackDepth,V=Tn.lerp(k,this.act2EndAspect,this.act2HoldMix)}else z=this.act2EndStill??(this.act2Video.ready&&this.act2Video.tex?this.act2Video.tex:this.act1Color),w=this.act2EndStill?this.act2EndDepth??this.fallbackDepth:this.fallbackDepth,V=this.act2EndStill?this.act2EndAspect:1920/860;N=[.42,.5]}else if(this.act===2){I=this.act3EndStill;const P=!this.act3Held&&this.isSlotUsable(this.act3Video,i);D=P,P&&this.act3Video.el?(z=this.act3Video.tex,w=this.fallbackDepth,V=this.act3Video.el.videoWidth/this.act3Video.el.videoHeight):this.act3Held?!i&&this.act3HoldMix<.99&&this.act3Video.ready&&this.act3Video.tex&&this.act3Video.el&&this.act3Video.el.readyState>=2&&this.act3EndStill?(z=this.act3Video.tex,w=this.act3EndDepth??this.fallbackDepth,V=this.act3EndAspect):(z=this.act3EndStill??(this.act3Video.ready&&this.act3Video.tex?this.act3Video.tex:this.act3Poster??this.act1Color),w=this.act3EndStill?this.act3EndDepth??this.fallbackDepth:this.fallbackDepth,V=this.act3EndStill?this.act3EndAspect:16/9):(z=this.act3Poster??this.act3EndStill??this.act1Color,w=this.fallbackDepth,V=this.act3Poster?this.act3PosterAspect:this.act3EndAspect),N=[.48,.5]}const q=this.act===1?this.act2HoldMix:0,ct=this.act===2?this.act3HoldMix:0;return{act:this.act,colorTex:z,endStillTex:I,depthTex:w,aspect:V,focusUv:N,isVideoActive:D,act2HoldMix:q,act3HoldMix:ct,holdMix:this.act===1?q:this.act===2?ct:0,act2VideoTime:b,act3VideoTime:this.act===2?this.redWellTime:0,galeProg:s,galeDefocus:l,blackout:c,heartbeat:h,sinkOffsetY:f,zoomBoost:p,shakeX:g,shakeY:v,chroma:m,bloomTint:_,shockRadius:x,shockStrength:E,wellPlunge:T,dreamBloom:M,wakeProgress:C,audioDuck:S,galeWindBoost:R,redWellProgress:this.act===2?Tn.clamp(this.redWellTime/Math.max(1,this.redWellDuration),0,1):0,phase:this.phase,phaseTime:this.phaseTime}}updateAct3Playback(t,i){if(i){this.act3Held=!0,this.act3HoldMix=1,this.redWellTime=this.redWellDuration;return}const s=this.act3Video.el,l=this.isSlotUsable(this.act3Video,!1);if(!this.act3Held)if(l&&s){this.redWellTime=Math.max(this.redWellTime,s.currentTime);const c=Number.isFinite(s.duration)&&s.duration>1.2?s.duration:this.redWellDuration;if(s.ended||s.currentTime>=c-.04){this.act3Held=!0,this.act3Video.wantPlaying=!1,this.act3Video.playSeq++;try{s.pause()}catch{}}}else{if(!this.act3Video.ready&&!this.act3Video.blocked&&!this.act3Video.failed&&this.redWellWaitTime<2.2){this.redWellWaitTime+=t;return}this.act3FallbackTime+=t,(this.act3Video.blocked||this.act3Video.failed||this.act3FallbackTime>2.2)&&(this.act3Held=!0,this.act3Video.wantPlaying=!1,this.act3Video.playSeq++)}this.act3Held&&(this.redWellTime=this.redWellDuration,this.act3HoldMix=Math.min(1,this.act3HoldMix+t/1.1))}teardownVideoSlot(t){if(this.pauseVideoSlot(t,!1),t.el){for(;t.el.firstChild;)t.el.removeChild(t.el.firstChild);t.el.removeAttribute("src"),t.el.load(),t.el=null}t.tex=null,t.ready=!1}dispose(){this.disposed=!0,this.teardownVideoSlot(this.act2Video),this.teardownVideoSlot(this.act3Video);for(const t of this.disposables)t.dispose();this.disposables=[]}}const{PI:U_,sin:Pf,cos:jp,max:D3,min:L3,exp:RA}=Math,U3=a=>L3(1,D3(0,a)),zf=a=>(a=U3(a),a*a*(3-2*a)),ap=(a,t,i,s,l)=>zf((a-t)/(i-t))*(1-zf((a-s)/(l-s))),Qp="#ffbc6a",jo="#e4f5ff",Yr="#fff3d7";function Gs(a){const t=[];for(let i=0;i+3<a.length;i+=3){const[s,l,c,h]=a.slice(i,i+4);for(let f=0;f<32;f++){const p=f/32,g=1-p;t.push([g*g*g*s[0]+3*p*g*g*l[0]+3*p*p*g*c[0]+p*p*p*h[0],g*g*g*s[1]+3*p*g*g*l[1]+3*p*p*g*c[1]+p*p*p*h[1]])}}return t.push(a[a.length-1]),t}const DA=Gs([[506,632],[519,594],[566,606],[568,537],[568,489],[478,508],[510,462],[547,424],[621,568],[585,561]]),LA=Gs([[543,489],[592,413],[493,395],[533,344],[560,308],[565,345],[610,303],[638,281],[618,259],[638,237]]),N3=Gs([[624,245],[558,288],[593,343],[477,385],[433,401],[372,404],[358,375]]),O3=Gs([[591,271],[537,348],[459,274],[369,302],[324,316],[304,363],[313,401]]),UA=Gs([[523,230],[424,210],[428,61],[318,14]]),P3=Gs([[754,270],[815,314],[843,266],[867,299]]),NA=Gs([[743,177],[734,189],[735,222],[723,235],[709,243],[690,225],[674,223]]),OA=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];function Ca(a,t,i,s,l,c,h){if(i<0||i>1+s||c<=0)return;const f=t.length-1,p=L3(f,Math.round(i*f));a.strokeStyle=l;for(let g=0;g<3;g++){const v=D3(0,Math.round((i-s*(1-g*.34))*f));if(!(p<=v)){a.globalAlpha=c*[.11,.31,.73][g]*U3(1-(i-1)/s),a.lineWidth=h*[3.8,1.3,.7][g],a.beginPath(),a.moveTo(...t[v]);for(let m=v+1;m<=p;m++)a.lineTo(...t[m]);a.stroke()}}}function PA(a,t,i,s){a.save();const l=t%8.7/3.7;Ca(a,O3,l,.38,"#ff9581",.57,1.4),Ca(a,N3,l-.19,.31,"#ffb58a",.61,1.2),Ca(a,P3,l-.49,.39,"#ffd2ad",.7,1.1);const c=.5+.5*jp(t*2.3);s(a,628+c,255,2+3*c,.74*c**4,jo),s(a,738,251,2+2*(1-c),.72*(1-c)**4,jo);const h=.5+.19*Pf(t*7)+.11*jp(t*19);i(a,478,591,55,30,Qp,h*.29),i(a,466,647,98,53,Qp,h*.17),a.restore()}function zA(a,t,i,s){a.save();const l=ap(t,.38,.87,1.17,1.76);l&&(i(a,506,634,13,9,Qp,.91*l),s(a,505,634,5,.9*l,Yr));const c=(t-.72)/1.23;if(Ca(a,DA,c,.51,Yr,.83,1.57),Ca(a,LA,(t-1.27)/1.08,.38,jo,.72,1.07),Ca(a,N3,(t-2.29)/1.06,.28,"#ffb2a3",.75,1.2),Ca(a,P3,(t-2.39)/.87,.49,Yr,.69,1.29),c>0&&c<1.27){const p=ap(c,0,.32,.82,1.24);for(let g=0;g<3;g++){a.beginPath();for(let v=0;v<57;v++){const m=v/56,_=506+m*(34*Pf(m*5.4-c+g*.29)+26)+Pf(15*m-c*1.6)*9*m,x=632-151*m*zf(c);a.lineTo(_,x)}a.lineWidth=g===2?.75:2.6,a.strokeStyle=jo,a.globalAlpha=(g===2?.5:.087)*p,a.stroke()}}const h=RA(-((t-2.33)**2)/.046);s(a,638,237,9,h,jo),i(a,635,236,31,39,jo,h*.37);const f=ap(t,5.46,6.27,6.7,7.46);f&&(Ca(a,NA,(t-5.49)/.84,.6,Yr,.79,1.47),Ca(a,UA,(t-5.63)/1.15,.41,"#ff9276",.68,1.39),Ca(a,O3,(t-5.61)/1.23,.42,"#ffa68b",.84,1.24),i(a,727,225,46,59,"#ffae73",f*.23),i(a,634,231,32,47,"#ff886b",f*.28),i(a,472,563,111,67,"#ff8a44",f*.33),s(a,628,253,6,f*.94,Yr)),a.restore()}function BA(a,t,i,s,l){const c=zf((t-.52)/.48)*i;if(!c)return;a.save(),a.globalAlpha=c;const h=a.createRadialGradient(0,0,8,0,0,s-4);h.addColorStop(0,"#091d3380"),h.addColorStop(.78,"#091d33b0"),h.addColorStop(1,"#091d3300"),a.fillStyle=h,a.fillRect(-s,-s,s*2,s*2),a.globalAlpha=c*.92,a.fillStyle=Yr,a.font='10px Georgia, "Times New Roman", serif',a.textAlign="center",a.textBaseline="middle";for(const[f,p]of OA.entries()){const g=f*U_/6;a.fillStyle=f===0?"#ffd890":Yr,a.fillText(p,Pf(g)*(s-16),-jp(g)*(s-16))}a.strokeStyle=Yr;for(const[f,p]of[16,25,33].entries()){const g=(l-3.41-f*.17)/1.21;g<=0||g>=1||(a.lineWidth=.88,a.globalAlpha=c*.54*(1-g),a.beginPath(),a.arc(0,0,s+9+p*g,0,U_*2),a.stroke())}a.restore()}const N_=[[5,4,11,6,10,10,3.6],[2,18,5,17,10,16,2.9],[10,16,10,26,7,34,3],[7,34,11,31,15,26,2.2],[13,12,27,9,40,8,2.9],[18,5,20,7,21,14,2.6],[33,1,32,6,29,13,3.1],[12,21,26,18,40,17,2.8],[27,12,24,23,11,32,2.9],[20,27,21,32,21,39,2.6],[20,27,29,25,36,25,2.8],[36,25,35,32,33,38,3.1],[20,37,26,36,34,35,3]],z3=[[[13,7,12,13,5,22,3.7],[11,16,22,13,34,12,3],[9,26,21,23,31,23,2.95],[21,3,23,11,20,35,3.25],[2,37,23,33,40,34,3.6]],[[10,8,12,23,10,38,3.26],[10,8,24,5,32,5,2.9],[32,5,34,18,31,38,3.7],[11,22,18,20,27,20,2.5],[10,35,18,33,31,33,3.1]],[[5,14,6,18,2,22,2.8],[10,3,9,20,8,40,3.1],[11,12,15,14,15,18,2.3],[17,14,25,11,33,11,2.7],[33,11,32,15,31,21,2.9],[13,24,25,21,40,21,3.1],[24,3,26,29,12,39,3.2],[24,22,29,31,41,37,3.9]],[[33,4,24,9,9,12,3.6],[10,11,9,16,6,22,2.8],[6,22,20,19,38,19,3.1],[22,11,23,23,21,38,3.2],[21,38,17,36,14,33,2.85],[12,25,9,32,2,34,3.5],[28,24,36,26,39,32,3.9]],[[12,28,16,32,9,37,4.4]],N_,N_,[[12,28,18,28,18,33,2.4],[18,33,18,38,13,38,2.3],[13,38,8,38,8,33,2.4],[8,33,8,28,12,28,2.3]]];function B3(a,t){const i=1-t;return{x:i*i*a[0]+2*t*i*a[2]+t*t*a[4],y:i*i*a[1]+2*t*i*a[3]+t*t*a[5]}}function I3(a,t){const i=new Path2D;for(const s of[1,-1])for(let l=0;l<=12;l++){const c=(s>0?l:12-l)*t/12,h=1-c,f=B3(a,c),p=h*(a[2]-a[0])+c*(a[4]-a[2]),g=h*(a[3]-a[1])+c*(a[5]-a[3]),v=a[6]<2.5?.49:(.49+.19*Math.cos(5*c+.54))*Math.min(1,.2+8*c,.075+6*h),m=a[6]*v*s/Math.max(.01,Math.hypot(p,g));i.lineTo(f.x-g*m,f.y+p*m)}return i.closePath(),i}const IA=[-183,-134,-86,-38,10,36,86,133],FA=z3.map(a=>a.map(t=>I3(t,1))),rp=[0,.222,.418,.715,.947,1.046,1.407,1.801,1.939];function HA(a,t,i){a.save();const s=a.createLinearGradient(-100,-18,145,23);s.addColorStop(0,"#fff4db"),s.addColorStop(.54,"#fff8e9"),s.addColorStop(1,"#ffce86"),a.fillStyle=s,a.globalAlpha=i,a.shadowColor="#e59b5070",a.shadowBlur=5;for(const[l,c]of z3.entries()){const h=(t-3.02-rp[l])/(rp[l+1]-rp[l]);if(h<=0)break;a.save(),a.translate(IA[l],-21+Math.sin(l*1.85)*2),a.rotate(.022*Math.cos(4*l)),a.transform(1,0,-.06,1,0,0);const f=Math.min(1,h)*c.length,p=new Path2D;for(let g=0;g<f;g++){const v=f-g;v>=1?p.addPath(FA[l][g]):p.addPath(I3(c[g],v))}if(a.fill(p),h<1){const g=Math.floor(f),v=B3(c[g],f-g);a.shadowBlur=12,a.shadowColor="#ffc077",a.fillStyle="#ffefbf",a.beginPath(),a.arc(v.x,v.y,2.25,0,2*Math.PI),a.fill()}a.restore()}a.restore()}const{sin:Ai,cos:VA,min:Bf,max:F3,tan:O_,atan:P_}=Math,zs=a=>(a=Bf(1,F3(0,a)),a*a*(3-2*a));function da(a,t){const i=document.createElement("canvas");return i.width=a,i.height=t,i.getContext("2d")}const H3=[239,233,226,218,211,205,199,193,188,184,180,176,174,171,169,167,166,164,163,162,161,160,159,158,156,155,153,151,150,147,145,143,141,142],V3=[436,428,423,418,411,405,399,392,386,380,374,369,363,358,353,348,343,338,332,327,322,316,310,305,300,294,289,284,278,273,268,263,259,254],G3=[373,374,376,378,381,384,387,390,394,399,404,410,416,423,431,438,445,452,460,467,475,482,489],k3=[489,494,498,502,506,510,514,519,523,527,530,534,538,542,546,549,553,557,561,565,569,573,577,581,585,589,593,596,601,605,609,613,616,620],yf=(a,t)=>{const i=Bf(a.length-1,F3(0,t)),s=Math.floor(i);return a[s]+(i-s)*(a[Bf(s+1,a.length-1)]-a[s])},q3=Array.from({length:212},(a,t)=>{const i=220+2*t,s=t/5,l=zs((i-540)/46)*18,c=yf(H3,s)-6-l,h=yf(V3,s)+4+l,f=yf(G3,s-11)-4-l,p=yf(k3,s)+6+l,g=(i-198)*zs((i-220)/78)*(1-zs((i-566)/74));return{y:i-220,a:c,b:h,d:f,e:p,joint:g,split:zs((f-h)/58)}});function Ps(a){const t=a*1.92+.19*Ai(a*.8)+.12*Ai(a*.34),i=.052*Ai(t)+.009*Ai(2.1*t),s=-.044*Ai(t-.58)-.009*Ai(t*1.7),l=O_(P_(-.48)+i)+.48,c=O_(P_(.41)+s)-.41;return{near:l,far:c,front:l*139,back:c*137,phase:t}}function Lf(a){const t=new Path2D("M695 864L701 831 722 819 742 792 758 762 750 727 751 704 742 671 812 671");function i(h,f){const{joint:p,split:g}=q3[h*5],v=p*a.near,m=p*a.far,_=.5*(v+m)*(1-g),x=f===0?H3[h]-2+v:f===1?V3[h]+2+v*g+_:f===2?G3[h-11]-2+m*g+_:k3[h]+2+m;t.lineTo(720+.4*x,668+h*4)}for(let h=1;h<=31;h++)i(h,0);const s=a.front,l=a.back;t.bezierCurveTo(771+s,809,805+s,815,824+s,798);for(let h=32;h>=12;h--)i(h,1);for(let h=12;h<=31;h++)i(h,2);t.bezierCurveTo(913+l,807,957+l,810,967+l,794);for(let h=31;h>=0;h--)i(h,3);t.bezierCurveTo(908,639,908,613,894,604),t.lineTo(866,585);const c=[885,569,890,560,884,551,920,550,950,536,1059,560,1106,578,1070,587,1060,592,1040,623,1052,631,1072,645,1094,646,1115,648,1113,655,1130,669,1127,678,1150,690,1202,702,1241,709,1260,723,1300,739,1287,756,1232,789,1190,824,1190,864];for(let h=0;h<c.length;h+=2)t.lineTo(c[h],c[h+1]);return t.closePath(),t}function X3(a){const t=a%15.7,i=Bf(...[2.85,7.73,8.16,13.6].map(s=>Math.abs((t-s)/.13)));return zs((1-i)*1.3)}function GA(a,t){if(!t)return;a.save(),a.translate(658,140),a.scale(.4,.4),a.globalAlpha=zs(4*t);const i=a.createLinearGradient(18,20,18,65);i.addColorStop(0,"#67595b"),i.addColorStop(.44,"#77696d"),i.addColorStop(1,"#7c6b70");const s=46+8*t,l=44+11*t,c=12+59*t;a.beginPath(),a.moveTo(17,31),a.lineTo(29,28),a.lineTo(33,24),a.quadraticCurveTo(60,18,84,20),a.quadraticCurveTo(102,20,117,45),a.quadraticCurveTo(109,44,103,l),a.quadraticCurveTo(61,c+2,18,s),a.closePath(),a.fillStyle=i,a.fill(),a.fillStyle="#201720",a.beginPath(),a.moveTo(95,-1),a.quadraticCurveTo(82,26,66,35),a.quadraticCurveTo(75,28,95,-1),a.fill(),a.beginPath(),a.moveTo(115,12),a.quadraticCurveTo(108,38,95,44),a.quadraticCurveTo(107,31,115,12),a.fill(),a.beginPath(),a.moveTo(17,35),a.quadraticCurveTo(32,25,48,23),a.quadraticCurveTo(26,27,17,30),a.fill(),a.globalAlpha=.64*t,a.strokeStyle="#392628",a.lineWidth=.79,a.beginPath(),a.moveTo(30,32),a.quadraticCurveTo(66,13,101,33),a.stroke(),a.globalAlpha=zs(t*4),a.fillStyle="#24161d",a.beginPath(),a.moveTo(17,s-3),a.quadraticCurveTo(60,c-3,105,l),a.quadraticCurveTo(62,c+4,26,s+4),a.lineTo(18,s+1),a.closePath(),a.fill(),a.beginPath(),a.moveTo(26,s-1),a.lineTo(17,s-7),a.lineTo(20,s+1),a.moveTo(33,s+3),a.lineTo(23,s+8),a.lineTo(28,s+2),a.fill();const h=a.createLinearGradient(224,35,210,79);h.addColorStop(0,"#7d6667"),h.addColorStop(.55,"#877071"),h.addColorStop(1,"#ad8180");const f=59+20*t,p=25+57*t;a.beginPath(),a.moveTo(187,60),a.quadraticCurveTo(194,38,218,34),a.quadraticCurveTo(230,32,247,48),a.lineTo(249,52),a.quadraticCurveTo(247,69,240,f),a.quadraticCurveTo(208,p+4,187,62),a.closePath(),a.fillStyle=h,a.fill();const g=a.createLinearGradient(259,42,253,72);g.addColorStop(0,"#49272b"),g.addColorStop(.58,"#823430"),g.addColorStop(1,"#ab3d2c"),a.fillStyle=g,a.beginPath(),a.moveTo(255,37),a.bezierCurveTo(252,51,245,62,242,80),a.lineTo(257,69),a.quadraticCurveTo(268,53,265,40),a.quadraticCurveTo(257,44,255,37),a.fill(),a.fillStyle="#361d22",a.beginPath(),a.moveTo(269,36),a.quadraticCurveTo(257,59,250,83),a.quadraticCurveTo(264,58,269,36),a.fill(),a.beginPath(),a.moveTo(254,38),a.quadraticCurveTo(248,66,240,82),a.quadraticCurveTo(246,60,254,38),a.fill(),a.beginPath(),a.moveTo(226,18),a.quadraticCurveTo(217,40,206,43),a.quadraticCurveTo(215,36,226,18),a.fill(),a.beginPath(),a.moveTo(242,20),a.quadraticCurveTo(236,41,221,43),a.quadraticCurveTo(233,38,242,20),a.fill(),a.beginPath(),a.moveTo(258,45),a.quadraticCurveTo(245,50,239,61),a.quadraticCurveTo(242,51,258,45),a.fill(),a.fillStyle="#322027",a.beginPath(),a.moveTo(187,61),a.quadraticCurveTo(207,p-3,249,f-4),a.quadraticCurveTo(257,f-5,262,f-8),a.quadraticCurveTo(256,f-3,244,f+1),a.quadraticCurveTo(207,p+4,187,61),a.fill(),a.beginPath(),a.moveTo(243,f-2),a.lineTo(251,f+2),a.lineTo(238,f),a.fill(),a.restore()}function kA(a,t,i){for(const[s,l,c,h,f]of[[1577,611,58,56,.077*Ai(i*2.3)+.04*Ai(i*1.2)],[1849,605,49,49,.06*Ai(i*2.3-.38)+.04*Ai(i*1.2-.15)]])a.save(),a.translate(s*.4,l*.4),a.scale(.4,.4),a.beginPath(),a.ellipse(-6,h*.54,c*.5,h*.51,.28,0,Math.PI*2),a.clip(),a.rotate(f),a.drawImage(t,s-50,l-10,100,84,-50,-10,100,84),a.restore()}function qA(a,t){const i=Ai(t*1.52)+.46*Ai(2.1*t-.7);a.save();for(const[s,l,c,h,f,p,g,v]of[[488,272,388,310,314,323,247,291],[361,319,297,322,254,431,343,428],[302,360,265,409,239,487,298,492],[301,104,235,58,167,142,177,169],[745,285,840,240,866,326,813,329],[799,278,873,289,875,352,852,360]]){const m=5*i+2.3*VA(t*2.8+s);a.beginPath(),a.moveTo(s,l),a.bezierCurveTo(c,h,f+m,p,g+m*1.9,v+m*.86),a.bezierCurveTo(f+m-1,p-1.3,c,h-3,s,l);const _=a.createLinearGradient(s,l,g,v);_.addColorStop(0,"#270e1b00"),_.addColorStop(.28,"#360d18ea"),_.addColorStop(.75,"#ab2136de"),_.addColorStop(1,"#fa725635"),a.fillStyle=_,a.fill()}a.restore()}class XA{constructor(){et(this,"crop");et(this,"frame");et(this,"src");et(this,"last",-1);et(this,"lock")}tendril(t,i,s){if(!this.lock){const l=this.lock=da(390,486);l.drawImage(i,543,809,390,486,0,0,390,486),l.globalCompositeOperation="destination-in";const c=l.createRadialGradient(201,259,55,201,259,186);c.addColorStop(0,"#fff"),c.addColorStop(.57,"#fff"),c.addColorStop(1,"#fff0"),l.fillStyle=c,l.fillRect(0,0,390,486)}t.save(),t.translate(308,351),t.rotate(.017*Ai(s*1.52-.32)+.009*Ai(s*2.1-1)),t.drawImage(this.lock.canvas,217.2-308,323.6-351,156,194.4),t.restore()}render(t,i,s,l,c=X3(s)){(!this.crop||!this.frame||this.src!==i)&&(this.crop=da(750,424),this.frame=da(750,424),this.crop.drawImage(i,1800,1670,750,424,0,0,750,424),this.src=i,this.lock=void 0,this.last=-1);const h=this.crop.canvas,f=this.frame;if(s!==this.last){this.last=s,f.globalCompositeOperation="source-over",f.drawImage(h,0,0);for(const{y:p,a:g,b:v,d:m,e:_,joint:x,split:E}of q3){if(!x)continue;const T=x*l.near,M=x*l.far,S=T*E+(T+M)*.5*(1-E),R=M*E+(T+M)*.5*(1-E);f.drawImage(h,g-51,p,51,2,g-51,p,51+T,2),E===0?f.drawImage(h,g,p,_-g,2,g+T,p,_-g+M-T,2):(f.drawImage(h,g,p,v-g,2,g+T,p,v-g+S-T,2),f.drawImage(h,v,p,m-v,2,v+S,p,m-v+R-S,2),f.drawImage(h,m,p,_-m,2,m+R,p,_-m+M-R,2)),f.drawImage(h,_,p,55,2,_+M,p,55-M,2)}f.globalCompositeOperation="destination-in";for(const[p,g]of[[750,0],[0,424]]){const v=f.createLinearGradient(0,0,p,g);v.addColorStop(0,"#fff0"),v.addColorStop(.055,"#fff"),v.addColorStop(.95,"#fff"),v.addColorStop(1,"#fff0"),f.fillStyle=v,f.fillRect(0,0,750,424)}}t.save(),t.globalAlpha=1,t.drawImage(f.canvas,720,668,300,169.6),this.tendril(t,i,s),kA(t,i,s),GA(t,c),qA(t,s),t.restore()}}const{sin:Ii,cos:Kp,PI:Is,abs:qo,exp:z_,min:Jp,max:Yo,sqrt:WA}=Math,hc=a=>Jp(1,Yo(0,a)),Aa=a=>(a=hc(a),a*a*(3-2*a)),B_=(a,t,i,s,l)=>Aa((a-t)/(i-t))*(1-Aa((a-s)/(l-s)));function YA(a,t,i){const s=i?.58:0,l=(t.phase-s)/Is,c=Math.floor(l),h=[];for(let f=c;f>=c-1;f--){const p=f*Is+s;let g=p/1.92;for(let x=0;x<3;x++)g-=(Ps(g).phase-p)/1.92;const v=a-g,m=(i?-1:1)*Kp(f*Is),_=Ps(g);h.push({x:(i?938+_.back:801+_.front)+m*6,age:v,speed:.93+.07*Kp(.8*g),index:f,leading:m})}return h}const If=6.27,$p=new Path2D("M1104 483L1117 405L1126 374L1126 400L1137 394L1148 340L1151 392L1179 395L1190 330L1195 332L1203 277L1204 320L1239 202L1234 316L1246 281L1236 364L1234 387L1250 393L1267 367L1274 393L1284 412L1295 371L1298 415L1319 371L1321 413L1367 426L1387 362L1393 441L1401 520L1104 524Z"),ZA=["M1114 451L1136 453L1151 391L1179 395L1184 422L1197 334L1217 339L1234 331M1121 417L1142 386L1152 394L1151 414L1179 420","M1183 467L1201 381L1236 385L1227 400L1243 416L1233 491M1196 329L1205 321L1238 217L1218 316L1224 325","M1181 469L1231 508L1242 454L1282 415L1261 467L1285 418L1366 429L1362 477M1202 364L1233 369M1195 372L1232 376"].map(a=>new Path2D(a));function I_(a,t,i){a.strokeStyle=t,a.lineWidth=i,a.lineJoin="round",a.stroke($p);for(const s of ZA)a.stroke(s)}function W3(a,t){const i=da(a,t);for(const[s,l]of[[a,0],[0,t]]){const c=i.createLinearGradient(0,0,s,l);c.addColorStop(0,"#fff0"),c.addColorStop(.2,"#fff"),c.addColorStop(.78,"#fff"),c.addColorStop(1,"#fff0"),i.fillStyle=c,i.fillRect(0,0,a,t),i.globalCompositeOperation="destination-in"}return i.canvas}function jA(a){const t=da(552,640);t.drawImage(a,2280,1360,690,800,0,0,552,640);const i=da(480,640);i.drawImage(W3(480,640),0,0),i.globalCompositeOperation="destination-out",i.setTransform(1,0,.415,1,-110,0);const s=i.createLinearGradient(0,0,29,0);return s.addColorStop(0,"#fff"),s.addColorStop(1,"#0000"),i.fillStyle=s,i.fillRect(-180,0,209,640),{original:t.canvas,water:da(480,640),mask:i.canvas}}function QA(a){const t=da(720,420);t.setTransform(1.94,0,0,-1.23,-2061,654),t.save(),t.clip($p),t.filter="grayscale(1) brightness(.62) contrast(1.09)",t.drawImage(a,2700,500,825,800,1080,200,330,320),t.restore(),t.fillStyle="#234a7639",t.fill($p),t.globalCompositeOperation="screen",I_(t,"#8bc6ee44",3.8),I_(t,"#b2e1ff",1.1);for(const i of[9,16,19])t.beginPath(),t.arc(1219,351,i,0,Is*2),t.stroke();return t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="destination-in",t.drawImage(W3(720,420),0,0),t.canvas}function sc(a,t,i,s,l,c){a.globalAlpha=hc(c),a.beginPath(),a.ellipse(t,i,s,s*.27,-.055,l,l+2.15),a.stroke()}class KA{constructor(){et(this,"texture");et(this,"mirror");et(this,"source");et(this,"trail",[]);et(this,"cursor")}clear(){this.trail.length=0,this.cursor=void 0}reset(){this.clear(),this.texture=void 0,this.mirror=void 0,this.source=void 0}skim(t,i,s,l){if(!l){this.cursor=void 0;return}const c=this.cursor;if(!c||s-c.t>.32){this.cursor={x:t,y:i,t:s};return}const h=t-c.x,f=i-c.y,p=Math.hypot(h,f);p<7||s-c.t<.075||(this.cursor={x:t,y:i,t:s},!(p>146)&&(this.trail.push({x:t,y:i,time:s,dx:h/p,dy:f/p,size:17+Jp(24,p*.48)}),this.trail.length>9&&this.trail.shift()))}flow(t,i,s,l,c,h){i!==this.source&&(this.reset(),this.source=i);const{original:f,water:p,mask:g}=this.texture??(this.texture=jA(i)),v=c.phase-.58,m=h.slice(-3),_=this.trail[this.trail.length-1],x=_?Yo(0,1-(l-_.time)/.92)*Aa(1-qo(_.x-1040)/150):0;p.globalCompositeOperation="source-over";for(let E=0;E<640;E+=2){const T=544+E/2,M=T*.102-l*2.6,S=Aa((T-564)/135)*(1-.75*Aa((T-739)/63)),R=Aa(1-qo(T-797)/108)*Ii(qo(T-797)*.41-v*3.8);let C=Ii(M+Ii(M*.45))*2.1+Ii(T*.49-l*2.05)*1.4+R*3.5;_&&x>0&&(C+=x*4*Ii((T-_.y)*.59-11*l)*z_(-qo(T-_.y)*.038));for(const I of m){const w=l-I.at,V=Math.hypot(T-I.y,(1040-I.x)*.245)-w*24;C+=Ii(V*.62)*z_(-qo(V)*.082)*Yo(0,1-w/2.1)*6}const b=32+S*C,z=S*(Ii(M)*1.38+R*.85);p.drawImage(f,b,Jp(638,Yo(0,E+z)),480,2,0,E,480,2)}p.globalCompositeOperation="destination-in",p.drawImage(g,0,0),t.save(),t.clip(s),t.globalAlpha=.84,t.drawImage(p.canvas,928,544,240,320),t.restore()}trails(t,i){t.save(),t.lineWidth=1.1;let s=0;for(const l of this.trail){const c=(i-l.time)/.96;if(c>=1){s++;continue}const h=(1-c)**1.47,f=Math.atan2(l.dy*3.5,l.dx),p=3+l.size*WA(Yo(0,c)),g=l.x-l.dx*3,v=l.y-l.dy*1.4;t.strokeStyle="#153660",sc(t,g,v+1.4,p,f+.5,h*.61),sc(t,g,v+1.4,p,f+3.58,h*.54),t.strokeStyle="#fff4d9",sc(t,g,v,p,f+.5,h*.93),sc(t,g,v,p,f+3.58,h*.89),sc(t,g,v,.66*p,f+1.7,h*.63),t.globalAlpha=.89*h,t.fillStyle="#ffe2ba",t.beginPath(),t.ellipse(g,v-7*Ii(c*Is),1.28,1.04,0,0,Is*2),t.fill()}s&&this.trail.splice(0,s),t.restore()}tower(t,i,s,l){const c=B_(s,2.38,3.67,6.26,7.23);if(!c)return;const h=this.mirror??(this.mirror=QA(i));t.save();const f=B_(s,4.04,4.57,6.31,7.13),p=Aa((s-If)/.86),g=1-Aa((s-2.44)/1.09);for(let v=0;v<420;v+=4){const m=600+v*.5,_=Yo(0,802-m)*.003,x=Aa((s-If-_)/.37),E=Ii(v*.57+Ii(v*.12)),M=(1.34+g*7+x*(4+18*p))*(.66*E+.47*Ii(v*.13+x*4))+.69*Ii(v*.09),S=c*(.47+.16*E+.087*Kp(v*.39))*(1-.47*x);t.globalAlpha=hc(S),t.drawImage(h,0,v,720,4,877+M,m,360,2.04)}if(f)for(const[v,[m,_]]of l.entries()){if(m<1105||m>1396)continue;const x=877+(1.94*m-2061)*.5,E=600+(654-1.23*_)*.5,M=.74*Aa((s-4.19-1.14*hc((_-339)/176))/.47)*f*(1-p);for(let S=-2;S<=2;S++)t.globalAlpha=hc(M*(1-qo(S)*.34)),t.fillStyle=S?"#ffb768":"#ffefb3",t.beginPath(),t.ellipse(x+Ii(v*4+S)*1.49,E+S*1.56,v?1.5:6.4,.86,0,0,Is*2),t.fill()}t.restore()}}const{sin:ge,cos:yi,PI:Kn,exp:pm,abs:Ff,max:xc,min:Hf,pow:yc}=Math,La=2*Kn,Pn=(a,t=0,i=1)=>Hf(i,xc(t,a)),Kr=a=>a-Math.floor(a),te=a=>Kr(ge(a*78.233+4.38)*43758.545),Hi=a=>(a=Pn(a),a*a*(3-2*a)),ts=a=>new Path2D(a),JA=ts("M825 0H1536V298L1380 273 1280 260 1240 260 1236 203 1216 260 1020 237 836 215Z"),$A=ts("M833 0H1536V659L1380 620 1190 579 985 516 966 439 863 410 880 333 867 311 821 279 837 224 804 206 822 130 805 74Z"),Mn=(a,t,i,s,l,c,h)=>{h<.006||(a.globalAlpha=Pn(h),a.fillStyle=c,a.beginPath(),a.ellipse(t,i,s,l,0,0,La),a.fill())},zn="#ffd99f",qe="#fff5dd",An="#c6ebff",Y3="#ffa68a",F_=new Map;function Ie(a,t,i,s,l,c,h){if(h<.006)return;let f=F_.get(c);if(!f){f=document.createElement("canvas"),f.width=f.height=128;const p=f.getContext("2d"),g=p.createRadialGradient(64,64,0,64,64,64);for(const[v,m]of[[0,"ff"],[.14,"ab"],[.38,"51"],[.67,"18"],[1,"00"]])g.addColorStop(v,c+m);p.fillStyle=g,p.fillRect(0,0,128,128),F_.set(c,f)}a.globalAlpha=Pn(h),a.drawImage(f,t-s,i-l,2*s,2*l)}function On(a,t,i,s,l,c=zn){Ie(a,t,i,1.7*s,1.7*s,c,l*.66),a.save(),a.translate(t,i),a.rotate(.18),a.fillStyle=qe,a.globalAlpha=Pn(l),a.beginPath(),a.moveTo(0,-s);for(let h=0;h<4;h++)a.quadraticCurveTo(0,0,s,0),a.rotate(Kn/2);a.fill(),a.restore()}function rl(a,t,i,s){a.strokeStyle=t,a.globalAlpha=Pn(i),a.lineWidth=s,a.stroke()}function Na(a,t,i,s,l,c,h,f,p,g){a.beginPath(),a.ellipse(t,i,s,l,-.057,c,h),rl(a,f,p,g)}const tC=["M706 32 Q748 57 771 105Q786 140 775 174","M731 49Q752 60 780 104L797 113","M679 46 Q647 63 617 98","M497 242Q451 221 427 183Q404 157 384 138","M512 233 Q468 253 414 245","M567 241Q525 268 476 287","M381 263 Q344 206 263 224","M313 309 Q350 300 382 306"].map(ts);function H_(a,t=0){Ie(a,1095,107,155,120,"#ff9b65",.15),Ie(a,1080,289,41,66,zn,.2),Ie(a,506,620,67,90,"#ff9e41",.31),Ie(a,1010,675,46,63,Y3,.14),a.strokeStyle="#ffe3b9";for(const i of tC)a.lineWidth=4.5,a.globalAlpha=.07,a.stroke(i),a.lineWidth=.73,a.globalAlpha=.29,a.stroke(i);On(a,640,237,4.3,.69,An),On(a,742,236,3.7,.54,An),On(a,681,156,2.35,.61*Pn(1-t*5)),On(a,738,160,1.55,.55*Pn(1-t*5)),Ie(a,765,111,56,98,zn,.14),Ie(a,459,237,78,25,zn,.095),Ie(a,1010,680,68,2,qe,.24)}function eC(a,t){a.save(),a.clip($A);for(let i=0;i<49;i++){const s=839+te(i+98)*697,l=7+te(i+31)*166,c=yc(.5+.5*ge(t*(.7+te(i))+i*3),5);i%9===0?On(a,s,l,2.4+c*2,.17+.61*c,An):Mn(a,s,l,.85,.8,qe,.15+.65*c)}for(let i=0;i<2;i++)for(let s=0;s<19;s++){const l=Kr(s*.61803+t*(i?.009:.0054)),c=806+820*l,h=(i?460:308)+(c-868)*(i?.27:.15)+29*ge(s*1.9+t*.22)+18*yi(c*.013);Ie(a,c,h,76+te(61+s)*97,16+te(s+1)*43,i?"#c3d4f1":"#ffc9b3",.1*ge(l*Kn))}a.restore()}const mm=[[1219,351],[1156,473],[1162,443],[1185,452],[1209,457],[1227,477],[1270,489],[1283,484],[1302,486],[1138,424],[926,390],[986,401],[957,388],[886,384],[1357,455],[1074,380],[1298,454],[1312,462],[1076,363],[1036,390]];function nC(a,t){for(const[i,[s,l]]of mm.entries()){const c=yc(.5+.5*ge(t*(.52+.3*te(i))+i*4),4);Ie(a,s,l,i?10:24,i?13:24,zn,.12+c*.26),i&&Mn(a,s,l,1,1.65,qe,c*.6)}}function iC(a,t,i){const s=ge(t*5)*1.3+yi(t*12.4)*.64+ge(t*24)*.32,l=.48+.12*ge(7*t)+.06*yi(19*t)+.27*pm(-100);Ie(a,510,620,33,48,"#ff9c39",l),Ie(a,496,681,93,46,zn,l*.49),a.beginPath(),a.moveTo(506,634),a.bezierCurveTo(499+s,621,514+s*2,613,519+s*1.7,596+s),a.bezierCurveTo(516+s*2,609,518+s,624,506,634),a.globalAlpha=.63,a.fillStyle="#fff2bd",a.fill();for(let c=0;c<14;c++){const h=Kr(c*.732+t*(.21+te(c)*.17)),f=511+h*(28+23*yi(c+t*.5))+ge(8*h+t+c)*13*h,p=610-158*h;Ie(a,f,p,5,5,zn,.57*ge(h*Kn)),Mn(a,f,p,.78,.93,qe,.9*ge(h*Kn))}for(let c=0;c<2;c++){a.beginPath();for(let h=0;h<=42;h++){const f=h/42;a.lineTo(515+31*f+ge(f*9-t*1.3+c)*f*24+ge(15*f-t)*f*8,604-153*f)}rl(a,qe,.115+.034*ge(t+c),.65+c*.3)}}function aC(a,t,i){for(let s=0;s<69;s++){const l=s>57,c=Kr(te(s+41)+t*(l?.054:.022)*(.58+te(s+9))),h=l?1570-c*1620:606-646*c,f=l?608+336*te(s+63)+37*ge(t*.5+s)-92*c:552*te(s+145)+74-186*c+22*yi(s+t*.73),p=ge(Kn*c)*(.51+.27*ge(s+2*t));if(l){const g=2+te(s+33)*4.6;Ie(a,h,f,5*g,4*g,zn,p*.31),a.save(),a.translate(h,f),a.rotate(.37+yi(t+s)*.68),Mn(a,0,0,g,g*(.13+.38*Ff(ge(t*1.65+s))),qe,p*.79),a.restore()}else Ie(a,h,f,4,4,zn,p*.48),Mn(a,h,f,te(s)+.38,.74,qe,p+.15*i)}}function Jr(a,t,i,s,l,c,h){if(s<=0||s>=1)return;const f=l*(.21+.79*yc(s,.84)),p=f*(.208+Pn((i-540)/320)*.083),g=c*ge(Kn*yc(s,.69));for(let v=0;v<9;v++){const m=v*La/9+h*.31+s*.19,_=m+.23+te(44+v+h)*.42,x=f*(.99+.016*ge(v*3.9+s*2));Na(a,t,i,x,p,m,_,An,g*.38,2.35),Na(a,t,i,x,p,m,_,v%3?qe:zn,g,.84),v%3===0&&Na(a,t,i,x*.9,p*.91,m+.1,_+.2,qe,.6*g,.74)}}const rC=Array.from({length:620},(a,t)=>{const i=712+te(t+901)*472,s=696+te(t+214)*168,l=((s-796)*3.4)**2,c=((s-795)*3.4)**2;return{x:i,y:s,yl:l,yr:c,phase:te(t+88)*La,sz:1+te(t+53)*6}});function sC(a,t,i,s){const l=i.phase*.817,c=(i.phase-.58)*.817,h=.24+.76*Ff(yi(i.phase)),f=.23+.77*Ff(yi(i.phase-.58));for(const p of rC){const g=Math.sqrt((p.x-801-i.front*.74)**2+p.yl),v=Math.sqrt((p.x-938-i.back*.74)**2+p.yr),m=ge(g*.186-l*9.4)*Pn(1-g/214)*h,_=ge(v*.202-c*10.8)*Pn(1-v/235)*f,x=m+_+.16*ge(p.phase+t*1.8),E=Pn((x-.2)*1.6)**2;if(E<.022)continue;const T=p.x+x*3,M=p.y+ge(p.phase+t)*.89;Mn(a,T,M,p.sz,.44+.28*E,An,E*(.39+s*.24)),E>.72&&Ie(a,T,M,p.sz*2.3,2.1,qe,.28*E)}for(const[p,g,v,m,_]of[[801+i.front,796,l,h,158],[938+i.back,795,c,f,166]]){const x=_===166;for(const T of YA(t,i,x)){const M=T.age/2.32*T.speed,S=T.index+(x?46:22),R=T.leading*6*Pn(M);if(Jr(a,T.x+R,g,M,_,.58+s*.19,S),Jr(a,T.x+R*.67,g,(M-.079)*1.12,_*.88,.24,S+7),T.age>0&&T.age<.49){const C=T.age/.49;for(let b=0;b<6;b++){const z=C*(1+.2*te(b));if(z>=1)continue;const I=T.x+T.leading*(25+z*(12+te(b+27)*23)),w=799-4*z*(1-z)*(6+te(b+8)*14);Mn(a,I,w,.65+te(b)*.52,1.08,qe,.9*ge(z*Kn))}}T.age>.4&&T.age<1.36&&Jr(a,T.x+T.leading*53,799,(T.age-.4)/.96,26,.4,S+4)}const E=1.1+ge(v*6)*.7;Na(a,p,g,33+E*1.2,11+E*.65,.17,2.95,qe,m*.86,.79),Na(a,p,g,41+E*1.8,14+E*.82,.39,2.39,An,m*.4,1.47)}}function oC(a,t,i,s,l,c){for(const[h,f,p,g]of[[1254,663,-23,43],[1261,661,-16,48],[1323,690,-33,47]]){for(let m=0;m<7;m++){const _=Kr(t*.91+te(m*3+h)),x=h+p*_+te(m+3)*2,E=f+g*(.24*_+.76*_*_);a.beginPath(),a.moveTo(x,E),a.lineTo(x+p*.1,E+g*(.026+.15*_)),rl(a,An,ge(Kn*_)*.45,1)}const v=Kr(t*.87+h*.16);Na(a,h+p,f+g,5+17*v,1+6*v,.24,Kn,An,.71*(1-v),.88)}a.save(),a.clip(c);for(let h=0;h<95;h++){const f=te(h*2+63),p=529+333*f+1.6*yi(h+t*1.5),g=6+18*f,v=1052-99*f+(te(h+44)-.5)*(54+194*f)+9*ge(p*.066+t*1.1)+4*yi(h+t*2.6),m=yc(.52+.48*ge(1.45*t+f*26+4*h),3),_=m*(.52+i*.4)*(.32+.68*te(h+501)),x=(.23+te(h+178)*.77)*g*(.6+.62*m);Ie(a,v,p,x*1.7,2.23,Y3,_*.95),Mn(a,v,p,x,.42+.43*f,h%3?qe:An,_),h%11===0&&m>.6&&On(a,v,p,4+4*f,(m-.6)*1.85,qe)}sC(a,t,l,i);for(let h=0;h<2;h++)Jr(a,1224,709,Kr(t/2.15+h*.5),78,.39,h+87);for(const h of s){if(h.kind!=="wave")continue;const f=t-h.at;for(let p=0;p<3;p++)Jr(a,h.x,h.y,(f-p*.25)/2.45,h.r-p*18,.92-.14*p,h.seed+p);if(f>0&&f<2.2)for(let p=0;p<4;p++){const g=f-.23-p*.064;if(g<0||g>1.48)continue;const v=La*te(h.seed+55*p),m=17+te(h.seed+17*p)*26,_=h.x+yi(v)*m,x=h.y+ge(v)*m*.32;Jr(a,_,x,g/1.48,m*.74,.61,p+h.seed),On(a,_,x,4.85,pm(-5*g),zn)}if(f>0&&f<.64){for(let p=0;p<16;p++){const g=(te(p+h.seed)-.5)*149*f,v=-f*(71+te(p+72)*111)+292*f*f;v<0&&Mn(a,h.x+g,h.y+v,1.02,1.4,qe,1-f*.97)}Ie(a,h.x,h.y,66,19,An,.6*(1-f/.64))}}Ie(a,994,712,94,184,zn,.035+i*.26),a.restore()}function lC(a,t,i){Ie(a,1090,293,46,60,zn,.13+.095*ge(t*1.5)+i*.32);for(let s=0;s<44;s++){const l=te(s+313),c=l<.48?273+140*l:395+133*(l-.48),h=1105-53*l+18*(te(s)-.5)+ge(t*2+l*62)*3;Mn(a,h,c,2+te(s)*9,.54,qe,(.28+i*.3)*(.52+.48*ge(s*19+2*t)))}}const xi=(a,t,i,s,l)=>Hi((a-t)/(i-t))*(1-Hi((a-s)/(l-s))),Xo=8.9;function Sf(a,t){const i=l=>l*l*l*(1-.5*l),s=Hf(.53,a);return t+s-.53*i(s/.53)+1.08*i(Pn((a-6.72)/1.08))+xc(0,a-7.8)}const cC=ts("M256 801 L323 748 Q326 746 331 748 L374 760 Q381 762 374 768 L314 821 Q311 824 304 822 L256 809 Q250 806 256 801Z"),Z3=ts("M504 635 Q496 625 506 616 L522 590 Q517 627 504 635Z"),uC=Array.from({length:224},(a,t)=>({x:724+te(t+33)*513,y:552+te(t+142)*319,r:.25+te(t+82)**3*1.8})),fC=[[.6,.64,355,"M253 805L321 748Q325 745 334 747L375 759Q383 762 377 769L315 821Q312 825 303 823L255 810Q251 809 253 805M251 807V817L309 834L380 773V764"],[.87,.86,440,"M399 761C385 831 611 818 588 750Q586 739 568 731M427 701L422 754Q430 787 495 792Q563 792 566 750L569 698"],[1.08,.8,460,"M426 695C425 642 568 635 568 695C565 742 426 737 426 695M430 712Q452 731 460 732Q491 769 520 732Q551 746 563 715M499 695L504 634L509 633L504 695Z"],[1.39,.83,275,"M427 693Q429 685 438 690Q431 677 444 679Q439 664 453 672Q450 660 469 666Q465 657 481 660Q488 649 501 657M508 658Q518 648 525 662Q538 656 541 669Q557 661 555 680Q568 675 565 690"],[1.62,.93,475,"M866 346L891 351L896 345L901 351L914 355L930 357L931 343L938 353L953 355L960 339L965 354L985 357L990 345L991 358L1008 360L1019 350L1023 362L1041 367L1051 350L1053 358L1072 363L1079 333L1085 367L1104 371L1112 342L1113 368L1123 375"],[1.85,1.02,405,"M864 380L892 379L907 385L934 383L940 390L975 389L989 400L1002 383L1012 397L1027 394L1044 415L1061 421M1036 449Q1083 421 1064 402L1110 413M849 350L911 355 932 362 986 374 1027 374 1116 383"],[2.09,1.13,520,"M1107 473L1117 405L1126 379L1126 399L1137 394L1148 342L1151 392L1179 395L1190 330L1195 332L1203 279L1204 320L1239 207L1234 316L1246 281L1236 364L1234 387L1267 390L1284 412L1295 370L1298 415L1367 426L1387 365L1393 441"],[2.22,1.22,525,"M1122 416L1143 386L1152 394L1150 417L1182 423L1194 333L1199 328L1239 211L1217 320L1232 322L1225 375L1205 425L1181 414L1179 469L1231 508L1238 458L1246 456L1284 413L1261 467L1274 449L1286 418L1362 430L1360 481"],[2.44,1.05,426,"M1144 414L1140 450L1176 456L1186 409L1194 370L1236 373M1121 445L1180 462L1238 503L1242 475L1257 470L1268 501L1325 505M1189 323L1243 331M1268 392L1312 398L1318 361L1322 407L1386 418"]],hC=ts("M323 782C353 759 378 750 403 747S476 747 500 696L506 636"),dC=fC.map(([a,t,i,s])=>({at:a,len:t,dist:i,path:ts(s)})),V_=(a,t,i,s,l)=>{a.strokeStyle=i,a.lineWidth=l,a.globalAlpha=Pn(s),a.stroke(t)};function Uf(a,t,i,s,l,c,h){i<=0||c<.006||(a.setLineDash([s*Pn(i),2300]),V_(a,t,l,c*.17,h*3.8),V_(a,t,l,c,h),a.setLineDash([]))}function pC(a,t,i,s){const l=da(1920,1080),c=da(1920,1080);l.scale(1.25,1.25),l.drawImage(a,0,0,1536,864),t.render(l,a,i,s,0),c.filter="grayscale(1) contrast(1.1) brightness(.84)",c.drawImage(l.canvas,0,0),c.filter="none",c.scale(1.25,1.25),c.globalCompositeOperation="multiply",c.fillStyle="#b4d6ff",c.fillRect(0,0,1536,864),c.globalCompositeOperation="screen",c.fillStyle="#061326",c.fillRect(0,0,1536,864),c.globalCompositeOperation="source-over";const h=c.createRadialGradient(515,212,118,508,223,413);h.addColorStop(0,"#ffffffff"),h.addColorStop(.61,"#ffffffde"),h.addColorStop(1,"#ffffff00"),l.globalCompositeOperation="destination-in",l.fillStyle=h,l.fillRect(0,0,1536,864),c.globalAlpha=.89,c.drawImage(l.canvas,0,0,1536,864),c.globalAlpha=1,l.globalCompositeOperation="source-over",l.clearRect(0,0,1536,864);const f=l.createLinearGradient(0,0,0,540);f.addColorStop(0,"#081227fa"),f.addColorStop(.27,"#0b1b32f7"),f.addColorStop(.48,"#1b314eca"),f.addColorStop(.71,"#0e254765"),f.addColorStop(1,"#0c224400"),l.fillStyle=f,l.fillRect(0,0,1536,540),l.globalCompositeOperation="destination-in";const p=l.createLinearGradient(762,0,981,0);p.addColorStop(0,"#fff0"),p.addColorStop(.3,"#ffffff54"),p.addColorStop(1,"#fff"),l.fillStyle=p,l.fillRect(0,0,1536,540),c.drawImage(l.canvas,0,0,1536,864),c.save(),c.clip(Lf(s));const g=c.createLinearGradient(0,572,0,850);return g.addColorStop(0,"#09203800"),g.addColorStop(.62,"#0c234ac9"),g.addColorStop(1,"#061630bf"),c.fillStyle=g,c.fillRect(690,542,600,325),c.restore(),c.save(),c.clip(Z3),c.fillStyle="#1c2430",c.fillRect(494,588,31,49),c.restore(),Ie(c,509,615,45,41,"#111e34",.9),c.canvas}function mC(a,t){const i=Hi((t-2.32)/1.1),s=xi(t,2.2,2.94,4.09,5.04);if(!s)return;a.save(),a.translate(1219,351);const l=17+49*i;Na(a,0,0,l,l,-Kn/2,-Kn/2+La*i,An,.7*s,.94),Na(a,0,0,l+10,l+10,-Kn/2,-Kn/2+La*i,An,.41*s,.55);for(let c=0;c<60*i;c++){const h=c*La/60,f=l-(c%5?2.6:7.5);a.beginPath(),a.moveTo(yi(h)*f,ge(h)*f),a.lineTo(yi(h)*l,ge(h)*l),rl(a,c%5?An:qe,s*(c%5?.5:.92),c%5?.59:1.15)}BA(a,i,s,l,t);for(const[c,h]of[[-Kn*.5+La*1.79*(1-i),l*.69],[-Kn*.5+.95*(1-i),l*.47]])a.beginPath(),a.moveTo(0,0),a.lineTo(h*yi(c),h*ge(c)),rl(a,qe,.95*s,1.16);On(a,0,0,11,s),a.restore()}function j3(a,t,i=!1){const s=i?1:xi(t,3.07,3.72,6.71,7.39);if(!s)return;a.save(),a.translate(1114,116),a.rotate(-.056),a.textAlign="center",a.textBaseline="middle",HA(a,i?6:t,s);const l=i?1:Hi((t-4.93)/.45);if(a.shadowBlur=0,l){const c=l*s;a.globalAlpha=c,a.fillStyle="#ffdfb4",a.font='20px KaiTi, STKaiti, "Noto Serif SC", serif',a.fillText("小白兔",89,50),a.beginPath(),a.moveTo(10,48),a.lineTo(44,48),rl(a,zn,.79*c,.82),a.translate(140,47),a.rotate(.19),Uf(a,Q3,i?1:Hi((t-5.17)/.42),140,qe,c,1.46),(i||t>5.43)&&(Mn(a,-4,1,.86,1.1,qe,c),Mn(a,4,1,.86,1.1,qe,c))}a.restore()}const Q3=ts("M-7 -5C-21 -25 -7 -31 -2 -6L2 -6C5 -32 18 -26 8 -5C22 11 -21 13 -7 -5Z");function gC(a,t){for(let c=0;c<136;c++){const h=840+te(40+c)*692,f=te(c+217)*253,p=xi(t,.32+te(c)*1.2,2.1,6.31,7.45);if(h<1308&&h>914&&f>72&&f<183)continue;const g=p*(.32+te(c+73)*.55);c%11===0?On(a,h,f,1.7+3*te(c+24),g,An):Mn(a,h,f,.31+te(c+111)*.62,.78,An,g)}for(const{at:c,len:h,dist:f,path:p}of dC){const g=(t-c)/h;Uf(a,p,Hi(g),f,t<4.43?An:qe,xi(g,0,.25,1.05,2.69)*.93+.21*xi(t,c,c+h,4.32,5.6),c<1.6?.85:.69)}Uf(a,hC,Hi((t-.79)/1.36),321,zn,.73*xi(t,.69,1.09,2.17,3.52),.97),mC(a,t);const i=xi(t,.21,.79,5.88,7.29);if(i){a.save(),a.clip(cC);const c=a.createLinearGradient(348,751,302,811);c.addColorStop(0,"#526e97"),c.addColorStop(1,"#0c2239"),a.globalAlpha=.96*i,a.fillStyle=c,a.fillRect(245,740,148,92),a.translate(316,782),a.transform(.96,.25,-.72,.54,0,0),Uf(a,Q3,Hi((t-.52)/.49),150,qe,i,1.9),Mn(a,-4,1,1.4,1.5,qe,i),Mn(a,4,1,1.4,1.5,qe,i),a.restore(),Ie(a,318,781,115,58,An,.38*i),On(a,324,748,15*i,.95*i,An)}const s=xi(t,4.14,5.04,6.87,7.75);if(s){for(const[c,[h,f]]of mm.entries()){const p=Hi((t-4.14-1.14*Pn((f-339)/176)-te(c)*.23)/.37);Ie(a,h,f,c?10:28,c?16:32,"#ffb366",p*s*.69),Mn(a,h,f,c?1.16:6,c?1.91:6,"#ffe1a2",p*s),c||On(a,h,f,15,p*s)}for(let c=0;c<32;c++){const h=c/32;Mn(a,1083-75*h+ge(c*67)*h*15,390+115*h,1+te(c+44)*8,.74,qe,s*.81*Hi((t-4.27-h*.87)/.41))}Ie(a,1073,419,25,92,zn,s*.53),Ie(a,1165,450,155,77,"#ff9054",s*.24)}const l=xi(t,3.23,3.51,4.23,5.14);On(a,681,156,5.5,l*.87),On(a,738,161,3.21,l*.74),j3(a,t)}function vC(a,t,i,s){a.save(),a.clip(s);for(const[l,c]of uC.entries()){const f=xi(t,.58+te(l)*1.8,3.21,5.71,6.75+te(l)*.72)*(.57+.37*ge(l*58+t*1.34));l%14===0?On(a,c.x,c.y,c.r*2.4+2,f,l%2?An:zn):Mn(a,c.x,c.y,c.r+.46,c.r*.54,qe,f)}if(t>4.21)for(let l=0;l<33;l++){const c=l/33,h=Hi((t-4.21-c*1.86)/.65),f=1045-76*c+ge(l*885)*c*53,p=553+232*c,g=h*(1-Hi((t-6.29)/1.07));Ie(a,f,p,10+c*23,5.6,zn,g*.51),Mn(a,f,p,2+c*10,.83,qe,g*.88)}for(let l=0;l<29;l++){const c=l%2?1:-1,h=l%3?1:-1,f=l===1?997:(c>0?938+i.back:801+i.front)+h*(32+te(48+l)*38),p=If+(l===1?0:.025+.415*te(l+72)),g=Pn((t-p+.52)/.52),v=l===1?798:797+te(l)*9,_=(1-(1-Pn((t-.07-te(l)*.27)/.66))**2)*(1-g*g),x=v-(18+te(l+6)*70)*_,E=.8+te(l+61)*1.8,T=xi(t,.08,.68,p-.02,p+.045);if(Mn(a,f,x,E,E*1.54,"#a7daff",.6*T),Mn(a,f-.48,x-E*.8,E*.68,E*.79,qe,T),l%4===0&&On(a,f,x,5.9*_,.8*T,An),l%3===0||l===1){const M=t-p;if(M>=0&&M<.16){const S=M/.16;Na(a,f,v,2+13*S,.8+3*S,0,La,qe,.79*(1-S),1.2)}Jr(a,f,v,M/1.33,54,.85,l)}}for(let l=0;l<3;l++)Jr(a,997,798,(t-If-l*.19)/1.85,274,.87,l);a.restore()}function _C(a,t,i){const s=xi(i,5.3,5.88,7.54,8.47);if(s){a.save(),Ie(a,506,629,99,109,"#ff8c25",s*.58),Ie(a,499,692,149,87,zn,s*.56),Ie(a,550,552,81,99,"#ff9d51",s*.29),a.save(),a.clip(Z3),a.globalAlpha=s,a.drawImage(t,0,0,1536,864),a.restore(),a.globalAlpha=s,a.fillStyle="#fff5c3",a.beginPath(),a.moveTo(506,634),a.quadraticCurveTo(500,627,505+15*s,635-s*41),a.quadraticCurveTo(515,624,506,634),a.fill(),On(a,507,630,19,s*pm(-Ff(i-5.85)*4));for(let l=0;l<19;l++){const c=Pn((i-5.48-te(l)*.48)/(1.14+te(l+54)*1.2)),h=506+39*c+c*47*ge(l+c*3),f=621-149*c;On(a,h,f,2+3*te(55+l),ge(c*Kn)*s)}a.restore()}}function xC(a,t){a.save();const i=1940*t-300,s=a.createRadialGradient(942,794,xc(0,i),942,794,xc(0,i+301));s.addColorStop(0,"#fff0"),s.addColorStop(.47,"#ffffff80"),s.addColorStop(1,"#fff"),a.globalCompositeOperation="destination-in",a.globalAlpha=1,a.fillStyle=s,a.fillRect(0,0,1536,864),a.restore()}function yC(a){a.save(),Ie(a,1110,113,396,168,"#081426",.99),Ie(a,1110,118,411,165,"#081426",.95),j3(a,5,!0),a.restore()}class SC{constructor(){et(this,"start",-100);et(this,"atTrigger",0);et(this,"still",!1);et(this,"events",[]);et(this,"now",0);et(this,"time",0);et(this,"next",-1);et(this,"seed",0);et(this,"pool",Lf(Ps(0)));et(this,"actor",new XA);et(this,"current",new KA);et(this,"frozen");et(this,"wash")}get elapsed(){return this.now-this.start}get reviewOrigin(){return this.elapsed<Xo?this.atTrigger:this.time}seek(t,i){this.atTrigger!==i&&(this.frozen=void 0),this.start=0,this.now=Pn(t,0,Xo),this.atTrigger=i,this.time=Sf(this.now,i)}get dusk(){return this.still?0:xi(this.now-this.start,.01,.65,7.58,8.67)}reset(){this.events.length=0,this.time=this.now=0,this.start=-100,this.next=-1,this.still=!1,this.frozen=void 0,this.wash=void 0,this.pool=Lf(Ps(0)),this.current.reset()}skim(t,i){this.still||this.now-this.start<Xo||this.current.skim(t,i,this.time,t>690&&i>530&&this.inWater(t,i))}wish(){return this.now-this.start<(this.still?2.6:Xo)?!1:(this.atTrigger=this.time,this.start=this.now,this.frozen=void 0,this.current.clear(),!0)}inWater(t,i){return MC.isPointInPath(this.pool,t,i)}tap(t,i,s=this.inWater(t,i)){if(!(this.now<this.next||t<0||t>1536||i<0||i>864))return this.next=this.now+.17,s?(this.now-this.start>=(this.still?0:Xo)&&(this.events.push({kind:"wave",at:this.time,x:t,y:i,r:139,seed:++this.seed}),this.events.length>12&&this.events.shift()),"pool"):(this.wish(),t>=211&&t<=397&&i>=735&&i<=848?"glass":t>842&&i<281?"sky":t>1074&&t<1422&&i>=281&&i<565?"clock":"wish")}draw(t,i,s,l=!0,c,h=!1){this.still=s;const f=Hf(.5,xc(0,i)),p=Hf(.12,f);this.now+=f;const g=this.now-this.start,v=g<Xo;this.time=v&&!s?Sf(g,this.atTrigger):this.time+p;const m=this.time;if(this.events=this.events.filter(T=>m-T.at<3.1),t.save(),t.lineCap="round",t.lineJoin="round",s){l&&H_(t),g<2.6&&yC(t);for(const T of this.events)m-T.at<.7&&(t.save(),t.clip(this.pool),Na(t,T.x,T.y,35,9,0,La,An,.6,1),t.restore());t.restore();return}const _=c&&(c.naturalWidth||c.width)===3840,x=Ps(m);this.pool=Lf(x);const E=xi(g,.54,1.31,7.79,8.49);if(E<1||g>6.4||!_){const T=h?0:X3(m)*(1-xi(g,0,.24,7.44,8.28));_&&this.actor.render(t,c,m,x,T),_&&this.current.flow(t,c,this.pool,m,x,this.events),l&&H_(t,T),eC(t,m),t.save(),t.clip(JA);for(const[M,S,R,C]of[[1095,108,106,1],[1201,193,68,3],[1284,136,47,5]]){const b=.5+.5*ge(m*1.61+C);Ie(t,M,S,R,R,zn,.045+b*.095),On(t,M,S,8+.053*R,.17+.28*b);for(let z=0;z<20;z++){const I=Kr(te(z+281)+m*(.19+te(z)*.12)),w=z*2.4;Mn(t,M+yi(w)*I*R,S+ge(w)*I*R+I*I*28,.83,.91,qe,ge(I*Kn)*.51)}}t.restore(),PA(t,m,Ie,On),lC(t,m,0),nC(t,m),iC(t,m),aC(t,m,0),oC(t,m,0,this.events,x,this.pool),t.save(),t.clip(this.pool),this.current.trails(t,m),t.restore()}if(v&&_){if(E>0){if(!this.frozen){const T=Sf(.53,this.atTrigger);this.frozen=pC(c,this.actor,T,Ps(T))}if(t.globalAlpha=E,g>6.4){const T=this.wash??(this.wash=da(1920,1080));T.setTransform(1.25,0,0,1.25,0,0),T.drawImage(this.frozen,0,0,1536,864),xC(T,Hi((g-6.4)/2.06)),t.drawImage(T.canvas,0,0,1536,864)}else t.drawImage(this.frozen,0,0,1536,864)}t.save(),t.clip(this.pool),this.current.tower(t,c,g,mm),t.restore(),vC(t,g,Ps(Sf(.53,this.atTrigger)),this.pool),zA(t,g,Ie,On),gC(t,g),_C(t,c,g)}else v||(this.frozen=void 0);t.restore()}}const MC=document.createElement("canvas").getContext("2d"),{sin:pt,cos:He,PI:he,max:tn,min:Sc,floor:K3}=Math,Ge=2*he,_n=a=>Sc(1,tn(0,a)),bt=(a,t,i)=>{const s=_n((i-a)/(t-a));return s*s*(3-2*s)},Te=a=>a-K3(a),xt=a=>Te(7317*pt(a*71.31+2.387));function cn(a,t,i,s,l,c,h){a.strokeStyle=h,a.lineWidth=c,a.beginPath(),a.moveTo(t,i),a.lineTo(s,l),a.stroke()}function re(a,t,i,s,l,c,h=0){a.beginPath(),a.ellipse(t,i,s,l,0,0,Ge),h?(a.strokeStyle=c,a.lineWidth=h,a.stroke()):(a.fillStyle=c,a.fill())}function ue(a,t,i,s,l,c){a.save(),a.translate(t,i),a.scale(s,l);const h=a.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,c),h.addColorStop(1,"transparent"),a.fillStyle=h,a.fillRect(-1,-1,2,2),a.restore()}const Vf=new PE([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([a,t])=>new ut(a,t,0)));Vf.arcLengthDivisions=2048;const Zr=Vf.getLength(),oc=Zr/22;function sp(a){const t=_n(a/Zr);return Vf.getPointAt(t).addScaledVector(Vf.getTangentAt(t),a-t*Zr)}function EC(a,t){const i=(t<3?t-3:(t-3)%64.64)*oc,s=(t-3+64.64)%64.64,l=s>63?s-64.64:s;if(l>-.85&&l<.65&&(a.save(),a.globalAlpha=bt(-.85,0,l)*bt(.65,.08,l),a.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),ue(a,1804,865,29,52,"#ffc16e"),a.restore()),i<0||i>Zr*2.12+2)return;a.save(),a.beginPath(),a.moveTo(20,760),a.lineTo(1760,760),a.lineTo(1803,835),a.lineTo(1812,886),a.lineTo(1860,1020),a.lineTo(20,1020),a.clip();const c=(1.12*Zr-128)/22;for(let f=23;f>=0;f--){const p=f===0?78:f===1?50:c,g=i-(f===0?39:f===1?103:128+(f-1.5)*c);if(g<-p||g>Zr+p)continue;const v=sp(g-p*.34),m=sp(g+p*.34);a.save(),a.translate((v.x+m.x)/2,(v.y+m.y)/2),a.rotate(Math.atan2(v.y-m.y,v.x-m.x)),a.translate(-p/2,-1),a.fillStyle="#181c25",a.fillRect(0,-5,p+.6,4);for(let _=0;_<4;_++)re(a,p*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(a.fillStyle="#241d21",a.fillRect(1,-15,p-2,11),a.fillStyle="#36323a",a.fillRect(1,-16,p-2,2),cn(a,2,-16,p-2,-16,.9,"#efc69a"),f>=2){for(let _=0;_<10;_++){const x=5+_*7.5;a.fillStyle=xt(f*19+_)>.33?"#e1ae6a":"#765342",a.fillRect(x,-13,5,6),a.fillStyle="#593727",a.fillRect(x+2,-13,.7,6)}cn(a,2,-5,p-2,-5,.8,"#b3906b"),f===23&&ue(a,1,-7,7,6,"#ff5422")}else if(!f){a.fillStyle="#161a22",a.fillRect(2,-17,56,13),a.fillRect(58,-21,18,16),a.fillRect(9,-25,5,10),a.fillRect(7,-26,9,3),a.fillStyle="#efbb77",a.fillRect(64,-18,6,6);for(let _=0;_<3;_++)re(a,17+_*11,-5,5,5,"#574948",1);ue(a,2,-10,11,6,"#ffe1aa")}a.restore()}a.restore();const h=a.createLinearGradient(100,0,350,0);if(h.addColorStop(0,"black"),h.addColorStop(1,"transparent"),a.save(),a.globalCompositeOperation="destination-out",a.fillStyle=h,a.fillRect(0,700,350,380),a.restore(),i>12&&i<Zr+3.4*oc)for(let f=0;f<46;f++){const p=3.4*Te(f/46+t/3.4);if(p*oc>i-12||i-12-p*oc>Zr)continue;const g=sp(i-12-p*oc);a.save(),a.globalAlpha=.55*(1-p/3.4)*bt(115,330,g.x),ue(a,g.x-10*p-p*p*(3+2*pt(t*.95)),g.y-25-26*p+pt(f*3)*p*4,9+p*15,6+p*10,"#fff9ed"),a.restore()}}function gm(a,t,i,s,l){a.save(),a.translate(t,i),a.rotate(.7+pt(l)*1.25),a.scale(s,s*(.13+.87*Math.abs(He(l*.73)))),a.beginPath(),a.moveTo(-1,0),a.quadraticCurveTo(0,-.76,1,0),a.quadraticCurveTo(.2,.72,-1,0),a.fillStyle=He(l*.73)>0?"#f0ba59":"#b27632",a.fill(),cn(a,-1,0,.8,0,.06,"#fff1b5"),a.restore()}const TC=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function bC(a,t){a.save(),a.clip(TC),ue(a,925-520*Te(t/17),490,137,119,"rgba(29,55,91,.17)"),a.restore(),EC(a,t);for(let i=0;i<56;i++){const s=i%3,l=2200*Te(xt(i)-t*[1,3,7][s]/2200)-140,c=[375,715,1015][s]+xt(i+21)*122+14*pt(t*.35+i);ue(a,l,c,120+xt(i)*146,30+45*xt(i+9),"rgba(209,228,252,"+(.06+.09*(1+pt(i+t*.31))/2)+")")}for(let i=0;i<2;i++){const s=Te(t/13+i*.51);a.globalAlpha=pt(he*s),gm(a,1e3-80*s+18*pt(t+i),452+s*202,5,t+i)}a.globalAlpha=1,ue(a,917+55*pt(t*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*pt(t))+")");for(let i=0;i<38;i++)re(a,1130+xt(i)*435+pt(i+t)*10,440*Te(xt(i+5)-t*.024),.7+AC(i),1,"rgba(255,245,205,.52)")}function AC(a){return xt(a+118)}function J3(a,t,i){const s=i?t%23:t%29,l=s-(i?s<6?3.2:s<14?10:18:s<10?5.6:s<19?14:25),c=bt(0,i?.09:.075,l)*bt(i?.28:.245,.115,l);if(!c)return;const h=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[f,p,g,v,m]of h)a.save(),a.translate(f,p),a.rotate(m),a.beginPath(),a.moveTo(-g,0),a.quadraticCurveTo(0,-v*2.7,g,0),a.quadraticCurveTo(0,v*(-2.7+5*c),-g,0),a.fillStyle=i?"#d7a18f":f<1120?"#714638":"#d3844c",a.fill(),a.beginPath(),a.moveTo(-g,0),a.quadraticCurveTo(0,v*(-2.2+4*c),g,0),a.lineWidth=i?1.35:f>1120?1.3:2.2,a.strokeStyle=i?"#764739":f>1120?"#8e4522":"#341d18",a.stroke(),a.restore()}const CC=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function wC(a,t){const i=t%14,s=bt(.3,4,i),l=bt(4,12,i),c=788+47*pt(3*s*he)*(1-s)-141*l,h=233+481*s+46*l;if(a.save(),a.globalAlpha=bt(.3,1,i)*bt(12,11,i),i>=4){a.clip(CC);for(const p of[0,.42]){const g=(i-4-p)/2.4;g>0&&g<1&&(a.save(),a.globalAlpha=.75*(1-g),re(a,788,714,72*g,22*g,"#fff3c9",1.9),re(a,788,716,72*g,22*g,"#31556da0",1.3),a.restore())}}a.translate(c,h);const f=bt(3.75,4.16,i);f>0&&re(a,1,3,16*f,3,"#24364799"),a.scale(1,1-.34*f),gm(a,0,0,17,Sc(4,i)*2.25+.17*pt(i*1.8)),a.restore()}function RC(a,t){wC(a,t),J3(a,t,!0);for(const i of[!1,!0]){a.save(),a.translate(i?1393:1540,i?925:276),a.rotate(i?.12:.18);const s=i?108:107,l=i?48:24;for(let c=0;c<84;c++){const h=Ge*(c/84+t/(i?-32:12)),f=s*He(h),p=l*pt(h);if(i&&f<12&&f>-38&&p<-25||!i&&p<0&&Math.abs(f)<88)continue;const g=(t+5.7-(i?.32:0))%6;if(g<1.2){const m=He(h-(1.72-g*1.86));m>.948&&(a.save(),a.globalAlpha=bt(.948,1,m)*pt(he*g/1.2),cn(a,f*.95,p*.95,f*1.05,p*1.05,4,"#dbffff"),ue(a,f,p,13,8,"#72f4ff"),a.restore())}const v=c%7===0?.88:.951;cn(a,f*v,p*v,f,p,c%7?1.1:2.4,c%7?"#88e8fcbb":"#efffff"),c%28===0&&ue(a,f,p,16,11,"#91efff")}if(i){const c=Te(t/7);a.globalAlpha=.65*pt(c*he),re(a,0,0,s*c,l*c,"#adfcff",2)}a.restore()}ue(a,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*pt(t*.91))+")");for(let i=0;i<2;i++){const s=Te((t-i*.26)/8.8)*3.5;s<1&&(a.globalAlpha=.7*pt(s*he),re(a,738,505,96*s,23*s,"#fff2ca",1.5),a.globalAlpha=1)}ue(a,521,577,14,26,"rgba(255,236,176,"+(.2+.15*pt(t))+")")}const $3=a=>{const t=new Image;return t.src="/cassell-chronicle/assets/cinema/"+a+".png",t},Gf=$3("prince89"),tx=$3("guestSource"),DC=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let Wr;function LC(a){if(!Wr){const t=document.createElement("canvas");t.width=440,t.height=587;const i=t.getContext("2d",{willReadFrequently:!0});UC(i);const s=i.getImageData(0,0,440,587);for(let f=0;f<s.data.length;f+=4){const[p,g,v]=[s.data[f],s.data[f+1],s.data[f+2]];v>155&&g>140&&v-p>18&&(s.data[f+3]=0)}i.putImageData(s,0,0),Wr=document.createElement("canvas"),Wr.width=440,Wr.height=670;const l=Wr.getContext("2d",{willReadFrequently:!0});for(let f=0;f<440;f++){const p=f-220,g=378-.31*p,v=178-.135*p;l.drawImage(t,f,0,1,165,f,v-165,1,165),l.drawImage(t,f,165,1,200,f,v,1,g-v),l.drawImage(t,f,365,1,222,f,g,1,222)}const c=document.createElement("canvas");c.width=440,c.height=670;const h=c.getContext("2d",{willReadFrequently:!0});for(let f=0;f<670;f++){const p=.135*Sc(0,f-330);h.drawImage(Wr,0,f,440,1,p,f,440,1)}Wr=c}a.drawImage(Wr,1377,466,286,381*670/587)}function UC(a){a.save(),a.save();const t=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");a.clip(t),a.drawImage(Gf,0,0,440,587),a.restore(),a.clip(DC,"evenodd"),a.drawImage(tx,0,0,440,587),a.strokeStyle="rgba(38,29,31,.75)",a.lineWidth=4,a.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),a.restore()}const ex=[],Qo=document.createElement("canvas");function NC(a){if(Qo.width===540||!a.naturalWidth)return;Qo.width=540,Qo.height=590;const t=Qo.getContext("2d",{willReadFrequently:!0});t.drawImage(a,1200,120,540,590,0,0,540,590);const i=t.getImageData(0,0,540,590),s=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],c=new Float32Array(s),h=[];for(let f=0;f<590;f++)for(let p=0;p<540;p++)s[(f*540+p)*4+3]=0;for(const[f,p,g,v,m]of l){const _=He(m),x=pt(m);for(let E=tn(1,p-g-v);E<Sc(589,p+g+v);E++)for(let T=tn(1,f-g-v);T<Sc(539,f+g+v);T++){const M=T-f,S=E-p,R=Math.pow(Math.abs((M*_+S*x)/g),4)+Math.pow(Math.abs((S*_-M*x)/v),4);if(R>2.65)continue;const C=(E*540+T)*4;s[C+3]===0&&h.push(C),s[C+3]=tn(s[C+3],255*bt(2.65,1,R))}}for(const f of h){const p=Math.floor(f/2160),g=f/4%540,v=(p*540+(p>470?328:g>260?207:109))*4;for(let m=0;m<3;m++)c[f+m]=s[v+m]}for(let f=0;f<130;f++)for(const p of h)for(let g=p;g<p+3;g++){const v=(c[g-4]+c[g+4]+c[g-2160]+c[g+2160])*.25;c[g]+=1.88*(v-c[g])}for(const f of h)for(let p=0;p<3;p++)s[f+p]=c[f+p]+(xt(f)-.5)*1.4;t.putImageData(i,0,0);for(const[f,p,g,v]of[[1466,476,84,84],[1334,629,181,63]]){const m=document.createElement("canvas");m.width=g,m.height=v;const _=m.getContext("2d",{willReadFrequently:!0});_.drawImage(a,f,p,g,v,0,0,g,v);const x=_.getImageData(0,0,g,v);for(let E=0;E<g*v;E++){const T=E*4,M=((p-120+Math.floor(E/g))*540+f-1200+E%g)*4;x.data[T+3]=s[M+3]*bt(9,43,s[M+2]-x.data[T+2])}_.putImageData(x,0,0),ex.push(m)}}function G_(a,t,i,s,l){a.save(),a.translate(t,i),a.scale(s,s),a.rotate(-.24);const c=bt(-.55,.28,He(l*.153)),h=pt(l)*.79*c+.36+.12*(1-c);for(const f of[-1,1]){a.save(),a.scale(f,1),a.rotate(.1*He(l));const p=-h*.48;a.beginPath(),a.moveTo(0,0),a.quadraticCurveTo(.18,p*.8,.5,p);for(let v=1;v<=6;v++)a.quadraticCurveTo(.54-v*.045,p+v*.026+.018,.51-v*.045,p+v*.019);a.quadraticCurveTo(.1,.12,0,.06);const g=a.createLinearGradient(0,0,.43,p);g.addColorStop(0,f===1?"#fae2c3":"#c99e76"),g.addColorStop(1,"#fffdf5"),a.fillStyle=g,a.fill(),a.strokeStyle="#fff7dc",a.lineWidth=.009,a.stroke(),a.restore()}a.fillStyle="#fff7e1",a.beginPath(),a.moveTo(-.23,.12),a.lineTo(-.19,.2),a.lineTo(.07,.03),a.fill(),re(a,0,.03,.12,.054,"#fff7e9"),re(a,.106,-.015,.042,.04,"#fff8ee"),cn(a,.14,-.018,.184,-.012,.016,"#d39a54"),a.restore()}function OC(a,t,i,s,l,c,h,f){const p=h%16,g=(f%13-3.1)/.85;if(g>0&&g<1){a.save(),a.globalAlpha=pt(he*g);const v=1085+37*g,m=683-43*g;cn(a,v-3,m+4,v+3,m-4,1.7,"#fff5c9"),ue(a,v,m,9,6,"#ffe19a"),a.restore()}(t%29<l||t%29>l+.26)&&J3(a,t,!1),Qo.width===540&&a.drawImage(Qo,1200,120),ex.forEach((v,m)=>{const _=Te(c/(10+m*3)+(m?.77:.59));a.save(),a.globalAlpha=bt(0,.14,_)*bt(1,.81,_)*(1-i*bt(390,460,_*855)),a.translate(1435+105*pt(_*6+m)+m*68,855*_),a.rotate(1.15*pt(_*8+m));const x=He(_*17);a.scale(.94,m===0?.1+.9*Math.abs(x):.79+.21*x),m===0&&x<0&&(a.globalAlpha*=1-.36*bt(0,.25,-x)),a.drawImage(v,-v.width/2,-v.height/2),a.restore()});for(let v=0;v<5;v++){let m=Te((c+1.4*v)/8.7);a.globalAlpha=pt(m*he)*.94;const _=v<2?420+132*v+95*pt(5*m+v):1210+68*v+m*150+60*pt(5*m+v);i&&_>1360&&m>.35&&m<.8&&(a.globalAlpha*=1-i),gm(a,_,-12+1140*m,15+v*4,c*1.7+v)}a.globalAlpha=1;for(let v=0;v<7;v++){const m=Te(h/12.4+v/7);a.globalAlpha=bt(0,.12,m)*bt(1,.87,m)*(1-i*.78*bt(340,440,490-460*m)),G_(a,1302+363*m+74*pt(v*8+m*2),465+v*9-498*m-52*pt(4*m+v),[38,64,49,85,46,58,36][v],v*3+11*h-3.45*pt(3.1*h+v))}if(!s&&p>2&&p<3&&(a.globalAlpha=.78*pt(he*(p-2))*(1-bt(0,.45,i)),G_(a,1970-530*(p-2),345-375*(p-2),246,h*11)),a.globalAlpha=1,!i&&p>7&&p<9){const v=(p-7)/2;a.globalAlpha=pt(v*he)*.65,ue(a,1110,606+65*v,19,13,"#fff4b6"),a.globalAlpha=1}if(i>0&&Gf.naturalWidth){if(a.save(),a.translate(1534,707),a.rotate(-.31),a.globalAlpha=i*.74,re(a,0,2,56,3,"rgba(16,20,30,.35)"),a.restore(),a.save(),a.globalAlpha=bt(.12,.81,i),i<1){a.beginPath();for(let v=0;v<2;v++)for(let m=0;m<=60;m++){const _=5*(v?60-m:m);a.lineTo(1372+_,702+(v?1:-1)*(i*(v?215:340)+8*pt(_*.17)+5*pt(_*.47)))}a.clip()}tx.naturalWidth?LC(a):a.drawImage(Gf,1377,466,286,381),a.restore()}}function PC(a,t,i,s,l,c,h){const f=t%19,p=f>4&&f<4.85&&s<0?pt((f-4)*3.69)**2:0,g=t%6.7;if(g<1.2){const m=tn(0,g-.82)**2;re(a,1075-160*m,356+1490*m,2,1+g*3,"#bef2ffb3")}p&&(a.globalAlpha=p,ue(a,636,91,520,275,"#a3dcffab"),ue(a,1070,366,120,80,"#a4e6ff88"),cn(a,711,992,910,858,3,"#c9efff"),a.globalAlpha=1);for(let m=0;m<(h?100:240);m++){const _=m<9?i:m<125?.85*i+.15*t:.68*i+.32*t,E=Te(_*(.45+.5*xt(m+3))+xt(m+7))*1250-80,T=2100*xt(m)-200+E*.215;if(T>1100&&T<1490&&E<405)continue;const M=bt(1300,1690,T)*bt(550,930,E),S=bt(.13,.79,M*l);if(S>=1)continue;const R=m<9?3.4:1.1,C=((m<9?118:59)*c+2)*(1-S);cn(a,T,E,T-C*.215,E-C,R,M>.4?"#ffd6936a":m<9?"#cce6ff8c":"#c3e2ff48"),m<9&&c<.65&&re(a,T,E,3.6,6.3,"#dcfaffae",1.3)}for(let m=0;m<12;m++){const _=Te(i*1.52+xt(m)),x=m===0?737:m===1?862:560+405*xt(m+12),E=m===0?610:m===1?323:655-(x-560)*.85+210*(xt(m+27)-.5);if(_<.53){const T=(.53-_)*560;cn(a,E-T*.215-5,x-T-22,E-T*.215,x-T,1.4,"#c9eaff85");continue}if(a.globalAlpha=(1-_)*1.55,re(a,E,x,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),m<2){const T=(_-.53)*46;for(const M of[-1,1])cn(a,E+M*T,x-1,E+M*T+7,x-1,2.2,"#ffcf8c"),cn(a,E+M*T-4,x+2,E+M*T+4,x+2,2,"#362b36")}a.globalAlpha=1}const v=i%5.6-1;if(v>0&&v<1.83){const m=bt(0,1.38,v),_=tn(0,v-1.38),x=1009-30*m+_*10,E=735+47*m+_*_*704;a.save(),a.globalAlpha=bt(0,.6,v)*bt(1.83,1.64,v),re(a,x,E,3.5,5+_*13,"#263346"),re(a,x-1,E-2,1.8,3,"#caecff"),a.restore()}if(s>.32&&s<1.84){const m=bt(.32,1.86,s),_=1615+39*m,x=678+185*m;a.globalAlpha=bt(.32,.54,s)*bt(1.84,1.53,s),re(a,_,x,4,9,"#a0bedb",1.5),ue(a,_+1,x+4,6,6,s>1?"#ffb245":"#fff"),a.globalAlpha=1}ue(a,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let m=0;m<15;m++){const _=Te(t*(.7+xt(m)*.5)+xt(m)),x=1490+xt(m)*276+95*_,E=1010-(x-1490)*.52-_*90;a.globalAlpha=pt(he*_)*(.45+l*.5),cn(a,x,E,x+2+l*15,E-5-l*19,1+xt(m)*2,"#ffb44e")}if(a.globalAlpha=1,l>0){a.save(),a.globalAlpha=l;for(let m=0;m<19;m++){const _=Te(t*1.45+xt(m)),x=pt(he*_),E=1485+205*xt(m+23),T=1017-(E-1485)*.52,M=35+x*(45+125*xt(m+6)),S=M*(.26+.76*xt(m)),R=28*pt(t*9+m*2);a.beginPath(),a.moveTo(E,T),a.bezierCurveTo(E+M*.35,T-5-R,E+M*.47,T-S*.86+R,E+M,T-S),a.bezierCurveTo(E+M*.51,T-S*.76+R,E+M*.48,T+19-R,E,T),a.fillStyle=m%3?"#ff721fb0":"#ffda74bb",a.fill(),a.strokeStyle="#ffde8ca6",a.lineWidth=1.6,a.stroke()}for(let m=0;m<33;m++){const _=Te(t*1.32+xt(m)),x=1502+280*xt(m+44)+90*_,E=1020-(x-1500)*.47-180*_;cn(a,x,E,x+10,E-13,2,"#ffc46adc")}for(let m=0;m<12;m++)ue(a,1650+m*14+pt(t*6+m)*23,900-m*27,45,80,"#fff1d637");cn(a,804,932,921,853,4,"#ffdc85");for(let m=0;m<30;m++){const _=715+m*9,x=803-m*5+12*pt(m+t*3);cn(a,x,_,x+47*xt(m),_,3,"#ffab5759")}a.restore()}}const k_=[[82,118,1.2],[128,72,1.3],[218,124,1],[335,58,1.4],[412,56,1.2],[538,44,1.3],[582,84,1.2],[674,48,1.5],[748,138,1.1],[798,42,1.3],[842,62,1.4],[1156,52,1.3],[1834,92,1.1],[272,232,1],[616,186,1.1],[1212,152,1]],q_=[[1790,298,6.8,"rgba(255,112,96,","rgba(255,196,178,"],[296,590,9.4,"rgba(138,224,255,","rgba(225,248,255,"]],X_=[[1274,598],[1398,566],[1522,710],[1178,638],[1400,860]],W_=[[[475,1072],[575,965],[685,882],[762,815],[838,762]],[[358,1082],[455,1004],[548,922],[635,860],[712,812]],[[588,1080],[695,985],[786,916],[864,855],[912,795]]],op=[[[710,412],[728,336],[775,294],[828,304],[856,355],[852,422]],[[758,415],[774,328],[804,298],[826,352],[818,422]],[[352,470],[372,315],[455,310],[486,445],[618,515],[685,455]],[[1018,224],[1086,178],[1144,245],[1175,370],[1060,445],[986,488],[795,680]],[[142,760],[255,725],[292,608],[352,602],[388,705],[682,688],[630,775],[330,965]],[[1045,134],[972,85],[892,132],[894,248],[982,305],[1160,215],[1365,118],[1610,96],[1810,178]]];function zC(a,t,i,s,l){a.save(),a.translate(t,i),a.rotate(l);const c=Math.max(.75,s*.13);a.strokeStyle="rgba(234,247,255,0.9)",a.lineWidth=c,a.lineCap="round";for(let h=0;h<6;h++){const f=h*Ge/6,p=He(f),g=pt(f);if(a.beginPath(),a.moveTo(0,0),a.lineTo(p*s,g*s),s>=4.2){const v=p*s*.58,m=g*s*.58,_=s*.34;a.moveTo(v,m),a.lineTo(v+He(f+.62)*_,m+pt(f+.62)*_),a.moveTo(v,m),a.lineTo(v+He(f-.62)*_,m+pt(f-.62)*_)}a.stroke()}re(a,0,0,s*.22,s*.22,"rgba(255,253,245,0.95)"),a.restore()}function BC(a,t,i,s,l,c){const h=a.createRadialGradient(t,i,0,t,i,s);c?(h.addColorStop(0,"rgba(255,244,225,"+(l*.85).toFixed(3)+")"),h.addColorStop(.55,"rgba(240,234,245,"+(l*.42).toFixed(3)+")"),h.addColorStop(1,"rgba(220,235,255,0)")):(h.addColorStop(0,"rgba(232,246,255,"+(l*.85).toFixed(3)+")"),h.addColorStop(.52,"rgba(195,228,255,"+(l*.38).toFixed(3)+")"),h.addColorStop(1,"rgba(180,220,255,0)")),a.fillStyle=h,a.beginPath(),a.arc(t,i,s,0,Ge),a.fill()}function Ko(a,t,i,s,l,c,h,f,p){a.save(),a.translate(t,i),a.rotate(c),a.globalAlpha=h;const g=a.createLinearGradient(-s,0,s,0);if(g.addColorStop(0,"rgba(180,232,255,0)"),g.addColorStop(.32,p),g.addColorStop(.5,f),g.addColorStop(.68,p),g.addColorStop(1,"rgba(180,232,255,0)"),a.fillStyle=g,a.beginPath(),a.moveTo(-s,0),a.quadraticCurveTo(0,-1.6,s,0),a.quadraticCurveTo(0,1.6,-s,0),a.closePath(),a.fill(),l>1){const v=a.createLinearGradient(0,-l,0,l);v.addColorStop(0,"rgba(255,245,210,0)"),v.addColorStop(.35,p),v.addColorStop(.5,f),v.addColorStop(.65,p),v.addColorStop(1,"rgba(255,245,210,0)"),a.fillStyle=v,a.beginPath(),a.moveTo(0,-l),a.quadraticCurveTo(1.3,0,0,l),a.quadraticCurveTo(-1.3,0,0,-l),a.closePath(),a.fill()}a.restore()}function Y_(a,t,i,s=1,l=!1){const c=bt(.22,.44,t)*bt(4.65,3.85,t),h=tn(0,1-i/.65),f=c*h*s;if(f<=.008)return;const p=l?0:bt(.24,.39,t)*bt(1.18,.48,t),g=l?1:1-.24*bt(.26,.5,t)*bt(4.3,3.6,t),v=[[1278.5,407.2,13.4,8.6,7.8,.1],[1346.5,415.4,14.2,8.5,8.2,.06]];for(const[m,_,x,E,T,M]of v){a.save(),a.translate(m,_),a.rotate(M),a.beginPath(),a.moveTo(-x,-.5),a.quadraticCurveTo(0,-E*1.95,x,-.5),a.quadraticCurveTo(0,E*2.15,-x,-.5),a.closePath(),a.clip();const S=a.createLinearGradient(0,-T,0,T*1.05);S.addColorStop(0,"rgba(42,26,8,"+(.94*f).toFixed(3)+")"),S.addColorStop(.3,"rgba(128,84,22,"+(.92*f).toFixed(3)+")"),S.addColorStop(.56,"rgba(232,182,74,"+(.94*f).toFixed(3)+")"),S.addColorStop(.78,"rgba(255,232,146,"+(.96*f).toFixed(3)+")"),S.addColorStop(.94,"rgba(170,236,255,"+(.92*f).toFixed(3)+")"),S.addColorStop(1,"rgba(54,84,112,"+(.85*f).toFixed(3)+")"),a.fillStyle=S,a.beginPath(),a.ellipse(0,.6,T*1.02,T*1.02,0,0,Ge),a.fill(),a.strokeStyle="rgba(24,30,46,"+(.88*f).toFixed(3)+")",a.lineWidth=1.25,a.beginPath(),a.ellipse(0,.6,T*.99,T*.99,0,0,Ge),a.stroke(),a.save(),a.globalCompositeOperation="lighter";const R=a.createRadialGradient(0,T*.42,.5,0,T*.42,T*.68);R.addColorStop(0,"rgba(255,246,196,"+(.72*f).toFixed(3)+")"),R.addColorStop(.6,"rgba(165,232,255,"+(.42*f).toFixed(3)+")"),R.addColorStop(1,"rgba(165,232,255,0)"),a.fillStyle=R,a.beginPath(),a.arc(0,T*.42,T*.68,0,Ge),a.fill(),a.globalAlpha=.72*f,a.strokeStyle="#ffefc2",a.lineWidth=.65,a.beginPath(),a.arc(0,.6,T*.62,0,Ge),a.stroke();for(let b=0;b<8;b++){const z=b*Ge/8+t*.52;cn(a,He(z)*T*.4,.6+pt(z)*T*.4,He(z)*T*.84,.6+pt(z)*T*.84,.5,b%2===0?"#ffeeb8":"#b8ecff")}a.globalCompositeOperation="source-over",a.globalAlpha=.96*f,re(a,0,.6,T*.34*g,T*.41*g,"#09101d"),re(a,0,.6,T*.37*g,T*.44*g,"rgba(255,222,126,"+(.82*f).toFixed(3)+")",.65);const C=a.createLinearGradient(0,-T,0,-T*.12);if(C.addColorStop(0,"rgba(16,12,18,"+(.62*f).toFixed(3)+")"),C.addColorStop(1,"rgba(16,12,18,0)"),a.fillStyle=C,a.fillRect(-x,-E*1.2,x*2,E*1.1),re(a,-T*.36,-T*.3,1.8,1.5,"rgba(255,254,248,0.98)"),re(a,T*.34,T*.36,.95,.85,"rgba(205,244,255,0.94)"),a.restore(),a.restore(),!l){a.save(),a.globalCompositeOperation="lighter";const b=22+p*72,z=5+p*14;Ko(a,m,_+.6,b,z,M+.03,(.46+.46*p)*f,"rgba(255,250,230,0.96)","rgba(244,202,102,0.58)"),Ko(a,m-2.4,_-2,9+p*15,9+p*15,M+.78,(.32+.38*p)*f,"rgba(235,252,255,0.92)","rgba(155,228,255,0.48)"),ue(a,m,_+1.5,T*1.28,T*1.15,"rgba(248,208,112,"+(.16*f).toFixed(3)+")"),a.restore()}}}function IC(a,t){if(t<=.005)return;const i=[[1278,407,13.5,9.2,.1,"#ab9591","#3d2f2e"],[1346,415,14.5,8.8,.06,"#ac9797","#392b2c"]];for(const[s,l,c,h,f,p,g]of i){if(a.save(),a.translate(s,l),a.rotate(f),a.beginPath(),a.moveTo(-c,-1),a.quadraticCurveTo(0,-h*2.15,c,-1),a.quadraticCurveTo(0,h*(-1.95+3.7*t),-c,-1),a.fillStyle=p,a.fill(),t>.35){const v=(t-.35)/.65;a.beginPath(),a.moveTo(-c*.9,1.5),a.quadraticCurveTo(0,h*1.45,c*.9,1.5),a.quadraticCurveTo(0,h*(1.45-.85*v),-c*.9,1.5),a.fillStyle=p,a.fill()}a.beginPath(),a.moveTo(-c*1.02,-.8),a.quadraticCurveTo(0,h*(-1.85+3.55*t),c*1.02,-.5),a.lineWidth=1.95,a.lineCap="round",a.strokeStyle=g,a.stroke(),a.restore()}}function FC(a,t,i,s,l,c,h,f,p,g,v,m,_){let x=0;if(!_)if(l>=0)l>=.12&&l<=.32?x=bt(.12,.2,l)*bt(.32,.24,l):l>=4.55&&l<=4.88&&(x=bt(4.55,4.65,l)*bt(4.88,4.71,l));else{const R=t%37,C=[4.8,12.6,21.9,31.4];for(const b of C){const z=R-b;if(z>=0&&z<=.285){x=bt(0,.085,z)*bt(.285,.13,z);break}}}if(l>=0)if(_){const R=bt(0,.32,l)*bt(1.1,.68,l);R>0&&Y_(a,.75,0,R,!0)}else Y_(a,l,x,1,!1);if(x>.01&&IC(a,x),x<.2&&l<0&&!_){const R=.1+.08*pt(t*.85);a.save(),a.globalCompositeOperation="lighter";for(const[C,b]of[[1278,410],[1346,418]])ue(a,C,b,7.5,4.5,"rgba(165,232,255,"+R.toFixed(3)+")"),re(a,C-2.6,b-4.8,1.2,1.2,"rgba(240,252,255,"+(.28+.22*pt(t*1.1+C)).toFixed(3)+")");a.restore()}if(!_){a.save(),a.globalCompositeOperation="lighter";for(let C=0;C<k_.length;C++){const[b,z,I]=k_[C],w=.22+.58*(.5+.5*pt(t*(1.1+C%5*.35)+C*2.3));re(a,b,z,I,I,"rgba(232,244,255,"+w.toFixed(3)+")"),w>.68&&I>1.25&&Ko(a,b,z,5.5,5.5,0,(w-.62)*1.4,"#ffffff","rgba(195,232,255,0.5)")}const R=t%21;if(R>4.2&&R<5.35){const C=(R-4.2)/1.15,b=145+C*395,z=52+C*112,I=pt(he*C)*.72,w=a.createLinearGradient(b-95,z-27,b,z);w.addColorStop(0,"rgba(205,238,255,0)"),w.addColorStop(.7,"rgba(225,244,255,"+(I*.45).toFixed(3)+")"),w.addColorStop(1,"rgba(255,253,245,"+I.toFixed(3)+")"),a.strokeStyle=w,a.lineWidth=1.45,a.beginPath(),a.moveTo(b-95,z-27),a.lineTo(b,z),a.stroke(),re(a,b,z,1.8,1.8,"rgba(255,253,245,"+I.toFixed(3)+")")}for(let C=0;C<q_.length;C++){const[b,z,I,w,V]=q_[C],N=(t+C*2.4)%I,D=N<1.35?pt(he*N/1.35):0,q=.14+.68*D*D;ue(a,b,z,13+D*10,13+D*10,w+(q*.52).toFixed(3)+")"),re(a,b,z,1.6+D*.9,1.6+D*.9,V+(.35+q*.62).toFixed(3)+")")}a.restore()}const E=tn(h,c*.85),T=_?.25:.34+.18*pt(t*.88)+E*.62;if(a.save(),a.globalCompositeOperation="lighter",ue(a,1018,114,11+E*10,8+E*7,"rgba(255,176,56,"+Math.min(.95,T).toFixed(3)+")"),re(a,1018,114,2.5+E*1.1,2.2+E*.8,"rgba(255,244,198,"+Math.min(1,.55+T*.5).toFixed(3)+")"),Ko(a,1018,114,18+E*54,5+E*12,-.08,Math.min(.92,.26+E*.72),"rgba(255,248,214,0.95)","rgba(255,168,52,0.58)"),a.restore(),!_){const R=m?5:10;for(let C=0;C<R;C++){const b=Te(s*(.08+.04*xt(C+12))+xt(C+5)),z=885+xt(C+3)*680+b*115,I=88+xt(C+19)*175+b*32+pt(t*.95+C)*9,w=pt(he*b);if(C%3===0){a.save(),a.globalCompositeOperation="lighter";const V=w*(.34+E*.52);re(a,z,I,1.35,1.35,"rgba(255,204,112,"+V.toFixed(3)+")"),a.restore()}else a.save(),a.translate(z,I),a.rotate(t*.7+C),a.fillStyle="rgba(14,17,26,"+(w*.55).toFixed(3)+")",a.fillRect(-2.4,-1,4.8,2),a.restore()}if(h>.06){const C=op[op.length-1];a.save(),a.globalCompositeOperation="lighter";for(let b=0;b<C.length-1;b++){const z=b/(C.length-1),I=Math.exp(-(((z-(1-h))*3.6)**2)),w=h*(.16+.78*I);cn(a,C[b][0],C[b][1],C[b+1][0],C[b+1][1],1.4+I*1.4,"rgba(255,206,108,"+w.toFixed(3)+")")}a.restore()}}if(!_){const R=m?4:8;for(let z=0;z<R;z++){const I=Te(s*(.048+.028*xt(z+81))+z/R),w=z>=R/2,V=w?540+I*640:-140+I*1240,N=w?265+z%4*78+pt(t*.45+z)*10:695+z%4*68+pt(t*.36+z)*14,D=pt(he*I)*(w?.115:.095);ue(a,V,N,w?115:195,w?14:30,"rgba(210,232,250,"+D.toFixed(3)+")")}const C=tn(0,pt(t*.56)*pt(t*.21)),b=tn(C*.46,c*.9);if(b>.05||f>.03){const z=Te(t*.14),I=1-f;a.save(),a.globalCompositeOperation="lighter",a.lineCap="round",a.lineJoin="round";for(let w=0;w<W_.length;w++){const V=W_[w];for(let N=0;N<V.length-1;N++){const D=N/(V.length-1),q=Math.exp(-(((D-z)*3.8)**2)),ct=Math.exp(-(((D-I)*4.2)**2)),W=Math.min(.95,b*(.2+.68*q)+f*(.16+.78*ct));if(W<.04)continue;const K=tn(q*b,ct*f);cn(a,V[N][0],V[N][1],V[N+1][0],V[N+1][1],1.3+K*1.6,c>.25?"rgba(242,248,255,"+W.toFixed(3)+")":"rgba(186,230,255,"+W.toFixed(3)+")")}}a.restore()}}if(!_&&l<0){const R=t%9.6;if(R>1.2&&R<2.85){const C=(R-1.2)/1.65,b=pt(he*C)*.19,z=1299+C*38,I=460+C*7-pt(C*he)*6;ue(a,z,I,13+C*22,8+C*13,"rgba(228,242,255,"+b.toFixed(3)+")")}}if(!_){const R=t%7.6;if(R<.95){const C=K3(t/7.6)%X_.length,[b,z]=X_[C],I=pt(he*R/.95)*.88;a.save(),a.globalCompositeOperation="lighter",Ko(a,b,z,15,15,.15,I,"#f4fffc","rgba(128,255,222,0.72)"),ue(a,b,z,12,12,"rgba(155,255,232,"+(I*.55).toFixed(3)+")"),a.restore()}}if(!_){const R=m?26:54,b=R+(m?44:92);for(let w=0;w<b;w++){const V=w>=R,N=V?.115+.075*xt(w+3):.055+.038*xt(w+7),q=Te(i*N+xt(w+11))*1160-35,ct=V?30*pt(i*(1.25+xt(w+5))+w*2.1)+12*He(i*2.1+w*1.4):12*pt(i*(.95+xt(w+5))+w*1.9),W=Te(xt(w)+s*(V?.032:.013))*2060-70+ct,K=(W-1312)/128,X=(q-412)/104;if(K*K+X*X<1)continue;const B=V?1.85+xt(w+17)*2.45:.85+xt(w+23)*.85,F=V?.55+xt(w+29)*.38:.28+xt(w+31)*.26,P=w%6===0?"rgba(255,244,224,"+F.toFixed(3)+")":"rgba(232,246,255,"+F.toFixed(3)+")";re(a,W,q,B,B,P),V&&B>3.2&&ue(a,W,q,B*2.4,B*2.4,"rgba(215,240,255,"+(F*.24).toFixed(3)+")")}const z=m?9:22;for(let w=0;w<z;w++){const V=Te(i*(.125+.055*xt(w+41))+xt(w+53)),N=V*1180-45,D=Te(xt(w+61)+s*.042)*2080-80+pt(i*1.5+w*1.7)*44,q=Math.hypot((D-1312)/205,(N-412)/180),ct=_n((q-.85)/.42);if(ct<=.02)continue;a.save(),a.globalAlpha=pt(he*V)*.84*ct;const W=5.2+xt(w+71)*4.8;zC(a,D,N,W,i*(.75+xt(w))+w),ue(a,D,N,W*2.1,W*2.1,"rgba(202,236,255,0.24)"),a.restore()}const I=m?5:10;for(let w=0;w<I;w++){const V=Te(i*(.165+.06*xt(w+91))+xt(w+97)),N=V*1240-80,D=Te(xt(w+103)+s*.062)*2140-110+pt(i*1.15+w*2.4)*58,q=Math.hypot((D-1345)/280,(N-505)/300),ct=_n((q-.85)/.5);if(ct<=.02)continue;const W=17+xt(w+109)*23,K=pt(he*V)*(.21+xt(w+113)*.15)*ct;BC(a,D,N,W,K,w%4===0)}}if(!_&&v.length){a.save(),a.globalCompositeOperation="lighter";for(const R of v){const C=tn(0,1-R.age/.55)*.52;if(C<=.02)continue;const b=1.6+(1-R.age/.55)*1.4;re(a,R.x,R.y,b,b,"rgba(225,244,255,"+C.toFixed(3)+")"),ue(a,R.x,R.y,7,7,"rgba(182,226,255,"+(C*.55).toFixed(3)+")")}a.restore()}if(!_)for(const R of g){const C=_n(R.age/1.05);if(C>=1)continue;const b=pt(he*C)*(1-C*.25);a.save(),a.globalCompositeOperation="lighter";const z=16+C*(R.zone==="moon"?115:R.zone==="serpent"?98:82);a.globalAlpha=b*.72,re(a,R.x,R.y,z,z,R.zone==="serpent"?"#ffcf78":R.zone==="moon"?"#f2f8ff":"#bceaff",1.25*(1-C*.5)),C<.35&&Ko(a,R.x,R.y,36*(1-C/.35),18*(1-C/.35),R.x*.03,(1-C/.35)*.85,"#ffffff",R.zone==="serpent"?"rgba(255,204,112,0.65)":"rgba(180,235,255,0.65)");for(let I=0;I<10;I++){const w=I*Ge/10+R.x*.017+(I%2?.14:-.11),V=12+C*(54+I%4*24),N=R.x+He(w)*V+C*C*28,D=R.y+pt(w)*V+C*C*18,q=(2.6+I%3*1.4)*(1-C*.45);a.save(),a.translate(N,D),a.rotate(w+C*4.5),a.fillStyle=I%3===0?"rgba(255,242,196,"+(b*.88).toFixed(3)+")":"rgba(206,242,255,"+(b*.88).toFixed(3)+")",a.beginPath(),a.moveTo(0,-q),a.lineTo(q*.55,q*.25),a.lineTo(-q*.45,q*.75),a.closePath(),a.fill(),a.restore()}a.restore()}if(l<0||_)return;if(l>=.4&&l<=1.7){const R=_n((l-.4)/1.25),C=24+R*980,b=pt(he*R)*(1-R*.3)*.72;a.save(),a.globalCompositeOperation="lighter",re(a,1312,411,C,C*.82,"rgba(232,246,255,"+b.toFixed(3)+")",1.8*(1-R*.5)),re(a,1312,411,C*.94,C*.77,"rgba(255,232,164,"+(b*.62).toFixed(3)+")",1),a.restore()}const M=bt(.55,1.05,l)*bt(3.85,3.15,l);if(M>.01){a.save(),a.globalCompositeOperation="lighter",a.translate(1312,411);for(const[R,C,b,z,I]of[[188,.24,4,1.15,"rgba(225,244,255,"],[246,-.15,6,.95,"rgba(255,236,176,"]]){a.strokeStyle=I+(.58*M).toFixed(3)+")",a.lineWidth=z;for(let w=0;w<b;w++){const V=w*Ge/b+l*C;a.beginPath(),a.arc(0,0,R,V,V+Ge/b*.58),a.stroke()}for(let w=0;w<24;w++){const V=w*Ge/24+l*C,N=w%6===0,D=R-(N?11:4.5);cn(a,He(V)*D,pt(V)*D,He(V)*R,pt(V)*R,N?1.45:.72,N?"rgba(255,236,174,"+(.78*M).toFixed(3)+")":"rgba(188,232,255,"+(.48*M).toFixed(3)+")")}}a.restore()}if(l>=.68&&l<=2.35){const C=1320-_n((l-.68)/1.48)*1240,b=pt(he*_n((l-.68)/1.67));a.save(),a.globalCompositeOperation="lighter";for(const z of op)for(let I=0;I<z.length-1;I++){const w=(z[I][0]+z[I+1][0])*.5,V=Math.abs(w-C),N=Math.exp(-((V/175)**2))*b;N<.05||(cn(a,z[I][0],z[I][1],z[I+1][0],z[I+1][1],1.25,"rgba(255,236,172,"+(.72*N).toFixed(3)+")"),re(a,z[I][0],z[I][1],2.3,2.3,"rgba(196,240,255,"+(.82*N).toFixed(3)+")"))}a.restore()}const S=bt(1.45,1.95,l)*bt(3.65,3.05,l);if(S>.01){if(a.save(),a.globalCompositeOperation="lighter",p==="zihang")for(let R=0;R<28;R++){const C=Te((l-1.45)*.92+xt(R+88)),b=240+xt(R+14)*760+C*58,z=860-xt(R+26)*260-C*125;a.globalAlpha=pt(he*C)*S*.88,cn(a,b,z,b+6,z-11,1.75,R%3?"#8be8ff":"#fff3c4")}else if(p==="mingfei"){const R=_n((l-1.55)/1.75);if(R>0&&R<1){a.save(),a.globalAlpha=pt(he*R)*S*.78;const C=160+R*680,b=365-R*175-pt(he*R)*42;a.translate(C,b),a.scale(76,76),a.rotate(-.24);const z=pt(l*9.5)*.48;a.strokeStyle="#dff6ff",a.lineWidth=.032,a.beginPath(),a.moveTo(-.48,-z),a.quadraticCurveTo(-.15,-.25-z*.5,0,0),a.quadraticCurveTo(.18,-.22-z*.6,.5,-z*.85),a.stroke(),ue(a,0,0,.58,.34,"rgba(195,238,255,0.48)"),a.restore()}}else if(p==="erii")for(let R=0;R<24;R++){const C=Te((l-1.45)*.62+xt(R+131)),b=190+xt(R+44)*860+C*125+pt(l*2.4+R)*18,z=180+xt(R+62)*620+C*75,I=pt(he*C)*S*.85;I<=.02||(a.save(),a.translate(b,z),a.rotate(l*1.6+R*.9),a.scale(1,.48+.52*Math.abs(He(l*2.1+R))),a.fillStyle=R%3===0?"rgba(255,214,232,"+I.toFixed(3)+")":"rgba(198,240,255,"+I.toFixed(3)+")",a.beginPath(),a.moveTo(0,-8),a.bezierCurveTo(6.5,-5,7,4,0,8),a.bezierCurveTo(-7,4,-6.5,-5,0,-8),a.fill(),a.restore())}a.restore()}if(l>=3.25&&l<=4.55){const R=_n((l-3.25)/1.3);a.save(),a.globalCompositeOperation="lighter";for(let C=0;C<(m?28:58);C++){const b=110+xt(C+9)*1680,z=90+xt(C+15)*900;if(b>1120&&b<1610&&z>240&&z<1040)continue;const I=190+xt(C+21)*310,w=42+xt(C+33)*125,V=b+I*R*R,N=z+w*R,D=bt(0,.14,R)*(1-R)*.92;if(D<=.02)continue;const q=2.6+xt(C+47)*4.4;a.save(),a.translate(V,N),a.rotate(R*6.5+C*1.3),a.fillStyle=C%3===0?"rgba(255,241,196,"+D.toFixed(3)+")":C%5===0?"rgba(222,206,255,"+D.toFixed(3)+")":"rgba(206,242,255,"+D.toFixed(3)+")",a.beginPath(),a.moveTo(0,-q),a.lineTo(q*.62,q*.1),a.lineTo(-q*.35,q*.85),a.closePath(),a.fill(),a.restore()}a.restore()}}const Z_=["Sakura 最好了。","世界很温柔。","04.24 世界上最暖和的地方在天空树的顶上","我们都是小怪兽","Sakura & 绘梨衣のDuck"],j_=[[795,528,.4],[836,542,1.3],[884,518,2.1],[922,554,.8],[962,535,3],[1018,560,1.7],[1066,512,2.6],[1198,548,.5],[1242,526,2.9],[1284,564,1.1],[1336,532,3.6],[1385,556,2.2],[1432,524,.9],[1488,568,2.7],[1536,544,1.5],[1594,578,3.2],[1642,552,.3],[1715,594,2],[855,612,1.8],[948,628,3.4],[1262,624,.7],[1362,636,2.4],[1468,618,1.2],[1568,642,3.8]];function HC(a,t,i,s,l,c){const h=l-i,f=c-s,p=h*h+f*f;if(p<1e-4)return(a-i)*(a-i)+(t-s)*(t-s);const g=_n(((a-i)*h+(t-s)*f)/p),v=i+g*h,m=s+g*f;return(a-v)*(a-v)+(t-m)*(t-m)}let Mf=null;function VC(){if(Mf||typeof document>"u")return Mf;const a=(i,s,l,c)=>{const h=document.createElement("canvas");h.width=64,h.height=64;const f=h.getContext("2d"),p=g=>{f.beginPath(),c?(f.moveTo(-18*g,2*g),f.bezierCurveTo(-10*g,-12*g,11*g,-11*g,19*g,-1*g),f.bezierCurveTo(11*g,10*g,-7*g,12*g,-18*g,2*g)):(f.moveTo(-19*g,3*g),f.bezierCurveTo(-9*g,-11*g,10*g,-11*g,19*g,-3*g),f.lineTo(13*g,0),f.lineTo(18*g,5*g),f.bezierCurveTo(8*g,11*g,-10*g,11*g,-19*g,3*g)),f.closePath()};f.save(),f.translate(32,32),f.rotate(c?-.35:-.22);for(const[g,v,m]of[[1.48,l,.14],[1.3,s,.24],[1.1,s,.38],[.86,i,.58]])f.globalAlpha=m,f.fillStyle=v,p(g),f.fill();return f.restore(),h},t=()=>{const i=document.createElement("canvas");i.width=48,i.height=48;const s=i.getContext("2d"),l=s.createRadialGradient(24,24,1,24,24,22);return l.addColorStop(0,"rgba(255,232,175,0.92)"),l.addColorStop(.28,"rgba(255,126,58,0.58)"),l.addColorStop(.65,"rgba(218,56,28,0.18)"),l.addColorStop(1,"rgba(218,56,28,0)"),s.fillStyle=l,s.fillRect(0,0,48,48),i};return Mf={pinkBokeh:a("rgba(255,192,204,0.88)","rgba(255,148,168,0.68)","rgba(255,134,158,0.45)",!1),crimsonBokeh:a("rgba(255,58,92,0.92)","rgba(220,16,52,0.72)","rgba(180,8,42,0.45)",!0),emberBokeh:t()},Mf}function lc(a,t,i,s,l,c,h,f=1){if(h<=.015)return;a.save(),a.globalAlpha=h,a.translate(t,i),a.rotate(c),a.scale(f*s,s);const p=bt(-.42,.34,He(l*.155)),g=pt(l)*.82*p+.32+.14*(1-p);for(const v of[-1,1]){a.save(),a.scale(v,1),a.rotate(.08*He(l));const m=-g*.54;a.beginPath(),a.moveTo(0,-.02),a.bezierCurveTo(.18,m*.65,.42,m*1.08,.66,m*.94),a.quadraticCurveTo(.56,m*.72+.06,.45,m*.55+.08),a.quadraticCurveTo(.32,m*.36+.09,.18,.07),a.quadraticCurveTo(.08,.09,0,.05),a.closePath();const _=a.createLinearGradient(0,.06,.56,m);v===1?(_.addColorStop(0,"#f4d2cc"),_.addColorStop(.55,"#fff4e6"),_.addColorStop(1,"#fffaf0")):(_.addColorStop(0,"#c78c9c"),_.addColorStop(.65,"#f2c7c2"),_.addColorStop(1,"#ffe6d4")),a.fillStyle=_,a.fill(),a.strokeStyle="rgba(255,236,198,0.85)",a.lineWidth=.014,a.stroke(),a.restore()}a.fillStyle="#ffeae0",a.beginPath(),a.moveTo(-.28,.11),a.lineTo(-.22,.19),a.lineTo(.05,.03),a.closePath(),a.fill(),re(a,-.01,.025,.135,.048,"#fff2e6"),re(a,.125,-.018,.04,.036,"#fff7ed"),cn(a,.16,-.022,.205,-.014,.015,"#e8a268"),a.restore()}function nx(a,t,i,s,l,c,h,f){a.save(),a.translate(t,i),a.rotate(l),a.scale(1.18,.32+.68*Math.abs(c)),a.fillStyle=h,a.beginPath(),a.moveTo(-s*.92,s*.12),a.bezierCurveTo(-s*.45,-s*.72,s*.48,-s*.64,s*.96,-s*.06),a.bezierCurveTo(s*.52,s*.56,-s*.35,s*.66,-s*.92,s*.12),a.closePath(),a.fill(),f&&(a.strokeStyle=f,a.lineWidth=.8,a.stroke()),a.restore()}function Q_(a,t,i,s,l,c,h,f,p){a.save(),a.translate(t,i),a.rotate(l);const g=.36-.04*h+(.64+.04*h)*Math.abs(c);a.scale(1,g),a.fillStyle=f,a.beginPath();const v=(.85-.35*h)*s,m=(.88-.38*h)*s,_=(.24-.2*h)*s,x=(-.58-.54*h)*s,E=(.95+.13*h)*s;a.moveTo(0,E),a.bezierCurveTo(v,s*.45,m,-s*.55,_,-s*.94),a.lineTo(0,x),a.lineTo(-_,-s*.94),a.bezierCurveTo(-m,-s*.55,-v,s*.45,0,E),a.closePath(),a.fill(),p&&(a.strokeStyle=p,a.lineWidth=.85,a.stroke()),a.restore()}function GC(a,t,i,s,l,c,h,f){a.save(),a.translate(t,i),a.rotate(l),a.scale(1,.36+.64*Math.abs(c)),a.fillStyle=h,a.beginPath(),a.moveTo(0,s*.95),a.bezierCurveTo(s*.85,s*.45,s*.88,-s*.55,s*.24,-s*.92),a.lineTo(0,-s*.58),a.lineTo(-s*.24,-s*.92),a.bezierCurveTo(-s*.88,-s*.55,-s*.85,s*.45,0,s*.95),a.closePath(),a.fill(),a.restore()}function kC(a,t,i){const s=t%6.2,l=!i&&s>5.78&&s<6.08?Math.sin((s-5.78)/.3*he):0,c=tn(0,1-l/.62);if(c>.02){a.save(),a.globalCompositeOperation="lighter";const h=(.48+.52*pt(t*1.85))*c;for(const[f,p,g,v]of[[542,369,13,10],[611,365,10,10]])a.save(),a.beginPath(),a.ellipse(f,p,g,v,0,0,Ge),a.clip(),ue(a,f-g*.08,p+v*.34,g*.85,v*.52,"rgba(255,216,158,"+(.34*h).toFixed(3)+")"),re(a,f-g*.24,p-v*.2,1.8,1.8,"rgba(255,248,236,"+(.58*c).toFixed(3)+")"),a.restore();a.restore()}if(l>.04){a.save();for(const[h,f,p,g]of[[542,368,17,13],[611,364,13,12]]){const v=f-g+l*g*2.02;a.save(),a.beginPath(),a.ellipse(h,f,p+1,g+1,0,0,Ge),a.clip(),a.fillStyle="rgba(232,188,176,"+(.94*l).toFixed(3)+")",a.fillRect(h-p-2,f-g-2,(p+2)*2,v-(f-g-2)),a.strokeStyle="rgba(84,32,48,"+(.86*l).toFixed(3)+")",a.lineWidth=2.1,a.beginPath(),a.moveTo(h-p,v-1.5),a.quadraticCurveTo(h,v+2.5,h+p,v-1.2),a.stroke(),a.restore()}a.restore()}}function qC(a,t,i,s,l,c,h,f,p,g,v,m,_,x,E,T,M,S,R,C,b,z,I,w,V){const N=VC(),D=b>.05?Math.max(0,1-b*1.4):1,q=z>.005?1-bt(.02,.38,z):1,ct=D*q;if(s===0&&(ct>.02||p.length>0)){if(ct>.02){a.save(),a.globalAlpha=ct,a.save(),a.globalCompositeOperation="lighter";const W=.76+.24*pt(t*.68);ue(a,1473,310,360,270,"rgba(255,212,146,"+(.12*W).toFixed(3)+")");const K=[[2.68,920,145,.072,0],[2.84,1100,195,.095,1.3],[2.98,980,125,.064,2.7],[2.54,780,105,.048,4.1]];for(const[P,k,at,ht,Et]of K){const Zt=.68+.32*pt(t*.52+Et);a.save(),a.translate(1473,310),a.rotate(P+pt(t*.18+Et)*.012);const U=a.createLinearGradient(0,0,k,0);U.addColorStop(0,"rgba(255,226,172,"+(ht*Zt).toFixed(3)+")"),U.addColorStop(.52,"rgba(255,180,144,"+(ht*.52*Zt).toFixed(3)+")"),U.addColorStop(1,"rgba(255,158,157,0)"),a.fillStyle=U,a.beginPath(),a.moveTo(0,-at*.22),a.lineTo(k,-at),a.lineTo(k,at*.92),a.lineTo(0,at*.24),a.closePath(),a.fill(),a.restore()}const X=.35+.65*Math.pow(.5+.5*pt(t*1.9),3);ue(a,1134,42,16,16,"rgba(255,96,92,"+(.55*X).toFixed(3)+")"),re(a,1134,42,2.8,2.8,"rgba(255,218,200,"+(.85*X).toFixed(3)+")");const B=.65+.35*pt(t*1.15);if(ue(a,1138,432,88,36,"rgba(255,196,136,"+(.14*B+m*.26).toFixed(3)+")"),m>.01){const P=670-(1-m)*635;ue(a,1136,P,92,115,"rgba(244,148,255,"+(.34*m).toFixed(3)+")"),ue(a,1136,P+40,66,75,"rgba(255,216,144,"+(.28*m).toFixed(3)+")")}for(let P=0;P<j_.length;P++){const[k,at,ht]=j_[P],Et=.28+.72*(.5+.5*pt(t*(1.2+P%5*.24)+ht));ue(a,k,at,5.5,4.2,"rgba(255,214,142,"+(.26*Et).toFixed(3)+")"),re(a,k,at,1.25,1.25,"rgba(255,244,210,"+(.64*Et).toFixed(3)+")")}if(!V){const P=w?18:34;for(let k=0;k<P;k++){const at=Te(t*(.018+xt(k+7)*.02)+xt(k+13)),ht=Te(xt(k+19)+t*(.008+xt(k+23)*.012))*1920,Et=80+xt(k+29)*860-pt(t*.9+k)*18,Zt=Math.hypot(ht-575,Et-368),U=bt(75,165,Zt),j=pt(he*at)*(.22+.26*xt(k+37))*U;if(j<=.02)continue;const yt=1.4+xt(k+41)*2.6;ue(a,ht,Et,yt*3.2,yt*3.2,"rgba(255,224,162,"+(j*.52).toFixed(3)+")"),re(a,ht,Et,yt*.65,yt*.65,"rgba(255,248,225,"+j.toFixed(3)+")")}}const F=.14+.09*pt(t*2.1)+v*.54;if(ue(a,491,163,48+v*26,40+v*22,"rgba(255,228,128,"+(F*.64).toFixed(3)+")"),v>.04)for(let P=0;P<5;P++){const k=1-v,at=491+(P-2)*18+pt(k*6+P)*7,ht=132-k*(36+P*7),Et=pt(he*k)*.92;ue(a,at,ht,9,9,"rgba(255,232,146,"+(Et*.55).toFixed(3)+")"),re(a,at,ht,2.2,2.2,"rgba(255,252,232,"+Et.toFixed(3)+")")}a.restore()}if(!V){if(ct>.02){const K=w?4:7;for(let F=0;F<K;F++){const P=Te(t/18.5+F*.135+.08*xt(F+610)),k=820+P*1160+pt(F*3.1+P*4.5)*42,at=345-P*235+(F-3)*19+He(P*3.8+F)*18,ht=bt(0,.14,P)*bt(1,.84,P)*.72*ct,Et=26+F%3*7;lc(a,k,at,Et,F*2.4+t*8.6,-.22,ht,1)}const X=w?2:4;for(let F=0;F<X;F++){const P=Te(t/14.2+F*.24+.31),k=690+P*1320+pt(P*3.2+F*5)*34,at=415-P*315+(F-1.5)*36-pt(P*2.5+F)*22,ht=bt(160,260,Math.hypot(k-550,at-330)),Et=bt(0,.12,P)*bt(1,.86,P)*.88*ht*ct,Zt=44+F%2*14;lc(a,k,at,Zt,F*3.7+t*9.8,-.24,Et,1)}const B=t%13.5;if(!w&&B>3.2&&B<5.6){const F=(B-3.2)/2.4,P=1960-F*920,k=275-F*265+pt(F*he)*26,at=pt(F*he)*.76*ct;lc(a,P,k,128,t*8.2,.24,at,-1)}}const W=z>.005?1-bt(.16,.47,z):1;for(const K of p){const X=_n(K.age/K.life),B=bt(0,.09,X)*bt(1,.68,X)*.92*D*W;if(B<=.015)continue;const F=Math.atan2(K.vy,Math.abs(K.vx))*.55;lc(a,K.x,K.y,K.size,K.phase+K.age*14.5,K.vx>=0?F:-F,B,K.vx>=0?1:-1)}for(const K of g){const X=_n(K.age/K.life),B=bt(0,.12,X)*(1-X)*.82*D*W;B<=.02||(a.save(),a.globalAlpha=B,a.translate(K.x,K.y),a.rotate(K.ang+pt(K.age*3.4+K.phase)*.45),a.fillStyle="#fff5e8",a.beginPath(),a.ellipse(0,0,9.5,2.7,0,0,Ge),a.fill(),a.restore())}}ct>.04&&(a.save(),a.globalAlpha=ct,kC(a,t,V),a.restore())}if(s===1&&!V&&D>.02){if(a.save(),a.globalCompositeOperation="lighter",M<.95){const W=z>.005?bt(.58,.9,z):1,K=(1-M)*W;if(K>.01&&T<1.35){const X=bt(.05,.35,T)*bt(1.35,.85,T)*K;for(let B=0;B<(w?8:16);B++){const F=Te(t*(.28+xt(B+620)*.2)+xt(B+631)),P=B%2===0?40+xt(B+641)*340:1480+xt(B+643)*400,k=1040-F*920,at=pt(he*F)*.44*X;at<=.02||(ue(a,P,k,8,8,"rgba(255,48,82,"+(at*.55).toFixed(3)+")"),re(a,P,k,1.6,1.6,"rgba(255,232,226,"+at.toFixed(3)+")"))}}if(T>=.98&&T<=2.92){const X=bt(.98,1.22,T)*bt(2.92,2.52,T)*K;for(let B=0;B<(w?10:20);B++){const F=Te(t*(.85+xt(B+653)*.55)+xt(B+661)),P=-80+F*2080+(xt(B+673)-.5)*260,k=960-F*860+(xt(B+683)-.5)*280,at=Math.hypot((P-960)/340,(k-540)/260),ht=bt(.45,1.15,at),Et=pt(he*F)*.54*X*ht;Et<=.02||cn(a,P,k,P-28,k+14,B%3===0?1.85:1.2,B%3===0?"rgba(255,244,236,"+Et.toFixed(3)+")":"rgba(255,46,80,"+Et.toFixed(3)+")")}}}if(M>.01){for(const[X,B,F,P,k,at]of[[418,505,36,72,.4,"255,136,92"],[585,58,30,64,1.7,"255,52,126"],[1375,530,44,118,2.5,"228,118,255"],[1695,620,46,112,.9,"255,52,96"]]){const ht=.58+.42*pt(t*2.4+k)*He(t*1.1+k);ue(a,X,B,F,P,"rgba("+at+","+(.14*ht*M).toFixed(3)+")")}const W=.62+.38*pt(t*1.55);ue(a,884,348,82,96,"rgba(255,68,108,"+(.12*W*M).toFixed(3)+")");const K=w?14:26;for(let X=0;X<K;X++){const B=Te(t*(.11+xt(X+55)*.09)+xt(X+71)),F=360+xt(X+83)*1160+B*180+pt(t*1.35+X*1.7)*24,P=990-B*920,k=Math.hypot((F-895)/160,(P-520)/210),at=bt(.45,1.05,k),ht=pt(he*B)*(.28+.34*xt(X+109))*at*M;if(ht<=.02)continue;const Et=1.3+xt(X+121)*1.5;ue(a,F,P,Et*4.8,Et*4.8,X%4===0?"rgba(255,192,148,"+(ht*.48).toFixed(3)+")":"rgba(255,38,78,"+(ht*.54).toFixed(3)+")"),re(a,F,P,Et*.72,Et*.72,"rgba(255,238,232,"+(ht*.92).toFixed(3)+")")}}a.restore()}if((s===2||_>.04)&&!V){if(a.save(),a.globalCompositeOperation="lighter",_>.04){for(let W=0;W<(w?22:44);W++){const K=Te(t*1.55+xt(W+301)),X=xt(W+311)*1920,B=K*1160-40,F=pt(he*K)*_*.52;cn(a,X,B,X-4,B+44,1.35,W%3===0?"rgba(255,78,108,"+(F*.65).toFixed(3)+")":"rgba(156,210,255,"+F.toFixed(3)+")")}for(let W=0;W<(w?14:28);W++){const K=Te(t*(.65+xt(W+701)*.55)+xt(W+719)),X=xt(W+733)*1920+pt(t*4.5+W)*18,B=1120-K*1160,F=2.8+xt(W+743)*6.5,P=pt(he*K)*_*.55;re(a,X,B,F,F,"rgba(196,232,255,"+P.toFixed(3)+")",1.2),re(a,X-F*.3,B-F*.3,F*.25,F*.25,"rgba(242,250,255,"+(P*.85).toFixed(3)+")")}}if(s===2){const W=tn(R,bt(0,.14,E)),K=bt(3.95,3.1,S)*(1-R);if(R>.01){const B=R;for(const[F,P,k,at,ht,Et]of[[1040,1.92,920,165,.058,.2],[1160,1.99,980,210,.072,1.8],[910,1.88,840,135,.046,3.5]]){const Zt=.66+.34*pt(t*.56+Et);a.save(),a.translate(F,-35),a.rotate(P+pt(t*.19+Et)*.01);const U=a.createLinearGradient(0,0,k,0);U.addColorStop(0,"rgba(192,222,255,"+(ht*Zt*B).toFixed(3)+")"),U.addColorStop(.55,"rgba(156,194,242,"+(ht*.48*Zt*B).toFixed(3)+")"),U.addColorStop(1,"rgba(130,168,225,0)"),a.fillStyle=U,a.beginPath(),a.moveTo(0,-at*.28),a.lineTo(k,-at),a.lineTo(k,at*.94),a.lineTo(0,at*.28),a.closePath(),a.fill(),a.restore()}for(const[F,P,k,at]of[[848,175,28,.4],[1246,56,32,2.1],[1102,988,24,3.7]]){const ht=.45+.55*(.5+.5*pt(t*1.05+at));ue(a,F,P,k,k*.85,"rgba(255,196,128,"+(.16*ht*B).toFixed(3)+")")}for(let F=0;F<3;F++){const P=(t+F*1.62)%4.86,k=[395,825,1345][F]+pt(F*4.1+Math.floor((t+F*1.62)/4.86))*46,at=[988,972,966][F];if(P<.26){const ht=P/.26,Et=at-(1-ht*ht)*260,Zt=pt(ht*he)*.48*B;cn(a,k+(1-ht)*14,Et-18,k+(1-ht)*8,Et,1.15,"rgba(204,232,255,"+Zt.toFixed(3)+")")}else if(P<2.45){const ht=(P-.26)/2.19;for(const Et of[0,.24]){const Zt=_n((ht-Et)/(1-Et));if(Zt<=0||Zt>=1)continue;const U=(1-Zt)*(1-Zt)*bt(0,.08,Zt)*.44*B,j=8+Zt*84;re(a,k,at,j,j*.22,"rgba(206,228,255,"+U.toFixed(3)+")",1.25)}}}}for(const B of C){const F=_n(B.age/B.life);for(const P of[0,.22]){const k=_n((F-P)/(1-P));if(k<=0||k>=1)continue;const at=(1-k)*(1-k)*bt(0,.07,k)*.62,ht=10+k*B.maxRx;re(a,B.x,B.y,ht,ht*.23,"rgba(216,236,255,"+at.toFixed(3)+")",1.4)}}const X=w?16:30;for(let B=0;B<X;B++){const F=Te(t*(.036+xt(B+401)*.028)+xt(B+419)),P=220+xt(B+431)*1460-F*115+pt(t*.82+B)*16,k=24+F*960,at=K<.8?bt(.62,1.18,Math.hypot((P-845)/215,(k-315)/175)):1,ht=pt(he*F)*(.22+.3*xt(B+443))*tn(.36,W)*(.55+.45*tn(K,R*.75))*at;ht<=.02||(ue(a,P,k,6.4,6.4,"rgba(196,226,255,"+(ht*.54).toFixed(3)+")"),re(a,P,k,1.45,1.45,"rgba(238,248,255,"+ht.toFixed(3)+")"))}if(K>.03){const B=w?8:16;for(let F=0;F<B;F++){const P=Te(t*(.14+xt(F+503)*.11)+xt(F+521)),k=140+xt(F+541)*1640+pt(t*1.4+F)*24,at=1055-P*310,ht=pt(he*P)*.62*tn(.35,W)*K;if(!(ht<=.02))if(N&&F%2===0){const Et=22+xt(F+557)*24;a.save(),a.globalAlpha=ht*.72,a.drawImage(N.emberBokeh,k-Et*.5,at-Et*.5,Et,Et),a.restore()}else ue(a,k,at,8.5,8.5,"rgba(255,112,56,"+(ht*.55).toFixed(3)+")"),re(a,k,at,1.6,1.6,"rgba(255,218,162,"+ht.toFixed(3)+")")}}}a.restore()}if(I>.04&&I<.96&&!V){const W=bt(.04,.24,I)*bt(.96,.68,I);for(let K=0;K<4;K++){const X=_n((I-.02+K*.06)*1.18),B=620+K*245+pt(t*2+K)*32,F=820-X*720-K*32;lc(a,B,F,46+K%2*16,t*10.5+K*2.1,-.35,W*.82,1)}}if(!V&&D>.02){const W=w?Math.min(54,l.length):l.length;for(let K=0;K<W;K++){const X=l[K];let B=X.layer===0?.52:X.layer===1?.86:.76;if(B*=D,s===0){const k=Math.hypot(X.x-575,X.y-368);B*=Vn(bt(64,162,k),1,bt(.05,.35,z))}else if(s===1){const k=z>.005?1-bt(.58,.98,z):0,at=bt(3.02,3.62,T);if(X.layer===2)if(K%2!==0){if(k<.03)continue;B*=k}else{const ht=tn(k,tn(at*.78,M*.78));if(ht<.03)continue;const Et=Math.hypot((X.x-905)/360,(X.y-490)/270);B*=ht*Vn(bt(.48,1.15,Et),1,k)}else if(K>=74){if(k<.02)continue;B*=k}else{const ht=.88*M,Et=Vn(ht,1,k);if(Et<.02)continue;const Zt=Math.hypot((X.x-905)/145,(X.y-445)/145);B*=Et*Vn(bt(.32,1.05,Zt),1,k)}}else if(s===2&&_<.05&&x<.05){const k=R>.05?16:7;if(K>=k)continue;const at=Math.hypot((X.x-845)/220,(X.y-320)/180);B*=(.38+.22*R)*bt(.55,1.15,at)}if(B<=.025)continue;const F=He(X.phase+i*2.2),P=s===0?bt(.08,.4,z):s===1?1-bt(.05,.35,x):0;if(X.layer===2&&N&&s!==2){const k=X.size*Vn(2.75,3.2,P);a.save(),a.translate(X.x,X.y),a.rotate(X.ang),a.scale(1.12,.78+.22*Math.abs(F)),P<.98&&(a.globalAlpha=B*.62*(1-P),a.drawImage(N.pinkBokeh,-k*.5,-k*.5,k,k)),P>.02&&(a.globalAlpha=B*.85*P,a.drawImage(N.crimsonBokeh,-k*.5,-k*.5,k,k)),a.restore();continue}if(s===2&&x<.45){const k=bt(.08,.42,x),at=Math.round(Vn(235,X.tone===0||X.tone===1?255:232,k)),ht=Math.round(Vn(176,X.tone===0?214:X.tone===1?154:74,k)),Et=Math.round(Vn(192,X.tone===0?224:X.tone===1?168:98,k)),Zt=`rgba(${at},${ht},${Et},${(B*Vn(.8,1,k)).toFixed(3)})`;Q_(a,X.x,X.y,X.size,X.ang,F,0,Zt)}else{const k=X.tone===0||X.tone===1?255:232,at=X.tone===0?214:X.tone===1?154:74,ht=X.tone===0?224:X.tone===1?168:98,Et=X.tone===0?248:X.tone===1?202:255,Zt=X.tone===0?26:X.tone===1?12:78,U=X.tone===0?64:X.tone===1?48:108,j=Math.round(Vn(k,Et,P)),yt=Math.round(Vn(at,Zt,P)),mt=Math.round(Vn(ht,U,P)),Rt=`rgba(${j},${yt},${mt},${B.toFixed(3)})`,Yt=X.layer>=1?`rgba(255,${Math.round(Vn(238,214,P))},${Math.round(Vn(212,222,P))},${(B*Vn(.42,.35,P)).toFixed(3)})`:void 0;Q_(a,X.x,X.y,X.size*Vn(1,1.12,P),X.ang,F,P,Rt,Yt)}}}z>.01&&z<.99&&!V&&XC(a,t,z,N,w);for(const W of c){const K=_n(W.age/W.life),X=bt(0,.12,K)*(1-K)*.94*D;if(X<=.02)continue;const B=W.gold?"rgba(255,222,132,"+X.toFixed(3)+")":W.crimson?"rgba(255,34,62,"+X.toFixed(3)+")":"rgba(255,186,198,"+X.toFixed(3)+")";W.crimson?nx(a,W.x,W.y,W.size*1.1,W.ang,He(W.age*7+W.size),B):GC(a,W.x,W.y,W.size,W.ang,He(W.age*6+W.size),B)}if(h.length>0){a.save(),a.globalCompositeOperation="lighter";for(const W of h){const K=_n(W.age/.56),X=bt(0,.07,K)*(1-K)*(1-K);if(X<=.02)continue;const B=W.len*(.38+.62*bt(0,.2,K));a.save(),a.translate(W.x,W.y),a.rotate(W.ang);const F=13*(1-K*.65);a.fillStyle="rgba(255,24,58,"+(.48*X).toFixed(3)+")",a.beginPath(),a.moveTo(-B*.5,0),a.quadraticCurveTo(0,-F-12,B*.5,0),a.quadraticCurveTo(0,F-12,-B*.5,0),a.closePath(),a.fill();const P=3.2*(1-K*.55);a.fillStyle="rgba(255,246,238,"+(.96*X).toFixed(3)+")",a.beginPath(),a.moveTo(-B*.46,0),a.quadraticCurveTo(0,-P-12,B*.46,0),a.quadraticCurveTo(0,P-12,-B*.46,0),a.closePath(),a.fill(),a.restore();const k=14+K*82;re(a,W.x,W.y,k,k*.62,"rgba(255,82,110,"+(.52*X).toFixed(3)+")",1.4)}a.restore()}if(f.length>0&&s===0&&D>.2){a.save(),a.font='500 22px "Noto Serif SC", "Songti SC", Georgia, serif',a.textAlign="center";for(const W of f){const K=_n(W.age/2.2),X=bt(0,.18,K)*bt(1,.64,K)*.92*D;if(X<=.02)continue;const B=W.y-K*44;a.shadowColor="rgba(42,12,24,"+(X*.85).toFixed(3)+")",a.shadowBlur=12,a.fillStyle="rgba(255,244,226,"+X.toFixed(3)+")",a.fillText(W.text,W.x,B)}a.restore()}}function Vn(a,t,i){return a+(t-a)*i}function XC(a,t,i,s,l){const c=l?24:46;for(let p=0;p<c;p++){const g=xt(p+901)*.44,v=(i*1.44-g)/.88;if(v<=0||v>=1)continue;const m=(xt(p+919)-.5)*1420,_=-320+v*2680,x=pt(v*6.4+t*1.8+xt(p+937)*Ge)*(36+38*xt(p+947)),E=960+(_-1020)*.81+(m+x)*.586,T=544-(_-1020)*.586+(m+x)*.81;if(E<-90||E>2010||T<-90||T>1180)continue;const M=bt(0,.14,v)*bt(1,.82,v)*(.72+.24*xt(p+953));if(M<=.02)continue;const S=14+xt(p+967)*20,R=-.58+pt(v*5.2+p)*.85+v*(xt(p+977)-.5)*5.4,C=He(v*9.5+xt(p+983)*Ge),b=bt(.04,.34,i),z=Math.round(Vn(255,p%3===1?198:252,b)),I=Math.round(Vn(138,p%3===0?22:p%3===1?10:68,b)),w=Math.round(Vn(162,p%3===0?58:p%3===1?44:102,b)),V=`rgba(${z},${I},${w},${M.toFixed(3)})`,N=`rgba(255,222,226,${(M*.38).toFixed(3)})`;nx(a,E,T,S,R,C,V,N)}if(s){const p=l?14:28;for(let g=0;g<p;g++){const v=.04+xt(g+1013)*.42,m=(i*1.38-v)/.82;if(m<=0||m>=1)continue;const _=(xt(g+1031)-.5)*1260,x=-380+m*2780,E=pt(m*4.2+g*1.9)*44,T=960+(x-1010)*.81+(_+E)*.586,M=544-(x-1010)*.586+(_+E)*.81,S=bt(0,.16,m)*bt(1,.8,m)*(.62+.28*xt(g+1049));if(S<=.02)continue;const R=92+xt(g+1061)*128,C=He(m*6.5+g),b=i<.16&&g%2===0?s.pinkBokeh:s.crimsonBokeh;a.save(),a.globalAlpha=S,a.translate(T,M),a.rotate(-.52+pt(m*3.5+g)*.45),a.scale(1.18,.72+.28*Math.abs(C)),a.drawImage(b,-R*.5,-R*.5,R,R),a.restore()}}a.save(),a.globalCompositeOperation="lighter";const h=pt(he*_n((i-.04)/.92)),f=l?12:24;for(let p=0;p<f;p++){const g=Te(i*(1.35+xt(p+1087)*.65)+xt(p+1093)),v=(xt(p+1103)-.5)*1360,m=-160+g*2320,_=960+(m-1e3)*.81+v*.586,x=544-(m-1e3)*.586+v*.81,E=pt(he*g)*h*(.34+.34*xt(p+1117));E<=.02||(ue(a,_,x,9,9,"rgba(255,42,82,"+(E*.55).toFixed(3)+")"),re(a,_,x,1.7,1.7,"rgba(255,232,226,"+E.toFixed(3)+")"))}a.restore()}class WC{constructor(){et(this,"spring",new SC);et(this,"canvas",document.createElement("canvas"));et(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));et(this,"texture",new M3(this.canvas));et(this,"guest",!1);et(this,"p",0);et(this,"t",0);et(this,"rain",0);et(this,"speed",1);et(this,"power",0);et(this,"age",-1);et(this,"zeroAge",-1);et(this,"zeroSnow",0);et(this,"zeroDrift",0);et(this,"zeroWind",0);et(this,"zeroSnowSpeed",1);et(this,"zeroMirrorPower",0);et(this,"zeroMirrorWave",0);et(this,"zeroDragonGlow",0);et(this,"zeroCracks",[{x:0,y:0,power:0,seed:1.7},{x:0,y:0,power:0,seed:4.9}]);et(this,"zeroCrackSlot",0);et(this,"zeroGust",0);et(this,"zeroDragonPulse",0);et(this,"zeroBayPulse",0);et(this,"zeroPrevChar","");et(this,"zeroClicks",[]);et(this,"zeroTrail",[]);et(this,"lastTrailPos",{x:-999,y:-999});et(this,"eriiWind",0);et(this,"eriiAct",0);et(this,"eriiDuckPulse",0);et(this,"eriiTowerPulse",0);et(this,"eriiPetals",[]);et(this,"eriiBursts",[]);et(this,"eriiSlashes",[]);et(this,"eriiQuotes",[]);et(this,"eriiStartledDoves",[]);et(this,"eriiFeathers",[]);et(this,"eriiRipples",[]);et(this,"eriiLastDoveStartle",0);et(this,"eriiQuoteIdx",0);et(this,"eriiSwipes",[]);et(this,"lastEriiPtr",{x:-999,y:-999,t:0});et(this,"eriiWellPlunge",0);et(this,"eriiDreamBloom",0);et(this,"eriiRedWellProg",0);et(this,"eriiAct2VideoTime",0);et(this,"eriiAct2HoldMix",0);et(this,"eriiAct3VideoTime",0);et(this,"eriiAct3HoldMix",0);et(this,"eriiBlackout",0);et(this,"eriiGaleProg",0);et(this,"eriiWakeProgress",0);et(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));et(this,"last",-2);et(this,"quietUntil",0);et(this,"leaves",0);et(this,"birds",0);et(this,"breeze",0);et(this,"dawnActive",!1);et(this,"lastGuestToggle",-1/0);et(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=We,this.initEriiPetals()}initEriiPetals(){this.eriiPetals=[];for(let t=0;t<110;t++){const i=t<30?0:t<88?1:2,s=t%3;this.eriiPetals.push({x:xt(t+11)*1920,y:xt(t+29)*1088,vx:(i===0?36:i===1?68:118)*(.75+.5*xt(t+47)),vy:(i===0?22:i===1?42:70)*(.75+.5*xt(t+59)),size:i===0?4+xt(t+71)*2.8:i===1?7+xt(t+83)*5:13.5+xt(t+97)*7.8,ang:xt(t+107)*Ge,spin:(xt(t+113)-.5)*2.8,phase:xt(t+127)*Ge,layer:i,tone:s})}}enterScene(t,i){(t==="nono"||i==="nono")&&this.spring.reset(),t==="zero"&&(i==="mingfei"||i==="zihang"||i==="erii")?this.zeroPrevChar=i:t==="zero"&&i!=="zero"&&(this.zeroPrevChar=""),this.reset()}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.zeroAge=-1,this.zeroSnow=0,this.zeroDrift=0,this.zeroWind=0,this.zeroSnowSpeed=1,this.zeroMirrorPower=0,this.zeroMirrorWave=0,this.zeroDragonGlow=0,this.zeroCracks[0].power=0,this.zeroCracks[1].power=0,this.zeroGust=0,this.zeroDragonPulse=0,this.zeroBayPulse=0,this.zeroClicks=[],this.zeroTrail=[],this.eriiWind=0,this.eriiAct=0,this.eriiDuckPulse=0,this.eriiTowerPulse=0,this.eriiBursts=[],this.eriiSlashes=[],this.eriiQuotes=[],this.eriiStartledDoves=[],this.eriiFeathers=[],this.eriiRipples=[],this.eriiSwipes=[],this.lastEriiPtr={x:-999,y:-999,t:0},this.eriiWellPlunge=0,this.eriiDreamBloom=0,this.eriiRedWellProg=0,this.eriiAct2VideoTime=0,this.eriiAct2HoldMix=0,this.eriiAct3VideoTime=0,this.eriiAct3HoldMix=0,this.eriiBlackout=0,this.eriiGaleProg=0,this.eriiWakeProgress=0,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}syncEriiState(t,i,s,l,c=0,h=0,f=0,p=0,g=0,v=0,m=0){v>.002&&this.eriiGaleProg<=.002&&!this.reduced.matches&&(this.eriiQuotes.length=0,this.spawnStartledDoves(980,315,3),this.spawnStartledDoves(1320,245,2));const _=g>.5&&this.eriiBlackout<=.5;(t!==this.eriiAct||_)&&(v<=.002&&(this.eriiBursts.length=0,this.eriiStartledDoves.length=0,this.eriiFeathers.length=0),this.eriiSlashes.length=0,this.eriiQuotes.length=0,this.eriiRipples.length=0),this.eriiAct=t,this.eriiWellPlunge=i,this.eriiDreamBloom=s,this.eriiRedWellProg=l,this.eriiAct2VideoTime=c,this.eriiAct2HoldMix=h,this.eriiAct3VideoTime=f,this.eriiAct3HoldMix=p,this.eriiBlackout=g,this.eriiGaleProg=v,this.eriiWakeProgress=m}spawnStartledDoves(t,i,s){for(let l=0;l<s;l++){const c=t>1350?-1:1;this.eriiStartledDoves.push({x:t+(Math.random()-.5)*55,y:i+(Math.random()-.5)*40,vx:c*(165+Math.random()*115),vy:-88-Math.random()*75,size:38+Math.random()*24,phase:Math.random()*Ge,age:0,life:3.1+Math.random()*.9})}this.eriiStartledDoves.length>8&&this.eriiStartledDoves.splice(0,this.eriiStartledDoves.length-8);for(let l=0;l<4;l++)this.eriiFeathers.push({x:t+(Math.random()-.5)*45,y:i+(Math.random()-.5)*28,vx:(Math.random()-.5)*45+24,vy:18+Math.random()*26,ang:Math.random()*Ge,phase:Math.random()*Ge,age:0,life:2.6+Math.random()*.8});this.eriiFeathers.length>18&&this.eriiFeathers.splice(0,this.eriiFeathers.length-18)}setPointer(t,i,s){if(!this.reduced.matches){if(t==="zero"){if(Math.hypot(i-this.lastTrailPos.x,s-this.lastTrailPos.y)<32)return;this.lastTrailPos={x:i,y:s},this.zeroTrail.push({x:i,y:s,age:0}),this.zeroTrail.length>7&&this.zeroTrail.shift();return}if(t==="erii"){const l=performance.now();if(this.lastEriiPtr.x>-500&&l-this.lastEriiPtr.t<180){const c=tn(.012,(l-this.lastEriiPtr.t)/1e3),h=Math.max(-420,Math.min(420,(i-this.lastEriiPtr.x)/c)),f=Math.max(-420,Math.min(420,(s-this.lastEriiPtr.y)/c));Math.hypot(i-this.lastEriiPtr.x,s-this.lastEriiPtr.y)>4&&(this.eriiSwipes.push({x0:this.lastEriiPtr.x,y0:this.lastEriiPtr.y,x1:i,y1:s,vx:h,vy:f}),this.eriiSwipes.length>6&&this.eriiSwipes.shift(),this.eriiAct===0&&this.eriiBlackout<.05&&s<430&&i>720&&Math.hypot(h,f)>290&&l-this.eriiLastDoveStartle>1900&&(this.eriiLastDoveStartle=l,this.spawnStartledDoves(i,s,2)))}this.lastEriiPtr={x:i,y:s,t:l}}}}clickErii(t,i){if(this.reduced.matches||this.eriiBlackout>.02||this.eriiGaleProg>.02||this.eriiWellPlunge>.02||this.eriiDreamBloom>.02)return null;if(this.eriiAct===2){if(Math.hypot((t-845)/225,(i-320)/185)<1)return null;if(i>=820)return this.eriiRipples.push({x:t,y:Math.max(905,Math.min(1062,i)),age:0,life:2.3,maxRx:92+Math.random()*36}),this.eriiRipples.length>6&&this.eriiRipples.shift(),"water";for(let h=0;h<7;h++){const f=Math.random()*Ge,p=24+Math.random()*52;this.eriiBursts.push({x:t,y:i,vx:He(f)*p+10,vy:pt(f)*p*.6+18,size:5.5+Math.random()*4.2,ang:Math.random()*Ge,spin:(Math.random()-.5)*3.2,age:0,life:1.55+Math.random()*.45,gold:!1,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"memory"}if(this.eriiAct===1){const h=-.52+(Math.random()-.5)*.45;this.eriiSlashes.push({x:t,y:i,ang:h,len:310+Math.random()*140,age:0}),this.eriiSlashes.length>4&&this.eriiSlashes.shift();for(let f=0;f<16;f++){const p=h+(Math.random()-.5)*1.4,g=140+Math.random()*290;this.eriiBursts.push({x:t,y:i,vx:He(p)*g,vy:pt(p)*g-45,size:7+Math.random()*7,ang:Math.random()*Ge,spin:(Math.random()-.5)*8,age:0,life:.95+Math.random()*.45,gold:f%5===0,crimson:!0})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"slash"}if(Math.hypot((t-575)/108,(i-370)/115)<1)return null;if(Math.hypot(t-491,i-163)<62){this.eriiDuckPulse=1;for(let h=0;h<8;h++){const f=-he*.5+(h-3.5)*.28,p=65+Math.random()*95;this.eriiBursts.push({x:491+(Math.random()-.5)*26,y:146,vx:He(f)*p,vy:pt(f)*p-24,size:6+Math.random()*4.5,ang:Math.random()*Ge,spin:(Math.random()-.5)*6,age:0,life:1.15+Math.random()*.35,gold:!0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"duck"}if(t>1035&&t<1235&&i>40&&i<720){this.eriiTowerPulse=1;for(let h=0;h<10;h++)this.eriiBursts.push({x:1136+(Math.random()-.5)*70,y:i+(Math.random()-.5)*80,vx:45+Math.random()*85,vy:-40-Math.random()*60,size:6.5+Math.random()*5,ang:Math.random()*Ge,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:h%2===0,crimson:!1});return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"tower"}if(i<410&&t>740){this.spawnStartledDoves(t,i,3);for(let h=0;h<8;h++){const f=Math.random()*Ge,p=48+Math.random()*95;this.eriiBursts.push({x:t,y:i,vx:He(f)*p+32,vy:pt(f)*p-16,size:6+Math.random()*4.5,ang:Math.random()*Ge,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:h%3===0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"dove"}for(let h=0;h<12;h++){const f=Math.random()*Ge,p=55+Math.random()*125;this.eriiBursts.push({x:t,y:i,vx:He(f)*p+38,vy:pt(f)*p-15,size:6.5+Math.random()*5.5,ang:Math.random()*Ge,spin:(Math.random()-.5)*6,age:0,life:1.25+Math.random()*.45,gold:h%4===0,crimson:!1})}this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64);const s=Math.max(240,Math.min(1180,t)),l=Math.max(120,Math.min(820,i)),c=Math.hypot(s-575,l-368)<185?920:s;return this.eriiQuotes.push({x:c,y:l,text:Z_[this.eriiQuoteIdx%Z_.length],age:0}),this.eriiQuoteIdx++,this.eriiQuotes.length>2&&this.eriiQuotes.shift(),"petal"}click(t,i,s){if(t!=="zero"||this.reduced.matches||Math.hypot((i-1312)/145,(s-412)/135)<1)return null;let l="frost";Math.hypot(i-470,s-171)<115||s<280&&i<740?(l="moon",this.zeroGust=1):i>800&&i<1760&&s>20&&s<330&&!(i>995&&i<1165&&s>175)?(l="serpent",this.zeroDragonPulse=1):s>600&&i<1030&&!(i<640&&s>690&&s<995)&&(l="bay",this.zeroBayPulse=1),this.zeroClicks.push({x:i,y:s,age:0,zone:l}),this.zeroClicks.length>5&&this.zeroClicks.shift();const h=this.zeroCracks[this.zeroCrackSlot];return h.x=i,h.y=s,h.power=1,h.seed+=3.17,this.zeroCrackSlot=1-this.zeroCrackSlot,l}trigger(t){if(t==="nono")return this.spring.wish();if(t==="mingfei"&&Gf.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const s=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=s&&l<s+1.05)??-10}return!0}return t==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):t==="zero"&&this.zeroAge<0?(this.zeroAge=0,!0):!1}draw(t,i,s,l=i){this.t+=i;const c=this.reduced.matches,h=innerWidth<700;this.p=c?Number(this.guest):_n(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=t==="mingfei",this.dawnActive&&!c&&(this.leaves+=i*(1-bt(.52,1,this.p)),this.birds+=i*(1-.966*bt(.26,.78,this.p)),this.breeze+=i*(1-.87*bt(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const f=this.age;if(this.power=bt(1.23,1.59,f)*bt(3.21,1.76,f),this.speed=1-.88*bt(.35,1.1,f)*bt(3.6,2.32,f),this.rain+=i*this.speed,this.zeroAge>=0){this.zeroAge+=i;const m=c?1.15:5.2;this.zeroAge>m&&(this.zeroAge=-1)}const p=this.zeroAge;this.zeroSnowSpeed=p<0||c?1:1-.88*bt(0,.55,p)*bt(4.9,3.25,p),this.zeroMirrorPower=p<0||c?0:bt(.55,1.35,p)*bt(4.35,3.35,p),this.zeroMirrorWave=p<0||c?0:bt(.52,1.85,p)*1.48,this.zeroGust=tn(0,this.zeroGust-i*.52),this.zeroDragonPulse=tn(0,this.zeroDragonPulse-i*1.05),this.zeroBayPulse=tn(0,this.zeroBayPulse-i*.85),this.zeroCracks[0].power=tn(0,this.zeroCracks[0].power-i*.72),this.zeroCracks[1].power=tn(0,this.zeroCracks[1].power-i*.72),this.zeroDragonGlow=c?0:tn(this.zeroDragonPulse,this.zeroMirrorPower*.72),c||(this.zeroWind+=i*(1+this.zeroGust*1.15),this.zeroDrift+=i*this.zeroSnowSpeed*(1+this.zeroGust*1.65),this.zeroSnow+=i*this.zeroSnowSpeed*(1+this.zeroGust*.45));for(let m=this.zeroClicks.length-1;m>=0;m--)this.zeroClicks[m].age+=i,this.zeroClicks[m].age>1.06&&this.zeroClicks.splice(m,1);for(let m=this.zeroTrail.length-1;m>=0;m--)this.zeroTrail[m].age+=i,this.zeroTrail[m].age>.56&&this.zeroTrail.splice(m,1);if(t==="erii"){if(this.eriiDuckPulse=tn(0,this.eriiDuckPulse-i*1.15),this.eriiTowerPulse=tn(0,this.eriiTowerPulse-i*.72),!c){const m=pt(he*this.eriiGaleProg),_=(this.eriiAct===1?1.85-.72*this.eriiAct2HoldMix:this.eriiAct===2?.55:1)+m*2.6;this.eriiWind+=i*_;for(const x of this.eriiPetals){let E=x.layer===0?44:x.layer===1?78:132,T=x.layer===0?22:x.layer===1?42:70;if(this.eriiGaleProg>.01){const b=pt(he*_n(this.eriiGaleProg*1.05));E=(x.layer===0?290:x.layer===1?490:720)*(.45+.55*b),T=-(x.layer===0?155:x.layer===1?265:385)*(.45+.55*b)}else if(this.eriiDreamBloom>.08)E=42,T=-125*(.6+x.layer*.35);else if(this.eriiWellPlunge>.08)E=12,T=320*(.7+x.layer*.35);else if(this.eriiAct===1){const b=x.layer===0?195:x.layer===1?330:480,z=-(x.layer===0?92:x.layer===1?156:210),I=x.layer===0?48:x.layer===1?82:124,w=-(x.layer===0?26:x.layer===1?44:66);E=b+(I-b)*this.eriiAct2HoldMix,T=z+(w-z)*this.eriiAct2HoldMix}else this.eriiAct===2&&(E=11,T=24);if(x.layer>=1&&this.eriiSwipes.length>0&&this.eriiAct<2)for(const b of this.eriiSwipes){const z=HC(x.x,x.y,b.x0,b.y0,b.x1,b.y1);if(z<15625){const I=(1-Math.sqrt(z)/125)*.32;x.vx=Math.max(-460,Math.min(620,x.vx+b.vx*I)),x.vy=Math.max(-420,Math.min(420,x.vy+b.vy*I))}}const M=1-Math.exp(-i*(this.eriiGaleProg>.01?5.2:2.4));x.vx+=(E-x.vx)*M,x.vy+=(T-x.vy)*M;const S=this.eriiAct===1?42-18*this.eriiAct2HoldMix:24,R=pt(this.eriiWind*2.1+x.phase)*S;x.x+=(x.vx+R)*i,x.y+=(x.vy+He(this.eriiWind*1.7+x.phase)*14)*i;const C=this.eriiAct===1?2.2-1.25*this.eriiAct2HoldMix:1;x.ang+=x.spin*i*C,x.x>1970&&(x.x-=2020),x.x<-50&&(x.x+=2020),x.y>1138&&(x.y-=1188),x.y<-50&&(x.y+=1188)}this.eriiSwipes.length=0}for(let m=this.eriiBursts.length-1;m>=0;m--){const _=this.eriiBursts[m];_.age+=i,_.x+=_.vx*i,_.y+=_.vy*i,_.vy+=95*i,_.vx*=1-Math.min(1,i*1.2),_.ang+=_.spin*i,_.age>=_.life&&this.eriiBursts.splice(m,1)}for(let m=this.eriiSlashes.length-1;m>=0;m--)this.eriiSlashes[m].age+=i,this.eriiSlashes[m].age>.56&&this.eriiSlashes.splice(m,1);for(let m=this.eriiQuotes.length-1;m>=0;m--)this.eriiQuotes[m].age+=i,this.eriiQuotes[m].age>2.2&&this.eriiQuotes.splice(m,1);for(let m=this.eriiStartledDoves.length-1;m>=0;m--){const _=this.eriiStartledDoves[m];_.age+=i,_.x+=_.vx*i,_.y+=(_.vy+pt(_.age*4.2+_.phase)*18)*i,_.age>=_.life&&this.eriiStartledDoves.splice(m,1)}for(let m=this.eriiFeathers.length-1;m>=0;m--){const _=this.eriiFeathers[m];_.age+=i,_.x+=(_.vx+pt(_.age*2.8+_.phase)*28)*i,_.y+=_.vy*i,_.age>=_.life&&this.eriiFeathers.splice(m,1)}for(let m=this.eriiRipples.length-1;m>=0;m--)this.eriiRipples[m].age+=i,this.eriiRipples[m].age>=this.eriiRipples[m].life&&this.eriiRipples.splice(m,1)}if(t==="nono"){const m=this.c;m.clearRect(0,0,1920,1088),m.save(),m.scale(1920/1536,1088/864),this.spring.draw(m,l,c,!0,s),m.restore(),this.texture.needsUpdate=!0;return}if(this.t-this.last<1/(h?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const g=this.c,v=c?0:this.t;g.clearRect(0,0,1920,1088),g.save(),t==="academy"&&bC(g,c?11:v),t==="courtyard"&&RC(g,v),t==="mingfei"&&(s==null?void 0:s.naturalWidth)===1920&&NC(s),t==="mingfei"&&OC(g,v,this.p,h,this.skipBlink,c?0:this.leaves,c?0:this.birds,c?0:this.breeze),t==="zihang"&&!c&&PC(g,v,this.rain,f<0&&v<this.quietUntil?5:f,this.power,this.speed,h),t==="zero"&&FC(g,v,this.zeroSnow,this.zeroDrift,p,this.zeroMirrorPower,this.zeroDragonPulse,this.zeroBayPulse,this.zeroPrevChar,this.zeroClicks,this.zeroTrail,h,c),t==="erii"&&qC(g,v,this.eriiWind,this.eriiAct,this.eriiPetals,this.eriiBursts,this.eriiSlashes,this.eriiQuotes,this.eriiStartledDoves,this.eriiFeathers,this.eriiDuckPulse,this.eriiTowerPulse,this.eriiWellPlunge,this.eriiDreamBloom,this.eriiRedWellProg,this.eriiAct2VideoTime,this.eriiAct2HoldMix,this.eriiAct3VideoTime,this.eriiAct3HoldMix,this.eriiRipples,this.eriiBlackout,this.eriiGaleProg,this.eriiWakeProgress,h,c),g.restore(),this.texture.needsUpdate=!0}get isReduced(){return this.reduced.matches}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function lp(a,t){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(a*t)))}function Ef(a){return a==="dawn"?1:a==="rain_fire"?2:a==="arctic_mirror"?3:a==="tokyo_sakura"?4:a==="spring_fireworks"?5:0}class YC{constructor(t,i){et(this,"container");et(this,"renderer");et(this,"scene");et(this,"camera");et(this,"quadMat");et(this,"loader",new VE);et(this,"cache",new Map);et(this,"pending",new Map);et(this,"disposed",!1);et(this,"rescue");et(this,"fallbackColor");et(this,"fallbackDepth");et(this,"disposables",[]);et(this,"rafId",0);et(this,"clock",new kE);et(this,"pointerTarget",new Ee(0,0));et(this,"pointerSmooth",new Ee(0,0));et(this,"dragOffset",new Ee(0,0));et(this,"isDragging",!1);et(this,"lastDrag",{x:0,y:0});et(this,"downPos",{x:0,y:0});et(this,"dragDist",0);et(this,"currentConfig");et(this,"transitionProgress",1);et(this,"transitionDuration",1.35);et(this,"art",new WC);et(this,"eriiStage");et(this,"onEriiActChange");et(this,"oldLayer",new M3(document.createElement("canvas")));et(this,"focusSmooth",new Ee(.64,.56));et(this,"lastFrame",0);et(this,"animate",()=>{var _,x;this.rafId=requestAnimationFrame(this.animate);const t=performance.now();if(document.hidden||t-this.lastFrame<1e3/30-1)return;const i=this.lastFrame?(t-this.lastFrame)/1e3:0;this.lastFrame=t;const s=Math.min(.15,this.clock.getDelta()),l=this.currentConfig.id,c=this.eriiStage.update(s,this.art.isReduced);if(l==="erii"){c.colorTex&&(this.quadMat.uniforms.uTexCurr.value=c.colorTex),c.depthTex&&(this.quadMat.uniforms.uDepthCurr.value=c.depthTex),this.quadMat.uniforms.uImgAspectCurr.value=c.aspect;const E=c.act2HoldMix*c.act2HoldMix*(3-2*c.act2HoldMix),T=c.act3HoldMix*c.act3HoldMix*(3-2*c.act3HoldMix);this.quadMat.uniforms.uParallaxCurr.value=c.act===0?this.currentConfig.parallaxStrength:c.act===1?this.currentConfig.parallaxStrength*E:this.currentConfig.parallaxStrength*.78*T,this.art.syncEriiState(c.act,c.wellPlunge,c.dreamBloom,c.redWellProgress,c.act2VideoTime,c.act2HoldMix,c.act3VideoTime,c.act3HoldMix,c.blackout,c.galeProg,c.wakeProgress)}this.art.draw(l,s,this.quadMat.uniforms.uTexCurr.value.image,i),mn.ambience(l,this.art.t,l==="erii"?c.act===2:this.art.guest,this.art.flashAllowed),mn.storm(l==="zihang",this.art.speed,this.art.power),mn.arctic(l==="zero",this.art.zeroSnowSpeed,this.art.zeroMirrorPower,this.art.zeroGust),mn.eriiAmbience(l==="erii",c.act,s,c.audioDuck,c.galeWindBoost),this.quadMat.uniforms.uMode.value=l==="courtyard"?3:l==="zero"?4:l==="erii"?5:Ef(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+s/this.transitionDuration));const h=1-Math.exp(-s*5.2);this.pointerSmooth.lerp(this.pointerTarget,h),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,s*1.8));const f=l==="erii"?new Ee(c.focusUv[0],c.focusUv[1]):new Ee(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);l==="mingfei"&&innerWidth/innerHeight<.8&&(f.x+=this.art.p*.05),this.focusSmooth.copy(f);const p=Tn.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),g=Tn.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if((_=this.container.closest(".cinema-root"))==null||_.classList.toggle("profiling",l==="nono"&&this.art.spring.dusk>.15),this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(p,g),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.quadMat.uniforms.uZeroGust.value=this.art.isReduced?0:this.art.zeroGust,this.quadMat.uniforms.uZeroWind.value=this.art.isReduced?0:this.art.zeroWind,this.quadMat.uniforms.uZeroMirror.value=this.art.isReduced?0:this.art.zeroMirrorPower,this.quadMat.uniforms.uZeroMirrorWave.value=this.art.isReduced?0:this.art.zeroMirrorWave,this.quadMat.uniforms.uZeroDragon.value=this.art.isReduced?0:this.art.zeroDragonGlow,this.art.isReduced)this.quadMat.uniforms.uZeroCrackA.value.set(0,0,0,0),this.quadMat.uniforms.uZeroCrackB.value.set(0,0,0,0);else{const E=this.art.zeroCracks[0],T=this.art.zeroCracks[1];this.quadMat.uniforms.uZeroCrackA.value.set(E.x,E.y,E.power,E.seed),this.quadMat.uniforms.uZeroCrackB.value.set(T.x,T.y,T.power,T.seed)}this.quadMat.uniforms.uEriiAct.value=l==="erii"?c.act:0;const v=!!((x=c.colorTex)!=null&&x.isVideoTexture);this.quadMat.uniforms.uEriiVideo.value=l==="erii"&&(c.isVideoActive||v)?1:0;const m=l==="erii"&&(c.act===1||c.act===2)&&!!c.endStillTex&&c.colorTex!==c.endStillTex;if(m&&c.endStillTex&&(this.quadMat.uniforms.uEriiEndTex.value=c.endStillTex),this.quadMat.uniforms.uEriiHasEndTex.value=m?1:0,this.quadMat.uniforms.uEriiAct2Hold.value=l==="erii"?c.act2HoldMix:0,this.quadMat.uniforms.uEriiAct3Hold.value=l==="erii"?c.act3HoldMix:0,this.quadMat.uniforms.uEriiHoldMix.value=l==="erii"?c.holdMix:0,this.quadMat.uniforms.uEriiWind.value=l==="erii"&&!this.art.isReduced?this.art.eriiWind:0,this.quadMat.uniforms.uEriiDuck.value=l==="erii"&&!this.art.isReduced?this.art.eriiDuckPulse:0,this.quadMat.uniforms.uEriiBlackout.value=l==="erii"?c.blackout:0,this.quadMat.uniforms.uEriiHeartbeat.value=l==="erii"?c.heartbeat:0,this.quadMat.uniforms.uEriiGaleProg.value=l==="erii"?c.galeProg:0,this.quadMat.uniforms.uEriiGaleDefocus.value=l==="erii"?c.galeDefocus:0,this.quadMat.uniforms.uEriiChroma.value=l==="erii"?c.chroma:0,this.quadMat.uniforms.uEriiBloomTint.value=l==="erii"?c.bloomTint:0,this.quadMat.uniforms.uEriiShock.value.set(l==="erii"?c.shockRadius:0,l==="erii"?c.shockStrength:0),this.quadMat.uniforms.uEriiShake.value.set(l==="erii"?c.shakeX:0,l==="erii"?c.shakeY:0),this.quadMat.uniforms.uEriiPlunge.value=l==="erii"?c.wellPlunge:0,this.quadMat.uniforms.uEriiBloom.value=l==="erii"?c.dreamBloom:0,this.quadMat.uniforms.uEriiRedWellProg.value=l==="erii"?c.redWellProgress:0,this.quadMat.uniforms.uEriiSinkY.value=l==="erii"?c.sinkOffsetY:0,this.quadMat.uniforms.uEriiZoom.value=l==="erii"?c.zoomBoost:0,this.rescue){const E=this.quadMat.uniforms.uTexCurr.value.image;E&&(E.naturalWidth>0||E.videoWidth>0)&&(this.rescue.canvas.style.objectPosition=f.x*100+"% 50%",this.rescue.drawImage(E,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera)});this.container=t,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const s=Math.max(1,t.clientWidth),l=Math.max(1,t.clientHeight);this.renderer=new AA({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(lp(s,l)),this.renderer.setSize(s,l),this.renderer.outputColorSpace=bn,t.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=We,this.disposables.push(this.oldLayer),this.scene=new DE,this.camera=new T3(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new a_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=bn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new a_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.eriiStage=new wA(this.loader,this.fallbackDepth,f=>{var p;return(p=this.onEriiActChange)==null?void 0:p.call(this,f)},f=>{const p=this.art.isReduced;f==="gale"?mn.playEriiGale(p):f==="redwell"?mn.playEriiRedWell(p):mn.playEriiDreamWake(p)}),this.quadMat=new ur({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:s/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Ef(i.mood)},uMoodPrev:{value:Ef(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new Ee(0,0)},uFocus:{value:new Ee(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new Ee},uAwaken:{value:0},uZeroGust:{value:0},uZeroWind:{value:0},uZeroMirror:{value:0},uZeroMirrorWave:{value:0},uZeroDragon:{value:0},uZeroCrackA:{value:new xn(0,0,0,0)},uZeroCrackB:{value:new xn(0,0,0,0)},uEriiAct:{value:0},uEriiActPrev:{value:0},uEriiVideo:{value:0},uEriiVideoPrev:{value:0},uEriiEndTex:{value:this.fallbackDepth},uEriiHasEndTex:{value:0},uEriiAct2Hold:{value:0},uEriiAct3Hold:{value:0},uEriiHoldMix:{value:0},uEriiWind:{value:0},uEriiDuck:{value:0},uEriiBlackout:{value:0},uEriiHeartbeat:{value:0},uEriiGaleProg:{value:0},uEriiGaleDefocus:{value:0},uEriiChroma:{value:0},uEriiBloomTint:{value:0},uEriiShock:{value:new Ee(0,0)},uEriiShake:{value:new Ee(0,0)},uEriiPlunge:{value:0},uEriiBloom:{value:0},uEriiRedWellProg:{value:0},uEriiSinkY:{value:0},uEriiZoom:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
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
          // A stationary plate lets the shoreline and the independent light layer stay registered.
          if (mood > 4.5) {
            vec2 st = vec2((vUv.x - 0.5) * uAspect * 0.5625 + 0.5, vUv.y);
            vec2 q = clamp(st, 0., 1.);
            vec3 plate = linearToOutputTexel(texture2D(colorTex, q)).rgb;
            vec4 glow = activeLayer ? texture2D(uArt,q) : texture2D(uOldArt,q);
            vec3 lit = mix(plate, glow.rgb, glow.a);
            if (st.x < 0.0 || st.x > 1.0) {
              float outside = abs(st.x - 0.5) - 0.5;
              vec2 border = vec2(st.x < 0.0 ? 0.01 : 0.99, q.y);
              vec3 haze = linearToOutputTexel(texture2D(colorTex,border,6.0)).rgb;
              return mix(lit,haze * 0.33,smoothstep(0.,0.013,outside)) * exp(-outside*6.);
            }
            return lit;
          }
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
          if(uMoodCurr < 4.5) col += grain;

          gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
        }
      `});const c=new Ac(2,2),h=new Da(c,this.quadMat);this.scene.add(h),this.disposables.push(c,this.quadMat),this.loadSceneAssets(i,f=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=f.color,this.quadMat.uniforms.uDepthCurr.value=f.depth,this.quadMat.uniforms.uImgAspectCurr.value=f.aspect,this.quadMat.uniforms.uTexPrev.value=f.color,this.quadMat.uniforms.uDepthPrev.value=f.depth,this.quadMat.uniforms.uImgAspectPrev.value=f.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}get reducedMotion(){return this.art.isReduced}setEriiActListener(t){this.onEriiActChange=t}preloadScenes(t){for(const i of t)this.loadSceneAssets(i)}whenReady(t,i){this.loadSceneAssets(t,()=>i(!0),()=>i(!1))}loadSceneAssets(t,i,s){const l=this.cache.get(t.id);if(l){i==null||i(l);return}if(this.disposed)return;const c=this.pending.get(t.id);if(c){c.push(()=>{const _=this.cache.get(t.id);_?i==null||i(_):s==null||s()});return}const h=[];this.pending.set(t.id,h);const f=()=>{this.pending.delete(t.id);for(const _ of h)_()};let p=null,g=t.depthUrl?null:this.fallbackDepth,v=1920/1088;const m=()=>{if(!p||!g)return;const _={color:p,depth:g,aspect:v};this.cache.set(t.id,_),f(),i==null||i(_)};this.loader.load(t.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=bn,_.minFilter=Ra,_.magFilter=We,_.anisotropy=8,_.wrapS=vn,_.wrapT=vn;const x=_.image;x!=null&&x.width&&(x!=null&&x.height)&&(v=x.width/x.height),p=_,this.disposables.push(_),m()},void 0,()=>{this.disposed||(f(),s==null||s())}),t.depthUrl&&this.loader.load(t.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=ua,_.minFilter=We,_.magFilter=We,_.wrapS=vn,_.wrapT=vn,g=_,this.disposables.push(_),m()},void 0,()=>{g=this.fallbackDepth,m()})}transitionTo(t){if(t.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value;const i=this.currentConfig.id,s=i==="erii"&&Number(this.quadMat.uniforms.uEriiHasEndTex.value)>.5&&Number(this.quadMat.uniforms.uEriiHoldMix.value)>=.5;s&&(this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uEriiEndTex.value),this.quadMat.uniforms.uEriiActPrev.value=i==="erii"?this.eriiStage.act:0,this.quadMat.uniforms.uEriiVideoPrev.value=i==="erii"&&!s?this.quadMat.uniforms.uEriiVideo.value:0,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=t,this.quadMat.uniforms.uMoodCurr.value=Ef(t.mood),this.quadMat.uniforms.uWaterCurr.value=t.waterLine,this.quadMat.uniforms.uParallaxCurr.value=t.parallaxStrength,this.transitionProgress=0;const l=this.oldLayer.image.getContext("2d");l.clearRect(0,0,1920,1088),l.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.enterScene(t.id,i),i==="erii"&&t.id!=="erii"&&this.eriiStage.leave(),t.id==="courtyard"&&this.eriiStage.preload(),t.id==="erii"&&this.eriiStage.enter(this.art.isReduced),this.loadSceneAssets(t,c=>{t.id==="erii"&&this.eriiStage.setAct1Assets(c.color,c.depth,c.aspect),this.currentConfig.id===t.id&&(this.quadMat.uniforms.uTexCurr.value=c.color,this.quadMat.uniforms.uDepthCurr.value=c.depth,this.quadMat.uniforms.uImgAspectCurr.value=c.aspect)})}triggerAwaken(){return this.currentConfig.id==="erii"?this.transitionProgress<.96?!1:this.eriiStage.triggerNext(this.art.isReduced):this.art.trigger(this.currentConfig.id)}screenToArt(t,i){const s=this.renderer.domElement.getBoundingClientRect(),l=(t-s.left)/Math.max(1,s.width),c=1-(i-s.top)/Math.max(1,s.height),h=s.width/Math.max(1,s.height),f=Number(this.quadMat.uniforms.uImgAspectCurr.value)||16/9,p=Number(this.quadMat.uniforms.uEriiSinkY.value)||0;let g=l-.5,v=c+p-.5;h>f?v*=f/h:g*=h/f;const m=.5*Math.max(0,1-h/f),_=this.focusSmooth.x,x=this.focusSmooth.y,E=Tn.clamp(_-.5,-m,m)*Tn.smoothstep(m,0,.22),T=g+.5+E,M=v+.5,S=1.046+(Number(this.quadMat.uniforms.uEriiZoom.value)||0),R=Tn.clamp(_+(T-_)/S,0,1),C=Tn.clamp(x+(M-x)/S,0,1);return[R*1920,(1-C)*1088]}bindEvents(){const t=this.renderer.domElement,i=m=>{const _=t.getBoundingClientRect(),x=(m.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((m.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(x,E),this.currentConfig.id==="nono"&&!m.buttons&&!this.isDragging&&this.art.spring.skim(768+x*432*_.width/Math.max(1,_.height),(1-E)*432),this.currentConfig.id==="zero"||this.currentConfig.id==="erii"){const[T,M]=this.screenToArt(m.clientX,m.clientY);this.art.setPointer(this.currentConfig.id,T,M)}if(this.isDragging){this.dragDist+=Math.hypot(m.clientX-this.lastDrag.x,m.clientY-this.lastDrag.y);const T=(m.clientX-this.lastDrag.x)/Math.max(1,_.width),M=-(m.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:m.clientX,y:m.clientY},this.dragOffset.x=Tn.clamp(this.dragOffset.x+T*2.2,-.85,.85),this.dragOffset.y=Tn.clamp(this.dragOffset.y+M*1.8,-.6,.6)}},s=m=>{this.isDragging=!0,this.lastDrag={x:m.clientX,y:m.clientY},this.downPos={x:m.clientX,y:m.clientY},this.dragDist=0},l=m=>{const _=this.isDragging;if(this.isDragging=!1,_&&this.dragDist<6&&Math.hypot(m.clientX-this.downPos.x,m.clientY-this.downPos.y)<6){if(this.currentConfig.id==="zero"){const[x,E]=this.screenToArt(m.clientX,m.clientY),T=this.art.click("zero",x,E);T&&mn.playZeroTap(T)}else if(this.currentConfig.id==="nono"){const x=t.getBoundingClientRect(),E=864/Math.max(1,x.height);this.art.spring.tap(768+(m.clientX-x.left-x.width/2)*E,(m.clientY-x.top)*E)}else if(this.currentConfig.id==="erii"){const[x,E]=this.screenToArt(m.clientX,m.clientY),T=this.art.clickErii(x,E);T==="slash"&&this.eriiStage.notifySlashClick(),T&&mn.playEriiTap(T)}}},c=()=>{this.lastFrame=0,this.eriiStage.onVisibilityChange(document.hidden,this.art.isReduced),document.hidden&&(mn.ambience("",0,!1,!1),mn.arctic(!1,1,0,0),mn.eriiAmbience(!1,0,0,!1))};document.addEventListener("visibilitychange",c);const h=()=>{const m=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==lp(m,_)&&this.renderer.setPixelRatio(lp(m,_)),this.renderer.setSize(m,_),this.quadMat.uniforms.uAspect.value=m/_},f=this.renderer.domElement,p=()=>{if(this.rescue)return;const m=document.createElement("canvas");m.width=1920,m.height=1088,m.style.objectFit="cover";const _=m.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,f.style.display="none",this.container.appendChild(m))},g=()=>{var m;(m=this.rescue)==null||m.canvas.remove(),this.rescue=void 0,f.style.display=""};f.addEventListener("webglcontextlost",p),f.addEventListener("webglcontextrestored",g),t.addEventListener("pointermove",i),t.addEventListener("pointerdown",s),window.addEventListener("pointerup",l);const v=new ResizeObserver(h);v.observe(this.container),window.addEventListener("resize",h),this.disposables.push({dispose:()=>{f.removeEventListener("webglcontextlost",p),f.removeEventListener("webglcontextrestored",g),g(),t.removeEventListener("pointermove",i),t.removeEventListener("pointerdown",s),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",c),v.disconnect(),window.removeEventListener("resize",h)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const t of this.disposables)t.dispose();this.eriiStage.dispose(),mn.ambience("",0,!1,!1),mn.storm(!1,1,0),mn.arctic(!1,1,0,0),mn.eriiAmbience(!1,0,0,!1),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function ZC(){const a=Hn.useRef(null),t=Hn.useRef(null),[i,s]=Hn.useState("academy"),[l,c]=Hn.useState("mingfei"),h=Hn.useRef(0),[f,p]=Hn.useState(""),[g,v]=Hn.useState(!1),[m,_]=Hn.useState(!1),[x,E]=Hn.useState(!1),[T,M]=Hn.useState(0);Hn.useEffect(()=>{const F=a.current;if(!F)return;const P=new YC(F,T0);return P.setEriiActListener(M),P.preloadScenes([b0,Fr.mingfei.scene,Fr.zihang.scene,Fr.zero.scene,Fr.erii.scene]),t.current=P,()=>{P.dispose(),t.current=null}},[]);const S=Hn.useCallback((F,P=!1)=>{const k=t.current;if(!k)return;const at=++h.current;p("正在载入场景…"),k.whenReady(F,ht=>{if(!(h.current!==at||t.current!==k)){if(!ht){p("画面未载入，请重新点击。");return}if(p(""),_(!1),E(!1),M(0),k.transitionTo(F),F.id==="academy"||F.id==="courtyard")s(F.id);else if(s("character"),c(F.id),P){mn.playSceneTransition(F.id);return}mn.playPortalChime()}})},[]),R=Hn.useCallback(()=>S(Fr[l].scene),[S,l]),C=Hn.useCallback(()=>S(b0),[S]),b=Hn.useCallback(()=>S(T0),[S]),z=Hn.useCallback(()=>{const F=t.current;if(!(!F||i!=="character"||!F.triggerAwaken()))if(E(F.guest),l==="zero")mn.playMirrorPupil(F.reducedMotion);else{if(l==="erii")return;F.guest&&mn.playAwakenChord(l)}},[l,i]),I=Hn.useCallback(F=>{F===l&&i==="character"?z():S(Fr[F].scene,!0)},[l,z,i,S]);Hn.useEffect(()=>{const F=P=>{if(P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement)return;if(P.repeat){P.preventDefault();return}const k=P.key.toLowerCase();if(k==="m"){v(mn.toggle());return}if(k==="h"){_(at=>!at);return}if(P.key==="Escape"){m?_(!1):i==="character"?C():i==="courtyard"&&b();return}if(!(P.target instanceof HTMLButtonElement&&(k==="enter"||k===" "&&i!=="character"))){if(i!=="character"){P.key==="Enter"&&(P.preventDefault(),i==="academy"?C():R());return}if(/^[1-5]$/.test(P.key)){const at=A0[Number(P.key)-1];at&&I(at)}else(P.key===" "||P.code==="Space")&&(P.preventDefault(),z())}};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[R,C,b,I,z,i,m]);const w=Fr[l],V=i==="academy"?T0:i==="courtyard"?b0:w.scene,N=i==="character"&&l==="erii",D=N?T===1?"#FF3D5A":T===2?"#E68398":V.accentHex:V.accentHex,q=N?T===1?"18, 5, 14":T===2?"10, 12, 22":V.scrimRgb:V.scrimRgb,ct=N?T===1?"ACT IV · 言灵觉醒":T===2?"ACT IV · 红井之下":w.chapterLabel:w.chapterLabel,W=N?T===1?"言灵审判 · 东京绯红花暴与太刀斩痕":T===2?"红井终章 · 废墟冷光与小怪兽的怀抱":w.sceneTitle:w.sceneTitle,K=N?T===1?"对于绘梨衣来说，世界上的任何东西到了她手里，都是传递死亡命令的信使。":T===2?"我们都是小怪兽，有一天会被正义的奥特曼杀死……世界很温柔，但世界不喜欢我。":w.quote:w.quote,X=N?T===1?"暮色吞没的东京夕阳背后，白王血裔的红樱风暴席卷倾斜的东京夜空。":T===2?"苍冷光柱落进坍塌的红井废墟，他终究还是紧紧抱住了他的小怪兽。":w.loreNote:w.loreNote,B=l==="mingfei"?x?"送别路鸣泽":"唤出小恶魔":l==="erii"?T===0?"觉醒言灵 · 审判":T===1?"坠入红井终章":"梦回东京夕阳":w.awakenLabel;return Ut.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":V.id,"data-side":i==="character"?w.cardSide??"left":"left","data-erii-act":N?String(T):"0","data-guest":String(x),style:{"--accent":D,"--secondary":V.secondaryHex,"--scrim-rgb":q},children:[Ut.jsx("div",{ref:a,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Ut.jsx("div",{className:"editorial-scrim","data-zen":String(m),"aria-hidden":"true"}),Ut.jsxs("div",{className:"editorial-layer","data-zen":String(m),children:[Ut.jsxs("header",{className:"top-bar",children:[Ut.jsx("div",{className:"top-left",children:i!=="academy"?Ut.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?C:b,children:[Ut.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Ut.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Ut.jsx("kbd",{children:"Esc"})]}):Ut.jsx("span",{className:"motto-mark",children:Ts.latinMotto})}),Ut.jsxs("div",{className:"top-right",children:[V.id==="nono"&&Ut.jsx("a",{className:"spring-credit",href:"https://www.douyin.com/note/7721826790436435377",rel:"noopener noreferrer",target:"_blank",children:"原作 · 雨Yu ↗"}),Ut.jsxs("button",{type:"button",className:"ghost-link","data-active":String(g),onClick:()=>v(mn.toggle()),children:[Ut.jsx("span",{children:g?"声景 · 鸣响":"声景"}),Ut.jsx("kbd",{children:"M"})]}),Ut.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{mn.playUiTick(),_(!0)},children:[Ut.jsx("span",{children:"纯净观赏"}),Ut.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Ut.jsxs("main",{className:"editorial-main fade-reveal",children:[Ut.jsxs("div",{className:"crest-eyebrow",children:[Ut.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Ut.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Ut.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Ut.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Ut.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Ut.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Ut.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Ut.jsx("span",{children:Ts.eyebrow})]}),Ut.jsx("h1",{className:"hero-title",children:Ts.titleZh}),Ut.jsxs("div",{className:"hairline-row",children:[Ut.jsx("span",{className:"hairline"}),Ut.jsx("p",{className:"hero-subtitle",children:Ts.subtitleZh})]}),Ut.jsx("p",{className:"hero-lead",children:Ts.lead}),Ut.jsx("dl",{className:"facts-strip",children:Ts.facts.map(F=>Ut.jsxs("div",{className:"fact-item",children:[Ut.jsxs("dt",{children:[F.index," · ",F.label]}),Ut.jsx("dd",{children:F.value})]},F.index))}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:C,children:[Ut.jsx("span",{children:Ts.enterCta}),Ut.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Ut.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Ut.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Ut.jsx("h1",{className:"hero-title",children:"诺玛"}),Ut.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>R(),children:[Ut.jsx("span",{children:"步入言灵人物志"}),Ut.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Ut.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Ut.jsxs("div",{className:"char-meta-eyebrow",children:[Ut.jsx("span",{children:ct}),Ut.jsx("span",{className:"sep",children:"/"}),Ut.jsxs("span",{className:"accent-text",children:[w.bloodlineLabel," · 「",w.yanlingName,"」"]})]}),Ut.jsxs("div",{className:"char-heading-block",children:[Ut.jsx("span",{className:"ghost-index","aria-hidden":"true",children:w.order}),Ut.jsx("h1",{className:"hero-title char-title",children:w.nameZh}),Ut.jsxs("p",{className:"char-en",children:[w.nameEn," · ",w.yanlingCode]})]}),Ut.jsxs("div",{className:"hairline-row",children:[Ut.jsx("span",{className:"hairline"}),Ut.jsx("p",{className:"hero-subtitle",children:W})]}),Ut.jsxs("blockquote",{className:"char-quote",children:["“",K,"”"]}),Ut.jsx("p",{className:"char-lore",children:X}),Ut.jsx("div",{className:"cta-row",children:Ut.jsxs("button",{type:"button",className:"editorial-cta",onClick:z,children:[Ut.jsx("span",{children:B}),Ut.jsx("kbd",{children:"Space"})]})})]},w.id),Ut.jsx("footer",{className:"bottom-bar",children:i==="academy"?Ut.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Ut.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Ut.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[A0.map((F,P)=>{const k=Fr[F],at=F===l;return Ut.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(at),onClick:()=>I(F),children:[Ut.jsx("span",{className:"tab-idx",children:k.order}),Ut.jsx("span",{className:"tab-name",children:k.nameZh}),Ut.jsxs("span",{className:"tab-yanling",children:["「",k.yanlingName,"」"]}),P<A0.length-1&&Ut.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},F)}),Ut.jsxs("span",{className:"nav-hint",children:["数字键 1–5 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":l==="zihang"?"空格 君焰":l==="zero"?"空格 镜瞳 · 轻点画面互动":l==="nono"?"空格 侧写 · 轻点泉水泛起涟漪":T===0?"空格 红樱审判 · 轻点白鸽、樱花与小黄鸭":T===1?"空格 坠入红井 · 轻点挥出审判斩痕":"空格 梦回东京夕阳 · 轻点水面泛起微澜"]})]})})]}),f&&Ut.jsx("div",{className:"scene-notice",role:"status",children:f}),m&&Ut.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{mn.playUiTick(),_(!1)},children:"显示文字 · H"})]})}ZS.createRoot(document.getElementById("root")).render(Ut.jsx(Hn.StrictMode,{children:Ut.jsx(ZC,{})}));
