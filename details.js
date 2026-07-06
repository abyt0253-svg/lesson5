// /details.html?id=13501
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
console.log(id);

const api_url = "https://www.themealdb.com/api/json/v1/1/lookup.php?i="

const detailsDiv = document.querySelector('.details');

const fetchMealse = async () => {
  const response = await fetch(api_url + id);
  const data = await response.json();
  console.log(data);
  showDetails(data.meals[0]);
}

fetchMealse();



function showDetails(meal) {
    detailsDiv.innerHTML = `
        <div class="meal-details">
            <h1>${meal.strMeal}</h1>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width: 300px;">
            
            <h3>Категория: ${meal.strCategory} (${meal.strArea})</h3>
            
            <h3>Ингредиенты:</h3>
            <ul>
                ${getIngredients(meal)}
            </ul>
            
            <h3>Инструкция:</h3>
            <p>${meal.strInstructions.replace(/\r\n/g, '<br>')}</p>
            
            <a href="${meal.strYoutube}" target="_blank">Смотреть видео на YouTube</a>
        </div>
    `;
}

// Вспомогательная функция для сбора ингредиентов
function getIngredients(meal) {
    let list = '';
    for (let i = 1; i <= 20; i++) {
        if (meal['strIngredient' + i]) {
            list += `<li>${meal['strIngredient' + i]} - ${meal['strMeasure' + i]}</li>`;
        }
    }
    return list;
}