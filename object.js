let student = 
{
    name : "pradip",
    age : 22
}

let data = JSON.stringify(student);
console.log('using stringfy ',data);

let response = '{"name":"Pradip","age":22}';

let db = JSON.parse(response);
console.log('using parse ' ,db);





