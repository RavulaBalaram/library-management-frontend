const role = localStorage.getItem("role");
console.log(role.toUpperCase());
if (role.toUpperCase() == "USER") {
  document.querySelector('a[href="../addBooks/addBook.html"]').style.display = "none";
  document.querySelector('a[href="../updateBook/updatebook.html"]').style.display = "none";
  document.querySelector('a[href="../deleteBook/deleteBook.html"]').style.display = "none";
}

function showSection(section) {
  document.getElementById("homeSection").style.display = "none";
  document.getElementById("booksSection").style.display = "none";
  document.getElementById("profileSection").style.display = "none";

  if (section === "home") {
    document.getElementById("homeSection").style.display = "block";
  }

  if (section === "books") {
    document.getElementById("booksSection").style.display = "block";
    loadBooks(); // fetch books
  }

  if (section === "profile") {
    document.getElementById("profileSection").style.display = "block";
    loadProfile(); // fetch profile
  }
}

function loadBooks() {
  fetch("http://localhost:8080/books")
    .then(res => res.json())
    .then(books => {
      let totalPrice = 0;
      for (let b of books) {
        totalPrice += b.price;
      }
      let maxBook = books.reduce((max, b) => b.price > max.price ? b : max, books[0]);
      let minBook = books.reduce((min, b) => b.price < min.price ? b : min, books[0]);
      console.log(maxBook);
      console.log(minBook);
      let output = `
                    <div class="card">
                        <p>Total Books: ${books.length}<p>
                        <p>Total Books Price: ${totalPrice}<p>
                        <p>Least Expensive Book: ${minBook.price} </p>
                        <p>Most Expensive Book: ${maxBook.price} </p>
                    </div>
                `;
      document.getElementById("booksData").innerHTML = output;
    });
}

function loadProfile() {
  const id = localStorage.getItem("userId");
  fetch(`http://localhost:8080/users/${id}`, {
    method: "GET"
  })
    .then(res => res.json())
    .then(user => {
      document.getElementById("name").textContent = user.fullName;
      document.getElementById("email").textContent = user.email;
      document.getElementById("mobile").textContent = user.mobileNumber;
      document.getElementById("roleText").textContent = user.loginBy;
    });
}