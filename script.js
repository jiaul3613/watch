let time=document.getElementById("time");

setInterval( ()=> {
    let date=new Date;
    time.innerHTML=date.toLocaleTimeString();
}, 1000);

//-----------------------

let start = document.getElementById("start");
let stopBtn = document.getElementById("stop"); 
let reset = document.getElementById("reset");
let watch = document.getElementById("watch");

let second = 0;
let myInterval; 

function myTimer() {
  watch.innerHTML = second++;
}

function myResetFunction() {
  clearInterval(myInterval);
  myInterval = null; 
}

start.onclick = function() {
  if (!myInterval) {
    myInterval = setInterval(myTimer, 1000);
  }
};

stopBtn.onclick = function() {
    clearInterval(myInterval); 
    myInterval = null;       
  };

reset.onclick = function() {
  myResetFunction();
  second = 0;
  watch.innerHTML = second; 
};

//---------------

let counter = document.getElementsByClassName('counter');
let Arr = Array.from(counter);

Arr.map((item) => {
    let sec = 0;
    
    function timer() {
        item.innerHTML = sec++;
    }
  
    let currentInterval = setInterval(timer, 1000);
    let delayTime = Number(item.dataset.number);

    setTimeout(() => {
        clearInterval(currentInterval);
    }, delayTime);

   //console.log(item.dataset.number);
});

