let defaultSize = 16;
const container = document.querySelector(".container")

function createGrid(size){
    container.innerHTML = "";

    const sizePercent = 100 / (size);

    for(let i = 0; i < size * size ; i++){
        const divSquare = document.createElement("div")
        divSquare.className = "cell"
        divSquare.style.flex = `0 0 ${sizePercent}%`;
        divSquare.style.aspectRatio = "1/1"

        divSquare.addEventListener("mouseover", () => {
            divSquare.style.backgroundColor = "#99c2ff";
            divSquare.style.borderColor = "#cce5ff"
        })

        container.appendChild(divSquare);
    }
}

createGrid(defaultSize)

const newSizeBtn = document.querySelector(".newSize");
newSizeBtn.addEventListener("click", () => {

    let newSize = prompt("Digite o tamanho do grid (ex: 16 para 16x16)")
    newSize = parseInt(newSize)

    if(isNaN(newSize) || newSize < 1){
        alert("Digite um nímero válido.")
        return;
    }else if(newSize > 100){
        alert("Escolha um número de 1 a 100!")
        return;
    }

    createGrid(newSize)

    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = "#cce5ff"
        cell.style.borderColor = "#99c2ff";
    })
})

const resetGridBtn = document.querySelector(".resetGrid");
resetGridBtn.addEventListener("click", () => {

    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = "#cce5ff";
        cell.style.borderColor = "#99c2ff";
    })
})

