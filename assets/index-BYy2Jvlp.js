var nS=Object.defineProperty;var iS=(r,e,i)=>e in r?nS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var lt=(r,e,i)=>iS(r,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Ed={exports:{}},Sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _1;function aS(){if(_1)return Sl;_1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Sl.Fragment=e,Sl.jsx=i,Sl.jsxs=i,Sl}var x1;function rS(){return x1||(x1=1,Ed.exports=aS()),Ed.exports}var Dt=rS(),Td={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y1;function sS(){if(y1)return oe;y1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=M&&O[M]||O["@@iterator"],typeof O=="function"?O:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function R(O,Q,gt){this.props=O,this.context=Q,this.refs=x,this.updater=gt||T}R.prototype.isReactComponent={},R.prototype.setState=function(O,Q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Q,"setState")},R.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function b(){}b.prototype=R.prototype;function A(O,Q,gt){this.props=O,this.context=Q,this.refs=x,this.updater=gt||T}var P=A.prototype=new b;P.constructor=A,S(P,R.prototype),P.isPureReactComponent=!0;var B=Array.isArray;function U(){}var F={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function D(O,Q,gt){var ct=gt.ref;return{$$typeof:r,type:O,key:Q,ref:ct!==void 0?ct:null,props:gt}}function H(O,Q){return D(O.type,Q,O.props)}function ot(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function et(O){var Q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(gt){return Q[gt]})}var pt=/\/+/g;function ht(O,Q){return typeof O=="object"&&O!==null&&O.key!=null?et(""+O.key):Q.toString(36)}function X(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(U,U):(O.status="pending",O.then(function(Q){O.status==="pending"&&(O.status="fulfilled",O.value=Q)},function(Q){O.status==="pending"&&(O.status="rejected",O.reason=Q)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function Z(O,Q,gt,ct,Ct){var Yt=typeof O;(Yt==="undefined"||Yt==="boolean")&&(O=null);var Lt=!1;if(O===null)Lt=!0;else switch(Yt){case"bigint":case"string":case"number":Lt=!0;break;case"object":switch(O.$$typeof){case r:case e:Lt=!0;break;case g:return Lt=O._init,Z(Lt(O._payload),Q,gt,ct,Ct)}}if(Lt)return Ct=Ct(O),Lt=ct===""?"."+ht(O,0):ct,B(Ct)?(gt="",Lt!=null&&(gt=Lt.replace(pt,"$&/")+"/"),Z(Ct,Q,gt,"",function(le){return le})):Ct!=null&&(ot(Ct)&&(Ct=H(Ct,gt+(Ct.key==null||O&&O.key===Ct.key?"":(""+Ct.key).replace(pt,"$&/")+"/")+Lt)),Q.push(Ct)),1;Lt=0;var wt=ct===""?".":ct+":";if(B(O))for(var Gt=0;Gt<O.length;Gt++)ct=O[Gt],Yt=wt+ht(ct,Gt),Lt+=Z(ct,Q,gt,Yt,Ct);else if(Gt=E(O),typeof Gt=="function")for(O=Gt.call(O),Gt=0;!(ct=O.next()).done;)ct=ct.value,Yt=wt+ht(ct,Gt++),Lt+=Z(ct,Q,gt,Yt,Ct);else if(Yt==="object"){if(typeof O.then=="function")return Z(X(O),Q,gt,ct,Ct);throw Q=String(O),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Lt}function k(O,Q,gt){if(O==null)return O;var ct=[],Ct=0;return Z(O,ct,"","",function(Yt){return Q.call(gt,Yt,Ct++)}),ct}function vt(O){if(O._status===-1){var Q=O._result,gt=Q();gt.then(function(ct){(O._status===0||O._status===-1)&&(O._status=1,O._result=ct,gt.status===void 0&&(gt.status="fulfilled",gt.value=ct))},function(ct){(O._status===0||O._status===-1)&&(O._status=2,O._result=ct,gt.status===void 0&&(gt.status="rejected",gt.reason=ct))}),O._status===-1&&(O._status=0,O._result=gt)}if(O._status===1)return O._result.default;throw O._result}var yt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function qt(O){var Q=F.T,gt={};gt.types=Q!==null?Q.types:null,F.T=gt;try{var ct=O(),Ct=F.S;Ct!==null&&Ct(gt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(U,yt)}catch(Yt){yt(Yt)}finally{Q!==null&&gt.types!==null&&(Q.types=gt.types),F.T=Q}}function se(O){var Q=F.T;if(Q!==null){var gt=Q.types;gt===null?Q.types=[O]:gt.indexOf(O)===-1&&gt.push(O)}else qt(se.bind(null,O))}var Ue={map:k,forEach:function(O,Q,gt){k(O,function(){Q.apply(this,arguments)},gt)},count:function(O){var Q=0;return k(O,function(){Q++}),Q},toArray:function(O){return k(O,function(Q){return Q})||[]},only:function(O){if(!ot(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return oe.Activity=p,oe.Children=Ue,oe.Component=R,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=A,oe.StrictMode=s,oe.Suspense=m,oe.ViewTransition=_,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,oe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return F.H.useMemoCache(O)}},oe.addTransitionType=se,oe.cache=function(O){return function(){return O.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(O,Q,gt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var ct=S({},O.props),Ct=O.key;if(Q!=null)for(Yt in Q.key!==void 0&&(Ct=""+Q.key),Q)!L.call(Q,Yt)||Yt==="key"||Yt==="__self"||Yt==="__source"||Yt==="ref"&&Q.ref===void 0||(ct[Yt]=Q[Yt]);var Yt=arguments.length-2;if(Yt===1)ct.children=gt;else if(1<Yt){for(var Lt=Array(Yt),wt=0;wt<Yt;wt++)Lt[wt]=arguments[wt+2];ct.children=Lt}return D(O.type,Ct,ct)},oe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},oe.createElement=function(O,Q,gt){var ct,Ct={},Yt=null;if(Q!=null)for(ct in Q.key!==void 0&&(Yt=""+Q.key),Q)L.call(Q,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Ct[ct]=Q[ct]);var Lt=arguments.length-2;if(Lt===1)Ct.children=gt;else if(1<Lt){for(var wt=Array(Lt),Gt=0;Gt<Lt;Gt++)wt[Gt]=arguments[Gt+2];Ct.children=wt}if(O&&O.defaultProps)for(ct in Lt=O.defaultProps,Lt)Ct[ct]===void 0&&(Ct[ct]=Lt[ct]);return D(O,Yt,Ct)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(O){return{$$typeof:h,render:O}},oe.isValidElement=ot,oe.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:vt}},oe.memo=function(O,Q){return{$$typeof:v,type:O,compare:Q===void 0?null:Q}},oe.startTransition=qt,oe.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},oe.use=function(O){return F.H.use(O)},oe.useActionState=function(O,Q,gt){return F.H.useActionState(O,Q,gt)},oe.useCallback=function(O,Q){return F.H.useCallback(O,Q)},oe.useContext=function(O){return F.H.useContext(O)},oe.useDebugValue=function(){},oe.useDeferredValue=function(O,Q){return F.H.useDeferredValue(O,Q)},oe.useEffect=function(O,Q){return F.H.useEffect(O,Q)},oe.useEffectEvent=function(O){return F.H.useEffectEvent(O)},oe.useId=function(){return F.H.useId()},oe.useImperativeHandle=function(O,Q,gt){return F.H.useImperativeHandle(O,Q,gt)},oe.useInsertionEffect=function(O,Q){return F.H.useInsertionEffect(O,Q)},oe.useLayoutEffect=function(O,Q){return F.H.useLayoutEffect(O,Q)},oe.useMemo=function(O,Q){return F.H.useMemo(O,Q)},oe.useOptimistic=function(O,Q){return F.H.useOptimistic(O,Q)},oe.useReducer=function(O,Q,gt){return F.H.useReducer(O,Q,gt)},oe.useRef=function(O){return F.H.useRef(O)},oe.useState=function(O){return F.H.useState(O)},oe.useSyncExternalStore=function(O,Q,gt){return F.H.useSyncExternalStore(O,Q,gt)},oe.useTransition=function(){return F.H.useTransition()},oe.version="19.3.1",oe}var S1;function Jp(){return S1||(S1=1,Td.exports=sS()),Td.exports}var Cn=Jp(),bd={exports:{}},Ml={},Ad={exports:{}},Cd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M1;function oS(){return M1||(M1=1,(function(r){function e(X,Z){var k=X.length;X.push(Z);t:for(;0<k;){var vt=k-1>>>1,yt=X[vt];if(0<l(yt,Z))X[vt]=Z,X[k]=yt,k=vt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var Z=X[0],k=X.pop();if(k!==Z){X[0]=k;t:for(var vt=0,yt=X.length,qt=yt>>>1;vt<qt;){var se=2*(vt+1)-1,Ue=X[se],O=se+1,Q=X[O];if(0>l(Ue,k))O<yt&&0>l(Q,Ue)?(X[vt]=Q,X[O]=k,vt=O):(X[vt]=Ue,X[se]=k,vt=se);else if(O<yt&&0>l(Q,k))X[vt]=Q,X[O]=k,vt=O;else break t}}return Z}function l(X,Z){var k=X.sortIndex-Z.sortIndex;return k!==0?k:X.id-Z.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],v=[],g=1,p=null,_=3,M=!1,E=!1,T=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;function A(X){for(var Z=i(v);Z!==null;){if(Z.callback===null)s(v);else if(Z.startTime<=X)s(v),Z.sortIndex=Z.expirationTime,e(m,Z);else break;Z=i(v)}}function P(X){if(T=!1,A(X),!E)if(i(m)!==null)E=!0,B||(B=!0,ot());else{var Z=i(v);Z!==null&&ht(P,Z.startTime-X)}}var B=!1,U=-1,F=5,L=-1;function D(){return S?!0:!(r.unstable_now()-L<F)}function H(){if(S=!1,B){var X=r.unstable_now();L=X;var Z=!0;try{t:{E=!1,T&&(T=!1,R(U),U=-1),M=!0;var k=_;try{e:{for(A(X),p=i(m);p!==null&&!(p.expirationTime>X&&D());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,_=p.priorityLevel;var yt=vt(p.expirationTime<=X);if(X=r.unstable_now(),typeof yt=="function"){p.callback=yt,A(X),Z=!0;break e}p===i(m)&&s(m),A(X)}else s(m);p=i(m)}if(p!==null)Z=!0;else{var qt=i(v);qt!==null&&ht(P,qt.startTime-X),Z=!1}}break t}finally{p=null,_=k,M=!1}Z=void 0}}finally{Z?ot():B=!1}}}var ot;if(typeof b=="function")ot=function(){b(H)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,pt=et.port2;et.port1.onmessage=H,ot=function(){pt.postMessage(null)}}else ot=function(){x(H,0)};function ht(X,Z){U=x(function(){X(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(X){X.callback=null},r.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<X?Math.floor(1e3/X):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(X){switch(_){case 1:case 2:case 3:var Z=3;break;default:Z=_}var k=_;_=Z;try{return X()}finally{_=k}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(X,Z){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var k=_;_=X;try{return Z()}finally{_=k}},r.unstable_scheduleCallback=function(X,Z,k){var vt=r.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?vt+k:vt):k=vt,X){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=k+yt,X={id:g++,callback:Z,priorityLevel:X,startTime:k,expirationTime:yt,sortIndex:-1},k>vt?(X.sortIndex=k,e(v,X),i(m)===null&&X===i(v)&&(T?(R(U),U=-1):T=!0,ht(P,k-vt))):(X.sortIndex=yt,e(m,X),E||M||(E=!0,B||(B=!0,ot()))),X},r.unstable_shouldYield=D,r.unstable_wrapCallback=function(X){var Z=_;return function(){var k=_;_=Z;try{return X.apply(this,arguments)}finally{_=k}}}})(Cd)),Cd}var E1;function lS(){return E1||(E1=1,Ad.exports=oS()),Ad.exports}var Rd={exports:{}},Wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T1;function uS(){if(T1)return Wn;T1=1;var r=Jp();function e(g){var p="https://react.dev/errors/"+g;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(g,p,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:g,containerInfo:p,implementation:_}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(g,p){if(g==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Wn.browser=function(g){return{$$typeof:u,_reason:g}},Wn.createPortal=function(g,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(g,p,null,_)},Wn.flushSync=function(g){var p=m.T,_=s.p;try{if(m.T=null,s.p=2,g)return g()}finally{m.T=p,s.p=_,s.d.f()}},Wn.preconnect=function(g,p){typeof g=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(g,p))},Wn.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Wn.preinit=function(g,p){if(typeof g=="string"&&p&&typeof p.as=="string"){var _=p.as,M=v(_,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,T=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?s.d.S(g,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(g,{crossOrigin:M,integrity:E,fetchPriority:T,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Wn.preinitModule=function(g,p){if(typeof g=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=v(p.as,p.crossOrigin);s.d.M(g,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(g)},Wn.preload=function(g,p){if(typeof g=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,M=v(_,p.crossOrigin);s.d.L(g,_,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Wn.preloadModule=function(g,p){if(typeof g=="string")if(p){var _=v(p.as,p.crossOrigin);s.d.m(g,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(g)},Wn.requestFormReset=function(g){s.d.r(g)},Wn.unstable_batchedUpdates=function(g,p){return g(p)},Wn.useFormState=function(g,p,_){return m.H.useFormState(g,p,_)},Wn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Wn.version="19.3.1",Wn}var b1;function cS(){if(b1)return Rd.exports;b1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Rd.exports=uS(),Rd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A1;function fS(){if(A1)return Ml;A1=1;var r=lS(),e=Jp(),i=cS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var y=!1,C=c.child;C;){if(C===a){y=!0,a=c,o=f;break}if(C===o){y=!0,o=c,a=f;break}C=C.sibling}if(!y){for(C=f.child;C;){if(C===a){y=!0,a=f,o=c;break}if(C===o){y=!0,o=f,a=c;break}C=C.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,o))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,R=null;function b(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function A(t,n,a){return t===a?(R=t,!1):t===n?(R!==null&&(x=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var U=Object.assign,F=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),qt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Ue=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Yt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case et:return"Profiler";case ot:return"StrictMode";case Z:return"Suspense";case k:return"SuspenseList";case qt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case ht:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Yt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return Yt(t(n))}catch{}}return null}var Lt=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},G=[],Tn=-1;function ue(t){return{current:t}}function te(t){0>Tn||(t.current=G[Tn],G[Tn]=null,Tn--)}function Ut(t,n){Tn++,G[Tn]=t.current,t.current=n}var Ae=ue(null),jt=ue(null),z=ue(null),w=ue(null);function nt(t,n){switch(Ut(z,n),Ut(jt,t),Ut(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Cv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Cv(n),t=Rv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Ae),Ut(Ae,t)}function _t(){te(Ae),te(jt),te(z)}function St(t){var n=t.memoizedState;n!==null&&(Ks._currentValue=n.memoizedState,Ut(w,t)),n=Ae.current;var a=Rv(n,t.type);n!==a&&(Ut(jt,t),Ut(Ae,a))}function mt(t){jt.current===t&&(te(Ae),te(jt)),w.current===t&&(te(w),Ks._currentValue=le)}var Qt,zt;function Ft(t){if(Qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Qt=n&&n[1]||"",zt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qt+t+zt}var Me=!1;function bt(t,n){if(!t||Me)return"";Me=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(Nt){var W=Nt}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(Nt){W=Nt}dt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){W=Nt}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(Nt){if(Nt&&W&&typeof Nt.stack=="string")return[Nt.stack,W.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),y=f[0],C=f[1];if(y&&C){var I=y.split(`
`),j=C.split(`
`);for(c=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;if(o===I.length||c===j.length)for(o=I.length-1,c=j.length-1;1<=o&&0<=c&&I[o]!==j[c];)c--;for(;1<=o&&0<=c;o--,c--)if(I[o]!==j[c]){if(o!==1||c!==1)do if(o--,c--,0>c||I[o]!==j[c]){var it=`
`+I[o].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=o&&0<=c);break}}}finally{Me=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ft(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Ft(t.type);case 16:return Ft("Lazy");case 13:return t.child!==n&&n!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var ae=Object.prototype.hasOwnProperty,Xt=r.unstable_scheduleCallback,ye=r.unstable_cancelCallback,fe=r.unstable_shouldYield,qe=r.unstable_requestPaint,q=r.unstable_now,Ht=r.unstable_getCurrentPriorityLevel,ut=r.unstable_ImmediatePriority,xt=r.unstable_UserBlockingPriority,Bt=r.unstable_NormalPriority,Vt=r.unstable_LowPriority,ce=r.unstable_IdlePriority,rn=r.log,Dn=r.unstable_setDisableYieldValue,Ne=null,en=null;function Un(t){if(typeof rn=="function"&&Dn(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ne,t)}catch{}}var Yn=Math.clz32?Math.clz32:Do,kl=Math.log,pa=Math.LN2;function Do(t){return t>>>=0,t===0?32:31-(kl(t)/pa|0)|0}var Nr=256,Lr=262144,ma=4194304;function Ji(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ga(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~f,o!==0?c=Ji(o):(y&=C,y!==0?c=Ji(y):a||(a=C&~t,a!==0&&(c=Ji(a))))):(C=o&~f,C!==0?c=Ji(C):y!==0?c=Ji(y):a||(a=o&~t,a!==0&&(c=Ji(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function qa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Uo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Yn(a),c=1<<o;n|=t[o],a&=~c}return n}function Qc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ql(){var t=ma;return ma<<=1,(ma&62914560)===0&&(ma=4194304),t}function No(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Or(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Kc(t,n,a,o,c,f){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var C=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(a=y&~a;0<a;){var it=31-Yn(a),dt=1<<it;C[it]=0,I[it]=-1;var W=j[it];if(W!==null)for(j[it]=null,it=0;it<W.length;it++){var tt=W[it];tt!==null&&(tt.lane&=-536870913)}a&=~dt}o!==0&&Xl(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(y&~n))}function Xl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Yn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function N(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Yn(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function st(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:f1(t.type))}function Et(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Rt=Math.random().toString(36).slice(2),At="__reactFiber$"+Rt,Ot="__reactProps$"+Rt,ee="__reactContainer$"+Rt,re="__reactEvents$"+Rt,$t="__reactListeners$"+Rt,Le="__reactHandles$"+Rt,Pe="__reactResources$"+Rt,Ke="__reactMarker$"+Rt,Ze="__reactLoad$"+Rt;function Ee(t){delete t[At],delete t[Ot],delete t[$t],delete t[Le]}function Kt(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[ee]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Xv(t);t!==null;){if(a=t[At])return a;t=Xv(t)}return n}t=a,a=t.parentNode}return null}function sn(t){if(t=t[At]||t[ee]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ce(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Nn(t){var n=t[Pe];return n||(n=t[Pe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function nn(t){t[Ke]=!0}function Zn(t){t[Ze]=void 0}var Xa=new Set,je={};function _n(t,n){bn(t,n),bn(t+"Capture",n)}function bn(t,n){for(je[t]=n,t=0;t<n.length;t++)Xa.add(n[t])}var Fn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Hn={},ps={};function va(t){return ae.call(ps,t)?!0:ae.call(Hn,t)?!1:Fn.test(t)?ps[t]=!0:(Hn[t]=!0,!1)}var Be=!1;function dm(){var t=Be;return Be=!1,t}function Wl(t,n,a){if(va(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Yl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function _a(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function mi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function pm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function M2(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Jc(t){if(!t._valueTracker){var n=pm(t)?"checked":"value";t._valueTracker=M2(t,n,""+t[n])}}function mm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=pm(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var E2=/[\n"\\]/g;function Ri(t){return t.replace(E2,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function $c(t,n,a,o,c,f,y,C){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+mi(n)):t.value!==""+mi(n)&&(t.value=""+mi(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?tf(t,mi(t.value)):tf(t,mi(n)):a!=null?tf(t,mi(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+mi(C):t.removeAttribute("name")}function gm(t,n,a,o,c,f,y,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Jc(t);return}a=a!=null?""+mi(a):"",n=n!=null?""+mi(n):a,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),Jc(t)}function tf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ms(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+mi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function vm(t,n,a){if(n!=null&&(n=""+mi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+mi(a):""}function _m(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Lt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=mi(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Jc(t)}function gs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var T2=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||T2.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function ym(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Be=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(xm(t,c,o),Be=!0)}else for(var f in n)n.hasOwnProperty(f)&&xm(t,f,n[f])}function ef(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var b2=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),A2=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return A2.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function $i(){}var nf=null;function af(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var vs=null,_s=null;function Sm(t){var n=sn(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if($c(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ri(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Ot]||null;if(!c)throw Error(s(90));$c(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&mm(o)}break t;case"textarea":vm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ms(t,!!a.multiple,n,!1)}}}var rf=!1;function Mm(t,n,a){if(rf)return t(n,a);rf=!0;try{var o=t(n);return o}finally{if(rf=!1,(vs!==null||_s!==null)&&(Zu(),vs&&(n=vs,t=_s,_s=vs=null,Sm(n),t)))for(n=0;n<t.length;n++)Sm(t[n])}}function Lo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Ot]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sf=!1;if(xa)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){sf=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{sf=!1}var Wa=null,of=null,jl=null;function Em(){if(jl)return jl;var t,n=of,a=n.length,o,c="value"in Wa?Wa.value:Wa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var y=a-t;for(o=1;o<=y&&n[a-o]===c[f-o];o++);return jl=c.slice(t,1<o?1-o:void 0)}function Ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Kl(){return!0}function Tm(){return!1}function ei(t){function n(a,o,c,f,y){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(a=t[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Kl:Tm,this.isPropagationStopped=Tm,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jl=ei(Ya),Po=U({},Ya,{view:0,detail:0}),C2=ei(Po),lf,uf,zo,$l=U({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(lf=t.screenX-zo.screenX,uf=t.screenY-zo.screenY):uf=lf=0,zo=t),lf)},movementY:function(t){return"movementY"in t?t.movementY:uf}}),bm=ei($l),R2=U({},$l,{dataTransfer:0}),w2=ei(R2),D2=U({},Po,{relatedTarget:0}),cf=ei(D2),U2=U({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),N2=ei(U2),L2=U({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),O2=ei(L2),P2=U({},Ya,{data:0}),Am=ei(P2),z2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},B2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},I2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function F2(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=I2[t])?!!n[t]:!1}function ff(){return F2}var H2=U({},Po,{key:function(t){if(t.key){var n=z2[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?B2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ff,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),V2=ei(H2),G2=U({},$l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=ei(G2),k2=U({},Ya,{submitter:0}),q2=ei(k2),X2=U({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ff}),W2=ei(X2),Y2=U({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),Z2=ei(Y2),j2=U({},$l,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Q2=ei(j2),K2=U({},Ya,{newState:0,oldState:0,source:0}),J2=ei(K2),$2=[9,13,27,32],hf=xa&&"CompositionEvent"in window,Bo=null;xa&&"documentMode"in document&&(Bo=document.documentMode);var tx=xa&&"TextEvent"in window&&!Bo,Rm=xa&&(!hf||Bo&&8<Bo&&11>=Bo),wm=" ",Dm=!1;function Um(t,n){switch(t){case"keyup":return $2.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var xs=!1;function ex(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(Dm=!0,wm);case"textInput":return t=n.data,t===wm&&Dm?null:t;default:return null}}function nx(t,n){if(xs)return t==="compositionend"||!hf&&Um(t,n)?(t=Em(),jl=of=Wa=null,xs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ix[t.type]:n==="textarea"}function Om(t,n,a,o){vs?_s?_s.push(o):_s=[o]:vs=o,n=tc(n,"onChange"),0<n.length&&(a=new Jl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Io=null,Fo=null;function ax(t){Sv(t,0)}function tu(t){var n=Ce(t);if(mm(n))return t}function Pm(t,n){if(t==="change")return n}var zm=!1;if(xa){var df;if(xa){var pf="oninput"in document;if(!pf){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),pf=typeof Bm.oninput=="function"}df=pf}else df=!1;zm=df&&(!document.documentMode||9<document.documentMode)}function Im(){Io&&(Io.detachEvent("onpropertychange",Fm),Fo=Io=null)}function Fm(t){if(t.propertyName==="value"&&tu(Fo)){var n=[];Om(n,Fo,t,af(t)),Mm(ax,n)}}function rx(t,n,a){t==="focusin"?(Im(),Io=n,Fo=a,Io.attachEvent("onpropertychange",Fm)):t==="focusout"&&Im()}function sx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tu(Fo)}function ox(t,n){if(t==="click")return tu(n)}function lx(t,n){if(t==="input"||t==="change")return tu(n)}function ux(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var gi=typeof Object.is=="function"?Object.is:ux;function Ho(t,n){if(gi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!ae.call(n,c)||!gi(t[c],n[c]))return!1}return!0}function mf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vm(t,n){var a=Hm(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Hm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function km(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=mf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=mf(t.document)}return n}function gf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var cx=xa&&"documentMode"in document&&11>=document.documentMode,ys=null,vf=null,Vo=null,_f=!1;function qm(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_f||ys==null||ys!==mf(o)||(o=ys,"selectionStart"in o&&gf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Vo&&Ho(Vo,o)||(Vo=o,o=tc(vf,"onSelect"),0<o.length&&(n=new Jl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=ys)))}function Pr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ss={animationend:Pr("Animation","AnimationEnd"),animationiteration:Pr("Animation","AnimationIteration"),animationstart:Pr("Animation","AnimationStart"),transitionrun:Pr("Transition","TransitionRun"),transitionstart:Pr("Transition","TransitionStart"),transitioncancel:Pr("Transition","TransitionCancel"),transitionend:Pr("Transition","TransitionEnd")},xf={},Xm={};xa&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function zr(t){if(xf[t])return xf[t];if(!Ss[t])return t;var n=Ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xm)return xf[t]=n[a];return t}var Wm=zr("animationend"),Ym=zr("animationiteration"),Zm=zr("animationstart"),fx=zr("transitionrun"),hx=zr("transitionstart"),dx=zr("transitioncancel"),jm=zr("transitionend"),Qm=new Map,yf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yf.push("scrollEnd");function Hi(t,n){Qm.set(t,n),_n(n,[t])}var px=0;function ya(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=qi.identifierPrefix;var a=px++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Km(t){if(t==null||typeof t=="string")return t;var n=null,a=Vs;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Sa(t,n){return t=Km(t),n=Km(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var eu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},wi=[],Ms=0,Sf=0;function nu(){for(var t=Ms,n=Sf=Ms=0;n<t;){var a=wi[n];wi[n++]=null;var o=wi[n];wi[n++]=null;var c=wi[n];wi[n++]=null;var f=wi[n];if(wi[n++]=null,o!==null&&c!==null){var y=o.pending;y===null?c.next=c:(c.next=y.next,y.next=c),o.pending=c}f!==0&&Jm(a,c,f)}}function iu(t,n,a,o){wi[Ms++]=t,wi[Ms++]=n,wi[Ms++]=a,wi[Ms++]=o,Sf|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Mf(t,n,a,o){return iu(t,n,a,o),au(t)}function Br(t,n){return iu(t,null,null,n),au(t)}function Jm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Yn(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function au(t){if(50<ul)throw ul=0,Yu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Es={};function mx(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(t,n,a,o){return new mx(t,n,a,o)}function Ef(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ma(t,n){var a=t.alternate;return a===null?(a=ui(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function $m(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ru(t,n,a,o,c,f){var y=0;if(o=t,typeof o=="function")Ef(o)&&(y=1);else if(typeof o=="string")y=ky(t,a,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case qt:return t=ui(31,a,n,c),t.elementType=qt,t.lanes=f,t;case H:return Ir(a.children,c,f,n);case ot:y=8,c|=24;break;case et:return t=ui(12,a,n,c|2),t.elementType=et,t.lanes=f,t;case Z:return t=ui(13,a,n,c),t.elementType=Z,t.lanes=f,t;case k:return t=ui(19,a,n,c),t.elementType=k,t.lanes=f,t;case se:case O:return t=c|32,t=ui(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ht:y=10;break t;case pt:y=9;break t;case X:y=11;break t;case vt:y=14;break t;case yt:y=16,o=null;break t}y=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=ui(y,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Ir(t,n,a,o){return t=ui(7,t,o,n),t.lanes=a,t}function Tf(t,n,a){return t=ui(6,t,null,n),t.lanes=a,t}function t0(t){var n=ui(18,null,null,0);return n.stateNode=t,n}function bf(t,n,a){return n=ui(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var e0=new WeakMap;function Di(t,n){if(typeof t=="object"&&t!==null){var a=e0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},e0.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var Ts=[],bs=0,su=null,Go=0,Ui=[],Ni=0,Za=null,ta=1,ea="";function Ea(t,n){Ts[bs++]=Go,Ts[bs++]=su,su=t,Go=n}function n0(t,n,a){Ui[Ni++]=ta,Ui[Ni++]=ea,Ui[Ni++]=Za,Za=t;var o=ta;t=ea;var c=32-Yn(o)-1;o&=~(1<<c),a+=1;var f=32-Yn(n)+c;if(30<f){var y=c-c%5;f=(o&(1<<y)-1).toString(32),o>>=y,c-=y,ta=1<<32-Yn(n)+c|a<<c|o,ea=f+t}else ta=1<<f|a<<c|o,ea=t}function ou(t){t.return!==null&&(Ea(t,1),n0(t,1,0))}function Af(t){for(;t===su;)su=Ts[--bs],Ts[bs]=null,Go=Ts[--bs],Ts[bs]=null;for(;t===Za;)Za=Ui[--Ni],Ui[Ni]=null,ea=Ui[--Ni],Ui[Ni]=null,ta=Ui[--Ni],Ui[Ni]=null}function i0(t,n){Ui[Ni++]=ta,Ui[Ni++]=ea,Ui[Ni++]=Za,ta=n.id,ea=n.overflow,Za=t}var Ln=null,Je=null,xe=!1,ja=null,Li=!1,Cf=Error(s(519));function Qa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(Di(n,t)),Cf}function a0(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[At]=t,n[Ot]=o,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)be(fl[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),gm(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),_m(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||bv(n.textContent,a)?(o.popover!=null&&(be("beforetoggle",n),be("toggle",n)),o.onScroll!=null&&be("scroll",n),o.onScrollEnd!=null&&be("scrollend",n),o.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||Qa(t,!0)}function lu(t){for(Ln=t.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Ln=Ln.return}}function As(t){if(t!==Ln)return!1;if(!xe)return lu(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||id(t.type,t.memoizedProps)),a=!a),a&&Je&&Qa(t),lu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=qv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=qv(t)}else n===27?(n=Je,hr(t.type)?(t=hd,hd=null,Je=t):Je=n):Je=Ln?Pi(t.stateNode.nextSibling):null;return!0}function Fr(){Je=Ln=null,xe=!1}function Rf(){var t=ja;return t!==null&&(hi===null?hi=t:hi.push.apply(hi,t),ja=null),t}function ko(t){ja===null?ja=[t]:ja.push(t)}var wf=ue(null),Hr=null,Ta=null;function Ka(t,n,a){Ut(wf,n._currentValue),n._currentValue=a}function ba(t){t._currentValue=wf.current,te(wf)}function uu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Df(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var y=c.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=c;for(var I=0;I<n.length;I++)if(C.context===n[I]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),uu(f.return,a,t),o||(y=null);break t}f=C.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(s(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),uu(y,a,t),y=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,y=c.alternate,y!==null&&(y.lanes|=a),uu(c.return,a,t),y=c.child,y=y!==null?y.sibling:null):y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===t){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function Vr(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var C=c.type;gi(c.pendingProps.value,y.value)||(t!==null?t.push(C):t=[C])}}else if(c===w.current){if(y=c.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Ks):t=[Ks])}c=c.return}return t!==null&&Df(n,t,a,o),n.flags|=262144,t!==null}function cu(t){for(t=t.firstContext;t!==null;){if(!gi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Gr(t){Hr=t,Ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Vn(t){return r0(Hr,t)}function fu(t,n){return Hr===null&&Gr(t),r0(t,n)}function r0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ta===null){if(t===null)throw Error(s(308));Ta=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ta=Ta.next=n;return a}var gx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},vx=r.unstable_scheduleCallback,_x=r.unstable_NormalPriority,xn={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new gx,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&vx(_x,function(){t.controller.abort()})}function s0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var Xo=null;function xx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Nf=0,kr=0,Cs=null;function yx(t,n){if(Wo===null){var a=Wo=[];Nf=0,kr=Zh(),Cs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Nf++,n.then(o0,o0),n}function o0(){if(--Nf===0&&(Xo=null,Wo!==null)){Cs!==null&&(Cs.status="fulfilled");var t=Wo;Wo=null,kr=0,Cs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Sx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var l0=wt.S;wt.S=function(t,n){if(tv=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&yx(t,n),Xo!==null)for(var a=Xs;a!==null;)s0(a,Xo),a=a.next;if(a=t.types,a!==null){for(var o=Xs;o!==null;)s0(o,a),o=o.next;if(kr!==0){o=Xo,o===null&&(o=Xo=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}l0!==null&&l0(t,n)};var qr=ue(null);function Lf(){var t=qr.current;return t!==null?t:Qe.pooledCache}function hu(t,n){n===null?Ut(qr,qr.current):Ut(qr,n.pool)}function u0(){var t=Lf();return t===null?null:{parent:xn._currentValue,pool:t}}var Rs=Error(s(460)),Of=Error(s(474)),du=Error(s(542)),pu={then:function(){}};function c0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function f0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,d0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then($i,$i);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,d0(t),t}throw Wr=n,Rs}}function Xr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Wr=a,Rs):a}}var Wr=null;function h0(){if(Wr===null)throw Error(s(459));var t=Wr;return Wr=null,t}function d0(t){if(t===Rs||t===du)throw Error(s(483))}var ws=null,Yo=0;function mu(t){var n=Yo;return Yo+=1,ws===null&&(ws=[]),f0(ws,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function gu(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function p0(t){function n(Y,V){if(t){var $=Y.deletions;$===null?(Y.deletions=[V],Y.flags|=16):$.push(V)}}function a(Y,V){if(!t)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function o(Y){for(var V=new Map;Y!==null;)Y.key===null?V.set(Y.index,Y):V.set(Y.key,Y),Y=Y.sibling;return V}function c(Y,V){return Y=Ma(Y,V),Y.index=0,Y.sibling=null,Y}function f(Y,V,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<V?(Y.flags|=2,V):$):(Y.flags|=134217730,V)):(Y.flags|=1048576,V)}function y(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function C(Y,V,$,ft){return V===null||V.tag!==6?(V=Tf($,Y.mode,ft),V.return=Y,V):(V=c(V,$),V.return=Y,V)}function I(Y,V,$,ft){var kt=$.type;return kt===H?(Y=it(Y,V,$.props.children,ft,$.key),Ja(Y,$),Y):V!==null&&(V.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&Xr(kt)===V.type)?(V=c(V,$.props),Ja(V,$),V.return=Y,V):(V=ru($.type,$.key,$.props,null,Y.mode,ft),Ja(V,$),V.return=Y,V)}function j(Y,V,$,ft){return V===null||V.tag!==4||V.stateNode.containerInfo!==$.containerInfo||V.stateNode.implementation!==$.implementation?(V=bf($,Y.mode,ft),V.return=Y,V):(V=c(V,$.children||[]),V.return=Y,V)}function it(Y,V,$,ft,kt){return V===null||V.tag!==7?(V=Ir($,Y.mode,ft,kt),V.return=Y,V):(V=c(V,$),V.return=Y,V)}function dt(Y,V,$){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Tf(""+V,Y.mode,$),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case L:return $=ru(V.type,V.key,V.props,null,Y.mode,$),Ja($,V),$.return=Y,$;case D:return V=bf(V,Y.mode,$),V.return=Y,V;case yt:return V=Xr(V),dt(Y,V,$)}if(Lt(V)||ct(V))return V=Ir(V,Y.mode,$,null),V.return=Y,V;if(typeof V.then=="function")return dt(Y,mu(V),$);if(V.$$typeof===ht)return dt(Y,fu(Y,V),$);gu(Y,V)}return null}function W(Y,V,$,ft){var kt=V!==null?V.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return kt!==null?null:C(Y,V,""+$,ft);if(typeof $=="object"&&$!==null){switch($.$$typeof){case L:return $.key===kt?I(Y,V,$,ft):null;case D:return $.key===kt?j(Y,V,$,ft):null;case yt:return $=Xr($),W(Y,V,$,ft)}if(Lt($)||ct($))return kt!==null?null:it(Y,V,$,ft,null);if(typeof $.then=="function")return W(Y,V,mu($),ft);if($.$$typeof===ht)return W(Y,V,fu(Y,$),ft);gu(Y,$)}return null}function tt(Y,V,$,ft,kt){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return Y=Y.get($)||null,C(V,Y,""+ft,kt);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case L:return Y=Y.get(ft.key===null?$:ft.key)||null,I(V,Y,ft,kt);case D:return Y=Y.get(ft.key===null?$:ft.key)||null,j(V,Y,ft,kt);case yt:return ft=Xr(ft),tt(Y,V,$,ft,kt)}if(Lt(ft)||ct(ft))return Y=Y.get($)||null,it(V,Y,ft,kt,null);if(typeof ft.then=="function")return tt(Y,V,$,mu(ft),kt);if(ft.$$typeof===ht)return tt(Y,V,$,fu(V,ft),kt);gu(V,ft)}return null}function Nt(Y,V,$,ft){for(var kt=null,we=null,Jt=V,ie=V=0,Mn=null;Jt!==null&&ie<$.length;ie++){Jt.index>ie?(Mn=Jt,Jt=null):Mn=Jt.sibling;var Oe=W(Y,Jt,$[ie],ft);if(Oe===null){Jt===null&&(Jt=Mn);break}t&&Jt&&Oe.alternate===null&&n(Y,Jt),V=f(Oe,V,ie),we===null?kt=Oe:we.sibling=Oe,we=Oe,Jt=Mn}if(ie===$.length)return a(Y,Jt),xe&&Ea(Y,ie),kt;if(Jt===null){for(;ie<$.length;ie++)Jt=dt(Y,$[ie],ft),Jt!==null&&(V=f(Jt,V,ie),we===null?kt=Jt:we.sibling=Jt,we=Jt);return xe&&Ea(Y,ie),kt}for(Jt=o(Jt);ie<$.length;ie++)Mn=tt(Jt,Y,ie,$[ie],ft),Mn!==null&&(t&&(Oe=Mn.alternate,Oe!==null&&Jt.delete(Oe.key===null?ie:Oe.key)),V=f(Mn,V,ie),we===null?kt=Mn:we.sibling=Mn,we=Mn);return t&&Jt.forEach(function(vr){return n(Y,vr)}),xe&&Ea(Y,ie),kt}function Zt(Y,V,$,ft){if($==null)throw Error(s(151));for(var kt=null,we=null,Jt=V,ie=V=0,Mn=null,Oe=$.next();Jt!==null&&!Oe.done;ie++,Oe=$.next()){Jt.index>ie?(Mn=Jt,Jt=null):Mn=Jt.sibling;var vr=W(Y,Jt,Oe.value,ft);if(vr===null){Jt===null&&(Jt=Mn);break}t&&Jt&&vr.alternate===null&&n(Y,Jt),V=f(vr,V,ie),we===null?kt=vr:we.sibling=vr,we=vr,Jt=Mn}if(Oe.done)return a(Y,Jt),xe&&Ea(Y,ie),kt;if(Jt===null){for(;!Oe.done;ie++,Oe=$.next())Oe=dt(Y,Oe.value,ft),Oe!==null&&(V=f(Oe,V,ie),we===null?kt=Oe:we.sibling=Oe,we=Oe);return xe&&Ea(Y,ie),kt}for(Jt=o(Jt);!Oe.done;ie++,Oe=$.next())Oe=tt(Jt,Y,ie,Oe.value,ft),Oe!==null&&(t&&(Mn=Oe.alternate,Mn!==null&&Jt.delete(Mn.key===null?ie:Mn.key)),V=f(Oe,V,ie),we===null?kt=Oe:we.sibling=Oe,we=Oe);return t&&Jt.forEach(function(eS){return n(Y,eS)}),xe&&Ea(Y,ie),kt}function de(Y,V,$,ft){if(typeof $=="object"&&$!==null&&$.type===H&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case L:t:{for(var kt=$.key;V!==null;){if(V.key===kt){if(kt=$.type,kt===H){if(V.tag===7){a(Y,V.sibling),ft=c(V,$.props.children),Ja(ft,$),ft.return=Y,Y=ft;break t}}else if(V.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&Xr(kt)===V.type){a(Y,V.sibling),ft=c(V,$.props),Ja(ft,$),ft.return=Y,Y=ft;break t}a(Y,V);break}else n(Y,V);V=V.sibling}$.type===H?(ft=Ir($.props.children,Y.mode,ft,$.key),Ja(ft,$),ft.return=Y,Y=ft):(ft=ru($.type,$.key,$.props,null,Y.mode,ft),Ja(ft,$),ft.return=Y,Y=ft)}return y(Y);case D:t:{for(kt=$.key;V!==null;){if(V.key===kt)if(V.tag===4&&V.stateNode.containerInfo===$.containerInfo&&V.stateNode.implementation===$.implementation){a(Y,V.sibling),ft=c(V,$.children||[]),ft.return=Y,Y=ft;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}ft=bf($,Y.mode,ft),ft.return=Y,Y=ft}return y(Y);case yt:return $=Xr($),de(Y,V,$,ft)}if(Lt($))return Nt(Y,V,$,ft);if(ct($)){if(kt=ct($),typeof kt!="function")throw Error(s(150));return $=kt.call($),Zt(Y,V,$,ft)}if(typeof $.then=="function")return de(Y,V,mu($),ft);if($.$$typeof===ht)return de(Y,V,fu(Y,$),ft);gu(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,V!==null&&V.tag===6?(a(Y,V.sibling),ft=c(V,$),ft.return=Y,Y=ft):(a(Y,V),ft=Tf($,Y.mode,ft),ft.return=Y,Y=ft),y(Y)):a(Y,V)}return function(Y,V,$,ft){try{Yo=0;var kt=de(Y,V,$,ft);return ws=null,kt}catch(Jt){if(Jt===Rs||Jt===du)throw Jt;var we=ui(29,Jt,null,Y.mode);return we.lanes=ft,we.return=Y,we}finally{}}}var Yr=p0(!0),m0=p0(!1),$a=!1;function Pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function er(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Fe&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=au(t),Jm(t,null,a),n}return iu(t,o,n,a),au(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,N(t,a)}}function Bf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var If=!1;function jo(){if(If){var t=Cs;if(t!==null)throw t}}function Qo(t,n,a,o){If=!1;var c=t.updateQueue;$a=!1;var f=c.firstBaseUpdate,y=c.lastBaseUpdate,C=c.shared.pending;if(C!==null){c.shared.pending=null;var I=C,j=I.next;I.next=null,y===null?f=j:y.next=j,y=I;var it=t.alternate;it!==null&&(it=it.updateQueue,C=it.lastBaseUpdate,C!==y&&(C===null?it.firstBaseUpdate=j:C.next=j,it.lastBaseUpdate=I))}if(f!==null){var dt=c.baseState;y=0,it=j=I=null,C=f;do{var W=C.lane&-536870913,tt=W!==C.lane;if(tt?(Re&W)===W:(o&W)===W){W!==0&&W===kr&&(If=!0),it!==null&&(it=it.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Nt=t,Zt=C;W=n;var de=a;switch(Zt.tag){case 1:if(Nt=Zt.payload,typeof Nt=="function"){dt=Nt.call(de,dt,W);break t}dt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Zt.payload,W=typeof Nt=="function"?Nt.call(de,dt,W):Nt,W==null)break t;dt=U({},dt,W);break t;case 2:$a=!0}}W=C.callback,W!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=c.callbacks,tt===null?c.callbacks=[W]:tt.push(W))}else tt={lane:W,tag:C.tag,payload:C.payload,callback:C.callback,next:null},it===null?(j=it=tt,I=dt):it=it.next=tt,y|=W;if(C=C.next,C===null){if(C=c.shared.pending,C===null)break;tt=C,C=tt.next,tt.next=null,c.lastBaseUpdate=tt,c.shared.pending=null}}while(!0);it===null&&(I=dt),c.baseState=I,c.firstBaseUpdate=j,c.lastBaseUpdate=it,f===null&&(c.shared.lanes=0),lr|=y,t.lanes=y,t.memoizedState=dt}}function g0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function v0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)g0(a[t],n)}var nr=ue(null),vu=ue(0);function _0(t,n){t=Da,Ut(vu,t),Ut(nr,n),Da=t|n.baseLanes}function Ff(){Ut(vu,Da),Ut(nr,nr.current)}function Hf(){Da=vu.current,te(nr),te(vu)}var Gn=ue(null),jn=null;function ir(t){var n=t.alternate;Ut(kn,kn.current&1),Ut(Gn,t),jn===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(jn=t)}function Vf(t){Ut(kn,kn.current),Ut(Gn,t),jn===null&&(jn=t)}function x0(t){t.tag===22?(Ut(kn,kn.current),Ut(Gn,t),jn===null&&(jn=t)):ar()}function ar(){Ut(kn,kn.current),Ut(Gn,Gn.current)}function vi(t){te(Gn),jn===t&&(jn=null),te(kn)}var kn=ue(0);function Ko(t,n){Ut(Gn,Gn.current),Ut(kn,n)}function Gf(t){te(kn),te(Gn),jn===t&&(jn=null)}function _u(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||cd(a)||fd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Aa=0,he=null,Xe=null,yn=null,xu=!1,Ds=!1,Zr=!1,yu=0,Jo=0,Us=null,Mx=0;function dn(){throw Error(s(321))}function kf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!gi(t[a],n[a]))return!1;return!0}function qf(t,n,a,o,c,f){return Aa=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?ng:ig,Zr=!1,f=a(o,c),Zr=!1,Ds&&(f=S0(n,a,o,c)),y0(t),f}function y0(t){wt.H=Cu;var n=Xe!==null&&Xe.next!==null;if(Aa=0,yn=Xe=he=null,xu=!1,Jo=0,Us=null,n)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&cu(t)&&(Sn=!0))}function S0(t,n,a,o){he=t;var c=0;do{if(Ds&&(Us=null),Jo=0,Ds=!1,25<=c)throw Error(s(301));if(c+=1,yn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}wt.H=Dx,f=n(a,o)}while(Ds);return f}function Ex(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?$o(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(he.flags|=1024),n}function Xf(){var t=yu!==0;return yu=0,t}function Wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Yf(t){if(xu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}xu=!1}Aa=0,yn=Xe=he=null,Ds=!1,Jo=yu=0,Us=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?he.memoizedState=yn=t:yn=yn.next=t,yn}function gn(){if(Xe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=yn===null?he.memoizedState:yn.next;if(n!==null)yn=n,Xe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},yn===null?he.memoizedState=yn=t:yn=yn.next=t}return yn}function Su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(t){var n=Jo;return Jo+=1,Us===null&&(Us=[]),t=f0(Us,t,n),n=he,(yn===null?n.memoizedState:yn.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?ng:ig),t}function Mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $o(t);if(t.$$typeof===Q)return;if(t.$$typeof===ht)return Vn(t)}throw Error(s(438,String(t)))}function Zf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=he.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Su(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Ue;return n.index++,a}function Ca(t,n){return typeof n=="function"?n(t):n}function Eu(t){var n=gn();return jf(n,Xe,t)}function jf(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var y=c.next;c.next=f.next,f.next=y}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var C=y=null,I=null,j=n,it=!1;do{var dt=j.lane&-536870913;if(dt!==j.lane?(Re&dt)===dt:(Aa&dt)===dt){var W=j.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),dt===kr&&(it=!0);else if((Aa&W)===W){j=j.next,W===kr&&(it=!0);continue}else dt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(C=I=dt,y=f):I=I.next=dt,he.lanes|=W,lr|=W;dt=j.action,Zr&&a(f,dt),f=j.hasEagerState?j.eagerState:a(f,dt)}else W={lane:dt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(C=I=W,y=f):I=I.next=W,he.lanes|=dt,lr|=dt;j=j.next}while(j!==null&&j!==n);if(I===null?y=f:I.next=C,!gi(f,t.memoizedState)&&(Sn=!0,it&&(a=Cs,a!==null)))throw a;t.memoizedState=f,t.baseState=y,t.baseQueue=I,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Qf(t){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var y=c=c.next;do f=t(f,y.action),y=y.next;while(y!==c);gi(f,n.memoizedState)||(Sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function M0(t,n,a){var o=he,c=gn(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!gi((Xe||c).memoizedState,a);if(y&&(c.memoizedState=a,Sn=!0),c=c.queue,$f(b0.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||y||yn!==null&&(yn.memoizedState.tag&1)!==0,Ns(t?9:8,{destroy:void 0},T0.bind(null,o,c,a,n),null),t){if(o.flags|=2048,Qe===null)throw Error(s(349));f||(Aa&127)!==0||E0(o,n,a)}return a}function E0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=Su(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function T0(t,n,a,o){n.value=a,n.getSnapshot=o,A0(n)&&C0(t)}function b0(t,n,a){return a(function(){A0(n)&&C0(t)})}function A0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!gi(t,a)}catch{return!0}}function C0(t){var n=Br(t,2);n!==null&&di(n,t,2)}function Kf(t){var n=ni();if(typeof t=="function"){var a=t;if(t=a(),Zr){Un(!0);try{a()}finally{Un(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},n}function R0(t,n,a,o){return t.baseState=a,jf(t,Xe,typeof o=="function"?o:Ca)}function Tx(t,n,a,o,c){if(Au(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};wt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,w0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function w0(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=wt.T,y={};y.types=f!==null?f.types:null,wt.T=y;try{var C=a(c,o),I=wt.S;I!==null&&I(y,C),D0(t,n,C)}catch(j){Jf(t,n,j)}finally{f!==null&&y.types!==null&&(f.types=y.types),wt.T=f}}else try{f=a(c,o),D0(t,n,f)}catch(j){Jf(t,n,j)}}function D0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){U0(t,n,o)},function(o){return Jf(t,n,o)}):U0(t,n,a)}function U0(t,n,a){n.status="fulfilled",n.value=a,N0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,w0(t,a)))}function Jf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,N0(n),n=n.next;while(n!==o)}t.action=null}function N0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function L0(t,n){return n}function O0(t,n){if(xe){var a=Qe.formState;if(a!==null){t:{var o=he;if(xe){if(Je){e:{for(var c=Je,f=Li;c.nodeType!==8;){if(!f){c=null;break e}if(c=Pi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Je=Pi(c.nextSibling),o=c.data==="F!";break t}}Qa(o)}o=!1}o&&(n=a[0])}}return a=ni(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:L0,lastRenderedState:n},a.queue=o,a=$0.bind(null,he,o),o.dispatch=a,o=Kf(!1),f=ah.bind(null,he,!1,o.queue),o=ni(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=Tx.bind(null,he,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function P0(t){var n=gn();return z0(n,Xe,t)}function z0(t,n,a){if(n=jf(t,n,L0)[0],t=Eu(Ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=$o(n)}catch(y){throw y===Rs?du:y}else o=n;n=gn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Ns(9,{destroy:void 0},bx.bind(null,c,a),null)),[o,f,t]}function bx(t,n){t.action=n}function B0(t){var n=gn(),a=Xe;if(a!==null)return z0(n,a,t);gn(),n=n.memoizedState,a=gn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Ns(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=he.updateQueue,n===null&&(n=Su(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function I0(){return gn().memoizedState}function Tu(t,n,a,o){var c=ni();he.flags|=t,c.memoizedState=Ns(1|n,{destroy:void 0},a,o===void 0?null:o)}function bu(t,n,a,o){var c=gn();o=o===void 0?null:o;var f=c.memoizedState.inst;Xe!==null&&o!==null&&kf(o,Xe.memoizedState.deps)?c.memoizedState=Ns(n,f,a,o):(he.flags|=t,c.memoizedState=Ns(1|n,f,a,o))}function F0(t,n){Tu(8390656,8,t,n)}function $f(t,n){bu(2048,8,t,n)}function Ax(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=Su(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function H0(t){var n=gn().memoizedState;return Ax({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function V0(t,n){return bu(4,2,t,n)}function G0(t,n){return bu(4,4,t,n)}function k0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function q0(t,n,a){a=a!=null?a.concat([t]):null,bu(4,4,k0.bind(null,n,t),a)}function th(){}function X0(t,n){var a=gn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&kf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function W0(t,n){var a=gn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&kf(n,o[1]))return o[0];if(o=t(),Zr){Un(!0);try{t()}finally{Un(!1)}}return a.memoizedState=[o,n],o}function eh(t,n,a){return a===void 0||(Aa&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=nv(),he.lanes|=t,lr|=t,a)}function Y0(t,n,a,o){return gi(a,n)?a:nr.current!==null?(t=eh(t,a,o),gi(t,n)||(Sn=!0),t):(Aa&106)===0||(Aa&1073741824)!==0&&(Re&261930)===0?(Sn=!0,t.memoizedState=a):(t=nv(),he.lanes|=t,lr|=t,n)}function Z0(t,n,a,o,c){var f=Gt.p;Gt.p=f!==0&&8>f?f:8;var y=wt.T,C={};C.types=y!==null?y.types:null,wt.T=C,ah(t,!1,n,a);try{var I=c(),j=wt.S;if(j!==null&&j(C,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var it=Sx(I,o);tl(t,n,it,Si(t))}else tl(t,n,o,Si(t))}catch(dt){tl(t,n,{then:function(){},status:"rejected",reason:dt},Si())}finally{Gt.p=f,y!==null&&C.types!==null&&(y.types=C.types),wt.T=y}}function Cx(){}function nh(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=j0(t).queue;Z0(t,c,n,le,a===null?Cx:function(){return Q0(t),a(o)})}function j0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Q0(t){var n=j0(t);n.next===null&&(n=t.alternate.memoizedState),tl(t,n.next.queue,{},Si())}function ih(){return Vn(Ks)}function K0(){return gn().memoizedState}function J0(){return gn().memoizedState}function Rx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Si();t=tr(a);var o=er(n,t,a);o!==null&&(di(o,n,a),Zo(o,n,a)),n={cache:Uf()},t.payload=n;return}n=n.return}}function wx(t,n,a){var o=Si();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Au(t)?tg(n,a):(a=Mf(t,n,a,o),a!==null&&(di(a,t,o),eg(a,n,o)))}function $0(t,n,a){var o=Si();tl(t,n,a,o)}function tl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Au(t))tg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,C=f(y,a);if(c.hasEagerState=!0,c.eagerState=C,gi(C,y))return iu(t,n,c,0),Qe===null&&nu(),!1}catch{}finally{}if(a=Mf(t,n,c,o),a!==null)return di(a,t,o),eg(a,n,o),!0}return!1}function ah(t,n,a,o){if(o={lane:2,revertLane:Zh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Au(t)){if(n)throw Error(s(479))}else n=Mf(t,a,o,2),n!==null&&di(n,t,2)}function Au(t){var n=t.alternate;return t===he||n!==null&&n===he}function tg(t,n){Ds=xu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function eg(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,N(t,a)}}var Cu={readContext:Vn,use:Mu,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},ng={readContext:Vn,use:Mu,useCallback:function(t,n){return ni().memoizedState=[t,n===void 0?null:n],t},useContext:Vn,useEffect:F0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tu(4194308,4,k0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tu(4194308,4,t,n)},useInsertionEffect:function(t,n){Tu(4,2,t,n)},useMemo:function(t,n){var a=ni();n=n===void 0?null:n;var o=t();if(Zr){Un(!0);try{t()}finally{Un(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=ni();if(a!==void 0){var c=a(n);if(Zr){Un(!0);try{a(n)}finally{Un(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=wx.bind(null,he,t),[o.memoizedState,t]},useRef:function(t){var n=ni();return t={current:t},n.memoizedState=t},useState:function(t){t=Kf(t);var n=t.queue,a=$0.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:th,useDeferredValue:function(t,n){var a=ni();return eh(a,t,n)},useTransition:function(){var t=Kf(!1);return t=Z0.bind(null,he,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=he,c=ni();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(Re&127)!==0||E0(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,F0(b0.bind(null,o,f,t),[t]),o.flags|=2048,Ns(9,{destroy:void 0},T0.bind(null,o,f,a,n),null),a},useId:function(){var t=ni(),n=Qe.identifierPrefix;if(xe){var a=ea,o=ta;a=(o&~(1<<32-Yn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Mx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ih,useFormState:O0,useActionState:O0,useOptimistic:function(t){var n=ni();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ah.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Zf,useCacheRefresh:function(){return ni().memoizedState=Rx.bind(null,he)},useEffectEvent:function(t){var n=ni(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ig={readContext:Vn,use:Mu,useCallback:X0,useContext:Vn,useEffect:$f,useImperativeHandle:q0,useInsertionEffect:V0,useLayoutEffect:G0,useMemo:W0,useReducer:Eu,useRef:I0,useState:function(){return Eu(Ca)},useDebugValue:th,useDeferredValue:function(t,n){var a=gn();return Y0(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Eu(Ca)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:M0,useId:K0,useHostTransitionStatus:ih,useFormState:P0,useActionState:P0,useOptimistic:function(t,n){var a=gn();return R0(a,Xe,t,n)},useMemoCache:Zf,useCacheRefresh:J0,useEffectEvent:H0},Dx={readContext:Vn,use:Mu,useCallback:X0,useContext:Vn,useEffect:$f,useImperativeHandle:q0,useInsertionEffect:V0,useLayoutEffect:G0,useMemo:W0,useReducer:Qf,useRef:I0,useState:function(){return Qf(Ca)},useDebugValue:th,useDeferredValue:function(t,n){var a=gn();return Xe===null?eh(a,t,n):Y0(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Qf(Ca)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:M0,useId:K0,useHostTransitionStatus:ih,useFormState:B0,useActionState:B0,useOptimistic:function(t,n){var a=gn();return Xe!==null?R0(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Zf,useCacheRefresh:J0,useEffectEvent:H0};function rh(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:U({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var sh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Si(),c=tr(o);c.payload=n,a!=null&&(c.callback=a),n=er(t,c,o),n!==null&&(di(n,t,o),Zo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Si(),c=tr(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=er(t,c,o),n!==null&&(di(n,t,o),Zo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Si(),o=tr(a);o.tag=2,n!=null&&(o.callback=n),n=er(t,o,a),n!==null&&(di(n,t,a),Zo(n,t,a))}};function ag(t,n,a,o,c,f,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,y):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,o)||!Ho(c,f):!0}function rg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&sh.enqueueReplaceState(n,n.state,null)}function jr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=U({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function sg(t){eu(t)}function og(t){console.error(t)}function lg(t){eu(t)}function Ru(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function ug(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function oh(t,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){Ru(t,n)},a}function cg(t){return t=tr(t),t.tag=3,t}function fg(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){ug(n,a,o)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){ug(n,a,o),typeof c!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function Ux(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Vr(n,a,c,!0),a=Gn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return jn===null?ju():a.alternate===null&&pn===0&&(pn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===pu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Xh(t,o,c)),!1;case 22:return a.flags|=65536,o===pu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Xh(t,o,c)),!1}throw Error(s(435,a.tag))}return Xh(t,o,c),ju(),!1}if(xe)return n=Gn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Cf&&(t=Error(s(422),{cause:o}),ko(Di(t,a)))):(o!==Cf&&(n=Error(s(423),{cause:o}),ko(Di(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=Di(o,a),c=oh(t.stateNode,o,c),Bf(t,c),pn!==4&&(pn=2)),!1;var f=Error(s(520),{cause:o});if(f=Di(f,a),ll===null?ll=[f]:ll.push(f),pn!==4&&(pn=2),n===null)return!0;o=Di(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=oh(a.stateNode,o,t),Bf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ur===null||!ur.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=cg(c),fg(c,t,a,o),Bf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var lh=Error(s(461)),Sn=!1;function An(t,n,a,o){n.child=t===null?m0(n,null,a,o):Yr(n,t.child,a,o)}function hg(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var y={};for(var C in o)C!=="ref"&&(y[C]=o[C])}else y=o;return Gr(n),o=qf(t,n,a,y,f,c),C=Xf(),t!==null&&!Sn?(Wf(t,n,c),Ra(t,n,c)):(xe&&C&&ou(n),n.flags|=1,An(t,n,o,c),n.child)}function dg(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!Ef(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,pg(t,n,f,o,c)):(t=ru(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!gh(t,c)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(y,o)&&t.ref===n.ref)return Ra(t,n,c)}return n.flags|=1,t=Ma(f,o),t.ref=n.ref,t.return=n,n.child=t}function pg(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(Ho(f,o)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=o=f,gh(t,c))(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Ra(t,n,c)}return uh(t,n,a,o,c)}function mg(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return gg(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&hu(n,f!==null?f.cachePool:null),f!==null?_0(n,f):Ff(),x0(n);else return o=n.lanes=536870912,gg(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(hu(n,f.cachePool),_0(n,f),ar(),n.memoizedState=null):(t!==null&&hu(n,null),Ff(),ar());return An(t,n,c,a),n.child}function el(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function gg(t,n,a,o,c){var f=Lf();return f=f===null?null:{parent:xn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&hu(n,null),Ff(),x0(n),t!==null&&Vr(t,n,o,!0),n.childLanes=c,null}function wu(t,n){return n=Du({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function vg(t,n,a){return Yr(n,t.child,null,a),t=wu(n,n.pendingProps),t.flags|=2,vi(n),n.memoizedState=null,t}function Nx(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(o.mode==="hidden")return t=wu(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},el(null,t);if(Vf(n),(t=Je)?(t=kv(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=t0(t),a.return=n,n.child=a,Ln=n,Je=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return wu(n,o)}var f=t.memoizedState;if(f!==null){var y=f.dehydrated;if(Vf(n),c)if(n.flags&256)n.flags&=-257,n=vg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||Vr(t,n,a,!1),c=(a&t.childLanes)!==0,Sn||c){if(nr.current===null){if(o=Qe,o!==null&&(y=K(o,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,Br(t,y),di(o,t,y),lh;ju()}n=vg(t,n,a)}else t=f.treeContext,Je=Pi(y.nextSibling),Ln=n,xe=!0,ja=null,Li=!1,t!==null&&i0(n,t),n=wu(n,o),n.flags|=134221824;return n}return t=Ma(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ls(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function uh(t,n,a,o,c){return Gr(n),a=qf(t,n,a,o,void 0,c),o=Xf(),t!==null&&!Sn?(Wf(t,n,c),Ra(t,n,c)):(xe&&o&&ou(n),n.flags|=1,An(t,n,a,c),n.child)}function _g(t,n,a,o,c,f){return Gr(n),n.updateQueue=null,a=S0(n,o,a,c),y0(t),o=Xf(),t!==null&&!Sn?(Wf(t,n,f),Ra(t,n,f)):(xe&&o&&ou(n),n.flags|=1,An(t,n,a,f),n.child)}function xg(t,n,a,o,c){if(Gr(n),n.stateNode===null){var f=Es,y=a.contextType;typeof y=="object"&&y!==null&&(f=Vn(y)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=sh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Pf(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?Vn(y):Es,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(rh(n,a,y,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&sh.enqueueReplaceState(f,f.state,null),Qo(n,o,f,c),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var C=n.memoizedProps,I=jr(a,C);f.props=I;var j=f.context,it=a.contextType;y=Es,typeof it=="object"&&it!==null&&(y=Vn(it));var dt=a.getDerivedStateFromProps;it=typeof dt=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,it||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||j!==y)&&rg(n,f,o,y),$a=!1;var W=n.memoizedState;f.state=W,Qo(n,o,f,c),jo(),j=n.memoizedState,C||W!==j||$a?(typeof dt=="function"&&(rh(n,a,dt,o),j=n.memoizedState),(I=$a||ag(n,a,I,o,W,j,y))?(it||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=j),f.props=o,f.state=j,f.context=y,o=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,zf(t,n),y=n.memoizedProps,it=jr(a,y),f.props=it,dt=n.pendingProps,W=f.context,j=a.contextType,I=Es,typeof j=="object"&&j!==null&&(I=Vn(j)),C=a.getDerivedStateFromProps,(j=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==dt||W!==I)&&rg(n,f,o,I),$a=!1,W=n.memoizedState,f.state=W,Qo(n,o,f,c),jo();var tt=n.memoizedState;y!==dt||W!==tt||$a||t!==null&&t.dependencies!==null&&cu(t.dependencies)?(typeof C=="function"&&(rh(n,a,C,o),tt=n.memoizedState),(it=$a||ag(n,a,it,o,W,tt,I)||t!==null&&t.dependencies!==null&&cu(t.dependencies))?(j||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,tt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,tt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=I,o=it):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Ls(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Yr(n,t.child,null,c),n.child=Yr(n,null,a,c)):An(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ra(t,n,c),t}function yg(t,n,a,o){return Fr(),n.flags|=256,An(t,n,a,o),n.child}var ch={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fh(t){return{baseLanes:t,cachePool:u0()}}function hh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=yi),t}function Sg(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=t!==null&&t.memoizedState===null?!1:(kn.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(c?ir(n):ar(),(t=Je)?(t=kv(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=t0(t),a.return=n,n.child=a,Ln=n,Je=null)):t=null,t===null)throw Qa(n);return fd(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(ar(),c=n.mode,f=Du({mode:"hidden",children:f},c),o=Ir(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=fh(a),o.childLanes=hh(t,y,a),n.memoizedState=ch,el(null,o)):(ir(n),dh(n,f))}var C=t.memoizedState;if(C!==null){var I=C.dehydrated;if(I!==null)return Lx(t,n,f,y,o,I,C,a)}return c?(ar(),c=o.fallback,f=n.mode,C=t.child,I=C.sibling,o=Ma(C,{mode:"hidden",children:o.children}),o.subtreeFlags=C.subtreeFlags&1206910976,I!==null?c=Ma(I,c):(c=Ir(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,el(null,o),o=n.child,c=t.child.memoizedState,c===null?c=fh(a):(f=c.cachePool,f!==null?(C=xn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=u0(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=hh(t,y,a),n.memoizedState=ch,el(t.child,o)):(ir(n),a=t.child,t=a.sibling,a=Ma(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function dh(t,n){return n=Du({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Du(t,n){return t=ui(22,t,null,n),t.lanes=0,t}function Uu(t,n,a){return Yr(n,t.child,null,a),t=dh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Lx(t,n,a,o,c,f,y,C){if(a)return n.flags&256?(ir(n),n.flags&=-257,Uu(t,n,C)):n.memoizedState!==null?(ar(),n.child=t.child,n.flags|=128,null):(ar(),f=c.fallback,y=n.mode,c=Du({mode:"visible",children:c.children},y),f=Ir(f,y,C,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Yr(n,t.child,null,C),c=n.child,c.memoizedState=fh(C),c.childLanes=hh(t,o,C),n.memoizedState=ch,el(null,c));if(ir(n),fd(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var I=o.dgst;return o=I,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,ko({value:c,source:null,stack:null})),Uu(t,n,C)}if(Sn||Vr(t,n,C,!1),o=(C&t.childLanes)!==0,Sn||o){if(nr.current!==null)return Uu(t,n,C);if(o=Qe,o!==null&&(c=K(o,C),c!==0&&c!==y.retryLane))throw y.retryLane=c,Br(t,c),di(o,t,c),lh;return cd(f)||ju(),Uu(t,n,C)}return cd(f)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,Je=Pi(f.nextSibling),Ln=n,xe=!0,ja=null,Li=!1,t!==null&&i0(n,t),n=dh(n,c.children),n.flags|=134221824,n)}function Mg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),uu(t.return,n,a)}function Eg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&_u(a)===null&&(n=t),t=t.sibling}return n}function Nu(t,n,a,o,c,f){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=a,y.tailMode=c,y.treeForkCount=f)}function ph(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function mh(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var y=kn.current;if(n.flags&128)return Ko(n,y),null;var C=(y&2)!==0;if(C?(y=y&1|2,n.flags|=128):y&=1,Ko(n,y),c==="backwards"&&t!==null?(ph(t),An(t,n,o,a),ph(t)):An(t,n,o,a),o=xe?Go:0,!C&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Mg(t,a,n);else if(t.tag===19)Mg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Eg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ph(n)),Nu(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&_u(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nu(n,!0,a,null,f,o);break;case"together":Nu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Eg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nu(n,!1,c,a,f,o)}return n.child}function Tg(t,n,a){var o=n.pendingProps;return Ka(n,n.type,o.value),An(t,n,o.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),lr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Vr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function gh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&cu(t)))}function Ox(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ka(n,xn,t.memoizedState.cache),Fr();break;case 27:case 5:St(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ir(n),n.flags|=128,null;o=Vr(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?Sg(t,n,a):(ir(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ir(n);break;case 19:if(n.flags&128)return mh(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Vr(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return mh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ko(n,kn.current),o)break;return null;case 22:return n.lanes=0,mg(t,n,a,n.pendingProps);case 24:Ka(n,xn,t.memoizedState.cache)}return Ra(t,n,a)}function bg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Sn=!0;else{if(!gh(t,a)&&(n.flags&128)===0)return Sn=!1,Ox(t,n,a);Sn=(t.flags&131072)!==0}else Sn=!1,xe&&(n.flags&1048576)!==0&&n0(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=Xr(n.elementType),n.type=t,typeof t=="function")Ef(t)?(o=jr(t,o),n.tag=1,n=xg(null,n,t,o,a)):(n.tag=0,n=uh(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===X){n.tag=11,n=hg(null,n,t,o,a);break t}else if(c===vt){n.tag=14,n=dg(null,n,t,o,a);break t}else if(c===ht){n.tag=10,n.type=t,n=Tg(null,n,a);break t}}throw n=Yt(t)||t,Error(s(306,n,""))}}return n;case 0:return uh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=jr(o,n.pendingProps),xg(t,n,o,c,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,zf(t,n),Qo(n,o,null,a);var y=n.memoizedState;if(o=y.cache,Ka(n,xn,o),o!==f.cache&&Df(n,[xn],a,!0),jo(),o=y.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=yg(t,n,o,a);break t}else if(o!==c){c=Di(Error(s(424)),n),ko(c),n=yg(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Je=Pi(t.firstChild),Ln=n,xe=!0,ja=null,Li=!0,a=m0(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Fr(),o===c){n=Ra(t,n,a);break t}An(t,n,o,a)}n=n.child}return n;case 26:return Ls(t,n),t===null?(a=Qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=wv(n.type,n.pendingProps,z.current,n)):n.memoizedState=Qv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&xe&&(o=n.stateNode=Wv(n.type,n.pendingProps,z.current),Ln=n,Li=!0,c=Je,hr(n.type)?(hd=c,Je=Pi(o.firstChild)):Je=c),An(t,n,n.pendingProps.children,a),Ls(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((c=o=Je)&&(o=Ry(o,n.type,n.pendingProps,Li),o!==null?(n.stateNode=o,Ln=n,Je=Pi(o.firstChild),Li=!1,c=!0):c=!1),c||Qa(n)),St(n),c=n.type,f=n.pendingProps,y=t!==null?t.memoizedProps:null,o=f.children,id(c,f)?o=null:y!==null&&id(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=qf(t,n,Ex,null,null,a),Ks._currentValue=c),Ls(t,n),An(t,n,o,a),n.child;case 6:return t===null&&xe&&((t=a=Je)&&(a=wy(a,n.pendingProps,Li),a!==null?(n.stateNode=a,Ln=n,Je=null,t=!0):t=!1),t||Qa(n)),null;case 13:return Sg(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Yr(n,null,o,a):An(t,n,o,a),n.child;case 11:return hg(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Ls(t,n),An(t,n,o,a),n.child;case 8:return An(t,n,n.pendingProps.children,a),n.child;case 12:return An(t,n,n.pendingProps.children,a),n.child;case 10:return Tg(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,Gr(n),c=Vn(c),o=o(c),n.flags|=1,An(t,n,o,a),n.child;case 14:return dg(t,n,n.type,n.pendingProps,a);case 15:return pg(t,n,n.type,n.pendingProps,a);case 19:return mh(t,n,a);case 31:return Nx(t,n,a);case 22:return mg(t,n,a,n.pendingProps);case 24:return Gr(n),o=Vn(xn),t===null?(c=Lf(),c===null&&(c=Qe,f=Uf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Pf(n),Ka(n,xn,c)):((t.lanes&a)!==0&&(zf(t,n),Qo(n,null,null,a),jo()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ka(n,xn,o)):(o=f.cache,Ka(n,xn,o),o!==c.cache&&Df(n,[xn],a,!0))),An(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&ou(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Ls(t,n),An(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function wa(t){t.flags|=4}function vh(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?t1(n,o):t1(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(sv())t.flags|=8192;else throw Wr=pu,Of}else t.flags&=-16777217}function Ag(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!e1(n))if(sv())t.flags|=8192;else throw Wr=pu,Of}function Lu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ql():536870912,t.lanes|=n,Is|=n)}function nl(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Px(t,n,a){var o=n.pendingProps;switch(Af(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ba(xn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(As(n)?wa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Rf())),$e(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(wa(n),f!==null?($e(n),Ag(n,f)):($e(n),vh(n,c,null,o,a))):f?f!==t.memoizedState?(wa(n),$e(n),Ag(n,f)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&wa(n),$e(n),vh(n,c,t,o,a)),null;case 27:if(mt(n),a=z.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Ae.current,As(n)?a0(n):(t=Wv(c,o,a),n.stateNode=t,wa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}if(f=Ae.current,As(n))a0(n);else{var y=dl(z.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?y.createElement(c,{is:o.is}):y.createElement(c)}}f[At]=n,f[Ot]=o;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(Xn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&wa(n)}}return $e(n),n.subtreeFlags&=-33554433,vh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&wa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=z.current,As(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=Ln,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||bv(t.nodeValue,a)),t||Qa(n,!0)}else t=dl(t).createTextNode(o),t[At]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=As(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[At]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=Rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(vi(n),n):(vi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return $e(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=As(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[At]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),c=!1}else c=Rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(vi(n),n):(vi(n),null)}return vi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Lu(n,n.updateQueue),$e(n),null);case 4:return _t(),t===null&&Jh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return ba(n.type),$e(n),null;case 19:if(Gf(n),o=n.memoizedState,o===null)return $e(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)nl(o,!1);else{if(pn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=_u(t),f!==null){for(n.flags|=128,nl(o,!1),t=f.updateQueue,n.updateQueue=t,Lu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)$m(a,t),a=a.sibling;return Ko(n,kn.current&1|2),xe&&Ea(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&q()>Xu&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304)}else{if(!c)if(t=_u(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Lu(n,t),nl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!xe)return $e(n),null}else 2*q()-o.renderingStartTime>Xu&&a!==536870912&&(n.flags|=128,c=!0,nl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=q(),t.sibling=null,f=kn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||xe?Ko(n,f):(a=f,Ut(Gn,n),Ut(kn,a),jn===null&&(jn=n)),xe&&Ea(n,o.treeForkCount),t}return $e(n),null;case 22:case 23:return vi(n),Hf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&Lu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&te(qr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ba(xn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(s(156,n.tag))}function zx(t,n){switch(Af(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ba(xn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(vi(n),n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(vi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Gf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return ba(n.type),null;case 22:case 23:return vi(n),Hf(),t!==null&&te(qr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ba(xn),null;case 25:return null;default:return null}}function Cg(t,n){switch(Af(n),n.tag){case 3:ba(xn),_t();break;case 26:case 27:case 5:mt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&vi(n);break;case 13:vi(n);break;case 19:Gf(n);break;case 10:ba(n.type);break;case 22:case 23:vi(n),Hf(),t!==null&&te(qr);break;case 24:ba(xn)}}function il(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,y=a.inst;o=f(),y.destroy=o}a=a.next}while(a!==c)}}catch(C){Ge(n,n.return,C)}}function rr(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var y=o.inst,C=y.destroy;if(C!==void 0){y.destroy=void 0,c=n;var I=a,j=C;try{j()}catch(it){Ge(c,I,it)}}}o=o.next}while(o!==f)}}catch(it){Ge(n,n.return,it)}}function Rg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{v0(n,a)}catch(o){Ge(t,t.return,o)}}}function wg(t,n,a){a.props=jr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ge(t,n,o)}}function na(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=ya(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=zv(f)),o=c.ref;break;case 7:if(t.stateNode===null){var y=new Mi(t);p(t.child,!1,Ay,y,void 0,void 0),t.stateNode=y}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(C){Ge(t,n,C)}}function qn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Ge(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ge(t,n,c)}else a.current=null}function Ou(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Gv(t.stateNode,n[a])}function Dg(t){for(var n=t.return;n!==null&&(xh(n)&&Gv(t.stateNode,n.stateNode),!_h(n));)n=n.return}function al(t){for(var n=t.return;n!==null&&(xh(n)&&Cy(t.stateNode,n.stateNode),!_h(n));)n=n.return}function _h(t){return t.tag===5||t.tag===3||t.tag===27}function xh(t){return t&&t.tag===7&&t.stateNode!==null}function yh(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Ge(t,t.return,c)}}function Sh(t,n,a){try{var o=t.stateNode;ly(o,t.type,a,n),o[Ot]=n}catch(c){Ge(t,t.return,c)}}function Ug(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&hr(t.type)||t.tag===4}function Mh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ug(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&hr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Eh(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i)),Ou(t,o),Be=!0;else if(c!==4&&(c===27&&(Ou(t,o),o=null,hr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Eh(t,n,a,o),t=t.sibling;t!==null;)Eh(t,n,a,o),t=t.sibling}function Pu(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ou(t,o),Be=!0;else if(c!==4&&(c===27&&(Ou(t,o),o=null,hr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pu(t,n,a,o),t=t.sibling;t!==null;)Pu(t,n,a,o),t=t.sibling}function Ng(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Xn(n,o,a),n[At]=t,n[Ot]=a}catch(f){Ge(t,t.return,f)}}var zu=!1,_i=null;function Lg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(zu=!0)}var ia=null;function Og(){var t=ia;return ia=null,t}var ci=0;function Os(t,n,a,o,c){return ci=0,Pg(t.child,n,a,o,c)}function Pg(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(o!==null){var C=sd(y);o.push(C),C.view&&(f=!0)}else f||sd(y).view&&(f=!0);zu=!0,Ov(y,ci===0?n:n+"_"+ci,a),ci++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Pg(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function aa(t,n){for(;t!==null;)t.tag===5?Pv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||aa(t.child,n)),t=t.sibling}function Bu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Bu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Os(t,a,n,null,!1)||aa(t.child,!1))}t=t.sibling}}function Th(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=ya(o,a),f=Sa(o.default,a.paired?o.share:o.enter);f!=="none"?Os(t,c,f,null,!1)?(Bu(t),a.paired||n||Gs(t,o.onEnter)):aa(t.child,!1):Bu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Th(t,n),t=t.sibling;else Bu(t)}function bh(t){if(_i!==null&&_i.size!==0){var n=_i;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Sa(a.default,a.share);if(f!=="none"&&(Os(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Gs(t,a.onShare)):aa(t.child,!1)),n.delete(o),n.size===0)break}}}bh(t)}t=t.sibling}}}function Ah(t){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode),o=_i!==null?_i.get(a):void 0,c=Sa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(Os(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,_i.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):aa(t.child,!1)),_i!==null&&bh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ah(t),t=t.sibling;else _i!==null&&bh(t)}function zg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode);n=Sa(n.default,n.update),t.flags&=-5,n!=="none"&&Os(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&zg(t);t=t.sibling}}function Ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,aa(t.child,!1))}Ch(t)}t=t.sibling}}function Iu(t){if(t.tag===30)t.stateNode.paired=null,aa(t.child,!1),Ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Iu(t),t=t.sibling;else Ch(t)}function Bg(t){for(t=t.child;t!==null;)t.tag===30?aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&Bg(t),t=t.sibling}function Rh(t,n,a,o,c,f,y){for(var C=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&ci<f.length){var j=f[ci],it=sd(I);(j.view||it.view)&&(C=!0);var dt;if(dt=(t.flags&4)===0)if(it.clip)dt=!0;else{dt=j.rect;var W=it.rect;dt=dt.y!==W.y||dt.x!==W.x||dt.height!==W.height||dt.width!==W.width}dt&&(t.flags|=4),it.abs?it=!j.abs:(j=j.rect,it=it.rect,it=j.height!==it.height||j.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ov(I,ci===0?a:a+"_"+ci,c),C&&(t.flags&4)!==0||(ia===null&&(ia=[]),ia.push(I,ci===0?o:o+"_"+ci,n.memoizedProps)),ci++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:Rh(t,n.child,a,o,c,f,y)&&(C=!0));n=n.sibling}return C}function Ig(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=ya(a,o),f=Sa(a.default,a.update),y;y=t.memoizedState,t.memoizedState=null,o=t;var C=t.child;ci=0,c=Rh(o,C,c,c,f,y,!1),(t.flags&4)!==0&&c&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ig(t);t=t.sibling}}var On=!1,He=!1,ra=!1,wh=!1,Fg=typeof WeakSet=="function"?WeakSet:Set,Pn=null,sa=!1,rl=!1,Fu=!1,Dh=!1;function Bx(t,n,a){if(t=t.containerInfo,ed=Js,t=km(t),gf(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break t}var C=0,I=-1,j=-1,it=0,dt=0,W=t,tt=null;e:for(;;){for(var Nt;W!==o||f!==0&&W.nodeType!==3||(I=C+f),W!==y||c!==0&&W.nodeType!==3||(j=C+c),W.nodeType===3&&(C+=W.nodeValue.length),(Nt=W.firstChild)!==null;)tt=W,W=Nt;for(;;){if(W===t)break e;if(tt===o&&++it===f&&(I=C),tt===y&&++dt===c&&(j=C),(Nt=W.nextSibling)!==null)break;W=tt,tt=W.parentNode}W=Nt}o=I===-1||j===-1?null:{start:I,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(nd={focusedElem:t,selectionRange:o},Js=!1,a=(a&335544064)===a,Pn=n,n=a?9270:1024;Pn!==null;){if(t=Pn,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Ah(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Lg(t),Hu(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Ah(o),Hu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Lg(t),Hu(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,Pn=o):(a&&zg(t),Hu(a))}}_i=null}function Hu(t){for(;Pn!==null;){var n=Pn,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var y=jr(n.type,c);a=f.getSnapshotBeforeUpdate(y,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Ge(n,n.return,C)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)ud(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":ud(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ya(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Sa(c.default,c.update),c!=="none"&&Os(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Pn=o;break}Pn=n.return}}function Hg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),o&4&&il(5,a);break;case 1:if(oa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){Ge(a,a.return,y)}else{var c=jr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){Ge(a,a.return,y)}}o&64&&Rg(a),o&512&&na(a,a.return);break;case 3:if(oa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{v0(t,n)}catch(y){Ge(a,a.return,y)}}break;case 27:n===null&&o&4&&Ng(a);case 26:case 5:oa(t,a),n===null&&o&4&&yh(a),o&512&&na(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),o&4&&qg(t,a);break;case 13:oa(t,a),o&4&&Xg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=jx.bind(null,a),Dy(t,a))));break;case 22:if(o=a.memoizedState!==null||On,!o){var f=n!==null&&n.memoizedState!==null||He;n=On,c=He,On=o,(He=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),ki(t,a,o)):oa(t,a),On=n,He=c}break;case 30:oa(t,a),o&512&&na(a,a.return);break;case 7:o&512&&na(a,a.return);default:oa(t,a)}}function Uh(t,n){for(t=t.child;t!==null;)Vg(t,n),t=t.sibling}function Vg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,y=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(I){Ge(t,t.return,I)}Nh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Be=!0}catch(I){Ge(t,t.return,I)}break;case 18:try{var C=t.stateNode;n?Lv(C,!0):Lv(t.stateNode,!1)}catch(I){Ge(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Uh(t,n);break;default:Uh(t,n)}}function Nh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:Vg(a,o);break t;case 22:a.memoizedState===null&&Nh(a,o);break t;default:Nh(a,o)}}t=t.sibling}}function Gg(t){var n=t.alternate;n!==null&&(t.alternate=null,Gg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var on=null,fi=!1;function Vi(t,n,a){for(a=a.child;a!==null;)kg(t,n,a),a=a.sibling}function kg(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:He||qn(a,n),Vi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||qn(a,n),al(a);var o=on,c=fi;hr(a.type)&&(on=a.stateNode,fi=!1),Vi(t,n,a),Yv(a.stateNode,a.type,a.memoizedProps),on=o,fi=c;break;case 5:He||qn(a,n),al(a);case 6:if(a.tag===6&&al(a),o=on,c=fi,on=null,Vi(t,n,a),on=o,fi=c,on!==null)if(fi)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode),Be=!0}catch(f){Ge(a,n,f)}else try{on.removeChild(a.stateNode),Be=!0}catch(f){Ge(a,n,f)}break;case 18:on!==null&&(fi?(t=on,Nv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),$s(t)):Nv(on,a.stateNode));break;case 4:o=on,c=fi,on=a.stateNode.containerInfo,fi=!0,Vi(t,n,a),on=o,fi=c;break;case 0:case 11:case 14:case 15:rr(2,a,n),He||rr(4,a,n),Vi(t,n,a);break;case 1:He||(qn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&wg(a,n,o)),Vi(t,n,a);break;case 21:Vi(t,n,a);break;case 22:He=(o=He)||a.memoizedState!==null,Vi(t,n,a),He=o;break;case 30:qn(a,n),Vi(t,n,a);break;case 7:He||qn(a,n),Vi(t,n,a);break;default:Vi(t,n,a)}}function qg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{$s(t)}catch(a){Ge(n,n.return,a)}}}function Xg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{$s(t)}catch(a){Ge(n,n.return,a)}}function Ix(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Fg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Fg),n;default:throw Error(s(435,t.tag))}}function Vu(t,n){var a=Ix(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=Qx.bind(null,t,o);o.then(c,c)}})}function ii(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],y=t,C=n,I=C;t:for(;I!==null;){switch(I.tag){case 27:if(hr(I.type)){on=I.stateNode,fi=!1;break t}break;case 5:on=I.stateNode,fi=!1;break t;case 3:case 4:on=I.stateNode.containerInfo,fi=!0;break t}I=I.return}if(on===null)throw Error(s(160));kg(y,C,f),on=null,fi=!1,y=f.alternate,y!==null&&(y.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Wg(n,t,a),n=n.sibling}var Gi=null;function Wg(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var y=o[f];y.ref.impl=y.nextImpl}ii(n,t,a),ai(t),c&4&&(rr(3,t,t.return),il(3,t),rr(5,t,t.return));break;case 1:ii(n,t,a),ai(t),c&512&&(He||o===null||qn(o,o.return)),c&64&&On&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Gi,ii(n,t,a),ai(t),c&512&&(He||o===null||qn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(On)t.stateNode=wv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Ke]||o[At]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Xn(o,n,a),o[At]=t,nn(o),n=o;break t;case"link":if(f=$v("link","href",c).get(n+(a.href||""))){for(y=0;y<f.length;y++)if(o=f[y],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(y,1);break e}}o=c.createElement(n),Xn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=$v("meta","content",c).get(n+(a.content||""))){for(y=0;y<f.length;y++)if(o=f[y],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(y,1);break e}}o=c.createElement(n),Xn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[At]=t,nn(o),n=o}t.stateNode=n}else On||gd(f,t.type,t.stateNode);else t.stateNode=Jv(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||He||n.parentNode.removeChild(n)):c.count--,a===null?On||gd(f,t.type,t.stateNode):Jv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Sh(t,t.memoizedProps,o.memoizedProps);break;case 27:ii(n,t,a),ai(t),c&512&&(He||o===null||qn(o,o.return)),o!==null&&c&4&&Sh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=ra,ra=!1,ii(n,t,a),ra=f,ai(t),c&512&&(He||o===null||qn(o,o.return)),t.flags&32){n=t.stateNode;try{gs(n,""),Be=!0}catch(it){Ge(t,t.return,it)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Sh(t,n,o!==null?o.memoizedProps:n)),c&1024&&(wh=!0);break;case 6:if(ii(n,t,a),ai(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Be=!0}catch(it){Ge(t,t.return,it)}}break;case 3:if(Be=!1,nc=null,f=Gi,Gi=pl(n.containerInfo),ii(n,t,a),Gi=f,ai(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{$s(n.containerInfo)}catch(it){Ge(t,t.return,it)}wh&&(wh=!1,Yg(t)),Be=!1;break;case 4:c=ra,ra=On,o=dm(),f=Gi,Gi=pl(t.stateNode.containerInfo),ii(n,t,a),ai(t),Gi=f,Be&&rl&&(Fu=!0),Be=o,ra=c;break;case 12:ii(n,t,a),ai(t);break;case 31:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 13:ii(n,t,a),ai(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(qu=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 22:f=t.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var C=On,I=He,j=ra;On=C||f,ra=j||f,He=I||y,ii(n,t,a),He=I,ra=j,On=C,ai(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||y||On||He||(n=y||He,a=On,o=He,On=f||On,He=n,sr(t,2),On=a,He=o),!f&&ra||Uh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Vu(t,a))));break;case 19:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 30:c&512&&(He||o===null||qn(o,o.return)),c=dm(),f=rl,y=(a&335544064)===a,C=t.memoizedProps,rl=y&&Sa(C.default,C.update)!=="none",ii(n,t,a),ai(t),y&&o!==null&&Be&&(t.flags|=4),rl=f,Be=c;break;case 21:break;case 7:c&512&&(He||o===null||qn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ii(n,t,a),ai(t)}}function ai(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Ug(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(xh(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(_h(c))break;c=c.return}var y=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,I=Mh(t);Pu(t,I,C,y);break;case 5:var j=a.stateNode;a.flags&32&&(gs(j,""),a.flags&=-33);var it=Mh(t);Pu(t,it,j,y);break;case 3:case 4:var dt=a.stateNode.containerInfo,W=Mh(t);Eh(t,W,dt,y);break;default:throw Error(s(161))}}catch(tt){Ge(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Yg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Yg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Js=!0,n.reset(),Js=!1),t=t.sibling}}function Ps(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Zg(n,t),n=n.sibling;else Ig(n)}function Zg(t,n){var a=t.alternate;if(a===null)Th(t,!1);else switch(t.tag){case 3:if(Dh=sa=!1,Og(),Ps(n,t),!sa&&!Fu){if(t=ia,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];Pv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dh=!0}ia=null;break;case 5:Ps(n,t);break;case 4:o=sa,sa=!1,Ps(n,t),sa&&(Fu=!0),sa=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Th(t,!1):Ps(n,t));break;case 30:o=sa,c=Og(),sa=!1,Ps(n,t),sa&&(t.flags|=4);var f=t.memoizedProps,y=t.stateNode;n=ya(f,y),y=ya(a.memoizedProps,y);var C=Sa(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ci=0,n=Rh(t,a,n,y,C,f,!0),ci!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),ia=c):c!==null&&(c.push.apply(c,ia),ia=c),sa=(t.flags&32)!==0?!0:o;break;default:Ps(n,t)}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Hg(t,n.alternate,n),n=n.sibling}function sr(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:rr(4,a,a.return),sr(a,o);break;case 1:qn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&wg(a,a.return,c),sr(a,o);break;case 27:(o&2)!==0&&Yv(a.stateNode,a.type,a.memoizedProps);case 5:qn(a,a.return),a.tag!==5&&a.tag!==27||al(a),sr(a,o);break;case 6:al(a);break;case 26:qn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||He||c.parentNode.removeChild(c),sr(a,o);break;case 22:a.memoizedState===null&&sr(a,o);break;case 30:qn(a,a.return),sr(a,o);break;case 7:qn(a,a.return);default:sr(a,o)}t=t.sibling}}function ki(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,y=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ki(c,f,a),il(4,f);break;case 1:if(ki(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(it){Ge(o,o.return,it)}if(o=f,c=o.updateQueue,c!==null){var I=o.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)g0(j[c],I)}catch(it){Ge(o,o.return,it)}}C&&y&64&&Rg(f),na(f,f.return);break;case 27:(a&2)!==0&&Ng(f);case 5:f.tag!==5&&f.tag!==27||Dg(f),ki(c,f,a),C&&o===null&&y&4&&yh(f),na(f,f.return);break;case 6:Dg(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||On||gd(pl(I.ownerDocument),f.type,I),ki(c,f,a),C&&o===null&&y&4&&yh(f),na(f,f.return);break;case 12:ki(c,f,a);break;case 31:ki(c,f,a),C&&y&4&&qg(c,f);break;case 13:ki(c,f,a),C&&y&4&&Xg(c,f);break;case 22:f.memoizedState===null&&ki(c,f,a),na(f,f.return);break;case 30:ki(c,f,a),na(f,f.return);break;case 7:na(f,f.return);default:ki(c,f,a)}n=n.sibling}}function Lh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&qo(a))}function Oh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qo(t))}function Oi(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jg(t,n,a,o),n=n.sibling;else c&&Bg(n)}function jg(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Iu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Oi(t,n,a,o),f&2048&&il(9,n);break;case 1:Oi(t,n,a,o);break;case 3:Oi(t,n,a,o),c&&Dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&qo(f)));break;case 12:if(f&2048){Oi(t,n,a,o),f=n.stateNode;try{var y=n.memoizedProps,C=y.id,I=y.onPostCommit;typeof I=="function"&&I(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(j){Ge(n,n.return,j)}}else Oi(t,n,a,o);break;case 31:Oi(t,n,a,o);break;case 13:Oi(t,n,a,o);break;case 23:break;case 22:y=n.stateNode,C=n.alternate,n.memoizedState!==null?(c&&C!==null&&C.memoizedState===null&&Iu(C),y._visibility&2?Oi(t,n,a,o):sl(t,n)):(c&&C!==null&&C.memoizedState!==null&&Iu(n),y._visibility&2?Oi(t,n,a,o):(y._visibility|=2,zs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Lh(C,n);break;case 24:Oi(t,n,a,o),f&2048&&Oh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(aa(f.child,!0),aa(n.child,!0))),Oi(t,n,a,o);break;default:Oi(t,n,a,o)}}function zs(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,y=n,C=a,I=o,j=y.flags;switch(y.tag){case 0:case 11:case 15:zs(f,y,C,I,c),il(8,y);break;case 23:break;case 22:var it=y.stateNode;y.memoizedState!==null?it._visibility&2?zs(f,y,C,I,c):sl(f,y):(it._visibility|=2,zs(f,y,C,I,c)),c&&j&2048&&Lh(y.alternate,y);break;case 24:zs(f,y,C,I,c),c&&j&2048&&Oh(y.alternate,y);break;default:zs(f,y,C,I,c)}n=n.sibling}}function sl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:sl(a,o),c&2048&&Lh(o.alternate,o);break;case 24:sl(a,o),c&2048&&Oh(o.alternate,o);break;default:sl(a,o)}n=n.sibling}}var Qr=8192;function Kr(t,n,a){if(t.subtreeFlags&Qr)for(t=t.child;t!==null;)Qg(t,n,a),t=t.sibling}function Qg(t,n,a){switch(t.tag){case 26:Kr(t,n,a),t.flags&Qr&&(t.memoizedState!==null?qy(a,Gi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&i1(a,t)));break;case 5:Kr(t,n,a),t.flags&Qr&&(t=t.stateNode,(n&335544128)===n&&i1(a,t));break;case 3:case 4:var o=Gi;Gi=pl(t.stateNode.containerInfo),Kr(t,n,a),Gi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Qr,Qr=16777216,Kr(t,n,a),Qr=o):Kr(t,n,a));break;case 30:if((t.flags&Qr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,_i===null&&(_i=new Map),_i.set(o,c)}Kr(t,n,a);break;default:Kr(t,n,a)}}function Kg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ol(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Pn=o,$g(o,t)}Kg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Jg(t),t=t.sibling}function Jg(t){switch(t.tag){case 0:case 11:case 15:ol(t),t.flags&2048&&rr(9,t,t.return);break;case 3:ol(t);break;case 12:ol(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Gu(t)):ol(t);break;default:ol(t)}}function Gu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Pn=o,$g(o,t)}Kg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rr(8,n,n.return),Gu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Gu(n));break;default:Gu(n)}t=t.sibling}}function $g(t,n){for(;Pn!==null;){var a=Pn;switch(a.tag){case 0:case 11:case 15:rr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:qo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Pn=o;else t:for(a=t;Pn!==null;){o=Pn;var c=o.sibling,f=o.return;if(Gg(o),o===a){Pn=null;break t}if(c!==null){c.return=f,Pn=c;break t}Pn=f}}}var Fx={getCacheForType:function(t){var n=Vn(xn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Vn(xn).controller.signal}},Hx=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Qe=null,Te=null,Re=0,Ve=0,xi=null,or=!1,Bs=!1,Ph=!1,Da=0,pn=0,lr=0,Jr=0,ku=0,yi=0,Is=0,ll=null,hi=null,zh=!1,qu=0,tv=0,Xu=1/0,Wu=null,ur=null,cn=0,qi=null,$r=null,la=0,Bh=0,Ih=null,ev=null,Fs=null,Hs=null,Vs=null,ul=0,Yu=null;function Si(){return(Fe&2)!==0&&Re!==0?Re&-Re:wt.T!==null?Zh():J()}function nv(){if(yi===0)if((Re&536870912)===0||xe){var t=Lr;Lr<<=1,(Lr&3932160)===0&&(Lr=262144),yi=t}else yi=536870912;return t=Gn.current,t!==null&&(t.flags|=32),yi}function Gs(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=zv(ya(t.memoizedProps,a))),Hs===null&&(Hs=[]),Hs.push(n.bind(null,o))}}function di(t,n,a){(t===Qe&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(ks(t,0),cr(t,Re,yi,!1)),Or(t,a),((Fe&2)===0||t!==Qe)&&(t===Qe&&((Fe&2)===0&&(Jr|=a),pn===4&&cr(t,Re,yi,!1)),ua(t))}function iv(t,n,a){if((Fe&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||qa(t,n),c=o?kx(t,n):Hh(t,n,!0),f=o;do{if(c===0){Bs&&!o&&cr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Vx(a)){c=Hh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var C=t;c=ll;var I=C.current.memoizedState.isDehydrated;if(I&&(ks(C,y).flags|=256),y=Hh(C,y,!1),y!==2&&y!==6){if(Ph&&!I){C.errorRecoveryDisabledLanes|=f,Jr|=f,c=4;break t}f=hi,hi=c,f!==null&&(hi===null?hi=f:hi.push.apply(hi,f))}c=y}if(f=!1,c!==2)continue}}if(c===1){ks(t,0),cr(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(o,n,yi,!or);break t;case 2:hi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=qu+300-q(),10<c)){if(cr(o,n,yi,!or),ga(o,0,!0)!==0)break t;la=n,o.timeoutHandle=rd(av.bind(null,o,a,hi,Wu,zh,n,yi,Jr,Is,or,f,"Throttled",-0,0),c);break t}av(o,a,hi,Wu,zh,n,yi,Jr,Is,or,f,null,-0,0)}}break}while(!0);ua(t)}function av(t,n,a,o,c,f,y,C,I,j,it,dt,W,tt){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Zt=(f&335544064)===f;if(dt=null,(Zt||Nt&8192||(Nt&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},_i=null,Qg(n,f,dt),Zt&&(Nt=dt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=vl.bind(Nt),Zt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?qu-q():(f&4194048)===f?tv-q():0,Nt=Xy(dt,Nt),Nt!==null)){la=f,t.cancelPendingCommit=Nt(hv.bind(null,t,n,f,a,o,c,y,C,I,j,it,dt,null,W,tt)),cr(t,f,y,!j);return}hv(t,n,f,a,o,c,y,C,I,j,it,dt)}function Vx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!gi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(t,n,a,o){n=Uo(t,n),n&=~ku,n&=~Jr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-Yn(c),y=1<<f;o[f]=-1,c&=~y}a!==0&&Xl(t,a,n)}function Zu(){return(Fe&6)===0?(cl(0),!1):!0}function Fh(){if(Te!==null){if(Ve===0)var t=Te.return;else t=Te,Ta=Hr=null,Yf(t),ws=null,Yo=0,t=Te;for(;t!==null;)Cg(t.alternate,t),t=t.return;Te=null}}function ks(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,fy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),la=0,Fh(),Qe=t,Te=a=Ma(t.current,null),Re=n,Ve=0,xi=null,or=!1,Bs=qa(t,n),Ph=!1,Is=yi=ku=Jr=lr=pn=0,hi=ll=null,zh=!1,Da=Uo(t,n),nu(),a}function rv(t,n){he=null,wt.H=Cu,n===Rs||n===du?(n=h0(),Ve=3):n===Of?(n=h0(),Ve=4):Ve=n===lh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,xi=n,Te===null&&(pn=1,Ru(t,Di(n,t.current)))}function sv(){var t=Gn.current;return t===null?!0:(Re&4194048)===Re?jn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===jn:!1}function ov(){var t=wt.H;return wt.H=Cu,t===null?Cu:t}function lv(){var t=wt.A;return wt.A=Fx,t}function ju(){pn=4,or||(Re&4194048)!==Re&&Gn.current!==null||(Bs=!0),(lr&134217727)===0&&(Jr&134217727)===0||Qe===null||cr(Qe,Re,yi,!1)}function Hh(t,n,a){var o=Fe;Fe|=2;var c=ov(),f=lv();(Qe!==t||Re!==n)&&(Wu=null,ks(t,n)),n=!1;var y=pn;t:do try{if(Ve!==0&&Te!==null){var C=Te,I=xi;switch(Ve){case 8:Fh(),y=6;break t;case 3:case 2:case 9:case 6:Gn.current===null&&(n=!0);var j=Ve;if(Ve=0,xi=null,qs(t,C,I,j),a&&Bs){y=0;break t}break;default:j=Ve,Ve=0,xi=null,qs(t,C,I,j)}}Gx(),y=pn;break}catch(it){rv(t,it)}while(!0);return n&&t.shellSuspendCounter++,Ta=Hr=null,Fe=o,wt.H=c,wt.A=f,Te===null&&(Qe=null,Re=0,nu()),y}function Gx(){for(;Te!==null;)uv(Te)}function kx(t,n){var a=Fe;Fe|=2;var o=ov(),c=lv();Qe!==t||Re!==n?(Wu=null,Xu=q()+500,ks(t,n)):Bs=qa(t,n);t:do try{if(Ve!==0&&Te!==null){n=Te;var f=xi;e:switch(Ve){case 1:Ve=0,xi=null,qs(t,n,f,1);break;case 2:case 9:if(c0(f)){Ve=0,xi=null,cv(n);break}n=function(){Ve!==2&&Ve!==9||Qe!==t||(Ve=7),ua(t)},f.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:c0(f)?(Ve=0,xi=null,cv(n)):(Ve=0,xi=null,qs(t,n,f,7));break;case 5:var y=null;switch(Te.tag){case 26:y=Te.memoizedState;case 5:case 27:var C=Te;if(y?e1(y):C.stateNode.complete){Ve=0,xi=null;var I=C.sibling;if(I!==null)Te=I;else{var j=C.return;j!==null?(Te=j,Qu(j)):Te=null}break e}}Ve=0,xi=null,qs(t,n,f,5);break;case 6:Ve=0,xi=null,qs(t,n,f,6);break;case 8:Fh(),pn=6;break t;default:throw Error(s(462))}}qx();break}catch(it){rv(t,it)}while(!0);return Ta=Hr=null,wt.H=o,wt.A=c,Fe=a,Te!==null?0:(Qe=null,Re=0,nu(),pn)}function qx(){for(;Te!==null&&!fe();)uv(Te)}function uv(t){var n=bg(t.alternate,t,Da);t.memoizedProps=t.pendingProps,n===null?Qu(t):Te=n}function cv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=_g(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=_g(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Yf(n);var o=n;o===Ln&&(xe?(lu(o),o.tag===5&&o.stateNode!=null&&(Je=o.stateNode)):(lu(o),xe=!0));default:Cg(a,n),n=Te=$m(n,Da),n=bg(a,n,Da)}t.memoizedProps=t.pendingProps,n===null?Qu(t):Te=n}function qs(t,n,a,o){Ta=Hr=null,Yf(n),ws=null,Yo=0;var c=n.return;try{if(Ux(t,c,n,a,Re)){pn=1,Ru(t,Di(a,t.current)),Te=null;return}}catch(f){if(c!==null)throw Te=c,f;pn=1,Ru(t,Di(a,t.current)),Te=null;return}n.flags&32768?(xe||o===1?t=!0:Bs||(Re&536870912)!==0?t=!1:(or=t=!0,(o===2||o===9||o===3||o===6)&&(o=Gn.current,o!==null&&o.tag===13&&(o.flags|=16384))),fv(n,t)):Qu(n)}function Qu(t){var n=t;do{if((n.flags&32768)!==0){fv(n,or);return}t=n.return;var a=Px(n.alternate,n,Da);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);pn===0&&(pn=5)}function fv(t,n){do{var a=zx(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);pn=6,Te=null}function hv(t,n,a,o,c,f,y,C,I,j,it,dt){t.cancelPendingCommit=null;do Ku();while(cn!==0);if((Fe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Qe&&(Te=Qe=null,Re=0),$r=n,qi=t,la=a,Ih=c,ev=o,Xx(t,n,a,y,C,I,dt)}}function Xx(t,n,a,o,c,f,y){var C=n.lanes|n.childLanes;if(Bh=C,C|=Sf,Kc(t,a,C,o,c,f),Hs=null,(a&335544064)===a?(Vs=xx(t),o=10262):(Vs=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,Kx(Bt,function(){return qh(),null})):(t.callbackNode=null,t.callbackPriority=0),zu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=wt.T,wt.T=null,c=Gt.p,Gt.p=2,f=Fe,Fe|=4;try{Bx(t,n,a)}finally{Fe=f,Gt.p=c,wt.T=o}}cn=1,zu?Fs=vy(y,t.containerInfo,Vs,Vh,Gh,Yx,kh,qh,Wx):(Vh(),Gh(),kh())}function Wx(t){if(cn!==0){var n=qi.onRecoverableError;n(t,{componentStack:null})}}function Yx(){cn===3&&(cn=0,Zg($r,qi),cn=4)}function Vh(){if(cn===1){cn=0;var t=qi,n=$r,a=la,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=wt.T,wt.T=null;var c=Gt.p;Gt.p=2;var f=Fe;Fe|=4;try{rl=Fu=!1,Wg(n,t,a),a=nd;var y=km(t.containerInfo),C=a.focusedElem,I=a.selectionRange;if(y!==C&&C&&C.ownerDocument&&Gm(C.ownerDocument.documentElement,C)){if(I!==null&&gf(C)){var j=I.start,it=I.end;if(it===void 0&&(it=j),"selectionStart"in C)C.selectionStart=j,C.selectionEnd=Math.min(it,C.value.length);else{var dt=C.ownerDocument||document,W=dt&&dt.defaultView||window;if(W.getSelection){var tt=W.getSelection(),Nt=C.textContent.length,Zt=Math.min(I.start,Nt),de=I.end===void 0?Zt:Math.min(I.end,Nt);!tt.extend&&Zt>de&&(y=de,de=Zt,Zt=y);var Y=Vm(C,Zt),V=Vm(C,de);if(Y&&V&&(tt.rangeCount!==1||tt.anchorNode!==Y.node||tt.anchorOffset!==Y.offset||tt.focusNode!==V.node||tt.focusOffset!==V.offset)){var $=dt.createRange();$.setStart(Y.node,Y.offset),tt.removeAllRanges(),Zt>de?(tt.addRange($),tt.extend(V.node,V.offset)):($.setEnd(V.node,V.offset),tt.addRange($))}}}}for(dt=[],tt=C;tt=tt.parentNode;)tt.nodeType===1&&dt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<dt.length;C++){var ft=dt[C];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Js=!!ed,nd=ed=null}finally{Fe=f,Gt.p=c,wt.T=o}}t.current=n,cn=2}}function Gh(){if(cn===2){cn=0;var t=qi,n=$r,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var o=Gt.p;Gt.p=2;var c=Fe;Fe|=4;try{Hg(t,n.alternate,n)}finally{Fe=c,Gt.p=o,wt.T=a}}cn=3}}function kh(){if(cn===4||cn===3){cn=0;var t=Fs;Fs=null,qe();var n=qi,a=$r,o=la,c=ev,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?cn=5:(cn=0,$r=qi=null,dv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ur=null),st(o),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=wt.T,f=Gt.p,Gt.p=2,wt.T=null;try{for(var y=n.onRecoverableError,C=0;C<c.length;C++){var I=c[C];y(I.value,{componentStack:I.stack})}}finally{wt.T=a,Gt.p=f}}if(c=Hs,y=Vs,Vs=null,c!==null&&(Hs=null,y===null&&(y=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(y),a!==void 0&&t.finished.finally(a);(la&3)!==0&&Ku(),ua(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Yu?ul++:(ul=0,Yu=n):(ul=0,Yu=null),cl(0)}}function dv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,qo(n)))}function Ku(){return Fs!==null&&(Fs.skipTransition(),Fs=null),Vh(),Gh(),kh(),qh()}function qh(){if(cn!==5)return!1;var t=qi,n=Bh;Bh=0;var a=st(la),o=wt.T,c=Gt.p;try{Gt.p=32>a?32:a,wt.T=null,a=Ih,Ih=null;var f=qi,y=la;if(cn=0,$r=qi=null,la=0,(Fe&6)!==0)throw Error(s(331));var C=Fe;if(Fe|=4,Jg(f.current),jg(f,f.current,y,a),Fe=C,cl(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ne,f)}catch{}return!0}finally{Gt.p=c,wt.T=o,dv(t,n)}}function pv(t,n,a){n=Di(a,n),n=oh(t.stateNode,n,2),t=er(t,n,2),t!==null&&(Or(t,2),ua(t))}function Ge(t,n,a){if(t.tag===3)pv(t,t,a);else for(;n!==null;){if(n.tag===3){pv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ur===null||!ur.has(o))){t=Di(a,t),a=cg(2),o=er(n,a,2),o!==null&&(fg(a,o,n,t),Or(o,2),ua(o));break}}n=n.return}}function Xh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Hx;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Ph=!0,c.add(a),t=Zx.bind(null,t,n,a),n.then(t,t))}function Zx(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Re&a)===a&&((pn===4||pn===3&&(Re&62914560)===Re&&300>q()-qu)&&(Fe&2)===0?ks(t,0):ku|=a,Is===Re&&(Is=0)),ua(t)}function mv(t,n){n===0&&(n=ql()),t=Br(t,n),t!==null&&(Or(t,n),ua(t))}function jx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),mv(t,a)}function Qx(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),mv(t,a)}function Kx(t,n){return Xt(t,n)}var Xs=null,Ws=null,Wh=!1,Ju=!1,Yh=!1,fr=0;function ua(t){t!==Ws&&t.next===null&&(Ws===null?Xs=Ws=t:Ws=Ws.next=t),Ju=!0,Wh||(Wh=!0,$x())}function cl(t,n){if(!Yh&&Ju){Yh=!0;do for(var a=!1,o=Xs;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var y=o.suspendedLanes,C=o.pingedLanes;f=(1<<31-Yn(42|t)+1)-1,f&=c&~(y&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,xv(o,f))}else f=Re,f=ga(o,o===Qe?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||qa(o,f)||(a=!0,xv(o,f));o=o.next}while(a);Yh=!1}}function Jx(){gv()}function gv(){Ju=Wh=!1;var t=0;fr!==0&&cy()&&(t=fr);for(var n=q(),a=null,o=Xs;o!==null;){var c=o.next,f=vv(o,n);f===0?(o.next=null,a===null?Xs=c:a.next=c,c===null&&(Ws=a)):(a=o,(t!==0||(f&3)!==0)&&(Ju=!0)),o=c}cn!==0&&cn!==5||cl(t),fr!==0&&(fr=0)}function vv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var y=31-Yn(f),C=1<<y,I=c[y];I===-1?((C&a)===0||(C&o)!==0)&&(c[y]=Qc(C,n)):I<=n&&(t.expiredLanes|=C),f&=~C}if(n=Qe,a=Re,a=ga(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&ye(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&ye(o),st(a)){case 2:case 8:a=xt;break;case 32:a=Bt;break;case 268435456:a=ce;break;default:a=Bt}return o=_v.bind(null,t),a=Xt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&ye(o),t.callbackPriority=2,t.callbackNode=null,2}function _v(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ku()&&t.callbackNode!==a)return null;var o=Re;return o=ga(t,t===Qe?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(iv(t,o,n),vv(t,q()),t.callbackNode!=null&&t.callbackNode===a?_v.bind(null,t):null)}function xv(t,n){if(Ku())return null;iv(t,n,!0)}function $x(){hy(function(){(Fe&6)!==0?Xt(ut,Jx):gv()})}function Zh(){if(fr===0){var t=kr;t===0&&(t=Nr,Nr<<=1,(Nr&261888)===0&&(Nr=256)),fr=t}return fr}function yv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function ty(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=yv((c[Ot]||null).action),y=o.submitter;y&&(n=(n=y[Ot]||null)?yv(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var C=new Jl("action","action",null,o,c);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(fr!==0){var I=new FormData(c,y);nh(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(C.preventDefault(),I=new FormData(c,y),nh(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var jh=0;jh<yf.length;jh++){var Qh=yf[jh],ey=Qh.toLowerCase(),ny=Qh[0].toUpperCase()+Qh.slice(1);Hi(ey,"on"+ny)}Hi(Wm,"onAnimationEnd"),Hi(Ym,"onAnimationIteration"),Hi(Zm,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(fx,"onTransitionRun"),Hi(hx,"onTransitionStart"),Hi(dx,"onTransitionCancel"),Hi(jm,"onTransitionEnd"),bn("onMouseEnter",["mouseout","mouseover"]),bn("onMouseLeave",["mouseout","mouseover"]),bn("onPointerEnter",["pointerout","pointerover"]),bn("onPointerLeave",["pointerout","pointerover"]),_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_n("onBeforeInput",["compositionend","keypress","textInput","paste"]),_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function Sv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var y=o.length-1;0<=y;y--){var C=o[y],I=C.instance,j=C.currentTarget;if(C=C.listener,I!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=j;try{f(c)}catch(it){eu(it)}c.currentTarget=null,f=I}else for(y=0;y<o.length;y++){if(C=o[y],I=C.instance,j=C.currentTarget,C=C.listener,I!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=j;try{f(c)}catch(it){eu(it)}c.currentTarget=null,f=I}}}}function be(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var o=t+"__bubble";a.has(o)||(Mv(n,t,2,!1),a.add(o))}function Kh(t,n,a){var o=0;n&&(o|=4),Mv(a,t,o,n)}var $u="_reactListening"+Math.random().toString(36).slice(2);function Jh(t){if(!t[$u]){t[$u]=!0,Xa.forEach(function(a){a!=="selectionchange"&&(iy.has(a)||Kh(a,!1,t),Kh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[$u]||(n[$u]=!0,Kh("selectionchange",!1,n))}}function Mv(t,n,a,o){switch(f1(n)){case 2:var c=jy;break;case 8:c=Qy;break;default:c=_d}a=c.bind(null,n,a,t),c=void 0,!sf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function $h(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var C=o.stateNode.containerInfo;if(C===c)break;if(y===4)for(y=o.return;y!==null;){var I=y.tag;if((I===3||I===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;C!==null;){if(y=Kt(C),y===null)return;if(I=y.tag,I===5||I===6||I===26||I===27){o=f=y;continue t}C=C.parentNode}}o=o.return}Mm(function(){var j=f,it=af(a),dt=[];t:{var W=Qm.get(t);if(W!==void 0){var tt=Jl,Nt=t;switch(t){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":tt=V2;break;case"focusin":Nt="focus",tt=cf;break;case"focusout":Nt="blur",tt=cf;break;case"beforeblur":case"afterblur":tt=cf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=w2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=W2;break;case Wm:case Ym:case Zm:tt=N2;break;case jm:tt=Z2;break;case"scroll":case"scrollend":tt=C2;break;case"wheel":tt=Q2;break;case"copy":case"cut":case"paste":tt=O2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Cm;break;case"submit":tt=q2;break;case"toggle":case"beforetoggle":tt=J2}var Zt=(n&4)!==0,de=!Zt&&(t==="scroll"||t==="scrollend"),Y=Zt?W!==null?W+"Capture":null:W;Zt=[];for(var V=j,$;V!==null;){var ft=V;if($=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||$===null||Y===null||(ft=Lo(V,Y),ft!=null&&Zt.push(hl(V,ft,$))),de)break;V=V.return}0<Zt.length&&(W=new tt(W,Nt,null,a,it),dt.push({event:W,listeners:Zt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",tt&&a!==nf&&(Nt=a.relatedTarget||a.fromElement)&&(Kt(Nt)||Nt[ee]))break t;(W||tt)&&(Nt=it.window===it?it:(tt=it.ownerDocument)?tt.defaultView||tt.parentWindow:window,W?(tt=a.relatedTarget||a.toElement,W=j,tt=tt?Kt(tt):null,tt!==null&&(de=u(tt),Zt=tt.tag,tt!==de||Zt!==5&&Zt!==27&&Zt!==6)&&(tt=null)):(W=null,tt=j),W!==tt&&(Zt=bm,ft="onMouseLeave",Y="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Cm,ft="onPointerLeave",Y="onPointerEnter",V="pointer"),de=W==null?Nt:Ce(W),$=tt==null?Nt:Ce(tt),Nt=new Zt(ft,V+"leave",W,a,it),Nt.target=de,Nt.relatedTarget=$,ft=null,Kt(it)===j&&(Zt=new Zt(Y,V+"enter",tt,a,it),Zt.target=$,Zt.relatedTarget=de,ft=Zt),de=ft,Zt=W&&tt?B(W,tt,ay):null,W!==null&&Ev(dt,Nt,W,Zt,!1),tt!==null&&de!==null&&Ev(dt,de,tt,Zt,!0)))}t:{if(W=j?Ce(j):window,tt=W.nodeName&&W.nodeName.toLowerCase(),tt==="select"||tt==="input"&&W.type==="file")var kt=Pm;else if(Lm(W))if(zm)kt=lx;else{kt=sx;var we=rx}else tt=W.nodeName,!tt||tt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?j&&ef(j.elementType)&&(kt=Pm):kt=ox;if(kt&&(kt=kt(t,j))){Om(dt,kt,a,it);break t}we&&we(t,W,j)}switch(we=j?Ce(j):window,t){case"focusin":(Lm(we)||we.contentEditable==="true")&&(ys=we,vf=j,Vo=null);break;case"focusout":Vo=vf=ys=null;break;case"mousedown":_f=!0;break;case"contextmenu":case"mouseup":case"dragend":_f=!1,qm(dt,a,it);break;case"selectionchange":if(cx)break;case"keydown":case"keyup":qm(dt,a,it)}var Jt;if(hf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else xs?Um(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Rm&&a.locale!=="ko"&&(xs||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&xs&&(Jt=Em()):(Wa=it,of="value"in Wa?Wa.value:Wa.textContent,xs=!0)),we=tc(j,ie),0<we.length&&(ie=new Am(ie,t,null,a,it),dt.push({event:ie,listeners:we}),Jt?ie.data=Jt:(Jt=Nm(a),Jt!==null&&(ie.data=Jt)))),(Jt=tx?ex(t,a):nx(t,a))&&(ie=tc(j,"onBeforeInput"),0<ie.length&&(we=new Am("onBeforeInput","beforeinput",null,a,it),dt.push({event:we,listeners:ie}),we.data=Jt)),ty(dt,t,j,a,it)}Sv(dt,n)})}function hl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function tc(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Lo(t,a),c!=null&&o.unshift(hl(t,c,f)),c=Lo(t,n),c!=null&&o.push(hl(t,c,f))),t.tag===3)return o;t=t.return}return[]}function ay(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ev(t,n,a,o,c){for(var f=n._reactName,y=[];a!==null&&a!==o;){var C=a,I=C.alternate,j=C.stateNode;if(C=C.tag,I!==null&&I===o)break;C!==5&&C!==26&&C!==27||j===null||(I=j,c?(j=Lo(a,f),j!=null&&y.unshift(hl(a,j,I))):c||(j=Lo(a,f),j!=null&&y.push(hl(a,j,I)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var ry=/\r\n?/g,sy=/\u0000|\uFFFD/g;function Tv(t){return(typeof t=="string"?t:""+t).replace(ry,`
`).replace(sy,"")}function bv(t,n){return n=Tv(n),Tv(t)===n}function ke(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||gs(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&gs(t,""+o);else return;break;case"className":Yl(t,"class",o);break;case"tabIndex":Yl(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Yl(t,a,o);break;case"style":ym(t,o,f);return;case"data":if(n!=="object"){Yl(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Zl(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Zl(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=$i);return;case"onScroll":o!=null&&be("scroll",t);return;case"onScrollEnd":o!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":be("beforetoggle",t),be("toggle",t),Wl(t,"popover",o);break;case"xlinkActuate":_a(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":_a(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":_a(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":_a(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":_a(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":_a(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":_a(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":_a(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":_a(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Wl(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=b2.get(a)||a,Wl(t,a,o);else return}Be=!0}function td(t,n,a,o,c,f){switch(a){case"style":ym(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")gs(t,o);else if(typeof o=="number"||typeof o=="bigint")gs(t,""+o);else return;break;case"onScroll":o!=null&&be("scroll",t);return;case"onScrollEnd":o!=null&&be("scrollend",t);return;case"onClick":o!=null&&(t.onclick=$i);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!je.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break t}Be=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Wl(t,a,o)}return}Be=!0}function Xn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,f,y,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),o&&ke(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var C=f=y=c=null,I=null,j=null;for(o in a)if(a.hasOwnProperty(o)){var it=a[o];if(it!=null)switch(o){case"name":c=it;break;case"type":y=it;break;case"checked":I=it;break;case"defaultChecked":j=it;break;case"value":f=it;break;case"defaultValue":C=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:ke(t,n,o,it,a,null)}}gm(t,f,C,I,j,y,c,!1);return;case"select":be("invalid",t),o=y=f=null;for(c in a)if(a.hasOwnProperty(c)&&(C=a[c],C!=null))switch(c){case"value":f=C;break;case"defaultValue":y=C;break;case"multiple":o=C;default:ke(t,n,c,C,a,null)}n=f,a=y,t.multiple=!!o,n!=null?ms(t,!!o,n,!1):a!=null&&ms(t,!!o,a,!0);return;case"textarea":be("invalid",t),f=c=o=null;for(y in a)if(a.hasOwnProperty(y)&&(C=a[y],C!=null))switch(y){case"value":o=C;break;case"defaultValue":c=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:ke(t,n,y,C,a,null)}_m(t,o,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:ke(t,n,I,o,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(o=0;o<fl.length;o++)be(fl[o],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(o=a[j],o!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,j,o,a,null)}return;default:if(ef(n)){for(it in a)a.hasOwnProperty(it)&&(o=a[it],o!==void 0&&td(t,n,it,o,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(o=a[C],o!=null&&ke(t,n,C,o,a,null))}var oy={};function ly(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,y=null,C=null,I=null,j=null,it=null;for(tt in a){var dt=a[tt];if(a.hasOwnProperty(tt)&&dt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":I=dt;default:o.hasOwnProperty(tt)||ke(t,n,tt,null,o,dt)}}for(var W in o){var tt=o[W];if(dt=a[W],o.hasOwnProperty(W)&&(tt!=null||dt!=null))switch(W){case"type":tt!==dt&&(Be=!0),f=tt;break;case"name":tt!==dt&&(Be=!0),c=tt;break;case"checked":tt!==dt&&(Be=!0),j=tt;break;case"defaultChecked":tt!==dt&&(Be=!0),it=tt;break;case"value":tt!==dt&&(Be=!0),y=tt;break;case"defaultValue":tt!==dt&&(Be=!0),C=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==dt&&ke(t,n,W,tt,o,dt)}}$c(t,y,C,I,j,it,f,c);return;case"select":tt=y=C=W=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":tt=I;default:o.hasOwnProperty(f)||ke(t,n,f,null,o,I)}for(c in o)if(f=o[c],I=a[c],o.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":f!==I&&(Be=!0),W=f;break;case"defaultValue":f!==I&&(Be=!0),C=f;break;case"multiple":f!==I&&(Be=!0),y=f;default:f!==I&&ke(t,n,c,f,o,I)}n=C,a=y,o=tt,W!=null?ms(t,!!a,W,!1):!!o!=!!a&&(n!=null?ms(t,!!a,n,!0):ms(t,!!a,a?[]:"",!1));return;case"textarea":tt=W=null;for(C in a)if(c=a[C],a.hasOwnProperty(C)&&c!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:ke(t,n,C,null,o,c)}for(y in o)if(c=o[y],f=a[y],o.hasOwnProperty(y)&&(c!=null||f!=null))switch(y){case"value":c!==f&&(Be=!0),W=c;break;case"defaultValue":c!==f&&(Be=!0),tt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&ke(t,n,y,c,o,f)}vm(t,W,tt);return;case"option":for(var Nt in a)if(W=a[Nt],a.hasOwnProperty(Nt)&&W!=null&&!o.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:ke(t,n,Nt,null,o,W)}for(I in o)if(W=o[I],tt=a[I],o.hasOwnProperty(I)&&W!==tt&&(W!=null||tt!=null))switch(I){case"selected":W!==tt&&(Be=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:ke(t,n,I,W,o,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)W=a[Zt],a.hasOwnProperty(Zt)&&W!=null&&!o.hasOwnProperty(Zt)&&ke(t,n,Zt,null,o,W);for(j in o)if(W=o[j],tt=a[j],o.hasOwnProperty(j)&&W!==tt&&(W!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:ke(t,n,j,W,o,tt)}return;default:if(ef(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!o.hasOwnProperty(de)&&td(t,n,de,void 0,o,W);for(it in o)W=o[it],tt=a[it],!o.hasOwnProperty(it)||W===tt||W===void 0&&tt===void 0||td(t,n,it,W,o,tt);return}}for(var Y in a)W=a[Y],a.hasOwnProperty(Y)&&W!=null&&!o.hasOwnProperty(Y)&&ke(t,n,Y,null,o,W);for(dt in o)W=o[dt],tt=a[dt],!o.hasOwnProperty(dt)||W===tt||W==null&&tt==null||ke(t,n,dt,W,o,tt)}function Av(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,y=c.initiatorType,C=c.duration;if(f&&C&&Av(y)){for(y=0,C=c.responseEnd,o+=1;o<a.length;o++){var I=a[o],j=I.startTime;if(j>C)break;var it=I.transferSize,dt=I.initiatorType;it&&Av(dt)&&(I=I.responseEnd,y+=it*(I<C?1:(C-j)/(I-j)))}if(--o,n+=8*(f+y)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ed=null,nd=null;function dl(t){return t.nodeType===9?t:t.ownerDocument}function Cv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function wv(t,n,a,o){return a=dl(a).createElement(t),a[At]=o,a[Ot]=n,Xn(a,t,n),nn(a),a}function id(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ad=null;function cy(){var t=window.event;return t&&t.type==="popstate"?t===ad?!1:(ad=t,!0):(ad=null,!1)}var rd=typeof setTimeout=="function"?setTimeout:void 0,fy=typeof clearTimeout=="function"?clearTimeout:void 0,Dv=typeof Promise=="function"?Promise:void 0,Uv=typeof requestAnimationFrame=="function"?requestAnimationFrame:rd,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Dv<"u"?function(t){return Dv.resolve(null).then(t).catch(dy)}:rd;function dy(t){setTimeout(function(){throw t})}function hr(t){return t==="head"}function Nv(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),$s(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")dd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,dd(a);for(var f=a.firstChild;f;){var y=f.nextSibling,C=f.nodeName;f[Ke]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&dd(t.ownerDocument.body);a=c}while(a);$s(n)}function Lv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Ov(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Pv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function py(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function sd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return py(n,a,t)}function my(t){return t.documentElement.clientHeight}function gy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function vy(t,n,a,o,c,f,y,C,I){var j=n.nodeType===9?n:n.ownerDocument;try{var it=j.startViewTransition({update:function(){var W=j.defaultView,tt=W.navigation&&W.navigation.transition,Nt=j.fonts.status;o();var Zt=[];if(Nt==="loaded"&&(my(j),j.fonts.status==="loading"&&Zt.push(j.fonts.ready)),Nt=Zt.length,t!==null)for(var de=t.suspenseyImages,Y=0,V=0;V<de.length;V++){var $=de[V];if(!$.complete){var ft=$.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<W.innerHeight&&ft.left<W.innerWidth){if(Y+=n1($),Y>ic){Zt.length=Nt;break}$=new Promise(gy.bind($)),Zt.push($)}}}if(0<Zt.length)return W=Promise.race([Promise.all(Zt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(tt?Promise.allSettled([tt.finished,W]):W).then(f,f);if(c(),tt)return tt.finished.then(f,f);f()},types:a});j.__reactViewTransition=it;var dt=[];return it.ready.then(function(){for(var W=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<W.length;tt++){var Nt=W[tt],Zt=Nt.effect,de=Zt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){dt.push(Nt),Nt=Zt.getKeyframes();for(var Y=de=void 0,V=!0,$=0;$<Nt.length;$++){var ft=Nt[$],kt=ft.width;if(de===void 0)de=kt;else if(de!==kt){V=!1;break}if(kt=ft.height,Y===void 0)Y=kt;else if(Y!==kt){V=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}V&&de!==void 0&&Y!==void 0&&(Zt.setKeyframes(Nt),V=getComputedStyle(Zt.target,Zt.pseudoElement),V.width!==de||V.height!==Y)&&(V=Nt[0],V.width=de,V.height=Y,V=Nt[Nt.length-1],V.width=de,V.height=Y,Zt.setKeyframes(Nt))}}y()},function(W){j.__reactViewTransition===it&&(j.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&I(W)}finally{o(),c(),y()}}),it.finished.finally(function(){for(var W=0;W<dt.length;W++)dt[W].cancel();j.__reactViewTransition===it&&(j.__reactViewTransition=null),C()}),it}catch{return o(),c(),y(),null}}function ts(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ts.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ts.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},ts.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function zv(t){return{name:t,group:new ts("group",t),imagePair:new ts("image-pair",t),old:new ts("old",t),new:new ts("new",t)}}function Mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Mi.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Iv(f,t,n,a)===-1){var y=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(I){y.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),o!==null&&(c=y.removeEventListener.bind(y,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Ys(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:c}),p(this._fragmentFiber.child,!1,_y,t,C,o)}this._eventListeners=f}};function _y(t,n,a,o){return S(t).addEventListener(n,a,o),!1}Mi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Iv(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=Ys(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,xy,t,a,c),o.splice(n,1),f!==null&&f()}};function xy(t,n,a,o){return S(t).removeEventListener(n,a,o),!1}function Ys(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Bv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Iv(t,n,a,o){if(t.length===0)return-1;o=Bv(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Bv(f.optionsOrUseCapture)===o)return c}return-1}Mi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,Ys(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,Ys(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Mi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Fv,t,void 0,void 0)};function Fv(t,n){return t.tag===6?!1:(t=S(t),Uy(t,n))}Mi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,od,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Fv(n[a],t);a--);};function od(t,n){return n.push(t),!1}Mi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=S(t),t=dl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,yy,t,void 0,void 0))};function yy(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Sy,t,void 0,void 0)};function Sy(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,My,t,void 0,void 0);for(var a=n=0;a<Xi.length;a++){var o=Xi[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Xi[n++]=o}Xi.length=n}};function My(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Xi=[],ld=!1;function Ey(t,n,a){Xi.push({fragmentInstance:t,observer:n,instance:a}),ld||(ld=!0,Ny(function(){ld=!1;var o=Xi;Xi=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Mi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ty,t,void 0,void 0),t};function Ty(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Mi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Mi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,od,a,void 0,void 0);var o=S(n);if(a.length===0){if(a=o,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),C=c.compareDocumentPosition(t),I=y&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=o&&f&&y&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||I||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||by(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function by(t,n,a,o,c){var f=Kt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=B(a,f,P),n===null?n=!1:(p(n,!0,b,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=B(o,f,P),n===null?n=!1:(p(n,!0,A,f,o),f=x,R=x=null,n=f!==null)),n):!1}function Hv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,od,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),Hv(t,a);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=S(c),Hv(c,a)):S(c).scrollIntoView(t),o+=a?-1:1}};function Ay(t,n){return t=S(t),Vv(t,n),!1}function Vv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Gv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,Ys(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var y=0,C=0;C<Xi.length;C++){var I=Xi[C];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Xi[y++]=I)}Xi.length=y,f.observe(t)}),Vv(t,n))}function Cy(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,Ys(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Ey(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ud(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ud(a),Ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Ry(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Pi(t.nextSibling),t===null)break}return null}function wy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Pi(t.nextSibling),t===null))return null;return t}function kv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Pi(t.nextSibling),t===null))return null;return t}function cd(t){return t.data==="$?"||t.data==="$~"}function fd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Dy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Pi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var hd=null;function qv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Pi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Xv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Uy(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function Ny(t){Uv(function(){Uv(function(n){return t(n)})})}function Wv(t,n,a){switch(n=dl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Yv(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&ke(t,n,o,null,oy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===$i&&(t.onclick=null),Ee(t)}function dd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ee(t)}var zi=new Map,Zv=new Set;function pl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=Gt.d;Gt.d={f:Ly,r:Oy,D:Py,C:zy,L:By,m:Iy,X:Hy,S:Fy,M:Vy};function Ly(){var t=Ua.f(),n=Zu();return t||n}function Oy(t){var n=sn(t);n!==null&&n.tag===5&&n.type==="form"?Q0(n):Ua.r(t)}var Zs=typeof document>"u"?null:document;function jv(t,n,a){var o=Zs;if(o&&typeof n=="string"&&n){var c=Ri(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Zv.has(c)||(Zv.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Xn(n,"link",t),nn(n),o.head.appendChild(n)))}}function Py(t){Ua.D(t),jv("dns-prefetch",t,null)}function zy(t,n){Ua.C(t,n),jv("preconnect",t,n)}function By(t,n,a){Ua.L(t,n,a);var o=Zs;if(o&&t&&n){var c='link[rel="preload"][as="'+Ri(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ri(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ri(a.imageSizes)+'"]')):c+='[href="'+Ri(t)+'"]';var f=c;switch(n){case"style":f=js(t);break;case"script":f=Qs(t)}if(!(zi.has(f)||(t=U({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),zi.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(ml(f))||n==="script"&&o.querySelector(gl(f))))){var y=o.createElement("link");Xn(y,"link",t),n==="style"&&(y[Ze]=!0,y.onload=y.onerror=function(){Zn(y)}),nn(y),o.head.appendChild(y)}}}function Iy(t,n){Ua.m(t,n);var a=Zs;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ri(o)+'"][href="'+Ri(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Qs(t)}if(!zi.has(f)&&(t=U({rel:"modulepreload",href:t},n),zi.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}o=a.createElement("link"),Xn(o,"link",t),nn(o),a.head.appendChild(o)}}}function Fy(t,n,a){Ua.S(t,n,a);var o=Zs;if(o&&t){var c=Nn(o).hoistableStyles,f=js(t);n=n||"default";var y=c.get(f);if(!y){var C={loading:0,preload:null};if(y=o.querySelector(ml(f)))C.loading=5;else{t=U({rel:"stylesheet",href:t,"data-precedence":n},a),(a=zi.get(f))&&pd(t,a);var I=y=o.createElement("link");nn(I),Xn(I,"link",t),I._p=new Promise(function(j,it){I.onload=j,I.onerror=it}),I.addEventListener("load",function(){C.loading|=1}),I.addEventListener("error",function(){C.loading|=2}),C.loading|=4,ec(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:C},c.set(f,y)}}}function Hy(t,n){Ua.X(t,n);var a=Zs;if(a&&t){var o=Nn(a).hoistableScripts,c=Qs(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=U({src:t,async:!0},n),(n=zi.get(c))&&md(t,n),f=a.createElement("script"),nn(f),Xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Vy(t,n){Ua.M(t,n);var a=Zs;if(a&&t){var o=Nn(a).hoistableScripts,c=Qs(t),f=o.get(c);f||(f=a.querySelector(gl(c)),f||(t=U({src:t,async:!0,type:"module"},n),(n=zi.get(c))&&md(t,n),f=a.createElement("script"),nn(f),Xn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Qv(t,n,a,o){var c=(c=z.current)?pl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=js(a.href),n=Nn(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=js(a.href);var f=Nn(c).hoistableStyles,y=f.get(t);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,y),(f=c.querySelector(ml(t)))?f._p||(y.instance=f,y.state.loading=5):(f=zi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zi.set(t,f)),Gy(c,t,f,y.state))),n&&o===null)throw Error(s(528,""));return y}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Qs(a),n=Nn(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function js(t){return'href="'+Ri(t)+'"'}function ml(t){return'link[rel="stylesheet"]['+t+"]"}function Kv(t){return U({},t,{"data-precedence":t.precedence,precedence:null})}function Gy(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=Zn.bind(null,n),Xn(n,"link",a),nn(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Qs(t){return'[src="'+Ri(t)+'"]'}function gl(t){return"script[async]"+t}function Jv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ri(a.href)+'"]');if(o)return n.instance=o,nn(o),o;var c=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),nn(o),Xn(o,"style",c),ec(o,a.precedence,t),n.instance=o;case"stylesheet":c=js(a.href);var f=t.querySelector(ml(c));if(f)return n.state.loading|=4,n.instance=f,nn(f),f;o=Kv(a),(c=zi.get(c))&&pd(o,c),f=(t.ownerDocument||t).createElement("link"),nn(f);var y=f;return y._p=new Promise(function(C,I){y.onload=C,y.onerror=I}),Xn(f,"link",o),n.state.loading|=4,ec(f,a.precedence,t),n.instance=f;case"script":return f=Qs(a.src),(c=t.querySelector(gl(f)))?(n.instance=c,nn(c),c):(o=a,(c=zi.get(f))&&(o=U({},a),md(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),nn(c),Xn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,ec(o,a.precedence,t));return n.instance}function ec(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,y=0;y<o.length;y++){var C=o[y];if(C.dataset.precedence===n)f=C;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function pd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var nc=null;function $v(t,n,a){if(nc===null){var o=new Map,c=nc=new Map;c.set(a,o)}else c=nc,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ke]||f[At]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=t+y;var C=o.get(y);C?C.push(f):o.set(y,[f])}}return o}function gd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ky(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function t1(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function e1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function n1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function i1(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=n1(n),t.suspenseyImages.push(n)),t=Wy.bind(t),n.decode().then(t,t))}function qy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=js(o.href),f=n.querySelector(ml(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,nn(f);return}f=n.ownerDocument||n,o=Kv(o),(c=zi.get(c))&&pd(o,c),f=f.createElement("link"),nn(f);var y=f;y._p=new Promise(function(C,I){y.onload=C,y.onerror=I}),Xn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ic=0;function Xy(t,n){return t.stylesheets&&t.count===0&&rc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ic===0&&(ic=62500*uy());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ic?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function a1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)rc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,a1(this)}function Wy(){this.imgCount--,a1(this)}var ac=null;function rc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ac=new Map,n.forEach(Yy,t),ac=null,vl.call(t))}function Yy(t,n){if(!(n.state.loading&4)){var a=ac.get(t);if(a)var o=a.get(null);else{a=new Map,ac.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var y=c[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),o=y)}o&&a.set(null,o)}c=n.instance,y=c.getAttribute("data-precedence"),f=a.get(y)||o,f===o&&a.set(null,c),a.set(y,c),this.count++,o=vl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Ks={$$typeof:ht,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function Zy(t,n,a,o,c,f,y,C,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=No(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=No(0),this.hiddenUpdates=No(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function r1(t,n,a,o,c,f,y,C,I,j,it,dt){return t=new Zy(t,n,a,y,I,j,it,dt,C),n=1,f===!0&&(n|=24),f=ui(3,null,null,n),t.current=f,f.stateNode=t,n=Uf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Pf(f),t}function s1(t){return t?(t=Es,t):Es}function o1(t,n,a,o,c,f){c=s1(c),o.context===null?o.context=c:o.pendingContext=c,o=tr(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=er(t,o,n),a!==null&&(di(a,t,n),Zo(a,t,n))}function l1(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function vd(t,n){l1(t,n),(t=t.alternate)&&l1(t,n)}function u1(t){if(t.tag===13||t.tag===31){var n=Br(t,67108864);n!==null&&di(n,t,67108864),vd(t,67108864)}}function c1(t){if(t.tag===13||t.tag===31){var n=Si();n=rt(n);var a=Br(t,n);a!==null&&di(a,t,n),vd(t,n)}}var Js=!0;function jy(t,n,a,o){var c=wt.T;wt.T=null;var f=Gt.p;try{Gt.p=2,_d(t,n,a,o)}finally{Gt.p=f,wt.T=c}}function Qy(t,n,a,o){var c=wt.T;wt.T=null;var f=Gt.p;try{Gt.p=8,_d(t,n,a,o)}finally{Gt.p=f,wt.T=c}}function _d(t,n,a,o){if(Js){var c=xd(o);if(c===null)$h(t,n,o,sc,a),h1(t,o);else if(Jy(c,t,n,a,o))o.stopPropagation();else if(h1(t,o),n&4&&-1<Ky.indexOf(t)){for(;c!==null;){var f=sn(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=Ji(f.pendingLanes);if(y!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;y;){var I=1<<31-Yn(y);C.entanglements[1]|=I,y&=~I}ua(f),(Fe&6)===0&&(Xu=q()+500,cl(0))}}break;case 31:case 13:C=Br(f,2),C!==null&&di(C,f,2),Zu(),vd(f,2)}if(f=xd(o),f===null&&$h(t,n,o,sc,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else $h(t,n,o,null,a)}}function xd(t){return t=af(t),yd(t)}var sc=null;function yd(t){if(sc=null,t=Kt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function f1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ht()){case ut:return 2;case xt:return 8;case Bt:case Vt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var Sd=!1,dr=null,pr=null,mr=null,_l=new Map,xl=new Map,gr=[],Ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function h1(t,n){switch(t){case"focusin":case"focusout":dr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function yl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=sn(n),n!==null&&u1(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Jy(t,n,a,o,c){switch(n){case"focusin":return dr=yl(dr,t,n,a,o,c),!0;case"dragenter":return pr=yl(pr,t,n,a,o,c),!0;case"mouseover":return mr=yl(mr,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return _l.set(f,yl(_l.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,xl.set(f,yl(xl.get(f)||null,t,n,a,o,c)),!0}return!1}function d1(t){var n=Kt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){c1(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){c1(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=xd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);nf=o,a.target.dispatchEvent(o),nf=null}else return n=sn(a),n!==null&&u1(n),t.blockedOn=a,!1;n.shift()}return!0}function p1(t,n,a){oc(t)&&a.delete(n)}function $y(){Sd=!1,dr!==null&&oc(dr)&&(dr=null),pr!==null&&oc(pr)&&(pr=null),mr!==null&&oc(mr)&&(mr=null),_l.forEach(p1),xl.forEach(p1)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,Sd||(Sd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,$y)))}var uc=null;function m1(t){uc!==t&&(uc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){uc===t&&(uc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(yd(o||a)===null)continue;break}var f=sn(a);f!==null&&(t.splice(n,3),n-=3,nh(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function $s(t){function n(I){return lc(I,t)}dr!==null&&lc(dr,t),pr!==null&&lc(pr,t),mr!==null&&lc(mr,t),_l.forEach(n),xl.forEach(n);for(var a=0;a<gr.length;a++){var o=gr[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)d1(a),a.blockedOn===null&&gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],y=c[Ot]||null;if(typeof f=="function")y||m1(a);else if(y){var C=null;if(f&&f.hasAttribute("formAction")){if(c=f,y=f[Ot]||null)C=y.formAction;else if(yd(c)!==null)continue}else C=y.action;typeof C=="function"?a[o+1]=C:(a.splice(o,3),o-=3),m1(a)}}}function g1(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Md(t){this._internalRoot=t}cc.prototype.render=Md.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Si();o1(a,o,t,n,null,null)},cc.prototype.unmount=Md.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;o1(t.current,2,null,t,null,null),Zu(),n[ee]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gr.length&&n!==0&&n<gr[a].priority;a++);gr.splice(a,0,t),a===0&&d1(t)}};var v1=e.version;if(v1!=="19.3.1")throw Error(s(527,v1,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var tS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{Ne=fc.inject(tS),en=fc}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=sg,f=og,y=lg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=r1(t,1,!1,null,null,a,o,null,c,f,y,g1),t[ee]=n.current,Jh(t),new Md(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=sg,y=og,C=lg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=r1(t,1,!0,n,a??null,o,c,I,f,y,C,g1),n.context=s1(null),a=n.current,o=Si(),o=rt(o),c=tr(o),c.callback=null,er(a,c,o),a=o,n.current.lanes=a,Or(n,a),ua(n),t[ee]=n.current,Jh(t),new cc(n)},Ml.version="19.3.1",Ml}var C1;function hS(){if(C1)return bd.exports;C1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),bd.exports=fS(),bd.exports}var dS=hS();const Qn=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],R1={mingfei:0,zihang:4,zero:7,erii:2};class pS{constructor(){lt(this,"ctx",null);lt(this,"masterGain",null);lt(this,"dryBus",null);lt(this,"wetBus",null);lt(this,"padGain",null);lt(this,"chimeTimer",null);lt(this,"enabled",!1);lt(this,"rainBus",null);lt(this,"steamBus",null);lt(this,"arcticWindBus",null);lt(this,"arcticFrostBus",null);lt(this,"eriiWindBus",null);lt(this,"eriiWindFilter",null);lt(this,"eriiSubBus",null);lt(this,"eriiChimeClock",0);lt(this,"impact",null);lt(this,"lastHeat",0);lt(this,"padFilter");lt(this,"padDirty",!1);lt(this,"hush",!1);lt(this,"scene","");lt(this,"previous",0);lt(this,"thunderAt",1/0);lt(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;const e=Array.from(this.ringing.entries());this.ringing.clear();for(const[i,{gain:s,startAt:l}]of e){const u=s.context.currentTime,d=s.gain;if(l>u+.002){d.cancelScheduledValues(u),d.setValueAtTime(1e-5,u);try{i.stop(u)}catch{}try{i.disconnect(),s.disconnect()}catch{}continue}if(typeof d.cancelAndHoldAtTime=="function")d.cancelAndHoldAtTime(u);else{const h=d.value;d.cancelScheduledValues(u),d.setValueAtTime(h,u)}d.linearRampToValueAtTime(0,u+.06);try{i.stop(u+.07)}catch{}}}note(e){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const s=i.currentTime,l=(u,d,h,m)=>{const v=i.createGain();v.gain.setValueAtTime(1e-5,s),v.gain.exponentialRampToValueAtTime(d,s+(m?.26:.035)),v.gain.exponentialRampToValueAtTime(1e-5,s+h),(m?u.connect(m):u).connect(v).connect(this.masterGain),this.ringing.set(u,{gain:v,startAt:s}),u.onended=()=>{this.ringing.delete(u),u.disconnect(),v.disconnect(),m==null||m.disconnect()},u.start(s),u.stop(s+h)};if(e==="bell")for(const[u,d,h]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const m=i.createOscillator();m.frequency.value=u,l(m,d,h)}else{const u=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let v=0;v<h.length;v++)h[v]=Math.random()*2-1;u.buffer=d;const m=i.createBiquadFilter();m.frequency.setValueAtTime(198,s),m.frequency.exponentialRampToValueAtTime(72,s+2),l(u,.85,3,m)}}ambience(e,i,s,l){var h,m,v,g;const u=this.scene!==e||i<this.previous;(u||!this.enabled||document.hidden)&&this.silenceEvents();const d=this.enabled&&(e==="mingfei"&&s||e==="erii"&&s);if((u||d!==this.hush||e!=="erii"&&this.padDirty)&&this.ctx){this.hush=d,(u||e!=="erii")&&(this.padDirty=!1);const p=this.ctx.currentTime;(h=this.padGain)==null||h.gain.cancelScheduledValues(p),(m=this.padFilter)==null||m.frequency.cancelScheduledValues(p),(v=this.padGain)==null||v.gain.setTargetAtTime(d?.036:.085,p,.14),(g=this.padFilter)==null||g.frequency.setTargetAtTime(d?240:580,p,.14)}!u&&this.enabled&&!document.hidden&&(e==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),e==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=e,this.previous=i}storm(e,i,s){var d,h,m;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const v=l.createBuffer(1,l.sampleRate*4,l.sampleRate),g=v.getChannelData(0);for(let _=0;_<g.length;_++)g[_]=2*Math.random()-1;const p=l.createBufferSource();p.buffer=v,p.loop=!0;for(const _ of[!0,!1]){const M=l.createBiquadFilter();M.type=_?"bandpass":"lowpass",M.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,p.connect(M).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}p.start()}const u=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,u,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*s:0,u,.06),e&&s>.35&&this.lastHeat<=.35){const v=l.createOscillator(),g=l.createGain();v.frequency.setValueAtTime(126,u),v.frequency.exponentialRampToValueAtTime(42,u+.46),g.gain.setValueAtTime(.001,u),g.gain.exponentialRampToValueAtTime(.48,u+.04),g.gain.exponentialRampToValueAtTime(.001,u+.7),v.connect(g).connect(this.masterGain),v.start(),v.stop(u+.72),this.impact=v,v.onended=()=>{this.impact===v&&(this.impact=null)}}if(!e)try{(m=this.impact)==null||m.stop()}catch{}this.lastHeat=e?s:0}arctic(e,i,s,l){var m,v;const u=this.ctx;if(!u||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.arcticWindBus){const g=u.createBuffer(1,u.sampleRate*4,u.sampleRate),p=g.getChannelData(0);for(let x=0;x<p.length;x++)p[x]=2*Math.random()-1;const _=u.createBufferSource();_.buffer=g,_.loop=!0;const M=u.createBiquadFilter();M.type="bandpass",M.frequency.value=390,M.Q.value=1.6;const E=u.createGain();E.gain.value=0,_.connect(M).connect(E).connect(this.masterGain),this.arcticWindBus=E;const T=u.createBiquadFilter();T.type="bandpass",T.frequency.value=2550,T.Q.value=2.8;const S=u.createGain();S.gain.value=0,_.connect(T).connect(S).connect(this.masterGain),this.arcticFrostBus=S,_.start()}const d=u.currentTime,h=Math.min(1.6,i*(1+l*.7));(m=this.arcticWindBus)==null||m.gain.setTargetAtTime(e?.095*h:0,d,.12),(v=this.arcticFrostBus)==null||v.gain.setTargetAtTime(e?.022*h+.045*s:0,d,.1)}eriiAmbience(e,i,s,l=!1){var g,p,_;const u=this.ctx;if(!u||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.eriiWindBus){const M=u.createBuffer(1,u.sampleRate*4,u.sampleRate),E=M.getChannelData(0);let T=0;for(let P=0;P<E.length;P++)T=T*.88+(Math.random()*2-1)*.12,E[P]=T*2.6;const S=u.createBufferSource();S.buffer=M,S.loop=!0;const x=u.createBiquadFilter();x.type="bandpass",x.frequency.value=540,x.Q.value=1.15;const R=u.createGain();R.gain.value=0,S.connect(x).connect(R).connect(this.masterGain),this.eriiWindFilter=x,this.eriiWindBus=R;const b=u.createOscillator();b.type="sine",b.frequency.value=55;const A=u.createGain();A.gain.value=0,b.connect(A).connect(this.masterGain),b.start(),this.eriiSubBus=A,S.start()}const d=u.currentTime,h=i===0?520:i===1?840:210,m=!e||l?0:i===0?.048:i===1?.105:.032,v=!e||l?0:i===1?.068:i===2?.045:0;if((g=this.eriiWindFilter)==null||g.frequency.setTargetAtTime(h,d,.25),(p=this.eriiWindBus)==null||p.gain.setTargetAtTime(m,d,.09),(_=this.eriiSubBus)==null||_.gain.setTargetAtTime(v,d,.14),e&&i===0&&!l){if(this.eriiChimeClock+=s,this.eriiChimeClock>5.4){this.eriiChimeClock=0;const M=[1174.66,1318.51,1479.98,1760,1975.53],E=M[Math.floor(Math.random()*M.length)];this.scheduleTone(E,.028,0,1.55,"sine"),this.scheduleTone(E*2.003,.011,.015,.9,"sine")}}else this.eriiChimeClock=2}playEriiTap(e){if(!(!this.enabled||!this.ensureContext()||!this.dryBus))if(e==="duck")this.scheduleTone(1479.98,.055,0,.42,"sine"),this.scheduleTone(1760,.048,.075,.55,"sine");else if(e==="tower")[587.33,739.99,880,1174.66].forEach((s,l)=>{this.scheduleTone(s,.044-l*.005,l*.07,1.45,"triangle")});else if(e==="slash")this.scheduleTone(2637.02,.058,0,.22,"sawtooth",587.33),this.scheduleTone(1174.66,.042,.02,.85,"triangle",880),this.scheduleTone(146.83,.095,0,.52,"sine",65.41);else{const s=[1174.66,1318.51,1479.98,1760,1975.53],l=s[Math.floor(Math.random()*s.length)];this.scheduleTone(l,.042,0,1.15,"sine")}}playEriiShatter(e=!1){var l,u,d;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(u=this.padGain)==null||u.gain.setTargetAtTime(.012,s,.04),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,s+.48,.32),e){this.scheduleTone(587.33,.08,.05,1.3,"sine"),this.scheduleTone(293.66,.07,.12,1.5,"triangle");return}[3520,2959.96,2349.32,1975.53].forEach((h,m)=>{this.scheduleTone(h,.048,.05+m*.032,.45,"triangle",h*.82)}),this.scheduleTone(130.81,.22,.32,1.45,"sine",41.2),this.scheduleTone(146.83,.12,.38,2.6,"triangle"),this.scheduleTone(220,.09,.42,2.3,"sine"),this.scheduleTone(440,.048,.46,1.9,"sine"),[2637.02,2349.32,1760,1479.98,1174.66].forEach((h,m)=>{this.scheduleTone(h,.028,.52+m*.11,.72,"sine")})}playEriiRedWell(e=!1){var u,d,h,m;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!0,(u=this.padGain)==null||u.gain.cancelScheduledValues(s),(d=this.padFilter)==null||d.frequency.cancelScheduledValues(s),(h=this.padGain)==null||h.gain.setTargetAtTime(.028,s,.08),(m=this.padFilter)==null||m.frequency.setTargetAtTime(220,s,.12),this.scheduleTone(98,.16,.05,1.65,"sine",49),e){this.scheduleTone(587.33,.055,.35,2,"sine");return}[[1174.66,1.15,2.1],[1108.73,1.95,1.9],[880,2.75,2.2],[739.99,3.65,2.3],[587.33,4.55,2.8]].forEach(([v,g,p])=>{this.scheduleTone(v,.046,g,p,"sine"),this.scheduleTone(v*.5,.022,g+.02,p*.9,"triangle")})}playEriiDreamWake(e=!1){var l,u,d,h;if(!this.enabled)return;const i=this.ensureContext();if(!i||!this.dryBus)return;this.silenceEvents();const s=i.currentTime;if(this.padDirty=!1,(l=this.padGain)==null||l.gain.cancelScheduledValues(s),(u=this.padFilter)==null||u.frequency.cancelScheduledValues(s),(d=this.padGain)==null||d.gain.setTargetAtTime(.085,s+.2,.45),(h=this.padFilter)==null||h.frequency.setTargetAtTime(580,s+.2,.45),e){this.scheduleTone(880,.055,.06,1.4,"sine");return}[587.33,739.99,880,1174.66,1479.98,1760].forEach((m,v)=>{this.scheduleTone(m,.048-v*.004,.12+v*.14,1.85,"sine")})}scheduleTone(e,i,s,l,u="sine",d){const h=this.ctx;if(!h||!this.dryBus||!this.enabled)return;const m=h.currentTime,v=m+s,g=h.createOscillator(),p=h.createGain();g.type=u,g.frequency.setValueAtTime(e,v),d!==void 0&&g.frequency.exponentialRampToValueAtTime(d,v+l*.85),p.gain.setValueAtTime(1e-5,m),s>.001&&p.gain.setValueAtTime(1e-5,v),p.gain.linearRampToValueAtTime(i,v+.028),p.gain.exponentialRampToValueAtTime(1e-5,v+l),g.connect(p).connect(this.dryBus),this.ringing.set(g,{gain:p,startAt:v}),g.onended=()=>{this.ringing.delete(g),g.disconnect(),p.disconnect()},g.start(v),g.stop(v+l+.04)}playZeroTap(e){!this.enabled||!this.ensureContext()||!this.dryBus||(e==="frost"?(this.scheduleTone(1174.66,.055,0,1.35,"sine"),this.scheduleTone(2349.32,.024,.02,.9,"triangle")):e==="moon"?(this.scheduleTone(587.33,.07,0,2.2,"sine"),this.scheduleTone(880,.045,.08,1.9,"triangle"),this.scheduleTone(1479.98,.026,.16,1.5,"sine")):e==="serpent"?(this.scheduleTone(73.42,.16,0,1.75,"sawtooth",43.65),this.scheduleTone(110,.08,.04,1.4,"triangle",65.41)):(this.scheduleTone(3135.96,.045,0,.18,"triangle",1567.98),this.scheduleTone(1760,.036,.04,1.1,"sine")))}playMirrorPupil(e=!1){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;if(e){this.scheduleTone(587.33,.075,.02,1.05,"sine");return}this.scheduleTone(587.33,.11,.04,2.6,"sine"),this.scheduleTone(1762,.035,.06,2.1,"sine"),[739.99,880,1108.73,1174.66,1479.98,1760].forEach((u,d)=>{this.scheduleTone(u,.055-d*.004,.68+d*.15,1.4,"triangle")}),this.scheduleTone(73.42,.15,1.88,2,"sine",65.41),this.scheduleTone(146.83,.11,1.92,1.85,"triangle"),this.scheduleTone(220,.085,1.95,1.75,"sine"),this.scheduleTone(2349.32,.032,2.05,1.35,"sine"),[2959.96,2349.32,3520,2637.02,1975.53,3135.96].forEach((u,d)=>{this.scheduleTone(u,.034,3.18+d*.11,.85,"sine")})}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,s){const l=Math.floor(e.sampleRate*i),u=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=u.getChannelData(d);for(let m=0;m<l;m++){const v=m/l;h[m]=(Math.random()*2-1)*Math.pow(1-v,s)}}return u}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",this.padFilter=e,e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,s)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=s===1?"triangle":"sine",l.frequency.value=i;const u=this.ctx.createGain();u.gain.value=s===0?.34:.22,l.connect(u),u.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,s=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+s,u=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),m=this.ctx.createBiquadFilter();u.type="triangle",u.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),m.type="lowpass",m.frequency.setValueAtTime(Math.min(3400,e*5.2),l),m.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const v=this.ctx.createGain();v.gain.value=.28,u.connect(m),d.connect(v),v.connect(m),m.connect(h),h.connect(this.dryBus),u.start(l),d.start(l),u.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush)return;const s=Qn[Math.floor(Math.random()*Qn.length)];this.pluckHarp(s*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((s,l)=>{const u=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();u.type=l===0?"sine":"triangle",u.frequency.setValueAtTime(s.freq,i),h.type="lowpass",h.frequency.setValueAtTime(s.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,s.freq*1.1),i+s.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(s.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+s.dur),u.connect(h),h.connect(d),d.connect(this.dryBus),u.start(i),u.stop(i+s.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=R1[e]??0;[Qn[s%Qn.length],Qn[(s+2)%Qn.length],Qn[(s+4)%Qn.length]*2].forEach((u,d)=>this.pluckHarp(u,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=R1[e]??0;[Qn[s%Qn.length],Qn[(s+3)%Qn.length],Qn[(s+4)%Qn.length]*2,Qn[(s+6)%Qn.length]*2].forEach((u,d)=>this.pluckHarp(u,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const ln=new pS,mS="/cassell-chronicle/",Ii=r=>`${mS}assets/cinema/${r}`,es={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},wd={id:"academy",mood:"academy",imageUrl:Ii("empty91.webp"),depthUrl:Ii("academy-worldtree-depth.webp"),focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Dd={id:"courtyard",mood:"academy",imageUrl:Ii("norma-fx.webp"),depthUrl:Ii("norma-courtyard-depth.webp"),focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},Ud=["mingfei","zihang","zero","erii"],_r={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:Ii("dawn-fx.webp"),depthUrl:Ii("mingfei-dawn-depth.webp"),focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:Ii("zihang-thunder-v83.webp"),depthUrl:Ii("zihang-rain-depth.webp"),focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}},zero:{id:"zero",order:"03",nameZh:"零",nameEn:"ZERO · RENATA",bloodlineLabel:"S 级血统",yanlingName:"镜瞳",yanlingCode:"NO.???",chapterLabel:"ACT III · 黑天鹅港",sceneTitle:"极夜残垣 · 破冰船与盘踞港湾的古龙",quote:"冰封港湾的尽头只剩废墟与雪，可在她澄澈的镜瞳里，万物法则皆可被无声解析。",loreNote:"从西伯利亚极夜深处走出的冰瓷少女，沉默立于黑天鹅港遗迹与盘踞天穹的黑蛇阴影之前，冷冽而悲悯。",awakenLabel:"觉醒言灵 · 镜瞳",scene:{id:"zero",mood:"arctic_mirror",imageUrl:Ii("zero-harbor-v31.webp"),depthUrl:Ii("zero-harbor-depth.webp"),focusUv:[.68,.54],accentHex:"#B6E0F5",secondaryHex:"#E5CFA2",parallaxStrength:.024,scrimRgb:"8, 12, 22",waterLine:0}},erii:{id:"erii",order:"04",nameZh:"上杉绘梨衣",nameEn:"UESUGI ERII",bloodlineLabel:"白王血裔",yanlingName:"审判",yanlingCode:"NO.111",chapterLabel:"ACT IV · 黑月之潮",sceneTitle:"东京夕照 · 铁塔晚霞与言灵审判",quote:"04.24，和 Sakura 去东京天空树，世界上最暖和的地方在天空树的顶上。",loreNote:"被锁在高塔深处的纯白小怪兽，把短短几天的东京黄昏记成了一整个温柔的世界。",awakenLabel:"觉醒言灵 · 审判",cardSide:"right",scene:{id:"erii",mood:"tokyo_sakura",imageUrl:Ii("erii-dusk-4k.webp"),depthUrl:Ii("erii-dusk-depth.webp"),focusUv:[.3,.56],accentHex:"#FF9E9D",secondaryHex:"#FFB86C",parallaxStrength:.024,scrimRgb:"28, 12, 18",waterLine:0}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $p="175",gS=0,w1=1,vS=2,B_=1,_S=2,Ba=3,Dr=0,pi=1,fa=2,Rr=0,yo=1,D1=2,U1=3,N1=4,xS=5,cs=100,yS=101,SS=102,MS=103,ES=104,TS=200,bS=201,AS=202,CS=203,hp=204,dp=205,RS=206,wS=207,DS=208,US=209,NS=210,LS=211,OS=212,PS=213,zS=214,pp=0,mp=1,gp=2,Mo=3,vp=4,_p=5,xp=6,yp=7,I_=0,BS=1,IS=2,wr=0,FS=1,HS=2,VS=3,GS=4,kS=5,qS=6,XS=7,F_=300,Eo=301,To=302,Sp=303,Mp=304,Yc=306,Ep=1e3,li=1001,Tp=1002,Ai=1003,WS=1004,hc=1005,fn=1006,Nd=1007,Cr=1008,Ga=1009,H_=1010,V_=1011,Ul=1012,tm=1013,hs=1014,Fa=1015,Il=1016,em=1017,nm=1018,Nl=1020,G_=35902,k_=1021,q_=1022,Qi=1023,X_=1024,W_=1025,Ll=1026,Ol=1027,Y_=1028,im=1029,Z_=1030,am=1031,rm=1033,zc=33776,Bc=33777,Ic=33778,Fc=33779,bp=35840,Ap=35841,Cp=35842,Rp=35843,wp=36196,Dp=37492,Up=37496,Np=37808,Lp=37809,Op=37810,Pp=37811,zp=37812,Bp=37813,Ip=37814,Fp=37815,Hp=37816,Vp=37817,Gp=37818,kp=37819,qp=37820,Xp=37821,Hc=36492,Wp=36494,Yp=36495,j_=36283,Zp=36284,jp=36285,Qp=36286,YS=3200,ZS=3201,jS=0,QS=1,Ia="",Bn="srgb",bo="srgb-linear",kc="linear",We="srgb",to=7680,L1=519,KS=512,JS=513,$S=514,Q_=515,tM=516,eM=517,nM=518,iM=519,O1=35044,P1="300 es",Ha=2e3,qc=2001;class Co{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let z1=1234567;const wl=Math.PI/180,Pl=180/Math.PI;function Ro(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Kn[r&255]+Kn[r>>8&255]+Kn[r>>16&255]+Kn[r>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[i&63|128]+Kn[i>>8&255]+"-"+Kn[i>>16&255]+Kn[i>>24&255]+Kn[s&255]+Kn[s>>8&255]+Kn[s>>16&255]+Kn[s>>24&255]).toLowerCase()}function Se(r,e,i){return Math.max(e,Math.min(i,r))}function sm(r,e){return(r%e+e)%e}function aM(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function rM(r,e,i){return r!==e?(i-r)/(e-r):0}function Dl(r,e,i){return(1-i)*r+i*e}function sM(r,e,i,s){return Dl(r,e,1-Math.exp(-i*s))}function oM(r,e=1){return e-Math.abs(sm(r,e*2)-e)}function lM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function uM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function cM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function fM(r,e){return r+Math.random()*(e-r)}function hM(r){return r*(.5-Math.random())}function dM(r){r!==void 0&&(z1=r);let e=z1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pM(r){return r*wl}function mM(r){return r*Pl}function gM(r){return(r&r-1)===0&&r!==0}function vM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function _M(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function xM(r,e,i,s,l){const u=Math.cos,d=Math.sin,h=u(i/2),m=d(i/2),v=u((e+s)/2),g=d((e+s)/2),p=u((e-s)/2),_=d((e-s)/2),M=u((s-e)/2),E=d((s-e)/2);switch(l){case"XYX":r.set(h*g,m*p,m*_,h*v);break;case"YZY":r.set(m*_,h*g,m*p,h*v);break;case"ZXZ":r.set(m*p,m*_,h*g,h*v);break;case"XZX":r.set(h*g,m*E,m*M,h*v);break;case"YXY":r.set(m*M,h*g,m*E,h*v);break;case"ZYZ":r.set(m*E,m*M,h*g,h*v);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function go(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ri(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:wl,RAD2DEG:Pl,generateUUID:Ro,clamp:Se,euclideanModulo:sm,mapLinear:aM,inverseLerp:rM,lerp:Dl,damp:sM,pingpong:oM,smoothstep:lM,smootherstep:uM,randInt:cM,randFloat:fM,randFloatSpread:hM,seededRandom:dM,degToRad:pM,radToDeg:mM,isPowerOfTwo:gM,ceilPowerOfTwo:vM,floorPowerOfTwo:_M,setQuaternionFromProperEuler:xM,normalize:ri,denormalize:go};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(e,i,s,l,u,d,h,m,v){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,v)}set(e,i,s,l,u,d,h,m,v){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=i,g[4]=u,g[5]=m,g[6]=s,g[7]=d,g[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],m=s[6],v=s[1],g=s[4],p=s[7],_=s[2],M=s[5],E=s[8],T=l[0],S=l[3],x=l[6],R=l[1],b=l[4],A=l[7],P=l[2],B=l[5],U=l[8];return u[0]=d*T+h*R+m*P,u[3]=d*S+h*b+m*B,u[6]=d*x+h*A+m*U,u[1]=v*T+g*R+p*P,u[4]=v*S+g*b+p*B,u[7]=v*x+g*A+p*U,u[2]=_*T+M*R+E*P,u[5]=_*S+M*b+E*B,u[8]=_*x+M*A+E*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],v=e[7],g=e[8];return i*d*g-i*h*v-s*u*g+s*h*m+l*u*v-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],v=e[7],g=e[8],p=g*d-h*v,_=h*m-g*u,M=v*u-d*m,E=i*p+s*_+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=p*T,e[1]=(l*v-g*s)*T,e[2]=(h*s-l*d)*T,e[3]=_*T,e[4]=(g*i-l*m)*T,e[5]=(l*u-h*i)*T,e[6]=M*T,e[7]=(s*m-v*i)*T,e[8]=(d*i-s*u)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const m=Math.cos(u),v=Math.sin(u);return this.set(s*m,s*v,-s*(m*d+v*h)+d+e,-l*v,l*m,-l*(-v*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Ld.makeScale(e,i)),this}rotate(e){return this.premultiply(Ld.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ld.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ld=new ge;function K_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function zl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yM(){const r=zl("canvas");return r.style.display="block",r}const B1={};function Vc(r){r in B1||(B1[r]=!0,console.warn(r))}function SM(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function MM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function EM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const I1=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F1=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function TM(){const r={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===We&&(l.r=Va(l.r),l.g=Va(l.g),l.b=Va(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===We&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ia?kc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[bo]:{primaries:e,whitePoint:s,transfer:kc,toXYZ:I1,fromXYZ:F1,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:s,transfer:We,toXYZ:I1,fromXYZ:F1,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),r}const Ie=TM();function Va(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function So(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let eo;class bM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{eo===void 0&&(eo=zl("canvas")),eo.width=e.width,eo.height=e.height;const l=eo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=eo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Va(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Va(i[s]/255)*255):i[s]=Va(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AM=0;class om{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(Od(l[d].image)):u.push(Od(l[d]))}else u=Od(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Od(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let CM=0;class In extends Co{constructor(e=In.DEFAULT_IMAGE,i=In.DEFAULT_MAPPING,s=li,l=li,u=fn,d=Cr,h=Qi,m=Ga,v=In.DEFAULT_ANISOTROPY,g=Ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=Ro(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=v,this.format=h,this.internalFormat=null,this.type=m,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ep:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Tp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ep:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Tp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=F_;In.DEFAULT_ANISOTROPY=1;class hn{constructor(e=0,i=0,s=0,l=1){hn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,v=m[0],g=m[4],p=m[8],_=m[1],M=m[5],E=m[9],T=m[2],S=m[6],x=m[10];if(Math.abs(g-_)<.01&&Math.abs(p-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(p+T)<.1&&Math.abs(E+S)<.1&&Math.abs(v+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const b=(v+1)/2,A=(M+1)/2,P=(x+1)/2,B=(g+_)/4,U=(p+T)/4,F=(E+S)/4;return b>A&&b>P?b<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(b),l=B/s,u=U/s):A>P?A<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(A),s=B/l,u=F/l):P<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(P),s=U/u,l=F/u),this.set(s,l,u,i),this}let R=Math.sqrt((S-E)*(S-E)+(p-T)*(p-T)+(_-g)*(_-g));return Math.abs(R)<.001&&(R=1),this.x=(S-E)/R,this.y=(p-T)/R,this.z=(_-g)/R,this.w=Math.acos((v+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class RM extends Co{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new hn(0,0,e,i),this.scissorTest=!1,this.viewport=new hn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new In(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new om(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends RM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class J_ extends In{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wM extends In{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let m=s[l+0],v=s[l+1],g=s[l+2],p=s[l+3];const _=u[d+0],M=u[d+1],E=u[d+2],T=u[d+3];if(h===0){e[i+0]=m,e[i+1]=v,e[i+2]=g,e[i+3]=p;return}if(h===1){e[i+0]=_,e[i+1]=M,e[i+2]=E,e[i+3]=T;return}if(p!==T||m!==_||v!==M||g!==E){let S=1-h;const x=m*_+v*M+g*E+p*T,R=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){const P=Math.sqrt(b),B=Math.atan2(P,x*R);S=Math.sin(S*B)/P,h=Math.sin(h*B)/P}const A=h*R;if(m=m*S+_*A,v=v*S+M*A,g=g*S+E*A,p=p*S+T*A,S===1-h){const P=1/Math.sqrt(m*m+v*v+g*g+p*p);m*=P,v*=P,g*=P,p*=P}}e[i]=m,e[i+1]=v,e[i+2]=g,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],m=s[l+1],v=s[l+2],g=s[l+3],p=u[d],_=u[d+1],M=u[d+2],E=u[d+3];return e[i]=h*E+g*p+m*M-v*_,e[i+1]=m*E+g*_+v*p-h*M,e[i+2]=v*E+g*M+h*_-m*p,e[i+3]=g*E-h*p-m*_-v*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,v=h(s/2),g=h(l/2),p=h(u/2),_=m(s/2),M=m(l/2),E=m(u/2);switch(d){case"XYZ":this._x=_*g*p+v*M*E,this._y=v*M*p-_*g*E,this._z=v*g*E+_*M*p,this._w=v*g*p-_*M*E;break;case"YXZ":this._x=_*g*p+v*M*E,this._y=v*M*p-_*g*E,this._z=v*g*E-_*M*p,this._w=v*g*p+_*M*E;break;case"ZXY":this._x=_*g*p-v*M*E,this._y=v*M*p+_*g*E,this._z=v*g*E+_*M*p,this._w=v*g*p-_*M*E;break;case"ZYX":this._x=_*g*p-v*M*E,this._y=v*M*p+_*g*E,this._z=v*g*E-_*M*p,this._w=v*g*p+_*M*E;break;case"YZX":this._x=_*g*p+v*M*E,this._y=v*M*p+_*g*E,this._z=v*g*E-_*M*p,this._w=v*g*p-_*M*E;break;case"XZY":this._x=_*g*p-v*M*E,this._y=v*M*p-_*g*E,this._z=v*g*E+_*M*p,this._w=v*g*p+_*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],v=i[2],g=i[6],p=i[10],_=s+h+p;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(g-m)*M,this._y=(u-v)*M,this._z=(d-l)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(g-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+v)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(u-v)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+g)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-l)/M,this._x=(u+v)/M,this._y=(m+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,v=i._z,g=i._w;return this._x=s*g+d*h+l*v-u*m,this._y=l*g+d*m+u*h-s*v,this._z=u*g+d*v+s*m-l*h,this._w=d*g-s*h-l*m-u*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=u,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const v=Math.sqrt(m),g=Math.atan2(v,h),p=Math.sin((1-i)*g)/v,_=Math.sin(i*g)/v;return this._w=d*p+this._w*_,this._x=s*p+this._x*_,this._y=l*p+this._y*_,this._z=u*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(H1.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(H1.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,v=2*(d*l-h*s),g=2*(h*i-u*l),p=2*(u*s-d*i);return this.x=i+m*v+d*p-h*g,this.y=s+m*g+h*v-u*p,this.z=l+m*p+u*g-d*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pd=new at,H1=new Fl;class Hl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Wi):Wi.fromBufferAttribute(u,d),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),dc.copy(s.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),pc.subVectors(this.max,El),no.subVectors(e.a,El),io.subVectors(e.b,El),ao.subVectors(e.c,El),xr.subVectors(io,no),yr.subVectors(ao,io),ns.subVectors(no,ao);let i=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-ns.z,ns.y,xr.z,0,-xr.x,yr.z,0,-yr.x,ns.z,0,-ns.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-ns.y,ns.x,0];return!zd(i,no,io,ao,pc)||(i=[1,0,0,0,1,0,0,0,1],!zd(i,no,io,ao,pc))?!1:(mc.crossVectors(xr,yr),i=[mc.x,mc.y,mc.z],zd(i,no,io,ao,pc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Na=[new at,new at,new at,new at,new at,new at,new at,new at],Wi=new at,dc=new Hl,no=new at,io=new at,ao=new at,xr=new at,yr=new at,ns=new at,El=new at,pc=new at,mc=new at,is=new at;function zd(r,e,i,s,l){for(let u=0,d=r.length-3;u<=d;u+=3){is.fromArray(r,u);const h=l.x*Math.abs(is.x)+l.y*Math.abs(is.y)+l.z*Math.abs(is.z),m=e.dot(is),v=i.dot(is),g=s.dot(is);if(Math.max(-Math.max(m,v,g),Math.min(m,v,g))>h)return!1}return!0}const DM=new Hl,Tl=new at,Bd=new at;class lm{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):DM.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(Bd)),this.expandByPoint(Tl.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const La=new at,Id=new at,gc=new at,Sr=new at,Fd=new at,vc=new at,Hd=new at;class UM{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,La)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=La.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Id.copy(e).add(i).multiplyScalar(.5),gc.copy(i).sub(e).normalize(),Sr.copy(this.origin).sub(Id);const u=e.distanceTo(i)*.5,d=-this.direction.dot(gc),h=Sr.dot(this.direction),m=-Sr.dot(gc),v=Sr.lengthSq(),g=Math.abs(1-d*d);let p,_,M,E;if(g>0)if(p=d*m-h,_=d*h-m,E=u*g,p>=0)if(_>=-E)if(_<=E){const T=1/g;p*=T,_*=T,M=p*(p+d*_+2*h)+_*(d*p+_+2*m)+v}else _=u,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*m)+v;else _=-u,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*m)+v;else _<=-E?(p=Math.max(0,-(-d*u+h)),_=p>0?-u:Math.min(Math.max(-u,-m),u),M=-p*p+_*(_+2*m)+v):_<=E?(p=0,_=Math.min(Math.max(-u,-m),u),M=_*(_+2*m)+v):(p=Math.max(0,-(d*u+h)),_=p>0?u:Math.min(Math.max(-u,-m),u),M=-p*p+_*(_+2*m)+v);else _=d>0?-u:u,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*m)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Id).addScaledVector(gc,_),M}intersectSphere(e,i){La.subVectors(e.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,m;const v=1/this.direction.x,g=1/this.direction.y,p=1/this.direction.z,_=this.origin;return v>=0?(s=(e.min.x-_.x)*v,l=(e.max.x-_.x)*v):(s=(e.max.x-_.x)*v,l=(e.min.x-_.x)*v),g>=0?(u=(e.min.y-_.y)*g,d=(e.max.y-_.y)*g):(u=(e.max.y-_.y)*g,d=(e.min.y-_.y)*g),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-_.z)*p,m=(e.max.z-_.z)*p):(h=(e.max.z-_.z)*p,m=(e.min.z-_.z)*p),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,La)!==null}intersectTriangle(e,i,s,l,u){Fd.subVectors(i,e),vc.subVectors(s,e),Hd.crossVectors(Fd,vc);let d=this.direction.dot(Hd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Sr.subVectors(this.origin,e);const m=h*this.direction.dot(vc.crossVectors(Sr,vc));if(m<0)return null;const v=h*this.direction.dot(Fd.cross(Sr));if(v<0||m+v>d)return null;const g=-h*Sr.dot(Hd);return g<0?null:this.at(g/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(e,i,s,l,u,d,h,m,v,g,p,_,M,E,T,S){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,v,g,p,_,M,E,T,S)}set(e,i,s,l,u,d,h,m,v,g,p,_,M,E,T,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=u,x[5]=d,x[9]=h,x[13]=m,x[2]=v,x[6]=g,x[10]=p,x[14]=_,x[3]=M,x[7]=E,x[11]=T,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/ro.setFromMatrixColumn(e,0).length(),u=1/ro.setFromMatrixColumn(e,1).length(),d=1/ro.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),v=Math.sin(l),g=Math.cos(u),p=Math.sin(u);if(e.order==="XYZ"){const _=d*g,M=d*p,E=h*g,T=h*p;i[0]=m*g,i[4]=-m*p,i[8]=v,i[1]=M+E*v,i[5]=_-T*v,i[9]=-h*m,i[2]=T-_*v,i[6]=E+M*v,i[10]=d*m}else if(e.order==="YXZ"){const _=m*g,M=m*p,E=v*g,T=v*p;i[0]=_+T*h,i[4]=E*h-M,i[8]=d*v,i[1]=d*p,i[5]=d*g,i[9]=-h,i[2]=M*h-E,i[6]=T+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*g,M=m*p,E=v*g,T=v*p;i[0]=_-T*h,i[4]=-d*p,i[8]=E+M*h,i[1]=M+E*h,i[5]=d*g,i[9]=T-_*h,i[2]=-d*v,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*g,M=d*p,E=h*g,T=h*p;i[0]=m*g,i[4]=E*v-M,i[8]=_*v+T,i[1]=m*p,i[5]=T*v+_,i[9]=M*v-E,i[2]=-v,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,M=d*v,E=h*m,T=h*v;i[0]=m*g,i[4]=T-_*p,i[8]=E*p+M,i[1]=p,i[5]=d*g,i[9]=-h*g,i[2]=-v*g,i[6]=M*p+E,i[10]=_-T*p}else if(e.order==="XZY"){const _=d*m,M=d*v,E=h*m,T=h*v;i[0]=m*g,i[4]=-p,i[8]=v*g,i[1]=_*p+T,i[5]=d*g,i[9]=M*p-E,i[2]=E*p-M,i[6]=h*g,i[10]=T*p+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(NM,e,LM)}lookAt(e,i,s){const l=this.elements;return Ei.subVectors(e,i),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Mr.crossVectors(s,Ei),Mr.lengthSq()===0&&(Math.abs(s.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Mr.crossVectors(s,Ei)),Mr.normalize(),_c.crossVectors(Ei,Mr),l[0]=Mr.x,l[4]=_c.x,l[8]=Ei.x,l[1]=Mr.y,l[5]=_c.y,l[9]=Ei.y,l[2]=Mr.z,l[6]=_c.z,l[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],m=s[8],v=s[12],g=s[1],p=s[5],_=s[9],M=s[13],E=s[2],T=s[6],S=s[10],x=s[14],R=s[3],b=s[7],A=s[11],P=s[15],B=l[0],U=l[4],F=l[8],L=l[12],D=l[1],H=l[5],ot=l[9],et=l[13],pt=l[2],ht=l[6],X=l[10],Z=l[14],k=l[3],vt=l[7],yt=l[11],qt=l[15];return u[0]=d*B+h*D+m*pt+v*k,u[4]=d*U+h*H+m*ht+v*vt,u[8]=d*F+h*ot+m*X+v*yt,u[12]=d*L+h*et+m*Z+v*qt,u[1]=g*B+p*D+_*pt+M*k,u[5]=g*U+p*H+_*ht+M*vt,u[9]=g*F+p*ot+_*X+M*yt,u[13]=g*L+p*et+_*Z+M*qt,u[2]=E*B+T*D+S*pt+x*k,u[6]=E*U+T*H+S*ht+x*vt,u[10]=E*F+T*ot+S*X+x*yt,u[14]=E*L+T*et+S*Z+x*qt,u[3]=R*B+b*D+A*pt+P*k,u[7]=R*U+b*H+A*ht+P*vt,u[11]=R*F+b*ot+A*X+P*yt,u[15]=R*L+b*et+A*Z+P*qt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],v=e[13],g=e[2],p=e[6],_=e[10],M=e[14],E=e[3],T=e[7],S=e[11],x=e[15];return E*(+u*m*p-l*v*p-u*h*_+s*v*_+l*h*M-s*m*M)+T*(+i*m*M-i*v*_+u*d*_-l*d*M+l*v*g-u*m*g)+S*(+i*v*p-i*h*M-u*d*p+s*d*M+u*h*g-s*v*g)+x*(-l*h*g-i*m*p+i*h*_+l*d*p-s*d*_+s*m*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],v=e[7],g=e[8],p=e[9],_=e[10],M=e[11],E=e[12],T=e[13],S=e[14],x=e[15],R=p*S*v-T*_*v+T*m*M-h*S*M-p*m*x+h*_*x,b=E*_*v-g*S*v-E*m*M+d*S*M+g*m*x-d*_*x,A=g*T*v-E*p*v+E*h*M-d*T*M-g*h*x+d*p*x,P=E*p*m-g*T*m-E*h*_+d*T*_+g*h*S-d*p*S,B=i*R+s*b+l*A+u*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/B;return e[0]=R*U,e[1]=(T*_*u-p*S*u-T*l*M+s*S*M+p*l*x-s*_*x)*U,e[2]=(h*S*u-T*m*u+T*l*v-s*S*v-h*l*x+s*m*x)*U,e[3]=(p*m*u-h*_*u-p*l*v+s*_*v+h*l*M-s*m*M)*U,e[4]=b*U,e[5]=(g*S*u-E*_*u+E*l*M-i*S*M-g*l*x+i*_*x)*U,e[6]=(E*m*u-d*S*u-E*l*v+i*S*v+d*l*x-i*m*x)*U,e[7]=(d*_*u-g*m*u+g*l*v-i*_*v-d*l*M+i*m*M)*U,e[8]=A*U,e[9]=(E*p*u-g*T*u-E*s*M+i*T*M+g*s*x-i*p*x)*U,e[10]=(d*T*u-E*h*u+E*s*v-i*T*v-d*s*x+i*h*x)*U,e[11]=(g*h*u-d*p*u-g*s*v+i*p*v+d*s*M-i*h*M)*U,e[12]=P*U,e[13]=(g*T*l-E*p*l+E*s*_-i*T*_-g*s*S+i*p*S)*U,e[14]=(E*h*l-d*T*l-E*s*m+i*T*m+d*s*S-i*h*S)*U,e[15]=(d*p*l-g*h*l+g*s*m-i*p*m-d*s*_+i*h*_)*U,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,m=e.z,v=u*d,g=u*h;return this.set(v*d+s,v*h-l*m,v*m+l*h,0,v*h+l*m,g*h+s,g*m-l*d,0,v*m-l*h,g*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,v=u+u,g=d+d,p=h+h,_=u*v,M=u*g,E=u*p,T=d*g,S=d*p,x=h*p,R=m*v,b=m*g,A=m*p,P=s.x,B=s.y,U=s.z;return l[0]=(1-(T+x))*P,l[1]=(M+A)*P,l[2]=(E-b)*P,l[3]=0,l[4]=(M-A)*B,l[5]=(1-(_+x))*B,l[6]=(S+R)*B,l[7]=0,l[8]=(E+b)*U,l[9]=(S-R)*U,l[10]=(1-(_+T))*U,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=ro.set(l[0],l[1],l[2]).length();const d=ro.set(l[4],l[5],l[6]).length(),h=ro.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Yi.copy(this);const v=1/u,g=1/d,p=1/h;return Yi.elements[0]*=v,Yi.elements[1]*=v,Yi.elements[2]*=v,Yi.elements[4]*=g,Yi.elements[5]*=g,Yi.elements[6]*=g,Yi.elements[8]*=p,Yi.elements[9]*=p,Yi.elements[10]*=p,i.setFromRotationMatrix(Yi),s.x=u,s.y=d,s.z=h,this}makePerspective(e,i,s,l,u,d,h=Ha){const m=this.elements,v=2*u/(i-e),g=2*u/(s-l),p=(i+e)/(i-e),_=(s+l)/(s-l);let M,E;if(h===Ha)M=-(d+u)/(d-u),E=-2*d*u/(d-u);else if(h===qc)M=-d/(d-u),E=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=g,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=Ha){const m=this.elements,v=1/(i-e),g=1/(s-l),p=1/(d-u),_=(i+e)*v,M=(s+l)*g;let E,T;if(h===Ha)E=(d+u)*p,T=-2*p;else if(h===qc)E=u*p,T=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*v,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*g,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=T,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ro=new at,Yi=new vn,NM=new at(0,0,0),LM=new at(1,1,1),Mr=new at,_c=new at,Ei=new at,V1=new vn,G1=new Fl;class ka{constructor(e=0,i=0,s=0,l=ka.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],v=l[5],g=l[9],p=l[2],_=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,v),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,v)):(this._y=Math.atan2(-p,u),this._z=0);break;case"ZXY":this._x=Math.asin(Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,v)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,v));break;case"YZX":this._z=Math.asin(Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,v),this._y=Math.atan2(-p,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,v),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return V1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(V1,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return G1.setFromEuler(this),this.setFromQuaternion(G1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ka.DEFAULT_ORDER="XYZ";class $_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OM=0;const k1=new at,so=new Fl,Oa=new vn,xc=new at,bl=new at,PM=new at,zM=new Fl,q1=new at(1,0,0),X1=new at(0,1,0),W1=new at(0,0,1),Y1={type:"added"},BM={type:"removed"},oo={type:"childadded",child:null},Vd={type:"childremoved",child:null};class Ci extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ci.DEFAULT_UP.clone();const e=new at,i=new ka,s=new Fl,l=new at(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new ge}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=Ci.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return so.setFromAxisAngle(e,i),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,i){return so.setFromAxisAngle(e,i),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(q1,e)}rotateY(e){return this.rotateOnAxis(X1,e)}rotateZ(e){return this.rotateOnAxis(W1,e)}translateOnAxis(e,i){return k1.copy(e).applyQuaternion(this.quaternion),this.position.add(k1.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(q1,e)}translateY(e){return this.translateOnAxis(X1,e)}translateZ(e){return this.translateOnAxis(W1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?xc.copy(e):xc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(bl,xc,this.up):Oa.lookAt(xc,bl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),so.setFromRotationMatrix(Oa),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Y1),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(BM),Vd.child=e,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Y1),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,PM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,zM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let v=0,g=m.length;v<g;v++){const p=m[v];u(e.shapes,p)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,v=this.material.length;m<v;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),v=d(e.textures),g=d(e.images),p=d(e.shapes),_=d(e.skeletons),M=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),v.length>0&&(s.textures=v),g.length>0&&(s.images=g),p.length>0&&(s.shapes=p),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const m=[];for(const v in h){const g=h[v];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ci.DEFAULT_UP=new at(0,1,0);Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zi=new at,Pa=new at,Gd=new at,za=new at,lo=new at,uo=new at,Z1=new at,kd=new at,qd=new at,Xd=new at,Wd=new hn,Yd=new hn,Zd=new hn;class ji{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Zi.subVectors(e,i),l.cross(Zi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Zi.subVectors(l,i),Pa.subVectors(s,i),Gd.subVectors(e,i);const d=Zi.dot(Zi),h=Zi.dot(Pa),m=Zi.dot(Gd),v=Pa.dot(Pa),g=Pa.dot(Gd),p=d*v-h*h;if(p===0)return u.set(0,0,0),null;const _=1/p,M=(v*m-h*g)*_,E=(d*g-h*m)*_;return u.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,u,d,h,m){return this.getBarycoord(e,i,s,l,za)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,za.x),m.addScaledVector(d,za.y),m.addScaledVector(h,za.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return Wd.setScalar(0),Yd.setScalar(0),Zd.setScalar(0),Wd.fromBufferAttribute(e,i),Yd.fromBufferAttribute(e,s),Zd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Wd,u.x),d.addScaledVector(Yd,u.y),d.addScaledVector(Zd,u.z),d}static isFrontFacing(e,i,s,l){return Zi.subVectors(s,i),Pa.subVectors(e,i),Zi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Zi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return ji.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;lo.subVectors(l,s),uo.subVectors(u,s),kd.subVectors(e,s);const m=lo.dot(kd),v=uo.dot(kd);if(m<=0&&v<=0)return i.copy(s);qd.subVectors(e,l);const g=lo.dot(qd),p=uo.dot(qd);if(g>=0&&p<=g)return i.copy(l);const _=m*p-g*v;if(_<=0&&m>=0&&g<=0)return d=m/(m-g),i.copy(s).addScaledVector(lo,d);Xd.subVectors(e,u);const M=lo.dot(Xd),E=uo.dot(Xd);if(E>=0&&M<=E)return i.copy(u);const T=M*v-m*E;if(T<=0&&v>=0&&E<=0)return h=v/(v-E),i.copy(s).addScaledVector(uo,h);const S=g*E-M*p;if(S<=0&&p-g>=0&&M-E>=0)return Z1.subVectors(u,l),h=(p-g)/(p-g+(M-E)),i.copy(l).addScaledVector(Z1,h);const x=1/(S+T+_);return d=T*x,h=_*x,i.copy(s).addScaledVector(lo,d).addScaledVector(uo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const t2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},yc={h:0,s:0,l:0};function jd(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class Ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ie.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ie.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ie.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ie.workingColorSpace){if(e=sm(e,1),i=Se(i,0,1),s=Se(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=jd(d,u,e+1/3),this.g=jd(d,u,e),this.b=jd(d,u,e-1/3)}return Ie.toWorkingColorSpace(this,l),this}setStyle(e,i=Bn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Bn){const s=t2[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Ie.fromWorkingColorSpace(Jn.copy(this),e),Math.round(Se(Jn.r*255,0,255))*65536+Math.round(Se(Jn.g*255,0,255))*256+Math.round(Se(Jn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Jn.copy(this),i);const s=Jn.r,l=Jn.g,u=Jn.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let m,v;const g=(h+d)/2;if(h===d)m=0,v=0;else{const p=d-h;switch(v=g<=.5?p/(d+h):p/(2-d-h),d){case s:m=(l-u)/p+(l<u?6:0);break;case l:m=(u-s)/p+2;break;case u:m=(s-l)/p+4;break}m/=6}return e.h=m,e.s=v,e.l=g,e}getRGB(e,i=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Jn.copy(this),i),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Bn){Ie.fromWorkingColorSpace(Jn.copy(this),e);const i=Jn.r,s=Jn.g,l=Jn.b;return e!==Bn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+i,Er.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Er),e.getHSL(yc);const s=Dl(Er.h,yc.h,i),l=Dl(Er.s,yc.s,i),u=Dl(Er.l,yc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new Ye;Ye.NAMES=t2;let IM=0;class Zc extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IM++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=yo,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hp,this.blendDst=dp,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(s.blending=this.blending),this.side!==Dr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==hp&&(s.blendSrc=this.blendSrc),this.blendDst!==dp&&(s.blendDst=this.blendDst),this.blendEquation!==cs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==L1&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==to&&(s.stencilFail=this.stencilFail),this.stencilZFail!==to&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==to&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class e2 extends Zc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ka,this.combine=I_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const En=new at,Sc=new _e;let FM=0;class ha{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=O1,this.updateRanges=[],this.gpuType=Fa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Sc.fromBufferAttribute(this,i),Sc.applyMatrix3(e),this.setXY(i,Sc.x,Sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix3(e),this.setXYZ(i,En.x,En.y,En.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(e),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(e),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.transformDirection(e),this.setXYZ(i,En.x,En.y,En.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=go(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ri(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=go(i,this.array)),i}setX(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=go(i,this.array)),i}setY(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=go(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=go(i,this.array)),i}setW(e,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array),l=ri(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=ri(i,this.array),s=ri(s,this.array),l=ri(l,this.array),u=ri(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==O1&&(e.usage=this.usage),e}}class n2 extends ha{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class i2 extends ha{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class bi extends ha{constructor(e,i,s){super(new Float32Array(e),i,s)}}let HM=0;const Bi=new vn,Qd=new Ci,co=new at,Ti=new Hl,Al=new Hl,zn=new at;class Ur extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K_(e)?i2:n2)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ge().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,i,s){return Bi.makeTranslation(e,i,s),this.applyMatrix4(Bi),this}scale(e,i,s){return Bi.makeScale(e,i,s),this.applyMatrix4(Bi),this}lookAt(e){return Qd.lookAt(e),Qd.updateMatrix(),this.applyMatrix4(Qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new bi(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ti.setFromBufferAttribute(u),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Al.setFromBufferAttribute(h),this.morphTargetsRelative?(zn.addVectors(Ti.min,Al.min),Ti.expandByPoint(zn),zn.addVectors(Ti.max,Al.max),Ti.expandByPoint(zn)):(Ti.expandByPoint(Al.min),Ti.expandByPoint(Al.max))}Ti.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)zn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(zn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let v=0,g=h.count;v<g;v++)zn.fromBufferAttribute(h,v),m&&(co.fromBufferAttribute(e,v),zn.add(co)),l=Math.max(l,s.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ha(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let F=0;F<s.count;F++)h[F]=new at,m[F]=new at;const v=new at,g=new at,p=new at,_=new _e,M=new _e,E=new _e,T=new at,S=new at;function x(F,L,D){v.fromBufferAttribute(s,F),g.fromBufferAttribute(s,L),p.fromBufferAttribute(s,D),_.fromBufferAttribute(u,F),M.fromBufferAttribute(u,L),E.fromBufferAttribute(u,D),g.sub(v),p.sub(v),M.sub(_),E.sub(_);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(p,-M.y).multiplyScalar(H),S.copy(p).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(H),h[F].add(T),h[L].add(T),h[D].add(T),m[F].add(S),m[L].add(S),m[D].add(S))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,L=R.length;F<L;++F){const D=R[F],H=D.start,ot=D.count;for(let et=H,pt=H+ot;et<pt;et+=3)x(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const b=new at,A=new at,P=new at,B=new at;function U(F){P.fromBufferAttribute(l,F),B.copy(P);const L=h[F];b.copy(L),b.sub(P.multiplyScalar(P.dot(L))).normalize(),A.crossVectors(B,L);const H=A.dot(m[F])<0?-1:1;d.setXYZW(F,b.x,b.y,b.z,H)}for(let F=0,L=R.length;F<L;++F){const D=R[F],H=D.start,ot=D.count;for(let et=H,pt=H+ot;et<pt;et+=3)U(e.getX(et+0)),U(e.getX(et+1)),U(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ha(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const l=new at,u=new at,d=new at,h=new at,m=new at,v=new at,g=new at,p=new at;if(e)for(let _=0,M=e.count;_<M;_+=3){const E=e.getX(_+0),T=e.getX(_+1),S=e.getX(_+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),g.subVectors(d,u),p.subVectors(l,u),g.cross(p),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,T),v.fromBufferAttribute(s,S),h.add(g),m.add(g),v.add(g),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,m.x,m.y,m.z),s.setXYZ(S,v.x,v.y,v.z)}else for(let _=0,M=i.count;_<M;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),g.subVectors(d,u),p.subVectors(l,u),g.cross(p),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)zn.fromBufferAttribute(e,i),zn.normalize(),e.setXYZ(i,zn.x,zn.y,zn.z)}toNonIndexed(){function e(h,m){const v=h.array,g=h.itemSize,p=h.normalized,_=new v.constructor(m.length*g);let M=0,E=0;for(let T=0,S=m.length;T<S;T++){h.isInterleavedBufferAttribute?M=m[T]*h.data.stride+h.offset:M=m[T]*g;for(let x=0;x<g;x++)_[E++]=v[M++]}return new ha(_,g,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ur,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],v=e(m,s);i.setAttribute(h,v)}const u=this.morphAttributes;for(const h in u){const m=[],v=u[h];for(let g=0,p=v.length;g<p;g++){const _=v[g],M=e(_,s);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const v=d[h];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const v in m)m[v]!==void 0&&(e[v]=m[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const v=s[m];e.data.attributes[m]=v.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const v=this.morphAttributes[m],g=[];for(let p=0,_=v.length;p<_;p++){const M=v[p];g.push(M.toJSON(e.data))}g.length>0&&(l[m]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const v in l){const g=l[v];this.setAttribute(v,g.clone(i))}const u=e.morphAttributes;for(const v in u){const g=[],p=u[v];for(let _=0,M=p.length;_<M;_++)g.push(p[_].clone(i));this.morphAttributes[v]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let v=0,g=d.length;v<g;v++){const p=d[v];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const j1=new vn,as=new UM,Mc=new lm,Q1=new at,Ec=new at,Tc=new at,bc=new at,Kd=new at,Ac=new at,K1=new at,Cc=new at;class Ki extends Ci{constructor(e=new Ur,i=new e2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Ac.set(0,0,0);for(let m=0,v=u.length;m<v;m++){const g=h[m],p=u[m];g!==0&&(Kd.fromBufferAttribute(p,e),d?Ac.addScaledVector(Kd,g):Ac.addScaledVector(Kd.sub(i),g))}i.add(Ac)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Mc.copy(s.boundingSphere),Mc.applyMatrix4(u),as.copy(e.ray).recast(e.near),!(Mc.containsPoint(as.origin)===!1&&(as.intersectSphere(Mc,Q1)===null||as.origin.distanceToSquared(Q1)>(e.far-e.near)**2))&&(j1.copy(u).invert(),as.copy(e.ray).applyMatrix4(j1),!(s.boundingBox!==null&&as.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,as)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,v=u.attributes.uv,g=u.attributes.uv1,p=u.attributes.normal,_=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const S=_[E],x=d[S.materialIndex],R=Math.max(S.start,M.start),b=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let A=R,P=b;A<P;A+=3){const B=h.getX(A),U=h.getX(A+1),F=h.getX(A+2);l=Rc(this,x,e,s,v,g,p,B,U,F),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let S=E,x=T;S<x;S+=3){const R=h.getX(S),b=h.getX(S+1),A=h.getX(S+2);l=Rc(this,d,e,s,v,g,p,R,b,A),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const S=_[E],x=d[S.materialIndex],R=Math.max(S.start,M.start),b=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let A=R,P=b;A<P;A+=3){const B=A,U=A+1,F=A+2;l=Rc(this,x,e,s,v,g,p,B,U,F),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(m.count,M.start+M.count);for(let S=E,x=T;S<x;S+=3){const R=S,b=S+1,A=S+2;l=Rc(this,d,e,s,v,g,p,R,b,A),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function VM(r,e,i,s,l,u,d,h){let m;if(e.side===pi?m=s.intersectTriangle(d,u,l,!0,h):m=s.intersectTriangle(l,u,d,e.side===Dr,h),m===null)return null;Cc.copy(h),Cc.applyMatrix4(r.matrixWorld);const v=i.ray.origin.distanceTo(Cc);return v<i.near||v>i.far?null:{distance:v,point:Cc.clone(),object:r}}function Rc(r,e,i,s,l,u,d,h,m,v){r.getVertexPosition(h,Ec),r.getVertexPosition(m,Tc),r.getVertexPosition(v,bc);const g=VM(r,e,i,s,Ec,Tc,bc,K1);if(g){const p=new at;ji.getBarycoord(K1,Ec,Tc,bc,p),l&&(g.uv=ji.getInterpolatedAttribute(l,h,m,v,p,new _e)),u&&(g.uv1=ji.getInterpolatedAttribute(u,h,m,v,p,new _e)),d&&(g.normal=ji.getInterpolatedAttribute(d,h,m,v,p,new at),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:h,b:m,c:v,normal:new at,materialIndex:0};ji.getNormal(Ec,Tc,bc,_.normal),g.face=_,g.barycoord=p}return g}class Vl extends Ur{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],v=[],g=[],p=[];let _=0,M=0;E("z","y","x",-1,-1,s,i,e,d,u,0),E("z","y","x",1,-1,s,i,-e,d,u,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new bi(v,3)),this.setAttribute("normal",new bi(g,3)),this.setAttribute("uv",new bi(p,2));function E(T,S,x,R,b,A,P,B,U,F,L){const D=A/U,H=P/F,ot=A/2,et=P/2,pt=B/2,ht=U+1,X=F+1;let Z=0,k=0;const vt=new at;for(let yt=0;yt<X;yt++){const qt=yt*H-et;for(let se=0;se<ht;se++){const Ue=se*D-ot;vt[T]=Ue*R,vt[S]=qt*b,vt[x]=pt,v.push(vt.x,vt.y,vt.z),vt[T]=0,vt[S]=0,vt[x]=B>0?1:-1,g.push(vt.x,vt.y,vt.z),p.push(se/U),p.push(1-yt/F),Z+=1}}for(let yt=0;yt<F;yt++)for(let qt=0;qt<U;qt++){const se=_+qt+ht*yt,Ue=_+qt+ht*(yt+1),O=_+(qt+1)+ht*(yt+1),Q=_+(qt+1)+ht*yt;m.push(se,Ue,Q),m.push(Ue,O,Q),k+=6}h.addGroup(M,k,L),M+=k,_+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function si(r){const e={};for(let i=0;i<r.length;i++){const s=Ao(r[i]);for(const l in s)e[l]=s[l]}return e}function GM(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function a2(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ie.workingColorSpace}const kM={clone:Ao,merge:si};var qM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class da extends Zc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qM,this.fragmentShader=XM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=GM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class r2 extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Ha}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new at,J1=new _e,$1=new _e;class Fi extends r2{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Pl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,i){return this.getViewBounds(e,J1,$1),i.subVectors($1,J1)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(wl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,v=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/v,l*=d.width/m,s*=d.height/v}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const fo=-90,ho=1;class WM extends Ci{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Fi(fo,ho,e,i);l.layers=this.layers,this.add(l);const u=new Fi(fo,ho,e,i);u.layers=this.layers,this.add(u);const d=new Fi(fo,ho,e,i);d.layers=this.layers,this.add(d);const h=new Fi(fo,ho,e,i);h.layers=this.layers,this.add(h);const m=new Fi(fo,ho,e,i);m.layers=this.layers,this.add(m);const v=new Fi(fo,ho,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,m]=i;for(const v of i)this.remove(v);if(e===Ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===qc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,v,g]=this.children,p=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,v),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(p,_,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class s2 extends In{constructor(e=[],i=Eo,s,l,u,d,h,m,v,g){super(e,i,s,l,u,d,h,m,v,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class YM extends ds{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new s2(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:fn}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Vl(5,5,5),u=new da({name:"CubemapFromEquirect",uniforms:Ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:pi,blending:Rr});u.uniforms.tEquirect.value=i;const d=new Ki(l,u),h=i.minFilter;return i.minFilter===Cr&&(i.minFilter=fn),new WM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}class wc extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZM={type:"move"};class Jd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){d=!0;for(const T of e.hand.values()){const S=i.getJointPose(T,s),x=this._getHandJoint(v,T);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=v.joints["index-finger-tip"],p=v.joints["thumb-tip"],_=g.position.distanceTo(p.position),M=.02,E=.005;v.inputState.pinching&&_>M+E?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&_<=M-E&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),v!==null&&(v.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new wc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class o2 extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ka,this.environmentIntensity=1,this.environmentRotation=new ka,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class t_ extends In{constructor(e=null,i=1,s=1,l,u,d,h,m,v=Ai,g=Ai,p,_){super(null,d,h,m,v,g,l,u,p,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $d=new at,jM=new at,QM=new ge;class ls{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=$d.subVectors(s,i).cross(jM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta($d),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||QM.getNormalMatrix(e),l=this.coplanarPoint($d).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new lm,Dc=new at;class l2{constructor(e=new ls,i=new ls,s=new ls,l=new ls,u=new ls,d=new ls){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ha){const s=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],m=l[3],v=l[4],g=l[5],p=l[6],_=l[7],M=l[8],E=l[9],T=l[10],S=l[11],x=l[12],R=l[13],b=l[14],A=l[15];if(s[0].setComponents(m-u,_-v,S-M,A-x).normalize(),s[1].setComponents(m+u,_+v,S+M,A+x).normalize(),s[2].setComponents(m+d,_+g,S+E,A+R).normalize(),s[3].setComponents(m-d,_-g,S-E,A-R).normalize(),s[4].setComponents(m-h,_-p,S-T,A-b).normalize(),i===Ha)s[5].setComponents(m+h,_+p,S+T,A+b).normalize();else if(i===qc)s[5].setComponents(h,p,T,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Dc.x=l.normal.x>0?e.max.x:e.min.x,Dc.y=l.normal.y>0?e.max.y:e.min.y,Dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class KM extends In{constructor(e,i,s,l,u=fn,d=fn,h,m,v){super(e,i,s,l,u,d,h,m,v),this.isVideoTexture=!0,this.generateMipmaps=!1;const g=this;function p(){g.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class u2 extends In{constructor(e,i,s,l,u,d,h,m,v){super(e,i,s,l,u,d,h,m,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class c2 extends In{constructor(e,i,s=hs,l,u,d,h=Ai,m=Ai,v,g=Ll){if(g!==Ll&&g!==Ol)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,u,d,h,m,g,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new om(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class JM{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let d=1;d<=e;d++)s=this.getPoint(d/e),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const u=s.length;let d;i?d=i:d=e*s[u-1];let h=0,m=u-1,v;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),v=s[l]-d,v<0)h=l+1;else if(v>0)m=l-1;else{m=l;break}if(l=m,s[l]===d)return l/(u-1);const g=s[l],_=s[l+1]-g,M=(d-g)/_;return(l+M)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const d=this.getPoint(l),h=this.getPoint(u),m=i||(d.isVector2?new _e:new at);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new at,l=[],u=[],d=[],h=new at,m=new vn;for(let M=0;M<=e;M++){const E=M/e;l[M]=this.getTangentAt(E,new at)}u[0]=new at,d[0]=new at;let v=Number.MAX_VALUE;const g=Math.abs(l[0].x),p=Math.abs(l[0].y),_=Math.abs(l[0].z);g<=v&&(v=g,s.set(1,0,0)),p<=v&&(v=p,s.set(0,1,0)),_<=v&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],h),d[0].crossVectors(l[0],u[0]);for(let M=1;M<=e;M++){if(u[M]=u[M-1].clone(),d[M]=d[M-1].clone(),h.crossVectors(l[M-1],l[M]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(Se(l[M-1].dot(l[M]),-1,1));u[M].applyMatrix4(m.makeRotationAxis(h,E))}d[M].crossVectors(l[M],u[M])}if(i===!0){let M=Math.acos(Se(u[0].dot(u[e]),-1,1));M/=e,l[0].dot(h.crossVectors(u[0],u[e]))>0&&(M=-M);for(let E=1;E<=e;E++)u[E].applyMatrix4(m.makeRotationAxis(l[E],M*E)),d[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function um(){let r=0,e=0,i=0,s=0;function l(u,d,h,m){r=u,e=h,i=-3*u+3*d-2*h-m,s=2*u-2*d+h+m}return{initCatmullRom:function(u,d,h,m,v){l(d,h,v*(h-u),v*(m-d))},initNonuniformCatmullRom:function(u,d,h,m,v,g,p){let _=(d-u)/v-(h-u)/(v+g)+(h-d)/g,M=(h-d)/g-(m-d)/(g+p)+(m-h)/p;_*=g,M*=g,l(d,h,_,M)},calc:function(u){const d=u*u,h=d*u;return r+e*u+i*d+s*h}}}const Uc=new at,tp=new um,ep=new um,np=new um;class $M extends JM{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new at){const s=i,l=this.points,u=l.length,d=(u-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/u)+1)*u:m===0&&h===u-1&&(h=u-2,m=1);let v,g;this.closed||h>0?v=l[(h-1)%u]:(Uc.subVectors(l[0],l[1]).add(l[0]),v=Uc);const p=l[h%u],_=l[(h+1)%u];if(this.closed||h+2<u?g=l[(h+2)%u]:(Uc.subVectors(l[u-1],l[u-2]).add(l[u-1]),g=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(v.distanceToSquared(p),M),T=Math.pow(p.distanceToSquared(_),M),S=Math.pow(_.distanceToSquared(g),M);T<1e-4&&(T=1),E<1e-4&&(E=T),S<1e-4&&(S=T),tp.initNonuniformCatmullRom(v.x,p.x,_.x,g.x,E,T,S),ep.initNonuniformCatmullRom(v.y,p.y,_.y,g.y,E,T,S),np.initNonuniformCatmullRom(v.z,p.z,_.z,g.z,E,T,S)}else this.curveType==="catmullrom"&&(tp.initCatmullRom(v.x,p.x,_.x,g.x,this.tension),ep.initCatmullRom(v.y,p.y,_.y,g.y,this.tension),np.initCatmullRom(v.z,p.z,_.z,g.z,this.tension));return s.set(tp.calc(m),ep.calc(m),np.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new at().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Gl extends Ur{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),v=h+1,g=m+1,p=e/h,_=i/m,M=[],E=[],T=[],S=[];for(let x=0;x<g;x++){const R=x*_-d;for(let b=0;b<v;b++){const A=b*p-u;E.push(A,-R,0),T.push(0,0,1),S.push(b/h),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let R=0;R<h;R++){const b=R+v*x,A=R+v*(x+1),P=R+1+v*(x+1),B=R+1+v*x;M.push(b,A,B),M.push(A,P,B)}this.setIndex(M),this.setAttribute("position",new bi(E,3)),this.setAttribute("normal",new bi(T,3)),this.setAttribute("uv",new bi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tE extends Zc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=YS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eE extends Zc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const e_={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class nE{constructor(e,i,s){const l=this;let u=!1,d=0,h=0,m;const v=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(g){h++,u===!1&&l.onStart!==void 0&&l.onStart(g,d,h),u=!0},this.itemEnd=function(g){d++,l.onProgress!==void 0&&l.onProgress(g,d,h),d===h&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(g){l.onError!==void 0&&l.onError(g)},this.resolveURL=function(g){return m?m(g):g},this.setURLModifier=function(g){return m=g,this},this.addHandler=function(g,p){return v.push(g,p),this},this.removeHandler=function(g){const p=v.indexOf(g);return p!==-1&&v.splice(p,2),this},this.getHandler=function(g){for(let p=0,_=v.length;p<_;p+=2){const M=v[p],E=v[p+1];if(M.global&&(M.lastIndex=0),M.test(g))return E}return null}}}const iE=new nE;class cm{constructor(e){this.manager=e!==void 0?e:iE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,u){s.load(e,l,i,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cm.DEFAULT_MATERIAL_NAME="__DEFAULT";class aE extends cm{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,d=e_.get(e);if(d!==void 0)return u.manager.itemStart(e),setTimeout(function(){i&&i(d),u.manager.itemEnd(e)},0),d;const h=zl("img");function m(){g(),e_.add(e,this),i&&i(this),u.manager.itemEnd(e)}function v(p){g(),l&&l(p),u.manager.itemError(e),u.manager.itemEnd(e)}function g(){h.removeEventListener("load",m,!1),h.removeEventListener("error",v,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",v,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),u.manager.itemStart(e),h.src=e,h}}class rE extends cm{constructor(e){super(e)}load(e,i,s,l){const u=new In,d=new aE(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class f2 extends r2{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=v*this.view.offsetX,d=u+v*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class sE extends Fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class oE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=n_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=n_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function n_(){return performance.now()}function i_(r,e,i,s){const l=lE(s);switch(i){case k_:return r*e;case X_:return r*e;case W_:return r*e*2;case Y_:return r*e/l.components*l.byteLength;case im:return r*e/l.components*l.byteLength;case Z_:return r*e*2/l.components*l.byteLength;case am:return r*e*2/l.components*l.byteLength;case q_:return r*e*3/l.components*l.byteLength;case Qi:return r*e*4/l.components*l.byteLength;case rm:return r*e*4/l.components*l.byteLength;case zc:case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ap:case Rp:return Math.max(r,16)*Math.max(e,8)/4;case bp:case Cp:return Math.max(r,8)*Math.max(e,8)/2;case wp:case Dp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Up:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Np:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lp:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Op:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case zp:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bp:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ip:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Fp:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Hp:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case kp:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case qp:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Xp:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Wp:case Yp:return Math.ceil(r/4)*Math.ceil(e/4)*16;case j_:case Zp:return Math.ceil(r/4)*Math.ceil(e/4)*8;case jp:case Qp:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function lE(r){switch(r){case Ga:case H_:return{byteLength:1,components:1};case Ul:case V_:case Il:return{byteLength:2,components:1};case em:case nm:return{byteLength:2,components:4};case hs:case tm:case Fa:return{byteLength:4,components:1};case G_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$p}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$p);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function h2(){let r=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function uE(r){const e=new WeakMap;function i(h,m){const v=h.array,g=h.usage,p=v.byteLength,_=r.createBuffer();r.bindBuffer(m,_),r.bufferData(m,v,g),h.onUploadCallback();let M;if(v instanceof Float32Array)M=r.FLOAT;else if(v instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(v instanceof Int16Array)M=r.SHORT;else if(v instanceof Uint32Array)M=r.UNSIGNED_INT;else if(v instanceof Int32Array)M=r.INT;else if(v instanceof Int8Array)M=r.BYTE;else if(v instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:_,type:M,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,m,v){const g=m.array,p=m.updateRanges;if(r.bindBuffer(v,h),p.length===0)r.bufferSubData(v,0,g);else{p.sort((M,E)=>M.start-E.start);let _=0;for(let M=1;M<p.length;M++){const E=p[_],T=p[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,p[_]=T)}p.length=_+1;for(let M=0,E=p.length;M<E;M++){const T=p[M];r.bufferSubData(v,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,i(h,m));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,h,m),v.version=h.version}}return{get:l,remove:u,update:d}}var cE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fE=`#ifdef USE_ALPHAHASH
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
#endif`,hE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gE=`#ifdef USE_AOMAP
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
#endif`,vE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_E=`#ifdef USE_BATCHING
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
#endif`,xE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ME=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EE=`#ifdef USE_IRIDESCENCE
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
#endif`,TE=`#ifdef USE_BUMPMAP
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
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,DE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,UE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,NE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LE=`#define PI 3.141592653589793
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
} // validated`,OE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,PE=`vec3 transformedNormal = objectNormal;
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
#endif`,zE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HE="gl_FragColor = linearToOutputTexel( gl_FragColor );",VE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GE=`#ifdef USE_ENVMAP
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
#endif`,kE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qE=`#ifdef USE_ENVMAP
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
#endif`,XE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KE=`#ifdef USE_GRADIENTMAP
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
}`,JE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$E=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eT=`uniform bool receiveShadow;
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
#endif`,nT=`#ifdef USE_ENVMAP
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
#endif`,iT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oT=`PhysicalMaterial material;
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
#endif`,lT=`struct PhysicalMaterial {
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
}`,uT=`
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
#endif`,cT=`#if defined( RE_IndirectDiffuse )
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
#endif`,fT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_T=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xT=`#if defined( USE_POINTS_UV )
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
#endif`,yT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ST=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ET=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bT=`#ifdef USE_MORPHTARGETS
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
#endif`,AT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,NT=`#ifdef USE_NORMALMAP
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
#endif`,LT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZT=`float getShadowMask() {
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
}`,jT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QT=`#ifdef USE_SKINNING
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
#endif`,KT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JT=`#ifdef USE_SKINNING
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
#endif`,$T=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cb=`uniform sampler2D t2D;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`#include <common>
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
}`,gb=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,_b=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`uniform float scale;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Tb=`uniform vec3 diffuse;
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
}`,bb=`#define LAMBERT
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
}`,Ab=`#define LAMBERT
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
}`,Cb=`#define MATCAP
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
}`,Rb=`#define MATCAP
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
}`,wb=`#define NORMAL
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
}`,Db=`#define NORMAL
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
}`,Ub=`#define PHONG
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
}`,Nb=`#define PHONG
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
}`,Lb=`#define STANDARD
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
}`,Ob=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,zb=`#define TOON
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
}`,Bb=`uniform float size;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Vb=`uniform float rotation;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:cE,alphahash_pars_fragment:fE,alphamap_fragment:hE,alphamap_pars_fragment:dE,alphatest_fragment:pE,alphatest_pars_fragment:mE,aomap_fragment:gE,aomap_pars_fragment:vE,batching_pars_vertex:_E,batching_vertex:xE,begin_vertex:yE,beginnormal_vertex:SE,bsdfs:ME,iridescence_fragment:EE,bumpmap_pars_fragment:TE,clipping_planes_fragment:bE,clipping_planes_pars_fragment:AE,clipping_planes_pars_vertex:CE,clipping_planes_vertex:RE,color_fragment:wE,color_pars_fragment:DE,color_pars_vertex:UE,color_vertex:NE,common:LE,cube_uv_reflection_fragment:OE,defaultnormal_vertex:PE,displacementmap_pars_vertex:zE,displacementmap_vertex:BE,emissivemap_fragment:IE,emissivemap_pars_fragment:FE,colorspace_fragment:HE,colorspace_pars_fragment:VE,envmap_fragment:GE,envmap_common_pars_fragment:kE,envmap_pars_fragment:qE,envmap_pars_vertex:XE,envmap_physical_pars_fragment:nT,envmap_vertex:WE,fog_vertex:YE,fog_pars_vertex:ZE,fog_fragment:jE,fog_pars_fragment:QE,gradientmap_pars_fragment:KE,lightmap_pars_fragment:JE,lights_lambert_fragment:$E,lights_lambert_pars_fragment:tT,lights_pars_begin:eT,lights_toon_fragment:iT,lights_toon_pars_fragment:aT,lights_phong_fragment:rT,lights_phong_pars_fragment:sT,lights_physical_fragment:oT,lights_physical_pars_fragment:lT,lights_fragment_begin:uT,lights_fragment_maps:cT,lights_fragment_end:fT,logdepthbuf_fragment:hT,logdepthbuf_pars_fragment:dT,logdepthbuf_pars_vertex:pT,logdepthbuf_vertex:mT,map_fragment:gT,map_pars_fragment:vT,map_particle_fragment:_T,map_particle_pars_fragment:xT,metalnessmap_fragment:yT,metalnessmap_pars_fragment:ST,morphinstance_vertex:MT,morphcolor_vertex:ET,morphnormal_vertex:TT,morphtarget_pars_vertex:bT,morphtarget_vertex:AT,normal_fragment_begin:CT,normal_fragment_maps:RT,normal_pars_fragment:wT,normal_pars_vertex:DT,normal_vertex:UT,normalmap_pars_fragment:NT,clearcoat_normal_fragment_begin:LT,clearcoat_normal_fragment_maps:OT,clearcoat_pars_fragment:PT,iridescence_pars_fragment:zT,opaque_fragment:BT,packing:IT,premultiplied_alpha_fragment:FT,project_vertex:HT,dithering_fragment:VT,dithering_pars_fragment:GT,roughnessmap_fragment:kT,roughnessmap_pars_fragment:qT,shadowmap_pars_fragment:XT,shadowmap_pars_vertex:WT,shadowmap_vertex:YT,shadowmask_pars_fragment:ZT,skinbase_vertex:jT,skinning_pars_vertex:QT,skinning_vertex:KT,skinnormal_vertex:JT,specularmap_fragment:$T,specularmap_pars_fragment:tb,tonemapping_fragment:eb,tonemapping_pars_fragment:nb,transmission_fragment:ib,transmission_pars_fragment:ab,uv_pars_fragment:rb,uv_pars_vertex:sb,uv_vertex:ob,worldpos_vertex:lb,background_vert:ub,background_frag:cb,backgroundCube_vert:fb,backgroundCube_frag:hb,cube_vert:db,cube_frag:pb,depth_vert:mb,depth_frag:gb,distanceRGBA_vert:vb,distanceRGBA_frag:_b,equirect_vert:xb,equirect_frag:yb,linedashed_vert:Sb,linedashed_frag:Mb,meshbasic_vert:Eb,meshbasic_frag:Tb,meshlambert_vert:bb,meshlambert_frag:Ab,meshmatcap_vert:Cb,meshmatcap_frag:Rb,meshnormal_vert:wb,meshnormal_frag:Db,meshphong_vert:Ub,meshphong_frag:Nb,meshphysical_vert:Lb,meshphysical_frag:Ob,meshtoon_vert:Pb,meshtoon_frag:zb,points_vert:Bb,points_frag:Ib,shadow_vert:Fb,shadow_frag:Hb,sprite_vert:Vb,sprite_frag:Gb},Pt={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ca={basic:{uniforms:si([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:si([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:si([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:si([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:si([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:si([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:si([Pt.points,Pt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:si([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:si([Pt.common,Pt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:si([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:si([Pt.sprite,Pt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:si([Pt.common,Pt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:si([Pt.lights,Pt.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ca.physical={uniforms:si([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Nc={r:0,b:0,g:0},ss=new ka,kb=new vn;function qb(r,e,i,s,l,u,d){const h=new Ye(0);let m=u===!0?0:1,v,g,p=null,_=0,M=null;function E(b){let A=b.isScene===!0?b.background:null;return A&&A.isTexture&&(A=(b.backgroundBlurriness>0?i:e).get(A)),A}function T(b){let A=!1;const P=E(b);P===null?x(h,m):P&&P.isColor&&(x(P,1),A=!0);const B=r.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(b,A){const P=E(A);P&&(P.isCubeTexture||P.mapping===Yc)?(g===void 0&&(g=new Ki(new Vl(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:Ao(ca.backgroundCube.uniforms),vertexShader:ca.backgroundCube.vertexShader,fragmentShader:ca.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(B,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),ss.copy(A.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.material.uniforms.envMap.value=P,g.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(ss)),g.material.toneMapped=Ie.getTransfer(P.colorSpace)!==We,(p!==P||_!==P.version||M!==r.toneMapping)&&(g.material.needsUpdate=!0,p=P,_=P.version,M=r.toneMapping),g.layers.enableAll(),b.unshift(g,g.geometry,g.material,0,0,null)):P&&P.isTexture&&(v===void 0&&(v=new Ki(new Gl(2,2),new da({name:"BackgroundMaterial",uniforms:Ao(ca.background.uniforms),vertexShader:ca.background.vertexShader,fragmentShader:ca.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(v)),v.material.uniforms.t2D.value=P,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.toneMapped=Ie.getTransfer(P.colorSpace)!==We,P.matrixAutoUpdate===!0&&P.updateMatrix(),v.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||_!==P.version||M!==r.toneMapping)&&(v.material.needsUpdate=!0,p=P,_=P.version,M=r.toneMapping),v.layers.enableAll(),b.unshift(v,v.geometry,v.material,0,0,null))}function x(b,A){b.getRGB(Nc,a2(r)),s.buffers.color.setClear(Nc.r,Nc.g,Nc.b,A,d)}function R(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return h},setClearColor:function(b,A=1){h.set(b),m=A,x(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(b){m=b,x(h,m)},render:T,addToRenderList:S,dispose:R}}function Xb(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,d=!1;function h(D,H,ot,et,pt){let ht=!1;const X=p(et,ot,H);u!==X&&(u=X,v(u.object)),ht=M(D,et,ot,pt),ht&&E(D,et,ot,pt),pt!==null&&e.update(pt,r.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,A(D,H,ot,et),pt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function m(){return r.createVertexArray()}function v(D){return r.bindVertexArray(D)}function g(D){return r.deleteVertexArray(D)}function p(D,H,ot){const et=ot.wireframe===!0;let pt=s[D.id];pt===void 0&&(pt={},s[D.id]=pt);let ht=pt[H.id];ht===void 0&&(ht={},pt[H.id]=ht);let X=ht[et];return X===void 0&&(X=_(m()),ht[et]=X),X}function _(D){const H=[],ot=[],et=[];for(let pt=0;pt<i;pt++)H[pt]=0,ot[pt]=0,et[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ot,attributeDivisors:et,object:D,attributes:{},index:null}}function M(D,H,ot,et){const pt=u.attributes,ht=H.attributes;let X=0;const Z=ot.getAttributes();for(const k in Z)if(Z[k].location>=0){const yt=pt[k];let qt=ht[k];if(qt===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(qt=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(qt=D.instanceColor)),yt===void 0||yt.attribute!==qt||qt&&yt.data!==qt.data)return!0;X++}return u.attributesNum!==X||u.index!==et}function E(D,H,ot,et){const pt={},ht=H.attributes;let X=0;const Z=ot.getAttributes();for(const k in Z)if(Z[k].location>=0){let yt=ht[k];yt===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor));const qt={};qt.attribute=yt,yt&&yt.data&&(qt.data=yt.data),pt[k]=qt,X++}u.attributes=pt,u.attributesNum=X,u.index=et}function T(){const D=u.newAttributes;for(let H=0,ot=D.length;H<ot;H++)D[H]=0}function S(D){x(D,0)}function x(D,H){const ot=u.newAttributes,et=u.enabledAttributes,pt=u.attributeDivisors;ot[D]=1,et[D]===0&&(r.enableVertexAttribArray(D),et[D]=1),pt[D]!==H&&(r.vertexAttribDivisor(D,H),pt[D]=H)}function R(){const D=u.newAttributes,H=u.enabledAttributes;for(let ot=0,et=H.length;ot<et;ot++)H[ot]!==D[ot]&&(r.disableVertexAttribArray(ot),H[ot]=0)}function b(D,H,ot,et,pt,ht,X){X===!0?r.vertexAttribIPointer(D,H,ot,pt,ht):r.vertexAttribPointer(D,H,ot,et,pt,ht)}function A(D,H,ot,et){T();const pt=et.attributes,ht=ot.getAttributes(),X=H.defaultAttributeValues;for(const Z in ht){const k=ht[Z];if(k.location>=0){let vt=pt[Z];if(vt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor)),vt!==void 0){const yt=vt.normalized,qt=vt.itemSize,se=e.get(vt);if(se===void 0)continue;const Ue=se.buffer,O=se.type,Q=se.bytesPerElement,gt=O===r.INT||O===r.UNSIGNED_INT||vt.gpuType===tm;if(vt.isInterleavedBufferAttribute){const ct=vt.data,Ct=ct.stride,Yt=vt.offset;if(ct.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)x(k.location+Lt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)S(k.location+Lt);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let Lt=0;Lt<k.locationSize;Lt++)b(k.location+Lt,qt/k.locationSize,O,yt,Ct*Q,(Yt+qt/k.locationSize*Lt)*Q,gt)}else{if(vt.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)x(k.location+ct,vt.meshPerAttribute);D.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ct=0;ct<k.locationSize;ct++)S(k.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let ct=0;ct<k.locationSize;ct++)b(k.location+ct,qt/k.locationSize,O,yt,qt*Q,qt/k.locationSize*ct*Q,gt)}}else if(X!==void 0){const yt=X[Z];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(k.location,yt);break;case 3:r.vertexAttrib3fv(k.location,yt);break;case 4:r.vertexAttrib4fv(k.location,yt);break;default:r.vertexAttrib1fv(k.location,yt)}}}}R()}function P(){F();for(const D in s){const H=s[D];for(const ot in H){const et=H[ot];for(const pt in et)g(et[pt].object),delete et[pt];delete H[ot]}delete s[D]}}function B(D){if(s[D.id]===void 0)return;const H=s[D.id];for(const ot in H){const et=H[ot];for(const pt in et)g(et[pt].object),delete et[pt];delete H[ot]}delete s[D.id]}function U(D){for(const H in s){const ot=s[H];if(ot[D.id]===void 0)continue;const et=ot[D.id];for(const pt in et)g(et[pt].object),delete et[pt];delete ot[D.id]}}function F(){L(),d=!0,u!==l&&(u=l,v(u.object))}function L(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:B,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:S,disableUnusedAttributes:R}}function Wb(r,e,i){let s;function l(v){s=v}function u(v,g){r.drawArrays(s,v,g),i.update(g,s,1)}function d(v,g,p){p!==0&&(r.drawArraysInstanced(s,v,g,p),i.update(g,s,p))}function h(v,g,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,g,0,p);let M=0;for(let E=0;E<p;E++)M+=g[E];i.update(M,s,1)}function m(v,g,p,_){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<v.length;E++)d(v[E],g[E],_[E]);else{M.multiDrawArraysInstancedWEBGL(s,v,0,g,0,_,0,p);let E=0;for(let T=0;T<p;T++)E+=g[T]*_[T];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Yb(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(U){return!(U!==Qi&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const F=U===Il&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Ga&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Fa&&!F)}function m(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const g=m(v);g!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",g,"instead."),v=g);const p=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=E>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:v,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:R,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:P,maxSamples:B}}function Zb(r){const e=this;let i=null,s=0,l=!1,u=!1;const d=new ls,h=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const M=p.length!==0||_||s!==0||l;return l=_,s=p.length,M},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(p,_){i=g(p,_,0)},this.setState=function(p,_,M){const E=p.clippingPlanes,T=p.clipIntersection,S=p.clipShadows,x=r.get(p);if(!l||E===null||E.length===0||u&&!S)u?g(null):v();else{const R=u?0:s,b=R*4;let A=x.clippingState||null;m.value=A,A=g(E,_,b,M);for(let P=0;P!==b;++P)A[P]=i[P];x.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function v(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(p,_,M,E){const T=p!==null?p.length:0;let S=null;if(T!==0){if(S=m.value,E!==!0||S===null){const x=M+T*4,R=_.matrixWorldInverse;h.getNormalMatrix(R),(S===null||S.length<x)&&(S=new Float32Array(x));for(let b=0,A=M;b!==T;++b,A+=4)d.copy(p[b]).applyMatrix4(R,h),d.normal.toArray(S,A),S[A+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function jb(r){let e=new WeakMap;function i(d,h){return h===Sp?d.mapping=Eo:h===Mp&&(d.mapping=To),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Sp||h===Mp)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new YM(m.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",l),i(v.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const vo=4,a_=[.125,.215,.35,.446,.526,.582],fs=20,ip=new f2,r_=new Ye;let ap=null,rp=0,sp=0,op=!1;const us=(1+Math.sqrt(5))/2,po=1/us,s_=[new at(-us,po,0),new at(us,po,0),new at(-po,0,us),new at(po,0,us),new at(0,us,-po),new at(0,us,po),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],Qb=new at;class o_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=Qb}=u;ap=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ap,rp,sp),this._renderer.xr.enabled=op,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Eo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ap=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Il,format:Qi,colorSpace:bo,depthBuffer:!1},l=l_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l_(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kb(u)),this._blurMaterial=Jb(u,e,i)}return l}_compileMaterial(e){const i=new Ki(this._lodPlanes[0],e);this._renderer.compile(i,ip)}_sceneToCubeUV(e,i,s,l,u){const m=new Fi(90,1,i,s),v=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,M=p.toneMapping;p.getClearColor(r_),p.toneMapping=wr,p.autoClear=!1;const E=new e2({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),T=new Ki(new Vl,E);let S=!1;const x=e.background;x?x.isColor&&(E.color.copy(x),e.background=null,S=!0):(E.color.copy(r_),S=!0);for(let R=0;R<6;R++){const b=R%3;b===0?(m.up.set(0,v[R],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+g[R],u.y,u.z)):b===1?(m.up.set(0,0,v[R]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+g[R],u.z)):(m.up.set(0,v[R],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+g[R]));const A=this._cubeSize;Lc(l,b*A,R>2?A:0,A,A),p.setRenderTarget(l),S&&p.render(T,m),p.render(e,m)}T.geometry.dispose(),T.material.dispose(),p.toneMapping=M,p.autoClear=_,e.background=x}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Eo||e.mapping===To;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=c_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new Ki(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;Lc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,ip)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=s_[(l-u-1)%s_.length];this._blur(e,u-1,u,d,h)}i.autoClear=s}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,h){const m=this._renderer,v=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,p=new Ki(this._lodPlanes[l],v),_=v.uniforms,M=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*fs-1),T=u/E,S=isFinite(u)?1+Math.floor(g*T):fs;S>fs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${fs}`);const x=[];let R=0;for(let U=0;U<fs;++U){const F=U/T,L=Math.exp(-F*F/2);x.push(L),U===0?R+=L:U<S&&(R+=2*L)}for(let U=0;U<x.length;U++)x[U]=x[U]/R;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=x,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:b}=this;_.dTheta.value=E,_.mipInt.value=b-s;const A=this._sizeLods[l],P=3*A*(l>b-vo?l-b+vo:0),B=4*(this._cubeSize-A);Lc(i,P,B,3*A,2*A),m.setRenderTarget(i),m.render(p,ip)}}function Kb(r){const e=[],i=[],s=[];let l=r;const u=r-vo+1+a_.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>r-vo?m=a_[d-r+vo-1]:d===0&&(m=0),s.push(m);const v=1/(h-2),g=-v,p=1+v,_=[g,g,p,g,p,p,g,g,p,p,g,p],M=6,E=6,T=3,S=2,x=1,R=new Float32Array(T*E*M),b=new Float32Array(S*E*M),A=new Float32Array(x*E*M);for(let B=0;B<M;B++){const U=B%3*2/3-1,F=B>2?0:-1,L=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];R.set(L,T*E*B),b.set(_,S*E*B);const D=[B,B,B,B,B,B];A.set(D,x*E*B)}const P=new Ur;P.setAttribute("position",new ha(R,T)),P.setAttribute("uv",new ha(b,S)),P.setAttribute("faceIndex",new ha(A,x)),e.push(P),l>vo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function l_(r,e,i){const s=new ds(r,e,i);return s.texture.mapping=Yc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Lc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function Jb(r,e,i){const s=new Float32Array(fs),l=new at(0,1,0);return new da({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fm(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function u_(){return new da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fm(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function c_(){return new da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function fm(){return`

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
	`}function $b(r){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,v=m===Sp||m===Mp,g=m===Eo||m===To;if(v||g){let p=e.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new o_(r)),p=v?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return v&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new o_(r)),p=v?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function l(h){let m=0;const v=6;for(let g=0;g<v;g++)h[g]!==void 0&&m++;return m===v}function u(h){const m=h.target;m.removeEventListener("dispose",u);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function t3(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Vc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function e3(r,e,i,s){const l={},u=new WeakMap;function d(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const M=u.get(_);M&&(e.remove(M),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(p,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(p){const _=p.attributes;for(const M in _)e.update(_[M],r.ARRAY_BUFFER)}function v(p){const _=[],M=p.index,E=p.attributes.position;let T=0;if(M!==null){const R=M.array;T=M.version;for(let b=0,A=R.length;b<A;b+=3){const P=R[b+0],B=R[b+1],U=R[b+2];_.push(P,B,B,U,U,P)}}else if(E!==void 0){const R=E.array;T=E.version;for(let b=0,A=R.length/3-1;b<A;b+=3){const P=b+0,B=b+1,U=b+2;_.push(P,B,B,U,U,P)}}else return;const S=new(K_(_)?i2:n2)(_,1);S.version=T;const x=u.get(p);x&&e.remove(x),u.set(p,S)}function g(p){const _=u.get(p);if(_){const M=p.index;M!==null&&_.version<M.version&&v(p)}else v(p);return u.get(p)}return{get:h,update:m,getWireframeAttribute:g}}function n3(r,e,i){let s;function l(_){s=_}let u,d;function h(_){u=_.type,d=_.bytesPerElement}function m(_,M){r.drawElements(s,M,u,_*d),i.update(M,s,1)}function v(_,M,E){E!==0&&(r.drawElementsInstanced(s,M,u,_*d,E),i.update(M,s,E))}function g(_,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,_,0,E);let S=0;for(let x=0;x<E;x++)S+=M[x];i.update(S,s,1)}function p(_,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<_.length;x++)v(_[x]/d,M[x],T[x]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,u,_,0,T,0,E);let x=0;for(let R=0;R<E;R++)x+=M[R]*T[R];i.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=v,this.renderMultiDraw=g,this.renderMultiDrawInstances=p}function i3(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(u/3);break;case r.LINES:i.lines+=h*(u/2);break;case r.LINE_STRIP:i.lines+=h*(u-1);break;case r.LINE_LOOP:i.lines+=h*u;break;case r.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function a3(r,e,i){const s=new WeakMap,l=new hn;function u(d,h,m){const v=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=g!==void 0?g.length:0;let _=s.get(h);if(_===void 0||_.count!==p){let D=function(){F.dispose(),s.delete(h),h.removeEventListener("dispose",D)};var M=D;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],b=h.morphAttributes.color||[];let A=0;E===!0&&(A=1),T===!0&&(A=2),S===!0&&(A=3);let P=h.attributes.position.count*A,B=1;P>e.maxTextureSize&&(B=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const U=new Float32Array(P*B*4*p),F=new J_(U,P,B,p);F.type=Fa,F.needsUpdate=!0;const L=A*4;for(let H=0;H<p;H++){const ot=x[H],et=R[H],pt=b[H],ht=P*B*4*H;for(let X=0;X<ot.count;X++){const Z=X*L;E===!0&&(l.fromBufferAttribute(ot,X),U[ht+Z+0]=l.x,U[ht+Z+1]=l.y,U[ht+Z+2]=l.z,U[ht+Z+3]=0),T===!0&&(l.fromBufferAttribute(et,X),U[ht+Z+4]=l.x,U[ht+Z+5]=l.y,U[ht+Z+6]=l.z,U[ht+Z+7]=0),S===!0&&(l.fromBufferAttribute(pt,X),U[ht+Z+8]=l.x,U[ht+Z+9]=l.y,U[ht+Z+10]=l.z,U[ht+Z+11]=pt.itemSize===4?l.w:1)}}_={count:p,texture:F,size:new _e(P,B)},s.set(h,_),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let E=0;for(let S=0;S<v.length;S++)E+=v[S];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",T),m.getUniforms().setValue(r,"morphTargetInfluences",v)}m.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:u}}function r3(r,e,i,s){let l=new WeakMap;function u(m){const v=s.render.frame,g=m.geometry,p=e.get(m,g);if(l.get(p)!==v&&(e.update(p),l.set(p,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==v&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,v))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==v&&(_.update(),l.set(_,v))}return p}function d(){l=new WeakMap}function h(m){const v=m.target;v.removeEventListener("dispose",h),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:u,dispose:d}}const d2=new In,f_=new c2(1,1),p2=new J_,m2=new wM,g2=new s2,h_=[],d_=[],p_=new Float32Array(16),m_=new Float32Array(9),g_=new Float32Array(4);function wo(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=h_[l];if(u===void 0&&(u=new Float32Array(l),h_[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,r[d].toArray(u,h)}return u}function Rn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function wn(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function jc(r,e){let i=d_[e];i===void 0&&(i=new Int32Array(e),d_[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function s3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function o3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;r.uniform2fv(this.addr,e),wn(i,e)}}function l3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Rn(i,e))return;r.uniform3fv(this.addr,e),wn(i,e)}}function u3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;r.uniform4fv(this.addr,e),wn(i,e)}}function c3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),wn(i,e)}else{if(Rn(i,s))return;g_.set(s),r.uniformMatrix2fv(this.addr,!1,g_),wn(i,s)}}function f3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),wn(i,e)}else{if(Rn(i,s))return;m_.set(s),r.uniformMatrix3fv(this.addr,!1,m_),wn(i,s)}}function h3(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Rn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),wn(i,e)}else{if(Rn(i,s))return;p_.set(s),r.uniformMatrix4fv(this.addr,!1,p_),wn(i,s)}}function d3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function p3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;r.uniform2iv(this.addr,e),wn(i,e)}}function m3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Rn(i,e))return;r.uniform3iv(this.addr,e),wn(i,e)}}function g3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;r.uniform4iv(this.addr,e),wn(i,e)}}function v3(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function _3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Rn(i,e))return;r.uniform2uiv(this.addr,e),wn(i,e)}}function x3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Rn(i,e))return;r.uniform3uiv(this.addr,e),wn(i,e)}}function y3(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Rn(i,e))return;r.uniform4uiv(this.addr,e),wn(i,e)}}function S3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?(f_.compareFunction=Q_,u=f_):u=d2,i.setTexture2D(e||u,l)}function M3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||m2,l)}function E3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||g2,l)}function T3(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||p2,l)}function b3(r){switch(r){case 5126:return s3;case 35664:return o3;case 35665:return l3;case 35666:return u3;case 35674:return c3;case 35675:return f3;case 35676:return h3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return v3;case 36294:return _3;case 36295:return x3;case 36296:return y3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return E3;case 36289:case 36303:case 36311:case 36292:return T3}}function A3(r,e){r.uniform1fv(this.addr,e)}function C3(r,e){const i=wo(e,this.size,2);r.uniform2fv(this.addr,i)}function R3(r,e){const i=wo(e,this.size,3);r.uniform3fv(this.addr,i)}function w3(r,e){const i=wo(e,this.size,4);r.uniform4fv(this.addr,i)}function D3(r,e){const i=wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function U3(r,e){const i=wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function N3(r,e){const i=wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function L3(r,e){r.uniform1iv(this.addr,e)}function O3(r,e){r.uniform2iv(this.addr,e)}function P3(r,e){r.uniform3iv(this.addr,e)}function z3(r,e){r.uniform4iv(this.addr,e)}function B3(r,e){r.uniform1uiv(this.addr,e)}function I3(r,e){r.uniform2uiv(this.addr,e)}function F3(r,e){r.uniform3uiv(this.addr,e)}function H3(r,e){r.uniform4uiv(this.addr,e)}function V3(r,e,i){const s=this.cache,l=e.length,u=jc(i,l);Rn(s,u)||(r.uniform1iv(this.addr,u),wn(s,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||d2,u[d])}function G3(r,e,i){const s=this.cache,l=e.length,u=jc(i,l);Rn(s,u)||(r.uniform1iv(this.addr,u),wn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||m2,u[d])}function k3(r,e,i){const s=this.cache,l=e.length,u=jc(i,l);Rn(s,u)||(r.uniform1iv(this.addr,u),wn(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||g2,u[d])}function q3(r,e,i){const s=this.cache,l=e.length,u=jc(i,l);Rn(s,u)||(r.uniform1iv(this.addr,u),wn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||p2,u[d])}function X3(r){switch(r){case 5126:return A3;case 35664:return C3;case 35665:return R3;case 35666:return w3;case 35674:return D3;case 35675:return U3;case 35676:return N3;case 5124:case 35670:return L3;case 35667:case 35671:return O3;case 35668:case 35672:return P3;case 35669:case 35673:return z3;case 5125:return B3;case 36294:return I3;case 36295:return F3;case 36296:return H3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return G3;case 35680:case 36300:case 36308:case 36293:return k3;case 36289:case 36303:case 36311:case 36292:return q3}}class W3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=b3(i.type)}}class Y3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=X3(i.type)}}class Z3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function v_(r,e){r.seq.push(e),r.map[e.id]=e}function j3(r,e,i){const s=r.name,l=s.length;for(lp.lastIndex=0;;){const u=lp.exec(s),d=lp.lastIndex;let h=u[1];const m=u[2]==="]",v=u[3];if(m&&(h=h|0),v===void 0||v==="["&&d+2===l){v_(i,v===void 0?new W3(h,r,e):new Y3(h,r,e));break}else{let p=i.map[h];p===void 0&&(p=new Z3(h),v_(i,p)),i=p}}}class Gc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);j3(u,d,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function __(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const Q3=37297;let K3=0;function J3(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const x_=new ge;function $3(r){Ie._getMatrix(x_,Ie.workingColorSpace,r);const e=`mat3( ${x_.elements.map(i=>i.toFixed(4))} )`;switch(Ie.getTransfer(r)){case kc:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function y_(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+J3(r.getShaderSource(e),d)}else return l}function tA(r,e){const i=$3(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function eA(r,e){let i;switch(e){case FS:i="Linear";break;case HS:i="Reinhard";break;case VS:i="Cineon";break;case GS:i="ACESFilmic";break;case qS:i="AgX";break;case XS:i="Neutral";break;case kS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new at;function nA(){Ie.getLuminanceCoefficients(Oc);const r=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function aA(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function rA(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),d=u.name;let h=1;u.type===r.FLOAT_MAT2&&(h=2),u.type===r.FLOAT_MAT3&&(h=3),u.type===r.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:r.getAttribLocation(e,d),locationSize:h}}return i}function Rl(r){return r!==""}function S_(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function M_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kp(r){return r.replace(sA,lA)}const oA=new Map;function lA(r,e){let i=ve[e];if(i===void 0){const s=oA.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Kp(i)}const uA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E_(r){return r.replace(uA,cA)}function cA(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function T_(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function fA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===B_?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===_S?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ba&&(e="SHADOWMAP_TYPE_VSM"),e}function hA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Eo:case To:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function pA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case I_:e="ENVMAP_BLENDING_MULTIPLY";break;case BS:e="ENVMAP_BLENDING_MIX";break;case IS:e="ENVMAP_BLENDING_ADD";break}return e}function mA(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function gA(r,e,i,s){const l=r.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=fA(i),v=hA(i),g=dA(i),p=pA(i),_=mA(i),M=iA(i),E=aA(u),T=l.createProgram();let S,x,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Rl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Rl).join(`
`),x.length>0&&(x+=`
`)):(S=[T_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),x=[T_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==wr?"#define TONE_MAPPING":"",i.toneMapping!==wr?ve.tonemapping_pars_fragment:"",i.toneMapping!==wr?eA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,tA("linearToOutputTexel",i.outputColorSpace),nA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Rl).join(`
`)),d=Kp(d),d=S_(d,i),d=M_(d,i),h=Kp(h),h=S_(h,i),h=M_(h,i),d=E_(d),h=E_(h),i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===P1?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===P1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const b=R+S+d,A=R+x+h,P=__(l,l.VERTEX_SHADER,b),B=__(l,l.FRAGMENT_SHADER,A);l.attachShader(T,P),l.attachShader(T,B),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function U(H){if(r.debug.checkShaderErrors){const ot=l.getProgramInfoLog(T).trim(),et=l.getShaderInfoLog(P).trim(),pt=l.getShaderInfoLog(B).trim();let ht=!0,X=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ht=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,P,B);else{const Z=y_(l,P,"vertex"),k=y_(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ot+`
`+Z+`
`+k)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(et===""||pt==="")&&(X=!1);X&&(H.diagnostics={runnable:ht,programLog:ot,vertexShader:{log:et,prefix:S},fragmentShader:{log:pt,prefix:x}})}l.deleteShader(P),l.deleteShader(B),F=new Gc(l,T),L=rA(l,T)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let L;this.getAttributes=function(){return L===void 0&&U(this),L};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(T,Q3)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=K3++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=P,this.fragmentShader=B,this}let vA=0;class _A{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new xA(e),i.set(e,s)),s}}class xA{constructor(e){this.id=vA++,this.code=e,this.usedTimes=0}}function yA(r,e,i,s,l,u,d){const h=new $_,m=new _A,v=new Set,g=[],p=l.logarithmicDepthBuffer,_=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(L){return v.add(L),L===0?"uv":`uv${L}`}function S(L,D,H,ot,et){const pt=ot.fog,ht=et.geometry,X=L.isMeshStandardMaterial?ot.environment:null,Z=(L.isMeshStandardMaterial?i:e).get(L.envMap||X),k=Z&&Z.mapping===Yc?Z.image.height:null,vt=E[L.type];L.precision!==null&&(M=l.getMaxPrecision(L.precision),M!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",M,"instead."));const yt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,qt=yt!==void 0?yt.length:0;let se=0;ht.morphAttributes.position!==void 0&&(se=1),ht.morphAttributes.normal!==void 0&&(se=2),ht.morphAttributes.color!==void 0&&(se=3);let Ue,O,Q,gt;if(vt){const Ne=ca[vt];Ue=Ne.vertexShader,O=Ne.fragmentShader}else Ue=L.vertexShader,O=L.fragmentShader,m.update(L),Q=m.getVertexShaderID(L),gt=m.getFragmentShaderID(L);const ct=r.getRenderTarget(),Ct=r.state.buffers.depth.getReversed(),Yt=et.isInstancedMesh===!0,Lt=et.isBatchedMesh===!0,wt=!!L.map,Gt=!!L.matcap,le=!!Z,G=!!L.aoMap,Tn=!!L.lightMap,ue=!!L.bumpMap,te=!!L.normalMap,Ut=!!L.displacementMap,Ae=!!L.emissiveMap,jt=!!L.metalnessMap,z=!!L.roughnessMap,w=L.anisotropy>0,nt=L.clearcoat>0,_t=L.dispersion>0,St=L.iridescence>0,mt=L.sheen>0,Qt=L.transmission>0,zt=w&&!!L.anisotropyMap,Ft=nt&&!!L.clearcoatMap,Me=nt&&!!L.clearcoatNormalMap,bt=nt&&!!L.clearcoatRoughnessMap,Wt=St&&!!L.iridescenceMap,ne=St&&!!L.iridescenceThicknessMap,ae=mt&&!!L.sheenColorMap,Xt=mt&&!!L.sheenRoughnessMap,ye=!!L.specularMap,fe=!!L.specularColorMap,qe=!!L.specularIntensityMap,q=Qt&&!!L.transmissionMap,Ht=Qt&&!!L.thicknessMap,ut=!!L.gradientMap,xt=!!L.alphaMap,Bt=L.alphaTest>0,Vt=!!L.alphaHash,ce=!!L.extensions;let rn=wr;L.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(rn=r.toneMapping);const Dn={shaderID:vt,shaderType:L.type,shaderName:L.name,vertexShader:Ue,fragmentShader:O,defines:L.defines,customVertexShaderID:Q,customFragmentShaderID:gt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:M,batching:Lt,batchingColor:Lt&&et._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&et.instanceColor!==null,instancingMorph:Yt&&et.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:bo,alphaToCoverage:!!L.alphaToCoverage,map:wt,matcap:Gt,envMap:le,envMapMode:le&&Z.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:Tn,bumpMap:ue,normalMap:te,displacementMap:_&&Ut,emissiveMap:Ae,normalMapObjectSpace:te&&L.normalMapType===QS,normalMapTangentSpace:te&&L.normalMapType===jS,metalnessMap:jt,roughnessMap:z,anisotropy:w,anisotropyMap:zt,clearcoat:nt,clearcoatMap:Ft,clearcoatNormalMap:Me,clearcoatRoughnessMap:bt,dispersion:_t,iridescence:St,iridescenceMap:Wt,iridescenceThicknessMap:ne,sheen:mt,sheenColorMap:ae,sheenRoughnessMap:Xt,specularMap:ye,specularColorMap:fe,specularIntensityMap:qe,transmission:Qt,transmissionMap:q,thicknessMap:Ht,gradientMap:ut,opaque:L.transparent===!1&&L.blending===yo&&L.alphaToCoverage===!1,alphaMap:xt,alphaTest:Bt,alphaHash:Vt,combine:L.combine,mapUv:wt&&T(L.map.channel),aoMapUv:G&&T(L.aoMap.channel),lightMapUv:Tn&&T(L.lightMap.channel),bumpMapUv:ue&&T(L.bumpMap.channel),normalMapUv:te&&T(L.normalMap.channel),displacementMapUv:Ut&&T(L.displacementMap.channel),emissiveMapUv:Ae&&T(L.emissiveMap.channel),metalnessMapUv:jt&&T(L.metalnessMap.channel),roughnessMapUv:z&&T(L.roughnessMap.channel),anisotropyMapUv:zt&&T(L.anisotropyMap.channel),clearcoatMapUv:Ft&&T(L.clearcoatMap.channel),clearcoatNormalMapUv:Me&&T(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&T(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&T(L.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(L.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(L.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&T(L.sheenRoughnessMap.channel),specularMapUv:ye&&T(L.specularMap.channel),specularColorMapUv:fe&&T(L.specularColorMap.channel),specularIntensityMapUv:qe&&T(L.specularIntensityMap.channel),transmissionMapUv:q&&T(L.transmissionMap.channel),thicknessMapUv:Ht&&T(L.thicknessMap.channel),alphaMapUv:xt&&T(L.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(te||w),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ht.attributes.uv&&(wt||xt),fog:!!pt,useFog:L.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Ct,skinning:et.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:se,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:L.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:rn,decodeVideoTexture:wt&&L.map.isVideoTexture===!0&&Ie.getTransfer(L.map.colorSpace)===We,decodeVideoTextureEmissive:Ae&&L.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(L.emissiveMap.colorSpace)===We,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===fa,flipSided:L.side===pi,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ce&&L.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&L.extensions.multiDraw===!0||Lt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return Dn.vertexUv1s=v.has(1),Dn.vertexUv2s=v.has(2),Dn.vertexUv3s=v.has(3),v.clear(),Dn}function x(L){const D=[];if(L.shaderID?D.push(L.shaderID):(D.push(L.customVertexShaderID),D.push(L.customFragmentShaderID)),L.defines!==void 0)for(const H in L.defines)D.push(H),D.push(L.defines[H]);return L.isRawShaderMaterial===!1&&(R(D,L),b(D,L),D.push(r.outputColorSpace)),D.push(L.customProgramCacheKey),D.join()}function R(L,D){L.push(D.precision),L.push(D.outputColorSpace),L.push(D.envMapMode),L.push(D.envMapCubeUVHeight),L.push(D.mapUv),L.push(D.alphaMapUv),L.push(D.lightMapUv),L.push(D.aoMapUv),L.push(D.bumpMapUv),L.push(D.normalMapUv),L.push(D.displacementMapUv),L.push(D.emissiveMapUv),L.push(D.metalnessMapUv),L.push(D.roughnessMapUv),L.push(D.anisotropyMapUv),L.push(D.clearcoatMapUv),L.push(D.clearcoatNormalMapUv),L.push(D.clearcoatRoughnessMapUv),L.push(D.iridescenceMapUv),L.push(D.iridescenceThicknessMapUv),L.push(D.sheenColorMapUv),L.push(D.sheenRoughnessMapUv),L.push(D.specularMapUv),L.push(D.specularColorMapUv),L.push(D.specularIntensityMapUv),L.push(D.transmissionMapUv),L.push(D.thicknessMapUv),L.push(D.combine),L.push(D.fogExp2),L.push(D.sizeAttenuation),L.push(D.morphTargetsCount),L.push(D.morphAttributeCount),L.push(D.numDirLights),L.push(D.numPointLights),L.push(D.numSpotLights),L.push(D.numSpotLightMaps),L.push(D.numHemiLights),L.push(D.numRectAreaLights),L.push(D.numDirLightShadows),L.push(D.numPointLightShadows),L.push(D.numSpotLightShadows),L.push(D.numSpotLightShadowsWithMaps),L.push(D.numLightProbes),L.push(D.shadowMapType),L.push(D.toneMapping),L.push(D.numClippingPlanes),L.push(D.numClipIntersection),L.push(D.depthPacking)}function b(L,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),L.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reverseDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),L.push(h.mask)}function A(L){const D=E[L.type];let H;if(D){const ot=ca[D];H=kM.clone(ot.uniforms)}else H=L.uniforms;return H}function P(L,D){let H;for(let ot=0,et=g.length;ot<et;ot++){const pt=g[ot];if(pt.cacheKey===D){H=pt,++H.usedTimes;break}}return H===void 0&&(H=new gA(r,D,L,u),g.push(H)),H}function B(L){if(--L.usedTimes===0){const D=g.indexOf(L);g[D]=g[g.length-1],g.pop(),L.destroy()}}function U(L){m.remove(L)}function F(){m.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:A,acquireProgram:P,releaseProgram:B,releaseShaderCache:U,programs:g,dispose:F}}function SA(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function MA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function b_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function A_(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(p,_,M,E,T,S){let x=r[e];return x===void 0?(x={id:p.id,object:p,geometry:_,material:M,groupOrder:E,renderOrder:p.renderOrder,z:T,group:S},r[e]=x):(x.id=p.id,x.object=p,x.geometry=_,x.material=M,x.groupOrder=E,x.renderOrder=p.renderOrder,x.z=T,x.group=S),e++,x}function h(p,_,M,E,T,S){const x=d(p,_,M,E,T,S);M.transmission>0?s.push(x):M.transparent===!0?l.push(x):i.push(x)}function m(p,_,M,E,T,S){const x=d(p,_,M,E,T,S);M.transmission>0?s.unshift(x):M.transparent===!0?l.unshift(x):i.unshift(x)}function v(p,_){i.length>1&&i.sort(p||MA),s.length>1&&s.sort(_||b_),l.length>1&&l.sort(_||b_)}function g(){for(let p=e,_=r.length;p<_;p++){const M=r[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:h,unshift:m,finish:g,sort:v}}function EA(){let r=new WeakMap;function e(s,l){const u=r.get(s);let d;return u===void 0?(d=new A_,r.set(s,[d])):l>=u.length?(d=new A_,u.push(d)):d=u[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function TA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ye};break;case"SpotLight":i={position:new at,direction:new at,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new at,halfWidth:new at,halfHeight:new at};break}return r[e.id]=i,i}}}function bA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let AA=0;function CA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function RA(r){const e=new TA,i=bA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new at);const l=new at,u=new vn,d=new vn;function h(v){let g=0,p=0,_=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let M=0,E=0,T=0,S=0,x=0,R=0,b=0,A=0,P=0,B=0,U=0;v.sort(CA);for(let L=0,D=v.length;L<D;L++){const H=v[L],ot=H.color,et=H.intensity,pt=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=ot.r*et,p+=ot.g*et,_+=ot.b*et;else if(H.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(H.sh.coefficients[X],et);U++}else if(H.isDirectionalLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Z=H.shadow,k=i.get(H);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,s.directionalShadow[M]=k,s.directionalShadowMap[M]=ht,s.directionalShadowMatrix[M]=H.shadow.matrix,R++}s.directional[M]=X,M++}else if(H.isSpotLight){const X=e.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(ot).multiplyScalar(et),X.distance=pt,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,s.spot[T]=X;const Z=H.shadow;if(H.map&&(s.spotLightMap[P]=H.map,P++,Z.updateMatrices(H),H.castShadow&&B++),s.spotLightMatrix[T]=Z.matrix,H.castShadow){const k=i.get(H);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,s.spotShadow[T]=k,s.spotShadowMap[T]=ht,A++}T++}else if(H.isRectAreaLight){const X=e.get(H);X.color.copy(ot).multiplyScalar(et),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=X,S++}else if(H.isPointLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){const Z=H.shadow,k=i.get(H);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,s.pointShadow[E]=k,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=H.shadow.matrix,b++}s.point[E]=X,E++}else if(H.isHemisphereLight){const X=e.get(H);X.skyColor.copy(H.color).multiplyScalar(et),X.groundColor.copy(H.groundColor).multiplyScalar(et),s.hemi[x]=X,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=p,s.ambient[2]=_;const F=s.hash;(F.directionalLength!==M||F.pointLength!==E||F.spotLength!==T||F.rectAreaLength!==S||F.hemiLength!==x||F.numDirectionalShadows!==R||F.numPointShadows!==b||F.numSpotShadows!==A||F.numSpotMaps!==P||F.numLightProbes!==U)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=A+P-B,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=U,F.directionalLength=M,F.pointLength=E,F.spotLength=T,F.rectAreaLength=S,F.hemiLength=x,F.numDirectionalShadows=R,F.numPointShadows=b,F.numSpotShadows=A,F.numSpotMaps=P,F.numLightProbes=U,s.version=AA++)}function m(v,g){let p=0,_=0,M=0,E=0,T=0;const S=g.matrixWorldInverse;for(let x=0,R=v.length;x<R;x++){const b=v[x];if(b.isDirectionalLight){const A=s.directional[p];A.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(S),p++}else if(b.isSpotLight){const A=s.spot[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(S),M++}else if(b.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(S),d.identity(),u.copy(b.matrixWorld),u.premultiply(S),d.extractRotation(u),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),E++}else if(b.isPointLight){const A=s.point[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(S),_++}else if(b.isHemisphereLight){const A=s.hemi[T];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(S),T++}}}return{setup:h,setupView:m,state:s}}function C_(r){const e=new RA(r),i=[],s=[];function l(g){v.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function d(g){s.push(g)}function h(){e.setup(i)}function m(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:v,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:d}}function wA(r){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new C_(r),e.set(l,[h])):u>=d.length?(h=new C_(r),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const DA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UA=`uniform sampler2D shadow_pass;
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
}`;function NA(r,e,i){let s=new l2;const l=new _e,u=new _e,d=new hn,h=new tE({depthPacking:ZS}),m=new eE,v={},g=i.maxTextureSize,p={[Dr]:pi,[pi]:Dr,[fa]:fa},_=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:DA,fragmentShader:UA}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ur;E.setAttribute("position",new ha(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ki(E,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B_;let x=this.type;this.render=function(B,U,F){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const L=r.getRenderTarget(),D=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),ot=r.state;ot.setBlending(Rr),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const et=x!==Ba&&this.type===Ba,pt=x===Ba&&this.type!==Ba;for(let ht=0,X=B.length;ht<X;ht++){const Z=B[ht],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const vt=k.getFrameExtents();if(l.multiply(vt),u.copy(k.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/vt.x),l.x=u.x*vt.x,k.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/vt.y),l.y=u.y*vt.y,k.mapSize.y=u.y)),k.map===null||et===!0||pt===!0){const qt=this.type!==Ba?{minFilter:Ai,magFilter:Ai}:{};k.map!==null&&k.map.dispose(),k.map=new ds(l.x,l.y,qt),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const yt=k.getViewportCount();for(let qt=0;qt<yt;qt++){const se=k.getViewport(qt);d.set(u.x*se.x,u.y*se.y,u.x*se.z,u.y*se.w),ot.viewport(d),k.updateMatrices(Z,qt),s=k.getFrustum(),A(U,F,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Ba&&R(k,F),k.needsUpdate=!1}x=this.type,S.needsUpdate=!1,r.setRenderTarget(L,D,H)};function R(B,U){const F=e.update(T);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ds(l.x,l.y)),_.uniforms.shadow_pass.value=B.map.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(U,null,F,_,T,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(U,null,F,M,T,null)}function b(B,U,F,L){let D=null;const H=F.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)D=H;else if(D=F.isPointLight===!0?m:h,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const ot=D.uuid,et=U.uuid;let pt=v[ot];pt===void 0&&(pt={},v[ot]=pt);let ht=pt[et];ht===void 0&&(ht=D.clone(),pt[et]=ht,U.addEventListener("dispose",P)),D=ht}if(D.visible=U.visible,D.wireframe=U.wireframe,L===Ba?D.side=U.shadowSide!==null?U.shadowSide:U.side:D.side=U.shadowSide!==null?U.shadowSide:p[U.side],D.alphaMap=U.alphaMap,D.alphaTest=U.alphaTest,D.map=U.map,D.clipShadows=U.clipShadows,D.clippingPlanes=U.clippingPlanes,D.clipIntersection=U.clipIntersection,D.displacementMap=U.displacementMap,D.displacementScale=U.displacementScale,D.displacementBias=U.displacementBias,D.wireframeLinewidth=U.wireframeLinewidth,D.linewidth=U.linewidth,F.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const ot=r.properties.get(D);ot.light=F}return D}function A(B,U,F,L,D){if(B.visible===!1)return;if(B.layers.test(U.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&D===Ba)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,B.matrixWorld);const et=e.update(B),pt=B.material;if(Array.isArray(pt)){const ht=et.groups;for(let X=0,Z=ht.length;X<Z;X++){const k=ht[X],vt=pt[k.materialIndex];if(vt&&vt.visible){const yt=b(B,vt,L,D);B.onBeforeShadow(r,B,U,F,et,yt,k),r.renderBufferDirect(F,null,et,yt,B,k),B.onAfterShadow(r,B,U,F,et,yt,k)}}}else if(pt.visible){const ht=b(B,pt,L,D);B.onBeforeShadow(r,B,U,F,et,ht,null),r.renderBufferDirect(F,null,et,ht,B,null),B.onAfterShadow(r,B,U,F,et,ht,null)}}const ot=B.children;for(let et=0,pt=ot.length;et<pt;et++)A(ot[et],U,F,L,D)}function P(B){B.target.removeEventListener("dispose",P);for(const F in v){const L=v[F],D=B.target.uuid;D in L&&(L[D].dispose(),delete L[D])}}}const LA={[pp]:mp,[gp]:xp,[vp]:yp,[Mo]:_p,[mp]:pp,[xp]:gp,[yp]:vp,[_p]:Mo};function OA(r,e){function i(){let q=!1;const Ht=new hn;let ut=null;const xt=new hn(0,0,0,0);return{setMask:function(Bt){ut!==Bt&&!q&&(r.colorMask(Bt,Bt,Bt,Bt),ut=Bt)},setLocked:function(Bt){q=Bt},setClear:function(Bt,Vt,ce,rn,Dn){Dn===!0&&(Bt*=rn,Vt*=rn,ce*=rn),Ht.set(Bt,Vt,ce,rn),xt.equals(Ht)===!1&&(r.clearColor(Bt,Vt,ce,rn),xt.copy(Ht))},reset:function(){q=!1,ut=null,xt.set(-1,0,0,0)}}}function s(){let q=!1,Ht=!1,ut=null,xt=null,Bt=null;return{setReversed:function(Vt){if(Ht!==Vt){const ce=e.get("EXT_clip_control");Vt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Ht=Vt;const rn=Bt;Bt=null,this.setClear(rn)}},getReversed:function(){return Ht},setTest:function(Vt){Vt?ct(r.DEPTH_TEST):Ct(r.DEPTH_TEST)},setMask:function(Vt){ut!==Vt&&!q&&(r.depthMask(Vt),ut=Vt)},setFunc:function(Vt){if(Ht&&(Vt=LA[Vt]),xt!==Vt){switch(Vt){case pp:r.depthFunc(r.NEVER);break;case mp:r.depthFunc(r.ALWAYS);break;case gp:r.depthFunc(r.LESS);break;case Mo:r.depthFunc(r.LEQUAL);break;case vp:r.depthFunc(r.EQUAL);break;case _p:r.depthFunc(r.GEQUAL);break;case xp:r.depthFunc(r.GREATER);break;case yp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=Vt}},setLocked:function(Vt){q=Vt},setClear:function(Vt){Bt!==Vt&&(Ht&&(Vt=1-Vt),r.clearDepth(Vt),Bt=Vt)},reset:function(){q=!1,ut=null,xt=null,Bt=null,Ht=!1}}}function l(){let q=!1,Ht=null,ut=null,xt=null,Bt=null,Vt=null,ce=null,rn=null,Dn=null;return{setTest:function(Ne){q||(Ne?ct(r.STENCIL_TEST):Ct(r.STENCIL_TEST))},setMask:function(Ne){Ht!==Ne&&!q&&(r.stencilMask(Ne),Ht=Ne)},setFunc:function(Ne,en,Un){(ut!==Ne||xt!==en||Bt!==Un)&&(r.stencilFunc(Ne,en,Un),ut=Ne,xt=en,Bt=Un)},setOp:function(Ne,en,Un){(Vt!==Ne||ce!==en||rn!==Un)&&(r.stencilOp(Ne,en,Un),Vt=Ne,ce=en,rn=Un)},setLocked:function(Ne){q=Ne},setClear:function(Ne){Dn!==Ne&&(r.clearStencil(Ne),Dn=Ne)},reset:function(){q=!1,Ht=null,ut=null,xt=null,Bt=null,Vt=null,ce=null,rn=null,Dn=null}}}const u=new i,d=new s,h=new l,m=new WeakMap,v=new WeakMap;let g={},p={},_=new WeakMap,M=[],E=null,T=!1,S=null,x=null,R=null,b=null,A=null,P=null,B=null,U=new Ye(0,0,0),F=0,L=!1,D=null,H=null,ot=null,et=null,pt=null;const ht=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=Z>=2);let vt=null,yt={};const qt=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),Ue=new hn().fromArray(qt),O=new hn().fromArray(se);function Q(q,Ht,ut,xt){const Bt=new Uint8Array(4),Vt=r.createTexture();r.bindTexture(q,Vt),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ce=0;ce<ut;ce++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Ht,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,Bt):r.texImage2D(Ht+ce,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Bt);return Vt}const gt={};gt[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ct(r.DEPTH_TEST),d.setFunc(Mo),ue(!1),te(w1),ct(r.CULL_FACE),G(Rr);function ct(q){g[q]!==!0&&(r.enable(q),g[q]=!0)}function Ct(q){g[q]!==!1&&(r.disable(q),g[q]=!1)}function Yt(q,Ht){return p[q]!==Ht?(r.bindFramebuffer(q,Ht),p[q]=Ht,q===r.DRAW_FRAMEBUFFER&&(p[r.FRAMEBUFFER]=Ht),q===r.FRAMEBUFFER&&(p[r.DRAW_FRAMEBUFFER]=Ht),!0):!1}function Lt(q,Ht){let ut=M,xt=!1;if(q){ut=_.get(Ht),ut===void 0&&(ut=[],_.set(Ht,ut));const Bt=q.textures;if(ut.length!==Bt.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let Vt=0,ce=Bt.length;Vt<ce;Vt++)ut[Vt]=r.COLOR_ATTACHMENT0+Vt;ut.length=Bt.length,xt=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,xt=!0);xt&&r.drawBuffers(ut)}function wt(q){return E!==q?(r.useProgram(q),E=q,!0):!1}const Gt={[cs]:r.FUNC_ADD,[yS]:r.FUNC_SUBTRACT,[SS]:r.FUNC_REVERSE_SUBTRACT};Gt[MS]=r.MIN,Gt[ES]=r.MAX;const le={[TS]:r.ZERO,[bS]:r.ONE,[AS]:r.SRC_COLOR,[hp]:r.SRC_ALPHA,[NS]:r.SRC_ALPHA_SATURATE,[DS]:r.DST_COLOR,[RS]:r.DST_ALPHA,[CS]:r.ONE_MINUS_SRC_COLOR,[dp]:r.ONE_MINUS_SRC_ALPHA,[US]:r.ONE_MINUS_DST_COLOR,[wS]:r.ONE_MINUS_DST_ALPHA,[LS]:r.CONSTANT_COLOR,[OS]:r.ONE_MINUS_CONSTANT_COLOR,[PS]:r.CONSTANT_ALPHA,[zS]:r.ONE_MINUS_CONSTANT_ALPHA};function G(q,Ht,ut,xt,Bt,Vt,ce,rn,Dn,Ne){if(q===Rr){T===!0&&(Ct(r.BLEND),T=!1);return}if(T===!1&&(ct(r.BLEND),T=!0),q!==xS){if(q!==S||Ne!==L){if((x!==cs||A!==cs)&&(r.blendEquation(r.FUNC_ADD),x=cs,A=cs),Ne)switch(q){case yo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case D1:r.blendFunc(r.ONE,r.ONE);break;case U1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case N1:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case yo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case D1:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case U1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case N1:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}R=null,b=null,P=null,B=null,U.set(0,0,0),F=0,S=q,L=Ne}return}Bt=Bt||Ht,Vt=Vt||ut,ce=ce||xt,(Ht!==x||Bt!==A)&&(r.blendEquationSeparate(Gt[Ht],Gt[Bt]),x=Ht,A=Bt),(ut!==R||xt!==b||Vt!==P||ce!==B)&&(r.blendFuncSeparate(le[ut],le[xt],le[Vt],le[ce]),R=ut,b=xt,P=Vt,B=ce),(rn.equals(U)===!1||Dn!==F)&&(r.blendColor(rn.r,rn.g,rn.b,Dn),U.copy(rn),F=Dn),S=q,L=!1}function Tn(q,Ht){q.side===fa?Ct(r.CULL_FACE):ct(r.CULL_FACE);let ut=q.side===pi;Ht&&(ut=!ut),ue(ut),q.blending===yo&&q.transparent===!1?G(Rr):G(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),u.setMask(q.colorWrite);const xt=q.stencilWrite;h.setTest(xt),xt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ae(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(q){D!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),D=q)}function te(q){q!==gS?(ct(r.CULL_FACE),q!==H&&(q===w1?r.cullFace(r.BACK):q===vS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ct(r.CULL_FACE),H=q}function Ut(q){q!==ot&&(X&&r.lineWidth(q),ot=q)}function Ae(q,Ht,ut){q?(ct(r.POLYGON_OFFSET_FILL),(et!==Ht||pt!==ut)&&(r.polygonOffset(Ht,ut),et=Ht,pt=ut)):Ct(r.POLYGON_OFFSET_FILL)}function jt(q){q?ct(r.SCISSOR_TEST):Ct(r.SCISSOR_TEST)}function z(q){q===void 0&&(q=r.TEXTURE0+ht-1),vt!==q&&(r.activeTexture(q),vt=q)}function w(q,Ht,ut){ut===void 0&&(vt===null?ut=r.TEXTURE0+ht-1:ut=vt);let xt=yt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},yt[ut]=xt),(xt.type!==q||xt.texture!==Ht)&&(vt!==ut&&(r.activeTexture(ut),vt=ut),r.bindTexture(q,Ht||gt[q]),xt.type=q,xt.texture=Ht)}function nt(){const q=yt[vt];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function _t(){try{r.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{r.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{r.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qt(){try{r.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{r.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(){try{r.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{r.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{r.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(){try{r.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{r.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){Ue.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),Ue.copy(q))}function Xt(q){O.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),O.copy(q))}function ye(q,Ht){let ut=v.get(Ht);ut===void 0&&(ut=new WeakMap,v.set(Ht,ut));let xt=ut.get(q);xt===void 0&&(xt=r.getUniformBlockIndex(Ht,q.name),ut.set(q,xt))}function fe(q,Ht){const xt=v.get(Ht).get(q);m.get(Ht)!==xt&&(r.uniformBlockBinding(Ht,xt,q.__bindingPointIndex),m.set(Ht,xt))}function qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},vt=null,yt={},p={},_=new WeakMap,M=[],E=null,T=!1,S=null,x=null,R=null,b=null,A=null,P=null,B=null,U=new Ye(0,0,0),F=0,L=!1,D=null,H=null,ot=null,et=null,pt=null,Ue.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:ct,disable:Ct,bindFramebuffer:Yt,drawBuffers:Lt,useProgram:wt,setBlending:G,setMaterial:Tn,setFlipSided:ue,setCullFace:te,setLineWidth:Ut,setPolygonOffset:Ae,setScissorTest:jt,activeTexture:z,bindTexture:w,unbindTexture:nt,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:Wt,texImage3D:ne,updateUBOMapping:ye,uniformBlockBinding:fe,texStorage2D:Me,texStorage3D:bt,texSubImage2D:mt,texSubImage3D:Qt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ft,scissor:ae,viewport:Xt,reset:qe}}function PA(r,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new _e,g=new WeakMap;let p;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,w){return M?new OffscreenCanvas(z,w):zl("canvas")}function T(z,w,nt){let _t=1;const St=jt(z);if((St.width>nt||St.height>nt)&&(_t=nt/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const mt=Math.floor(_t*St.width),Qt=Math.floor(_t*St.height);p===void 0&&(p=E(mt,Qt));const zt=w?E(mt,Qt):p;return zt.width=mt,zt.height=Qt,zt.getContext("2d").drawImage(z,0,0,mt,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+Qt+")."),zt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),z;return z}function S(z){return z.generateMipmaps}function x(z){r.generateMipmap(z)}function R(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(z,w,nt,_t,St=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let mt=w;if(w===r.RED&&(nt===r.FLOAT&&(mt=r.R32F),nt===r.HALF_FLOAT&&(mt=r.R16F),nt===r.UNSIGNED_BYTE&&(mt=r.R8)),w===r.RED_INTEGER&&(nt===r.UNSIGNED_BYTE&&(mt=r.R8UI),nt===r.UNSIGNED_SHORT&&(mt=r.R16UI),nt===r.UNSIGNED_INT&&(mt=r.R32UI),nt===r.BYTE&&(mt=r.R8I),nt===r.SHORT&&(mt=r.R16I),nt===r.INT&&(mt=r.R32I)),w===r.RG&&(nt===r.FLOAT&&(mt=r.RG32F),nt===r.HALF_FLOAT&&(mt=r.RG16F),nt===r.UNSIGNED_BYTE&&(mt=r.RG8)),w===r.RG_INTEGER&&(nt===r.UNSIGNED_BYTE&&(mt=r.RG8UI),nt===r.UNSIGNED_SHORT&&(mt=r.RG16UI),nt===r.UNSIGNED_INT&&(mt=r.RG32UI),nt===r.BYTE&&(mt=r.RG8I),nt===r.SHORT&&(mt=r.RG16I),nt===r.INT&&(mt=r.RG32I)),w===r.RGB_INTEGER&&(nt===r.UNSIGNED_BYTE&&(mt=r.RGB8UI),nt===r.UNSIGNED_SHORT&&(mt=r.RGB16UI),nt===r.UNSIGNED_INT&&(mt=r.RGB32UI),nt===r.BYTE&&(mt=r.RGB8I),nt===r.SHORT&&(mt=r.RGB16I),nt===r.INT&&(mt=r.RGB32I)),w===r.RGBA_INTEGER&&(nt===r.UNSIGNED_BYTE&&(mt=r.RGBA8UI),nt===r.UNSIGNED_SHORT&&(mt=r.RGBA16UI),nt===r.UNSIGNED_INT&&(mt=r.RGBA32UI),nt===r.BYTE&&(mt=r.RGBA8I),nt===r.SHORT&&(mt=r.RGBA16I),nt===r.INT&&(mt=r.RGBA32I)),w===r.RGB&&nt===r.UNSIGNED_INT_5_9_9_9_REV&&(mt=r.RGB9_E5),w===r.RGBA){const Qt=St?kc:Ie.getTransfer(_t);nt===r.FLOAT&&(mt=r.RGBA32F),nt===r.HALF_FLOAT&&(mt=r.RGBA16F),nt===r.UNSIGNED_BYTE&&(mt=Qt===We?r.SRGB8_ALPHA8:r.RGBA8),nt===r.UNSIGNED_SHORT_4_4_4_4&&(mt=r.RGBA4),nt===r.UNSIGNED_SHORT_5_5_5_1&&(mt=r.RGB5_A1)}return(mt===r.R16F||mt===r.R32F||mt===r.RG16F||mt===r.RG32F||mt===r.RGBA16F||mt===r.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function A(z,w){let nt;return z?w===null||w===hs||w===Nl?nt=r.DEPTH24_STENCIL8:w===Fa?nt=r.DEPTH32F_STENCIL8:w===Ul&&(nt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===Nl?nt=r.DEPTH_COMPONENT24:w===Fa?nt=r.DEPTH_COMPONENT32F:w===Ul&&(nt=r.DEPTH_COMPONENT16),nt}function P(z,w){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ai&&z.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function B(z){const w=z.target;w.removeEventListener("dispose",B),F(w),w.isVideoTexture&&g.delete(w)}function U(z){const w=z.target;w.removeEventListener("dispose",U),D(w)}function F(z){const w=s.get(z);if(w.__webglInit===void 0)return;const nt=z.source,_t=_.get(nt);if(_t){const St=_t[w.__cacheKey];St.usedTimes--,St.usedTimes===0&&L(z),Object.keys(_t).length===0&&_.delete(nt)}s.remove(z)}function L(z){const w=s.get(z);r.deleteTexture(w.__webglTexture);const nt=z.source,_t=_.get(nt);delete _t[w.__cacheKey],d.memory.textures--}function D(z){const w=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(w.__webglFramebuffer[_t]))for(let St=0;St<w.__webglFramebuffer[_t].length;St++)r.deleteFramebuffer(w.__webglFramebuffer[_t][St]);else r.deleteFramebuffer(w.__webglFramebuffer[_t]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[_t])}else{if(Array.isArray(w.__webglFramebuffer))for(let _t=0;_t<w.__webglFramebuffer.length;_t++)r.deleteFramebuffer(w.__webglFramebuffer[_t]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _t=0;_t<w.__webglColorRenderbuffer.length;_t++)w.__webglColorRenderbuffer[_t]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[_t]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const nt=z.textures;for(let _t=0,St=nt.length;_t<St;_t++){const mt=s.get(nt[_t]);mt.__webglTexture&&(r.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove(nt[_t])}s.remove(z)}let H=0;function ot(){H=0}function et(){const z=H;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),H+=1,z}function pt(z){const w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function ht(z,w){const nt=s.get(z);if(z.isVideoTexture&&Ut(z),z.isRenderTargetTexture===!1&&z.version>0&&nt.__version!==z.version){const _t=z.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(nt,z,w);return}}i.bindTexture(r.TEXTURE_2D,nt.__webglTexture,r.TEXTURE0+w)}function X(z,w){const nt=s.get(z);if(z.version>0&&nt.__version!==z.version){O(nt,z,w);return}i.bindTexture(r.TEXTURE_2D_ARRAY,nt.__webglTexture,r.TEXTURE0+w)}function Z(z,w){const nt=s.get(z);if(z.version>0&&nt.__version!==z.version){O(nt,z,w);return}i.bindTexture(r.TEXTURE_3D,nt.__webglTexture,r.TEXTURE0+w)}function k(z,w){const nt=s.get(z);if(z.version>0&&nt.__version!==z.version){Q(nt,z,w);return}i.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture,r.TEXTURE0+w)}const vt={[Ep]:r.REPEAT,[li]:r.CLAMP_TO_EDGE,[Tp]:r.MIRRORED_REPEAT},yt={[Ai]:r.NEAREST,[WS]:r.NEAREST_MIPMAP_NEAREST,[hc]:r.NEAREST_MIPMAP_LINEAR,[fn]:r.LINEAR,[Nd]:r.LINEAR_MIPMAP_NEAREST,[Cr]:r.LINEAR_MIPMAP_LINEAR},qt={[KS]:r.NEVER,[iM]:r.ALWAYS,[JS]:r.LESS,[Q_]:r.LEQUAL,[$S]:r.EQUAL,[nM]:r.GEQUAL,[tM]:r.GREATER,[eM]:r.NOTEQUAL};function se(z,w){if(w.type===Fa&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Nd||w.magFilter===hc||w.magFilter===Cr||w.minFilter===fn||w.minFilter===Nd||w.minFilter===hc||w.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,vt[w.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,vt[w.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,vt[w.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,yt[w.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ai||w.minFilter!==hc&&w.minFilter!==Cr||w.type===Fa&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");r.texParameterf(z,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(z,w){let nt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",B));const _t=w.source;let St=_.get(_t);St===void 0&&(St={},_.set(_t,St));const mt=pt(w);if(mt!==z.__cacheKey){St[mt]===void 0&&(St[mt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),St[mt].usedTimes++;const Qt=St[z.__cacheKey];Qt!==void 0&&(St[z.__cacheKey].usedTimes--,Qt.usedTimes===0&&L(w)),z.__cacheKey=mt,z.__webglTexture=St[mt].texture}return nt}function O(z,w,nt){let _t=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=r.TEXTURE_3D);const St=Ue(z,w),mt=w.source;i.bindTexture(_t,z.__webglTexture,r.TEXTURE0+nt);const Qt=s.get(mt);if(mt.version!==Qt.__version||St===!0){i.activeTexture(r.TEXTURE0+nt);const zt=Ie.getPrimaries(Ie.workingColorSpace),Ft=w.colorSpace===Ia?null:Ie.getPrimaries(w.colorSpace),Me=w.colorSpace===Ia||zt===Ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let bt=T(w.image,!1,l.maxTextureSize);bt=Ae(w,bt);const Wt=u.convert(w.format,w.colorSpace),ne=u.convert(w.type);let ae=b(w.internalFormat,Wt,ne,w.colorSpace,w.isVideoTexture);se(_t,w);let Xt;const ye=w.mipmaps,fe=w.isVideoTexture!==!0,qe=Qt.__version===void 0||St===!0,q=mt.dataReady,Ht=P(w,bt);if(w.isDepthTexture)ae=A(w.format===Ol,w.type),qe&&(fe?i.texStorage2D(r.TEXTURE_2D,1,ae,bt.width,bt.height):i.texImage2D(r.TEXTURE_2D,0,ae,bt.width,bt.height,0,Wt,ne,null));else if(w.isDataTexture)if(ye.length>0){fe&&qe&&i.texStorage2D(r.TEXTURE_2D,Ht,ae,ye[0].width,ye[0].height);for(let ut=0,xt=ye.length;ut<xt;ut++)Xt=ye[ut],fe?q&&i.texSubImage2D(r.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,Wt,ne,Xt.data):i.texImage2D(r.TEXTURE_2D,ut,ae,Xt.width,Xt.height,0,Wt,ne,Xt.data);w.generateMipmaps=!1}else fe?(qe&&i.texStorage2D(r.TEXTURE_2D,Ht,ae,bt.width,bt.height),q&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,bt.width,bt.height,Wt,ne,bt.data)):i.texImage2D(r.TEXTURE_2D,0,ae,bt.width,bt.height,0,Wt,ne,bt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&qe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ht,ae,ye[0].width,ye[0].height,bt.depth);for(let ut=0,xt=ye.length;ut<xt;ut++)if(Xt=ye[ut],w.format!==Qi)if(Wt!==null)if(fe){if(q)if(w.layerUpdates.size>0){const Bt=i_(Xt.width,Xt.height,w.format,w.type);for(const Vt of w.layerUpdates){const ce=Xt.data.subarray(Vt*Bt/Xt.data.BYTES_PER_ELEMENT,(Vt+1)*Bt/Xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,Vt,Xt.width,Xt.height,1,Wt,ce)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,bt.depth,Wt,Xt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ut,ae,Xt.width,Xt.height,bt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?q&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,bt.depth,Wt,ne,Xt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ut,ae,Xt.width,Xt.height,bt.depth,0,Wt,ne,Xt.data)}else{fe&&qe&&i.texStorage2D(r.TEXTURE_2D,Ht,ae,ye[0].width,ye[0].height);for(let ut=0,xt=ye.length;ut<xt;ut++)Xt=ye[ut],w.format!==Qi?Wt!==null?fe?q&&i.compressedTexSubImage2D(r.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,Wt,Xt.data):i.compressedTexImage2D(r.TEXTURE_2D,ut,ae,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?q&&i.texSubImage2D(r.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,Wt,ne,Xt.data):i.texImage2D(r.TEXTURE_2D,ut,ae,Xt.width,Xt.height,0,Wt,ne,Xt.data)}else if(w.isDataArrayTexture)if(fe){if(qe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ht,ae,bt.width,bt.height,bt.depth),q)if(w.layerUpdates.size>0){const ut=i_(bt.width,bt.height,w.format,w.type);for(const xt of w.layerUpdates){const Bt=bt.data.subarray(xt*ut/bt.data.BYTES_PER_ELEMENT,(xt+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Wt,ne,Bt)}w.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Wt,ne,bt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,ae,bt.width,bt.height,bt.depth,0,Wt,ne,bt.data);else if(w.isData3DTexture)fe?(qe&&i.texStorage3D(r.TEXTURE_3D,Ht,ae,bt.width,bt.height,bt.depth),q&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Wt,ne,bt.data)):i.texImage3D(r.TEXTURE_3D,0,ae,bt.width,bt.height,bt.depth,0,Wt,ne,bt.data);else if(w.isFramebufferTexture){if(qe)if(fe)i.texStorage2D(r.TEXTURE_2D,Ht,ae,bt.width,bt.height);else{let ut=bt.width,xt=bt.height;for(let Bt=0;Bt<Ht;Bt++)i.texImage2D(r.TEXTURE_2D,Bt,ae,ut,xt,0,Wt,ne,null),ut>>=1,xt>>=1}}else if(ye.length>0){if(fe&&qe){const ut=jt(ye[0]);i.texStorage2D(r.TEXTURE_2D,Ht,ae,ut.width,ut.height)}for(let ut=0,xt=ye.length;ut<xt;ut++)Xt=ye[ut],fe?q&&i.texSubImage2D(r.TEXTURE_2D,ut,0,0,Wt,ne,Xt):i.texImage2D(r.TEXTURE_2D,ut,ae,Wt,ne,Xt);w.generateMipmaps=!1}else if(fe){if(qe){const ut=jt(bt);i.texStorage2D(r.TEXTURE_2D,Ht,ae,ut.width,ut.height)}q&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Wt,ne,bt)}else i.texImage2D(r.TEXTURE_2D,0,ae,Wt,ne,bt);S(w)&&x(_t),Qt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Q(z,w,nt){if(w.image.length!==6)return;const _t=Ue(z,w),St=w.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+nt);const mt=s.get(St);if(St.version!==mt.__version||_t===!0){i.activeTexture(r.TEXTURE0+nt);const Qt=Ie.getPrimaries(Ie.workingColorSpace),zt=w.colorSpace===Ia?null:Ie.getPrimaries(w.colorSpace),Ft=w.colorSpace===Ia||Qt===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Me=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,Wt=[];for(let xt=0;xt<6;xt++)!Me&&!bt?Wt[xt]=T(w.image[xt],!0,l.maxCubemapSize):Wt[xt]=bt?w.image[xt].image:w.image[xt],Wt[xt]=Ae(w,Wt[xt]);const ne=Wt[0],ae=u.convert(w.format,w.colorSpace),Xt=u.convert(w.type),ye=b(w.internalFormat,ae,Xt,w.colorSpace),fe=w.isVideoTexture!==!0,qe=mt.__version===void 0||_t===!0,q=St.dataReady;let Ht=P(w,ne);se(r.TEXTURE_CUBE_MAP,w);let ut;if(Me){fe&&qe&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,ye,ne.width,ne.height);for(let xt=0;xt<6;xt++){ut=Wt[xt].mipmaps;for(let Bt=0;Bt<ut.length;Bt++){const Vt=ut[Bt];w.format!==Qi?ae!==null?fe?q&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Vt.width,Vt.height,ae,Vt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ye,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Vt.width,Vt.height,ae,Xt,Vt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ye,Vt.width,Vt.height,0,ae,Xt,Vt.data)}}}else{if(ut=w.mipmaps,fe&&qe){ut.length>0&&Ht++;const xt=jt(Wt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Ht,ye,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){fe?q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt[xt].width,Wt[xt].height,ae,Xt,Wt[xt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ye,Wt[xt].width,Wt[xt].height,0,ae,Xt,Wt[xt].data);for(let Bt=0;Bt<ut.length;Bt++){const ce=ut[Bt].image[xt].image;fe?q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,ce.width,ce.height,ae,Xt,ce.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ye,ce.width,ce.height,0,ae,Xt,ce.data)}}else{fe?q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ae,Xt,Wt[xt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ye,ae,Xt,Wt[xt]);for(let Bt=0;Bt<ut.length;Bt++){const Vt=ut[Bt];fe?q&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,ae,Xt,Vt.image[xt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ye,ae,Xt,Vt.image[xt])}}}S(w)&&x(r.TEXTURE_CUBE_MAP),mt.__version=St.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function gt(z,w,nt,_t,St,mt){const Qt=u.convert(nt.format,nt.colorSpace),zt=u.convert(nt.type),Ft=b(nt.internalFormat,Qt,zt,nt.colorSpace),Me=s.get(w),bt=s.get(nt);if(bt.__renderTarget=w,!Me.__hasExternalTextures){const Wt=Math.max(1,w.width>>mt),ne=Math.max(1,w.height>>mt);St===r.TEXTURE_3D||St===r.TEXTURE_2D_ARRAY?i.texImage3D(St,mt,Ft,Wt,ne,w.depth,0,Qt,zt,null):i.texImage2D(St,mt,Ft,Wt,ne,0,Qt,zt,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),te(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,St,bt.__webglTexture,0,ue(w)):(St===r.TEXTURE_2D||St>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,_t,St,bt.__webglTexture,mt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(z,w,nt){if(r.bindRenderbuffer(r.RENDERBUFFER,z),w.depthBuffer){const _t=w.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,mt=A(w.stencilBuffer,St),Qt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=ue(w);te(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,zt,mt,w.width,w.height):nt?r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,mt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,mt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Qt,r.RENDERBUFFER,z)}else{const _t=w.textures;for(let St=0;St<_t.length;St++){const mt=_t[St],Qt=u.convert(mt.format,mt.colorSpace),zt=u.convert(mt.type),Ft=b(mt.internalFormat,Qt,zt,mt.colorSpace),Me=ue(w);nt&&te(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me,Ft,w.width,w.height):te(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me,Ft,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Ft,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(w.depthTexture);_t.__renderTarget=w,(!_t.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ht(w.depthTexture,0);const St=_t.__webglTexture,mt=ue(w);if(w.depthTexture.format===Ll)te(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,St,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,St,0);else if(w.depthTexture.format===Ol)te(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,St,0,mt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Yt(z){const w=s.get(z),nt=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){const _t=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_t){const St=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),w.__depthDisposeCallback=St}w.__boundDepthTexture=_t}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,z)}else if(nt){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]===void 0)w.__webglDepthbuffer[_t]=r.createRenderbuffer(),ct(w.__webglDepthbuffer[_t],z,!1);else{const St=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[_t];r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ct(w.__webglDepthbuffer,z,!1);else{const _t=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,St),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,St)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(z,w,nt){const _t=s.get(z);w!==void 0&&gt(_t.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),nt!==void 0&&Yt(z)}function wt(z){const w=z.texture,nt=s.get(z),_t=s.get(w);z.addEventListener("dispose",U);const St=z.textures,mt=z.isWebGLCubeRenderTarget===!0,Qt=St.length>1;if(Qt||(_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture()),_t.__version=w.version,d.memory.textures++),mt){nt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer[zt]=[];for(let Ft=0;Ft<w.mipmaps.length;Ft++)nt.__webglFramebuffer[zt][Ft]=r.createFramebuffer()}else nt.__webglFramebuffer[zt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let zt=0;zt<w.mipmaps.length;zt++)nt.__webglFramebuffer[zt]=r.createFramebuffer()}else nt.__webglFramebuffer=r.createFramebuffer();if(Qt)for(let zt=0,Ft=St.length;zt<Ft;zt++){const Me=s.get(St[zt]);Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture(),d.memory.textures++)}if(z.samples>0&&te(z)===!1){nt.__webglMultisampledFramebuffer=r.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let zt=0;zt<St.length;zt++){const Ft=St[zt];nt.__webglColorRenderbuffer[zt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,nt.__webglColorRenderbuffer[zt]);const Me=u.convert(Ft.format,Ft.colorSpace),bt=u.convert(Ft.type),Wt=b(Ft.internalFormat,Me,bt,Ft.colorSpace,z.isXRRenderTarget===!0),ne=ue(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,Wt,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,nt.__webglColorRenderbuffer[zt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(nt.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(nt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(mt){i.bindTexture(r.TEXTURE_CUBE_MAP,_t.__webglTexture),se(r.TEXTURE_CUBE_MAP,w);for(let zt=0;zt<6;zt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)gt(nt.__webglFramebuffer[zt][Ft],z,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ft);else gt(nt.__webglFramebuffer[zt],z,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);S(w)&&x(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Qt){for(let zt=0,Ft=St.length;zt<Ft;zt++){const Me=St[zt],bt=s.get(Me);i.bindTexture(r.TEXTURE_2D,bt.__webglTexture),se(r.TEXTURE_2D,Me),gt(nt.__webglFramebuffer,z,Me,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,0),S(Me)&&x(r.TEXTURE_2D)}i.unbindTexture()}else{let zt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(zt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(zt,_t.__webglTexture),se(zt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)gt(nt.__webglFramebuffer[Ft],z,w,r.COLOR_ATTACHMENT0,zt,Ft);else gt(nt.__webglFramebuffer,z,w,r.COLOR_ATTACHMENT0,zt,0);S(w)&&x(zt),i.unbindTexture()}z.depthBuffer&&Yt(z)}function Gt(z){const w=z.textures;for(let nt=0,_t=w.length;nt<_t;nt++){const St=w[nt];if(S(St)){const mt=R(z),Qt=s.get(St).__webglTexture;i.bindTexture(mt,Qt),x(mt),i.unbindTexture()}}}const le=[],G=[];function Tn(z){if(z.samples>0){if(te(z)===!1){const w=z.textures,nt=z.width,_t=z.height;let St=r.COLOR_BUFFER_BIT;const mt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Qt=s.get(z),zt=w.length>1;if(zt)for(let Ft=0;Ft<w.length;Ft++)i.bindFramebuffer(r.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Qt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ft=0;Ft<w.length;Ft++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(St|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(St|=r.STENCIL_BUFFER_BIT)),zt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ft]);const Me=s.get(w[Ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Me,0)}r.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,St,r.NEAREST),m===!0&&(le.length=0,G.length=0,le.push(r.COLOR_ATTACHMENT0+Ft),z.depthBuffer&&z.resolveDepthBuffer===!1&&(le.push(mt),G.push(mt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,G)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),zt)for(let Ft=0;Ft<w.length;Ft++){i.bindFramebuffer(r.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ft]);const Me=s.get(w[Ft]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Qt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,Me,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){const w=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ue(z){return Math.min(l.maxSamples,z.samples)}function te(z){const w=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ut(z){const w=d.render.frame;g.get(z)!==w&&(g.set(z,w),z.update())}function Ae(z,w){const nt=z.colorSpace,_t=z.format,St=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||nt!==bo&&nt!==Ia&&(Ie.getTransfer(nt)===We?(_t!==Qi||St!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),w}function jt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(v.width=z.naturalWidth||z.width,v.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(v.width=z.displayWidth,v.height=z.displayHeight):(v.width=z.width,v.height=z.height),v}this.allocateTextureUnit=et,this.resetTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=te}function zA(r,e){function i(s,l=Ia){let u;const d=Ie.getTransfer(l);if(s===Ga)return r.UNSIGNED_BYTE;if(s===em)return r.UNSIGNED_SHORT_4_4_4_4;if(s===nm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===G_)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===H_)return r.BYTE;if(s===V_)return r.SHORT;if(s===Ul)return r.UNSIGNED_SHORT;if(s===tm)return r.INT;if(s===hs)return r.UNSIGNED_INT;if(s===Fa)return r.FLOAT;if(s===Il)return r.HALF_FLOAT;if(s===k_)return r.ALPHA;if(s===q_)return r.RGB;if(s===Qi)return r.RGBA;if(s===X_)return r.LUMINANCE;if(s===W_)return r.LUMINANCE_ALPHA;if(s===Ll)return r.DEPTH_COMPONENT;if(s===Ol)return r.DEPTH_STENCIL;if(s===Y_)return r.RED;if(s===im)return r.RED_INTEGER;if(s===Z_)return r.RG;if(s===am)return r.RG_INTEGER;if(s===rm)return r.RGBA_INTEGER;if(s===zc||s===Bc||s===Ic||s===Fc)if(d===We)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===zc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Bc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ic)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===zc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Bc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ic)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===bp||s===Ap||s===Cp||s===Rp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===bp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ap)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Cp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Rp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===wp||s===Dp||s===Up)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===wp||s===Dp)return d===We?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Up)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Np||s===Lp||s===Op||s===Pp||s===zp||s===Bp||s===Ip||s===Fp||s===Hp||s===Vp||s===Gp||s===kp||s===qp||s===Xp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Np)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Lp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Op)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Pp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===zp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Bp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ip)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Fp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Hp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Vp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Gp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===kp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===qp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Xp)return d===We?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hc||s===Wp||s===Yp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Hc)return d===We?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Wp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Yp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===j_||s===Zp||s===jp||s===Qp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Hc)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Zp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===jp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Qp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Nl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const BA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IA=`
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

}`;class FA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new In,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new da({vertexShader:BA,fragmentShader:IA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ki(new Gl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HA extends Co{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",m=1,v=null,g=null,p=null,_=null,M=null,E=null;const T=new FA,S=i.getContextAttributes();let x=null,R=null;const b=[],A=[],P=new _e;let B=null;const U=new Fi;U.viewport=new hn;const F=new Fi;F.viewport=new hn;const L=[U,F],D=new sE;let H=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Q=b[O];return Q===void 0&&(Q=new Jd,b[O]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(O){let Q=b[O];return Q===void 0&&(Q=new Jd,b[O]=Q),Q.getGripSpace()},this.getHand=function(O){let Q=b[O];return Q===void 0&&(Q=new Jd,b[O]=Q),Q.getHandSpace()};function et(O){const Q=A.indexOf(O.inputSource);if(Q===-1)return;const gt=b[Q];gt!==void 0&&(gt.update(O.inputSource,O.frame,v||d),gt.dispatchEvent({type:O.type,data:O.inputSource}))}function pt(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",ht);for(let O=0;O<b.length;O++){const Q=A[O];Q!==null&&(A[O]=null,b[O].disconnect(Q))}H=null,ot=null,T.reset(),e.setRenderTarget(x),M=null,_=null,p=null,l=null,R=null,Ue.stop(),s.isPresenting=!1,e.setPixelRatio(B),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){u=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||d},this.setReferenceSpace=function(O){v=O},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",ht),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ct=null,Ct=null;S.depth&&(Ct=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=S.stencil?Ol:Ll,ct=S.stencil?Nl:hs);const Yt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:u};p=new XRWebGLBinding(l,i),_=p.createProjectionLayer(Yt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),R=new ds(_.textureWidth,_.textureHeight,{format:Qi,type:Ga,depthTexture:new c2(_.textureWidth,_.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,gt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),R=new ds(M.framebufferWidth,M.framebufferHeight,{format:Qi,type:Ga,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(m),v=null,d=await l.requestReferenceSpace(h),Ue.setContext(l),Ue.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ht(O){for(let Q=0;Q<O.removed.length;Q++){const gt=O.removed[Q],ct=A.indexOf(gt);ct>=0&&(A[ct]=null,b[ct].disconnect(gt))}for(let Q=0;Q<O.added.length;Q++){const gt=O.added[Q];let ct=A.indexOf(gt);if(ct===-1){for(let Yt=0;Yt<b.length;Yt++)if(Yt>=A.length){A.push(gt),ct=Yt;break}else if(A[Yt]===null){A[Yt]=gt,ct=Yt;break}if(ct===-1)break}const Ct=b[ct];Ct&&Ct.connect(gt)}}const X=new at,Z=new at;function k(O,Q,gt){X.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);const ct=X.distanceTo(Z),Ct=Q.projectionMatrix.elements,Yt=gt.projectionMatrix.elements,Lt=Ct[14]/(Ct[10]-1),wt=Ct[14]/(Ct[10]+1),Gt=(Ct[9]+1)/Ct[5],le=(Ct[9]-1)/Ct[5],G=(Ct[8]-1)/Ct[0],Tn=(Yt[8]+1)/Yt[0],ue=Lt*G,te=Lt*Tn,Ut=ct/(-G+Tn),Ae=Ut*-G;if(Q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ae),O.translateZ(Ut),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Ct[10]===-1)O.projectionMatrix.copy(Q.projectionMatrix),O.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const jt=Lt+Ut,z=wt+Ut,w=ue-Ae,nt=te+(ct-Ae),_t=Gt*wt/z*jt,St=le*wt/z*jt;O.projectionMatrix.makePerspective(w,nt,_t,St,jt,z),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function vt(O,Q){Q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let Q=O.near,gt=O.far;T.texture!==null&&(T.depthNear>0&&(Q=T.depthNear),T.depthFar>0&&(gt=T.depthFar)),D.near=F.near=U.near=Q,D.far=F.far=U.far=gt,(H!==D.near||ot!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,ot=D.far),U.layers.mask=O.layers.mask|2,F.layers.mask=O.layers.mask|4,D.layers.mask=U.layers.mask|F.layers.mask;const ct=O.parent,Ct=D.cameras;vt(D,ct);for(let Yt=0;Yt<Ct.length;Yt++)vt(Ct[Yt],ct);Ct.length===2?k(D,U,F):D.projectionMatrix.copy(U.projectionMatrix),yt(O,D,ct)};function yt(O,Q,gt){gt===null?O.matrix.copy(Q.matrixWorld):(O.matrix.copy(gt.matrixWorld),O.matrix.invert(),O.matrix.multiply(Q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Q.projectionMatrix),O.projectionMatrixInverse.copy(Q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Pl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(_===null&&M===null))return m},this.setFoveation=function(O){m=O,_!==null&&(_.fixedFoveation=O),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=O)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(D)};let qt=null;function se(O,Q){if(g=Q.getViewerPose(v||d),E=Q,g!==null){const gt=g.views;M!==null&&(e.setRenderTargetFramebuffer(R,M.framebuffer),e.setRenderTarget(R));let ct=!1;gt.length!==D.cameras.length&&(D.cameras.length=0,ct=!0);for(let Lt=0;Lt<gt.length;Lt++){const wt=gt[Lt];let Gt=null;if(M!==null)Gt=M.getViewport(wt);else{const G=p.getViewSubImage(_,wt);Gt=G.viewport,Lt===0&&(e.setRenderTargetTextures(R,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(R))}let le=L[Lt];le===void 0&&(le=new Fi,le.layers.enable(Lt),le.viewport=new hn,L[Lt]=le),le.matrix.fromArray(wt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(wt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Lt===0&&(D.matrix.copy(le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ct===!0&&D.cameras.push(le)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Lt=p.getDepthInformation(gt[0]);Lt&&Lt.isValid&&Lt.texture&&T.init(e,Lt,l.renderState)}}for(let gt=0;gt<b.length;gt++){const ct=A[gt],Ct=b[gt];ct!==null&&Ct!==void 0&&Ct.update(ct,Q,v||d)}qt&&qt(O,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),E=null}const Ue=new h2;Ue.setAnimationLoop(se),this.setAnimationLoop=function(O){qt=O},this.dispose=function(){}}}const os=new ka,VA=new vn;function GA(r,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,a2(r)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,R,b,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(S,x):x.isMeshToonMaterial?(u(S,x),p(S,x)):x.isMeshPhongMaterial?(u(S,x),g(S,x)):x.isMeshStandardMaterial?(u(S,x),_(S,x),x.isMeshPhysicalMaterial&&M(S,x,A)):x.isMeshMatcapMaterial?(u(S,x),E(S,x)):x.isMeshDepthMaterial?u(S,x):x.isMeshDistanceMaterial?(u(S,x),T(S,x)):x.isMeshNormalMaterial?u(S,x):x.isLineBasicMaterial?(d(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?m(S,x,R,b):x.isSpriteMaterial?v(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===pi&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===pi&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const R=e.get(x),b=R.envMap,A=R.envMapRotation;b&&(S.envMap.value=b,os.copy(A),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),S.envMapRotation.value.setFromMatrix4(VA.makeRotationFromEuler(os)),S.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,R,b){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*R,S.scale.value=b*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function p(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function _(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,R){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===pi&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=R.texture,S.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,x){x.matcap&&(S.matcap.value=x.matcap)}function T(S,x){const R=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(R.matrixWorld),S.nearDistance.value=R.shadow.camera.near,S.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function kA(r,e,i,s){let l={},u={},d=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(R,b){const A=b.program;s.uniformBlockBinding(R,A)}function v(R,b){let A=l[R.id];A===void 0&&(E(R),A=g(R),l[R.id]=A,R.addEventListener("dispose",S));const P=b.program;s.updateUBOMapping(R,P);const B=e.render.frame;u[R.id]!==B&&(_(R),u[R.id]=B)}function g(R){const b=p();R.__bindingPointIndex=b;const A=r.createBuffer(),P=R.__size,B=R.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,P,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,A),A}function p(){for(let R=0;R<h;R++)if(d.indexOf(R)===-1)return d.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(R){const b=l[R.id],A=R.uniforms,P=R.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let B=0,U=A.length;B<U;B++){const F=Array.isArray(A[B])?A[B]:[A[B]];for(let L=0,D=F.length;L<D;L++){const H=F[L];if(M(H,B,L,P)===!0){const ot=H.__offset,et=Array.isArray(H.value)?H.value:[H.value];let pt=0;for(let ht=0;ht<et.length;ht++){const X=et[ht],Z=T(X);typeof X=="number"||typeof X=="boolean"?(H.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,ot+pt,H.__data)):X.isMatrix3?(H.__data[0]=X.elements[0],H.__data[1]=X.elements[1],H.__data[2]=X.elements[2],H.__data[3]=0,H.__data[4]=X.elements[3],H.__data[5]=X.elements[4],H.__data[6]=X.elements[5],H.__data[7]=0,H.__data[8]=X.elements[6],H.__data[9]=X.elements[7],H.__data[10]=X.elements[8],H.__data[11]=0):(X.toArray(H.__data,pt),pt+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ot,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(R,b,A,P){const B=R.value,U=b+"_"+A;if(P[U]===void 0)return typeof B=="number"||typeof B=="boolean"?P[U]=B:P[U]=B.clone(),!0;{const F=P[U];if(typeof B=="number"||typeof B=="boolean"){if(F!==B)return P[U]=B,!0}else if(F.equals(B)===!1)return F.copy(B),!0}return!1}function E(R){const b=R.uniforms;let A=0;const P=16;for(let U=0,F=b.length;U<F;U++){const L=Array.isArray(b[U])?b[U]:[b[U]];for(let D=0,H=L.length;D<H;D++){const ot=L[D],et=Array.isArray(ot.value)?ot.value:[ot.value];for(let pt=0,ht=et.length;pt<ht;pt++){const X=et[pt],Z=T(X),k=A%P,vt=k%Z.boundary,yt=k+vt;A+=vt,yt!==0&&P-yt<Z.storage&&(A+=P-yt),ot.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=A,A+=Z.storage}}}const B=A%P;return B>0&&(A+=P-B),R.__size=A,R.__cache={},this}function T(R){const b={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=48,b.storage=48):R.isMatrix4?(b.boundary=64,b.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),b}function S(R){const b=R.target;b.removeEventListener("dispose",S);const A=d.indexOf(b.__bindingPointIndex);d.splice(A,1),r.deleteBuffer(l[b.id]),delete l[b.id],delete u[b.id]}function x(){for(const R in l)r.deleteBuffer(l[R]);d=[],l={},u={}}return{bind:m,update:v,dispose:x}}class qA{constructor(e={}){const{canvas:i=yM(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:v=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,x=null;const R=[],b=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1;this._outputColorSpace=Bn;let B=0,U=0,F=null,L=-1,D=null;const H=new hn,ot=new hn;let et=null;const pt=new Ye(0);let ht=0,X=i.width,Z=i.height,k=1,vt=null,yt=null;const qt=new hn(0,0,X,Z),se=new hn(0,0,X,Z);let Ue=!1;const O=new l2;let Q=!1,gt=!1;const ct=new vn,Ct=new vn,Yt=new at,Lt=new hn,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function le(){return F===null?k:1}let G=s;function Tn(N,K){return i.getContext(N,K)}try{const N={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:v,powerPreference:g,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${$p}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Bt,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),G===null){const K="webgl2";if(G=Tn(K,N),G===null)throw Tn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ue,te,Ut,Ae,jt,z,w,nt,_t,St,mt,Qt,zt,Ft,Me,bt,Wt,ne,ae,Xt,ye,fe,qe,q;function Ht(){ue=new t3(G),ue.init(),fe=new zA(G,ue),te=new Yb(G,ue,e,fe),Ut=new OA(G,ue),te.reverseDepthBuffer&&_&&Ut.buffers.depth.setReversed(!0),Ae=new i3(G),jt=new SA,z=new PA(G,ue,Ut,jt,te,fe,Ae),w=new jb(A),nt=new $b(A),_t=new uE(G),qe=new Xb(G,_t),St=new e3(G,_t,Ae,qe),mt=new r3(G,St,_t,Ae),ae=new a3(G,te,z),bt=new Zb(jt),Qt=new yA(A,w,nt,ue,te,qe,bt),zt=new GA(A,jt),Ft=new EA,Me=new wA(ue),ne=new qb(A,w,nt,Ut,mt,M,m),Wt=new NA(A,mt,te),q=new kA(G,Ae,te,Ut),Xt=new Wb(G,ue,Ae),ye=new n3(G,ue,Ae),Ae.programs=Qt.programs,A.capabilities=te,A.extensions=ue,A.properties=jt,A.renderLists=Ft,A.shadowMap=Wt,A.state=Ut,A.info=Ae}Ht();const ut=new HA(A,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const N=ue.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ue.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(N){N!==void 0&&(k=N,this.setSize(X,Z,!1))},this.getSize=function(N){return N.set(X,Z)},this.setSize=function(N,K,rt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=N,Z=K,i.width=Math.floor(N*k),i.height=Math.floor(K*k),rt===!0&&(i.style.width=N+"px",i.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(X*k,Z*k).floor()},this.setDrawingBufferSize=function(N,K,rt){X=N,Z=K,k=rt,i.width=Math.floor(N*rt),i.height=Math.floor(K*rt),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(qt)},this.setViewport=function(N,K,rt,st){N.isVector4?qt.set(N.x,N.y,N.z,N.w):qt.set(N,K,rt,st),Ut.viewport(H.copy(qt).multiplyScalar(k).round())},this.getScissor=function(N){return N.copy(se)},this.setScissor=function(N,K,rt,st){N.isVector4?se.set(N.x,N.y,N.z,N.w):se.set(N,K,rt,st),Ut.scissor(ot.copy(se).multiplyScalar(k).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(N){Ut.setScissorTest(Ue=N)},this.setOpaqueSort=function(N){vt=N},this.setTransparentSort=function(N){yt=N},this.getClearColor=function(N){return N.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,rt=!0){let st=0;if(N){let J=!1;if(F!==null){const Et=F.texture.format;J=Et===rm||Et===am||Et===im}if(J){const Et=F.texture.type,Rt=Et===Ga||Et===hs||Et===Ul||Et===Nl||Et===em||Et===nm,At=ne.getClearColor(),Ot=ne.getClearAlpha(),ee=At.r,re=At.g,$t=At.b;Rt?(E[0]=ee,E[1]=re,E[2]=$t,E[3]=Ot,G.clearBufferuiv(G.COLOR,0,E)):(T[0]=ee,T[1]=re,T[2]=$t,T[3]=Ot,G.clearBufferiv(G.COLOR,0,T))}else st|=G.COLOR_BUFFER_BIT}K&&(st|=G.DEPTH_BUFFER_BIT),rt&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Bt,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),ne.dispose(),Ft.dispose(),Me.dispose(),jt.dispose(),w.dispose(),nt.dispose(),mt.dispose(),qe.dispose(),q.dispose(),Qt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Yn),ut.removeEventListener("sessionend",kl),pa.stop()};function xt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const N=Ae.autoReset,K=Wt.enabled,rt=Wt.autoUpdate,st=Wt.needsUpdate,J=Wt.type;Ht(),Ae.autoReset=N,Wt.enabled=K,Wt.autoUpdate=rt,Wt.needsUpdate=st,Wt.type=J}function Vt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ce(N){const K=N.target;K.removeEventListener("dispose",ce),rn(K)}function rn(N){Dn(N),jt.remove(N)}function Dn(N){const K=jt.get(N).programs;K!==void 0&&(K.forEach(function(rt){Qt.releaseProgram(rt)}),N.isShaderMaterial&&Qt.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,rt,st,J,Et){K===null&&(K=wt);const Rt=J.isMesh&&J.matrixWorld.determinant()<0,At=Qc(N,K,rt,st,J);Ut.setMaterial(st,Rt);let Ot=rt.index,ee=1;if(st.wireframe===!0){if(Ot=St.getWireframeAttribute(rt),Ot===void 0)return;ee=2}const re=rt.drawRange,$t=rt.attributes.position;let Le=re.start*ee,Pe=(re.start+re.count)*ee;Et!==null&&(Le=Math.max(Le,Et.start*ee),Pe=Math.min(Pe,(Et.start+Et.count)*ee)),Ot!==null?(Le=Math.max(Le,0),Pe=Math.min(Pe,Ot.count)):$t!=null&&(Le=Math.max(Le,0),Pe=Math.min(Pe,$t.count));const Ke=Pe-Le;if(Ke<0||Ke===1/0)return;qe.setup(J,st,At,rt,Ot);let Ze,Ee=Xt;if(Ot!==null&&(Ze=_t.get(Ot),Ee=ye,Ee.setIndex(Ze)),J.isMesh)st.wireframe===!0?(Ut.setLineWidth(st.wireframeLinewidth*le()),Ee.setMode(G.LINES)):Ee.setMode(G.TRIANGLES);else if(J.isLine){let Kt=st.linewidth;Kt===void 0&&(Kt=1),Ut.setLineWidth(Kt*le()),J.isLineSegments?Ee.setMode(G.LINES):J.isLineLoop?Ee.setMode(G.LINE_LOOP):Ee.setMode(G.LINE_STRIP)}else J.isPoints?Ee.setMode(G.POINTS):J.isSprite&&Ee.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Vc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Ee.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Kt=J._multiDrawStarts,sn=J._multiDrawCounts,Ce=J._multiDrawCount,Nn=Ot?_t.get(Ot).bytesPerElement:1,nn=jt.get(st).currentProgram.getUniforms();for(let Zn=0;Zn<Ce;Zn++)nn.setValue(G,"_gl_DrawID",Zn),Ee.render(Kt[Zn]/Nn,sn[Zn])}else if(J.isInstancedMesh)Ee.renderInstances(Le,Ke,J.count);else if(rt.isInstancedBufferGeometry){const Kt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,sn=Math.min(rt.instanceCount,Kt);Ee.renderInstances(Le,Ke,sn)}else Ee.render(Le,Ke)};function Ne(N,K,rt){N.transparent===!0&&N.side===fa&&N.forceSinglePass===!1?(N.side=pi,N.needsUpdate=!0,ga(N,K,rt),N.side=Dr,N.needsUpdate=!0,ga(N,K,rt),N.side=fa):ga(N,K,rt)}this.compile=function(N,K,rt=null){rt===null&&(rt=N),x=Me.get(rt),x.init(K),b.push(x),rt.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),N!==rt&&N.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const st=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Et=J.material;if(Et)if(Array.isArray(Et))for(let Rt=0;Rt<Et.length;Rt++){const At=Et[Rt];Ne(At,rt,J),st.add(At)}else Ne(Et,rt,J),st.add(Et)}),x=b.pop(),st},this.compileAsync=function(N,K,rt=null){const st=this.compile(N,K,rt);return new Promise(J=>{function Et(){if(st.forEach(function(Rt){jt.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){J(N);return}setTimeout(Et,10)}ue.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let en=null;function Un(N){en&&en(N)}function Yn(){pa.stop()}function kl(){pa.start()}const pa=new h2;pa.setAnimationLoop(Un),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(N){en=N,ut.setAnimationLoop(N),N===null?pa.stop():pa.start()},ut.addEventListener("sessionstart",Yn),ut.addEventListener("sessionend",kl),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(K),K=ut.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,K,F),x=Me.get(N,b.length),x.init(K),b.push(x),Ct.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O.setFromProjectionMatrix(Ct),gt=this.localClippingEnabled,Q=bt.init(this.clippingPlanes,gt),S=Ft.get(N,R.length),S.init(),R.push(S),ut.enabled===!0&&ut.isPresenting===!0){const Et=A.xr.getDepthSensingMesh();Et!==null&&Do(Et,K,-1/0,A.sortObjects)}Do(N,K,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(vt,yt),Gt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Gt&&ne.addToRenderList(S,N),this.info.render.frame++,Q===!0&&bt.beginShadows();const rt=x.state.shadowsArray;Wt.render(rt,N,K),Q===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,J=S.transmissive;if(x.setupLights(),K.isArrayCamera){const Et=K.cameras;if(J.length>0)for(let Rt=0,At=Et.length;Rt<At;Rt++){const Ot=Et[Rt];Lr(st,J,N,Ot)}Gt&&ne.render(N);for(let Rt=0,At=Et.length;Rt<At;Rt++){const Ot=Et[Rt];Nr(S,N,Ot,Ot.viewport)}}else J.length>0&&Lr(st,J,N,K),Gt&&ne.render(N),Nr(S,N,K);F!==null&&U===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),N.isScene===!0&&N.onAfterRender(A,N,K),qe.resetDefaultState(),L=-1,D=null,b.pop(),b.length>0?(x=b[b.length-1],Q===!0&&bt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,R.pop(),R.length>0?S=R[R.length-1]:S=null};function Do(N,K,rt,st){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)rt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)x.pushLight(N),N.castShadow&&x.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){st&&Lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ct);const Rt=mt.update(N),At=N.material;At.visible&&S.push(N,Rt,At,rt,Lt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){const Rt=mt.update(N),At=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Lt.copy(N.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Lt.copy(Rt.boundingSphere.center)),Lt.applyMatrix4(N.matrixWorld).applyMatrix4(Ct)),Array.isArray(At)){const Ot=Rt.groups;for(let ee=0,re=Ot.length;ee<re;ee++){const $t=Ot[ee],Le=At[$t.materialIndex];Le&&Le.visible&&S.push(N,Rt,Le,rt,Lt.z,$t)}}else At.visible&&S.push(N,Rt,At,rt,Lt.z,null)}}const Et=N.children;for(let Rt=0,At=Et.length;Rt<At;Rt++)Do(Et[Rt],K,rt,st)}function Nr(N,K,rt,st){const J=N.opaque,Et=N.transmissive,Rt=N.transparent;x.setupLightsView(rt),Q===!0&&bt.setGlobalState(A.clippingPlanes,rt),st&&Ut.viewport(H.copy(st)),J.length>0&&ma(J,K,rt),Et.length>0&&ma(Et,K,rt),Rt.length>0&&ma(Rt,K,rt),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Lr(N,K,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[st.id]===void 0&&(x.state.transmissionRenderTarget[st.id]=new ds(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Il:Ga,minFilter:Cr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const Et=x.state.transmissionRenderTarget[st.id],Rt=st.viewport||H;Et.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);const At=A.getRenderTarget();A.setRenderTarget(Et),A.getClearColor(pt),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),Gt&&ne.render(rt);const Ot=A.toneMapping;A.toneMapping=wr;const ee=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),x.setupLightsView(st),Q===!0&&bt.setGlobalState(A.clippingPlanes,st),ma(N,rt,st),z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et),ue.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let $t=0,Le=K.length;$t<Le;$t++){const Pe=K[$t],Ke=Pe.object,Ze=Pe.geometry,Ee=Pe.material,Kt=Pe.group;if(Ee.side===fa&&Ke.layers.test(st.layers)){const sn=Ee.side;Ee.side=pi,Ee.needsUpdate=!0,Ji(Ke,rt,st,Ze,Ee,Kt),Ee.side=sn,Ee.needsUpdate=!0,re=!0}}re===!0&&(z.updateMultisampleRenderTarget(Et),z.updateRenderTargetMipmap(Et))}A.setRenderTarget(At),A.setClearColor(pt,ht),ee!==void 0&&(st.viewport=ee),A.toneMapping=Ot}function ma(N,K,rt){const st=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Et=N.length;J<Et;J++){const Rt=N[J],At=Rt.object,Ot=Rt.geometry,ee=Rt.group;let re=Rt.material;re.allowOverride===!0&&st!==null&&(re=st),At.layers.test(rt.layers)&&Ji(At,K,rt,Ot,re,ee)}}function Ji(N,K,rt,st,J,Et){N.onBeforeRender(A,K,rt,st,J,Et),N.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(A,K,rt,st,N,Et),J.transparent===!0&&J.side===fa&&J.forceSinglePass===!1?(J.side=pi,J.needsUpdate=!0,A.renderBufferDirect(rt,K,st,J,N,Et),J.side=Dr,J.needsUpdate=!0,A.renderBufferDirect(rt,K,st,J,N,Et),J.side=fa):A.renderBufferDirect(rt,K,st,J,N,Et),N.onAfterRender(A,K,rt,st,J,Et)}function ga(N,K,rt){K.isScene!==!0&&(K=wt);const st=jt.get(N),J=x.state.lights,Et=x.state.shadowsArray,Rt=J.state.version,At=Qt.getParameters(N,J.state,Et,K,rt),Ot=Qt.getProgramCacheKey(At);let ee=st.programs;st.environment=N.isMeshStandardMaterial?K.environment:null,st.fog=K.fog,st.envMap=(N.isMeshStandardMaterial?nt:w).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,ee===void 0&&(N.addEventListener("dispose",ce),ee=new Map,st.programs=ee);let re=ee.get(Ot);if(re!==void 0){if(st.currentProgram===re&&st.lightsStateVersion===Rt)return Uo(N,At),re}else At.uniforms=Qt.getUniforms(N),N.onBeforeCompile(At,A),re=Qt.acquireProgram(At,Ot),ee.set(Ot,re),st.uniforms=At.uniforms;const $t=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&($t.clippingPlanes=bt.uniform),Uo(N,At),st.needsLights=No(N),st.lightsStateVersion=Rt,st.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=re,st.uniformsList=null,re}function qa(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=Gc.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function Uo(N,K){const rt=jt.get(N);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function Qc(N,K,rt,st,J){K.isScene!==!0&&(K=wt),z.resetTextureUnits();const Et=K.fog,Rt=st.isMeshStandardMaterial?K.environment:null,At=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bo,Ot=(st.isMeshStandardMaterial?nt:w).get(st.envMap||Rt),ee=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,re=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),$t=!!rt.morphAttributes.position,Le=!!rt.morphAttributes.normal,Pe=!!rt.morphAttributes.color;let Ke=wr;st.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ke=A.toneMapping);const Ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ee=Ze!==void 0?Ze.length:0,Kt=jt.get(st),sn=x.state.lights;if(Q===!0&&(gt===!0||N!==D)){const Fn=N===D&&st.id===L;bt.setState(st,N,Fn)}let Ce=!1;st.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==sn.state.version||Kt.outputColorSpace!==At||J.isBatchedMesh&&Kt.batching===!1||!J.isBatchedMesh&&Kt.batching===!0||J.isBatchedMesh&&Kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Kt.instancing===!1||!J.isInstancedMesh&&Kt.instancing===!0||J.isSkinnedMesh&&Kt.skinning===!1||!J.isSkinnedMesh&&Kt.skinning===!0||J.isInstancedMesh&&Kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Kt.instancingMorph===!1&&J.morphTexture!==null||Kt.envMap!==Ot||st.fog===!0&&Kt.fog!==Et||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==bt.numPlanes||Kt.numIntersection!==bt.numIntersection)||Kt.vertexAlphas!==ee||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==Le||Kt.morphColors!==Pe||Kt.toneMapping!==Ke||Kt.morphTargetsCount!==Ee)&&(Ce=!0):(Ce=!0,Kt.__version=st.version);let Nn=Kt.currentProgram;Ce===!0&&(Nn=ga(st,K,J));let nn=!1,Zn=!1,Xa=!1;const je=Nn.getUniforms(),_n=Kt.uniforms;if(Ut.useProgram(Nn.program)&&(nn=!0,Zn=!0,Xa=!0),st.id!==L&&(L=st.id,Zn=!0),nn||D!==N){Ut.buffers.depth.getReversed()?(ct.copy(N.projectionMatrix),MM(ct),EM(ct),je.setValue(G,"projectionMatrix",ct)):je.setValue(G,"projectionMatrix",N.projectionMatrix),je.setValue(G,"viewMatrix",N.matrixWorldInverse);const Hn=je.map.cameraPosition;Hn!==void 0&&Hn.setValue(G,Yt.setFromMatrixPosition(N.matrixWorld)),te.logarithmicDepthBuffer&&je.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&je.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),D!==N&&(D=N,Zn=!0,Xa=!0)}if(J.isSkinnedMesh){je.setOptional(G,J,"bindMatrix"),je.setOptional(G,J,"bindMatrixInverse");const Fn=J.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),je.setValue(G,"boneTexture",Fn.boneTexture,z))}J.isBatchedMesh&&(je.setOptional(G,J,"batchingTexture"),je.setValue(G,"batchingTexture",J._matricesTexture,z),je.setOptional(G,J,"batchingIdTexture"),je.setValue(G,"batchingIdTexture",J._indirectTexture,z),je.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(G,"batchingColorTexture",J._colorsTexture,z));const bn=rt.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ae.update(J,rt,Nn),(Zn||Kt.receiveShadow!==J.receiveShadow)&&(Kt.receiveShadow=J.receiveShadow,je.setValue(G,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(_n.envMap.value=Ot,_n.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&K.environment!==null&&(_n.envMapIntensity.value=K.environmentIntensity),Zn&&(je.setValue(G,"toneMappingExposure",A.toneMappingExposure),Kt.needsLights&&ql(_n,Xa),Et&&st.fog===!0&&zt.refreshFogUniforms(_n,Et),zt.refreshMaterialUniforms(_n,st,k,Z,x.state.transmissionRenderTarget[N.id]),Gc.upload(G,qa(Kt),_n,z)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Gc.upload(G,qa(Kt),_n,z),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&je.setValue(G,"center",J.center),je.setValue(G,"modelViewMatrix",J.modelViewMatrix),je.setValue(G,"normalMatrix",J.normalMatrix),je.setValue(G,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Fn=st.uniformsGroups;for(let Hn=0,ps=Fn.length;Hn<ps;Hn++){const va=Fn[Hn];q.update(va,Nn),q.bind(va,Nn)}}return Nn}function ql(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function No(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(N,K,rt){const st=jt.get(N);st.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),jt.get(N.texture).__webglTexture=K,jt.get(N.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:rt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){const rt=jt.get(N);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};const Or=G.createFramebuffer();this.setRenderTarget=function(N,K=0,rt=0){F=N,B=K,U=rt;let st=!0,J=null,Et=!1,Rt=!1;if(N){const Ot=jt.get(N);if(Ot.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(G.FRAMEBUFFER,null),st=!1;else if(Ot.__webglFramebuffer===void 0)z.setupRenderTarget(N);else if(Ot.__hasExternalTextures)z.rebindTextures(N,jt.get(N.texture).__webglTexture,jt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const $t=N.depthTexture;if(Ot.__boundDepthTexture!==$t){if($t!==null&&jt.has($t)&&(N.width!==$t.image.width||N.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(N)}}const ee=N.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Rt=!0);const re=jt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(re[K])?J=re[K][rt]:J=re[K],Et=!0):N.samples>0&&z.useMultisampledRTT(N)===!1?J=jt.get(N).__webglMultisampledFramebuffer:Array.isArray(re)?J=re[rt]:J=re,H.copy(N.viewport),ot.copy(N.scissor),et=N.scissorTest}else H.copy(qt).multiplyScalar(k).floor(),ot.copy(se).multiplyScalar(k).floor(),et=Ue;if(rt!==0&&(J=Or),Ut.bindFramebuffer(G.FRAMEBUFFER,J)&&st&&Ut.drawBuffers(N,J),Ut.viewport(H),Ut.scissor(ot),Ut.setScissorTest(et),Et){const Ot=jt.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ot.__webglTexture,rt)}else if(Rt){const Ot=jt.get(N.texture),ee=K;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,rt,ee)}else if(N!==null&&rt!==0){const Ot=jt.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ot.__webglTexture,rt)}L=-1},this.readRenderTargetPixels=function(N,K,rt,st,J,Et,Rt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),At){Ut.bindFramebuffer(G.FRAMEBUFFER,At);try{const Ot=N.texture,ee=Ot.format,re=Ot.type;if(!te.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-st&&rt>=0&&rt<=N.height-J&&G.readPixels(K,rt,st,J,fe.convert(ee),fe.convert(re),Et)}finally{const Ot=F!==null?jt.get(F).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(N,K,rt,st,J,Et,Rt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),At)if(K>=0&&K<=N.width-st&&rt>=0&&rt<=N.height-J){Ut.bindFramebuffer(G.FRAMEBUFFER,At);const Ot=N.texture,ee=Ot.format,re=Ot.type;if(!te.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(K,rt,st,J,fe.convert(ee),fe.convert(re),0);const Le=F!==null?jt.get(F).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,Le);const Pe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await SM(G,Pe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.deleteBuffer($t),G.deleteSync(Pe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,rt=0){const st=Math.pow(2,-rt),J=Math.floor(N.image.width*st),Et=Math.floor(N.image.height*st),Rt=K!==null?K.x:0,At=K!==null?K.y:0;z.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,rt,0,0,Rt,At,J,Et),Ut.unbindTexture()};const Kc=G.createFramebuffer(),Xl=G.createFramebuffer();this.copyTextureToTexture=function(N,K,rt=null,st=null,J=0,Et=null){Et===null&&(J!==0?(Vc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=J,J=0):Et=0);let Rt,At,Ot,ee,re,$t,Le,Pe,Ke;const Ze=N.isCompressedTexture?N.mipmaps[Et]:N.image;if(rt!==null)Rt=rt.max.x-rt.min.x,At=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,ee=rt.min.x,re=rt.min.y,$t=rt.isBox3?rt.min.z:0;else{const bn=Math.pow(2,-J);Rt=Math.floor(Ze.width*bn),At=Math.floor(Ze.height*bn),N.isDataArrayTexture?Ot=Ze.depth:N.isData3DTexture?Ot=Math.floor(Ze.depth*bn):Ot=1,ee=0,re=0,$t=0}st!==null?(Le=st.x,Pe=st.y,Ke=st.z):(Le=0,Pe=0,Ke=0);const Ee=fe.convert(K.format),Kt=fe.convert(K.type);let sn;K.isData3DTexture?(z.setTexture3D(K,0),sn=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(z.setTexture2DArray(K,0),sn=G.TEXTURE_2D_ARRAY):(z.setTexture2D(K,0),sn=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const Ce=G.getParameter(G.UNPACK_ROW_LENGTH),Nn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),nn=G.getParameter(G.UNPACK_SKIP_PIXELS),Zn=G.getParameter(G.UNPACK_SKIP_ROWS),Xa=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ze.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ze.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ee),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$t);const je=N.isDataArrayTexture||N.isData3DTexture,_n=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){const bn=jt.get(N),Fn=jt.get(K),Hn=jt.get(bn.__renderTarget),ps=jt.get(Fn.__renderTarget);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let va=0;va<Ot;va++)je&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,J,$t+va),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(K).__webglTexture,Et,Ke+va)),G.blitFramebuffer(ee,re,Rt,At,Le,Pe,Rt,At,G.DEPTH_BUFFER_BIT,G.NEAREST);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||jt.has(N)){const bn=jt.get(N),Fn=jt.get(K);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,Kc),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xl);for(let Hn=0;Hn<Ot;Hn++)je?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,J,$t+Hn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,J),_n?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fn.__webglTexture,Et,Ke+Hn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fn.__webglTexture,Et),J!==0?G.blitFramebuffer(ee,re,Rt,At,Le,Pe,Rt,At,G.COLOR_BUFFER_BIT,G.NEAREST):_n?G.copyTexSubImage3D(sn,Et,Le,Pe,Ke+Hn,ee,re,Rt,At):G.copyTexSubImage2D(sn,Et,Le,Pe,ee,re,Rt,At);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else _n?N.isDataTexture||N.isData3DTexture?G.texSubImage3D(sn,Et,Le,Pe,Ke,Rt,At,Ot,Ee,Kt,Ze.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(sn,Et,Le,Pe,Ke,Rt,At,Ot,Ee,Ze.data):G.texSubImage3D(sn,Et,Le,Pe,Ke,Rt,At,Ot,Ee,Kt,Ze):N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,Le,Pe,Rt,At,Ee,Kt,Ze.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,Le,Pe,Ze.width,Ze.height,Ee,Ze.data):G.texSubImage2D(G.TEXTURE_2D,Et,Le,Pe,Rt,At,Ee,Kt,Ze);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,nn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Zn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xa),Et===0&&K.generateMipmaps&&G.generateMipmap(sn),Ut.unbindTexture()},this.copyTextureToTexture3D=function(N,K,rt=null,st=null,J=0){return Vc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,rt,st,J)},this.initRenderTarget=function(N){jt.get(N).__webglFramebuffer===void 0&&z.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?z.setTextureCube(N,0):N.isData3DTexture?z.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?z.setTexture2DArray(N,0):z.setTexture2D(N,0),Ut.unbindTexture()},this.resetState=function(){B=0,U=0,F=null,Ut.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ie._getUnpackColorSpace()}}const XA="/cassell-chronicle/",mo=r=>`${XA}assets/cinema/${r}`;function $n(r){const e=Math.sin(r*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function WA(r,e,i,s,l){if(r.length<3)return[];const u=[],d=h=>(h[0]-e)*s+(h[1]-i)*l;for(let h=0;h<r.length;h++){const m=r[h],v=r[(h+1)%r.length],g=d(m),p=d(v);if(g<=0&&u.push(m),g<0&&p>0||g>0&&p<0){const _=g/(g-p);u.push([m[0]+(v[0]-m[0])*_,m[1]+(v[1]-m[1])*_])}}return u}function YA(){const r=[];r.push([0,.02]);const e=[{count:7,rx:.22,ry:.24,jitter:.07},{count:13,rx:.48,ry:.5,jitter:.11},{count:16,rx:.78,ry:.78,jitter:.14},{count:17,rx:1.04,ry:1.02,jitter:.14}];let i=1;for(const u of e)for(let d=0;d<u.count;d++){const h=d/u.count*Math.PI*2+($n(i*3.1)-.5)*.34,m=.88+$n(i*5.7)*.24,v=Math.cos(h)*u.rx*m+($n(i*7.3)-.5)*u.jitter,g=Math.sin(h)*u.ry*m+($n(i*9.1)-.5)*u.jitter;r.push([v,g]),i++}const s=[],l=[[-1.02,-1.02],[1.02,-1.02],[1.02,1.02],[-1.02,1.02]];for(let u=0;u<r.length;u++){const[d,h]=r[u];let m=l;for(let T=0;T<r.length;T++){if(u===T)continue;const[S,x]=r[T],R=(d+S)*.5,b=(h+x)*.5,A=S-d,P=x-h;if(m=WA(m,R,b,A,P),m.length<3)break}if(m.length<3)continue;let v=0,g=0;for(const T of m)v+=T[0],g+=T[1];v/=m.length,g/=m.length;const p=Math.hypot(v,g),_=p>.001?v/p:($n(u*11.3)-.5)*2,M=p>.001?g/p:($n(u*13.7)-.5)*2,E=new at($n(u*17.9)-.5,$n(u*23.3)-.5,($n(u*29.1)-.5)*.45).normalize();s.push({poly:m,cx:v,cy:g,dist:p,delay:Math.min(.32,p*.2+$n(u*31.7)*.05),vx:_*(.14+$n(u*37.3)*.24),vy:M*.09+(p<.45?.14:-.06)+($n(u*41.1)-.5)*.08,vz:.35+$n(u*43.9)*.65,grav:3.35+$n(u*47.3)*1.45,rotAxis:E,rotSpeed:1.85+$n(u*53.1)*2.65,seed:$n(u*59.7)})}return s}class ZA{constructor(e,i,s,l){lt(this,"act",0);lt(this,"active",!1);lt(this,"disposed",!1);lt(this,"act1Color",null);lt(this,"act1Depth",null);lt(this,"act1Aspect",1920/1088);lt(this,"liveCamShift",new _e(0,0));lt(this,"liveSunBreath",.85);lt(this,"act2Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!0,mp4:mo("erii-judgment.mp4"),webm:mo("erii-judgment.webm")});lt(this,"act2Poster",null);lt(this,"act2PosterAspect",16/9);lt(this,"act2Loading",!1);lt(this,"act3Video",{el:null,tex:null,ready:!1,blocked:!1,failed:!1,wantPlaying:!1,playSeq:0,loop:!1,mp4:mo("erii-redwell.mp4"),webm:mo("erii-redwell.webm")});lt(this,"act3Poster",null);lt(this,"act3PosterAspect",16/9);lt(this,"act3Loading",!1);lt(this,"shatterScene",new o2);lt(this,"shatterCam",new Fi(42,16/9,.1,20));lt(this,"shatterMesh");lt(this,"shatterMat");lt(this,"disposables",[]);lt(this,"phase","idle");lt(this,"phaseTime",0);lt(this,"redWellTime",0);lt(this,"redWellWaitTime",0);lt(this,"redWellDuration",6.2);lt(this,"onActChange");lt(this,"onAudioEvent");this.loader=e,this.fallbackDepth=i,this.onActChange=s,this.onAudioEvent=l,this.shatterCam.position.set(0,0,1/Math.tan(21*Math.PI/180)),this.shatterCam.lookAt(0,0,0);const{geometry:u,material:d}=this.createShatterOverlay();this.shatterMat=d,this.shatterMesh=new Ki(u,d),this.shatterMesh.frustumCulled=!1,this.shatterMesh.visible=!1,this.shatterScene.add(this.shatterMesh),this.disposables.push(u,d)}createShatterOverlay(){const e=YA(),i=[],s=[],l=[],u=[],d=[],h=[];for(const g of e){const p=g.poly.length;for(let _=0;_<p;_++){const M=g.poly[_],E=g.poly[(_+1)%p],T=[[g.cx,g.cy,0],[M[0],M[1],1],[E[0],E[1],1]];for(const[S,x,R]of T)i.push(S,x,0),s.push(S*.5+.5,x*.5+.5),l.push(g.cx,g.cy,g.dist),u.push(g.vx,g.vy,g.vz),d.push(g.rotAxis.x,g.rotAxis.y,g.rotAxis.z),h.push(g.delay,g.grav,g.rotSpeed,R)}}const m=new Ur;m.setAttribute("position",new bi(i,3)),m.setAttribute("uv",new bi(s,2)),m.setAttribute("aCenter",new bi(l,3)),m.setAttribute("aVel",new bi(u,3)),m.setAttribute("aAxis",new bi(d,3)),m.setAttribute("aParam",new bi(h,4));const v=new da({transparent:!0,depthWrite:!1,depthTest:!0,side:fa,uniforms:{uTex:{value:null},uDepth:{value:this.fallbackDepth},uTime:{value:0},uAspect:{value:16/9},uImgAspect:{value:1920/1088},uFocus:{value:new _e(.3,.56)},uCamShift:{value:new _e(0,0)},uParallax:{value:.024},uSunBreath:{value:.85}},vertexShader:`
        attribute vec3 aCenter;
        attribute vec3 aVel;
        attribute vec3 aAxis;
        attribute vec4 aParam;
        uniform float uTime;
        uniform float uAspect;
        varying vec2 vScreenUv;
        varying float vEdge;
        varying float vAlpha;
        varying float vCrackGlow;
        varying float vTiltLight;

        vec3 rotAxisAngle(vec3 v, vec3 k, float a) {
          float c = cos(a);
          float s = sin(a);
          return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
        }

        void main() {
          vScreenUv = uv;
          vEdge = aParam.w;
          float delay = aParam.x;
          float grav = aParam.y;
          float rotSpd = aParam.z;
          float dist = aCenter.z;

          // Crack propagation wave from screen center (0.00s -> 0.34s)
          float crackWave = smoothstep(dist * 0.20, dist * 0.20 + 0.13, uTime);
          vCrackGlow = crackWave * (1.0 - smoothstep(0.68, 1.42, uTime));

          // Micro tension tremor right before breaking free
          float preShake = crackWave * (1.0 - smoothstep(0.30 + delay, 0.36 + delay, uTime));
          vec2 jitter = vec2(sin(uTime * 88.0 + dist * 40.0), cos(uTime * 74.0 + aCenter.x * 30.0)) * 0.0045 * preShake;

          // Physical gravity collapse + 3D tumble (starts at t = 0.30 + delay)
          float fallT = max(0.0, uTime - (0.30 + delay));
          vec3 localPos = vec3(position.xy - aCenter.xy, 0.0);
          localPos.x *= uAspect;
          float gapScale = 1.0 - 0.032 * smoothstep(0.0, 0.12, fallT);
          localPos *= gapScale;

          float angle = fallT * fallT * rotSpd * 1.45;
          vec3 rotLocal = rotAxisAngle(localPos, normalize(aAxis), angle);

          vec3 centerWorld = vec3((aCenter.x + jitter.x) * uAspect, aCenter.y + jitter.y, 0.0);
          // True ballistic gravity drop y = v0*t - 0.5*g*t^2 + outward burst + depth rush
          centerWorld.x += aVel.x * fallT * uAspect;
          centerWorld.y += aVel.y * fallT - 0.5 * grav * fallT * fallT;
          centerWorld.z += aVel.z * fallT * 0.55 - fallT * fallT * 0.85;

          vTiltLight = abs(sin(angle)) * smoothstep(0.0, 0.22, fallT);
          // Every shard reaches full 0% alpha by fallT = 1.05s (max time = 0.30 + 0.32 + 1.05 = 1.67s < 1.72s dur!)
          vAlpha = 1.0 - smoothstep(0.55, 1.05, fallT);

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
        varying float vEdge;
        varying float vAlpha;
        varying float vCrackGlow;
        varying float vTiltLight;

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
          // Match Act 1 2.5D depth parallax at the exact moment of fracture so Frame 0 has zero spatial jump
          float d = texture2D(uDepth, clamp(baseUv, 0.004, 0.996)).r;
          for (int i = 0; i < 3; i++) {
            vec2 off = uCamShift * (d - 0.44) * uParallax;
            float dNext = texture2D(uDepth, clamp(baseUv - off, 0.004, 0.996)).r;
            d = mix(d, dNext, 0.55);
          }
          vec2 safeUv = clamp(baseUv - uCamShift * (d - 0.44) * uParallax, 0.002, 0.998);
          vec3 col = texture2D(uTex, safeUv).rgb;
          // Encode linear RGB back to sRGB output space (exact parity with main CinemaStageEngine shader!)
          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          // Match Act 1 lift (0.14), warm Tokyo sun halo, and cinema vignette so Frame 0 is 100% seamless
          col += 0.14 * col * (1.0 - col);
          vec2 sunUv = vec2(0.767, 0.715);
          float sDist = length((safeUv - sunUv) * vec2(1.25, 1.0));
          col += vec3(1.0, 0.78, 0.54) * exp(-sDist * sDist * 5.2) * (0.085 * uSunBreath);
          float vDist = length((vScreenUv - 0.5) * vec2(1.08, 1.0));
          col *= 1.0 - smoothstep(0.46, 0.98, vDist) * 0.22;

          // Crisp crimson-gold glowing glass fracture edge along shard perimeter
          float bevel = smoothstep(0.86, 0.992, vEdge);
          float hairline = smoothstep(0.965, 1.0, vEdge);
          vec3 crackCol = mix(vec3(1.0, 0.26, 0.34), vec3(1.0, 0.86, 0.60), hairline);
          col += crackCol * bevel * vCrackGlow * 1.45;
          // Specular glass sheen catching light as the shard tumbles downward
          col += vec3(1.0, 0.72, 0.78) * vTiltLight * (0.14 + 0.32 * bevel);
          gl_FragColor = vec4(max(col, vec3(0.0)), vAlpha);
        }
      `});return{geometry:m,material:v}}preload(){this.disposed||(!this.act2Loading&&!this.act2Poster&&(this.act2Loading=!0,this.loader.load(mo("erii-judgment-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=Bn,e.minFilter=fn,e.magFilter=fn,e.wrapS=li,e.wrapT=li;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act2PosterAspect=i.width/i.height),this.act2Poster=e,this.disposables.push(e)},void 0,()=>{this.act2Loading=!1}),this.initVideoSlot(this.act2Video)),!this.act3Loading&&!this.act3Poster&&(this.act3Loading=!0,this.loader.load(mo("erii-redwell-poster.webp"),e=>{if(this.disposed){e.dispose();return}e.colorSpace=Bn,e.minFilter=fn,e.magFilter=fn,e.wrapS=li,e.wrapT=li;const i=e.image;i!=null&&i.width&&(i!=null&&i.height)&&(this.act3PosterAspect=i.width/i.height),this.act3Poster=e,this.disposables.push(e)},void 0,()=>{this.act3Loading=!1}),this.initVideoSlot(this.act3Video)))}initVideoSlot(e){if(typeof document>"u"||e.el||this.disposed)return;const i=document.createElement("video");i.muted=!0,i.defaultMuted=!0,i.playsInline=!0,i.setAttribute("playsinline",""),i.setAttribute("webkit-playsinline",""),i.loop=e.loop,i.preload="auto",i.crossOrigin="anonymous";const s=document.createElement("source");s.src=e.mp4,s.type="video/mp4",i.appendChild(s);let l=s;if(e.webm){const m=document.createElement("source");m.src=e.webm,m.type="video/webm",i.appendChild(m),l=m}const u=()=>{this.disposed||(e.ready=!0,e.failed=!1,e===this.act3Video&&Number.isFinite(i.duration)&&i.duration>1.2&&(this.redWellDuration=Math.min(12,i.duration+.25)),e.wantPlaying&&i.paused&&!document.hidden&&this.attemptPlay(e))},d=()=>{this.disposed||(e.failed=!0,e.ready=!1)};i.addEventListener("loadeddata",u),i.addEventListener("canplay",u),l.addEventListener("error",d),i.addEventListener("error",d),i.load();const h=new KM(i);h.colorSpace=Bn,h.minFilter=fn,h.magFilter=fn,h.generateMipmaps=!1,e.el=i,e.tex=h,this.disposables.push(h)}attemptPlay(e){const i=e.el;if(!i||this.disposed)return;e.blocked=!1;const s=++e.playSeq;try{const l=i.play();l&&typeof l.catch=="function"&&l.catch(u=>{const d=u&&typeof u=="object"&&"name"in u?String(u.name):"";this.disposed||e.playSeq!==s||!e.wantPlaying||d==="AbortError"||(e.blocked=!0)})}catch{e.blocked=!0}}startVideoSlot(e,i){this.initVideoSlot(e);const s=e.el;if(e.wantPlaying=!0,e.blocked=!1,!!s){if(i)try{s.currentTime=0}catch{}this.attemptPlay(e)}}pauseVideoSlot(e,i){e.wantPlaying=!1,e.playSeq++;const s=e.el;if(s){try{s.pause()}catch{}if(i)try{s.currentTime=0}catch{}}}isSlotUsable(e,i){return!!(!i&&e.wantPlaying&&e.ready&&!e.blocked&&!e.failed&&e.el&&e.el.readyState>=2&&e.el.videoWidth>0&&e.tex)}setAct1Assets(e,i,s,l=.024){this.act1Color=e,this.act1Depth=i,this.act1Aspect=s,this.shatterMat.uniforms.uTex.value=e,this.shatterMat.uniforms.uDepth.value=i,this.shatterMat.uniforms.uImgAspect.value=s,this.shatterMat.uniforms.uParallax.value=l}syncCamera(e,i,s){this.liveCamShift.set(e,i),this.liveSunBreath=.78+.22*Math.sin(s*.62)}onVisibilityChange(e,i=!1){if(e){if(this.act2Video.el&&!this.act2Video.el.paused){this.act2Video.playSeq++;try{this.act2Video.el.pause()}catch{}}if(this.act3Video.el&&!this.act3Video.el.paused){this.act3Video.playSeq++;try{this.act3Video.el.pause()}catch{}}}else this.active&&!i&&(this.act===1&&this.act2Video.wantPlaying&&this.attemptPlay(this.act2Video),this.act===2&&this.act3Video.wantPlaying&&this.attemptPlay(this.act3Video))}enter(e){var i;this.active=!0,this.act=0,this.phase="idle",this.phaseTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.shatterMesh.visible=!1,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),this.preload(),(i=this.onActChange)==null||i.call(this,0)}leave(){var e;this.active=!1,this.phase="idle",this.phaseTime=0,this.redWellTime=0,this.redWellWaitTime=0,this.shatterMesh.visible=!1,this.pauseVideoSlot(this.act2Video,!1),this.pauseVideoSlot(this.act3Video,!1),this.act!==0&&(this.act=0,(e=this.onActChange)==null||e.call(this,0))}triggerNext(e){var i,s,l,u;return!this.active||this.phase!=="idle"?!1:this.act===0?(this.preload(),this.act=1,this.phase="shatter",this.phaseTime=0,this.shatterMat.uniforms.uCamShift.value.copy(this.liveCamShift),this.shatterMat.uniforms.uSunBreath.value=this.liveSunBreath,this.shatterMesh.visible=!e&&!!this.act1Color,this.shatterMat.uniforms.uTime.value=0,e||this.startVideoSlot(this.act2Video,!0),(i=this.onActChange)==null||i.call(this,1),(s=this.onAudioEvent)==null||s.call(this,"shatter"),!0):this.act===1?(this.preload(),this.phase="plunge",this.phaseTime=0,this.redWellTime=0,this.redWellWaitTime=0,(l=this.onAudioEvent)==null||l.call(this,"redwell"),!0):this.act===2?(this.phase="wake",this.phaseTime=0,(u=this.onAudioEvent)==null||u.call(this,"wake"),!0):!1}setAspect(e){this.shatterCam.aspect=e,this.shatterCam.updateProjectionMatrix(),this.shatterMat.uniforms.uAspect.value=e}update(e,i){var E,T,S;let s=0,l=0,u=0,d=0,h=0,m=!1;if(!this.active)return{act:0,colorTex:null,depthTex:null,aspect:1920/1088,focusUv:[.3,.56],isVideoActive:!1,sinkOffsetY:0,zoomBoost:0,impactRush:0,wellPlunge:0,dreamBloom:0,audioDuck:!1,redWellProgress:0};if(this.phase==="shatter"){this.phaseTime+=e;const x=i?.65:1.72;if(i)h=Math.sin(Math.min(1,this.phaseTime/x)*Math.PI)*.42;else{this.shatterMat.uniforms.uTime.value=this.phaseTime;const R=ti.clamp((this.phaseTime-.24)/1.15,0,1),b=1-Math.pow(1-R,3);s=(1-b)*.055*ti.smoothstep(this.phaseTime,.18,.36),l=(1-b)*.075*ti.smoothstep(this.phaseTime,.18,.36);const A=ti.smoothstep(this.phaseTime,.28,.42),P=1-ti.smoothstep(.46,.88,this.phaseTime);u=A*P,m=this.phaseTime<.34}this.phaseTime>=x&&(this.phase="idle",this.phaseTime=0,this.shatterMesh.visible=!1)}else if(this.phase==="plunge"){this.phaseTime+=e;const x=i?.75:1.45,R=ti.clamp(this.phaseTime/x,0,1);i?h=Math.sin(R*Math.PI)*.38:(d=Math.sin(R*Math.PI),s=R<.48?-R*.08:(1-R)*.055,l=d*.045),R>=.48&&this.act!==2&&(this.act=2,this.redWellTime=0,this.redWellWaitTime=0,this.pauseVideoSlot(this.act2Video,!1),i||this.startVideoSlot(this.act3Video,!0),(E=this.onActChange)==null||E.call(this,2)),this.act===2&&this.advanceRedWellClock(e,i),this.phaseTime>=x&&(this.phase="idle",this.phaseTime=0)}else if(this.phase==="wake"){this.phaseTime+=e;const x=i?.85:1.65,R=ti.clamp(this.phaseTime/x,0,1);h=Math.sin(R*Math.PI),R>=.52&&this.act!==0&&(this.act=0,this.pauseVideoSlot(this.act2Video,!0),this.pauseVideoSlot(this.act3Video,!0),(T=this.onActChange)==null||T.call(this,0)),this.phaseTime>=x&&(this.phase="idle",this.phaseTime=0)}else if(this.act===2){this.advanceRedWellClock(e,i);const x=!!(!i&&this.act3Video.el&&this.act3Video.el.ended);(this.redWellTime>=this.redWellDuration||x&&this.redWellTime>1.8)&&(this.phase="wake",this.phaseTime=0,(S=this.onAudioEvent)==null||S.call(this,"wake"))}i&&(this.act2Video.wantPlaying&&this.pauseVideoSlot(this.act2Video,!1),this.act3Video.wantPlaying&&this.pauseVideoSlot(this.act3Video,!1));let v=this.act1Color,g=this.act1Depth,p=this.act1Aspect,_=[.3,.56],M=!1;if(this.act===1){const x=this.isSlotUsable(this.act2Video,i);M=x,v=x?this.act2Video.tex:this.act2Poster??this.act1Color,g=this.fallbackDepth,p=x&&this.act2Video.el?this.act2Video.el.videoWidth/this.act2Video.el.videoHeight:this.act2Poster?this.act2PosterAspect:this.act1Aspect,_=[.42,.5]}else if(this.act===2){const x=this.isSlotUsable(this.act3Video,i);M=x,v=x?this.act3Video.tex:this.act3Poster??this.act2Poster??this.act1Color,g=this.fallbackDepth,p=x&&this.act3Video.el?this.act3Video.el.videoWidth/this.act3Video.el.videoHeight:this.act3Poster?this.act3PosterAspect:16/9,_=[.48,.5]}return{act:this.act,colorTex:v,depthTex:g,aspect:p,focusUv:_,isVideoActive:M,sinkOffsetY:s,zoomBoost:l,impactRush:u,wellPlunge:d,dreamBloom:h,audioDuck:m,redWellProgress:this.act===2?ti.clamp(this.redWellTime/this.redWellDuration,0,1):0}}advanceRedWellClock(e,i){if(i){this.redWellTime+=e;return}const s=this.act3Video.el;if(!this.act3Video.ready&&!this.act3Video.blocked&&!this.act3Video.failed&&this.redWellWaitTime<1.8){this.redWellWaitTime+=e;return}s&&this.isSlotUsable(this.act3Video,!1)&&!s.paused&&s.currentTime>0?this.redWellTime=Math.max(this.redWellTime,s.currentTime):this.redWellTime+=e}renderOverlay(e){if(!this.active||!this.shatterMesh.visible)return;const i=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.shatterScene,this.shatterCam),e.autoClear=i}teardownVideoSlot(e){if(this.pauseVideoSlot(e,!1),e.el){for(;e.el.firstChild;)e.el.removeChild(e.el.firstChild);e.el.removeAttribute("src"),e.el.load(),e.el=null}e.tex=null,e.ready=!1}dispose(){this.disposed=!0,this.teardownVideoSlot(this.act2Video),this.teardownVideoSlot(this.act3Video);for(const e of this.disposables)e.dispose();this.disposables=[]}}const{sin:Mt,cos:an,PI:De,max:un,min:Bl,floor:v2}=Math,mn=2*De,oi=r=>Bl(1,un(0,r)),It=(r,e,i)=>{const s=oi((i-r)/(e-r));return s*s*(3-2*s)},ze=r=>r-v2(r),Tt=r=>ze(7317*Mt(r*71.31+2.387));function tn(r,e,i,s,l,u,d){r.strokeStyle=d,r.lineWidth=u,r.beginPath(),r.moveTo(e,i),r.lineTo(s,l),r.stroke()}function pe(r,e,i,s,l,u,d=0){r.beginPath(),r.ellipse(e,i,s,l,0,0,mn),d?(r.strokeStyle=u,r.lineWidth=d,r.stroke()):(r.fillStyle=u,r.fill())}function me(r,e,i,s,l,u){r.save(),r.translate(e,i),r.scale(s,l);const d=r.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,u),d.addColorStop(1,"transparent"),r.fillStyle=d,r.fillRect(-1,-1,2,2),r.restore()}const Xc=new $M([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([r,e])=>new at(r,e,0)));Xc.arcLengthDivisions=2048;const Ar=Xc.getLength(),Cl=Ar/22;function up(r){const e=oi(r/Ar);return Xc.getPointAt(e).addScaledVector(Xc.getTangentAt(e),r-e*Ar)}function jA(r,e){const i=(e<3?e-3:(e-3)%64.64)*Cl,s=(e-3+64.64)%64.64,l=s>63?s-64.64:s;if(l>-.85&&l<.65&&(r.save(),r.globalAlpha=It(-.85,0,l)*It(.65,.08,l),r.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),me(r,1804,865,29,52,"#ffc16e"),r.restore()),i<0||i>Ar*2.12+2)return;r.save(),r.beginPath(),r.moveTo(20,760),r.lineTo(1760,760),r.lineTo(1803,835),r.lineTo(1812,886),r.lineTo(1860,1020),r.lineTo(20,1020),r.clip();const u=(1.12*Ar-128)/22;for(let h=23;h>=0;h--){const m=h===0?78:h===1?50:u,v=i-(h===0?39:h===1?103:128+(h-1.5)*u);if(v<-m||v>Ar+m)continue;const g=up(v-m*.34),p=up(v+m*.34);r.save(),r.translate((g.x+p.x)/2,(g.y+p.y)/2),r.rotate(Math.atan2(g.y-p.y,g.x-p.x)),r.translate(-m/2,-1),r.fillStyle="#181c25",r.fillRect(0,-5,m+.6,4);for(let _=0;_<4;_++)pe(r,m*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(r.fillStyle="#241d21",r.fillRect(1,-15,m-2,11),r.fillStyle="#36323a",r.fillRect(1,-16,m-2,2),tn(r,2,-16,m-2,-16,.9,"#efc69a"),h>=2){for(let _=0;_<10;_++){const M=5+_*7.5;r.fillStyle=Tt(h*19+_)>.33?"#e1ae6a":"#765342",r.fillRect(M,-13,5,6),r.fillStyle="#593727",r.fillRect(M+2,-13,.7,6)}tn(r,2,-5,m-2,-5,.8,"#b3906b"),h===23&&me(r,1,-7,7,6,"#ff5422")}else if(!h){r.fillStyle="#161a22",r.fillRect(2,-17,56,13),r.fillRect(58,-21,18,16),r.fillRect(9,-25,5,10),r.fillRect(7,-26,9,3),r.fillStyle="#efbb77",r.fillRect(64,-18,6,6);for(let _=0;_<3;_++)pe(r,17+_*11,-5,5,5,"#574948",1);me(r,2,-10,11,6,"#ffe1aa")}r.restore()}r.restore();const d=r.createLinearGradient(100,0,350,0);if(d.addColorStop(0,"black"),d.addColorStop(1,"transparent"),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle=d,r.fillRect(0,700,350,380),r.restore(),i>12&&i<Ar+3.4*Cl)for(let h=0;h<46;h++){const m=3.4*ze(h/46+e/3.4);if(m*Cl>i-12||i-12-m*Cl>Ar)continue;const v=up(i-12-m*Cl);r.save(),r.globalAlpha=.55*(1-m/3.4)*It(115,330,v.x),me(r,v.x-10*m-m*m*(3+2*Mt(e*.95)),v.y-25-26*m+Mt(h*3)*m*4,9+m*15,6+m*10,"#fff9ed"),r.restore()}}function hm(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(.7+Mt(l)*1.25),r.scale(s,s*(.13+.87*Math.abs(an(l*.73)))),r.beginPath(),r.moveTo(-1,0),r.quadraticCurveTo(0,-.76,1,0),r.quadraticCurveTo(.2,.72,-1,0),r.fillStyle=an(l*.73)>0?"#f0ba59":"#b27632",r.fill(),tn(r,-1,0,.8,0,.06,"#fff1b5"),r.restore()}const QA=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function KA(r,e){r.save(),r.clip(QA),me(r,925-520*ze(e/17),490,137,119,"rgba(29,55,91,.17)"),r.restore(),jA(r,e);for(let i=0;i<56;i++){const s=i%3,l=2200*ze(Tt(i)-e*[1,3,7][s]/2200)-140,u=[375,715,1015][s]+Tt(i+21)*122+14*Mt(e*.35+i);me(r,l,u,120+Tt(i)*146,30+45*Tt(i+9),"rgba(209,228,252,"+(.06+.09*(1+Mt(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const s=ze(e/13+i*.51);r.globalAlpha=Mt(De*s),hm(r,1e3-80*s+18*Mt(e+i),452+s*202,5,e+i)}r.globalAlpha=1,me(r,917+55*Mt(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*Mt(e))+")");for(let i=0;i<38;i++)pe(r,1130+Tt(i)*435+Mt(i+e)*10,440*ze(Tt(i+5)-e*.024),.7+JA(i),1,"rgba(255,245,205,.52)")}function JA(r){return Tt(r+118)}function _2(r,e,i){const s=i?e%23:e%29,l=s-(i?s<6?3.2:s<14?10:18:s<10?5.6:s<19?14:25),u=It(0,i?.09:.075,l)*It(i?.28:.245,.115,l);if(!u)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,m,v,g,p]of d)r.save(),r.translate(h,m),r.rotate(p),r.beginPath(),r.moveTo(-v,0),r.quadraticCurveTo(0,-g*2.7,v,0),r.quadraticCurveTo(0,g*(-2.7+5*u),-v,0),r.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",r.fill(),r.beginPath(),r.moveTo(-v,0),r.quadraticCurveTo(0,g*(-2.2+4*u),v,0),r.lineWidth=i?1.35:h>1120?1.3:2.2,r.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",r.stroke(),r.restore()}const $A=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function tC(r,e){const i=e%14,s=It(.3,4,i),l=It(4,12,i),u=788+47*Mt(3*s*De)*(1-s)-141*l,d=233+481*s+46*l;if(r.save(),r.globalAlpha=It(.3,1,i)*It(12,11,i),i>=4){r.clip($A);for(const m of[0,.42]){const v=(i-4-m)/2.4;v>0&&v<1&&(r.save(),r.globalAlpha=.75*(1-v),pe(r,788,714,72*v,22*v,"#fff3c9",1.9),pe(r,788,716,72*v,22*v,"#31556da0",1.3),r.restore())}}r.translate(u,d);const h=It(3.75,4.16,i);h>0&&pe(r,1,3,16*h,3,"#24364799"),r.scale(1,1-.34*h),hm(r,0,0,17,Bl(4,i)*2.25+.17*Mt(i*1.8)),r.restore()}function eC(r,e){tC(r,e),_2(r,e,!0);for(const i of[!1,!0]){r.save(),r.translate(i?1393:1540,i?925:276),r.rotate(i?.12:.18);const s=i?108:107,l=i?48:24;for(let u=0;u<84;u++){const d=mn*(u/84+e/(i?-32:12)),h=s*an(d),m=l*Mt(d);if(i&&h<12&&h>-38&&m<-25||!i&&m<0&&Math.abs(h)<88)continue;const v=(e+5.7-(i?.32:0))%6;if(v<1.2){const p=an(d-(1.72-v*1.86));p>.948&&(r.save(),r.globalAlpha=It(.948,1,p)*Mt(De*v/1.2),tn(r,h*.95,m*.95,h*1.05,m*1.05,4,"#dbffff"),me(r,h,m,13,8,"#72f4ff"),r.restore())}const g=u%7===0?.88:.951;tn(r,h*g,m*g,h,m,u%7?1.1:2.4,u%7?"#88e8fcbb":"#efffff"),u%28===0&&me(r,h,m,16,11,"#91efff")}if(i){const u=ze(e/7);r.globalAlpha=.65*Mt(u*De),pe(r,0,0,s*u,l*u,"#adfcff",2)}r.restore()}me(r,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*Mt(e*.91))+")");for(let i=0;i<2;i++){const s=ze((e-i*.26)/8.8)*3.5;s<1&&(r.globalAlpha=.7*Mt(s*De),pe(r,738,505,96*s,23*s,"#fff2ca",1.5),r.globalAlpha=1)}me(r,521,577,14,26,"rgba(255,236,176,"+(.2+.15*Mt(e))+")")}const x2=r=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+r+".png",e},Wc=x2("prince89"),y2=x2("guestSource"),nC=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let br;function iC(r){if(!br){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});aC(i);const s=i.getImageData(0,0,440,587);for(let h=0;h<s.data.length;h+=4){const[m,v,g]=[s.data[h],s.data[h+1],s.data[h+2]];g>155&&v>140&&g-m>18&&(s.data[h+3]=0)}i.putImageData(s,0,0),br=document.createElement("canvas"),br.width=440,br.height=670;const l=br.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const m=h-220,v=378-.31*m,g=178-.135*m;l.drawImage(e,h,0,1,165,h,g-165,1,165),l.drawImage(e,h,165,1,200,h,g,1,v-g),l.drawImage(e,h,365,1,222,h,v,1,222)}const u=document.createElement("canvas");u.width=440,u.height=670;const d=u.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const m=.135*Bl(0,h-330);d.drawImage(br,0,h,440,1,m,h,440,1)}br=u}r.drawImage(br,1377,466,286,381*670/587)}function aC(r){r.save(),r.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");r.clip(e),r.drawImage(Wc,0,0,440,587),r.restore(),r.clip(nC,"evenodd"),r.drawImage(y2,0,0,440,587),r.strokeStyle="rgba(38,29,31,.75)",r.lineWidth=4,r.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),r.restore()}const S2=[],_o=document.createElement("canvas");function rC(r){if(_o.width===540||!r.naturalWidth)return;_o.width=540,_o.height=590;const e=_o.getContext("2d",{willReadFrequently:!0});e.drawImage(r,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),s=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],u=new Float32Array(s),d=[];for(let h=0;h<590;h++)for(let m=0;m<540;m++)s[(h*540+m)*4+3]=0;for(const[h,m,v,g,p]of l){const _=an(p),M=Mt(p);for(let E=un(1,m-v-g);E<Bl(589,m+v+g);E++)for(let T=un(1,h-v-g);T<Bl(539,h+v+g);T++){const S=T-h,x=E-m,R=Math.pow(Math.abs((S*_+x*M)/v),4)+Math.pow(Math.abs((x*_-S*M)/g),4);if(R>2.65)continue;const b=(E*540+T)*4;s[b+3]===0&&d.push(b),s[b+3]=un(s[b+3],255*It(2.65,1,R))}}for(const h of d){const m=Math.floor(h/2160),v=h/4%540,g=(m*540+(m>470?328:v>260?207:109))*4;for(let p=0;p<3;p++)u[h+p]=s[g+p]}for(let h=0;h<130;h++)for(const m of d)for(let v=m;v<m+3;v++){const g=(u[v-4]+u[v+4]+u[v-2160]+u[v+2160])*.25;u[v]+=1.88*(g-u[v])}for(const h of d)for(let m=0;m<3;m++)s[h+m]=u[h+m]+(Tt(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,m,v,g]of[[1466,476,84,84],[1334,629,181,63]]){const p=document.createElement("canvas");p.width=v,p.height=g;const _=p.getContext("2d",{willReadFrequently:!0});_.drawImage(r,h,m,v,g,0,0,v,g);const M=_.getImageData(0,0,v,g);for(let E=0;E<v*g;E++){const T=E*4,S=((m-120+Math.floor(E/v))*540+h-1200+E%v)*4;M.data[T+3]=s[S+3]*It(9,43,s[S+2]-M.data[T+2])}_.putImageData(M,0,0),S2.push(p)}}function R_(r,e,i,s,l){r.save(),r.translate(e,i),r.scale(s,s),r.rotate(-.24);const u=It(-.55,.28,an(l*.153)),d=Mt(l)*.79*u+.36+.12*(1-u);for(const h of[-1,1]){r.save(),r.scale(h,1),r.rotate(.1*an(l));const m=-d*.48;r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(.18,m*.8,.5,m);for(let g=1;g<=6;g++)r.quadraticCurveTo(.54-g*.045,m+g*.026+.018,.51-g*.045,m+g*.019);r.quadraticCurveTo(.1,.12,0,.06);const v=r.createLinearGradient(0,0,.43,m);v.addColorStop(0,h===1?"#fae2c3":"#c99e76"),v.addColorStop(1,"#fffdf5"),r.fillStyle=v,r.fill(),r.strokeStyle="#fff7dc",r.lineWidth=.009,r.stroke(),r.restore()}r.fillStyle="#fff7e1",r.beginPath(),r.moveTo(-.23,.12),r.lineTo(-.19,.2),r.lineTo(.07,.03),r.fill(),pe(r,0,.03,.12,.054,"#fff7e9"),pe(r,.106,-.015,.042,.04,"#fff8ee"),tn(r,.14,-.018,.184,-.012,.016,"#d39a54"),r.restore()}function sC(r,e,i,s,l,u,d,h){const m=d%16,v=(h%13-3.1)/.85;if(v>0&&v<1){r.save(),r.globalAlpha=Mt(De*v);const g=1085+37*v,p=683-43*v;tn(r,g-3,p+4,g+3,p-4,1.7,"#fff5c9"),me(r,g,p,9,6,"#ffe19a"),r.restore()}(e%29<l||e%29>l+.26)&&_2(r,e,!1),_o.width===540&&r.drawImage(_o,1200,120),S2.forEach((g,p)=>{const _=ze(u/(10+p*3)+(p?.77:.59));r.save(),r.globalAlpha=It(0,.14,_)*It(1,.81,_)*(1-i*It(390,460,_*855)),r.translate(1435+105*Mt(_*6+p)+p*68,855*_),r.rotate(1.15*Mt(_*8+p));const M=an(_*17);r.scale(.94,p===0?.1+.9*Math.abs(M):.79+.21*M),p===0&&M<0&&(r.globalAlpha*=1-.36*It(0,.25,-M)),r.drawImage(g,-g.width/2,-g.height/2),r.restore()});for(let g=0;g<5;g++){let p=ze((u+1.4*g)/8.7);r.globalAlpha=Mt(p*De)*.94;const _=g<2?420+132*g+95*Mt(5*p+g):1210+68*g+p*150+60*Mt(5*p+g);i&&_>1360&&p>.35&&p<.8&&(r.globalAlpha*=1-i),hm(r,_,-12+1140*p,15+g*4,u*1.7+g)}r.globalAlpha=1;for(let g=0;g<7;g++){const p=ze(d/12.4+g/7);r.globalAlpha=It(0,.12,p)*It(1,.87,p)*(1-i*.78*It(340,440,490-460*p)),R_(r,1302+363*p+74*Mt(g*8+p*2),465+g*9-498*p-52*Mt(4*p+g),[38,64,49,85,46,58,36][g],g*3+11*d-3.45*Mt(3.1*d+g))}if(!s&&m>2&&m<3&&(r.globalAlpha=.78*Mt(De*(m-2))*(1-It(0,.45,i)),R_(r,1970-530*(m-2),345-375*(m-2),246,d*11)),r.globalAlpha=1,!i&&m>7&&m<9){const g=(m-7)/2;r.globalAlpha=Mt(g*De)*.65,me(r,1110,606+65*g,19,13,"#fff4b6"),r.globalAlpha=1}if(i>0&&Wc.naturalWidth){if(r.save(),r.translate(1534,707),r.rotate(-.31),r.globalAlpha=i*.74,pe(r,0,2,56,3,"rgba(16,20,30,.35)"),r.restore(),r.save(),r.globalAlpha=It(.12,.81,i),i<1){r.beginPath();for(let g=0;g<2;g++)for(let p=0;p<=60;p++){const _=5*(g?60-p:p);r.lineTo(1372+_,702+(g?1:-1)*(i*(g?215:340)+8*Mt(_*.17)+5*Mt(_*.47)))}r.clip()}y2.naturalWidth?iC(r):r.drawImage(Wc,1377,466,286,381),r.restore()}}function oC(r,e,i,s,l,u,d){const h=e%19,m=h>4&&h<4.85&&s<0?Mt((h-4)*3.69)**2:0,v=e%6.7;if(v<1.2){const p=un(0,v-.82)**2;pe(r,1075-160*p,356+1490*p,2,1+v*3,"#bef2ffb3")}m&&(r.globalAlpha=m,me(r,636,91,520,275,"#a3dcffab"),me(r,1070,366,120,80,"#a4e6ff88"),tn(r,711,992,910,858,3,"#c9efff"),r.globalAlpha=1);for(let p=0;p<(d?100:240);p++){const _=p<9?i:p<125?.85*i+.15*e:.68*i+.32*e,E=ze(_*(.45+.5*Tt(p+3))+Tt(p+7))*1250-80,T=2100*Tt(p)-200+E*.215;if(T>1100&&T<1490&&E<405)continue;const S=It(1300,1690,T)*It(550,930,E),x=It(.13,.79,S*l);if(x>=1)continue;const R=p<9?3.4:1.1,b=((p<9?118:59)*u+2)*(1-x);tn(r,T,E,T-b*.215,E-b,R,S>.4?"#ffd6936a":p<9?"#cce6ff8c":"#c3e2ff48"),p<9&&u<.65&&pe(r,T,E,3.6,6.3,"#dcfaffae",1.3)}for(let p=0;p<12;p++){const _=ze(i*1.52+Tt(p)),M=p===0?737:p===1?862:560+405*Tt(p+12),E=p===0?610:p===1?323:655-(M-560)*.85+210*(Tt(p+27)-.5);if(_<.53){const T=(.53-_)*560;tn(r,E-T*.215-5,M-T-22,E-T*.215,M-T,1.4,"#c9eaff85");continue}if(r.globalAlpha=(1-_)*1.55,pe(r,E,M,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),p<2){const T=(_-.53)*46;for(const S of[-1,1])tn(r,E+S*T,M-1,E+S*T+7,M-1,2.2,"#ffcf8c"),tn(r,E+S*T-4,M+2,E+S*T+4,M+2,2,"#362b36")}r.globalAlpha=1}const g=i%5.6-1;if(g>0&&g<1.83){const p=It(0,1.38,g),_=un(0,g-1.38),M=1009-30*p+_*10,E=735+47*p+_*_*704;r.save(),r.globalAlpha=It(0,.6,g)*It(1.83,1.64,g),pe(r,M,E,3.5,5+_*13,"#263346"),pe(r,M-1,E-2,1.8,3,"#caecff"),r.restore()}if(s>.32&&s<1.84){const p=It(.32,1.86,s),_=1615+39*p,M=678+185*p;r.globalAlpha=It(.32,.54,s)*It(1.84,1.53,s),pe(r,_,M,4,9,"#a0bedb",1.5),me(r,_+1,M+4,6,6,s>1?"#ffb245":"#fff"),r.globalAlpha=1}me(r,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let p=0;p<15;p++){const _=ze(e*(.7+Tt(p)*.5)+Tt(p)),M=1490+Tt(p)*276+95*_,E=1010-(M-1490)*.52-_*90;r.globalAlpha=Mt(De*_)*(.45+l*.5),tn(r,M,E,M+2+l*15,E-5-l*19,1+Tt(p)*2,"#ffb44e")}if(r.globalAlpha=1,l>0){r.save(),r.globalAlpha=l;for(let p=0;p<19;p++){const _=ze(e*1.45+Tt(p)),M=Mt(De*_),E=1485+205*Tt(p+23),T=1017-(E-1485)*.52,S=35+M*(45+125*Tt(p+6)),x=S*(.26+.76*Tt(p)),R=28*Mt(e*9+p*2);r.beginPath(),r.moveTo(E,T),r.bezierCurveTo(E+S*.35,T-5-R,E+S*.47,T-x*.86+R,E+S,T-x),r.bezierCurveTo(E+S*.51,T-x*.76+R,E+S*.48,T+19-R,E,T),r.fillStyle=p%3?"#ff721fb0":"#ffda74bb",r.fill(),r.strokeStyle="#ffde8ca6",r.lineWidth=1.6,r.stroke()}for(let p=0;p<33;p++){const _=ze(e*1.32+Tt(p)),M=1502+280*Tt(p+44)+90*_,E=1020-(M-1500)*.47-180*_;tn(r,M,E,M+10,E-13,2,"#ffc46adc")}for(let p=0;p<12;p++)me(r,1650+p*14+Mt(e*6+p)*23,900-p*27,45,80,"#fff1d637");tn(r,804,932,921,853,4,"#ffdc85");for(let p=0;p<30;p++){const _=715+p*9,M=803-p*5+12*Mt(p+e*3);tn(r,M,_,M+47*Tt(p),_,3,"#ffab5759")}r.restore()}}const w_=[[82,118,1.2],[128,72,1.3],[218,124,1],[335,58,1.4],[412,56,1.2],[538,44,1.3],[582,84,1.2],[674,48,1.5],[748,138,1.1],[798,42,1.3],[842,62,1.4],[1156,52,1.3],[1834,92,1.1],[272,232,1],[616,186,1.1],[1212,152,1]],D_=[[1790,298,6.8,"rgba(255,112,96,","rgba(255,196,178,"],[296,590,9.4,"rgba(138,224,255,","rgba(225,248,255,"]],U_=[[1274,598],[1398,566],[1522,710],[1178,638],[1400,860]],N_=[[[475,1072],[575,965],[685,882],[762,815],[838,762]],[[358,1082],[455,1004],[548,922],[635,860],[712,812]],[[588,1080],[695,985],[786,916],[864,855],[912,795]]],cp=[[[710,412],[728,336],[775,294],[828,304],[856,355],[852,422]],[[758,415],[774,328],[804,298],[826,352],[818,422]],[[352,470],[372,315],[455,310],[486,445],[618,515],[685,455]],[[1018,224],[1086,178],[1144,245],[1175,370],[1060,445],[986,488],[795,680]],[[142,760],[255,725],[292,608],[352,602],[388,705],[682,688],[630,775],[330,965]],[[1045,134],[972,85],[892,132],[894,248],[982,305],[1160,215],[1365,118],[1610,96],[1810,178]]];function lC(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(l);const u=Math.max(.75,s*.13);r.strokeStyle="rgba(234,247,255,0.9)",r.lineWidth=u,r.lineCap="round";for(let d=0;d<6;d++){const h=d*mn/6,m=an(h),v=Mt(h);if(r.beginPath(),r.moveTo(0,0),r.lineTo(m*s,v*s),s>=4.2){const g=m*s*.58,p=v*s*.58,_=s*.34;r.moveTo(g,p),r.lineTo(g+an(h+.62)*_,p+Mt(h+.62)*_),r.moveTo(g,p),r.lineTo(g+an(h-.62)*_,p+Mt(h-.62)*_)}r.stroke()}pe(r,0,0,s*.22,s*.22,"rgba(255,253,245,0.95)"),r.restore()}function uC(r,e,i,s,l,u){const d=r.createRadialGradient(e,i,0,e,i,s);u?(d.addColorStop(0,"rgba(255,244,225,"+(l*.85).toFixed(3)+")"),d.addColorStop(.55,"rgba(240,234,245,"+(l*.42).toFixed(3)+")"),d.addColorStop(1,"rgba(220,235,255,0)")):(d.addColorStop(0,"rgba(232,246,255,"+(l*.85).toFixed(3)+")"),d.addColorStop(.52,"rgba(195,228,255,"+(l*.38).toFixed(3)+")"),d.addColorStop(1,"rgba(180,220,255,0)")),r.fillStyle=d,r.beginPath(),r.arc(e,i,s,0,mn),r.fill()}function xo(r,e,i,s,l,u,d,h,m){r.save(),r.translate(e,i),r.rotate(u),r.globalAlpha=d;const v=r.createLinearGradient(-s,0,s,0);if(v.addColorStop(0,"rgba(180,232,255,0)"),v.addColorStop(.32,m),v.addColorStop(.5,h),v.addColorStop(.68,m),v.addColorStop(1,"rgba(180,232,255,0)"),r.fillStyle=v,r.beginPath(),r.moveTo(-s,0),r.quadraticCurveTo(0,-1.6,s,0),r.quadraticCurveTo(0,1.6,-s,0),r.closePath(),r.fill(),l>1){const g=r.createLinearGradient(0,-l,0,l);g.addColorStop(0,"rgba(255,245,210,0)"),g.addColorStop(.35,m),g.addColorStop(.5,h),g.addColorStop(.65,m),g.addColorStop(1,"rgba(255,245,210,0)"),r.fillStyle=g,r.beginPath(),r.moveTo(0,-l),r.quadraticCurveTo(1.3,0,0,l),r.quadraticCurveTo(-1.3,0,0,-l),r.closePath(),r.fill()}r.restore()}function L_(r,e,i,s=1,l=!1){const u=It(.22,.44,e)*It(4.65,3.85,e),d=un(0,1-i/.65),h=u*d*s;if(h<=.008)return;const m=l?0:It(.24,.39,e)*It(1.18,.48,e),v=l?1:1-.24*It(.26,.5,e)*It(4.3,3.6,e),g=[[1278.5,407.2,13.4,8.6,7.8,.1],[1346.5,415.4,14.2,8.5,8.2,.06]];for(const[p,_,M,E,T,S]of g){r.save(),r.translate(p,_),r.rotate(S),r.beginPath(),r.moveTo(-M,-.5),r.quadraticCurveTo(0,-E*1.95,M,-.5),r.quadraticCurveTo(0,E*2.15,-M,-.5),r.closePath(),r.clip();const x=r.createLinearGradient(0,-T,0,T*1.05);x.addColorStop(0,"rgba(42,26,8,"+(.94*h).toFixed(3)+")"),x.addColorStop(.3,"rgba(128,84,22,"+(.92*h).toFixed(3)+")"),x.addColorStop(.56,"rgba(232,182,74,"+(.94*h).toFixed(3)+")"),x.addColorStop(.78,"rgba(255,232,146,"+(.96*h).toFixed(3)+")"),x.addColorStop(.94,"rgba(170,236,255,"+(.92*h).toFixed(3)+")"),x.addColorStop(1,"rgba(54,84,112,"+(.85*h).toFixed(3)+")"),r.fillStyle=x,r.beginPath(),r.ellipse(0,.6,T*1.02,T*1.02,0,0,mn),r.fill(),r.strokeStyle="rgba(24,30,46,"+(.88*h).toFixed(3)+")",r.lineWidth=1.25,r.beginPath(),r.ellipse(0,.6,T*.99,T*.99,0,0,mn),r.stroke(),r.save(),r.globalCompositeOperation="lighter";const R=r.createRadialGradient(0,T*.42,.5,0,T*.42,T*.68);R.addColorStop(0,"rgba(255,246,196,"+(.72*h).toFixed(3)+")"),R.addColorStop(.6,"rgba(165,232,255,"+(.42*h).toFixed(3)+")"),R.addColorStop(1,"rgba(165,232,255,0)"),r.fillStyle=R,r.beginPath(),r.arc(0,T*.42,T*.68,0,mn),r.fill(),r.globalAlpha=.72*h,r.strokeStyle="#ffefc2",r.lineWidth=.65,r.beginPath(),r.arc(0,.6,T*.62,0,mn),r.stroke();for(let A=0;A<8;A++){const P=A*mn/8+e*.52;tn(r,an(P)*T*.4,.6+Mt(P)*T*.4,an(P)*T*.84,.6+Mt(P)*T*.84,.5,A%2===0?"#ffeeb8":"#b8ecff")}r.globalCompositeOperation="source-over",r.globalAlpha=.96*h,pe(r,0,.6,T*.34*v,T*.41*v,"#09101d"),pe(r,0,.6,T*.37*v,T*.44*v,"rgba(255,222,126,"+(.82*h).toFixed(3)+")",.65);const b=r.createLinearGradient(0,-T,0,-T*.12);if(b.addColorStop(0,"rgba(16,12,18,"+(.62*h).toFixed(3)+")"),b.addColorStop(1,"rgba(16,12,18,0)"),r.fillStyle=b,r.fillRect(-M,-E*1.2,M*2,E*1.1),pe(r,-T*.36,-T*.3,1.8,1.5,"rgba(255,254,248,0.98)"),pe(r,T*.34,T*.36,.95,.85,"rgba(205,244,255,0.94)"),r.restore(),r.restore(),!l){r.save(),r.globalCompositeOperation="lighter";const A=22+m*72,P=5+m*14;xo(r,p,_+.6,A,P,S+.03,(.46+.46*m)*h,"rgba(255,250,230,0.96)","rgba(244,202,102,0.58)"),xo(r,p-2.4,_-2,9+m*15,9+m*15,S+.78,(.32+.38*m)*h,"rgba(235,252,255,0.92)","rgba(155,228,255,0.48)"),me(r,p,_+1.5,T*1.28,T*1.15,"rgba(248,208,112,"+(.16*h).toFixed(3)+")"),r.restore()}}}function cC(r,e){if(e<=.005)return;const i=[[1278,407,13.5,9.2,.1,"#ab9591","#3d2f2e"],[1346,415,14.5,8.8,.06,"#ac9797","#392b2c"]];for(const[s,l,u,d,h,m,v]of i){if(r.save(),r.translate(s,l),r.rotate(h),r.beginPath(),r.moveTo(-u,-1),r.quadraticCurveTo(0,-d*2.15,u,-1),r.quadraticCurveTo(0,d*(-1.95+3.7*e),-u,-1),r.fillStyle=m,r.fill(),e>.35){const g=(e-.35)/.65;r.beginPath(),r.moveTo(-u*.9,1.5),r.quadraticCurveTo(0,d*1.45,u*.9,1.5),r.quadraticCurveTo(0,d*(1.45-.85*g),-u*.9,1.5),r.fillStyle=m,r.fill()}r.beginPath(),r.moveTo(-u*1.02,-.8),r.quadraticCurveTo(0,d*(-1.85+3.55*e),u*1.02,-.5),r.lineWidth=1.95,r.lineCap="round",r.strokeStyle=v,r.stroke(),r.restore()}}function fC(r,e,i,s,l,u,d,h,m,v,g,p,_){let M=0;if(!_)if(l>=0)l>=.12&&l<=.32?M=It(.12,.2,l)*It(.32,.24,l):l>=4.55&&l<=4.88&&(M=It(4.55,4.65,l)*It(4.88,4.71,l));else{const R=e%37,b=[4.8,12.6,21.9,31.4];for(const A of b){const P=R-A;if(P>=0&&P<=.285){M=It(0,.085,P)*It(.285,.13,P);break}}}if(l>=0)if(_){const R=It(0,.32,l)*It(1.1,.68,l);R>0&&L_(r,.75,0,R,!0)}else L_(r,l,M,1,!1);if(M>.01&&cC(r,M),M<.2&&l<0&&!_){const R=.1+.08*Mt(e*.85);r.save(),r.globalCompositeOperation="lighter";for(const[b,A]of[[1278,410],[1346,418]])me(r,b,A,7.5,4.5,"rgba(165,232,255,"+R.toFixed(3)+")"),pe(r,b-2.6,A-4.8,1.2,1.2,"rgba(240,252,255,"+(.28+.22*Mt(e*1.1+b)).toFixed(3)+")");r.restore()}if(!_){r.save(),r.globalCompositeOperation="lighter";for(let b=0;b<w_.length;b++){const[A,P,B]=w_[b],U=.22+.58*(.5+.5*Mt(e*(1.1+b%5*.35)+b*2.3));pe(r,A,P,B,B,"rgba(232,244,255,"+U.toFixed(3)+")"),U>.68&&B>1.25&&xo(r,A,P,5.5,5.5,0,(U-.62)*1.4,"#ffffff","rgba(195,232,255,0.5)")}const R=e%21;if(R>4.2&&R<5.35){const b=(R-4.2)/1.15,A=145+b*395,P=52+b*112,B=Mt(De*b)*.72,U=r.createLinearGradient(A-95,P-27,A,P);U.addColorStop(0,"rgba(205,238,255,0)"),U.addColorStop(.7,"rgba(225,244,255,"+(B*.45).toFixed(3)+")"),U.addColorStop(1,"rgba(255,253,245,"+B.toFixed(3)+")"),r.strokeStyle=U,r.lineWidth=1.45,r.beginPath(),r.moveTo(A-95,P-27),r.lineTo(A,P),r.stroke(),pe(r,A,P,1.8,1.8,"rgba(255,253,245,"+B.toFixed(3)+")")}for(let b=0;b<D_.length;b++){const[A,P,B,U,F]=D_[b],L=(e+b*2.4)%B,D=L<1.35?Mt(De*L/1.35):0,H=.14+.68*D*D;me(r,A,P,13+D*10,13+D*10,U+(H*.52).toFixed(3)+")"),pe(r,A,P,1.6+D*.9,1.6+D*.9,F+(.35+H*.62).toFixed(3)+")")}r.restore()}const E=un(d,u*.85),T=_?.25:.34+.18*Mt(e*.88)+E*.62;if(r.save(),r.globalCompositeOperation="lighter",me(r,1018,114,11+E*10,8+E*7,"rgba(255,176,56,"+Math.min(.95,T).toFixed(3)+")"),pe(r,1018,114,2.5+E*1.1,2.2+E*.8,"rgba(255,244,198,"+Math.min(1,.55+T*.5).toFixed(3)+")"),xo(r,1018,114,18+E*54,5+E*12,-.08,Math.min(.92,.26+E*.72),"rgba(255,248,214,0.95)","rgba(255,168,52,0.58)"),r.restore(),!_){const R=p?5:10;for(let b=0;b<R;b++){const A=ze(s*(.08+.04*Tt(b+12))+Tt(b+5)),P=885+Tt(b+3)*680+A*115,B=88+Tt(b+19)*175+A*32+Mt(e*.95+b)*9,U=Mt(De*A);if(b%3===0){r.save(),r.globalCompositeOperation="lighter";const F=U*(.34+E*.52);pe(r,P,B,1.35,1.35,"rgba(255,204,112,"+F.toFixed(3)+")"),r.restore()}else r.save(),r.translate(P,B),r.rotate(e*.7+b),r.fillStyle="rgba(14,17,26,"+(U*.55).toFixed(3)+")",r.fillRect(-2.4,-1,4.8,2),r.restore()}if(d>.06){const b=cp[cp.length-1];r.save(),r.globalCompositeOperation="lighter";for(let A=0;A<b.length-1;A++){const P=A/(b.length-1),B=Math.exp(-(((P-(1-d))*3.6)**2)),U=d*(.16+.78*B);tn(r,b[A][0],b[A][1],b[A+1][0],b[A+1][1],1.4+B*1.4,"rgba(255,206,108,"+U.toFixed(3)+")")}r.restore()}}if(!_){const R=p?4:8;for(let P=0;P<R;P++){const B=ze(s*(.048+.028*Tt(P+81))+P/R),U=P>=R/2,F=U?540+B*640:-140+B*1240,L=U?265+P%4*78+Mt(e*.45+P)*10:695+P%4*68+Mt(e*.36+P)*14,D=Mt(De*B)*(U?.115:.095);me(r,F,L,U?115:195,U?14:30,"rgba(210,232,250,"+D.toFixed(3)+")")}const b=un(0,Mt(e*.56)*Mt(e*.21)),A=un(b*.46,u*.9);if(A>.05||h>.03){const P=ze(e*.14),B=1-h;r.save(),r.globalCompositeOperation="lighter",r.lineCap="round",r.lineJoin="round";for(let U=0;U<N_.length;U++){const F=N_[U];for(let L=0;L<F.length-1;L++){const D=L/(F.length-1),H=Math.exp(-(((D-P)*3.8)**2)),ot=Math.exp(-(((D-B)*4.2)**2)),et=Math.min(.95,A*(.2+.68*H)+h*(.16+.78*ot));if(et<.04)continue;const pt=un(H*A,ot*h);tn(r,F[L][0],F[L][1],F[L+1][0],F[L+1][1],1.3+pt*1.6,u>.25?"rgba(242,248,255,"+et.toFixed(3)+")":"rgba(186,230,255,"+et.toFixed(3)+")")}}r.restore()}}if(!_&&l<0){const R=e%9.6;if(R>1.2&&R<2.85){const b=(R-1.2)/1.65,A=Mt(De*b)*.19,P=1299+b*38,B=460+b*7-Mt(b*De)*6;me(r,P,B,13+b*22,8+b*13,"rgba(228,242,255,"+A.toFixed(3)+")")}}if(!_){const R=e%7.6;if(R<.95){const b=v2(e/7.6)%U_.length,[A,P]=U_[b],B=Mt(De*R/.95)*.88;r.save(),r.globalCompositeOperation="lighter",xo(r,A,P,15,15,.15,B,"#f4fffc","rgba(128,255,222,0.72)"),me(r,A,P,12,12,"rgba(155,255,232,"+(B*.55).toFixed(3)+")"),r.restore()}}if(!_){const R=p?26:54,A=R+(p?44:92);for(let U=0;U<A;U++){const F=U>=R,L=F?.115+.075*Tt(U+3):.055+.038*Tt(U+7),H=ze(i*L+Tt(U+11))*1160-35,ot=F?30*Mt(i*(1.25+Tt(U+5))+U*2.1)+12*an(i*2.1+U*1.4):12*Mt(i*(.95+Tt(U+5))+U*1.9),et=ze(Tt(U)+s*(F?.032:.013))*2060-70+ot,pt=(et-1312)/128,ht=(H-412)/104;if(pt*pt+ht*ht<1)continue;const X=F?1.85+Tt(U+17)*2.45:.85+Tt(U+23)*.85,Z=F?.55+Tt(U+29)*.38:.28+Tt(U+31)*.26,k=U%6===0?"rgba(255,244,224,"+Z.toFixed(3)+")":"rgba(232,246,255,"+Z.toFixed(3)+")";pe(r,et,H,X,X,k),F&&X>3.2&&me(r,et,H,X*2.4,X*2.4,"rgba(215,240,255,"+(Z*.24).toFixed(3)+")")}const P=p?9:22;for(let U=0;U<P;U++){const F=ze(i*(.125+.055*Tt(U+41))+Tt(U+53)),L=F*1180-45,D=ze(Tt(U+61)+s*.042)*2080-80+Mt(i*1.5+U*1.7)*44,H=Math.hypot((D-1312)/205,(L-412)/180),ot=oi((H-.85)/.42);if(ot<=.02)continue;r.save(),r.globalAlpha=Mt(De*F)*.84*ot;const et=5.2+Tt(U+71)*4.8;lC(r,D,L,et,i*(.75+Tt(U))+U),me(r,D,L,et*2.1,et*2.1,"rgba(202,236,255,0.24)"),r.restore()}const B=p?5:10;for(let U=0;U<B;U++){const F=ze(i*(.165+.06*Tt(U+91))+Tt(U+97)),L=F*1240-80,D=ze(Tt(U+103)+s*.062)*2140-110+Mt(i*1.15+U*2.4)*58,H=Math.hypot((D-1345)/280,(L-505)/300),ot=oi((H-.85)/.5);if(ot<=.02)continue;const et=17+Tt(U+109)*23,pt=Mt(De*F)*(.21+Tt(U+113)*.15)*ot;uC(r,D,L,et,pt,U%4===0)}}if(!_&&g.length){r.save(),r.globalCompositeOperation="lighter";for(const R of g){const b=un(0,1-R.age/.55)*.52;if(b<=.02)continue;const A=1.6+(1-R.age/.55)*1.4;pe(r,R.x,R.y,A,A,"rgba(225,244,255,"+b.toFixed(3)+")"),me(r,R.x,R.y,7,7,"rgba(182,226,255,"+(b*.55).toFixed(3)+")")}r.restore()}if(!_)for(const R of v){const b=oi(R.age/1.05);if(b>=1)continue;const A=Mt(De*b)*(1-b*.25);r.save(),r.globalCompositeOperation="lighter";const P=16+b*(R.zone==="moon"?115:R.zone==="serpent"?98:82);r.globalAlpha=A*.72,pe(r,R.x,R.y,P,P,R.zone==="serpent"?"#ffcf78":R.zone==="moon"?"#f2f8ff":"#bceaff",1.25*(1-b*.5)),b<.35&&xo(r,R.x,R.y,36*(1-b/.35),18*(1-b/.35),R.x*.03,(1-b/.35)*.85,"#ffffff",R.zone==="serpent"?"rgba(255,204,112,0.65)":"rgba(180,235,255,0.65)");for(let B=0;B<10;B++){const U=B*mn/10+R.x*.017+(B%2?.14:-.11),F=12+b*(54+B%4*24),L=R.x+an(U)*F+b*b*28,D=R.y+Mt(U)*F+b*b*18,H=(2.6+B%3*1.4)*(1-b*.45);r.save(),r.translate(L,D),r.rotate(U+b*4.5),r.fillStyle=B%3===0?"rgba(255,242,196,"+(A*.88).toFixed(3)+")":"rgba(206,242,255,"+(A*.88).toFixed(3)+")",r.beginPath(),r.moveTo(0,-H),r.lineTo(H*.55,H*.25),r.lineTo(-H*.45,H*.75),r.closePath(),r.fill(),r.restore()}r.restore()}if(l<0||_)return;if(l>=.4&&l<=1.7){const R=oi((l-.4)/1.25),b=24+R*980,A=Mt(De*R)*(1-R*.3)*.72;r.save(),r.globalCompositeOperation="lighter",pe(r,1312,411,b,b*.82,"rgba(232,246,255,"+A.toFixed(3)+")",1.8*(1-R*.5)),pe(r,1312,411,b*.94,b*.77,"rgba(255,232,164,"+(A*.62).toFixed(3)+")",1),r.restore()}const S=It(.55,1.05,l)*It(3.85,3.15,l);if(S>.01){r.save(),r.globalCompositeOperation="lighter",r.translate(1312,411);for(const[R,b,A,P,B]of[[188,.24,4,1.15,"rgba(225,244,255,"],[246,-.15,6,.95,"rgba(255,236,176,"]]){r.strokeStyle=B+(.58*S).toFixed(3)+")",r.lineWidth=P;for(let U=0;U<A;U++){const F=U*mn/A+l*b;r.beginPath(),r.arc(0,0,R,F,F+mn/A*.58),r.stroke()}for(let U=0;U<24;U++){const F=U*mn/24+l*b,L=U%6===0,D=R-(L?11:4.5);tn(r,an(F)*D,Mt(F)*D,an(F)*R,Mt(F)*R,L?1.45:.72,L?"rgba(255,236,174,"+(.78*S).toFixed(3)+")":"rgba(188,232,255,"+(.48*S).toFixed(3)+")")}}r.restore()}if(l>=.68&&l<=2.35){const b=1320-oi((l-.68)/1.48)*1240,A=Mt(De*oi((l-.68)/1.67));r.save(),r.globalCompositeOperation="lighter";for(const P of cp)for(let B=0;B<P.length-1;B++){const U=(P[B][0]+P[B+1][0])*.5,F=Math.abs(U-b),L=Math.exp(-((F/175)**2))*A;L<.05||(tn(r,P[B][0],P[B][1],P[B+1][0],P[B+1][1],1.25,"rgba(255,236,172,"+(.72*L).toFixed(3)+")"),pe(r,P[B][0],P[B][1],2.3,2.3,"rgba(196,240,255,"+(.82*L).toFixed(3)+")"))}r.restore()}const x=It(1.45,1.95,l)*It(3.65,3.05,l);if(x>.01){if(r.save(),r.globalCompositeOperation="lighter",m==="zihang")for(let R=0;R<28;R++){const b=ze((l-1.45)*.92+Tt(R+88)),A=240+Tt(R+14)*760+b*58,P=860-Tt(R+26)*260-b*125;r.globalAlpha=Mt(De*b)*x*.88,tn(r,A,P,A+6,P-11,1.75,R%3?"#8be8ff":"#fff3c4")}else if(m==="mingfei"){const R=oi((l-1.55)/1.75);if(R>0&&R<1){r.save(),r.globalAlpha=Mt(De*R)*x*.78;const b=160+R*680,A=365-R*175-Mt(De*R)*42;r.translate(b,A),r.scale(76,76),r.rotate(-.24);const P=Mt(l*9.5)*.48;r.strokeStyle="#dff6ff",r.lineWidth=.032,r.beginPath(),r.moveTo(-.48,-P),r.quadraticCurveTo(-.15,-.25-P*.5,0,0),r.quadraticCurveTo(.18,-.22-P*.6,.5,-P*.85),r.stroke(),me(r,0,0,.58,.34,"rgba(195,238,255,0.48)"),r.restore()}}else if(m==="erii")for(let R=0;R<24;R++){const b=ze((l-1.45)*.62+Tt(R+131)),A=190+Tt(R+44)*860+b*125+Mt(l*2.4+R)*18,P=180+Tt(R+62)*620+b*75,B=Mt(De*b)*x*.85;B<=.02||(r.save(),r.translate(A,P),r.rotate(l*1.6+R*.9),r.scale(1,.48+.52*Math.abs(an(l*2.1+R))),r.fillStyle=R%3===0?"rgba(255,214,232,"+B.toFixed(3)+")":"rgba(198,240,255,"+B.toFixed(3)+")",r.beginPath(),r.moveTo(0,-8),r.bezierCurveTo(6.5,-5,7,4,0,8),r.bezierCurveTo(-7,4,-6.5,-5,0,-8),r.fill(),r.restore())}r.restore()}if(l>=3.25&&l<=4.55){const R=oi((l-3.25)/1.3);r.save(),r.globalCompositeOperation="lighter";for(let b=0;b<(p?28:58);b++){const A=110+Tt(b+9)*1680,P=90+Tt(b+15)*900;if(A>1120&&A<1610&&P>240&&P<1040)continue;const B=190+Tt(b+21)*310,U=42+Tt(b+33)*125,F=A+B*R*R,L=P+U*R,D=It(0,.14,R)*(1-R)*.92;if(D<=.02)continue;const H=2.6+Tt(b+47)*4.4;r.save(),r.translate(F,L),r.rotate(R*6.5+b*1.3),r.fillStyle=b%3===0?"rgba(255,241,196,"+D.toFixed(3)+")":b%5===0?"rgba(222,206,255,"+D.toFixed(3)+")":"rgba(206,242,255,"+D.toFixed(3)+")",r.beginPath(),r.moveTo(0,-H),r.lineTo(H*.62,H*.1),r.lineTo(-H*.35,H*.85),r.closePath(),r.fill(),r.restore()}r.restore()}}const O_=["Sakura 最好了。","世界很温柔。","04.24 世界上最暖和的地方在天空树的顶上","我们都是小怪兽","Sakura & 绘梨衣のDuck"],P_=[[795,528,.4],[836,542,1.3],[884,518,2.1],[922,554,.8],[962,535,3],[1018,560,1.7],[1066,512,2.6],[1198,548,.5],[1242,526,2.9],[1284,564,1.1],[1336,532,3.6],[1385,556,2.2],[1432,524,.9],[1488,568,2.7],[1536,544,1.5],[1594,578,3.2],[1642,552,.3],[1715,594,2],[855,612,1.8],[948,628,3.4],[1262,624,.7],[1362,636,2.4],[1468,618,1.2],[1568,642,3.8]];function hC(r,e,i,s,l,u){const d=l-i,h=u-s,m=d*d+h*h;if(m<1e-4)return(r-i)*(r-i)+(e-s)*(e-s);const v=oi(((r-i)*d+(e-s)*h)/m),g=i+v*d,p=s+v*h;return(r-g)*(r-g)+(e-p)*(e-p)}function z_(r,e,i,s,l,u,d,h){r.save(),r.translate(e,i),r.rotate(l),r.scale(1,.36+.64*Math.abs(u)),r.fillStyle=d,r.beginPath(),r.moveTo(0,s*.95),r.bezierCurveTo(s*.85,s*.45,s*.88,-s*.55,s*.24,-s*.92),r.lineTo(0,-s*.58),r.lineTo(-s*.24,-s*.92),r.bezierCurveTo(-s*.88,-s*.55,-s*.85,s*.45,0,s*.95),r.closePath(),r.fill(),h&&(r.strokeStyle=h,r.lineWidth=.85,r.stroke()),r.restore()}function dC(r,e,i){const s=e%6.2,l=!i&&s>5.78&&s<6.08?Math.sin((s-5.78)/.3*De):0,u=un(0,1-l/.62);if(u>.02){r.save(),r.globalCompositeOperation="lighter";const d=(.48+.52*Mt(e*1.85))*u;for(const[h,m,v,g]of[[542,369,13,10],[611,365,10,10]])r.save(),r.beginPath(),r.ellipse(h,m,v,g,0,0,mn),r.clip(),me(r,h-v*.08,m+g*.34,v*.85,g*.52,"rgba(255,216,158,"+(.34*d).toFixed(3)+")"),pe(r,h-v*.24,m-g*.2,1.8,1.8,"rgba(255,248,236,"+(.58*u).toFixed(3)+")"),r.restore();r.restore()}if(l>.04){r.save();for(const[d,h,m,v]of[[542,368,17,13],[611,364,13,12]]){const g=h-v+l*v*2.02;r.save(),r.beginPath(),r.ellipse(d,h,m+1,v+1,0,0,mn),r.clip(),r.fillStyle="rgba(232,188,176,"+(.94*l).toFixed(3)+")",r.fillRect(d-m-2,h-v-2,(m+2)*2,g-(h-v-2)),r.strokeStyle="rgba(84,32,48,"+(.86*l).toFixed(3)+")",r.lineWidth=2.1,r.beginPath(),r.moveTo(d-m,g-1.5),r.quadraticCurveTo(d,g+2.5,d+m,g-1.2),r.stroke(),r.restore()}r.restore()}}function pC(r,e,i,s,l,u,d,h,m,v,g,p,_,M){if(i===0){r.save(),r.globalCompositeOperation="lighter";const E=.72+.28*Mt(e*.72);me(r,1473,310,360,270,"rgba(255,212,146,"+(.12*E).toFixed(3)+")"),r.save(),r.translate(1473,310),r.rotate(2.86);const T=r.createLinearGradient(0,0,1020,0);T.addColorStop(0,"rgba(255,222,165,"+(.11*E).toFixed(3)+")"),T.addColorStop(.55,"rgba(255,176,138,"+(.055*E).toFixed(3)+")"),T.addColorStop(1,"rgba(255,158,157,0)"),r.fillStyle=T,r.beginPath(),r.moveTo(0,-45),r.lineTo(1020,-210),r.lineTo(1020,195),r.lineTo(0,48),r.closePath(),r.fill(),r.restore();const S=.35+.65*Math.pow(.5+.5*Mt(e*1.9),3);me(r,1134,42,16,16,"rgba(255,96,92,"+(.55*S).toFixed(3)+")"),pe(r,1134,42,2.8,2.8,"rgba(255,218,200,"+(.85*S).toFixed(3)+")");const x=.65+.35*Mt(e*1.15);if(me(r,1138,432,86,34,"rgba(255,196,136,"+(.14*x+m*.24).toFixed(3)+")"),m>.01){const b=670-(1-m)*635;me(r,1136,b,92,115,"rgba(244,148,255,"+(.34*m).toFixed(3)+")"),me(r,1136,b+40,66,75,"rgba(255,216,144,"+(.28*m).toFixed(3)+")")}for(let b=0;b<P_.length;b++){const[A,P,B]=P_[b],U=.28+.72*(.5+.5*Mt(e*(1.2+b%5*.24)+B));me(r,A,P,5.5,4.2,"rgba(255,214,142,"+(.26*U).toFixed(3)+")"),pe(r,A,P,1.25,1.25,"rgba(255,244,210,"+(.64*U).toFixed(3)+")")}if(!M){const b=_?18:36;for(let A=0;A<b;A++){const P=ze(e*(.018+Tt(A+7)*.02)+Tt(A+13)),B=ze(Tt(A+19)+e*(.008+Tt(A+23)*.012))*1920,U=80+Tt(A+29)*860-Mt(e*.9+A)*18,F=Math.hypot(B-575,U-368),L=It(70,155,F),D=Mt(De*P)*(.24+.28*Tt(A+37))*L;if(D<=.02)continue;const H=1.4+Tt(A+41)*2.8;me(r,B,U,H*3.2,H*3.2,"rgba(255,224,162,"+(D*.55).toFixed(3)+")"),pe(r,B,U,H*.65,H*.65,"rgba(255,248,225,"+D.toFixed(3)+")")}}const R=.12+.08*Mt(e*2.1)+h*.52;if(me(r,491,163,46+h*24,38+h*20,"rgba(255,228,128,"+(R*.62).toFixed(3)+")"),h>.04)for(let b=0;b<5;b++){const A=1-h,P=491+(b-2)*18+Mt(A*6+b)*7,B=132-A*(36+b*7),U=Mt(De*A)*.92;me(r,P,B,9,9,"rgba(255,232,146,"+(U*.55).toFixed(3)+")"),pe(r,P,B,2.2,2.2,"rgba(255,252,232,"+U.toFixed(3)+")")}r.restore(),dC(r,e,M)}if(i===1&&!M){r.save(),r.globalCompositeOperation="lighter";const E=_?10:20;for(let T=0;T<E;T++){const S=ze(e*(.42+Tt(T+55)*.35)+Tt(T+71)),x=-120+S*2160+(Tt(T+83)-.5)*280,R=1040-S*980+(Tt(T+97)-.5)*320,b=Math.hypot((x-960)/340,(R-540)/260),A=It(.65,1.35,b),P=Mt(De*S)*(.42+.34*Tt(T+109))*A;P<=.03||tn(r,x,R,x-18,R+9,1.35,T%3===0?"rgba(255,236,228,"+P.toFixed(3)+")":"rgba(255,44,74,"+P.toFixed(3)+")")}r.restore()}if((i===2||v>.04)&&!M){if(r.save(),r.globalCompositeOperation="lighter",v>.04)for(let E=0;E<(_?24:46);E++){const T=ze(e*1.45+Tt(E+301)),S=Tt(E+311)*1920,x=T*1160-40,R=Mt(De*T)*v*.55;tn(r,S,x,S-4,x+38,1.35,E%2===0?"rgba(255,72,96,"+R.toFixed(3)+")":"rgba(182,216,255,"+(R*.7).toFixed(3)+")")}if(i===2){const E=It(0,.14,p)*It(1,.86,p),T=_?14:26;for(let S=0;S<T;S++){const x=ze(e*(.045+Tt(S+401)*.035)+Tt(S+419)),R=560+Tt(S+431)*860-x*115+Mt(e*.9+S)*14,b=40+x*960,A=Mt(De*x)*(.22+.28*Tt(S+443))*un(.35,E);me(r,R,b,6,6,"rgba(196,226,255,"+(A*.5).toFixed(3)+")"),pe(r,R,b,1.4,1.4,"rgba(236,246,255,"+A.toFixed(3)+")")}for(let S=0;S<(_?8:14);S++){const x=ze(e*(.14+Tt(S+503)*.11)+Tt(S+521)),R=160+Tt(S+541)*1600+Mt(e*1.4+S)*22,b=1045-x*240,A=Mt(De*x)*.55*un(.35,E);me(r,R,b,7.5,7.5,"rgba(255,112,56,"+(A*.5).toFixed(3)+")"),pe(r,R,b,1.5,1.5,"rgba(255,214,154,"+A.toFixed(3)+")")}}r.restore()}if(!M){const E=_?Math.min(46,s.length):s.length;for(let T=0;T<E;T++){const S=s[T];if(i===2&&v<.05&&g<.05&&T>6)continue;let x=S.layer===0?.52:S.layer===1?.86:.72;if(i===0){const P=Math.hypot(S.x-575,S.y-368);x*=It(58,148,P)}else if(i===1){if(T>22)continue;const P=Math.hypot((S.x-960)/340,(S.y-540)/260);x*=.52*It(.55,1.25,P)}else i===2&&g<.05&&(x*=.48);if(x<=.03)continue;const R=an(S.phase+e*(i===1?4.4:2.1));let b="",A;i===1&&g<.15?(b=S.tone===0?"rgba(255,24,48,"+x.toFixed(3)+")":S.tone===1?"rgba(218,14,40,"+x.toFixed(3)+")":"rgba(255,96,118,"+x.toFixed(3)+")",A=S.layer===2?"rgba(255,218,214,"+(x*.55).toFixed(3)+")":void 0):i===2&&g<.15?b="rgba(235,176,192,"+(x*.8).toFixed(3)+")":(b=S.tone===0?"rgba(255,214,224,"+x.toFixed(3)+")":S.tone===1?"rgba(255,154,168,"+x.toFixed(3)+")":"rgba(232,74,98,"+x.toFixed(3)+")",A=S.layer>=1?"rgba(255,238,212,"+(x*.42).toFixed(3)+")":void 0),S.layer===2&&i!==2&&(r.save(),r.globalCompositeOperation="lighter",me(r,S.x,S.y,S.size*2.1,S.size*2.1,i===1?"rgba(255,34,62,"+(x*.16).toFixed(3)+")":"rgba(255,196,178,"+(x*.16).toFixed(3)+")"),r.restore()),z_(r,S.x,S.y,S.size,S.ang,R,b,A)}}for(const E of l){const T=oi(E.age/E.life),S=It(0,.12,T)*(1-T)*.94;if(S<=.02)continue;const x=E.gold?"rgba(255,222,132,"+S.toFixed(3)+")":E.crimson?"rgba(255,34,62,"+S.toFixed(3)+")":"rgba(255,186,198,"+S.toFixed(3)+")";z_(r,E.x,E.y,E.size,E.ang,an(E.age*6+E.size),x)}if(u.length>0){r.save(),r.globalCompositeOperation="lighter";for(const E of u){const T=oi(E.age/.56),S=It(0,.08,T)*(1-T)*(1-T);if(S<=.02)continue;const x=E.len*(.35+.65*It(0,.22,T)),R=an(E.ang)*x*.5,b=Mt(E.ang)*x*.5;tn(r,E.x-R,E.y-b,E.x+R,E.y+b,14*(1-T*.65),"rgba(255,24,54,"+(.42*S).toFixed(3)+")"),tn(r,E.x-R*.92,E.y-b*.92,E.x+R*.92,E.y+b*.92,3.2*(1-T*.5),"rgba(255,244,232,"+(.95*S).toFixed(3)+")");const A=14+T*78;pe(r,E.x,E.y,A,A*.68,"rgba(255,78,104,"+(.62*S).toFixed(3)+")",1.6)}r.restore()}if(d.length>0&&i===0){r.save(),r.font='500 22px "Noto Serif SC", "Songti SC", Georgia, serif',r.textAlign="center";for(const E of d){const T=oi(E.age/2.2),S=It(0,.18,T)*It(1,.64,T)*.92;if(S<=.02)continue;const x=E.y-T*44;r.shadowColor="rgba(42,12,24,"+(S*.85).toFixed(3)+")",r.shadowBlur=12,r.fillStyle="rgba(255,244,226,"+S.toFixed(3)+")",r.fillText(E.text,E.x,x)}r.restore()}}class mC{constructor(){lt(this,"canvas",document.createElement("canvas"));lt(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));lt(this,"texture",new u2(this.canvas));lt(this,"guest",!1);lt(this,"p",0);lt(this,"t",0);lt(this,"rain",0);lt(this,"speed",1);lt(this,"power",0);lt(this,"age",-1);lt(this,"zeroAge",-1);lt(this,"zeroSnow",0);lt(this,"zeroDrift",0);lt(this,"zeroWind",0);lt(this,"zeroSnowSpeed",1);lt(this,"zeroMirrorPower",0);lt(this,"zeroMirrorWave",0);lt(this,"zeroDragonGlow",0);lt(this,"zeroCracks",[{x:0,y:0,power:0,seed:1.7},{x:0,y:0,power:0,seed:4.9}]);lt(this,"zeroCrackSlot",0);lt(this,"zeroGust",0);lt(this,"zeroDragonPulse",0);lt(this,"zeroBayPulse",0);lt(this,"zeroPrevChar","");lt(this,"zeroClicks",[]);lt(this,"zeroTrail",[]);lt(this,"lastTrailPos",{x:-999,y:-999});lt(this,"eriiWind",0);lt(this,"eriiAct",0);lt(this,"eriiDuckPulse",0);lt(this,"eriiTowerPulse",0);lt(this,"eriiPetals",[]);lt(this,"eriiBursts",[]);lt(this,"eriiSlashes",[]);lt(this,"eriiQuotes",[]);lt(this,"eriiQuoteIdx",0);lt(this,"eriiSwipes",[]);lt(this,"lastEriiPtr",{x:-999,y:-999,t:0});lt(this,"eriiWellPlunge",0);lt(this,"eriiDreamBloom",0);lt(this,"eriiRedWellProg",0);lt(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));lt(this,"last",-2);lt(this,"quietUntil",0);lt(this,"leaves",0);lt(this,"birds",0);lt(this,"breeze",0);lt(this,"dawnActive",!1);lt(this,"lastGuestToggle",-1/0);lt(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=fn,this.initEriiPetals()}initEriiPetals(){this.eriiPetals=[];for(let e=0;e<84;e++){const i=e<24?0:e<72?1:2,s=e%3;this.eriiPetals.push({x:Tt(e+11)*1920,y:Tt(e+29)*1088,vx:(i===0?36:i===1?66:112)*(.75+.5*Tt(e+47)),vy:(i===0?22:i===1?42:68)*(.75+.5*Tt(e+59)),size:i===0?4.2+Tt(e+71)*3:i===1?7.2+Tt(e+83)*5.2:13.5+Tt(e+97)*7.5,ang:Tt(e+107)*mn,spin:(Tt(e+113)-.5)*2.8,phase:Tt(e+127)*mn,layer:i,tone:s})}}enterScene(e,i){e==="zero"&&(i==="mingfei"||i==="zihang"||i==="erii")?this.zeroPrevChar=i:e==="zero"&&i!=="zero"&&(this.zeroPrevChar=""),this.reset()}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.zeroAge=-1,this.zeroSnow=0,this.zeroDrift=0,this.zeroWind=0,this.zeroSnowSpeed=1,this.zeroMirrorPower=0,this.zeroMirrorWave=0,this.zeroDragonGlow=0,this.zeroCracks[0].power=0,this.zeroCracks[1].power=0,this.zeroGust=0,this.zeroDragonPulse=0,this.zeroBayPulse=0,this.zeroClicks=[],this.zeroTrail=[],this.eriiWind=0,this.eriiAct=0,this.eriiDuckPulse=0,this.eriiTowerPulse=0,this.eriiBursts=[],this.eriiSlashes=[],this.eriiQuotes=[],this.eriiSwipes=[],this.lastEriiPtr={x:-999,y:-999,t:0},this.eriiWellPlunge=0,this.eriiDreamBloom=0,this.eriiRedWellProg=0,this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}syncEriiState(e,i,s,l){this.eriiAct=e,this.eriiWellPlunge=i,this.eriiDreamBloom=s,this.eriiRedWellProg=l}setPointer(e,i,s){if(!this.reduced.matches){if(e==="zero"){if(Math.hypot(i-this.lastTrailPos.x,s-this.lastTrailPos.y)<32)return;this.lastTrailPos={x:i,y:s},this.zeroTrail.push({x:i,y:s,age:0}),this.zeroTrail.length>7&&this.zeroTrail.shift();return}if(e==="erii"){const l=performance.now();if(this.lastEriiPtr.x>-500&&l-this.lastEriiPtr.t<180){const u=un(.012,(l-this.lastEriiPtr.t)/1e3),d=Math.max(-420,Math.min(420,(i-this.lastEriiPtr.x)/u)),h=Math.max(-420,Math.min(420,(s-this.lastEriiPtr.y)/u));Math.hypot(i-this.lastEriiPtr.x,s-this.lastEriiPtr.y)>4&&(this.eriiSwipes.push({x0:this.lastEriiPtr.x,y0:this.lastEriiPtr.y,x1:i,y1:s,vx:d,vy:h}),this.eriiSwipes.length>6&&this.eriiSwipes.shift())}this.lastEriiPtr={x:i,y:s,t:l}}}}clickErii(e,i){if(this.reduced.matches||this.eriiAct===2)return null;if(this.eriiAct===1){const d=-.52+(Math.random()-.5)*.45;this.eriiSlashes.push({x:e,y:i,ang:d,len:310+Math.random()*140,age:0}),this.eriiSlashes.length>4&&this.eriiSlashes.shift();for(let h=0;h<16;h++){const m=d+(Math.random()-.5)*1.4,v=140+Math.random()*290;this.eriiBursts.push({x:e,y:i,vx:an(m)*v,vy:Mt(m)*v-45,size:7+Math.random()*7,ang:Math.random()*mn,spin:(Math.random()-.5)*8,age:0,life:.95+Math.random()*.45,gold:h%5===0,crimson:!0})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"slash"}if(Math.hypot((e-575)/108,(i-370)/115)<1)return null;if(Math.hypot(e-491,i-163)<62){this.eriiDuckPulse=1;for(let d=0;d<8;d++){const h=-De*.5+(d-3.5)*.28,m=65+Math.random()*95;this.eriiBursts.push({x:491+(Math.random()-.5)*26,y:146,vx:an(h)*m,vy:Mt(h)*m-24,size:6+Math.random()*4.5,ang:Math.random()*mn,spin:(Math.random()-.5)*6,age:0,life:1.15+Math.random()*.35,gold:!0,crimson:!1})}return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"duck"}if(e>1035&&e<1235&&i>40&&i<720){this.eriiTowerPulse=1;for(let d=0;d<10;d++)this.eriiBursts.push({x:1136+(Math.random()-.5)*70,y:i+(Math.random()-.5)*80,vx:45+Math.random()*85,vy:-40-Math.random()*60,size:6.5+Math.random()*5,ang:Math.random()*mn,spin:(Math.random()-.5)*5,age:0,life:1.2+Math.random()*.4,gold:d%2===0,crimson:!1});return this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64),"tower"}for(let d=0;d<12;d++){const h=Math.random()*mn,m=55+Math.random()*125;this.eriiBursts.push({x:e,y:i,vx:an(h)*m+38,vy:Mt(h)*m-15,size:6.5+Math.random()*5.5,ang:Math.random()*mn,spin:(Math.random()-.5)*6,age:0,life:1.25+Math.random()*.45,gold:d%4===0,crimson:!1})}this.eriiBursts.length>64&&this.eriiBursts.splice(0,this.eriiBursts.length-64);const s=Math.max(240,Math.min(1180,e)),l=Math.max(120,Math.min(820,i)),u=Math.hypot(s-575,l-368)<185?920:s;return this.eriiQuotes.push({x:u,y:l,text:O_[this.eriiQuoteIdx%O_.length],age:0}),this.eriiQuoteIdx++,this.eriiQuotes.length>2&&this.eriiQuotes.shift(),"petal"}click(e,i,s){if(e!=="zero"||this.reduced.matches||Math.hypot((i-1312)/145,(s-412)/135)<1)return null;let l="frost";Math.hypot(i-470,s-171)<115||s<280&&i<740?(l="moon",this.zeroGust=1):i>800&&i<1760&&s>20&&s<330&&!(i>995&&i<1165&&s>175)?(l="serpent",this.zeroDragonPulse=1):s>600&&i<1030&&!(i<640&&s>690&&s<995)&&(l="bay",this.zeroBayPulse=1),this.zeroClicks.push({x:i,y:s,age:0,zone:l}),this.zeroClicks.length>5&&this.zeroClicks.shift();const d=this.zeroCracks[this.zeroCrackSlot];return d.x=i,d.y=s,d.power=1,d.seed+=3.17,this.zeroCrackSlot=1-this.zeroCrackSlot,l}trigger(e){if(e==="mingfei"&&Wc.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const s=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=s&&l<s+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):e==="zero"&&this.zeroAge<0?(this.zeroAge=0,!0):!1}draw(e,i,s){this.t+=i;const l=this.reduced.matches,u=innerWidth<700;this.p=l?Number(this.guest):oi(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=e==="mingfei",this.dawnActive&&!l&&(this.leaves+=i*(1-It(.52,1,this.p)),this.birds+=i*(1-.966*It(.26,.78,this.p)),this.breeze+=i*(1-.87*It(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=It(1.23,1.59,d)*It(3.21,1.76,d),this.speed=1-.88*It(.35,1.1,d)*It(3.6,2.32,d),this.rain+=i*this.speed,this.zeroAge>=0){this.zeroAge+=i;const g=l?1.15:5.2;this.zeroAge>g&&(this.zeroAge=-1)}const h=this.zeroAge;this.zeroSnowSpeed=h<0||l?1:1-.88*It(0,.55,h)*It(4.9,3.25,h),this.zeroMirrorPower=h<0||l?0:It(.55,1.35,h)*It(4.35,3.35,h),this.zeroMirrorWave=h<0||l?0:It(.52,1.85,h)*1.48,this.zeroGust=un(0,this.zeroGust-i*.52),this.zeroDragonPulse=un(0,this.zeroDragonPulse-i*1.05),this.zeroBayPulse=un(0,this.zeroBayPulse-i*.85),this.zeroCracks[0].power=un(0,this.zeroCracks[0].power-i*.72),this.zeroCracks[1].power=un(0,this.zeroCracks[1].power-i*.72),this.zeroDragonGlow=l?0:un(this.zeroDragonPulse,this.zeroMirrorPower*.72),l||(this.zeroWind+=i*(1+this.zeroGust*1.15),this.zeroDrift+=i*this.zeroSnowSpeed*(1+this.zeroGust*1.65),this.zeroSnow+=i*this.zeroSnowSpeed*(1+this.zeroGust*.45));for(let g=this.zeroClicks.length-1;g>=0;g--)this.zeroClicks[g].age+=i,this.zeroClicks[g].age>1.06&&this.zeroClicks.splice(g,1);for(let g=this.zeroTrail.length-1;g>=0;g--)this.zeroTrail[g].age+=i,this.zeroTrail[g].age>.56&&this.zeroTrail.splice(g,1);if(e==="erii"){if(this.eriiDuckPulse=un(0,this.eriiDuckPulse-i*1.15),this.eriiTowerPulse=un(0,this.eriiTowerPulse-i*.72),!l){const g=this.eriiAct===1?1.85:this.eriiAct===2?.55:1;this.eriiWind+=i*g;for(const p of this.eriiPetals){let _=p.layer===0?44:p.layer===1?78:132,M=p.layer===0?22:p.layer===1?42:70;if(this.eriiDreamBloom>.08?(_=42,M=-125*(.6+p.layer*.35)):this.eriiWellPlunge>.08?(_=12,M=320*(.7+p.layer*.35)):this.eriiAct===1?(_=p.layer===0?195:p.layer===1?330:480,M=-(p.layer===0?92:p.layer===1?156:210)):this.eriiAct===2&&(_=12,M=26),p.layer>=1&&this.eriiSwipes.length>0&&this.eriiAct<2)for(const S of this.eriiSwipes){const x=hC(p.x,p.y,S.x0,S.y0,S.x1,S.y1);if(x<15625){const R=(1-Math.sqrt(x)/125)*.32;p.vx=Math.max(-460,Math.min(620,p.vx+S.vx*R)),p.vy=Math.max(-420,Math.min(420,p.vy+S.vy*R))}}const E=1-Math.exp(-i*2.4);p.vx+=(_-p.vx)*E,p.vy+=(M-p.vy)*E;const T=Mt(this.eriiWind*2.1+p.phase)*(this.eriiAct===1?42:24);p.x+=(p.vx+T)*i,p.y+=(p.vy+an(this.eriiWind*1.7+p.phase)*14)*i,p.ang+=p.spin*i*(this.eriiAct===1?2.2:1),p.x>1970&&(p.x-=2020),p.x<-50&&(p.x+=2020),p.y>1138&&(p.y-=1188),p.y<-50&&(p.y+=1188)}this.eriiSwipes.length=0}for(let g=this.eriiBursts.length-1;g>=0;g--){const p=this.eriiBursts[g];p.age+=i,p.x+=p.vx*i,p.y+=p.vy*i,p.vy+=95*i,p.vx*=1-Math.min(1,i*1.2),p.ang+=p.spin*i,p.age>=p.life&&this.eriiBursts.splice(g,1)}for(let g=this.eriiSlashes.length-1;g>=0;g--)this.eriiSlashes[g].age+=i,this.eriiSlashes[g].age>.56&&this.eriiSlashes.splice(g,1);for(let g=this.eriiQuotes.length-1;g>=0;g--)this.eriiQuotes[g].age+=i,this.eriiQuotes[g].age>2.2&&this.eriiQuotes.splice(g,1)}if(this.t-this.last<1/(u?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const m=this.c,v=l?0:this.t;m.clearRect(0,0,1920,1088),m.save(),e==="academy"&&KA(m,l?11:v),e==="courtyard"&&eC(m,v),e==="mingfei"&&(s==null?void 0:s.naturalWidth)===1920&&rC(s),e==="mingfei"&&sC(m,v,this.p,u,this.skipBlink,l?0:this.leaves,l?0:this.birds,l?0:this.breeze),e==="zihang"&&!l&&oC(m,v,this.rain,d<0&&v<this.quietUntil?5:d,this.power,this.speed,u),e==="zero"&&fC(m,v,this.zeroSnow,this.zeroDrift,h,this.zeroMirrorPower,this.zeroDragonPulse,this.zeroBayPulse,this.zeroPrevChar,this.zeroClicks,this.zeroTrail,u,l),e==="erii"&&pC(m,v,this.eriiAct,this.eriiPetals,this.eriiBursts,this.eriiSlashes,this.eriiQuotes,this.eriiDuckPulse,this.eriiTowerPulse,this.eriiWellPlunge,this.eriiDreamBloom,this.eriiRedWellProg,u,l),m.restore(),this.texture.needsUpdate=!0}get isReduced(){return this.reduced.matches}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function fp(r,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(r*e)))}function Pc(r){return r==="dawn"?1:r==="rain_fire"?2:r==="arctic_mirror"?3:r==="tokyo_sakura"?4:0}class gC{constructor(e,i){lt(this,"container");lt(this,"renderer");lt(this,"scene");lt(this,"camera");lt(this,"quadMat");lt(this,"loader",new rE);lt(this,"cache",new Map);lt(this,"pending",new Map);lt(this,"disposed",!1);lt(this,"rescue");lt(this,"fallbackColor");lt(this,"fallbackDepth");lt(this,"disposables",[]);lt(this,"rafId",0);lt(this,"clock",new oE);lt(this,"pointerTarget",new _e(0,0));lt(this,"pointerSmooth",new _e(0,0));lt(this,"dragOffset",new _e(0,0));lt(this,"isDragging",!1);lt(this,"lastDrag",{x:0,y:0});lt(this,"downPos",{x:0,y:0});lt(this,"dragDist",0);lt(this,"currentConfig");lt(this,"transitionProgress",1);lt(this,"transitionDuration",1.35);lt(this,"art",new mC);lt(this,"eriiStage");lt(this,"onEriiActChange");lt(this,"oldLayer",new u2(document.createElement("canvas")));lt(this,"focusSmooth",new _e(.64,.56));lt(this,"lastFrame",0);lt(this,"animate",()=>{this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),s=this.currentConfig.id,l=this.eriiStage.update(i,this.art.isReduced);s==="erii"&&(l.colorTex&&(this.quadMat.uniforms.uTexCurr.value=l.colorTex),l.depthTex&&(this.quadMat.uniforms.uDepthCurr.value=l.depthTex),this.quadMat.uniforms.uImgAspectCurr.value=l.aspect,this.art.syncEriiState(l.act,l.wellPlunge,l.dreamBloom,l.redWellProgress)),this.art.draw(s,i,this.quadMat.uniforms.uTexCurr.value.image),ln.ambience(s,this.art.t,s==="erii"?l.act===2:this.art.guest,this.art.flashAllowed),ln.storm(s==="zihang",this.art.speed,this.art.power),ln.arctic(s==="zero",this.art.zeroSnowSpeed,this.art.zeroMirrorPower,this.art.zeroGust),ln.eriiAmbience(s==="erii",l.act,i,l.audioDuck),this.quadMat.uniforms.uMode.value=s==="courtyard"?3:s==="zero"?4:s==="erii"?5:Pc(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const u=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,u),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const d=s==="erii"?new _e(l.focusUv[0],l.focusUv[1]):new _e(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);s==="mingfei"&&innerWidth/innerHeight<.8&&(d.x+=this.art.p*.05),this.focusSmooth.copy(d);const h=ti.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),m=ti.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(h,m),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.quadMat.uniforms.uZeroGust.value=this.art.isReduced?0:this.art.zeroGust,this.quadMat.uniforms.uZeroWind.value=this.art.isReduced?0:this.art.zeroWind,this.quadMat.uniforms.uZeroMirror.value=this.art.isReduced?0:this.art.zeroMirrorPower,this.quadMat.uniforms.uZeroMirrorWave.value=this.art.isReduced?0:this.art.zeroMirrorWave,this.quadMat.uniforms.uZeroDragon.value=this.art.isReduced?0:this.art.zeroDragonGlow,this.art.isReduced)this.quadMat.uniforms.uZeroCrackA.value.set(0,0,0,0),this.quadMat.uniforms.uZeroCrackB.value.set(0,0,0,0);else{const v=this.art.zeroCracks[0],g=this.art.zeroCracks[1];this.quadMat.uniforms.uZeroCrackA.value.set(v.x,v.y,v.power,v.seed),this.quadMat.uniforms.uZeroCrackB.value.set(g.x,g.y,g.power,g.seed)}if(this.quadMat.uniforms.uEriiAct.value=s==="erii"?l.act:0,this.quadMat.uniforms.uEriiVideo.value=s==="erii"&&l.isVideoActive?1:0,this.quadMat.uniforms.uEriiWind.value=s==="erii"&&!this.art.isReduced?this.art.eriiWind:0,this.quadMat.uniforms.uEriiDuck.value=s==="erii"&&!this.art.isReduced?this.art.eriiDuckPulse:0,this.quadMat.uniforms.uEriiRush.value=s==="erii"?l.impactRush:0,this.quadMat.uniforms.uEriiPlunge.value=s==="erii"?l.wellPlunge:0,this.quadMat.uniforms.uEriiBloom.value=s==="erii"?l.dreamBloom:0,this.quadMat.uniforms.uEriiSinkY.value=s==="erii"?l.sinkOffsetY:0,this.quadMat.uniforms.uEriiZoom.value=s==="erii"?l.zoomBoost:0,this.eriiStage.syncCamera(h+Math.sin(this.art.time*.36)*.14,m+Math.cos(this.art.time*.27)*.08,this.art.time),this.rescue){const v=this.quadMat.uniforms.uTexCurr.value.image;v&&(v.naturalWidth>0||v.videoWidth>0)&&(this.rescue.canvas.style.objectPosition=d.x*100+"% 50%",this.rescue.drawImage(v,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera),this.eriiStage.renderOverlay(this.renderer)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const s=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new qA({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(fp(s,l)),this.renderer.setSize(s,l),this.renderer.outputColorSpace=Bn,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=fn,this.disposables.push(this.oldLayer),this.scene=new o2,this.camera=new f2(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new t_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=Bn,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new t_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.eriiStage=new ZA(this.loader,this.fallbackDepth,h=>{var m;return(m=this.onEriiActChange)==null?void 0:m.call(this,h)},h=>{const m=this.art.isReduced;h==="shatter"?ln.playEriiShatter(m):h==="redwell"?ln.playEriiRedWell(m):ln.playEriiDreamWake(m)}),this.eriiStage.setAspect(s/l),this.quadMat=new da({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:s/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Pc(i.mood)},uMoodPrev:{value:Pc(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new _e(0,0)},uFocus:{value:new _e(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new _e},uAwaken:{value:0},uZeroGust:{value:0},uZeroWind:{value:0},uZeroMirror:{value:0},uZeroMirrorWave:{value:0},uZeroDragon:{value:0},uZeroCrackA:{value:new hn(0,0,0,0)},uZeroCrackB:{value:new hn(0,0,0,0)},uEriiAct:{value:0},uEriiActPrev:{value:0},uEriiVideo:{value:0},uEriiWind:{value:0},uEriiDuck:{value:0},uEriiRush:{value:0},uEriiPlunge:{value:0},uEriiBloom:{value:0},uEriiSinkY:{value:0},uEriiZoom:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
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
        uniform float uEriiWind;
        uniform float uEriiDuck;
        uniform float uEriiRush;
        uniform float uEriiPlunge;
        uniform float uEriiBloom;
        uniform float uEriiSinkY;
        uniform float uEriiZoom;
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
   // ACT 1 DUSK: flowing crimson hair tails + hair tassels (face & duck strictly locked!) + in-place micro duck squish on tap
   float faceLock=softZone(p,vec2(565.,368.),vec2(128.,135.));
   float duckLock=softZone(p,vec2(491.,163.),vec2(64.,56.));
   float tailZone=max(
     softZone(p,vec2(685.,830.),vec2(455.,220.)),
     softZone(p,vec2(315.,880.),vec2(265.,215.))
   )*(1.-faceLock)*(1.-duckLock)*sr;
   float tasselZone=max(
     softZone(p,vec2(325.,530.),vec2(125.,135.)),
     softZone(p,vec2(738.,465.),vec2(96.,138.))
   )*(1.-faceLock)*sr;
   dx+=tailZone*(5.2*sin(we*1.42+x*.009-y*.007)+1.8*sin(we*2.35+y*.02));
   dy+=tailZone*(2.4*cos(we*1.28+x*.011));
   dx+=tasselZone*3.4*sin(we*1.85+y*.018);
   // Subtle in-place jelly bounce on the yellow duck when clicked (<=2.5% UV squish, zero double-duck ghosting!)
   if(uEriiDuck>0.01){
     float dq=softZone(p,vec2(491.,168.),vec2(46.,40.));
     float sq=sin(uEriiDuck*9.4247)*uEriiDuck*2.4;
     dy+=dq*sq;
   }
  }else if(uEriiAct<1.5 && uEriiVideo<0.5){
   // ACT 2 JUDGMENT static poster fallback: subtle wind on hair & clouds (disabled when live video is playing!)
   float eBody=softZone(p,vec2(945.,575.),vec2(280.,275.))*sr;
   dx+=eBody*(6.8*sin(we*2.25+x*.013-y*.011));
   dy+=eBody*(3.4*cos(we*1.95+x*.015));
   float skyCloud=softZone(p,vec2(960.,245.),vec2(480.,250.))*sr;
   dx+=skyCloud*6.2*sin(we*.42+y*.012);
  }
  // Radial Red Well deep-water ripple distortion during 2 -> 3 plunge (true isotropic circular wave!)
  if(uEriiPlunge>0.01){
   vec2 rel=(uv-vec2(0.5,0.5))*vec2(1.777,1.0);
   float r=length(rel);
   float rip=sin(r*28.0-t*9.5)*exp(-r*2.2)*uEriiPlunge*18.0;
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

          // ERII ACT 2 DOUYIN-INSPIRED RADIAL CRIMSON-BLACK CHROMATIC IMPACT RUSH
          if (mood > 3.5 && activeLayer && uEriiRush > 0.005) {
            vec2 toC = safeUv - vec2(0.5, 0.5);
            vec2 off = toC * 0.028 * uEriiRush;
            float rCh = texture2D(colorTex, clamp(safeUv + off, 0.002, 0.998)).r;
            float gCh = col.g;
            float bCh = texture2D(colorTex, clamp(safeUv - off, 0.002, 0.998)).b;
            vec3 rushCol = vec3(rCh * 1.18, gCh * 0.92, bCh * 0.98);
            col = mix(col, rushCol, uEriiRush * 0.85);
          }

          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          if(activeLayer)col=weather(col,safeUv,timeVal,uMode);
          vec4 art=activeLayer?texture2D(uArt,safeUv):texture2D(uOldArt,safeUv);col=mix(col,art.rgb,art.a);
          float lift = (mood > 1.5 && mood < 2.5) ? 0.29 : (mood > 2.5 && mood < 3.5 ? 0.08 : (mood > 3.5 ? 0.14 : 0.22));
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
            // ERII 3-ACT OPTICAL ATMOSPHERE (strictly keyed by activeLayer so departing Act 1/2 frames never get Act 0 sunHalo!)
            float eriiAct = activeLayer ? uEriiAct : uEriiActPrev;
            if (eriiAct < 0.5) {
              vec2 sunUv = vec2(0.767, 0.715);
              float sDist = length((safeUv - sunUv) * vec2(1.25, 1.0));
              float sunHalo = exp(-sDist * sDist * 5.2);
              float breath = 0.78 + 0.22 * sin(timeVal * 0.62);
              col += vec3(1.0, 0.78, 0.54) * sunHalo * (0.085 * breath);
            } else if (eriiAct < 1.5) {
              vec2 glowUv = vec2(0.49, 0.45);
              float gDist = length((safeUv - glowUv) * vec2(1.1, 1.0));
              float rushVal = activeLayer ? uEriiRush : 0.0;
              col += vec3(1.0, 0.20, 0.34) * exp(-gDist * gDist * 4.5) * (0.035 + 0.16 * rushVal);
            } else {
              // Deep Red Well cold spotlight vignette framing the embrace
              float cDist = length((safeUv - vec2(0.48, 0.50)) * vec2(1.05, 1.0));
              col *= 1.0 - smoothstep(0.36, 0.95, cDist) * 0.28;
            }
            if (activeLayer && uEriiPlunge > 0.01) {
              float pMask = smoothstep(0.0, 1.0, uEriiPlunge);
              col = mix(col, vec3(0.08, 0.02, 0.05), pMask * 0.68);
            }
            if (activeLayer && uEriiBloom > 0.01) {
              float bDist = length((safeUv - vec2(0.48, 0.50)) * vec2(1.1, 1.0));
              float rad = exp(-bDist * bDist * 1.45);
              vec3 warmGlow = mix(vec3(1.0, 0.84, 0.68), vec3(1.0, 0.97, 0.90), uEriiBloom);
              col = mix(col, warmGlow, clamp(uEriiBloom * (0.58 + 0.58 * rad), 0.0, 0.96));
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
          vec2 uvCurr = coverUv(vUv + vec2(0.0, uEriiSinkY), uAspect, uImgAspectCurr, zoomCurr, uFocus);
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
      `});const u=new Gl(2,2),d=new Ki(u,this.quadMat);this.scene.add(d),this.disposables.push(u,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}get reducedMotion(){return this.art.isReduced}setEriiActListener(e){this.onEriiActChange=e}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,s){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const u=this.pending.get(e.id);if(u){u.push(()=>{const _=this.cache.get(e.id);_?i==null||i(_):s==null||s()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const _ of d)_()};let m=null,v=null,g=1920/1088;const p=()=>{if(!m||!v)return;const _={color:m,depth:v,aspect:g};this.cache.set(e.id,_),h(),i==null||i(_)};this.loader.load(e.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=Bn,_.minFilter=Cr,_.magFilter=fn,_.anisotropy=8,_.wrapS=li,_.wrapT=li;const M=_.image;M!=null&&M.width&&(M!=null&&M.height)&&(g=M.width/M.height),m=_,this.disposables.push(_),p()},void 0,()=>{this.disposed||(h(),s==null||s())}),this.loader.load(e.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=Ia,_.minFilter=fn,_.magFilter=fn,_.wrapS=li,_.wrapT=li,v=_,this.disposables.push(_),p()},void 0,()=>{v=this.fallbackDepth,p()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value;const i=this.currentConfig.id;this.quadMat.uniforms.uEriiActPrev.value=i==="erii"?this.eriiStage.act:0,this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=Pc(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const s=this.oldLayer.image.getContext("2d");s.clearRect(0,0,1920,1088),s.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.enterScene(e.id,i),i==="erii"&&e.id!=="erii"&&this.eriiStage.leave(),e.id==="courtyard"&&this.eriiStage.preload(),e.id==="erii"&&this.eriiStage.enter(this.art.isReduced),this.loadSceneAssets(e,l=>{e.id==="erii"&&this.eriiStage.setAct1Assets(l.color,l.depth,l.aspect,e.parallaxStrength),this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=l.color,this.quadMat.uniforms.uDepthCurr.value=l.depth,this.quadMat.uniforms.uImgAspectCurr.value=l.aspect)})}triggerAwaken(){return this.currentConfig.id==="erii"?this.transitionProgress<.96?!1:this.eriiStage.triggerNext(this.art.isReduced):this.art.trigger(this.currentConfig.id)}screenToArt(e,i){const s=this.renderer.domElement.getBoundingClientRect(),l=(e-s.left)/Math.max(1,s.width),u=1-(i-s.top)/Math.max(1,s.height),d=s.width/Math.max(1,s.height),h=Number(this.quadMat.uniforms.uImgAspectCurr.value)||16/9,m=Number(this.quadMat.uniforms.uEriiSinkY.value)||0;let v=l-.5,g=u+m-.5;d>h?g*=h/d:v*=d/h;const p=.5*Math.max(0,1-d/h),_=this.focusSmooth.x,M=this.focusSmooth.y,E=ti.clamp(_-.5,-p,p)*ti.smoothstep(p,0,.22),T=v+.5+E,S=g+.5,x=1.046+(Number(this.quadMat.uniforms.uEriiZoom.value)||0),R=ti.clamp(_+(T-_)/x,0,1),b=ti.clamp(M+(S-M)/x,0,1);return[R*1920,(1-b)*1088]}bindEvents(){const e=this.renderer.domElement,i=p=>{const _=e.getBoundingClientRect(),M=(p.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((p.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(M,E),this.currentConfig.id==="zero"||this.currentConfig.id==="erii"){const[T,S]=this.screenToArt(p.clientX,p.clientY);this.art.setPointer(this.currentConfig.id,T,S)}if(this.isDragging){this.dragDist+=Math.hypot(p.clientX-this.lastDrag.x,p.clientY-this.lastDrag.y);const T=(p.clientX-this.lastDrag.x)/Math.max(1,_.width),S=-(p.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:p.clientX,y:p.clientY},this.dragOffset.x=ti.clamp(this.dragOffset.x+T*2.2,-.85,.85),this.dragOffset.y=ti.clamp(this.dragOffset.y+S*1.8,-.6,.6)}},s=p=>{this.isDragging=!0,this.lastDrag={x:p.clientX,y:p.clientY},this.downPos={x:p.clientX,y:p.clientY},this.dragDist=0},l=p=>{const _=this.isDragging;if(this.isDragging=!1,_&&this.dragDist<6&&Math.hypot(p.clientX-this.downPos.x,p.clientY-this.downPos.y)<6){if(this.currentConfig.id==="zero"){const[M,E]=this.screenToArt(p.clientX,p.clientY),T=this.art.click("zero",M,E);T&&ln.playZeroTap(T)}else if(this.currentConfig.id==="erii"){const[M,E]=this.screenToArt(p.clientX,p.clientY),T=this.art.clickErii(M,E);T&&ln.playEriiTap(T)}}},u=()=>{this.eriiStage.onVisibilityChange(document.hidden,this.art.isReduced),document.hidden&&(ln.ambience("",0,!1,!1),ln.arctic(!1,1,0,0),ln.eriiAmbience(!1,0,0,!1))};document.addEventListener("visibilitychange",u);const d=()=>{const p=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==fp(p,_)&&this.renderer.setPixelRatio(fp(p,_)),this.renderer.setSize(p,_),this.quadMat.uniforms.uAspect.value=p/_,this.eriiStage.setAspect(p/_)},h=this.renderer.domElement,m=()=>{if(this.rescue)return;const p=document.createElement("canvas");p.width=1920,p.height=1088,p.style.objectFit="cover";const _=p.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,h.style.display="none",this.container.appendChild(p))},v=()=>{var p;(p=this.rescue)==null||p.canvas.remove(),this.rescue=void 0,h.style.display=""};h.addEventListener("webglcontextlost",m),h.addEventListener("webglcontextrestored",v),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",s),window.addEventListener("pointerup",l);const g=new ResizeObserver(d);g.observe(this.container),window.addEventListener("resize",d),this.disposables.push({dispose:()=>{h.removeEventListener("webglcontextlost",m),h.removeEventListener("webglcontextrestored",v),v(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",s),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",u),g.disconnect(),window.removeEventListener("resize",d)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();this.eriiStage.dispose(),ln.ambience("",0,!1,!1),ln.storm(!1,1,0),ln.arctic(!1,1,0,0),ln.eriiAmbience(!1,0,0,!1),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function vC(){const r=Cn.useRef(null),e=Cn.useRef(null),[i,s]=Cn.useState("academy"),[l,u]=Cn.useState("mingfei"),d=Cn.useRef(0),[h,m]=Cn.useState(""),[v,g]=Cn.useState(!1),[p,_]=Cn.useState(!1),[M,E]=Cn.useState(!1),[T,S]=Cn.useState(0);Cn.useEffect(()=>{const Z=r.current;if(!Z)return;const k=new gC(Z,wd);return k.setEriiActListener(S),k.preloadScenes([Dd,_r.mingfei.scene,_r.zihang.scene,_r.zero.scene,_r.erii.scene]),e.current=k,()=>{k.dispose(),e.current=null}},[]);const x=Cn.useCallback((Z,k=!1)=>{const vt=e.current;if(!vt)return;const yt=++d.current;m("正在载入场景…"),vt.whenReady(Z,qt=>{if(!(d.current!==yt||e.current!==vt)){if(!qt){m("画面未载入，请重新点击。");return}if(m(""),_(!1),E(!1),S(0),vt.transitionTo(Z),Z.id==="academy"||Z.id==="courtyard")s(Z.id);else if(s("character"),u(Z.id),k){ln.playSceneTransition(Z.id);return}ln.playPortalChime()}})},[]),R=Cn.useCallback(()=>x(_r[l].scene),[x,l]),b=Cn.useCallback(()=>x(Dd),[x]),A=Cn.useCallback(()=>x(wd),[x]),P=Cn.useCallback(()=>{const Z=e.current;if(!(!Z||i!=="character"||!Z.triggerAwaken()))if(E(Z.guest),l==="zero")ln.playMirrorPupil(Z.reducedMotion);else{if(l==="erii")return;Z.guest&&ln.playAwakenChord(l)}},[l,i]),B=Cn.useCallback(Z=>{Z===l&&i==="character"?P():x(_r[Z].scene,!0)},[l,P,i,x]);Cn.useEffect(()=>{const Z=k=>{if(k.target instanceof HTMLInputElement||k.target instanceof HTMLTextAreaElement)return;if(k.repeat){k.preventDefault();return}const vt=k.key.toLowerCase();if(vt==="m"){g(ln.toggle());return}if(vt==="h"){_(yt=>!yt);return}if(k.key==="Escape"){p?_(!1):i==="character"?b():i==="courtyard"&&A();return}if(!(k.target instanceof HTMLButtonElement&&(vt==="enter"||vt===" "&&i!=="character"))){if(i!=="character"){k.key==="Enter"&&(k.preventDefault(),i==="academy"?b():R());return}if(k.key==="1"||k.key==="2"||k.key==="3"||k.key==="4"){const yt=Ud[Number(k.key)-1];yt&&B(yt)}else(k.key===" "||k.code==="Space")&&(k.preventDefault(),P())}};return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[R,b,A,B,P,i,p]);const U=_r[l],F=i==="academy"?wd:i==="courtyard"?Dd:U.scene,L=i==="character"&&l==="erii",D=L?T===1?"#FF3D5A":T===2?"#E68398":F.accentHex:F.accentHex,H=L?T===1?"18, 5, 14":T===2?"10, 12, 22":F.scrimRgb:F.scrimRgb,ot=L?T===1?"ACT IV · 言灵觉醒":T===2?"ACT IV · 红井之下":U.chapterLabel:U.chapterLabel,et=L?T===1?"言灵审判 · 东京绯红花暴与太刀斩痕":T===2?"红井终章 · 废墟冷光与小怪兽的怀抱":U.sceneTitle:U.sceneTitle,pt=L?T===1?"对于绘梨衣来说，世界上的任何东西到了她手里，都是传递死亡命令的信使。":T===2?"我们都是小怪兽，有一天会被正义的奥特曼杀死……世界很温柔，但世界不喜欢我。":U.quote:U.quote,ht=L?T===1?"碎裂的夕阳梦境背后，白王血裔的红樱风暴席卷倾斜的东京夜空。":T===2?"苍冷光柱落进坍塌的红井废墟，他终究还是紧紧抱住了他的小怪兽。":U.loreNote:U.loreNote,X=l==="mingfei"?M?"送别路鸣泽":"唤出小恶魔":l==="erii"?T===0?"觉醒言灵 · 审判":T===1?"坠入红井终章":"梦回东京夕阳":U.awakenLabel;return Dt.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":F.id,"data-side":i==="character"?U.cardSide??"left":"left","data-erii-act":L?String(T):"0","data-guest":String(M),style:{"--accent":D,"--secondary":F.secondaryHex,"--scrim-rgb":H},children:[Dt.jsx("div",{ref:r,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Dt.jsx("div",{className:"editorial-scrim","data-zen":String(p),"aria-hidden":"true"}),Dt.jsxs("div",{className:"editorial-layer","data-zen":String(p),children:[Dt.jsxs("header",{className:"top-bar",children:[Dt.jsx("div",{className:"top-left",children:i!=="academy"?Dt.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?b:A,children:[Dt.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Dt.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Dt.jsx("kbd",{children:"Esc"})]}):Dt.jsx("span",{className:"motto-mark",children:es.latinMotto})}),Dt.jsxs("div",{className:"top-right",children:[Dt.jsxs("button",{type:"button",className:"ghost-link","data-active":String(v),onClick:()=>g(ln.toggle()),children:[Dt.jsx("span",{children:v?"声景 · 鸣响":"声景"}),Dt.jsx("kbd",{children:"M"})]}),Dt.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{ln.playUiTick(),_(!0)},children:[Dt.jsx("span",{children:"纯净观赏"}),Dt.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Dt.jsxs("main",{className:"editorial-main fade-reveal",children:[Dt.jsxs("div",{className:"crest-eyebrow",children:[Dt.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Dt.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Dt.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Dt.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Dt.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Dt.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Dt.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Dt.jsx("span",{children:es.eyebrow})]}),Dt.jsx("h1",{className:"hero-title",children:es.titleZh}),Dt.jsxs("div",{className:"hairline-row",children:[Dt.jsx("span",{className:"hairline"}),Dt.jsx("p",{className:"hero-subtitle",children:es.subtitleZh})]}),Dt.jsx("p",{className:"hero-lead",children:es.lead}),Dt.jsx("dl",{className:"facts-strip",children:es.facts.map(Z=>Dt.jsxs("div",{className:"fact-item",children:[Dt.jsxs("dt",{children:[Z.index," · ",Z.label]}),Dt.jsx("dd",{children:Z.value})]},Z.index))}),Dt.jsx("div",{className:"cta-row",children:Dt.jsxs("button",{type:"button",className:"editorial-cta",onClick:b,children:[Dt.jsx("span",{children:es.enterCta}),Dt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Dt.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Dt.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Dt.jsx("h1",{className:"hero-title",children:"诺玛"}),Dt.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Dt.jsx("div",{className:"cta-row",children:Dt.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>R(),children:[Dt.jsx("span",{children:"步入言灵人物志"}),Dt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Dt.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Dt.jsxs("div",{className:"char-meta-eyebrow",children:[Dt.jsx("span",{children:ot}),Dt.jsx("span",{className:"sep",children:"/"}),Dt.jsxs("span",{className:"accent-text",children:[U.bloodlineLabel," · 「",U.yanlingName,"」"]})]}),Dt.jsxs("div",{className:"char-heading-block",children:[Dt.jsx("span",{className:"ghost-index","aria-hidden":"true",children:U.order}),Dt.jsx("h1",{className:"hero-title char-title",children:U.nameZh}),Dt.jsxs("p",{className:"char-en",children:[U.nameEn," · ",U.yanlingCode]})]}),Dt.jsxs("div",{className:"hairline-row",children:[Dt.jsx("span",{className:"hairline"}),Dt.jsx("p",{className:"hero-subtitle",children:et})]}),Dt.jsxs("blockquote",{className:"char-quote",children:["“",pt,"”"]}),Dt.jsx("p",{className:"char-lore",children:ht}),Dt.jsx("div",{className:"cta-row",children:Dt.jsxs("button",{type:"button",className:"editorial-cta",onClick:P,children:[Dt.jsx("span",{children:X}),Dt.jsx("kbd",{children:"Space"})]})})]},U.id),Dt.jsx("footer",{className:"bottom-bar",children:i==="academy"?Dt.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Dt.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Dt.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[Ud.map((Z,k)=>{const vt=_r[Z],yt=Z===l;return Dt.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(yt),onClick:()=>B(Z),children:[Dt.jsx("span",{className:"tab-idx",children:vt.order}),Dt.jsx("span",{className:"tab-name",children:vt.nameZh}),Dt.jsxs("span",{className:"tab-yanling",children:["「",vt.yanlingName,"」"]}),k<Ud.length-1&&Dt.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},Z)}),Dt.jsxs("span",{className:"nav-hint",children:["数字键 1–4 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":l==="zihang"?"空格 君焰":l==="zero"?"空格 镜瞳 · 轻点画面互动":T===0?"空格 碎屏审判 · 轻点樱花与小黄鸭":T===1?"空格 坠入红井 · 轻点挥出审判斩痕":"空格 梦回东京夕阳"]})]})})]}),h&&Dt.jsx("div",{className:"scene-notice",role:"status",children:h}),p&&Dt.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{ln.playUiTick(),_(!1)},children:"显示文字 · H"})]})}dS.createRoot(document.getElementById("root")).render(Dt.jsx(Cn.StrictMode,{children:Dt.jsx(vC,{})}));
