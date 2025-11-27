// Se quiere diseñar una aplicación para gestionar todos los datos de un campeonato de fútbol sala que se organiza este año en la ciudad.
// Aquellos que quieran participar deberán formar un equipo (nombre, patrocinador, color de la 1ª camiseta, color de la 2ª camiseta, categoría, ...)
// e inscribirse en el campeonato. A medida que transcurran los partidos se irán almacenando los resultados de éstos, así como qué equipos lo jugaron,
// en qué campo se jugó, quién lo arbitró y alguna incidencia que pudiera haber ocurrido (en caso de que no ocurran incidencias no se anotará nada).
// Además, los participantes deberán rellenar una ficha de suscripción con algunos datos personales (nombre, apellidos, edad, dirección, teléfono, ...)

// Aquí puedes empezar a escribir tu código JavaScript...


function crearParticipante(nombre, apellidos, edad, direccion, telefono) {
    return { nombre, apellidos, edad, direccion, telefono };
}

function crearEquipo(nombre, patrocinador, color1, color2, categoria) {
    return {
        nombre, patrocinador, color1, color2, categoria,
        participantes: [],
        agregarParticipante(p) { if (this.participantes.length < 10) this.participantes.push(p); }
    };
}

function crearPartido(local, visitante, campo, arbitro) {
    return { equipoLocal: local, equipoVisitante: visitante, campo, arbitro, resultado: null, incidencias: [] };
}

const nombres = [
    [["Antonio", "Pérez"], ["Carlos", "Gómez"], ["Luis", "Martínez"], ["Javier", "Santos"], ["Miguel", "Ramírez"], ["Pedro", "Fernández"], ["Raúl", "Torres"], ["Sergio", "Ruiz"], ["David", "López"], ["José", "Moreno"]],
    [["Feng", "Zhao"], ["Juan", "García"], ["Mario", "Jiménez"], ["Andrés", "Castro"], ["Iván", "Vega"], ["Rubén", "Ortega"], ["Pablo", "Navarro"], ["Álvaro", "Molina"], ["Hugo", "Serrano"], ["Diego", "Suárez"]],
    [["Mark", "Evans"], ["Samuel", "Blanco"], ["Adrián", "Gil"], ["Víctor", "Cano"], ["Enrique", "Sanz"], ["Gabriel", "Delgado"], ["Jorge", "Cruz"], ["Emilio", "Campos"], ["Francisco", "Aguilar"], ["Manuel", "Vidal"]],
    [["Juan Antonio", "López"], ["Alejandro", "Martín"], ["Eduardo", "Pascual"], ["Óscar", "Ramos"], ["Esteban", "Domínguez"], ["Tomás", "Peña"], ["Gonzalo", "Herrera"], ["Jaime", "Soto"], ["Sebastián", "Reyes"], ["Vicente", "Bravo"]],
    [["Nacho", "Sanchez"], ["Lucas", "Romero"], ["Martín", "Cordero"], ["Felipe", "Benítez"], ["Ismael", "Cabrera"], ["Cristian", "Flores"], ["Alex", "Méndez"], ["Dani", "Prieto"], ["Ángel", "Leal"], ["Joel", "Nieto"]]
];

const equipos = [
    crearEquipo("Tigres", "Patrocinador X", "Rojo", "Blanco", "Senior"),
    crearEquipo("Leones", "Patrocinador Y", "Azul", "Negro", "Senior"),
    crearEquipo("Panteras", "Patrocinador Z", "Verde", "Amarillo", "Junior"),
    crearEquipo("Águilas", "Patrocinador W", "Naranja", "Gris", "Senior"),
    crearEquipo("Lobos", "Patrocinador V", "Morado", "Rosa", "Junior")
];

equipos.forEach((eq, idx) => { // idx = índice del equipo por Ejemplo: Tigres = 0 y Leones = 1.
    nombres[idx].forEach((n, i) => {
        eq.agregarParticipante(crearParticipante(n[0], n[1], 20 + i, `${eq.nombre} ${i + 1}`, `600${idx + 1}0000${i + 1}`));
    });
   
});

const partido = crearPartido(equipos[0], equipos[1], "Pabellón Central", "Árbitro 1");
partido.incidencias.push("Lesión de un jugador en el minuto 10", "Expulsión por doble amarilla en el minuto 15", "Retraso por problemas técnicos");
partido.resultado = { golesLocal: 4, golesVisitante: 2 };

console.log("========================= PARTIDO DE EJEMPLO =========================");
console.log(`Local: ${partido.equipoLocal.nombre} (${partido.resultado.golesLocal})`);
console.log(`Visitante: ${partido.equipoVisitante.nombre} (${partido.resultado.golesVisitante})`);
console.log("Incidencias:", partido.incidencias.join(" | "));
console.log("=========================  Jugadores Local  =========================:");
partido.equipoLocal.participantes.forEach(p => console.log(`${p.nombre} ${p.apellidos}`));
console.log("========================= Jugadores Visitante  =========================:");
partido.equipoVisitante.participantes.forEach(p => console.log(`${p.nombre} ${p.apellidos}`));
