export class Notificacao {
    constructor(id, titulo, corpo, tipo = 'sistema', dados = null) {
        this.id = id
        this.titulo = titulo;
        this.corpo = corpo;
        this.tipo = tipo; // 'mensagem', 'agua', 'fertilizante', 'sistema'
        this.dados = dados;
        this.timestamp = new Date().toISOString();
        this.lida = false;
    }

    marcarLida() {
        this.lida = true;
    }
}