import { Produto } from "./Produto";

export class ProdutoPet extends Produto {

    private especie: string;

    constructor(id: number, nome: string, preco: number, especie: string) {
        super(id, nome, preco, "PET");
        this.especie = especie;
    }

    public getEspecie(): string {
        return this.especie;
    }

    public setEspecie(especie: string): void {
        this.especie = especie;
    }

    public override visualizar(): void {
        super.visualizar();
        console.log(`Espécie: ${this.especie}`);
    }
}
