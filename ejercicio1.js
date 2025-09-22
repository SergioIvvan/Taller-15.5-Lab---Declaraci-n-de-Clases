console.log("=== EJERCICIO 1: SISTEMA DE VEHÍCULOS ===\n");

class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    obtenerDetalles() {
        return `Vehículo: ${this.marca} ${this.modelo} (${this.año})`;
    }

    calcularEdad() {
        const añoActual = new Date().getFullYear();
        return añoActual - this.año;
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, año, numeroPuertas) {
        super(marca, modelo, año);
        this.numeroPuertas = numeroPuertas;
    }

    obtenerDetalles() {
        const detallesBase = super.obtenerDetalles();
        return `${detallesBase} - Puertas: ${this.numeroPuertas}`;
    }

    tipoVehiculo() {
        return "Automóvil";
    }
}

class Moto extends Vehiculo {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.cilindrada = cilindrada;
    }

    obtenerDetalles() {
        const detallesBase = super.obtenerDetalles();
        return `${detallesBase} - Cilindrada: ${this.cilindrada}cc`;
    }

    tipoVehiculo() {
        return "Motocicleta";
    }
}

console.log("Creando instancias de vehículos...\n");

const vehiculoGenerico = new Vehiculo("Toyota", "Genérico", 2020);
console.log("Vehículo genérico:");
console.log(vehiculoGenerico.obtenerDetalles());
console.log(`Edad: ${vehiculoGenerico.calcularEdad()} años\n`);

const coche1 = new Coche("Honda", "Civic", 2022, 4);
const coche2 = new Coche("BMW", "X5", 2021, 5);

console.log("COCHES:");
console.log(`${coche1.obtenerDetalles()}`);
console.log(`Tipo: ${coche1.tipoVehiculo()}`);
console.log(`Edad: ${coche1.calcularEdad()} años\n`);

console.log(`${coche2.obtenerDetalles()}`);
console.log(`Tipo: ${coche2.tipoVehiculo()}`);
console.log(`Edad: ${coche2.calcularEdad()} años\n`);

const moto1 = new Moto("Yamaha", "YZF-R1", 2023, 998);
const moto2 = new Moto("Harley Davidson", "Street 750", 2020, 749);

console.log("MOTOS:");
console.log(`${moto1.obtenerDetalles()}`);
console.log(`Tipo: ${moto1.tipoVehiculo()}`);
console.log(`Edad: ${moto1.calcularEdad()} años\n`);

console.log(`${moto2.obtenerDetalles()}`);
console.log(`Tipo: ${moto2.tipoVehiculo()}`);
console.log(`Edad: ${moto2.calcularEdad()} años\n`);

console.log("DEMOSTRACIÓN DE POLIMORFISMO:");
const flota = [coche1, coche2, moto1, moto2];

flota.forEach((vehiculo, index) => {
    console.log(`${index + 1}. ${vehiculo.obtenerDetalles()}`);
});

console.log("\nESTADÍSTICAS DE LA FLOTA:");
let totalCoches = 0;
let totalMotos = 0;
let edadPromedio = 0;

flota.forEach(vehiculo => {
    if (vehiculo instanceof Coche) {
        totalCoches++;
    } else if (vehiculo instanceof Moto) {
        totalMotos++;
    }
    edadPromedio += vehiculo.calcularEdad();
});

edadPromedio = edadPromedio / flota.length;

console.log(`Total de coches: ${totalCoches}`);
console.log(`Total de motos: ${totalMotos}`);
console.log(`Edad promedio: ${edadPromedio.toFixed(1)} años`)
;


