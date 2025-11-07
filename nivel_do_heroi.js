// **O Que deve ser utilizado**

// - Variáveis
// - Operadores
// - Laços de repetição
// - Estruturas de decisões

// ## Objetivo
// Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

// Se XP for menor ou igual que 1.000 = Ferro
// Se XP for entre 1.001 e 2.000 = Bronze
// Se XP for entre 2.001 e 5.000 = Prata
// Se XP for entre 5.001 e 7.000 = Ouro
// Se XP for entre 7.001 e 8.000 = Platina
// Se XP for entre 8.001 e 9.000 = Ascendente
// Se XP for entre 9.001 e 10.000= Imortal
// Se XP for maior ou igual a 10.001 = Radiante

// ## Saída

// Ao final deve se exibir uma mensagem:
// "O Herói de nome **{nome}** está no nível de **{nivel}**"
const input = require('readline-sync');

let heroi = {};
let inicio = true;

heroi.nome = input.question("Qualo nome do heroi?");
heroi.xp = input.questionInt("Qual foi a pontuação?");

while (inicio){
    
    if(heroi.xp <= 1000){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Ferro`)
        inicio = false;
        
    
    }else if((heroi.xp >= 1001 && heroi.xp <= 2000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Bronze`)
        inicio = false

    }else if((heroi.xp >= 2001 && heroi.xp <= 5000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Prata`)
        inicio = false

    }else if((heroi.xp >= 5001 && heroi.xp <= 7000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Ouro`)
        inicio = false

    }else if((heroi.xp >= 7001 && heroi.xp <= 8000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Platiina`)
        inicio = false

    }else if((heroi.xp >= 8001 && heroi.xp <= 9.000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Ascendente`)
        inicio = false

    }else if((heroi.xp >= 9001 && heroi.xp <= 10000)){
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Imortal`)
        inicio = false

    }else{
        console.log(`O Herói de nome ==> ${heroi.nome} está no nível: Radiante`)
        inicio = false;
    }
};