// Sistema completo de figuras geométricas

class FiguraGeometrica {
  constructor(nombre) {
    this.nombre = nombre;
    this.#id = Math.random().toString(36).substr(2, 9);
  }

  #id;

  calcularArea() {
    throw new Error(
      "Método calcularArea debe ser implementado por la subclase"
    );
  }

  calcularPerimetro() {
    throw new Error(
      "Método calcularPerimetro debe ser implementado por la subclase"
    );
  }

  describir() {
    return `${this.nombre} - Área: ${this.calcularArea().toFixed(
      2
    )}, Perímetro: ${this.calcularPerimetro().toFixed(2)}`;
  }

  get id() {
    return this.#id;
  }

  static crearDesdeJSON(jsonString) {
    const data = JSON.parse(jsonString);
    switch (data.tipo) {
      case "circulo":
        return new Circulo(data.radio);
      case "rectangulo":
        return new Rectangulo(data.ancho, data.alto);
      case "triangulo":
        return new Triangulo(data.base, data.altura);
      default:
        throw new Error("Tipo de figura no reconocido");
    }
  }
}

class Circulo extends FiguraGeometrica {
  constructor(radio) {
    super("Círculo");
    this.radio = radio;
  }

  calcularArea() {
    return Math.PI * this.radio * this.radio;
  }

  calcularPerimetro() {
    return 2 * Math.PI * this.radio;
  }

  calcularDiametro() {
    return this.radio * 2;
  }
}

class Rectangulo extends FiguraGeometrica {
  constructor(ancho, alto) {
    super("Rectángulo");
    this.ancho = ancho;
    this.altura = alto;
  }

  calcularArea() {
    return this.ancho * this.altura;
  }

  calcularPerimetro() {
    return 2 * (this.ancho + this.altura);
  }

  esCuadrado() {
    return this.ancho === this.altura;
  }
}

class Triangulo extends FiguraGeometrica {
  constructor(base, altura) {
    super("Triángulo");
    this.base = base;
    this.altura = altura;
  }

  calcularArea() {
    return (this.base * this.altura) / 2;
  }

  calcularPerimetro() {
    return 3 * this.base;
  }

  calcularHipotenusa() {
    return Math.sqrt(this.base ** 2 + this.altura ** 2);
  }
}

class ColeccionFiguras {
  constructor() {
    this.figuras = [];
  }

  agregar(figura) {
    if (figura instanceof FiguraGeometrica) {
      this.figuras.push(figura);
      return true;
    }
    return false;
  }

  listarFiguras() {
    console.log("=== COLECCIÓN DE FIGURAS ===");
    this.figuras.forEach((figura, index) => {
      console.log(`${index + 1}. ${figura.describir()}`);
    });
  }

  calcularAreaTotal() {
    return this.figuras.reduce((t, f) => t + f.calcularArea(), 0);
  }

  calcularPerimetroTotal() {
    return this.figuras.reduce((t, f) => t + f.calcularPerimetro(), 0);
  }

  filtrarPorTipo(tipo) {
    return this.figuras.filter((f) => f.nombre === tipo);
  }

  static compararAreas(fig1, fig2) {
    return fig1.calcularArea() > fig2.calcularArea()
      ? `${fig1.nombre} es más grande que ${fig2.nombre}`
      : `${fig2.nombre} es más grande que ${fig1.nombre}`;
  }
}

// ======================================================
// ====== EXTENSIONES (SIN MODIFICAR LO ANTERIOR) =========
// ======================================================

// ---------- NUEVAS FIGURAS 2D ----------

class Pentagono extends FiguraGeometrica {
  constructor(lado) {
    super("Pentágono");
    if (lado <= 0) throw new Error("Lado inválido");
    this.lado = lado;
  }

  calcularPerimetro() {
    return 5 * this.lado;
  }

  calcularArea() {
    return (5 * this.lado ** 2) / (4 * Math.tan(Math.PI / 5));
  }

  dibujarASCII() {
    return `
      ***
     *   *
    *     *
     *   *
      ***
`;
  }
}

class Hexagono extends FiguraGeometrica {
  constructor(lado) {
    super("Hexágono");
    if (lado <= 0) throw new Error("Lado inválido");
    this.lado = lado;
  }

  calcularPerimetro() {
    return 6 * this.lado;
  }

  calcularArea() {
    return (6 * this.lado ** 2) / (4 * Math.tan(Math.PI / 6));
  }

  dibujarASCII() {
    return `
      *****
   *         *
  *           *
   *         *
      *****
`;
  }
}

// ---------- FIGURAS 3D ----------

class Figura3D extends FiguraGeometrica {
  constructor(nombre) {
    super(nombre);
  }

  calcularVolumen() {
    throw new Error("Debe implementar calcularVolumen");
  }
}

class Cilindro extends Figura3D {
  constructor(radio, altura) {
    super("Cilindro");
    if (radio <= 0 || altura <= 0) {
      throw new Error("Parámetros inválidos");
    }
    this.radio = radio;
    this.altura = altura;
  }

