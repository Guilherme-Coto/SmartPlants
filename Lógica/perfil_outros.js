//Script responsável pela lógica de mostrar o perfil de um utilizador
import { Dica } from "../Modelos/Dica.js";
import { Comentario } from "../Modelos/Comentario.js";
import { Like_Dislike } from "../Modelos/Like_Dislike.js";
import { Seguidor } from "../Modelos/Seguidor.js";

"use strict";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";
const SPAN_SEGUIDOS = "spn_seguidos";
const SPAN_SEGUIDORES = "spn_seguidores";
const DIV_PLANTAS_OUTROS = "plantas_outros";
const DIALOG_IDEIAS = "dialog_dicas";
const TXT_DICA = "txt_dica";
const DIALOG_VER_POST = "dialog_verpost";
const TXT_COMENTARIO = "txt_comentario";
const BTN_SEGUIR = "btn_seguir";

/* Eventos */ 
document.addEventListener("DOMContentLoaded", () => {
    carregaPerfilOutro();
    carregarPublicacoes();
    verificaBotaoSeguir();
});

//função que carrega o perfil do utilizador
function carregaPerfilOutro(){
    let id = JSON.parse(localStorage.getItem("perfil_pesquisado"));
    let utilizador = JSON.parse(localStorage.getItem("utilizadores")).find(u => u.id == id);
    document.getElementById(NOME_PERFIL).textContent = utilizador.nome;
    document.getElementById(IMG_PERFIL).src = "../Imagens/ImagemPerfil/" + utilizador.foto + ".jpg"; //coloca a imagem no perfil
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")).filter(p => p.id_utilizador == id);


    //vai buscar as plantas de outro
    let plantas_outros = carregaPlantasOutroUtilizador(id);
    const div_plantas = document.getElementById(DIV_PLANTAS_OUTROS);

    //vai percorrer as plantas do outro utilizador
    for(let i = 0; i < plantas_outros.length; i++){
        const div = document.createElement("div");
        div.classList.add("plantas_utilizador");
        const nome = document.createElement("p");
        nome.textContent = plantas_outros[i].nome;
        const img = document.createElement("img");
        img.src = `../Imagens/Plantas/${plantas_outros[i].foto}`;
        const btnIdeias = document.createElement("button");
        btnIdeias.textContent = "Dicas";
        btnIdeias.addEventListener("click", function(){
            carregaDicas(plantas_outros[i].id);
        });

        div.appendChild(nome);
        div.appendChild(img);
        div.appendChild(btnIdeias);
        div_plantas.appendChild(div);
    }

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    //contagem dos seguidores e dos seguidos
    let seguidores_count = seguidores.filter(s => s.id_seguido == id).length; 
    let seguidos_count = seguidores.filter(s => s.id_seguidor == id).length;

    document.getElementById(SPAN_SEGUIDORES).textContent = seguidores_count;
    document.getElementById(SPAN_SEGUIDOS).textContent = seguidos_count;
    document.getElementById(NUMERO_POSTS).textContent = "Publicações: " + publicacoes.length;
}

function carregarPublicacoes(){
    let id = JSON.parse(localStorage.getItem("perfil_pesquisado"));

    //carrega as publicações deste utilizador
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")).filter(p => p.id_utilizador == id);
    let feed = document.getElementById(POSTS_PESSOAIS);
    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    for(let i = 0; i < publicacoes.length;i++){
        const post = document.createElement("div");
        post.classList.add("post");
        // Título
        const titulo = document.createElement("h4");
        titulo.classList.add("titulo");
        titulo.textContent = publicacoes[i].titulo;
        // Conteúdo
        const conteudo = document.createElement("p");
        conteudo.classList.add("texto");
        conteudo.textContent = publicacoes[i].conteudo;

        // Botões
        const btns = document.createElement("div");
        btns.classList.add("btns");
        const btn = document.createElement("div");
        btn.classList.add("btn");

        let count_like = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes[i].id && rld.like).length;
        let count_dislike = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes[i].id && rld.dislike).length;
        let count_comentario = comentarios.filter(c => c.id_publicacao == publicacoes[i].id).length;


        btns.innerHTML = "";
        

        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes[i].id && rld.like && rld.id_utilizador == user_atual.id)){
            console.log("ola")

            btns.innerHTML += `<button class="like_btn active"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }
        else{
            btns.innerHTML += `<button class="like_btn"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }

        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes[i].id && rld.dislike && rld.id_utilizador == user_atual.id)){
            btns.innerHTML += `<button class="dislike_btn active"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }
        else{
            btns.innerHTML += `<button class="dislike_btn"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }

        btns.innerHTML += `<button class="comentarios_btn"><img src="../Imagens/Icons/comentarios.svg"></button> ${count_comentario}`;

        btns.querySelector(".like_btn").addEventListener("click", function(){
            like(publicacoes[i].id);
        });
        btns.querySelector(".dislike_btn").addEventListener("click", function(){
            dislike(publicacoes[i].id);
        });
        btns.querySelector(".comentarios_btn").addEventListener("click", function(){
            verComentarios(publicacoes[i].id);
        });

        // Montagem do post
        post.appendChild(titulo);
        post.appendChild(conteudo);
        post.appendChild(btns);
        post.appendChild(btn);

        feed.appendChild(post);
    }

}

