// const api_url = "https://themealdb.com/api/json/v1/1/search.php?f=a"


// const mealsDiv = document.querySelector(".meals")

// const fetchMealse = async () => {
//     const response = await fetch (api_url);
//     const data = await response.json();
//     console.log(data);
//     showMeals(data.meals);
    
// }

// fetchMealse();

// function showMeals (list) {
//     for (const meal of list) {
//         mealsDiv.innerHTML += `<div>
//         <img src="${drink.strMealThumb}"  alt="" />
//         <br />
//         <a href="details.html?id=${drink.idMeal}" > ${drink.strMeal}  </a>
//         </div>`
//     }
// }


const api_url = "https://themealdb.com/api/json/v1/1/search.php?f=a";

const mealsDiv = document.querySelector(".meals");

const fetchMealse = async () => {
    const response = await fetch(api_url);
    const data = await response.json();

    console.log(data);

    showMeals(data.meals);
};

fetchMealse();

function showMeals(list) {
    for (const meal of list) {
        mealsDiv.innerHTML += `
        <div>
            <img src="${meal.strMealThumb}" alt="">
            <br>
            <a href="details.html?id=${meal.idMeal}">
                ${meal.strMeal}
            </a>
        </div>
        `;
    }
}