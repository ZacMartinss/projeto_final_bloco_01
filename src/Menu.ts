import readlinesync = require("readline-sync");
import { colors } from "./util/Colors";

export function main() {

    let opcao: number;

    while (true) {

        console.log(colors.bg.black, colors.fg.yellow,
            "*****************************************************");
        console.log("                                                     ");
        console.log("                   PET HOUSE BRASIL                  ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar Produto                    ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Atualizar Produto                    ");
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
                console.log(colors.fg.whitestrong,
                    "\n\nAdicionando novo produto...\n\n",
                    colors.reset);
                keyPress();
                break;

            case 2:
                console.log(colors.fg.whitestrong,
                    "\n\nListando todos os produtos...\n\n",
                    colors.reset);
                keyPress();
                break;

            case 3:
                console.log(colors.fg.whitestrong,
                    "\n\nAtualizando produto...\n\n",
                    colors.reset);
                keyPress();
                break;

            case 4:
                console.log(colors.fg.whitestrong,
                    "\n\nRemovendo produto...\n\n",
                    colors.reset);
                keyPress();
                break;

            case 5:
                console.log(colors.fg.whitestrong,
                    "\n\nSobre o Projeto\n\n",
                    colors.reset);
                sobre();
                keyPress();
                break;

            default:
                console.log(colors.fg.redstrong,
                    "\nOpção inválida!\n",
                    colors.reset);
                keyPress();
                break;
        }
    }
}

/* Função com os dados da pessoa desenvolvedora */
function sobre(): void {
    console.log("*****************************************************");
    console.log("Projeto Desenvolvido por: Isaac Martins");
    console.log("Generation Brasil - isaacm@genstudents.org");
    console.log("GitHub: https://github.com/ZacMartinss/projeto_final_bloco_01");
    console.log("*****************************************************");
}

/* Pausa o sistema */
function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione ENTER para continuar...");
    readlinesync.prompt();
}

main();
