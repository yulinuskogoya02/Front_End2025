var fullName = "John Doe";
var age = 20;
var isStudent = true;
var scores = [80, 90, 100];
var person = ["John Doe", 100];
window.onload = function () {
    document.getElementById("fullname").textContent = "fullName : " + fullName;
    document.getElementById("age").textContent = "age : " + age;
    document.getElementById("isStudent").textContent = "isStudent : " + isStudent;
    document.getElementById("scores").textContent = "scores : [" + scores.join(", ") + "]";
    document.getElementById("person").textContent = "person : ['" + person[0] + "', " + person[1] + "]";
};