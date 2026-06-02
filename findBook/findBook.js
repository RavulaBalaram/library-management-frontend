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
    const role = localStorage.getItem("role");
    let buttons=""
    if (role.toUpperCase() === "ADMIN"){
        container.innerHTML = `
            <h3>Book Details</h3>
            <input type="text" id="title" value="${book.title}"  placeholder="Title">
            <input type="text" id="author" value="${book.author}"  placeholder="Author">
            <input type="number" id="pages" value="${book.pages}"  placeholder="Pages">
            <input type="number" id="price" value="${book.price}"  placeholder="Price">
            <div class="btns">
                <button class="update-btn" onclick="updateBook(${book.id})">Update</button>
                <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
            </div>
        `
    }
    else{
        container.innerHTML = `
            <h3>Book Details</h3>
            <input type="text" id="title" value="${book.title}" readOnly placeholder="Title">
            <input type="text" id="author" value="${book.author}" readOnly placeholder="Author">
            <input type="number" id="pages" value="${book.pages}" readOnly placeholder="Pages">
            <input type="number" id="price" value="${book.price}" readOnly placeholder="Price">
            <div class="btns">
                <button class="view-btn" onclick="viewBook(${book.id})">View</button>
                <button class="borrow-btn" onclick="borrowBook(${book.id})">Borrow</button>
            </div>
            `;
    }

}
function updateBook(id) {
    window.location.href = `../updateBook/updatebook.html?id=${id}`;
}
function deleteBook(id) {
    window.location.href = `../deleteBook/deleteBook.html?id=${id}`;
}