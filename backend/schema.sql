CREATE TABLE Country
(
    id SERIAL PRIMARY KEY ,
    name TEXT NOT NULL
);

CREATE TABLE "User" 
(
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
);

CREATE TABLE Genre
(
    id SERIAL PRIMARY KEY ,
    name TEXT NOT NULL
);

CREATE TABLE Movie
(
    id SERIAL PRIMARY KEY ,
    title TEXT NOT NULL,
    release_year DATE NOT NULL,
    duration INTEGER NOT NULL,
    poster_url TEXT,
    plot TEXT,
    imdb_rating TEXT,
    country_id INTEGER REFERENCES Country(id)
);


CREATE TABLE Actor
(
    id SERIAL PRIMARY KEY ,
    fullname TEXT NOT NULL,
    birth_date DATE NOT NULL,
    description TEXT,
    image_url TEXT,
    country_id INTEGER REFERENCES Country(id)
);


CREATE TABLE MovieActors
(
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    actor_id INTEGER NOT NULL REFERENCES Actor(id),
    PRIMARY KEY (movie_id, actor_id)
);


CREATE TABLE MovieGenres
(
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    genre_id INTEGER NOT NULL REFERENCES Genre(id),
    PRIMARY KEY (movie_id, genre_id)
);

CREATE TABLE Review
(
    id SERIAL PRIMARY KEY ,
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    rating INTEGER NOT NULL,
    review TEXT,
    user_id TEXT NOT NULL,
    review_date DATE NOT NULL
)