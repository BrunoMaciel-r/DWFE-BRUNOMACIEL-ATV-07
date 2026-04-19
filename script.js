// 1. Dados iniciais

let nome = prompt("Digite seu nome:");

// Função para validar número com while
function pedirNumero(mensagem) {
    let valor = Number(prompt(mensagem));

    while (isNaN(valor)) {
        alert("Digite um número válido!");
        valor = Number(prompt(mensagem));
    }

    return valor;
}

// Renda mensal
let renda = pedirNumero("Digite sua renda mensal:");

// Quantidade de despesas
let quantidade = pedirNumero("Quantas despesas deseja informar? (1 a 5)");

// Limitar entre 1 e 5
if (quantidade < 1) {
    quantidade = 1;
} else if (quantidade > 5) {
    quantidade = 5;
}

// 3. Lançamento de despesas com for
let totalDespesas = 0;

for (let i = 1; i <= quantidade; i++) {
    let despesa = pedirNumero(`Digite o valor da despesa ${i}:`);
    totalDespesas += despesa;
}

// 4. Análise com if / else
let mensagem = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    let porcentagemSobra = (sobra / renda) * 100;

    if (porcentagemSobra >= 30) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final

let resultado = `
===== RESUMO =====
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
Situação: ${mensagem}
`;

// Exibir
alert(resultado);
console.log(resultado);