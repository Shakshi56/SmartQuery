const {GoogleGenerativeAI} = require("@google/generative-ai");
require('dotenv').config();
const express = require('express');
const bodyParser = require('express');
const app = express();
app.use(express.json());
app.use(bodyParser.json());

app.get('/',(req,res) => {
  res.send("Hello world gemini!")
})

const genAI = new GoogleGenerativeAI(process.env.API_key);
const model = genAI.getGenerativeModel({model: "gemini-1.5-flash"});

// const prompt = "Write a story about a magic backpack.";

const generate = async(prompt) => {
  try{
    const result = await model.generateContent(prompt);
    console.log(result.response.text());
    return result.response.text();
  }catch(err){
    console.log(err);
  }
}
// generate();

app.get('/api/content',async(req,res)=>{
  try{
    const data = req.body.question;
    const result = await generate(data);
    res.send({
      "result": result
    })
  }
  catch(err){
    res.send("error:" + err)

  }
})

app.listen(3000,() =>{
  console.log('Server is up and running on port 3000');
})
