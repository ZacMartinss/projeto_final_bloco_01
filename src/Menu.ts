import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                PET HOUSE BRASIL                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar Produto                    ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Atualizar Produto                    ");
        console.log("            4 - Remover Produto                      ");
        console.log("            5 - Sobre                                ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 0) {
            console.log("\nPet House Brasil - Cuidando do seu pet com amor!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nAdicionar Produto\n\n");
                break;

            case 2:
                console.log("\n\nListar Produtos\n\n");
                break;

            case 3:
                console.log("\n\nAtualizar Produto\n\n");
                break;

            case 4:
                console.log("\n\nRemover Produto\n\n");
                break;

            case 5:
                sobre();
                break;

            default:
                console.log("\nOpção Inválida!\n");
                break;
        }
    }

}


export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Isaac Martins");
    console.log("Generation Brasil - isaacm@genstudents.org");
    console.log("GitHub: https://github.com/ZacMartinss/projeto_final_bloco_01");
    console.log("*****************************************************");
}

main();


