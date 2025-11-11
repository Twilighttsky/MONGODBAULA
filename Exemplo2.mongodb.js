use ('Aula12')

db.materiais.aggregate ([
{
$group: {
  _id: "$Marca",
  totalPreco: {
    $sum: "$Preço"
  }
}
},
{
    //$sort: {_id: 1}

    //ordenação por preço
    $sort: {
      totalPreco: 1
    }
}
])