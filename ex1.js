let alunos = 

[
{ nome: "Ana", notas: [8, 7, 9] },
{ nome: "murilo", notas: [10,10,10] },
{ nome: "Avril", notas: [9,9,9]}

];

function buscarAluno(nome){
    for(let i = 0; i < alunos.length; i++){
        if(alunos[i].nome.toLowerCase() === nome.toLowerCase()){
            return alunos[i]
        }
    }
}
console.log(buscarAluno("Murilo"))