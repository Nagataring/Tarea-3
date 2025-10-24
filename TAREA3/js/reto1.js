

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('calcular1').addEventListener('click', function(){
    const m = document.getElementById('monto').value.trim();
    const t = document.getElementById('tipoCambio').value.trim();
    const dir = document.getElementById('direccion').value;
    if(!esNumero(m) || !esNumero(t)){
      Swal.fire('Error','Ingrese monto y tipo de cambio válidos','error'); return;
    }
    const monto = parseFloat(m), tipo = parseFloat(t);
    const resultado = dir === 'usd_crc' ? monto * tipo : monto / tipo;
    document.getElementById('salida1').textContent = 'Resultado: ' + resultado.toFixed(2);
  });
});
