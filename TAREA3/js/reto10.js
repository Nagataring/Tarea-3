

document.addEventListener('DOMContentLoaded', function(){
  const empleados = {
    "109110338": {nombre:"Ana", apellidos:"Pérez", lugar:"San José", foto:"img/img1.jpg"},
    "209110338": {nombre:"Luis", apellidos:"Gómez", lugar:"Heredia", foto:"img/img2.jpg"},
    "309110338": {nombre:"María", apellidos:"Soto", lugar:"Cartago", foto:"img/img3.jpg"},
    "409110338": {nombre:"Juan", apellidos:"Cruz", lugar:"Alajuela", foto:"img/img1.jpg"},
    "509110338": {nombre:"Sofía", apellidos:"López", lugar:"Guanacaste", foto:"img/img2.jpg"}
  };
  document.getElementById('b_buscar').addEventListener('click', function(){
    const ced = document.getElementById('b_ced').value.trim();
    const cont = document.getElementById('b_result');
    if(!ced){ Swal.fire('Error','Ingrese una cédula','error'); return; }
    if(empleados[ced]){
      const e = empleados[ced];
      cont.innerHTML = `<p><strong>Nombre:</strong> ${e.nombre} ${e.apellidos}</p><p><strong>Lugar:</strong> ${e.lugar}</p><img src="${e.foto}" style="max-width:160px;border-radius:8px">`;
    } else {
      cont.innerHTML = '<select><option>El usuario NO existe.</option></select>';
    }
  });
});
