
import express from 'express';
import  mongoose from 'mongoose';
import User from './models/user.js';
import  methodOverride    from 'method-override';
const app = express();
import path from "path";


app.use(express.json());



app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
main().then(() => {
    console.log("connect successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/find');
}


// const users = [{
//     name: "avinash",
//     gmail: "avinash@gmail.com",
//     description: "i am IT student"
// },{
//     name: "Rakesh",
//     gmail: "rakesh@gmail.com",
//     description: "i am Art student"
// },{
//     name: "ravi",
//     gmail: "ravi@gmail.com",
//     description: "i am medical science student"
// },{
//     name: "rashmi",
//     gmail: "rashmi@gmail.com",
//     description: "i am art student"
// }];

// User.insertMany(users).then(() => {
//     console.log("data saved");
// }).catch(() => {console.log(err)});





app.get("/", (req, res) => {
    res.send(" i am root");
 })



 app.get("/users", async(req, res) => {
      let users   =  await User.find();   
      res.render("index.ejs", { users });
 });

 app.get("/users/new", (req, res) => {
    res.render("new.ejs");
 })

  app.post("/users", (req, res) => {
     let { name, gmail, description} = req.body;
       User.create({
        name, gmail, description
       });
    res.redirect("/users");
  } );

   
  app.get("/users/:id/edit", async (req, res) => {
     let { id } = req.params;
    let user  = await User.findById(id);   
    res.render("edit.ejs", { user });
  });
   
  app.put("/users/:id", async (req, res) =>  {
      let { id } = req.params;
      let  { description:  newdes }  = req.body;
   
      let user  =   await User.findByIdAndUpdate(id, 
           { description: newdes}, 
           { runValidators: true,
             new: true});
        
        res.redirect("/users");

  });
  

   app.delete("/users/:id" , async (req, res) =>{
        let { id } = req.params;
      let deuser    =  await User.findByIdAndDelete(id);
        res.redirect("/users");
   })


 app.listen(8080, () => {
    console.log("server is runing port 8080...");
 })
 