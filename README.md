# Recipe Finder

a responsive web app to search recipes by name, get a random recipe and view full details(ingredients, instructions, vedio, source) in a popup. built with vanilla HTML, CSS, and JavaScript, using the free [theMealDB API](https://www.themealdb.com/api.php).

## Features

- search recipes by name
- get a random recipe with one click
- click any card to open details modal
- responisve card grid that adapts from mobile to desktop without media queries (css)

## Built with

- HTML
- CSS
- JavaScript 
- [theMealDB API](https://www.themealdb.com/api.php).(free tier, no API key needed)

## Run it Locally

```bash
git clone https://github.com/akshaysreenivas16-coder/recipe-finder.git
cd recipe-finder
```

## Project Structure

```
    recipe-finder/
        index.html
        style.css
        index.js
```
## What i Learned

- Handling API responses safely (`response.ok`, `null` results, `try/catch`)
- Event delegation for dynamically created cards
-  building UI from API data and clearing it between searches
- CSS inheritence, custom properties and responive grids
- Guard clauses and defensive programming

## Planned Improvements

- [ ] Refactor repeated fetch logic into a shared `fetchMeals(url)` helper (DRY)
- [ ] Multi-ingredient search (show recipes containing all entered ingredients)
- [ ] Ingredient chips UI instead of comma-separated input

## Credits

Recipe data and images from [TheMealDB](https://www.themealdb.com/).

## Author

Akshay GitHub:@akshaysreenivas16-coder 