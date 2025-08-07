//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let listaNomes = [];

/*Tarefas específicas:
.Capturar o valor do campo de entrada: Utilize document.getElementById ou 
document.querySelector para obter o texto inserido pelo usuário.
.Validar a entrada: Implemente uma validação para garantir que o campo não esteja vazio.
.Se estiver vazio, exiba um alerta com a mensagem de erro: "Por favor, insira um nome."
.Atualizar o array de amigos: Se o valor for válido, adicione-o ao array que armazena os 
nomes dos amigos usando o método .push().

Limpar o campo de entrada: Após adicionar o nome, redefina o campo de texto para uma 
string vazia.
*/
function validarNome(nome){
    if (nome == ''){
        alert('Por favor, insira um nome.');
        return false;
    } else if (nome.length < 2) {
        alert('Por favor, digite um nome válido');
        return false;
    } else if (listaNomes.includes(nome)) {
        alert('Nome já existente na lista de amigos');
        return false;
    }
    return true;
}

function adicionarAmigo(){
    let nome = document.querySelector('input').value.toUpperCase();
    if (validarNome(nome)){
        listaNomes.push(nome);
        console.log(listaNomes);
        limparCampo();
        atualizaListaPagina();
    }
}

function limparCampo() {
    nome = document.querySelector('input');
    nome.value = '';
}

/*
Tarefas específicas:
.Obter o elemento da lista: Utilize document.getElementById() ou document.querySelector() para selecionar a lista onde os amigos serão exibidos.
.Limpar a lista existente: Defina lista.innerHTML = "" para garantir que não haja duplicados ao atualizar.
.Percorrer o array: Use um loop for para percorrer o array amigos e criar elementos de lista (<li>) para cada nome.
.Adicionar elementos à lista: Para cada amigo, crie um novo elemento de lista.
*/
function atualizaListaPagina() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    for (let i = 0; i < listaNomes.length; i++) {
        const item = document.createElement("li");
        item.textContent = listaNomes[i];
        lista.appendChild(item);
    }    
}

/*Tarefas específicas:
.Validar que há amigos disponíveis: Antes de sortear, verificar se o array amigos não está vazio.
.Gerar um índice aleatório: Usar Math.random() e Math.floor() para selecionar um índice aleatório do array.
.Obter o nome sorteado: Utilizar o índice aleatório para acessar o nome correspondente no array.
.Mostrar o resultado: Atualizar o conteúdo do elemento de resultado usando document.getElementById() e innerHTML para exibir o amigo sorteado.
*/

function sortearAmigo(){
    if (listaNomes.length > 0){
        let indice = Math.floor(Math.random() * listaNomes.length);
        let resultado = document.getElementById('resultado');
        resultado.innerHTML = listaNomes[indice];
    }
    else {
        alert('Adicione ao menos um amigo à lista.')
    }
}


function Reiniciar(){
    listaNomes = [];
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    limparCampo();
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
}