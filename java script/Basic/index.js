// // console.log use for display
// console.log("Hello Sai!!")

// // for pop-up
// alert("Saijee")

// // for error .error()
// console.error("ERROR")
// // for warning .warn()
// console.warn("WARNING")

// // To take input from user by using prompt()
// let myname = prompt("NAME:")
// console.log(myname)// FOR PRINT 

// // for comfirmetion - using confirm(). 
// let result = confirm("sure?")
// console.log(result)

// // let , var , const - keyword which used to declare variable
// // var -> for global scope
// // let -> for function scope
// // block scope  [in curly braces->{}]

// var names = "SAIJEE"
// let name1= "ADARSH"
// const pie = 3.14
// {
//     var name3= "aman"
//     let name4= "rishi"
// }

// // pie = 34
// console.log(names)
// console.log(name1)
// console.log(name3)

// // question ---1
// var admin = "ADMIN"
// var input = prompt("Enter your name:")
// console.log(input)
// if (input == admin)
// {
//     alert("WELCOME ADMIN")
// }
// else
// {
//     alert("💣⚡ACCESS DENIED💀")
// }

// //question---2

// var AGE = prompt("Enter your Age:")
// console.log(input)
// if (AGE >=18)
// {
//     alert("You are Eligible to vote")
// }
// else
// {
//     alert("You are not Eligible to vote")
// }

// // question---3

// var num = prompt("Enter a Number:")
// console.log(num)
// if (num%2==0)
// {
//     alert("Even number")
// }
// else
// {
//     alert("odd number")
// }

// //question---4

// var temp = prompt("Enter the TEMP:")
// // console.log(temp)
// if (temp>=30)
// {
//     alert("Hot")
// }
// if (temp<30 && temp>=15)
// {
//     alert("Normal")
// }
// else
// {
//     alert("Cold")
// }

let btn = document.querySelector('#toggle')
let body = document.querySelector("body")

btn.addEventListener('click' , function(){
   if(btn.innerHTML === "Dark")
    {
        btn.innerHTML = 'Light'
        body.style.backgroundColor = 'black'
        body.style.color = 'white'
    }
    else
    {
        btn.innerHTML = 'Dark'
        body.style.backgroundColor = 'white'
        body.style.color = 'Black'
    }

})