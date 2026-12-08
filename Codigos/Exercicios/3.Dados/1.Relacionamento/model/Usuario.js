const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Usuario extends Model { }

Usuario.init(
    {
       id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
       },
       nome: {
            type: DataTypes.STRING(256),
            allowNull: false,
       },
       sobrenome: {
            type: DataTypes.STRING(256),
            allowNull: true,
       },
       email: {
            type: DataTypes.STRING(256),
            allowNull: false,
       }
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

module.exports = Usuario;