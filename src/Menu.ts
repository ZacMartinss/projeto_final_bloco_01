import readlinesync = require("readline-sync");
import { colors } from "./util/Colors";
import { Produto } from "./model/Produto";
import { ProdutoPet } from "./model/ProdutoPet";
import { ProdutoController } from "./controller/ProdutoController";

export function main() {

    let opcao: number;
    const controller = new ProdutoController(); 

    while (true) {

        console.log(colors.bg.black, colors.fg.yellow,
            "*****************************************************");
        console.log("                                                     ");
        console.log("                   PET HOUSE BRASIL                  ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar Produto (PET)              ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Atualizar Produto (PET)              ");
        console.log("            4 - Remover Produto                      ");
        console.log("            5 - Sobre                                ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ",
            colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao === 0) {
            console.log(colors.fg.greenstrong,
                "\nPet House Brasil - Cuidando do seu pet com amor!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {

            
            case 1:
                console.clear();
                console.log(colors.fg.whitestrong, "\n\nCadastrar Produto PET\n", colors.reset);

                const nome = readlinesync.question("Nome do produto: ");
                const preco = readlinesync.questionFloat("Preço (R$): ");

                const especie = readlinesync.question("Espécie (Cachorro, Gato, etc): ");

                
                const novoProduto = new ProdutoPet(0, nome, preco, especie);

                controller.cadastrar(novoProduto);

                console.log(colors.fg.green, "\nProduto cadastrado com sucesso!", colors.reset);
                keyPress();
                break;


            
            case 2:
                console.log(colors.fg.whitestrong, "\n\nLista de Produtos\n", colors.reset);
                controller.listarTodos();
                keyPress();
                break;


            
            case 3:
                console.log(colors.fg.whitestrong, "\n\nAtualizar Produto PET\n", colors.reset);

                const idAtualizar = readlinesync.questionInt("ID do produto: ");

                const p = controller.procurarPorId(idAtualizar);

                if (p == null) {
                    console.log(colors.fg.red, "\nProduto não encontrado!", colors.reset);
                    keyPress();
                    break;
                }

                const novoNome = readlinesync.question("Novo nome: ");
                const novoPreco = readlinesync.questionFloat("Novo preço (R$): ");
                const novaEspecie = readlinesync.question("Nova espécie: ");

                const atualizado = new ProdutoPet(idAtualizar, novoNome, novoPreco, novaEspecie);

                controller.atualizar(atualizado);

                console.log(colors.fg.green, "\nProduto atualizado com sucesso!", colors.reset);
                keyPress();
                break;


            
            case 4:
                console.log(colors.fg.whitestrong, "\n\nRemover Produto\n", colors.reset);
                const idDel = readlinesync.questionInt("ID do produto: ");

                controller.deletar(idDel);

                console.log(colors.fg.green, "\nProduto removido com sucesso!", colors.reset);
                keyPress();
                break;


            
            case 5:
                console.log(colors.fg.whitestrong, "\n\nSobre o Projeto\n", colors.reset);
                sobre();
                keyPress();
                break;


            
            default:
                console.log(colors.fg.redstrong, "\nOpção inválida!\n", colors.reset);
                keyPress();
                break;
        }
    }
}



function sobre(): void {
    console.log("*****************************************************");
    console.log("Projeto Desenvolvido por: Isaac Martins");
    console.log("PET HOUSE BRASIL – Sistema de Produtos PET");
    console.log("Generation Brasil - isaacm@genstudents.org");
    console.log("GitHub: https://github.com/ZacMartinss/projeto_final_bloco_01");
    console.log("*****************************************************");
}


function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione ENTER para continuar...");
    readlinesync.prompt();
}

main();
