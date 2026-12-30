import { META_PIXEL_IDS } from "./meta-pixel-ids";

/**
 * Registra o PageView assim que o navegador começa a ler a página, sem esperar o React.
 * O id do evento fica em `window.__pageViewId`: o envio pelo servidor (CAPI) usa o mesmo,
 * e a Meta conta a visita uma vez só.
 */
export const EARLY_PIXEL_SCRIPT = `(function(w,d){if(location.pathname!=="/"||w.fbq)return;
var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
w._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];
var s=d.createElement("script");s.async=!0;s.src="https://connect.facebook.net/en_US/fbevents.js";d.head.appendChild(s);
${JSON.stringify(META_PIXEL_IDS)}.forEach(function(i){n("init",i)});
var u={};try{u=JSON.parse(sessionStorage.getItem("vdo_utm")||"{}")||{}}catch(e){}
var q=new URLSearchParams(location.search),f={};
["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"].forEach(function(k){var v=q.get(k)||u[k];if(v)f[k.replace("utm_","")]=v});
var id=w.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(16).slice(2);
w.__pageViewId=id;n("track","PageView",f,{eventID:id})})(window,document);`;
