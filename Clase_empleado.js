class Empleado {
  #sueldo;

  constructor(nombre, sueldo, correo) {
    this.nombre = nombre;
    this.#sueldo = sueldo;
    this._correo = correo;
  }

  aplicarAumento(porcentaje) {
    this.#sueldo += this.#sueldo * (porcentaje / 100);
  }

  get sueldo() {
    return this.#sueldo;
  }

  get correo() {
    return this._correo;
  }

  set correo(nuevoCorreo) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regex.test(nuevoCorreo)) {
      this._correo = nuevoCorreo;
    } else {
      console.log("Correo inválido.");
    }
  }
}

// Ejemplo
const emp1 = new Empleado("Carlos", 2000, "carlos@mail.com");
emp1.aplicarAumento(10);
console.log("Nuevo sueldo:", emp1.sueldo);
emp1.correo = "nuevo@mail.com";
console.log("Correo actualizado:", emp1.correo);
