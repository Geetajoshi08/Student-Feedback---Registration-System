let form = document.querySelector("form");
let sname = document.querySelector("#name");
let email = document.querySelector("#email");
let course = document.querySelector("#course");
let feedback = document.querySelector("#feedback");
let hero = document.querySelector("#hero");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let row = `
        <div class="col">${sname.value}</div>
        <div class="col">${email.value}</div>
        <div class="col">${course.value}</div>
        <div class="col">${feedback.value}</div>
    `;

    hero.innerHTML += row;

    saveToLocalStorage();
    form.reset();
});
function saveToLocalStorage() {
    let data = {
        name: sname.value,
        email: email.value,
        course: course.value,
        feedback: feedback.value
    };

    let oldData = JSON.parse(localStorage.getItem("feedbacks")) || [];
    oldData.push(data);

    localStorage.setItem("feedbacks", JSON.stringify(oldData));
}
window.addEventListener("load", () => {
    let oldData = JSON.parse(localStorage.getItem("feedbacks")) || [];

    oldData.forEach(item => {
        hero.innerHTML += `
            <div class="col">${item.name}</div>
            <div class="col">${item.email}</div>
            <div class="col">${item.course}</div>
            <div class="col">${item.feedback}</div>
        `;
    });
});
