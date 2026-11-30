// Importação das classes que gerenciam as notas na memoria
const notas = require('../model/notaMemoria');

// Cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function(req, res){
    contexto = {
        titulo_pagina: "Criação de Nota",
    }

    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}

// Cria e já exporta a função que será responsável pelo criação de notas (post)
exports.cria_post = async function(req, res){
    // Obtém as informações do formulário 
    var chave = req.body.chave;
    var titulo = req.body.titulo;
    var texto = req.body.texto;

    // cria a nota 
    await notas.cria(chave, titulo, texto);

    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável pela consulta à Nota
exports.consulta = async function(req, res){
    // informação passada como parâmetro na URL
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave);

    // Marca a nota como lida ao ser consultada
    await notas.lida(chave);

    contexto = {
        titulo_pagina: "Consulta a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto);
}

// Cria e já exporta a função que será responsável pela alteração da Nota
exports.altera_get = async function(req, res){
    // informação passada como parãmetro na URL
    var chave = req.params.chave_nota;
    var nota = await notas.consulta(chave);

    contexto = {
        titulo_pagina: "Altera a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
        lida: nota.lida,
    }

    // renderiza o arquivo da pasta view
    res.render('alteraNota', contexto);
}

// Cria e já exporta a função que será responsável pela alteração da Nota (POST)
exports.altera_post = async function(req, res){
    // Obtém as informações do formulário
    var chave = req.params.chave_nota;
    var titulo = req.body.titulo;
    var texto = req.body.texto;
    var lida = req.body.lida ? true : false;

    // atualiza a nota com a chave
    await notas.atualiza(chave, titulo, texto, lida);

    // redireciona para a página de consulta da nota
    res.redirect('/');
}

// Cria e já exporta a função que será responsável pela exclusão da Nota
exports.deleta = async function(req, res){
    // informação passada como parâmetro na URL
    var chave = req.params.chave_nota;
    await notas.deleta(chave);

    // redireciona para a página principal
    res.redirect('/');
}

// Cria e já exporta a função que será responsável pela nota lida
exports.lida = async function(req, res){
    // pegar a chave pela url
    const chave = req.params.chave_nota;
    await notas.lida(chave);

    res.redirect('/');
}


// Cria e já exporta a função que será responsável pela nota naolida
exports.naolida = async function(req, res){
    var chave = req.params.chave_nota;
    await notas.naoLida(chave);
    res.redirect('/');
}