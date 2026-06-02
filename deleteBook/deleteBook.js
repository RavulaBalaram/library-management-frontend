function deleteBook() {
    const id = document.getElementById("deleteId").value;
    const responseBox = document.getElementById("deleteResponse");
    if (!id) {
        responseBox.innerText = "Please enter a Book ID";
        responseBox.style.color = "red";
        return;
    }
    responseBox.innerText = "Deleting...";
    responseBox.style.color = "black";
    fetch(`http://localhost:8080/books/${id}`, {
        method: "DELETE"
    }).then(async res => {
        if (!res.ok) {
            const msg = await res.text();
            throw new Error(msg);
        }
        return res.text();
    }).then(message => {
        responseBox.innerText = "✅ " + message;
        responseBox.style.color = "green";
    }).catch(err => {
        responseBox.innerText = "❌ " + err.message;
        responseBox.style.color = "red";
    });
}


const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const responseBox = document.getElementById("deleteResponse");

window.onload = function () {
    let info = document.getElementsByClassName("input-box")[0];
    if (id) {
        info.innerHTML=""
        responseBox.innerText = `Are you sure you want to delete Book ID: ${id}?`;

        const btn = document.createElement("button");
        btn.innerText = "Confirm Delete";

        btn.style.marginTop = "15px";
        btn.style.padding = "10px 15px";
        btn.style.backgroundColor = "red";
        btn.style.color = "white";
        btn.style.border = "none";
        btn.style.borderRadius = "5px";
        btn.style.cursor = "pointer";

        btn.onclick = confirmDelete;
        responseBox.appendChild(document.createElement("br"));
        responseBox.appendChild(btn);
    }
};

function confirmDelete() {
    fetch(`http://localhost:8080/books/${id}`, {
        method: "DELETE"
    })
    .then(async res => {
        if (!res.ok) {
            const msg = await res.text();
            throw new Error(msg);
        }
        return res.text();
    })
    .then(message => {
        responseBox.innerText = "✅ " + message;
        responseBox.style.color = "green";
    })
    .catch(err => {
        responseBox.innerText = "❌ " + err.message;
        responseBox.style.color = "red";
    });
}