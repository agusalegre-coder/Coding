let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

const entrada = document.getElementById("input-tarea");

const botonAgregar = document.getElementById("btn-agregar");
botonAgregar.addEventListener("click", agregarTarea);

const listaTareas = document.getElementById("lista-tareas");

entrada.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregarTarea();
    }
});

function agregarTarea() {

    const texto = entrada.value.trim();

    if (texto === "") { return; }

    tareas.push({ texto: texto, hecha: false });
    entrada.value = "";

    mostrarTareas();
    guardarTareas();
}

function mostrarTareas() {

    listaTareas.innerHTML = "";
    tareas.forEach((tarea) => {
        const li = document.createElement("li");
        li.textContent = tarea.texto;
        if (tarea.hecha) {
            li.classList.add("hecha");
        }

        li.addEventListener("click", () => {
            tarea.hecha = !tarea.hecha;
            mostrarTareas();
            guardarTareas();

        });
        const btnBorrar = document.createElement("button");
        btnBorrar.textContent = "Borrar Tarea";
        btnBorrar.addEventListener("click", (evento) => {
            evento.stopPropagation();
            tareas = tareas.filter((t) => t !== tarea);
            mostrarTareas();
            guardarTareas();
        });
        li.appendChild(btnBorrar);

        listaTareas.appendChild(li);
    });
}

function guardarTareas(){

localStorage.setItem("tareas", JSON.stringify(tareas));

}

mostrarTareas();