  calcularArea() {
    return 2 * Math.PI * this.radio * (this.radio + this.altura);
  }

  calcularPerimetro() {
    return 2 * Math.PI * this.radio;
  }

  calcularVolumen() {
    return Math.PI * this.radio ** 2 * this.altura;
  }

  dibujarASCII() {
    return `
       *********
    *             *
    *             *
       *********
          ||
          ||
          ||
`;
  }
}

// ---------- STRATEGY PATTERN (SIMILITUD) ----------

class EstrategiaSimilitud {
  comparar(f1, f2) {
    throw new Error("Implementar estrategia");
  }
}

class SimilitudPorArea extends EstrategiaSimilitud {
  comparar(f1, f2) {
    const diff = Math.abs(f1.calcularArea() - f2.calcularArea());
    return diff < 1 ? "Figuras similares" : "Figuras diferentes";
  }
}

// ---------- FACTORY EXTENDIDA ----------

class FiguraExtendidaFactory {
  static crear(tipo, datos) {
    switch (tipo) {
      case "pentagono":
        return new Pentagono(datos.lado);
      case "hexagono":
        return new Hexagono(datos.lado);
      case "cilindro":
        return new Cilindro(datos.radio, datos.altura);
      default:
        throw new Error("Tipo no soportado");
    }
  }
}

// ======================================================
// ====== FUNCIÓN AUXILIAR PARA DIBUJO ASCII =============
// ======================================================

function dibujarFigurasASCII(figuras) {
  console.log("\n🖼️ DIBUJO ASCII DE FIGURAS\n");

  figuras.forEach((figura, index) => {
    console.log(`Figura ${index + 1}: ${figura.nombre}`);

    if (typeof figura.dibujarASCII === "function") {
      console.log(figura.dibujarASCII());
    } else {
      console.log("(No soporta dibujo ASCII)\n");
    }
  });
}

console.log("🚀 SISTEMA DE FIGURAS GEOMÉTRICAS CON POO\n");

// Crear figuras
const circulo = new Circulo(5);
const rectangulo = new Rectangulo(10, 8);
const cuadrado = new Rectangulo(6, 6);
const triangulo = new Triangulo(8, 6);

// Crear colección
const coleccion = new ColeccionFiguras();

// Agregar figuras (demuestra polimorfismo)
coleccion.agregar(circulo);
coleccion.agregar(rectangulo);
coleccion.agregar(cuadrado);
coleccion.agregar(triangulo);

// Listar todas las figuras
coleccion.listarFiguras();

// Calcular totales
console.log(`\n📊 Área total: ${coleccion.calcularAreaTotal().toFixed(2)}`);
console.log(
  `📏 Perímetro total: ${coleccion.calcularPerimetroTotal().toFixed(2)}`
);

// Filtrar por tipo
const rectangulos = coleccion.filtrarPorTipo("Rectángulo");
console.log(`\n📋 Rectángulos encontrados: ${rectangulos.length}`);

// Comparar áreas
console.log(`\n⚖️  ${ColeccionFiguras.compararAreas(circulo, rectangulo)}`);

// Métodos específicos
console.log(`\n🔍 FUNCIONES ESPECÍFICAS:`);
console.log(`Diámetro del círculo: ${circulo.calcularDiametro()}`);
console.log(`¿El cuadrado es cuadrado?: ${cuadrado.esCuadrado()}`);
console.log(
  `Hipotenusa del triángulo: ${triangulo.calcularHipotenusa().toFixed(2)}`
);

// Serialización (usando método estático)
const circuloJSON = JSON.stringify({
  tipo: "circulo",
  radio: 3,
});

const circuloDesdeJSON = FiguraGeometrica.crearDesdeJSON(circuloJSON);
console.log(`\n📦 Figura creada desde JSON: ${circuloDesdeJSON.describir()}`);

// Demostrar encapsulamiento
console.log(`\n🔒 ENCAPSULAMIENTO:`);
console.log(`ID del círculo: ${circulo.id}`);
// console.log(circulo.#id); // ❌ Error: Propiedad privada

// ====== DEMOSTRACIÓN FINAL =============================
// ======================================================

console.log("🚀 SISTEMA EXTENDIDO\n");

const figuras = new ColeccionFiguras();

figuras.agregar(new Circulo(5));
figuras.agregar(new Rectangulo(4, 6));
figuras.agregar(new Pentagono(3));
figuras.agregar(new Hexagono(3));
figuras.agregar(new Cilindro(3, 7));

figuras.listarFiguras();

const estrategia = new SimilitudPorArea();
console.log(
  "\n🔍 SIMILITUD:",
  estrategia.comparar(new Hexagono(4), new Pentagono(4))
);

const f = FiguraExtendidaFactory.crear("cilindro", {
  radio: 2,
  altura: 5,
});
console.log("\n🏭 FACTORY:", f.describir());
console.log("📦 Volumen:", f.calcularVolumen().toFixed(2));

dibujarFigurasASCII(figuras.figuras);
