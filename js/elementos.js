document.getElementById("formularioRegistro").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const cuenta = document.getElementById("cuenta").value.trim();
    const charla = document.getElementById("charla").value.trim();
    const cupo = document.getElementById("cupo").value.trim();

    if (!nombre || !cuenta || !charla || !cupo) {
      alert("Todos los campos son obligatorios");
      return;
    }

    // objeto
    const alumno = {
      id: Date.now(), 
      nombre: nombre,
      cuenta: cuenta,
      charla: charla,
      cupo: cupo,
    };

    // el mendigo localStorage
    let panelistas;
    if (localStorage.getItem("panelistas") === null) {
      panelistas = [];
    } else {
      panelistas = JSON.parse(localStorage.getItem("panelistas"));
    }
    
    panelistas.push(alumno);
    localStorage.setItem("panelistas", JSON.stringify(panelistas));

    alert("Registro realizado con éxito");
    document.getElementById("formularioRegistro").reset();
    console.log("Alumno registrado:", alumno);
    
    console.log("LocalStorage actual:", JSON.parse(localStorage.getItem("panelistas")));
    // esto me deja mostrar los panelistas luego luego, sin tener que refrescar la página
    mostrarPanelistas(); 
    
  });

function mostrarPanelistas() {
    const tabla = document.getElementById('tablaPanelistas');
    if (!tabla) return;

    tabla.innerHTML = "";

    const panelistas = JSON.parse(localStorage.getItem('panelistas')) || [];

    panelistas.forEach(function(alumno) {
        const fila = document.createElement('tr'); 
        fila.innerHTML = `
            <td>${alumno.nombre}</td>
            <td>${alumno.cuenta}</td>
            <td>${alumno.charla}</td>
            <td>${alumno.cupo}</td>
        `;
        tabla.appendChild(fila);
    });
}

mostrarPanelistas();
