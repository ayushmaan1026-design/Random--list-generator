let lists = {

fun:[
"Play a game",
"Watch a movie",
"Try a new hobby",
"Go outside",
"Learn a magic trick"
],

study:[
"Revise a chapter",
"Solve 10 questions",
"Make notes",
"Learn a new topic",
"Practice maths"
],

creative:[
"Draw something",
"Write a story",
"Make a website",
"Design a logo",
"Create a new idea"
]

};


function generate(){

let category=document.getElementById("category").value;

let items=lists[category];

let random=Math.floor(Math.random()*items.length);

document.getElementById("result").innerHTML=items[random];

}
