import { NextResponse } from "next/server";
import { Estoque } from "@/classes/Estoque";
import { buscarEstoquePorId, editarEstoque, deletarEstoque } from "@/data/estoqueData";

type Params = {
    params : Promise < {
        id: number;
    }>;
};

export async function GET (request : Request, {params} : Params){
    const {id} = await params;
    const idEstoque = Number(id);

    if(isNaN(idEstoque)){
      return NextResponse.json(
        {erro: "id invalido"},
        {status : 400}
      );  
    };

    const estoque = await buscarEstoquePorId(idEstoque);

    if(!estoque){
        return NextResponse.json(
            {erro: "estoque não encontrado"},
            {status : 404}
        );
    };

    return NextResponse.json(
        estoque,
        {status: 200}
    );
}

export async function PUT(request : Request, {params} : Params){
   const {id} = await params;
   const idEstoque = Number(id);
   const body = await request.json();

   if(isNaN(idEstoque)){
    return NextResponse.json(
        {erro: "id invalido" },
        {status : 400}
    );
   };

   const estoque = new Estoque(
       idEstoque,
       Number(body.ferramentaId),
       Number(body.quantidade),
       Number(body.quantidade_minima),
       body.localizacao
   );

   const erro = estoque.validar()

   if(erro){
    return NextResponse.json(
      {erro: erro},
      {status : 400}
    );
   }
   const resultado = await editarEstoque(idEstoque, estoque);

   if(!resultado){
    return NextResponse.json(
        {erro : "estoque nao encontrado"},
        {status: 404}
    );
   }
   return NextResponse.json(
    {mensagem : "estoque editado com sucesso"},
    {status : 200}
   );
}
export async function DELETE(request : Request, {params} : Params){
    const {id} = await params;
    const idEstoque = Number(id);

    const deletar = await deletarEstoque(idEstoque);

    if(!deletar){
        return NextResponse.json(
            {erro : true, mensagem: "estoque nao encontrado"},
            {status : 404}
        );
    }
    return NextResponse.json(
        {erro : true, mensagem : "estoque deletado com sucesso"},
        {status : 200}
    );
} 