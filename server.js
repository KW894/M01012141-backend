var express = require('express');
var app = express();
var cors = require('cors');

app.use(cors());


let lessonsArray = [

    {
        subject: "Art and Crafts",
        location: "Hendon Library",
        time: "4:00 PM - 6:00 PM",
        price: 15,
        availability: 5,
        image: "images/art-picture.jpg",
        alt: "Arts and crafts",
        id: 1001

    },
    
    {
        subject: "Chess club",
        location: "Hendon Library",
        time: "3:15 PM - 4:15 PM",
        price: 10,
        availability: 5,
        image: "images/chess-picture.jpg",
        alt: "Playing Chess",
        id: 1002
    },

    {
        subject: "Baking",
        location: "Golders Green Community Centre",
        time: "4 PM - 6 PM",
        price: 25,
        availability: 5,
        image: "images/baking-picture.jpg",
        alt: "Baking with flour and eggs",
        id: 1003
    },

    {
        subject: "Gardening",
        location: "Hendon Community Garden",
        time: "3:30 PM - 4:30 PM",
        price: 5,
        availability: 5,
        image: "images/gardening-picture.jpg",
        alt: "Filling a flower pot",
        id: 1004
    },

    {
        subject: "Music",
        location: "Colindale Community Centre",
        time: "4 PM - 5PM",
        price: 20,
        availability: 5,
        image: "images/music-picture.jpg",
        alt: "Person playing piano",
        id: 1005
    },

    {
        subject: "Basketball",
        location: "Colindale Sports Centre",
        time: "4 PM - 6 PM",
        price: 18,
        availability: 5,
        image: "images/basketball-picture.jpg",
        alt: "Basketball in a hoop",
        id: 1006

    },

    {
        subject: "Football",
        location: "Hendon Park",
        time: "4 PM - 6PM",
        price: 15,
        availability: 5,
        image: "images/football-picture.jpg",
        alt:"Football and team",
        id: 1007
    },

    {
        subject: "Dance",
        location: "Colindale Community Centre",
        time: "4 PM - 5 PM",
        price: 10,
        availability: 5,
        image: "images/dance-picture.jpg",
        alt: "Dance class",
        id: 1008
    },
    
    {
        subject: "Computer Science Club",
        location: "Hendon Library",
        time: "4 PM - 5:30 PM",
        price: 10,
        availability: 5,
        image: "images/comp-sci-picture.jpg",
        alt: "Person Coding",
        id: 1009
    },

    {
        subject: "Netball",
        location: "Colindale Sports Center",
        time: "4 PM - 6 PM",
        price: 10,
        availability: 5,
        image: "images/netball-picture.jpg",
        alt: "Netball Game",
        id: 1010

    }






]

app.use(function(request, response) {
    console.log("Income request to: " + request.url);
    response.json(lessonsArray);
});

app.listen(3000, function() {
    console.log("Server is listening on port 3000");
}); 
