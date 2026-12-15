// Google Ads tag start-up, put in <head> by layout.tsx. Plain module (not "use client") so the server can read it.
const ID = process.env.NEXT_PUBLIC_GADS_ID;
export const KEY = "ad-consent";

// Runs in <head> before anything else, so consent defaults to denied and early conversions queue up.
export const ADS_INIT = ID
  ? `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
try{if(localStorage.getItem('${KEY}')==='granted')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'})}catch(e){}
gtag('js',new Date());gtag('config','${ID}',{send_page_view:false});`
  : "";

