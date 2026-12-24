console.log("get data");

//state 0
let xhr = new XMLHttpRequest();

xhr.open('get','https://jsonplaceholder.typicode.com/posts',true);

xhr.send();

console.log("request sent");

