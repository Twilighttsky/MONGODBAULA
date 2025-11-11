use("Aula12")
db.NBA.aggregate ([
    {
        $group: {
          _id: "$country",
          Total: {
            $sum: '$pts'
          }
        }
    },
    {
        $sort: {
          _id : 1
        }
    }
])