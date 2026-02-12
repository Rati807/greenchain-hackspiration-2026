document.getElementById("activityForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const activity = document.getElementById("activity").value;

    const li = document.createElement("li");
    li.textContent = name + " performed: " + activity;

    document.getElementById("activityList").appendChild(li);

    document.getElementById("activityForm").reset();
});

