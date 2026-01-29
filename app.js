const yesbtn = document.getElementById("yesbtn")
const nobtn = document.getElementById("nobtn")

yesbtn.addEventListener("click", () => {
alert("thank youuuuu i will definetly be your valentine❤️❤️❤️❤️❤️❤️❤️")
})

nobtn.addEventListener("mouseover", ()=>{
    let top = Math.floor(Math.random()*90)
     let left = Math.floor(Math.random()*90)

     nobtn.style.position= "absolute";
     nobtn.style.top = `${top}%`
     nobtn.style.left = `${left}%`


})
