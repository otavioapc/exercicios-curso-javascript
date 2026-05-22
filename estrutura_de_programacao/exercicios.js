//Exercicio 01

let nome = "Maria";
let numero = 15;
let boolean = true;

console.log(`A variável ${nome} é uma ${typeof nome}`);
console.log(`A variável ${numero} é um ${typeof numero}`);
console.log(`A variável ${boolean} é um ${typeof boolean}`);
console.log("");

//Exercicio 02

let idade = 15;

if(idade >= 18){
    console.log("Pode entrar!");
}
else{
    console.log("Não pode entrar!");
}
console.log("");

//Exercicio 03

const meuNome = "Pedro"

if(meuNome == "Augusto"){
    console.log(`Seja bem-vindo ${meuNome}`);
}
else{
    console.log(`Você não é o Augusto!`);
}
console.log("");

//Exercicio 04
//Math.pow(base, expoente) é usado para potência

console.log(Math.pow(2, 2));
console.log(Math.pow(3, 2));
console.log(Math.pow(18, 2));
console.log("");

//Exercicio 05

let velocidadeCarro = 85;

if(velocidadeCarro > 80){
    console.log("Multado!");
}
else{
    console.log("Não multado!")
}
console.log("");

//Exercicio 06

let minhaIdade = 21;
let possuiCNH = false;

if(minhaIdade >= 18 && possuiCNH == true ){
    console.log("Você pode dirigir!");
}
else{
    console.log("Você não pode dirigir!");
}
console.log("");

//Exercicio 07

let x = 0;

while(x <= 10){
    console.log(x);
    x++;
}
console.log("");

//Exercicio 08

let i = 100;

while(i >= 50){
    console.log(i);
    i--;
}
console.log("");

//Exercicio 09

for(let i = 0; i <= 50; i++){
    if(i % 2 == 0){
        console.log(`O ${i} é um número Par!`)
    }else{
        console.log(`O ${i} é um número Ímpar!`)
    }
}

//Exercicio 10 - Verificar se o número é primo

let num = 17;
let divisoes = 0;

for(let i = 0; i <= num; i++){
    if(num % i ==0){
        divisoes++;
    }
}

if(divisoes == 2){
    console.log(`O número ${num} é primo!`);
}
else{
    console.log(`O número ${num} não é primo!`);
}