// 8. Se necesita un sistema que despliegue un menú con 4 opciones, 
// si se presiona la opción 1, se calculará el área de un triángulo; si se presiona
// la opción 2, se calculará el área de un cuadrado; si se presiona la opción 3, se calculará el área de un círculo;
// si se presiona la opción 4, será la única forma de salir del sistema.

const prompt = require('prompt-sync')();

let opcion = 0;

while (opcion != 4)
    {
        console.log('Menú de opciones:');
        console.log('1. Calcular área de un triángulo');
        console.log('2. Calcular área de un cuadrado');
        console.log('3. Calcular área de un círculo');
        console.log('4. Salir');
        opcion = prompt('Seleccione una opción (1-4): ');
        opcion = Number(opcion);
    

    switch (opcion) 
    {
        case 1:
            let base = prompt('Ingrese la base del triangulo:')
            let altura = prompt('Ingrese la altura del triangulo:')
            let AreaTriangulo = (base * altura) / 2;
            console.log('El área del triángulo es: ' + AreaTriangulo)
            break;

            case 2:
            let lado = prompt('Ingrese el lado del cuadrado:');
            let AreaCuadrado = lado * lado;
            console.log('El área del cuadrado es: ' + AreaCuadrado);
            break;

            case 3:
            let radio = prompt('Ingrese el radio del círculo:');
            let AreaCirculo = radio * radio * Math.PI;
            console.log('El área del círculo es: ' + AreaCirculo)
            break;

            case 4:
                console.log('Saliendo del menú...');
            break;
    }
}