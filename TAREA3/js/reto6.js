

document.addEventListener('DOMContentLoaded', function(){
  const sel = document.getElementById('color6');
  const box = document.getElementById('muestra6');
  sel.addEventListener('change', function(){
    if(!this.value){ box.style.display='none'; return; }
    box.style.display='block';
    box.textContent = 'Color seleccionado';
    box.style.background = this.value;
  });
});
