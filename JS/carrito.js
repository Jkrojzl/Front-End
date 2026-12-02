
// Obtiene el carrito guardado

function obtenerCarrito() {
  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado === null) { // Objeto nulo si no hay carrito
    return [];
  }
  return JSON.parse(carritoGuardado);   //  conversión a JSON
}

// Guarda el carrito en localStorage.

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));

    if (document.getElementById("contador-carrito")) {
        actualizarContador();
    }

    if (document.getElementById("grilla-productos")) {
        mostrarCarrito();
    }
}

// Agrega un producto al carrito usando su id.

function agregarProducto(id) {
  const carrito = obtenerCarrito();

  // Buscamos el producto en el array de productos
  const producto = productos.find(function (p) {
    return p.id === id;
  });

  // Buscamos si ya esta en el carrito
  const itemEnCarrito = carrito.find(function (item) {
    return item.id === id;
  });

  if (itemEnCarrito) {
    itemEnCarrito.cantidad = itemEnCarrito.cantidad + 1; // Si el producto está se suma una unidad
  } else {
    carrito.push({    // Y si no está se suma el producto entero
      id: producto.id,
      nombre: producto.title,
      precio: producto.price,
      imagen: producto.thumbnail,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  // Cartelito chico (toast) arriba a la derecha que se va solo

  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Agregaste: " + producto.title,
    showConfirmButton: false,
    timer: 1500
  });
}

// Saca un producto del carrito (todas sus unidades).

function eliminarProducto(id) {
    const carrito = obtenerCarrito();

    const itemEnCarrito = carrito.find(function(item) {
        return item.id === id;
    });

    if (itemEnCarrito.cantidad > 1) {
        itemEnCarrito.cantidad = itemEnCarrito.cantidad - 1;
    } else {
        const carritoNuevo = carrito.filter(function(item) {
            return item.id !== id;
        });

        guardarCarrito(carritoNuevo);
        return;
    }

    guardarCarrito(carrito);
}

// Vacia el carrito por completo.
function vaciarCarrito() {
  guardarCarrito([]);
}

// Suma precio x cantidad de cada producto.
function calcularTotal() {
  const carrito = obtenerCarrito();
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    total = total + carrito[i].precio * carrito[i].cantidad;
  }

  return total;
}

// Cuenta cuantas unidades hay en total en el carrito.
function contarProductos() {
  const carrito = obtenerCarrito();
  let cantidad = 0;

  for (let i = 0; i < carrito.length; i++) {
    cantidad = cantidad + carrito[i].cantidad;
  }

  return cantidad;
}

// Muestra el numerito rojo al lado del icono del carrito.
function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  contador.textContent = contarProductos();
}

// Convierte 1109.5 en "$1.109,50" (la API trae precios con centavos)
function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function mostrarCarrito() {

    const carrito = obtenerCarrito();
    const lista = document.getElementById("lista-carrito");

    lista.innerHTML = "";

    carrito.forEach(function(item) {

        const productoHTML = document.createElement("div");
        productoHTML.classList.add("item-carrito");

        productoHTML.innerHTML = `
            <div class="datos-carrito">
                <h3>${item.nombre}</h3>
                <p>Precio: ${formatearPrecio(item.precio)}</p>
                <p>Cantidad: ${item.cantidad}</p>
                <p>Subtotal: ${formatearPrecio(item.precio * item.cantidad)}</p>
                <button onclick="eliminarProducto(${item.id})">Eliminar</button>
            </div>

            <img src="${item.imagen || ""}" alt="${item.nombre}">
        `;

        lista.appendChild(productoHTML);

    });

    document.getElementById("total-carrito").textContent =
        "Total: " + formatearPrecio(calcularTotal());

}

// Apenas carga la pagina, actualizamos el contador del header.

if (document.getElementById("contador-carrito")) {
    actualizarContador();
}

if (document.getElementById("grilla-productos")) {
    mostrarCarrito();
}