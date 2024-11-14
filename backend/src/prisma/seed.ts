/* eslint-disable @typescript-eslint/no-explicit-any */
import { PrismaClient, Prisma } from '@prisma/client';
import { faker } from '@faker-js/faker';
import process from 'node:process';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  try {
    // Start transaction to ensure atomicity
    await prisma.$transaction(async (prismaTx) => {
      // Clear existing data
      await clearDatabase(prismaTx);

      // Create Countries
      const countries = await createCountries(prismaTx, 10);

      // Create Genres
      const genres = await createGenres(prismaTx, 15);

      // Create Actors
      const actors = await createActors(prismaTx, 50, countries);

      // Create Movies
      const movies = await createMovies(prismaTx, 100, countries);

      // Assign Genres to Movies
      await assignGenresToMovies(prismaTx, movies, genres);

      // Assign Actors to Movies
      await assignActorsToMovies(prismaTx, movies, actors);

      // Create Reviews for Movies
      await createReviewsForMovies(prismaTx, movies);
    });

    // Verify data integrity after seeding
    await verifyDataIntegrity();

    console.log('✅ Seed completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Disconnected from the database.');
  }
}

async function clearDatabase(prisma: Prisma.TransactionClient) {
  console.log('🧹 Clearing existing data...');

  // Delete in reverse order of dependencies to respect foreign key constraints
  await prisma.review.deleteMany({});
  await prisma.movieGenre.deleteMany({});
  await prisma.movieActor.deleteMany({});
  await prisma.movie.deleteMany({});
  await prisma.genre.deleteMany({});
  await prisma.actor.deleteMany({});
  await prisma.country.deleteMany({});

  console.log('🧹 Existing data cleared.');
}

async function createCountries(
  prisma: Prisma.TransactionClient,
  count: number
) {
  console.log(`🌍 Creating ${count} countries...`);

  // Generate unique country names
  const countryNames = faker.helpers.uniqueArray(faker.address.country, count);

  // Insert countries into the database, skipping duplicates
  await prisma.country.createMany({
    data: countryNames.map((name) => ({ name })),
    skipDuplicates: true,
  });

  console.log(`🌍 Created ${count} countries.`);

  // Fetch and return the created countries to obtain their IDs
  const countries = await prisma.country.findMany();
  return countries;
}

async function createGenres(prisma: Prisma.TransactionClient, count: number) {
  console.log(`🎭 Creating ${count} genres...`);

  // Generate unique genre names
  const genreNames = faker.helpers.uniqueArray(faker.music.genre, count);

  // Insert genres into the database, skipping duplicates
  await prisma.genre.createMany({
    data: genreNames.map((name) => ({ name })),
    skipDuplicates: true,
  });

  console.log(`🎭 Created ${count} genres.`);

  // Fetch and return the created genres to obtain their IDs
  const genres = await prisma.genre.findMany();
  return genres;
}

async function createActors(prisma: Prisma.TransactionClient, count: number, countries: any[]) {
  console.log(`🎬 Creating ${count} actors...`);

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


  // Generate actor data with full names
  const actorsData = Array.from({ length: count }, () => ({
    fullname: faker.name.fullName(),
    birthDate: faker.date.past({ years: 70 }),
    countryId: faker.helpers.arrayElement(countries).id,
    desription: faker.lorem.sentence(),
    imageUrl: faker.helpers.arrayElement(posterUrls),
  }));

  // Insert actors into the database, skipping duplicates
  await prisma.actor.createMany({
    data: actorsData,
    skipDuplicates: true,
  });

  console.log(`🎬 Created ${count} actors.`);

  // Fetch and return the created actors to obtain their IDs
  const actors = await prisma.actor.findMany();
  return actors;
}

async function createMovies(
  prisma: Prisma.TransactionClient,
  count: number,
  countries: any[]
) {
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
    title: faker.lorem.words(3),
    releaseYear: faker.date.past({ years: 30 }),
    duration: faker.number.int({ min: 80, max: 180 }),
    posterUrl: faker.helpers.arrayElement(posterUrls),
    plot: faker.lorem.paragraph(),
    imdbRating: faker.number.int({ min: 1, max: 10 }).toString(),
    countryId: faker.helpers.arrayElement(countries).id,
  }));

  // Insert movies into the database, skipping duplicates
  await prisma.movie.createMany({
    data: moviesData,
    skipDuplicates: true,
  });

  console.log(`🎥 Created ${count} movies.`);

  // Fetch and return the created movies to obtain their IDs
  const movies = await prisma.movie.findMany();
  return movies;
}

