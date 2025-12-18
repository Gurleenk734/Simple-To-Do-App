// creating variables

const todoInput=document.querySelector('.input');
const addbtn= document.querySelector('.Add');
const del= document.querySelector('.delete');
const clear= document.querySelector('.clear');
const todoList=document.querySelector('.list');

let selectedtodo=null;

// functions
function addTodo(){
    //reading input value
    const todoText= todoInput.value;
    if(todoText!==''){
        // creating a new list item
        const h3=document.createElement('h3');
        h3.textContent=todoText;

        todoList.appendChild(h3);
        // clearing the input field
        todoInput.value='';

            //event listener for deleting a todo
h3.addEventListener('click', function(event){
    // remove previous selection
if (selectedtodo) {
    selectedtodo.classList.remove('selected');
}

// select new todo
selectedtodo = event.target;
selectedtodo.classList.add('selected');

});
    }


}
function deleteTodo(){
    //which todo to delete
    if(selectedtodo){
        todoList.removeChild(selectedtodo);
        selectedtodo=null;
    }


}

function clearTodos(){    
    if (confirm('All todos will be cleared')) {
        todoList.innerHTML = '';
        selectedtodo = null;   // 🔥 reset selection
    }
}





// adding event listeners
addbtn.addEventListener('click', addTodo);
del.addEventListener('click', deleteTodo);
clear.addEventListener('click', clearTodos);
