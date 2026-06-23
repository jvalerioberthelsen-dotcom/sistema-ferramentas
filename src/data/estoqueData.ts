import { conexao } from "@/lib/conexao";
import { Estoque } from "@/classes/Estoque";

export async function listarEstoque() {
    const [resultado]: any = await conexao.query(
        "SELECT * FROM estoques"
    );

    return resultado[0];

}
export async function buscarEstoquePorId(id : number) {
    const [resultado]: any = await conexao.query(
        "SELECT * FROM estoques WHERE id = ferramenta_id",
        [id]
    );

    return resultado[0];
    
}
export async function cadastrarEstoque(estoque : Estoque) {
    const [resultado]: any = await conexao.query(
        "INSERT INTO estoques (ferramenta_id, quantidade, quantidade_minima,localizacao) VALUES (?,?,?,?)",
        [
            estoque.ferramentaId,
            estoque.quantidade,
            estoque.quantidade_minima,
            estoque.localizacao,
        ]
    );

    return resultado[0];
    
}
export async function editarEstoque(id : number, estoque : Estoque) {
    const [resultado]: any = await conexao.query(
        "UPDATE estoques SET ferramenta_id = ?, quantidade = ?, quantidade_minima = ?, localizacao = ? WHERE id = ?",
        [
            estoque.ferramentaId,
            estoque.quantidade,
            estoque.quantidade_minima,
            estoque.localizacao,
            id
        ]
    );

    return resultado.affectedRows > 0;
    
}
export async function deletarEstoque(id : number) {
    const [resultado]: any = await conexao.query(
        "DELETE FROM estoques WHERE id = ferramenta_id",
        [id]
    );

    return resultado.affectedRows > 0;
}