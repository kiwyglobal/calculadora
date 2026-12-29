/* Precio final editable: toca el cuadro verde y escribe el precio. La ganancia se ajusta sola. */
(function(){
  var touched=false;
  values.final='0';
  allFields.push('final');
  var st=document.createElement('style');
  st.textContent='.result-banner{cursor:pointer}.result-banner.active{border-color:#38bdf8;box-shadow:0 0 0 3px #38bdf8}';
  document.head.appendChild(st);
  var banner=document.querySelector('.result-banner');
  banner.id='box-final';
  banner.addEventListener('click',function(e){if(e.target.closest('#copyBtn'))return;selectField('final')});

  var origSelect=selectField;
  selectField=function(f){
    touched=false;
    origSelect(f);
    document.querySelector('.result-title').textContent=f==='final'?'PRECIO FINAL · ESCRIBE':'PRECIO FINAL KIWY';
  };
  var origUpdate=updateDisplay;
  updateDisplay=function(){
    allFields.forEach(function(f){
      var el=document.getElementById('val-'+f);
      if(el)el.innerText=values[f];
    });
  };
  ['pressKey','backspace','clearField'].forEach(function(n){
    var o=window[n];
    window[n]=function(){if(activeField==='final')touched=true;return o.apply(this,arguments)};
  });
  var origCalc=calculate;
  calculate=function(){
    if(activeField==='final'&&touched){
      var p=parseFloat(values.precio)||0,t=parseFloat(values.tax)||0,c=parseFloat(values.cambio)||0,e=parseFloat(values.envio)||0;
      var base=p*(1+t/100)*c;
      var fin=parseFloat(values.final)||0;
      values.ganancia=String(Math.round((fin-base-e)*100)/100);
      updateDisplay();
      document.getElementById('baseTaxText').innerText='Base+Tax: '+fm(base)+' + envío '+fm(e)+' · ganancia '+fm(fin-base-e)+(talla?' · '+tallaTxt():'');
      document.getElementById('precioFinal').innerText=fm(fin);
    }else{
      origCalc();
    }
  };
})();
