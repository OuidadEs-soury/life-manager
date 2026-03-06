let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function renderTasks(){

const list = document.getElementById("taskList")

list.innerHTML=""

tasks.forEach((task,index)=>{

const li=document.createElement("li")

li.innerHTML=task+" <button onclick='deleteTask("+index+")'>X</button>"

list.appendChild(li)

})

}

function addTask(){

const input=document.getElementById("taskInput")

tasks.push(input.value)

localStorage.setItem("tasks",JSON.stringify(tasks))

input.value=""

renderTasks()

}

function deleteTask(i){

tasks.splice(i,1)

localStorage.setItem("tasks",JSON.stringify(tasks))

renderTasks()

}

renderTasks()

let time=1500
let timer

function startTimer(){

timer=setInterval(()=>{

time--

let minutes=Math.floor(time/60)
let seconds=time%60

document.getElementById("timer").innerText=
minutes+":"+(seconds<10?"0":"")+seconds

if(time<=0){

clearInterval(timer)
alert("Focus session done!")

}

},1000)

}

function resetTimer(){

clearInterval(timer)

time=1500

document.getElementById("timer").innerText="25:00"

}

function setMood(mood){

document.getElementById("todayMood").innerText="Today mood: "+mood

localStorage.setItem("mood",mood)

}

document.getElementById("todayMood").innerText=
"Today mood: "+(localStorage.getItem("mood")||"None")