let notas=[];
$(function(){
  $.getJSON('notas_debito.json',function(d){
    notas=d.encabezados_notas_debito||[];
    const tipos=d.tipos_comprobante_disponibles||[];
    const sel=$('#tipo').empty();
    sel.append('<option value="" disabled selected>Tipo</option>');
    tipos.forEach(t=>sel.append(`<option value="${t.codigo_tipo}">${t.codigo_tipo} - ${t.descripcion_tipo}</option>`));
    render();
  });
  $('#add').click(function(e){
    e.preventDefault();
    const nota={
      nro_comprobante:$('#nro_comprobante').val(),
      nro_de_factura_imputada:$('#nro_factura').val(),
      tipo_comprobante:{codigo_tipo:$('#tipo').val(),descripcion_tipo:$('#tipo option:selected').text().split(' - ')[1]},
      cod_cliente:$('#cod_cliente').val(),
      razon_social:$('#razon_social').val(),
      fecha_comprobante:$('#fecha').val(),
      total_comprobante:parseFloat($('#total').val())
    };
    notas.push(nota);
    render();
    $('#form')[0].reset();
  });
});
function render(){
  const tbody=$('#tabla tbody').empty();
  notas.forEach(n=>{
    tbody.append(`<tr>
<td class="hide-sm">${n.nro_comprobante||''}</td>
<td>${n.nro_de_factura_imputada||''}</td>
<td>${n.tipo_comprobante?.codigo_tipo||''}</td>
<td class="hide-sm">${n.tipo_comprobante?.descripcion_tipo||''}</td>
<td>${n.cod_cliente||''}</td>
<td class="hide-sm">${n.razon_social||''}</td>
<td>${n.fecha_comprobante||''}</td>
<td>${n.total_comprobante||''}</td>
</tr>`);
  });
}
