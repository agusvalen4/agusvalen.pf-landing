// Precios 2027 (aprobados por Agustín el 07/12/2026; plan online actualizado el 28/12/2026). Desde el 01/01/2027 00:00 hora Argentina
// se muestran los nuevos: programas $30.000 y plan online $50.000/mes. Lo que cobra Mercado Pago
// cambia a la misma hora en Supabase (tarea programada "precios-2027").
(function(){
  if (Date.now() < Date.UTC(2027,0,1,3,0,0)) return;
  var cambios = {'$20.000':'$30.000','$40.000':'$50.000'};
  document.querySelectorAll('[data-sube]').forEach(function(el){
    var tipo = el.getAttribute('data-sube'); // "programa" o "plan"
    var viejo = tipo === 'plan' ? '$40.000' : '$20.000';
    var nuevo = cambios[viejo];
    if (el.hasAttribute('data-precio')) el.setAttribute('data-precio', el.getAttribute('data-precio').replace(viejo, nuevo));
    if (el.classList.contains('price') && el.firstChild) el.firstChild.nodeValue = el.firstChild.nodeValue.replace(viejo, nuevo);
  });
})();
