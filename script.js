function registrarProducto() {
    let productoName = document.getElementById("productoNombre").value.trim();
    let idProducto = document.getElementById("idProducto").value;
    let departamentoProducto = document.getElementById("departamentoProducto").value;

    if (productoName === "" || idProducto === "" || departamentoProducto === "") {
        alert("Por favor, completa todos los campos.");
        return
    }

    let producto = {
        nombre: productoName,
        id: idProducto,
        departamento: departamentoProducto
    };

    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.push(producto);

    localStorage.setItem("productos", JSON.stringify(productos));

    document.getElementById("productoNombre").value = "";
    document.getElementById("idProducto").value = "";
    document.getElementById("departamentoProducto").value = "";

    mostrarProductos();
}

function mostrarProductos() {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    let tabla = document.getElementById("tablaP");
    tabla.innerHTML = "";

    for (let prdct of productos) {
        let fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${prdct.id}</td>
            <td>${prdct.nombre}</td>
            <td>${prdct.departamento}</td>
        `;
        tabla.appendChild(fila);
    }
}


function mostrarProductosVerdura() {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    let tabla = document.getElementById("tablaP");
    tabla.innerHTML = "";

    let tablaVeduras = productos.filter(prdct => prdct.departamento === "Verdura");

    for (let prdct of tablaVeduras) {
        let fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${prdct.id}</td>
                <td>${prdct.nombre}</td>
                <td>${prdct.departamento}</td>
            `;
            tabla.appendChild(fila);
        }
    }



function limpiarTabla() {
    let tabla = document.getElementById("tablaP");
    tabla.innerHTML = "";
}

window.onload = mostrarProductos;