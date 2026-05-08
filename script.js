//alert("loaded");

function greet() {
    var name = document.getElementById("nameInput").value;
    //alert("Hello, " + name + "!");
    document.getElementById("greeting").innerText = "Hello, " + name + "!";
}