# Trail Board: Enter the wild!

Built by Matt Pheaton for the Sudbury Trail Crew.

Trail of the week: Wolfridge Trail

The Wolfridge Trail is approximately 6 km long and has some swampy areas. Keep your distance from the large white pine trees because bears like to climb them!

## What it is

Trail Board is a task management application designed to help Remi's crew organize and track trail maintenance work. Crew members can use the application on their phones while outdoors to add maintenance tasks, organize them by category, mark completed work, and remove tasks when they are finished. The application saves tasks in a MySQL database so the information is still available after the server restarts.

## Tech used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL
- mysql2
- dotenv
- nodemon

## Setup

Clone the repository and enter the project folder:

```bash
git clone https://github.com/Matt120056/trail-board.git
cd trail-board
```

Install the required packages:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Open `.env` and enter your own MySQL connection details. Do not share or commit your database password.

Load the database schema using MySQL:

```bash
mysql -u root -p < database/schema.sql
```

Alternatively, open `database/schema.sql` in MySQL Workbench and run the SQL statements.

## How to run

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

## API

| Method | Route | What it does | Success code |
| ------ | ----- | ------------ | ------------ |
| GET | `/hello` | Checks that the server is running | 200 |
| GET | `/about` | Displays information about the project | 200 |
| GET | `/categories` | Lists all task categories | 200 |
| GET | `/tasks` | Lists all tasks; supports `?done=true` to show completed tasks | 200 |
| POST | `/tasks` | Creates a new task | 201 |
| PATCH | `/tasks/:id` | Changes a task's completed status | 200 |
| DELETE | `/tasks/:id` | Deletes a task | 204 |

## Author

**Matt Pheaton**

Trail: Wolfridge Trail