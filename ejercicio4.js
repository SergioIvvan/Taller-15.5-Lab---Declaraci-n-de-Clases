console.log("=== EJERCICIO 4: FIGURAS GEOMÉTRICAS ===\n");

class Figura {
    constructor(color) {
        this.color = color;
        this.fechaCreacion = new Date();
    }

    area() {
        return 0;
    }

    perimetro() {
        return 0;
    }

    obtenerInformacion() {
        return `Figura de color ${this.color}`;
    }

    getTipo() {
        return "Figura genérica";
    }

    mostrarDetalles() {
        return `${this.obtenerInformacion()}
Área: ${this.area().toFixed(2)} unidades²
Perímetro: ${this.perimetro().toFixed(2)} unidades
Tipo: ${this.getTipo()}`;
    }
}

class Rectangulo extends Figura {
    constructor(color, base, altura) {
        super(color);
        this.base = base;
        this.altura = altura;
    }

    area() {
        return this.base * this.altura;
    }

    perimetro() {
        return 2 * (this.base + this.altura);
    }

    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Rectángulo (${this.base} × ${this.altura})`;
    }

    getTipo() {
        return this.base === this.altura ? "Cuadrado" : "Rectángulo";
    }

    esCuadrado() {
        return this.base === this.altura;
    }

    calcularDiagonal() {
        return Math.sqrt(Math.pow(this.base, 2) + Math.pow(this.altura, 2));
    }
}

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
    }

    area() {
        return Math.PI * Math.pow(this.radio, 2);
    }

    perimetro() {
        return 2 * Math.PI * this.radio;
    }

    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Círculo (radio: ${this.radio})`;
    }

    getTipo() {
        return "Círculo";
    }

    calcularDiametro() {
        return 2 * this.radio;
    }

    esCirculoGrande() {
        return this.radio > 10;
    }
}

class Triangulo extends Figura {
    constructor(color, lado1, lado2, lado3) {
        super(color);
        this.lado1 = lado1;
        this.lado2 = lado2;
        this.lado3 = lado3;
    }

    area() {
        const s = this.perimetro() / 2;
        return Math.sqrt(s * (s - this.lado1) * (s - this.lado2) * (s - this.lado3));
    }

    perimetro() {
        return this.lado1 + this.lado2 + this.lado3;
    }

    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Triángulo (${this.lado1}, ${this.lado2}, ${this.lado3})`;
    }

    getTipo() {
        if (this.lado1 === this.lado2 && this.lado2 === this.lado3) {
            return "Triángulo Equilátero";
        } else if (this.lado1 === this.lado2 || this.lado2 === this.lado3 || this.lado1 === this.lado3) {
            return "Triángulo Isósceles";
        } else {
            return "Triángulo Escaleno";
        }
    }

    esTrianguloValido() {
        return (this.lado1 + this.lado2 > this.lado3) &&
               (this.lado1 + this.lado3 > this.lado2) &&
               (this.lado2 + this.lado3 > this.lado1);
    }
}

console.log("Creando figuras geométricas...\n");

const figuraBase = new Figura("transparente");

const rectangulo1 = new Rectangulo("azul", 8, 5);
const cuadrado1 = new Rectangulo("rojo", 6, 6);
const rectangulo2 = new Rectangulo("verde", 12, 3);

const circulo1 = new Circulo("amarillo", 4);
const circulo2 = new Circulo("púrpura", 7.5);
const circulo3 = new Circulo("naranja", 12);

const triangulo1 = new Triangulo("rosa", 3, 4, 5);
const triangulo2 = new Triangulo("cian", 5, 5, 5);
const triangulo3 = new Triangulo("magenta", 6, 8, 10);

console.log("GALERÍA DE FIGURAS:\n");

const todasLasFiguras = [
    figuraBase, rectangulo1, cuadrado1, rectangulo2, 
    circulo1, circulo2, circulo3, 
    triangulo1, triangulo2, triangulo3
];

todasLasFiguras.forEach((figura, index) => {
    console.log(`${index + 1}. ${figura.mostrarDetalles()}`);
    if (figura instanceof Rectangulo) {
        console.log(`   Es cuadrado: ${figura.esCuadrado() ? 'Sí' : 'No'}`);
        if (!figura.esCuadrado()) {
            console.log(`   Diagonal: ${figura.calcularDiagonal().toFixed(2)} unidades`);
        }
    } else if (figura instanceof Circulo) {
        console.log(`   Diámetro: ${figura.calcularDiametro().toFixed(2)} unidades`);
        console.log(`   Es grande: ${figura.esCirculoGrande() ? 'Sí' : 'No'}`);
    } else if (figura instanceof Triangulo) {
        console.log(`   Es válido: ${figura.esTrianguloValido() ? 'Sí' : 'No'}`);
    }
    console.log("");
});

console.log("DEMOSTRACIÓN DE POLIMORFISMO - Cálculo de áreas:\n");

const figurasParaCalculo = [rectangulo1, circulo1, triangulo1, cuadrado1, circulo2];

figurasParaCalculo.forEach(figura => {
    console.log(`${figura.getTipo()} ${figura.color}: ${figura.area().toFixed(2)} unidades²`);
});

console.log("\nANÁLISIS ESTADÍSTICO:\n");

let totalArea = 0;
let totalPerimetro = 0;
let figurasPorTipo = {};

todasLasFiguras.forEach(figura => {
    const area = figura.area();
    const perimetro = figura.perimetro();
    const tipo = figura.getTipo();

    totalArea += area;
    totalPerimetro += perimetro;

    if (figurasPorTipo[tipo]) {
        figurasPorTipo[tipo]++;
    } else {
        figurasPorTipo[tipo] = 1;
    }
});

console.log(`Área total: ${totalArea.toFixed(2)} unidades²`);
console.log(`Perímetro total: ${totalPerimetro.toFixed(2)} unidades`);
console.log(`Área promedio: ${(totalArea / todasLasFiguras.length).toFixed(2)} unidades²`);

console.log("\nDistribución por tipo:");
Object.entries(figurasPorTipo).forEach(([tipo, cantidad]) => {
    console.log(`   ${tipo}: ${cantidad} figura(s)`);
});

console.log("\nRANKINGS:\n");

const figurasConArea = todasLasFiguras.filter(f => f.area() > 0);
const figuraMayorArea = figurasConArea.reduce((max, figura) => 
    figura.area() > max.area() ? figura : max
);
const figuraMenorArea = figurasConArea.reduce((min, figura) => 
    figura.area() < min.area() ? figura : min
);

console.log(`Mayor área: ${figuraMayorArea.getTipo()} ${figuraMayorArea.color} - ${figuraMayorArea.area().toFixed(2)} unidades²`);
console.log(`Menor área: ${figuraMenorArea.getTipo()} ${figuraMenorArea.color} - ${figuraMenorArea.area().toFixed(2)} unidades²`);

console.log("\nEFICIENCIA (Área/Perímetro):");
figurasConArea
    .map(figura => ({
        figura,
        eficiencia: figura.area() / figura.perimetro()
    }))
    .sort((a, b) => b.eficiencia - a.eficiencia)
    .forEach(item => {
        console.log(`   ${item.figura.getTipo()} ${item.figura.color}: ${item.eficiencia.toFixed(2)}`);
    });


