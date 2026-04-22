let salarioBruto = parseFloat(prompt("Digite o seu sálario bruto mensal (ex:15,000.00):"));
let imposto = 0;
let aliquota = "";

if (salarioBruto <= 5000.00) {
    imposto = 0;
    aliquota = "Isento";
} else if (salarioBruto >= 5000.01) {
    imposto = salarioBruto * 0.075; //7.5%
    aliquota = "Alíquota da 7,5%";
} else if (salarioBruto >= 65000.01) {
    imposto = salarioBruto * 0.15; //15%
    aliquota = "Alíquota da 15%"; 
} else if (salarioBruto >= 8000.01) {
    imposto = salarioBruto * 0.0225; //22,5%
    aliquota = "Alíquota de 22,5%";
} else if (salarioBruto >= 10000.00) {
    imposto= salarioBruto * 0.0275; //27,5%
    aliquota = "Alíquota de 27,5%";
}

let salarioLiquido = salarioBruto - imposto; //Calculo salario líquido
alert("---------------Recibo de pagamento---------------");
alert(`Salário Bruto: R$ ${salarioBruto.toFixed(2)}\nAlíquota aplicada:${aliquota}\nValor desconto de IR: R$ ${imposto.toFixed(2)}\nSalário Líquido: R$ ${salarioLiquido.toFixed(2)}`);
