//Script responsável pelas informações do perfil

"use strict";

import { Publicacao } from "../Modelos/Publicacao.js";
import { Comentario } from "../Modelos/Comentario.js";
import { Like_Dislike } from "../Modelos/Like_Dislike.js";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";
const BTN_EDITAR_CONTA = "btn_editar_conta";
const DIALOG_EDITAR_CONTA = "dialog_editar_conta";
const FORM_EDITAR_CONTA = "form_editar_conta";
const TXT_EDITAR = "nome_utilizador";
const DIV_IMAGENS = "imagens_editar";
const SPAN_SEGUIDOS = "spn_seguidos";
const SPAN_SEGUIDORES = "spn_seguidores";
const DIALOG_ELIMINAR_PUBLICACAO = "dialog_eliminar_publicacao";
const BTN_APAGAR_PUBLICACAO = "btnApagar";
const BTN_CANCELAR = "btnCancelar";
const BTN_GERIR_FAVORITOS = "btn_gerir_favoritos";
const DIALOG_GERIR_FAVORITOS = "dialog_gerir_favoritos";
const DIV_FAVORITOS = "div_favoritos";
const DIALOG_ERRO = "dialog_erro";
const P_ERRO = "p_erro";
const BTN_FECHAR = "btn_fechar";
const DIV_PLANTAS_PROPRIO = "plantas_proprio";
const DIALOG_IDEIAS = "dialog_dicas"
const DIALOG_VER_POST = "dialog_verpost";
const TXT_COMENTARIO = "txt_comentario";

let imagemSelecionada;

document.addEventListener("DOMContentLoaded", function(){
    localStorage.setItem("mensagem_enviada", false); //renicia a variável

    carregaPublicacoesFeed();
    carregaPerfilUtilizador();
    document.getElementById(BTN_EDITAR_CONTA).addEventListener("click", abrirDialogEditar)
    document.getElementById(FORM_EDITAR_CONTA).addEventListener("submit", editarConta);
    document.getElementById(BTN_GERIR_FAVORITOS).addEventListener("click", abrirDialogGerirPlantas);
    document.getElementById(BTN_FECHAR).addEventListener("click", fechaDialogErro);
});

//Função que carrega as publicações no feed pessoal
function carregaPublicacoesFeed(){
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador == user_atual.id); //filtra as publicações através do utilizador atual

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios

    let feed = document.getElementById(POSTS_PESSOAIS);
    for (let i = 0; i < publicacoes_pessoais.length; i++) {
        const post = document.createElement("div");
        post.classList.add("post");
        // Título
        const titulo = document.createElement("h4");
        titulo.classList.add("header_post");
        titulo.textContent = publicacoes_pessoais[i].titulo;
        const divText = document.createElement("div");
        // Conteúdo
        const conteudo = document.createElement("p");
        conteudo.textContent = publicacoes_pessoais[i].conteudo;
        divText.appendChild(conteudo);
        divText.classList.add("texto_p");
    
        // Botões
        const btns = document.createElement("div");
        btns.classList.add("btns");
        const btn = document.createElement("div");
        btn.classList.add("btn");

        const btnApagarPost = document.createElement("button");
        btnApagarPost.textContent = "Eliminar";
        btnApagarPost.addEventListener("click", function() {
            apagarPublicacaoDialog(publicacoes_pessoais[i].id);
        });


        let count_like = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes_pessoais[i].id && rld.like).length;
        let count_dislike = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes_pessoais[i].id && rld.dislike).length;
        let count_comentario = comentarios.filter(c => c.id_publicacao == publicacoes_pessoais[i].id).length;


        btns.innerHTML = "";
        

        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes_pessoais[i].id && rld.like && rld.id_utilizador == user_atual.id)){
            btns.innerHTML += `<button class="like_btn active"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }
        else{
            btns.innerHTML += `<button class="like_btn"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }

        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes_pessoais[i].id && rld.dislike && rld.id_utilizador == user_atual.id)){
            btns.innerHTML += `<button class="dislike_btn active"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }
        else{
            btns.innerHTML += `<button class="dislike_btn"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }

        btns.innerHTML += `<button class="comentarios_btn"><img src="../Imagens/Icons/comentarios.svg"></button> ${count_comentario}`;


        btns.querySelector(".like_btn").addEventListener("click", function(){
            like(publicacoes_pessoais[i].id);
        });
        btns.querySelector(".dislike_btn").addEventListener("click", function(){
            dislike(publicacoes_pessoais[i].id);
        });
        btns.querySelector(".comentarios_btn").addEventListener("click", function(){
            verComentarios(publicacoes_pessoais[i].id);
        });

        btn.appendChild(btnApagarPost);

        // Montagem do post
        post.appendChild(titulo);
        post.appendChild(divText);
        post.appendChild(btns);
        post.appendChild(btn);

        feed.appendChild(post);
    }
}

