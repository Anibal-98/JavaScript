//Realiza un algoritmo para que se muestre un cuadrado hueco.

//****
//*  *
//*  *
//****

const prompt = require('prompt-sync')();

let n = 10;  // tamaño del cuadrado

for (let i = 0; i < n; i++) {
    // Contruimos cada fila del cuadrado.
    let fila = "";
    for (let j = 0; j < n; j++) {
    // Recorre las columnas de cada fila, j representa la poscion dentro de la fila.
    // j = 0 es el primer carácter de la fila
    // j = n - 1 la última
        if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
        // Si estamos en un borde -> agregas "*"
            fila += "*";
        } else {
        // si NO estamos en un borde -> agregamos espacio.
            fila += " ";
        }
    }
    console.log(fila);
}
