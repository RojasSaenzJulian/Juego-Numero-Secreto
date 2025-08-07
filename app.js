/*let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10';*/
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

//Función para asignar un texto a un elemento en específico
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);//Esto le da un formato o personalidad a los que está entre los ()
    elementoHTML.innerHTML = texto;
    return;

}
//Esta función trae un elemento por Id
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos==1) ? 'intento.' : 'intentos'}`);//Esto es para cambiar el texto del resultado
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(numeroDeUsuario > numeroSecreto){
        asignarTextoElemento('p','El número secreto es menor');
    }else{
        asignarTextoElemento('p','El número secreto es mayor');
    }
    intentos++;
    limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';//Para limpiar lo que ingrese el usuario
}

function generarNumeroSecreto(){
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);

   //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        //Si el numero generado está incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
     intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje neuvamente, Generar el numero, Inicializar el numero de intentos
    condicionesIniciales();
    //Desabilitar el botón
    document.querySelector('#reiniciar').setAttribute('disabled','true'); //Le da nuevamente el atributo
}

condicionesIniciales();//Se llama porque sin la función, no aparecen los mensajes
