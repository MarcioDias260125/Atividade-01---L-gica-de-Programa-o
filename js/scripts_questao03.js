// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

// CAPTURANDO O EVENTO DE SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    // Capturando os novos valores informados pelo usuário
    let distancia = parseFloat(form_num.get('distancia'))
    let consumo = parseFloat(form_num.get('consumo'))
    let precoCombustivel = parseFloat(form_num.get('preco'))

    console.log(distancia, consumo, precoCombustivel)

    // CÁLCULO DA VIAGEM
    let litrosNecessarios = distancia / consumo
    let custoTotal = litrosNecessarios * precoCombustivel

    // Exibindo o resultado formatado no HTML
    divResultado.innerHTML = `
        <p>Litros gastos: <strong>${litrosNecessarios.toFixed(2)} L</strong></p>
        <p style="color: #28a745; font-size: 18px;">
            <strong>Custo total da viagem: R$ ${custoTotal.toFixed(2)}</strong>
        </p>
    `
})
