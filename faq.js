let accord = document.querySelectorAll(".accord");
accord.forEach((e) => {
   let question = e.querySelector("img");
   let answer = e.querySelector(".answer")


question.addEventListener("click", () => {
    answer.classList.toggle("active");

    if (answer.classList.contains("active")){
        question.src = "./assets/images/icon-minus.svg";
    }else {
         question.src = "./assets/images/icon-plus.svg";
    }
});
});