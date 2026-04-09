document.getElementById("h1").addEventListener("click", () => alert("hello"));

document.getElementById("btn").addEventListener("click", (e) => {
    e.preventDefault();
    alert("form submitted");
});
