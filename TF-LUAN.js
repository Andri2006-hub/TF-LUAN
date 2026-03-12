// TF03.js - Exercício de Objetos, Arrays e Referências em JavaScript
// Demonstração prática de todos os conceitos solicitados

console.log("=== TF03 - TRABALHO PRÁTICO JAVASCRIPT ===");
console.log("Criando objeto principal com propriedades simples e array...\n");

// 1. Criação e uso de objeto
const aluno = {
    nome: "João Silva",
    matricula: "2024001",
    curso: "Engenharia de Software",
    notas: [8.5, 9.0, 7.5, 9.5]  // Array dentro do objeto
};

console.log("1. OBJETO CRIADO:", aluno);
console.log("Propriedade simples (nome):", aluno.nome);
console.log("Array dentro do objeto (notas):", aluno.notas);
console.log("Acessando item do array:", aluno.notas[0], "\n");

// 2. Iteração nas propriedades do objeto com for...in
console.log("2. ITERAÇÃO FOR...IN (propriedades do objeto):");
for (let prop in aluno) {
    console.log(`  ${prop}: ${aluno[prop]}`);
}
console.log("");

// 3. Iteração nos itens do array com for...of
console.log("3. ITERAÇÃO FOR...OF (itens do array notas):");
for (let nota of aluno.notas) {
    console.log(`  Nota: ${nota}`);
}
console.log("");

// 4. Comparação entre tipos de referência
console.log("4. COMPARAÇÃO DE TIPOS DE REFERÊNCIA:");
const aluno2 = aluno;  // Cópia por referência
console.log("  aluno === aluno2?", aluno === aluno2);  // true (mesma referência)
console.log("");

// 5. Exemplo de cópia por referência (mutação afeta original)
console.log("5. CÓPIA POR REFERÊNCIA:");
aluno2.nome = "Maria Santos";
console.log("  Após alterar aluno2.nome:");
console.log("  aluno.nome:", aluno.nome);   // Mudou! (mesma referência)
console.log("  aluno2.nome:", aluno2.nome);
console.log("");

// 6. Exemplo de cópia com spread operator (cópia superficial)
console.log("6. CÓPIA COM SPREAD OPERATOR:");
const alunoSpread = { ...aluno };
console.log("  alunoSpread === aluno?", alunoSpread === aluno);  // false (nova referência)
alunoSpread.nome = "Pedro Oliveira";  // Não afeta o original
console.log("  Após alterar alunoSpread.nome:");
console.log("  aluno.nome:", aluno.nome);       // Continua "Maria Santos"
console.log("  alunoSpread.nome:", alunoSpread.nome, "\n");

// 7. Transformação do objeto em JSON
console.log("7. TRANSFORMAÇÃO EM JSON:");
const jsonAluno = JSON.stringify(aluno, null, 2);  // Formatação legível
console.log("JSON.stringify(aluno):");
console.log(jsonAluno);

console.log("\n=== FIM DO EXERCÍCIO TF03 ===");
console.log("Todos os conceitos foram demonstrados com saídas no console!");