//Função responsável por carregar o perfil do utilizador
function carregaPerfilUtilizador(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    //contagem dos seguidores e dos seguidos
    let seguidores_count = seguidores.filter(s => s.id_seguido == user_atual.id).length; 
    let seguidos_count = seguidores.filter(s => s.id_seguidor == user_atual.id).length;


    document.getElementById(NOME_PERFIL).textContent = user_atual.nome;
    document.getElementById(IMG_PERFIL).src = "../Imagens/ImagemPerfil/" + user_atual.foto + ".jpg"; //coloca a imagem no perfil
    document.getElementById(SPAN_SEGUIDORES).textContent = seguidores_count;
    document.getElementById(SPAN_SEGUIDOS).textContent = seguidos_count;

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador == user_atual.id); //filtra as publicações através do utilizador atual
    document.getElementById(NUMERO_POSTS).textContent = "Publicações: " + publicacoes_pessoais.length;

    carregaPlantasUtilizador();
}

//Função responsável por abrir a dialog de editar o perfil
function abrirDialogEditar(){
    const dialog = document.getElementById(DIALOG_EDITAR_CONTA);
    adicionaBotaoFechar(dialog);
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //vai buscar o utilizador atual

    document.getElementById(TXT_EDITAR).value = user_atual.nome;

    const imagensDiv = document.getElementById(DIV_IMAGENS);
    imagensDiv.innerHTML = ""; // limpar imagens antigas

    for (let i = 1; i <= 11; i++) {
        const img = document.createElement("img");
        img.src = `../Imagens/ImagemPerfil/imagemPerfil${i}.jpg`;
        img.id = `imagemPerfil${i}`;
        img.classList.add("img_pfp");

        imagensDiv.appendChild(img);
    }

    const imagens = imagensDiv.querySelectorAll("img");

    imagens.forEach(img => {
        img.addEventListener("click", function () {
            imagens.forEach(i => i.classList.remove("selecionada"));
            img.classList.add("selecionada");
            imagemSelecionada = img.id;
        });

        // selecionar a imagem atual do utilizador
        if (img.id === user_atual.foto) {
            img.classList.add("selecionada");
            imagemSelecionada = img.id;
        }
    });

    dialog.showModal();
}

//função responsável por editar informações da conta do utilizador
function editarConta(){
    let dialog = document.getElementById(DIALOG_EDITAR_CONTA);

    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar a lista de utilizadores ao localhost
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //vai buscar o utilizador atual

    let index = utilizadores.findIndex(u => u.id == user_atual.id);
    utilizadores[index].nome = document.getElementById(TXT_EDITAR).value;
    utilizadores[index].foto = imagemSelecionada;
    
    localStorage.setItem("utilizadores", JSON.stringify(utilizadores)); //guarda na lista de utilizadores
    localStorage.setItem("user_atual", JSON.stringify(utilizadores[index])); //define o utilizador com sessão iniciada
    
    dialog.close();
}

//função responsável por eliminar as informações de uma publicação
function apagarPublicacaoDialog(id){
    const dialog = document.getElementById(DIALOG_ELIMINAR_PUBLICACAO);
    const btnApagar = document.getElementById(BTN_APAGAR_PUBLICACAO);
    const btnCancelar = document.getElementById(BTN_CANCELAR);

    btnApagar.addEventListener("click", function(){
        apagarPublicacao(id);
    });
    btnCancelar.addEventListener("click", cancelarEliminar);

    dialog.showModal();
}

//função responsável por eliminar a publicação
function apagarPublicacao(id){
    substituiBotoes();
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));
    publicacoes.splice(id, 1);
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
    document.getElementById(DIALOG_ELIMINAR_PUBLICACAO).close();
    
    location.reload(); //atualiza a página
}

