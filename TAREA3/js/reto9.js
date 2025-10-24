

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('v_enviar').addEventListener('click', function(){
    const nombre = document.getElementById('v_nombre').value.trim();
    const cedula = document.getElementById('v_cedula').value.trim();
    const email = document.getElementById('v_email').value.trim();
    const fecha = document.getElementById('v_fecha').value;
    if(!nombre||!cedula||!email||!fecha){ Swal.fire('Error','Complete todos los campos','error'); return; }
    const votos = JSON.parse(localStorage.getItem('votos')||'[]'); votos.push({nombre,cedula,email,fecha,ts:new Date().toISOString()}); localStorage.setItem('votos', JSON.stringify(votos));
    Swal.fire('Éxito','Voto registrado','success');
    document.getElementById('v_nombre').value=''; document.getElementById('v_cedula').value=''; document.getElementById('v_email').value=''; document.getElementById('v_fecha').value='';
  });
  document.getElementById('v_reporte').addEventListener('click', function(){
    const votos = JSON.parse(localStorage.getItem('votos')||'[]');
    if(votos.length===0){ Swal.fire('Reporte','No hay votos','info'); return; }
    let html = '<ul>'; votos.forEach(v=> html += `<li>${v.nombre} - ${v.cedula} - ${v.email} - ${v.fecha}</li>`); html += '</ul>';
    document.getElementById('v_result').innerHTML = html;
  });
});
