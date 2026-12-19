//question 1

// let number = function()
// {
//     let num = prompt("enter a number");
//     if (num < 0) 
//     {
//         alert("the number is negative>");
//     } 
//     else if (num > 0) 
//     {
//         for (let i = 1; i < num; i++)
//             {
//                  console.log(i);
//             }
//     }        
// }

// console.log(number());

//question 2

// let num = prompt("enter a number");
// if (num % 2 == 0)
// {
//     alert("the number is even");
// }       
// else
// {
//     alert("the number is odd");
// }   

// question 3

// let string = function()
// {
//     let str = prompt("enter a string");     
//     let count = 0;
//     for (let i = 0; i < str.length; i++)
//     {
//         if (str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u")  
//         {
//             return count++;
//         }
//     }
// }
// string();

// question 4

// let string = function()
// {
//     let str = prompt("Enter a string");     
//     let reverse = "";
//     for (let i = str.length - 1; i >= 0; i--)
//     {
//         reverse += str[i];
//     }
//     console.log(reverse);
// }
// string();

// question 5

// let number = function()
// {
//     let num = prompt("enter a number");
//     let sum = 0;
//     for (let i = 1; i <= num; i++)
//     {
//         sum += i;
//     }
//     console.log(sum);
// }
// number();

// question 6

// let number = function()
// {
//     let num = prompt("enter a number");
//     let factorial = 1;
//     for ( let i = 1 ;i <=num ; i++)
//     {
//         factorial=factorial*i;
//     }
//     console.log(factorial);
// }
// number();    

// question 7

// let string = function()
// {
//     let str = prompt("Enter a string :")
//     let space_count = 0;
//     for (let i = 0; i < str.length; i++)
//     {
//         if (str[i] === " ") {
//             space_count++;
//         }
//     }
//     console.log(space_count);
// }
// string();

// question 9

// let number = function()
// {    
//     let num = prompt("enter a number:");
//     for (let i = 1; i <= num; i++)
//     {
//         if (i % 2 == 0) 
//         {
//             console.log(i);
            
//         }
//     }
// }
// number();

// question 10

// let string = function()
// {
//     let str = prompt("Enter a string :")
    
//     let reverse = "";   
//     for (let i = str.length - 1; i >= 0; i--)
//     {
//         reverse += str[i];
//     }
//     if (str === reverse)
//     {
//         console.log("the string is a palindrome");
//     }  
//     else
//     { 
//         console.log("the string is not a palindrome");
//     }                             
// }
// string();
// x=5
// var x
// console.log(x)

// let y = 5
// console.log(y)

// z=5
// let z
// console.log(z)

//ARRAYS

let cars = ["BMW","Porche","Lamborgini"]
let arr=[
    1,
    10,
    20.2,
    "bmw",
    true,
    [1,2,3,4,5],
    function()
    {
        console.log("hello baccho")
    },
    (a,b)=>a*b,
    (message)=>
    {
        console.log("arrow function initialized in arrays")
        console.log(message)
    }
]
// console.log(arr)
// console.log(arr[6])
// console.log(arr[7](5,4))
// console.log(arr[8])

// ===> FUNCTIONS OF ARRAYS <===

// Array length
// Array toString()
// Array at()
// Array join()
// Array pop()
// Array push()
// Array shift()
// Array unshift()

// Array isArray()
// Array delete()
// Array concat()
// Array copyWithin()
// Array flat()
// Array slice()
// Array splice()
// Array toSpliced()
 

// console.log(arr.length)
// console.log(cars.toString())
// console.log(typeof cars)
// console.log(arr.at(3))
// console.log(cars.join(";"))
// cars.push("jaguar")//addition
// console.log(cars)
// cars.pop()    
// console.log(cars)   //deletion
// console.log(cars.slice(1,2))
// cars.splice(0,2,"Thar","Scropio")
// console.log(cars.splice(0,2,"Thar","Scropio"))

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.splice(2, 0, "Lemon", "Kiwi");
// console.log(fruits)

// for( let i of fruits)
// {
//     console.log(i)
// }

// 1st way
// for (let i=0;i<cars.length;i++)
// {
//     console.log(cars[i])
// }

// for i in cars -- in python
// 2nd way

for ( let i of cars)
{
    console.log(i)
}
