const REGISTER_API = 'http://localhost:8080/HassanToDoList/Authorization/register';

document.querySelector("form").addEventListener("submit",async function (event) {
event.preventDefault();

  const firstName = document.getElementById("first-name").value;
  const lastName = document.getElementById("last-name").value;
  const emailAddress = document.getElementById("emailAddress").value;
  const userName = document.getElementById("userName").value;
  const phoneNumber = document.getElementById("phoneNumber").value
  const password = document.getElementById("password").value;

  const userData = {
    "firstName": firstName,
    "lastName": lastName,
    "emailAddress": emailAddress,
    "username": userName,
    "phoneNumber": phoneNumber,
    "password": password
  };
  console.log(userData.username);
  

  try {
    const response = await fetch(REGISTER_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error("Something went wrong!");
    }

    const data = await response.json();
    alert(data.message || "Registered successfully!");
    window.location.href = "login.html";
  } catch (error) {
    console.error("Error:", error);
    alert("Failed to register. Please try again.");
  }

})

//   async function create(userData) {
//     localStorage.setItem('user', JSON.stringify(userData));

//   const response = await fetch(REGISTER_API, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(userData)
//   })
//   .then(response => {
//     if (!response.ok) {
//       throw new Error("Something went wrong!");
//     }
//     return response.json();
//   })
//   .then(data => {
//     alert("Registered successfully!");
//     console.log(data);
//     window.location.href = "login.html";
//   })
//   .catch(error => {
//     console.error("Error:", error);
//     alert("Failed to register. Please try again.");
//   });
// });
//   }
