let input = document.querySelector("#place");
let button = document.querySelector("button");
let message = document.querySelector(".ErrorMessage");
let value = input.value.trim();
let container = document.querySelector(".container");
let taskDiv = document.querySelector(".taskDiv");
let taskElement;
let counter = document.querySelector(".counter");
button.addEventListener("click", () =>{
    value = input.value.trim();
    if(!value){
        message.classList.remove("active");
        void message.offsetWidth
        message.classList.add("active");
        container.classList.remove("errorMessage");
        void container.offsetWidth
        container.classList.add("errorMessage");
    }else{
        // alert("Task added: " + value);
        taskElement = document.createElement("div");
        taskElement.classList.add("taskElement");
        taskElement.innerHTML = `
            ${value}
            <span class="item">
                <i class="fa-regular fa-pen-to-square edit"></i>
                <i class="fa-regular fa-trash-can delete"></i>
            </span>
        `;
        taskDiv.appendChild(taskElement);
        input.value = ""; // Clear the input field after adding the task
        if(taskDiv.children.length != 0) {
            container.appendChild(counter);
            counter.classList.add("show");
            counter.innerText = `${taskDiv.children.length}`;
        }
        if(button.innerText === "Update task") {
            counter.innerText = `${taskDiv.children.length - 1}`;
        };
        // for editing and deleting tasks
        taskElement.addEventListener("click", (e) => {
            if(e.target.classList.contains("delete")) {
                container.classList.remove("errorMessage");
                message.classList.remove("active");
                let deleteDiv =e.target.parentElement.parentElement;
                deleteDiv.classList.add("scalleZero");
                setTimeout(() => {
                    deleteDiv.remove();
                }, 300);
                if(taskDiv.children.length != 0) {
                    counter.innerText = `${taskDiv.children.length - 1}`;
                }
                if(counter.innerText == "0") {
                    counter.classList.remove("show");
                }
            }else if(e.target.classList.contains("edit")) {
                container.classList.remove("errorMessage");
                message.classList.remove("active");
                let newValue = e.target.parentElement.parentElement.textContent.trim();
                input.value = newValue;
                button.innerText = `Update task`;
                targetDiv = e.target.parentElement.parentElement;
                if(button.innerText === "Update task") {
                    button.addEventListener("click", () => {
                        targetDiv.textContent = input.value.trim();
                        targetDiv.appendChild(e.target.parentElement);
                        targetDiv.remove();
                        input.value = ""; // Clear the input field after updating
                        button.innerText = "Add Task";
                    });
                }
            }
        });
    }
    button.innerText = `Add task`;
})

input.addEventListener("click", () => {
    message.classList.remove("active");
    container.classList.remove("errorMessage");
});
// for counting tasks
