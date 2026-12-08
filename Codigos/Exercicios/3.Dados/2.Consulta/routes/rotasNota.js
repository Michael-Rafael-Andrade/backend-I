var express = require('express');
var router = express.Router();
var controllerNota = require('../controller/controllerNota');

/* GET cria nota. */
router.get('/cria', controllerNota.cria_get);

/* POST cria nota. */
router.post('/cria', controllerNota.cria_post);

/* GET consulta nota. */
router.get('/consulta/:id', controllerNota.consulta);

/* GET altera nota. */
router.get('/altera/:id', controllerNota.altera_get);

router.post('/altera/:id', controllerNota.altera_post);

/* GET deleta nota. */
router.get('/deleta/:id', controllerNota.deleta);


/* GET Marca Nota como Lida */
router.get('/lida/:id', controllerNota.lida);

/* GET Marca Nota como Não Lida */
router.get('/naolida/:id', controllerNota.naolida);

/* GET Cria dados genérico */
router.get('/criadados', controllerNota.cria_dados);

/* GET Relatório */
router.get('/relatorio', controllerNota.relatorio);

/* GET Notas Importantes */
router.get('/importantes', controllerNota.importantes);

module.exports = router;