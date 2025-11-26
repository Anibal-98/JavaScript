// Se quiere diseñar una aplicación para gestionar todos los datos de un campeonato de fútbol sala que se organiza este año en la ciudad.
// Aquellos que quieran participar deberán formar un equipo (nombre, patrocinador, color de la 1ª camiseta, color de la 2ª camiseta, categoría, ...)
// e inscribirse en el campeonato. A medida que transcurran los partidos se irán almacenando los resultados de éstos, así como qué equipos lo jugaron,
// en qué campo se jugó, quién lo arbitró y alguna incidencia que pudiera haber ocurrido (en caso de que no ocurran incidencias no se anotará nada).
// Además, los participantes deberán rellenar una ficha de suscripción con algunos datos personales (nombre, apellidos, edad, dirección, teléfono, ...)

// Aquí puedes empezar a escribir tu código JavaScript...


function crearParticipante(nombre, apellidos, edad, direccion, telefono) {
    return {
        nombre,
        apellidos,
        edad,
        direccion,
        telefono
    };
}

function crearEquipo (nombre, patrocinador, color1, color2, categoria) {
    return {
        nombre,
        patrocinador,
        color1,
        color2,
        categoria,
        participantes: Array(10).fill(null), // fill se  utiliza para inicializar el array con valores nulos y luego se pueden ir agregando participantes.
        agregarParticipante(participante, posicion) {
            if (posicion >= 0 && posicion < 10) {
                this.participantes[posicion] = participante;
            } else {
                console.log("La posición se encuentra fuera de rango (0-9)");
            }
        }
    };
}

function agregarParticipante(participante) {
    const indicarLibre = this.participantes.indexOf(null);
    if (indicarLibre === -1) {
        console.log("El equipo ya tiene los 10 participantes.");
        return;
    }
    this.participantes[indicarLibre] = participante;
}

function crearPartido(equipoLocal, equipoVisitante, campo, arbitro) {
    return {
        equipoLocal,
        equipoVisitante,
        campo,
        arbitro,
        resultado: null,
        incidencias: [], // Array de varias incidencias
    };
}

// Crear un partido de ejemplo
const equipoLocal = crearEquipo("Tigres", "Patrocinador X", "Rojo", "Blanco", "Senior");
const equipoVisitante = crearEquipo("Leones", "Patrocinador Y", "Azul", "Negro", "Senior");

const partido = crearPartido(equipoLocal, equipoVisitante, "Pabellón Central", "Árbitro 1");

// Tipos de incidencias que pueden ocurrir durante el partido
partido.incidencias.push("Lesión de un jugador en el minuto 10");
partido.incidencias.push("Expulsión por doble amarilla en el minuto 15");
partido.incidencias.push("Retraso por problemas técnicos");

// Crear participantes de ejemplo
const participante1 = crearParticipante("Antonio", "Pérez", 22, "Calle A, 1", "600123456");
const participante2 = crearParticipante("Feng", "Zhao", 21, "Calle B, 2", "600234567");
const participante3 = crearParticipante("Mark", "Evans", 23, "Calle C, 3", "600345678");
const participante4 = crearParticipante("Juan Antonio", "López", 20, "Calle D, 4", "600456789");
const participante5 = crearParticipante("Nacho", "Sanchez", 24, "Calle E, 5", "600567890");

// Crear 5 equipos
const equipo1 = crearEquipo("Tigres", "Patrocinador X", "Rojo", "Blanco", "Senior");
const equipo2 = crearEquipo("Leones", "Patrocinador Y", "Azul", "Negro", "Senior");
const equipo3 = crearEquipo("Panteras", "Patrocinador Z", "Verde", "Amarillo", "Junior");
const equipo4 = crearEquipo("Águilas", "Patrocinador W", "Naranja", "Gris", "Senior");
const equipo5 = crearEquipo("Lobos", "Patrocinador V", "Morado", "Rosa", "Junior");

// Añadir participantes a los equipos
equipo1.agregarParticipante(participante1, 0);
equipo2.agregarParticipante(participante2, 0);
equipo3.agregarParticipante(participante3, 0);
equipo4.agregarParticipante(participante4, 0);
equipo5.agregarParticipante(participante5, 0);

// Nombres reales para cada equipo
const nombresTigres = [
    ["Antonio", "Pérez"], ["Carlos", "Gómez"], ["Luis", "Martínez"], ["Javier", "Santos"], ["Miguel", "Ramírez"],
    ["Pedro", "Fernández"], ["Raúl", "Torres"], ["Sergio", "Ruiz"], ["David", "López"], ["José", "Moreno"]
];
const nombresLeones = [
    ["Feng", "Zhao"], ["Juan", "García"], ["Mario", "Jiménez"], ["Andrés", "Castro"], ["Iván", "Vega"],
    ["Rubén", "Ortega"], ["Pablo", "Navarro"], ["Álvaro", "Molina"], ["Hugo", "Serrano"], ["Diego", "Suárez"]
];
const nombresPanteras = [
    ["Mark", "Evans"], ["Samuel", "Blanco"], ["Adrián", "Gil"], ["Víctor", "Cano"], ["Enrique", "Sanz"],
    ["Gabriel", "Delgado"], ["Jorge", "Cruz"], ["Emilio", "Campos"], ["Francisco", "Aguilar"], ["Manuel", "Vidal"]
];
const nombresAguilas = [
    ["Juan Antonio", "López"], ["Alejandro", "Martín"], ["Eduardo", "Pascual"], ["Óscar", "Ramos"], ["Esteban", "Domínguez"],
    ["Tomás", "Peña"], ["Gonzalo", "Herrera"], ["Jaime", "Soto"], ["Sebastián", "Reyes"], ["Vicente", "Bravo"]
];
const nombresLobos = [
    ["Nacho", "Sanchez"], ["Lucas", "Romero"], ["Martín", "Cordero"], ["Felipe", "Benítez"], ["Ismael", "Cabrera"],
    ["Cristian", "Flores"], ["Alex", "Méndez"], ["Dani", "Prieto"], ["Ángel", "Leal"], ["Joel", "Nieto"]
];

// for para rellenar los equipos con participantes
for (let i = 0; i < 10; i++) {
    equipo1.agregarParticipante(
        crearParticipante(nombresTigres[i][0], nombresTigres[i][1], 20+i, `Calle Tigres ${i+1}`, `60010000${i+1}`),
        i
    );
    equipo2.agregarParticipante(
        crearParticipante(nombresLeones[i][0], nombresLeones[i][1], 21+i, `Calle Leones ${i+1}`, `60020000${i+1}`),
        i
    );
    equipo3.agregarParticipante(
        crearParticipante(nombresPanteras[i][0], nombresPanteras[i][1], 22+i, `Calle Panteras ${i+1}`, `60030000${i+1}`),
        i
    );
    equipo4.agregarParticipante(
        crearParticipante(nombresAguilas[i][0], nombresAguilas[i][1], 23+i, `Calle Aguilas ${i+1}`, `60040000${i+1}`),
        i
    );
    equipo5.agregarParticipante(
        crearParticipante(nombresLobos[i][0], nombresLobos[i][1], 24+i, `Calle Lobos ${i+1}`, `60050000${i+1}`),
        i
    );
}

// Mostrar equipos y participantes.
console.log(equipo1);
console.log(equipo2);
console.log(equipo3);
console.log(equipo4);
console.log(equipo5);

// Añadir resultado al partido de ejemplo
partido.resultado = {
    golesLocal: 4,
    golesVisitante: 2
};

// Mostrar el partido con resultado
console.log("========================= PARTIDO DE EJEMPLO =========================");
console.log(partido);
