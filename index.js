const express = require("express");
const path = require("path")
const app = express();
const {v4: uuidv4} = require("uuid");
const methodOverride = require("method-override");

const port = 8181;

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"))

app.use(express.static(path.join(__dirname, "public")));

let expenses = [];

app.get("/expenses",(req,res)=>{
    res.render("index.ejs",{expenses});
});

app.get("/expenses/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/expenses", (req, res) => {
    let { title, amount, type } = req.body;
    let newExpense = {
        id: uuidv4(),
        title,
        amount,
        type
    };
    expenses.push(newExpense);

    res.redirect("/expenses");
});

app.get("/expenses/:id/edit", (req, res) => {
    let { id } = req.params;
    let expense = expenses.find((e) => e.id === id);

    res.render("edit", { expense });
});

app.patch("/expenses/:id", (req, res) => {
    let { id } = req.params;
    let { title, amount, type } = req.body;
    let expense = expenses.find((e) => e.id === id);

    expense.title = title;
    expense.amount = amount;
    expense.type = type;

    res.redirect("/expenses");
});

app.delete("/expenses/:id", (req, res) => {
    let { id } = req.params;
    expenses = expenses.filter((e) => e.id !== id);

    res.redirect("/expenses");
});

app.listen(port,()=>{
    console.log("Server Start..");
});