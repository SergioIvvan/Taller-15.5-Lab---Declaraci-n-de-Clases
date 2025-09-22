console.log("=== EJERCICIO 3: PRODUCTOS ELECTRÓNICOS ===\n");

class Producto {
    constructor(nombre, precio, marca) {
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
        this.fechaLanzamiento = new Date();
        this.enStock = true;
    }

    descripcion() {
        return `${this.nombre} - ${this.marca} - $${this.precio.toLocaleString()}`;
    }

    calcularDescuento(porcentaje) {
        const descuento = this.precio * (porcentaje / 100);
        return this.precio - descuento;
    }

    verificarStock() {
        return this.enStock ? "En stock" : "Agotado";
    }

    getCategoria() {
        return "Electrónico";
    }
}

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram) {
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
        this.sistemaOperativo = "Android";
        this.camaras = {
            principal: "48MP",
            frontal: "12MP"
        };
    }

    descripcion() {
        const descripcionBase = super.descripcion();
        return `${descripcionBase}
Especificaciones:
   Almacenamiento: ${this.almacenamiento}GB
   RAM: ${this.ram}GB
   Cámara: ${this.camaras.principal} (Principal), ${this.camaras.frontal} (Frontal)
   OS: ${this.sistemaOperativo}`;
    }

    getCategoria() {
        return "Smartphone";
    }

    setSistemaOperativo(os) {
        this.sistemaOperativo = os;
    }

    esGamaAlta() {
        return this.ram >= 8 && this.almacenamiento >= 128 && this.precio >= 800;
    }

    getCapacidadTotal() {
        return `${this.almacenamiento}GB de almacenamiento, ${this.ram}GB de RAM`;
    }
}

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas) {
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
        this.ram = "8GB";
        this.almacenamiento = "256GB SSD";
        this.sistemaOperativo = "Windows 11";
        this.tarjetaGrafica = "Integrada";
    }

    descripcion() {
        const descripcionBase = super.descripcion();
        return `${descripcionBase}
Especificaciones:
   Pantalla: ${this.pulgadas} pulgadas
   Procesador: ${this.procesador}
   RAM: ${this.ram}
   Almacenamiento: ${this.almacenamiento}
   Gráficos: ${this.tarjetaGrafica}
   OS: ${this.sistemaOperativo}`;
    }

    getCategoria() {
        return "Laptop";
    }

    configurarEspecificaciones(ram, almacenamiento, tarjetaGrafica) {
        this.ram = ram;
        this.almacenamiento = almacenamiento;
        this.tarjetaGrafica = tarjetaGrafica;
    }

    esGaming() {
        return this.tarjetaGrafica.toLowerCase().includes('rtx') || 
               this.tarjetaGrafica.toLowerCase().includes('gtx') ||
               this.tarjetaGrafica.toLowerCase().includes('radeon');
    }

    esUltrabook() {
        return this.pulgadas <= 14 && this.almacenamiento.includes('SSD');
    }
}

console.log("Creando catálogo de productos electrónicos...\n");

const productoGenerico = new Producto("Cargador Universal", 25, "TechBrand");

const iphone = new Telefono("iPhone 15 Pro", 1200, "Apple", 256, 8);
iphone.setSistemaOperativo("iOS 17");
iphone.camaras = {
    principal: "48MP Pro",
    frontal: "12MP TrueDepth"
};

const samsung = new Telefono("Galaxy S24 Ultra", 1100, "Samsung", 512, 12);
samsung.camaras = {
    principal: "200MP",
    frontal: "12MP"
};

const xiaomi = new Telefono("Mi 13T", 600, "Xiaomi", 256, 8);

const macbook = new Laptop("MacBook Air M2", 1400, "Apple", "Apple M2", 13.6);
macbook.configurarEspecificaciones("16GB", "512GB SSD", "Apple M2 GPU");
macbook.sistemaOperativo = "macOS Ventura";

const dell = new Laptop("XPS 15", 1800, "Dell", "Intel i7-13700H", 15.6);
dell.configurarEspecificaciones("32GB DDR5", "1TB SSD", "NVIDIA RTX 4060");

