export class Utilizador{
    constructor(id, nome, email, password){
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.password = password;       
    }

    //função que retorna o nome do utilizador
    getName() { return this.nome }
}