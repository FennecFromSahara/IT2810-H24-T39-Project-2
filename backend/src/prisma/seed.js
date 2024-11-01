"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
/* eslint-disable @typescript-eslint/no-explicit-any */
const client_1 = require("@prisma/client");
const faker_1 = require("@faker-js/faker");
const prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🌱 Starting seed...');
        try {
            // Start transaction to ensure atomicity
            yield prisma.$transaction((prismaTx) => __awaiter(this, void 0, void 0, function* () {
                // Clear existing data
                yield clearDatabase(prismaTx);
                // Create Countries
                const countries = yield createCountries(prismaTx, 10);
                // Create Genres
                const genres = yield createGenres(prismaTx, 15);
                // Create Actors
                const actors = yield createActors(prismaTx, 50);
                // Create Movies
                const movies = yield createMovies(prismaTx, 100, countries);
                // Assign Genres to Movies
                yield assignGenresToMovies(prismaTx, movies, genres);
                // Assign Actors to Movies
                yield assignActorsToMovies(prismaTx, movies, actors);
                // Create Reviews for Movies
                yield createReviewsForMovies(prismaTx, movies);
            }));
            // Verify data integrity after seeding
            yield verifyDataIntegrity();
            console.log('✅ Seed completed successfully!');
        }
        catch (error) {
            console.error('❌ Error during seeding:', error);
            process.exit(1);
        }
        finally {
            yield prisma.$disconnect();
            console.log('🔌 Disconnected from the database.');
        }
    });
}
function clearDatabase(prisma) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🧹 Clearing existing data...');
        // Delete in reverse order of dependencies to respect foreign key constraints
        yield prisma.review.deleteMany({});
        yield prisma.movieGenre.deleteMany({});
        yield prisma.movieActor.deleteMany({});
        yield prisma.movie.deleteMany({});
        yield prisma.genre.deleteMany({});
        yield prisma.actor.deleteMany({});
        yield prisma.country.deleteMany({});
        console.log('🧹 Existing data cleared.');
    });
}
function createCountries(prisma, count) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log(`🌍 Creating ${count} countries...`);
        // Generate unique country names
        const countryNames = faker_1.faker.helpers.uniqueArray(faker_1.faker.address.country, count);
        // Insert countries into the database, skipping duplicates
        yield prisma.country.createMany({
            data: countryNames.map((name) => ({ name })),
            skipDuplicates: true,
        });
        console.log(`🌍 Created ${count} countries.`);
        // Fetch and return the created countries to obtain their IDs
        const countries = yield prisma.country.findMany();
        return countries;
    });
}
function createGenres(prisma, count) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log(`🎭 Creating ${count} genres...`);
        // Generate unique genre names
        const genreNames = faker_1.faker.helpers.uniqueArray(faker_1.faker.music.genre, count);
        // Insert genres into the database, skipping duplicates
        yield prisma.genre.createMany({
            data: genreNames.map((name) => ({ name })),
            skipDuplicates: true,
        });
        console.log(`🎭 Created ${count} genres.`);
        // Fetch and return the created genres to obtain their IDs
        const genres = yield prisma.genre.findMany();
        return genres;
    });
}
function createActors(prisma, count) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log(`🎬 Creating ${count} actors...`);
        // Generate actor data with full names
        const actorsData = Array.from({ length: count }, () => ({
            fullname: faker_1.faker.name.fullName(),
        }));
        // Insert actors into the database, skipping duplicates
        yield prisma.actor.createMany({
            data: actorsData,
            skipDuplicates: true,
        });
        console.log(`🎬 Created ${count} actors.`);
        // Fetch and return the created actors to obtain their IDs
        const actors = yield prisma.actor.findMany();
        return actors;
    });
}
function createMovies(prisma, count, countries) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log(`🎥 Creating ${count} movies...`);
        // Predefined list of poster URLs to avoid Faker's imageUrl issues
        const posterUrls = [
            'https://images.photowall.com/products/51078/movie-poster-jaws.jpg?h=699&q=85',
            'https://images.photowall.com/products/69763/movie-poster-the-godfather.jpg?h=699&q=85',
            'https://images.photowall.com/products/69759/movie-poster-pulp-fiction.jpg?h=699&q=85',
            'https://images.photowall.com/products/69761/movie-poster-inception.jpg?h=699&q=85',
            'https://images.photowall.com/products/69762/movie-poster-the-dark-knight.jpg?h=699&q=85',
            'https://images.photowall.com/products/69764/movie-poster-fight-club.jpg?h=699&q=85',
            'https://images.photowall.com/products/69765/movie-poster-forrest-gump.jpg?h=699&q=85',
            'https://images.photowall.com/products/69766/movie-poster-the-lord-of-the-rings.jpg?h=699&q=85',
            'https://images.photowall.com/products/69767/movie-poster-the-matrix.jpg?h=699&q=85',
            'https://images.photowall.com/products/69768/movie-poster-star-wars.jpg?h=699&q=85',
        ];
        // Generate movie data
        const moviesData = Array.from({ length: count }, () => ({
            title: faker_1.faker.lorem.words(3),
            releaseYear: faker_1.faker.date.past({ years: 30 }),
            duration: faker_1.faker.number.int({ min: 80, max: 180 }),
            posterUrl: faker_1.faker.helpers.arrayElement(posterUrls),
            plot: faker_1.faker.lorem.paragraph(),
            imdbRating: faker_1.faker.number.int({ min: 1, max: 10 }).toString(),
            countryId: faker_1.faker.helpers.arrayElement(countries).id,
        }));
        // Insert movies into the database, skipping duplicates
        yield prisma.movie.createMany({
            data: moviesData,
            skipDuplicates: true,
        });
        console.log(`🎥 Created ${count} movies.`);
        // Fetch and return the created movies to obtain their IDs
        const movies = yield prisma.movie.findMany();
        return movies;
    });
}
function assignGenresToMovies(prisma, movies, genres) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🔀 Assigning genres to movies...');
        const movieGenresData = [];
        for (const movie of movies) {
            // Assign between 1 to 3 genres per movie
            const shuffledGenres = faker_1.faker.helpers.shuffle(genres);
            const selectedGenres = shuffledGenres.slice(0, faker_1.faker.number.int({ min: 1, max: 3 }));
            selectedGenres.forEach((genre) => {
                movieGenresData.push({
                    movieId: movie.id,
                    genreId: genre.id,
                });
            });
        }
        // Remove duplicate MovieGenre entries
        const uniqueMovieGenres = Array.from(new Set(movieGenresData.map((mg) => `${mg.movieId}-${mg.genreId}`))).map((key) => {
            const [movieId, genreId] = key.split('-').map(Number);
            return { movieId, genreId };
        });
        // Insert MovieGenre relations into the database, skipping duplicates
        yield prisma.movieGenre.createMany({
            data: uniqueMovieGenres,
            skipDuplicates: true,
        });
        console.log('🔀 Genres assigned to movies.');
    });
}
function assignActorsToMovies(prisma, movies, actors) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🔀 Assigning actors to movies...');
        const movieActorsData = [];
        for (const movie of movies) {
            // Assign between 2 to 5 actors per movie
            const shuffledActors = faker_1.faker.helpers.shuffle(actors);
            const selectedActors = shuffledActors.slice(0, faker_1.faker.number.int({ min: 2, max: 5 }));
            selectedActors.forEach((actor) => {
                movieActorsData.push({
                    movieId: movie.id,
                    actorId: actor.id,
                });
            });
        }
        // Remove duplicate MovieActor entries
        const uniqueMovieActors = Array.from(new Set(movieActorsData.map((ma) => `${ma.movieId}-${ma.actorId}`))).map((key) => {
            const [movieId, actorId] = key.split('-').map(Number);
            return { movieId, actorId };
        });
        // Insert MovieActor relations into the database, skipping duplicates
        yield prisma.movieActor.createMany({
            data: uniqueMovieActors,
            skipDuplicates: true,
        });
        console.log('🔀 Actors assigned to movies.');
    });
}
function createReviewsForMovies(prisma, movies) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('📝 Creating reviews for movies...');
        const reviewsData = [];
        for (const movie of movies) {
            // Each movie gets between 0 to 5 reviews
            const reviewCount = faker_1.faker.number.int({ min: 0, max: 5 });
            for (let i = 0; i < reviewCount; i++) {
                reviewsData.push({
                    movieId: movie.id,
                    rating: faker_1.faker.number.int({ min: 1, max: 10 }),
                    review: faker_1.faker.datatype.boolean() ? faker_1.faker.lorem.sentences(2) : null,
                    username: faker_1.faker.internet.userName(),
                    reviewDate: faker_1.faker.date.past({ years: 5 }),
                });
            }
        }
        // Insert reviews into the database, skipping duplicates
        yield prisma.review.createMany({
            data: reviewsData,
            skipDuplicates: true,
        });
        console.log('📝 Reviews created for movies.');
    });
}
function verifyDataIntegrity() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🔍 Verifying data integrity...');
        // Check for MovieActor entries with invalid movieId or actorId
        const invalidMovieActors = yield prisma.movieActor.findMany({
            where: {
                OR: [
                    {
                        movie: {
                            is: undefined,
                        },
                    },
                    {
                        actor: {
                            is: undefined,
                        },
                    },
                ],
            },
        });
        if (invalidMovieActors.length > 0) {
            console.error(`❌ Found ${invalidMovieActors.length} invalid MovieActor entries.`);
            invalidMovieActors.forEach((ma) => {
                console.error(`MovieActor - movieId: ${ma.movieId}, actorId: ${ma.actorId}`);
            });
            throw new Error('Data integrity check failed. Some MovieActor entries have invalid references.');
        }
        else {
            console.log('✅ All MovieActor entries have valid movieId and actorId references.');
        }
    });
}
main()
    .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
    console.log('🔌 Disconnected from the database.');
}));
