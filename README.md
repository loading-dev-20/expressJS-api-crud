# Express + MongoDB CRUD API

## Setup

1. Install Node.js (version 22 or newer is a safe choice).
2. Get a MongoDB database, using one of these:
   - **Local:** install MongoDB Community Server. The default address in `.env.example` works.
   - **Cloud:** create a free cluster on MongoDB Atlas, add a database user, allow your IP
     address, then copy the connection string.
3. Install the packages:

       npm install

4. Copy `.env.example` to a new file named `.env` and set `MONGODB_URI`.
   Never upload `.env` to GitHub, because it can contain your password.
5. Start the server:

       npm run dev

## Endpoints

| Method | URL                  | Action          |
|--------|----------------------|-----------------|
| POST   | /api/products        | Create          |
| GET    | /api/products        | Read all        |
| GET    | /api/products/:id    | Read one        |
| PUT    | /api/products/:id    | Update          |
| DELETE | /api/products/:id    | Delete          |

`PUT` here changes only the fields you send.

## Test it

Use Postman, Thunder Client (VS Code), or curl (macOS, Linux, Git Bash):

    curl -X POST http://localhost:3000/api/products \
      -H "Content-Type: application/json" \
      -d '{"name":"Keyboard","price":25,"stock":10}'

    curl http://localhost:3000/api/products

Replace `ID` with the `_id` from the response:

    curl http://localhost:3000/api/products/ID

    curl -X PUT http://localhost:3000/api/products/ID \
      -H "Content-Type: application/json" \
      -d '{"price":20}'

    curl -X DELETE http://localhost:3000/api/products/ID

## Folder structure

    server.js        starts the app
    config/db.js     database connection
    models/          what the data looks like
    controllers/     what each request does
    routes/          which URL calls which function
