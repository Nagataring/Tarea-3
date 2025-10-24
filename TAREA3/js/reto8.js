

document.addEventListener('DOMContentLoaded', function(){
  const combo = document.getElementById('r8_combo');
  function refrescar(){ const arr = JSON.parse(localStorage.getItem('r8')||'[]'); combo.innerHTML = '<option value="">-- Registros --</option>'; arr.forEach((v,i)=>{ const o=document.createElement('option'); o.value=i; o.textContent=v; combo.appendChild(o); }); }
  document.getElementById('r8_agregar').addEventListener('click', function(){
    const val = document.getElementById('r8_nombre').value.trim();
    if(!val){ Swal.fire('Error','Ingrese un nombre','error'); return; }
    const arr = JSON.parse(localStorage.getItem('r8')||'[]'); arr.push(val); localStorage.setItem('r8', JSON.stringify(arr));
    Swal.fire('Éxito','Registro agregado','success'); document.getElementById('r8_nombre').value=''; refrescar();
  });
  combo.addEventListener('change', function(){ if(this.value===''){ document.getElementById('r8_info').textContent=''; return; } const arr = JSON.parse(localStorage.getItem('r8')||'[]'); document.getElementById('r8_info').textContent = 'Registro: ' + arr[parseInt(this.value,10)]; });
  refrescar();
});
