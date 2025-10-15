
// const LOGIN_API = 'http://localhost:8080/HassanToDoList/Authorization/login';

// document.getElementById("login-form").addEventListener("submit", async function (event) {
//   event.preventDefault();

//   const username = document.getElementById("username").value;
//   const password = document.getElementById("password").value;

//   const loginData = {
//     username: username,
//     password: password
//   };

//   if (!username || !password) {
//     throw new Error("Username and password are required.");
//   }

//   try {
//     const response = await fetch(LOGIN_API, {
//       method: "POST",
//       headers: {
//         "content-Type": "application/json"
//       },
//       body: JSON.stringify(loginData)
//     });

//     if (!response.ok) {
//       throw new Error("Login failed");
//     }

//     const data = await response.json();
//     alert("Login successful!");
//     window.location.href = "dashboard.html";
//   } catch (error) {
//     console.error("Error:", error);
//     alert("Invalid username or password.");
//   }
// }

const LOGIN_API = 'http://localhost:8080/HassanToDoList/Authorization/login';

document.getElementById("login-form").addEventListener("submit", async function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Username and password are required.");
    return;
  }

  const loginData = {
    username: username,
    password: password
  };

  try {
    const response = await fetch(LOGIN_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(loginData)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Login failed");
    }

    const data = await response.json();
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("Login error:", error);
    alert("Invalid username or password.");
  }
});
