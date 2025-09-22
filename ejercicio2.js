console.log("=== EJERCICIO 2: SISTEMA DE EMPLEADOS ===\n");

class Empleado {
    constructor(nombre, edad, salarioBase) {
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
        this.fechaContratacion = new Date();
    }

    calcularSalario() {
        return this.salarioBase;
    }

    obtenerInformacion() {
        return `${this.nombre} (${this.edad} años) - Salario base: $${this.salarioBase.toLocaleString()}`;
    }

    obtenerAntiguedad() {
        const añoActual = new Date().getFullYear();
        const añoContratacion = this.fechaContratacion.getFullYear();
        return añoActual - añoContratacion;
    }

    getTipoEmpleado() {
        return "Empleado Base";
    }
}

class Gerente extends Empleado {
    constructor(nombre, edad, salarioBase, bonificacion) {
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
        this.equipoACargo = [];
    }

    calcularSalario() {
        return this.salarioBase + this.bonificacion;
    }

    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} + Bonificación: $${this.bonificacion.toLocaleString()}`;
    }

    getTipoEmpleado() {
        return "Gerente";
    }

    agregarEmpleado(empleado) {
        this.equipoACargo.push(empleado);
    }

    getTamañoEquipo() {
        return this.equipoACargo.length;
    }
}

class Desarrollador extends Empleado {
    constructor(nombre, edad, salarioBase, lenguaje) {
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
        this.proyectosCompletados = 0;
    }

    calcularSalario() {
        const bonoProyectos = this.proyectosCompletados * 500;
        return this.salarioBase + bonoProyectos;
    }

    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Lenguaje: ${this.lenguaje}`;
    }

    getTipoEmpleado() {
        return "Desarrollador";
    }

    completarProyecto() {
        this.proyectosCompletados++;
        console.log(`${this.nombre} completó un proyecto. Total: ${this.proyectosCompletados}`);
    }

    getNivelExperiencia() {
        if (this.proyectosCompletados >= 10) return "Senior";
        if (this.proyectosCompletados >= 5) return "Mid-level";
        return "Junior";
    }
}

console.log("Creando equipo de empleados...\n");

const empleado1 = new Empleado("Ana García", 30, 45000);
const empleado2 = new Empleado("Carlos López", 25, 40000);

const gerente1 = new Gerente("María Rodríguez", 35, 80000, 15000);
const gerente2 = new Gerente("Juan Pérez", 40, 85000, 20000);

const dev1 = new Desarrollador("Pedro Martín", 28, 70000, "JavaScript");
const dev2 = new Desarrollador("Laura Sánchez", 26, 75000, "Python");
const dev3 = new Desarrollador("Diego Herrera", 32, 80000, "Java");

console.log("INFORMACIÓN DE EMPLEADOS:\n");

const todosLosEmpleados = [empleado1, empleado2, gerente1, gerente2, dev1, dev2, dev3];

todosLosEmpleados.forEach((empleado, index) => {
    console.log(`${index + 1}. ${empleado.obtenerInformacion()}`);
    console.log(`   Tipo: ${empleado.getTipoEmpleado()}`);
    console.log(`   Salario final: $${empleado.calcularSalario().toLocaleString()}`);

    if (empleado instanceof Gerente) {
        console.log(`   Equipo a cargo: ${empleado.getTamañoEquipo()} personas`);
    } else if (empleado instanceof Desarrollador) {
        console.log(`   Nivel: ${empleado.getNivelExperiencia()}`);
        console.log(`   Proyectos: ${empleado.proyectosCompletados}`);
    }
    console.log("");
});

console.log("Simulando desarrollo de proyectos...\n");
dev1.completarProyecto();
dev1.completarProyecto();
dev1.completarProyecto();
dev2.completarProyecto();
dev3.completarProyecto();
dev3.completarProyecto();
dev3.completarProyecto();
dev3.completarProyecto();
dev3.completarProyecto();

gerente1.agregarEmpleado(dev1);
gerente1.agregarEmpleado(dev2);
gerente1.agregarEmpleado(empleado1);

gerente2.agregarEmpleado(dev3);
gerente2.agregarEmpleado(empleado2);

console.log("\nSALARIOS ACTUALIZADOS DESPUÉS DE PROYECTOS:");
[dev1, dev2, dev3].forEach(dev => {
    console.log(`${dev.nombre}: $${dev.calcularSalario().toLocaleString()} (Nivel: ${dev.getNivelExperiencia()})`);
});

console.log("\nESTRUCTURA DE EQUIPOS:");
console.log(`${gerente1.nombre} - Equipo de ${gerente1.getTamañoEquipo()} personas`);
console.log(`${gerente2.nombre} - Equipo de ${gerente2.getTamañoEquipo()} personas`);

console.log("\nRESUMEN DE NÓMINA:");
let totalNomina = 0;
let totalGerentes = 0;
let totalDesarrolladores = 0;
let totalEmpleadosBase = 0;

todosLosEmpleados.forEach(empleado => {
    const salario = empleado.calcularSalario();
    totalNomina += salario;

    if (empleado instanceof Gerente) {
        totalGerentes += salario;
    } else if (empleado instanceof Desarrollador) {
        totalDesarrolladores += salario;
    } else {
        totalEmpleadosBase += salario;
    }
});

console.log(`Total nómina mensual: $${totalNomina.toLocaleString()}`);
console.log(`Gerentes: $${totalGerentes.toLocaleString()}`);
console.log(`Desarrolladores: $${totalDesarrolladores.toLocaleString()}`);
console.log(`Empleados base: $${totalEmpleadosBase.toLocaleString()}`);


