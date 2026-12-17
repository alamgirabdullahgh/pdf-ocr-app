/* AdMob ব্যানার: শুধু অ্যাপের ভেতরে (Capacitor) চলে; ব্রাউজারে কিছু করে না।
   App ID ও ইউনিট আইডি গোপন নয়, পাবলিক রিপোতে রাখা যায়। App ID থাকে build-apk.yml-এর AndroidManifest-এ। */
(function(){
 var UNIT="ca-app-pub-4534254536882174/3196705941",NAV=60;
 function plug(){var c=window.Capacitor;return c&&c.isNativePlatform&&c.isNativePlatform()&&c.Plugins&&c.Plugins.AdMob}
 function inset(){try{var d=document.createElement("div");d.style.cssText="position:fixed;left:0;bottom:0;padding-bottom:env(safe-area-inset-bottom);visibility:hidden";document.body.appendChild(d);var p=parseFloat(getComputedStyle(d).paddingBottom)||0;d.remove();return p}catch(e){return 0}}
 function start(){
  var A=plug();if(!A||window.__drAds)return;window.__drAds=1;
  var root=document.documentElement,m=Math.round(NAV+inset()),shown=false;
  A.addListener("bannerAdSizeChanged",function(i){var h=(i&&i.height)||0;root.style.setProperty("--ad-h",h+"px");root.classList.toggle("has-ad",h>0)}).catch(function(){});
  A.initialize({}).then(function(){
   return A.showBanner({adId:UNIT,adSize:"ADAPTIVE_BANNER",position:"BOTTOM_CENTER",margin:m,isTesting:false})
  }).then(function(){shown=true}).catch(function(){});
  /* কীবোর্ড খুললে (html.kb) ব্যানার লুকায়, বন্ধ হলে ফেরে */
  try{new MutationObserver(function(){if(!shown)return;var kb=root.classList.contains("kb");(kb?A.hideBanner():A.resumeBanner()).catch(function(){})}).observe(root,{attributes:true,attributeFilter:["class"]})}catch(e){}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(start,800)});else setTimeout(start,800);
})();
