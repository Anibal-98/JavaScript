// 3. El  juego de adivinar un número. El valor a adivinar lo tendremos puesto en una variable el valor que nosotros queramos.

// El número será entre 1 y 100. El programa debe dar pistas de si el número a adivinar es mayor o menor que el introducido.

// Tendremos que hacer los siguientes subprocesos (funciones):

// leerNumero(): Pide un numero y hasta que el usuario no escribe un valor entre 1 y 100,   vuelve a pedir el valor.

// comprobarValor(numeroUsuario, numeroCorrecto): comprueba si el número es correcto; éste  devuelve un número que puede ser:

//   0: los dos numeros son iguales  1: el numeroUsuario es mayor que el numeroCorrecto  -1: el numeroUsuario es menor que el numeroCorrecto.


const prompt = require('prompt-sync')();

function leerNumero() {
    let num;
    do {
        num = Number(prompt("Ingrese un número entre 1 y 100: "));
        if (num < 1 || num > 100 || Number.isNaN(num)) {
            console.log("Valor incorrecto, ingrese un valor entre 1 y 100, por favor.");
        }
    } while (num < 1 || num > 100 || Number.isNaN(num));
    return num;
}

function comprobarValor(numeroUsuario, numeroCorrecto) {
    if (numeroUsuario > numeroCorrecto) return 1;
    if (numeroUsuario < numeroCorrecto) return -1;
    return 0;
}

// Número a adivinar
const numeroCorrecto = 23;
let resultado;

do {
    let numeroUsuario = leerNumero();
    resultado = comprobarValor(numeroUsuario, numeroCorrecto);

    if (resultado === 1) {
        console.log("El número a adivinar es menor.");
    } else if (resultado === -1) {
        console.log("El número a adivinar es mayor.");
    } else {
        console.log("¡Correcto! Has adivinado el número.");
    }
} while (resultado !== 0);
