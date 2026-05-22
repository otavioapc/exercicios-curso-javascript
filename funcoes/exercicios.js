//Exercicio 01
function imprimirHelloWorld(){
    console.log("Hello World!")
}

imprimirHelloWorld();
console.log("");

//Exercicio 02

function imprimirIdade(idade){
    console.log(`Você tem ${idade} anos.`);
}

imprimirIdade(21);
console.log("");

//Exercicio 03

function soma(a, b){
    return a + b;
}

console.log(soma(15, 20));
console.log("");

//Exercicio 04
//Math.random() - Gera número aleatório
//Math.floor() - Arredonda o número

function gerarNumeroAleatorio(numMax){
    return Math.floor(Math.random() * numMax) + 1;
}

console.log(gerarNumeroAleatorio(15));
console.log("");

//Exercicio 05
function permissaoAutoEscola(idade){
    if(idade >= 18){
        console.log("Você tem idade para realizar a AutoEscola!");
    }
    else{
        console.log("Você não tem idade para realizar a AutoEscola!");
    }
}

permissaoAutoEscola(18);
permissaoAutoEscola(17);
console.log("");

//Exercicio 06
function verificarTipoDeDado(dado){
    if(typeof dado === 'number'){
        console.log("É um número!");
    }
    else if(typeof dado === 'string'){
        console.log("É uma String!");
    }
    else{
        console.log("É um boolean!");
    }
}

verificarTipoDeDado(3);
verificarTipoDeDado(`Mahomes`);
verificarTipoDeDado(false);
console.log("");

//Exercicio 07
function retornarNumPositivo(numNegativo){
    return Math.abs(numNegativo);
}

console.log(retornarNumPositivo(-10));
console.log(retornarNumPositivo(-80));
console.log("");

//Exercicio 08
function tamanhoTexto(texto){
    if(texto.length > 10){
        console.log("Texto muito longo!");
    }
    else{
        console.log("Texto dentro do limite!");
    }
}

tamanhoTexto("Mahomes");
tamanhoTexto("Olá tudo bem?");
console.log("");

//Exercicio 09 - Arrow Function
let potencia = (base, exp) => {
    return Math.pow(base, exp);
}

console.log(potencia(3, 2));
console.log(potencia(2, 8));
console.log("");

//Exercicio 10
let imprimirPares = (num) =>{
    while(num >= 0){
        if(num % 2 == 0){
            console.log(`${num} é par!`)
        }
        num--;
    }
}

imprimirPares(15);