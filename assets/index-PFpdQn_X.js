var KS=Object.defineProperty;var QS=(r,e,i)=>e in r?KS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var Et=(r,e,i)=>QS(r,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Sd={exports:{}},xl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function JS(){if(g_)return xl;g_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:c}}return xl.Fragment=e,xl.jsx=i,xl.jsxs=i,xl}var v_;function $S(){return v_||(v_=1,Sd.exports=JS()),Sd.exports}var Rt=$S(),Md={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function t2(){if(__)return oe;__=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=y&&O[y]||O["@@iterator"],typeof O=="function"?O:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function L(O,Z,mt){this.props=O,this.context=Z,this.refs=S,this.updater=mt||T}L.prototype.isReactComponent={},L.prototype.setState=function(O,Z){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Z,"setState")},L.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function D(){}D.prototype=L.prototype;function w(O,Z,mt){this.props=O,this.context=Z,this.refs=S,this.updater=mt||T}var P=w.prototype=new D;P.constructor=w,M(P,L.prototype),P.isPureReactComponent=!0;var F=Array.isArray;function R(){}var B={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function C(O,Z,mt){var ut=mt.ref;return{$$typeof:r,type:O,key:Z,ref:ut!==void 0?ut:null,props:mt}}function H(O,Z){return C(O.type,Z,O.props)}function ot(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function nt(O){var Z={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(mt){return Z[mt]})}var pt=/\/+/g;function ht(O,Z){return typeof O=="object"&&O!==null&&O.key!=null?nt(""+O.key):Z.toString(36)}function q(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(R,R):(O.status="pending",O.then(function(Z){O.status==="pending"&&(O.status="fulfilled",O.value=Z)},function(Z){O.status==="pending"&&(O.status="rejected",O.reason=Z)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function it(O,Z,mt,ut,bt){var qt=typeof O;(qt==="undefined"||qt==="boolean")&&(O=null);var Ut=!1;if(O===null)Ut=!0;else switch(qt){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(O.$$typeof){case r:case e:Ut=!0;break;case v:return Ut=O._init,it(Ut(O._payload),Z,mt,ut,bt)}}if(Ut)return bt=bt(O),Ut=ut===""?"."+ht(O,0):ut,F(bt)?(mt="",Ut!=null&&(mt=Ut.replace(pt,"$&/")+"/"),it(bt,Z,mt,"",function(le){return le})):bt!=null&&(ot(bt)&&(bt=H(bt,mt+(bt.key==null||O&&O.key===bt.key?"":(""+bt.key).replace(pt,"$&/")+"/")+Ut)),Z.push(bt)),1;Ut=0;var Ct=ut===""?".":ut+":";if(F(O))for(var Ht=0;Ht<O.length;Ht++)ut=O[Ht],qt=Ct+ht(ut,Ht),Ut+=it(ut,Z,mt,qt,bt);else if(Ht=E(O),typeof Ht=="function")for(O=Ht.call(O),Ht=0;!(ut=O.next()).done;)ut=ut.value,qt=Ct+ht(ut,Ht++),Ut+=it(ut,Z,mt,qt,bt);else if(qt==="object"){if(typeof O.then=="function")return it(q(O),Z,mt,ut,bt);throw Z=String(O),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function K(O,Z,mt){if(O==null)return O;var ut=[],bt=0;return it(O,ut,"","",function(qt){return Z.call(mt,qt,bt++)}),ut}function xt(O){if(O._status===-1){var Z=O._result,mt=Z();mt.then(function(ut){(O._status===0||O._status===-1)&&(O._status=1,O._result=ut,mt.status===void 0&&(mt.status="fulfilled",mt.value=ut))},function(ut){(O._status===0||O._status===-1)&&(O._status=2,O._result=ut,mt.status===void 0&&(mt.status="rejected",mt.reason=ut))}),O._status===-1&&(O._status=0,O._result=mt)}if(O._status===1)return O._result.default;throw O._result}var yt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function kt(O){var Z=B.T,mt={};mt.types=Z!==null?Z.types:null,B.T=mt;try{var ut=O(),bt=B.S;bt!==null&&bt(mt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(R,yt)}catch(qt){yt(qt)}finally{Z!==null&&mt.types!==null&&(Z.types=mt.types),B.T=Z}}function se(O){var Z=B.T;if(Z!==null){var mt=Z.types;mt===null?Z.types=[O]:mt.indexOf(O)===-1&&mt.push(O)}else kt(se.bind(null,O))}var Re={map:K,forEach:function(O,Z,mt){K(O,function(){Z.apply(this,arguments)},mt)},count:function(O){var Z=0;return K(O,function(){Z++}),Z},toArray:function(O){return K(O,function(Z){return Z})||[]},only:function(O){if(!ot(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return oe.Activity=p,oe.Children=Re,oe.Component=L,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=w,oe.StrictMode=s,oe.Suspense=m,oe.ViewTransition=_,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,oe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return B.H.useMemoCache(O)}},oe.addTransitionType=se,oe.cache=function(O){return function(){return O.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(O,Z,mt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var ut=M({},O.props),bt=O.key;if(Z!=null)for(qt in Z.key!==void 0&&(bt=""+Z.key),Z)!N.call(Z,qt)||qt==="key"||qt==="__self"||qt==="__source"||qt==="ref"&&Z.ref===void 0||(ut[qt]=Z[qt]);var qt=arguments.length-2;if(qt===1)ut.children=mt;else if(1<qt){for(var Ut=Array(qt),Ct=0;Ct<qt;Ct++)Ut[Ct]=arguments[Ct+2];ut.children=Ut}return C(O.type,bt,ut)},oe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},oe.createElement=function(O,Z,mt){var ut,bt={},qt=null;if(Z!=null)for(ut in Z.key!==void 0&&(qt=""+Z.key),Z)N.call(Z,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(bt[ut]=Z[ut]);var Ut=arguments.length-2;if(Ut===1)bt.children=mt;else if(1<Ut){for(var Ct=Array(Ut),Ht=0;Ht<Ut;Ht++)Ct[Ht]=arguments[Ht+2];bt.children=Ct}if(O&&O.defaultProps)for(ut in Ut=O.defaultProps,Ut)bt[ut]===void 0&&(bt[ut]=Ut[ut]);return C(O,qt,bt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(O){return{$$typeof:h,render:O}},oe.isValidElement=ot,oe.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:xt}},oe.memo=function(O,Z){return{$$typeof:g,type:O,compare:Z===void 0?null:Z}},oe.startTransition=kt,oe.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},oe.use=function(O){return B.H.use(O)},oe.useActionState=function(O,Z,mt){return B.H.useActionState(O,Z,mt)},oe.useCallback=function(O,Z){return B.H.useCallback(O,Z)},oe.useContext=function(O){return B.H.useContext(O)},oe.useDebugValue=function(){},oe.useDeferredValue=function(O,Z){return B.H.useDeferredValue(O,Z)},oe.useEffect=function(O,Z){return B.H.useEffect(O,Z)},oe.useEffectEvent=function(O){return B.H.useEffectEvent(O)},oe.useId=function(){return B.H.useId()},oe.useImperativeHandle=function(O,Z,mt){return B.H.useImperativeHandle(O,Z,mt)},oe.useInsertionEffect=function(O,Z){return B.H.useInsertionEffect(O,Z)},oe.useLayoutEffect=function(O,Z){return B.H.useLayoutEffect(O,Z)},oe.useMemo=function(O,Z){return B.H.useMemo(O,Z)},oe.useOptimistic=function(O,Z){return B.H.useOptimistic(O,Z)},oe.useReducer=function(O,Z,mt){return B.H.useReducer(O,Z,mt)},oe.useRef=function(O){return B.H.useRef(O)},oe.useState=function(O){return B.H.useState(O)},oe.useSyncExternalStore=function(O,Z,mt){return B.H.useSyncExternalStore(O,Z,mt)},oe.useTransition=function(){return B.H.useTransition()},oe.version="19.3.1",oe}var x_;function Kp(){return x_||(x_=1,Md.exports=t2()),Md.exports}var Un=Kp(),Ed={exports:{}},yl={},Td={exports:{}},bd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function e2(){return y_||(y_=1,(function(r){function e(q,it){var K=q.length;q.push(it);t:for(;0<K;){var xt=K-1>>>1,yt=q[xt];if(0<l(yt,it))q[xt]=it,q[K]=yt,K=xt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var it=q[0],K=q.pop();if(K!==it){q[0]=K;t:for(var xt=0,yt=q.length,kt=yt>>>1;xt<kt;){var se=2*(xt+1)-1,Re=q[se],O=se+1,Z=q[O];if(0>l(Re,K))O<yt&&0>l(Z,Re)?(q[xt]=Z,q[O]=K,xt=O):(q[xt]=Re,q[se]=K,xt=se);else if(O<yt&&0>l(Z,K))q[xt]=Z,q[O]=K,xt=O;else break t}}return it}function l(q,it){var K=q.sortIndex-it.sortIndex;return K!==0?K:q.id-it.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],g=[],v=1,p=null,_=3,y=!1,E=!1,T=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function w(q){for(var it=i(g);it!==null;){if(it.callback===null)s(g);else if(it.startTime<=q)s(g),it.sortIndex=it.expirationTime,e(m,it);else break;it=i(g)}}function P(q){if(T=!1,w(q),!E)if(i(m)!==null)E=!0,F||(F=!0,ot());else{var it=i(g);it!==null&&ht(P,it.startTime-q)}}var F=!1,R=-1,B=5,N=-1;function C(){return M?!0:!(r.unstable_now()-N<B)}function H(){if(M=!1,F){var q=r.unstable_now();N=q;var it=!0;try{t:{E=!1,T&&(T=!1,L(R),R=-1),y=!0;var K=_;try{e:{for(w(q),p=i(m);p!==null&&!(p.expirationTime>q&&C());){var xt=p.callback;if(typeof xt=="function"){p.callback=null,_=p.priorityLevel;var yt=xt(p.expirationTime<=q);if(q=r.unstable_now(),typeof yt=="function"){p.callback=yt,w(q),it=!0;break e}p===i(m)&&s(m),w(q)}else s(m);p=i(m)}if(p!==null)it=!0;else{var kt=i(g);kt!==null&&ht(P,kt.startTime-q),it=!1}}break t}finally{p=null,_=K,y=!1}it=void 0}}finally{it?ot():F=!1}}}var ot;if(typeof D=="function")ot=function(){D(H)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,pt=nt.port2;nt.port1.onmessage=H,ot=function(){pt.postMessage(null)}}else ot=function(){S(H,0)};function ht(q,it){R=S(function(){q(r.unstable_now())},it)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(q){q.callback=null},r.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<q?Math.floor(1e3/q):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(q){switch(_){case 1:case 2:case 3:var it=3;break;default:it=_}var K=_;_=it;try{return q()}finally{_=K}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(q,it){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=_;_=q;try{return it()}finally{_=K}},r.unstable_scheduleCallback=function(q,it,K){var xt=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?xt+K:xt):K=xt,q){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=K+yt,q={id:v++,callback:it,priorityLevel:q,startTime:K,expirationTime:yt,sortIndex:-1},K>xt?(q.sortIndex=K,e(g,q),i(m)===null&&q===i(g)&&(T?(L(R),R=-1):T=!0,ht(P,K-xt))):(q.sortIndex=yt,e(m,q),E||y||(E=!0,F||(F=!0,ot()))),q},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(q){var it=_;return function(){var K=_;_=it;try{return q.apply(this,arguments)}finally{_=K}}}})(bd)),bd}var S_;function n2(){return S_||(S_=1,Td.exports=e2()),Td.exports}var Ad={exports:{}},Hn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_;function i2(){if(M_)return Hn;M_=1;var r=Kp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:v,containerInfo:p,implementation:_}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(v){return{$$typeof:c,_reason:v}},Hn.createPortal=function(v,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,_)},Hn.flushSync=function(v){var p=m.T,_=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=p,s.p=_,s.d.f()}},Hn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Hn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Hn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,T=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:y,integrity:E,fetchPriority:T,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Hn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Hn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,y=g(_,p.crossOrigin);s.d.L(v,_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Hn.preloadModule=function(v,p){if(typeof v=="string")if(p){var _=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Hn.requestFormReset=function(v){s.d.r(v)},Hn.unstable_batchedUpdates=function(v,p){return v(p)},Hn.useFormState=function(v,p,_){return m.H.useFormState(v,p,_)},Hn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var E_;function a2(){if(E_)return Ad.exports;E_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Ad.exports=i2(),Ad.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function r2(){if(T_)return yl;T_=1;var r=n2(),e=Kp(),i=a2();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===o)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,o=f;break}if(b===o){x=!0,o=u,a=f;break}b=b.sibling}if(!x){for(b=f.child;b;){if(b===a){x=!0,a=f,o=u;break}if(b===o){x=!0,o=f,a=u;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,o,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,o))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,L=null;function D(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function w(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var o=0,u=t;u;u=a(u))o++;u=0;for(var f=n;f;f=a(f))u++;for(;0<o-u;)t=a(t),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var R=Object.assign,B=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Re=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function qt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case nt:return"Profiler";case ot:return"StrictMode";case it:return"Suspense";case K:return"SuspenseList";case kt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ht:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:qt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return qt(t(n))}catch{}}return null}var Ut=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},V=[],xn=-1;function ue(t){return{current:t}}function te(t){0>xn||(t.current=V[xn],V[xn]=null,xn--)}function wt(t,n){xn++,V[xn]=t.current,t.current=n}var Ee=ue(null),Zt=ue(null),z=ue(null),A=ue(null);function tt(t,n){switch(wt(z,n),wt(Zt,t),wt(Ee,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?bv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=bv(n),t=Av(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Ee),wt(Ee,t)}function gt(){te(Ee),te(Zt),te(z)}function _t(t){var n=t.memoizedState;n!==null&&(Ks._currentValue=n.memoizedState,wt(A,t)),n=Ee.current;var a=Av(n,t.type);n!==a&&(wt(Zt,t),wt(Ee,a))}function dt(t){Zt.current===t&&(te(Ee),te(Zt)),A.current===t&&(te(A),Ks._currentValue=le)}var jt,zt;function Bt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",zt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+zt}var xe=!1;function Mt(t,n){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(Dt){var X=Dt}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(Dt){X=Dt}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){X=Dt}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(Dt){if(Dt&&X&&typeof Dt.stack=="string")return[Dt.stack,X.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],b=f[1];if(x&&b){var I=x.split(`
`),W=b.split(`
`);for(u=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(o===I.length||u===W.length)for(o=I.length-1,u=W.length-1;1<=o&&0<=u&&I[o]!==W[u];)u--;for(;1<=o&&0<=u;o--,u--)if(I[o]!==W[u]){if(o!==1||u!==1)do if(o--,u--,0>u||I[o]!==W[u]){var et=`
`+I[o].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=o&&0<=u);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var ae=Object.prototype.hasOwnProperty,Vt=r.unstable_scheduleCallback,ve=r.unstable_cancelCallback,fe=r.unstable_shouldYield,Ve=r.unstable_requestPaint,k=r.unstable_now,It=r.unstable_getCurrentPriorityLevel,lt=r.unstable_ImmediatePriority,vt=r.unstable_UserBlockingPriority,Pt=r.unstable_NormalPriority,Ft=r.unstable_LowPriority,ce=r.unstable_IdlePriority,nn=r.log,Tn=r.unstable_setDisableYieldValue,we=null,tn=null;function bn(t){if(typeof nn=="function"&&Tn(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(we,t)}catch{}}var Xn=Math.clz32?Math.clz32:Ro,Gl=Math.log,ua=Math.LN2;function Ro(t){return t>>>=0,t===0?32:31-(Gl(t)/ua|0)|0}var Rr=256,wr=262144,ca=4194304;function Wi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function fa(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=Wi(o):(x&=b,x!==0?u=Wi(x):a||(a=b&~t,a!==0&&(u=Wi(a))))):(b=o&~f,b!==0?u=Wi(b):x!==0?u=Wi(x):a||(a=o&~t,a!==0&&(u=Wi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ga(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function wo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Xn(a),u=1<<o;n|=t[o],a&=~u}return n}function Zc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vl(){var t=ca;return ca<<=1,(ca&62914560)===0&&(ca=4194304),t}function Do(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Dr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function jc(t,n,a,o,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,W=t.hiddenUpdates;for(a=x&~a;0<a;){var et=31-Xn(a),ft=1<<et;b[et]=0,I[et]=-1;var X=W[et];if(X!==null)for(W[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}a&=~ft}o!==0&&kl(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function kl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Xn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function U(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Xn(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function j(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function st(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Q(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:u_(t.type))}function St(t,n){var a=Ht.p;try{return Ht.p=t,n()}finally{Ht.p=a}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Nt="__reactProps$"+At,ee="__reactContainer$"+At,re="__reactEvents$"+At,$t="__reactListeners$"+At,De="__reactHandles$"+At,Le="__reactResources$"+At,Ke="__reactMarker$"+At,Ye="__reactLoad$"+At;function ye(t){delete t[Tt],delete t[Nt],delete t[$t],delete t[De]}function Kt(t){var n;if(n=t[Tt])return n;for(var a=t.parentNode;a;){if(n=a[ee]||a[Tt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=kv(t);t!==null;){if(a=t[Tt])return a;t=kv(t)}return n}t=a,a=t.parentNode}return null}function an(t){if(t=t[Tt]||t[ee]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Te(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function An(t){var n=t[Le];return n||(n=t[Le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function en(t){t[Ke]=!0}function qn(t){t[Ye]=void 0}var Va=new Set,We={};function dn(t,n){yn(t,n),yn(t+"Capture",n)}function yn(t,n){for(We[t]=n,t=0;t<n.length;t++)Va.add(n[t])}var Ln=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),On={},ds={};function ha(t){return ae.call(ds,t)?!0:ae.call(On,t)?!1:Ln.test(t)?ds[t]=!0:(On[t]=!0,!1)}var Oe=!1;function fm(){var t=Oe;return Oe=!1,t}function Xl(t,n,a){if(ha(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ql(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function da(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function ci(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gx(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Kc(t){if(!t._valueTracker){var n=hm(t)?"checked":"value";t._valueTracker=gx(t,n,""+t[n])}}function dm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=hm(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var vx=/[\n"\\]/g;function Ei(t){return t.replace(vx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Qc(t,n,a,o,u,f,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ci(n)):t.value!==""+ci(n)&&(t.value=""+ci(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Jc(t,ci(t.value)):Jc(t,ci(n)):a!=null?Jc(t,ci(a)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ci(b):t.removeAttribute("name")}function pm(t,n,a,o,u,f,x,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Kc(t);return}a=a!=null?""+ci(a):"",n=n!=null?""+ci(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=b?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Kc(t)}function Jc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ps(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+ci(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function mm(t,n,a){if(n!=null&&(n=""+ci(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ci(a):""}function gm(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Ut(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ci(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Kc(t)}function ms(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var _x=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vm(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||_x.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function _m(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Oe=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(vm(t,u,o),Oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&vm(t,f,n[f])}function $c(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yl(t){return yx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var tf=null;function ef(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,vs=null;function xm(t){var n=an(t);if(n&&(t=n.stateNode)){var a=t[Nt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Qc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Nt]||null;if(!u)throw Error(s(90));Qc(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&dm(o)}break t;case"textarea":mm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ps(t,!!a.multiple,n,!1)}}}var nf=!1;function ym(t,n,a){if(nf)return t(n,a);nf=!0;try{var o=t(n);return o}finally{if(nf=!1,(gs!==null||vs!==null)&&(Yu(),gs&&(n=gs,t=vs,vs=gs=null,xm(n),t)))for(n=0;n<t.length;n++)xm(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Nt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),af=!1;if(pa)try{var No={};Object.defineProperty(No,"passive",{get:function(){af=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{af=!1}var ka=null,rf=null,Wl=null;function Sm(){if(Wl)return Wl;var t,n=rf,a=n.length,o,u="value"in ka?ka.value:ka.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(o=1;o<=x&&n[a-o]===u[f-o];o++);return Wl=u.slice(t,1<o?1-o:void 0)}function Zl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function jl(){return!0}function Mm(){return!1}function Kn(t){function n(a,o,u,f,x){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jl:Mm,this.isPropagationStopped=Mm,this}return R(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=Kn(Xa),Lo=R({},Xa,{view:0,detail:0}),Sx=Kn(Lo),sf,of,Oo,Ql=R({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Oo&&(Oo&&t.type==="mousemove"?(sf=t.screenX-Oo.screenX,of=t.screenY-Oo.screenY):of=sf=0,Oo=t),sf)},movementY:function(t){return"movementY"in t?t.movementY:of}}),Em=Kn(Ql),Mx=R({},Ql,{dataTransfer:0}),Ex=Kn(Mx),Tx=R({},Lo,{relatedTarget:0}),lf=Kn(Tx),bx=R({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ax=Kn(bx),Cx=R({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Rx=Kn(Cx),wx=R({},Xa,{data:0}),Tm=Kn(wx),Dx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ux={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Nx[t])?!!n[t]:!1}function uf(){return Lx}var Ox=R({},Lo,{key:function(t){if(t.key){var n=Dx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ux[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uf,charCode:function(t){return t.type==="keypress"?Zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),zx=Kn(Ox),Px=R({},Ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bm=Kn(Px),Bx=R({},Xa,{submitter:0}),Ix=Kn(Bx),Fx=R({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uf}),Hx=Kn(Fx),Gx=R({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vx=Kn(Gx),kx=R({},Ql,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Xx=Kn(kx),qx=R({},Xa,{newState:0,oldState:0,source:0}),Yx=Kn(qx),Wx=[9,13,27,32],cf=pa&&"CompositionEvent"in window,zo=null;pa&&"documentMode"in document&&(zo=document.documentMode);var Zx=pa&&"TextEvent"in window&&!zo,Am=pa&&(!cf||zo&&8<zo&&11>=zo),Cm=" ",Rm=!1;function wm(t,n){switch(t){case"keyup":return Wx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _s=!1;function jx(t,n){switch(t){case"compositionend":return Dm(n);case"keypress":return n.which!==32?null:(Rm=!0,Cm);case"textInput":return t=n.data,t===Cm&&Rm?null:t;default:return null}}function Kx(t,n){if(_s)return t==="compositionend"||!cf&&wm(t,n)?(t=Sm(),Wl=rf=ka=null,_s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Am&&n.locale!=="ko"?null:n.data;default:return null}}var Qx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Qx[t.type]:n==="textarea"}function Nm(t,n,a,o){gs?vs?vs.push(o):vs=[o]:gs=o,n=Ju(n,"onChange"),0<n.length&&(a=new Kl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Po=null,Bo=null;function Jx(t){xv(t,0)}function Jl(t){var n=Te(t);if(dm(n))return t}function Lm(t,n){if(t==="change")return n}var Om=!1;if(pa){var ff;if(pa){var hf="oninput"in document;if(!hf){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),hf=typeof zm.oninput=="function"}ff=hf}else ff=!1;Om=ff&&(!document.documentMode||9<document.documentMode)}function Pm(){Po&&(Po.detachEvent("onpropertychange",Bm),Bo=Po=null)}function Bm(t){if(t.propertyName==="value"&&Jl(Bo)){var n=[];Nm(n,Bo,t,ef(t)),ym(Jx,n)}}function $x(t,n,a){t==="focusin"?(Pm(),Po=n,Bo=a,Po.attachEvent("onpropertychange",Bm)):t==="focusout"&&Pm()}function ty(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jl(Bo)}function ey(t,n){if(t==="click")return Jl(n)}function ny(t,n){if(t==="input"||t==="change")return Jl(n)}function iy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:iy;function Io(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!ae.call(n,u)||!fi(t[u],n[u]))return!1}return!0}function df(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Im(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function Hm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Hm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=df(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=df(t.document)}return n}function pf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ay=pa&&"documentMode"in document&&11>=document.documentMode,xs=null,mf=null,Fo=null,gf=!1;function Vm(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gf||xs==null||xs!==df(o)||(o=xs,"selectionStart"in o&&pf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Fo&&Io(Fo,o)||(Fo=o,o=Ju(mf,"onSelect"),0<o.length&&(n=new Kl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=xs)))}function Ur(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ys={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},vf={},km={};pa&&(km=document.createElement("div").style,"AnimationEvent"in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),"TransitionEvent"in window||delete ys.transitionend.transition);function Nr(t){if(vf[t])return vf[t];if(!ys[t])return t;var n=ys[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in km)return vf[t]=n[a];return t}var Xm=Nr("animationend"),qm=Nr("animationiteration"),Ym=Nr("animationstart"),ry=Nr("transitionrun"),sy=Nr("transitionstart"),oy=Nr("transitioncancel"),Wm=Nr("transitionend"),Zm=new Map,_f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_f.push("scrollEnd");function Li(t,n){Zm.set(t,n),dn(n,[t])}var ly=0;function ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Bi.identifierPrefix;var a=ly++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function jm(t){if(t==null||typeof t=="string")return t;var n=null,a=Hs;if(a!==null)for(var o=0;o<a.length;o++){var u=t[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ga(t,n){return t=jm(t),n=jm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var $l=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],Ss=0,xf=0;function tu(){for(var t=Ss,n=xf=Ss=0;n<t;){var a=Ti[n];Ti[n++]=null;var o=Ti[n];Ti[n++]=null;var u=Ti[n];Ti[n++]=null;var f=Ti[n];if(Ti[n++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&Km(a,u,f)}}function eu(t,n,a,o){Ti[Ss++]=t,Ti[Ss++]=n,Ti[Ss++]=a,Ti[Ss++]=o,xf|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function yf(t,n,a,o){return eu(t,n,a,o),nu(t)}function Lr(t,n){return eu(t,null,null,n),nu(t)}function Km(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Xn(a),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function nu(t){if(50<ol)throw ol=0,qu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ms={};function uy(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(t,n,a,o){return new uy(t,n,a,o)}function Sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function va(t,n){var a=t.alternate;return a===null?(a=ai(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Qm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function iu(t,n,a,o,u,f){var x=0;if(o=t,typeof o=="function")Sf(o)&&(x=1);else if(typeof o=="string")x=BS(t,a,Ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case kt:return t=ai(31,a,n,u),t.elementType=kt,t.lanes=f,t;case H:return Or(a.children,u,f,n);case ot:x=8,u|=24;break;case nt:return t=ai(12,a,n,u|2),t.elementType=nt,t.lanes=f,t;case it:return t=ai(13,a,n,u),t.elementType=it,t.lanes=f,t;case K:return t=ai(19,a,n,u),t.elementType=K,t.lanes=f,t;case se:case O:return t=u|32,t=ai(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ht:x=10;break t;case pt:x=9;break t;case q:x=11;break t;case xt:x=14;break t;case yt:x=16,o=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=ai(x,a,n,u),n.elementType=t,n.type=o,n.lanes=f,n}function Or(t,n,a,o){return t=ai(7,t,o,n),t.lanes=a,t}function Mf(t,n,a){return t=ai(6,t,null,n),t.lanes=a,t}function Jm(t){var n=ai(18,null,null,0);return n.stateNode=t,n}function Ef(t,n,a){return n=ai(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var $m=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=$m.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},$m.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var Es=[],Ts=0,au=null,Ho=0,Ai=[],Ci=0,qa=null,ji=1,Ki="";function _a(t,n){Es[Ts++]=Ho,Es[Ts++]=au,au=t,Ho=n}function t0(t,n,a){Ai[Ci++]=ji,Ai[Ci++]=Ki,Ai[Ci++]=qa,qa=t;var o=ji;t=Ki;var u=32-Xn(o)-1;o&=~(1<<u),a+=1;var f=32-Xn(n)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,ji=1<<32-Xn(n)+u|a<<u|o,Ki=f+t}else ji=1<<f|a<<u|o,Ki=t}function ru(t){t.return!==null&&(_a(t,1),t0(t,1,0))}function Tf(t){for(;t===au;)au=Es[--Ts],Es[Ts]=null,Ho=Es[--Ts],Es[Ts]=null;for(;t===qa;)qa=Ai[--Ci],Ai[Ci]=null,Ki=Ai[--Ci],Ai[Ci]=null,ji=Ai[--Ci],Ai[Ci]=null}function e0(t,n){Ai[Ci++]=ji,Ai[Ci++]=Ki,Ai[Ci++]=qa,ji=n.id,Ki=n.overflow,qa=t}var Cn=null,Qe=null,ge=!1,Ya=null,Ri=!1,bf=Error(s(519));function Wa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Go(bi(n,t)),bf}function n0(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Tt]=t,n[Nt]=o,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<ul.length;a++)Me(ul[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),pm(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),gm(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Ev(n.textContent,a)?(o.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),o.onScroll!=null&&Me("scroll",n),o.onScrollEnd!=null&&Me("scrollend",n),o.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Wa(t,!0)}function su(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Cn=Cn.return}}function bs(t){if(t!==Cn)return!1;if(!ge)return su(t),ge=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ed(t.type,t.memoizedProps)),a=!a),a&&Qe&&Wa(t),su(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Vv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=Vv(t)}else n===27?(n=Qe,ur(t.type)?(t=cd,cd=null,Qe=t):Qe=n):Qe=Cn?Di(t.stateNode.nextSibling):null;return!0}function zr(){Qe=Cn=null,ge=!1}function Af(){var t=Ya;return t!==null&&(oi===null?oi=t:oi.push.apply(oi,t),Ya=null),t}function Go(t){Ya===null?Ya=[t]:Ya.push(t)}var Cf=ue(null),Pr=null,xa=null;function Za(t,n,a){wt(Cf,n._currentValue),n._currentValue=a}function ya(t){t._currentValue=Cf.current,te(Cf)}function ou(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Rf(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var I=0;I<n.length;I++)if(b.context===n[I]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),ou(f.return,a,t),o||(x=null);break t}f=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),ou(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),ou(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Br(t,n,a,o){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=u.type;fi(u.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(u===A.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ks):t=[Ks])}u=u.return}return t!==null&&Rf(n,t,a,o),n.flags|=262144,t!==null}function lu(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ir(t){Pr=t,xa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function zn(t){return i0(Pr,t)}function uu(t,n){return Pr===null&&Ir(t),i0(t,n)}function i0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(t===null)throw Error(s(308));xa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else xa=xa.next=n;return a}var cy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},fy=r.unstable_scheduleCallback,hy=r.unstable_NormalPriority,pn={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wf(){return{controller:new cy,data:new Map,refCount:0}}function Vo(t){t.refCount--,t.refCount===0&&fy(hy,function(){t.controller.abort()})}function a0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var ko=null;function dy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Xo=null,Df=0,Fr=0,As=null;function py(t,n){if(Xo===null){var a=Xo=[];Df=0,Fr=Yh(),As={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Df++,n.then(r0,r0),n}function r0(){if(--Df===0&&(ko=null,Xo!==null)){As!==null&&(As.status="fulfilled");var t=Xo;Xo=null,Fr=0,As=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function my(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var s0=Ct.S;Ct.S=function(t,n){if(Jg=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&py(t,n),ko!==null)for(var a=Xs;a!==null;)a0(a,ko),a=a.next;if(a=t.types,a!==null){for(var o=Xs;o!==null;)a0(o,a),o=o.next;if(Fr!==0){o=ko,o===null&&(o=ko=[]);for(var u=0;u<a.length;u++){var f=a[u];o.indexOf(f)===-1&&o.push(f)}}}s0!==null&&s0(t,n)};var Hr=ue(null);function Uf(){var t=Hr.current;return t!==null?t:Ze.pooledCache}function cu(t,n){n===null?wt(Hr,Hr.current):wt(Hr,n.pool)}function o0(){var t=Uf();return t===null?null:{parent:pn._currentValue,pool:t}}var Cs=Error(s(460)),Nf=Error(s(474)),fu=Error(s(542)),hu={then:function(){}};function l0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function u0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,f0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,f0(t),t}throw Vr=n,Cs}}function Gr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vr=a,Cs):a}}var Vr=null;function c0(){if(Vr===null)throw Error(s(459));var t=Vr;return Vr=null,t}function f0(t){if(t===Cs||t===fu)throw Error(s(483))}var Rs=null,qo=0;function du(t){var n=qo;return qo+=1,Rs===null&&(Rs=[]),u0(Rs,t,n)}function ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function pu(t,n){throw n.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function h0(t){function n(Y,G){if(t){var J=Y.deletions;J===null?(Y.deletions=[G],Y.flags|=16):J.push(G)}}function a(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function o(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function u(Y,G){return Y=va(Y,G),Y.index=0,Y.sibling=null,Y}function f(Y,G,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<G?(Y.flags|=2,G):J):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function x(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function b(Y,G,J,ct){return G===null||G.tag!==6?(G=Mf(J,Y.mode,ct),G.return=Y,G):(G=u(G,J),G.return=Y,G)}function I(Y,G,J,ct){var Gt=J.type;return Gt===H?(Y=et(Y,G,J.props.children,ct,J.key),ja(Y,J),Y):G!==null&&(G.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Gr(Gt)===G.type)?(G=u(G,J.props),ja(G,J),G.return=Y,G):(G=iu(J.type,J.key,J.props,null,Y.mode,ct),ja(G,J),G.return=Y,G)}function W(Y,G,J,ct){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=Ef(J,Y.mode,ct),G.return=Y,G):(G=u(G,J.children||[]),G.return=Y,G)}function et(Y,G,J,ct,Gt){return G===null||G.tag!==7?(G=Or(J,Y.mode,ct,Gt),G.return=Y,G):(G=u(G,J),G.return=Y,G)}function ft(Y,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Mf(""+G,Y.mode,J),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case N:return J=iu(G.type,G.key,G.props,null,Y.mode,J),ja(J,G),J.return=Y,J;case C:return G=Ef(G,Y.mode,J),G.return=Y,G;case yt:return G=Gr(G),ft(Y,G,J)}if(Ut(G)||ut(G))return G=Or(G,Y.mode,J,null),G.return=Y,G;if(typeof G.then=="function")return ft(Y,du(G),J);if(G.$$typeof===ht)return ft(Y,uu(Y,G),J);pu(Y,G)}return null}function X(Y,G,J,ct){var Gt=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Gt!==null?null:b(Y,G,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case N:return J.key===Gt?I(Y,G,J,ct):null;case C:return J.key===Gt?W(Y,G,J,ct):null;case yt:return J=Gr(J),X(Y,G,J,ct)}if(Ut(J)||ut(J))return Gt!==null?null:et(Y,G,J,ct,null);if(typeof J.then=="function")return X(Y,G,du(J),ct);if(J.$$typeof===ht)return X(Y,G,uu(Y,J),ct);pu(Y,J)}return null}function $(Y,G,J,ct,Gt){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return Y=Y.get(J)||null,b(G,Y,""+ct,Gt);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case N:return Y=Y.get(ct.key===null?J:ct.key)||null,I(G,Y,ct,Gt);case C:return Y=Y.get(ct.key===null?J:ct.key)||null,W(G,Y,ct,Gt);case yt:return ct=Gr(ct),$(Y,G,J,ct,Gt)}if(Ut(ct)||ut(ct))return Y=Y.get(J)||null,et(G,Y,ct,Gt,null);if(typeof ct.then=="function")return $(Y,G,J,du(ct),Gt);if(ct.$$typeof===ht)return $(Y,G,J,uu(G,ct),Gt);pu(G,ct)}return null}function Dt(Y,G,J,ct){for(var Gt=null,Ae=null,Jt=G,ie=G=0,vn=null;Jt!==null&&ie<J.length;ie++){Jt.index>ie?(vn=Jt,Jt=null):vn=Jt.sibling;var Ue=X(Y,Jt,J[ie],ct);if(Ue===null){Jt===null&&(Jt=vn);break}t&&Jt&&Ue.alternate===null&&n(Y,Jt),G=f(Ue,G,ie),Ae===null?Gt=Ue:Ae.sibling=Ue,Ae=Ue,Jt=vn}if(ie===J.length)return a(Y,Jt),ge&&_a(Y,ie),Gt;if(Jt===null){for(;ie<J.length;ie++)Jt=ft(Y,J[ie],ct),Jt!==null&&(G=f(Jt,G,ie),Ae===null?Gt=Jt:Ae.sibling=Jt,Ae=Jt);return ge&&_a(Y,ie),Gt}for(Jt=o(Jt);ie<J.length;ie++)vn=$(Jt,Y,ie,J[ie],ct),vn!==null&&(t&&(Ue=vn.alternate,Ue!==null&&Jt.delete(Ue.key===null?ie:Ue.key)),G=f(vn,G,ie),Ae===null?Gt=vn:Ae.sibling=vn,Ae=vn);return t&&Jt.forEach(function(pr){return n(Y,pr)}),ge&&_a(Y,ie),Gt}function Yt(Y,G,J,ct){if(J==null)throw Error(s(151));for(var Gt=null,Ae=null,Jt=G,ie=G=0,vn=null,Ue=J.next();Jt!==null&&!Ue.done;ie++,Ue=J.next()){Jt.index>ie?(vn=Jt,Jt=null):vn=Jt.sibling;var pr=X(Y,Jt,Ue.value,ct);if(pr===null){Jt===null&&(Jt=vn);break}t&&Jt&&pr.alternate===null&&n(Y,Jt),G=f(pr,G,ie),Ae===null?Gt=pr:Ae.sibling=pr,Ae=pr,Jt=vn}if(Ue.done)return a(Y,Jt),ge&&_a(Y,ie),Gt;if(Jt===null){for(;!Ue.done;ie++,Ue=J.next())Ue=ft(Y,Ue.value,ct),Ue!==null&&(G=f(Ue,G,ie),Ae===null?Gt=Ue:Ae.sibling=Ue,Ae=Ue);return ge&&_a(Y,ie),Gt}for(Jt=o(Jt);!Ue.done;ie++,Ue=J.next())Ue=$(Jt,Y,ie,Ue.value,ct),Ue!==null&&(t&&(vn=Ue.alternate,vn!==null&&Jt.delete(vn.key===null?ie:vn.key)),G=f(Ue,G,ie),Ae===null?Gt=Ue:Ae.sibling=Ue,Ae=Ue);return t&&Jt.forEach(function(jS){return n(Y,jS)}),ge&&_a(Y,ie),Gt}function de(Y,G,J,ct){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case N:t:{for(var Gt=J.key;G!==null;){if(G.key===Gt){if(Gt=J.type,Gt===H){if(G.tag===7){a(Y,G.sibling),ct=u(G,J.props.children),ja(ct,J),ct.return=Y,Y=ct;break t}}else if(G.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Gr(Gt)===G.type){a(Y,G.sibling),ct=u(G,J.props),ja(ct,J),ct.return=Y,Y=ct;break t}a(Y,G);break}else n(Y,G);G=G.sibling}J.type===H?(ct=Or(J.props.children,Y.mode,ct,J.key),ja(ct,J),ct.return=Y,Y=ct):(ct=iu(J.type,J.key,J.props,null,Y.mode,ct),ja(ct,J),ct.return=Y,Y=ct)}return x(Y);case C:t:{for(Gt=J.key;G!==null;){if(G.key===Gt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Y,G.sibling),ct=u(G,J.children||[]),ct.return=Y,Y=ct;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}ct=Ef(J,Y.mode,ct),ct.return=Y,Y=ct}return x(Y);case yt:return J=Gr(J),de(Y,G,J,ct)}if(Ut(J))return Dt(Y,G,J,ct);if(ut(J)){if(Gt=ut(J),typeof Gt!="function")throw Error(s(150));return J=Gt.call(J),Yt(Y,G,J,ct)}if(typeof J.then=="function")return de(Y,G,du(J),ct);if(J.$$typeof===ht)return de(Y,G,uu(Y,J),ct);pu(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Y,G.sibling),ct=u(G,J),ct.return=Y,Y=ct):(a(Y,G),ct=Mf(J,Y.mode,ct),ct.return=Y,Y=ct),x(Y)):a(Y,G)}return function(Y,G,J,ct){try{qo=0;var Gt=de(Y,G,J,ct);return Rs=null,Gt}catch(Jt){if(Jt===Cs||Jt===fu)throw Jt;var Ae=ai(29,Jt,null,Y.mode);return Ae.lanes=ct,Ae.return=Y,Ae}finally{}}}var kr=h0(!0),d0=h0(!1),Ka=!1;function Lf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Of(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ja(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Pe&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=nu(t),Km(t,null,a),n}return eu(t,o,n,a),nu(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,U(t,a)}}function zf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Pf=!1;function Wo(){if(Pf){var t=As;if(t!==null)throw t}}function Zo(t,n,a,o){Pf=!1;var u=t.updateQueue;Ka=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var I=b,W=I.next;I.next=null,x===null?f=W:x.next=W,x=I;var et=t.alternate;et!==null&&(et=et.updateQueue,b=et.lastBaseUpdate,b!==x&&(b===null?et.firstBaseUpdate=W:b.next=W,et.lastBaseUpdate=I))}if(f!==null){var ft=u.baseState;x=0,et=W=I=null,b=f;do{var X=b.lane&-536870913,$=X!==b.lane;if($?(be&X)===X:(o&X)===X){X!==0&&X===Fr&&(Pf=!0),et!==null&&(et=et.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Dt=t,Yt=b;X=n;var de=a;switch(Yt.tag){case 1:if(Dt=Yt.payload,typeof Dt=="function"){ft=Dt.call(de,ft,X);break t}ft=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Yt.payload,X=typeof Dt=="function"?Dt.call(de,ft,X):Dt,X==null)break t;ft=R({},ft,X);break t;case 2:Ka=!0}}X=b.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=u.callbacks,$===null?u.callbacks=[X]:$.push(X))}else $={lane:X,tag:b.tag,payload:b.payload,callback:b.callback,next:null},et===null?(W=et=$,I=ft):et=et.next=$,x|=X;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;$=b,b=$.next,$.next=null,u.lastBaseUpdate=$,u.shared.pending=null}}while(!0);et===null&&(I=ft),u.baseState=I,u.firstBaseUpdate=W,u.lastBaseUpdate=et,f===null&&(u.shared.lanes=0),rr|=x,t.lanes=x,t.memoizedState=ft}}function p0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function m0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)p0(a[t],n)}var $a=ue(null),mu=ue(0);function g0(t,n){t=ba,wt(mu,t),wt($a,n),ba=t|n.baseLanes}function Bf(){wt(mu,ba),wt($a,$a.current)}function If(){ba=mu.current,te($a),te(mu)}var Pn=ue(null),Yn=null;function tr(t){var n=t.alternate;wt(Bn,Bn.current&1),wt(Pn,t),Yn===null&&(n===null||$a.current!==null||n.memoizedState!==null)&&(Yn=t)}function Ff(t){wt(Bn,Bn.current),wt(Pn,t),Yn===null&&(Yn=t)}function v0(t){t.tag===22?(wt(Bn,Bn.current),wt(Pn,t),Yn===null&&(Yn=t)):er()}function er(){wt(Bn,Bn.current),wt(Pn,Pn.current)}function hi(t){te(Pn),Yn===t&&(Yn=null),te(Bn)}var Bn=ue(0);function jo(t,n){wt(Pn,Pn.current),wt(Bn,n)}function Hf(t){te(Bn),te(Pn),Yn===t&&(Yn=null)}function gu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ld(a)||ud(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Sa=0,he=null,ke=null,mn=null,vu=!1,ws=!1,Xr=!1,_u=0,Ko=0,Ds=null,gy=0;function ln(){throw Error(s(321))}function Gf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function Vf(t,n,a,o,u,f){return Sa=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?tg:eg,Xr=!1,f=a(o,u),Xr=!1,ws&&(f=x0(n,a,o,u)),_0(t),f}function _0(t){Ct.H=bu;var n=ke!==null&&ke.next!==null;if(Sa=0,mn=ke=he=null,vu=!1,Ko=0,Ds=null,n)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&lu(t)&&(gn=!0))}function x0(t,n,a,o){he=t;var u=0;do{if(ws&&(Ds=null),Ko=0,ws=!1,25<=u)throw Error(s(301));if(u+=1,mn=ke=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ct.H=Ty,f=n(a,o)}while(ws);return f}function vy(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?Qo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(he.flags|=1024),n}function kf(){var t=_u!==0;return _u=0,t}function Xf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function qf(t){if(vu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}vu=!1}Sa=0,mn=ke=he=null,ws=!1,Ko=_u=0,Ds=null}function Qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?he.memoizedState=mn=t:mn=mn.next=t,mn}function fn(){if(ke===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=mn===null?he.memoizedState:mn.next;if(n!==null)mn=n,ke=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},mn===null?he.memoizedState=mn=t:mn=mn.next=t}return mn}function xu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(t){var n=Ko;return Ko+=1,Ds===null&&(Ds=[]),t=u0(Ds,t,n),n=he,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?tg:eg),t}function yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Qo(t);if(t.$$typeof===Z)return;if(t.$$typeof===ht)return zn(t)}throw Error(s(438,String(t)))}function Yf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=he.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=xu(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Re;return n.index++,a}function Ma(t,n){return typeof n=="function"?n(t):n}function Su(t){var n=fn();return Wf(n,ke,t)}function Wf(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=x=null,I=null,W=n,et=!1;do{var ft=W.lane&-536870913;if(ft!==W.lane?(be&ft)===ft:(Sa&ft)===ft){var X=W.revertLane;if(X===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),ft===Fr&&(et=!0);else if((Sa&X)===X){W=W.next,X===Fr&&(et=!0);continue}else ft={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(b=I=ft,x=f):I=I.next=ft,he.lanes|=X,rr|=X;ft=W.action,Xr&&a(f,ft),f=W.hasEagerState?W.eagerState:a(f,ft)}else X={lane:ft,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(b=I=X,x=f):I=I.next=X,he.lanes|=ft,rr|=ft;W=W.next}while(W!==null&&W!==n);if(I===null?x=f:I.next=b,!fi(f,t.memoizedState)&&(gn=!0,et&&(a=As,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=I,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Zf(t){var n=fn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);fi(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function y0(t,n,a){var o=he,u=fn(),f=ge;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!fi((ke||u).memoizedState,a);if(x&&(u.memoizedState=a,gn=!0),u=u.queue,Qf(E0.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||x||mn!==null&&(mn.memoizedState.tag&1)!==0,Us(t?9:8,{destroy:void 0},M0.bind(null,o,u,a,n),null),t){if(o.flags|=2048,Ze===null)throw Error(s(349));f||(Sa&127)!==0||S0(o,n,a)}return a}function S0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=xu(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function M0(t,n,a,o){n.value=a,n.getSnapshot=o,T0(n)&&b0(t)}function E0(t,n,a){return a(function(){T0(n)&&b0(t)})}function T0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function b0(t){var n=Lr(t,2);n!==null&&li(n,t,2)}function jf(t){var n=Qn();if(typeof t=="function"){var a=t;if(t=a(),Xr){bn(!0);try{a()}finally{bn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},n}function A0(t,n,a,o){return t.baseState=a,Wf(t,ke,typeof o=="function"?o:Ma)}function _y(t,n,a,o,u){if(Tu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Ct.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,C0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function C0(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var f=Ct.T,x={};x.types=f!==null?f.types:null,Ct.T=x;try{var b=a(u,o),I=Ct.S;I!==null&&I(x,b),R0(t,n,b)}catch(W){Kf(t,n,W)}finally{f!==null&&x.types!==null&&(f.types=x.types),Ct.T=f}}else try{f=a(u,o),R0(t,n,f)}catch(W){Kf(t,n,W)}}function R0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){w0(t,n,o)},function(o){return Kf(t,n,o)}):w0(t,n,a)}function w0(t,n,a){n.status="fulfilled",n.value=a,D0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,C0(t,a)))}function Kf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,D0(n),n=n.next;while(n!==o)}t.action=null}function D0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function U0(t,n){return n}function N0(t,n){if(ge){var a=Ze.formState;if(a!==null){t:{var o=he;if(ge){if(Qe){e:{for(var u=Qe,f=Ri;u.nodeType!==8;){if(!f){u=null;break e}if(u=Di(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Di(u.nextSibling),o=u.data==="F!";break t}}Wa(o)}o=!1}o&&(n=a[0])}}return a=Qn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:U0,lastRenderedState:n},a.queue=o,a=Q0.bind(null,he,o),o.dispatch=a,o=jf(!1),f=nh.bind(null,he,!1,o.queue),o=Qn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=_y.bind(null,he,u,f,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function L0(t){var n=fn();return O0(n,ke,t)}function O0(t,n,a){if(n=Wf(t,n,U0)[0],t=Su(Ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Qo(n)}catch(x){throw x===Cs?fu:x}else o=n;n=fn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Us(9,{destroy:void 0},xy.bind(null,u,a),null)),[o,f,t]}function xy(t,n){t.action=n}function z0(t){var n=fn(),a=ke;if(a!==null)return O0(n,a,t);fn(),n=n.memoizedState,a=fn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Us(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=he.updateQueue,n===null&&(n=xu(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function P0(){return fn().memoizedState}function Mu(t,n,a,o){var u=Qn();he.flags|=t,u.memoizedState=Us(1|n,{destroy:void 0},a,o===void 0?null:o)}function Eu(t,n,a,o){var u=fn();o=o===void 0?null:o;var f=u.memoizedState.inst;ke!==null&&o!==null&&Gf(o,ke.memoizedState.deps)?u.memoizedState=Us(n,f,a,o):(he.flags|=t,u.memoizedState=Us(1|n,f,a,o))}function B0(t,n){Mu(8390656,8,t,n)}function Qf(t,n){Eu(2048,8,t,n)}function yy(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=xu(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function I0(t){var n=fn().memoizedState;return yy({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function F0(t,n){return Eu(4,2,t,n)}function H0(t,n){return Eu(4,4,t,n)}function G0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function V0(t,n,a){a=a!=null?a.concat([t]):null,Eu(4,4,G0.bind(null,n,t),a)}function Jf(){}function k0(t,n){var a=fn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Gf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function X0(t,n){var a=fn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Gf(n,o[1]))return o[0];if(o=t(),Xr){bn(!0);try{t()}finally{bn(!1)}}return a.memoizedState=[o,n],o}function $f(t,n,a){return a===void 0||(Sa&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=tv(),he.lanes|=t,rr|=t,a)}function q0(t,n,a,o){return fi(a,n)?a:$a.current!==null?(t=$f(t,a,o),fi(t,n)||(gn=!0),t):(Sa&106)===0||(Sa&1073741824)!==0&&(be&261930)===0?(gn=!0,t.memoizedState=a):(t=tv(),he.lanes|=t,rr|=t,n)}function Y0(t,n,a,o,u){var f=Ht.p;Ht.p=f!==0&&8>f?f:8;var x=Ct.T,b={};b.types=x!==null?x.types:null,Ct.T=b,nh(t,!1,n,a);try{var I=u(),W=Ct.S;if(W!==null&&W(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var et=my(I,o);Jo(t,n,et,gi(t))}else Jo(t,n,o,gi(t))}catch(ft){Jo(t,n,{then:function(){},status:"rejected",reason:ft},gi())}finally{Ht.p=f,x!==null&&b.types!==null&&(x.types=b.types),Ct.T=x}}function Sy(){}function th(t,n,a,o){if(t.tag!==5)throw Error(s(476));var u=W0(t).queue;Y0(t,u,n,le,a===null?Sy:function(){return Z0(t),a(o)})}function W0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Z0(t){var n=W0(t);n.next===null&&(n=t.alternate.memoizedState),Jo(t,n.next.queue,{},gi())}function eh(){return zn(Ks)}function j0(){return fn().memoizedState}function K0(){return fn().memoizedState}function My(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();t=Qa(a);var o=Ja(n,t,a);o!==null&&(li(o,n,a),Yo(o,n,a)),n={cache:wf()},t.payload=n;return}n=n.return}}function Ey(t,n,a){var o=gi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Tu(t)?J0(n,a):(a=yf(t,n,a,o),a!==null&&(li(a,t,o),$0(a,n,o)))}function Q0(t,n,a){var o=gi();Jo(t,n,a,o)}function Jo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Tu(t))J0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,b=f(x,a);if(u.hasEagerState=!0,u.eagerState=b,fi(b,x))return eu(t,n,u,0),Ze===null&&tu(),!1}catch{}finally{}if(a=yf(t,n,u,o),a!==null)return li(a,t,o),$0(a,n,o),!0}return!1}function nh(t,n,a,o){if(o={lane:2,revertLane:Yh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Tu(t)){if(n)throw Error(s(479))}else n=yf(t,a,o,2),n!==null&&li(n,t,2)}function Tu(t){var n=t.alternate;return t===he||n!==null&&n===he}function J0(t,n){ws=vu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function $0(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,U(t,a)}}var bu={readContext:zn,use:yu,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},tg={readContext:zn,use:yu,useCallback:function(t,n){return Qn().memoizedState=[t,n===void 0?null:n],t},useContext:zn,useEffect:B0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Mu(4194308,4,G0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Mu(4194308,4,t,n)},useInsertionEffect:function(t,n){Mu(4,2,t,n)},useMemo:function(t,n){var a=Qn();n=n===void 0?null:n;var o=t();if(Xr){bn(!0);try{t()}finally{bn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Qn();if(a!==void 0){var u=a(n);if(Xr){bn(!0);try{a(n)}finally{bn(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Ey.bind(null,he,t),[o.memoizedState,t]},useRef:function(t){var n=Qn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=Q0.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Jf,useDeferredValue:function(t,n){var a=Qn();return $f(a,t,n)},useTransition:function(){var t=jf(!1);return t=Y0.bind(null,he,t.queue,!0,!1),Qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=he,u=Qn();if(ge){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(be&127)!==0||S0(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,B0(E0.bind(null,o,f,t),[t]),o.flags|=2048,Us(9,{destroy:void 0},M0.bind(null,o,f,a,n),null),a},useId:function(){var t=Qn(),n=Ze.identifierPrefix;if(ge){var a=Ki,o=ji;a=(o&~(1<<32-Xn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_u++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=gy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:eh,useFormState:N0,useActionState:N0,useOptimistic:function(t){var n=Qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=nh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Yf,useCacheRefresh:function(){return Qn().memoizedState=My.bind(null,he)},useEffectEvent:function(t){var n=Qn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},eg={readContext:zn,use:yu,useCallback:k0,useContext:zn,useEffect:Qf,useImperativeHandle:V0,useInsertionEffect:F0,useLayoutEffect:H0,useMemo:X0,useReducer:Su,useRef:P0,useState:function(){return Su(Ma)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=fn();return q0(a,ke.memoizedState,t,n)},useTransition:function(){var t=Su(Ma)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:y0,useId:j0,useHostTransitionStatus:eh,useFormState:L0,useActionState:L0,useOptimistic:function(t,n){var a=fn();return A0(a,ke,t,n)},useMemoCache:Yf,useCacheRefresh:K0,useEffectEvent:I0},Ty={readContext:zn,use:yu,useCallback:k0,useContext:zn,useEffect:Qf,useImperativeHandle:V0,useInsertionEffect:F0,useLayoutEffect:H0,useMemo:X0,useReducer:Zf,useRef:P0,useState:function(){return Zf(Ma)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=fn();return ke===null?$f(a,t,n):q0(a,ke.memoizedState,t,n)},useTransition:function(){var t=Zf(Ma)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:y0,useId:j0,useHostTransitionStatus:eh,useFormState:z0,useActionState:z0,useOptimistic:function(t,n){var a=fn();return ke!==null?A0(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Yf,useCacheRefresh:K0,useEffectEvent:I0};function ih(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:R({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ah={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=gi(),u=Qa(o);u.payload=n,a!=null&&(u.callback=a),n=Ja(t,u,o),n!==null&&(li(n,t,o),Yo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=gi(),u=Qa(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ja(t,u,o),n!==null&&(li(n,t,o),Yo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=gi(),o=Qa(a);o.tag=2,n!=null&&(o.callback=n),n=Ja(t,o,a),n!==null&&(li(n,t,a),Yo(n,t,a))}};function ng(t,n,a,o,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!Io(a,o)||!Io(u,f):!0}function ig(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&ah.enqueueReplaceState(n,n.state,null)}function qr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=R({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function ag(t){$l(t)}function rg(t){console.error(t)}function sg(t){$l(t)}function Au(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function og(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function rh(t,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Au(t,n)},a}function lg(t){return t=Qa(t),t.tag=3,t}function ug(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){og(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){og(n,a,o),typeof u!="function"&&(sr===null?sr=new Set([this]):sr.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function by(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Br(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Yn===null?Wu():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===hu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),kh(t,o,u)),!1;case 22:return a.flags|=65536,o===hu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),kh(t,o,u)),!1}throw Error(s(435,a.tag))}return kh(t,o,u),Wu(),!1}if(ge)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==bf&&(t=Error(s(422),{cause:o}),Go(bi(t,a)))):(o!==bf&&(n=Error(s(423),{cause:o}),Go(bi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=bi(o,a),u=rh(t.stateNode,o,u),zf(t,u),un!==4&&(un=2)),!1;var f=Error(s(520),{cause:o});if(f=bi(f,a),sl===null?sl=[f]:sl.push(f),un!==4&&(un=2),n===null)return!0;o=bi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=rh(a.stateNode,o,t),zf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(sr===null||!sr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=lg(u),ug(u,t,a,o),zf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var sh=Error(s(461)),gn=!1;function Sn(t,n,a,o){n.child=t===null?d0(n,null,a,o):kr(n,t.child,a,o)}function cg(t,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var b in o)b!=="ref"&&(x[b]=o[b])}else x=o;return Ir(n),o=Vf(t,n,a,x,f,u),b=kf(),t!==null&&!gn?(Xf(t,n,u),Ea(t,n,u)):(ge&&b&&ru(n),n.flags|=1,Sn(t,n,o,u),n.child)}function fg(t,n,a,o,u){if(t===null){var f=a.type;return typeof f=="function"&&!Sf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,hg(t,n,f,o,u)):(t=iu(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ph(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(x,o)&&t.ref===n.ref)return Ea(t,n,u)}return n.flags|=1,t=va(f,o),t.ref=n.ref,t.return=n,n.child=t}function hg(t,n,a,o,u){if(t!==null){var f=t.memoizedProps;if(Io(f,o)&&t.ref===n.ref)if(gn=!1,n.pendingProps=o=f,ph(t,u))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,Ea(t,n,u)}return oh(t,n,a,o,u)}function dg(t,n,a,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return pg(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&cu(n,f!==null?f.cachePool:null),f!==null?g0(n,f):Bf(),v0(n);else return o=n.lanes=536870912,pg(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(cu(n,f.cachePool),g0(n,f),er(),n.memoizedState=null):(t!==null&&cu(n,null),Bf(),er());return Sn(t,n,u,a),n.child}function $o(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function pg(t,n,a,o,u){var f=Uf();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&cu(n,null),Bf(),v0(n),t!==null&&Br(t,n,o,!0),n.childLanes=u,null}function Cu(t,n){return n=Ru({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function mg(t,n,a){return kr(n,t.child,null,a),t=Cu(n,n.pendingProps),t.flags|=2,hi(n),n.memoizedState=null,t}function Ay(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ge){if(o.mode==="hidden")return t=Cu(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},$o(null,t);if(Ff(n),(t=Qe)?(t=Gv(t,Ri),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:qa!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,Cn=n,Qe=null)):t=null,t===null)throw Wa(n);return n.lanes=536870912,null}return Cu(n,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Ff(n),u)if(n.flags&256)n.flags&=-257,n=mg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Br(t,n,a,!1),u=(a&t.childLanes)!==0,gn||u){if($a.current===null){if(o=Ze,o!==null&&(x=j(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Lr(t,x),li(o,t,x),sh;Wu()}n=mg(t,n,a)}else t=f.treeContext,Qe=Di(x.nextSibling),Cn=n,ge=!0,Ya=null,Ri=!1,t!==null&&e0(n,t),n=Cu(n,o),n.flags|=134221824;return n}return t=va(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ns(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function oh(t,n,a,o,u){return Ir(n),a=Vf(t,n,a,o,void 0,u),o=kf(),t!==null&&!gn?(Xf(t,n,u),Ea(t,n,u)):(ge&&o&&ru(n),n.flags|=1,Sn(t,n,a,u),n.child)}function gg(t,n,a,o,u,f){return Ir(n),n.updateQueue=null,a=x0(n,o,a,u),_0(t),o=kf(),t!==null&&!gn?(Xf(t,n,f),Ea(t,n,f)):(ge&&o&&ru(n),n.flags|=1,Sn(t,n,a,f),n.child)}function vg(t,n,a,o,u){if(Ir(n),n.stateNode===null){var f=Ms,x=a.contextType;typeof x=="object"&&x!==null&&(f=zn(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ah,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Lf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?zn(x):Ms,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(ih(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&ah.enqueueReplaceState(f,f.state,null),Zo(n,o,f,u),Wo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,I=qr(a,b);f.props=I;var W=f.context,et=a.contextType;x=Ms,typeof et=="object"&&et!==null&&(x=zn(et));var ft=a.getDerivedStateFromProps;et=typeof ft=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,et||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||W!==x)&&ig(n,f,o,x),Ka=!1;var X=n.memoizedState;f.state=X,Zo(n,o,f,u),Wo(),W=n.memoizedState,b||X!==W||Ka?(typeof ft=="function"&&(ih(n,a,ft,o),W=n.memoizedState),(I=Ka||ng(n,a,I,o,X,W,x))?(et||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=W),f.props=o,f.state=W,f.context=x,o=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Of(t,n),x=n.memoizedProps,et=qr(a,x),f.props=et,ft=n.pendingProps,X=f.context,W=a.contextType,I=Ms,typeof W=="object"&&W!==null&&(I=zn(W)),b=a.getDerivedStateFromProps,(W=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ft||X!==I)&&ig(n,f,o,I),Ka=!1,X=n.memoizedState,f.state=X,Zo(n,o,f,u),Wo();var $=n.memoizedState;x!==ft||X!==$||Ka||t!==null&&t.dependencies!==null&&lu(t.dependencies)?(typeof b=="function"&&(ih(n,a,b,o),$=n.memoizedState),(et=Ka||ng(n,a,et,o,X,$,I)||t!==null&&t.dependencies!==null&&lu(t.dependencies))?(W||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,$,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,$,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=$),f.props=o,f.state=$,f.context=I,o=et):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Ns(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=kr(n,t.child,null,u),n.child=kr(n,null,a,u)):Sn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Ea(t,n,u),t}function _g(t,n,a,o){return zr(),n.flags|=256,Sn(t,n,a,o),n.child}var lh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function uh(t){return{baseLanes:t,cachePool:o0()}}function ch(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function xg(t,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Bn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ge){if(u?tr(n):er(),(t=Qe)?(t=Gv(t,Ri),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:qa!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,Cn=n,Qe=null)):t=null,t===null)throw Wa(n);return ud(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(er(),u=n.mode,f=Ru({mode:"hidden",children:f},u),o=Or(o,u,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=uh(a),o.childLanes=ch(t,x,a),n.memoizedState=lh,$o(null,o)):(tr(n),fh(n,f))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return Cy(t,n,f,x,o,I,b,a)}return u?(er(),u=o.fallback,f=n.mode,b=t.child,I=b.sibling,o=va(b,{mode:"hidden",children:o.children}),o.subtreeFlags=b.subtreeFlags&1206910976,I!==null?u=va(I,u):(u=Or(u,f,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,$o(null,o),o=n.child,u=t.child.memoizedState,u===null?u=uh(a):(f=u.cachePool,f!==null?(b=pn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=o0(),u={baseLanes:u.baseLanes|a,cachePool:f}),o.memoizedState=u,o.childLanes=ch(t,x,a),n.memoizedState=lh,$o(t.child,o)):(tr(n),a=t.child,t=a.sibling,a=va(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function fh(t,n){return n=Ru({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ru(t,n){return t=ai(22,t,null,n),t.lanes=0,t}function wu(t,n,a){return kr(n,t.child,null,a),t=fh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Cy(t,n,a,o,u,f,x,b){if(a)return n.flags&256?(tr(n),n.flags&=-257,wu(t,n,b)):n.memoizedState!==null?(er(),n.child=t.child,n.flags|=128,null):(er(),f=u.fallback,x=n.mode,u=Ru({mode:"visible",children:u.children},x),f=Or(f,x,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,kr(n,t.child,null,b),u=n.child,u.memoizedState=uh(b),u.childLanes=ch(t,o,b),n.memoizedState=lh,$o(null,u));if(tr(n),ud(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var I=o.dgst;return o=I,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,Go({value:u,source:null,stack:null})),wu(t,n,b)}if(gn||Br(t,n,b,!1),o=(b&t.childLanes)!==0,gn||o){if($a.current!==null)return wu(t,n,b);if(o=Ze,o!==null&&(u=j(o,b),u!==0&&u!==x.retryLane))throw x.retryLane=u,Lr(t,u),li(o,t,u),sh;return ld(f)||Wu(),wu(t,n,b)}return ld(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Qe=Di(f.nextSibling),Cn=n,ge=!0,Ya=null,Ri=!1,t!==null&&e0(n,t),n=fh(n,u.children),n.flags|=134221824,n)}function yg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),ou(t.return,n,a)}function Sg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&gu(a)===null&&(n=t),t=t.sibling}return n}function Du(t,n,a,o,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function hh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function dh(t,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=Bn.current;if(n.flags&128)return jo(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,jo(n,x),u==="backwards"&&t!==null?(hh(t),Sn(t,n,o,a),hh(t)):Sn(t,n,o,a),o=ge?Ho:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&yg(t,a,n);else if(t.tag===19)yg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Sg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,hh(n)),Du(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&gu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Du(n,!0,a,null,f,o);break;case"together":Du(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Sg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Du(n,!1,u,a,f,o)}return n.child}function Mg(t,n,a){var o=n.pendingProps;return Za(n,n.type,o.value),Sn(t,n,o.children,a),n.child}function Ea(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),rr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Br(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=va(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=va(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ph(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&lu(t)))}function Ry(t,n,a){switch(n.tag){case 3:tt(n,n.stateNode.containerInfo),Za(n,pn,t.memoizedState.cache),zr();break;case 27:case 5:_t(n);break;case 4:tt(n,n.stateNode.containerInfo);break;case 10:Za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ff(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return tr(n),n.flags|=128,null;o=Br(t,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?xg(t,n,a):(tr(n),t=Ea(t,n,a),t!==null?t.sibling:null)}tr(n);break;case 19:if(n.flags&128)return dh(t,n,a);if(u=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Br(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return dh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),jo(n,Bn.current),o)break;return null;case 22:return n.lanes=0,dg(t,n,a,n.pendingProps);case 24:Za(n,pn,t.memoizedState.cache)}return Ea(t,n,a)}function Eg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!ph(t,a)&&(n.flags&128)===0)return gn=!1,Ry(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,ge&&(n.flags&1048576)!==0&&t0(n,Ho,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=Gr(n.elementType),n.type=t,typeof t=="function")Sf(t)?(o=qr(t,o),n.tag=1,n=vg(null,n,t,o,a)):(n.tag=0,n=oh(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=cg(null,n,t,o,a);break t}else if(u===xt){n.tag=14,n=fg(null,n,t,o,a);break t}else if(u===ht){n.tag=10,n.type=t,n=Mg(null,n,a);break t}}throw n=qt(t)||t,Error(s(306,n,""))}}return n;case 0:return oh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=qr(o,n.pendingProps),vg(t,n,o,u,a);case 3:t:{if(tt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Of(t,n),Zo(n,o,null,a);var x=n.memoizedState;if(o=x.cache,Za(n,pn,o),o!==f.cache&&Rf(n,[pn],a,!0),Wo(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=_g(t,n,o,a);break t}else if(o!==u){u=bi(Error(s(424)),n),Go(u),n=_g(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Di(t.firstChild),Cn=n,ge=!0,Ya=null,Ri=!0,a=d0(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(zr(),o===u){n=Ea(t,n,a);break t}Sn(t,n,o,a)}n=n.child}return n;case 26:return Ns(t,n),t===null?(a=Zv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ge||(n.stateNode=Cv(n.type,n.pendingProps,z.current,n)):n.memoizedState=Zv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _t(n),t===null&&ge&&(o=n.stateNode=Xv(n.type,n.pendingProps,z.current),Cn=n,Ri=!0,u=Qe,ur(n.type)?(cd=u,Qe=Di(o.firstChild)):Qe=u),Sn(t,n,n.pendingProps.children,a),Ns(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ge&&((u=o=Qe)&&(o=MS(o,n.type,n.pendingProps,Ri),o!==null?(n.stateNode=o,Cn=n,Qe=Di(o.firstChild),Ri=!1,u=!0):u=!1),u||Wa(n)),_t(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,ed(u,f)?o=null:x!==null&&ed(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Vf(t,n,vy,null,null,a),Ks._currentValue=u),Ns(t,n),Sn(t,n,o,a),n.child;case 6:return t===null&&ge&&((t=a=Qe)&&(a=ES(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,Cn=n,Qe=null,t=!0):t=!1),t||Wa(n)),null;case 13:return xg(t,n,a);case 4:return tt(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=kr(n,null,o,a):Sn(t,n,o,a),n.child;case 11:return cg(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Ns(t,n),Sn(t,n,o,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return Mg(t,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Ir(n),u=zn(u),o=o(u),n.flags|=1,Sn(t,n,o,a),n.child;case 14:return fg(t,n,n.type,n.pendingProps,a);case 15:return hg(t,n,n.type,n.pendingProps,a);case 19:return dh(t,n,a);case 31:return Ay(t,n,a);case 22:return dg(t,n,a,n.pendingProps);case 24:return Ir(n),o=zn(pn),t===null?(u=Uf(),u===null&&(u=Ze,f=wf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Lf(n),Za(n,pn,u)):((t.lanes&a)!==0&&(Of(t,n),Zo(n,null,null,a),Wo()),u=t.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Za(n,pn,o)):(o=f.cache,Za(n,pn,o),o!==u.cache&&Rf(n,[pn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:ge&&ru(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Ns(t,n),Sn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(t){t.flags|=4}function mh(t,n,a,o,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Jv(n,o):Jv(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(av())t.flags|=8192;else throw Vr=hu,Nf}else t.flags&=-16777217}function Tg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$v(n))if(av())t.flags|=8192;else throw Vr=hu,Nf}function Uu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Vl():536870912,t.lanes|=n,Bs|=n)}function tl(t,n){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function wy(t,n,a){var o=n.pendingProps;switch(Tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ya(pn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(bs(n)?Ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Af())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ta(n),f!==null?(Je(n),Tg(n,f)):(Je(n),mh(n,u,null,o,a))):f?f!==t.memoizedState?(Ta(n),Je(n),Tg(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Ta(n),Je(n),mh(n,u,t,o,a)),null;case 27:if(dt(n),a=z.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ee.current,bs(n)?n0(n):(t=Xv(u,o,a),n.stateNode=t,Ta(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(dt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Ee.current,bs(n))n0(n);else{var x=fl(z.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[Tt]=n,f[Nt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Fn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ta(n)}}return Je(n),n.subtreeFlags&=-33554433,mh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=z.current,bs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=Cn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Ev(t.nodeValue,a)),t||Wa(n,!0)}else t=fl(t).createTextNode(o),t[Tt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=bs(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=n}else zr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(hi(n),n):(hi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=bs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Tt]=n}else zr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(hi(n),n):(hi(n),null)}return hi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Uu(n,n.updateQueue),Je(n),null);case 4:return gt(),t===null&&Kh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ya(n.type),Je(n),null;case 19:if(Hf(n),o=n.memoizedState,o===null)return Je(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)tl(o,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=gu(t),f!==null){for(n.flags|=128,tl(o,!1),t=f.updateQueue,n.updateQueue=t,Uu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Qm(a,t),a=a.sibling;return jo(n,Bn.current&1|2),ge&&_a(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&k()>ku&&(n.flags|=128,u=!0,tl(o,!1),n.lanes=4194304)}else{if(!u)if(t=gu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Uu(n,t),tl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!ge)return Je(n),null}else 2*k()-o.renderingStartTime>ku&&a!==536870912&&(n.flags|=128,u=!0,tl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=k(),t.sibling=null,f=Bn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||ge?jo(n,f):(a=f,wt(Pn,n),wt(Bn,a),Yn===null&&(Yn=n)),ge&&_a(n,o.treeForkCount),t}return Je(n),null;case 22:case 23:return hi(n),If(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Uu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&te(Hr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(pn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function Dy(t,n){switch(Tf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ya(pn),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return dt(n),null;case 31:if(n.memoizedState!==null){if(hi(n),n.alternate===null)throw Error(s(340));zr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(hi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));zr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Hf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ya(n.type),null;case 22:case 23:return hi(n),If(),t!==null&&te(Hr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ya(pn),null;case 25:return null;default:return null}}function bg(t,n){switch(Tf(n),n.tag){case 3:ya(pn),gt();break;case 26:case 27:case 5:dt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&hi(n);break;case 13:hi(n);break;case 19:Hf(n);break;case 10:ya(n.type);break;case 22:case 23:hi(n),If(),t!==null&&te(Hr);break;case 24:ya(pn)}}function el(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==u)}}catch(b){Fe(n,n.return,b)}}function nr(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var x=o.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var I=a,W=b;try{W()}catch(et){Fe(u,I,et)}}}o=o.next}while(o!==f)}}catch(et){Fe(n,n.return,et)}}function Ag(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{m0(n,a)}catch(o){Fe(t,t.return,o)}}}function Cg(t,n,a){a.props=qr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Fe(t,n,o)}}function Qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=ma(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Ov(f)),o=u.ref;break;case 7:if(t.stateNode===null){var x=new vi(t);p(t.child,!1,yS,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(b){Fe(t,n,b)}}function In(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Fe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Fe(t,n,u)}else a.current=null}function Nu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Hv(t.stateNode,n[a])}function Rg(t){for(var n=t.return;n!==null&&(vh(n)&&Hv(t.stateNode,n.stateNode),!gh(n));)n=n.return}function nl(t){for(var n=t.return;n!==null&&(vh(n)&&SS(t.stateNode,n.stateNode),!gh(n));)n=n.return}function gh(t){return t.tag===5||t.tag===3||t.tag===27}function vh(t){return t&&t.tag===7&&t.stateNode!==null}function _h(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Fe(t,t.return,u)}}function xh(t,n,a){try{var o=t.stateNode;nS(o,t.type,a,n),o[Nt]=n}catch(u){Fe(t,t.return,u)}}function wg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ur(t.type)||t.tag===4}function yh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||wg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ur(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Sh(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Nu(t,o),Oe=!0;else if(u!==4&&(u===27&&(Nu(t,o),o=null,ur(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Sh(t,n,a,o),t=t.sibling;t!==null;)Sh(t,n,a,o),t=t.sibling}function Lu(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Nu(t,o),Oe=!0;else if(u!==4&&(u===27&&(Nu(t,o),o=null,ur(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Lu(t,n,a,o),t=t.sibling;t!==null;)Lu(t,n,a,o),t=t.sibling}function Dg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,o,a),n[Tt]=t,n[Nt]=a}catch(f){Fe(t,t.return,f)}}var Ou=!1,di=null;function Ug(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ou=!0)}var Ji=null;function Ng(){var t=Ji;return Ji=null,t}var ri=0;function Ls(t,n,a,o,u){return ri=0,Lg(t.child,n,a,o,u)}function Lg(t,n,a,o,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var b=ad(x);o.push(b),b.view&&(f=!0)}else f||ad(x).view&&(f=!0);Ou=!0,Nv(x,ri===0?n:n+"_"+ri,a),ri++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Lg(t.child,n,a,o,u)&&(f=!0));t=t.sibling}return f}function $i(t,n){for(;t!==null;)t.tag===5?Lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||$i(t.child,n)),t=t.sibling}function zu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(zu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(Ls(t,a,n,null,!1)||$i(t.child,!1))}t=t.sibling}}function Mh(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,u=ma(o,a),f=ga(o.default,a.paired?o.share:o.enter);f!=="none"?Ls(t,u,f,null,!1)?(zu(t),a.paired||n||Gs(t,o.onEnter)):$i(t.child,!1):zu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mh(t,n),t=t.sibling;else zu(t)}function Eh(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=ga(a.default,a.share);if(f!=="none"&&(Ls(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Gs(t,a.onShare)):$i(t.child,!1)),n.delete(o),n.size===0)break}}}Eh(t)}t=t.sibling}}}function Th(t){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode),o=di!==null?di.get(a):void 0,u=ga(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(Ls(t,a,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,di.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):$i(t.child,!1)),di!==null&&Eh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Th(t),t=t.sibling;else di!==null&&Eh(t)}function Og(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ma(n,t.stateNode);n=ga(n.default,n.update),t.flags&=-5,n!=="none"&&Ls(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Og(t);t=t.sibling}}function bh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,$i(t.child,!1))}bh(t)}t=t.sibling}}function Pu(t){if(t.tag===30)t.stateNode.paired=null,$i(t.child,!1),bh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Pu(t),t=t.sibling;else bh(t)}function zg(t){for(t=t.child;t!==null;)t.tag===30?$i(t.child,!1):(t.subtreeFlags&33554432)!==0&&zg(t),t=t.sibling}function Ah(t,n,a,o,u,f,x){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&ri<f.length){var W=f[ri],et=ad(I);(W.view||et.view)&&(b=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=W.rect;var X=et.rect;ft=ft.y!==X.y||ft.x!==X.x||ft.height!==X.height||ft.width!==X.width}ft&&(t.flags|=4),et.abs?et=!W.abs:(W=W.rect,et=et.rect,et=W.height!==et.height||W.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Nv(I,ri===0?a:a+"_"+ri,u),b&&(t.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(I,ri===0?o:o+"_"+ri,n.memoizedProps)),ri++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Ah(t,n.child,a,o,u,f,x)&&(b=!0));n=n.sibling}return b}function Pg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,u=ma(a,o),f=ga(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var b=t.child;ri=0,u=Ah(o,b,u,u,f,x,!1),(t.flags&4)!==0&&u&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Pg(t);t=t.sibling}}var Rn=!1,Be=!1,ta=!1,Ch=!1,Bg=typeof WeakSet=="function"?WeakSet:Set,wn=null,ea=!1,il=!1,Bu=!1,Rh=!1;function Uy(t,n,a){if(t=t.containerInfo,$h=Qs,t=Gm(t),pf(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var b=0,I=-1,W=-1,et=0,ft=0,X=t,$=null;e:for(;;){for(var Dt;X!==o||f!==0&&X.nodeType!==3||(I=b+f),X!==x||u!==0&&X.nodeType!==3||(W=b+u),X.nodeType===3&&(b+=X.nodeValue.length),(Dt=X.firstChild)!==null;)$=X,X=Dt;for(;;){if(X===t)break e;if($===o&&++et===f&&(I=b),$===x&&++ft===u&&(W=b),(Dt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Dt}o=I===-1||W===-1?null:{start:I,end:W}}else o=null}o=o||{start:0,end:0}}else o=null;for(td={focusedElem:t,selectionRange:o},Qs=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(t=wn,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Th(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Ug(t),Iu(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Th(o),Iu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Ug(t),Iu(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,wn=o):(a&&Og(t),Iu(a))}}di=null}function Iu(t){for(;wn!==null;){var n=wn,a=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var x=qr(n.type,u);a=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Fe(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)od(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":od(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ma(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=ga(u.default,u.update),u!=="none"&&Ls(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,wn=o;break}wn=n.return}}function Ig(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:na(t,a),o&4&&el(5,a);break;case 1:if(na(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Fe(a,a.return,x)}else{var u=qr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Fe(a,a.return,x)}}o&64&&Ag(a),o&512&&Qi(a,a.return);break;case 3:if(na(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{m0(t,n)}catch(x){Fe(a,a.return,x)}}break;case 27:n===null&&o&4&&Dg(a);case 26:case 5:na(t,a),n===null&&o&4&&_h(a),o&512&&Qi(a,a.return);break;case 12:na(t,a);break;case 31:na(t,a),o&4&&Vg(t,a);break;case 13:na(t,a),o&4&&kg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=ky.bind(null,a),TS(t,a))));break;case 22:if(o=a.memoizedState!==null||Rn,!o){var f=n!==null&&n.memoizedState!==null||Be;n=Rn,u=Be,Rn=o,(Be=f)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Pi(t,a,o)):na(t,a),Rn=n,Be=u}break;case 30:na(t,a),o&512&&Qi(a,a.return);break;case 7:o&512&&Qi(a,a.return);default:na(t,a)}}function wh(t,n){for(t=t.child;t!==null;)Fg(t,n),t=t.sibling}function Fg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(I){Fe(t,t.return,I)}Dh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(I){Fe(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?Uv(b,!0):Uv(t.stateNode,!1)}catch(I){Fe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&wh(t,n);break;default:wh(t,n)}}function Dh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:Fg(a,o);break t;case 22:a.memoizedState===null&&Dh(a,o);break t;default:Dh(a,o)}}t=t.sibling}}function Hg(t){var n=t.alternate;n!==null&&(t.alternate=null,Hg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rn=null,si=!1;function Oi(t,n,a){for(a=a.child;a!==null;)Gg(t,n,a),a=a.sibling}function Gg(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(we,a)}catch{}switch(a.tag){case 26:Be||In(a,n),Oi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||In(a,n),nl(a);var o=rn,u=si;ur(a.type)&&(rn=a.stateNode,si=!1),Oi(t,n,a),qv(a.stateNode,a.type,a.memoizedProps),rn=o,si=u;break;case 5:Be||In(a,n),nl(a);case 6:if(a.tag===6&&nl(a),o=rn,u=si,rn=null,Oi(t,n,a),rn=o,si=u,rn!==null)if(si)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),Oe=!0}catch(f){Fe(a,n,f)}else try{rn.removeChild(a.stateNode),Oe=!0}catch(f){Fe(a,n,f)}break;case 18:rn!==null&&(si?(t=rn,Dv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Js(t)):Dv(rn,a.stateNode));break;case 4:o=rn,u=si,rn=a.stateNode.containerInfo,si=!0,Oi(t,n,a),rn=o,si=u;break;case 0:case 11:case 14:case 15:nr(2,a,n),Be||nr(4,a,n),Oi(t,n,a);break;case 1:Be||(In(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Cg(a,n,o)),Oi(t,n,a);break;case 21:Oi(t,n,a);break;case 22:Be=(o=Be)||a.memoizedState!==null,Oi(t,n,a),Be=o;break;case 30:In(a,n),Oi(t,n,a);break;case 7:Be||In(a,n),Oi(t,n,a);break;default:Oi(t,n,a)}}function Vg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Js(t)}catch(a){Fe(n,n.return,a)}}}function kg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Js(t)}catch(a){Fe(n,n.return,a)}}function Ny(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Bg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Bg),n;default:throw Error(s(435,t.tag))}}function Fu(t,n){var a=Ny(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Xy.bind(null,t,o);o.then(u,u)}})}function Jn(t,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],x=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(ur(I.type)){rn=I.stateNode,si=!1;break t}break;case 5:rn=I.stateNode,si=!1;break t;case 3:case 4:rn=I.stateNode.containerInfo,si=!0;break t}I=I.return}if(rn===null)throw Error(s(160));Gg(x,b,f),rn=null,si=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Xg(n,t,a),n=n.sibling}var zi=null;function Xg(t,n,a){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}Jn(n,t,a),$n(t),u&4&&(nr(3,t,t.return),el(3,t),nr(5,t,t.return));break;case 1:Jn(n,t,a),$n(t),u&512&&(Be||o===null||In(o,o.return)),u&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=zi,Jn(n,t,a),$n(t),u&512&&(Be||o===null||In(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=Cv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ke]||o[Tt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Fn(o,n,a),o[Tt]=t,en(o),n=o;break t;case"link":if(f=Qv("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}o=u.createElement(n),Fn(o,n,a),u.head.appendChild(o);break;case"meta":if(f=Qv("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}o=u.createElement(n),Fn(o,n,a),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[Tt]=t,en(o),n=o}t.stateNode=n}else Rn||pd(f,t.type,t.stateNode);else t.stateNode=Kv(f,a,t.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?Rn||pd(f,t.type,t.stateNode):Kv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&xh(t,t.memoizedProps,o.memoizedProps);break;case 27:Jn(n,t,a),$n(t),u&512&&(Be||o===null||In(o,o.return)),o!==null&&u&4&&xh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=ta,ta=!1,Jn(n,t,a),ta=f,$n(t),u&512&&(Be||o===null||In(o,o.return)),t.flags&32){n=t.stateNode;try{ms(n,""),Oe=!0}catch(et){Fe(t,t.return,et)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,xh(t,n,o!==null?o.memoizedProps:n)),u&1024&&(Ch=!0);break;case 6:if(Jn(n,t,a),$n(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(et){Fe(t,t.return,et)}}break;case 3:if(Oe=!1,tc=null,f=zi,zi=hl(n.containerInfo),Jn(n,t,a),zi=f,$n(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Js(n.containerInfo)}catch(et){Fe(t,t.return,et)}Ch&&(Ch=!1,qg(t)),Oe=!1;break;case 4:u=ta,ta=Rn,o=fm(),f=zi,zi=hl(t.stateNode.containerInfo),Jn(n,t,a),$n(t),zi=f,Oe&&il&&(Bu=!0),Oe=o,ta=u;break;case 12:Jn(n,t,a),$n(t);break;case 31:Jn(n,t,a),$n(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 13:Jn(n,t,a),$n(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Vu=k()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var b=Rn,I=Be,W=ta;Rn=b||f,ta=W||f,Be=I||x,Jn(n,t,a),Be=I,ta=W,Rn=b,$n(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||x||Rn||Be||(n=x||Be,a=Rn,o=Be,Rn=f||Rn,Be=n,ir(t,2),Rn=a,Be=o),!f&&ta||wh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Fu(t,a))));break;case 19:Jn(n,t,a),$n(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 30:u&512&&(Be||o===null||In(o,o.return)),u=fm(),f=il,x=(a&335544064)===a,b=t.memoizedProps,il=x&&ga(b.default,b.update)!=="none",Jn(n,t,a),$n(t),x&&o!==null&&Oe&&(t.flags|=4),il=f,Oe=u;break;case 21:break;case 7:u&512&&(Be||o===null||In(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Jn(n,t,a),$n(t)}}function $n(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(wg(o)){a=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(vh(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(gh(u))break;u=u.return}var x=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,I=yh(t);Lu(t,I,b,x);break;case 5:var W=a.stateNode;a.flags&32&&(ms(W,""),a.flags&=-33);var et=yh(t);Lu(t,et,W,x);break;case 3:case 4:var ft=a.stateNode.containerInfo,X=yh(t);Sh(t,X,ft,x);break;default:throw Error(s(161))}}catch($){Fe(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function qg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;qg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qs=!0,n.reset(),Qs=!1),t=t.sibling}}function Os(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Yg(n,t),n=n.sibling;else Pg(n)}function Yg(t,n){var a=t.alternate;if(a===null)Mh(t,!1);else switch(t.tag){case 3:if(Rh=ea=!1,Ng(),Os(n,t),!ea&&!Bu){if(t=Ji,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var u=t[o+1];Lv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rh=!0}Ji=null;break;case 5:Os(n,t);break;case 4:o=ea,ea=!1,Os(n,t),ea&&(Bu=!0),ea=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Mh(t,!1):Os(n,t));break;case 30:o=ea,u=Ng(),ea=!1,Os(n,t),ea&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=ma(f,x),x=ma(a.memoizedProps,x);var b=ga(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ri=0,n=Ah(t,a,n,x,b,f,!0),ri!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ea=(t.flags&32)!==0?!0:o;break;default:Os(n,t)}}function na(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ig(t,n.alternate,n),n=n.sibling}function ir(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:nr(4,a,a.return),ir(a,o);break;case 1:In(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Cg(a,a.return,u),ir(a,o);break;case 27:(o&2)!==0&&qv(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||nl(a),ir(a,o);break;case 6:nl(a);break;case 26:In(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),ir(a,o);break;case 22:a.memoizedState===null&&ir(a,o);break;case 30:In(a,a.return),ir(a,o);break;case 7:In(a,a.return);default:ir(a,o)}t=t.sibling}}function Pi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=t,f=n,x=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Pi(u,f,a),el(4,f);break;case 1:if(Pi(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(et){Fe(o,o.return,et)}if(o=f,u=o.updateQueue,u!==null){var I=o.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)p0(W[u],I)}catch(et){Fe(o,o.return,et)}}b&&x&64&&Ag(f),Qi(f,f.return);break;case 27:(a&2)!==0&&Dg(f);case 5:f.tag!==5&&f.tag!==27||Rg(f),Pi(u,f,a),b&&o===null&&x&4&&_h(f),Qi(f,f.return);break;case 6:Rg(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||Rn||pd(hl(I.ownerDocument),f.type,I),Pi(u,f,a),b&&o===null&&x&4&&_h(f),Qi(f,f.return);break;case 12:Pi(u,f,a);break;case 31:Pi(u,f,a),b&&x&4&&Vg(u,f);break;case 13:Pi(u,f,a),b&&x&4&&kg(u,f);break;case 22:f.memoizedState===null&&Pi(u,f,a),Qi(f,f.return);break;case 30:Pi(u,f,a),Qi(f,f.return);break;case 7:Qi(f,f.return);default:Pi(u,f,a)}n=n.sibling}}function Uh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Vo(a))}function Nh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Vo(t))}function wi(t,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Wg(t,n,a,o),n=n.sibling;else u&&zg(n)}function Wg(t,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Pu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,o),f&2048&&el(9,n);break;case 1:wi(t,n,a,o);break;case 3:wi(t,n,a,o),u&&Rh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Vo(f)));break;case 12:if(f&2048){wi(t,n,a,o),f=n.stateNode;try{var x=n.memoizedProps,b=x.id,I=x.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(W){Fe(n,n.return,W)}}else wi(t,n,a,o);break;case 31:wi(t,n,a,o);break;case 13:wi(t,n,a,o);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Pu(b),x._visibility&2?wi(t,n,a,o):al(t,n)):(u&&b!==null&&b.memoizedState!==null&&Pu(n),x._visibility&2?wi(t,n,a,o):(x._visibility|=2,zs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Uh(b,n);break;case 24:wi(t,n,a,o),f&2048&&Nh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),wi(t,n,a,o);break;default:wi(t,n,a,o)}}function zs(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,b=a,I=o,W=x.flags;switch(x.tag){case 0:case 11:case 15:zs(f,x,b,I,u),el(8,x);break;case 23:break;case 22:var et=x.stateNode;x.memoizedState!==null?et._visibility&2?zs(f,x,b,I,u):al(f,x):(et._visibility|=2,zs(f,x,b,I,u)),u&&W&2048&&Uh(x.alternate,x);break;case 24:zs(f,x,b,I,u),u&&W&2048&&Nh(x.alternate,x);break;default:zs(f,x,b,I,u)}n=n.sibling}}function al(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:al(a,o),u&2048&&Uh(o.alternate,o);break;case 24:al(a,o),u&2048&&Nh(o.alternate,o);break;default:al(a,o)}n=n.sibling}}var Yr=8192;function Wr(t,n,a){if(t.subtreeFlags&Yr)for(t=t.child;t!==null;)Zg(t,n,a),t=t.sibling}function Zg(t,n,a){switch(t.tag){case 26:Wr(t,n,a),t.flags&Yr&&(t.memoizedState!==null?IS(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&e_(a,t)));break;case 5:Wr(t,n,a),t.flags&Yr&&(t=t.stateNode,(n&335544128)===n&&e_(a,t));break;case 3:case 4:var o=zi;zi=hl(t.stateNode.containerInfo),Wr(t,n,a),zi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Yr,Yr=16777216,Wr(t,n,a),Yr=o):Wr(t,n,a));break;case 30:if((t.flags&Yr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,di===null&&(di=new Map),di.set(o,u)}Wr(t,n,a);break;default:Wr(t,n,a)}}function jg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function rl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];wn=o,Qg(o,t)}jg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Kg(t),t=t.sibling}function Kg(t){switch(t.tag){case 0:case 11:case 15:rl(t),t.flags&2048&&nr(9,t,t.return);break;case 3:rl(t);break;case 12:rl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Hu(t)):rl(t);break;default:rl(t)}}function Hu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];wn=o,Qg(o,t)}jg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:nr(8,n,n.return),Hu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Hu(n));break;default:Hu(n)}t=t.sibling}}function Qg(t,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:nr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Vo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,wn=o;else t:for(a=t;wn!==null;){o=wn;var u=o.sibling,f=o.return;if(Hg(o),o===a){wn=null;break t}if(u!==null){u.return=f,wn=u;break t}wn=f}}}var Ly={getCacheForType:function(t){var n=zn(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return zn(pn).controller.signal}},Oy=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ze=null,Se=null,be=0,Ie=0,pi=null,ar=!1,Ps=!1,Lh=!1,ba=0,un=0,rr=0,Zr=0,Gu=0,mi=0,Bs=0,sl=null,oi=null,Oh=!1,Vu=0,Jg=0,ku=1/0,Xu=null,sr=null,sn=0,Bi=null,jr=null,ia=0,zh=0,Ph=null,$g=null,Is=null,Fs=null,Hs=null,ol=0,qu=null;function gi(){return(Pe&2)!==0&&be!==0?be&-be:Ct.T!==null?Yh():Q()}function tv(){if(mi===0)if((be&536870912)===0||ge){var t=wr;wr<<=1,(wr&3932160)===0&&(wr=262144),mi=t}else mi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),mi}function Gs(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=Ov(ma(t.memoizedProps,a))),Fs===null&&(Fs=[]),Fs.push(n.bind(null,o))}}function li(t,n,a){(t===Ze&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Vs(t,0),or(t,be,mi,!1)),Dr(t,a),((Pe&2)===0||t!==Ze)&&(t===Ze&&((Pe&2)===0&&(Zr|=a),un===4&&or(t,be,mi,!1)),aa(t))}function ev(t,n,a){if((Pe&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ga(t,n),u=o?By(t,n):Ih(t,n,!0),f=o;do{if(u===0){Ps&&!o&&or(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!zy(a)){u=Ih(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;u=sl;var I=b.current.memoizedState.isDehydrated;if(I&&(Vs(b,x).flags|=256),x=Ih(b,x,!1),x!==2&&x!==6){if(Lh&&!I){b.errorRecoveryDisabledLanes|=f,Zr|=f,u=4;break t}f=oi,oi=u,f!==null&&(oi===null?oi=f:oi.push.apply(oi,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Vs(t,0),or(t,n,0,!0);break}t:{switch(o=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:or(o,n,mi,!ar);break t;case 2:oi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Vu+300-k(),10<u)){if(or(o,n,mi,!ar),fa(o,0,!0)!==0)break t;ia=n,o.timeoutHandle=id(nv.bind(null,o,a,oi,Xu,Oh,n,mi,Zr,Bs,ar,f,"Throttled",-0,0),u);break t}nv(o,a,oi,Xu,Oh,n,mi,Zr,Bs,ar,f,null,-0,0)}}break}while(!0);aa(t)}function nv(t,n,a,o,u,f,x,b,I,W,et,ft,X,$){t.timeoutHandle=-1;var Dt=n.subtreeFlags,Yt=(f&335544064)===f;if(ft=null,(Yt||Dt&8192||(Dt&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},di=null,Zg(n,f,ft),Yt&&(Dt=ft,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=ml.bind(Dt),Yt.finished.then(Dt,Dt))),Dt=(f&62914560)===f?Vu-k():(f&4194048)===f?Jg-k():0,Dt=FS(ft,Dt),Dt!==null)){ia=f,t.cancelPendingCommit=Dt(cv.bind(null,t,n,f,a,o,u,x,b,I,W,et,ft,null,X,$)),or(t,f,x,!W);return}cv(t,n,f,a,o,u,x,b,I,W,et,ft)}function zy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!fi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function or(t,n,a,o){n=wo(t,n),n&=~Gu,n&=~Zr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var f=31-Xn(u),x=1<<f;o[f]=-1,u&=~x}a!==0&&kl(t,a,n)}function Yu(){return(Pe&6)===0?(ll(0),!1):!0}function Bh(){if(Se!==null){if(Ie===0)var t=Se.return;else t=Se,xa=Pr=null,qf(t),Rs=null,qo=0,t=Se;for(;t!==null;)bg(t.alternate,t),t=t.return;Se=null}}function Vs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,rS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Bh(),Ze=t,Se=a=va(t.current,null),be=n,Ie=0,pi=null,ar=!1,Ps=Ga(t,n),Lh=!1,Bs=mi=Gu=Zr=rr=un=0,oi=sl=null,Oh=!1,ba=wo(t,n),tu(),a}function iv(t,n){he=null,Ct.H=bu,n===Cs||n===fu?(n=c0(),Ie=3):n===Nf?(n=c0(),Ie=4):Ie=n===sh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,Se===null&&(un=1,Au(t,bi(n,t.current)))}function av(){var t=Pn.current;return t===null?!0:(be&4194048)===be?Yn===null:(be&62914560)===be||(be&536870912)!==0?t===Yn:!1}function rv(){var t=Ct.H;return Ct.H=bu,t===null?bu:t}function sv(){var t=Ct.A;return Ct.A=Ly,t}function Wu(){un=4,ar||(be&4194048)!==be&&Pn.current!==null||(Ps=!0),(rr&134217727)===0&&(Zr&134217727)===0||Ze===null||or(Ze,be,mi,!1)}function Ih(t,n,a){var o=Pe;Pe|=2;var u=rv(),f=sv();(Ze!==t||be!==n)&&(Xu=null,Vs(t,n)),n=!1;var x=un;t:do try{if(Ie!==0&&Se!==null){var b=Se,I=pi;switch(Ie){case 8:Bh(),x=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var W=Ie;if(Ie=0,pi=null,ks(t,b,I,W),a&&Ps){x=0;break t}break;default:W=Ie,Ie=0,pi=null,ks(t,b,I,W)}}Py(),x=un;break}catch(et){iv(t,et)}while(!0);return n&&t.shellSuspendCounter++,xa=Pr=null,Pe=o,Ct.H=u,Ct.A=f,Se===null&&(Ze=null,be=0,tu()),x}function Py(){for(;Se!==null;)ov(Se)}function By(t,n){var a=Pe;Pe|=2;var o=rv(),u=sv();Ze!==t||be!==n?(Xu=null,ku=k()+500,Vs(t,n)):Ps=Ga(t,n);t:do try{if(Ie!==0&&Se!==null){n=Se;var f=pi;e:switch(Ie){case 1:Ie=0,pi=null,ks(t,n,f,1);break;case 2:case 9:if(l0(f)){Ie=0,pi=null,lv(n);break}n=function(){Ie!==2&&Ie!==9||Ze!==t||(Ie=7),aa(t)},f.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:l0(f)?(Ie=0,pi=null,lv(n)):(Ie=0,pi=null,ks(t,n,f,7));break;case 5:var x=null;switch(Se.tag){case 26:x=Se.memoizedState;case 5:case 27:var b=Se;if(x?$v(x):b.stateNode.complete){Ie=0,pi=null;var I=b.sibling;if(I!==null)Se=I;else{var W=b.return;W!==null?(Se=W,Zu(W)):Se=null}break e}}Ie=0,pi=null,ks(t,n,f,5);break;case 6:Ie=0,pi=null,ks(t,n,f,6);break;case 8:Bh(),un=6;break t;default:throw Error(s(462))}}Iy();break}catch(et){iv(t,et)}while(!0);return xa=Pr=null,Ct.H=o,Ct.A=u,Pe=a,Se!==null?0:(Ze=null,be=0,tu(),un)}function Iy(){for(;Se!==null&&!fe();)ov(Se)}function ov(t){var n=Eg(t.alternate,t,ba);t.memoizedProps=t.pendingProps,n===null?Zu(t):Se=n}function lv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=gg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=gg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:qf(n);var o=n;o===Cn&&(ge?(su(o),o.tag===5&&o.stateNode!=null&&(Qe=o.stateNode)):(su(o),ge=!0));default:bg(a,n),n=Se=Qm(n,ba),n=Eg(a,n,ba)}t.memoizedProps=t.pendingProps,n===null?Zu(t):Se=n}function ks(t,n,a,o){xa=Pr=null,qf(n),Rs=null,qo=0;var u=n.return;try{if(by(t,u,n,a,be)){un=1,Au(t,bi(a,t.current)),Se=null;return}}catch(f){if(u!==null)throw Se=u,f;un=1,Au(t,bi(a,t.current)),Se=null;return}n.flags&32768?(ge||o===1?t=!0:Ps||(be&536870912)!==0?t=!1:(ar=t=!0,(o===2||o===9||o===3||o===6)&&(o=Pn.current,o!==null&&o.tag===13&&(o.flags|=16384))),uv(n,t)):Zu(n)}function Zu(t){var n=t;do{if((n.flags&32768)!==0){uv(n,ar);return}t=n.return;var a=wy(n.alternate,n,ba);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);un===0&&(un=5)}function uv(t,n){do{var a=Dy(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);un=6,Se=null}function cv(t,n,a,o,u,f,x,b,I,W,et,ft){t.cancelPendingCommit=null;do ju();while(sn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(Se=Ze=null,be=0),jr=n,Bi=t,ia=a,Ph=u,$g=o,Fy(t,n,a,x,b,I,ft)}}function Fy(t,n,a,o,u,f,x){var b=n.lanes|n.childLanes;if(zh=b,b|=xf,jc(t,a,b,o,u,f),Fs=null,(a&335544064)===a?(Hs=dy(t),o=10262):(Hs=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(Pt,function(){return Vh(),null})):(t.callbackNode=null,t.callbackPriority=0),Ou=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Ct.T,Ct.T=null,u=Ht.p,Ht.p=2,f=Pe,Pe|=4;try{Uy(t,n,a)}finally{Pe=f,Ht.p=u,Ct.T=o}}sn=1,Ou?Is=fS(x,t.containerInfo,Hs,Fh,Hh,Gy,Gh,Vh,Hy):(Fh(),Hh(),Gh())}function Hy(t){if(sn!==0){var n=Bi.onRecoverableError;n(t,{componentStack:null})}}function Gy(){sn===3&&(sn=0,Yg(jr,Bi),sn=4)}function Fh(){if(sn===1){sn=0;var t=Bi,n=jr,a=ia,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Ct.T,Ct.T=null;var u=Ht.p;Ht.p=2;var f=Pe;Pe|=4;try{il=Bu=!1,Xg(n,t,a),a=td;var x=Gm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&Hm(b.ownerDocument.documentElement,b)){if(I!==null&&pf(b)){var W=I.start,et=I.end;if(et===void 0&&(et=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(et,b.value.length);else{var ft=b.ownerDocument||document,X=ft&&ft.defaultView||window;if(X.getSelection){var $=X.getSelection(),Dt=b.textContent.length,Yt=Math.min(I.start,Dt),de=I.end===void 0?Yt:Math.min(I.end,Dt);!$.extend&&Yt>de&&(x=de,de=Yt,Yt=x);var Y=Fm(b,Yt),G=Fm(b,de);if(Y&&G&&($.rangeCount!==1||$.anchorNode!==Y.node||$.anchorOffset!==Y.offset||$.focusNode!==G.node||$.focusOffset!==G.offset)){var J=ft.createRange();J.setStart(Y.node,Y.offset),$.removeAllRanges(),Yt>de?($.addRange(J),$.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),$.addRange(J))}}}}for(ft=[],$=b;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<ft.length;b++){var ct=ft[b];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}Qs=!!$h,td=$h=null}finally{Pe=f,Ht.p=u,Ct.T=o}}t.current=n,sn=2}}function Hh(){if(sn===2){sn=0;var t=Bi,n=jr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var o=Ht.p;Ht.p=2;var u=Pe;Pe|=4;try{Ig(t,n.alternate,n)}finally{Pe=u,Ht.p=o,Ct.T=a}}sn=3}}function Gh(){if(sn===4||sn===3){sn=0;var t=Is;Is=null,Ve();var n=Bi,a=jr,o=ia,u=$g,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,jr=Bi=null,fv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(sr=null),st(o),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(we,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,f=Ht.p,Ht.p=2,Ct.T=null;try{for(var x=n.onRecoverableError,b=0;b<u.length;b++){var I=u[b];x(I.value,{componentStack:I.stack})}}finally{Ct.T=a,Ht.p=f}}if(u=Fs,x=Hs,Hs=null,u!==null&&(Fs=null,x===null&&(x=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(x),a!==void 0&&t.finished.finally(a);(ia&3)!==0&&ju(),aa(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===qu?ol++:(ol=0,qu=n):(ol=0,qu=null),ll(0)}}function fv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Vo(n)))}function ju(){return Is!==null&&(Is.skipTransition(),Is=null),Fh(),Hh(),Gh(),Vh()}function Vh(){if(sn!==5)return!1;var t=Bi,n=zh;zh=0;var a=st(ia),o=Ct.T,u=Ht.p;try{Ht.p=32>a?32:a,Ct.T=null,a=Ph,Ph=null;var f=Bi,x=ia;if(sn=0,jr=Bi=null,ia=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,Kg(f.current),Wg(f,f.current,x,a),Pe=b,ll(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(we,f)}catch{}return!0}finally{Ht.p=u,Ct.T=o,fv(t,n)}}function hv(t,n,a){n=bi(a,n),n=rh(t.stateNode,n,2),t=Ja(t,n,2),t!==null&&(Dr(t,2),aa(t))}function Fe(t,n,a){if(t.tag===3)hv(t,t,a);else for(;n!==null;){if(n.tag===3){hv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(sr===null||!sr.has(o))){t=bi(a,t),a=lg(2),o=Ja(n,a,2),o!==null&&(ug(a,o,n,t),Dr(o,2),aa(o));break}}n=n.return}}function kh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Oy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Lh=!0,u.add(a),t=Vy.bind(null,t,n,a),n.then(t,t))}function Vy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(be&a)===a&&((un===4||un===3&&(be&62914560)===be&&300>k()-Vu)&&(Pe&2)===0?Vs(t,0):Gu|=a,Bs===be&&(Bs=0)),aa(t)}function dv(t,n){n===0&&(n=Vl()),t=Lr(t,n),t!==null&&(Dr(t,n),aa(t))}function ky(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),dv(t,a)}function Xy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),dv(t,a)}function qy(t,n){return Vt(t,n)}var Xs=null,qs=null,Xh=!1,Ku=!1,qh=!1,lr=0;function aa(t){t!==qs&&t.next===null&&(qs===null?Xs=qs=t:qs=qs.next=t),Ku=!0,Xh||(Xh=!0,Wy())}function ll(t,n){if(!qh&&Ku){qh=!0;do for(var a=!1,o=Xs;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-Xn(42|t)+1)-1,f&=u&~(x&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,vv(o,f))}else f=be,f=fa(o,o===Ze?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Ga(o,f)||(a=!0,vv(o,f));o=o.next}while(a);qh=!1}}function Yy(){pv()}function pv(){Ku=Xh=!1;var t=0;lr!==0&&aS()&&(t=lr);for(var n=k(),a=null,o=Xs;o!==null;){var u=o.next,f=mv(o,n);f===0?(o.next=null,a===null?Xs=u:a.next=u,u===null&&(qs=a)):(a=o,(t!==0||(f&3)!==0)&&(Ku=!0)),o=u}sn!==0&&sn!==5||ll(t),lr!==0&&(lr=0)}function mv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Xn(f),b=1<<x,I=u[x];I===-1?((b&a)===0||(b&o)!==0)&&(u[x]=Zc(b,n)):I<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ze,a=be,a=fa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&ve(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ga(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&ve(o),st(a)){case 2:case 8:a=vt;break;case 32:a=Pt;break;case 268435456:a=ce;break;default:a=Pt}return o=gv.bind(null,t),a=Vt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&ve(o),t.callbackPriority=2,t.callbackNode=null,2}function gv(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ju()&&t.callbackNode!==a)return null;var o=be;return o=fa(t,t===Ze?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(ev(t,o,n),mv(t,k()),t.callbackNode!=null&&t.callbackNode===a?gv.bind(null,t):null)}function vv(t,n){if(ju())return null;ev(t,n,!0)}function Wy(){sS(function(){(Pe&6)!==0?Vt(lt,Yy):pv()})}function Yh(){if(lr===0){var t=Fr;t===0&&(t=Rr,Rr<<=1,(Rr&261888)===0&&(Rr=256)),lr=t}return lr}function _v(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Yl(t)}function Zy(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=_v((u[Nt]||null).action),x=o.submitter;x&&(n=(n=x[Nt]||null)?_v(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var b=new Kl("action","action",null,o,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(lr!==0){var I=new FormData(u,x);th(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(b.preventDefault(),I=new FormData(u,x),th(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var Wh=0;Wh<_f.length;Wh++){var Zh=_f[Wh],jy=Zh.toLowerCase(),Ky=Zh[0].toUpperCase()+Zh.slice(1);Li(jy,"on"+Ky)}Li(Xm,"onAnimationEnd"),Li(qm,"onAnimationIteration"),Li(Ym,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(ry,"onTransitionRun"),Li(sy,"onTransitionStart"),Li(oy,"onTransitionCancel"),Li(Wm,"onTransitionEnd"),yn("onMouseEnter",["mouseout","mouseover"]),yn("onMouseLeave",["mouseout","mouseover"]),yn("onPointerEnter",["pointerout","pointerover"]),yn("onPointerLeave",["pointerout","pointerover"]),dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ul="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ul));function xv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var b=o[x],I=b.instance,W=b.currentTarget;if(b=b.listener,I!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=W;try{f(u)}catch(et){$l(et)}u.currentTarget=null,f=I}else for(x=0;x<o.length;x++){if(b=o[x],I=b.instance,W=b.currentTarget,b=b.listener,I!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=W;try{f(u)}catch(et){$l(et)}u.currentTarget=null,f=I}}}}function Me(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var o=t+"__bubble";a.has(o)||(yv(n,t,2,!1),a.add(o))}function jh(t,n,a){var o=0;n&&(o|=4),yv(a,t,o,n)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function Kh(t){if(!t[Qu]){t[Qu]=!0,Va.forEach(function(a){a!=="selectionchange"&&(Qy.has(a)||jh(a,!1,t),jh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Qu]||(n[Qu]=!0,jh("selectionchange",!1,n))}}function yv(t,n,a,o){switch(u_(n)){case 2:var u=kS;break;case 8:u=XS;break;default:u=gd}a=u.bind(null,n,a,t),u=void 0,!af||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Qh(t,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var b=o.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=o.return;x!==null;){var I=x.tag;if((I===3||I===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=Kt(b),x===null)return;if(I=x.tag,I===5||I===6||I===26||I===27){o=f=x;continue t}b=b.parentNode}}o=o.return}ym(function(){var W=f,et=ef(a),ft=[];t:{var X=Zm.get(t);if(X!==void 0){var $=Kl,Dt=t;switch(t){case"keypress":if(Zl(a)===0)break t;case"keydown":case"keyup":$=zx;break;case"focusin":Dt="focus",$=lf;break;case"focusout":Dt="blur",$=lf;break;case"beforeblur":case"afterblur":$=lf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Ex;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=Hx;break;case Xm:case qm:case Ym:$=Ax;break;case Wm:$=Vx;break;case"scroll":case"scrollend":$=Sx;break;case"wheel":$=Xx;break;case"copy":case"cut":case"paste":$=Rx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=bm;break;case"submit":$=Ix;break;case"toggle":case"beforetoggle":$=Yx}var Yt=(n&4)!==0,de=!Yt&&(t==="scroll"||t==="scrollend"),Y=Yt?X!==null?X+"Capture":null:X;Yt=[];for(var G=W,J;G!==null;){var ct=G;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||Y===null||(ct=Uo(G,Y),ct!=null&&Yt.push(cl(G,ct,J))),de)break;G=G.return}0<Yt.length&&(X=new $(X,Dt,null,a,et),ft.push({event:X,listeners:Yt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&a!==tf&&(Dt=a.relatedTarget||a.fromElement)&&(Kt(Dt)||Dt[ee]))break t;(X||$)&&(Dt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=a.relatedTarget||a.toElement,X=W,$=$?Kt($):null,$!==null&&(de=c($),Yt=$.tag,$!==de||Yt!==5&&Yt!==27&&Yt!==6)&&($=null)):(X=null,$=W),X!==$&&(Yt=Em,ct="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=bm,ct="onPointerLeave",Y="onPointerEnter",G="pointer"),de=X==null?Dt:Te(X),J=$==null?Dt:Te($),Dt=new Yt(ct,G+"leave",X,a,et),Dt.target=de,Dt.relatedTarget=J,ct=null,Kt(et)===W&&(Yt=new Yt(Y,G+"enter",$,a,et),Yt.target=J,Yt.relatedTarget=de,ct=Yt),de=ct,Yt=X&&$?F(X,$,Jy):null,X!==null&&Sv(ft,Dt,X,Yt,!1),$!==null&&de!==null&&Sv(ft,de,$,Yt,!0)))}t:{if(X=W?Te(W):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Gt=Lm;else if(Um(X))if(Om)Gt=ny;else{Gt=ty;var Ae=$x}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?W&&$c(W.elementType)&&(Gt=Lm):Gt=ey;if(Gt&&(Gt=Gt(t,W))){Nm(ft,Gt,a,et);break t}Ae&&Ae(t,X,W)}switch(Ae=W?Te(W):window,t){case"focusin":(Um(Ae)||Ae.contentEditable==="true")&&(xs=Ae,mf=W,Fo=null);break;case"focusout":Fo=mf=xs=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,Vm(ft,a,et);break;case"selectionchange":if(ay)break;case"keydown":case"keyup":Vm(ft,a,et)}var Jt;if(cf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else _s?wm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Am&&a.locale!=="ko"&&(_s||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&_s&&(Jt=Sm()):(ka=et,rf="value"in ka?ka.value:ka.textContent,_s=!0)),Ae=Ju(W,ie),0<Ae.length&&(ie=new Tm(ie,t,null,a,et),ft.push({event:ie,listeners:Ae}),Jt?ie.data=Jt:(Jt=Dm(a),Jt!==null&&(ie.data=Jt)))),(Jt=Zx?jx(t,a):Kx(t,a))&&(ie=Ju(W,"onBeforeInput"),0<ie.length&&(Ae=new Tm("onBeforeInput","beforeinput",null,a,et),ft.push({event:Ae,listeners:ie}),Ae.data=Jt)),Zy(ft,t,W,a,et)}xv(ft,n)})}function cl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ju(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Uo(t,a),u!=null&&o.unshift(cl(t,u,f)),u=Uo(t,n),u!=null&&o.push(cl(t,u,f))),t.tag===3)return o;t=t.return}return[]}function Jy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Sv(t,n,a,o,u){for(var f=n._reactName,x=[];a!==null&&a!==o;){var b=a,I=b.alternate,W=b.stateNode;if(b=b.tag,I!==null&&I===o)break;b!==5&&b!==26&&b!==27||W===null||(I=W,u?(W=Uo(a,f),W!=null&&x.unshift(cl(a,W,I))):u||(W=Uo(a,f),W!=null&&x.push(cl(a,W,I)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var $y=/\r\n?/g,tS=/\u0000|\uFFFD/g;function Mv(t){return(typeof t=="string"?t:""+t).replace($y,`
`).replace(tS,"")}function Ev(t,n){return n=Mv(n),Mv(t)===n}function He(t,n,a,o,u,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||ms(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&ms(t,""+o);else return;break;case"className":ql(t,"class",o);break;case"tabIndex":ql(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":ql(t,a,o);break;case"style":_m(t,o,f);return;case"data":if(n!=="object"){ql(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Yl(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Yl(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Zi);return;case"onScroll":o!=null&&Me("scroll",t);return;case"onScrollEnd":o!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Yl(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Xl(t,"popover",o);break;case"xlinkActuate":da(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":da(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":da(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":da(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":da(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":da(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":da(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":da(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":da(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Xl(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=xx.get(a)||a,Xl(t,a,o);else return}Oe=!0}function Jh(t,n,a,o,u,f){switch(a){case"style":_m(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")ms(t,o);else if(typeof o=="number"||typeof o=="bigint")ms(t,""+o);else return;break;case"onScroll":o!=null&&Me("scroll",t);return;case"onScrollEnd":o!=null&&Me("scrollend",t);return;case"onClick":o!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Nt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,u);break t}Oe=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):Xl(t,a,o)}return}Oe=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,f,x,a,null)}}u&&He(t,n,"srcSet",a.srcSet,a,null),o&&He(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var b=f=x=u=null,I=null,W=null;for(o in a)if(a.hasOwnProperty(o)){var et=a[o];if(et!=null)switch(o){case"name":u=et;break;case"type":x=et;break;case"checked":I=et;break;case"defaultChecked":W=et;break;case"value":f=et;break;case"defaultValue":b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:He(t,n,o,et,a,null)}}pm(t,f,b,I,W,x,u,!1);return;case"select":Me("invalid",t),o=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":x=b;break;case"multiple":o=b;default:He(t,n,u,b,a,null)}n=f,a=x,t.multiple=!!o,n!=null?ps(t,!!o,n,!1):a!=null&&ps(t,!!o,a,!0);return;case"textarea":Me("invalid",t),f=u=o=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:He(t,n,x,b,a,null)}gm(t,o,u,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:He(t,n,I,o,a,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(o=0;o<ul.length;o++)Me(ul[o],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(o=a[W],o!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,W,o,a,null)}return;default:if($c(n)){for(et in a)a.hasOwnProperty(et)&&(o=a[et],o!==void 0&&Jh(t,n,et,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&He(t,n,b,o,a,null))}var eS={};function nS(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,b=null,I=null,W=null,et=null;for($ in a){var ft=a[$];if(a.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":I=ft;default:o.hasOwnProperty($)||He(t,n,$,null,o,ft)}}for(var X in o){var $=o[X];if(ft=a[X],o.hasOwnProperty(X)&&($!=null||ft!=null))switch(X){case"type":$!==ft&&(Oe=!0),f=$;break;case"name":$!==ft&&(Oe=!0),u=$;break;case"checked":$!==ft&&(Oe=!0),W=$;break;case"defaultChecked":$!==ft&&(Oe=!0),et=$;break;case"value":$!==ft&&(Oe=!0),x=$;break;case"defaultValue":$!==ft&&(Oe=!0),b=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:$!==ft&&He(t,n,X,$,o,ft)}}Qc(t,x,b,I,W,et,f,u);return;case"select":$=x=b=X=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":$=I;default:o.hasOwnProperty(f)||He(t,n,f,null,o,I)}for(u in o)if(f=o[u],I=a[u],o.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":f!==I&&(Oe=!0),X=f;break;case"defaultValue":f!==I&&(Oe=!0),b=f;break;case"multiple":f!==I&&(Oe=!0),x=f;default:f!==I&&He(t,n,u,f,o,I)}n=b,a=x,o=$,X!=null?ps(t,!!a,X,!1):!!o!=!!a&&(n!=null?ps(t,!!a,n,!0):ps(t,!!a,a?[]:"",!1));return;case"textarea":$=X=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:He(t,n,b,null,o,u)}for(x in o)if(u=o[x],f=a[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(Oe=!0),X=u;break;case"defaultValue":u!==f&&(Oe=!0),$=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&He(t,n,x,u,o,f)}mm(t,X,$);return;case"option":for(var Dt in a)if(X=a[Dt],a.hasOwnProperty(Dt)&&X!=null&&!o.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:He(t,n,Dt,null,o,X)}for(I in o)if(X=o[I],$=a[I],o.hasOwnProperty(I)&&X!==$&&(X!=null||$!=null))switch(I){case"selected":X!==$&&(Oe=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:He(t,n,I,X,o,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)X=a[Yt],a.hasOwnProperty(Yt)&&X!=null&&!o.hasOwnProperty(Yt)&&He(t,n,Yt,null,o,X);for(W in o)if(X=o[W],$=a[W],o.hasOwnProperty(W)&&X!==$&&(X!=null||$!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,n));break;default:He(t,n,W,X,o,$)}return;default:if($c(n)){for(var de in a)X=a[de],a.hasOwnProperty(de)&&X!==void 0&&!o.hasOwnProperty(de)&&Jh(t,n,de,void 0,o,X);for(et in o)X=o[et],$=a[et],!o.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||Jh(t,n,et,X,o,$);return}}for(var Y in a)X=a[Y],a.hasOwnProperty(Y)&&X!=null&&!o.hasOwnProperty(Y)&&He(t,n,Y,null,o,X);for(ft in o)X=o[ft],$=a[ft],!o.hasOwnProperty(ft)||X===$||X==null&&$==null||He(t,n,ft,X,o,$)}function Tv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function iS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,x=u.initiatorType,b=u.duration;if(f&&b&&Tv(x)){for(x=0,b=u.responseEnd,o+=1;o<a.length;o++){var I=a[o],W=I.startTime;if(W>b)break;var et=I.transferSize,ft=I.initiatorType;et&&Tv(ft)&&(I=I.responseEnd,x+=et*(I<b?1:(b-W)/(I-W)))}if(--o,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var $h=null,td=null;function fl(t){return t.nodeType===9?t:t.ownerDocument}function bv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Av(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Cv(t,n,a,o){return a=fl(a).createElement(t),a[Tt]=o,a[Nt]=n,Fn(a,t,n),en(a),a}function ed(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var nd=null;function aS(){var t=window.event;return t&&t.type==="popstate"?t===nd?!1:(nd=t,!0):(nd=null,!1)}var id=typeof setTimeout=="function"?setTimeout:void 0,rS=typeof clearTimeout=="function"?clearTimeout:void 0,Rv=typeof Promise=="function"?Promise:void 0,wv=typeof requestAnimationFrame=="function"?requestAnimationFrame:id,sS=typeof queueMicrotask=="function"?queueMicrotask:typeof Rv<"u"?function(t){return Rv.resolve(null).then(t).catch(oS)}:id;function oS(t){setTimeout(function(){throw t})}function ur(t){return t==="head"}function Dv(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Js(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")fd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,fd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,b=f.nodeName;f[Ke]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&fd(t.ownerDocument.body);a=u}while(a);Js(n)}function Uv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Nv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Lv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function lS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ad(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return lS(n,a,t)}function uS(t){return t.documentElement.clientHeight}function cS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function fS(t,n,a,o,u,f,x,b,I){var W=n.nodeType===9?n:n.ownerDocument;try{var et=W.startViewTransition({update:function(){var X=W.defaultView,$=X.navigation&&X.navigation.transition,Dt=W.fonts.status;o();var Yt=[];if(Dt==="loaded"&&(uS(W),W.fonts.status==="loading"&&Yt.push(W.fonts.ready)),Dt=Yt.length,t!==null)for(var de=t.suspenseyImages,Y=0,G=0;G<de.length;G++){var J=de[G];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<X.innerHeight&&ct.left<X.innerWidth){if(Y+=t_(J),Y>ec){Yt.length=Dt;break}J=new Promise(cS.bind(J)),Yt.push(J)}}}if(0<Yt.length)return X=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(u,u),($?Promise.allSettled([$.finished,X]):X).then(f,f);if(u(),$)return $.finished.then(f,f);f()},types:a});W.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var X=W.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Dt=X[$],Yt=Dt.effect,de=Yt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){ft.push(Dt),Dt=Yt.getKeyframes();for(var Y=de=void 0,G=!0,J=0;J<Dt.length;J++){var ct=Dt[J],Gt=ct.width;if(de===void 0)de=Gt;else if(de!==Gt){G=!1;break}if(Gt=ct.height,Y===void 0)Y=Gt;else if(Y!==Gt){G=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}G&&de!==void 0&&Y!==void 0&&(Yt.setKeyframes(Dt),G=getComputedStyle(Yt.target,Yt.pseudoElement),G.width!==de||G.height!==Y)&&(G=Dt[0],G.width=de,G.height=Y,G=Dt[Dt.length-1],G.width=de,G.height=Y,Yt.setKeyframes(Dt))}}x()},function(X){W.__reactViewTransition===et&&(W.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&I(X)}finally{o(),u(),x()}}),et.finished.finally(function(){for(var X=0;X<ft.length;X++)ft[X].cancel();W.__reactViewTransition===et&&(W.__reactViewTransition=null),b()}),et}catch{return o(),u(),x(),null}}function Kr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Kr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:R({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Kr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[u])}return o},Kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ov(t){return{name:t,group:new Kr("group",t),imagePair:new Kr("image-pair",t),old:new Kr("old",t),new:new Kr("new",t)}}function vi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}vi.prototype.addEventListener=function(t,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Pv(f,t,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),o!==null&&(u=x.removeEventListener.bind(x,t,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Ys(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),p(this._fragmentFiber.child,!1,hS,t,b,o)}this._eventListeners=f}};function hS(t,n,a,o){return M(t).addEventListener(n,a,o),!1}vi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Pv(o,t,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var f=u.cleanup;u=Ys(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,dS,t,a,u),o.splice(n,1),f!==null&&f()}};function dS(t,n,a,o){return M(t).removeEventListener(n,a,o),!1}function Ys(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function zv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Pv(t,n,a,o){if(t.length===0)return-1;o=zv(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&zv(f.optionsOrUseCapture)===o)return u}return-1}vi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];o.addEventListener(f.type,f.attachedListener,Ys(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],o.removeEventListener(f.type,f.attachedListener,Ys(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},vi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Bv,t,void 0,void 0)};function Bv(t,n){return t.tag===6?!1:(t=M(t),bS(t,n))}vi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,rd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Bv(n[a],t);a--);};function rd(t,n){return n.push(t),!1}vi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=fl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,pS,t,void 0,void 0))};function pS(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}vi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,mS,t,void 0,void 0)};function mS(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}vi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,gS,t,void 0,void 0);for(var a=n=0;a<Ii.length;a++){var o=Ii[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Ii[n++]=o}Ii.length=n}};function gS(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ii=[],sd=!1;function vS(t,n,a){Ii.push({fragmentInstance:t,observer:n,instance:a}),sd||(sd=!0,AS(function(){sd=!1;var o=Ii;Ii=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}vi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,_S,t,void 0,void 0),t};function _S(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}vi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},vi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,rd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),I=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&u===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||xS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function xS(t,n,a,o,u){var f=Kt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=F(a,f,P),n===null?n=!1:(p(n,!0,D,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=F(o,f,P),n===null?n=!1:(p(n,!0,w,f,o),f=S,L=S=null,n=f!==null)),n):!1}function Iv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}vi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,rd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=M(o),Iv(t,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=M(u),Iv(u,a)):M(u).scrollIntoView(t),o+=a?-1:1}};function yS(t,n){return t=M(t),Fv(t,n),!1}function Fv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Hv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.addEventListener(u.type,u.attachedListener,Ys(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,b=0;b<Ii.length;b++){var I=Ii[b];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Ii[x++]=I)}Ii.length=x,f.observe(t)}),Fv(t,n))}function SS(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.removeEventListener(u.type,u.attachedListener,Ys(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?vS(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function od(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":od(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function MS(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Di(t.nextSibling),t===null)break}return null}function ES(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Di(t.nextSibling),t===null))return null;return t}function Gv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Di(t.nextSibling),t===null))return null;return t}function ld(t){return t.data==="$?"||t.data==="$~"}function ud(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function TS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Di(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var cd=null;function Vv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Di(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function kv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function bS(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function AS(t){wv(function(){wv(function(n){return t(n)})})}function Xv(t,n,a){switch(n=fl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function qv(t,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&He(t,n,o,null,eS,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),ye(t)}function fd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var Ui=new Map,Yv=new Set;function hl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Aa=Ht.d;Ht.d={f:CS,r:RS,D:wS,C:DS,L:US,m:NS,X:OS,S:LS,M:zS};function CS(){var t=Aa.f(),n=Yu();return t||n}function RS(t){var n=an(t);n!==null&&n.tag===5&&n.type==="form"?Z0(n):Aa.r(t)}var Ws=typeof document>"u"?null:document;function Wv(t,n,a){var o=Ws;if(o&&typeof n=="string"&&n){var u=Ei(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Yv.has(u)||(Yv.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Fn(n,"link",t),en(n),o.head.appendChild(n)))}}function wS(t){Aa.D(t),Wv("dns-prefetch",t,null)}function DS(t,n){Aa.C(t,n),Wv("preconnect",t,n)}function US(t,n,a){Aa.L(t,n,a);var o=Ws;if(o&&t&&n){var u='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ei(a.imageSizes)+'"]')):u+='[href="'+Ei(t)+'"]';var f=u;switch(n){case"style":f=Zs(t);break;case"script":f=js(t)}if(!(Ui.has(f)||(t=R({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ui.set(f,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(dl(f))||n==="script"&&o.querySelector(pl(f))))){var x=o.createElement("link");Fn(x,"link",t),n==="style"&&(x[Ye]=!0,x.onload=x.onerror=function(){qn(x)}),en(x),o.head.appendChild(x)}}}function NS(t,n){Aa.m(t,n);var a=Ws;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ei(o)+'"][href="'+Ei(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=js(t)}if(!Ui.has(f)&&(t=R({rel:"modulepreload",href:t},n),Ui.set(f,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(pl(f)))return}o=a.createElement("link"),Fn(o,"link",t),en(o),a.head.appendChild(o)}}}function LS(t,n,a){Aa.S(t,n,a);var o=Ws;if(o&&t){var u=An(o).hoistableStyles,f=Zs(t);n=n||"default";var x=u.get(f);if(!x){var b={loading:0,preload:null};if(x=o.querySelector(dl(f)))b.loading=5;else{t=R({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ui.get(f))&&hd(t,a);var I=x=o.createElement("link");en(I),Fn(I,"link",t),I._p=new Promise(function(W,et){I.onload=W,I.onerror=et}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,$u(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(f,x)}}}function OS(t,n){Aa.X(t,n);var a=Ws;if(a&&t){var o=An(a).hoistableScripts,u=js(t),f=o.get(u);f||(f=a.querySelector(pl(u)),f||(t=R({src:t,async:!0},n),(n=Ui.get(u))&&dd(t,n),f=a.createElement("script"),en(f),Fn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function zS(t,n){Aa.M(t,n);var a=Ws;if(a&&t){var o=An(a).hoistableScripts,u=js(t),f=o.get(u);f||(f=a.querySelector(pl(u)),f||(t=R({src:t,async:!0,type:"module"},n),(n=Ui.get(u))&&dd(t,n),f=a.createElement("script"),en(f),Fn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Zv(t,n,a,o){var u=(u=z.current)?hl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=An(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zs(a.href);var f=An(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(dl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ui.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ui.set(t,f)),PS(u,t,f,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=js(a),n=An(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Zs(t){return'href="'+Ei(t)+'"'}function dl(t){return'link[rel="stylesheet"]['+t+"]"}function jv(t){return R({},t,{"data-precedence":t.precedence,precedence:null})}function PS(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ye]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Ye]=!0,n.onload=n.onerror=qn.bind(null,n),Fn(n,"link",a),en(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function js(t){return'[src="'+Ei(t)+'"]'}function pl(t){return"script[async]"+t}function Kv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(o)return n.instance=o,en(o),o;var u=R({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),en(o),Fn(o,"style",u),$u(o,a.precedence,t),n.instance=o;case"stylesheet":u=Zs(a.href);var f=t.querySelector(dl(u));if(f)return n.state.loading|=4,n.instance=f,en(f),f;o=jv(a),(u=Ui.get(u))&&hd(o,u),f=(t.ownerDocument||t).createElement("link"),en(f);var x=f;return x._p=new Promise(function(b,I){x.onload=b,x.onerror=I}),Fn(f,"link",o),n.state.loading|=4,$u(f,a.precedence,t),n.instance=f;case"script":return f=js(a.src),(u=t.querySelector(pl(f)))?(n.instance=u,en(u),u):(o=a,(u=Ui.get(f))&&(o=R({},a),dd(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),en(u),Fn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,$u(o,a.precedence,t));return n.instance}function $u(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var b=o[x];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var tc=null;function Qv(t,n,a){if(tc===null){var o=new Map,u=tc=new Map;u.set(a,o)}else u=tc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ke]||f[Tt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var b=o.get(x);b?b.push(f):o.set(x,[f])}}return o}function pd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function BS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Jv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function $v(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function t_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function e_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=t_(n),t.suspenseyImages.push(n)),t=HS.bind(t),n.decode().then(t,t))}function IS(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Zs(o.href),f=n.querySelector(dl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ml.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,en(f);return}f=n.ownerDocument||n,o=jv(o),(u=Ui.get(u))&&hd(o,u),f=f.createElement("link"),en(f);var x=f;x._p=new Promise(function(b,I){x.onload=b,x.onerror=I}),Fn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ml.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ec=0;function FS(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ec===0&&(ec=62500*iS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ec?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function n_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ic(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ml(){this.count--,n_(this)}function HS(){this.imgCount--,n_(this)}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(GS,t),nc=null,ml.call(t))}function GS(t,n){if(!(n.state.loading&4)){var a=nc.get(t);if(a)var o=a.get(null);else{a=new Map,nc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,u),a.set(x,u),this.count++,o=ml.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ks={$$typeof:ht,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function VS(t,n,a,o,u,f,x,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Do(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Do(0),this.hiddenUpdates=Do(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function i_(t,n,a,o,u,f,x,b,I,W,et,ft){return t=new VS(t,n,a,x,I,W,et,ft,b),n=1,f===!0&&(n|=24),f=ai(3,null,null,n),t.current=f,f.stateNode=t,n=wf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Lf(f),t}function a_(t){return t?(t=Ms,t):Ms}function r_(t,n,a,o,u,f){u=a_(u),o.context===null?o.context=u:o.pendingContext=u,o=Qa(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Ja(t,o,n),a!==null&&(li(a,t,n),Yo(a,t,n))}function s_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function md(t,n){s_(t,n),(t=t.alternate)&&s_(t,n)}function o_(t){if(t.tag===13||t.tag===31){var n=Lr(t,67108864);n!==null&&li(n,t,67108864),md(t,67108864)}}function l_(t){if(t.tag===13||t.tag===31){var n=gi();n=rt(n);var a=Lr(t,n);a!==null&&li(a,t,n),md(t,n)}}var Qs=!0;function kS(t,n,a,o){var u=Ct.T;Ct.T=null;var f=Ht.p;try{Ht.p=2,gd(t,n,a,o)}finally{Ht.p=f,Ct.T=u}}function XS(t,n,a,o){var u=Ct.T;Ct.T=null;var f=Ht.p;try{Ht.p=8,gd(t,n,a,o)}finally{Ht.p=f,Ct.T=u}}function gd(t,n,a,o){if(Qs){var u=vd(o);if(u===null)Qh(t,n,o,ac,a),c_(t,o);else if(YS(u,t,n,a,o))o.stopPropagation();else if(c_(t,o),n&4&&-1<qS.indexOf(t)){for(;u!==null;){var f=an(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Wi(f.pendingLanes);if(x!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var I=1<<31-Xn(x);b.entanglements[1]|=I,x&=~I}aa(f),(Pe&6)===0&&(ku=k()+500,ll(0))}}break;case 31:case 13:b=Lr(f,2),b!==null&&li(b,f,2),Yu(),md(f,2)}if(f=vd(o),f===null&&Qh(t,n,o,ac,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Qh(t,n,o,null,a)}}function vd(t){return t=ef(t),_d(t)}var ac=null;function _d(t){if(ac=null,t=Kt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ac=t,null}function u_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case lt:return 2;case vt:return 8;case Pt:case Ft:return 32;case ce:return 268435456;default:return 32}default:return 32}}var xd=!1,cr=null,fr=null,hr=null,gl=new Map,vl=new Map,dr=[],qS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c_(t,n){switch(t){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":fr=null;break;case"mouseover":case"mouseout":hr=null;break;case"pointerover":case"pointerout":gl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function _l(t,n,a,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=an(n),n!==null&&o_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function YS(t,n,a,o,u){switch(n){case"focusin":return cr=_l(cr,t,n,a,o,u),!0;case"dragenter":return fr=_l(fr,t,n,a,o,u),!0;case"mouseover":return hr=_l(hr,t,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return gl.set(f,_l(gl.get(f)||null,t,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,vl.set(f,_l(vl.get(f)||null,t,n,a,o,u)),!0}return!1}function f_(t){var n=Kt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,St(t.priority,function(){l_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,St(t.priority,function(){l_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=vd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);tf=o,a.target.dispatchEvent(o),tf=null}else return n=an(a),n!==null&&o_(n),t.blockedOn=a,!1;n.shift()}return!0}function h_(t,n,a){rc(t)&&a.delete(n)}function WS(){xd=!1,cr!==null&&rc(cr)&&(cr=null),fr!==null&&rc(fr)&&(fr=null),hr!==null&&rc(hr)&&(hr=null),gl.forEach(h_),vl.forEach(h_)}function sc(t,n){t.blockedOn===n&&(t.blockedOn=null,xd||(xd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,WS)))}var oc=null;function d_(t){oc!==t&&(oc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){oc===t&&(oc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(_d(o||a)===null)continue;break}var f=an(a);f!==null&&(t.splice(n,3),n-=3,th(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Js(t){function n(I){return sc(I,t)}cr!==null&&sc(cr,t),fr!==null&&sc(fr,t),hr!==null&&sc(hr,t),gl.forEach(n),vl.forEach(n);for(var a=0;a<dr.length;a++){var o=dr[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)f_(a),a.blockedOn===null&&dr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],x=u[Nt]||null;if(typeof f=="function")x||d_(a);else if(x){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Nt]||null)b=x.formAction;else if(_d(u)!==null)continue}else b=x.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),d_(a)}}}function p_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function yd(t){this._internalRoot=t}lc.prototype.render=yd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=gi();r_(a,o,t,n,null,null)},lc.prototype.unmount=yd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;r_(t.current,2,null,t,null,null),Yu(),n[ee]=null}};function lc(t){this._internalRoot=t}lc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Q();t={blockedOn:null,target:t,priority:n};for(var a=0;a<dr.length&&n!==0&&n<dr[a].priority;a++);dr.splice(a,0,t),a===0&&f_(t)}};var m_=e.version;if(m_!=="19.3.1")throw Error(s(527,m_,"19.3.1"));Ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var ZS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{we=uc.inject(ZS),tn=uc}catch{}}return yl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",u=ag,f=rg,x=sg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=i_(t,1,!1,null,null,a,o,null,u,f,x,p_),t[ee]=n.current,Kh(t),new yd(n)},yl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,u="",f=ag,x=rg,b=sg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=i_(t,1,!0,n,a??null,o,u,I,f,x,b,p_),n.context=a_(null),a=n.current,o=gi(),o=rt(o),u=Qa(o),u.callback=null,Ja(a,u,o),a=o,n.current.lanes=a,Dr(n,a),aa(n),t[ee]=n.current,Kh(t),new lc(n)},yl.version="19.3.1",yl}var b_;function s2(){if(b_)return Ed.exports;b_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Ed.exports=r2(),Ed.exports}var o2=s2();const Wn=[146.83,164.81,185,207.65,220,246.94,277.18,293.66,329.63,369.99,440,587.33],A_={mingfei:0,zihang:4,zero:7};class l2{constructor(){Et(this,"ctx",null);Et(this,"masterGain",null);Et(this,"dryBus",null);Et(this,"wetBus",null);Et(this,"padGain",null);Et(this,"chimeTimer",null);Et(this,"enabled",!1);Et(this,"rainBus",null);Et(this,"steamBus",null);Et(this,"arcticWindBus",null);Et(this,"arcticFrostBus",null);Et(this,"impact",null);Et(this,"lastHeat",0);Et(this,"padFilter");Et(this,"hush",!1);Et(this,"scene","");Et(this,"previous",0);Et(this,"thunderAt",1/0);Et(this,"ringing",new Map)}silenceEvents(){this.thunderAt=1/0;const e=Array.from(this.ringing.entries());this.ringing.clear();for(const[i,{gain:s,startAt:l}]of e){const c=s.context.currentTime,d=s.gain;if(l>c+.002){d.cancelScheduledValues(c),d.setValueAtTime(1e-5,c);try{i.stop(c)}catch{}try{i.disconnect(),s.disconnect()}catch{}continue}if(typeof d.cancelAndHoldAtTime=="function")d.cancelAndHoldAtTime(c);else{const h=d.value;d.cancelScheduledValues(c),d.setValueAtTime(h,c)}d.linearRampToValueAtTime(0,c+.06);try{i.stop(c+.07)}catch{}}}note(e){const i=this.ctx;if(!i||!this.masterGain||!this.enabled)return;const s=i.currentTime,l=(c,d,h,m)=>{const g=i.createGain();g.gain.setValueAtTime(1e-5,s),g.gain.exponentialRampToValueAtTime(d,s+(m?.26:.035)),g.gain.exponentialRampToValueAtTime(1e-5,s+h),(m?c.connect(m):c).connect(g).connect(this.masterGain),this.ringing.set(c,{gain:g,startAt:s}),c.onended=()=>{this.ringing.delete(c),c.disconnect(),g.disconnect(),m==null||m.disconnect()},c.start(s),c.stop(s+h)};if(e==="bell")for(const[c,d,h]of[[146.83,.09,6],[294.5,.052,4.4],[354,.028,2.9],[697,.013,1.6]]){const m=i.createOscillator();m.frequency.value=c,l(m,d,h)}else{const c=i.createBufferSource(),d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let g=0;g<h.length;g++)h[g]=Math.random()*2-1;c.buffer=d;const m=i.createBiquadFilter();m.frequency.setValueAtTime(198,s),m.frequency.exponentialRampToValueAtTime(72,s+2),l(c,.85,3,m)}}ambience(e,i,s,l){var h,m;const c=this.scene!==e||i<this.previous;(c||!this.enabled||document.hidden)&&this.silenceEvents();const d=e==="mingfei"&&s&&this.enabled;if(d!==this.hush&&this.ctx){this.hush=d;const g=this.ctx.currentTime;(h=this.padGain)==null||h.gain.setTargetAtTime(d?.0478:.085,g,.15),(m=this.padFilter)==null||m.frequency.setTargetAtTime(d?255:580,g,.15)}!c&&this.enabled&&!document.hidden&&(e==="academy"&&this.previous%64.64<53&&i%64.64>=53&&this.note("bell"),e==="zihang"&&l&&this.previous%19<=4&&i%19>4&&(this.thunderAt=i+1.3),i>=this.thunderAt&&(this.note("thunder"),this.thunderAt=1/0)),this.scene=e,this.previous=i}storm(e,i,s){var d,h,m;const l=this.ctx;if(!l||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.rainBus){const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),v=g.getChannelData(0);for(let _=0;_<v.length;_++)v[_]=2*Math.random()-1;const p=l.createBufferSource();p.buffer=g,p.loop=!0;for(const _ of[!0,!1]){const y=l.createBiquadFilter();y.type=_?"bandpass":"lowpass",y.frequency.value=_?2850:760;const E=l.createGain();E.gain.value=0,p.connect(y).connect(E).connect(this.masterGain),_?this.rainBus=E:this.steamBus=E}p.start()}const c=l.currentTime;if((d=this.rainBus)==null||d.gain.setTargetAtTime(e?.14*i:0,c,.08),(h=this.steamBus)==null||h.gain.setTargetAtTime(e?.42*s:0,c,.06),e&&s>.35&&this.lastHeat<=.35){const g=l.createOscillator(),v=l.createGain();g.frequency.setValueAtTime(126,c),g.frequency.exponentialRampToValueAtTime(42,c+.46),v.gain.setValueAtTime(.001,c),v.gain.exponentialRampToValueAtTime(.48,c+.04),v.gain.exponentialRampToValueAtTime(.001,c+.7),g.connect(v).connect(this.masterGain),g.start(),g.stop(c+.72),this.impact=g,g.onended=()=>{this.impact===g&&(this.impact=null)}}if(!e)try{(m=this.impact)==null||m.stop()}catch{}this.lastHeat=e?s:0}arctic(e,i,s,l){var m,g;const c=this.ctx;if(!c||!this.masterGain)return;if(this.enabled||(e=!1),e&&!this.arcticWindBus){const v=c.createBuffer(1,c.sampleRate*4,c.sampleRate),p=v.getChannelData(0);for(let S=0;S<p.length;S++)p[S]=2*Math.random()-1;const _=c.createBufferSource();_.buffer=v,_.loop=!0;const y=c.createBiquadFilter();y.type="bandpass",y.frequency.value=390,y.Q.value=1.6;const E=c.createGain();E.gain.value=0,_.connect(y).connect(E).connect(this.masterGain),this.arcticWindBus=E;const T=c.createBiquadFilter();T.type="bandpass",T.frequency.value=2550,T.Q.value=2.8;const M=c.createGain();M.gain.value=0,_.connect(T).connect(M).connect(this.masterGain),this.arcticFrostBus=M,_.start()}const d=c.currentTime,h=Math.min(1.6,i*(1+l*.7));(m=this.arcticWindBus)==null||m.gain.setTargetAtTime(e?.095*h:0,d,.12),(g=this.arcticFrostBus)==null||g.gain.setTargetAtTime(e?.022*h+.045*s:0,d,.1)}scheduleTone(e,i,s,l,c="sine",d){const h=this.ctx;if(!h||!this.dryBus||!this.enabled)return;const m=h.currentTime,g=m+s,v=h.createOscillator(),p=h.createGain();v.type=c,v.frequency.setValueAtTime(e,g),d!==void 0&&v.frequency.exponentialRampToValueAtTime(d,g+l*.85),p.gain.setValueAtTime(1e-5,m),s>.001&&p.gain.setValueAtTime(1e-5,g),p.gain.linearRampToValueAtTime(i,g+.028),p.gain.exponentialRampToValueAtTime(1e-5,g+l),v.connect(p).connect(this.dryBus),this.ringing.set(v,{gain:p,startAt:g}),v.onended=()=>{this.ringing.delete(v),v.disconnect(),p.disconnect()},v.start(g),v.stop(g+l+.04)}playZeroTap(e){!this.enabled||!this.ensureContext()||!this.dryBus||(e==="frost"?(this.scheduleTone(1174.66,.055,0,1.35,"sine"),this.scheduleTone(2349.32,.024,.02,.9,"triangle")):e==="moon"?(this.scheduleTone(587.33,.07,0,2.2,"sine"),this.scheduleTone(880,.045,.08,1.9,"triangle"),this.scheduleTone(1479.98,.026,.16,1.5,"sine")):e==="serpent"?(this.scheduleTone(73.42,.16,0,1.75,"sawtooth",43.65),this.scheduleTone(110,.08,.04,1.4,"triangle",65.41)):(this.scheduleTone(3135.96,.045,0,.18,"triangle",1567.98),this.scheduleTone(1760,.036,.04,1.1,"sine")))}playMirrorPupil(e=!1){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;if(e){this.scheduleTone(587.33,.075,.02,1.05,"sine");return}this.scheduleTone(587.33,.11,.04,2.6,"sine"),this.scheduleTone(1762,.035,.06,2.1,"sine"),[739.99,880,1108.73,1174.66,1479.98,1760].forEach((c,d)=>{this.scheduleTone(c,.055-d*.004,.68+d*.15,1.4,"triangle")}),this.scheduleTone(73.42,.15,1.88,2,"sine",65.41),this.scheduleTone(146.83,.11,1.92,1.85,"triangle"),this.scheduleTone(220,.085,1.95,1.75,"sine"),this.scheduleTone(2349.32,.032,2.05,1.35,"sine"),[2959.96,2349.32,3520,2637.02,1975.53,3135.96].forEach((c,d)=>{this.scheduleTone(c,.034,3.18+d*.11,.85,"sine")})}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.66,this.dryBus.connect(this.masterGain);const i=this.ctx.createConvolver();i.buffer=this.createCathedralImpulse(this.ctx,3.6,2.5),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.44,i.connect(this.wetBus),this.wetBus.connect(this.masterGain),this.dryBus.connect(i),this.startWarmPad()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createCathedralImpulse(e,i,s){const l=Math.floor(e.sampleRate*i),c=e.createBuffer(2,l,e.sampleRate);for(let d=0;d<2;d++){const h=c.getChannelData(d);for(let m=0;m<l;m++){const g=m/l;h[m]=(Math.random()*2-1)*Math.pow(1-g,s)}}return c}startWarmPad(){if(!this.ctx||!this.dryBus)return;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.085;const e=this.ctx.createBiquadFilter();e.type="lowpass",this.padFilter=e,e.frequency.value=580,this.padGain.connect(e),e.connect(this.dryBus),[146.83,220,293.66].forEach((i,s)=>{if(!this.ctx||!this.padGain)return;const l=this.ctx.createOscillator();l.type=s===1?"triangle":"sine",l.frequency.value=i;const c=this.ctx.createGain();c.gain.value=s===0?.34:.22,l.connect(c),c.connect(this.padGain),l.start()})}pluckHarp(e,i=.22,s=0){if(!this.ctx||!this.dryBus||!this.enabled)return;const l=this.ctx.currentTime+s,c=this.ctx.createOscillator(),d=this.ctx.createOscillator(),h=this.ctx.createGain(),m=this.ctx.createBiquadFilter();c.type="triangle",c.frequency.setValueAtTime(e,l),d.type="sine",d.frequency.setValueAtTime(e*2,l),m.type="lowpass",m.frequency.setValueAtTime(Math.min(3400,e*5.2),l),m.frequency.exponentialRampToValueAtTime(Math.max(240,e*1.1),l+1.8),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.016),h.gain.exponentialRampToValueAtTime(1e-4,l+2.3);const g=this.ctx.createGain();g.gain.value=.28,c.connect(m),d.connect(g),g.connect(m),m.connect(h),h.connect(this.dryBus),c.start(l),d.start(l),c.stop(l+2.4),d.stop(l+2.4)}toggle(){const e=this.ensureContext();if(!e||!this.masterGain)return!1;this.enabled=!this.enabled,this.enabled||this.silenceEvents();const i=e.currentTime;return this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(this.enabled?.36:1e-4,i,.28),this.enabled?(this.playPortalChime(),this.chimeTimer===null&&(this.chimeTimer=window.setInterval(()=>{if(!this.enabled||this.hush)return;const s=Wn[Math.floor(Math.random()*Wn.length)];this.pluckHarp(s*2,.075,0)},4200))):this.chimeTimer!==null&&(window.clearInterval(this.chimeTimer),this.chimeTimer=null),this.enabled}playPortalChime(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.dryBus)return;const i=e.currentTime;[{freq:73.42,gain:.16,dur:4.4},{freq:146.83,gain:.14,dur:4},{freq:220,gain:.11,dur:3.4},{freq:293.66,gain:.08,dur:2.8},{freq:369.99,gain:.055,dur:2.3}].forEach((s,l)=>{const c=e.createOscillator(),d=e.createGain(),h=e.createBiquadFilter();c.type=l===0?"sine":"triangle",c.frequency.setValueAtTime(s.freq,i),h.type="lowpass",h.frequency.setValueAtTime(s.freq*3.2,i),h.frequency.exponentialRampToValueAtTime(Math.max(110,s.freq*1.1),i+s.dur),d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(s.gain,i+.03),d.gain.exponentialRampToValueAtTime(1e-4,i+s.dur),c.connect(h),h.connect(d),d.connect(this.dryBus),c.start(i),c.stop(i+s.dur+.1)})}playSceneTransition(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=A_[e]??0;[Wn[s%Wn.length],Wn[(s+2)%Wn.length],Wn[(s+4)%Wn.length]*2].forEach((c,d)=>this.pluckHarp(c,.15-d*.02,d*.09))}playAwakenChord(e){if(!this.enabled||!this.ensureContext()||!this.dryBus)return;const s=A_[e]??0;[Wn[s%Wn.length],Wn[(s+3)%Wn.length],Wn[(s+4)%Wn.length]*2,Wn[(s+6)%Wn.length]*2].forEach((c,d)=>this.pluckHarp(c,.17-d*.02,d*.07))}playUiTick(){this.enabled&&this.pluckHarp(880,.06,0)}}const Gn=new l2,u2="/cassell-chronicle/",ra=r=>`${u2}assets/cinema/${r}`,Qr={eyebrow:"CASSELL COLLEGE · ILLINOIS · EST. 1906",titleZh:"卡塞尔学院",subtitleZh:"半朽世界树 · 血统与自由意志的圣堂",latinMotto:"PER SANGUINEM AD LIBERTATEM",lead:"芝加哥远郊深林掩映的哥特圣堂。越过雕铸半朽世界树校徽的青铜门，枯荣对峙的树影倒映在黑镜水池之上——纵使龙族血统写进宿命，推门者仍握紧自由意志。",facts:[{index:"01",label:"CREST",value:"半朽世界树"},{index:"02",label:"TRANSIT",value:"CC1000 次特快"},{index:"03",label:"CORE",value:"诺玛 · 自由意志"}],enterCta:"前往世界树水庭"},Cd={id:"academy",mood:"academy",imageUrl:ra("empty91.webp"),depthUrl:ra("academy-worldtree-depth.webp"),focusUv:[.47,.52],accentHex:"#DFB977",secondaryHex:"#8FB2D8",parallaxStrength:.024,scrimRgb:"6, 10, 18",waterLine:0},Rd={id:"courtyard",mood:"academy",imageUrl:ra("norma-fx.webp"),depthUrl:ra("norma-courtyard-depth.webp"),focusUv:[.748,.55],accentHex:"#ACEEFA",secondaryHex:"#EACD96",parallaxStrength:.012,scrimRgb:"8, 23, 36",waterLine:0},wd=["mingfei","zihang","zero"],Jr={mingfei:{id:"mingfei",order:"01",nameZh:"路明非",nameEn:"LU MINGFEI",bloodlineLabel:"S 级血统",yanlingName:"不要死",yanlingCode:"NO.000",chapterLabel:"ACT I · 入学日",sceneTitle:"白垩破晓 · 圣堂露台与半朽世界树",quote:"推开那扇雕着半朽世界树的青铜门时，晨光与白鸽正掠过远处的树冠。",loreNote:"穿过芝加哥晨雾的普通少年，在荣枯交错的古老世界树下，第一次看见属于自己的自由意志。",awakenLabel:"唤醒晨光分镜",scene:{id:"mingfei",mood:"dawn",imageUrl:ra("dawn-fx.webp"),depthUrl:ra("mingfei-dawn-depth.webp"),focusUv:[.64,.7],accentHex:"#E8BC72",secondaryHex:"#A7C7E4",parallaxStrength:.022,scrimRgb:"12, 16, 24",waterLine:0}},zihang:{id:"zihang",order:"02",nameZh:"楚子航",nameEn:"CHU ZIHANG",bloodlineLabel:"超 A 级血统",yanlingName:"君焰",yanlingCode:"NO.089",chapterLabel:"ACT II · 尼伯龙根",sceneTitle:"雨夜高架 · 村雨与永不熄灭的黄金瞳",quote:"暴雨淹没了高架桥的尽头，可只要村雨还在手里，黄金瞳就绝不会熄灭。",loreNote:"冷雨浇透黑衣风衣，微弱却灼热的君焰火星在暗夜柏油路面上蒸起白雾，斩开雨幕与宿命。",awakenLabel:"觉醒言灵 · 君焰",scene:{id:"zihang",mood:"rain_fire",imageUrl:ra("zihang-thunder-v83.webp"),depthUrl:ra("zihang-rain-depth.webp"),focusUv:[.65,.9],accentHex:"#E59546",secondaryHex:"#6E93BD",parallaxStrength:.023,scrimRgb:"5, 8, 15",waterLine:.32}},zero:{id:"zero",order:"03",nameZh:"零",nameEn:"ZERO · RENATA",bloodlineLabel:"S 级血统",yanlingName:"镜瞳",yanlingCode:"NO.???",chapterLabel:"ACT III · 黑天鹅港",sceneTitle:"极夜残垣 · 破冰船与盘踞港湾的古龙",quote:"冰封港湾的尽头只剩废墟与雪，可在她澄澈的镜瞳里，万物法则皆可被无声解析。",loreNote:"从西伯利亚极夜深处走出的冰瓷少女，沉默立于黑天鹅港遗迹与盘踞天穹的黑蛇阴影之前，冷冽而悲悯。",awakenLabel:"觉醒言灵 · 镜瞳",scene:{id:"zero",mood:"arctic_mirror",imageUrl:ra("zero-harbor-v31.webp"),depthUrl:ra("zero-harbor-depth.webp"),focusUv:[.68,.54],accentHex:"#B6E0F5",secondaryHex:"#E5CFA2",parallaxStrength:.024,scrimRgb:"8, 12, 22",waterLine:0}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qp="175",c2=0,C_=1,f2=2,N1=1,h2=2,Na=3,Cr=0,ui=1,La=2,br=0,_o=1,R_=2,w_=3,D_=4,d2=5,os=100,p2=101,m2=102,g2=103,v2=104,_2=200,x2=201,y2=202,S2=203,cp=204,fp=205,M2=206,E2=207,T2=208,b2=209,A2=210,C2=211,R2=212,w2=213,D2=214,hp=0,dp=1,pp=2,yo=3,mp=4,gp=5,vp=6,_p=7,L1=0,U2=1,N2=2,Ar=0,L2=1,O2=2,z2=3,P2=4,B2=5,I2=6,F2=7,O1=300,So=301,Mo=302,xp=303,yp=304,qc=306,Sp=1e3,qi=1001,Mp=1002,Si=1003,H2=1004,cc=1005,ii=1006,Dd=1007,Tr=1008,Ia=1009,z1=1010,P1=1011,wl=1012,Jp=1013,cs=1014,za=1015,Pl=1016,$p=1017,tm=1018,Dl=1020,B1=35902,I1=1021,F1=1022,Yi=1023,H1=1024,G1=1025,Ul=1026,Nl=1027,V1=1028,em=1029,k1=1030,nm=1031,im=1033,Oc=33776,zc=33777,Pc=33778,Bc=33779,Ep=35840,Tp=35841,bp=35842,Ap=35843,Cp=36196,Rp=37492,wp=37496,Dp=37808,Up=37809,Np=37810,Lp=37811,Op=37812,zp=37813,Pp=37814,Bp=37815,Ip=37816,Fp=37817,Hp=37818,Gp=37819,Vp=37820,kp=37821,Ic=36492,Xp=36494,qp=36495,X1=36283,Yp=36284,Wp=36285,Zp=36286,G2=3200,V2=3201,k2=0,X2=1,Oa="",ni="srgb",Eo="srgb-linear",Gc="linear",Xe="srgb",$s=7680,U_=519,q2=512,Y2=513,W2=514,q1=515,Z2=516,j2=517,K2=518,Q2=519,N_=35044,L_="300 es",Pa=2e3,Vc=2001;class bo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let O_=1234567;const Cl=Math.PI/180,Ll=180/Math.PI;function Ao(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Zn[r&255]+Zn[r>>8&255]+Zn[r>>16&255]+Zn[r>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[i&63|128]+Zn[i>>8&255]+"-"+Zn[i>>16&255]+Zn[i>>24&255]+Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]).toLowerCase()}function _e(r,e,i){return Math.max(e,Math.min(i,r))}function am(r,e){return(r%e+e)%e}function J2(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function $2(r,e,i){return r!==e?(i-r)/(e-r):0}function Rl(r,e,i){return(1-i)*r+i*e}function tM(r,e,i,s){return Rl(r,e,1-Math.exp(-i*s))}function eM(r,e=1){return e-Math.abs(am(r,e*2)-e)}function nM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function iM(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function aM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function rM(r,e){return r+Math.random()*(e-r)}function sM(r){return r*(.5-Math.random())}function oM(r){r!==void 0&&(O_=r);let e=O_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lM(r){return r*Cl}function uM(r){return r*Ll}function cM(r){return(r&r-1)===0&&r!==0}function fM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function hM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function dM(r,e,i,s,l){const c=Math.cos,d=Math.sin,h=c(i/2),m=d(i/2),g=c((e+s)/2),v=d((e+s)/2),p=c((e-s)/2),_=d((e-s)/2),y=c((s-e)/2),E=d((s-e)/2);switch(l){case"XYX":r.set(h*v,m*p,m*_,h*g);break;case"YZY":r.set(m*_,h*v,m*p,h*g);break;case"ZXZ":r.set(m*p,m*_,h*v,h*g);break;case"XZX":r.set(h*v,m*E,m*y,h*g);break;case"YXY":r.set(m*y,h*v,m*E,h*g);break;case"ZYZ":r.set(m*E,m*y,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function po(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ti(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const mr={DEG2RAD:Cl,RAD2DEG:Ll,generateUUID:Ao,clamp:_e,euclideanModulo:am,mapLinear:J2,inverseLerp:$2,lerp:Rl,damp:tM,pingpong:eM,smoothstep:nM,smootherstep:iM,randInt:aM,randFloat:rM,randFloatSpread:sM,seededRandom:oM,degToRad:lM,radToDeg:uM,isPowerOfTwo:cM,ceilPowerOfTwo:fM,floorPowerOfTwo:hM,setQuaternionFromProperEuler:dM,normalize:ti,denormalize:po};class Ce{constructor(e=0,i=0){Ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(e,i,s,l,c,d,h,m,g){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,g)}set(e,i,s,l,c,d,h,m,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],m=s[6],g=s[1],v=s[4],p=s[7],_=s[2],y=s[5],E=s[8],T=l[0],M=l[3],S=l[6],L=l[1],D=l[4],w=l[7],P=l[2],F=l[5],R=l[8];return c[0]=d*T+h*L+m*P,c[3]=d*M+h*D+m*F,c[6]=d*S+h*w+m*R,c[1]=g*T+v*L+p*P,c[4]=g*M+v*D+p*F,c[7]=g*S+v*w+p*R,c[2]=_*T+y*L+E*P,c[5]=_*M+y*D+E*F,c[8]=_*S+y*w+E*R,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8];return i*d*v-i*h*g-s*c*v+s*h*m+l*c*g-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=v*d-h*g,_=h*m-v*c,y=g*c-d*m,E=i*p+s*_+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=p*T,e[1]=(l*g-v*s)*T,e[2]=(h*s-l*d)*T,e[3]=_*T,e[4]=(v*i-l*m)*T,e[5]=(l*c-h*i)*T,e[6]=y*T,e[7]=(s*m-g*i)*T,e[8]=(d*i-s*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const m=Math.cos(c),g=Math.sin(c);return this.set(s*m,s*g,-s*(m*d+g*h)+d+e,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Ud.makeScale(e,i)),this}rotate(e){return this.premultiply(Ud.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ud.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ud=new pe;function Y1(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ol(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pM(){const r=Ol("canvas");return r.style.display="block",r}const z_={};function Fc(r){r in z_||(z_[r]=!0,console.warn(r))}function mM(r,e,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function gM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const P_=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B_=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _M(){const r={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Xe&&(l.r=Ba(l.r),l.g=Ba(l.g),l.b=Ba(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Xe&&(l.r=xo(l.r),l.g=xo(l.g),l.b=xo(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Oa?Gc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Eo]:{primaries:e,whitePoint:s,transfer:Gc,toXYZ:P_,fromXYZ:B_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:P_,fromXYZ:B_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),r}const ze=_M();function Ba(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let to;class xM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{to===void 0&&(to=Ol("canvas")),to.width=e.width,to.height=e.height;const l=to.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=to}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ol("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Ba(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ba(i[s]/255)*255):i[s]=Ba(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yM=0;class rm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=Ao(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Nd(l[d].image)):c.push(Nd(l[d]))}else c=Nd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Nd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let SM=0;class kn extends bo{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,s=qi,l=qi,c=ii,d=Tr,h=Yi,m=Ia,g=kn.DEFAULT_ANISOTROPY,v=Oa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=Ao(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==O1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sp:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Mp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sp:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Mp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=O1;kn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,s=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,g=m[0],v=m[4],p=m[8],_=m[1],y=m[5],E=m[9],T=m[2],M=m[6],S=m[10];if(Math.abs(v-_)<.01&&Math.abs(p-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(p+T)<.1&&Math.abs(E+M)<.1&&Math.abs(g+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(g+1)/2,w=(y+1)/2,P=(S+1)/2,F=(v+_)/4,R=(p+T)/4,B=(E+M)/4;return D>w&&D>P?D<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(D),l=F/s,c=R/s):w>P?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=F/l,c=B/l):P<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(P),s=R/c,l=B/c),this.set(s,l,c,i),this}let L=Math.sqrt((M-E)*(M-E)+(p-T)*(p-T)+(_-v)*(_-v));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(p-T)/L,this.z=(_-v)/L,this.w=Math.acos((g+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class MM extends bo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new kn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new rm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends MM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class W1 extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class EM extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let m=s[l+0],g=s[l+1],v=s[l+2],p=s[l+3];const _=c[d+0],y=c[d+1],E=c[d+2],T=c[d+3];if(h===0){e[i+0]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=_,e[i+1]=y,e[i+2]=E,e[i+3]=T;return}if(p!==T||m!==_||g!==y||v!==E){let M=1-h;const S=m*_+g*y+v*E+p*T,L=S>=0?1:-1,D=1-S*S;if(D>Number.EPSILON){const P=Math.sqrt(D),F=Math.atan2(P,S*L);M=Math.sin(M*F)/P,h=Math.sin(h*F)/P}const w=h*L;if(m=m*M+_*w,g=g*M+y*w,v=v*M+E*w,p=p*M+T*w,M===1-h){const P=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=P,g*=P,v*=P,p*=P}}e[i]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],m=s[l+1],g=s[l+2],v=s[l+3],p=c[d],_=c[d+1],y=c[d+2],E=c[d+3];return e[i]=h*E+v*p+m*y-g*_,e[i+1]=m*E+v*_+g*p-h*y,e[i+2]=g*E+v*y+h*_-m*p,e[i+3]=v*E-h*p-m*_-g*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,m=Math.sin,g=h(s/2),v=h(l/2),p=h(c/2),_=m(s/2),y=m(l/2),E=m(c/2);switch(d){case"XYZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"YXZ":this._x=_*v*p+g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"ZXY":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p-_*y*E;break;case"ZYX":this._x=_*v*p-g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p+_*y*E;break;case"YZX":this._x=_*v*p+g*y*E,this._y=g*y*p+_*v*E,this._z=g*v*E-_*y*p,this._w=g*v*p-_*y*E;break;case"XZY":this._x=_*v*p-g*y*E,this._y=g*y*p-_*v*E,this._z=g*v*E+_*y*p,this._w=g*v*p+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],g=i[2],v=i[6],p=i[10],_=s+h+p;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-m)*y,this._y=(c-g)*y,this._z=(d-l)*y}else if(s>h&&s>p){const y=2*Math.sqrt(1+s-h-p);this._w=(v-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(c+g)/y}else if(h>p){const y=2*Math.sqrt(1+h-s-p);this._w=(c-g)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+p-s-h);this._w=(d-l)/y,this._x=(c+g)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,m=i._y,g=i._z,v=i._w;return this._x=s*v+d*h+l*g-c*m,this._y=l*v+d*m+c*h-s*g,this._z=c*v+d*g+s*m-l*h,this._w=d*v-s*h-l*m-c*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*d+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,h),p=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=d*p+this._w*_,this._x=s*p+this._x*_,this._y=l*p+this._y*_,this._z=c*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(I_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(I_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,m=e.w,g=2*(d*l-h*s),v=2*(h*i-c*l),p=2*(c*s-d*i);return this.x=i+m*g+d*p-h*v,this.y=s+m*v+h*g-c*p,this.z=l+m*p+c*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ld=new at,I_=new Bl;class Il{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Fi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Fi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Fi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Fi):Fi.fromBufferAttribute(c,d),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fc.copy(s.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),hc.subVectors(this.max,Sl),eo.subVectors(e.a,Sl),no.subVectors(e.b,Sl),io.subVectors(e.c,Sl),gr.subVectors(no,eo),vr.subVectors(io,no),$r.subVectors(eo,io);let i=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-$r.z,$r.y,gr.z,0,-gr.x,vr.z,0,-vr.x,$r.z,0,-$r.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-$r.y,$r.x,0];return!Od(i,eo,no,io,hc)||(i=[1,0,0,0,1,0,0,0,1],!Od(i,eo,no,io,hc))?!1:(dc.crossVectors(gr,vr),i=[dc.x,dc.y,dc.z],Od(i,eo,no,io,hc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ca=[new at,new at,new at,new at,new at,new at,new at,new at],Fi=new at,fc=new Il,eo=new at,no=new at,io=new at,gr=new at,vr=new at,$r=new at,Sl=new at,hc=new at,dc=new at,ts=new at;function Od(r,e,i,s,l){for(let c=0,d=r.length-3;c<=d;c+=3){ts.fromArray(r,c);const h=l.x*Math.abs(ts.x)+l.y*Math.abs(ts.y)+l.z*Math.abs(ts.z),m=e.dot(ts),g=i.dot(ts),v=s.dot(ts);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>h)return!1}return!0}const TM=new Il,Ml=new at,zd=new at;class sm{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):TM.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(zd)),this.expandByPoint(Ml.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ra=new at,Pd=new at,pc=new at,_r=new at,Bd=new at,mc=new at,Id=new at;class bM{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,i),Ra.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Pd.copy(e).add(i).multiplyScalar(.5),pc.copy(i).sub(e).normalize(),_r.copy(this.origin).sub(Pd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(pc),h=_r.dot(this.direction),m=-_r.dot(pc),g=_r.lengthSq(),v=Math.abs(1-d*d);let p,_,y,E;if(v>0)if(p=d*m-h,_=d*h-m,E=c*v,p>=0)if(_>=-E)if(_<=E){const T=1/v;p*=T,_*=T,y=p*(p+d*_+2*h)+_*(d*p+_+2*m)+g}else _=c,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _=-c,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;else _<=-E?(p=Math.max(0,-(-d*c+h)),_=p>0?-c:Math.min(Math.max(-c,-m),c),y=-p*p+_*(_+2*m)+g):_<=E?(p=0,_=Math.min(Math.max(-c,-m),c),y=_*(_+2*m)+g):(p=Math.max(0,-(d*c+h)),_=p>0?c:Math.min(Math.max(-c,-m),c),y=-p*p+_*(_+2*m)+g);else _=d>0?-c:c,p=Math.max(0,-(d*_+h)),y=-p*p+_*(_+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Pd).addScaledVector(pc,_),y}intersectSphere(e,i){Ra.subVectors(e.center,this.origin);const s=Ra.dot(this.direction),l=Ra.dot(Ra)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,_=this.origin;return g>=0?(s=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(s=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(c=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-_.z)*p,m=(e.max.z-_.z)*p):(h=(e.max.z-_.z)*p,m=(e.min.z-_.z)*p),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,i,s,l,c){Bd.subVectors(i,e),mc.subVectors(s,e),Id.crossVectors(Bd,mc);let d=this.direction.dot(Id),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;_r.subVectors(this.origin,e);const m=h*this.direction.dot(mc.crossVectors(_r,mc));if(m<0)return null;const g=h*this.direction.dot(Bd.cross(_r));if(g<0||m+g>d)return null;const v=-h*_r.dot(Id);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(e,i,s,l,c,d,h,m,g,v,p,_,y,E,T,M){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,g,v,p,_,y,E,T,M)}set(e,i,s,l,c,d,h,m,g,v,p,_,y,E,T,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=d,S[9]=h,S[13]=m,S[2]=g,S[6]=v,S[10]=p,S[14]=_,S[3]=y,S[7]=E,S[11]=T,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/ao.setFromMatrixColumn(e,0).length(),c=1/ao.setFromMatrixColumn(e,1).length(),d=1/ao.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),g=Math.sin(l),v=Math.cos(c),p=Math.sin(c);if(e.order==="XYZ"){const _=d*v,y=d*p,E=h*v,T=h*p;i[0]=m*v,i[4]=-m*p,i[8]=g,i[1]=y+E*g,i[5]=_-T*g,i[9]=-h*m,i[2]=T-_*g,i[6]=E+y*g,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,y=m*p,E=g*v,T=g*p;i[0]=_+T*h,i[4]=E*h-y,i[8]=d*g,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=y*h-E,i[6]=T+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,y=m*p,E=g*v,T=g*p;i[0]=_-T*h,i[4]=-d*p,i[8]=E+y*h,i[1]=y+E*h,i[5]=d*v,i[9]=T-_*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,y=d*p,E=h*v,T=h*p;i[0]=m*v,i[4]=E*g-y,i[8]=_*g+T,i[1]=m*p,i[5]=T*g+_,i[9]=y*g-E,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,y=d*g,E=h*m,T=h*g;i[0]=m*v,i[4]=T-_*p,i[8]=E*p+y,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=y*p+E,i[10]=_-T*p}else if(e.order==="XZY"){const _=d*m,y=d*g,E=h*m,T=h*g;i[0]=m*v,i[4]=-p,i[8]=g*v,i[1]=_*p+T,i[5]=d*v,i[9]=y*p-E,i[2]=E*p-y,i[6]=h*v,i[10]=T*p+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AM,e,CM)}lookAt(e,i,s){const l=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),xr.crossVectors(s,_i),xr.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),xr.crossVectors(s,_i)),xr.normalize(),gc.crossVectors(_i,xr),l[0]=xr.x,l[4]=gc.x,l[8]=_i.x,l[1]=xr.y,l[5]=gc.y,l[9]=_i.y,l[2]=xr.z,l[6]=gc.z,l[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],m=s[8],g=s[12],v=s[1],p=s[5],_=s[9],y=s[13],E=s[2],T=s[6],M=s[10],S=s[14],L=s[3],D=s[7],w=s[11],P=s[15],F=l[0],R=l[4],B=l[8],N=l[12],C=l[1],H=l[5],ot=l[9],nt=l[13],pt=l[2],ht=l[6],q=l[10],it=l[14],K=l[3],xt=l[7],yt=l[11],kt=l[15];return c[0]=d*F+h*C+m*pt+g*K,c[4]=d*R+h*H+m*ht+g*xt,c[8]=d*B+h*ot+m*q+g*yt,c[12]=d*N+h*nt+m*it+g*kt,c[1]=v*F+p*C+_*pt+y*K,c[5]=v*R+p*H+_*ht+y*xt,c[9]=v*B+p*ot+_*q+y*yt,c[13]=v*N+p*nt+_*it+y*kt,c[2]=E*F+T*C+M*pt+S*K,c[6]=E*R+T*H+M*ht+S*xt,c[10]=E*B+T*ot+M*q+S*yt,c[14]=E*N+T*nt+M*it+S*kt,c[3]=L*F+D*C+w*pt+P*K,c[7]=L*R+D*H+w*ht+P*xt,c[11]=L*B+D*ot+w*q+P*yt,c[15]=L*N+D*nt+w*it+P*kt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],m=e[9],g=e[13],v=e[2],p=e[6],_=e[10],y=e[14],E=e[3],T=e[7],M=e[11],S=e[15];return E*(+c*m*p-l*g*p-c*h*_+s*g*_+l*h*y-s*m*y)+T*(+i*m*y-i*g*_+c*d*_-l*d*y+l*g*v-c*m*v)+M*(+i*g*p-i*h*y-c*d*p+s*d*y+c*h*v-s*g*v)+S*(-l*h*v-i*m*p+i*h*_+l*d*p-s*d*_+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=e[9],_=e[10],y=e[11],E=e[12],T=e[13],M=e[14],S=e[15],L=p*M*g-T*_*g+T*m*y-h*M*y-p*m*S+h*_*S,D=E*_*g-v*M*g-E*m*y+d*M*y+v*m*S-d*_*S,w=v*T*g-E*p*g+E*h*y-d*T*y-v*h*S+d*p*S,P=E*p*m-v*T*m-E*h*_+d*T*_+v*h*M-d*p*M,F=i*L+s*D+l*w+c*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/F;return e[0]=L*R,e[1]=(T*_*c-p*M*c-T*l*y+s*M*y+p*l*S-s*_*S)*R,e[2]=(h*M*c-T*m*c+T*l*g-s*M*g-h*l*S+s*m*S)*R,e[3]=(p*m*c-h*_*c-p*l*g+s*_*g+h*l*y-s*m*y)*R,e[4]=D*R,e[5]=(v*M*c-E*_*c+E*l*y-i*M*y-v*l*S+i*_*S)*R,e[6]=(E*m*c-d*M*c-E*l*g+i*M*g+d*l*S-i*m*S)*R,e[7]=(d*_*c-v*m*c+v*l*g-i*_*g-d*l*y+i*m*y)*R,e[8]=w*R,e[9]=(E*p*c-v*T*c-E*s*y+i*T*y+v*s*S-i*p*S)*R,e[10]=(d*T*c-E*h*c+E*s*g-i*T*g-d*s*S+i*h*S)*R,e[11]=(v*h*c-d*p*c-v*s*g+i*p*g+d*s*y-i*h*y)*R,e[12]=P*R,e[13]=(v*T*l-E*p*l+E*s*_-i*T*_-v*s*M+i*p*M)*R,e[14]=(E*h*l-d*T*l-E*s*m+i*T*m+d*s*M-i*h*M)*R,e[15]=(d*p*l-v*h*l+v*s*m-i*p*m-d*s*_+i*h*_)*R,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,m=e.z,g=c*d,v=c*h;return this.set(g*d+s,g*h-l*m,g*m+l*h,0,g*h+l*m,v*h+s,v*m-l*d,0,g*m-l*h,v*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,g=c+c,v=d+d,p=h+h,_=c*g,y=c*v,E=c*p,T=d*v,M=d*p,S=h*p,L=m*g,D=m*v,w=m*p,P=s.x,F=s.y,R=s.z;return l[0]=(1-(T+S))*P,l[1]=(y+w)*P,l[2]=(E-D)*P,l[3]=0,l[4]=(y-w)*F,l[5]=(1-(_+S))*F,l[6]=(M+L)*F,l[7]=0,l[8]=(E+D)*R,l[9]=(M-L)*R,l[10]=(1-(_+T))*R,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=ao.set(l[0],l[1],l[2]).length();const d=ao.set(l[4],l[5],l[6]).length(),h=ao.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Hi.copy(this);const g=1/c,v=1/d,p=1/h;return Hi.elements[0]*=g,Hi.elements[1]*=g,Hi.elements[2]*=g,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=p,Hi.elements[9]*=p,Hi.elements[10]*=p,i.setFromRotationMatrix(Hi),s.x=c,s.y=d,s.z=h,this}makePerspective(e,i,s,l,c,d,h=Pa){const m=this.elements,g=2*c/(i-e),v=2*c/(s-l),p=(i+e)/(i-e),_=(s+l)/(s-l);let y,E;if(h===Pa)y=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===Vc)y=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=y,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=Pa){const m=this.elements,g=1/(i-e),v=1/(s-l),p=1/(d-c),_=(i+e)*g,y=(s+l)*v;let E,T;if(h===Pa)E=(d+c)*p,T=-2*p;else if(h===Vc)E=c*p,T=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-y,m[2]=0,m[6]=0,m[10]=T,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ao=new at,Hi=new hn,AM=new at(0,0,0),CM=new at(1,1,1),xr=new at,gc=new at,_i=new at,F_=new hn,H_=new Bl;class Fa{constructor(e=0,i=0,s=0,l=Fa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],m=l[1],g=l[5],v=l[9],p=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,c),this._z=0);break;case"ZXY":this._x=Math.asin(_e(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return F_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(F_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return H_.setFromEuler(this),this.setFromQuaternion(H_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fa.DEFAULT_ORDER="XYZ";class Z1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let RM=0;const G_=new at,ro=new Bl,wa=new hn,vc=new at,El=new at,wM=new at,DM=new Bl,V_=new at(1,0,0),k_=new at(0,1,0),X_=new at(0,0,1),q_={type:"added"},UM={type:"removed"},so={type:"childadded",child:null},Fd={type:"childremoved",child:null};class Mi extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mi.DEFAULT_UP.clone();const e=new at,i=new Fa,s=new Bl,l=new at(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new hn},normalMatrix:{value:new pe}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=Mi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Z1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return ro.setFromAxisAngle(e,i),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,i){return ro.setFromAxisAngle(e,i),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(V_,e)}rotateY(e){return this.rotateOnAxis(k_,e)}rotateZ(e){return this.rotateOnAxis(X_,e)}translateOnAxis(e,i){return G_.copy(e).applyQuaternion(this.quaternion),this.position.add(G_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(V_,e)}translateY(e){return this.translateOnAxis(k_,e)}translateZ(e){return this.translateOnAxis(X_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?vc.copy(e):vc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(El,vc,this.up):wa.lookAt(vc,El,this.up),this.quaternion.setFromRotationMatrix(wa),l&&(wa.extractRotation(l.matrixWorld),ro.setFromRotationMatrix(wa),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q_),so.child=e,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(UM),Fd.child=e,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wa.multiply(e.parent.matrixWorld)),e.applyMatrix4(wa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q_),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,wM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,DM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];c(e.shapes,p)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),g=d(e.textures),v=d(e.images),p=d(e.shapes),_=d(e.skeletons),y=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const m=[];for(const g in h){const v=h[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Mi.DEFAULT_UP=new at(0,1,0);Mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gi=new at,Da=new at,Hd=new at,Ua=new at,oo=new at,lo=new at,Y_=new at,Gd=new at,Vd=new at,kd=new at,Xd=new on,qd=new on,Yd=new on;class Xi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Gi.subVectors(e,i),l.cross(Gi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Gi.subVectors(l,i),Da.subVectors(s,i),Hd.subVectors(e,i);const d=Gi.dot(Gi),h=Gi.dot(Da),m=Gi.dot(Hd),g=Da.dot(Da),v=Da.dot(Hd),p=d*g-h*h;if(p===0)return c.set(0,0,0),null;const _=1/p,y=(g*m-h*v)*_,E=(d*v-h*m)*_;return c.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ua)===null?!1:Ua.x>=0&&Ua.y>=0&&Ua.x+Ua.y<=1}static getInterpolation(e,i,s,l,c,d,h,m){return this.getBarycoord(e,i,s,l,Ua)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ua.x),m.addScaledVector(d,Ua.y),m.addScaledVector(h,Ua.z),m)}static getInterpolatedAttribute(e,i,s,l,c,d){return Xd.setScalar(0),qd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(e,i),qd.fromBufferAttribute(e,s),Yd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Xd,c.x),d.addScaledVector(qd,c.y),d.addScaledVector(Yd,c.z),d}static isFrontFacing(e,i,s,l){return Gi.subVectors(s,i),Da.subVectors(e,i),Gi.cross(Da).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Da.subVectors(this.a,this.b),Gi.cross(Da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Xi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Xi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;oo.subVectors(l,s),lo.subVectors(c,s),Gd.subVectors(e,s);const m=oo.dot(Gd),g=lo.dot(Gd);if(m<=0&&g<=0)return i.copy(s);Vd.subVectors(e,l);const v=oo.dot(Vd),p=lo.dot(Vd);if(v>=0&&p<=v)return i.copy(l);const _=m*p-v*g;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(s).addScaledVector(oo,d);kd.subVectors(e,c);const y=oo.dot(kd),E=lo.dot(kd);if(E>=0&&y<=E)return i.copy(c);const T=y*g-m*E;if(T<=0&&g>=0&&E<=0)return h=g/(g-E),i.copy(s).addScaledVector(lo,h);const M=v*E-y*p;if(M<=0&&p-v>=0&&y-E>=0)return Y_.subVectors(c,l),h=(p-v)/(p-v+(y-E)),i.copy(l).addScaledVector(Y_,h);const S=1/(M+T+_);return d=T*S,h=_*S,i.copy(s).addScaledVector(oo,d).addScaledVector(lo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const j1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Wd(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class qe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=s,ze.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=ze.workingColorSpace){if(e=am(e,1),i=_e(i,0,1),s=_e(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Wd(d,c,e+1/3),this.g=Wd(d,c,e),this.b=Wd(d,c,e-1/3)}return ze.toWorkingColorSpace(this,l),this}setStyle(e,i=ni){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ni){const s=j1[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ze.fromWorkingColorSpace(jn.copy(this),e),Math.round(_e(jn.r*255,0,255))*65536+Math.round(_e(jn.g*255,0,255))*256+Math.round(_e(jn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.fromWorkingColorSpace(jn.copy(this),i);const s=jn.r,l=jn.g,c=jn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let m,g;const v=(h+d)/2;if(h===d)m=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case s:m=(l-c)/p+(l<c?6:0);break;case l:m=(c-s)/p+2;break;case c:m=(s-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.fromWorkingColorSpace(jn.copy(this),i),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=ni){ze.fromWorkingColorSpace(jn.copy(this),e);const i=jn.r,s=jn.g,l=jn.b;return e!==ni?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+i,yr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(yr),e.getHSL(_c);const s=Rl(yr.h,_c.h,i),l=Rl(yr.s,_c.s,i),c=Rl(yr.l,_c.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new qe;qe.NAMES=j1;let NM=0;class Yc extends bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=_o,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=fp,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(s.blending=this.blending),this.side!==Cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==cp&&(s.blendSrc=this.blendSrc),this.blendDst!==fp&&(s.blendDst=this.blendDst),this.blendEquation!==os&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==U_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(s.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class K1 extends Yc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fa,this.combine=L1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _n=new at,xc=new Ce;let LM=0;class la{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=N_,this.updateRanges=[],this.gpuType=za,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)xc.fromBufferAttribute(this,i),xc.applyMatrix3(e),this.setXY(i,xc.x,xc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=po(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=po(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=po(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=po(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=po(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),c=ti(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==N_&&(e.usage=this.usage),e}}class Q1 extends la{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class J1 extends la{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class us extends la{constructor(e,i,s){super(new Float32Array(e),i,s)}}let OM=0;const Ni=new hn,Zd=new Mi,uo=new at,xi=new Il,Tl=new Il,Dn=new at;class hs extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y1(e)?J1:Q1)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new pe().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,i,s){return Ni.makeTranslation(e,i,s),this.applyMatrix4(Ni),this}scale(e,i,s){return Ni.makeScale(e,i,s),this.applyMatrix4(Ni),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new us(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Il);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];xi.setFromBufferAttribute(c),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Tl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(xi.min,Tl.min),xi.expandByPoint(Dn),Dn.addVectors(xi.max,Tl.max),xi.expandByPoint(Dn)):(xi.expandByPoint(Tl.min),xi.expandByPoint(Tl.max))}xi.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)Dn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Dn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Dn.fromBufferAttribute(h,g),m&&(uo.fromBufferAttribute(e,g),Dn.add(uo)),l=Math.max(l,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new la(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let B=0;B<s.count;B++)h[B]=new at,m[B]=new at;const g=new at,v=new at,p=new at,_=new Ce,y=new Ce,E=new Ce,T=new at,M=new at;function S(B,N,C){g.fromBufferAttribute(s,B),v.fromBufferAttribute(s,N),p.fromBufferAttribute(s,C),_.fromBufferAttribute(c,B),y.fromBufferAttribute(c,N),E.fromBufferAttribute(c,C),v.sub(g),p.sub(g),y.sub(_),E.sub(_);const H=1/(y.x*E.y-E.x*y.y);isFinite(H)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(p,-y.y).multiplyScalar(H),M.copy(p).multiplyScalar(y.x).addScaledVector(v,-E.x).multiplyScalar(H),h[B].add(T),h[N].add(T),h[C].add(T),m[B].add(M),m[N].add(M),m[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,N=L.length;B<N;++B){const C=L[B],H=C.start,ot=C.count;for(let nt=H,pt=H+ot;nt<pt;nt+=3)S(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const D=new at,w=new at,P=new at,F=new at;function R(B){P.fromBufferAttribute(l,B),F.copy(P);const N=h[B];D.copy(N),D.sub(P.multiplyScalar(P.dot(N))).normalize(),w.crossVectors(F,N);const H=w.dot(m[B])<0?-1:1;d.setXYZW(B,D.x,D.y,D.z,H)}for(let B=0,N=L.length;B<N;++B){const C=L[B],H=C.start,ot=C.count;for(let nt=H,pt=H+ot;nt<pt;nt+=3)R(e.getX(nt+0)),R(e.getX(nt+1)),R(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new la(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new at,c=new at,d=new at,h=new at,m=new at,g=new at,v=new at,p=new at;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),T=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),d.fromBufferAttribute(i,M),v.subVectors(d,c),p.subVectors(l,c),v.cross(p),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,T),g.fromBufferAttribute(s,M),h.add(v),m.add(v),g.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,m.x,m.y,m.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,c),p.subVectors(l,c),v.cross(p),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,m){const g=h.array,v=h.itemSize,p=h.normalized,_=new g.constructor(m.length*v);let y=0,E=0;for(let T=0,M=m.length;T<M;T++){h.isInterleavedBufferAttribute?y=m[T]*h.data.stride+h.offset:y=m[T]*v;for(let S=0;S<v;S++)_[E++]=g[y++]}return new la(_,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new hs,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=e(m,s);i.setAttribute(h,g)}const c=this.morphAttributes;for(const h in c){const m=[],g=c[h];for(let v=0,p=g.length;v<p;v++){const _=g[v],y=e(_,s);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const g=s[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,_=g.length;p<_;p++){const y=g[p];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],p=c[g];for(let _=0,y=p.length;_<y;_++)v.push(p[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const W_=new hn,es=new bM,yc=new sm,Z_=new at,Sc=new at,Mc=new at,Ec=new at,jd=new at,Tc=new at,j_=new at,bc=new at;class oa extends Mi{constructor(e=new hs,i=new K1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Tc.set(0,0,0);for(let m=0,g=c.length;m<g;m++){const v=h[m],p=c[m];v!==0&&(jd.fromBufferAttribute(p,e),d?Tc.addScaledVector(jd,v):Tc.addScaledVector(jd.sub(i),v))}i.add(Tc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(c),es.copy(e.ray).recast(e.near),!(yc.containsPoint(es.origin)===!1&&(es.intersectSphere(yc,Z_)===null||es.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&(W_.copy(c).invert(),es.copy(e.ray).applyMatrix4(W_),!(s.boundingBox!==null&&es.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,es)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,p=c.attributes.normal,_=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=d[M.materialIndex],L=Math.max(M.start,y.start),D=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let w=L,P=D;w<P;w+=3){const F=h.getX(w),R=h.getX(w+1),B=h.getX(w+2);l=Ac(this,S,e,s,g,v,p,F,R,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let M=E,S=T;M<S;M+=3){const L=h.getX(M),D=h.getX(M+1),w=h.getX(M+2);l=Ac(this,d,e,s,g,v,p,L,D,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,T=_.length;E<T;E++){const M=_[E],S=d[M.materialIndex],L=Math.max(M.start,y.start),D=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let w=L,P=D;w<P;w+=3){const F=w,R=w+1,B=w+2;l=Ac(this,S,e,s,g,v,p,F,R,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(m.count,y.start+y.count);for(let M=E,S=T;M<S;M+=3){const L=M,D=M+1,w=M+2;l=Ac(this,d,e,s,g,v,p,L,D,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function zM(r,e,i,s,l,c,d,h){let m;if(e.side===ui?m=s.intersectTriangle(d,c,l,!0,h):m=s.intersectTriangle(l,c,d,e.side===Cr,h),m===null)return null;bc.copy(h),bc.applyMatrix4(r.matrixWorld);const g=i.ray.origin.distanceTo(bc);return g<i.near||g>i.far?null:{distance:g,point:bc.clone(),object:r}}function Ac(r,e,i,s,l,c,d,h,m,g){r.getVertexPosition(h,Sc),r.getVertexPosition(m,Mc),r.getVertexPosition(g,Ec);const v=zM(r,e,i,s,Sc,Mc,Ec,j_);if(v){const p=new at;Xi.getBarycoord(j_,Sc,Mc,Ec,p),l&&(v.uv=Xi.getInterpolatedAttribute(l,h,m,g,p,new Ce)),c&&(v.uv1=Xi.getInterpolatedAttribute(c,h,m,g,p,new Ce)),d&&(v.normal=Xi.getInterpolatedAttribute(d,h,m,g,p,new at),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:m,c:g,normal:new at,materialIndex:0};Xi.getNormal(Sc,Mc,Ec,_.normal),v.face=_,v.barycoord=p}return v}class Fl extends hs{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],g=[],v=[],p=[];let _=0,y=0;E("z","y","x",-1,-1,s,i,e,d,c,0),E("z","y","x",1,-1,s,i,-e,d,c,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new us(g,3)),this.setAttribute("normal",new us(v,3)),this.setAttribute("uv",new us(p,2));function E(T,M,S,L,D,w,P,F,R,B,N){const C=w/R,H=P/B,ot=w/2,nt=P/2,pt=F/2,ht=R+1,q=B+1;let it=0,K=0;const xt=new at;for(let yt=0;yt<q;yt++){const kt=yt*H-nt;for(let se=0;se<ht;se++){const Re=se*C-ot;xt[T]=Re*L,xt[M]=kt*D,xt[S]=pt,g.push(xt.x,xt.y,xt.z),xt[T]=0,xt[M]=0,xt[S]=F>0?1:-1,v.push(xt.x,xt.y,xt.z),p.push(se/R),p.push(1-yt/B),it+=1}}for(let yt=0;yt<B;yt++)for(let kt=0;kt<R;kt++){const se=_+kt+ht*yt,Re=_+kt+ht*(yt+1),O=_+(kt+1)+ht*(yt+1),Z=_+(kt+1)+ht*yt;m.push(se,Re,Z),m.push(Re,O,Z),K+=6}h.addGroup(y,K,N),y+=K,_+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ei(r){const e={};for(let i=0;i<r.length;i++){const s=To(r[i]);for(const l in s)e[l]=s[l]}return e}function PM(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function $1(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const BM={clone:To,merge:ei};var IM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ha extends Yc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IM,this.fragmentShader=FM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=PM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class tx extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Pa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new at,K_=new Ce,Q_=new Ce;class ki extends tx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,i){return this.getViewBounds(e,K_,Q_),i.subVectors(Q_,K_)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Cl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/g,l*=d.width/m,s*=d.height/g}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const co=-90,fo=1;class HM extends Mi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ki(co,fo,e,i);l.layers=this.layers,this.add(l);const c=new ki(co,fo,e,i);c.layers=this.layers,this.add(c);const d=new ki(co,fo,e,i);d.layers=this.layers,this.add(d);const h=new ki(co,fo,e,i);h.layers=this.layers,this.add(h);const m=new ki(co,fo,e,i);m.layers=this.layers,this.add(m);const g=new ki(co,fo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,m]=i;for(const g of i)this.remove(g);if(e===Pa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Vc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,g,v]=this.children,p=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,_,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ex extends kn{constructor(e=[],i=So,s,l,c,d,h,m,g,v){super(e,i,s,l,c,d,h,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class GM extends fs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ex(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ii}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Fl(5,5,5),c=new Ha({name:"CubemapFromEquirect",uniforms:To(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ui,blending:br});c.uniforms.tEquirect.value=i;const d=new oa(l,c),h=i.minFilter;return i.minFilter===Tr&&(i.minFilter=ii),new HM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}class Cc extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VM={type:"move"};class Kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,s),S=this._getHandJoint(g,T);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],_=v.position.distanceTo(p.position),y=.02,E=.005;g.inputState.pinching&&_>y+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=y-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Cc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class kM extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fa,this.environmentIntensity=1,this.environmentRotation=new Fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class J_ extends kn{constructor(e=null,i=1,s=1,l,c,d,h,m,g=Si,v=Si,p,_){super(null,d,h,m,g,v,l,c,p,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qd=new at,XM=new at,qM=new pe;class rs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Qd.subVectors(s,i).cross(XM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Qd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||qM.getNormalMatrix(e),l=this.coplanarPoint(Qd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new sm,Rc=new at;class nx{constructor(e=new rs,i=new rs,s=new rs,l=new rs,c=new rs,d=new rs){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Pa){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],m=l[3],g=l[4],v=l[5],p=l[6],_=l[7],y=l[8],E=l[9],T=l[10],M=l[11],S=l[12],L=l[13],D=l[14],w=l[15];if(s[0].setComponents(m-c,_-g,M-y,w-S).normalize(),s[1].setComponents(m+c,_+g,M+y,w+S).normalize(),s[2].setComponents(m+d,_+v,M+E,w+L).normalize(),s[3].setComponents(m-d,_-v,M-E,w-L).normalize(),s[4].setComponents(m-h,_-p,M-T,w-D).normalize(),i===Pa)s[5].setComponents(m+h,_+p,M+T,w+D).normalize();else if(i===Vc)s[5].setComponents(h,p,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ns.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Rc.x=l.normal.x>0?e.max.x:e.min.x,Rc.y=l.normal.y>0?e.max.y:e.min.y,Rc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ix extends kn{constructor(e,i,s,l,c,d,h,m,g){super(e,i,s,l,c,d,h,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ax extends kn{constructor(e,i,s=cs,l,c,d,h=Si,m=Si,g,v=Ul){if(v!==Ul&&v!==Nl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,d,h,m,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class YM{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let d=1;d<=e;d++)s=this.getPoint(d/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let d;i?d=i:d=e*s[c-1];let h=0,m=c-1,g;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),g=s[l]-d,g<0)h=l+1;else if(g>0)m=l-1;else{m=l;break}if(l=m,s[l]===d)return l/(c-1);const v=s[l],_=s[l+1]-v,y=(d-v)/_;return(l+y)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const d=this.getPoint(l),h=this.getPoint(c),m=i||(d.isVector2?new Ce:new at);return m.copy(h).sub(d).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new at,l=[],c=[],d=[],h=new at,m=new hn;for(let y=0;y<=e;y++){const E=y/e;l[y]=this.getTangentAt(E,new at)}c[0]=new at,d[0]=new at;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),p=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,s.set(1,0,0)),p<=g&&(g=p,s.set(0,1,0)),_<=g&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],h),d[0].crossVectors(l[0],c[0]);for(let y=1;y<=e;y++){if(c[y]=c[y-1].clone(),d[y]=d[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(_e(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(m.makeRotationAxis(h,E))}d[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(_e(c[0].dot(c[e]),-1,1));y/=e,l[0].dot(h.crossVectors(c[0],c[e]))>0&&(y=-y);for(let E=1;E<=e;E++)c[E].applyMatrix4(m.makeRotationAxis(l[E],y*E)),d[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function om(){let r=0,e=0,i=0,s=0;function l(c,d,h,m){r=c,e=h,i=-3*c+3*d-2*h-m,s=2*c-2*d+h+m}return{initCatmullRom:function(c,d,h,m,g){l(d,h,g*(h-c),g*(m-d))},initNonuniformCatmullRom:function(c,d,h,m,g,v,p){let _=(d-c)/g-(h-c)/(g+v)+(h-d)/v,y=(h-d)/v-(m-d)/(v+p)+(m-h)/p;_*=v,y*=v,l(d,h,_,y)},calc:function(c){const d=c*c,h=d*c;return r+e*c+i*d+s*h}}}const wc=new at,Jd=new om,$d=new om,tp=new om;class WM extends YM{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new at){const s=i,l=this.points,c=l.length,d=(c-(this.closed?0:1))*e;let h=Math.floor(d),m=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let g,v;this.closed||h>0?g=l[(h-1)%c]:(wc.subVectors(l[0],l[1]).add(l[0]),g=wc);const p=l[h%c],_=l[(h+1)%c];if(this.closed||h+2<c?v=l[(h+2)%c]:(wc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=wc),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(p),y),T=Math.pow(p.distanceToSquared(_),y),M=Math.pow(_.distanceToSquared(v),y);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),Jd.initNonuniformCatmullRom(g.x,p.x,_.x,v.x,E,T,M),$d.initNonuniformCatmullRom(g.y,p.y,_.y,v.y,E,T,M),tp.initNonuniformCatmullRom(g.z,p.z,_.z,v.z,E,T,M)}else this.curveType==="catmullrom"&&(Jd.initCatmullRom(g.x,p.x,_.x,v.x,this.tension),$d.initCatmullRom(g.y,p.y,_.y,v.y,this.tension),tp.initCatmullRom(g.z,p.z,_.z,v.z,this.tension));return s.set(Jd.calc(m),$d.calc(m),tp.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new at().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Hl extends hs{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),g=h+1,v=m+1,p=e/h,_=i/m,y=[],E=[],T=[],M=[];for(let S=0;S<v;S++){const L=S*_-d;for(let D=0;D<g;D++){const w=D*p-c;E.push(w,-L,0),T.push(0,0,1),M.push(D/h),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let L=0;L<h;L++){const D=L+g*S,w=L+g*(S+1),P=L+1+g*(S+1),F=L+1+g*S;y.push(D,w,F),y.push(w,P,F)}this.setIndex(y),this.setAttribute("position",new us(E,3)),this.setAttribute("normal",new us(T,3)),this.setAttribute("uv",new us(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.width,e.height,e.widthSegments,e.heightSegments)}}class ZM extends Yc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jM extends Yc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $_={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class KM{constructor(e,i,s){const l=this;let c=!1,d=0,h=0,m;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(v){h++,c===!1&&l.onStart!==void 0&&l.onStart(v,d,h),c=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,p){return g.push(v,p),this},this.removeHandler=function(v){const p=g.indexOf(v);return p!==-1&&g.splice(p,2),this},this.getHandler=function(v){for(let p=0,_=g.length;p<_;p+=2){const y=g[p],E=g[p+1];if(y.global&&(y.lastIndex=0),y.test(v))return E}return null}}}const QM=new KM;class lm{constructor(e){this.manager=e!==void 0?e:QM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,c){s.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}lm.DEFAULT_MATERIAL_NAME="__DEFAULT";class JM extends lm{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,d=$_.get(e);if(d!==void 0)return c.manager.itemStart(e),setTimeout(function(){i&&i(d),c.manager.itemEnd(e)},0),d;const h=Ol("img");function m(){v(),$_.add(e,this),i&&i(this),c.manager.itemEnd(e)}function g(p){v(),l&&l(p),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),c.manager.itemStart(e),h.src=e,h}}class $M extends lm{constructor(e){super(e)}load(e,i,s,l){const c=new kn,d=new JM(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},s,l),c}}class rx extends tx{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,d=c+g*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class tE extends ki{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class eE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=t1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=t1();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function t1(){return performance.now()}function e1(r,e,i,s){const l=nE(s);switch(i){case I1:return r*e;case H1:return r*e;case G1:return r*e*2;case V1:return r*e/l.components*l.byteLength;case em:return r*e/l.components*l.byteLength;case k1:return r*e*2/l.components*l.byteLength;case nm:return r*e*2/l.components*l.byteLength;case F1:return r*e*3/l.components*l.byteLength;case Yi:return r*e*4/l.components*l.byteLength;case im:return r*e*4/l.components*l.byteLength;case Oc:case zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tp:case Ap:return Math.max(r,16)*Math.max(e,8)/4;case Ep:case bp:return Math.max(r,8)*Math.max(e,8)/2;case Cp:case Rp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Up:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Np:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Op:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case zp:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bp:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Hp:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Gp:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Vp:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case kp:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Xp:case qp:return Math.ceil(r/4)*Math.ceil(e/4)*16;case X1:case Yp:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Wp:case Zp:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function nE(r){switch(r){case Ia:case z1:return{byteLength:1,components:1};case wl:case P1:case Pl:return{byteLength:2,components:1};case $p:case tm:return{byteLength:2,components:4};case cs:case Jp:case za:return{byteLength:4,components:1};case B1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sx(){let r=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function iE(r){const e=new WeakMap;function i(h,m){const g=h.array,v=h.usage,p=g.byteLength,_=r.createBuffer();r.bindBuffer(m,_),r.bufferData(m,g,v),h.onUploadCallback();let y;if(g instanceof Float32Array)y=r.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=r.SHORT;else if(g instanceof Uint32Array)y=r.UNSIGNED_INT;else if(g instanceof Int32Array)y=r.INT;else if(g instanceof Int8Array)y=r.BYTE;else if(g instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,m,g){const v=m.array,p=m.updateRanges;if(r.bindBuffer(g,h),p.length===0)r.bufferSubData(g,0,v);else{p.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<p.length;y++){const E=p[_],T=p[y];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,p[_]=T)}p.length=_+1;for(let y=0,E=p.length;y<E;y++){const T=p[y];r.bufferSubData(g,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,m),g.version=h.version}}return{get:l,remove:c,update:d}}var aE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rE=`#ifdef USE_ALPHAHASH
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
#endif`,sE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cE=`#ifdef USE_AOMAP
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
#endif`,fE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hE=`#ifdef USE_BATCHING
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
#endif`,dE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vE=`#ifdef USE_IRIDESCENCE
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
#endif`,_E=`#ifdef USE_BUMPMAP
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
#endif`,xE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ME=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,TE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,AE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,CE=`#define PI 3.141592653589793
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
} // validated`,RE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wE=`vec3 transformedNormal = objectNormal;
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
#endif`,DE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OE="gl_FragColor = linearToOutputTexel( gl_FragColor );",zE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PE=`#ifdef USE_ENVMAP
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
#endif`,BE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,FE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HE=`#ifdef USE_ENVMAP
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
#endif`,GE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qE=`#ifdef USE_GRADIENTMAP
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
}`,YE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jE=`uniform bool receiveShadow;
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
#endif`,KE=`#ifdef USE_ENVMAP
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
#endif`,QE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eT=`PhysicalMaterial material;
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
#endif`,nT=`struct PhysicalMaterial {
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
}`,iT=`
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
#endif`,aT=`#if defined( RE_IndirectDiffuse )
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
#endif`,rT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dT=`#if defined( USE_POINTS_UV )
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
#endif`,pT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_T=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xT=`#ifdef USE_MORPHTARGETS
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
#endif`,yT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ST=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ET=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AT=`#ifdef USE_NORMALMAP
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
#endif`,CT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VT=`float getShadowMask() {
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
}`,kT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XT=`#ifdef USE_SKINNING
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
#endif`,qT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YT=`#ifdef USE_SKINNING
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
#endif`,WT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QT=`#ifdef USE_TRANSMISSION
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
#endif`,JT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ab=`uniform sampler2D t2D;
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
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
}`,cb=`#if DEPTH_PACKING == 3200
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
}`,fb=`#define DISTANCE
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
}`,hb=`#define DISTANCE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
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
}`,gb=`uniform vec3 diffuse;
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
}`,vb=`#include <common>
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
}`,_b=`uniform vec3 diffuse;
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
}`,xb=`#define LAMBERT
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
}`,yb=`#define LAMBERT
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
}`,Sb=`#define MATCAP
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
}`,Mb=`#define MATCAP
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
}`,Eb=`#define NORMAL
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
}`,Tb=`#define NORMAL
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
}`,bb=`#define PHONG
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
}`,Ab=`#define PHONG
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
}`,Cb=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Ub=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Lb=`#include <common>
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
}`,Ob=`uniform vec3 color;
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
}`,zb=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:aE,alphahash_pars_fragment:rE,alphamap_fragment:sE,alphamap_pars_fragment:oE,alphatest_fragment:lE,alphatest_pars_fragment:uE,aomap_fragment:cE,aomap_pars_fragment:fE,batching_pars_vertex:hE,batching_vertex:dE,begin_vertex:pE,beginnormal_vertex:mE,bsdfs:gE,iridescence_fragment:vE,bumpmap_pars_fragment:_E,clipping_planes_fragment:xE,clipping_planes_pars_fragment:yE,clipping_planes_pars_vertex:SE,clipping_planes_vertex:ME,color_fragment:EE,color_pars_fragment:TE,color_pars_vertex:bE,color_vertex:AE,common:CE,cube_uv_reflection_fragment:RE,defaultnormal_vertex:wE,displacementmap_pars_vertex:DE,displacementmap_vertex:UE,emissivemap_fragment:NE,emissivemap_pars_fragment:LE,colorspace_fragment:OE,colorspace_pars_fragment:zE,envmap_fragment:PE,envmap_common_pars_fragment:BE,envmap_pars_fragment:IE,envmap_pars_vertex:FE,envmap_physical_pars_fragment:KE,envmap_vertex:HE,fog_vertex:GE,fog_pars_vertex:VE,fog_fragment:kE,fog_pars_fragment:XE,gradientmap_pars_fragment:qE,lightmap_pars_fragment:YE,lights_lambert_fragment:WE,lights_lambert_pars_fragment:ZE,lights_pars_begin:jE,lights_toon_fragment:QE,lights_toon_pars_fragment:JE,lights_phong_fragment:$E,lights_phong_pars_fragment:tT,lights_physical_fragment:eT,lights_physical_pars_fragment:nT,lights_fragment_begin:iT,lights_fragment_maps:aT,lights_fragment_end:rT,logdepthbuf_fragment:sT,logdepthbuf_pars_fragment:oT,logdepthbuf_pars_vertex:lT,logdepthbuf_vertex:uT,map_fragment:cT,map_pars_fragment:fT,map_particle_fragment:hT,map_particle_pars_fragment:dT,metalnessmap_fragment:pT,metalnessmap_pars_fragment:mT,morphinstance_vertex:gT,morphcolor_vertex:vT,morphnormal_vertex:_T,morphtarget_pars_vertex:xT,morphtarget_vertex:yT,normal_fragment_begin:ST,normal_fragment_maps:MT,normal_pars_fragment:ET,normal_pars_vertex:TT,normal_vertex:bT,normalmap_pars_fragment:AT,clearcoat_normal_fragment_begin:CT,clearcoat_normal_fragment_maps:RT,clearcoat_pars_fragment:wT,iridescence_pars_fragment:DT,opaque_fragment:UT,packing:NT,premultiplied_alpha_fragment:LT,project_vertex:OT,dithering_fragment:zT,dithering_pars_fragment:PT,roughnessmap_fragment:BT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:FT,shadowmap_pars_vertex:HT,shadowmap_vertex:GT,shadowmask_pars_fragment:VT,skinbase_vertex:kT,skinning_pars_vertex:XT,skinning_vertex:qT,skinnormal_vertex:YT,specularmap_fragment:WT,specularmap_pars_fragment:ZT,tonemapping_fragment:jT,tonemapping_pars_fragment:KT,transmission_fragment:QT,transmission_pars_fragment:JT,uv_pars_fragment:$T,uv_pars_vertex:tb,uv_vertex:eb,worldpos_vertex:nb,background_vert:ib,background_frag:ab,backgroundCube_vert:rb,backgroundCube_frag:sb,cube_vert:ob,cube_frag:lb,depth_vert:ub,depth_frag:cb,distanceRGBA_vert:fb,distanceRGBA_frag:hb,equirect_vert:db,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:vb,meshbasic_frag:_b,meshlambert_vert:xb,meshlambert_frag:yb,meshmatcap_vert:Sb,meshmatcap_frag:Mb,meshnormal_vert:Eb,meshnormal_frag:Tb,meshphong_vert:bb,meshphong_frag:Ab,meshphysical_vert:Cb,meshphysical_frag:Rb,meshtoon_vert:wb,meshtoon_frag:Db,points_vert:Ub,points_frag:Nb,shadow_vert:Lb,shadow_frag:Ob,sprite_vert:zb,sprite_frag:Pb},Ot={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},sa={basic:{uniforms:ei([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:ei([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new qe(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:ei([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:ei([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:ei([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new qe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:ei([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:ei([Ot.points,Ot.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:ei([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:ei([Ot.common,Ot.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:ei([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:ei([Ot.sprite,Ot.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:ei([Ot.common,Ot.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:ei([Ot.lights,Ot.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};sa.physical={uniforms:ei([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Dc={r:0,b:0,g:0},is=new Fa,Bb=new hn;function Ib(r,e,i,s,l,c,d){const h=new qe(0);let m=c===!0?0:1,g,v,p=null,_=0,y=null;function E(D){let w=D.isScene===!0?D.background:null;return w&&w.isTexture&&(w=(D.backgroundBlurriness>0?i:e).get(w)),w}function T(D){let w=!1;const P=E(D);P===null?S(h,m):P&&P.isColor&&(S(P,1),w=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(D,w){const P=E(w);P&&(P.isCubeTexture||P.mapping===qc)?(v===void 0&&(v=new oa(new Fl(1,1,1),new Ha({name:"BackgroundCubeMaterial",uniforms:To(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),is.copy(w.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),v.material.uniforms.envMap.value=P,v.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(is)),v.material.toneMapped=ze.getTransfer(P.colorSpace)!==Xe,(p!==P||_!==P.version||y!==r.toneMapping)&&(v.material.needsUpdate=!0,p=P,_=P.version,y=r.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):P&&P.isTexture&&(g===void 0&&(g=new oa(new Hl(2,2),new Ha({name:"BackgroundMaterial",uniforms:To(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=P,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=ze.getTransfer(P.colorSpace)!==Xe,P.matrixAutoUpdate===!0&&P.updateMatrix(),g.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||_!==P.version||y!==r.toneMapping)&&(g.material.needsUpdate=!0,p=P,_=P.version,y=r.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function S(D,w){D.getRGB(Dc,$1(r)),s.buffers.color.setClear(Dc.r,Dc.g,Dc.b,w,d)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,w=1){h.set(D),m=w,S(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(D){m=D,S(h,m)},render:T,addToRenderList:M,dispose:L}}function Fb(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,d=!1;function h(C,H,ot,nt,pt){let ht=!1;const q=p(nt,ot,H);c!==q&&(c=q,g(c.object)),ht=y(C,nt,ot,pt),ht&&E(C,nt,ot,pt),pt!==null&&e.update(pt,r.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,w(C,H,ot,nt),pt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function m(){return r.createVertexArray()}function g(C){return r.bindVertexArray(C)}function v(C){return r.deleteVertexArray(C)}function p(C,H,ot){const nt=ot.wireframe===!0;let pt=s[C.id];pt===void 0&&(pt={},s[C.id]=pt);let ht=pt[H.id];ht===void 0&&(ht={},pt[H.id]=ht);let q=ht[nt];return q===void 0&&(q=_(m()),ht[nt]=q),q}function _(C){const H=[],ot=[],nt=[];for(let pt=0;pt<i;pt++)H[pt]=0,ot[pt]=0,nt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ot,attributeDivisors:nt,object:C,attributes:{},index:null}}function y(C,H,ot,nt){const pt=c.attributes,ht=H.attributes;let q=0;const it=ot.getAttributes();for(const K in it)if(it[K].location>=0){const yt=pt[K];let kt=ht[K];if(kt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(kt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(kt=C.instanceColor)),yt===void 0||yt.attribute!==kt||kt&&yt.data!==kt.data)return!0;q++}return c.attributesNum!==q||c.index!==nt}function E(C,H,ot,nt){const pt={},ht=H.attributes;let q=0;const it=ot.getAttributes();for(const K in it)if(it[K].location>=0){let yt=ht[K];yt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor));const kt={};kt.attribute=yt,yt&&yt.data&&(kt.data=yt.data),pt[K]=kt,q++}c.attributes=pt,c.attributesNum=q,c.index=nt}function T(){const C=c.newAttributes;for(let H=0,ot=C.length;H<ot;H++)C[H]=0}function M(C){S(C,0)}function S(C,H){const ot=c.newAttributes,nt=c.enabledAttributes,pt=c.attributeDivisors;ot[C]=1,nt[C]===0&&(r.enableVertexAttribArray(C),nt[C]=1),pt[C]!==H&&(r.vertexAttribDivisor(C,H),pt[C]=H)}function L(){const C=c.newAttributes,H=c.enabledAttributes;for(let ot=0,nt=H.length;ot<nt;ot++)H[ot]!==C[ot]&&(r.disableVertexAttribArray(ot),H[ot]=0)}function D(C,H,ot,nt,pt,ht,q){q===!0?r.vertexAttribIPointer(C,H,ot,pt,ht):r.vertexAttribPointer(C,H,ot,nt,pt,ht)}function w(C,H,ot,nt){T();const pt=nt.attributes,ht=ot.getAttributes(),q=H.defaultAttributeValues;for(const it in ht){const K=ht[it];if(K.location>=0){let xt=pt[it];if(xt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const yt=xt.normalized,kt=xt.itemSize,se=e.get(xt);if(se===void 0)continue;const Re=se.buffer,O=se.type,Z=se.bytesPerElement,mt=O===r.INT||O===r.UNSIGNED_INT||xt.gpuType===Jp;if(xt.isInterleavedBufferAttribute){const ut=xt.data,bt=ut.stride,qt=xt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ut=0;Ut<K.locationSize;Ut++)S(K.location+Ut,ut.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ut=0;Ut<K.locationSize;Ut++)M(K.location+Ut);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let Ut=0;Ut<K.locationSize;Ut++)D(K.location+Ut,kt/K.locationSize,O,yt,bt*Z,(qt+kt/K.locationSize*Ut)*Z,mt)}else{if(xt.isInstancedBufferAttribute){for(let ut=0;ut<K.locationSize;ut++)S(K.location+ut,xt.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ut=0;ut<K.locationSize;ut++)M(K.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let ut=0;ut<K.locationSize;ut++)D(K.location+ut,kt/K.locationSize,O,yt,kt*Z,kt/K.locationSize*ut*Z,mt)}}else if(q!==void 0){const yt=q[it];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(K.location,yt);break;case 3:r.vertexAttrib3fv(K.location,yt);break;case 4:r.vertexAttrib4fv(K.location,yt);break;default:r.vertexAttrib1fv(K.location,yt)}}}}L()}function P(){B();for(const C in s){const H=s[C];for(const ot in H){const nt=H[ot];for(const pt in nt)v(nt[pt].object),delete nt[pt];delete H[ot]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const ot in H){const nt=H[ot];for(const pt in nt)v(nt[pt].object),delete nt[pt];delete H[ot]}delete s[C.id]}function R(C){for(const H in s){const ot=s[H];if(ot[C.id]===void 0)continue;const nt=ot[C.id];for(const pt in nt)v(nt[pt].object),delete nt[pt];delete ot[C.id]}}function B(){N(),d=!0,c!==l&&(c=l,g(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfProgram:R,initAttributes:T,enableAttribute:M,disableUnusedAttributes:L}}function Hb(r,e,i){let s;function l(g){s=g}function c(g,v){r.drawArrays(s,g,v),i.update(v,s,1)}function d(g,v,p){p!==0&&(r.drawArraysInstanced(s,g,v,p),i.update(v,s,p))}function h(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let y=0;for(let E=0;E<p;E++)y+=v[E];i.update(y,s,1)}function m(g,v,p,_){if(p===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<g.length;E++)d(g[E],v[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(s,g,0,v,0,_,0,p);let E=0;for(let T=0;T<p;T++)E+=v[T]*_[T];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Gb(r,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(R){return!(R!==Yi&&s.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(R){const B=R===Pl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ia&&s.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==za&&!B)}function m(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=E>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:w,vertexTextures:P,maxSamples:F}}function Vb(r){const e=this;let i=null,s=0,l=!1,c=!1;const d=new rs,h=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const y=p.length!==0||_||s!==0||l;return l=_,s=p.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(p,_){i=v(p,_,0)},this.setState=function(p,_,y){const E=p.clippingPlanes,T=p.clipIntersection,M=p.clipShadows,S=r.get(p);if(!l||E===null||E.length===0||c&&!M)c?v(null):g();else{const L=c?0:s,D=L*4;let w=S.clippingState||null;m.value=w,w=v(E,_,D,y);for(let P=0;P!==D;++P)w[P]=i[P];S.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,_,y,E){const T=p!==null?p.length:0;let M=null;if(T!==0){if(M=m.value,E!==!0||M===null){const S=y+T*4,L=_.matrixWorldInverse;h.getNormalMatrix(L),(M===null||M.length<S)&&(M=new Float32Array(S));for(let D=0,w=y;D!==T;++D,w+=4)d.copy(p[D]).applyMatrix4(L,h),d.normal.toArray(M,w),M[w+3]=d.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function kb(r){let e=new WeakMap;function i(d,h){return h===xp?d.mapping=So:h===yp&&(d.mapping=Mo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===xp||h===yp)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new GM(m.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const mo=4,n1=[.125,.215,.35,.446,.526,.582],ls=20,ep=new rx,i1=new qe;let np=null,ip=0,ap=0,rp=!1;const ss=(1+Math.sqrt(5))/2,ho=1/ss,a1=[new at(-ss,ho,0),new at(ss,ho,0),new at(-ho,0,ss),new at(ho,0,ss),new at(0,ss,-ho),new at(0,ss,ho),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],Xb=new at;class r1{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=Xb}=c;np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),rp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(np,ip,ap),this._renderer.xr.enabled=rp,e.scissorTest=!1,Uc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===So||e.mapping===Mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),rp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Pl,format:Yi,colorSpace:Eo,depthBuffer:!1},l=s1(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s1(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qb(c)),this._blurMaterial=Yb(c,e,i)}return l}_compileMaterial(e){const i=new oa(this._lodPlanes[0],e);this._renderer.compile(i,ep)}_sceneToCubeUV(e,i,s,l,c){const m=new ki(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,y=p.toneMapping;p.getClearColor(i1),p.toneMapping=Ar,p.autoClear=!1;const E=new K1({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),T=new oa(new Fl,E);let M=!1;const S=e.background;S?S.isColor&&(E.color.copy(S),e.background=null,M=!0):(E.color.copy(i1),M=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(m.up.set(0,g[L],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[L],c.y,c.z)):D===1?(m.up.set(0,0,g[L]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[L],c.z)):(m.up.set(0,g[L],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[L]));const w=this._cubeSize;Uc(l,D*w,L>2?w:0,w,w),p.setRenderTarget(l),M&&p.render(T,m),p.render(e,m)}T.geometry.dispose(),T.material.dispose(),p.toneMapping=y,p.autoClear=_,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===So||e.mapping===Mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o1());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new oa(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;Uc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,ep)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=a1[(l-c-1)%a1.length];this._blur(e,c-1,c,d,h)}i.autoClear=s}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new oa(this._lodPlanes[l],g),_=g.uniforms,y=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*ls-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):ls;M>ls&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ls}`);const S=[];let L=0;for(let R=0;R<ls;++R){const B=R/T,N=Math.exp(-B*B/2);S.push(N),R===0?L+=N:R<M&&(L+=2*N)}for(let R=0;R<S.length;R++)S[R]=S[R]/L;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:D}=this;_.dTheta.value=E,_.mipInt.value=D-s;const w=this._sizeLods[l],P=3*w*(l>D-mo?l-D+mo:0),F=4*(this._cubeSize-w);Uc(i,P,F,3*w,2*w),m.setRenderTarget(i),m.render(p,ep)}}function qb(r){const e=[],i=[],s=[];let l=r;const c=r-mo+1+n1.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>r-mo?m=n1[d-r+mo-1]:d===0&&(m=0),s.push(m);const g=1/(h-2),v=-g,p=1+g,_=[v,v,p,v,p,p,v,v,p,p,v,p],y=6,E=6,T=3,M=2,S=1,L=new Float32Array(T*E*y),D=new Float32Array(M*E*y),w=new Float32Array(S*E*y);for(let F=0;F<y;F++){const R=F%3*2/3-1,B=F>2?0:-1,N=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];L.set(N,T*E*F),D.set(_,M*E*F);const C=[F,F,F,F,F,F];w.set(C,S*E*F)}const P=new hs;P.setAttribute("position",new la(L,T)),P.setAttribute("uv",new la(D,M)),P.setAttribute("faceIndex",new la(w,S)),e.push(P),l>mo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function s1(r,e,i){const s=new fs(r,e,i);return s.texture.mapping=qc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Uc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function Yb(r,e,i){const s=new Float32Array(ls),l=new at(0,1,0);return new Ha({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:um(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function o1(){return new Ha({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:um(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function l1(){return new Ha({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function um(){return`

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
	`}function Wb(r){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,g=m===xp||m===yp,v=m===So||m===Mo;if(g||v){let p=e.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new r1(r)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new r1(r)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function l(h){let m=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&m++;return m===g}function c(h){const m=h.target;m.removeEventListener("dispose",c);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Zb(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Fc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function jb(r,e,i,s){const l={},c=new WeakMap;function d(p){const _=p.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",d),delete l[_.id];const y=c.get(_);y&&(e.remove(y),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(p,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(p){const _=p.attributes;for(const y in _)e.update(_[y],r.ARRAY_BUFFER)}function g(p){const _=[],y=p.index,E=p.attributes.position;let T=0;if(y!==null){const L=y.array;T=y.version;for(let D=0,w=L.length;D<w;D+=3){const P=L[D+0],F=L[D+1],R=L[D+2];_.push(P,F,F,R,R,P)}}else if(E!==void 0){const L=E.array;T=E.version;for(let D=0,w=L.length/3-1;D<w;D+=3){const P=D+0,F=D+1,R=D+2;_.push(P,F,F,R,R,P)}}else return;const M=new(Y1(_)?J1:Q1)(_,1);M.version=T;const S=c.get(p);S&&e.remove(S),c.set(p,M)}function v(p){const _=c.get(p);if(_){const y=p.index;y!==null&&_.version<y.version&&g(p)}else g(p);return c.get(p)}return{get:h,update:m,getWireframeAttribute:v}}function Kb(r,e,i){let s;function l(_){s=_}let c,d;function h(_){c=_.type,d=_.bytesPerElement}function m(_,y){r.drawElements(s,y,c,_*d),i.update(y,s,1)}function g(_,y,E){E!==0&&(r.drawElementsInstanced(s,y,c,_*d,E),i.update(y,s,E))}function v(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,_,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,s,1)}function p(_,y,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)g(_[S]/d,y[S],T[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,c,_,0,T,0,E);let S=0;for(let L=0;L<E;L++)S+=y[L]*T[L];i.update(S,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function Qb(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Jb(r,e,i){const s=new WeakMap,l=new on;function c(d,h,m){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==p){let C=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),M===!0&&(w=3);let P=h.attributes.position.count*w,F=1;P>e.maxTextureSize&&(F=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*F*4*p),B=new W1(R,P,F,p);B.type=za,B.needsUpdate=!0;const N=w*4;for(let H=0;H<p;H++){const ot=S[H],nt=L[H],pt=D[H],ht=P*F*4*H;for(let q=0;q<ot.count;q++){const it=q*N;E===!0&&(l.fromBufferAttribute(ot,q),R[ht+it+0]=l.x,R[ht+it+1]=l.y,R[ht+it+2]=l.z,R[ht+it+3]=0),T===!0&&(l.fromBufferAttribute(nt,q),R[ht+it+4]=l.x,R[ht+it+5]=l.y,R[ht+it+6]=l.z,R[ht+it+7]=0),M===!0&&(l.fromBufferAttribute(pt,q),R[ht+it+8]=l.x,R[ht+it+9]=l.y,R[ht+it+10]=l.z,R[ht+it+11]=pt.itemSize===4?l.w:1)}}_={count:p,texture:B,size:new Ce(P,F)},s.set(h,_),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let E=0;for(let M=0;M<g.length;M++)E+=g[M];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",T),m.getUniforms().setValue(r,"morphTargetInfluences",g)}m.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function $b(r,e,i,s){let l=new WeakMap;function c(m){const g=s.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==g&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return p}function d(){l=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:d}}const ox=new kn,u1=new ax(1,1),lx=new W1,ux=new EM,cx=new ex,c1=[],f1=[],h1=new Float32Array(16),d1=new Float32Array(9),p1=new Float32Array(4);function Co(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let c=c1[l];if(c===void 0&&(c=new Float32Array(l),c1[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,r[d].toArray(c,h)}return c}function Mn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function En(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Wc(r,e){let i=f1[e];i===void 0&&(i=new Int32Array(e),f1[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function tA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function eA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;r.uniform2fv(this.addr,e),En(i,e)}}function nA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;r.uniform3fv(this.addr,e),En(i,e)}}function iA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;r.uniform4fv(this.addr,e),En(i,e)}}function aA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;p1.set(s),r.uniformMatrix2fv(this.addr,!1,p1),En(i,s)}}function rA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;d1.set(s),r.uniformMatrix3fv(this.addr,!1,d1),En(i,s)}}function sA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;h1.set(s),r.uniformMatrix4fv(this.addr,!1,h1),En(i,s)}}function oA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function lA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;r.uniform2iv(this.addr,e),En(i,e)}}function uA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;r.uniform3iv(this.addr,e),En(i,e)}}function cA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;r.uniform4iv(this.addr,e),En(i,e)}}function fA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function hA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;r.uniform2uiv(this.addr,e),En(i,e)}}function dA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;r.uniform3uiv(this.addr,e),En(i,e)}}function pA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;r.uniform4uiv(this.addr,e),En(i,e)}}function mA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(u1.compareFunction=q1,c=u1):c=ox,i.setTexture2D(e||c,l)}function gA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ux,l)}function vA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||cx,l)}function _A(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||lx,l)}function xA(r){switch(r){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return rA;case 35676:return sA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return uA;case 35669:case 35673:return cA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}function yA(r,e){r.uniform1fv(this.addr,e)}function SA(r,e){const i=Co(e,this.size,2);r.uniform2fv(this.addr,i)}function MA(r,e){const i=Co(e,this.size,3);r.uniform3fv(this.addr,i)}function EA(r,e){const i=Co(e,this.size,4);r.uniform4fv(this.addr,i)}function TA(r,e){const i=Co(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function bA(r,e){const i=Co(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function AA(r,e){const i=Co(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function CA(r,e){r.uniform1iv(this.addr,e)}function RA(r,e){r.uniform2iv(this.addr,e)}function wA(r,e){r.uniform3iv(this.addr,e)}function DA(r,e){r.uniform4iv(this.addr,e)}function UA(r,e){r.uniform1uiv(this.addr,e)}function NA(r,e){r.uniform2uiv(this.addr,e)}function LA(r,e){r.uniform3uiv(this.addr,e)}function OA(r,e){r.uniform4uiv(this.addr,e)}function zA(r,e,i){const s=this.cache,l=e.length,c=Wc(i,l);Mn(s,c)||(r.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||ox,c[d])}function PA(r,e,i){const s=this.cache,l=e.length,c=Wc(i,l);Mn(s,c)||(r.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||ux,c[d])}function BA(r,e,i){const s=this.cache,l=e.length,c=Wc(i,l);Mn(s,c)||(r.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||cx,c[d])}function IA(r,e,i){const s=this.cache,l=e.length,c=Wc(i,l);Mn(s,c)||(r.uniform1iv(this.addr,c),En(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||lx,c[d])}function FA(r){switch(r){case 5126:return yA;case 35664:return SA;case 35665:return MA;case 35666:return EA;case 35674:return TA;case 35675:return bA;case 35676:return AA;case 5124:case 35670:return CA;case 35667:case 35671:return RA;case 35668:case 35672:return wA;case 35669:case 35673:return DA;case 5125:return UA;case 36294:return NA;case 36295:return LA;case 36296:return OA;case 35678:case 36198:case 36298:case 36306:case 35682:return zA;case 35679:case 36299:case 36307:return PA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return IA}}class HA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=xA(i.type)}}class GA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=FA(i.type)}}class VA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const sp=/(\w+)(\])?(\[|\.)?/g;function m1(r,e){r.seq.push(e),r.map[e.id]=e}function kA(r,e,i){const s=r.name,l=s.length;for(sp.lastIndex=0;;){const c=sp.exec(s),d=sp.lastIndex;let h=c[1];const m=c[2]==="]",g=c[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){m1(i,g===void 0?new HA(h,r,e):new GA(h,r,e));break}else{let p=i.map[h];p===void 0&&(p=new VA(h),m1(i,p)),i=p}}}class Hc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);kA(c,d,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function g1(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const XA=37297;let qA=0;function YA(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const v1=new pe;function WA(r){ze._getMatrix(v1,ze.workingColorSpace,r);const e=`mat3( ${v1.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(r)){case Gc:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function _1(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+YA(r.getShaderSource(e),d)}else return l}function ZA(r,e){const i=WA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function jA(r,e){let i;switch(e){case L2:i="Linear";break;case O2:i="Reinhard";break;case z2:i="Cineon";break;case P2:i="ACESFilmic";break;case I2:i="AgX";break;case F2:i="Neutral";break;case B2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nc=new at;function KA(){ze.getLuminanceCoefficients(Nc);const r=Nc.x.toFixed(4),e=Nc.y.toFixed(4),i=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function JA(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function $A(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(e,l),d=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:r.getAttribLocation(e,d),locationSize:h}}return i}function Al(r){return r!==""}function x1(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function y1(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function jp(r){return r.replace(t3,n3)}const e3=new Map;function n3(r,e){let i=me[e];if(i===void 0){const s=e3.get(e);if(s!==void 0)i=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return jp(i)}const i3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(r){return r.replace(i3,a3)}function a3(r,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function M1(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function r3(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===N1?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===h2?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Na&&(e="SHADOWMAP_TYPE_VSM"),e}function s3(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case So:case Mo:e="ENVMAP_TYPE_CUBE";break;case qc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o3(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Mo:e="ENVMAP_MODE_REFRACTION";break}return e}function l3(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case L1:e="ENVMAP_BLENDING_MULTIPLY";break;case U2:e="ENVMAP_BLENDING_MIX";break;case N2:e="ENVMAP_BLENDING_ADD";break}return e}function u3(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function c3(r,e,i,s){const l=r.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=r3(i),g=s3(i),v=o3(i),p=l3(i),_=u3(i),y=QA(i),E=JA(c),T=l.createProgram();let M,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),S.length>0&&(S+=`
`)):(M=[M1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),S=[M1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ar?"#define TONE_MAPPING":"",i.toneMapping!==Ar?me.tonemapping_pars_fragment:"",i.toneMapping!==Ar?jA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,ZA("linearToOutputTexel",i.outputColorSpace),KA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Al).join(`
`)),d=jp(d),d=x1(d,i),d=y1(d,i),h=jp(h),h=x1(h,i),h=y1(h,i),d=S1(d),h=S1(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===L_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===L_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=L+M+d,w=L+S+h,P=g1(l,l.VERTEX_SHADER,D),F=g1(l,l.FRAGMENT_SHADER,w);l.attachShader(T,P),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function R(H){if(r.debug.checkShaderErrors){const ot=l.getProgramInfoLog(T).trim(),nt=l.getShaderInfoLog(P).trim(),pt=l.getShaderInfoLog(F).trim();let ht=!0,q=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ht=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,P,F);else{const it=_1(l,P,"vertex"),K=_1(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ot+`
`+it+`
`+K)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(nt===""||pt==="")&&(q=!1);q&&(H.diagnostics={runnable:ht,programLog:ot,vertexShader:{log:nt,prefix:M},fragmentShader:{log:pt,prefix:S}})}l.deleteShader(P),l.deleteShader(F),B=new Hc(l,T),N=$A(l,T)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let N;this.getAttributes=function(){return N===void 0&&R(this),N};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,XA)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=qA++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=P,this.fragmentShader=F,this}let f3=0;class h3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new d3(e),i.set(e,s)),s}}class d3{constructor(e){this.id=f3++,this.code=e,this.usedTimes=0}}function p3(r,e,i,s,l,c,d){const h=new Z1,m=new h3,g=new Set,v=[],p=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return g.add(N),N===0?"uv":`uv${N}`}function M(N,C,H,ot,nt){const pt=ot.fog,ht=nt.geometry,q=N.isMeshStandardMaterial?ot.environment:null,it=(N.isMeshStandardMaterial?i:e).get(N.envMap||q),K=it&&it.mapping===qc?it.image.height:null,xt=E[N.type];N.precision!==null&&(y=l.getMaxPrecision(N.precision),y!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",y,"instead."));const yt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,kt=yt!==void 0?yt.length:0;let se=0;ht.morphAttributes.position!==void 0&&(se=1),ht.morphAttributes.normal!==void 0&&(se=2),ht.morphAttributes.color!==void 0&&(se=3);let Re,O,Z,mt;if(xt){const we=sa[xt];Re=we.vertexShader,O=we.fragmentShader}else Re=N.vertexShader,O=N.fragmentShader,m.update(N),Z=m.getVertexShaderID(N),mt=m.getFragmentShaderID(N);const ut=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),qt=nt.isInstancedMesh===!0,Ut=nt.isBatchedMesh===!0,Ct=!!N.map,Ht=!!N.matcap,le=!!it,V=!!N.aoMap,xn=!!N.lightMap,ue=!!N.bumpMap,te=!!N.normalMap,wt=!!N.displacementMap,Ee=!!N.emissiveMap,Zt=!!N.metalnessMap,z=!!N.roughnessMap,A=N.anisotropy>0,tt=N.clearcoat>0,gt=N.dispersion>0,_t=N.iridescence>0,dt=N.sheen>0,jt=N.transmission>0,zt=A&&!!N.anisotropyMap,Bt=tt&&!!N.clearcoatMap,xe=tt&&!!N.clearcoatNormalMap,Mt=tt&&!!N.clearcoatRoughnessMap,Xt=_t&&!!N.iridescenceMap,ne=_t&&!!N.iridescenceThicknessMap,ae=dt&&!!N.sheenColorMap,Vt=dt&&!!N.sheenRoughnessMap,ve=!!N.specularMap,fe=!!N.specularColorMap,Ve=!!N.specularIntensityMap,k=jt&&!!N.transmissionMap,It=jt&&!!N.thicknessMap,lt=!!N.gradientMap,vt=!!N.alphaMap,Pt=N.alphaTest>0,Ft=!!N.alphaHash,ce=!!N.extensions;let nn=Ar;N.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(nn=r.toneMapping);const Tn={shaderID:xt,shaderType:N.type,shaderName:N.name,vertexShader:Re,fragmentShader:O,defines:N.defines,customVertexShaderID:Z,customFragmentShaderID:mt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:y,batching:Ut,batchingColor:Ut&&nt._colorsTexture!==null,instancing:qt,instancingColor:qt&&nt.instanceColor!==null,instancingMorph:qt&&nt.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ut===null?r.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Eo,alphaToCoverage:!!N.alphaToCoverage,map:Ct,matcap:Ht,envMap:le,envMapMode:le&&it.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:xn,bumpMap:ue,normalMap:te,displacementMap:_&&wt,emissiveMap:Ee,normalMapObjectSpace:te&&N.normalMapType===X2,normalMapTangentSpace:te&&N.normalMapType===k2,metalnessMap:Zt,roughnessMap:z,anisotropy:A,anisotropyMap:zt,clearcoat:tt,clearcoatMap:Bt,clearcoatNormalMap:xe,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:_t,iridescenceMap:Xt,iridescenceThicknessMap:ne,sheen:dt,sheenColorMap:ae,sheenRoughnessMap:Vt,specularMap:ve,specularColorMap:fe,specularIntensityMap:Ve,transmission:jt,transmissionMap:k,thicknessMap:It,gradientMap:lt,opaque:N.transparent===!1&&N.blending===_o&&N.alphaToCoverage===!1,alphaMap:vt,alphaTest:Pt,alphaHash:Ft,combine:N.combine,mapUv:Ct&&T(N.map.channel),aoMapUv:V&&T(N.aoMap.channel),lightMapUv:xn&&T(N.lightMap.channel),bumpMapUv:ue&&T(N.bumpMap.channel),normalMapUv:te&&T(N.normalMap.channel),displacementMapUv:wt&&T(N.displacementMap.channel),emissiveMapUv:Ee&&T(N.emissiveMap.channel),metalnessMapUv:Zt&&T(N.metalnessMap.channel),roughnessMapUv:z&&T(N.roughnessMap.channel),anisotropyMapUv:zt&&T(N.anisotropyMap.channel),clearcoatMapUv:Bt&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:xe&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&T(N.sheenRoughnessMap.channel),specularMapUv:ve&&T(N.specularMap.channel),specularColorMapUv:fe&&T(N.specularColorMap.channel),specularIntensityMapUv:Ve&&T(N.specularIntensityMap.channel),transmissionMapUv:k&&T(N.transmissionMap.channel),thicknessMapUv:It&&T(N.thicknessMap.channel),alphaMapUv:vt&&T(N.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(te||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!ht.attributes.uv&&(Ct||vt),fog:!!pt,useFog:N.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:bt,skinning:nt.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:se,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:nn,decodeVideoTexture:Ct&&N.map.isVideoTexture===!0&&ze.getTransfer(N.map.colorSpace)===Xe,decodeVideoTextureEmissive:Ee&&N.emissiveMap.isVideoTexture===!0&&ze.getTransfer(N.emissiveMap.colorSpace)===Xe,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===La,flipSided:N.side===ui,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:ce&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&N.extensions.multiDraw===!0||Ut)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Tn.vertexUv1s=g.has(1),Tn.vertexUv2s=g.has(2),Tn.vertexUv3s=g.has(3),g.clear(),Tn}function S(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const H in N.defines)C.push(H),C.push(N.defines[H]);return N.isRawShaderMaterial===!1&&(L(C,N),D(C,N),C.push(r.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function L(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function D(N,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),N.push(h.mask)}function w(N){const C=E[N.type];let H;if(C){const ot=sa[C];H=BM.clone(ot.uniforms)}else H=N.uniforms;return H}function P(N,C){let H;for(let ot=0,nt=v.length;ot<nt;ot++){const pt=v[ot];if(pt.cacheKey===C){H=pt,++H.usedTimes;break}}return H===void 0&&(H=new c3(r,C,N,c),v.push(H)),H}function F(N){if(--N.usedTimes===0){const C=v.indexOf(N);v[C]=v[v.length-1],v.pop(),N.destroy()}}function R(N){m.remove(N)}function B(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:w,acquireProgram:P,releaseProgram:F,releaseShaderCache:R,programs:v,dispose:B}}function m3(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function c(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function g3(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function E1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function T1(){const r=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(p,_,y,E,T,M){let S=r[e];return S===void 0?(S={id:p.id,object:p,geometry:_,material:y,groupOrder:E,renderOrder:p.renderOrder,z:T,group:M},r[e]=S):(S.id=p.id,S.object=p,S.geometry=_,S.material=y,S.groupOrder=E,S.renderOrder=p.renderOrder,S.z=T,S.group=M),e++,S}function h(p,_,y,E,T,M){const S=d(p,_,y,E,T,M);y.transmission>0?s.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(p,_,y,E,T,M){const S=d(p,_,y,E,T,M);y.transmission>0?s.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function g(p,_){i.length>1&&i.sort(p||g3),s.length>1&&s.sort(_||E1),l.length>1&&l.sort(_||E1)}function v(){for(let p=e,_=r.length;p<_;p++){const y=r[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:m,finish:v,sort:g}}function v3(){let r=new WeakMap;function e(s,l){const c=r.get(s);let d;return c===void 0?(d=new T1,r.set(s,[d])):l>=c.length?(d=new T1,c.push(d)):d=c[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function _3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new qe};break;case"SpotLight":i={position:new at,direction:new at,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":i={color:new qe,position:new at,halfWidth:new at,halfHeight:new at};break}return r[e.id]=i,i}}}function x3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let y3=0;function S3(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function M3(r){const e=new _3,i=x3(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new at);const l=new at,c=new hn,d=new hn;function h(g){let v=0,p=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let y=0,E=0,T=0,M=0,S=0,L=0,D=0,w=0,P=0,F=0,R=0;g.sort(S3);for(let N=0,C=g.length;N<C;N++){const H=g[N],ot=H.color,nt=H.intensity,pt=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=ot.r*nt,p+=ot.g*nt,_+=ot.b*nt;else if(H.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(H.sh.coefficients[q],nt);R++}else if(H.isDirectionalLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const it=H.shadow,K=i.get(H);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,s.directionalShadow[y]=K,s.directionalShadowMap[y]=ht,s.directionalShadowMatrix[y]=H.shadow.matrix,L++}s.directional[y]=q,y++}else if(H.isSpotLight){const q=e.get(H);q.position.setFromMatrixPosition(H.matrixWorld),q.color.copy(ot).multiplyScalar(nt),q.distance=pt,q.coneCos=Math.cos(H.angle),q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),q.decay=H.decay,s.spot[T]=q;const it=H.shadow;if(H.map&&(s.spotLightMap[P]=H.map,P++,it.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[T]=it.matrix,H.castShadow){const K=i.get(H);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,s.spotShadow[T]=K,s.spotShadowMap[T]=ht,w++}T++}else if(H.isRectAreaLight){const q=e.get(H);q.color.copy(ot).multiplyScalar(nt),q.halfWidth.set(H.width*.5,0,0),q.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=q,M++}else if(H.isPointLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),q.distance=H.distance,q.decay=H.decay,H.castShadow){const it=H.shadow,K=i.get(H);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,K.shadowCameraNear=it.camera.near,K.shadowCameraFar=it.camera.far,s.pointShadow[E]=K,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=H.shadow.matrix,D++}s.point[E]=q,E++}else if(H.isHemisphereLight){const q=e.get(H);q.skyColor.copy(H.color).multiplyScalar(nt),q.groundColor.copy(H.groundColor).multiplyScalar(nt),s.hemi[S]=q,S++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_FLOAT_1,s.rectAreaLTC2=Ot.LTC_FLOAT_2):(s.rectAreaLTC1=Ot.LTC_HALF_1,s.rectAreaLTC2=Ot.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=_;const B=s.hash;(B.directionalLength!==y||B.pointLength!==E||B.spotLength!==T||B.rectAreaLength!==M||B.hemiLength!==S||B.numDirectionalShadows!==L||B.numPointShadows!==D||B.numSpotShadows!==w||B.numSpotMaps!==P||B.numLightProbes!==R)&&(s.directional.length=y,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=w+P-F,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=R,B.directionalLength=y,B.pointLength=E,B.spotLength=T,B.rectAreaLength=M,B.hemiLength=S,B.numDirectionalShadows=L,B.numPointShadows=D,B.numSpotShadows=w,B.numSpotMaps=P,B.numLightProbes=R,s.version=y3++)}function m(g,v){let p=0,_=0,y=0,E=0,T=0;const M=v.matrixWorldInverse;for(let S=0,L=g.length;S<L;S++){const D=g[S];if(D.isDirectionalLight){const w=s.directional[p];w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),p++}else if(D.isSpotLight){const w=s.spot[y];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),y++}else if(D.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),d.identity(),c.copy(D.matrixWorld),c.premultiply(M),d.extractRotation(c),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),E++}else if(D.isPointLight){const w=s.point[_];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),_++}else if(D.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(D.matrixWorld),w.direction.transformDirection(M),T++}}}return{setup:h,setupView:m,state:s}}function b1(r){const e=new M3(r),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:d}}function E3(r){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new b1(r),e.set(l,[h])):c>=d.length?(h=new b1(r),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const T3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b3=`uniform sampler2D shadow_pass;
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
}`;function A3(r,e,i){let s=new nx;const l=new Ce,c=new Ce,d=new on,h=new ZM({depthPacking:V2}),m=new jM,g={},v=i.maxTextureSize,p={[Cr]:ui,[ui]:Cr,[La]:La},_=new Ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:T3,fragmentShader:b3}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new hs;E.setAttribute("position",new la(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new oa(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N1;let S=this.type;this.render=function(F,R,B){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const N=r.getRenderTarget(),C=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),ot=r.state;ot.setBlending(br),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const nt=S!==Na&&this.type===Na,pt=S===Na&&this.type!==Na;for(let ht=0,q=F.length;ht<q;ht++){const it=F[ht],K=it.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const xt=K.getFrameExtents();if(l.multiply(xt),c.copy(K.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/xt.x),l.x=c.x*xt.x,K.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/xt.y),l.y=c.y*xt.y,K.mapSize.y=c.y)),K.map===null||nt===!0||pt===!0){const kt=this.type!==Na?{minFilter:Si,magFilter:Si}:{};K.map!==null&&K.map.dispose(),K.map=new fs(l.x,l.y,kt),K.map.texture.name=it.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();const yt=K.getViewportCount();for(let kt=0;kt<yt;kt++){const se=K.getViewport(kt);d.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),ot.viewport(d),K.updateMatrices(it,kt),s=K.getFrustum(),w(R,B,K.camera,it,this.type)}K.isPointLightShadow!==!0&&this.type===Na&&L(K,B),K.needsUpdate=!1}S=this.type,M.needsUpdate=!1,r.setRenderTarget(N,C,H)};function L(F,R){const B=e.update(T);_.defines.VSM_SAMPLES!==F.blurSamples&&(_.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new fs(l.x,l.y)),_.uniforms.shadow_pass.value=F.map.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(R,null,B,_,T,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(R,null,B,y,T,null)}function D(F,R,B,N){let C=null;const H=B.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)C=H;else if(C=B.isPointLight===!0?m:h,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const ot=C.uuid,nt=R.uuid;let pt=g[ot];pt===void 0&&(pt={},g[ot]=pt);let ht=pt[nt];ht===void 0&&(ht=C.clone(),pt[nt]=ht,R.addEventListener("dispose",P)),C=ht}if(C.visible=R.visible,C.wireframe=R.wireframe,N===Na?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:p[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ot=r.properties.get(C);ot.light=B}return C}function w(F,R,B,N,C){if(F.visible===!1)return;if(F.layers.test(R.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===Na)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,F.matrixWorld);const nt=e.update(F),pt=F.material;if(Array.isArray(pt)){const ht=nt.groups;for(let q=0,it=ht.length;q<it;q++){const K=ht[q],xt=pt[K.materialIndex];if(xt&&xt.visible){const yt=D(F,xt,N,C);F.onBeforeShadow(r,F,R,B,nt,yt,K),r.renderBufferDirect(B,null,nt,yt,F,K),F.onAfterShadow(r,F,R,B,nt,yt,K)}}}else if(pt.visible){const ht=D(F,pt,N,C);F.onBeforeShadow(r,F,R,B,nt,ht,null),r.renderBufferDirect(B,null,nt,ht,F,null),F.onAfterShadow(r,F,R,B,nt,ht,null)}}const ot=F.children;for(let nt=0,pt=ot.length;nt<pt;nt++)w(ot[nt],R,B,N,C)}function P(F){F.target.removeEventListener("dispose",P);for(const B in g){const N=g[B],C=F.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const C3={[hp]:dp,[pp]:vp,[mp]:_p,[yo]:gp,[dp]:hp,[vp]:pp,[_p]:mp,[gp]:yo};function R3(r,e){function i(){let k=!1;const It=new on;let lt=null;const vt=new on(0,0,0,0);return{setMask:function(Pt){lt!==Pt&&!k&&(r.colorMask(Pt,Pt,Pt,Pt),lt=Pt)},setLocked:function(Pt){k=Pt},setClear:function(Pt,Ft,ce,nn,Tn){Tn===!0&&(Pt*=nn,Ft*=nn,ce*=nn),It.set(Pt,Ft,ce,nn),vt.equals(It)===!1&&(r.clearColor(Pt,Ft,ce,nn),vt.copy(It))},reset:function(){k=!1,lt=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,It=!1,lt=null,vt=null,Pt=null;return{setReversed:function(Ft){if(It!==Ft){const ce=e.get("EXT_clip_control");Ft?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),It=Ft;const nn=Pt;Pt=null,this.setClear(nn)}},getReversed:function(){return It},setTest:function(Ft){Ft?ut(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(Ft){lt!==Ft&&!k&&(r.depthMask(Ft),lt=Ft)},setFunc:function(Ft){if(It&&(Ft=C3[Ft]),vt!==Ft){switch(Ft){case hp:r.depthFunc(r.NEVER);break;case dp:r.depthFunc(r.ALWAYS);break;case pp:r.depthFunc(r.LESS);break;case yo:r.depthFunc(r.LEQUAL);break;case mp:r.depthFunc(r.EQUAL);break;case gp:r.depthFunc(r.GEQUAL);break;case vp:r.depthFunc(r.GREATER);break;case _p:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}vt=Ft}},setLocked:function(Ft){k=Ft},setClear:function(Ft){Pt!==Ft&&(It&&(Ft=1-Ft),r.clearDepth(Ft),Pt=Ft)},reset:function(){k=!1,lt=null,vt=null,Pt=null,It=!1}}}function l(){let k=!1,It=null,lt=null,vt=null,Pt=null,Ft=null,ce=null,nn=null,Tn=null;return{setTest:function(we){k||(we?ut(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(we){It!==we&&!k&&(r.stencilMask(we),It=we)},setFunc:function(we,tn,bn){(lt!==we||vt!==tn||Pt!==bn)&&(r.stencilFunc(we,tn,bn),lt=we,vt=tn,Pt=bn)},setOp:function(we,tn,bn){(Ft!==we||ce!==tn||nn!==bn)&&(r.stencilOp(we,tn,bn),Ft=we,ce=tn,nn=bn)},setLocked:function(we){k=we},setClear:function(we){Tn!==we&&(r.clearStencil(we),Tn=we)},reset:function(){k=!1,It=null,lt=null,vt=null,Pt=null,Ft=null,ce=null,nn=null,Tn=null}}}const c=new i,d=new s,h=new l,m=new WeakMap,g=new WeakMap;let v={},p={},_=new WeakMap,y=[],E=null,T=!1,M=null,S=null,L=null,D=null,w=null,P=null,F=null,R=new qe(0,0,0),B=0,N=!1,C=null,H=null,ot=null,nt=null,pt=null;const ht=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=it>=2);let xt=null,yt={};const kt=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),Re=new on().fromArray(kt),O=new on().fromArray(se);function Z(k,It,lt,vt){const Pt=new Uint8Array(4),Ft=r.createTexture();r.bindTexture(k,Ft),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ce=0;ce<lt;ce++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(It,0,r.RGBA,1,1,vt,0,r.RGBA,r.UNSIGNED_BYTE,Pt):r.texImage2D(It+ce,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Pt);return Ft}const mt={};mt[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),mt[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),mt[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ut(r.DEPTH_TEST),d.setFunc(yo),ue(!1),te(C_),ut(r.CULL_FACE),V(br);function ut(k){v[k]!==!0&&(r.enable(k),v[k]=!0)}function bt(k){v[k]!==!1&&(r.disable(k),v[k]=!1)}function qt(k,It){return p[k]!==It?(r.bindFramebuffer(k,It),p[k]=It,k===r.DRAW_FRAMEBUFFER&&(p[r.FRAMEBUFFER]=It),k===r.FRAMEBUFFER&&(p[r.DRAW_FRAMEBUFFER]=It),!0):!1}function Ut(k,It){let lt=y,vt=!1;if(k){lt=_.get(It),lt===void 0&&(lt=[],_.set(It,lt));const Pt=k.textures;if(lt.length!==Pt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let Ft=0,ce=Pt.length;Ft<ce;Ft++)lt[Ft]=r.COLOR_ATTACHMENT0+Ft;lt.length=Pt.length,vt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,vt=!0);vt&&r.drawBuffers(lt)}function Ct(k){return E!==k?(r.useProgram(k),E=k,!0):!1}const Ht={[os]:r.FUNC_ADD,[p2]:r.FUNC_SUBTRACT,[m2]:r.FUNC_REVERSE_SUBTRACT};Ht[g2]=r.MIN,Ht[v2]=r.MAX;const le={[_2]:r.ZERO,[x2]:r.ONE,[y2]:r.SRC_COLOR,[cp]:r.SRC_ALPHA,[A2]:r.SRC_ALPHA_SATURATE,[T2]:r.DST_COLOR,[M2]:r.DST_ALPHA,[S2]:r.ONE_MINUS_SRC_COLOR,[fp]:r.ONE_MINUS_SRC_ALPHA,[b2]:r.ONE_MINUS_DST_COLOR,[E2]:r.ONE_MINUS_DST_ALPHA,[C2]:r.CONSTANT_COLOR,[R2]:r.ONE_MINUS_CONSTANT_COLOR,[w2]:r.CONSTANT_ALPHA,[D2]:r.ONE_MINUS_CONSTANT_ALPHA};function V(k,It,lt,vt,Pt,Ft,ce,nn,Tn,we){if(k===br){T===!0&&(bt(r.BLEND),T=!1);return}if(T===!1&&(ut(r.BLEND),T=!0),k!==d2){if(k!==M||we!==N){if((S!==os||w!==os)&&(r.blendEquation(r.FUNC_ADD),S=os,w=os),we)switch(k){case _o:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case R_:r.blendFunc(r.ONE,r.ONE);break;case w_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case D_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _o:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case R_:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case w_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case D_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}L=null,D=null,P=null,F=null,R.set(0,0,0),B=0,M=k,N=we}return}Pt=Pt||It,Ft=Ft||lt,ce=ce||vt,(It!==S||Pt!==w)&&(r.blendEquationSeparate(Ht[It],Ht[Pt]),S=It,w=Pt),(lt!==L||vt!==D||Ft!==P||ce!==F)&&(r.blendFuncSeparate(le[lt],le[vt],le[Ft],le[ce]),L=lt,D=vt,P=Ft,F=ce),(nn.equals(R)===!1||Tn!==B)&&(r.blendColor(nn.r,nn.g,nn.b,Tn),R.copy(nn),B=Tn),M=k,N=!1}function xn(k,It){k.side===La?bt(r.CULL_FACE):ut(r.CULL_FACE);let lt=k.side===ui;It&&(lt=!lt),ue(lt),k.blending===_o&&k.transparent===!1?V(br):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),c.setMask(k.colorWrite);const vt=k.stencilWrite;h.setTest(vt),vt&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ee(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function te(k){k!==c2?(ut(r.CULL_FACE),k!==H&&(k===C_?r.cullFace(r.BACK):k===f2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),H=k}function wt(k){k!==ot&&(q&&r.lineWidth(k),ot=k)}function Ee(k,It,lt){k?(ut(r.POLYGON_OFFSET_FILL),(nt!==It||pt!==lt)&&(r.polygonOffset(It,lt),nt=It,pt=lt)):bt(r.POLYGON_OFFSET_FILL)}function Zt(k){k?ut(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function z(k){k===void 0&&(k=r.TEXTURE0+ht-1),xt!==k&&(r.activeTexture(k),xt=k)}function A(k,It,lt){lt===void 0&&(xt===null?lt=r.TEXTURE0+ht-1:lt=xt);let vt=yt[lt];vt===void 0&&(vt={type:void 0,texture:void 0},yt[lt]=vt),(vt.type!==k||vt.texture!==It)&&(xt!==lt&&(r.activeTexture(lt),xt=lt),r.bindTexture(k,It||mt[k]),vt.type=k,vt.texture=It)}function tt(){const k=yt[xt];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(k){Re.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Re.copy(k))}function Vt(k){O.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),O.copy(k))}function ve(k,It){let lt=g.get(It);lt===void 0&&(lt=new WeakMap,g.set(It,lt));let vt=lt.get(k);vt===void 0&&(vt=r.getUniformBlockIndex(It,k.name),lt.set(k,vt))}function fe(k,It){const vt=g.get(It).get(k);m.get(It)!==vt&&(r.uniformBlockBinding(It,vt,k.__bindingPointIndex),m.set(It,vt))}function Ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},xt=null,yt={},p={},_=new WeakMap,y=[],E=null,T=!1,M=null,S=null,L=null,D=null,w=null,P=null,F=null,R=new qe(0,0,0),B=0,N=!1,C=null,H=null,ot=null,nt=null,pt=null,Re.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:ut,disable:bt,bindFramebuffer:qt,drawBuffers:Ut,useProgram:Ct,setBlending:V,setMaterial:xn,setFlipSided:ue,setCullFace:te,setLineWidth:wt,setPolygonOffset:Ee,setScissorTest:Zt,activeTexture:z,bindTexture:A,unbindTexture:tt,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:Xt,texImage3D:ne,updateUBOMapping:ve,uniformBlockBinding:fe,texStorage2D:xe,texStorage3D:Mt,texSubImage2D:dt,texSubImage3D:jt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Bt,scissor:ae,viewport:Vt,reset:Ve}}function w3(r,e,i,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ce,v=new WeakMap;let p;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,A){return y?new OffscreenCanvas(z,A):Ol("canvas")}function T(z,A,tt){let gt=1;const _t=Zt(z);if((_t.width>tt||_t.height>tt)&&(gt=tt/Math.max(_t.width,_t.height)),gt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const dt=Math.floor(gt*_t.width),jt=Math.floor(gt*_t.height);p===void 0&&(p=E(dt,jt));const zt=A?E(dt,jt):p;return zt.width=dt,zt.height=jt,zt.getContext("2d").drawImage(z,0,0,dt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+dt+"x"+jt+")."),zt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),z;return z}function M(z){return z.generateMipmaps}function S(z){r.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(z,A,tt,gt,_t=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let dt=A;if(A===r.RED&&(tt===r.FLOAT&&(dt=r.R32F),tt===r.HALF_FLOAT&&(dt=r.R16F),tt===r.UNSIGNED_BYTE&&(dt=r.R8)),A===r.RED_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.R8UI),tt===r.UNSIGNED_SHORT&&(dt=r.R16UI),tt===r.UNSIGNED_INT&&(dt=r.R32UI),tt===r.BYTE&&(dt=r.R8I),tt===r.SHORT&&(dt=r.R16I),tt===r.INT&&(dt=r.R32I)),A===r.RG&&(tt===r.FLOAT&&(dt=r.RG32F),tt===r.HALF_FLOAT&&(dt=r.RG16F),tt===r.UNSIGNED_BYTE&&(dt=r.RG8)),A===r.RG_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RG8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RG16UI),tt===r.UNSIGNED_INT&&(dt=r.RG32UI),tt===r.BYTE&&(dt=r.RG8I),tt===r.SHORT&&(dt=r.RG16I),tt===r.INT&&(dt=r.RG32I)),A===r.RGB_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RGB8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RGB16UI),tt===r.UNSIGNED_INT&&(dt=r.RGB32UI),tt===r.BYTE&&(dt=r.RGB8I),tt===r.SHORT&&(dt=r.RGB16I),tt===r.INT&&(dt=r.RGB32I)),A===r.RGBA_INTEGER&&(tt===r.UNSIGNED_BYTE&&(dt=r.RGBA8UI),tt===r.UNSIGNED_SHORT&&(dt=r.RGBA16UI),tt===r.UNSIGNED_INT&&(dt=r.RGBA32UI),tt===r.BYTE&&(dt=r.RGBA8I),tt===r.SHORT&&(dt=r.RGBA16I),tt===r.INT&&(dt=r.RGBA32I)),A===r.RGB&&tt===r.UNSIGNED_INT_5_9_9_9_REV&&(dt=r.RGB9_E5),A===r.RGBA){const jt=_t?Gc:ze.getTransfer(gt);tt===r.FLOAT&&(dt=r.RGBA32F),tt===r.HALF_FLOAT&&(dt=r.RGBA16F),tt===r.UNSIGNED_BYTE&&(dt=jt===Xe?r.SRGB8_ALPHA8:r.RGBA8),tt===r.UNSIGNED_SHORT_4_4_4_4&&(dt=r.RGBA4),tt===r.UNSIGNED_SHORT_5_5_5_1&&(dt=r.RGB5_A1)}return(dt===r.R16F||dt===r.R32F||dt===r.RG16F||dt===r.RG32F||dt===r.RGBA16F||dt===r.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function w(z,A){let tt;return z?A===null||A===cs||A===Dl?tt=r.DEPTH24_STENCIL8:A===za?tt=r.DEPTH32F_STENCIL8:A===wl&&(tt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===cs||A===Dl?tt=r.DEPTH_COMPONENT24:A===za?tt=r.DEPTH_COMPONENT32F:A===wl&&(tt=r.DEPTH_COMPONENT16),tt}function P(z,A){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==Si&&z.minFilter!==ii?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function F(z){const A=z.target;A.removeEventListener("dispose",F),B(A),A.isVideoTexture&&v.delete(A)}function R(z){const A=z.target;A.removeEventListener("dispose",R),C(A)}function B(z){const A=s.get(z);if(A.__webglInit===void 0)return;const tt=z.source,gt=_.get(tt);if(gt){const _t=gt[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&N(z),Object.keys(gt).length===0&&_.delete(tt)}s.remove(z)}function N(z){const A=s.get(z);r.deleteTexture(A.__webglTexture);const tt=z.source,gt=_.get(tt);delete gt[A.__cacheKey],d.memory.textures--}function C(z){const A=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let _t=0;_t<A.__webglFramebuffer[gt].length;_t++)r.deleteFramebuffer(A.__webglFramebuffer[gt][_t]);else r.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)r.deleteFramebuffer(A.__webglFramebuffer[gt]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const tt=z.textures;for(let gt=0,_t=tt.length;gt<_t;gt++){const dt=s.get(tt[gt]);dt.__webglTexture&&(r.deleteTexture(dt.__webglTexture),d.memory.textures--),s.remove(tt[gt])}s.remove(z)}let H=0;function ot(){H=0}function nt(){const z=H;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),H+=1,z}function pt(z){const A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function ht(z,A){const tt=s.get(z);if(z.isVideoTexture&&wt(z),z.isRenderTargetTexture===!1&&z.version>0&&tt.__version!==z.version){const gt=z.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(tt,z,A);return}}i.bindTexture(r.TEXTURE_2D,tt.__webglTexture,r.TEXTURE0+A)}function q(z,A){const tt=s.get(z);if(z.version>0&&tt.__version!==z.version){O(tt,z,A);return}i.bindTexture(r.TEXTURE_2D_ARRAY,tt.__webglTexture,r.TEXTURE0+A)}function it(z,A){const tt=s.get(z);if(z.version>0&&tt.__version!==z.version){O(tt,z,A);return}i.bindTexture(r.TEXTURE_3D,tt.__webglTexture,r.TEXTURE0+A)}function K(z,A){const tt=s.get(z);if(z.version>0&&tt.__version!==z.version){Z(tt,z,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture,r.TEXTURE0+A)}const xt={[Sp]:r.REPEAT,[qi]:r.CLAMP_TO_EDGE,[Mp]:r.MIRRORED_REPEAT},yt={[Si]:r.NEAREST,[H2]:r.NEAREST_MIPMAP_NEAREST,[cc]:r.NEAREST_MIPMAP_LINEAR,[ii]:r.LINEAR,[Dd]:r.LINEAR_MIPMAP_NEAREST,[Tr]:r.LINEAR_MIPMAP_LINEAR},kt={[q2]:r.NEVER,[Q2]:r.ALWAYS,[Y2]:r.LESS,[q1]:r.LEQUAL,[W2]:r.EQUAL,[K2]:r.GEQUAL,[Z2]:r.GREATER,[j2]:r.NOTEQUAL};function se(z,A){if(A.type===za&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ii||A.magFilter===Dd||A.magFilter===cc||A.magFilter===Tr||A.minFilter===ii||A.minFilter===Dd||A.minFilter===cc||A.minFilter===Tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,xt[A.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,xt[A.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,xt[A.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,yt[A.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,kt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Si||A.minFilter!==cc&&A.minFilter!==Tr||A.type===za&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");r.texParameterf(z,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Re(z,A){let tt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",F));const gt=A.source;let _t=_.get(gt);_t===void 0&&(_t={},_.set(gt,_t));const dt=pt(A);if(dt!==z.__cacheKey){_t[dt]===void 0&&(_t[dt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),_t[dt].usedTimes++;const jt=_t[z.__cacheKey];jt!==void 0&&(_t[z.__cacheKey].usedTimes--,jt.usedTimes===0&&N(A)),z.__cacheKey=dt,z.__webglTexture=_t[dt].texture}return tt}function O(z,A,tt){let gt=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=r.TEXTURE_3D);const _t=Re(z,A),dt=A.source;i.bindTexture(gt,z.__webglTexture,r.TEXTURE0+tt);const jt=s.get(dt);if(dt.version!==jt.__version||_t===!0){i.activeTexture(r.TEXTURE0+tt);const zt=ze.getPrimaries(ze.workingColorSpace),Bt=A.colorSpace===Oa?null:ze.getPrimaries(A.colorSpace),xe=A.colorSpace===Oa||zt===Bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Mt=T(A.image,!1,l.maxTextureSize);Mt=Ee(A,Mt);const Xt=c.convert(A.format,A.colorSpace),ne=c.convert(A.type);let ae=D(A.internalFormat,Xt,ne,A.colorSpace,A.isVideoTexture);se(gt,A);let Vt;const ve=A.mipmaps,fe=A.isVideoTexture!==!0,Ve=jt.__version===void 0||_t===!0,k=dt.dataReady,It=P(A,Mt);if(A.isDepthTexture)ae=w(A.format===Nl,A.type),Ve&&(fe?i.texStorage2D(r.TEXTURE_2D,1,ae,Mt.width,Mt.height):i.texImage2D(r.TEXTURE_2D,0,ae,Mt.width,Mt.height,0,Xt,ne,null));else if(A.isDataTexture)if(ve.length>0){fe&&Ve&&i.texStorage2D(r.TEXTURE_2D,It,ae,ve[0].width,ve[0].height);for(let lt=0,vt=ve.length;lt<vt;lt++)Vt=ve[lt],fe?k&&i.texSubImage2D(r.TEXTURE_2D,lt,0,0,Vt.width,Vt.height,Xt,ne,Vt.data):i.texImage2D(r.TEXTURE_2D,lt,ae,Vt.width,Vt.height,0,Xt,ne,Vt.data);A.generateMipmaps=!1}else fe?(Ve&&i.texStorage2D(r.TEXTURE_2D,It,ae,Mt.width,Mt.height),k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Xt,ne,Mt.data)):i.texImage2D(r.TEXTURE_2D,0,ae,Mt.width,Mt.height,0,Xt,ne,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){fe&&Ve&&i.texStorage3D(r.TEXTURE_2D_ARRAY,It,ae,ve[0].width,ve[0].height,Mt.depth);for(let lt=0,vt=ve.length;lt<vt;lt++)if(Vt=ve[lt],A.format!==Yi)if(Xt!==null)if(fe){if(k)if(A.layerUpdates.size>0){const Pt=e1(Vt.width,Vt.height,A.format,A.type);for(const Ft of A.layerUpdates){const ce=Vt.data.subarray(Ft*Pt/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*Pt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,Ft,Vt.width,Vt.height,1,Xt,ce)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,Vt.width,Vt.height,Mt.depth,Xt,Vt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,lt,ae,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?k&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,Vt.width,Vt.height,Mt.depth,Xt,ne,Vt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,lt,ae,Vt.width,Vt.height,Mt.depth,0,Xt,ne,Vt.data)}else{fe&&Ve&&i.texStorage2D(r.TEXTURE_2D,It,ae,ve[0].width,ve[0].height);for(let lt=0,vt=ve.length;lt<vt;lt++)Vt=ve[lt],A.format!==Yi?Xt!==null?fe?k&&i.compressedTexSubImage2D(r.TEXTURE_2D,lt,0,0,Vt.width,Vt.height,Xt,Vt.data):i.compressedTexImage2D(r.TEXTURE_2D,lt,ae,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?k&&i.texSubImage2D(r.TEXTURE_2D,lt,0,0,Vt.width,Vt.height,Xt,ne,Vt.data):i.texImage2D(r.TEXTURE_2D,lt,ae,Vt.width,Vt.height,0,Xt,ne,Vt.data)}else if(A.isDataArrayTexture)if(fe){if(Ve&&i.texStorage3D(r.TEXTURE_2D_ARRAY,It,ae,Mt.width,Mt.height,Mt.depth),k)if(A.layerUpdates.size>0){const lt=e1(Mt.width,Mt.height,A.format,A.type);for(const vt of A.layerUpdates){const Pt=Mt.data.subarray(vt*lt/Mt.data.BYTES_PER_ELEMENT,(vt+1)*lt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Xt,ne,Pt)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Xt,ne,Mt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,ae,Mt.width,Mt.height,Mt.depth,0,Xt,ne,Mt.data);else if(A.isData3DTexture)fe?(Ve&&i.texStorage3D(r.TEXTURE_3D,It,ae,Mt.width,Mt.height,Mt.depth),k&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Xt,ne,Mt.data)):i.texImage3D(r.TEXTURE_3D,0,ae,Mt.width,Mt.height,Mt.depth,0,Xt,ne,Mt.data);else if(A.isFramebufferTexture){if(Ve)if(fe)i.texStorage2D(r.TEXTURE_2D,It,ae,Mt.width,Mt.height);else{let lt=Mt.width,vt=Mt.height;for(let Pt=0;Pt<It;Pt++)i.texImage2D(r.TEXTURE_2D,Pt,ae,lt,vt,0,Xt,ne,null),lt>>=1,vt>>=1}}else if(ve.length>0){if(fe&&Ve){const lt=Zt(ve[0]);i.texStorage2D(r.TEXTURE_2D,It,ae,lt.width,lt.height)}for(let lt=0,vt=ve.length;lt<vt;lt++)Vt=ve[lt],fe?k&&i.texSubImage2D(r.TEXTURE_2D,lt,0,0,Xt,ne,Vt):i.texImage2D(r.TEXTURE_2D,lt,ae,Xt,ne,Vt);A.generateMipmaps=!1}else if(fe){if(Ve){const lt=Zt(Mt);i.texStorage2D(r.TEXTURE_2D,It,ae,lt.width,lt.height)}k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Xt,ne,Mt)}else i.texImage2D(r.TEXTURE_2D,0,ae,Xt,ne,Mt);M(A)&&S(gt),jt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function Z(z,A,tt){if(A.image.length!==6)return;const gt=Re(z,A),_t=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+tt);const dt=s.get(_t);if(_t.version!==dt.__version||gt===!0){i.activeTexture(r.TEXTURE0+tt);const jt=ze.getPrimaries(ze.workingColorSpace),zt=A.colorSpace===Oa?null:ze.getPrimaries(A.colorSpace),Bt=A.colorSpace===Oa||jt===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Xt=[];for(let vt=0;vt<6;vt++)!xe&&!Mt?Xt[vt]=T(A.image[vt],!0,l.maxCubemapSize):Xt[vt]=Mt?A.image[vt].image:A.image[vt],Xt[vt]=Ee(A,Xt[vt]);const ne=Xt[0],ae=c.convert(A.format,A.colorSpace),Vt=c.convert(A.type),ve=D(A.internalFormat,ae,Vt,A.colorSpace),fe=A.isVideoTexture!==!0,Ve=dt.__version===void 0||gt===!0,k=_t.dataReady;let It=P(A,ne);se(r.TEXTURE_CUBE_MAP,A);let lt;if(xe){fe&&Ve&&i.texStorage2D(r.TEXTURE_CUBE_MAP,It,ve,ne.width,ne.height);for(let vt=0;vt<6;vt++){lt=Xt[vt].mipmaps;for(let Pt=0;Pt<lt.length;Pt++){const Ft=lt[Pt];A.format!==Yi?ae!==null?fe?k&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,0,0,Ft.width,Ft.height,ae,Ft.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,ve,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,0,0,Ft.width,Ft.height,ae,Vt,Ft.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,ve,Ft.width,Ft.height,0,ae,Vt,Ft.data)}}}else{if(lt=A.mipmaps,fe&&Ve){lt.length>0&&It++;const vt=Zt(Xt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,It,ve,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){fe?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Xt[vt].width,Xt[vt].height,ae,Vt,Xt[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,Xt[vt].width,Xt[vt].height,0,ae,Vt,Xt[vt].data);for(let Pt=0;Pt<lt.length;Pt++){const ce=lt[Pt].image[vt].image;fe?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,0,0,ce.width,ce.height,ae,Vt,ce.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,ve,ce.width,ce.height,0,ae,Vt,ce.data)}}else{fe?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ae,Vt,Xt[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ve,ae,Vt,Xt[vt]);for(let Pt=0;Pt<lt.length;Pt++){const Ft=lt[Pt];fe?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,0,0,ae,Vt,Ft.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,ve,ae,Vt,Ft.image[vt])}}}M(A)&&S(r.TEXTURE_CUBE_MAP),dt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function mt(z,A,tt,gt,_t,dt){const jt=c.convert(tt.format,tt.colorSpace),zt=c.convert(tt.type),Bt=D(tt.internalFormat,jt,zt,tt.colorSpace),xe=s.get(A),Mt=s.get(tt);if(Mt.__renderTarget=A,!xe.__hasExternalTextures){const Xt=Math.max(1,A.width>>dt),ne=Math.max(1,A.height>>dt);_t===r.TEXTURE_3D||_t===r.TEXTURE_2D_ARRAY?i.texImage3D(_t,dt,Bt,Xt,ne,A.depth,0,jt,zt,null):i.texImage2D(_t,dt,Bt,Xt,ne,0,jt,zt,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),te(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,_t,Mt.__webglTexture,0,ue(A)):(_t===r.TEXTURE_2D||_t>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,gt,_t,Mt.__webglTexture,dt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(z,A,tt){if(r.bindRenderbuffer(r.RENDERBUFFER,z),A.depthBuffer){const gt=A.depthTexture,_t=gt&&gt.isDepthTexture?gt.type:null,dt=w(A.stencilBuffer,_t),jt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=ue(A);te(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,zt,dt,A.width,A.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,dt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,dt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,jt,r.RENDERBUFFER,z)}else{const gt=A.textures;for(let _t=0;_t<gt.length;_t++){const dt=gt[_t],jt=c.convert(dt.format,dt.colorSpace),zt=c.convert(dt.type),Bt=D(dt.internalFormat,jt,zt,dt.colorSpace),xe=ue(A);tt&&te(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe,Bt,A.width,A.height):te(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe,Bt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Bt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(A.depthTexture);gt.__renderTarget=A,(!gt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ht(A.depthTexture,0);const _t=gt.__webglTexture,dt=ue(A);if(A.depthTexture.format===Ul)te(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_t,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_t,0);else if(A.depthTexture.format===Nl)te(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_t,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function qt(z){const A=s.get(z),tt=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){const gt=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",_t)};gt.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=gt}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");bt(A.__webglFramebuffer,z)}else if(tt){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=r.createRenderbuffer(),ut(A.__webglDepthbuffer[gt],z,!1);else{const _t=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[gt];r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,dt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ut(A.__webglDepthbuffer,z,!1);else{const gt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_t),r.framebufferRenderbuffer(r.FRAMEBUFFER,gt,r.RENDERBUFFER,_t)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(z,A,tt){const gt=s.get(z);A!==void 0&&mt(gt.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),tt!==void 0&&qt(z)}function Ct(z){const A=z.texture,tt=s.get(z),gt=s.get(A);z.addEventListener("dispose",R);const _t=z.textures,dt=z.isWebGLCubeRenderTarget===!0,jt=_t.length>1;if(jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture()),gt.__version=A.version,d.memory.textures++),dt){tt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer[zt]=[];for(let Bt=0;Bt<A.mipmaps.length;Bt++)tt.__webglFramebuffer[zt][Bt]=r.createFramebuffer()}else tt.__webglFramebuffer[zt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer=[];for(let zt=0;zt<A.mipmaps.length;zt++)tt.__webglFramebuffer[zt]=r.createFramebuffer()}else tt.__webglFramebuffer=r.createFramebuffer();if(jt)for(let zt=0,Bt=_t.length;zt<Bt;zt++){const xe=s.get(_t[zt]);xe.__webglTexture===void 0&&(xe.__webglTexture=r.createTexture(),d.memory.textures++)}if(z.samples>0&&te(z)===!1){tt.__webglMultisampledFramebuffer=r.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let zt=0;zt<_t.length;zt++){const Bt=_t[zt];tt.__webglColorRenderbuffer[zt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,tt.__webglColorRenderbuffer[zt]);const xe=c.convert(Bt.format,Bt.colorSpace),Mt=c.convert(Bt.type),Xt=D(Bt.internalFormat,xe,Mt,Bt.colorSpace,z.isXRRenderTarget===!0),ne=ue(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,Xt,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,tt.__webglColorRenderbuffer[zt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(tt.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(tt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(dt){i.bindTexture(r.TEXTURE_CUBE_MAP,gt.__webglTexture),se(r.TEXTURE_CUBE_MAP,A);for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)mt(tt.__webglFramebuffer[zt][Bt],z,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Bt);else mt(tt.__webglFramebuffer[zt],z,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);M(A)&&S(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let zt=0,Bt=_t.length;zt<Bt;zt++){const xe=_t[zt],Mt=s.get(xe);i.bindTexture(r.TEXTURE_2D,Mt.__webglTexture),se(r.TEXTURE_2D,xe),mt(tt.__webglFramebuffer,z,xe,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,0),M(xe)&&S(r.TEXTURE_2D)}i.unbindTexture()}else{let zt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(zt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(zt,gt.__webglTexture),se(zt,A),A.mipmaps&&A.mipmaps.length>0)for(let Bt=0;Bt<A.mipmaps.length;Bt++)mt(tt.__webglFramebuffer[Bt],z,A,r.COLOR_ATTACHMENT0,zt,Bt);else mt(tt.__webglFramebuffer,z,A,r.COLOR_ATTACHMENT0,zt,0);M(A)&&S(zt),i.unbindTexture()}z.depthBuffer&&qt(z)}function Ht(z){const A=z.textures;for(let tt=0,gt=A.length;tt<gt;tt++){const _t=A[tt];if(M(_t)){const dt=L(z),jt=s.get(_t).__webglTexture;i.bindTexture(dt,jt),S(dt),i.unbindTexture()}}}const le=[],V=[];function xn(z){if(z.samples>0){if(te(z)===!1){const A=z.textures,tt=z.width,gt=z.height;let _t=r.COLOR_BUFFER_BIT;const dt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,jt=s.get(z),zt=A.length>1;if(zt)for(let Bt=0;Bt<A.length;Bt++)i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Bt=0;Bt<A.length;Bt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(_t|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(_t|=r.STENCIL_BUFFER_BIT)),zt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,jt.__webglColorRenderbuffer[Bt]);const xe=s.get(A[Bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,xe,0)}r.blitFramebuffer(0,0,tt,gt,0,0,tt,gt,_t,r.NEAREST),m===!0&&(le.length=0,V.length=0,le.push(r.COLOR_ATTACHMENT0+Bt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(le.push(dt),V.push(dt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,V)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),zt)for(let Bt=0;Bt<A.length;Bt++){i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,jt.__webglColorRenderbuffer[Bt]);const xe=s.get(A[Bt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.TEXTURE_2D,xe,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){const A=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ue(z){return Math.min(l.maxSamples,z.samples)}function te(z){const A=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(z){const A=d.render.frame;v.get(z)!==A&&(v.set(z,A),z.update())}function Ee(z,A){const tt=z.colorSpace,gt=z.format,_t=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||tt!==Eo&&tt!==Oa&&(ze.getTransfer(tt)===Xe?(gt!==Yi||_t!==Ia)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),A}function Zt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=nt,this.resetTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=K,this.rebindTextures=Ut,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=te}function D3(r,e){function i(s,l=Oa){let c;const d=ze.getTransfer(l);if(s===Ia)return r.UNSIGNED_BYTE;if(s===$p)return r.UNSIGNED_SHORT_4_4_4_4;if(s===tm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===B1)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===z1)return r.BYTE;if(s===P1)return r.SHORT;if(s===wl)return r.UNSIGNED_SHORT;if(s===Jp)return r.INT;if(s===cs)return r.UNSIGNED_INT;if(s===za)return r.FLOAT;if(s===Pl)return r.HALF_FLOAT;if(s===I1)return r.ALPHA;if(s===F1)return r.RGB;if(s===Yi)return r.RGBA;if(s===H1)return r.LUMINANCE;if(s===G1)return r.LUMINANCE_ALPHA;if(s===Ul)return r.DEPTH_COMPONENT;if(s===Nl)return r.DEPTH_STENCIL;if(s===V1)return r.RED;if(s===em)return r.RED_INTEGER;if(s===k1)return r.RG;if(s===nm)return r.RG_INTEGER;if(s===im)return r.RGBA_INTEGER;if(s===Oc||s===zc||s===Pc||s===Bc)if(d===Xe)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Oc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Pc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Oc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Pc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Bc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ep||s===Tp||s===bp||s===Ap)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Ep)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Tp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===bp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ap)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Cp||s===Rp||s===wp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Cp||s===Rp)return d===Xe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===wp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp||s===Pp||s===Bp||s===Ip||s===Fp||s===Hp||s===Gp||s===Vp||s===kp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Dp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Up)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Np)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Lp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Op)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===zp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Pp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Bp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ip)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Fp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Hp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Gp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Vp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===kp)return d===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ic||s===Xp||s===qp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Ic)return d===Xe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Xp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===qp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===X1||s===Yp||s===Wp||s===Zp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ic)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Yp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Wp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Zp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const U3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N3=`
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

}`;class L3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new kn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ha({vertexShader:U3,fragmentShader:N3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new oa(new Hl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O3 extends bo{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",m=1,g=null,v=null,p=null,_=null,y=null,E=null;const T=new L3,M=i.getContextAttributes();let S=null,L=null;const D=[],w=[],P=new Ce;let F=null;const R=new ki;R.viewport=new on;const B=new ki;B.viewport=new on;const N=[R,B],C=new tE;let H=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=D[O];return Z===void 0&&(Z=new Kd,D[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=D[O];return Z===void 0&&(Z=new Kd,D[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=D[O];return Z===void 0&&(Z=new Kd,D[O]=Z),Z.getHandSpace()};function nt(O){const Z=w.indexOf(O.inputSource);if(Z===-1)return;const mt=D[Z];mt!==void 0&&(mt.update(O.inputSource,O.frame,g||d),mt.dispatchEvent({type:O.type,data:O.inputSource}))}function pt(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",ht);for(let O=0;O<D.length;O++){const Z=w[O];Z!==null&&(w[O]=null,D[O].disconnect(Z))}H=null,ot=null,T.reset(),e.setRenderTarget(S),y=null,_=null,p=null,l=null,L=null,Re.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){c=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(O){g=O},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(S=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ut=null,bt=null;M.depth&&(bt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=M.stencil?Nl:Ul,ut=M.stencil?Dl:cs);const qt={colorFormat:i.RGBA8,depthFormat:bt,scaleFactor:c};p=new XRWebGLBinding(l,i),_=p.createProjectionLayer(qt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),L=new fs(_.textureWidth,_.textureHeight,{format:Yi,type:Ia,depthTexture:new ax(_.textureWidth,_.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),L=new fs(y.framebufferWidth,y.framebufferHeight,{format:Yi,type:Ia,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),Re.setContext(l),Re.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ht(O){for(let Z=0;Z<O.removed.length;Z++){const mt=O.removed[Z],ut=w.indexOf(mt);ut>=0&&(w[ut]=null,D[ut].disconnect(mt))}for(let Z=0;Z<O.added.length;Z++){const mt=O.added[Z];let ut=w.indexOf(mt);if(ut===-1){for(let qt=0;qt<D.length;qt++)if(qt>=w.length){w.push(mt),ut=qt;break}else if(w[qt]===null){w[qt]=mt,ut=qt;break}if(ut===-1)break}const bt=D[ut];bt&&bt.connect(mt)}}const q=new at,it=new at;function K(O,Z,mt){q.setFromMatrixPosition(Z.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);const ut=q.distanceTo(it),bt=Z.projectionMatrix.elements,qt=mt.projectionMatrix.elements,Ut=bt[14]/(bt[10]-1),Ct=bt[14]/(bt[10]+1),Ht=(bt[9]+1)/bt[5],le=(bt[9]-1)/bt[5],V=(bt[8]-1)/bt[0],xn=(qt[8]+1)/qt[0],ue=Ut*V,te=Ut*xn,wt=ut/(-V+xn),Ee=wt*-V;if(Z.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ee),O.translateZ(wt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),bt[10]===-1)O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Zt=Ut+wt,z=Ct+wt,A=ue-Ee,tt=te+(ut-Ee),gt=Ht*Ct/z*Zt,_t=le*Ct/z*Zt;O.projectionMatrix.makePerspective(A,tt,gt,_t,Zt,z),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function xt(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let Z=O.near,mt=O.far;T.texture!==null&&(T.depthNear>0&&(Z=T.depthNear),T.depthFar>0&&(mt=T.depthFar)),C.near=B.near=R.near=Z,C.far=B.far=R.far=mt,(H!==C.near||ot!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,ot=C.far),R.layers.mask=O.layers.mask|2,B.layers.mask=O.layers.mask|4,C.layers.mask=R.layers.mask|B.layers.mask;const ut=O.parent,bt=C.cameras;xt(C,ut);for(let qt=0;qt<bt.length;qt++)xt(bt[qt],ut);bt.length===2?K(C,R,B):C.projectionMatrix.copy(R.projectionMatrix),yt(O,C,ut)};function yt(O,Z,mt){mt===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(mt.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ll*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(O){m=O,_!==null&&(_.fixedFoveation=O),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=O)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let kt=null;function se(O,Z){if(v=Z.getViewerPose(g||d),E=Z,v!==null){const mt=v.views;y!==null&&(e.setRenderTargetFramebuffer(L,y.framebuffer),e.setRenderTarget(L));let ut=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,ut=!0);for(let Ut=0;Ut<mt.length;Ut++){const Ct=mt[Ut];let Ht=null;if(y!==null)Ht=y.getViewport(Ct);else{const V=p.getViewSubImage(_,Ct);Ht=V.viewport,Ut===0&&(e.setRenderTargetTextures(L,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(L))}let le=N[Ut];le===void 0&&(le=new ki,le.layers.enable(Ut),le.viewport=new on,N[Ut]=le),le.matrix.fromArray(Ct.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ct.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Ut===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ut===!0&&C.cameras.push(le)}const bt=l.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Ut=p.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&T.init(e,Ut,l.renderState)}}for(let mt=0;mt<D.length;mt++){const ut=w[mt],bt=D[mt];ut!==null&&bt!==void 0&&bt.update(ut,Z,g||d)}kt&&kt(O,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),E=null}const Re=new sx;Re.setAnimationLoop(se),this.setAnimationLoop=function(O){kt=O},this.dispose=function(){}}}const as=new Fa,z3=new hn;function P3(r,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,$1(r)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,L,D,w){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),p(M,S)):S.isMeshPhongMaterial?(c(M,S),v(M,S)):S.isMeshStandardMaterial?(c(M,S),_(M,S),S.isMeshPhysicalMaterial&&y(M,S,w)):S.isMeshMatcapMaterial?(c(M,S),E(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),T(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?m(M,S,L,D):S.isSpriteMaterial?g(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ui&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ui&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const L=e.get(S),D=L.envMap,w=L.envMapRotation;D&&(M.envMap.value=D,as.copy(w),as.x*=-1,as.y*=-1,as.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),M.envMapRotation.value.setFromMatrix4(z3.makeRotationFromEuler(as)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,L,D){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*L,M.scale.value=D*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function v(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,L){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ui&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function T(M,S){const L=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function B3(r,e,i,s){let l={},c={},d=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,D){const w=D.program;s.uniformBlockBinding(L,w)}function g(L,D){let w=l[L.id];w===void 0&&(E(L),w=v(L),l[L.id]=w,L.addEventListener("dispose",M));const P=D.program;s.updateUBOMapping(L,P);const F=e.render.frame;c[L.id]!==F&&(_(L),c[L.id]=F)}function v(L){const D=p();L.__bindingPointIndex=D;const w=r.createBuffer(),P=L.__size,F=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,P,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,D,w),w}function p(){for(let L=0;L<h;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const D=l[L.id],w=L.uniforms,P=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,D);for(let F=0,R=w.length;F<R;F++){const B=Array.isArray(w[F])?w[F]:[w[F]];for(let N=0,C=B.length;N<C;N++){const H=B[N];if(y(H,F,N,P)===!0){const ot=H.__offset,nt=Array.isArray(H.value)?H.value:[H.value];let pt=0;for(let ht=0;ht<nt.length;ht++){const q=nt[ht],it=T(q);typeof q=="number"||typeof q=="boolean"?(H.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,ot+pt,H.__data)):q.isMatrix3?(H.__data[0]=q.elements[0],H.__data[1]=q.elements[1],H.__data[2]=q.elements[2],H.__data[3]=0,H.__data[4]=q.elements[3],H.__data[5]=q.elements[4],H.__data[6]=q.elements[5],H.__data[7]=0,H.__data[8]=q.elements[6],H.__data[9]=q.elements[7],H.__data[10]=q.elements[8],H.__data[11]=0):(q.toArray(H.__data,pt),pt+=it.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ot,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(L,D,w,P){const F=L.value,R=D+"_"+w;if(P[R]===void 0)return typeof F=="number"||typeof F=="boolean"?P[R]=F:P[R]=F.clone(),!0;{const B=P[R];if(typeof F=="number"||typeof F=="boolean"){if(B!==F)return P[R]=F,!0}else if(B.equals(F)===!1)return B.copy(F),!0}return!1}function E(L){const D=L.uniforms;let w=0;const P=16;for(let R=0,B=D.length;R<B;R++){const N=Array.isArray(D[R])?D[R]:[D[R]];for(let C=0,H=N.length;C<H;C++){const ot=N[C],nt=Array.isArray(ot.value)?ot.value:[ot.value];for(let pt=0,ht=nt.length;pt<ht;pt++){const q=nt[pt],it=T(q),K=w%P,xt=K%it.boundary,yt=K+xt;w+=xt,yt!==0&&P-yt<it.storage&&(w+=P-yt),ot.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=w,w+=it.storage}}}const F=w%P;return F>0&&(w+=P-F),L.__size=w,L.__cache={},this}function T(L){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),D}function M(L){const D=L.target;D.removeEventListener("dispose",M);const w=d.indexOf(D.__bindingPointIndex);d.splice(w,1),r.deleteBuffer(l[D.id]),delete l[D.id],delete c[D.id]}function S(){for(const L in l)r.deleteBuffer(l[L]);d=[],l={},c={}}return{bind:m,update:g,dispose:S}}class I3{constructor(e={}){const{canvas:i=pM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,S=null;const L=[],D=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1;this._outputColorSpace=ni;let F=0,R=0,B=null,N=-1,C=null;const H=new on,ot=new on;let nt=null;const pt=new qe(0);let ht=0,q=i.width,it=i.height,K=1,xt=null,yt=null;const kt=new on(0,0,q,it),se=new on(0,0,q,it);let Re=!1;const O=new nx;let Z=!1,mt=!1;const ut=new hn,bt=new hn,qt=new at,Ut=new on,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function le(){return B===null?K:1}let V=s;function xn(U,j){return i.getContext(U,j)}try{const U={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Qp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),V===null){const j="webgl2";if(V=xn(j,U),V===null)throw xn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let ue,te,wt,Ee,Zt,z,A,tt,gt,_t,dt,jt,zt,Bt,xe,Mt,Xt,ne,ae,Vt,ve,fe,Ve,k;function It(){ue=new Zb(V),ue.init(),fe=new D3(V,ue),te=new Gb(V,ue,e,fe),wt=new R3(V,ue),te.reverseDepthBuffer&&_&&wt.buffers.depth.setReversed(!0),Ee=new Qb(V),Zt=new m3,z=new w3(V,ue,wt,Zt,te,fe,Ee),A=new kb(w),tt=new Wb(w),gt=new iE(V),Ve=new Fb(V,gt),_t=new jb(V,gt,Ee,Ve),dt=new $b(V,_t,gt,Ee),ae=new Jb(V,te,z),Mt=new Vb(Zt),jt=new p3(w,A,tt,ue,te,Ve,Mt),zt=new P3(w,Zt),Bt=new v3,xe=new E3(ue),ne=new Ib(w,A,tt,wt,dt,y,m),Xt=new A3(w,dt,te),k=new B3(V,Ee,te,wt),Vt=new Hb(V,ue,Ee),ve=new Kb(V,ue,Ee),Ee.programs=jt.programs,w.capabilities=te,w.extensions=ue,w.properties=Zt,w.renderLists=Bt,w.shadowMap=Xt,w.state=wt,w.info=Ee}It();const lt=new O3(w,V);this.xr=lt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const U=ue.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=ue.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(q,it,!1))},this.getSize=function(U){return U.set(q,it)},this.setSize=function(U,j,rt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=U,it=j,i.width=Math.floor(U*K),i.height=Math.floor(j*K),rt===!0&&(i.style.width=U+"px",i.style.height=j+"px"),this.setViewport(0,0,U,j)},this.getDrawingBufferSize=function(U){return U.set(q*K,it*K).floor()},this.setDrawingBufferSize=function(U,j,rt){q=U,it=j,K=rt,i.width=Math.floor(U*rt),i.height=Math.floor(j*rt),this.setViewport(0,0,U,j)},this.getCurrentViewport=function(U){return U.copy(H)},this.getViewport=function(U){return U.copy(kt)},this.setViewport=function(U,j,rt,st){U.isVector4?kt.set(U.x,U.y,U.z,U.w):kt.set(U,j,rt,st),wt.viewport(H.copy(kt).multiplyScalar(K).round())},this.getScissor=function(U){return U.copy(se)},this.setScissor=function(U,j,rt,st){U.isVector4?se.set(U.x,U.y,U.z,U.w):se.set(U,j,rt,st),wt.scissor(ot.copy(se).multiplyScalar(K).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){wt.setScissorTest(Re=U)},this.setOpaqueSort=function(U){xt=U},this.setTransparentSort=function(U){yt=U},this.getClearColor=function(U){return U.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(U=!0,j=!0,rt=!0){let st=0;if(U){let Q=!1;if(B!==null){const St=B.texture.format;Q=St===im||St===nm||St===em}if(Q){const St=B.texture.type,At=St===Ia||St===cs||St===wl||St===Dl||St===$p||St===tm,Tt=ne.getClearColor(),Nt=ne.getClearAlpha(),ee=Tt.r,re=Tt.g,$t=Tt.b;At?(E[0]=ee,E[1]=re,E[2]=$t,E[3]=Nt,V.clearBufferuiv(V.COLOR,0,E)):(T[0]=ee,T[1]=re,T[2]=$t,T[3]=Nt,V.clearBufferiv(V.COLOR,0,T))}else st|=V.COLOR_BUFFER_BIT}j&&(st|=V.DEPTH_BUFFER_BIT),rt&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),ne.dispose(),Bt.dispose(),xe.dispose(),Zt.dispose(),A.dispose(),tt.dispose(),dt.dispose(),Ve.dispose(),k.dispose(),jt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Xn),lt.removeEventListener("sessionend",Gl),ua.stop()};function vt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const U=Ee.autoReset,j=Xt.enabled,rt=Xt.autoUpdate,st=Xt.needsUpdate,Q=Xt.type;It(),Ee.autoReset=U,Xt.enabled=j,Xt.autoUpdate=rt,Xt.needsUpdate=st,Xt.type=Q}function Ft(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ce(U){const j=U.target;j.removeEventListener("dispose",ce),nn(j)}function nn(U){Tn(U),Zt.remove(U)}function Tn(U){const j=Zt.get(U).programs;j!==void 0&&(j.forEach(function(rt){jt.releaseProgram(rt)}),U.isShaderMaterial&&jt.releaseShaderCache(U))}this.renderBufferDirect=function(U,j,rt,st,Q,St){j===null&&(j=Ct);const At=Q.isMesh&&Q.matrixWorld.determinant()<0,Tt=Zc(U,j,rt,st,Q);wt.setMaterial(st,At);let Nt=rt.index,ee=1;if(st.wireframe===!0){if(Nt=_t.getWireframeAttribute(rt),Nt===void 0)return;ee=2}const re=rt.drawRange,$t=rt.attributes.position;let De=re.start*ee,Le=(re.start+re.count)*ee;St!==null&&(De=Math.max(De,St.start*ee),Le=Math.min(Le,(St.start+St.count)*ee)),Nt!==null?(De=Math.max(De,0),Le=Math.min(Le,Nt.count)):$t!=null&&(De=Math.max(De,0),Le=Math.min(Le,$t.count));const Ke=Le-De;if(Ke<0||Ke===1/0)return;Ve.setup(Q,st,Tt,rt,Nt);let Ye,ye=Vt;if(Nt!==null&&(Ye=gt.get(Nt),ye=ve,ye.setIndex(Ye)),Q.isMesh)st.wireframe===!0?(wt.setLineWidth(st.wireframeLinewidth*le()),ye.setMode(V.LINES)):ye.setMode(V.TRIANGLES);else if(Q.isLine){let Kt=st.linewidth;Kt===void 0&&(Kt=1),wt.setLineWidth(Kt*le()),Q.isLineSegments?ye.setMode(V.LINES):Q.isLineLoop?ye.setMode(V.LINE_LOOP):ye.setMode(V.LINE_STRIP)}else Q.isPoints?ye.setMode(V.POINTS):Q.isSprite&&ye.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Fc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))ye.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Kt=Q._multiDrawStarts,an=Q._multiDrawCounts,Te=Q._multiDrawCount,An=Nt?gt.get(Nt).bytesPerElement:1,en=Zt.get(st).currentProgram.getUniforms();for(let qn=0;qn<Te;qn++)en.setValue(V,"_gl_DrawID",qn),ye.render(Kt[qn]/An,an[qn])}else if(Q.isInstancedMesh)ye.renderInstances(De,Ke,Q.count);else if(rt.isInstancedBufferGeometry){const Kt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,an=Math.min(rt.instanceCount,Kt);ye.renderInstances(De,Ke,an)}else ye.render(De,Ke)};function we(U,j,rt){U.transparent===!0&&U.side===La&&U.forceSinglePass===!1?(U.side=ui,U.needsUpdate=!0,fa(U,j,rt),U.side=Cr,U.needsUpdate=!0,fa(U,j,rt),U.side=La):fa(U,j,rt)}this.compile=function(U,j,rt=null){rt===null&&(rt=U),S=xe.get(rt),S.init(j),D.push(S),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),U!==rt&&U.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const st=new Set;return U.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const St=Q.material;if(St)if(Array.isArray(St))for(let At=0;At<St.length;At++){const Tt=St[At];we(Tt,rt,Q),st.add(Tt)}else we(St,rt,Q),st.add(St)}),S=D.pop(),st},this.compileAsync=function(U,j,rt=null){const st=this.compile(U,j,rt);return new Promise(Q=>{function St(){if(st.forEach(function(At){Zt.get(At).currentProgram.isReady()&&st.delete(At)}),st.size===0){Q(U);return}setTimeout(St,10)}ue.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let tn=null;function bn(U){tn&&tn(U)}function Xn(){ua.stop()}function Gl(){ua.start()}const ua=new sx;ua.setAnimationLoop(bn),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(U){tn=U,lt.setAnimationLoop(U),U===null?ua.stop():ua.start()},lt.addEventListener("sessionstart",Xn),lt.addEventListener("sessionend",Gl),this.render=function(U,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(j),j=lt.getCamera()),U.isScene===!0&&U.onBeforeRender(w,U,j,B),S=xe.get(U,D.length),S.init(j),D.push(S),bt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,mt),M=Bt.get(U,L.length),M.init(),L.push(M),lt.enabled===!0&&lt.isPresenting===!0){const St=w.xr.getDepthSensingMesh();St!==null&&Ro(St,j,-1/0,w.sortObjects)}Ro(U,j,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(xt,yt),Ht=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ht&&ne.addToRenderList(M,U),this.info.render.frame++,Z===!0&&Mt.beginShadows();const rt=S.state.shadowsArray;Xt.render(rt,U,j),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=M.opaque,Q=M.transmissive;if(S.setupLights(),j.isArrayCamera){const St=j.cameras;if(Q.length>0)for(let At=0,Tt=St.length;At<Tt;At++){const Nt=St[At];wr(st,Q,U,Nt)}Ht&&ne.render(U);for(let At=0,Tt=St.length;At<Tt;At++){const Nt=St[At];Rr(M,U,Nt,Nt.viewport)}}else Q.length>0&&wr(st,Q,U,j),Ht&&ne.render(U),Rr(M,U,j);B!==null&&R===0&&(z.updateMultisampleRenderTarget(B),z.updateRenderTargetMipmap(B)),U.isScene===!0&&U.onAfterRender(w,U,j),Ve.resetDefaultState(),N=-1,C=null,D.pop(),D.length>0?(S=D[D.length-1],Z===!0&&Mt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function Ro(U,j,rt,st){if(U.visible===!1)return;if(U.layers.test(j.layers)){if(U.isGroup)rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(j);else if(U.isLight)S.pushLight(U),U.castShadow&&S.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||O.intersectsSprite(U)){st&&Ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(bt);const At=dt.update(U),Tt=U.material;Tt.visible&&M.push(U,At,Tt,rt,Ut.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||O.intersectsObject(U))){const At=dt.update(U),Tt=U.material;if(st&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ut.copy(U.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ut.copy(At.boundingSphere.center)),Ut.applyMatrix4(U.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Nt=At.groups;for(let ee=0,re=Nt.length;ee<re;ee++){const $t=Nt[ee],De=Tt[$t.materialIndex];De&&De.visible&&M.push(U,At,De,rt,Ut.z,$t)}}else Tt.visible&&M.push(U,At,Tt,rt,Ut.z,null)}}const St=U.children;for(let At=0,Tt=St.length;At<Tt;At++)Ro(St[At],j,rt,st)}function Rr(U,j,rt,st){const Q=U.opaque,St=U.transmissive,At=U.transparent;S.setupLightsView(rt),Z===!0&&Mt.setGlobalState(w.clippingPlanes,rt),st&&wt.viewport(H.copy(st)),Q.length>0&&ca(Q,j,rt),St.length>0&&ca(St,j,rt),At.length>0&&ca(At,j,rt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function wr(U,j,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[st.id]===void 0&&(S.state.transmissionRenderTarget[st.id]=new fs(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Pl:Ia,minFilter:Tr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const St=S.state.transmissionRenderTarget[st.id],At=st.viewport||H;St.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);const Tt=w.getRenderTarget();w.setRenderTarget(St),w.getClearColor(pt),ht=w.getClearAlpha(),ht<1&&w.setClearColor(16777215,.5),w.clear(),Ht&&ne.render(rt);const Nt=w.toneMapping;w.toneMapping=Ar;const ee=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),Z===!0&&Mt.setGlobalState(w.clippingPlanes,st),ca(U,rt,st),z.updateMultisampleRenderTarget(St),z.updateRenderTargetMipmap(St),ue.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let $t=0,De=j.length;$t<De;$t++){const Le=j[$t],Ke=Le.object,Ye=Le.geometry,ye=Le.material,Kt=Le.group;if(ye.side===La&&Ke.layers.test(st.layers)){const an=ye.side;ye.side=ui,ye.needsUpdate=!0,Wi(Ke,rt,st,Ye,ye,Kt),ye.side=an,ye.needsUpdate=!0,re=!0}}re===!0&&(z.updateMultisampleRenderTarget(St),z.updateRenderTargetMipmap(St))}w.setRenderTarget(Tt),w.setClearColor(pt,ht),ee!==void 0&&(st.viewport=ee),w.toneMapping=Nt}function ca(U,j,rt){const st=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,St=U.length;Q<St;Q++){const At=U[Q],Tt=At.object,Nt=At.geometry,ee=At.group;let re=At.material;re.allowOverride===!0&&st!==null&&(re=st),Tt.layers.test(rt.layers)&&Wi(Tt,j,rt,Nt,re,ee)}}function Wi(U,j,rt,st,Q,St){U.onBeforeRender(w,j,rt,st,Q,St),U.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Q.onBeforeRender(w,j,rt,st,U,St),Q.transparent===!0&&Q.side===La&&Q.forceSinglePass===!1?(Q.side=ui,Q.needsUpdate=!0,w.renderBufferDirect(rt,j,st,Q,U,St),Q.side=Cr,Q.needsUpdate=!0,w.renderBufferDirect(rt,j,st,Q,U,St),Q.side=La):w.renderBufferDirect(rt,j,st,Q,U,St),U.onAfterRender(w,j,rt,st,Q,St)}function fa(U,j,rt){j.isScene!==!0&&(j=Ct);const st=Zt.get(U),Q=S.state.lights,St=S.state.shadowsArray,At=Q.state.version,Tt=jt.getParameters(U,Q.state,St,j,rt),Nt=jt.getProgramCacheKey(Tt);let ee=st.programs;st.environment=U.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(U.isMeshStandardMaterial?tt:A).get(U.envMap||st.environment),st.envMapRotation=st.environment!==null&&U.envMap===null?j.environmentRotation:U.envMapRotation,ee===void 0&&(U.addEventListener("dispose",ce),ee=new Map,st.programs=ee);let re=ee.get(Nt);if(re!==void 0){if(st.currentProgram===re&&st.lightsStateVersion===At)return wo(U,Tt),re}else Tt.uniforms=jt.getUniforms(U),U.onBeforeCompile(Tt,w),re=jt.acquireProgram(Tt,Nt),ee.set(Nt,re),st.uniforms=Tt.uniforms;const $t=st.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&($t.clippingPlanes=Mt.uniform),wo(U,Tt),st.needsLights=Do(U),st.lightsStateVersion=At,st.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.lightProbe.value=Q.state.probe,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.directionalShadowMap.value=Q.state.directionalShadowMap,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotShadowMap.value=Q.state.spotShadowMap,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMap.value=Q.state.pointShadowMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),st.currentProgram=re,st.uniformsList=null,re}function Ga(U){if(U.uniformsList===null){const j=U.currentProgram.getUniforms();U.uniformsList=Hc.seqWithValue(j.seq,U.uniforms)}return U.uniformsList}function wo(U,j){const rt=Zt.get(U);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Zc(U,j,rt,st,Q){j.isScene!==!0&&(j=Ct),z.resetTextureUnits();const St=j.fog,At=st.isMeshStandardMaterial?j.environment:null,Tt=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Eo,Nt=(st.isMeshStandardMaterial?tt:A).get(st.envMap||At),ee=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,re=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),$t=!!rt.morphAttributes.position,De=!!rt.morphAttributes.normal,Le=!!rt.morphAttributes.color;let Ke=Ar;st.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ke=w.toneMapping);const Ye=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ye=Ye!==void 0?Ye.length:0,Kt=Zt.get(st),an=S.state.lights;if(Z===!0&&(mt===!0||U!==C)){const Ln=U===C&&st.id===N;Mt.setState(st,U,Ln)}let Te=!1;st.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==an.state.version||Kt.outputColorSpace!==Tt||Q.isBatchedMesh&&Kt.batching===!1||!Q.isBatchedMesh&&Kt.batching===!0||Q.isBatchedMesh&&Kt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Kt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Kt.instancing===!1||!Q.isInstancedMesh&&Kt.instancing===!0||Q.isSkinnedMesh&&Kt.skinning===!1||!Q.isSkinnedMesh&&Kt.skinning===!0||Q.isInstancedMesh&&Kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Kt.instancingMorph===!1&&Q.morphTexture!==null||Kt.envMap!==Nt||st.fog===!0&&Kt.fog!==St||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Mt.numPlanes||Kt.numIntersection!==Mt.numIntersection)||Kt.vertexAlphas!==ee||Kt.vertexTangents!==re||Kt.morphTargets!==$t||Kt.morphNormals!==De||Kt.morphColors!==Le||Kt.toneMapping!==Ke||Kt.morphTargetsCount!==ye)&&(Te=!0):(Te=!0,Kt.__version=st.version);let An=Kt.currentProgram;Te===!0&&(An=fa(st,j,Q));let en=!1,qn=!1,Va=!1;const We=An.getUniforms(),dn=Kt.uniforms;if(wt.useProgram(An.program)&&(en=!0,qn=!0,Va=!0),st.id!==N&&(N=st.id,qn=!0),en||C!==U){wt.buffers.depth.getReversed()?(ut.copy(U.projectionMatrix),gM(ut),vM(ut),We.setValue(V,"projectionMatrix",ut)):We.setValue(V,"projectionMatrix",U.projectionMatrix),We.setValue(V,"viewMatrix",U.matrixWorldInverse);const On=We.map.cameraPosition;On!==void 0&&On.setValue(V,qt.setFromMatrixPosition(U.matrixWorld)),te.logarithmicDepthBuffer&&We.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&We.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),C!==U&&(C=U,qn=!0,Va=!0)}if(Q.isSkinnedMesh){We.setOptional(V,Q,"bindMatrix"),We.setOptional(V,Q,"bindMatrixInverse");const Ln=Q.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),We.setValue(V,"boneTexture",Ln.boneTexture,z))}Q.isBatchedMesh&&(We.setOptional(V,Q,"batchingTexture"),We.setValue(V,"batchingTexture",Q._matricesTexture,z),We.setOptional(V,Q,"batchingIdTexture"),We.setValue(V,"batchingIdTexture",Q._indirectTexture,z),We.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&We.setValue(V,"batchingColorTexture",Q._colorsTexture,z));const yn=rt.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ae.update(Q,rt,An),(qn||Kt.receiveShadow!==Q.receiveShadow)&&(Kt.receiveShadow=Q.receiveShadow,We.setValue(V,"receiveShadow",Q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(dn.envMap.value=Nt,dn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(dn.envMapIntensity.value=j.environmentIntensity),qn&&(We.setValue(V,"toneMappingExposure",w.toneMappingExposure),Kt.needsLights&&Vl(dn,Va),St&&st.fog===!0&&zt.refreshFogUniforms(dn,St),zt.refreshMaterialUniforms(dn,st,K,it,S.state.transmissionRenderTarget[U.id]),Hc.upload(V,Ga(Kt),dn,z)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Hc.upload(V,Ga(Kt),dn,z),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&We.setValue(V,"center",Q.center),We.setValue(V,"modelViewMatrix",Q.modelViewMatrix),We.setValue(V,"normalMatrix",Q.normalMatrix),We.setValue(V,"modelMatrix",Q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Ln=st.uniformsGroups;for(let On=0,ds=Ln.length;On<ds;On++){const ha=Ln[On];k.update(ha,An),k.bind(ha,An)}}return An}function Vl(U,j){U.ambientLightColor.needsUpdate=j,U.lightProbe.needsUpdate=j,U.directionalLights.needsUpdate=j,U.directionalLightShadows.needsUpdate=j,U.pointLights.needsUpdate=j,U.pointLightShadows.needsUpdate=j,U.spotLights.needsUpdate=j,U.spotLightShadows.needsUpdate=j,U.rectAreaLights.needsUpdate=j,U.hemisphereLights.needsUpdate=j}function Do(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(U,j,rt){const st=Zt.get(U);st.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Zt.get(U.texture).__webglTexture=j,Zt.get(U.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:rt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,j){const rt=Zt.get(U);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const Dr=V.createFramebuffer();this.setRenderTarget=function(U,j=0,rt=0){B=U,F=j,R=rt;let st=!0,Q=null,St=!1,At=!1;if(U){const Nt=Zt.get(U);if(Nt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(V.FRAMEBUFFER,null),st=!1;else if(Nt.__webglFramebuffer===void 0)z.setupRenderTarget(U);else if(Nt.__hasExternalTextures)z.rebindTextures(U,Zt.get(U.texture).__webglTexture,Zt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const $t=U.depthTexture;if(Nt.__boundDepthTexture!==$t){if($t!==null&&Zt.has($t)&&(U.width!==$t.image.width||U.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(U)}}const ee=U.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(At=!0);const re=Zt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(re[j])?Q=re[j][rt]:Q=re[j],St=!0):U.samples>0&&z.useMultisampledRTT(U)===!1?Q=Zt.get(U).__webglMultisampledFramebuffer:Array.isArray(re)?Q=re[rt]:Q=re,H.copy(U.viewport),ot.copy(U.scissor),nt=U.scissorTest}else H.copy(kt).multiplyScalar(K).floor(),ot.copy(se).multiplyScalar(K).floor(),nt=Re;if(rt!==0&&(Q=Dr),wt.bindFramebuffer(V.FRAMEBUFFER,Q)&&st&&wt.drawBuffers(U,Q),wt.viewport(H),wt.scissor(ot),wt.setScissorTest(nt),St){const Nt=Zt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Nt.__webglTexture,rt)}else if(At){const Nt=Zt.get(U.texture),ee=j;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.__webglTexture,rt,ee)}else if(U!==null&&rt!==0){const Nt=Zt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,rt)}N=-1},this.readRenderTargetPixels=function(U,j,rt,st,Q,St,At){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Zt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){wt.bindFramebuffer(V.FRAMEBUFFER,Tt);try{const Nt=U.texture,ee=Nt.format,re=Nt.type;if(!te.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=U.width-st&&rt>=0&&rt<=U.height-Q&&V.readPixels(j,rt,st,Q,fe.convert(ee),fe.convert(re),St)}finally{const Nt=B!==null?Zt.get(B).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(U,j,rt,st,Q,St,At){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Zt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt)if(j>=0&&j<=U.width-st&&rt>=0&&rt<=U.height-Q){wt.bindFramebuffer(V.FRAMEBUFFER,Tt);const Nt=U.texture,ee=Nt.format,re=Nt.type;if(!te.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$t),V.bufferData(V.PIXEL_PACK_BUFFER,St.byteLength,V.STREAM_READ),V.readPixels(j,rt,st,Q,fe.convert(ee),fe.convert(re),0);const De=B!==null?Zt.get(B).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,De);const Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await mM(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$t),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,St),V.deleteBuffer($t),V.deleteSync(Le),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,j=null,rt=0){const st=Math.pow(2,-rt),Q=Math.floor(U.image.width*st),St=Math.floor(U.image.height*st),At=j!==null?j.x:0,Tt=j!==null?j.y:0;z.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,At,Tt,Q,St),wt.unbindTexture()};const jc=V.createFramebuffer(),kl=V.createFramebuffer();this.copyTextureToTexture=function(U,j,rt=null,st=null,Q=0,St=null){St===null&&(Q!==0?(Fc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=Q,Q=0):St=0);let At,Tt,Nt,ee,re,$t,De,Le,Ke;const Ye=U.isCompressedTexture?U.mipmaps[St]:U.image;if(rt!==null)At=rt.max.x-rt.min.x,Tt=rt.max.y-rt.min.y,Nt=rt.isBox3?rt.max.z-rt.min.z:1,ee=rt.min.x,re=rt.min.y,$t=rt.isBox3?rt.min.z:0;else{const yn=Math.pow(2,-Q);At=Math.floor(Ye.width*yn),Tt=Math.floor(Ye.height*yn),U.isDataArrayTexture?Nt=Ye.depth:U.isData3DTexture?Nt=Math.floor(Ye.depth*yn):Nt=1,ee=0,re=0,$t=0}st!==null?(De=st.x,Le=st.y,Ke=st.z):(De=0,Le=0,Ke=0);const ye=fe.convert(j.format),Kt=fe.convert(j.type);let an;j.isData3DTexture?(z.setTexture3D(j,0),an=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),an=V.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),an=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const Te=V.getParameter(V.UNPACK_ROW_LENGTH),An=V.getParameter(V.UNPACK_IMAGE_HEIGHT),en=V.getParameter(V.UNPACK_SKIP_PIXELS),qn=V.getParameter(V.UNPACK_SKIP_ROWS),Va=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ye.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ye.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ee),V.pixelStorei(V.UNPACK_SKIP_ROWS,re),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);const We=U.isDataArrayTexture||U.isData3DTexture,dn=j.isDataArrayTexture||j.isData3DTexture;if(U.isDepthTexture){const yn=Zt.get(U),Ln=Zt.get(j),On=Zt.get(yn.__renderTarget),ds=Zt.get(Ln.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,On.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let ha=0;ha<Nt;ha++)We&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(U).__webglTexture,Q,$t+ha),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(j).__webglTexture,St,Ke+ha)),V.blitFramebuffer(ee,re,At,Tt,De,Le,At,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||U.isRenderTargetTexture||Zt.has(U)){const yn=Zt.get(U),Ln=Zt.get(j);wt.bindFramebuffer(V.READ_FRAMEBUFFER,jc),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,kl);for(let On=0;On<Nt;On++)We?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yn.__webglTexture,Q,$t+On):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yn.__webglTexture,Q),dn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ln.__webglTexture,St,Ke+On):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ln.__webglTexture,St),Q!==0?V.blitFramebuffer(ee,re,At,Tt,De,Le,At,Tt,V.COLOR_BUFFER_BIT,V.NEAREST):dn?V.copyTexSubImage3D(an,St,De,Le,Ke+On,ee,re,At,Tt):V.copyTexSubImage2D(an,St,De,Le,ee,re,At,Tt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else dn?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(an,St,De,Le,Ke,At,Tt,Nt,ye,Kt,Ye.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(an,St,De,Le,Ke,At,Tt,Nt,ye,Ye.data):V.texSubImage3D(an,St,De,Le,Ke,At,Tt,Nt,ye,Kt,Ye):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,St,De,Le,At,Tt,ye,Kt,Ye.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,St,De,Le,Ye.width,Ye.height,ye,Ye.data):V.texSubImage2D(V.TEXTURE_2D,St,De,Le,At,Tt,ye,Kt,Ye);V.pixelStorei(V.UNPACK_ROW_LENGTH,Te),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,An),V.pixelStorei(V.UNPACK_SKIP_PIXELS,en),V.pixelStorei(V.UNPACK_SKIP_ROWS,qn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Va),St===0&&j.generateMipmaps&&V.generateMipmap(an),wt.unbindTexture()},this.copyTextureToTexture3D=function(U,j,rt=null,st=null,Q=0){return Fc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,j,rt,st,Q)},this.initRenderTarget=function(U){Zt.get(U).__webglFramebuffer===void 0&&z.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?z.setTextureCube(U,0):U.isData3DTexture?z.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?z.setTexture2DArray(U,0):z.setTexture2D(U,0),wt.unbindTexture()},this.resetState=function(){F=0,R=0,B=null,wt.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const{sin:Lt,cos:Vn,PI:je,max:Nn,min:zl,floor:fx}=Math,yi=2*je,Vi=r=>zl(1,Nn(0,r)),Wt=(r,e,i)=>{const s=Vi((i-r)/(e-r));return s*s*(3-2*s)},$e=r=>r-fx(r),Qt=r=>$e(7317*Lt(r*71.31+2.387));function cn(r,e,i,s,l,c,d){r.strokeStyle=d,r.lineWidth=c,r.beginPath(),r.moveTo(e,i),r.lineTo(s,l),r.stroke()}function Ne(r,e,i,s,l,c,d=0){r.beginPath(),r.ellipse(e,i,s,l,0,0,yi),d?(r.strokeStyle=c,r.lineWidth=d,r.stroke()):(r.fillStyle=c,r.fill())}function Ge(r,e,i,s,l,c){r.save(),r.translate(e,i),r.scale(s,l);const d=r.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,c),d.addColorStop(1,"transparent"),r.fillStyle=d,r.fillRect(-1,-1,2,2),r.restore()}const kc=new WM([[1812,886],[1720,894],[1640,898],[1555,898],[1468,893],[1378,883],[1249,868],[1140,862],[1030,871],[920,894],[800,924],[680,950],[560,961],[460,952],[350,926],[250,894],[150,856],[100,837]].map(([r,e])=>new at(r,e,0)));kc.arcLengthDivisions=2048;const Er=kc.getLength(),bl=Er/22;function op(r){const e=Vi(r/Er);return kc.getPointAt(e).addScaledVector(kc.getTangentAt(e),r-e*Er)}function F3(r,e){const i=(e<3?e-3:(e-3)%64.64)*bl,s=(e-3+64.64)%64.64,l=s>63?s-64.64:s;if(l>-.85&&l<.65&&(r.save(),r.globalAlpha=Wt(-.85,0,l)*Wt(.65,.08,l),r.clip(new Path2D("M1779 895 Q1790 793 1821 824 Q1832 837 1817 891 Z")),Ge(r,1804,865,29,52,"#ffc16e"),r.restore()),i<0||i>Er*2.12+2)return;r.save(),r.beginPath(),r.moveTo(20,760),r.lineTo(1760,760),r.lineTo(1803,835),r.lineTo(1812,886),r.lineTo(1860,1020),r.lineTo(20,1020),r.clip();const c=(1.12*Er-128)/22;for(let h=23;h>=0;h--){const m=h===0?78:h===1?50:c,g=i-(h===0?39:h===1?103:128+(h-1.5)*c);if(g<-m||g>Er+m)continue;const v=op(g-m*.34),p=op(g+m*.34);r.save(),r.translate((v.x+p.x)/2,(v.y+p.y)/2),r.rotate(Math.atan2(v.y-p.y,v.x-p.x)),r.translate(-m/2,-1),r.fillStyle="#181c25",r.fillRect(0,-5,m+.6,4);for(let _=0;_<4;_++)Ne(r,m*(_<2?.13+_*.1:.76+(_-2)*.1),-2,2.3,2,"#12151c");if(r.fillStyle="#241d21",r.fillRect(1,-15,m-2,11),r.fillStyle="#36323a",r.fillRect(1,-16,m-2,2),cn(r,2,-16,m-2,-16,.9,"#efc69a"),h>=2){for(let _=0;_<10;_++){const y=5+_*7.5;r.fillStyle=Qt(h*19+_)>.33?"#e1ae6a":"#765342",r.fillRect(y,-13,5,6),r.fillStyle="#593727",r.fillRect(y+2,-13,.7,6)}cn(r,2,-5,m-2,-5,.8,"#b3906b"),h===23&&Ge(r,1,-7,7,6,"#ff5422")}else if(!h){r.fillStyle="#161a22",r.fillRect(2,-17,56,13),r.fillRect(58,-21,18,16),r.fillRect(9,-25,5,10),r.fillRect(7,-26,9,3),r.fillStyle="#efbb77",r.fillRect(64,-18,6,6);for(let _=0;_<3;_++)Ne(r,17+_*11,-5,5,5,"#574948",1);Ge(r,2,-10,11,6,"#ffe1aa")}r.restore()}r.restore();const d=r.createLinearGradient(100,0,350,0);if(d.addColorStop(0,"black"),d.addColorStop(1,"transparent"),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle=d,r.fillRect(0,700,350,380),r.restore(),i>12&&i<Er+3.4*bl)for(let h=0;h<46;h++){const m=3.4*$e(h/46+e/3.4);if(m*bl>i-12||i-12-m*bl>Er)continue;const g=op(i-12-m*bl);r.save(),r.globalAlpha=.55*(1-m/3.4)*Wt(115,330,g.x),Ge(r,g.x-10*m-m*m*(3+2*Lt(e*.95)),g.y-25-26*m+Lt(h*3)*m*4,9+m*15,6+m*10,"#fff9ed"),r.restore()}}function cm(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(.7+Lt(l)*1.25),r.scale(s,s*(.13+.87*Math.abs(Vn(l*.73)))),r.beginPath(),r.moveTo(-1,0),r.quadraticCurveTo(0,-.76,1,0),r.quadraticCurveTo(.2,.72,-1,0),r.fillStyle=Vn(l*.73)>0?"#f0ba59":"#b27632",r.fill(),cn(r,-1,0,.8,0,.06,"#fff1b5"),r.restore()}const H3=new Path2D("M453 427L500 425 642 471 607 473Z M551 481L612 475 752 555 696 563Z M720 480L763 473 868 526 840 536Z");function G3(r,e){r.save(),r.clip(H3),Ge(r,925-520*$e(e/17),490,137,119,"rgba(29,55,91,.17)"),r.restore(),F3(r,e);for(let i=0;i<56;i++){const s=i%3,l=2200*$e(Qt(i)-e*[1,3,7][s]/2200)-140,c=[375,715,1015][s]+Qt(i+21)*122+14*Lt(e*.35+i);Ge(r,l,c,120+Qt(i)*146,30+45*Qt(i+9),"rgba(209,228,252,"+(.06+.09*(1+Lt(i+e*.31))/2)+")")}for(let i=0;i<2;i++){const s=$e(e/13+i*.51);r.globalAlpha=Lt(je*s),cm(r,1e3-80*s+18*Lt(e+i),452+s*202,5,e+i)}r.globalAlpha=1,Ge(r,917+55*Lt(e*.5),626,60,10,"rgba(255,226,148,"+(.36+.3*Lt(e))+")");for(let i=0;i<38;i++)Ne(r,1130+Qt(i)*435+Lt(i+e)*10,440*$e(Qt(i+5)-e*.024),.7+V3(i),1,"rgba(255,245,205,.52)")}function V3(r){return Qt(r+118)}function hx(r,e,i){const s=i?e%23:e%29,l=s-(i?s<6?3.2:s<14?10:18:s<10?5.6:s<19?14:25),c=Wt(0,i?.09:.075,l)*Wt(i?.28:.245,.115,l);if(!c)return;const d=i?[[1402,342,8.5,5,-.14],[1432,345,8.8,5,.14]]:[[1094,356,21,8,.31],[1159,383,11,6,.67]];for(const[h,m,g,v,p]of d)r.save(),r.translate(h,m),r.rotate(p),r.beginPath(),r.moveTo(-g,0),r.quadraticCurveTo(0,-v*2.7,g,0),r.quadraticCurveTo(0,v*(-2.7+5*c),-g,0),r.fillStyle=i?"#d7a18f":h<1120?"#714638":"#d3844c",r.fill(),r.beginPath(),r.moveTo(-g,0),r.quadraticCurveTo(0,v*(-2.2+4*c),g,0),r.lineWidth=i?1.35:h>1120?1.3:2.2,r.strokeStyle=i?"#764739":h>1120?"#8e4522":"#341d18",r.stroke(),r.restore()}const k3=new Path2D("M645 658 L827 619 1026 764 708 837 Z");function X3(r,e){const i=e%14,s=Wt(.3,4,i),l=Wt(4,12,i),c=788+47*Lt(3*s*je)*(1-s)-141*l,d=233+481*s+46*l;if(r.save(),r.globalAlpha=Wt(.3,1,i)*Wt(12,11,i),i>=4){r.clip(k3);for(const m of[0,.42]){const g=(i-4-m)/2.4;g>0&&g<1&&(r.save(),r.globalAlpha=.75*(1-g),Ne(r,788,714,72*g,22*g,"#fff3c9",1.9),Ne(r,788,716,72*g,22*g,"#31556da0",1.3),r.restore())}}r.translate(c,d);const h=Wt(3.75,4.16,i);h>0&&Ne(r,1,3,16*h,3,"#24364799"),r.scale(1,1-.34*h),cm(r,0,0,17,zl(4,i)*2.25+.17*Lt(i*1.8)),r.restore()}function q3(r,e){X3(r,e),hx(r,e,!0);for(const i of[!1,!0]){r.save(),r.translate(i?1393:1540,i?925:276),r.rotate(i?.12:.18);const s=i?108:107,l=i?48:24;for(let c=0;c<84;c++){const d=yi*(c/84+e/(i?-32:12)),h=s*Vn(d),m=l*Lt(d);if(i&&h<12&&h>-38&&m<-25||!i&&m<0&&Math.abs(h)<88)continue;const g=(e+5.7-(i?.32:0))%6;if(g<1.2){const p=Vn(d-(1.72-g*1.86));p>.948&&(r.save(),r.globalAlpha=Wt(.948,1,p)*Lt(je*g/1.2),cn(r,h*.95,m*.95,h*1.05,m*1.05,4,"#dbffff"),Ge(r,h,m,13,8,"#72f4ff"),r.restore())}const v=c%7===0?.88:.951;cn(r,h*v,m*v,h,m,c%7?1.1:2.4,c%7?"#88e8fcbb":"#efffff"),c%28===0&&Ge(r,h,m,16,11,"#91efff")}if(i){const c=$e(e/7);r.globalAlpha=.65*Lt(c*je),Ne(r,0,0,s*c,l*c,"#adfcff",2)}r.restore()}Ge(r,1393,892,45,16,"rgba(109,238,255,"+(.16+.14*Lt(e*.91))+")");for(let i=0;i<2;i++){const s=$e((e-i*.26)/8.8)*3.5;s<1&&(r.globalAlpha=.7*Lt(s*je),Ne(r,738,505,96*s,23*s,"#fff2ca",1.5),r.globalAlpha=1)}Ge(r,521,577,14,26,"rgba(255,236,176,"+(.2+.15*Lt(e))+")")}const dx=r=>{const e=new Image;return e.src="/cassell-chronicle/assets/cinema/"+r+".png",e},Xc=dx("prince89"),px=dx("guestSource"),Y3=new Path2D("M234 138 L244 149 231 158 230 165 214 171 201 201 196 201 188 216 174 230 130 224 110 236 90 272 86 278 109 301 128 333 137 349 112 366 113 389 128 417 124 424 132 454 143 365 155 388 201 407 204 366 215 366 240 383 276 366 327 365 331 411 330 495 357 448 373 428 369 420 382 408 380 401 397 365 367 359 338 343 314 285 334 270 334 199 337 196 331 151 324 146 295 146 282 132 277 119 Z M175 267 L197 268 216 243 216 257 204 281 192 276 Z");let Mr;function W3(r){if(!Mr){const e=document.createElement("canvas");e.width=440,e.height=587;const i=e.getContext("2d",{willReadFrequently:!0});Z3(i);const s=i.getImageData(0,0,440,587);for(let h=0;h<s.data.length;h+=4){const[m,g,v]=[s.data[h],s.data[h+1],s.data[h+2]];v>155&&g>140&&v-m>18&&(s.data[h+3]=0)}i.putImageData(s,0,0),Mr=document.createElement("canvas"),Mr.width=440,Mr.height=670;const l=Mr.getContext("2d",{willReadFrequently:!0});for(let h=0;h<440;h++){const m=h-220,g=378-.31*m,v=178-.135*m;l.drawImage(e,h,0,1,165,h,v-165,1,165),l.drawImage(e,h,165,1,200,h,v,1,g-v),l.drawImage(e,h,365,1,222,h,g,1,222)}const c=document.createElement("canvas");c.width=440,c.height=670;const d=c.getContext("2d",{willReadFrequently:!0});for(let h=0;h<670;h++){const m=.135*zl(0,h-330);d.drawImage(Mr,0,h,440,1,m,h,440,1)}Mr=c}r.drawImage(Mr,1377,466,286,381*670/587)}function Z3(r){r.save(),r.save();const e=new Path2D("M0 0H440V130H288L284 124 279 133 247 148 225 143 200 148 195 130H0Z M143 350L153 368 205 369 204 400 253 430 250 550 175 580 0 587 0 477 134 462 147 395Z");r.clip(e),r.drawImage(Xc,0,0,440,587),r.restore(),r.clip(Y3,"evenodd"),r.drawImage(px,0,0,440,587),r.strokeStyle="rgba(38,29,31,.75)",r.lineWidth=4,r.stroke(new Path2D("M104 365L147 365M275 365L352 365M373 365L398 365")),r.restore()}const mx=[],go=document.createElement("canvas");function j3(r){if(go.width===540||!r.naturalWidth)return;go.width=540,go.height=590;const e=go.getContext("2d",{willReadFrequently:!0});e.drawImage(r,1200,120,540,590,0,0,540,590);const i=e.getImageData(0,0,540,590),s=i.data,l=[[385,46,54,12,.33],[369,133,56,39,.16],[343,205,29,21,.22],[408,247,34,21,.4],[306,279,48,23,.5],[67,335,26,9,-.25],[310,400,40,43,0],[496,387,29,13,-.61],[223,541,93,25,.14]],c=new Float32Array(s),d=[];for(let h=0;h<590;h++)for(let m=0;m<540;m++)s[(h*540+m)*4+3]=0;for(const[h,m,g,v,p]of l){const _=Vn(p),y=Lt(p);for(let E=Nn(1,m-g-v);E<zl(589,m+g+v);E++)for(let T=Nn(1,h-g-v);T<zl(539,h+g+v);T++){const M=T-h,S=E-m,L=Math.pow(Math.abs((M*_+S*y)/g),4)+Math.pow(Math.abs((S*_-M*y)/v),4);if(L>2.65)continue;const D=(E*540+T)*4;s[D+3]===0&&d.push(D),s[D+3]=Nn(s[D+3],255*Wt(2.65,1,L))}}for(const h of d){const m=Math.floor(h/2160),g=h/4%540,v=(m*540+(m>470?328:g>260?207:109))*4;for(let p=0;p<3;p++)c[h+p]=s[v+p]}for(let h=0;h<130;h++)for(const m of d)for(let g=m;g<m+3;g++){const v=(c[g-4]+c[g+4]+c[g-2160]+c[g+2160])*.25;c[g]+=1.88*(v-c[g])}for(const h of d)for(let m=0;m<3;m++)s[h+m]=c[h+m]+(Qt(h)-.5)*1.4;e.putImageData(i,0,0);for(const[h,m,g,v]of[[1466,476,84,84],[1334,629,181,63]]){const p=document.createElement("canvas");p.width=g,p.height=v;const _=p.getContext("2d",{willReadFrequently:!0});_.drawImage(r,h,m,g,v,0,0,g,v);const y=_.getImageData(0,0,g,v);for(let E=0;E<g*v;E++){const T=E*4,M=((m-120+Math.floor(E/g))*540+h-1200+E%g)*4;y.data[T+3]=s[M+3]*Wt(9,43,s[M+2]-y.data[T+2])}_.putImageData(y,0,0),mx.push(p)}}function A1(r,e,i,s,l){r.save(),r.translate(e,i),r.scale(s,s),r.rotate(-.24);const c=Wt(-.55,.28,Vn(l*.153)),d=Lt(l)*.79*c+.36+.12*(1-c);for(const h of[-1,1]){r.save(),r.scale(h,1),r.rotate(.1*Vn(l));const m=-d*.48;r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(.18,m*.8,.5,m);for(let v=1;v<=6;v++)r.quadraticCurveTo(.54-v*.045,m+v*.026+.018,.51-v*.045,m+v*.019);r.quadraticCurveTo(.1,.12,0,.06);const g=r.createLinearGradient(0,0,.43,m);g.addColorStop(0,h===1?"#fae2c3":"#c99e76"),g.addColorStop(1,"#fffdf5"),r.fillStyle=g,r.fill(),r.strokeStyle="#fff7dc",r.lineWidth=.009,r.stroke(),r.restore()}r.fillStyle="#fff7e1",r.beginPath(),r.moveTo(-.23,.12),r.lineTo(-.19,.2),r.lineTo(.07,.03),r.fill(),Ne(r,0,.03,.12,.054,"#fff7e9"),Ne(r,.106,-.015,.042,.04,"#fff8ee"),cn(r,.14,-.018,.184,-.012,.016,"#d39a54"),r.restore()}function K3(r,e,i,s,l,c,d,h){const m=d%16,g=(h%13-3.1)/.85;if(g>0&&g<1){r.save(),r.globalAlpha=Lt(je*g);const v=1085+37*g,p=683-43*g;cn(r,v-3,p+4,v+3,p-4,1.7,"#fff5c9"),Ge(r,v,p,9,6,"#ffe19a"),r.restore()}(e%29<l||e%29>l+.26)&&hx(r,e,!1),go.width===540&&r.drawImage(go,1200,120),mx.forEach((v,p)=>{const _=$e(c/(10+p*3)+(p?.77:.59));r.save(),r.globalAlpha=Wt(0,.14,_)*Wt(1,.81,_)*(1-i*Wt(390,460,_*855)),r.translate(1435+105*Lt(_*6+p)+p*68,855*_),r.rotate(1.15*Lt(_*8+p));const y=Vn(_*17);r.scale(.94,p===0?.1+.9*Math.abs(y):.79+.21*y),p===0&&y<0&&(r.globalAlpha*=1-.36*Wt(0,.25,-y)),r.drawImage(v,-v.width/2,-v.height/2),r.restore()});for(let v=0;v<5;v++){let p=$e((c+1.4*v)/8.7);r.globalAlpha=Lt(p*je)*.94;const _=v<2?420+132*v+95*Lt(5*p+v):1210+68*v+p*150+60*Lt(5*p+v);i&&_>1360&&p>.35&&p<.8&&(r.globalAlpha*=1-i),cm(r,_,-12+1140*p,15+v*4,c*1.7+v)}r.globalAlpha=1;for(let v=0;v<7;v++){const p=$e(d/12.4+v/7);r.globalAlpha=Wt(0,.12,p)*Wt(1,.87,p)*(1-i*.78*Wt(340,440,490-460*p)),A1(r,1302+363*p+74*Lt(v*8+p*2),465+v*9-498*p-52*Lt(4*p+v),[38,64,49,85,46,58,36][v],v*3+11*d-3.45*Lt(3.1*d+v))}if(!s&&m>2&&m<3&&(r.globalAlpha=.78*Lt(je*(m-2))*(1-Wt(0,.45,i)),A1(r,1970-530*(m-2),345-375*(m-2),246,d*11)),r.globalAlpha=1,!i&&m>7&&m<9){const v=(m-7)/2;r.globalAlpha=Lt(v*je)*.65,Ge(r,1110,606+65*v,19,13,"#fff4b6"),r.globalAlpha=1}if(i>0&&Xc.naturalWidth){if(r.save(),r.translate(1534,707),r.rotate(-.31),r.globalAlpha=i*.74,Ne(r,0,2,56,3,"rgba(16,20,30,.35)"),r.restore(),r.save(),r.globalAlpha=Wt(.12,.81,i),i<1){r.beginPath();for(let v=0;v<2;v++)for(let p=0;p<=60;p++){const _=5*(v?60-p:p);r.lineTo(1372+_,702+(v?1:-1)*(i*(v?215:340)+8*Lt(_*.17)+5*Lt(_*.47)))}r.clip()}px.naturalWidth?W3(r):r.drawImage(Xc,1377,466,286,381),r.restore()}}function Q3(r,e,i,s,l,c,d){const h=e%19,m=h>4&&h<4.85&&s<0?Lt((h-4)*3.69)**2:0,g=e%6.7;if(g<1.2){const p=Nn(0,g-.82)**2;Ne(r,1075-160*p,356+1490*p,2,1+g*3,"#bef2ffb3")}m&&(r.globalAlpha=m,Ge(r,636,91,520,275,"#a3dcffab"),Ge(r,1070,366,120,80,"#a4e6ff88"),cn(r,711,992,910,858,3,"#c9efff"),r.globalAlpha=1);for(let p=0;p<(d?100:240);p++){const _=p<9?i:p<125?.85*i+.15*e:.68*i+.32*e,E=$e(_*(.45+.5*Qt(p+3))+Qt(p+7))*1250-80,T=2100*Qt(p)-200+E*.215;if(T>1100&&T<1490&&E<405)continue;const M=Wt(1300,1690,T)*Wt(550,930,E),S=Wt(.13,.79,M*l);if(S>=1)continue;const L=p<9?3.4:1.1,D=((p<9?118:59)*c+2)*(1-S);cn(r,T,E,T-D*.215,E-D,L,M>.4?"#ffd6936a":p<9?"#cce6ff8c":"#c3e2ff48"),p<9&&c<.65&&Ne(r,T,E,3.6,6.3,"#dcfaffae",1.3)}for(let p=0;p<12;p++){const _=$e(i*1.52+Qt(p)),y=p===0?737:p===1?862:560+405*Qt(p+12),E=p===0?610:p===1?323:655-(y-560)*.85+210*(Qt(p+27)-.5);if(_<.53){const T=(.53-_)*560;cn(r,E-T*.215-5,y-T-22,E-T*.215,y-T,1.4,"#c9eaff85");continue}if(r.globalAlpha=(1-_)*1.55,Ne(r,E,y,1+36*(_-.53),.5+7*(_-.53),"#ffdfad",1.5),p<2){const T=(_-.53)*46;for(const M of[-1,1])cn(r,E+M*T,y-1,E+M*T+7,y-1,2.2,"#ffcf8c"),cn(r,E+M*T-4,y+2,E+M*T+4,y+2,2,"#362b36")}r.globalAlpha=1}const v=i%5.6-1;if(v>0&&v<1.83){const p=Wt(0,1.38,v),_=Nn(0,v-1.38),y=1009-30*p+_*10,E=735+47*p+_*_*704;r.save(),r.globalAlpha=Wt(0,.6,v)*Wt(1.83,1.64,v),Ne(r,y,E,3.5,5+_*13,"#263346"),Ne(r,y-1,E-2,1.8,3,"#caecff"),r.restore()}if(s>.32&&s<1.84){const p=Wt(.32,1.86,s),_=1615+39*p,y=678+185*p;r.globalAlpha=Wt(.32,.54,s)*Wt(1.84,1.53,s),Ne(r,_,y,4,9,"#a0bedb",1.5),Ge(r,_+1,y+4,6,6,s>1?"#ffb245":"#fff"),r.globalAlpha=1}Ge(r,1520,995,260,205,"rgba(255,91,9,"+(.13+.64*l)+")");for(let p=0;p<15;p++){const _=$e(e*(.7+Qt(p)*.5)+Qt(p)),y=1490+Qt(p)*276+95*_,E=1010-(y-1490)*.52-_*90;r.globalAlpha=Lt(je*_)*(.45+l*.5),cn(r,y,E,y+2+l*15,E-5-l*19,1+Qt(p)*2,"#ffb44e")}if(r.globalAlpha=1,l>0){r.save(),r.globalAlpha=l;for(let p=0;p<19;p++){const _=$e(e*1.45+Qt(p)),y=Lt(je*_),E=1485+205*Qt(p+23),T=1017-(E-1485)*.52,M=35+y*(45+125*Qt(p+6)),S=M*(.26+.76*Qt(p)),L=28*Lt(e*9+p*2);r.beginPath(),r.moveTo(E,T),r.bezierCurveTo(E+M*.35,T-5-L,E+M*.47,T-S*.86+L,E+M,T-S),r.bezierCurveTo(E+M*.51,T-S*.76+L,E+M*.48,T+19-L,E,T),r.fillStyle=p%3?"#ff721fb0":"#ffda74bb",r.fill(),r.strokeStyle="#ffde8ca6",r.lineWidth=1.6,r.stroke()}for(let p=0;p<33;p++){const _=$e(e*1.32+Qt(p)),y=1502+280*Qt(p+44)+90*_,E=1020-(y-1500)*.47-180*_;cn(r,y,E,y+10,E-13,2,"#ffc46adc")}for(let p=0;p<12;p++)Ge(r,1650+p*14+Lt(e*6+p)*23,900-p*27,45,80,"#fff1d637");cn(r,804,932,921,853,4,"#ffdc85");for(let p=0;p<30;p++){const _=715+p*9,y=803-p*5+12*Lt(p+e*3);cn(r,y,_,y+47*Qt(p),_,3,"#ffab5759")}r.restore()}}const C1=[[82,118,1.2],[128,72,1.3],[218,124,1],[335,58,1.4],[412,56,1.2],[538,44,1.3],[582,84,1.2],[674,48,1.5],[748,138,1.1],[798,42,1.3],[842,62,1.4],[1156,52,1.3],[1834,92,1.1],[272,232,1],[616,186,1.1],[1212,152,1]],R1=[[1790,298,6.8,"rgba(255,112,96,","rgba(255,196,178,"],[296,590,9.4,"rgba(138,224,255,","rgba(225,248,255,"]],w1=[[1274,598],[1398,566],[1522,710],[1178,638],[1400,860]],D1=[[[475,1072],[575,965],[685,882],[762,815],[838,762]],[[358,1082],[455,1004],[548,922],[635,860],[712,812]],[[588,1080],[695,985],[786,916],[864,855],[912,795]]],lp=[[[710,412],[728,336],[775,294],[828,304],[856,355],[852,422]],[[758,415],[774,328],[804,298],[826,352],[818,422]],[[352,470],[372,315],[455,310],[486,445],[618,515],[685,455]],[[1018,224],[1086,178],[1144,245],[1175,370],[1060,445],[986,488],[795,680]],[[142,760],[255,725],[292,608],[352,602],[388,705],[682,688],[630,775],[330,965]],[[1045,134],[972,85],[892,132],[894,248],[982,305],[1160,215],[1365,118],[1610,96],[1810,178]]];function J3(r,e,i,s,l){r.save(),r.translate(e,i),r.rotate(l);const c=Math.max(.75,s*.13);r.strokeStyle="rgba(234,247,255,0.9)",r.lineWidth=c,r.lineCap="round";for(let d=0;d<6;d++){const h=d*yi/6,m=Vn(h),g=Lt(h);if(r.beginPath(),r.moveTo(0,0),r.lineTo(m*s,g*s),s>=4.2){const v=m*s*.58,p=g*s*.58,_=s*.34;r.moveTo(v,p),r.lineTo(v+Vn(h+.62)*_,p+Lt(h+.62)*_),r.moveTo(v,p),r.lineTo(v+Vn(h-.62)*_,p+Lt(h-.62)*_)}r.stroke()}Ne(r,0,0,s*.22,s*.22,"rgba(255,253,245,0.95)"),r.restore()}function $3(r,e,i,s,l,c){const d=r.createRadialGradient(e,i,0,e,i,s);c?(d.addColorStop(0,"rgba(255,244,225,"+(l*.85).toFixed(3)+")"),d.addColorStop(.55,"rgba(240,234,245,"+(l*.42).toFixed(3)+")"),d.addColorStop(1,"rgba(220,235,255,0)")):(d.addColorStop(0,"rgba(232,246,255,"+(l*.85).toFixed(3)+")"),d.addColorStop(.52,"rgba(195,228,255,"+(l*.38).toFixed(3)+")"),d.addColorStop(1,"rgba(180,220,255,0)")),r.fillStyle=d,r.beginPath(),r.arc(e,i,s,0,yi),r.fill()}function vo(r,e,i,s,l,c,d,h,m){r.save(),r.translate(e,i),r.rotate(c),r.globalAlpha=d;const g=r.createLinearGradient(-s,0,s,0);if(g.addColorStop(0,"rgba(180,232,255,0)"),g.addColorStop(.32,m),g.addColorStop(.5,h),g.addColorStop(.68,m),g.addColorStop(1,"rgba(180,232,255,0)"),r.fillStyle=g,r.beginPath(),r.moveTo(-s,0),r.quadraticCurveTo(0,-1.6,s,0),r.quadraticCurveTo(0,1.6,-s,0),r.closePath(),r.fill(),l>1){const v=r.createLinearGradient(0,-l,0,l);v.addColorStop(0,"rgba(255,245,210,0)"),v.addColorStop(.35,m),v.addColorStop(.5,h),v.addColorStop(.65,m),v.addColorStop(1,"rgba(255,245,210,0)"),r.fillStyle=v,r.beginPath(),r.moveTo(0,-l),r.quadraticCurveTo(1.3,0,0,l),r.quadraticCurveTo(-1.3,0,0,-l),r.closePath(),r.fill()}r.restore()}function U1(r,e,i,s=1,l=!1){const c=Wt(.22,.44,e)*Wt(4.65,3.85,e),d=Nn(0,1-i/.65),h=c*d*s;if(h<=.008)return;const m=l?0:Wt(.24,.39,e)*Wt(1.18,.48,e),g=l?1:1-.24*Wt(.26,.5,e)*Wt(4.3,3.6,e),v=[[1278.5,407.2,13.4,8.6,7.8,.1],[1346.5,415.4,14.2,8.5,8.2,.06]];for(const[p,_,y,E,T,M]of v){r.save(),r.translate(p,_),r.rotate(M),r.beginPath(),r.moveTo(-y,-.5),r.quadraticCurveTo(0,-E*1.95,y,-.5),r.quadraticCurveTo(0,E*2.15,-y,-.5),r.closePath(),r.clip();const S=r.createLinearGradient(0,-T,0,T*1.05);S.addColorStop(0,"rgba(42,26,8,"+(.94*h).toFixed(3)+")"),S.addColorStop(.3,"rgba(128,84,22,"+(.92*h).toFixed(3)+")"),S.addColorStop(.56,"rgba(232,182,74,"+(.94*h).toFixed(3)+")"),S.addColorStop(.78,"rgba(255,232,146,"+(.96*h).toFixed(3)+")"),S.addColorStop(.94,"rgba(170,236,255,"+(.92*h).toFixed(3)+")"),S.addColorStop(1,"rgba(54,84,112,"+(.85*h).toFixed(3)+")"),r.fillStyle=S,r.beginPath(),r.ellipse(0,.6,T*1.02,T*1.02,0,0,yi),r.fill(),r.strokeStyle="rgba(24,30,46,"+(.88*h).toFixed(3)+")",r.lineWidth=1.25,r.beginPath(),r.ellipse(0,.6,T*.99,T*.99,0,0,yi),r.stroke(),r.save(),r.globalCompositeOperation="lighter";const L=r.createRadialGradient(0,T*.42,.5,0,T*.42,T*.68);L.addColorStop(0,"rgba(255,246,196,"+(.72*h).toFixed(3)+")"),L.addColorStop(.6,"rgba(165,232,255,"+(.42*h).toFixed(3)+")"),L.addColorStop(1,"rgba(165,232,255,0)"),r.fillStyle=L,r.beginPath(),r.arc(0,T*.42,T*.68,0,yi),r.fill(),r.globalAlpha=.72*h,r.strokeStyle="#ffefc2",r.lineWidth=.65,r.beginPath(),r.arc(0,.6,T*.62,0,yi),r.stroke();for(let w=0;w<8;w++){const P=w*yi/8+e*.52;cn(r,Vn(P)*T*.4,.6+Lt(P)*T*.4,Vn(P)*T*.84,.6+Lt(P)*T*.84,.5,w%2===0?"#ffeeb8":"#b8ecff")}r.globalCompositeOperation="source-over",r.globalAlpha=.96*h,Ne(r,0,.6,T*.34*g,T*.41*g,"#09101d"),Ne(r,0,.6,T*.37*g,T*.44*g,"rgba(255,222,126,"+(.82*h).toFixed(3)+")",.65);const D=r.createLinearGradient(0,-T,0,-T*.12);if(D.addColorStop(0,"rgba(16,12,18,"+(.62*h).toFixed(3)+")"),D.addColorStop(1,"rgba(16,12,18,0)"),r.fillStyle=D,r.fillRect(-y,-E*1.2,y*2,E*1.1),Ne(r,-T*.36,-T*.3,1.8,1.5,"rgba(255,254,248,0.98)"),Ne(r,T*.34,T*.36,.95,.85,"rgba(205,244,255,0.94)"),r.restore(),r.restore(),!l){r.save(),r.globalCompositeOperation="lighter";const w=22+m*72,P=5+m*14;vo(r,p,_+.6,w,P,M+.03,(.46+.46*m)*h,"rgba(255,250,230,0.96)","rgba(244,202,102,0.58)"),vo(r,p-2.4,_-2,9+m*15,9+m*15,M+.78,(.32+.38*m)*h,"rgba(235,252,255,0.92)","rgba(155,228,255,0.48)"),Ge(r,p,_+1.5,T*1.28,T*1.15,"rgba(248,208,112,"+(.16*h).toFixed(3)+")"),r.restore()}}}function tC(r,e){if(e<=.005)return;const i=[[1278,407,13.5,9.2,.1,"#ab9591","#3d2f2e"],[1346,415,14.5,8.8,.06,"#ac9797","#392b2c"]];for(const[s,l,c,d,h,m,g]of i){if(r.save(),r.translate(s,l),r.rotate(h),r.beginPath(),r.moveTo(-c,-1),r.quadraticCurveTo(0,-d*2.15,c,-1),r.quadraticCurveTo(0,d*(-1.95+3.7*e),-c,-1),r.fillStyle=m,r.fill(),e>.35){const v=(e-.35)/.65;r.beginPath(),r.moveTo(-c*.9,1.5),r.quadraticCurveTo(0,d*1.45,c*.9,1.5),r.quadraticCurveTo(0,d*(1.45-.85*v),-c*.9,1.5),r.fillStyle=m,r.fill()}r.beginPath(),r.moveTo(-c*1.02,-.8),r.quadraticCurveTo(0,d*(-1.85+3.55*e),c*1.02,-.5),r.lineWidth=1.95,r.lineCap="round",r.strokeStyle=g,r.stroke(),r.restore()}}function eC(r,e,i,s,l,c,d,h,m,g,v,p,_){let y=0;if(!_)if(l>=0)l>=.12&&l<=.32?y=Wt(.12,.2,l)*Wt(.32,.24,l):l>=4.55&&l<=4.88&&(y=Wt(4.55,4.65,l)*Wt(4.88,4.71,l));else{const L=e%37,D=[4.8,12.6,21.9,31.4];for(const w of D){const P=L-w;if(P>=0&&P<=.285){y=Wt(0,.085,P)*Wt(.285,.13,P);break}}}if(l>=0)if(_){const L=Wt(0,.32,l)*Wt(1.1,.68,l);L>0&&U1(r,.75,0,L,!0)}else U1(r,l,y,1,!1);if(y>.01&&tC(r,y),y<.2&&l<0&&!_){const L=.1+.08*Lt(e*.85);r.save(),r.globalCompositeOperation="lighter";for(const[D,w]of[[1278,410],[1346,418]])Ge(r,D,w,7.5,4.5,"rgba(165,232,255,"+L.toFixed(3)+")"),Ne(r,D-2.6,w-4.8,1.2,1.2,"rgba(240,252,255,"+(.28+.22*Lt(e*1.1+D)).toFixed(3)+")");r.restore()}if(!_){r.save(),r.globalCompositeOperation="lighter";for(let D=0;D<C1.length;D++){const[w,P,F]=C1[D],R=.22+.58*(.5+.5*Lt(e*(1.1+D%5*.35)+D*2.3));Ne(r,w,P,F,F,"rgba(232,244,255,"+R.toFixed(3)+")"),R>.68&&F>1.25&&vo(r,w,P,5.5,5.5,0,(R-.62)*1.4,"#ffffff","rgba(195,232,255,0.5)")}const L=e%21;if(L>4.2&&L<5.35){const D=(L-4.2)/1.15,w=145+D*395,P=52+D*112,F=Lt(je*D)*.72,R=r.createLinearGradient(w-95,P-27,w,P);R.addColorStop(0,"rgba(205,238,255,0)"),R.addColorStop(.7,"rgba(225,244,255,"+(F*.45).toFixed(3)+")"),R.addColorStop(1,"rgba(255,253,245,"+F.toFixed(3)+")"),r.strokeStyle=R,r.lineWidth=1.45,r.beginPath(),r.moveTo(w-95,P-27),r.lineTo(w,P),r.stroke(),Ne(r,w,P,1.8,1.8,"rgba(255,253,245,"+F.toFixed(3)+")")}for(let D=0;D<R1.length;D++){const[w,P,F,R,B]=R1[D],N=(e+D*2.4)%F,C=N<1.35?Lt(je*N/1.35):0,H=.14+.68*C*C;Ge(r,w,P,13+C*10,13+C*10,R+(H*.52).toFixed(3)+")"),Ne(r,w,P,1.6+C*.9,1.6+C*.9,B+(.35+H*.62).toFixed(3)+")")}r.restore()}const E=Nn(d,c*.85),T=_?.25:.34+.18*Lt(e*.88)+E*.62;if(r.save(),r.globalCompositeOperation="lighter",Ge(r,1018,114,11+E*10,8+E*7,"rgba(255,176,56,"+Math.min(.95,T).toFixed(3)+")"),Ne(r,1018,114,2.5+E*1.1,2.2+E*.8,"rgba(255,244,198,"+Math.min(1,.55+T*.5).toFixed(3)+")"),vo(r,1018,114,18+E*54,5+E*12,-.08,Math.min(.92,.26+E*.72),"rgba(255,248,214,0.95)","rgba(255,168,52,0.58)"),r.restore(),!_){const L=p?5:10;for(let D=0;D<L;D++){const w=$e(s*(.08+.04*Qt(D+12))+Qt(D+5)),P=885+Qt(D+3)*680+w*115,F=88+Qt(D+19)*175+w*32+Lt(e*.95+D)*9,R=Lt(je*w);if(D%3===0){r.save(),r.globalCompositeOperation="lighter";const B=R*(.34+E*.52);Ne(r,P,F,1.35,1.35,"rgba(255,204,112,"+B.toFixed(3)+")"),r.restore()}else r.save(),r.translate(P,F),r.rotate(e*.7+D),r.fillStyle="rgba(14,17,26,"+(R*.55).toFixed(3)+")",r.fillRect(-2.4,-1,4.8,2),r.restore()}if(d>.06){const D=lp[lp.length-1];r.save(),r.globalCompositeOperation="lighter";for(let w=0;w<D.length-1;w++){const P=w/(D.length-1),F=Math.exp(-(((P-(1-d))*3.6)**2)),R=d*(.16+.78*F);cn(r,D[w][0],D[w][1],D[w+1][0],D[w+1][1],1.4+F*1.4,"rgba(255,206,108,"+R.toFixed(3)+")")}r.restore()}}if(!_){const L=p?4:8;for(let P=0;P<L;P++){const F=$e(s*(.048+.028*Qt(P+81))+P/L),R=P>=L/2,B=R?540+F*640:-140+F*1240,N=R?265+P%4*78+Lt(e*.45+P)*10:695+P%4*68+Lt(e*.36+P)*14,C=Lt(je*F)*(R?.115:.095);Ge(r,B,N,R?115:195,R?14:30,"rgba(210,232,250,"+C.toFixed(3)+")")}const D=Nn(0,Lt(e*.56)*Lt(e*.21)),w=Nn(D*.46,c*.9);if(w>.05||h>.03){const P=$e(e*.14),F=1-h;r.save(),r.globalCompositeOperation="lighter",r.lineCap="round",r.lineJoin="round";for(let R=0;R<D1.length;R++){const B=D1[R];for(let N=0;N<B.length-1;N++){const C=N/(B.length-1),H=Math.exp(-(((C-P)*3.8)**2)),ot=Math.exp(-(((C-F)*4.2)**2)),nt=Math.min(.95,w*(.2+.68*H)+h*(.16+.78*ot));if(nt<.04)continue;const pt=Nn(H*w,ot*h);cn(r,B[N][0],B[N][1],B[N+1][0],B[N+1][1],1.3+pt*1.6,c>.25?"rgba(242,248,255,"+nt.toFixed(3)+")":"rgba(186,230,255,"+nt.toFixed(3)+")")}}r.restore()}}if(!_&&l<0){const L=e%9.6;if(L>1.2&&L<2.85){const D=(L-1.2)/1.65,w=Lt(je*D)*.19,P=1299+D*38,F=460+D*7-Lt(D*je)*6;Ge(r,P,F,13+D*22,8+D*13,"rgba(228,242,255,"+w.toFixed(3)+")")}}if(!_){const L=e%7.6;if(L<.95){const D=fx(e/7.6)%w1.length,[w,P]=w1[D],F=Lt(je*L/.95)*.88;r.save(),r.globalCompositeOperation="lighter",vo(r,w,P,15,15,.15,F,"#f4fffc","rgba(128,255,222,0.72)"),Ge(r,w,P,12,12,"rgba(155,255,232,"+(F*.55).toFixed(3)+")"),r.restore()}}if(!_){const L=p?26:54,w=L+(p?44:92);for(let R=0;R<w;R++){const B=R>=L,N=B?.115+.075*Qt(R+3):.055+.038*Qt(R+7),H=$e(i*N+Qt(R+11))*1160-35,ot=B?30*Lt(i*(1.25+Qt(R+5))+R*2.1)+12*Vn(i*2.1+R*1.4):12*Lt(i*(.95+Qt(R+5))+R*1.9),nt=$e(Qt(R)+s*(B?.032:.013))*2060-70+ot,pt=(nt-1312)/128,ht=(H-412)/104;if(pt*pt+ht*ht<1)continue;const q=B?1.85+Qt(R+17)*2.45:.85+Qt(R+23)*.85,it=B?.55+Qt(R+29)*.38:.28+Qt(R+31)*.26,K=R%6===0?"rgba(255,244,224,"+it.toFixed(3)+")":"rgba(232,246,255,"+it.toFixed(3)+")";Ne(r,nt,H,q,q,K),B&&q>3.2&&Ge(r,nt,H,q*2.4,q*2.4,"rgba(215,240,255,"+(it*.24).toFixed(3)+")")}const P=p?9:22;for(let R=0;R<P;R++){const B=$e(i*(.125+.055*Qt(R+41))+Qt(R+53)),N=B*1180-45,C=$e(Qt(R+61)+s*.042)*2080-80+Lt(i*1.5+R*1.7)*44,H=Math.hypot((C-1312)/205,(N-412)/180),ot=Vi((H-.85)/.42);if(ot<=.02)continue;r.save(),r.globalAlpha=Lt(je*B)*.84*ot;const nt=5.2+Qt(R+71)*4.8;J3(r,C,N,nt,i*(.75+Qt(R))+R),Ge(r,C,N,nt*2.1,nt*2.1,"rgba(202,236,255,0.24)"),r.restore()}const F=p?5:10;for(let R=0;R<F;R++){const B=$e(i*(.165+.06*Qt(R+91))+Qt(R+97)),N=B*1240-80,C=$e(Qt(R+103)+s*.062)*2140-110+Lt(i*1.15+R*2.4)*58,H=Math.hypot((C-1345)/280,(N-505)/300),ot=Vi((H-.85)/.5);if(ot<=.02)continue;const nt=17+Qt(R+109)*23,pt=Lt(je*B)*(.21+Qt(R+113)*.15)*ot;$3(r,C,N,nt,pt,R%4===0)}}if(!_&&v.length){r.save(),r.globalCompositeOperation="lighter";for(const L of v){const D=Nn(0,1-L.age/.55)*.52;if(D<=.02)continue;const w=1.6+(1-L.age/.55)*1.4;Ne(r,L.x,L.y,w,w,"rgba(225,244,255,"+D.toFixed(3)+")"),Ge(r,L.x,L.y,7,7,"rgba(182,226,255,"+(D*.55).toFixed(3)+")")}r.restore()}if(!_)for(const L of g){const D=Vi(L.age/1.05);if(D>=1)continue;const w=Lt(je*D)*(1-D*.25);r.save(),r.globalCompositeOperation="lighter";const P=16+D*(L.zone==="moon"?115:L.zone==="serpent"?98:82);r.globalAlpha=w*.72,Ne(r,L.x,L.y,P,P,L.zone==="serpent"?"#ffcf78":L.zone==="moon"?"#f2f8ff":"#bceaff",1.25*(1-D*.5)),D<.35&&vo(r,L.x,L.y,36*(1-D/.35),18*(1-D/.35),L.x*.03,(1-D/.35)*.85,"#ffffff",L.zone==="serpent"?"rgba(255,204,112,0.65)":"rgba(180,235,255,0.65)");for(let F=0;F<10;F++){const R=F*yi/10+L.x*.017+(F%2?.14:-.11),B=12+D*(54+F%4*24),N=L.x+Vn(R)*B+D*D*28,C=L.y+Lt(R)*B+D*D*18,H=(2.6+F%3*1.4)*(1-D*.45);r.save(),r.translate(N,C),r.rotate(R+D*4.5),r.fillStyle=F%3===0?"rgba(255,242,196,"+(w*.88).toFixed(3)+")":"rgba(206,242,255,"+(w*.88).toFixed(3)+")",r.beginPath(),r.moveTo(0,-H),r.lineTo(H*.55,H*.25),r.lineTo(-H*.45,H*.75),r.closePath(),r.fill(),r.restore()}r.restore()}if(l<0||_)return;if(l>=.4&&l<=1.7){const L=Vi((l-.4)/1.25),D=24+L*980,w=Lt(je*L)*(1-L*.3)*.72;r.save(),r.globalCompositeOperation="lighter",Ne(r,1312,411,D,D*.82,"rgba(232,246,255,"+w.toFixed(3)+")",1.8*(1-L*.5)),Ne(r,1312,411,D*.94,D*.77,"rgba(255,232,164,"+(w*.62).toFixed(3)+")",1),r.restore()}const M=Wt(.55,1.05,l)*Wt(3.85,3.15,l);if(M>.01){r.save(),r.globalCompositeOperation="lighter",r.translate(1312,411);for(const[L,D,w,P,F]of[[188,.24,4,1.15,"rgba(225,244,255,"],[246,-.15,6,.95,"rgba(255,236,176,"]]){r.strokeStyle=F+(.58*M).toFixed(3)+")",r.lineWidth=P;for(let R=0;R<w;R++){const B=R*yi/w+l*D;r.beginPath(),r.arc(0,0,L,B,B+yi/w*.58),r.stroke()}for(let R=0;R<24;R++){const B=R*yi/24+l*D,N=R%6===0,C=L-(N?11:4.5);cn(r,Vn(B)*C,Lt(B)*C,Vn(B)*L,Lt(B)*L,N?1.45:.72,N?"rgba(255,236,174,"+(.78*M).toFixed(3)+")":"rgba(188,232,255,"+(.48*M).toFixed(3)+")")}}r.restore()}if(l>=.68&&l<=2.35){const D=1320-Vi((l-.68)/1.48)*1240,w=Lt(je*Vi((l-.68)/1.67));r.save(),r.globalCompositeOperation="lighter";for(const P of lp)for(let F=0;F<P.length-1;F++){const R=(P[F][0]+P[F+1][0])*.5,B=Math.abs(R-D),N=Math.exp(-((B/175)**2))*w;N<.05||(cn(r,P[F][0],P[F][1],P[F+1][0],P[F+1][1],1.25,"rgba(255,236,172,"+(.72*N).toFixed(3)+")"),Ne(r,P[F][0],P[F][1],2.3,2.3,"rgba(196,240,255,"+(.82*N).toFixed(3)+")"))}r.restore()}const S=Wt(1.45,1.95,l)*Wt(3.65,3.05,l);if(S>.01){if(r.save(),r.globalCompositeOperation="lighter",m==="zihang")for(let L=0;L<28;L++){const D=$e((l-1.45)*.92+Qt(L+88)),w=240+Qt(L+14)*760+D*58,P=860-Qt(L+26)*260-D*125;r.globalAlpha=Lt(je*D)*S*.88,cn(r,w,P,w+6,P-11,1.75,L%3?"#8be8ff":"#fff3c4")}else if(m==="mingfei"){const L=Vi((l-1.55)/1.75);if(L>0&&L<1){r.save(),r.globalAlpha=Lt(je*L)*S*.78;const D=160+L*680,w=365-L*175-Lt(je*L)*42;r.translate(D,w),r.scale(76,76),r.rotate(-.24);const P=Lt(l*9.5)*.48;r.strokeStyle="#dff6ff",r.lineWidth=.032,r.beginPath(),r.moveTo(-.48,-P),r.quadraticCurveTo(-.15,-.25-P*.5,0,0),r.quadraticCurveTo(.18,-.22-P*.6,.5,-P*.85),r.stroke(),Ge(r,0,0,.58,.34,"rgba(195,238,255,0.48)"),r.restore()}}r.restore()}if(l>=3.25&&l<=4.55){const L=Vi((l-3.25)/1.3);r.save(),r.globalCompositeOperation="lighter";for(let D=0;D<(p?28:58);D++){const w=110+Qt(D+9)*1680,P=90+Qt(D+15)*900;if(w>1120&&w<1610&&P>240&&P<1040)continue;const F=190+Qt(D+21)*310,R=42+Qt(D+33)*125,B=w+F*L*L,N=P+R*L,C=Wt(0,.14,L)*(1-L)*.92;if(C<=.02)continue;const H=2.6+Qt(D+47)*4.4;r.save(),r.translate(B,N),r.rotate(L*6.5+D*1.3),r.fillStyle=D%3===0?"rgba(255,241,196,"+C.toFixed(3)+")":D%5===0?"rgba(222,206,255,"+C.toFixed(3)+")":"rgba(206,242,255,"+C.toFixed(3)+")",r.beginPath(),r.moveTo(0,-H),r.lineTo(H*.62,H*.1),r.lineTo(-H*.35,H*.85),r.closePath(),r.fill(),r.restore()}r.restore()}}class nC{constructor(){Et(this,"canvas",document.createElement("canvas"));Et(this,"c",this.canvas.getContext("2d",{willReadFrequently:!0}));Et(this,"texture",new ix(this.canvas));Et(this,"guest",!1);Et(this,"p",0);Et(this,"t",0);Et(this,"rain",0);Et(this,"speed",1);Et(this,"power",0);Et(this,"age",-1);Et(this,"zeroAge",-1);Et(this,"zeroSnow",0);Et(this,"zeroDrift",0);Et(this,"zeroWind",0);Et(this,"zeroSnowSpeed",1);Et(this,"zeroMirrorPower",0);Et(this,"zeroMirrorWave",0);Et(this,"zeroDragonGlow",0);Et(this,"zeroCracks",[{x:0,y:0,power:0,seed:1.7},{x:0,y:0,power:0,seed:4.9}]);Et(this,"zeroCrackSlot",0);Et(this,"zeroGust",0);Et(this,"zeroDragonPulse",0);Et(this,"zeroBayPulse",0);Et(this,"zeroPrevChar","");Et(this,"zeroClicks",[]);Et(this,"zeroTrail",[]);Et(this,"lastTrailPos",{x:-999,y:-999});Et(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)"));Et(this,"last",-2);Et(this,"quietUntil",0);Et(this,"leaves",0);Et(this,"birds",0);Et(this,"breeze",0);Et(this,"dawnActive",!1);Et(this,"lastGuestToggle",-1/0);Et(this,"skipBlink",-10);this.canvas.width=1920,this.canvas.height=1088,this.texture.generateMipmaps=!1,this.texture.minFilter=ii}enterScene(e,i){e==="zero"&&(i==="mingfei"||i==="zihang")?this.zeroPrevChar=i:e==="zero"&&i!=="zero"&&(this.zeroPrevChar=""),this.reset()}reset(){this.birds=this.leaves=this.breeze=0,this.p=this.t=this.rain=this.power=0,this.speed=1,this.age=-1,this.zeroAge=-1,this.zeroSnow=0,this.zeroDrift=0,this.zeroWind=0,this.zeroSnowSpeed=1,this.zeroMirrorPower=0,this.zeroMirrorWave=0,this.zeroDragonGlow=0,this.zeroCracks[0].power=0,this.zeroCracks[1].power=0,this.zeroGust=0,this.zeroDragonPulse=0,this.zeroBayPulse=0,this.zeroClicks=[],this.zeroTrail=[],this.lastGuestToggle=-1/0,this.last=-2,this.quietUntil=0,this.skipBlink=-10,this.guest=!1}setPointer(e,i,s){e!=="zero"||this.reduced.matches||Math.hypot(i-this.lastTrailPos.x,s-this.lastTrailPos.y)<32||(this.lastTrailPos={x:i,y:s},this.zeroTrail.push({x:i,y:s,age:0}),this.zeroTrail.length>7&&this.zeroTrail.shift())}click(e,i,s){if(e!=="zero"||this.reduced.matches||Math.hypot((i-1312)/145,(s-412)/135)<1)return null;let l="frost";Math.hypot(i-470,s-171)<115||s<280&&i<740?(l="moon",this.zeroGust=1):i>800&&i<1760&&s>20&&s<330&&!(i>995&&i<1165&&s>175)?(l="serpent",this.zeroDragonPulse=1):s>600&&i<1030&&!(i<640&&s>690&&s<995)&&(l="bay",this.zeroBayPulse=1),this.zeroClicks.push({x:i,y:s,age:0,zone:l}),this.zeroClicks.length>5&&this.zeroClicks.shift();const d=this.zeroCracks[this.zeroCrackSlot];return d.x=i,d.y=s,d.power=1,d.seed+=3.17,this.zeroCrackSlot=1-this.zeroCrackSlot,l}trigger(e){if(e==="mingfei"&&Xc.naturalWidth){const i=performance.now();if(i-this.lastGuestToggle<320)return!1;if(this.lastGuestToggle=i,this.guest=!this.guest,this.guest){const s=this.t%29;this.skipBlink=[5.6,14,25].find(l=>l>=s&&l<s+1.05)??-10}return!0}return e==="zihang"&&this.age<0?(this.age=0,this.quietUntil=this.t+7.6,!0):e==="zero"&&this.zeroAge<0?(this.zeroAge=0,!0):!1}draw(e,i,s){this.t+=i;const l=this.reduced.matches,c=innerWidth<700;this.p=l?Number(this.guest):Vi(this.p+i*(this.guest?1/1.05:-1/.45)),this.dawnActive=e==="mingfei",this.dawnActive&&!l&&(this.leaves+=i*(1-Wt(.52,1,this.p)),this.birds+=i*(1-.966*Wt(.26,.78,this.p)),this.breeze+=i*(1-.87*Wt(.02,.48,this.p))),this.age>=0&&(this.age+=i,this.age>3.6&&(this.age=-1));const d=this.age;if(this.power=Wt(1.23,1.59,d)*Wt(3.21,1.76,d),this.speed=1-.88*Wt(.35,1.1,d)*Wt(3.6,2.32,d),this.rain+=i*this.speed,this.zeroAge>=0){this.zeroAge+=i;const v=l?1.15:5.2;this.zeroAge>v&&(this.zeroAge=-1)}const h=this.zeroAge;this.zeroSnowSpeed=h<0||l?1:1-.88*Wt(0,.55,h)*Wt(4.9,3.25,h),this.zeroMirrorPower=h<0||l?0:Wt(.55,1.35,h)*Wt(4.35,3.35,h),this.zeroMirrorWave=h<0||l?0:Wt(.52,1.85,h)*1.48,this.zeroGust=Nn(0,this.zeroGust-i*.52),this.zeroDragonPulse=Nn(0,this.zeroDragonPulse-i*1.05),this.zeroBayPulse=Nn(0,this.zeroBayPulse-i*.85),this.zeroCracks[0].power=Nn(0,this.zeroCracks[0].power-i*.72),this.zeroCracks[1].power=Nn(0,this.zeroCracks[1].power-i*.72),this.zeroDragonGlow=l?0:Nn(this.zeroDragonPulse,this.zeroMirrorPower*.72),l||(this.zeroWind+=i*(1+this.zeroGust*1.15),this.zeroDrift+=i*this.zeroSnowSpeed*(1+this.zeroGust*1.65),this.zeroSnow+=i*this.zeroSnowSpeed*(1+this.zeroGust*.45));for(let v=this.zeroClicks.length-1;v>=0;v--)this.zeroClicks[v].age+=i,this.zeroClicks[v].age>1.06&&this.zeroClicks.splice(v,1);for(let v=this.zeroTrail.length-1;v>=0;v--)this.zeroTrail[v].age+=i,this.zeroTrail[v].age>.56&&this.zeroTrail.splice(v,1);if(this.t-this.last<1/(c?25:36))return;this.last=this.t,this.t%29>this.skipBlink+.3&&(this.skipBlink=-10);const m=this.c,g=l?0:this.t;m.clearRect(0,0,1920,1088),m.save(),e==="academy"&&G3(m,l?11:g),e==="courtyard"&&q3(m,g),e==="mingfei"&&(s==null?void 0:s.naturalWidth)===1920&&j3(s),e==="mingfei"&&K3(m,g,this.p,c,this.skipBlink,l?0:this.leaves,l?0:this.birds,l?0:this.breeze),e==="zihang"&&!l&&Q3(m,g,this.rain,d<0&&g<this.quietUntil?5:d,this.power,this.speed,c),e==="zero"&&eC(m,g,this.zeroSnow,this.zeroDrift,h,this.zeroMirrorPower,this.zeroDragonPulse,this.zeroBayPulse,this.zeroPrevChar,this.zeroClicks,this.zeroTrail,c,l),m.restore(),this.texture.needsUpdate=!0}get isReduced(){return this.reduced.matches}get flashAllowed(){return!this.reduced.matches&&this.age<0&&this.t>=this.quietUntil}get time(){return this.reduced.matches?0:this.dawnActive?this.breeze:this.t}}function up(r,e){return Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(15e5/(r*e)))}function Lc(r){return r==="dawn"?1:r==="rain_fire"?2:r==="arctic_mirror"?3:0}class iC{constructor(e,i){Et(this,"container");Et(this,"renderer");Et(this,"scene");Et(this,"camera");Et(this,"quadMat");Et(this,"loader",new $M);Et(this,"cache",new Map);Et(this,"pending",new Map);Et(this,"disposed",!1);Et(this,"rescue");Et(this,"fallbackColor");Et(this,"fallbackDepth");Et(this,"disposables",[]);Et(this,"rafId",0);Et(this,"clock",new eE);Et(this,"pointerTarget",new Ce(0,0));Et(this,"pointerSmooth",new Ce(0,0));Et(this,"dragOffset",new Ce(0,0));Et(this,"isDragging",!1);Et(this,"lastDrag",{x:0,y:0});Et(this,"downPos",{x:0,y:0});Et(this,"dragDist",0);Et(this,"currentConfig");Et(this,"transitionProgress",1);Et(this,"transitionDuration",1.35);Et(this,"art",new nC);Et(this,"oldLayer",new ix(document.createElement("canvas")));Et(this,"focusSmooth",new Ce(.64,.56));Et(this,"lastFrame",0);Et(this,"animate",()=>{this.rafId=requestAnimationFrame(this.animate);const e=performance.now();if(document.hidden||e-this.lastFrame<1e3/30-1)return;this.lastFrame=e;const i=Math.min(.15,this.clock.getDelta()),s=this.currentConfig.id;this.art.draw(s,i,this.quadMat.uniforms.uTexCurr.value.image),Gn.ambience(s,this.art.t,this.art.guest,this.art.flashAllowed),Gn.storm(s==="zihang",this.art.speed,this.art.power),Gn.arctic(s==="zero",this.art.zeroSnowSpeed,this.art.zeroMirrorPower,this.art.zeroGust),this.quadMat.uniforms.uMode.value=s==="courtyard"?3:s==="zero"?4:Lc(this.currentConfig.mood),this.transitionProgress<1&&(this.transitionProgress=Math.min(1,this.transitionProgress+i/this.transitionDuration));const l=1-Math.exp(-i*5.2);this.pointerSmooth.lerp(this.pointerTarget,l),this.isDragging||this.dragOffset.multiplyScalar(1-Math.min(1,i*1.8));const c=new Ce(this.currentConfig.focusUv[0],this.currentConfig.focusUv[1]);s==="mingfei"&&innerWidth/innerHeight<.8&&(c.x+=this.art.p*.05),this.focusSmooth.copy(c);const d=mr.clamp(this.pointerSmooth.x*.72+this.dragOffset.x,-1.25,1.25),h=mr.clamp(this.pointerSmooth.y*.56+this.dragOffset.y,-.95,.95);if(this.quadMat.uniforms.uTime.value=this.art.time,this.quadMat.uniforms.uMix.value=this.transitionProgress,this.quadMat.uniforms.uPointer.value.set(d,h),this.quadMat.uniforms.uFocus.value.copy(this.focusSmooth),this.quadMat.uniforms.uAwaken.value=this.art.power,this.quadMat.uniforms.uZeroGust.value=this.art.isReduced?0:this.art.zeroGust,this.quadMat.uniforms.uZeroWind.value=this.art.isReduced?0:this.art.zeroWind,this.quadMat.uniforms.uZeroMirror.value=this.art.isReduced?0:this.art.zeroMirrorPower,this.quadMat.uniforms.uZeroMirrorWave.value=this.art.isReduced?0:this.art.zeroMirrorWave,this.quadMat.uniforms.uZeroDragon.value=this.art.isReduced?0:this.art.zeroDragonGlow,this.art.isReduced)this.quadMat.uniforms.uZeroCrackA.value.set(0,0,0,0),this.quadMat.uniforms.uZeroCrackB.value.set(0,0,0,0);else{const m=this.art.zeroCracks[0],g=this.art.zeroCracks[1];this.quadMat.uniforms.uZeroCrackA.value.set(m.x,m.y,m.power,m.seed),this.quadMat.uniforms.uZeroCrackB.value.set(g.x,g.y,g.power,g.seed)}if(this.rescue){const m=this.quadMat.uniforms.uTexCurr.value.image;m!=null&&m.naturalWidth&&(this.rescue.canvas.style.objectPosition=c.x*100+"% 50%",this.rescue.drawImage(m,0,0,1920,1088),this.rescue.drawImage(this.art.texture.image,0,0));return}this.renderer.render(this.scene,this.camera)});this.container=e,this.currentConfig=i,this.focusSmooth.set(i.focusUv[0],i.focusUv[1]);const s=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight);this.renderer=new I3({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(up(s,l)),this.renderer.setSize(s,l),this.renderer.outputColorSpace=ni,e.appendChild(this.renderer.domElement),this.oldLayer.image.width=1920,this.oldLayer.image.height=1088,this.oldLayer.generateMipmaps=!1,this.oldLayer.minFilter=ii,this.disposables.push(this.oldLayer),this.scene=new kM,this.camera=new rx(-1,1,1,-1,0,10),this.camera.position.z=5,this.fallbackColor=new J_(new Uint8Array([10,14,24,255]),1,1),this.fallbackColor.colorSpace=ni,this.fallbackColor.needsUpdate=!0,this.fallbackDepth=new J_(new Uint8Array([128,128,128,255]),1,1),this.fallbackDepth.needsUpdate=!0,this.disposables.push(this.fallbackColor,this.fallbackDepth),this.quadMat=new Ha({uniforms:{uTexCurr:{value:this.fallbackColor},uDepthCurr:{value:this.fallbackDepth},uTexPrev:{value:this.fallbackColor},uDepthPrev:{value:this.fallbackDepth},uAspect:{value:s/l},uImgAspectCurr:{value:1920/1088},uImgAspectPrev:{value:1920/1088},uMoodCurr:{value:Lc(i.mood)},uMoodPrev:{value:Lc(i.mood)},uWaterCurr:{value:i.waterLine},uWaterPrev:{value:i.waterLine},uParallaxCurr:{value:i.parallaxStrength},uParallaxPrev:{value:i.parallaxStrength},uPointer:{value:new Ce(0,0)},uFocus:{value:new Ce(i.focusUv[0],i.focusUv[1])},uMix:{value:1},uTime:{value:0},uArt:{value:this.art.texture},uOldArt:{value:this.oldLayer},uMode:{value:0},uOldFocus:{value:new Ce},uAwaken:{value:0},uZeroGust:{value:0},uZeroWind:{value:0},uZeroMirror:{value:0},uZeroMirrorWave:{value:0},uZeroDragon:{value:0},uZeroCrackA:{value:new on(0,0,0,0)},uZeroCrackB:{value:new on(0,0,0,0)}},depthWrite:!1,depthTest:!1,vertexShader:`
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
 }else if(mode>3.5){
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
 }else if(mode>3.5){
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
          if (mood > 2.5 && activeLayer) {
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

          col = linearToOutputTexel(vec4(max(col, vec3(0.0)), 1.0)).rgb;
          if(activeLayer)col=weather(col,safeUv,timeVal,uMode);
          vec4 art=activeLayer?texture2D(uArt,safeUv):texture2D(uOldArt,safeUv);col=mix(col,art.rgb,art.a);
          float lift = (mood > 1.5 && mood < 2.5) ? 0.29 : (mood > 2.5 ? 0.08 : 0.22);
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
          } else {
            // ZERO ARCTIC MIRROR: subtle cold moon-halo breath preserving painterly pastel-dusk palette
            vec2 moonUv = vec2(0.245, 0.843);
            float mDist = length((safeUv - moonUv) * vec2(1.0, 1.0));
            float moonGlow = exp(-mDist * mDist * 26.0) * (0.028 + 0.012 * sin(timeVal * 0.55));
            col += vec3(0.84, 0.90, 1.0) * moonGlow;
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
      `});const c=new Hl(2,2),d=new oa(c,this.quadMat);this.scene.add(d),this.disposables.push(c,this.quadMat),this.loadSceneAssets(i,h=>{this.currentConfig.id===i.id&&(this.quadMat.uniforms.uTexCurr.value=h.color,this.quadMat.uniforms.uDepthCurr.value=h.depth,this.quadMat.uniforms.uImgAspectCurr.value=h.aspect,this.quadMat.uniforms.uTexPrev.value=h.color,this.quadMat.uniforms.uDepthPrev.value=h.depth,this.quadMat.uniforms.uImgAspectPrev.value=h.aspect)}),this.bindEvents(),this.animate()}get guest(){return this.art.guest}get reducedMotion(){return this.art.isReduced}preloadScenes(e){for(const i of e)this.loadSceneAssets(i)}whenReady(e,i){this.loadSceneAssets(e,()=>i(!0),()=>i(!1))}loadSceneAssets(e,i,s){const l=this.cache.get(e.id);if(l){i==null||i(l);return}if(this.disposed)return;const c=this.pending.get(e.id);if(c){c.push(()=>{const _=this.cache.get(e.id);_?i==null||i(_):s==null||s()});return}const d=[];this.pending.set(e.id,d);const h=()=>{this.pending.delete(e.id);for(const _ of d)_()};let m=null,g=null,v=1920/1088;const p=()=>{if(!m||!g)return;const _={color:m,depth:g,aspect:v};this.cache.set(e.id,_),h(),i==null||i(_)};this.loader.load(e.imageUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=ni,_.minFilter=Tr,_.magFilter=ii,_.anisotropy=8,_.wrapS=qi,_.wrapT=qi;const y=_.image;y!=null&&y.width&&(y!=null&&y.height)&&(v=y.width/y.height),m=_,this.disposables.push(_),p()},void 0,()=>{this.disposed||(h(),s==null||s())}),this.loader.load(e.depthUrl,_=>{if(this.disposed){_.dispose();return}_.colorSpace=Oa,_.minFilter=ii,_.magFilter=ii,_.wrapS=qi,_.wrapT=qi,g=_,this.disposables.push(_),p()},void 0,()=>{g=this.fallbackDepth,p()})}transitionTo(e){if(e.id===this.currentConfig.id){this.triggerAwaken();return}this.quadMat.uniforms.uTexPrev.value=this.quadMat.uniforms.uTexCurr.value,this.quadMat.uniforms.uDepthPrev.value=this.quadMat.uniforms.uDepthCurr.value,this.quadMat.uniforms.uImgAspectPrev.value=this.quadMat.uniforms.uImgAspectCurr.value,this.quadMat.uniforms.uMoodPrev.value=this.quadMat.uniforms.uMoodCurr.value,this.quadMat.uniforms.uWaterPrev.value=this.quadMat.uniforms.uWaterCurr.value,this.quadMat.uniforms.uParallaxPrev.value=this.quadMat.uniforms.uParallaxCurr.value;const i=this.currentConfig.id;this.quadMat.uniforms.uOldFocus.value.copy(this.focusSmooth),this.currentConfig=e,this.quadMat.uniforms.uMoodCurr.value=Lc(e.mood),this.quadMat.uniforms.uWaterCurr.value=e.waterLine,this.quadMat.uniforms.uParallaxCurr.value=e.parallaxStrength,this.transitionProgress=0;const s=this.oldLayer.image.getContext("2d");s.clearRect(0,0,1920,1088),s.drawImage(this.art.texture.image,0,0),this.oldLayer.needsUpdate=!0,this.art.enterScene(e.id,i),this.loadSceneAssets(e,l=>{this.currentConfig.id===e.id&&(this.quadMat.uniforms.uTexCurr.value=l.color,this.quadMat.uniforms.uDepthCurr.value=l.depth,this.quadMat.uniforms.uImgAspectCurr.value=l.aspect)})}triggerAwaken(){return this.art.trigger(this.currentConfig.id)}screenToArt(e,i){const s=this.renderer.domElement.getBoundingClientRect(),l=(e-s.left)/Math.max(1,s.width),c=1-(i-s.top)/Math.max(1,s.height),d=s.width/Math.max(1,s.height),h=Number(this.quadMat.uniforms.uImgAspectCurr.value)||16/9;let m=l-.5,g=c-.5;d>h?g*=h/d:m*=d/h;const v=.5*Math.max(0,1-d/h),p=this.focusSmooth.x,_=this.focusSmooth.y,y=mr.clamp(p-.5,-v,v)*mr.smoothstep(v,0,.22),E=m+.5+y,T=g+.5,M=1.046,S=mr.clamp(p+(E-p)/M,0,1),L=mr.clamp(_+(T-_)/M,0,1);return[S*1920,(1-L)*1088]}bindEvents(){const e=this.renderer.domElement,i=p=>{const _=e.getBoundingClientRect(),y=(p.clientX-_.left)/Math.max(1,_.width)*2-1,E=-((p.clientY-_.top)/Math.max(1,_.height)*2-1);if(this.pointerTarget.set(y,E),this.currentConfig.id==="zero"){const[T,M]=this.screenToArt(p.clientX,p.clientY);this.art.setPointer("zero",T,M)}if(this.isDragging){this.dragDist+=Math.hypot(p.clientX-this.lastDrag.x,p.clientY-this.lastDrag.y);const T=(p.clientX-this.lastDrag.x)/Math.max(1,_.width),M=-(p.clientY-this.lastDrag.y)/Math.max(1,_.height);this.lastDrag={x:p.clientX,y:p.clientY},this.dragOffset.x=mr.clamp(this.dragOffset.x+T*2.2,-.85,.85),this.dragOffset.y=mr.clamp(this.dragOffset.y+M*1.8,-.6,.6)}},s=p=>{this.isDragging=!0,this.lastDrag={x:p.clientX,y:p.clientY},this.downPos={x:p.clientX,y:p.clientY},this.dragDist=0},l=p=>{const _=this.isDragging;if(this.isDragging=!1,_&&this.dragDist<6&&Math.hypot(p.clientX-this.downPos.x,p.clientY-this.downPos.y)<6&&this.currentConfig.id==="zero"){const[y,E]=this.screenToArt(p.clientX,p.clientY),T=this.art.click("zero",y,E);T&&Gn.playZeroTap(T)}},c=()=>{document.hidden&&(Gn.ambience("",0,!1,!1),Gn.arctic(!1,1,0,0))};document.addEventListener("visibilitychange",c);const d=()=>{const p=Math.max(1,this.container.clientWidth),_=Math.max(1,this.container.clientHeight);this.renderer.getPixelRatio()!==up(p,_)&&this.renderer.setPixelRatio(up(p,_)),this.renderer.setSize(p,_),this.quadMat.uniforms.uAspect.value=p/_},h=this.renderer.domElement,m=()=>{if(this.rescue)return;const p=document.createElement("canvas");p.width=1920,p.height=1088,p.style.objectFit="cover";const _=p.getContext("2d",{willReadFrequently:!0});_&&(this.rescue=_,h.style.display="none",this.container.appendChild(p))},g=()=>{var p;(p=this.rescue)==null||p.canvas.remove(),this.rescue=void 0,h.style.display=""};h.addEventListener("webglcontextlost",m),h.addEventListener("webglcontextrestored",g),e.addEventListener("pointermove",i),e.addEventListener("pointerdown",s),window.addEventListener("pointerup",l);const v=new ResizeObserver(d);v.observe(this.container),window.addEventListener("resize",d),this.disposables.push({dispose:()=>{h.removeEventListener("webglcontextlost",m),h.removeEventListener("webglcontextrestored",g),g(),e.removeEventListener("pointermove",i),e.removeEventListener("pointerdown",s),window.removeEventListener("pointerup",l),document.removeEventListener("visibilitychange",c),v.disconnect(),window.removeEventListener("resize",d)}})}dispose(){this.disposed=!0,this.pending.clear(),cancelAnimationFrame(this.rafId);for(const e of this.disposables)e.dispose();Gn.ambience("",0,!1,!1),Gn.storm(!1,1,0),Gn.arctic(!1,1,0,0),this.art.texture.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function aC(){const r=Un.useRef(null),e=Un.useRef(null),[i,s]=Un.useState("academy"),[l,c]=Un.useState("mingfei"),d=Un.useRef(0),[h,m]=Un.useState(""),[g,v]=Un.useState(!1),[p,_]=Un.useState(!1),[y,E]=Un.useState(!1);Un.useEffect(()=>{const R=r.current;if(!R)return;const B=new iC(R,Cd);return B.preloadScenes([Rd,Jr.mingfei.scene,Jr.zihang.scene,Jr.zero.scene]),e.current=B,()=>{B.dispose(),e.current=null}},[]);const T=Un.useCallback((R,B=!1)=>{const N=e.current;if(!N)return;const C=++d.current;m("正在载入场景…"),N.whenReady(R,H=>{if(!(d.current!==C||e.current!==N)){if(!H){m("画面未载入，请重新点击。");return}if(m(""),_(!1),E(!1),N.transitionTo(R),R.id==="academy"||R.id==="courtyard")s(R.id);else if(s("character"),c(R.id),B){Gn.playSceneTransition(R.id);return}Gn.playPortalChime()}})},[]),M=Un.useCallback(()=>T(Jr[l].scene),[T,l]),S=Un.useCallback(()=>T(Rd),[T]),L=Un.useCallback(()=>T(Cd),[T]),D=Un.useCallback(()=>{const R=e.current;!R||i!=="character"||!R.triggerAwaken()||(E(R.guest),l==="zero"?Gn.playMirrorPupil(R.reducedMotion):R.guest&&Gn.playAwakenChord(l))},[l,i]),w=Un.useCallback(R=>{R===l&&i==="character"?D():T(Jr[R].scene,!0)},[l,D,i,T]);Un.useEffect(()=>{const R=B=>{if(B.target instanceof HTMLInputElement||B.target instanceof HTMLTextAreaElement)return;if(B.repeat){B.preventDefault();return}const N=B.key.toLowerCase();if(N==="m"){v(Gn.toggle());return}if(N==="h"){_(C=>!C);return}if(B.key==="Escape"){p?_(!1):i==="character"?S():i==="courtyard"&&L();return}if(!(B.target instanceof HTMLButtonElement&&(N==="enter"||N===" "&&i!=="character"))){if(i!=="character"){B.key==="Enter"&&(B.preventDefault(),i==="academy"?S():M());return}if(B.key==="1"||B.key==="2"||B.key==="3"){const C=wd[Number(B.key)-1];C&&w(C)}else(B.key===" "||B.code==="Space")&&(B.preventDefault(),D())}};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[M,S,L,w,D,i,p]);const P=Jr[l],F=i==="academy"?Cd:i==="courtyard"?Rd:P.scene;return Rt.jsxs("div",{className:"cinema-root","data-view":i,"data-scene":F.id,"data-guest":String(y),style:{"--accent":F.accentHex,"--secondary":F.secondaryHex,"--scrim-rgb":F.scrimRgb},children:[Rt.jsx("div",{ref:r,className:"cinema-canvas","aria-label":"卡塞尔学院 2.5D 视觉展陈舞台"}),Rt.jsx("div",{className:"editorial-scrim","data-zen":String(p),"aria-hidden":"true"}),Rt.jsxs("div",{className:"editorial-layer","data-zen":String(p),children:[Rt.jsxs("header",{className:"top-bar",children:[Rt.jsx("div",{className:"top-left",children:i!=="academy"?Rt.jsxs("button",{type:"button",className:"ghost-link back-link",onClick:i==="character"?S:L,children:[Rt.jsx("span",{className:"arrow","aria-hidden":"true",children:"←"}),Rt.jsx("span",{children:i==="character"?"返回水庭":"返回卡塞尔学院"}),Rt.jsx("kbd",{children:"Esc"})]}):Rt.jsx("span",{className:"motto-mark",children:Qr.latinMotto})}),Rt.jsxs("div",{className:"top-right",children:[Rt.jsxs("button",{type:"button",className:"ghost-link","data-active":String(g),onClick:()=>v(Gn.toggle()),children:[Rt.jsx("span",{children:g?"声景 · 鸣响":"声景"}),Rt.jsx("kbd",{children:"M"})]}),Rt.jsxs("button",{type:"button",className:"ghost-link",onClick:()=>{Gn.playUiTick(),_(!0)},children:[Rt.jsx("span",{children:"纯净观赏"}),Rt.jsx("kbd",{children:"H"})]})]})]}),i==="academy"?Rt.jsxs("main",{className:"editorial-main fade-reveal",children:[Rt.jsxs("div",{className:"crest-eyebrow",children:[Rt.jsxs("svg",{className:"crest-svg",viewBox:"0 0 40 40",fill:"none","aria-hidden":"true",children:[Rt.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"currentColor",strokeWidth:"0.9",opacity:"0.7"}),Rt.jsx("circle",{cx:"20",cy:"20",r:"14.5",stroke:"currentColor",strokeWidth:"0.6",strokeDasharray:"1.5 3",opacity:"0.48"}),Rt.jsx("path",{d:"M20 33V10.5M20 26L14 31M20 26L26 31M20 20L12.5 15.5M15.8 17.5L12 19M20 15.5L14.5 11.5M20 20.5L27 15.5M20 15L26 11",stroke:"currentColor",strokeWidth:"1.15",strokeLinecap:"round"}),Rt.jsx("circle",{cx:"27.2",cy:"14.8",r:"1.5",fill:"currentColor",opacity:"0.88"}),Rt.jsx("circle",{cx:"25.8",cy:"10.8",r:"1.2",fill:"currentColor",opacity:"0.76"}),Rt.jsx("circle",{cx:"23.4",cy:"13.2",r:"1.0",fill:"currentColor",opacity:"0.66"})]}),Rt.jsx("span",{children:Qr.eyebrow})]}),Rt.jsx("h1",{className:"hero-title",children:Qr.titleZh}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:Qr.subtitleZh})]}),Rt.jsx("p",{className:"hero-lead",children:Qr.lead}),Rt.jsx("dl",{className:"facts-strip",children:Qr.facts.map(R=>Rt.jsxs("div",{className:"fact-item",children:[Rt.jsxs("dt",{children:[R.index," · ",R.label]}),Rt.jsx("dd",{children:R.value})]},R.index))}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:S,children:[Rt.jsx("span",{children:Qr.enterCta}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"academy"):i==="courtyard"?Rt.jsxs("main",{className:"editorial-main courtyard-main fade-reveal",children:[Rt.jsx("div",{className:"crest-eyebrow",children:"NORMA · CASSELL COLLEGE"}),Rt.jsx("h1",{className:"hero-title",children:"诺玛"}),Rt.jsx("p",{className:"hero-lead",children:"“早上好，欢迎来到卡塞尔学院。”"}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:()=>M(),children:[Rt.jsx("span",{children:"步入言灵人物志"}),Rt.jsx("span",{className:"cta-arrow","aria-hidden":"true",children:"→"})]})})]},"courtyard"):Rt.jsxs("main",{className:"editorial-main character-main fade-reveal",children:[Rt.jsxs("div",{className:"char-meta-eyebrow",children:[Rt.jsx("span",{children:P.chapterLabel}),Rt.jsx("span",{className:"sep",children:"/"}),Rt.jsxs("span",{className:"accent-text",children:[P.bloodlineLabel," · 「",P.yanlingName,"」"]})]}),Rt.jsxs("div",{className:"char-heading-block",children:[Rt.jsx("span",{className:"ghost-index","aria-hidden":"true",children:P.order}),Rt.jsx("h1",{className:"hero-title char-title",children:P.nameZh}),Rt.jsxs("p",{className:"char-en",children:[P.nameEn," · ",P.yanlingCode]})]}),Rt.jsxs("div",{className:"hairline-row",children:[Rt.jsx("span",{className:"hairline"}),Rt.jsx("p",{className:"hero-subtitle",children:P.sceneTitle})]}),Rt.jsxs("blockquote",{className:"char-quote",children:["“",P.quote,"”"]}),Rt.jsx("p",{className:"char-lore",children:P.loreNote}),Rt.jsx("div",{className:"cta-row",children:Rt.jsxs("button",{type:"button",className:"editorial-cta",onClick:D,children:[Rt.jsx("span",{children:l==="mingfei"?y?"送别路鸣泽":"唤出小恶魔":P.awakenLabel}),Rt.jsx("kbd",{children:"Space"})]})})]},P.id),Rt.jsx("footer",{className:"bottom-bar",children:i==="academy"?Rt.jsx("p",{className:"whisper-hint",children:"移动或轻拖画面感受 2.5D 纵深光影 · 纯视觉艺术展陈"}):i==="courtyard"?Rt.jsx("p",{className:"whisper-hint",children:"卡塞尔学院 · 世界树水庭"}):Rt.jsxs("nav",{className:"chapter-nav","aria-label":"人物章节切换",children:[wd.map((R,B)=>{const N=Jr[R],C=R===l;return Rt.jsxs("button",{type:"button",className:"chapter-tab","data-active":String(C),onClick:()=>w(R),children:[Rt.jsx("span",{className:"tab-idx",children:N.order}),Rt.jsx("span",{className:"tab-name",children:N.nameZh}),Rt.jsxs("span",{className:"tab-yanling",children:["「",N.yanlingName,"」"]}),B<wd.length-1&&Rt.jsx("span",{className:"tab-divider","aria-hidden":"true"})]},R)}),Rt.jsxs("span",{className:"nav-hint",children:["数字键 1–3 切换 ·"," ",l==="mingfei"?"空格 召唤或送别":l==="zihang"?"空格 君焰":"空格 镜瞳 · 轻点画面互动"]})]})})]}),h&&Rt.jsx("div",{className:"scene-notice",role:"status",children:h}),p&&Rt.jsx("button",{type:"button",className:"zen-restore",onClick:()=>{Gn.playUiTick(),_(!1)},children:"显示文字 · H"})]})}o2.createRoot(document.getElementById("root")).render(Rt.jsx(Un.StrictMode,{children:Rt.jsx(aC,{})}));
