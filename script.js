const taskDescriptionbox = document.getElementById("taskDescription");
const listcontainer = document.getElementById("list-container");

function Addtask(){
  if (taskDescriptionbox.value.trim() === '') {
    alert("you must Write your task");// ensuring that it is not empty description.
    return;
  }
  const li = document.createElement("li");
  li.textContent = taskDescriptionbox.value;
  listcontainer.appendChild(li);
  let span = document.createElement("span");
  span.innerHTML = '&times;';//  the x
  li.appendChild(span); //  Adds it to each element.
  taskDescriptionbox.value = '';// empty the box at the end 
  
}

listcontainer.addEventListener("click", function(e){
   if( e.target.tagName === "LI"){
e.target.classList.toggle("checked");// if pressed on description it should cross it over.
   }
   else if (e.target.tagName==="SPAN"){// if pressed on the x it shpld remove it.
    e.target.parentElement.remove();
   }
}, false);