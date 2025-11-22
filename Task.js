const employees=[
    {id:101,name:'yash mahale',department:'IT',salary:26000,age:25},
    {id:102,name:'nandini patil',department:'HR',salary:30000,age:23},
    {id:103,name:'kalyani desale',department:'Sales',salary:76000,age:24},
    {id:104,name:'tushar patil',department:'Manufacture',salary:96000,age:27},
    {id:105,name:'pradip mali',department:'IT',salary:20000,age:25}
];
// const names=employees.map(emp =>emp.name)
// console.log(names);

// const dept=employees.map(emp=>`${emp.name} :${emp.department}`);
// console.log(dept);

// const ages=employees.filter(emp=>emp.age>24)
// console.log(ages);

// const salaries=employees.filter(emp=>emp.salary>30000)
// console.log(salaries);

// console.log("names from it department");
// const emp1=employees.filter(emp=>emp.department=="IT").map(emp=>emp.name.toUpperCase());
// console.log(emp1);

// const emp2=employees.filter(emp=>emp.name.startsWith("k")).map(emp=>emp.name);
// console.log(emp2);

//const emp3=emp2.filter(emp=>emp.split(" ")).map(emp=>emp.name.toUpperCase());


// console.log("======hiike======");

// const it=employees.filter((emp)=>emp.department=="IT").map((emp)=>({
//     id:emp.id,
//     name:emp.name,
//     department:emp.department,
//     oldsalary:emp.salary,
//     newsalary:emp.salary+5000,
//     age:emp.age,
// }));
// console.log(it);

console.log("Way 2");
const empIt=employees.filter((emp)=>emp.department=="IT").map(emp =>({...emp,newsalary:emp.salary+5000}));
console.log(empIt);

const v=employees.every(emp=>emp.salary>50000);
console.log(v);

const v1=employees.some(emp=>emp.salary>50000);
console.log(v1);

const v3=employees.sort((emp1,emp2)=>emp2.salary-emp1.salary);
console.log(v3[0]);






