

document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('area[data-desc]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      const desc = this.getAttribute('data-desc') || 'Descripción';
      Swal.fire('Información', desc, 'info');
    });
  });
});
