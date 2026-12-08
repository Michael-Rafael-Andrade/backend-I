const { Op } = require('sequelize');
const { Nota } = require('../model/modelos.js');

exports.tela_principal = async function (req, res) {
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

exports.sobre = async function (req, res) {
    const contexto = {
        titulo_pagina: "Sobre o Aplicativo",
    }

    // renderiza o arquivo sobre que está dentro da pasta view
    res.render('sobre', contexto);
}