// This function gets the information entered by the user
// and displays it on the profile card.
function updateProfile() {

    // Get the information from the input boxes
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let color = document.getElementById("color").value;

    // Display the information on the profile card
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileEmail").textContent = email;
    document.getElementById("profileColor").textContent = color;

    // Change the profile card background to the favorite color
    document.querySelector(".profile").style.backgroundColor = color;
}

    async function loadItems() {
    let message = document.getElementById("apiMessage");
    let list = document.getElementById("apiItemList");

    message.textContent = "Loading items...";
    list.innerHTML = "";

    try {
        let response = await fetch("/api/items");

        if (!response.ok) {
            throw new Error("Could not load items.");
        }

        let items = await response.json();

        if (items.length == 0) {
            message.textContent = "No items found.";
            return;
        }

        message.textContent = "Items loaded successfully!";

        items.map(function(item) {
            let li = document.createElement("li");
            li.textContent = item.name;
            list.appendChild(li);
        });

    } catch (error) {
        message.textContent = "Something went wrong.";
    }
}

async function addApiItem() {
    let input = document.getElementById("apiItem");
    let message = document.getElementById("apiMessage");

    if (input.value == "") {
        message.textContent = "Please enter an item.";
        return;
    }

    try {
        let response = await fetch("/api/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: input.value
            })
        });

        if (!response.ok) {
            throw new Error("Could not add item.");
        }

        input.value = "";
        message.textContent = "Item added successfully!";
        loadItems();

    } catch (error) {
        message.textContent = "Something went wrong.";
    }
}
