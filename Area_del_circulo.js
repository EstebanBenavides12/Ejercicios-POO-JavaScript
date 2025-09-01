class Circulo {
  constructor(radio) {
    this.radio = radio;
  }

  calcularArea() {
    return Math.PI * this.radio * this.radio;
  }
}

// Ejemplo
const c1 = new Circulo(5);
console.log("Área del círculo:", c1.calcularArea());
