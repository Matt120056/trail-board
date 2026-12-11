# Applied Activity 6: Trail Board (Report)

Student name: Matt Pheaton
Database track: Track M (MySQL)
Trail name: WolfRidge Trail
My own test task:

Paste **text**, not screenshots. Put commands and output in code blocks. Never paste passwords.

## Links

```text
Repository: 
Pull Request (Mission 10):
Release (v1.0.0):
index.js on GitHub:
```

---

## Mission 0: Get Ready

Evidence 0

```text
git --version: git version 2.55.0
git config --global -l: filter.lfs.clean=git-lfs clean -- %f
filter.lfs.smudge=git-lfs smudge -- %f
filter.lfs.process=git-lfs filter-process
filter.lfs.required=true
user.name=Matt Pheaton
user.email=matthew.pheaton16@gmail.com
credential.helper=store
init.defaultbranch=main
node --version: v22.17.0
npm --version:  11.14.1
Database version query and output: SELECT VERSION (); 26.10.0


```

---

## Mission 1: The Web, Git and GitHub

Evidence 1.1

```text
Status code for /todos/1: GET | 200 OK
Status code for /todos/99999: GET | 404 NOT FOUND
```

```text
protocol:      https://
host:          trailboard.example
port:          :8080
path:          /tasks
query string:  ?done=true&limit=5
fragment:      #list
```

```text
What "stateless" means for a site with a login (one sentence): Stateless means the server forgets you as soon as it sends each response. Every request arrives as if it was from a stranger
```

Evidence 1

```text
pwd: /Users/mattpheaton/Trail_Board
git log --oneline: 98d008e (HEAD -> main) Add README and .gitignore
git remote -v: (base) ➜  Trail_Board git:(main) ✗ git remote -v
origin  https://github.com/Matt120056/trail-board.git (fetch)
origin  https://github.com/Matt120056/trail-board.git (push)
Repository link: https://github.com/Matt120056/trail-board.git
README text: Built by Matt Pheaton for the Sudbury Trail Crew. Trail of the week: Wolfridge Trail

The Trail length of the WR trail is around 6km with some swapy areas, keep distance from the big white pine. bears love to climb it!
```

Evidence 1.5: Console

```text
Page you used: https://www.leagueoflegends.com/en-us/
2 + 2: 4
document.title: 'League of Legends Homepage'
document.querySelectorAll("a").length: 49
```

---

## Mission 2: Plan Before You Build

```text
## MoSCoW

**Must**
- Add new trail maintenance jobs.
- Display a list of maintenance jobs.
- Allow users to mark jobs as completed using checkboxes

**Should**
- Include a category dropdown for each job (Clearing, Repair, Signage, Safety).
- Allow users to filter jobs by category.
- Display category labels beside each job.
- Allow users to delete jobs

**Could**
- Add colour-coded categories to make jobs easier to identify.

**Won't**
- Include user accounts or login features.
- Include GPS tracking or interactive trail maps.
```

```text
Wireframe (text art):
```

```text
- **Perceivable:** The app must use clear text, visible labels, checkboxes, and category colours so trail crew members can easily see and understand job information.
- **Operable:** The users can operate the app using buttons, dropdown menus, and checkboxes to add, complete, and delete maintenance jobs
- **Understandable:** The app uses simple instructions, clear labels like "New job," and easy to understand categories like Clearing, Repair, Signage, and Safety.
- **Robust:** The app will use standard HTML elements and accessible form controls so it can work with different browsers, devices, and assistive technologies.
```

```text
Mission 2 Pull Request link (merged):
git log --oneline: dcedc02 (HEAD -> main, origin/main, origin/HEAD) Merge pull request #1 from Matt120056/add-plan
31ba251 (origin/add-plan) your own message here - I accidentaly hit enter on this I was pulling the while stack over for reference and then hit enter and it all went through at once. I apended it so the commit is correct now.
59ca80c Added my trail note
98d008e Add README and .gitignore
(END)
```

