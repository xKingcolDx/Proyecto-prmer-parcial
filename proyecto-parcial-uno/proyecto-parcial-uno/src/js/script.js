function alternarDetalles(botonPresionado, claseTarjeta) {
    var tarjeta = botonPresionado.closest(claseTarjeta);
    var panel = tarjeta.querySelector(".detalles-ocultos");
    var estaAbierto = panel.classList.contains("visible");
    if (estaAbierto) {
        panel.classList.remove("visible");
        if (claseTarjeta === ".tarjeta-monitor") {
            botonPresionado.textContent = "Ver detalles";
        } else {
            botonPresionado.textContent = "Ver más";
        }
    } else {
        panel.classList.add("visible");
        botonPresionado.textContent = "Ocultar detalles";
    }
}

function conectarBotonesDetalles() {
    var listaBotones = document.querySelectorAll(".btn-detalles");
    for (var i = 0; i < listaBotones.length; i++) {
        listaBotones[i].addEventListener("click", function(evento) {
            evento.preventDefault();
            alternarDetalles(this, ".tarjeta-monitor");
        });
    }
}

function conectarBotonesVerMas() {
    var listaBotones = document.querySelectorAll(".btn-ver-mas");
    for (var i = 0; i < listaBotones.length; i++) {
        listaBotones[i].addEventListener("click", function(evento) {
            evento.preventDefault();
            alternarDetalles(this, ".producto-card");
        });
    }
}

function conectarFormularioContacto() {
    var formulario = document.getElementById("formulario-contacto");
    if (!formulario) {
        return;
    }
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();
        var nombre = document.getElementById("nombre").value;
        var correo = document.getElementById("correo").value;
        var asunto = document.getElementById("asunto").value;
        var mensaje = document.getElementById("mensaje").value;
        
        var errorDiv = document.getElementById("mensaje-respuesta");
        if (!errorDiv) {
            errorDiv = document.createElement("div");
            errorDiv.id = "mensaje-respuesta";
            formulario.appendChild(errorDiv);
        }
        
        if (nombre.trim() === "" || correo.trim() === "" || asunto.trim() === "" || mensaje.trim() === "") {
            errorDiv.className = "mensaje-error";
            errorDiv.textContent = "Por favor completa todos los campos";
            errorDiv.style.color = "#f43f5e";
            errorDiv.style.marginTop = "1rem";
            errorDiv.style.fontWeight = "600";
        } else {
            errorDiv.className = "mensaje-exito";
            errorDiv.textContent = "¡Gracias por tu mensaje, " + nombre + "! Te contactaremos pronto.";
            errorDiv.style.color = "#10b981";
            errorDiv.style.marginTop = "1rem";
            errorDiv.style.fontWeight = "600";
            formulario.reset();
        }
    });
}

window.onload = function() {
    conectarBotonesDetalles();
    conectarBotonesVerMas();
    conectarFormularioContacto();
};
