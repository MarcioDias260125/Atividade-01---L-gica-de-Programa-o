function calcularTinta() {
    // 1. Captura os valores digitados nos inputs
    const largura = parseFloat(document.getElementById('largura').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const divResultado = document.getElementById('resultado');

    // 2. Validação simples para evitar campos vazios ou negativos
    if (isNaN(largura) || isNaN(altura) || largura <= 0 || altura <= 0) {
        divResultado.innerHTML = "<span style='color: red;'>Por favor, insira valores válidos e maiores que zero.</span>";
        return;
    }

    // 3. Aplicação das fórmulas matemáticas
    const area = largura * altura;
    const rendimentoPorLitro = 2; // Cada litro pinta 2 metros quadrados
    const tintaNecessaria = area / rendimentoPorLitro;

    // 4. Mostra o resultado final na tela (formatado com 2 casas decimais)
    divResultado.innerHTML = `
        A área total a ser pintada é de: <strong>${area.toFixed(2)} m²</strong>.<br>
        A quantidade de tinta necessária é de: <strong>${tintaNecessaria.toFixed(2)} litros</strong>.
    `;
}
