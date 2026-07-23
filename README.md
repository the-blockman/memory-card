# Pokémon Memory Match

A memory card game built with React as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-memory-card) curriculum. Click a card, but don't click the same one twice — score points and try to beat your best!

**[Play it live](https://the-blockman.github.io/memory-card/)**

## How to Play

1. Click any card to reveal a Pokémon and earn a point.
2. Keep clicking different cards to raise your score — the cards shuffle after every click.
3. Click a card you've already picked in the current round, and your score resets to zero.
4. Try to beat your best score!

## Features

- Pokémon images and names fetched live from the [PokéAPI](https://pokeapi.co/)
- Cards shuffle into a new random order after every click
- Score and best score tracking
- Responsive card grid that adapts to screen size
- Dark-themed UI with hover animations

## Built With

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [PokéAPI](https://pokeapi.co/)
- CSS (custom properties, Flexbox, CSS Grid)
- Fonts: [Fredoka](https://fonts.google.com/specimen/Fredoka) & [Poppins](https://fonts.google.com/specimen/Poppins) via Google Fonts

## Running Locally

```bash
git clone https://github.com/the-blockman/memory-card.git
cd memory-card
npm install
npm run dev
```

## Deployment

Deployed with [GitHub Pages](https://pages.github.com/).

## What I Learned

This project focused on React's `useEffect` hook and side effects:

- Fetching data from an external API on component mount
- Using the dependency array to control when effects run (`[]` for mount-only, `[value]` for reacting to changes)
- Recognizing when a `useEffect` is _not_ needed — deriving state directly at the point it changes, rather than reacting to it after the fact
- Structuring component state: what belongs in a parent vs. what stays local to a child
- Handling async data fetching correctly inside `useEffect` (avoiding the `async` callback pitfall)

## Author

the_blockman
