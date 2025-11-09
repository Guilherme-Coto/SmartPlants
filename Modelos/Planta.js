export class Planta{
    constructor(id, nome, especie,tempo_para_regar, estado_rega, estado_luz, estado_fertilizante, foto, id_utilizador){
        this.id = id;
        this.nome = nome;
        this.especie = especie;
        this.tempo_para_regar = tempo_para_regar;
        //tempos de rega,luz e fertilizante
        this.estado_rega = estado_rega;
        this.estado_luz = estado_luz;
        this.estado_fertilizante = estado_fertilizante;
        this.foto = foto;
        this.id_utilizador = id_utilizador;
    }
    
    //retorna o nome da planta
    nome(){ return this.nome; }  
}