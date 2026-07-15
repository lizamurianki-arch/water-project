const form = document.getElementById("complaintForm");
const list = document.getElementById("complaintlist");
form.addEventListener("submit",function(e){
    e.preventDefault();
    const name = document.getElementById("name").Value;
    const location = document.getElementById("location").value;
    const issue = document.getElementById("issue").value;
    const li = document.createElement("li");
    li.textContent = name + "-" + location + "("+ issue + ")";
    klist.appendChild(li);
    alert("Complaint Submitted Successfully!");
    form.reset();
});