//função que carrega plantas de um determinado utilizador
function carregaPlantasOutroUtilizador(id){
    let plantas_utilizador = JSON.parse(localStorage.getItem("favoritos")).find(f => f.id_utilizador == id);
    return plantas_utilizador ? plantas_utilizador.plantas : [];
}

//função que carrega as dicas
function carregaDicas(id){
    descarregaDicas();

    const dicas_planta = (JSON.parse(localStorage.getItem("dicas")) || []).filter(d => d.id_planta == id); //vai buscar as dicas desta planta
    const planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id); //vai buscar a planta associada a estas dicas
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar os utilizadores

    const dialog_dicas = document.getElementById(DIALOG_IDEIAS);
    const divInfosPlanta = document.createElement("div");

    const planta_p = document.createElement("p");
    const especie_p = document.createElement("p");
    planta_p.textContent = planta.nome;
    especie_p.textContent = "Espécie: " + planta.especie;

    divInfosPlanta.appendChild(planta_p);
    divInfosPlanta.appendChild(especie_p);

    const divDicas = document.createElement("div");
    
    for(let i = 0; i < dicas_planta.length; i++){
        const divDica = document.createElement("div");
        const nome_utilizador = document.createElement("p");
        nome_utilizador.textContent = utilizadores.find(u => u.id == dicas_planta[i].id_utilizador).nome;
        const conteudo = document.createElement("p");
        conteudo.textContent = dicas_planta[i].conteudo;

        divDica.appendChild(nome_utilizador);
        divDica.appendChild(conteudo);
        divDicas.appendChild(divDica);
    }

    const input = document.createElement("input");
    input.id = TXT_DICA;
    const button = document.createElement("button");
    button.classList.add("btn_enviar");
    button.textContent = "Enviar";
    button.addEventListener("click", function(){
        adicionarDica(id);
    });

    dialog_dicas.appendChild(divInfosPlanta);
    dialog_dicas.appendChild(divDicas);
    dialog_dicas.appendChild(input);
    dialog_dicas.appendChild(button);
    dialog_dicas.showModal();
}

//função que fecha a dialog das dicas
function descarregaDicas(){
    const dialog = document.getElementById(DIALOG_IDEIAS);   
    let ultimoFilho = dialog.lastElementChild;

    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }

    dialog.close();
}

//função que adiciona uma "dica" às plantas
function adicionarDica(id_planta){
    const texto = document.getElementById(TXT_DICA).value;

    if(texto.trim() != ""){
        const dicas = JSON.parse(localStorage.getItem("dicas")) || []

        const user_atual = JSON.parse(localStorage.getItem("user_atual"));

        const id = dicas.length > 0 ? dicas[dicas.length - 1].id + 1 : 0;
        const dica = new Dica(id, user_atual.id, id_planta, texto);
        dicas.push(dica);

        localStorage.setItem("dicas", JSON.stringify(dicas));

        carregaDicas(id_planta);
    }
}

//Função responsável por mostrar um dado post
function verComentarios(id){
    const dialog = document.getElementById(DIALOG_VER_POST);
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar a lista de utilizadores ao localhost

    let publicaco_atual = publicacoes.find(p => p.id == id); //encontra a publicação atual

    const divPost = document.createElement("div");

    const user = document.createElement("p");
    user.textContent = utilizadores.find(u => u.id == publicaco_atual.id_utilizador).nome; //atribui o nome do utilizador
    const titulo = document.createElement("p");
    titulo.textContent = publicaco_atual.titulo;
    const conteudo = document.createElement("p");
    conteudo.textContent = publicaco_atual.conteudo;
    especie_p.textContent = "Espécie: " + planta.especie;

    //estrutura de mostrar o post
    divPost.appendChild(user);
    divPost.appendChild(titulo);
    divPost.appendChild(conteudo);

    const divComentarios = document.createElement("div");

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios
    //vai buscar os comentários deste post
    let comentarios_post = comentarios.filter(c => c.id_publicacao == publicaco_atual.id);

    for(let i = 0; i < comentarios_post.length; i++){
        const user = utilizadores.find(u => u.id == comentarios_post[i].id_utilizador);

        const divComentario = document.createElement("div");
        divComentario.classList.add("comentario");
        const spanUser = document.createElement("span");
        spanUser.textContent = user.nome;
        const imgUser = document.createElement("img");
        imgUser.src = "../Imagens/ImagemPerfil/" + user.foto + ".jpg";
        const comentario = document.createElement("p");
        comentario.textContent = comentarios_post[i].conteudo;

        divComentario.appendChild(spanUser);
        divComentario.appendChild(comentario);
        divComentarios.appendChild(divComentario);
    }

    const txtComentario = document.createElement("input");
    txtComentario.type = "text";
    txtComentario.id = TXT_COMENTARIO;
    const btnEnviarComentario = document.createElement("button");
    btnEnviarComentario.textContent = "Enviar comentário";
    btnEnviarComentario.addEventListener("click", function(){
        enviarComentario(publicaco_atual.id)
    });
    
    //botão de fechar
    const btnFechar = document.createElement("button");
    btnFechar.textContent = "Voltar";
    btnFechar.addEventListener("click", fechaDialogVerPost);

    divComentarios.appendChild(txtComentario);
    divComentarios.appendChild(btnEnviarComentario);
    divComentarios.appendChild(btnFechar);

    dialog.appendChild(divPost);
    dialog.appendChild(divComentarios);
    dialog.showModal();
}

