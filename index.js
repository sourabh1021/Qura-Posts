const express = require("express")

const {v4:uuidv4} = require("uuid") // this is use for getting diffetrent auto generated id's

const methodOverride = require('method-override') // this is for editing the post

let app = express()
let path = require("path")
let port = 8080

app.use(express.urlencoded({express : true}))
app.use(methodOverride('_method'))

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"/views"))

app.use(express.static(path.join(__dirname,"/public")))

let posts = [
    {

        id:uuidv4(),
        username : "sourabh",
        content: "i got an job"
    },
    {
        id:uuidv4(),
        username : "shreekant",
        content: "i got an internship"
    },
    {
        id:uuidv4(),
        username : "suman",
        content: "i got an certificate"
    },
]

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts})
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})

app.post("/posts",(req,res)=>{
    // console.log(req.body)
    let {username,content} = req.body
    let id = uuidv4()
    if(id,username,content){
        posts.push({id,username,content})
        res.redirect("/posts")
    }else{
        // res.send("Error:p")
        res.render("error.ejs")
    }
})

app.get("/posts/:id",(req,res)=>{
    let { id } = req.params
    let post = posts.find((p)=> id === p.id)  // it return posts id's object
    // console.log(post)
    res.render("show.ejs",{post})
})

app.patch("/posts/:id",(req,res)=>{
    let { id } = req.params
    let newcontent = req.body.content
    let post = posts.find((p)=> id === p.id)
    post.content = newcontent
    // console.log(post)
    res.redirect("/posts")
})

app.get("/posts/:id/edit",(req,res)=>{
    let { id } = req.params
    let post = posts.find((p)=> id === p.id)
    res.render("edit.ejs",{post})
})

app.delete("/posts/:id",(req,res)=>{
    let { id } = req.params
    posts = posts.filter((p)=> id !== p.id) // it filter and return id execpt current id and our posts gets update with new array
    // res.send("delete success")
    res.redirect("/posts")
})

app.listen(port,()=>{
    console.log(`listning on port ${port}`)
})

