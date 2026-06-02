const darklight = document.querySelector(".darklight");
const body = document.querySelector("body");
const madalbtn = document.querySelector(".madalbtn"); 
const madal = document.querySelector(".madal");
const exit = document.querySelector(".exit");
let mode = localStorage.getItem("mode")? localStorage.getItem("mode") : "light";
function darkmoode(info) {
    if (info == "dark") {
        body.classList.add("dark");
    } else {
        body.classList.remove("dark");
    }
}
    darkmoode(mode)
    darklight.addEventListener("click", () => {
        if(mode == "light"){
            mode = "dark";
            localStorage.setItem("mode", mode);
        }else{
            mode = "light";
        }
        darkmoode(mode)
        localStorage.setItem("mode", mode);
    })
madalbtn.addEventListener("click", () => {
    madal.classList.add("active");
})
exit.addEventListener("click", () => {
    madal.classList.remove("active");
})