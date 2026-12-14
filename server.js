const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method + " " + req.url);
    next();
});

app.use(express.static("public"));

let items = [
    { id: 1, name: "Finish homework" },
    { id: 2, name: "Study for quiz" }
];

app.get("/api/items", (req, res) => {
    res.json(items);
});

app.post("/api/items", (req, res) => {
    const newItem = {
        id: items.length + 1,
        name: req.body.name
    };

    if (!newItem.name) {
        return res.status(400).json({
            message: "Please enter an item name."
        });
    }

    items.push(newItem);

    res.status(201).json({
        message: "Item added successfully!",
        item: newItem
    });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running");
});