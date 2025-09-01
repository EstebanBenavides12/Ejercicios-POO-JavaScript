class Persona {
  constructor(identificacion, nombre, correo) {
    this.identificacion = identificacion;
    this.nombre = nombre;
    this.correo = correo;
  }
}

class Aprendiz extends Persona {
  constructor(identificacion, nombre, correo, puntajeIcfes) {
    super(identificacion, nombre, correo);
    this.puntajeIcfes = puntajeIcfes;
  }

  info() {
    console.log(`Aprendiz: ${this.nombre}, ICFES: ${this.puntajeIcfes}`);
  }
}

class Instructor extends Persona {
  constructor(identificacion, nombre, correo, especialidad) {
    super(identificacion, nombre, correo);
    this.especialidad = especialidad;
  }

  info() {
    console.log(`Instructor: ${this.nombre}, Especialidad: ${this.especialidad}`);
  }
}

// Ejemplo
const a1 = new Aprendiz("123", "Ana", "ana@mail.com", 350);
const i1 = new Instructor("456", "Luis", "luis@mail.com", "Programación");

a1.info();
i1.info();
