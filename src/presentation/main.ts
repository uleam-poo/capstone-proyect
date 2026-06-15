import { crearBibliotecaService } from "../bootstrap";

/**
 * CAPA DE PRESENTACIÓN — Punto de entrada
 *
 * Orquesta la demostración del sistema sin entrada interactiva.
 * Solo interactúa con la capa de negocio (Core); nunca accede
 * directamente a repositorios ni al almacenamiento.
 */
export function main(): void {
  console.log("=== Sistema de Gestión de Biblioteca Universitaria ===\n");

  const biblioteca = crearBibliotecaService();

  biblioteca.registrarLibro("Cien años de soledad", "Gabriel García Márquez");
  biblioteca.registrarLibro("El principito", "Antoine de Saint-Exupéry");
  biblioteca.registrarLibro("Don Quijote de la Mancha", "Miguel de Cervantes");

  biblioteca.registrarPrestamo(1, "Ana García");
  biblioteca.registrarPrestamo(2, "Carlos López");

  const libros = biblioteca.listarLibros();
  const prestamos = biblioteca.listarPrestamos();

  console.log("--- Libros registrados ---");
  libros.forEach((libro) => console.log(`  ${libro.toString()}`));

  console.log("\n--- Préstamos activos ---");
  prestamos.forEach((prestamo) => console.log(`  ${prestamo.toString()}`));

  console.log(`\nTotal: ${libros.length} libros, ${prestamos.length} préstamos.`);
  console.log("\n✓ Datos persistidos correctamente en memoria (Singleton).");
}


