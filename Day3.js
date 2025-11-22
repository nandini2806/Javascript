console.log("Hello");

const student={id:101,name:"nandini"};
for (const key in student) {

    
    const element = student[key];
     console.log(element);
     
}

//function declaration
function fun1(){
    console.log("Nandini"); 
}
//function calling
fun1();

function add(a,b) {
    console.log(a+b);  
}
add(10,12);

//template literal
const user="nandi";
const s=`Hello ${user}`;
console.log(s);

