let getFlags = async () => {
    try {
        let res = await fetch('http://localhost:3002/count')
        let data = await res.json()
        renderCards(data)
        window.countriesData = data
    } catch (e) {
        console.error(e + ' xatolik keldi');
    } finally {
        console.log('jonka');
    }
}

function renderCards(data) {
    let wrapper = document.querySelector('.countries-grid')
    wrapper.innerHTML = ""
    data.forEach((e) => {
        let card = document.createElement('div')
        card.classList = 'country-card'

        card.innerHTML = `
        <a target="_blank" href="${e.maps.googleMaps}">
            <img src="${e.flags.png}" alt="${e.flags.png}">
            <p>${e.name.common}</p>
        </a>
        `
        wrapper.append(card)
    })
}

getFlags()

let darkMode = document.getElementById("dark-mode-toggle");
let body = document.querySelector("body");

darkMode.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    darkMode.classList.toggle("dark-btn")
});

let search = document.getElementById("search-input");

search.addEventListener("input", () => {
    let searchValue = search.value.toLowerCase();
    let cards = document.querySelectorAll(".country-card");
    cards.forEach((card) => {
        let name = card.querySelector("p").textContent.toLowerCase();
        card.style.display = name.includes(searchValue) ? "block" : "none";
    });
});

let select = document.getElementById("select");

select.addEventListener("change", () => {
    let sortedData = [...window.countriesData] 
    if (select.value === "Ascendant") {
        sortedData.sort((a, b) => a.name.common.localeCompare(b.name.common))
    } else if (select.value === "Descendant") {
        sortedData.sort((a, b) => b.name.common.localeCompare(a.name.common))
    }
    renderCards(sortedData)
});
