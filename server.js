var express = require('express');
var app = express();
var cors = require('cors');
var path = require('path');

app.use(function(request, response, next) {
    console.log("Incoming " + request.method + 
        " request to " + request.url);
    next();
});

app.use(cors());
app.use(express.json());

var publicPath = path.resolve(__dirname, "images");
app.use("/images", express.static(publicPath));

require("dotenv").config({ path: "./config.env" });

const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_PREFIX +
    process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);

const db= client.db("SchoolClubDB");



app.get("/lessons",async function(request, response) {

let collection= await db.collection("Lessons");
let results= await collection.find({}).toArray();

response.send(results);

});

app.get("/search", async function(request, response) {
    let search= (request.query.q || "").toLowerCase();

    let collection= await db.collection("Lessons");
    let results= await collection.find({}).toArray();
    let filteredLessons = results.filter(lesson => {

        return lesson.subject.toLowerCase().includes(search) ||
        lesson.location.toLowerCase().includes(search) ||
        String(lesson.price).includes(search) ||
        String(lesson.availability).includes(search);
    });
    response.send(filteredLessons);
});

app.get("/enrolment/:lessonid", async function(request, response) {
    let lessonId =parseInt(request.params.lessonid, 10);
    let collection= await db.collection("Orders");
    let orders = await collection.find({}).toArray();

    let total = 0;
    for (let order of orders) {
        for (let id of order.cart) {
            if (id === lessonId) {
                total = total + 1;
            }
        }}
        response.json(total);
});

app.post("/orders", async function(request, response) {
    var body = request.body;
    let collection= await db.collection("Orders");
    let result= await collection.insertOne(body);
    response.send(result);
});

app.put("/lessons/:_id", async function(request, response) {
    let collection= await db.collection("Lessons");

    const query= {_id: new ObjectId(request.params._id)};
    const updates = {$set: request.body};

    let result= await collection.updateOne(query, updates);
    response.send(result);
});

app.use(function(request,reponse){
    reponse.status(404).send("Page Not Found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, function() {
    console.log("Server is listening on port " + PORT);
}); 
