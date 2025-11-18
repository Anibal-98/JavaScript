// 7. Necesitamos un sistema que capture 20 números y después de capturarlos 
//que haga la revisión de estos para indicarnos cuantos son pares y cuántos son impares.

const prompt = require('prompt-sync')();

// Declaracion de variables

let pares = 0;
let impares = 0;
let contador = 0;

while (contador < 20)
    {
        let numero = prompt('Ingrese 20 numeros: ');
        numero = parseInt(numero);
    
if (numero % 2 == 0)
    {
        pares = pares + 1;
    }
else 
    {
        impares = impares + 1;
    }
        contador = contador +1; 
    }
console.log('Cantidad de números pares: ' + pares);
console.log('Cantidad de números impares: ' + impares);
