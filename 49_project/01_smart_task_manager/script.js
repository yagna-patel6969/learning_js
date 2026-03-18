                                //DOM

const input = document.getElementById("taskInput");
const button = document.getElementById("addTask");
const list = document.getElementById("taskList");


                                //OOP OF TASK

class Task {
    constructor(text){
        this.text = text;
        this.time = new Date().toLocaleString();
        this.completed = false;
    }
}

                                //Load Tasks From Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

                                // Render tasks

function renderTasks(){
    list.innerHTML="";
    tasks.forEach((task,index)=>{
        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }           

        li.innerHTML=`<span>${task.text} <small>${task.time}</small></span>
        <button data-id="${index}">❌</button>`;

        li.addEventListener("click",()=>{
            task.completed=!task.completed;
            saveTasks();
        });

        li.querySelector("button").addEventListener("click",(e)=>{
            e.stopPropagation();
            tasks.splice(index,1);
            saveTasks();
        });

        list.appendChild(li);

    });
}


                                    //Save Tasks

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
    renderTasks();
}

                                    //Add task

button.addEventListener("click",()=>{
    let text = input.value.trim();

    if(text===""){
        alert("Task cannot be empty");
        return;
    }

    let task = new Task(text);

    tasks.push(task);

    input.value="";

    saveTasks();

});

                                    // Initial render
renderTasks();

                                    //Motivation Quote

const quoteBtn = document.getElementById("loadQuote");
const quoteText = document.getElementById("quote");

async function loadQuote(){

let res = await fetch("https://dummyjson.com/quotes/random");

let data = await res.json();

quoteText.textContent = `"${data.quote}" — ${data.author}`;

}

quoteBtn.addEventListener("click",loadQuote);