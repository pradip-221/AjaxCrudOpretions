console.log("get data fetch");

let xhr = new XMLHttpRequest();

xhr.open('GET','https://jsonplaceholder.typicode.com/users',true)

xhr.onload = function()
{
    if(xhr.status == 200)
    {
     console.log(this.responseText);
    }else
    {
        console.log("request failed");
    }

}

xhr.send();
