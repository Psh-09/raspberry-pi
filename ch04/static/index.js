const lt = document.getElementById("lt");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

btn1.addEventListener("click", () => {
    window.location = 'http://10.150.2.10:5000/on';
    lt.src = "../static/on.png";
});

btn2.addEventListener("click", () => {
    window.location = 'http://10.150.2.10:5000/off';
    lt.src = "../static/off.png";
});