//Função responsável por enviar comentário
function enviarComentario(id_post){
    let texto = document.getElementById(TXT_COMENTARIO).value;
    
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios
    let id = comentarios.length > 0 ? comentarios[comentarios.length - 1].id + 1 : 0; //cálculo do id

    let comentario = new Comentario(id, user_atual.id, id_post, texto);
    comentarios.push(comentario); //adiciona o novo comentário à lista
    localStorage.setItem("comentarios", JSON.stringify(comentarios)); //salva no localstorage

    fechaDialogVerPost();
    destroiFeed();
    carregarPublicacoes();
    verComentarios(id_post);
}

//Função que fecha a dialog
function fechaDialogVerPost(){
    const dialog = document.getElementById(DIALOG_VER_POST);
    let ultimoFilho = dialog.lastElementChild;

    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }
    dialog.close();
}

//Função que dá like
function like(id_post){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let index = relacoes_like_dislike.findIndex(rld => rld.id_utilizador == user_atual.id && rld.id_publicacao == id_post);

    if(index != -1){
        if(relacoes_like_dislike[index].like == false){
            relacoes_like_dislike[index].like = true;
            relacoes_like_dislike[index].dislike = false;
        }
        else{
            relacoes_like_dislike[index].like = false;
        }
    }
    else{
        let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;
        let nova_relacao = new Like_Dislike(id, user_atual.id, id_post, true, false);
        relacoes_like_dislike.push(nova_relacao);
    }

    localStorage.setItem("relacoes_like_dislike", JSON.stringify(relacoes_like_dislike));

    destroiFeed();
    carregarPublicacoes();
}

//Função que dá like
function dislike(id_post){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let index = relacoes_like_dislike.findIndex(rld => rld.id_utilizador == user_atual.id && rld.id_publicacao == id_post);

    console.log(index);

    if(index != -1){
        if(relacoes_like_dislike[index].dislike == false){
            relacoes_like_dislike[index].dislike = true;
            relacoes_like_dislike[index].like = false;
        }
        else{
            relacoes_like_dislike[index].dislike = false;
        }
    }
    else{
        let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;
        let nova_relacao = new Like_Dislike(id, user_atual.id, id_post, false, true);
        relacoes_like_dislike.push(nova_relacao);
    }

    localStorage.setItem("relacoes_like_dislike", JSON.stringify(relacoes_like_dislike));

    destroiFeed();
    carregarPublicacoes();
}


//Função que carrega as publicações no feed pessoal
function destroiFeed(){
    let feed = document.getElementById(POSTS_PESSOAIS);
    let ultimoFilho = feed.lastElementChild;

    while(ultimoFilho){
        feed.removeChild(ultimoFilho);
        ultimoFilho = feed.lastElementChild;
    }
}

//Função que verifica o botão de seguir
function verificaBotaoSeguir(){
    const btnSeguir = document.getElementById(BTN_SEGUIR);
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    const seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    let id = JSON.parse(localStorage.getItem("perfil_pesquisado"));

    if(seguidores.find(s => s.id_seguido === id && s.id_seguidor === user_atual.id)){
        btnSeguir.textContent = "Deixar de seguir"
        btnSeguir.removeEventListener('click', segueUtilizador);
        btnSeguir.addEventListener('click', deixaDeSeguirUtilizador);
    }
    else{
        btnSeguir.textContent = "Seguir"
        btnSeguir.removeEventListener('click', deixaDeSeguirUtilizador);
        btnSeguir.addEventListener('click', segueUtilizador);
    }
} 

//Função que faz o utilizador atual seguir o outro
function segueUtilizador(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];

    const id_seguido = JSON.parse(localStorage.getItem("perfil_pesquisado"));

    let id = seguidores.length > 0 ? seguidores[seguidores.length - 1].id + 1 : 0;
    let seguidor = new Seguidor(id, id_seguido, user_atual.id);
    seguidores.push(seguidor);
    localStorage.setItem("seguidores", JSON.stringify(seguidores)); //guarda no localstorage

    verificaBotaoSeguir();
}

//Função que faz o utilizador parar de seguir o outro
function deixaDeSeguirUtilizador(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    const id_seguido = JSON.parse(localStorage.getItem("perfil_pesquisado"));

    seguidores = seguidores.filter(s => !(s.id_seguido == id_seguido && s.id_seguidor == user_atual.id));
    localStorage.setItem("seguidores", JSON.stringify(seguidores)); //guarda no localstorage

    verificaBotaoSeguir();
}
