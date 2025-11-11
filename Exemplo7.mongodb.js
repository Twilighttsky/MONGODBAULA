use("Aula12")
db.NBA.aggregate ([
    {
        $group: {
          _id: '$college',
          Total: {
            $sum: '$pts'
          }
        }
    },
    {
        $sort: {
          _id: 1
        }
    }
])