//função responsável por fechar a dialog
function cancelarEliminar(){
    substituiBotoes();
    document.getElementById(DIALOG_ELIMINAR_PUBLICACAO).close();
}

//função responsável por substituir os botões
function substituiBotoes(){
    //muda o botão de apagar
    const btnApagar = document.getElementById(BTN_APAGAR_PUBLICACAO);
    const novoBtn = btnApagar.cloneNode(true);
    btnApagar.parentNode.replaceChild(novoBtn, btnApagar);

    //muda o botão de cancelar
    const btnCancelar = document.getElementById(BTN_CANCELAR);
    const novoBtn2 = btnApagar.cloneNode(true);
    btnCancelar.parentNode.replaceChild(novoBtn2, btnCancelar);
}

//função abrir dialog para adicionar plantas aos favoritos
function abrirDialogGerirPlantas(){
    fechaDialogGerirPlantas();
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let plantas_user = (JSON.parse(localStorage.getItem("plantas")) || []).filter(p => p.id_utilizador == user_atual.id);
    const dialog = document.getElementById(DIALOG_GERIR_FAVORITOS);
    adicionaBotaoFechar(dialog);
    const div_favoritos = document.getElementById(DIV_FAVORITOS);

    if(plantas_user.length > 0){
        div_favoritos.innerHTML = "";
        const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
            
        for (let i = 0; i < plantas_user.length; i++) {
            const planta = plantas_user[i];
            const div = document.createElement("div");
            const fotoPlanta = document.createElement("img");
            fotoPlanta.src = `../Imagens/Plantas/${planta.foto}`;

            const info = document.createElement("div");
            info.classList.add("info-planta");

            const nomePlanta = document.createElement("span");
            nomePlanta.textContent = "Nome: " + planta.nome;

            const especiePlanta = document.createElement("span");
            especiePlanta.textContent = "Espécie: " + planta.especie;

            const btnFavorito = document.createElement("button");

            const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
            const isFavorita = favoritos.find(f => f.id_utilizador == user_atual.id)?.plantas.some(p => p.id == planta.id);

            if (isFavorita) {
                btnFavorito.textContent = "Favorita";
                btnFavorito.disabled = true;

                const btnRemover = document.createElement("button");
                btnRemover.textContent = "Remover dos Favoritos";
                btnRemover.addEventListener("click", function() {
                    removeDosFavoritos(planta.id);
                });
                info.appendChild(btnRemover);
            } else {
                btnFavorito.textContent = "Adicionar aos Favoritos";
                btnFavorito.addEventListener("click", function() {
                    colocaNosFavoritos(planta.id);
                });
            }

            info.appendChild(nomePlanta);
            info.appendChild(especiePlanta);
            info.appendChild(btnFavorito);
            div.appendChild(fotoPlanta);
            div.appendChild(info);
            div_favoritos.appendChild(div);
        }
    }   
    else{
        const p = document.createElement("p");
        p.textContent = "Não tem nenhuma planta adicionada no momento. Adicione primeiro uma planta."
        const button = document.createElement("button");
        button.textContent = "Ir para o meu jardim";
        button.addEventListener("click", function(){
            window.location.href = "../Paginas/meu_jardim.html";
        })

        div_favoritos.appendChild(p);
        div_favoritos.appendChild(button);
    }
    document.getElementById(DIALOG_GERIR_FAVORITOS).showModal();
}

//função que fecha a dialog de gerir favoritos
function fechaDialogGerirPlantas(){
    const div_favoritos = document.getElementById(DIV_FAVORITOS);

    let ultimoFilho = div_favoritos.lastElementChild;

    while(ultimoFilho){
        div_favoritos.removeChild(ultimoFilho);
        ultimoFilho = div_favoritos.lastElementChild;
    }

    document.getElementById(DIALOG_GERIR_FAVORITOS).close();
}

//função que coloca uma planta nos favoritos
function colocaNosFavoritos(id){
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id); 

    let favorito_user = favoritos.find(f => f.id_utilizador == user_atual.id); //vai buscar a entrada
    if(!favorito_user){
        favoritos.push({"id_utilizador" : user_atual.id, "plantas": []}); //cria a nova entrada caso não exista
    }

    favoritos.find(f => f.id_utilizador == user_atual.id).plantas.push(planta);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    fechaDialogGerirPlantas();
    carregaPlantasUtilizador();
    abrirDialogGerirPlantas();
}

