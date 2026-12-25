// generate a dummy data in this format in a collection called Employees in a db called company 

// }
// Generate 10 such records when button called generate data is clicked!
//Create an Express app to with mongooseachieve it 
// Everytime the buttom is clicked, you should clear the collection 
import express from "express"
import mongoose from "mongoose"
import { Employee } from "./models/Company.js"

const app = express()
const port = 3000
app.set('view engine','ejs');
let names = ["Heera","Kunal","Aman","Sidharth","Rohan"];
let salary = [3000000,2000000,6000000,4000000];
let language = ["Java","C++","Python","JavaScript"];
let city = ["Delhi","New Yourk","Maxico","Dubai"];
let manager = [true,false]
await  mongoose.connect('mongodb://localhost:27017/company')
const getRandom = (arr) =>{
 let rno = Math.floor(Math.random()*(arr.length));
 return arr[rno]
}
app.get('/', (req, res)=>{
    res.render('index')
   
})
app.get('/generate', async(req, res)=>{

    await Employee.deleteMany({})
 for (let index = 0; index < 10; index++) {
   let e = await Employee.create({
     name:getRandom(names),
     salary:getRandom(salary),
     language:getRandom(language),
     city:getRandom(city),
     isManager:getRandom(manager)
   })
     console.log(e)
    }
    res.send("Data Generated")
  })
app.listen(port,()=>{
    console.log(`server run at ${port}`)
})
