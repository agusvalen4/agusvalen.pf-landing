// Compra con Mercado Pago: abre el formulario y manda a pagar
(function(){
  var API='https://zcigxtrevgnwrehgdmua.supabase.co/functions/v1';
  var m=document.createElement('div');m.className='modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.innerHTML='<form class="box" novalidate><button type="button" class="x" aria-label="Cerrar">&times;</button><h3 id="m-t"></h3><div class="pr" id="m-p"></div>'+
   '<label for="m-n">Nombre y apellido</label><input id="m-n" name="nombre" autocomplete="name" required>'+
   '<label for="m-e">Mail (te llega el acceso acá)</label><input id="m-e" name="email" type="email" autocomplete="email" inputmode="email" required>'+
   '<label for="m-w">WhatsApp</label><input id="m-w" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="11 1234-5678">'+
   '<label class="chk"><input type="checkbox" id="m-m"> Si soy menor de edad, un adulto está al tanto y me acompaña con la compra.</label>'+
   '<button class="btn btn-main" type="submit" id="m-b">Ir a pagar con Mercado Pago</button><div class="err" id="m-err" role="alert"></div>'+
   '<p class="fine" id="m-f"></p></form>';
  document.body.appendChild(m);
  var f=m.querySelector('form'),cod='';
  function cerrar(){m.classList.remove('on');}
  m.querySelector('.x').onclick=cerrar;m.onclick=function(e){if(e.target===m)cerrar();};
  document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar();});
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-comprar]');if(!b)return;e.preventDefault();
    cod=b.getAttribute('data-comprar');
    document.getElementById('m-t').textContent=b.getAttribute('data-titulo')||'';
    document.getElementById('m-p').textContent=b.getAttribute('data-precio')||'';
    document.getElementById('m-f').textContent=cod==='PLAN'?'Es una suscripción mensual de Mercado Pago: se debita sola cada mes y la cancelás cuando quieras.':'Pago único con Mercado Pago (tarjeta, débito o dinero en cuenta). Apenas se acredita te llega el acceso por mail.';
    document.getElementById('m-err').textContent='';m.classList.add('on');setTimeout(function(){document.getElementById('m-n').focus();},50);
  });
  f.onsubmit=function(e){
    e.preventDefault();var err=document.getElementById('m-err'),bt=document.getElementById('m-b');
    var d={codigo:cod,nombre:f.nombre.value.trim(),email:f.email.value.trim(),whatsapp:f.whatsapp.value.trim()};
    if(!d.nombre){err.textContent='Poné tu nombre.';return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){err.textContent='Revisá el mail: ahí te llega el acceso.';return;}
    bt.disabled=true;bt.textContent='Un segundo…';err.textContent='';
    fetch(API+'/ventas-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
     .then(function(r){return r.json();}).then(function(j){
       if(j.url){try{localStorage.setItem('ultima_compra',JSON.stringify({v:j.v,cod:cod,email:d.email}));}catch(x){} location.href=j.url;}
       else{throw new Error(j.error||'Error');}
     }).catch(function(x){err.textContent=(x&&x.message&&x.message!=='Failed to fetch')?x.message:'No se pudo conectar. Probá de nuevo o escribime por WhatsApp.';bt.disabled=false;bt.textContent='Ir a pagar con Mercado Pago';});
  };
})();
