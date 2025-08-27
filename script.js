const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container")

function addTask(){
    if(inputBox.value === ""){
        alert("You failed the write anything in the box..");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "&times;";
        li.appendChild(span);
    }
    inputBox.value = "";
     saveData();
}

listContainer.addEventListener("click", function(i) {
    if(i.target.tagName === "LI"){
        i.target.classList.toggle("checked");
         saveData();
    }
    else if(i.target.tagName === "SPAN"){
        i.target.parentElement.remove();
         saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function displayList() {
    listContainer.innerHTML = localStorage.getItem("data");
}
 displayList();
