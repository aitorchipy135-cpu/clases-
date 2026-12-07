let inputColor = document.getElementById(`color`)
let titlePreview = document.getElementById(`title`)
let applyButton = document.getElementById(`apply`)

function changeColor() {
    if (inputColor.value != ``) {
        titlePreview.style.color = inputColor.value
    } else {
        titlePreview.innerText = `Rellenalooo`
    }
    
}

applyButton.addEventListener(`click`, (e) => {
    e.preventDefault()
    titlePreview.style.color = inputColor.value
})