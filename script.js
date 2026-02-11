//array
const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];

//elements
const button = document.getElementById("showBtn");
const output = document.getElementById("output");

button.addEventListener("click", function () {

    // Clear previous list
    output.innerHTML = "";

    //forEach Array
    fruits.forEach(function (fruit) {
        console.log(fruit); // 

        // display on page
        const li = document.createElement("li");
        li.textContent = fruit;
        output.appendChild(li);
    });
});
