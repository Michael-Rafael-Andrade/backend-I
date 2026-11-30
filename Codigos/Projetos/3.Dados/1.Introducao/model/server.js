const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'notas', // nome da base de dados
    'root', // nome do usuário do banco de dados
    '32@007', // senha do usuário
    {
        host: 'localhost', // endereço do BD
        dialect: 'mysql' // dialeto do BD
    }
);

sequelize.authenticate().then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
}).catch((error) => {
    console.log('Erro ao se conectar ao banco de dados: ', error);
});

module.exports = sequelize;