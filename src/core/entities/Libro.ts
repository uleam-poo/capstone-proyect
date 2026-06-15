/**
 * CAPA DE NEGOCIO — Modelo de dominio
 * Representa un libro en el inventario de la biblioteca.
 */
export class Libro {
  private _id: number;
  private _titulo: string;
  private _autor: string;
  private _disponible: boolean;

  constructor(id: number, titulo: string, autor: string, disponible: boolean = true) {
    this._id = id;
    this._titulo = titulo;
    this._autor = autor;
    this._disponible = disponible;
  }

  get id(): number {
    return this._id;
  }

  get titulo(): string {
    return this._titulo;
  }

  get autor(): string {
    return this._autor;
  }

  get disponible(): boolean {
    return this._disponible;
  }

  marcarComoPrestado(): void {
    this._disponible = false;
  }

  marcarComoDisponible(): void {
    this._disponible = true;
  }

  toString(): string {
    const estado = this._disponible ? "Disponible" : "Prestado";
    return `[${this._id}] "${this._titulo}" — ${this._autor} (${estado})`;
  }
}
