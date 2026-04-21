const e=require("express");
const cors=require("cors");
const mongo=require("mongoose");
const n=e();
n.use(cors({origin:"*"}));
n.use(e.json());

mongo.connect("mongodb+srv://TenAquarium:Tenaqua457@cluster0.fpcumho.mongodb.net/Paavai_DB").then(()=>{
    console.log("db connected");
})


n.post("/setdata",async(req,res)=>{
    const data=req.body;
    console.log(data);
    mongo.connection.collection("balaji_KIOT").insertOne(data);
   res.send("data receied");
    
});
n.get("/getdata",async(req,res)=>{
   const r=await mongo.connection.collection("balaji_KIOT").find().toArray();
console.log(r);
    res.send(r);
})

n.listen(5678,()=>{
    console.log("port connect");
})