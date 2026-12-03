function register() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name");
    } else {
        document.getElementById("result").innerHTML =
            "Welcome " + name + "!";
    }
}
