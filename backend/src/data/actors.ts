export interface Actor {
  photo: string;
  name: string;
  bio: string;
}

export const actors: Actor[] = [
  {
    photo: 'https://example.com/photo1.jpg',
    name: 'Robert Downey Jr.',
    bio: 'Robert Downey Jr. is an American actor and producer known for his role as Iron Man.',
  },
  {
    photo: 'https://example.com/photo2.jpg',
    name: 'Scarlett Johansson',
    bio: 'Scarlett Johansson is an American actress known for her role as Black Widow.',
  },
  {
    photo: 'https://example.com/photo3.jpg',
    name: 'Chris Hemsworth',
    bio: 'Chris Hemsworth is an Australian actor known for his role as Thor in the Marvel Cinematic Universe.',
  },
  {
    photo: 'https://example.com/photo4.jpg',
    name: 'Tom Hanks',
    bio: 'Tom Hanks is an American actor known for his work in iconic films such as Forrest Gump and Cast Away.',
  },
];
