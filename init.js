const mongoose=require("mongoose");
const Chat=require("./models/chat.js");
main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}
let allChats=[{
    from:"ankita",
    to:"shikhs",
    msg:"All is well",
    created_At:new Date(),
},
{
    from:"ankita",
    to:"bibhuti",
    msg:"I love you",
    created_At:new Date(),
},
{
    from:"ankita",
    to:"vibhu",
    msg:"I'm good",
    created_At:new Date(),
},
{
    from:"peter",
    to:"shikhu",
    msg:"Noone can defeat me",
    created_At:new Date(),
},
{
    from:"bruce",
    to:"adam",
    msg:"All is good",
    created_At:new Date(),
},
{
    from:"adam",
    to:"steve",
    msg:"Everything is messed up",
    created_At:new Date(),
}];
Chat.insertMany(allChats);