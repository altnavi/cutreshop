import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

export const renderizarCarrito = () => {
	const carrito = obtenerCarrito();
	actualizarContador(carrito);
	const contenedor = document.getElementById("contenedor-carrito");
	const divAcciones = document.getElementById("acciones-carrito");

	contenedor.innerHTML = "";
	divAcciones.innerHTML = "";

	carrito.forEach((producto, index) => {
		const tarjeta = document.createElement("article");
		tarjeta.classList.add("card", "producto-carrito");

		const titulo = document.createElement("p");
		titulo.textContent = producto.nombre + " $ " + producto.precio;

		const btnEliminar = document.createElement("button");
		btnEliminar.classList.add("btn-eliminar-carrito");
		btnEliminar.textContent = "Quitar";

		btnEliminar.addEventListener("click", () => {
			eliminarProducto(index);
			renderizarCarrito();
		});

		tarjeta.appendChild(titulo);
		tarjeta.appendChild(btnEliminar);

		contenedor.appendChild(tarjeta);
	});
	const btnVaciar = document.createElement("button");
	btnVaciar.classList.add("btn-vaciar-carrito");
	btnVaciar.textContent = "Vaciar carrito";

	btnVaciar.addEventListener("click", () => {
		vaciarCarrito();
		renderizarCarrito();
	});
	divAcciones.appendChild(btnVaciar);

};

document.addEventListener("DOMContentLoaded", () => {
	renderizarCarrito();
})