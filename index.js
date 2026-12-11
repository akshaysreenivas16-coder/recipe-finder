// API

const SEARCH_API_URL = "https://themealdb.com/api/json/v1/1/search.php?s="
const RANDOM_API = "https://themealdb.com/api/json/v1/1/random.php";
const LOOKUP_FULL_MEAL_API = "https://themealdb.com/api/json/v1/1/lookup.php?i="

// DOM

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultsGrid = document.getElementById("resultsGrid");
const messageArea = document.getElementById("message");
const randomBtn = document.getElementById("randomBtn");
const modal = document.getElementById("recipeModal");
const contentDetails = document.getElementById("contentDetails");  
const modalCloseBtn = document.getElementById("closeBtn");

// fetching and Searching 
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();

    if(searchTerm) {
        searchRecipe(searchTerm);
    }
    else {
        showMessage("please enter a search term", true);
    }
});

async function searchRecipe(query) {
    showMessage(`Searching for ${query}...`, false, true);
    resultsGrid.innerHTML = "";

    try {
        const response = await fetch(SEARCH_API_URL + encodeURIComponent(query));
        if(!response.ok) throw new Error("Request Failed!!");
        
        const data =  await response.json();
        
        if(!data.meals){
            showMessage("No Recipe found.", true);
            return;
        }

        clearMessage();
        console.log(data.meals);

        displayRecipe(data.meals);
        
    } catch (error) {
        showMessage("Something went wrong!, please try again.", true);
        console.error(error);
    }
}

function showMessage(message, isError = false, isLoading = false){
    messageArea.textContent = message;
    messageArea.classList.remove("error", "loading");

    if(isError) messageArea.classList.add("error");
    if(isLoading) messageArea.classList.add("loading");

}

function clearMessage(){
    showMessage("");
}

function displayRecipe(recipes){
    if(!recipes || recipes.length === 0 ){
        showMessage("NO recipe to display.")
        return;
    }

    recipes.forEach( r => {
        const recipeDiv = document.createElement("div");
        recipeDiv.classList.add("recipeItem");

        recipeDiv.dataset.id = r.idMeal;

        recipeDiv.innerHTML = `
            <img src="${r.strMealThumb}" alt="${r.strMeal}" loading="lazy">
            <h3>${r.strMeal}</h3>
        `
        resultsGrid.appendChild(recipeDiv);

    });
}

// Random recipe

randomBtn.addEventListener("click", genRandomRecipe);

async function genRandomRecipe() {
    showMessage("fetching a random recipe...", false, true);
    resultsGrid.innerHTML = "";

    try {
        const response = await fetch(RANDOM_API);
        if(!response.ok) throw new Error("Something went wrong!");

        const data = await response.json();

        if(data.meals && data.meals.length > 0){
            clearMessage();
            displayRecipe(data.meals);
        }
        else {
            showMessage("could not fetch a Random recipe!", true);
        }

    } catch(error){
        console.error(error);
        showMessage("Failed to fetch a Random recipe.", true);
    }

}

// Modal

function showModal(){
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal(){
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

resultsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".recipeItem");

    if(card){
        const recipeID = card.dataset.id;
        getRecipeDetails(recipeID);
    }
});


async function getRecipeDetails(id){
    contentDetails.innerHTML = '<p class="message loading">Loading Details...</p>';
    showModal();

    try {
        const response = await fetch(LOOKUP_FULL_MEAL_API + encodeURIComponent(id));
        if(!response.ok) throw new Error("failed to fetch.");

        const data = await response.json();

        console.log(data);

        if(data.meals && data.meals.length > 0){
            displayRecipeDetails(data.meals[0]);
        }
        else{
            contentDetails.innerHTML = '<p class="message error">Could not load recipe details.</p>';
        }
        
    } catch (error) {
        contentDetails.innerHTML = '<p class="message error">Failed to load details.</p>';
        console.error(error);
    }
}


modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if(e.target === modal){
        closeModal();
    }
});


function displayRecipeDetails(recipe){
    const ingredients = [];

    for(let i=1; i<=20; i++) {
        const ingredient = recipe[`strIngredient${i}`]?.trim();
        const measure = recipe[`strMeasure${i}`]?.trim();

        if(ingredient){
            ingredients.push(`<li>${measure ? measure + " " : ""} ${ingredient}</li>`);
        }
        else{
            continue
        }
    }

    const categoryHTML = recipe.strCategory ? `<h3>Category: ${recipe.strCategory}</h3>` : "";
    const areaHTML = recipe.strArea ? `<h3>Area: ${recipe.strArea}</h3>` : "";

    const ingredientsHTML = ingredients.length ? `<h3>Ingredients</h3> <ul>${ingredients.join("")}</ul>`: "";

    const instructionsHTML = `<h3>Instructions</h3><p>${recipe.strInstructions ? recipe.strInstructions.replace(/\r?\n/g, "<br>") :  "Instructions Not available"}</p>`

    const youtubeHTML = recipe.strYoutube ? `<h3>Vedio Recipe</h3> <div class="videoWrapper"><a href="${recipe.strYoutube}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div>` : "";
    const sourceHTML = recipe.strSource ? `<div class="sourceWrapper"><a href="${recipe.strSource}" target="_blank" rel="noopener noreferrer">View Original Source</a></div>` : "";


    contentDetails.innerHTML =`
        <h2>${recipe.strMeal}</h2>
        <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
        ${categoryHTML}
        ${areaHTML}
        ${ingredientsHTML}
        ${instructionsHTML}
        ${youtubeHTML}
        ${sourceHTML}
    `;
}