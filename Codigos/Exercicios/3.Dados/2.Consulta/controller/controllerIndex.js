const { Op } = require('sequelize');
const { Nota } = require('../model/modelos.js');

exports.get_tela_principal = async function (req, res) {
    const pesquisa = req.body?.pesquisa ? req.body.pesquisa.trim() : '';

    const opcoes = pesquisa
        ? { where: { titulo: { [Op.substring]: pesquisa } } }
        : {};

    const notas = await Nota.findAll(opcoes);

    const contexto = {
        titulo_pagina: 'Notas App',
        notas: notas, // mantenha o nome da variável que seu index.hbs já usa
        pesquisa: pesquisa,
    };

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