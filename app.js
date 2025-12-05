let pacientes = [];
let editando = false;
let idEditar = null;

const form = document.getElementById("form");
const inputNombre = document.getElementById("nombre");
const inputEdad = document.getElementById("edad");
const inputDiagnostico = document.getElementById("diagnostico");
const tabla = document.getElementById("tabla");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = inputNombre.value;
    const edad = inputEdad.value;
    const diagnostico = inputDiagnostico.value;

    if (!editando) {
        // Crear paciente
        const nuevoPaciente = {
            id: Date.now(),
            nombre,
            edad,
            diagnostico
        };
        pacientes.push(nuevoPaciente);
    } else {
        // Editar paciente
        pacientes = pacientes.map(p =>
            p.id === idEditar 
            ? { ...p, nombre, edad, diagnostico }
            : p
        );

        editando = false;
        idEditar = null;
    }

    form.reset();
    mostrarPacientes();
});

function mostrarPacientes() {
    tabla.innerHTML = "";

    pacientes.forEach(p => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${p.nombre}</td>
            <td>${p.edad}</td>
            <td>${p.diagnostico}</td>
            <td>
                <button class="editar" onclick="editarPaciente(${p.id})">Editar</button>
                <button class="eliminar" onclick="eliminarPaciente(${p.id})">Eliminar</button>
            </td>
        `;
        tabla.appendChild(fila);
    });
}

function eliminarPaciente(id) {
    pacientes = pacientes.filter(p => p.id !== id);
    mostrarPacientes();
}

function editarPaciente(id) {
    const paciente = pacientes.find(p => p.id === id);

    inputNombre.value = paciente.nombre;
    inputEdad.value = paciente.edad;
    inputDiagnostico.value = paciente.diagnostico;

    editando = true;
    idEditar = id;
}