---

## Mission 3: Build the Page in HTML

```html
Paste your complete index.html here
```

```text
W3C validator result line:
document.querySelectorAll("h1").length:
git log --oneline:
```

---

## Mission 4: Make It Look Like a Trail Board

```css
Paste your complete styles.css here
```

```text
Why does the header h1 need its own colour rule (specificity, one sentence):
```

```text
What changes at 768 px (one sentence):
```

```text
Contrast results (colour pair and ratio)
1. --ink on --birch:
2. white on --trail:
3. your own accent colour:
```

```text
getComputedStyle(document.body).backgroundColor:
git log --oneline:
```

---

## Mission 5: JavaScript

```js
Paste your complete script.js here (the Mission 5 version, or the final one if it still shows the same functions)
```

```text
document.querySelector("#task-count").textContent (after adding and ticking YOUR OWN TASK):
What the page shows when you type <b>bold?</b> as a task:
Breakpoint note (one sentence about the Scope panel):
Stretch (optional): filterTasks done? yes / no
git log --oneline:
```

---

## Mission 6: Fetch

```js
Paste loadSampleTasks and addTaskToPage here
```

```text
#load-message text when offline:
Status code for the /todoz test:
Why does fetch need await twice (one sentence):
```

```js
Paste your sendTask function here
```

```text
Status code and object printed by sendTask():
git log --oneline:
```

---

## Mission 7: Node

```text
Output of: node hello.js "YOUR OWN TASK"
Output of: node backup.js
```

```json
Paste your package.json here
```

```js
Paste lib/trailTools.js here (with countByCategory exported)
```

```text
Output of try-tools.js:
Output of git status (no node_modules):
git log --oneline:
```

---

## Mission 8: Express

```js
Paste your complete index.js (Mission 8 version, in-memory) here
```

```text
curl or Postman: command, then the status line, for each of the five calls (expect 201, 200, 200, 400, 204)
```

```text
Terminal log showing three requests from the logging middleware:
```

```text
await (await fetch("/tasks")).json() result in the Console:
What does next() do (one sentence):
git log --oneline:
```

---

## Mission 9A: Database design and SQL

```text
Text-art ERD (with NOT NULL, UNIQUE, DEFAULT marked):
```

```text
trail_id is allowed to be empty but category_id is not, because:
```

```sql
-- Your three CREATE TABLE statements
```

```text
SELECT * FROM categories; (result)
```

```sql
-- 1. INSERT with YOUR OWN TASK on YOUR TRAIL NAME
-- 2. UPDATE completed with a WHERE
-- 3. SELECT with two joins
-- 4. INSERT with category_id = 99, and the exact error message
-- 5. DELETE of the sample task
-- Paste the results for each
```

## Mission 9B: Express and the database

```text
.env.example:
git ls-files .env (must print nothing):
```

```js
Paste your complete db.js here (no passwords)
```

```js
Paste your complete index.js here (final, database version)
```

```text
Restart test:
1. SELECT * FROM tasks; (before restart):
2. Server restarted: yes / no
3. curl -i http://localhost:3000/tasks (after restart):
```

```text
SQL injection answer (two sentences):
git log --oneline:
```

```text
9B status: connected / not connected, see error
If not connected: exact error text and the steps you tried:
```

---

## Mission 10: Ship It

```text
Pull Request link:
Release link:
git tag:
git log --oneline:
```

```text
README text:
```

```text
Clean-clone test: the steps you ran, what failed, and what you fixed:
```

```text
Reflection 1 (one task, every layer it passes through):

Reflection 2 (the hardest thing and what you did):

Reflection 3 (login idea: which Missions would you extend, and why):
```

---

## Before you submit

- [ ] I replaced every placeholder (search for `YOUR`).
- [ ] The repository is public and the links open when I am logged out.
- [ ] No password, token or real `.env` is in this report or in the repository.
- [ ] My commit counts reach the numbers at the Trail Markers.
- [ ] I ran the clean-clone test.