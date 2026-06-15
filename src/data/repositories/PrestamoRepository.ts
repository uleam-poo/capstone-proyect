import { Prestamo } from "../../core/entities/Prestamo";
import { DataContext } from "../datasource/DataContext";

/**
 * CAPA DE DATOS — Repositorio de préstamos
 */
export class PrestamoRepository {
  agregar(prestamo: Prestamo): void {
    DataContext.getInstancia().agregarPrestamo(prestamo);
  }

  obtenerTodos(): Prestamo[] {
    return DataContext.getInstancia().obtenerPrestamos();
  }
}
