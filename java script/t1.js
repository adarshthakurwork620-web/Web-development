document.getElementById("myid").innerHTML = "<h1>Hello world </h1>"
document.getElementById("newPara").textContent = "<h1>this is new para</h1>"

document.getElementById("newPara").style.backgroundColor = "red"
document.getElementById("newPara").style.color = "white"

document.getElementById("newPara").style.displa

// setTimeout(function,timeout);

setTimeout(() => {
    // document.getElementById("myImg").src = "tiger.jpg"
    document.getElementById("myImg").width = "600"
    // document.getElementById("newPara")style.
},3000)

document.getElementById("myid").textContent
console.log(document.getElementById("myid"))

// setinterval(function,timeout)

// setInterval(() => {
// setInterval(() => {
//     document.getElementById("heading1").innerHTML = new Date().toLocaleString();
// },1000)

// function updateH1() {
//   document.getElementById("heading1").textContent = "oioiooi";
// }

function submission(event) {
  event.preventDefault();
  console.log(event);
  //       event.preventDefault();
  //   let name = document.getElementById("name").value;
  //   let password = document.getElementById("password").value;
  //   console.log(name);
  //   console.log(password);
}

function foo() {
  let container = document.getElementsByClassName("cot")[0];

  container.style.backgroundColor = "green";
}

let btn = document.querySelector("#toggle");
let body = document.querySelector("body");

btn.addEventListener("click", function (event) {
  console.log(event);
  
  // console.log(btn);
  // console.dir(btn)
    if (btn.innerHTML === "Dark") {
    btn.innerHTML = "light";
    body.style.backgroundColor = "black";
    body.style.color = "white";
  } else {
    btn.innerHTML = "Dark";
    body.style.backgroundColor = "white";
    body.style.color = "black";
  }
});


let btn2 = document.querySelector('#btn')
let section = document.querySelector('section')

btn2.addEventListener('click',() =>{
    if(section.classList.contains('cot'))
    {
        section.classList.remove('cot')
    }else{
        section.classList.add('cot')
    }
})


btn2.addEventListener('click',(event) =>{
    console.log(event);
    console.log(event.target);
    console.log(event.type);
    // section.classList.toggle('cot')
})

let obj = {
    namme: "Prinnce",
    age: 25
}

console.log(obj.namme)
console.log(obj['namme'])