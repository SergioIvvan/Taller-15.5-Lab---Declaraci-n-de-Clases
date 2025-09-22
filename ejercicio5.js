console.log("EJERCICIO 5: SISTEMA DE ANIMALES");

class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
        this.energia = 100;
        this.hambre = 0;
        this.fechaNacimiento = new Date(Date.now() - (edad * 365 * 24 * 60 * 60 * 1000));
    }
    
    emitirSonido() {
        return "El animal hace algún sonido";
    }
    
    obtenerInformacion() {
        return `${this.nombre} - ${this.edad} año(s)`;
    }
    
    alimentar() {
        this.hambre = Math.max(0, this.hambre - 30);
        this.energia = Math.min(100, this.energia + 20);
        console.log(`${this.nombre} ha sido alimentado`);
    }
    
    dormir() {
        this.energia = 100;
        this.hambre = Math.min(100, this.hambre + 10);
        console.log(`${this.nombre} ha dormido y recuperado energía`);
    }
    
    jugar() {
        if (this.energia >= 20) {
            this.energia -= 20;
            this.hambre = Math.min(100, this.hambre + 15);
            console.log(`${this.nombre} está jugando alegremente`);
            return true;
        } else {
            console.log(`${this.nombre} está muy cansado para jugar`);
            return false;
        }
    }
    
    obtenerEstado() {
        let estado = "Normal";
        if (this.energia < 30) estado = "Cansado";
        if (this.hambre > 70) estado = "Hambriento";
        if (this.energia < 20 && this.hambre > 80) estado = "Necesita cuidados";
        return estado;
    }
    
    getEspecie() {
        return "Animal genérico";
    }
    
    mostrarEstado() {
        return `${this.obtenerInformacion()}
   Especie: ${this.getEspecie()}
   Energía: ${this.energia}%
   Hambre: ${this.hambre}%
   Estado: ${this.obtenerEstado()}`;
    }
}

class Perro extends Animal {
    constructor(nombre, edad, raza) {
        super(nombre, edad);
        this.raza = raza;
        this.lealtad = 100;
        this.trucos = ["sentarse", "dar la pata"];
    }
    
