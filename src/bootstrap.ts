import { BibliotecaService } from "./core/services/BibliotecaService";

/**
 * Raíz de composición — punto de acceso al servicio de negocio.
 */
export function crearBibliotecaService(): BibliotecaService {
  return new BibliotecaService();
}
