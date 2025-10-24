

document.addEventListener('DOMContentLoaded', function(){
  const sel = document.getElementById('selImg');
  const foto = document.getElementById('foto');
  sel.addEventListener('change', function(){
    if(!this.value){ foto.style.display='none'; foto.src=''; return; }
    foto.src = this.value;
    foto.style.display = 'block';
  });
});
