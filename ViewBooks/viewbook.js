let data = document.getElementById("booksData");
let message = document.getElementById("message");
let searchInput = document.getElementById("searchProduct");

let allBooks = [];

message.innerText = "Loading books...";

fetch("http://localhost:8080/books")
    .then(async res => {
        if (!res.ok) {
            const msg = await res.text()
            throw new Error(msg);
        }
        return res.json();
    }).then(books => {
        if (books.length === 0) {
            message.innerText = "No books available.";
            return;
        }
        message.innerText = "";
        allBooks = books;
        displayBooks(allBooks);
    }).catch(err => {
        message.innerText = err.message;
        message.style.color = "red";
    });
function displayBooks(books) {
    let output = "";
    const role = localStorage.getItem("role");
    books.forEach(b => {
        let buttons = "";
        if (role && role.toUpperCase() === "ADMIN") {
            buttons = `
                <div class="btns">
                    <button class="update-btn" onclick="updateBook(${b.id})">Update</button>
                    <button class="delete-btn" onclick="deleteBook(${b.id})">Delete</button>
                </div>
            `;
        } else {
            buttons = `
                <div class="btns">
                    <button class="view-btn" onclick="viewBook(${b.id})">View</button>
                    <button class="borrow-btn" onclick="borrowBook(${b.id})">Borrow</button>
                </div>
            `;
        }  
        output += `
            <div class="card">
                <h2>${b.title}</h2>
                <p><strong>ID:</strong> ${b.id}</p>
                <p><strong>Author:</strong> ${b.author}</p>
                <p><strong>Pages:</strong> ${b.pages}</p>
                <p><strong>Price:</strong> ₹${b.price}</p>
                ${buttons}
            </div>
        `;
    });

    data.innerHTML = output;
}
let timer;
document.getElementById("searchBook").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer=setTimeout(()=>{
        let searchTerm = e.target.value.toLowerCase().trim();
        let filteredBooks = allBooks.filter(b =>
            b.title.toLowerCase().includes(searchTerm) || b.author.toLowerCase().includes(searchTerm)
        );
        if (filteredBooks.length === 0) {
        data.innerHTML = "";
        message.innerText = "No matching books found";
        message.style.color = "orange";
    } else {
        message.innerText = "";
        displayBooks(filteredBooks);
    }
    },400);
});
function updateBook(id) {
    window.location.href = `../updateBook/updatebook.html?id=${id}`;
}
function deleteBook(id) {
    window.location.href = `../deleteBook/deleteBook.html?id=${id}`;
}