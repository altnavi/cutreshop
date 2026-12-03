const KEY = "carrito";

export const guardarCarrito = (carrito) => {
	localStorage.setItem(KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
	const datos = JSON.parse(localStorage.getItem(KEY)) || [];
	console.log(datos);
	return datos;
};

export const vaciarCarritoStorage = () => {
	localStorage.removeItem(KEY);
};