        let editEle = document.querySelector(".edit");
        let deleteEle = document.querySelector(".delete");
        let targetDiv;
        taskElement.addEventListener("click", (e) => {
            if (e.target.classList.contains("edit")) {
                input.value = e.target.parentElement.parentElement.textContent.trim();
                button.innerText = `Update task`;
                targetDiv = e.target.parentElement.parentElement;

            }
        })
    // let editEle = document.querySelector(".edit");
    // let deleteEle = document.querySelector(".delete");
    // editEle.addEventListener("click", () => {
    //     input.value = taskElement.textContent.trim();
    //     targetDiv = taskElement;
    //     button.innerText = "Update task";
    // })
    // deleteEle.addEventListener("click", () => {
    // })