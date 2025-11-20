export class Utilizador{
    constructor(id, nome, email, password, foto){
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.password = password; 
        this.foto = foto;
        this.biografia = "Olá, já estou no Social Plants!";  
        this.notificacoes = [];        
    }

    //Método que retorna o nome do utilizador
    getName() { return this.nome }
}