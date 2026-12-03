
document.addEventListener("DOMContentLoaded", function () {


    const titulo = document.getElementById("titulo");
    const resultado = document.getElementById("resultado");
    const btnTitulo = document.getElementById("btnTitulo");

    btnTitulo.addEventListener("click", function () {
        titulo.textContent = "POWERFIT - ¡SUPERA TUS LÍMITES!";

        resultado.textContent =
            "¡Bienvenido a PowerFit! Tu entrenamiento comienza aquí.";
    });



    const btnClase = document.getElementById("btnClase");

    btnClase.addEventListener("click", function () {
        const ejercicios =
            document.getElementsByClassName("ejercicio");

        for (let i = 0; i < ejercicios.length; i++) {
            ejercicios[i].style.borderColor = "#a3ff12";
            ejercicios[i].style.boxShadow =
                "0 0 12px rgba(163, 255, 18, 0.20)";
        }

        resultado.textContent =
            "¡Listo! Hemos destacado " + ejercicios.length +
            " rutinas para que puedas verlas mejor.";
    });




    const btnEtiqueta = document.getElementById("btnEtiqueta");

    btnEtiqueta.addEventListener("click", function () {
        const parrafos = document.getElementsByTagName("p");

        resultado.textContent =
            "Esta página contiene " + parrafos.length +
            " párrafos de información.";
    });


    

    const formulario = document.getElementById("formulario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const opciones = document.getElementsByName("objetivo");
        let objetivoSeleccionado = "";

        for (let i = 0; i < opciones.length; i++) {
            if (opciones[i].checked) {
                objetivoSeleccionado = opciones[i].value;
                break;
            }
        }

        if (objetivoSeleccionado !== "") {
            resultado.textContent =
                "¡Excelente! Tu objetivo de entrenamiento es: " +
                objetivoSeleccionado + ".";
        } else {
            resultado.textContent =
                "Por favor, selecciona un objetivo antes de continuar.";
        }
    });

});
