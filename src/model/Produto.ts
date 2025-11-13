export abstract class Produto {

    private id: number;
    private nome: string;
    private preco: number;
    private tipo: string; 

    constructor(id: number, nome: string, preco: number, tipo: string) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.tipo = tipo;
    }

    public getId(): number {
        return this.id;
    }

    public setId(id: number): void {
        this.id = id;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getPreco(): number {
        return this.preco;
    }

    public setPreco(preco: number): void {
        this.preco = preco;
    }

    public getTipo(): string {
        return this.tipo;
    }

    public setTipo(tipo: string): void {
        this.tipo = tipo;
    }

    public visualizar(): void {
        console.log("-------------------------------------------------");
        console.log("                PRODUTO CADASTRADO               ");
        console.log("-------------------------------------------------");
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preço: R$ ${this.preco}`);
        console.log(`Tipo: ${this.tipo}`);
    }

}