    emitirSonido() {
        const ladridos = ["¡Guau!", "¡Woof!", "¡Arf arf!", "¡Guau guau!"];
        return ladridos[Math.floor(Math.random() * ladridos.length)];
    }
    
    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Raza: ${this.raza}`;
    }
    
    getEspecie() {
        return "Perro";
    }
    
    hacerTruco() {
        if (this.energia >= 15) {
            const truco = this.trucos[Math.floor(Math.random() * this.trucos.length)];
            this.energia -= 15;
            this.lealtad = Math.min(100, this.lealtad + 5);
            console.log(`${this.nombre} hace el truco: ${truco}!`);
            return truco;
        } else {
            console.log(`${this.nombre} está muy cansado para hacer trucos`);
            return null;
        }
    }
    
    aprenderTruco(nuevoTruco) {
        if (!this.trucos.includes(nuevoTruco)) {
            this.trucos.push(nuevoTruco);
            console.log(`${this.nombre} aprendió un nuevo truco: ${nuevoTruco}!`);
            return true;
        } else {
            console.log(`${this.nombre} ya conoce ese truco`);
            return false;
        }
    }
    
    buscar(objeto) {
        if (this.energia >= 25) {
            this.energia -= 25;
            this.hambre = Math.min(100, this.hambre + 20);
            console.log(`${this.nombre} fue a buscar ${objeto} y lo trajo de vuelta!`);
            return true;
        } else {
            console.log(`${this.nombre} está muy cansado para buscar`);
            return false;
        }
    }
}

class Gato extends Animal {
    constructor(nombre, edad, color) {
        super(nombre, edad);
        this.color = color;
        this.independencia = 80;
        this.lugarFavorito = "sofá";
    }
    
    emitirSonido() {
        const maullidos = ["Miau", "Miaau", "Miau", "Purr", "Miau miau"];
        return maullidos[Math.floor(Math.random() * maullidos.length)];
    }
    
    obtenerInformacion() {
        const infoBase = super.obtenerInformacion();
        return `${infoBase} - Color: ${this.color}`;
    }
    
    getEspecie() {
        return "Gato";
    }
    
    ronronear() {
        this.energia = Math.min(100, this.energia + 10);
        console.log(`${this.nombre} está ronroneando suavemente: "Purrr..."`);
        return "Purrr...";
    }
    
    afilarGarras() {
        if (this.energia >= 10) {
            this.energia -= 10;
            this.independencia = Math.min(100, this.independencia + 2);
            console.log(`${this.nombre} está afilando sus garras`);
            return true;
        } else {
            console.log(`${this.nombre} está muy cansado para afilar garras`);
            return false;
        }
    }
    
    cazar() {
        if (this.energia >= 30) {
            this.energia -= 30;
            this.hambre = Math.max(0, this.hambre - 25);
            const presas = ["ratón", "pájaro", "insecto", "pelota"];
            const presa = presas[Math.floor(Math.random() * presas.length)];
            console.log(`${this.nombre} cazó un ${presa}!`);
            return presa;
        } else {
            console.log(`${this.nombre} está muy cansado para cazar`);
            return null;
        }
    }
    
    buscarLugarComodo() {
        const lugares = ["caja de cartón", "rayo de sol", "cama", "sofá", "estante"];
        this.lugarFavorito = lugares[Math.floor(Math.random() * lugares.length)];
        console.log(`${this.nombre} encontró un lugar cómodo: ${this.lugarFavorito}`);
        this.energia = Math.min(100, this.energia + 15);
    }
}

class Pajaro extends Animal {
    constructor(nombre, edad, especie) {
        super(nombre, edad);
        this.especie = especie;
        this.puedeVolar = true;
        this.alturaVuelo = 0;
    }
    
    emitirSonido() {
        const sonidos = {
            "canario": "Pío pío",
            "loro": "¡Hola! ¡Hola!",
            "águila": "¡Kreeee!",
            "paloma": "Coo coo",
            "gorrión": "Chip chip"
        };
        return sonidos[this.especie.toLowerCase()] || "Pío pío";
    }
    
    getEspecie() {
        return `Pájaro (${this.especie})`;
    }
    
    volar(altura = 10) {
        if (this.puedeVolar && this.energia >= 20) {
            this.energia -= 20;
            this.alturaVuelo = altura;
            console.log(`${this.nombre} está volando a ${altura} metros de altura`);
            return true;
        } else if (!this.puedeVolar) {
            console.log(`${this.nombre} no puede volar`);
            return false;
        } else {
            console.log(`${this.nombre} está muy cansado para volar`);
            return false;
        }
    }
    
    aterrizar() {
        if (this.alturaVuelo > 0) {
            this.alturaVuelo = 0;
            console.log(`${this.nombre} ha aterrizado`);
        }
    }
}

console.log("Creando zoológico virtual...");

const perro1 = new Perro("Max", 3, "Golden Retriever");
const perro2 = new Perro("Luna", 2, "Border Collie");
const perro3 = new Perro("Rocky", 5, "Pastor Alemán");

const gato1 = new Gato("Whiskers", 4, "Naranja");
const gato2 = new Gato("Shadow", 2, "Negro");
const gato3 = new Gato("Mittens", 6, "Blanco y gris");

const pajaro1 = new Pajaro("Tweety", 1, "Canario");
const pajaro2 = new Pajaro("Polly", 3, "Loro");

console.log("PRESENTACIÓN DE ANIMALES:");

const todosLosAnimales = [perro1, perro2, perro3, gato1, gato2, gato3, pajaro1, pajaro2];

todosLosAnimales.forEach((animal, index) => {
    console.log(`${index + 1}. ${animal.mostrarEstado()}`);
    console.log(`   Sonido: "${animal.emitirSonido()}"`);
    console.log("");
});

console.log("CONCIERTO DE ANIMALES - Todos hacen sus sonidos:");
todosLosAnimales.forEach(animal => {
    console.log(`${animal.nombre} (${animal.getEspecie()}): "${animal.emitirSonido()}"`);
});

console.log("ACTIVIDADES ESPECÍFICAS:");

console.log("ACTIVIDADES DE PERROS:");
perro1.hacerTruco();
perro1.aprenderTruco("rodar");
perro1.aprenderTruco("hacerse el muerto");
perro2.buscar("pelota");
perro3.hacerTruco();

console.log("ACTIVIDADES DE GATOS:");
gato1.ronronear();
gato1.afilarGarras();
gato2.cazar();
gato3.buscarLugarComodo();
gato1.ronronear();

console.log("ACTIVIDADES DE PÁJAROS:");
pajaro1.volar(5);
pajaro2.volar(15);
pajaro1.aterrizar();

console.log("SIMULACIÓN DE RUTINA DIARIA:");

console.log("--- MAÑANA ---");
todosLosAnimales.slice(0, 4).forEach(animal => {
    console.log(`${animal.nombre}:`);
    animal.alimentar();
    if (animal instanceof Perro) {
        animal.jugar();
    } else if (animal instanceof Gato) {
        animal.ronronear();
    } else if (animal instanceof Pajaro) {
        animal.volar();
    }
});

console.log("--- TARDE ---");
todosLosAnimales.slice(0, 4).forEach(animal => {
    console.log(`${animal.nombre}:`);
    if (animal instanceof Perro && Math.random() > 0.5) {
        animal.hacerTruco();
    } else if (animal instanceof Gato && Math.random() > 0.5) {
        animal.cazar();
    }
    
    if (animal.energia < 40) {
        console.log(`${animal.nombre} necesita descansar`);
        animal.dormir();
    }
});

console.log("ESTADÍSTICAS DEL ZOOLÓGICO:");

let estadisticas = {
    perros: 0,
    gatos: 0,
    pajaros: 0,
    energiaPromedio: 0,
    hambrePromedio: 0,
    edadPromedio: 0
};

todosLosAnimales.forEach(animal => {
    if (animal instanceof Perro) estadisticas.perros++;
    else if (animal instanceof Gato) estadisticas.gatos++;
    else if (animal instanceof Pajaro) estadisticas.pajaros++;
    
    estadisticas.energiaPromedio += animal.energia;
    estadisticas.hambrePromedio += animal.hambre;
    estadisticas.edadPromedio += animal.edad;
});

const total = todosLosAnimales.length;
estadisticas.energiaPromedio = (estadisticas.energiaPromedio / total).toFixed(1);
estadisticas.hambrePromedio = (estadisticas.hambrePromedio / total).toFixed(1);
estadisticas.edadPromedio = (estadisticas.edadPromedio / total).toFixed(1);

console.log(`Perros: ${estadisticas.perros}`);
console.log(`Gatos: ${estadisticas.gatos}`);
console.log(`Pájaros: ${estadisticas.pajaros}`);
console.log(`Energía promedio: ${estadisticas.energiaPromedio}%`);
console.log(`Hambre promedio: ${estadisticas.hambrePromedio}%`);
console.log(`Edad promedio: ${estadisticas.edadPromedio} años`);

console.log("ESTADO DE SALUD GENERAL:");
todosLosAnimales.forEach(animal => {
    const estado = animal.obtenerEstado();
    console.log(`${animal.nombre}: ${estado}`);
});

console.log("ANIMALES QUE NECESITAN ATENCIÓN:");
const animalesQueNecesitanAtencion = todosLosAnimales.filter(animal => 
    animal.energia < 30 || animal.hambre > 70
);

if (animalesQueNecesitanAtencion.length === 0) {
    console.log("Todos los animales están bien cuidados!");
} else {
    animalesQueNecesitanAtencion.forEach(animal => {
        console.log(`${animal.nombre} - Energía: ${animal.energia}%, Hambre: ${animal.hambre}%`);
        if (animal.energia < 30) animal.dormir();
        if (animal.hambre > 70) animal.alimentar();
    });
}

console.log("DEMOSTRACIÓN FINAL DE POLIMORFISMO:");
console.log("El mismo método 'emitirSonido()' produce resultados diferentes:");

function hacerRuidoEnElZoo(animales) {
    animales.forEach(animal => {
        const sonido = animal.emitirSonido();
        console.log(`${animal.constructor.name} ${animal.nombre}: "${sonido}"`);
    });
}

hacerRuidoEnElZoo([perro1, gato1, pajaro1, perro2, gato2, pajaro2]);
