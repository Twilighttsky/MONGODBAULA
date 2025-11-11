use('Aula12')
db.materiais.aggregate ([
    {
        $addFields: {
        DataISO: {
            $dateFromString: {dateString: "$Data", format: "%d/%m/%Y"}
        }
        }
    },
    {
        $match: {
          DataISO: {
            $gte:  ISODate('2024-01-01T00:00:00Z'),
             $lte:  ISODate('2024-12-31T23:59:59Z')
          }
        }
    },
    {
        $addFields: {
          valorTotal: {$multiply: ["$Quantidade", "$Preço"]}
        }
    },
    {
        $group: {
          _id: "$Material",
          totalPreco: {
        $sum: "$valorTotal"
          }
        }
    },
    {
        $sort: {
         _id : 1
        }
    }
])