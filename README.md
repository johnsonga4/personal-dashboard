his project is a personal dashboard that allows users to update their profile, manage a to-do list, and interact with a live API. The application uses HTML, CSS, JavaScript, Node.js, and Express.

Features

Profile updates and background color customization

To-do list management, sorting, and filtering

GET and POST API requests

Loading indicators and error handling

Cloud deployment using Render

API Endpoints

GET /api/items - Retrieves all API items.

POST /api/items - Adds a new item.

Running Locally

Install Node.js.

Run npm install.

Run npm start.

Open http://localhost:3000.

Deployment

The project was uploaded to GitHub and deployed using Render as a Node.js web service.

Build command: npm install

Start command: npm start

Environment Variables

PORT is used to configure the server port. The local default is 3000, and Render uses port 10000.

Additional Information

API items are stored in memory and reset when the server restarts.

Live Website
https://personal-dashboard-1dny.onrender.com/