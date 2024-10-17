CREATE TABLE Country (
    id INTEGER PRIMARY KEY,
    name_long TEXT NOT NULL,
    name_short TEXT NOT NULL,
);

CREATE TABLE Genre (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
);

CREATE TABLE Movie (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    release_date DATE NOT NULL,
    duration INTEGER NOT NULL,
    poster_url TEXT NOT NULL,
    movie_description TEXT NOT NULL, -- Avoid description keyword...
    country_id INTEGER NOT NULL REFERENCES Country(id),
);


CREATE TABLE Actor (
    id INTEGER PRIMARY KEY,
    fullname TEXT NOT NULL,
    birth_date DATE NOT NULL,
    country_id INTEGER NOT NULL REFERENCES Country(id),

);


CREATE TABLE MovieActors (
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    actor_id INTEGER NOT NULL REFERENCES Actor(id),
    PRIMARY KEY (movie_id, actor_id)
);


CREATE TABLE MovieGenres (
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    genre_id INTEGER NOT NULL REFERENCES Genre(id),
    PRIMARY KEY (movie_id, genre_id)
);

CREATE TABLE Review (
    id INTEGER PRIMARY KEY,
    movie_id INTEGER NOT NULL REFERENCES Movie(id),
    rating INTEGER NOT NULL,
    review TEXT NOT NULL,
    username TEXT NOT NULL,
    review_date DATE NOT NULL,
)