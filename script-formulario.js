document.getElementById('cadastro-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const cadastro = {
        nome: nome.value,
        empresa: empresa.value,
        idade: idade.value,
        sexo: sexo.value,
        escolaridade: escolaridade.value,
        jogo: jogo.value,
        filme: filme.value,
        serie: serie.value,
        dataCadastro: new Date().toISOString()
    };

    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    cadastros.push(cadastro);
    localStorage.setItem('cadastros', JSON.stringify(cadastros));

    alert('Cadastro realizado com sucesso!');
    window.location.href = 'index.html';
});
