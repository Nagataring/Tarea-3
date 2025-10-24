

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('abrirUrl').addEventListener('click', function(){
    const url = document.getElementById('comboUrls').value;
    if(!url){ Swal.fire('Atención','Seleccione una opción','warning'); return; }
    window.open(url, '_blank');
  });
});
