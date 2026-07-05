const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    if(taskInput.value===""){
        alert("Please enter a task");
        return;
    }

    const li=document.createElement("li");
    li.textContent=taskInput.value;

    li.addEventListener("click",function(){
        li.classList.toggle("completed");
    });

    const del=document.createElement("span");
    del.textContent="Delete";
    del.className="delete";

    del.onclick=function(e){
        e.stopPropagation();
        li.remove();
    };

    li.appendChild(del);
    taskList.appendChild(li);

    taskInput.value="";
});