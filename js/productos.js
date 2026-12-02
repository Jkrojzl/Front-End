

const URLS_API = [
    "https://dummyjson.com/products/category/mobile-accessories",
    "https://dummyjson.com/products/category/tablets",
    "https://dummyjson.com/products/category/laptops",
    "https://dummyjson.com/products/category/smartphones"
];

let productos = [];

function cargarProductos() {

    const consultas = URLS_API.map(function(url) {

        return fetch(url)
            .then(function(respuesta) {
                return respuesta.json();
            });

    });

    Promise.all(consultas)
        .then(function(resultados) {

            resultados.forEach(function(datos) {
                productos = productos.concat(datos.products);
            });

            mostrarProductos();
            cargarCategorias();

        })
        .catch(function(error) {
            console.log("Se produjo un error:", error);
        });

}
  
function mostrarProductos(lista = productos) {
    const grilla = document.getElementById("grilla-productos");

    grilla.innerHTML = "";

     lista.forEach(function(producto) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-producto");

        tarjeta.innerHTML = `
            <h2>${producto.title}</h2>
            <img src="${producto.thumbnail}" alt="${producto.title}">
            <p>${producto.description}</p>
            <p>Precio: $${producto.price}</p>
            <button onclick="agregarProducto(${producto.id})">
             Agregar al carrito
            </button>
        `;

        grilla.appendChild(tarjeta);
    });
}

function cargarCategorias() {

    const menu = document.getElementById("categorias");

    if (menu.options.length > 1) {
        return;
    }

    const categorias = [...new Set(productos.map(function(producto) {
        return producto.category;
    }))];

    categorias.forEach(function(categoria) {

        const opcion = document.createElement("option");

        opcion.value = categoria;
        opcion.textContent = categoria;

        menu.appendChild(opcion);

    });
}

function filtrarProductos() {

    const categoriaSeleccionada = document.getElementById("categorias").value;

    const productosFiltrados = productos.filter(function(producto) {

        return categoriaSeleccionada === "todas" || producto.category === categoriaSeleccionada;

    });

    mostrarProductos(productosFiltrados);
}

cargarProductos();

document.getElementById("categorias").addEventListener("change", filtrarProductos);


/*
const productos = [
  {
    id: 1,
    nombre: "DVD película malarda",
    img.src="https://i.ebayimg.com/images/g/1aAAAOSwVWBf0Qmh/s-l960.jpg", alt="película malarda",
    precio: 5000,
    descripcion: "DVD película malarda. Está barato pero le vamos a decir a tus amiguitos que lo compraste"
  },
  {
    id: 2,
    nombre: "DVD Virgen",
    img.src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSRRjzH9sZgOQiCO0uO1APfuvWY6anXbFYzsXtsHJc8ZFaLX0s2NRHiyqUBuLp61-e1Qf1nHq05CKbhHzVKnG8207iMpmjpg42haqlO3ltcIhKANZUlAm5k", alt="DVD virgen",
    precio: 2500,
    descripcion: "Pack de 50 DVDs vírgenes. No los uses para cosas chanchas porque nos vamos a enterar"
  },
  {
    id: 3,
    nombre: "Remera de película",
    img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR72B5LzWsGdgVPobHOL9iC0JaCcGFsUXeDt-j5E9EdVA&s=10", alt="remera",
    precio: 3200,
    descripcion: "Remeras con tus películas favoritas. Comprate muchas para que los desconocidos sepan las cosas que te gustan!"
  }
];*/