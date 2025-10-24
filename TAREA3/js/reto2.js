

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('generar').addEventListener('click', function(){
    const cliente = document.getElementById('cliente').value.trim();
    const articulo = document.getElementById('articulo').value.trim();
    const cantidad = parseFloat(document.getElementById('cantidad').value);
    const precio = parseFloat(document.getElementById('precio').value);
    if(!cliente || !articulo || !esNumero(cantidad) || !esNumero(precio)){
      Swal.fire('Error','Complete todos los campos correctamente','error'); return;
    }
    const subtotal = cantidad * precio;
    const iva = subtotal * 0.13;
    const servicio = subtotal * 0.05;
    const total = subtotal + iva + servicio;
    document.getElementById('factura').innerHTML = `
      <p><strong>Cliente:</strong> ${cliente}</p>
      <p><strong>Artículo:</strong> ${articulo}</p>
      <p><strong>Cantidad:</strong> ${cantidad}</p>
      <p><strong>Precio unidad:</strong> ${precio.toFixed(2)}</p>
      <p><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</p>
      <p><strong>IVA (13%):</strong> ${iva.toFixed(2)}</p>
      <p><strong>Servicio (5%):</strong> ${servicio.toFixed(2)}</p>
      <p><strong>Total a pagar:</strong> ${total.toFixed(2)}</p>
    `;
  });
});
