let list=document.querySelector("#ul");
let add=document.querySelector("#button");
let input=document.querySelector("input");
function addelement(){
    let ele=document.createElement("li");
    list.prepend(ele);
    let y=document.createElement("p");
    ele.prepend(y);
    y.innerText=input.value;
    let x=document.createElement("button");
    ele.append(x);
    x.innerText="x";
    input.value="";
    x.addEventListener("click",()=>{
        ele.remove();
    });
}
add.addEventListener("click",addelement);
