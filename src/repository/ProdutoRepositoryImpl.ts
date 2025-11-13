import { Produto } from "../model/Produto";
import { ProdutoRepository } from "./ProdutoRepository";

export class ProdutoRepositoryImpl implements ProdutoRepository {

    private listaProdutos: Array<Produto> = [];
    private proximoId: number = 1;

    procurarPorId(id: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.getId() === id) {
                return produto;
            }
        }
        return null;
    }

    listarTodos(): Array<Produto> {
        return this.listaProdutos;
    }

    cadastrar(produto: Produto): void {
        produto.setId(this.proximoId++);
        this.listaProdutos.push(produto);
    }

    atualizar(produto: Produto): void {
        let busca = this.procurarPorId(produto.getId());

        if (busca != null) {
            this.listaProdutos[this.listaProdutos.indexOf(busca)] = produto;
            console.log("\nProduto atualizado com sucesso!");
        } else {
            console.log("\nProduto não encontrado!");
        }
    }

    deletar(id: number): void {
        let busca = this.procurarPorId(id);

        if (busca != null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(busca), 1);
            console.log("\nProduto removido com sucesso!");
        } else {
            console.log("\nProduto não encontrado!");
        }
    }
}
