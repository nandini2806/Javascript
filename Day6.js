// function f1() {
//     for (let index = 1; index <= 10; index++) {
//         console.log(index);  
//     }
// }

// function f2() {
//     for (let index = 21; index <= 30; index++) {
//         console.log(index);  
//     }
// }

// f1();
// f2();

function af1() {
    setTimeout(() => {
        for (let index = 1; index <= 10; index++) {
        console.log(index);  
    }
    }, 4000);
    
}

function af2() {
    for (let index = 21; index <= 30; index++) {
        console.log(index);  
    }
}

af1();
af2();


console.log("============API CAll============");

// async function getData(){

// try{
// const res= await fetch("https://jsonplaceholder.typicode.com/todos/1");
// const data=await res.json();
// console.log(data);
// }
// catch(error){
// console.log(error);
//  }
// }
// getData();

function getData2() {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((rawData)=>rawData.json())
    .then((response)=> console.log(response))
    .catch((error)=> console.log(error))

}
getData2();