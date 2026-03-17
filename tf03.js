// ===============================
// CRIAÇÃO DO OBJETO PRINCIPAL
// ===============================

const aluno = {
    nome: "Gabriel",
    idade: 22,
    curso: "Análise e Desenvolvimento de Sistemas",
    notas: [8.5, 7.0, 9.2] // array dentro do objeto
};

console.log("=== OBJETO PRINCIPAL ===");
console.log(aluno);


// ===============================
// ITERAÇÃO COM for...in (OBJETO)
// ===============================

console.log("\n=== ITERANDO PROPRIEDADES DO OBJETO (for...in) ===");

for (let chave in aluno) {
    console.log(chave + ": " + aluno[chave]);
}


// ===============================
// ITERAÇÃO COM for...of (ARRAY)
// ===============================

console.log("\n=== ITERANDO ARRAY DE NOTAS (for...of) ===");

for (let nota of aluno.notas) {
    console.log("Nota:", nota);
}


// ===============================
// COMPARAÇÃO ENTRE TIPOS DE REFERÊNCIA
// ===============================

console.log("\n=== COMPARAÇÃO ENTRE OBJETOS ===");

const aluno2 = aluno;
console.log("aluno === aluno2 ?", aluno === aluno2); // true (mesma referência)

const aluno3 = {
    nome: "Gabriel",
    idade: 22,
    curso: "ADS",
    notas: [8.5, 7.0, 9.2]
};

console.log("aluno === aluno3 ?", aluno === aluno3); // false (objetos diferentes)


// ===============================
// CÓPIA POR REFERÊNCIA
// ===============================

console.log("\n=== CÓPIA POR REFERÊNCIA ===");

const copiaReferencia = aluno;
copiaReferencia.nome = "Alterado";

console.log("Objeto original após alteração:");
console.log(aluno.nome); // também muda


// ===============================
// CÓPIA COM SPREAD OPERATOR
// ===============================

console.log("\n=== CÓPIA COM SPREAD OPERATOR ===");

const copiaSpread = { ...aluno };
copiaSpread.nome = "Novo Nome";

console.log("Objeto original:", aluno.nome);
console.log("Cópia:", copiaSpread.nome);


// ===============================
// CONVERSÃO PARA JSON
// ===============================

console.log("\n=== OBJETO EM JSON ===");

const alunoJSON = JSON.stringify(aluno, null, 2);
console.log(alunoJSON);