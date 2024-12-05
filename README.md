Link to project: http://it2810-39.idi.ntnu.no/project2/

# IMDB++

IMDB++ is a website designed for making it easier to find new movies and actors. It also meant to provide a platform for users to share their opinions on movies. 

## Features 

### Home
The home page allows user to discover the most popular movies right now. It features a list of the top rated and most recent movies. We have also implemented a section for actors playing in movies displayed on our website.

### Discover movies
The discover page allows users to search for movies by using advanced search filters. Users can search for movies by genre, rating, release year, and more. Users are also able to view more information about the movies.

### Discover actors
The discover actors page allows users to search for actors by using advanced search filters. Users can search for actors by name, age, country and more. Users can choose a specific actor and view more information about the selected one, including a small description, birthdate, avarage movie rating and movies which the actor is parttaking in.

### Reviews 
On each movie page, theres a dedicated section for reviews. Users can read reviews from other users, and leave their own reviews. The reviews are stacked on top of eachother so the user can easily manuvre between each one. 

### Watchlist 
Users can add and remove movies to their watchlist, and view them on the watchlist page. The watchlist is supposed to be an accumulation of the movies one is interested in at a given time, when the movie is watched or is of no interest the user can click the selected movie and remove it easily.

### User login
Users can create an account and log in to the website. This allows them to leave reviews and add movies to their watchlist, without worrying about losing their data. User login creates an extra layer of authentication for the users and an overview of ones statistics in relation to reviews and movies selected for watchlist. The reviews that a user has submitted will also be available in this section, and also enables one to remove a review if that is necessary.

### Sustainability
Sustainability in programming and technology is crucial, particularly at large scales. It involves minimizing environmental impact while maintaining the intended functionality. For our project, we practiced this mindset throughout the design and development of the website.
1. Dark Mode:
White and bright colors on computer screens consume more electricity than darker ones. To address this, we implemented a dark-mode feature. Not only does this make the user experience easier on the eyes, but it also reduces energy consumption from the display, which align with a more sustainable approach.
2. Optimized Search with Debounce:
To create a more energy-efficient search mechanism, we utilized a debounce technique. This delays search calls when users interact with input fields, resulting in fewer requests and, lower energy consumption during user interaction.
3. Data Caching:
To further enhance sustainability, we implemented caching for actor and movie data. This reduces the number of backend calls by storing  accessed information locally in the user profile. This approach minimizes server load and energy usage.
4. Efficient Backend Interactions:
Our application avoids unnecessary backend calls for features such as the watchlist when the user is not logged in. By limiting interactions to essential cases, we reduce resource usage and energy consumption.

### Accessibility
Accessibility
Ensuring that a web application is accessible to all users is a critical part of creating a user-friendly experience. For our project, we implemented several key features to ensure good practices in relation to accessibility:
1. ARIA Labels:
We added ARIA labels to interactive elements to make them easier to understand for users with disabilities, especially those using screen readers. These labels help clearly describe buttons, links, and other components.
2. Perfect Lighthouse Accessibility Score:
We achieved a 100% accessibility score on Google's Lighthouse tool, showing our commitment to creating a website that meets high standards for accessibility and usability.
3. Keyboard Navigation (Tabbing):
We ensured that  interactive elements on the website are fully navigable using the keyboard. Tabbing through the interface functions seamlessly, allowing users who rely on keyboard navigation to access all features without any trouble.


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
## Testing
We prioritized thorough testing to ensure the reliability and functionality of the application. Here's how we approached testing:
1. Component Testing with Vitest:
We used Vitest to test individual components and ensure they function as expected. To run the component tests run the following in your terminal while in the frontend folder.
	`npm run test`
	To check the test coverage for components, you can run the following command in the frontend folder:
 `npx vitest run --coverage`
	
2. End-to-End (E2E) Testing with Cypress:
We used Cypress for end-to-end testing to validate complete user flows, such as searching for movies, adding items to the watchlist, and navigating through the website. This helps ensure a user-friendly experience across the application.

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