//função que remove uma planta dos favoritos
function removeDosFavoritos(id){
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let id_remover =  favoritos.find(f => f.id_utilizador == user_atual.id).plantas.findIndex(p => p.id == id);

    console.log(id_remover);

    favoritos.find(f => f.id_utilizador == user_atual.id).plantas.splice(id_remover, 1);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    fechaDialogGerirPlantas();
    carregaPlantasUtilizador();
    abrirDialogGerirPlantas();
}

//função que abre uma dialog de erro
function abreDialogErro(erro){
    document.getElementById(P_ERRO).textContent = erro;
    document.getElementById(DIALOG_ERRO).showModal();
}

//função que fecha a dialog de erro
function fechaDialogErro(){
    document.getElementById(DIALOG_ERRO).close();
}

//função que carrega as plantas favoritas do utilizador
function carregaPlantasUtilizador(){
    descarregaPlantasUtilizador();

    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let plantas_favoritas = (JSON.parse(localStorage.getItem("favoritos")) || []).find(f => f.id_utilizador == user_atual.id);
    let plantas = (JSON.parse(localStorage.getItem("plantas")) || [])

    if(plantas_favoritas){
        plantas_favoritas = plantas_favoritas.plantas;
        const div_plantas = document.getElementById(DIV_PLANTAS_PROPRIO);

        //vai percorrer as plantas do outro utilizador
        for(let i = 0; i < plantas_favoritas.length; i++){
            let planta = plantas.find(p => p.id == plantas_favoritas[i].id);

            const div = document.createElement("div");
            div.classList.add("plantas_utilizador");
            const nome = document.createElement("p");
            nome.textContent = planta.nome;
            const img = document.createElement("img");
            img.src = `../Imagens/Plantas/${planta.foto}`;
            const btnIdeias = document.createElement("button");
            btnIdeias.textContent = "Ideias";
            btnIdeias.addEventListener("click", function(){
                carregaIdeias(plantas_favoritas[i].id);
            });

            div.appendChild(nome);
            div.appendChild(img);
            div.appendChild(btnIdeias);
            div_plantas.appendChild(div);
        }
    }
}

//função que retira as plantas
function descarregaPlantasUtilizador(){
    const div_plantas = document.getElementById(DIV_PLANTAS_PROPRIO);
    
    let ultimoFilho = div_plantas.lastElementChild;

    while(ultimoFilho){
        div_plantas.removeChild(ultimoFilho);
        ultimoFilho = div_plantas.lastElementChild;
    }
}

function carregaIdeias(id){
    descarregaDicas();

    const dicas_planta = (JSON.parse(localStorage.getItem("dicas")) || []).filter(d => d.id_planta == id); //vai buscar as dicas desta planta
    const planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id); //vai buscar a planta associada a estas dicas
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar os utilizadores

    const dialog_dicas = document.getElementById(DIALOG_IDEIAS);

    dialog_dicas.classList.add("dicas");
    const divInfosPlanta = document.createElement("div");

    adicionaBotaoFechar(dialog_dicas);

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

    dialog_dicas.appendChild(divInfosPlanta);
    dialog_dicas.appendChild(divDicas);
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


function adicionaBotaoFechar(dialog) {
    if(dialog.querySelector(".dialog-fechar")) return;

    const btnFechar = document.createElement("button");
    btnFechar.textContent = "×"; // Símbolo de X
    btnFechar.classList.add("dialog-fechar");
    btnFechar.addEventListener("click", () => dialog.close());

    dialog.appendChild(btnFechar);
}

//Função responsável por mostrar um dado post
function verComentarios(id){
    const dialog = document.getElementById(DIALOG_VER_POST);
    dialog.innerHTML = "";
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
    carregaPublicacoesFeed();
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
    carregaPublicacoesFeed();
}

//Função que dá like
function dislike(id_post){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let index = relacoes_like_dislike.findIndex(rld => rld.id_utilizador == user_atual.id && rld.id_publicacao == id_post);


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
    carregaPublicacoesFeed();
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