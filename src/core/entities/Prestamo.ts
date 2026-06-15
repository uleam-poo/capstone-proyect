/**
 * CAPA DE NEGOCIO — Modelo de dominio
 * Representa el préstamo de un libro a un estudiante.
 */
export class Prestamo {
  private _id: number;
  private _libroId: number;
  private _estudiante: string;
  private _fechaPrestamo: Date;

  constructor(id: number, libroId: number, estudiante: string, fechaPrestamo: Date = new Date()) {
    this._id = id;
    this._libroId = libroId;
    this._estudiante = estudiante;
    this._fechaPrestamo = fechaPrestamo;
  }

  get id(): number {
    return this._id;
  }

  get libroId(): number {
    return this._libroId;
  }

  get estudiante(): string {
    return this._estudiante;
  }

  get fechaPrestamo(): Date {
    return this._fechaPrestamo;
  }

  toString(): string {
    const fecha = this._fechaPrestamo.toLocaleDateString("es-ES");
    return `[${this._id}] Libro #${this._libroId} → ${this._estudiante} (${fecha})`;
  }
}
