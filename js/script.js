const turnos = [];

function reservarTurno() {
    let nombre = prompt("Ingrese el nombre del cliente:");
    if (!nombre) {
        alert("Error: Debe ingresar un nombre válido.");
        console.log("Intento de reserva fallido: nombre no ingresado.");
        return;
    }
    
    let horario = prompt("Ingrese el horario (ej. 10:00, 14:30):");
    if (!horario) {
        alert("Error: Debe ingresar un horario válido.");
        console.log("Intento de reserva fallido: horario no ingresado.");
        return;
    }

    let turnoExistente = turnos.find(turno => turno.includes(horario));
    if (turnoExistente) {
        alert("Error: El horario " + horario + " ya está ocupado.");
        console.log("Intento de reserva fallido: horario " + horario + " ocupado.");
        return;
    }

    let turno = horario + " - " + nombre;
    turnos.push(turno);
    alert("Turno reservado: " + turno);
    console.log("Turno reservado: " + turno);
}

function cancelarTurno() {
    let horario = prompt("Ingrese el horario del turno a cancelar:");
    if (!horario) {
        alert("Error: Debe ingresar un horario válido.");
        console.log("Intento de cancelación fallido: horario no ingresado.");
        return;
    }

    let indice = turnos.findIndex(turno => turno.includes(horario));
    if (indice === -1) {
        alert("Error: No se encontró un turno para el horario " + horario);
        console.log("Intento de cancelación fallido: turno no encontrado para " + horario);
        return;
    }

    let confirmar = confirm("¿Confirma la cancelación del turno: " + turnos[indice] + "?");
    if (confirmar) {
        let turnoEliminado = turnos.splice(indice, 1);
        alert("Turno cancelado: " + turnoEliminado);
        console.log("Turno cancelado: " + turnoEliminado);
    } else {
        alert("Cancelación abortada.");
        console.log("Cancelación abortada para el turno: " + turnos[indice]);
    }
}

function mostrarTurnos() {
    if (turnos.length === 0) {
        alert("No hay turnos reservados.");
        console.log("Lista de turnos vacía.");
        return;
    }

    let lista = "Turnos reservados:\n";
    for (let i = 0; i < turnos.length; i++) {
        lista += turnos[i] + "\n";
    }
    alert(lista);
    console.log("Mostrando turnos: ", turnos);
}

function menuPrincipal() {
    let opcion;
    do {
        opcion = prompt(
            "Simulador de Agenda - Peluquería\n" +
            "1. Reservar turno\n" +
            "2. Cancelar turno\n" +
            "3. Mostrar turnos\n" +
            "4. Salir\n" +
            "Seleccione una opción (1-4):"
        );

        switch (opcion) {
            case "1":
                reservarTurno();
                break;
            case "2":
                cancelarTurno();
                break;
            case "3":
                mostrarTurnos();
                break;
            case "4":
                alert("Gracias por usar el simulador de agenda.");
                console.log("Programa finalizado.");
                break;
            default:
                alert("Opción no válida. Por favor, seleccione una opción entre 1 y 4.");
                console.log("Opción no válida ingresada: " + opcion);
        }
    } while (opcion !== "4");
}

menuPrincipal();