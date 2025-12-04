export class Chat{
    constructor(id, ids_utilizador){
        this.id = id;
        this.ids_utilizador = ids_utilizador;
        this.mensagens = []; //vai guardar os objetos mensagens
        this.data = Date.now();
    }
}