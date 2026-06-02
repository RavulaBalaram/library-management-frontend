let container = document.getElementById("formContainer");
let message = document.getElementById("message");
function getBook() {
    let id = document.getElementById("bookId").value;
    message.innerText = "Fetching book...";
    fetch(`http://localhost:8080/books/${id}`)
        .then(async res => {
            if (!res.ok) {
                const msg = await res.text()
                throw new Error(msg);
            }
            return res.json();
        }).then(book => {
            if (!book)
                throw new Error("Book Not Found")
            message.innerText = "";
            showForm(book);
        }).catch(err => {
            container.innerHTML = "";
            message.innerText = err.message;
            message.style.color = "red";
        });
}
function showForm(book) {
    container.innerHTML = `
        <h3>Edit Book</h3>
        <input type="text" id="title" value="${book.title}" placeholder="Title">
        <input type="text" id="author" value="${book.author}" placeholder="Author">
        <input type="number" id="pages" value="${book.pages}" placeholder="Pages">
        <input type="number" id="price" value="${book.price}" placeholder="Price">

        <button onclick="updateBook(${book.id})">Update Book</button>
    `;
}
function updateBook(id) {
    let updatedBook = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        pages: document.getElementById("pages").value,
        price: document.getElementById("price").value
    };
    message.innerText = "Updating...";
    fetch(`http://localhost:8080/books/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedBook)
    }).then(async res => {
        if (!res.ok) {
            const msg = await res.text();
            throw new Error(msg);
        }
        return res.json();
    }).then(() => {
        container.innerHTML = "";
        message.innerText = "✅ Book updated successfully";
        message.style.color = "green";
    }).catch(err => {
        message.innerText = err.message;
        message.style.color = "red";
    });
}
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
window.onload = function () {
    let info = document.getElementsByClassName("search-box")[0];
    if (id) {
        info.innerHTML = "";
        fetchBook(id);
    }
};
function fetchBook(id) {
    message.innerText = "Fetching book...";
    fetch(`http://localhost:8080/books/${id}`)
        .then(async res => {
            if (!res.ok) {
                const msg = await res.text()
                throw new Error(msg);
            }
            return res.json();
        }).then(book => {
            message.innerText = "";
            showForm(book);
        }).catch(err => {
            container.innerHTML = "";
            message.innerText = err.message;
            message.style.color = "red";
        });
}