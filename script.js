const responseBox = document.getElementById("response");

function setActiveTab(active, inactive) {
  active.classList.add("active");
  inactive.classList.remove("active");
}

function showLogin() {
  document.getElementById("loginForm").style.display = "flex";
  document.getElementById("signupForm").style.display = "none";

  setActiveTab(
    document.getElementById("tabsbtn1"),
    document.getElementById("tabsbtn2")
  );
}

function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "flex";

  setActiveTab(
    document.getElementById("tabsbtn2"),
    document.getElementById("tabsbtn1")
  );
}

/* Message */
function showMessage(msg, color) {
  responseBox.textContent = msg;
  responseBox.style.color = color;
}

/* Signup */
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    fullName: userName.value.trim(),
    mobileNumber: userNumber.value.trim(),
    email: userEmail.value.trim(),
    password: userPassword.value.trim()
  };

  try {
    const res = await fetch("http://localhost:8080/users/signup", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error(await res.text());

    showMessage("Signup successful", "green");
    signupForm.reset();
    showLogin();

  } catch (err) {
    showMessage(err.message, "red");
  }
});

/* Login */
document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const btn = this.querySelector("button");
  btn.disabled = true;
  btn.innerText = "Logging in...";

  let data = {
    email: loginEmail.value.trim(),
    password: loginPassword.value.trim()
  };

  try {
    const res = await fetch("http://localhost:8080/users/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error(await res.text());

    const result = await res.json();

    if (result.success) {
      localStorage.setItem("role", result.loginBy);
      localStorage.setItem("userId", result.id);
      showMessage("Login successful", "green");

      setTimeout(() => {
        window.location.href = "./homePage/homePage.html";
      }, 800);
    } else {
      throw new Error(result.message);
    }

  } catch (e) {
    showMessage(e.message, "red");
  } finally {
    btn.disabled = false;
    btn.innerText = "Login";
  }
});