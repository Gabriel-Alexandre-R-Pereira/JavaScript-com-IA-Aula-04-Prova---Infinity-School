const listaCompras = [];
let escolhaUsuario;

do {
    escolhaUsuario = Number(prompt(`Boas Vindas a sua Lista de Compras!
    O que deseja fazer:
    Digite "1" para adicionar um item.
    Digite "2" para remover um item.
    Digite "3" para substituir um item.
    Digite "4" para exibir todos os itens.
    Digite qualquer outra coisa para fechar.`));

    switch (escolhaUsuario) {
        case 1:
            const novoItem = prompt("Digite o item que deseja adicionar a sua Lista de Compras.");
            
            listaCompras.push(novoItem);
            
            const indiceNovoItem = listaCompras.indexOf(novoItem) + 1;
            
            alert(`Adicionando ${indiceNovoItem}. ${novoItem} à sua Lista de Compras.`);
            break;
        
        case 2:
            const indiceItemRemovido = Number(prompt("Digite o indice do item que deseja remover.")) - 1;

            if (listaCompras[indiceItemRemovido] === undefined) {
                alert("Item não encontrado em sua Lista de Compras para ser removido.");
            } else {
                alert(`Removendo ${indiceItemRemovido + 1}. ${listaCompras[indiceItemRemovido]} de sua Lista de Compras.`);
                
                listaCompras.splice(indiceItemRemovido, 1);   
            }
            break;
        
        case 3:
            const indiceItemSubstituido = Number(prompt("Digite o indice do item que deseja substituir.")) - 1;

            if (listaCompras[indiceItemSubstituido] === undefined) {
                alert("Item não encontrado em sua Lista de Compras para ser substituido.");
            } else {
                const itemSubstituto = prompt(`Digite o nome do item que irá substituir ${indiceItemSubstituido + 1}. ${listaCompras[indiceItemSubstituido]}.`);
                listaCompras.splice(indiceItemSubstituido, 1, itemSubstituto);
                
                alert("Sua Lista de Compras foi Atualizada.");   
            }
            break;

        case 4:
            if (listaCompras.length === 0) {
                alert("Sua Lista de Compras ainda não possui nenhum item.");
            } else {
                alert("Exibindo cada item de sua Lista de Compras.");
            
                for(const itemListaCompras of listaCompras) {
                    alert(`${listaCompras.indexOf(itemListaCompras) + 1}. ${itemListaCompras}`);
                }
                
                alert("Fim de sua Lista de Compras.");
            }
            break;
    }
} while ((escolhaUsuario === 1) || (escolhaUsuario === 2) || (escolhaUsuario === 3) || (escolhaUsuario === 4))

alert("Fechando sua Lista de Compras.");