document.addEventListener("DOMContentLoaded",function(){
    const productcontainer = document.getElementById("product-container")
    //fecht que es paara obtener lo producto api
    fetch("https://www.freetogame.com/api/games")
    .then(response=> response.json())
    .then(juegos=>{
        console.log(juegos)
        juegos.forEach(juego => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML=`
            <div class="product-image">
         <img src="${juego.thumbnail}" alt="">
         </div>
           <H2 class="product-title">${juego.title}</H2>
           <p class="product-price">${juego.genre}</p>  
           <p class="dev">${juego.developer}</p>         
        </div>    `
        productcontainer.appendChild(productCard)
        });
    })
    .catch(error=>
    {
        console.error('Error',error)
        productcontainer.innerHTML='error:no estan disponibles los productos'
        } )

})