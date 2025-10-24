

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('calc5').addEventListener('click', function(){
    const c = document.getElementById('cat5').value;
    const o = document.getElementById('opt5').value;
    if(!c || !o){ Swal.fire('Error','Seleccione ambas opciones','error'); return; }
    const resultado = parseFloat(c) * parseFloat(o);
    document.getElementById('res5').textContent = 'Resultado: ' + resultado.toFixed(2);
    const img = document.getElementById('img5');
    img.src = 'img/img2.jpg';
    img.style.display = 'block';
  });
});
