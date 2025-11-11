use('Aula12')
db.materiais.aggregate ([
    {
        $addFields: {
          valorTotal: { $multiply: ["$Quantidade", "$Preço"]}
        }
    },
    {
        $sort: {
            Marca: 1
        }
    }
]).projection({_id: 0})