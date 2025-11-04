const searchBok = document.querySelector('.searchBok')
const searchbtn = document.querySelector('.searchbtn')
const searchBRecipecontainerok = document.querySelector('.Recipe-container')
// Function to get recipes
const fetchRecipes = async (query) => {
   const data = await fetch('https://themealdb.com/api/json/v1/1/search.php?s=${query}');
   const response = await data.json();
   console.log(response);
   
}

searchbtn.addEventListener('click', (e) => {
    e.preventDefault();
    const searchInput = searchBok.Value.trim();
    fetchRecipes(searchInput);
    // console.log("button clicked");
})