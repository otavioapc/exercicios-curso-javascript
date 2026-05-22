//Exercicio 1

const validarLetrasMaiusculas = /[A-Z]/;

console.log(validarLetrasMaiusculas.test("Teste")); //True
console.log(validarLetrasMaiusculas.test("123")); //False
console.log(validarLetrasMaiusculas.test("testando")); //False
console.log(validarLetrasMaiusculas.test("TESTANDO")); //True

//Exercicio 2

const validarID = /\d+ID\b/; // "\b" garante que a string termine com ID

console.log(validarID.test("dsadasdasdID")); // False
console.log(validarID.test("454ID65")); //False
console.log(validarID.test("45465ID")); //True

//Exercicio 3

const validarMarca = /Marca: (Nike|Adidas|Puma|Asics)/;

console.log(validarMarca.test("Marca: Nike")); //True
console.log(validarMarca.test("Marca:Nike")); //False
console.log(validarMarca.test("Marca Adidas")); //False
console.log(validarMarca.test("Marca: Adidas")); //True

//Exercicio 4

const validarIP = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;

console.log(validarIP.test("192.168.1.1")); //True
console.log(validarIP.test("127.0.0.1")); //True
console.log(validarIP.test("127.0")); //False
console.log(validarIP.test("127.02332.0.1")); //False

//Exercicio 5

const validarUsuario = /^(?=.{3,16}$)[a-z0-9_]/;

console.log(validarUsuario.test("usuario_34")); //True
console.log(validarUsuario.test("fdsfsdfdfsdasdasadasdas")); //False
console.log(validarUsuario.test("12647895512364789")); //False