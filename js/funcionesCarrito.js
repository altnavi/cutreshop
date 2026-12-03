import { guardarCarrito, obtenerCarrito, vaciarCarritoStorage } from "./storage.js"
import { actualizarContador, mostrarMensaje } from "./ui.js";
import { renderizarCarrito } from "./carrito.js"

export const agregarAlCarrito = (producto) => {
	const carrito = obtenerCarrito();


	console.log("Carrito:", carrito);
	console.log("Tipo:", typeof carrito);
	console.log("¿Es array?:", Array.isArray(carrito));


	carrito.push(producto);
	guardarCarrito(carrito);
	actualizarContador(carrito);
	renderizarCarrito();
	mostrarMensaje("Producto agregado al carrito");
}

export const eliminarProducto = (indice) => {
	const carrito = obtenerCarrito();
	carrito.splice(indice, 1);
	guardarCarrito(carrito);
	actualizarContador(carrito);
	mostrarMensaje("Producto eliminado del carrito");
}

export const vaciarCarrito = () => {
	vaciarCarritoStorage();
	actualizarContador([]);
	mostrarMensaje("Carrito vaciado");
}