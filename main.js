$(document).ready(function() {
    $('#cep').mask('00000-000');
    $('#btn-buscar-cep').click(function() {
        const cep = $('#cep').val();
        const endpoint = `https://viacep.com.br/ws/${cep}/json`;
        $('#btn-buscar-cep').find('i').addClass('d-none');
        $('#btn-buscar-cep').find('span').removeClass('d-none');

        $.ajax(endpoint).done(function(resposta) {
            const logradouro = resposta.logradouro;
            const bairro = resposta.bairro;
            const cidade = resposta.localidade;
            const estado = resposta.uf;
            const endereco = `${logradouro}, ${bairro} - ${cidade} - ${estado}`;
            $('#endereco').val(endereco)

            setTimeout(function() {
                $('#btn-buscar-cep').find('i').removeClass('d-none');
                $('#btn-buscar-cep').find('span').addClass('d-none');
            },300);
        })
    })

    $('#formulario-pedido').submit(function(evento) {
        evento.preventDefault();
        if ($('nome').val().length == 0) {
            throw new Error('Digite o nome');
        }
    })
})