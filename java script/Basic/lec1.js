let btn = document.querySelector('#btn')
let section = document.querySelector('section')

// btn.addEventListener('click' ,() =>{
//    if( section.classList.contains('cot')) //!check
//    {
//         section.classList.remove('cot')
//    }
//    else{
//         section.classList.add('cot')
//    }
// })

btn.addEventListener('click' ,(event) =>{
    console.log(event)
    console.log(event.target)
    console.log(event.type)
//    section.classList.toggle('cot')
})