
//starting position of image that will be in motion
var intervalID = 0; 
var startTop = 90;  
var startLeft = 20;  
var change = 100; 

// How many pixels to move horizontally and vertically each tick
var dleft = 5; 
var dtop = 5;

//grabs the start button and styling
var startBtn = document.getElementById("startMove");
startBtn.style.backgroundColor = "green";
startBtn.style.color = "white";
startBtn.style.padding = "10px 20px";
startBtn.style.fontWeight = "bold";
startBtn.style.borderRadius = "15px";

//grabs the stop button and styling
var stopBtn = document.getElementById("stopMove");
stopBtn.style.backgroundColor = "red";
stopBtn.style.color = "white";

// Function triggered by Start button
function startInterval()

{
    // Runs moveIT every 100 milliseconds and starts 0r calls play() to start sound 1 
    intervalidID = setInterval(moveIT, 100);
    play();
    

}

// The function that actually moves the image
function moveIT()
{
    // Grabs the robot image and styling
    var imageDude = document.getElementById("imgDude");
    imageDude.style.width = "200px";
    imageDude.style.height = "200px";
    imageDude.style.top = startTop + "px";
    imageDude.style.left = startLeft + "px";
    change +=5;
    document.getElementById("msg").innerHTML = " top = " + imageDude.style.top + "left = " + imageDude.style.left;

    // Check for horizontal limit
    if ((startLeft + imageDude.width >= window.innerWidth) || (startLeft <=0))
    {    
        dleft = -dleft;
    }
    // Check for vertical limit
        if ((startTop + imageDude.height >= window.innerHeight) || (startTop <=0))
        {
            dtop= -dtop;// Reverse vertical direction
        }
        startTop += dtop;
        startLeft += dleft;
}

//function triggered by stop button and stops firstSound
function stopInterval()
{
    
    clearInterval(intervalidID);
    stop();
    
}

