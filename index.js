// let clientes = ["Ana", "Jonas", "Eduardo", "Rafael", "Heitor", "Igor"];

// function enviarSMS(nome){
//     console.log(`Olá ${nome}, você ganhou o sorteio do corsa`);
// }

// clientes.map(enviarSMS);

// clientes.map((nome) => enviarSMS(nome));

// clientes.map((nome, posicao) => {
//     console.log(posicao);
//     enviarSMS(nome);
// });

// for(let i = 0; i < clientes.length; i++){
//     enviarSMS(clientes[i]);
// }

// let num = 0

// while(num <= 10){
//     console.log(num);
//     num++;
// }

let alunos = [
    {
        nome: "Jonas",
        idade: 30
    },
    {
        nome: "Ana",
        idade: 25
    },
    {
        nome: "João",
        idade: 20
    },
];

let container = document.querySelector("#container");

alunos.map((aluno, posicao, array) => {
    let idadeMedia = array.reduce((total, aluno) => total + aluno.idade, 0) / array.length
    
    container.innerHTML += `
    <div style="border: 1px solid; margin-bottom: 10px;">
        <h5>Nome: ${aluno.nome}</h5>
        <h5>Idade: ${aluno.idade}</h5>
        <h5>${aluno.idade >= idadeMedia ? "Idade acima da média" : "Idade abaixo da média"}</h5>
    </div>`;
});


