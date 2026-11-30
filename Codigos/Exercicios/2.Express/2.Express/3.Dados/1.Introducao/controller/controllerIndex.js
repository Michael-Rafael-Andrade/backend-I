// importação da classe que gerencia as notas na memória
const Nota = require('../model/modelos.js');
// const notas = require('../model/notaMemoria.js');

// cria e já exporta a função que será responsável pela tela principal
exports.tela_principal = async function(req, res){
    // nota criada para teste
    // await notas.cria('nota_1', "Olá mundo, Notas", "Esta é uma nota para testar as funcionalidades da aplicação de notas.");

    // lista todas as notas utilizando o método do sequelize
    const notas = await Nota.findAll();

    contexto = {
        titulo_pagina: "Gerenciador de Notas de Texto",
        notas: notas,
    }

    // renderiza o arquivo index.hbs, dentro da pasta view
    res.render('index', contexto);
}

exports.sobre = async function(req, res){
    contexto = {
        titulo_pagina: "Sobre o Aplicativo",
    }

    // renderiza o arquivo sobre que está dentro da pasta view
    res.render('sobre', contexto);
}