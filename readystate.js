    let xhr = new XMLHttpRequest();

    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    xhr.onreadystatechange = function() {

        if(xhr.readyState==4) {
            console.log("Request Completed");

            if(xhr.status==200) {
                console.log("Success");
            }
            else {
                console.log("Failed");
            }
        }
        
    };

    xhr.onerror = function()
        {
            console.log("please check your internet connection");
        }

    xhr.send();