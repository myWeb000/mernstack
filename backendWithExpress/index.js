import express from 'express';

const app = express();
app.use(express.json()); // to parse JSON data from the request body

app.get('/', (req,res)=>{
    res.send('Hello World');
})

app.post('/home', (req,res)=>{
   const data =  req.body; // to get the data from the request body
    res.send(data);
})

app.listen(3000, () => {
  console.log('Server is running on port 3000 http://localhost:3000');
});

//new