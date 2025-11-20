export class Planta{
    constructor(id, nome, especie,tempo_para_regar, foto, id_utilizador){
        this.id = id;
        this.nome = nome;
        this.especie = especie;
        this.tempo_para_regar = tempo_para_regar;
        //tempos de rega,luz e fertilizante
        this.estado_rega = 100;
        this.estado_luz = 100;
        this.estado_fertilizante = 100;
        this.foto = foto;
        this.id_utilizador = id_utilizador;
    }
    
    //retorna o nome da planta
    nome(){ return this.nome; }  
}