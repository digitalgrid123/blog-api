Blog API
A professional RESTful API for a blog system built with Node.js, Express, and MongoDB. It supports CRUD operations for blog posts with input validation and error handling.
Tech Stack

Node.js
Express
MongoDB (via MongoDB Atlas)
Mongoose (ORM)
Express-validator (input validation)

Setup

Clone the repository:git clone <your-repo-url>
cd blog-api

Install dependencies:npm install

Create a .env file with:PORT=5000
MONGO_URI=your-mongodb-connection-string

Start the server:npm run dev

API Endpoints

GET /api/posts: Get all posts
GET /api/posts/:id: Get a single post
POST /api/posts: Create a post (body: { "title": "", "content": "", "author": "" })
PUT /api/posts/:id: Update a post
DELETE /api/posts/:id: Delete a post

Testing
Use Postman or curl to test endpoints. Example:
curl -X POST http://localhost:5000/api/posts -H "Content-Type: application/json" -d '{"title":"My Post","content":"Hello World","author":"John Doe"}'

Deployment
Deployed on Render at: [your-deployed-url]
Future Enhancements

Add JWT-based authentication
Implement pagination for GET requests
Add a frontend to consume the API
