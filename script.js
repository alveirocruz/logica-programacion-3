function calcularFactorial() {
    let numero = Number(document.getElementById("numero").value);

    if (isNaN(numero) || numero < 0) {
        document.getElementById("resultado").innerText = "Error: numero invalido";
        return;
    }

    let resultado = 1;

    for (let i = 1; i <= numero; i++) {
    resultado *= i;
    }

    document.getElementById("resultado").innerText = 
        "El factorial de " + numero + " es: " + resultado;
}