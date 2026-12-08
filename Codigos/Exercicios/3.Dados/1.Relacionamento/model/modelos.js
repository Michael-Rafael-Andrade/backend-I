const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Nota extends Model { }
Nota.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        titulo: { type: DataTypes.STRING, allowNull: false },
        texto: { type: DataTypes.TEXT, allowNull: false },
        importancia: { type: DataTypes.INTEGER, allowNull: false },
        lida: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    {
        sequelize,
        tableName: 'Nota',
        name: {
            singular: 'nota',
            plural: 'notas',
        },
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    }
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
        cor: { type: DataTypes.STRING(16) }, // opcional
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    }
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
    foreignKey: {
        name: 'usuario_id',
        allowNull: false,
    },
});

// Relacionamento N:N — Nota <-> Tag (opcional)
Nota.belongsToMany(Tag, {
    through: 'Nota_Tag',
    foreignKey: 'nota_id',
    otherKey: 'tag_id',
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

Tag.belongsToMany(Nota, {
    through: 'Nota_Tag',
    foreignKey: 'tag_id',
    otherKey: 'nota_id',
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

sequelize.sync().then(() => {
    console.log('Modelos sincronizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos: ', error);
});

module.exports = { Nota, Usuario, Tag };