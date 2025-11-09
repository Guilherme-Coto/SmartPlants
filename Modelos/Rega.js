export class Rega{
    constructor(nome, planta, dia, hora, id_utilizador){
        const contadorAtual = parseInt(localStorage.getItem("contador_regas") || "0") + 1;
        localStorage.setItem("contador_regas", contadorAtual); //contador para cada rega ter um id diferente
        this.id = contadorAtual;
        this.nome = nome;
        this.planta = planta;
        this.dia = dia;
        this.hora = hora;
        this.id_utilizador = id_utilizador;
    }
} 