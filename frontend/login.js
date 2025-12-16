function login(role) {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // validate ENSIA email
    const regex = /^[a-zA-Z0-9._%+-]+@ensia\.edu\.dz$/;

    if (!regex.test(email) || password == "") {
        alert("Email must end with @ensia.edu.dz OR password cannot be empty");
        return;
    }
    else { 
        window.location.href= "main2.html";
        alert("Logged in succesfully");
    }

    
}


function loginS() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const regex = /^[a-zA-Z0-9._%+-]+@ensia\.edu\.dz$/;

  if (!regex.test(email) || password === "") {
    alert("Email must end with @ensia.edu.dz OR password cannot be empty");
    return;
  }

  // Ask user if they want to log in as Staff or Admin
  const role = prompt("Log in as (staff/admin)?").toLowerCase();

  if (role === "staff") {
    alert("Logged in successfully as Staff");
    window.location.href = "staff.html";  // replace with your Staff page URL
  } else if (role === "admin") {
    alert("Logged in successfully as Admin");
    window.location.href = "admin.html";  // replace with your Admin page URL
  } else {
    alert("Invalid choice. Please enter 'staff' or 'admin'");
  }
}

