// Importação das classes que gerenciam as notas na memoria
const { Nota, Usuario, Tag } = require('../model/modelos.js');
const { Op } = require('sequelize');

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
    const id = req.params.id;
    const nota = await Nota.findByPk(id);

    await Nota.update(
        { lida: true },
        { where: { id: id } }
    );

    const usuario = await nota.getUsuario();
    const tags = await nota.getTags();

    const contexto = {
        titulo_pagina: "Consulta a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
        usuario: {
            nome: usuario.nome,
            sobrenome: usuario.sobrenome,
            email: usuario.email,
        },
        tags: tags.map((t) => ({
            tag: t.tag,
            cor: t.cor,
        })),
    };

    res.render('consultaNota', contexto);
};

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
    await Nota.update(
        {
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

exports.cria_dados = async function (req, res) {
    // 1. Criar os 3 usuários
    const alice = await Usuario.create({
        nome: 'Alice',
        sobrenome: 'Silva',
        email: 'alice@email.com',
    });

    const ricardo = await Usuario.create({
        nome: 'Ricardo',
        sobrenome: 'Oliveira',
        email: 'ricardo@email.com',
    });

    const mariana = await Usuario.create({
        nome: 'Mariana',
        sobrenome: 'Souza',
        email: 'mariana@email.com',
    });

    // 2. Criar as 3 tags com cor em hexadecimal
    const tagTrabalho = await Tag.create({
        tag: 'Trabalho',
        cor: '#0d6efd', // azul
    });

    const tagPessoal = await Tag.create({
        tag: 'Pessoal',
        cor: '#198754', // verde
    });

    const tagUrgente = await Tag.create({
        tag: 'Urgente',
        cor: '#dc3545', // vermelho
    });

    // 3. Criar 3 notas para cada usuário (usuario.createNota já preenche usuario_id)
    // Notas da Alice
    const n1 = await alice.createNota({
        titulo: 'Entregar relatório mensal',
        texto: 'Consolidar os indicadores de vendas e enviar para a diretoria.',
        importancia: 5,
        lida: false,
    });
    const n2 = await alice.createNota({
        titulo: 'Comprar presente de aniversário',
        texto: 'Passar na livraria depois do expediente.',
        importancia: 3,
        lida: true,
    });
    const n3 = await alice.createNota({
        titulo: 'Preparar apresentação',
        texto: 'Revisar slides da reunião de segunda-feira.',
        importancia: 4,
        lida: false,
    });

    // Notas do Ricardo
    const n4 = await ricardo.createNota({
        titulo: 'Renovar CNH',
        texto: 'Agendar exame médico ainda esta semana.',
        importancia: 5,
        lida: false,
    });
    const n5 = await ricardo.createNota({
        titulo: 'Revisar pull requests',
        texto: 'Validar alterações pendentes no repositório do backend.',
        importancia: 4,
        lida: true,
    });
    const n6 = await ricardo.createNota({
        titulo: 'Lista de mercado',
        texto: 'Café, leite, pão integral e frutas.',
        importancia: 2,
        lida: false,
    });

    // Notas da Mariana
    const n7 = await mariana.createNota({
        titulo: 'Corrigir bug no login',
        texto: 'Investigar erro de sessão expirada em produção.',
        importancia: 5,
        lida: false,
    });
    const n8 = await mariana.createNota({
        titulo: 'Marcar dentista',
        texto: 'Ligar para a clínica na parte da manhã.',
        importancia: 2,
        lida: true,
    });
    const n9 = await mariana.createNota({
        titulo: 'Planejar sprint',
        texto: 'Definir prioridades e distribuir tarefas com o time.',
        importancia: 4,
        lida: false,
    });

    // 4. Vincular de 1 a 2 tags por nota na tabela Nota_Tag
    await n1.addTags([tagTrabalho, tagUrgente]);
    await n2.addTag(tagPessoal);
    await n3.addTag(tagTrabalho);

    await n4.addTags([tagPessoal, tagUrgente]);
    await n5.addTag(tagTrabalho);
    await n6.addTag(tagPessoal);

    await n7.addTags([tagTrabalho, tagUrgente]);
    await n8.addTag(tagPessoal);
    await n9.addTag(tagTrabalho);

    res.redirect('/');
};

exports.relatorio = async function (req, res) {
    const totalUsuarios = await Usuario.count();
    const totalNotas = await Nota.count();
    const totalTags = await Tag.count();

    const listaUsuarios = await Usuario.findAll();
    const notasPorUsuario = [];
    for (const u of listaUsuarios) {
        const qtdNotas = await u.countNotas();
        notasPorUsuario.push({
            nome: `${u.nome} ${u.sobrenome || ''}`.trim(),
            email: u.email,
            qtdNotas: qtdNotas,
        });
    }

    const listaTags = await Tag.findAll();
    const notasPorTag = [];
    for (const t of listaTags) {
        const qtdNotas = await t.countNotas();
        notasPorTag.push({
            tag: t.tag,
            cor: t.cor,
            qtdNotas: qtdNotas,
        });
    }

    const contexto = {
        titulo_pagina: 'Relatórios',
        totalUsuarios,
        totalNotas,
        totalTags,
        notasPorUsuario,
        notasPorTag,
    };

    res.render('relatorio', contexto);
};

exports.importantes = async function (req, res) {
    const notas = await Nota.findAll({
        attributes: ['id', 'titulo', 'importancia'],
        where: {
            importancia: {
                [Op.between]: [4, 5],
            },
        },
        order: [['importancia', 'DESC']],
    });

    const contexto = {
        titulo_pagina: 'Notas Importantes',
        notas: notas.map((n) => ({
            id: n.id,
            titulo: n.titulo,
            importancia: n.importancia,
        })),
    };

    res.render('notasImportantes', contexto);
};

 