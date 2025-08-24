import express from 'express';

const app = express();

app.get('/', (req,res) =>{
    res.send('Server is ready');
});

app.get ('/jokes',(req,res)=>{
    const jokes = [
        {
            id :1,
            title:'first joke',
            content:'this is the first joke'
        },
        {
            id:2,
            title:'second joke',
            content:'this is the second joke'
        },
        {
            id:3,
            title:'third jooke',
            content:'this is the third joke'
        },
        ];
        res.send(jokes);
})
//defining everytime it works but for backup harcoded 3000 is there
const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`Server is at http://localhost:${port}`);
})

