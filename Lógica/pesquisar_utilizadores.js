//Script responsável pela lógica de pesquisar o utilizador

/* IDs dos elementos do HTML */
const PESQUISA_UTILIZADOR = "pesquisa_utilizador";
const SECTION_UTILIZADORES = "section_utilizadores";

/* Eventos */ 
document.getElementById(PESQUISA_UTILIZADOR).addEventListener("change", pesquisa_utilizador)
document.getElementById(PESQUISA_UTILIZADOR).addEventListener("input", pesquisa_utilizador);


//Função que mostra os utilizadores
function mostra_utilizadores(utilizadores_pesquisar){
    retira_utilizadores();
    
    const section_utilizadores = document.getElementById(SECTION_UTILIZADORES);
    
    for(let i = 0; i < utilizadores_pesquisar.length; i++){
        const div_utilizador = document.createElement("div");
        const div_clickavel = document.createElement("div");
        div_utilizador.classList.add("utilizador_pesquisa");
        const nome = document.createElement("span");
        nome.textContent = utilizadores_pesquisar[i].nome;
        const img = document.createElement("img");
        img.src = "../Imagens/ImagemPerfil/" + utilizadores_pesquisar[i].foto + ".jpg";
        const btnSeguir = document.createElement("button");
        btnSeguir.textContent = "Seguir";

        div_clickavel.appendChild(img);
        div_clickavel.appendChild(nome);
        div_utilizador.appendChild(div_clickavel);
        div_utilizador.appendChild(btnSeguir);
        section_utilizadores.appendChild(div_utilizador);
    }
    
}

//Função que pesquisa o utilizador
function pesquisa_utilizador(){
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores"));
    let nome_pesquisar = document.getElementById(PESQUISA_UTILIZADOR).value;

    if(nome_pesquisar == ""){
        retira_utilizadores();
    }
    else{
        const filtrado = utilizadores.filter(u => {
            const matchNome = u.nome.toLowerCase().includes(nome_pesquisar);
            return matchNome;
        });
        mostra_utilizadores(filtrado); //chama a função de mostrar utilizadores
    }

}

//Função que retira os utilizadores da pesquisa
function retira_utilizadores(){
    let section_utilizadores = document.getElementById(SECTION_UTILIZADORES);

    let ultimoFilho = section_utilizadores.lastElementChild;
    while(ultimoFilho){
        section_utilizadores.removeChild(ultimoFilho);
        ultimoFilho = section_utilizadores.lastElementChild;
    }
}