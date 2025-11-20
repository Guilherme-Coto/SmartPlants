export class Notificacao {
    constructor(id,titulo, corpo) {
        this.id = id
        this.titulo = titulo;
        this.corpo = corpo;
        this.timestamp = new Date().toISOString();
        this.lida = false;
    }

    marcarLida() {
        this.lida = true;
    }
}