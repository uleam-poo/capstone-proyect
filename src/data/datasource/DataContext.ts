import { Libro } from "../../core/entities/Libro";
import { Prestamo } from "../../core/entities/Prestamo";

/**
 * CAPA DE DATOS — Patrón Singleton
 *
 * Simula una base de datos en memoria usando arrays.
 * Solo puede existir UNA instancia en toda la aplicación,
 * garantizando un único punto de acceso a los datos.
 */
export class DataContext {
  private static instancia: DataContext | null = null;

  private libros: Libro[] = [];
  private prestamos: Prestamo[] = [];

  /** Constructor privado: impide crear instancias con `new DataContext()` */
  private constructor() {}

  /**
   * Punto de acceso global a la única instancia.
   * Si no existe, la crea; si ya existe, devuelve la misma.
   */
  static getInstancia(): DataContext {
    if (!DataContext.instancia) {
      DataContext.instancia = new DataContext();
    }
    return DataContext.instancia;
  }

  // --- Operaciones sobre Libros ---

  agregarLibro(libro: Libro): void {
    this.libros.push(libro);
  }

  obtenerLibros(): Libro[] {
    return [...this.libros];
  }

  obtenerLibroPorId(id: number): Libro | undefined {
    return this.libros.find((l) => l.id === id);
  }

  // --- Operaciones sobre Préstamos ---

  agregarPrestamo(prestamo: Prestamo): void {
    this.prestamos.push(prestamo);
  }

  obtenerPrestamos(): Prestamo[] {
    return [...this.prestamos];
  }
}
