import { Produto } from "../model/Produto";
import { ProdutoRepositoryImpl } from "../repository/ProdutoRepositoryImpl";

export class ProdutoController {

    private repositorio = new ProdutoRepositoryImpl();

    public cadastrar(produto: Produto): void {
        this.repositorio.cadastrar(produto);
    }

    public listarTodos(): void {
        this.repositorio.listarTodos();
    }

    public procurarPorId(id: number): Produto | null {
        return this.repositorio.procurarPorId(id);
    }

    public atualizar(produto: Produto): void {
        this.repositorio.atualizar(produto);
    }

    public deletar(id: number): void {
        this.repositorio.deletar(id);
    }
}
