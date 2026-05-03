var firstSound
// every sound needs to have a play function to start audio//
function play()
{
    // Creates new sound from file
  firstSound = new sound ("Dark Industrial Ambience.wav");

  // begins the playback
  firstSound.play();
  
}
//helper function used by audio or sound//

function sound(src)
{
    this.sound = document.createElement("audio");
    this.sound.src =src;
    this.play = function() {this.sound.play();};
    // if the play helper function is used for play function, can the pause help the stop function
    this.stop = function() {this.sound.pause();}; //stops the first sound 
}

function stop()
   {
   // using if statement to write condition so the first sound will stop when stop button is hit.
    if (firstSound)
    {
    
       firstSound.stop();
       
    }
    // instead of its own function/button placed second sound within the stop function/button to play upon stopping first sound
   var secondSound = new sound("VOXMale_Announcer Vocal Male Dry Game Statement Objective Completed 04_ESM_SGAV.wav");
       secondSound.play();
       // reload line was stopping first sound and picture but would not allow second sound to play.
       //window.location.reload();
    
   }
