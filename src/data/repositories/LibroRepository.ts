import { Libro } from "../../core/entities/Libro";
import { DataContext } from "../datasource/DataContext";

/**
 * CAPA DE DATOS — Repositorio de libros
 */
export class LibroRepository {
  agregar(libro: Libro): void {
    DataContext.getInstancia().agregarLibro(libro);
  }

  obtenerPorId(id: number): Libro | undefined {
    return DataContext.getInstancia().obtenerLibroPorId(id);
  }

  obtenerTodos(): Libro[] {
    return DataContext.getInstancia().obtenerLibros();
  }
}
