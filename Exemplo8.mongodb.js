use("Aula12")
db.NBA.updateMany (
    {
        college: ' '
    },
    {
        $set: {
          college: 'FATEC'
        }
    }
)