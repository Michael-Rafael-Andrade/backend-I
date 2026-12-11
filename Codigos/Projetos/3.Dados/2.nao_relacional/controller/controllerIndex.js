const Nota = require('../model/modelos.js');

// cria e já exporta a função que será responsável pela tela principal
exports.get_tela_principal = async function (req, res) {
    // lista todas as notas utilizando o método do Mongoose
    const notas = await Nota.find({});

    const contexto = {
        titulo_pagina: "Gerenciador de Notas de Texto",
        notas: notas,
    }

    // renderiza o arquivo index.hbs, dentro da pasta view
    res.render('index', contexto);
};

exports.post_tela_principal = async function(req, res){
    // obtém o termo da pesquisa
    const termo = req.body.termo;

    const notas = await Nota.findAll({
        where: {
            titulo: {
                [Op.substring]: termo
            }
        }
    })

    const contexto = {
        titulo_pagina: "Gerenciador de Notas de Texto",
        notas: notas,
        pesquisa: termo,
    }

    // renderiza o arquivo index.hbs, dentro da pasta view
    res.render('index', contexto);
}

exports.sobre = async function (req, res) {
    const contexto = {
        titulo_pagina: "Sobre o Aplicativo",
    }

    // renderiza o arquivo sobre que está dentro da pasta view
    res.render('sobre', contexto);
}