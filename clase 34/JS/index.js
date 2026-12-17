let imageInput = document.getElementById('image-url')
let uploadButton = document.getElementById('upload')
let galleryGrid = document.getElementById('gallery-grid')

let gallery = JSON.parse(localStorage.getItem('saved-gallery')) ? JSON.parse(localStorage.getItem('saved-gallery')) : [] //Metodo corto usando ||
createGallery()

uploadButton.addEventListener(`click`, (e) => {
    e.preventDefault()
    if (imageInput.value != '') {
        gallery.push(imageInput.value)
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    } else{
        alert('Eres bobo o qué?')
    } 
})

function createGallery() {
    galleryGrid.innerHTML =''
    gallery.forEach((Image) => {
        let newImage = document.createElement('li')
        newImage.classList.add('gallery-grid__image')
        newImage.innerHTML = `<img src= "${Image}">`
        galleryGrid.appendChild(newImage)
    })
}


