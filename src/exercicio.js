const alunos = [
    {nome: 'ana', nota: 8},
    {nome: 'bruno', nota: 5},
    {nome: 'carlos', nota: 6},
    {nome: 'daniela', nota: 4},
    {nome: 'eduardo', nota: 9},
];

function filtraAprovados(lista){
    return lista.filter(aluno => aluno.nota >= 6);
}

const aparovados = filtraAprovados(alunos);

console.log(aparovados);