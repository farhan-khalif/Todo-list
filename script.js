// Accessing elements
const todolisttext = document.getElementById("todolisttext");
const todolistbtn = document.getElementById("todolistbtn");
const todolist = document.getElementById("todolist");

// Add event listener to add button
todolistbtn.addEventListener("click", function(){
    const inputvalue = todolisttext.value.trim(); // this variable holds the input text/value
    if(inputvalue !== "") { // check if input is not empty

        // Create li element
        const items = document.createElement("li");
        items.innerText = inputvalue; // giving li a content

        // Create delete button
        const deletebtn = document.createElement("button");
        deletebtn.innerText = "X"; // giving delete a content
        deletebtn.classList.add("deletebutton");

        //Add event listener to delete button
        deletebtn.addEventListener("click", function(){
            items.remove(); // removes li  its children
        });

        // Append delete button inside the li
        items.appendChild(deletebtn);

        // Append li to ul
        todolist.appendChild(items);

        // Clear input after clicking add button
        todolisttext.value = "";
    }
});
