//Realiza un algoritmo para que se muestre un triangulo inverso.


const prompt = require('prompt-sync')();

let n = 10 // altura del triangulo

for (let i = n; i >= 1; i--)
    {
        let fila = "";
        for (let j = 1; j <= i; j++)
            {
                fila += "*";
            }
        console.log(fila);
    }
