//Exercicios 01

class ContaBanco {

    //Construtor
    constructor(saldo) {
        this.saldo = saldo;
    }

    //Métodos
    depositar(valorDeposito) {
        this.saldo += valorDeposito;
    }

    sacar(valorSaque) {
        this.saldo -= valorSaque;
    }

    get verSaldo() {
        return this.saldo;
    }

}

let conta = new ContaBanco(1000);

console.log(conta.verSaldo);

conta.depositar(200);
console.log(conta.verSaldo);

conta.sacar(300);
console.log(conta.verSaldo);

//Exercicio 02

class CarrinhoCompras {

    //Construtor
    constructor(itens, qtd, valorTotal) {
        this.itens = itens;
        this.qtd = qtd;
        this.valorTotal = valorTotal;
    }

    //Métodos
    adicionarItem(item) {

        let contador = 0;

        //Itens que tem no carrinho
        for (let itemCarrinho in this.itens) {
            if (this.itens[itemCarrinho].id == item.id) {
                this.itens[itemCarrinho].qtd += item.qtd;
                contador = 1;
            }
        }

        //Itens que não tem no carrinho
        if (contador == 0) {
            this.itens.push(item);
        }

        this.qtd += item.qtd;
        this.valorTotal += item.preco * item.qtd;
    }

    removerItem(item) {
        for (let itemCarrinho in this.itens) {
            if (this.itens[itemCarrinho].id == item.id) {

                let obj = this.itens[itemCarrinho];
                let index =this.itens.findIndex(function(obj) {return obj.id ==item.id});

                this.qtd -= this.itens[itemCarrinho].qtd;
                this.valorTotal -= this.itens[itemCarrinho].preco * this.itens[itemCarrinho].qtd;
                
                this.itens.splice(index, 1)

            }
        }
    }
}

let carrinho = new CarrinhoCompras([
    {
        id: 01,
        nome: "Camisa",
        qtd: 1,
        preco: 20
    },
    {
        id: 02,
        nome: "Calça",
        qtd: 2,
        preco: 30
    }
], 3, 80);

console.log(carrinho);

carrinho.adicionarItem({ id: 01, nome: "Camisa", qtd: 2, preco: 20 });
console.log(carrinho)

carrinho.adicionarItem({ id: 03, nome: "Boné", qtd: 1, preco: 15 });
console.log(carrinho)

carrinho.removerItem({ id: 01, nome: "Camisa", qtd: 2, preco: 20 });
console.log(carrinho)

//Exercicio 03

class Endereco {

    //Construtor
    constructor(rua, bairro, cidade, estado){
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.estado = estado;
    }

    //Métodos
    set novaRua(novaRua){
        this.rua = novaRua;
    }

    set novoBaiiro(novoBairro){
        this.bairro = novoBairro;
    }

    set novaCidade(novaCidade){
        this.cidade = novaCidade;
    }

    set novoEstado(novoEstado){
        this.estado = novoEstado;
    }
    
}

let endereco = new Endereco("Rua Laranja", "Laranjeiras", "Curitiba", "Paraná");
console.log(endereco);

endereco.novaCidade = "Laranjais";
console.log(endereco);

//Exercicio 04

class Carro {

    //Construtor
    constructor(marca, cor, gasolinaRestante){
        this.marca = marca;
        this.cor = cor;
        this.gasolinaRestante = gasolinaRestante;
    }

    //Métodos
    dirigir (){
        this.gasolinaRestante--;
    }

    abastecer(gasolina){
        this.gasolinaRestante += gasolina;
    }
}

let carro = new Carro("Audi", "prata", 50);
console.log(carro);

carro.dirigir();
console.log(carro.gasolinaRestante);

carro.abastecer(20);
console.log(carro.gasolinaRestante);

//Exercicios 05

class ContaBancaria {

    constructor(saldoContaCorrente, saldoContaPoupanca, jurosPoupanca){
        this.saldoContaCorrente = saldoContaCorrente;
        this.saldoContaPoupanca = saldoContaPoupanca;
        this.jurosPoupanca = jurosPoupanca;
    }

    depositar(valor){
        this.saldoContaCorrente += valor;
    }

    sacar(valor){
        this.saldoContaCorrente -= valor;
    }

    transferirParaCP(valor){
        this.saldoContaCorrente -= valor;
        this.saldoContaPoupanca += valor;
    }

    transferirParaCC(valor){
        this.saldoContaPoupanca -= valor;
        this.saldoContaCorrente += valor;
    }

    jurosDeAniversario(){
        let juros = (this.saldoContaPoupanca * this.jurosPoupanca) / 100;
        this.saldoContaPoupanca += juros;
    }
}

class ContaEspecial extends ContaBancaria {
    constructor(saldoContaCorrente, saldoContaPoupanca, jurosPoupanca){
        super(saldoContaCorrente, saldoContaPoupanca, jurosPoupanca * 2);
    }
}

let conta = new ContaBancaria(10000, 5000, 1);

console.log(conta);
conta.sacar(500);
console.log(conta);
conta.depositar(200)
console.log(conta);
conta.transferirParaCP(300);
console.log(conta);
conta.jurosDeAniversario();
console.log(conta);

let conta2 = new ContaEspecial(10000, 7000, 1);

console.log(conta2);
conta2.sacar(2000);
console.log(conta2);
conta2.jurosDeAniversario();
console.log(conta2);
