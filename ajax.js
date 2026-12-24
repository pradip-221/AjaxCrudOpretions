console.log("ajax tutorial");

let btn = document.getElementById('btn').addEventListener('click',clickbutton);

function clickbutton()
{
    //configure xhr object

    //instantiate xhr object
    const xhr = new XMLHttpRequest();

    //open the object
    //Get Request
    xhr.open('GET','https://jsonplaceholder.typicode.com/posts/1',true);
    xhr.open('Post','https://jsonplaceholder.typicode.com/posts/1',true);

    //send data to server
    xhr.getResponseHeader('content-type','application/json')

    //what to do on progress 
    xhr.onprogress = function()
    {
        console.log('on progress');
    }

    //old way 
    xhr.onreadystatechange = function()
    {
        console.log("on ready state",xhr.readyState);   
    }

    //response is ready
    xhr.onload = function()
    {
        if(this.status === 200)
        {
                    console.log(this.responseText);

        }else
        {
            console.log("error occured");
        }
    }
    //send the request

    param = {"title":"foo","body":"bar","userId":"1"};

    xhr.send(param);   

}