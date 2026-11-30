// Neste arquivo serão definidos todos os modelos de dados da aplicação
class Nota {
    constructor(chave, titulo, texto, lida = false){
        this._chave = chave;
        this._titulo = titulo;
        this._texto = texto;
        this._lida = lida; // lida = false (não lido) || lida = true (lido)
        // notas não lida deverão aparecer em negrito
    } 
    // Métodos Getters e Setters
    get chave(){
        return this._chave;
    }
    get titulo(){
        return this._titulo;
    }
    get texto(){
        return this._texto;
    }
    get lida(){
        return this._lida;
    }
    set titulo(novoTitulo){
        this._titulo = novoTitulo;
    }
    set texto(novoTexto){
        this._texto = novoTexto;
    }
    set lida(novoStatus){
        this._lida = novoStatus;
    }
}
    
module.exports = Nota;