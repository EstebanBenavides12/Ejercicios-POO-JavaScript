class Estudiante {
  constructor(nombre, materias) {
    this.nombre = nombre;
    this.materias = materias;
  }

  listarMaterias() {
    console.log(`${this.nombre} ve las materias:`);
    this.materias.forEach(m => console.log(m));
  }
}

// Ejemplo
const e1 = new Estudiante("Juan", ["Matemáticas", "Programación", "Bases de datos"]);
e1.listarMaterias();
