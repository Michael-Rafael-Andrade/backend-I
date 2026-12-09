const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Nota extends Model { }
Nota.init(
    {
        // substituindo o atributo 'chave'
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        titulo: { type: DataTypes.STRING, unique: true, allowNull: false },
        texto: { type: DataTypes.TEXT, allowNull: false },
        importancia: { type: DataTypes.INTEGER, allowNull: false },
        lida: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { // configurações adicionais do modelo
        sequelize,  // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        // Define manualmente singular e plural para que o
        // Sequelize gere createNota(), countNotas(), etc.
        // name: {
        //     singular: 'nota',
        //     plural: 'notas',
        // },
        createdAt: 'criada_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizada_em', // nome do atributo 'updatedAt'
    },
);
class Usuario extends Model { }
Usuario.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        sobrenome: { type: DataTypes.STRING }, // opcional
        email: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    }
);

class Tag extends Model { }
Tag.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        tag: { type: DataTypes.STRING(32), allowNull: false, unique: true },
        cor: { type: DataTypes.STRING(16) },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

// Relacionamento 1:N — Usuario possui N Notas (obrigatório)
Usuario.hasMany(Nota, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'usuario_id',
        allowNull: false,
    },
});

Nota.belongsTo(Usuario, {
    foreignKey: 'usuario_id',
});

// Definindo o relacionamento N:N — entre Nota <-> Tag 
Nota.belongsToMany(Tag, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    through: 'Nota_Tag',
    foreignKey: 'nota_id',
    otherKey: 'tag_id',
});

Tag.belongsToMany(Nota, {
    through: 'Nota_Tag',
    foreignKey: 'tag_id',
    otherKey: 'nota_id',
    // onDelete: 'CASCADE',
    // onUpdate: 'RESTRICT',
});

sequelize.sync({ alter: true }).then(() => {
    console.log('Modelos sincronizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos: ', error);
});

module.exports = { Nota, Usuario, Tag };