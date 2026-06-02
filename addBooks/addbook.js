document.getElementById("savedata").addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        pages: parseInt(document.getElementById("pages").value),
        price: parseFloat(document.getElementById("price").value),
    };
    fetch("http://localhost:8080/books", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }).then(async res => {
            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg);
            }
            return res.json();
        }).then((val) => {
            // console.log(val);
            document.getElementById("response").innerHTML = `<h1 style="color:green;">Data Saved</h1>`;
        })
        .catch(err => {
            // console.error(err);
            document.getElementById("response").innerHTML = `<h1 style="color: red;">${err.message}</h1>`;
        });
})