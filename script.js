//alert("loaded");

function greet() {
    var name = document.getElementById("nameInput").value;
    
    document.getElementById("greeting").innerText = "Hello, " + name + "!";
}