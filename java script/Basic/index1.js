// //question---5


// var marks = prompt("Enter you Marks:")
// console.log(marks)
// if (marks>100 )
// {
//     alert("Invaild input")
// }
// if (marks <= 100 && marks >= 90 )
// {
//     alert(" GRADE :A")
// }
// if (marks<90 && marks>=70)
// {
//     alert("GRADE :B")
// }
// if (marks<70 && marks>=50)
// {
//     alert("GRADE :C")
// }
// else
// {
//     alert("FAIL")
// }

// // question---6

// const amount = 10000
// var withdrawl = prompt("Enter withdrawl amount:")
// console.log(withdrawl)
// if (withdrawl<=10000) 
// {
//    alert("Transaction successful") 
// } 
// else 
// {
//    alert("INsufficient Balance") 
// }

// //question---7
// let n = prompt("Enter a number:")
// console.log(n)
// let multi = 0
// for (let i = 1; i <= 10 ; i++) 
// {
//     multi1 = n*i
//     console.log(multi1)
// }

// // question---6

// let num = prompt("Enter a number:")
// console.log(num)
// let sum = 0
// for (let i = 1; i <= n ; i++) 
// {
//     sum = sum+i
//     console.log(sum)    
// }

// let arrowfun = (para1,para2) => 
// {
//     console.log("hello from arrow function")
//     console.log(para1)
//     console.log(para2)
// }

// arrowfun("saijee","adarsh")

// let sai = (a,b) => a*b
// console.log(sai(3,9));



// let dtr = "saijee"


// dtr.length

// dtr.toUpperCase()

// // dtr[0] = s
// dtr.trim()


// dtr.slice(-5,-3)
// dtr.substring()
// dtr.charAt(3)

// let arrowfun =(para1,para2) =>
// {
//     console.log("hello from arrow function")
//     console.log(para1)
//     console.log(para2)
// }
// arrowfun("Adarsh","Thakur")

//! Prepairing object
const person = {
    firstName: "Adarsh",
    lastname: "Thakur",
    age: 20,
    state: "Bihar",
    prints: function(){
        console.log(`My name is ${this.firstName} ${this.lastname} and age is ${this.age}`);
    }
}

//! added key
//person.lastname = "Thakur"

//! accesing value
//console.log(person.age)
//console.log(person['age'])

//! updating the keys
//person.age= 19

//! output
//console.log(person.prints())

//! key in -> in object 

// for(let i in person){
//     console.log(i)
// }

//! Another way to call object by Object keyword
// Object.keys(person).forEach(key => {
//     console.log(key)
// })

// Object.values(person).forEach(values => {
//     console.log(values)
// })

//! Combine the key and value together
Object.entries(person).forEach(([key,value]) => {
    console.log(key,value);
});


