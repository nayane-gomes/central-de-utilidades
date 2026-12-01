/*
  CENTRAL DE UTILIDADES
  Projeto Integrador - Etapas 1 e 2
  Entradas e saídas com prompt() e alert(), conforme solicitado.
*/

"use strict";

const formatarMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function lerNumero(mensagem, minimo = 0, permitirZero = true) {
  while (true) {
    const resposta = prompt(mensagem);
    if (resposta === null) return null;

    const numero = Number(resposta.trim().replace(",", "."));
    const valido = Number.isFinite(numero) &&
      (permitirZero ? numero >= minimo : numero > minimo);

    if (resposta.trim() !== "" && valido) return numero;
    alert("Informe um número válido" + (permitirZero ? ` maior ou igual a ${minimo}.` : ` maior que ${minimo}.`));
  }
}

function calcularDesconto(preco, percentual) {
  const economia = preco * percentual / 100;
  return { economia, valorFinal: preco - economia };
}

function calculadoraDescontos() {
  const preco = lerNumero("Digite o preço original do produto:", 0, false);
  if (preco === null) return;
  const percentual = lerNumero("Digite o percentual de desconto (de 0 a 100):", 0);
  if (percentual === null) return;
  if (percentual > 100) {
    alert("O desconto não pode ser maior que 100%.");
    return;
  }

  const resultado = calcularDesconto(preco, percentual);
  alert(
    `CALCULADORA DE DESCONTOS\n\nPreço original: ${formatarMoeda(preco)}` +
    `\nDesconto: ${percentual}%\nValor economizado: ${formatarMoeda(resultado.economia)}` +
    `\nPreço final: ${formatarMoeda(resultado.valorFinal)}`
  );
}

function calcularParcela(total, quantidade) {
  return total / quantidade;
}

function calculadoraParcelas() {
  const total = lerNumero("Digite o valor total da compra:", 0, false);
  if (total === null) return;
  const quantidade = lerNumero("Digite a quantidade de parcelas (número inteiro):", 0, false);
  if (quantidade === null) return;
  if (!Number.isInteger(quantidade)) {
    alert("A quantidade de parcelas deve ser um número inteiro.");
    return;
  }

  alert(`CALCULADORA DE PARCELAS\n\nValor total: ${formatarMoeda(total)}` +
    `\nQuantidade: ${quantidade}x\nValor de cada parcela: ${formatarMoeda(calcularParcela(total, quantidade))}`);
}

function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo *= 1 + taxa / 100;
    saldo += aporte; // aporte realizado ao final do mês
  }
  const totalInvestido = inicial + aporte * meses;
  return { saldoFinal: saldo, totalInvestido, rendimento: saldo - totalInvestido };
}

function simuladorInvestimentos() {
  const inicial = lerNumero("Digite o valor inicial do investimento:", 0);
  if (inicial === null) return;
  const aporte = lerNumero("Digite o valor do aporte mensal:", 0);
  if (aporte === null) return;
  const taxa = lerNumero("Digite a taxa de rendimento mensal (em %):", 0);
  if (taxa === null) return;
  const meses = lerNumero("Digite o período do investimento em meses:", 0, false);
  if (meses === null) return;
  if (!Number.isInteger(meses)) {
    alert("O período deve ser informado em meses inteiros.");
    return;
  }

  const resultado = simularInvestimento(inicial, aporte, taxa, meses);
  alert(`SIMULADOR DE INVESTIMENTOS\n\nSaldo final: ${formatarMoeda(resultado.saldoFinal)}` +
    `\nTotal investido: ${formatarMoeda(resultado.totalInvestido)}` +
    `\nRendimento obtido: ${formatarMoeda(resultado.rendimento)}`);
}

/* Etapa 1: divisor simples com total acumulado. */
function divisorDespesasEtapa1() {
  let total = 0;
  let valor;
  do {
    valor = lerNumero("Digite o valor da despesa (0 para encerrar):", 0);
    if (valor === null) return;
    total += valor;
  } while (valor !== 0);

  const pessoas = lerNumero("Quantas pessoas participarão da divisão?", 0, false);
  if (pessoas === null) return;
  if (!Number.isInteger(pessoas)) {
    alert("A quantidade de pessoas deve ser um número inteiro.");
    return;
  }
  alert(`DIVISOR DE DESPESAS\n\nTotal: ${formatarMoeda(total)}` +
    `\nPessoas: ${pessoas}\nValor por pessoa: ${formatarMoeda(total / pessoas)}`);
}

/* Etapa 2: cada despesa é armazenada em um objeto dentro de um array. */
function cadastrarDespesas() {
  const despesas = [];
  let continuar;

  do {
    const descricao = prompt("Digite a descrição da despesa:");
    if (descricao === null) return null;
    if (descricao.trim() === "") {
      alert("A descrição não pode ficar vazia.");
      continuar = confirm("Deseja tentar cadastrar uma despesa?");
      continue;
    }

    const valor = lerNumero(`Digite o valor de "${descricao.trim()}":`, 0, false);
    if (valor === null) return null;

    despesas.push({
      descricao: descricao.trim(),
      valor: valor
    });

    continuar = confirm("Despesa cadastrada! Deseja informar outra despesa?");
  } while (continuar);

  return despesas;
}

function calcularTotalDespesas(despesas) {
  let total = 0;
  for (const despesa of despesas) {
    total += despesa.valor;
  }
  return total;
}

function exibirResumoDespesas(despesas, pessoas) {
  const total = calcularTotalDespesas(despesas);
  const detalhamento = despesas
    .map((despesa, indice) => `${indice + 1}. ${despesa.descricao}: ${formatarMoeda(despesa.valor)}`)
    .join("\n");

  alert(
    `DIVISOR DE DESPESAS - ETAPA 2\n\n${detalhamento}` +
    `\n\nTotal das despesas: ${formatarMoeda(total)}` +
    `\nQuantidade de pessoas: ${pessoas}` +
    `\nValor por pessoa: ${formatarMoeda(total / pessoas)}`
  );
}

function divisorDespesasEtapa2() {
  const despesas = cadastrarDespesas();
  if (despesas === null) return;
  if (despesas.length === 0) {
    alert("Nenhuma despesa foi cadastrada.");
    return;
  }

  const pessoas = lerNumero("Quantas pessoas participarão da divisão?", 0, false);
  if (pessoas === null) return;
  if (!Number.isInteger(pessoas)) {
    alert("A quantidade de pessoas deve ser um número inteiro.");
    return;
  }

  exibirResumoDespesas(despesas, pessoas);
}

function executarFerramenta(opcao) {
  switch (opcao) {
    case "1": calculadoraDescontos(); break;
    case "2": calculadoraParcelas(); break;
    case "3": simuladorInvestimentos(); break;
    case "4": divisorDespesasEtapa2(); break;
    case "0": return false;
    default: alert("Opção inválida. Escolha uma opção de 0 a 4.");
  }
  return true;
}

function abrirMenu() {
  let continuar = true;
  while (continuar) {
    const opcao = prompt(
      "CENTRAL DE UTILIDADES\n\n" +
      "1 - Calculadora de descontos\n" +
      "2 - Calculadora de parcelas\n" +
      "3 - Simulador de investimentos\n" +
      "4 - Divisor de despesas (Etapa 2)\n" +
      "0 - Sair\n\nDigite a opção desejada:"
    );
    if (opcao === null || opcao === "0") break;
    continuar = executarFerramenta(opcao);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const botao = document.getElementById("iniciar");
  if (botao) botao.addEventListener("click", abrirMenu);
});
