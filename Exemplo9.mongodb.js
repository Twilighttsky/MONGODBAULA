use('Aula12')
db.NBA.aggregate ([
    {$match: {
      college: "FATEC"
    }},
    {
        $count: "TotalJogadores"
    }
])