class Autor {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

class Editorial {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

class Libro {
  constructor(titulo, autor, editorial) {
    this.titulo = titulo;
    this.autor = autor;
    this.editorial = editorial;
  }

  info() {
    console.log(`${this.titulo}, Autor: ${this.autor.nombre}, Editorial: ${this.editorial.nombre}`);
  }
}

// Ejemplo
const autor1 = new Autor("Gabriel García Márquez");
const editorial1 = new Editorial("Editorial Sudamericana");
const libro1 = new Libro("Cien Años de Soledad", autor1, editorial1);
libro1.info();
