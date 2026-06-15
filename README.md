# Sistema de Gestión de Biblioteca Universitaria

Proyecto didáctico de consola en **TypeScript** para estudiantes de tercer nivel. Demuestra **Arquitectura en Capas**, el patrón **Singleton** y el patrón **Factory**, simulando una base de datos en memoria mediante arrays.

## Objetivo

Mostrar cómo organizar una aplicación en capas bien definidas, separando responsabilidades y aplicando patrones de diseño clásicos de Programación Orientada a Objetos (POO).

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
- npm (incluido con Node.js)

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar la aplicación
npm start
```

El comando `npm start` ejecuta internamente:

```bash
ts-node src/presentation/main.ts
```

## Salida esperada

```
=== Sistema de Gestión de Biblioteca Universitaria ===

--- Libros registrados ---
  [1] "Cien años de soledad" — Gabriel García Márquez (Prestado)
  [2] "El principito" — Antoine de Saint-Exupéry (Prestado)
  [3] "Don Quijote de la Mancha" — Miguel de Cervantes (Disponible)

--- Préstamos activos ---
  [1] Libro #1 → Ana García (15/6/2026)
  [2] Libro #2 → Carlos López (15/6/2026)

Total: 3 libros, 2 préstamos.

✓ Datos persistidos correctamente en memoria (Singleton).
```

> La aplicación **no solicita datos por teclado**. Toda la información de prueba se carga automáticamente desde `main.ts` (seeds estáticos).

## Estructura del proyecto

```
capstone_proyect/
├── package.json
├── tsconfig.json
└── src/
    ├── data/
    │   └── DataContext.ts              # Capa de Datos (Singleton)
    ├── core/
    │   ├── entities/
    │   │   ├── Libro.ts                # Modelo de dominio
    │   │   └── Prestamo.ts             # Modelo de dominio
    │   └── factories/
    │       └── BibliotecaFactory.ts    # Capa de Negocio (Factory)
    └── presentation/
        └── main.ts                     # Capa de Presentación (entrada)
```

## Arquitectura en capas

```
┌─────────────────────────────────────────┐
│         CAPA DE PRESENTACIÓN          │
│              main.ts                    │
│  (orquesta la demo, imprime resultados) │
└─────────────────┬───────────────────────┘
                  │ usa
                  ▼
┌─────────────────────────────────────────┐
│          CAPA DE NEGOCIO                │
│  BibliotecaFactory  │  Libro, Prestamo  │
│  (creación, validación, IDs)            │
└─────────────────┬───────────────────────┘
                  │ persiste en
                  ▼
┌─────────────────────────────────────────┐
│           CAPA DE DATOS                 │
│            DataContext                  │
│  (arrays en memoria: libros, préstamos) │
└─────────────────────────────────────────┘
```

| Capa | Archivo(s) | Responsabilidad |
|------|------------|-----------------|
| **Presentación** | `main.ts` | Punto de entrada. Crea datos de prueba y muestra el estado final. |
| **Negocio** | `Libro.ts`, `Prestamo.ts`, `BibliotecaFactory.ts` | Modelos del dominio y lógica de creación con validaciones. |
| **Datos** | `DataContext.ts` | Almacenamiento en memoria. Única fuente de verdad de los datos. |

## Patrones de diseño

### Singleton — `DataContext`

Garantiza que exista **una sola instancia** del almacén de datos en toda la aplicación.

- Constructor **privado** (no se puede usar `new DataContext()` desde fuera).
- Método estático `getInstancia()` como punto de acceso global.
- Arrays privados `libros` y `prestamos` que simulan tablas de una base de datos.

```typescript
const contexto = DataContext.getInstancia(); // siempre la misma instancia
```

### Factory — `BibliotecaFactory`

Centraliza la **creación de objetos** del dominio. La capa de presentación no instancia `Libro` ni `Prestamo` directamente.

Responsabilidades de la fábrica:

1. Generar **IDs autoincrementales**.
2. Aplicar **validaciones de negocio** (campos vacíos, libro inexistente, libro ya prestado).
3. **Persistir** el objeto creado en el `DataContext`.
4. Actualizar el estado del libro al registrar un préstamo (`marcarComoPrestado`).

```typescript
BibliotecaFactory.crearLibro("El principito", "Antoine de Saint-Exupéry");
BibliotecaFactory.crearPrestamo(1, "Ana García");
```

## Flujo de ejecución

1. `main.ts` invoca `BibliotecaFactory.crearLibro()` tres veces para registrar libros.
2. `main.ts` invoca `BibliotecaFactory.crearPrestamo()` dos veces para simular préstamos.
3. La Factory valida, crea las entidades y las guarda en `DataContext`.
4. `main.ts` obtiene las listas finales desde `DataContext.getInstancia()` y las imprime en consola.

## Dependencias

| Paquete | Uso |
|---------|-----|
| `typescript` | Compilador y tipado estático |
| `ts-node` | Ejecutar TypeScript directamente sin compilar |
| `@types/node` | Tipos de Node.js para `console`, etc. |

## Posibles extensiones

- Agregar un método `devolverLibro()` en la Factory.
- Crear una capa de **servicios** entre Presentación y Negocio.
- Reemplazar los arrays en memoria por persistencia en archivo JSON.
- Añadir pruebas unitarias con Jest o Vitest.

## Licencia

Proyecto educativo de uso libre para fines académicos.
