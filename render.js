let min = 5;
let sec = 0;
let min_orig = 0;
let sec_orig = 0;
let timerInterval;
let running = false
let audio = false
let sound_element = false
let action_status =false
document.addEventListener("DOMContentLoaded", (event) => {
    const timer = document.getElementById("time");
    timer.innerHTML = `${min}:${sec < 10 ? '0' + sec : sec}`;
  });
  

function set_timer(event) {
    if(event){
        event.preventDefault();
    }
    
    
    let min_input = document.getElementById("min");
    let sec_input = document.getElementById("sec");
    const timer = document.getElementById("time");
    sound_element = document.createElement("audio");
    const sounds = document.getElementById("sounds");
    audio = sounds.value
    sound_element.setAttribute("src", audio);
    sound_element.setAttribute("id", "sound");
    min = parseInt(min_input.value);
    sec = parseInt(sec_input.value);
    if(isNaN(min)){
        min = 0
    }
    if(isNaN(sec)){
        sec = 0
    }

    min_orig = min;
    sec_orig = sec;


    timer.innerHTML = `${min}:${sec < 10 ? '0' + sec : sec}`;

    clearInterval(timerInterval); // Clear any existing timer
    startCountdown();
}

function startCountdown() {
    running = true
    const timer = document.getElementById("time");
    timer.style.color = "wheat";
    
    timerInterval = setInterval(() => {
        if (sec === 0 && min === 0) {
            clearInterval(timerInterval);
            times_up()
            return;
        }

        if (sec === 0) {
            min--;
            sec = 59;
        } else {
            sec--;
        }

        timer.innerHTML = `${min}:${sec < 10 ? '0' + sec : sec}`;
    }, 1000);
}

function times_up(){
    sound_element.play()
    countup()
}

function countup() {
    
    const timer = document.getElementById("time");
    timer.style.color = "red";
    
    timerInterval = setInterval(() => {
        if (sec === 59) {
            min++;
            sec = 0;
        } else {
            sec++;
        }

        timer.innerHTML = `${min}:${sec < 10 ? '0' + sec : sec}`;
    }, 1000);
}

function reset(){
    min = parseInt(min_orig)
    sec = parseInt(sec_orig)
    const timer = document.getElementById("time");
    timer.innerHTML = `${min_orig}:${sec_orig < 10 ? '0' + sec : sec}`;
    timer.style.color = "wheat";
    kill()
    


}
function kill(){
    // Set a fake timeout to get the highest timeout id
    var highestTimeoutId = setTimeout(";");
    for (var i = 0 ; i < highestTimeoutId ; i++) {
        clearTimeout(i); 
    }
}

function toggle(){
    if(running){
        kill()
        running = false
    } else {
        startCountdown()
    }
}
function preset(min){
    const actions = document.getElementById("actions")
    let min_input = document.getElementById("min");
    let sec_input = document.getElementById("sec");
    let secs = "00"
    min_input.value = min
    sec_input.value = secs
    set_timer(false)
    actions.innerHTML = ''
    action_status = false

}

function quick_actions(){
    const actions = document.getElementById("actions")
    if(action_status){
        actions.innerHTML = ''
        action_status = false
    } else{
        action_status = true
        actions.innerHTML = `<br>
            <button class="button red" onclick="preset(1)">1 Min</button>
            <button class="button red" onclick="preset(5)">5 Min</button>
            <button class="button red" onclick="preset(10)">10 Min</button> 
            <button class="button red" onclick="preset(15)">15 Min</button>
            <br>
            <br>
            <button class="button red" onclick="preset(20)">20 Min</button>
            <button class="button red" onclick="preset(30)">30 Min</button>
            <button class="button red" onclick="preset(45)">45 Min</button>`
    }
    
}
function menu_toggle(){
    var x = document.getElementById("menu");
    var toggle = document.getElementById("menu_toggle");
    if (x.style.display === "none") {
        toggle.innerHTML = '<i class="fa-solid fa-chevron-up"></i>'
        x.style.display = "block";
    } else {
        toggle.innerHTML = '<i class="fa-solid fa-chevron-down"></i>'
        x.style.display = "none";
    }
}