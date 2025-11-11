use('Aula12')
db.NBA.aggregate ([
    {
        $match: {
          $or: [
            { college: "FATEC"},
            { college: "Harvard"}
          ]
        }
    },
    {
        $count: 'TotalJogadores'
    }
])