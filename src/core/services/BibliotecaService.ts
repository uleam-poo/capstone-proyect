import { LibroRepository } from "../../data/repositories/LibroRepository";
import { PrestamoRepository } from "../../data/repositories/PrestamoRepository";
import { Libro } from "../entities/Libro";
import { Prestamo } from "../entities/Prestamo";

/**
 * CAPA DE NEGOCIO — Servicio de aplicación
 *
 * Contiene la lógica de negocio y delega la persistencia en los repositorios de Data.
 * La capa de presentación solo debe interactuar con este servicio.
 */
export class BibliotecaService {
  private siguienteIdLibro = 1;
  private siguienteIdPrestamo = 1;

  private readonly libroRepository = new LibroRepository();
  private readonly prestamoRepository = new PrestamoRepository();

  registrarLibro(titulo: string, autor: string): Libro {
    if (!titulo.trim()) {
      throw new Error("El título del libro no puede estar vacío.");
    }
    if (!autor.trim()) {
      throw new Error("El autor del libro no puede estar vacío.");
    }

    const libro = new Libro(this.siguienteIdLibro++, titulo.trim(), autor.trim());
    this.libroRepository.agregar(libro);
    return libro;
  }

  registrarPrestamo(libroId: number, estudiante: string): Prestamo {
    if (!estudiante.trim()) {
      throw new Error("El nombre del estudiante no puede estar vacío.");
    }

    const libro = this.libroRepository.obtenerPorId(libroId);

    if (!libro) {
      throw new Error(`No existe un libro con ID ${libroId}.`);
    }
    if (!libro.disponible) {
      throw new Error(`El libro "${libro.titulo}" ya está prestado.`);
    }

    libro.marcarComoPrestado();

    const prestamo = new Prestamo(this.siguienteIdPrestamo++, libroId, estudiante.trim());
    this.prestamoRepository.agregar(prestamo);
    return prestamo;
  }

  listarLibros(): Libro[] {
    return this.libroRepository.obtenerTodos();
  }

  listarPrestamos(): Prestamo[] {
    return this.prestamoRepository.obtenerTodos();
  }
}
