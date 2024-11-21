# IMDB++

**Note**
VM is not currently working. Will be fixed as soon as possible.

http://it2810-39.idi.ntnu.no/project2/

## Features
IMDB++ is a website designed for making it easier to find new movies and actors. It also meant to provide a platform for users to share their opinions on movies.

### Home
The home page allows user to discover the most popular movies right now. It features a list of the top rated and most recent movies.

### Discover movies
The discover page allows users to search for movies by using advanced search filters. Users can search for movies by genre, rating, release year, and more. Users are also able to view more information about the movies, such as the plot.

### Discover actors
The discover actors page allows users to search for actors by using advanced search filters. Users can search for actors by name, age, country and more.

### Reviews 
On each movie page, theres a dedicated section for reviews. Users can read reviews from other users, and leave their own reviews. 

### Watchlist 
Users can add and remove movies to their watchlist, and view them on the watchlist page.

### User login
Users can create an account and log in to the website. This allows them to leave reviews and add movies to their watchlist, without worrying about losing their data.



# Set-up

Please follow the steps precisely, and in the given order.
## Project

1. Clone the project
2. Make sure node is installed on your device ([download](https://nodejs.org/en/download/package-manager))

## Backend
1. From the root, navigate to the `backend`-folder
2. Create a file named `.env` in the root of the `backend`-folder with the following content (replace `<username>`, `<password>`, `<host>` and `<database>` with your own values):
```
DATABASE_URL="postgresql://<username>:<password>@<host>/<database>?schema=public"
JWT_SECRET="<your-own-jwt-secret>"
GOOGLE_CLIENT_ID="<your-own-clientid>"
```
3. Run `npm install`
4. Run `npm run prisma:generate`
5. Run `npm run build`
6. Run `npm run start` to start the server

The server will be available at [localhost:3001](http://localhost:3001) (/graphql)



## Frontend

1. In a new terminal (keep the backend running), navigate to the `frontend`-folder
2. Create a file named `.env` in the root of the `frontend`-folder with the following content:
```
VITE_GOOGLE_CLIENT_ID=<your-own-clientid>
```

3. Run `npm install`
4. Run `npm run dev` to start the frontend

The website will be available at [localhost:5173](http://localhost:5173)

To build frontend, run `npm run build`

# Technologies
## Frontend
### React, Typescript, TailwindCSS, Apollo, Zustand
IMDB++ is made in react with typescript. Apollo is used to handle the graphql queries, and zustand is used for global state management. TailwindCSS is used for styling.

## Backend
### Node, Prisma, Apollo, GraphQL, TypeScript
The backend is made in node with typescript. Prisma is used to handle the database, and Apollo is used to handle the graphql queries.

## Database
### PostgreSQL
IMDB++ uses a PostgreSQL database to store information about movies, actors and reviews.
## Upcoming improvements
For the final deliverable, we will implement large-scale end-to-end testing, along with a more sustainable design that includes dark mode functionality. Additionally, we will enhance the pages with design and interaction improvements to provide a smoother user experience. Since each user can log in and write reviews for movies, we aim to allow users to view their reviews displayed on a profile page.
