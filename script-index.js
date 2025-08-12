const tabela = document.getElementById('tabela-dados');

function formatarData(dataStr) {
  const d = new Date(dataStr);
  return d.toLocaleString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function carregarTabela() {
    tabela.innerHTML = '';
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    cadastros.forEach((c, index) => {
        let dataFormatada = c.dataCadastro ? formatarData(c.dataCadastro) : '-';
        const linha = `
        <tr>
            <td>${c.nome}</td>
            <td>${c.empresa}</td>
            <td>${c.idade}</td>
            <td>${c.sexo}</td>
            <td>${c.escolaridade}</td>
            <td>${c.jogo}</td>
            <td>${c.filme}</td>
            <td>${c.serie}</td>
            <td>${dataFormatada}</td>
            <td><button class="btn-remover" data-index="${index}">Remover</button></td>
        </tr>`;
        tabela.innerHTML += linha;
    });

    document.querySelectorAll('.btn-remover').forEach(botao => {
        botao.addEventListener('click', e => {
            const i = e.target.getAttribute('data-index');
            removerCadastro(i);
        });
    });
}

function removerCadastro(index) {
    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    cadastros.splice(index, 1);
    localStorage.setItem('cadastros', JSON.stringify(cadastros));
    carregarTabela();
}

carregarTabela();
