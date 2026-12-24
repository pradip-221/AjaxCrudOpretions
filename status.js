let xhr = new XMLHttpRequest();

xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

xhr.onload = function() {
    if(xhr.status==200)
    {
        console.log("succsess");
    }else
    {
        console.log("failed");
    }
};

xhr.send();