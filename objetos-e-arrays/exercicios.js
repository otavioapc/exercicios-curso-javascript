//Exercicio 01

let numeros = [15, 17, 50, 90, 9]

console.log(numeros[0]);
console.log(numeros[2]);
console.log(numeros[3]);
console.log("");

//Exercicio 02

let arr01 = ["Mahomes", "Rice"];
let arr02 = [12, 20, 0, 34];

console.log(arr01.length);
console.log(arr02.length);
console.log("");

//Exercicio 03

const onibus = {
    rodas: 8,
    limitePassageiros: 40,
    portas: 2
}

console.log(onibus.rodas);
console.log(onibus.limitePassageiros);
console.log(onibus.portas);
console.log("");

//Exercicio 04

onibus.janelas = 20;  //Criou uma propriedade
delete onibus.rodas;  //Deletou uma propriedade

console.log(onibus.janelas);
console.log(onibus.rodas); //undefined
console.log("");

//Exercicio 05

let nomes = ["Augusto", "Maria", "Pedro", "Luiz", "Julia"];

if(nomes.includes("Augusto")){
    console.log("Nome foi encontrado!")
}
console.log("")

//Exercicio 06

let arr03 = [1, 2, 3, 4, 5, 6];
let arr04 = [7, 8, 9]

function numElementosArray(arr){
    if(arr.length >= 5){
        console.log("Muitos elementos!")
    }
    else{
        console.log("Poucos elementos!")
    }
}

numElementosArray(arr03);
numElementosArray(arr04);
console.log("");

//Exercicios 07

let frutas = ["Morango", "Banana", "Kiwi", "Pêssego", "Laranja"]

frutas.forEach(fruta => {
    console.log(fruta);
});
console.log("");

//Exercicio 08

const livro = {
    "titulo": "Senhor dos Anéis",
    "qtdPaginas": 500,
    "autor": "Tolkien"
}

console.log(livro.titulo);
console.log(livro.qtdPaginas);
console.log(livro.autor);
console.log("");

//Exercicio 09

let frase = "Hoje o dia estava lindo";
let palavrasFrase = frase.split(" ");

for(let i = 0; i < palavrasFrase.length; i++){
    console.log(palavrasFrase[i]);
}
console.log("");

//Exercicio 10

let calculadora = {

    somar: function(num1, num2){
        return num1 + num2;
    },

    subtrair: function(num1, num2){
        return num1 - num2;
    },

    dividir: function(num1, num2){
        return num1 / num2;
    },

    multiplicar: function(num1, num2){
        return num1 * num2;
    }
}

console.log(calculadora.somar(2, 2));
console.log(calculadora.subtrair(4, 3));
console.log(calculadora.multiplicar(7, 2));
console.log(calculadora.dividir(15, 3));