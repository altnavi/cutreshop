import { actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

const renderizarProductos = () => {
	const contenedor = document.getElementById("contenedor-tarjetas");

	fetch("./data/productos.json")
		.then(response => response.json())
		.then(data => {
			data.forEach(producto => {
				const tarjeta = document.createElement("div");
				tarjeta.classList.add("div-producto");

				const titulo = document.createElement("h3");
				titulo.classList.add("titulo-producto");
				titulo.textContent = producto.nombre;

				const img = document.createElement("img");
				img.classList.add("imagen-producto");
				img.src = `./${producto.img}`;
				img.alt = producto.nombre;

				// Botón para mostrar/ocultar descripción
				const botonDesc = document.createElement("button");
				botonDesc.textContent = "Ver descripción";

				const desc = document.createElement("p");
				desc.classList.add("descripcion-producto");

				botonDesc.addEventListener("click", () => {
					if (desc.textContent) {
						desc.textContent = "";
					} else {
						desc.textContent = producto.desc;
					}
				});

				const precio = document.createElement("p");
				precio.classList.add("precio");
				precio.textContent = `$ ${producto.precio}`;

				const boton = document.createElement("button");
				boton.textContent = "Añadir al carrito";

				boton.addEventListener("click", () => {
					agregarAlCarrito(producto);
				});

				tarjeta.appendChild(titulo);
				tarjeta.appendChild(img);
				tarjeta.appendChild(botonDesc);
				tarjeta.appendChild(desc);
				tarjeta.appendChild(precio);
				tarjeta.appendChild(boton);

				contenedor.appendChild(tarjeta);
			});

		})
		.catch(error => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
	const carrito = obtenerCarrito();
	actualizarContador(carrito);
	renderizarProductos();
});

