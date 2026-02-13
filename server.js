const express = require('express')
const app = express()

const cors = require('cors')
app.use(cors())

app.get('/', (req, res) => {
    return res.status(200).json({message: 'Sikeres', data: {name: 'kolbasz', price: 1000}});
})

app.get('/f', (req, res) => {
    return res.status(200).json({message: 'Sikeres', data: {url: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.publicdomainpictures.net%2Fpictures%2F410000%2Fvelka%2Fabstract-1627299162spC.jpg&f=1&nofb=1&ipt=ebcc10f6c57fdf1bf1cda6adafbaa90081dfc391f69e0f2d9d9a23f35faf3708', list:['alma', 'körte', 'barack']}});
})

app.listen(3000, () => console.log('fut'))