// Se quiere diseñar una aplicación para controlar el acceso a las pistas deportivas de Mijas. Se tendrán en cuenta los siguientes supuestos:
// Todo aquel que quiera hacer uso de las instalaciones tendrá que registrarse y proporcionar su nombre, apellidos, email, teléfono, dni y fecha de nacimiento.
// Hay varios polideportivos en la ciudad, identificados por nombre, dirección, extensión (en m2).
// En cada polideportivo hay varias pistas de diferentes deportes. De cada pista guardaremos un código que la identifica, el tipo de pista (tenis, fútbol, pádel, . . .), 
// si está operativa o en mantenimiento, el precio y la última vez que se reservó.
// Cada vez que un usuario registrado quiera utilizar una pista tendrá que realizar una reserva previa a través de la web que el ayuntamiento ha creado. De cada reserva queremos registrar la fecha en la que se reserva la pista,
//  la fecha en la que se usará y el precio. Hay que tener en cuenta que todos los jugadores que vayan a hacer uso de la pista deberán estar registrados en el sistema y serán vinculados con la reserva.


//                           =========== FUNCIONES ===========
function inscribirSocio (nombre, apellidos, email, teléfono, dni, fecha_nacimiento){
    return {
        nombre,
        apellidos,
        email,
        teléfono,
        dni,
        fecha_nacimiento
    };
}

function crearPolideportivo (nombre, direccion, extensión){
    return {
      nombre,
      direccion,
      extensión  
    };
}

function crearPistas (codigo, tipoPista, disponibilidad, precio, ultimaReserva){
    return {
        codigo,
        tipoPista,
        disponibilidad,
        precio,
        ultimaReserva
    };
}

function crearReserva (fechaReserva, fechaUso, precio, jugadores){
    return {
        fechaReserva,
        fechaUso,
        precio,
        jugadores
    };
}

// ============ EJEMPLO DE USO ============

const socio1 = inscribirSocio ("Ana", "García", "correodeejemplo@gmail.com", "600123456", "12345678A", "1990-05-15");
const socio2 = inscribirSocio ("Luis", "Martínez", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio3 = inscribirSocio ("Anselmo", "Perez", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio4 = inscribirSocio ("Eugene", "bravo", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio5 = inscribirSocio ("Cletos", "Borbón", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio6 = inscribirSocio ("Capitan Garfio", "Gómez", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio7 = inscribirSocio ("San", "PitoPato", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio8 = inscribirSocio ("Elsapataki", "Martínez", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio9 = inscribirSocio ("Adriana", "Neitor", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");
const socio10 = inscribirSocio ("Casti", "Gala", "correodeejemplo@gmail.com", "600123456", "12333678A", "1990-05-15");


const polideportivo1 = crearPolideportivo ("Polideportivo Mijas", "Calle Falsa 123, Mijas", 5000);

const pista1 = crearPistas ("P001", "Tenis", "Operativa", 25.00, "2024-06-01");
const pista2 = crearPistas ("P002", "Fútbol", "Mantenimiento", 25.50, "2024-10-28");
const pista3 = crearPistas ("P002", "Fútbol sala", "Operativa", 20.00, "2024-05-28");
const pista4 = crearPistas ("P002", "Tiro con arco", "Ocupada", 15.00, "2024-07-28");
const pista5 = crearPistas ("P002", "Natación", "Mantenimiento", 20.00, "2024-09-28");



// ============ PRINTEAMOS LOS SOCIOS, POLIDEPORTIVOS, PISTAS, EJEMPLO DE RESERVA ============

console.log ("=== SOCIOS INSCRITOS ===");
console.log(socio1, socio2, socio3, socio4, socio5, socio6, socio7, socio8, socio9, socio10);

console.log ("=== POLIDEPORTIVO ===");
console.log (polideportivo1);

console.log ("=== PISTAS DISPONIBLES ===");
console.log (pista1, pista2, pista3, pista4, pista5);

const reserva1 = crearReserva ("2024-06-10", "2024-06-15", 50.00, [socio1, socio2, socio3]);
console.log ("=== RESERVA REALIZADA ===");
console.log (reserva1);
console.log ("=== JUGADORES EN LA RESERVA ===");
reserva1.jugadores.forEach (jugador => {
    console.log (`Nombre: ${jugador.nombre} ${jugador.apellidos}, DNI: ${jugador.dni}`);
});


