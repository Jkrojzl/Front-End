const listaDirectores = [];
const listaPeliculas = [];

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


const rutaBase = window.location.pathname.includes("/Directores/")
    ? "../"
    : "./";

const contenedorHeader = document.getElementById("header");
const titulo = contenedorHeader.dataset.titulo;

fetch(rutaBase + "Componentes/header.html")
    .then(function(respuesta) {
        return respuesta.text();
    })
    .then(function(datos) {
    contenedorHeader.innerHTML = datos;

    document.getElementById("titulo-pagina").textContent = titulo;
    document.getElementById("link-inicio").href = rutaBase + "index.html";
    document.getElementById("link-directores").href = rutaBase + "Directores.html";
    document.getElementById("link-resenas").href = rutaBase + "Reseñas.html";
    document.getElementById("link-ingreso-resena").href = rutaBase + "Ingreso_reseña.html";
    document.getElementById("link-productos").href = rutaBase + "Productos.html";

    const buscador = document.getElementById("buscar");

    buscador.addEventListener("input", function() {

         const busqueda = normalizarTexto(buscador.value.trim());

         const contenedorResultados = document.getElementById("resultados-busqueda");
        contenedorResultados.innerHTML = "";

    if (busqueda === "") {
        return;
    }

    if (busqueda.length < 2) {
        return;
    }

    const resultadosDirectores = listaDirectores.filter(function(director) {
        return normalizarTexto(director.nombre).includes(busqueda);
     });

    const resultadosPeliculas = listaPeliculas.filter(function(pelicula) {
        return normalizarTexto(pelicula.nombre).includes(busqueda);
    });

if (resultadosDirectores.length === 0 && resultadosPeliculas.length === 0) {
    const mensaje = document.createElement("li");
    mensaje.textContent = "No se encontraron resultados.";
    contenedorResultados.appendChild(mensaje);
    return;
}


    if (resultadosDirectores.length > 0) {
    const encabezado = document.createElement("li");
    encabezado.textContent = "DIRECTORES";
    encabezado.classList.add("titulo-resultados");
    contenedorResultados.appendChild(encabezado);
    }

     resultadosDirectores.forEach(function(director, indice) {
        if (indice >= 5) {
            return;
         }
        const elemento = document.createElement("li");
        const enlace = document.createElement("a");

        enlace.textContent = "Director: " + director.nombre;
        enlace.href = director.enlace;

        elemento.appendChild(enlace);
        contenedorResultados.appendChild(elemento);
    });

    if (resultadosPeliculas.length > 0) {
    const encabezado = document.createElement("li");
    encabezado.textContent = "PELÍCULAS";
    encabezado.classList.add("titulo-resultados");
    contenedorResultados.appendChild(encabezado);
    }


     resultadosPeliculas.forEach(function(pelicula, indice) {
        if (indice >= 5) {
            return;
         }
        const elemento = document.createElement("li");
        const enlace = document.createElement("a");

        enlace.textContent = "Película: " + pelicula.nombre + " — " + pelicula.director;
        enlace.href = pelicula.enlace;

        elemento.appendChild(enlace);
        contenedorResultados.appendChild(elemento);
    });
    });
});


fetch(rutaBase + "Directores.html")
    .then(function(respuesta) {
        return respuesta.text();
    })
    .then(function(datos) {
        const documento = new DOMParser().parseFromString(datos, "text/html");

        const directores = documento.querySelectorAll(".directores li a");

        directores.forEach(function(director) {
            const nombre = director.textContent;
            const enlace = director.getAttribute("href");

            listaDirectores.push({
                nombre: nombre,
                enlace: rutaBase + enlace
            });
        });

        console.log(listaDirectores);

        // AHORA BUSCAMOS LAS PELÍCULAS

        listaDirectores.forEach(function(director) {
            fetch(director.enlace)
                .then(function(respuesta) {
                    if (!respuesta.ok) {
                        console.log("No se encontró la página de " + director.nombre);
                        return "";
                    }

                    return respuesta.text();
                })
                .then(function(datos) {
                    if (datos === "") {
                        return;
                    }

                    const documento = new DOMParser().parseFromString(datos, "text/html");
                    const peliculas = documento.querySelectorAll("#filmografia tr");

                    peliculas.forEach(function(fila, indice) {
                        if (indice > 0) {
                            const titulo = fila.querySelector("td").textContent;

                            listaPeliculas.push({
                                nombre: titulo,
                                director: director.nombre,
                                enlace: director.enlace
                            });
                        }
                    });

                    console.log(listaPeliculas);
                });
        });
    });

fetch(rutaBase + "Componentes/footer.html")
    .then(function(respuesta) {
        return respuesta.text();
    })
    .then(function(datos) {
    document.getElementById("footer").innerHTML = datos;
    document.getElementById("logo-footer").src = rutaBase + "Imágenes/Otras/Logo.png";
    document.getElementById("link-contacto").href = rutaBase + "Contacto.html";
    });
