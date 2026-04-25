// Link API: https://viacep.com.br/ws/CEP_AQUI/json/

// Ex: https://viacep.com.br/ws/01001000/json/

async function buscarCEP() {

    // pegando o cep digitado pelo usuário:
    let cepDigitado = document.getElementById('cep').value

    let url = `https://viacep.com.br/ws/${cepDigitado}/json/`

    // usar a api
    let resposta = await fetch(url)
    
    // transformando pra json:
    let dadosCEP = await resposta.json()

    // identificar o elemento
    let inputLogradouro = document.getElementById('logradouro')
    let inputBairro = document.getElementById('bairro')
    let inputCidade = document.getElementById('cidade')
    let inputUF = document.getElementById('uf')

    // preencher com o resultado
    inputLogradouro.value = dadosCEP.logradouro
    inputBairro.value = dadosCEP.bairro
    inputCidade.value = dadosCEP.localidade
    inputUF.value = dadosCEP.uf

    



}
