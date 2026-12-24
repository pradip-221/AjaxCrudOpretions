console.log("get api call");

 let xhr = new XMLHttpRequest();

 xhr.open('POST','https://jsonplaceholder.typicode.com/users',true);

 xhr.getResponseHeader('content-type','application/json');
 
 const student = {
    name : "pradip",
    age : 22,
    designation : "developer"
 }

 xhr.send(JSON.stringify(student));
 console.log("request send succsefully");

