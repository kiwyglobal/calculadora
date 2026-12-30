/* Kiwy: sincronización (carga el núcleo solo si este celular tiene espacio) */
(function(){
  var m=location.hash.match(/s=([A-Za-z0-9]{20,})/);
  if(m){try{localStorage.setItem('kiwy_space',m[1]);history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  window.KS={on:false};
  window.kid=function(s){return String(s).replace(/[^A-Za-z0-9_-]/g,'_')};
  window.whenSync=function(fn){if(window.KS&&KS.on)fn();else document.addEventListener('ks-ready',fn,{once:true})};
  var sp=localStorage.getItem('kiwy_space');if(!sp)return;
  var src=document.currentScript?document.currentScript.src.replace('sync.js','sync-core.js'):'sync-core.js';
  import(src).then(function(mod){mod.init(sp)}).catch(function(e){console.log('sync apagado',e)});
})();
