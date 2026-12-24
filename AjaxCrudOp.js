const api = "https://jsonplaceholder.typicode.com/posts";

let xhr = new XMLHttpRequest();

xhr.open('GET',api,true);

xhr.onload = function()
{
   if(xhr.status == 200)
   {
    let student = JSON.parse(xhr.responseText);
    console.log("student data " , student);

   }else
   {
    console.log(xhr.status);
   }
}

xhr.onerror = function()
{
    console.log("please check your internet connection");
}

xhr.send();

//post data

function addStudent()
{
  let student = 
  {
      name: "Pradip",
        course: "BCA",
        age: 22
  };

  let xhr = new XMLHttpRequest();

  xhr.open('POST',api,true);

  xhr.setRequestHeader('content-type','application/json');

   xhr.onload = function()
  {
    if (xhr.status == 201) {
        let response = JSON.parse(xhr.responseText);
        console.log('student added ' ,response);
    }else
    {
       console.log('request failed ', xhr.status);
    }
  }
  xhr.onerror = function()
  {
    console.log("network error");
  }
  xhr.send(JSON.stringify(student));
}

//update data 

function updatedata(id)
{
  let student = 
  {
     name: "Pradip Updated",
        course: "Java Full Stack",
        age: 22
  };

  let xhr = new XMLHttpRequest();

  xhr.open('PUT',api + "/" + id,true);

  xhr.setRequestHeader('content-type','application/json');

  xhr.onload = function()
  {
    if(xhr.status >= 200 && xhr.status < 300)
    {
        let response = JSON.parse(xhr.responseText);
        console.log("update data " ,response);
    }else
    {
        console.log("failed " , xhr.status);
    }

  }

  xhr.onerror = function()
  {
    console.log("please check connection");
  }
  xhr.send(JSON.stringify(student));
}
updatedata(1);

function deleteStudent(id)
{
    let xhr = new XMLHttpRequest();

    xhr.open('DELETE', api  + "/" + id,true);

    xhr.setRequestHeader('content-type','application/json');

    xhr.onload = function()
    {
        if(xhr.status >= 200 && xhr.status < 300)
        {
            console.log("student deleted succsess");
        }else
        {
            console.log("delete failed ", xhr.status);
        }
    }
    xhr.onerror = function()
    {
        console.log("please check internet connection");
    }
    xhr.send();
}

deleteStudent(1);






