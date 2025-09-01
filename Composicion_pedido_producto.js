class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }
}

class Pedido {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    this.productos.push(producto);
  }

  mostrarPedido() {
    this.productos.forEach(p => console.log(`${p.nombre}: $${p.precio}`));
  }
}

// Ejemplo
const p1 = new Producto("Celular", 1200);
const p2 = new Producto("Audífonos", 100);
const pedido = new Pedido();
pedido.agregarProducto(p1);
pedido.agregarProducto(p2);
pedido.mostrarPedido();
