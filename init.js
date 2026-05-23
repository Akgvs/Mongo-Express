//To add dummy data to the database

const mongoose=require("mongoose");
const Chat=require("./models/chat.js")

main().then(()=>{
    console.log("connection success");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
  {
    from: "neha",
    to: "priya",
    msg: "Send me the work",
    created_at: new Date()
  },
  {
    from: "rahul",
    to: "amit",
    msg: "Did you complete the assignment?",
    created_at: new Date()
  },
  {
    from: "sneha",
    to: "rohit",
    msg: "Let's meet tomorrow",
    created_at: new Date()
  },
  {
    from: "priya",
    to: "neha",
    msg: "I'll send it by evening",
    created_at: new Date()
  },
  {
    from: "amit",
    to: "rahul",
    msg: "Yes, almost done",
    created_at: new Date()
  },
  {
    from: "rohit",
    to: "sneha",
    msg: "Sure, what time?",
    created_at: new Date()
  },
  {
    from: "karan",
    to: "arjun",
    msg: "Check your email",
    created_at: new Date()
  },
  {
    from: "arjun",
    to: "karan",
    msg: "Got it, thanks!",
    created_at: new Date()
  },
  {
    from: "meena",
    to: "tina",
    msg: "Call me when free",
    created_at: new Date()
  },
  {
    from: "tina",
    to: "meena",
    msg: "Okay, will call in 10 mins",
    created_at: new Date()
  }
];

Chat.insertMany(allChats);



