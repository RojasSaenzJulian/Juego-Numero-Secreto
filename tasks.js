function saludo(){
    console.log('¡Hola mundo!')
}
saludo();

function saludoNombre(nombre){
    console.log(`¡Hola, ${nombre}!`)
    return;
}
saludoNombre('Julián');

/*function numeroDoble(numero){
    let doble = numero * 2;
    console.log(`El resultado es, ${doble}!`)
    return;
}
let numeroIngresado = parseInt(prompt('Ingresa un número'));
numeroDoble(numeroIngresado);

function calcularPromedio(num1,num2,num3){
    let promedio = (num1+num2+num3) / 3;
    console.log(`El promedio es, ${promedio}!`)
    return;
}
calcularPromedio(20,12,7);

function numeroMayor(num1,num2){
    if(num1>num2){
        console.log(`El numero mayor1 es, ${num1}!`)
    }else{
        console.log(`El numero mayor2 es, ${num2}!`)
    }
    return;
}
numeroMayor(10,12);

function multiplicarNumero(numero){
    let resultado = numero * numero;
    console.log(`El resultado es, ${resultado}!`)
    return;
}
multiplicarNumero(20);

function calcularIMC(altura,peso){   
    let resultado = peso / (altura * altura);
    console.log(`El resultado es, ${resultado}!`)
    return;
}
calcularIMC(1.75,85);

function convertirDolaresColones(numero){   
    let resultado = numero * 505.48;
    console.log(`El resultado es, ${resultado} colones!`)
    return;
}
convertirDolaresColones(200);

function calcularAreaPerimetro(altura,anchura){   
    let area = anchura * altura;
    let perimetro = 2*(anchura * altura);

    console.log(`El área es ${area} y el perímetro es ${perimetro}!`)
    return;
}
calcularAreaPerimetro(1.85,2.65);

let listaGenerica = [];
let lenguagesDeProgramacion =['JavaScript', 'C', 'C++', 'Kotlin' , 'Python'];
lenguagesDeProgramacion.push('Java', 'Ruby' , 'GoLang');

function mostrarLista(){
    console.log(lenguagesDeProgramacion);
    return;
}
function mostrarListaInversa(){
    lenguagesDeProgramacion.reverse();
    console.log(lenguagesDeProgramacion);
    return;
}

function promedioLista(){
    let listaNumeros = [12,25,30,11,7];
    let promedio = (listaNumeros.reduce) / listaNumeros.length;
    console.log(`El promedio es, ${promedio}!`)  
    console.log(promedio);
    return;
}
mostrarLista();
mostrarListaInversa();
promedioLista();*/