class Vehiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }

  info() {
    console.log(`Vehículo: ${this.marca}, Modelo: ${this.modelo}`);
  }
}

class Auto extends Vehiculo {
  constructor(marca, modelo, puertas) {
    super(marca, modelo);
    this.puertas = puertas;
  }

  info() {
    console.log(`Auto: ${this.marca}, Modelo: ${this.modelo}, Puertas: ${this.puertas}`);
  }
}

// Ejemplo
const auto1 = new Auto("Toyota", "Corolla", 4);
auto1.info();
