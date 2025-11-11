use('Aula12')
db.materiais.aggregate ([
    {
        $group: {
          _id: "$Material",
          totalPreco: {
            $sum: "$Preço"
          }
        }
    },
    {
        $sort: {_id: 1}

    }
])