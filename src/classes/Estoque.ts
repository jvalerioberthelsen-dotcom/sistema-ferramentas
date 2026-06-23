export class Estoque {
    id : number;
    ferramentaId : number;
    quantidade : number;
    quantidade_minima : number;
    localizacao : string;

    constructor(
    id : number,
    ferramentaId : number,
    quantidade : number,
    quantidade_minima : number,
    localizacao : string,
    ){
        this.id = id;
        this.ferramentaId = ferramentaId;
        this.quantidade = quantidade;
        this.quantidade_minima = quantidade_minima;
        this.localizacao = localizacao;
    }
    validar() : string | null {
       if(this.ferramentaId <= 0) {
        return "O id é obrigatorio preencher"
       }

       if(this.quantidade <= 0) {
        return "a quantidade é obrigatorio preencher"
       }

       if(this.quantidade_minima <= 0) {
        return "a quantidade minima é obrigatorio preencher"
       }

       if(!this.localizacao || this.localizacao.trim().length === 0) {
        return "a localização é obrigatorio preencher"
       }

       return null;

    }
}