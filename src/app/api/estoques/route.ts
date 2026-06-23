import { NextResponse } from "next/server";
import { Estoque } from "@/classes/Estoque";
import { listarEstoque,cadastrarEstoque } from "@/data/estoqueData";

export async function GET() {
    const estoques = await listarEstoque();

    return NextResponse.json(estoques,{status : 200});
}
export async function POST(request : NextResponse){
    const body = await request.json();

    const estoque = new Estoque(
       0,
       Number(body.ferramentaId),
       Number(body.quantidade),
       Number(body.quantidade_minima),
       body.localizacao
    );

    const erro = estoque.validar();

    if(erro){
       return NextResponse.json(
        {erro: erro},
        {status : 400}
       );
    }
    const idNovoEstoque = await cadastrarEstoque(estoque);

    return NextResponse.json(
        {
           mensagem : "estoque cadastrado com sucesso" ,
           id : idNovoEstoque
        },
        {status : 200}
    );
}

