//Variables 
const timeStamp = document.getElementById("timeStamp");
const times = document.querySelectorAll(".time");
const gif = document.querySelectorAll('.gif');
const menu = document.querySelectorAll(".menu");
const opt1Menu = document.getElementById("opt1Menu");
const opt2Menu = document.getElementById("opt2Menu");
const opt3Menu = document.getElementById("opt3Menu");
const opt1 = document.getElementById("opt1");
const opt2 = document.getElementById("opt2");
const opt3 = document.getElementById("opt3");
const exitBtns = document.querySelectorAll(".exitBtn");
const haley = document.getElementById("haley");
const video = document.getElementById("video");
const usGif = document.getElementById("usGif");
const aGif = document.getElementById("achievementGif");
const ffGif = document.getElementById("ffGif");
const dateStamp = document.getElementById("dateStamp");
const dateClass = document.querySelectorAll(".date");


//Time Function
function timeywimey(){
    const now = new Date();
    let hour = now.getHours();
    const mid = hour>=12?"PM":"AM";
    hour = hour%12;
    hour = hour.toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const timeString = `${hour}:${minutes}:${seconds} ${mid}`;
    times.forEach(e=>{
        e.textContent = timeString;
    });
    checkDate(timeString);
}
setInterval(timeywimey,1000);
// End of Time


// menus hidden.
menu.forEach(e=>{
    e.style.display = "none";
});


//function to play music 
function haleyPlay(){
    if(haley.play()){
        
    }
    else{
        haley.play();
    }
}

//functions to display menu

function display1(){
    if(opt1Menu.style.display == "block"){
        opt1Menu.style.display = "none";
        document.exitFullscreen();
        haley.pause()
        haley.currentTime = 0;
        clearInterval(intervalId);
    }
    else{
        opt1Menu.style.display = "block";
        opt1Menu.requestFullscreen();
        haley.currentTime = 0;
        haleyPlay();
        usFun();
        intervalId = setInterval(haleyPlay, 174000);
    }
}

function display2(){
    if(opt2Menu.style.display == "block"){
        opt2Menu.style.display = "none";
        document.exitFullscreen();
    }
    else{
        opt2Menu.style.display = "block";
        opt2Menu.requestFullscreen();
        aFun();
    }
}

function display3(){
    if(opt3Menu.style.display == "block"){
        opt3Menu.style.display = "none";
        document.exitFullscreen();
    }
    else{
        opt3Menu.style.display = "block";
        opt3Menu.requestFullscreen();
        ffFun();
    }
}

//Click events for display

opt1.addEventListener("click", display1);
opt2.addEventListener("click", display2);
opt3.addEventListener("click", display3);

//Exit Buttons to hide display

exitBtns.forEach(e=>{
    e.addEventListener("click", ()=>{
        if(e.id=="exitBtn2"){
            display2();
        }
        else if(e.id=="exitBtn3"){
            display3();
        }
        else if(e.id=="exitBtn1"){
            display1();
        }
    });
});


function playVideo(){
    video.time = "0";
    video.play();
    video.volume = "0";
}

setInterval(playVideo, 1000);



//Rotating the Gifs>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

//us Functions 
function usFun(){
    const max = 2;
    const min = 1;
    const randomNum = Math.floor(Math.random()* max) + min;
    usGif.src = `images/us/${randomNum}.gif`;
}

setInterval(usFun, 15000);

//Achievement Function
function aFun(){
    const max = 3;
    const min = 1;
    const randomNum = Math.floor(Math.random() * max) + min;
    aGif.src = `images/achievments/${randomNum}.gif`;
}

setInterval(aFun, 15000);

//Family & Friends Function 
function ffFun(){
    const max = 6;
    const min = 1;
    const randomNum = Math.floor(Math.random() * max) + min;
    ffGif.src = `images/Friends & Family/${randomNum}.gif`;
}

setInterval(ffFun, 15000);



//Date Stamp
function timeMachine(){
    const now = new Date();
    const dayNumber = now.getDate();
    const monthNumber = now.getMonth() + 1;
    const year = now.getFullYear();
    const dayWeek = now.getDay();

    console.log(dayWeek);

    const day = ()=>{
        if(dayWeek===0){
            return "Sunday";
        }
        else if(dayWeek===1){
            return "Monday";
        }
        else if(dayWeek===2){
            return "Tuesday";
        }
        else if(dayWeek===3){
            return "Wednesday";
        }
        else if(dayWeek===4){
            return "Thursday";
        }
        else if(dayWeek===5){
            return "Friday";
        }
        else if(dayWeek===6){
            return "Saturday";
        }
    }
    const month = ()=>{
        if(monthNumber===1){
            return "January";
        }
        else if (monthNumber===2){
            return "Febuary";
        }
        else if (monthNumber===3){
            return "March";
        }
        else if (monthNumber===4){
            return "April";
        }
        else if (monthNumber===5){
            return "May";
        }
        else if (monthNumber===6){
            return "June";
        }
        else if (monthNumber===7){
            return "July";
        }
        else if (monthNumber===8){
            return "August";
        }
        else if (monthNumber===9){
            return "September";
        }
        else if (monthNumber===10){
            return "October";
        }
        else if (monthNumber===11){
            return "November";
        }
        else if (monthNumber===12){
            return "December";
        }
    }
    const dateString = `${day()} ${month()} ${dayNumber} ${year}`;
    dateClass.forEach(e=>{
        e.textContent = dateString;
    });
}
timeMachine();


//function to check date
function checkDate(e){
    if(e==="00:00:01 AM"){
        timeMachine();
    }
    else{
        return console.log("Everything is working");
    }
}


