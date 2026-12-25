# Psych!

## What is Psych?
Psych is an interactive memory game built with React. You must click on each character exactly once to win. It won't be easy, they shuffle on every click.

The switch at the top changes to Memory Match, where every character is on two face-down cards. Turn over two at a time and find all the pairs with as few misses as you can. Both games save their best score in the browser.

## Live Site

Check out a version deployed online [here](https://ichbindev.github.io/Psych/).

## Running Locally

You need Node 22.22.2 or newer. Run these commands in the terminal in a directory of your choice:
  
    git clone git@github.com:ichbindev/Psych.git
    cd Psych
    npm install
    npm start

## How do I use it?
Head to localhost:5173/Psych/ to see the game. Good luck!

## Tests
`npm test` runs the tests once, and `npm run test:watch` reruns them as you edit.

## Deploying
Every push to `main` runs the tests, builds the site and deploys it to GitHub Pages through [GitHub Actions](.github/workflows/deploy.yml). Pull requests are tested and built, but not deployed.
