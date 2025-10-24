

document.addEventListener('DOMContentLoaded', function(){
  const boton = document.querySelector('.bot-hamb');
  const menu = document.querySelector('.menu-list');
  if(boton && menu){
    boton.addEventListener('click', function(e){
      menu.classList.toggle('abierto');
      e.stopPropagation();
    });

    document.addEventListener('click', function(ev){
      if(!menu.contains(ev.target) && !boton.contains(ev.target)){
        menu.classList.remove('abierto');
      }
    });
  }
});
function irIndice(){ window.location.href = 'index.html'; }
function esNumero(v){ return !isNaN(parseFloat(v)) && isFinite(v); }
