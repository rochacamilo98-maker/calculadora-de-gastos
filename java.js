// Función principal que realiza todos los cálculos
function calcularPresupuesto() {
    
    // 1. Obtener el valor del salario ingresado
    // parseFloat convierte el texto del input a un número decimal
    // Si el campo está vacío, asigna 0 por defecto mediante (|| 0)
    const salario = parseFloat(document.getElementById('salario').value) || 0;

    // 2. Obtener el valor de cada uno de los campos de gasto
    const renta = parseFloat(document.getElementById('renta').value) || 0;
    const transporte = parseFloat(document.getElementById('transporte').value) || 0;
    const alimentacion = parseFloat(document.getElementById('alimentacion').value) || 0;
    const servicios = parseFloat(document.getElementById('servicios').value) || 0;
    const otros = parseFloat(document.getElementById('otros').value) || 0;

    // 3. Sumar todos los gastos ingresados
    const totalGastos = renta + transporte + alimentacion + servicios + otros;

    // 4. Calcular el dinero sobrante o faltante
    const saldoRestante = salario - totalGastos;

    // 5. Insertar los datos calculados en el HTML
    // toLocaleString() sirve para darle formato de miles/moneda al número
    document.getElementById('total-gastos').innerText = totalGastos.toLocaleString();
    document.getElementById('saldo-restante').innerText = saldoRestante.toLocaleString();

    // 6. Generar un mensaje según la situación financiera del usuario
    const mensajeEstado = document.getElementById('mensaje-estado');
    
    if (saldoRestante > 0) {
        mensajeEstado.innerText = "¡Excelente! Tienes un saldo positivo para ahorrar o invertir.";
        mensajeEstado.style.color = "green";
    } else if (saldoRestante === 0) {
        mensajeEstado.innerText = "Cuidado: Tus gastos son exactamente iguales a tus ingresos.";
        mensajeEstado.style.color = "orange";
    } else {
        mensajeEstado.innerText = "¡Atención! Tus gastos superan tus ingresos mensuales.";
        mensajeEstado.style.color = "red";
    }

    // 7. Hacer visible el contenedor de resultados que estaba oculto
    document.getElementById('resultado').style.display = 'block';
}