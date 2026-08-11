# Backend Exercise (~20–30 min)

Welcome! This exercise tests your Node.js and REST API skills using Express and SQLite.

---

## Setup

```bash
cd backend
npm install
npm run seed   # creates db/rickandmorty.db and inserts sample data
npm run dev    # starts the server at http://localhost:3001
```

You should see: `Rick & Morty API running on http://localhost:3001`

---

## The API

The server exposes three endpoints for a `characters` resource backed by a local SQLite database:

| Method | Path               | Expected behaviour                                  |
|--------|--------------------|-----------------------------------------------------|
| GET    | `/characters`      | Returns an array of all characters                  |
| GET    | `/characters/:id`  | Returns a single character object, or `404` if not found |
| POST   | `/characters`      | Accepts `{ name, status, species, origin }` JSON body, creates and returns the new character |

---

## Part 1 — Bug Fixes

The starter code has **3 bugs**. Find and fix all of them.

**Hints (read only if you're stuck):**

<details>
<summary>Hint for Bug 1</summary>

Try making a `POST /characters` request with a valid JSON body. What does `req.body` contain?
Check how Express middleware is registered in `src/server.js`.

</details>

<details>
<summary>Hint for Bug 2</summary>

Try `GET /characters/1`. Does the response look like a single character object or something else?
What happens when you request an ID that doesn't exist, e.g. `GET /characters/999`?
Look at how `better-sqlite3` statements are executed in `src/routes/characters.js`.

</details>

<details>
<summary>Hint for Bug 3</summary>

Try `POST /characters` with a valid body after fixing Bug 1. You should get a runtime error.
Read the error message carefully, then look at the `INSERT` statement in `src/routes/characters.js`.

</details>

---

## Part 2 — New Feature: Filtering

Extend `GET /characters` to support optional query parameters for filtering:

- `?name=Rick` — case-insensitive **partial** match on the `name` column
- `?status=Alive` — exact match on the `status` column
- Both params can be combined: `?name=Rick&status=Alive`
- If no params are provided the endpoint must still return all characters

**Requirements:**
- Use **parameterized queries** — do not concatenate user input directly into SQL strings
- Return an empty array `[]` when no characters match (not a `404`)
- The existing routes must continue to work correctly

**Example requests to verify your implementation:**
```
GET /characters?name=rick          → characters whose name includes "rick" (case-insensitive)
GET /characters?status=Dead        → characters with status "Dead"
GET /characters?name=alien&status=Alive → combined filter
GET /characters                    → all characters (unchanged)
```

---

## Stretch Goals (if you finish early)

- Add a `?species=` filter to `GET /characters`
- Add `?page=` and `?limit=` query params for simple pagination
- Return a `meta` object alongside `results` that includes `total` count

---

## Submission

When you're done, push your changes to the `backend-component` branch and open a PR against `main`.
