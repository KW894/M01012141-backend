var express = require('express');       //import express module
var app = express();            //create express app
var cors = require('cors');     
var path = require('path');

app.use(function(request, response, next) {     //middleware to log incoming requests
    console.log("Incoming " + request.method + 
        " request to " + request.url);
    next();
});

app.use(cors());        //allow cross-origin requests from frontend to backend
app.use(express.json());        //parses incoming json requests from the frontend

var publicPath = path.resolve(__dirname, "images");     //static middleware to serve images 
app.use("/images", express.static(publicPath));

require("dotenv").config({ path: "./config.env" });     //load environment variables

const { MongoClient, ObjectId } = require("mongodb");       //imports MongoClient and ObjectId
const uri = process.env.MONGODB_PREFIX +         //builds mongodb connection string   
    process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);        //creates mongodb client

const db= client.db("SchoolClubDB");        //selects database



app.get("/lessons",async function(request, response) {      //get route to retrieve all lessons

let collection= await db.collection("Lessons");
let results= await collection.find({}).toArray();

response.send(results);

});

app.get("/search", async function(request, response) {      //get route to search for matching lessons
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

app.get("/enrolment/:lessonid", async function(request, response) {       //get route to count purchased lesson spaces
    let lessonId =parseInt(request.params.lessonid, 10);
    let collection= await db.collection("Orders");
    let orders = await collection.find({}).toArray();

    let total = 0;
    for (let order of orders) {
        for (let id of order.cart) {
            if (id === lessonId) {
                total = total + 1;
            }
        }
    }
        response.json(total);
});

app.post("/orders", async function(request, response) {         //post route to save customer orders
    var body = request.body;            //retrieves order details from request
    let collection= await db.collection("Orders");
    let result= await collection.insertOne(body);       //inserts order into mongodb
    response.send(result);
});

app.put("/lessons/:_id", async function(request, response) {        //put route to update lesson attributes
    let collection= await db.collection("Lessons");

    const query= {_id: new ObjectId(request.params._id)};           //identifies lesson using mongodb id
    const updates = {$set: request.body};           //specifies the attributes to update

    let result= await collection.updateOne(query, updates);
    response.send(result);
});

app.use(function(request,response){          //returns 404 error for any unrecognised routes
    response.status(404).send("Page Not Found");
});

const PORT = process.env.PORT || 3000;      //uses hosted port if available, or defaults to 3000
app.listen(PORT, function() {
    console.log("Server is listening on port " + PORT);
}); 