const lenovo = new Laptop("ThinkPad X1 Carbon", 1500, "Lenovo", "Intel i5-1335U", 14);
lenovo.configurarEspecificaciones("16GB", "512GB SSD", "Intel Iris Xe");

console.log("CATÁLOGO DE PRODUCTOS:\n");

const todosLosProductos = [productoGenerico, iphone, samsung, xiaomi, macbook, dell, lenovo];

todosLosProductos.forEach((producto, index) => {
    console.log(`${index + 1}. ${producto.descripcion()}`);
    console.log(`   Categoría: ${producto.getCategoria()}`);
    console.log(`   ${producto.verificarStock()}`);
    if (producto instanceof Telefono) {
        console.log(`   Gama: ${producto.esGamaAlta() ? 'Alta' : 'Media/Baja'}`);
        console.log(`   ${producto.getCapacidadTotal()}`);
    } else if (producto instanceof Laptop) {
        const caracteristicas = [];
        if (producto.esGaming()) caracteristicas.push("Gaming");
        if (producto.esUltrabook()) caracteristicas.push("Ultrabook");
        if (caracteristicas.length > 0) {
            console.log(`   Tipo: ${caracteristicas.join(', ')}`);
        }
    }
    console.log("");
});

console.log("OFERTAS ESPECIALES:\n");

const productosEnOferta = [iphone, samsung, macbook];
const descuentos = [10, 15, 8];

productosEnOferta.forEach((producto, index) => {
    const descuento = descuentos[index];
    const precioOferta = producto.calcularDescuento(descuento);
    const ahorro = producto.precio - precioOferta;

    console.log(`${producto.nombre} (${producto.marca})`);
    console.log(`   Precio normal: ${producto.precio.toLocaleString()}`);
    console.log(`   Precio oferta: ${precioOferta.toLocaleString()} (${descuento}% descuento)`);
    console.log(`   Ahorras: ${ahorro.toLocaleString()}\n`);
});

console.log("ANÁLISIS POR CATEGORÍAS:\n");

let totalSmartphones = 0;
let totalLaptops = 0;
let precioPromedioSmartphones = 0;
let precioPromedioLaptops = 0;
let contadorSmartphones = 0;
let contadorLaptops = 0;

todosLosProductos.forEach(producto => {
    if (producto instanceof Telefono) {
        totalSmartphones += producto.precio;
        contadorSmartphones++;
    } else if (producto instanceof Laptop) {
        totalLaptops += producto.precio;
        contadorLaptops++;
    }
});

precioPromedioSmartphones = totalSmartphones / contadorSmartphones;
precioPromedioLaptops = totalLaptops / contadorLaptops;

console.log(`SMARTPHONES:`);
console.log(`   Cantidad: ${contadorSmartphones}`);
console.log(`   Precio promedio: ${precioPromedioSmartphones.toLocaleString()}`);
console.log(`   Total en inventario: ${totalSmartphones.toLocaleString()}\n`);

console.log(`LAPTOPS:`);
console.log(`   Cantidad: ${contadorLaptops}`);
console.log(`   Precio promedio: ${precioPromedioLaptops.toLocaleString()}`);
console.log(`   Total en inventario: ${totalLaptops.toLocaleString()}\n`);

console.log("RECOMENDACIONES INTELIGENTES:\n");

console.log("Para usuarios que buscan:");
console.log("Smartphone gama alta para fotografía:");
todosLosProductos
    .filter(p => p instanceof Telefono && p.esGamaAlta())
    .forEach(p => console.log(`   ${p.nombre} - ${p.camaras.principal} cámara principal`));

console.log("\nLaptop para gaming:");
todosLosProductos
    .filter(p => p instanceof Laptop && p.esGaming())
    .forEach(p => console.log(`   ${p.nombre} - ${p.tarjetaGrafica}`));

console.log("\nLaptop portátil para trabajo:");
todosLosProductos
    .filter(p => p instanceof Laptop && p.esUltrabook())
    .forEach(p => console.log(`   ${p.nombre} - ${p.pulgadas}" ultrabook`))
;
