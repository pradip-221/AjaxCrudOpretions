console.log("student post data");

let xhr = new XMLHttpRequest();

xhr.open('POST','https://jsonplaceholder.typicode.com/posts',true);

xhr.setRequestHeader('content-type','application/json');

const student = 
{
    name : "pradip",
    age : 22,
    course : "BCA"
}

xhr.send(JSON.stringify(student));

console.log("send data to the server");
