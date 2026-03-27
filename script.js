const url = "https://receitasapi-b-2025.vercel.app/"
const receitas = []

getReceitas()

function getReceitas(){
    fetch(`${url}receitas`)
        .then(response => response.json())
        .then(data => {
            data.forEach(receita => {
                receitas.push(receita)
            })
            renderReceitas()
        })
}

function renderReceitas(){
    const main = document.querySelector("main")
    receitas.forEach(r => {
        const card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `
            <img src="${r.img}" alt="${r.nome}">
            <h2>${r.nome}</h2>
            <p>${r.ingredientes}</p>
        ` 
        main.appendChild(card)
    })
}
