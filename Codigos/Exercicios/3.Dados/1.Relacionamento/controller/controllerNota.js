// Importação das classes que gerenciam as notas na memoria
const Nota = require('../model/modelos.js');

// Cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
    const contexto = {
        titulo_pagina: "Criação de Nota",
    }

    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}

// Cria e já exporta a função que será responsável pelo criação de notas (post)
exports.cria_post = async function (req, res) {
    // Obtém as informações do formulário 
    const nova_nota = {
        titulo: req.body.titulo,
        texto: req.body.texto,
        importancia: Number(req.body.importancia),
        // não precisa passar o campo 'lida' por ter o valor padrão
    }

    // cria a nota 
    await Nota.create(nova_nota);

    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável pela consulta à Nota
exports.consulta = async function (req, res) {
    // informação passada como parâmetro na URL
    var id = req.params.id;
    var nota = await Nota.findByPk(id);

    await Nota.update(
        {
            lida: true
        },
        {
            where: {
                id: id
            }
        },
    )

    const contexto = {
        titulo_pagina: "Consulta a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto);
}

// Cria e já exporta a função que será responsável pela alteração da Nota
exports.altera_get = async function (req, res) {
    // informação passada como parãmetro na URL
    var id = req.params.id;

    var nota = await Nota.findByPk(id);

    const contexto = {
        titulo_pagina: "Altera a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
        lida: nota.lida,
    }

    // renderiza o arquivo da pasta view
    res.render('alteraNota', contexto);
}

// Cria e já exporta a função que será responsável pela alteração da Nota (POST)
exports.altera_post = async function (req, res) {
    // Obtém as informações do formulário
    const nova_nota = {
        titulo: req.body.titulo,
        texto: req.body.texto,
        importancia: Number(req.body.importancia),
        lida: req.body.lida === 'on' ? true : false,
    }

    // atualiza a nota com a chave
    await Nota.update(
        nova_nota,
        {
            where: {
                id: req.body.id
            }
        },
    );

    // redireciona para a página de consulta da nota
    res.redirect('/');
}

// Cria e já exporta a função que será responsável pela exclusão da Nota
exports.deleta = async function (req, res) {
    // informação passada como parâmetro na URL
    var id = req.params.id;
    await Nota.destroy({
        where: {
            id: id
        },
    });

    // redireciona para a página principal
    res.redirect('/');
}

// Cria e já exporta a função que será responsável pela nota lida
exports.lida = async function (req, res) {
    // pegar a chave pela url
    const id = req.params.id;
    await Nota.update({
        lida: true
        },
        {
            where: {
                id: id,
            }
        },
    )

    res.redirect('/');
}


// Cria e já exporta a função que será responsável pela nota naolida
exports.naolida = async function (req, res) {
    var id = req.params.id;
    await Nota.update({
        lida: false,
        },
        {
            where: {
                id: id,
            }
        },
    )
    res.redirect('/');
}