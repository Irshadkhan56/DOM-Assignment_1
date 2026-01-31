    let heading= document.getElementById("heading");

    heading.innerText = "Welcome to JavaScript DOM";
    
        


function textchange(){
    let paragraph = document.getElementById("para")
    paragraph.innerText = "Paragraph text changed!"
}



 let change = document.getElementById("color")

change.addEventListener("click", function()
{
    document.body.style.backgroundColor = "lightblue"
})


let btn = document.getElementById("alert")
btn.addEventListener("click", function(){
    alert(" DOM is Working")
})




let input = document.getElementById("textInput");
let button = document.getElementById("updateBtn");
let paragraph = document.getElementById("result");

 button.addEventListener("click", function () {
 paragraph.innerText = input.value;
});