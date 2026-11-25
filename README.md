# React Hooks Checkpoint - Ciné-club

This is my React Hooks checkpoint (Front End Development - React Hooks). It's a small movie app called Ciné-club where I show my favorite old movies. You can add a new movie and filter the list by title and by rating.

## Components

- `MovieCard`: shows one movie with its poster, title, year, rating (stars) and description. If the poster URL doesn't work, it shows the title on a black background instead (with a `useState` and the `onError` of the image).
- `MovieList`: receives the list of movies and displays a `MovieCard` for each one with `.map()`. If no movie matches the filters, it shows a message.
- `Filter`: a search field for the title and buttons to choose the minimum rating (All, 1+, 2+, 3+, 4+ or 5 stars)
- `AddMovie`: the form to add a movie (title, year, rating, poster URL and description). The title and the description are required.
- `StarRating`: shows the rating with 5 stars, used in `MovieCard`

Each movie has a `title`, `description`, `posterURL` and `rating` (from 1 to 5). I also added the `year` and an `id` for the `key` of the list.

## The hooks

Everything is done with `useState`:

- in `App`: the list of movies, the title filter, the rating filter, and whether the form is open or not
- in `AddMovie`: the values of the form and the error message
- in `MovieCard`: whether the poster failed to load

When a movie is added, `App` creates a new array with the old movies and the new one (`[...movies, newMovie]`), so the list updates right away. The filtering is done in `App` with `.filter()`: a movie is shown if its title contains the search text (without caring about uppercase) and if its rating is at least the chosen one.

## The movies and the posters

I chose six classic movies, from 1920 to 1963, because their posters are in the public domain. All of them come from Wikimedia Commons:

- [The Kid (1921)](https://commons.wikimedia.org/wiki/File:The_Kid_(1921)_poster.jpg)
- [The Cabinet of Dr. Caligari (1920)](https://commons.wikimedia.org/wiki/File:Das_Cabinet_des_Dr._Caligari.JPG)
- [Sherlock Jr. (1924)](https://commons.wikimedia.org/wiki/File:Sherlock_jr_poster.jpg)
- [The General (1926)](https://commons.wikimedia.org/wiki/File:The_General_(1926)_-_Movie_Poster_2.png)
- [His Girl Friday (1940)](https://commons.wikimedia.org/wiki/File:His_Girl_Friday_(1940_poster)_crop.jpg)
- [Charade (1963)](https://commons.wikimedia.org/wiki/File:Charade_(1963_poster).jpg)

## Design

- fonts from Google Fonts: Bodoni Moda (in italic for the site name, like old movie theaters) and Work Sans for the text
- a cream paper background, black text and a dark red for the stars and the hover of the buttons
- icons from Iconsax (`iconsax-reactjs`): search, star and add
- 4 posters per row on a computer and 2 on a phone

## How to run it

```bash
npm install
npm start
```

Then open http://localhost:3000 in the browser.
