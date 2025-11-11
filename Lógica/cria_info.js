//Script que insere dados de inicio
import { Planta } from "../Modelos/Planta.js";
import { Publicacao } from "../Modelos/Publicacao.js";
import { Utilizador } from "../Modelos/Utilizador.js";
import { Mensagem } from "../Modelos/Mensagem.js";


document.addEventListener("DOMContentLoaded", function(){
    if(!localStorage.getItem("inicio")){
        let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; 
        let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; 
        let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];

        let utilizador = new Utilizador(0, "Alberto", "alberto@gmail.com", "123", "ImagemPerfil1");
        let utilizador2 = new Utilizador(1, "Zumbelina", "zumbelina@gmail.com", "123", "ImagemPerfil4");

        utilizadores.push(utilizador);
        utilizadores.push(utilizador2);

        let publicacao = new Publicacao(0,0,"As 3 Melhores Plantas para Quartos com Pouca Luz", "Eu acho que plantas são bastante interessantes");
        let publicacao2 = new Publicacao(1,1,"Plantas Amigas da Seca para Jardins no Sul do País", "Com a situação de seca extrema que se vive no Alentejo e no Algarve, acho fundamental discutir o uso de plantas de baixa manutenção hídrica nos nossos espaços exteriores. Temos de evitar relvados e espécies exóticas que exigem demasiada água. Tenho investido em plantas nativas ou adaptadas ao clima mediterrânico, como a Esteva (Cistus ladanifer), o Alecrim (Rosmarinus officinalis) e certas variedades de Lavanda. Elas sobrevivem perfeitamente com pouca rega, florescem lindamente e ainda ajudam a biodiversidade local. Quais são as vossas favoritas e onde as compram?");

        publicacoes.push(publicacao);
        publicacoes.push(publicacao2);

        let mensagem = new Mensagem(0,0,2,"Olá, conseguias ajudar-me com uma planta?");

        mensagens.push(mensagem)

        localStorage.setItem("utilizadores", JSON.stringify(utilizadores));
        localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
        localStorage.setItem("mensagens", JSON.stringify(mensagens));

        localStorage.setItem("inicio", false);
    }
});