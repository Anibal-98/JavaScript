//Realiza un algoritmo para que se muestre un cuadrado.





//****
//****
const prompt = require('prompt-sync')();

let n = 8; // tamaño del cuadrado

for (let i = 0; i < n; i++)
    {
        let fila = "";
    
    for (let j = 0; j < n; j++)
        {
            fila += "*";
        }
    console.log(fila);
    }
