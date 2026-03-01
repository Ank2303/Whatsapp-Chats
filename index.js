const express=require("express");
const mongoose=require("mongoose");
const path=require("path");
const app=express();
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
const Chat=require("./models/chat.js");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
const override=require("method-override");
app.use(override("_method"));
const expressError=require("./expressError");
// const chat1=new Chat({
//     from:"ankita",
//     to:"shikha",
//     msg:"send me an email",
//     created_At:new Date(),
// })
// chat1.save()
// .then(res=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// });
main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
app.get("/",(req,res)=>{
  res.send("working");
})

//index route
app.get("/user", asyncWrap(async (req,res)=>{
    let chats=await Chat.find();
    res.render("index.ejs",{chats});
}))

//new route
app.get("/user/new",(req,res)=>{
    // throw new expressError(404,"chat not found");
    res.render("new.ejs");
})


//create route
app.post("/user",asyncWrap(async (req,res,next)=>{
    let {from,msg,to}=req.body;
    let newChat=new Chat({
        from:from,
        msg:msg,
        to:to,
        created_At:new Date(),
    });
   await newChat.save()
   res.redirect("/user");
}))

function asyncWrap(fn){
    return function (req,res,next){
        fn(req,res,next).catch((err)=>next(err));
    }
}


//new-show route
app.get("/user/:id",asyncWrap(async (req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    if(!chat){
        next(new expressError(500,"access denied"));
    }
    res.render("edit.ejs",{chat});
}))


//edit route
app.get("/user/:id/edit", asyncWrap(async (req,res)=>{
    let {id}=req.params;
    let chat= await Chat.findById(id);
    res.render("edit.ejs",{chat});
}))


//update route
app.put("/user/:id",asyncWrap(async (req,res)=>{
    let {id}=req.params;
    let {msg:newMsg}=req.body;
    let updatedChat=await Chat.findByIdAndUpdate(id,{msg:newMsg} , {runValidators:true, new:true});
    console.log(updatedChat);
    res.redirect("/user");
}))


//delete route
app.delete("/user/:id",asyncWrap(async (req,res)=>{
    let {id}=req.params;
    let deletedChat=await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/user");
}))

const runErrorValidators=(err)=>{
    console.log("this is a validation error! please follow the rules");
    console.dir(err.message);
    return err;
}

app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name==="ValidationError"){
        err=runErrorValidators(err);
    }
    next(err);
})

//error handling
app.use((err,req,res,next)=>{
    let {status=403,message="page not found"}=err;
    res.status(status).send(message);
})


app.listen(8080,()=>{
    console.log(`app is listening to 8080`)
})