export interface Movie {
  id: number;
  title: string;
  rating: number;
  posterUrl: string;
  releaseDate: string; // ISO format: YYYY-MM-DD
  duration: string; // Format: "Xh Ym"
  description: string;
}

export const movies: Movie[] = [
  {
    id: 1,
    posterUrl: '/posters/inception.jpg',
    title: 'Inception',
    rating: 4.8,
    releaseDate: '2010-07-16',
    duration: '2h 28m',
    description:
      'A skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state.',
  },
  {
    id: 2,
    posterUrl: '/posters/the-godfather.jpg',
    title: 'The Godfather',
    rating: 4.9,
    releaseDate: '1972-03-24',
    duration: '2h 55m',
    description:
      'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
  },
  {
    id: 3,
    posterUrl: '/posters/the-dark-knight.jpg',
    title: 'The Dark Knight',
    rating: 4.7,
    releaseDate: '2008-07-18',
    duration: '2h 32m',
    description:
      'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.',
  },
  {
    id: 4,
    posterUrl: '/posters/pulp-fiction.jpg',
    title: 'Pulp Fiction',
    rating: 4.6,
    releaseDate: '1994-10-14',
    duration: '2h 34m',
    description:
      "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
  },
  {
    id: 5,
    posterUrl: '/posters/fight-club.jpg',
    title: 'Fight Club',
    rating: 4.5,
    releaseDate: '1999-10-15',
    duration: '2h 19m',
    description:
      'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
  },
  {
    id: 6,
    posterUrl: '/posters/forrest-gump.jpg',
    title: 'Forrest Gump',
    rating: 4.7,
    releaseDate: '1994-07-06',
    duration: '2h 22m',
    description:
      'The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
  },
  {
    id: 7,
    posterUrl: '/posters/the-matrix.jpg',
    title: 'The Matrix',
    rating: 4.6,
    releaseDate: '1999-03-31',
    duration: '2h 16m',
    description:
      'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
  },
  {
    id: 8,
    posterUrl: '/posters/interstellar.jpg',
    title: 'Interstellar',
    rating: 4.8,
    releaseDate: '2014-11-07',
    duration: '2h 49m',
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
  },
  {
    id: 9,
    posterUrl: '/posters/the-shawshank-redemption.jpg',
    title: 'The Shawshank Redemption',
    rating: 4.9,
    releaseDate: '1994-09-23',
    duration: '2h 22m',
    description:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
  },
  {
    id: 10,
    posterUrl: '/posters/avatar.jpg',
    title: 'Avatar',
    rating: 4.4,
    releaseDate: '2009-12-18',
    duration: '2h 42m',
    description:
      'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
  },
  {
    id: 11,
    posterUrl: '/posters/parasite.jpg',
    title: 'Parasite',
    rating: 4.8,
    releaseDate: '2019-05-30',
    duration: '2h 12m',
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
  },
  {
    id: 12,
    posterUrl: '/posters/whiplash.jpg',
    title: 'Whiplash',
    rating: 4.5,
    releaseDate: '2014-10-10',
    duration: '1h 47m',
    description:
      "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
  },
  {
    id: 13,
    posterUrl: '/posters/the-lord-of-the-rings.jpg',
    title: 'The Lord of the Rings: The Return of the King',
    rating: 4.9,
    releaseDate: '2003-12-17',
    duration: '3h 21m',
    description:
      "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
  },
  {
    id: 14,
    posterUrl: '/posters/the-lion-king.jpg',
    title: 'The Lion King',
    rating: 4.3,
    releaseDate: '2019-07-19',
    duration: '1h 58m',
    description:
      'After the murder of his father, a young lion prince flees his kingdom only to learn the true meaning of responsibility and bravery.',
  },
  {
    id: 15,
    posterUrl: '/posters/joker.jpg',
    title: 'Joker',
    rating: 4.6,
    releaseDate: '2019-10-04',
    duration: '2h 2m',
    description:
      'In Gotham City, mentally troubled comedian Arthur Fleck embarks on a downward spiral of social revolution and bloody crime.',
  },
  {
    id: 16,
    posterUrl: '/posters/avengers-infinity-war.jpg',
    title: 'Avengers: Infinity War',
    rating: 4.7,
    releaseDate: '2018-04-27',
    duration: '2h 29m',
    description:
      'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.',
  },
  {
    id: 17,
    posterUrl: '/posters/titanic.jpg',
    title: 'Titanic',
    rating: 4.5,
    releaseDate: '1997-12-19',
    duration: '3h 15m',
    description:
      'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
  },
  {
    id: 18,
    posterUrl: '/posters/black-panther.jpg',
    title: 'Black Panther',
    rating: 4.6,
    releaseDate: '2018-02-16',
    duration: '2h 16m',
    description:
      "T'Challa, the King of Wakanda, rises to the throne in the isolated, technologically advanced African nation, but his claim is challenged by a vengeful outsider.",
  },
  {
    id: 19,
    posterUrl: '/posters/get-out.jpg',
    title: 'Get Out',
    rating: 4.4,
    releaseDate: '2017-02-24',
    duration: '1h 44m',
    description:
      "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.",
  },
];
