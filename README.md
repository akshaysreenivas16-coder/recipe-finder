# Recipe Finder

A responsive web app to search recipes by name, get a random recipe, and view full details (ingredients, instructions, video, source) in a popup. Built with vanilla HTML, CSS and JavaScript, using the free [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- Search recipes by name
- Get a random recipe with one click
- Click any card to open a details modal with ingredients, instructions, video link and source
- Responsive card grid that adapts from mobile to desktop without media queries

## Built With

- HTML
- CSS
- JavaScript
- [TheMealDB API](https://www.themealdb.com/api.php) (free tier, no API key needed)

## Run It Locally

```bash
git clone https://github.com/akshaysreenivas16-coder/recipe-finder.git
```

Then open `index.html` in your browser.

## Project Structure

```
recipe-finder/
    index.html
    style.css
    index.js

```

## What I Learned

- Handling API responses safely (`response.ok`, `null` results, `try/catch`)
- Event delegation for dynamically created cards
- Building UI from API data and clearing it between searches
- CSS inheritance, custom properties and responsive grids
- Guard clauses and defensive programming

## Planned Improvements

- [ ] Refactor repeated fetch logic into a shared `fetchMeals(url)` helper (DRY)
- [ ] Multi-ingredient search (show recipes containing all entered ingredients)
- [ ] Ingredient chips UI instead of comma-separated input

## Credits

Recipe data and images from [TheMealDB](https://www.themealdb.com/).

## Author

Akshay · [GitHub](https://github.com/akshaysreenivas16-coder)