
const formRegister = document.getElementById('form-register');
const inputName = document.getElementById('name');
const inputSaldo = document.getElementById('valor-adicionar');
const inputGasto = document.getElementById('gasto');
const inputDate = document.getElementById('date');
const divValor = document.getElementById('valor');
const listaUl = document.getElementById('gastos-ul');
const btnExcluir = document.getElementById('btn-excluir');
// todos os dados do index e utilizados ao decorrer do código




// Storage
const chaveStorage = 'dadosFinanceiros';

function obterDados() {
    return JSON.parse(localStorage.getItem(chaveStorage)) || { nome: '', saldo: 0, despesas: [] };
}
function salvarDados(dados) {
    localStorage.setItem(chaveStorage, JSON.stringify(dados));
}

// Fim Storage



//obtenção dos dados inseridos + atualização deles
function pegarDados() {

    const nome = inputName.value;
    const saldo = parseFloat(inputSaldo.value);
    const valor = parseFloat(inputGasto.value);
    const data = inputDate.value;
    //Pega os dados dos Inputs inseridos

    const dados = obterDados(); // Pega dados salvos no JSON atual da página
    dados.nome = nome; // insere nome nos Dados

    const saldoAtual = Number(dados.saldo) || 0;
    const saldoAdicionado = Number(saldo) || 0;
    const valorDespesa = Number(valor) || 0;
    //obtem os dados relevantes para o caso

    dados.saldo = saldoAtual + saldoAdicionado; 

    dados.despesas.push({
        id: Date.now(),
        data: data,
        valor: valorDespesa,
        saldoAdicionado: saldoAdicionado
    });
    // Salva em um valor aleatório do array, os 3 dados

    salvarDados(dados); // Salva dados no JSON
    formRegister.reset(); // Remove aquilo inserido no local dos Inputs
    exibirDados(); //exibe os dados ao usuário
}





// Removes

function removerGasto(id) {
    const dados = obterDados(); // Pega dados salvos no JSON atual da página
    const registro = dados.despesas.find(d => d.id === id);
    
    registro.valor=0;

    if(registro.saldoAdicionado == 0 && registro.valor == 0) { 
     dados.despesas = dados.despesas.filter(d => d.id !== id); // Sobrescreve o array, criando um novo que contém apenas aqueles que passaram nos requisitos
     }


    salvarDados(dados); // Salva dados no JSON
    exibirDados(); //exibe os dados ao usuário
}


function removerSaldo(id) {
    const dados = obterDados(); // Pega dados salvos no JSON atual da página
    const registro = dados.despesas.find(d => d.id === id); // encontra o item do array com o id correspondente

    const saldoAtual = Number(dados.saldo) || 0;
    const saldoRemover = Number(registro.saldoAdicionado) || 0;
    dados.saldo = saldoAtual - saldoRemover;

    registro.saldoAdicionado = 0;

     if(registro.saldoAdicionado == 0 && registro.valor == 0) { 
     dados.despesas = dados.despesas.filter(d => d.id !== id); // Sobrescreve o array, criando um novo que contém apenas aqueles que passaram nos requisitos
     }


    salvarDados(dados); // Salva dados no JSON
    exibirDados(); //exibe os dados ao usuário
}


function removerTodos() {
    const dados = obterDados(); // Pega dados salvos no JSON atual da página
    dados.despesas = []; // faz com que despesas seja zerado
    dados.saldo = 0; // faz com que saldo seja zerado
    salvarDados(dados); // Salva dados no JSON
    exibirDados(); //exibe os dados ao usuário
}
// como consequência, os dados exibidos ao usuário são zerado, pois os mesmos dependem do JSON atual
// nada é feito com o nome, pois o mesmo não está sendo utilizado







// exibição dos dados
function exibirDados() {

    const dados = obterDados(); // Pega dados salvos no JSON atual da página
    const saldo = Number(dados.saldo) || 0; // pega o saldo total salvo no JSON

    let totalDespesas = 0;
    for (let i = 0; i < dados.despesas.length; i++) {
        const valor = Number(dados.despesas[i].valor) || 0;
        totalDespesas += valor;
} // pega o total de despesas presente ao decorrer do "despesas" (array) no local "valor" dele
    
    const saldoFinal = saldo - totalDespesas;

    // formatação inline para BRL (substitui a função formatarMoeda), (não sabia como fazer, pesquisei)
    const fmt = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // insere na parte dos dados exibidos
    divValor.innerHTML = `
        <strong>Saldo Bancário:</strong> ${fmt(saldo)} |
        <strong>Total de Gastos:</strong> ${fmt(totalDespesas)} |
        <strong>Saldo Restante:</strong> <span style="color: ${saldoFinal >= 0 ? 'green' : 'red'}">${fmt(saldoFinal)}</span>
    `;

    listaUl.innerHTML = ''; // zera aquilo que estava anteriormente no inner do listaUl para colocar algo novo em seguida, evitando que duplicatas sejam colocadas

    dados.despesas.forEach(despesa => {
        // formata diretamente para evitar deslocamento de fuso horário (não sabia como fazer, pesquisei)
        const dataFormatada = despesa.data ? despesa.data.split('-').reverse().join('/') : '';
        const item = document.createElement('li'); // cria um item de lista, nomeado item

        item.innerHTML = `
            <strong>Data:</strong> ${dataFormatada} |
            <strong>Gasto:</strong> ${fmt(despesa.valor)}
            <button onclick="removerGasto(${despesa.id})" style="margin-right: 10px; margin-left: 5px;">Remover</button> |  
            <strong>Saldo Adicionado no Registro:</strong> ${fmt(despesa.saldoAdicionado)}
            <button onclick="removerSaldo(${despesa.id})" style="margin-left: 10px;">Remover</button>
        `; // coloca no "item" aquilo que deverá ser inserido no listaUl

        listaUl.appendChild(item); // insere "item" na listaUl que é exibida ao usuário
    });
}







// Eventos (garantem que os botões sejam "ouvidos")
formRegister.addEventListener('submit', (e) => {
    e.preventDefault();
    pegarDados();
});

btnExcluir.addEventListener('click', () => {
    if (confirm('Deseja realmente excluir todas as despesas?')) {
        removerTodos();
    }
});

exibirDados(); // inicializa 
