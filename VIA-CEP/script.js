//quando o botão é clicado, executa a busca
document.getElementById("btnBuscar").addEventListener("click", function () {

    //le o valor digitado no campo CEP
    let cep = document.getElementById("cep").value;

    //Remove caracteres não numéricos
    cep = cep.replace(/\D/g, "");

    // Verifica se tem a quantidade de numeros correta 
    if (cep.length !== 8) {
        alert("CEP inválido! Digite um CEP com 8 números.");
        return;
    }

    // Monta a URL da API ViaCEP
    let url = `https://viacep.com.br/ws/${cep}/json/`;

    // Faz a requisição na API
    fetch(url)
        .then(response => response.json())
        .then(dados => {

            // A API retorna erro se o CEP não existe
            if (dados.erro) {
                alert("CEP não encontrado!");
                return;
            }

            // Preenche os campos com os dados da API
            document.getElementById("logradouro").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;
        })
        .catch(error => {
            console.log("Erro na API:", error);
            alert("Erro ao buscar o CEP.");
        });
});