async function assignGenresToMovies(
  prisma: Prisma.TransactionClient,
  movies: any[],
  genres: any[]
) {
  console.log('🔀 Assigning genres to movies...');

  const movieGenresData: any[] = [];

  for (const movie of movies) {
    // Assign between 1 to 3 genres per movie
    const shuffledGenres = faker.helpers.shuffle(genres);
    const selectedGenres = shuffledGenres.slice(
      0,
      faker.number.int({ min: 1, max: 3 })
    );

    selectedGenres.forEach((genre: any) => {
      movieGenresData.push({
        movieId: movie.id,
        genreId: genre.id,
      });
    });
  }

  // Remove duplicate MovieGenre entries
  const uniqueMovieGenres = Array.from(
    new Set(movieGenresData.map((mg) => `${mg.movieId}-${mg.genreId}`))
  ).map((key) => {
    const [movieId, genreId] = key.split('-').map(Number);
    return { movieId, genreId };
  });

  // Insert MovieGenre relations into the database, skipping duplicates
  await prisma.movieGenre.createMany({
    data: uniqueMovieGenres,
    skipDuplicates: true,
  });

  console.log('🔀 Genres assigned to movies.');
}

async function assignActorsToMovies(
  prisma: Prisma.TransactionClient,
  movies: any[],
  actors: any[]
) {
  console.log('🔀 Assigning actors to movies...');

  const movieActorsData: any[] = [];

  for (const movie of movies) {
    // Assign between 2 to 5 actors per movie
    const shuffledActors = faker.helpers.shuffle(actors);
    const selectedActors = shuffledActors.slice(
      0,
      faker.number.int({ min: 2, max: 5 })
    );

    selectedActors.forEach((actor: any) => {
      movieActorsData.push({
        movieId: movie.id,
        actorId: actor.id,
      });
    });
  }

  // Remove duplicate MovieActor entries
  const uniqueMovieActors = Array.from(
    new Set(movieActorsData.map((ma) => `${ma.movieId}-${ma.actorId}`))
  ).map((key) => {
    const [movieId, actorId] = key.split('-').map(Number);
    return { movieId, actorId };
  });

  // Insert MovieActor relations into the database, skipping duplicates
  await prisma.movieActor.createMany({
    data: uniqueMovieActors,
    skipDuplicates: true,
  });

  console.log('🔀 Actors assigned to movies.');
}

async function createReviewsForMovies(
  prisma: Prisma.TransactionClient,
  movies: any[]
) {
  console.log('📝 Creating reviews for movies...');

  const reviewsData: any[] = [];

  for (const movie of movies) {
    // Each movie gets between 0 to 5 reviews
    const reviewCount = faker.number.int({ min: 0, max: 5 });

    for (let i = 0; i < reviewCount; i++) {
      reviewsData.push({
        movieId: movie.id,
        rating: faker.number.int({ min: 1, max: 10 }),
        review: faker.datatype.boolean() ? faker.lorem.sentences(2) : null,
        username: faker.internet.userName(),
        reviewDate: faker.date.past({ years: 5 }),
      });
    }
  }

  // Insert reviews into the database, skipping duplicates
  await prisma.review.createMany({
    data: reviewsData,
    skipDuplicates: true,
  });

  console.log('📝 Reviews created for movies.');
}

async function verifyDataIntegrity() {
  console.log('🔍 Verifying data integrity...');

  // Check for MovieActor entries with invalid movieId or actorId
  const invalidMovieActors = await prisma.movieActor.findMany({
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
    console.error(
      `❌ Found ${invalidMovieActors.length} invalid MovieActor entries.`
    );
    invalidMovieActors.forEach((ma) => {
      console.error(
        `MovieActor - movieId: ${ma.movieId}, actorId: ${ma.actorId}`
      );
    });
    throw new Error(
      'Data integrity check failed. Some MovieActor entries have invalid references.'
    );
  } else {
    console.log(
      '✅ All MovieActor entries have valid movieId and actorId references.'
    );
  }
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('🔌 Disconnected from the database.');
  });
