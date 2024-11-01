# IMDB++

http://it2810-39.idi.ntnu.no/project2/

IMDB++ is a website that lets users discover movies by using advanced search filters. Users can search for movies by genre, rating, release year, and more. The website also lets users explore information about actors, and see what movies they have been in. Users can also see information about movies, such as the plot, release year, and rating. The website also lets users see reviews of movies, and leave their own reviews. Users can also see what other users think about their favorite movies.


# Set-up

Please follow the steps precisely, and in the given order.
## Project

1. Clone the project
2. Make sure node is installed on your device ([download](https://nodejs.org/en/download/package-manager))

## Backend
1. From the root, navigate to the `backend`-folder
2. Create a file named `.env` in the root of the `backend`-folder with the following content (replace `<username>`, `<password>` and `<host>` with your own values):
```
DATABASE_URL="postgresql://<username>:<password>@<host>/imdb?schema=public"
```
3. Run `npm install`
4. Run `npm run prisma:generate`
5. Run `npm run build`
6. Run `npm run start` to start the server

The server will be available at [localhost:3001](http://localhost:3001) (/graphql)



## Frontend

1. In a new terminal, navigate to the `frontend`-folder
2. Run `npm install`
3. Run `npm run dev` to start the frontend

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