// console.log(1);
// console.log(2);

// setTimeout(function(){
// console.log('hello');
// },5000)

// setTimeout(function(){
//     console.log('bye bye');
// },3000)


// setTimeout(function(){
//     console.log('Sevinch');
// },2000)

// console.log(3);
// console.log(4)

// fetch('https://jsonplaceholder.typicode.com/users')
// .then((data)=>{
//     return data.json()
// })
// .then((getData)=>{
//     console.log(getData);
    
// })
const Sevinch = async()=>{
    console.log('Loading.....');

    let request= await fetch('https://jsonplaceholder.typicode.com/users')
    let data = await request.json()
    console.log(data);
    
    
}
Sevinch()
