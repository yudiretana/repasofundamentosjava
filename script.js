function generarTabla() {
    const inputNumero = document.getElementById("numero");
    const numero = parseInt(inputNumero.value);
    
    const salida = document.getElementById("salidaTabla");
    
    let sumaTotal = 0;
    
    let contenidoHTML = "";

    if (isNaN(numero) || numero < 1 || numero > 10) {
        salida.style.color = "red";
        contenidoHTML = "<strong>Error:</strong> Por favor, ingrese un número entero válido entre 1 y 10.";
    } else {
        salida.style.color = "black";
        
        for (let i = 1; i <= 10; i++) {
            const resultado = numero * i;
            
            sumaTotal += resultado;
            
            contenidoHTML += `${numero} x ${i} = ${resultado}<br>`; 
        }
        
        contenidoHTML += `<br><strong>La suma total es: ${sumaTotal}</strong>`; 
    }

    salida.innerHTML = contenidoHTML;
}