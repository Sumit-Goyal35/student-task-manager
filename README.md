# Student Task Manager

Student Task Manager is a simple Single Page Application (SPA) that allows students to add and view homework tasks using a Node.js backend with local JSON file storage.

---

## Setup Instructions

Follow these steps to run the project locally:

### Backend Setup

1. Open terminal and navigate to backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```


3. Start the server:

```bash
npm start
```


The backend will run on:

```bash
http://localhost:5000
```


---

### Frontend Setup

1. Open the frontend folder

2. Open `index.html` in a browser  
(double click or right click → open with browser)

The application will load and connect to backend automatically.

---

## The Logic (How I Thought)

I first broke the problem into three simple parts: backend APIs, data storage, and frontend interface.

I started by setting up a Node.js server using Express and created two REST APIs — one to add a new task and another to fetch all tasks. This allowed the frontend to communicate with the backend in a clean and structured way.

For storage, instead of using a full database, I chose a local JSON file as a lightweight solution that still provides data persistence. Each time a task is added, the backend reads the existing file, appends the new task, and saves it back to disk.

On the frontend side, I built a simple Single Page Application using plain HTML, CSS, and JavaScript. When the page loads, it fetches all saved tasks from the backend and displays them. When a new task is added, the frontend sends a request to the backend and then reloads the updated task list dynamically without refreshing the page.

During development, I faced an issue where the page was reloading unexpectedly after adding tasks. After debugging, I realized it was caused by the Live Server tool auto-refreshing whenever the JSON file was updated. I resolved this by opening the HTML file directly in the browser, which ensured smooth SPA behavior.

Overall, this approach kept the application simple, efficient, and aligned with the given requirements.


---

## Output Screenshot

Below is the screenshot showing tasks added successfully:

![Student Task Manager Output](screenshot.png)

---

## Future Improvements

If given more time, I would:

- Add update task functionality
- Use a proper database like MongoDB or SQLite
- Add user authentication
- Improve UI with a modern frontend framework like React