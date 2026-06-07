fetch("https://jsonplaceholder.typicode.com/users")

.then(response => response.json())

.then(data => {

    let output = "";

    data.forEach(user => {

        output += `
            <div>
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <hr>
            </div>
        `;
    });

    document.getElementById("result").innerHTML = output;
})

.catch(error => {

    document.getElementById("result").innerHTML =
    "Unable to fetch data.";

});