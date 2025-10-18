let list = document.querySelectorAll(".naviagtion li")
function activateLink(){
    list.forEach(item=>{
        item.classList.remove("hovered")
    })
    this.classList.add("hovered")
}

list.forEach((item) => item.addEventListener("mouseover" , activateLink))


let toggle = document.querySelector(".toggle")
let naviagtion = document.querySelector(".naviagtion")
let main = document.querySelector(".main")

toggle.onclick = function(){
    naviagtion.classList.toggle("activa")
    main.classList.toggle("activa")
}