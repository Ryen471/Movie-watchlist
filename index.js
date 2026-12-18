const title=document.getElementById('title')
const navigation=document.getElementById('navigation')
const search=document.getElementById('search')
const movies=document.getElementById('movies')
const mywatchlist=document.getElementById('mywatchlist')
let isnavigationClicked=false
let htmlTemplate
let movieDataObj=[]
let watchlistItemObj = JSON.parse(localStorage.getItem('watchlist')) || []

// home page 
movies.addEventListener('click',(e)=>{
    if(e.target.dataset.watchlist){
       let uniqueID =e.target.dataset.watchlist 
        addToWatchList(uniqueID)
    }
    else if(e.target.dataset.watchlistremove){
        let removeid=e.target.dataset.watchlistremove
        removewatchList(removeid)
    }
        
})

let watchlistItem
function addToWatchList(id){
           watchlistItemObj.map(elem=>{
            if(elem.imdbID!=id||watchlistItemObj.length<1){
                watchlistItem =movieDataObj.find(elem=>{
                return elem.imdbID===id
        })
    }

    })
            
    
    watchlistItemObj.unshift(watchlistItem) 
    localStorage.setItem('watchlist', JSON.stringify(watchlistItemObj))
}

function removewatchList(id){
    watchlistItemObj=watchlistItemObj.filter(elem=>{
        return elem.imdbID!=id
    })
    localStorage.setItem('watchlist', JSON.stringify(watchlistItemObj))
    rendermywatchlist()
   
}



search.addEventListener('click',fetchHandler)

async function fetchHandler(){
    const inputMovie=document.getElementById('movie-input').value
    const response=await fetch(`/api/movie?s=${encodeURIComponent(inputMovie)}&type=movie`)
    const data=await response.json()
    htmlTemplate=''
    if(data.Response==='False'){
        movies.innerHTML=
        `<p class='error-line'>Unable to find what you are looking for.Please try another search</p>
        `
    }
    else{

    for(let val of data.Search)
    {
        fetch(`/api/movie?i=${val.imdbID}`)
    .then(res=>res.json())
    .then(movieData=>{
        movieDataObj.unshift(movieData)
        const movieTitle=movieData.Title
         const rating=movieData.imdbRating
         const length=movieData.Runtime
         //.split converts string to array of string and taking the array element till index 3
         const movieGenre=movieData.Genre.split(',').slice(0,3)
         const plot=movieData.Plot
         const moviePoster=movieData.Poster
         const imdbID=movieData.imdbID
         renderMovies(movieTitle,rating,length,movieGenre,plot,moviePoster,imdbID)            
    })
    }
  }
      
}

function renderMovies(movieTitle,rating,length,movieGenre,plot,moviePoster,imdbID){
    
    htmlTemplate +=`
    <div class='movie-card'>
    <img class='movie-img' src=${moviePoster} alt=${movieTitle} movie poster>
    <div class='movie-details'>
    <div class='head'>
     <h2 class='movie-title'>${movieTitle}</h2>
     <div class='rating'>
     <i class="fa-regular fa-star rating-icon"></i><p class='movie-rating'>${rating}</p>
     </div>
    </div>
    <div class='movie-timestamp'>
     <p class='movie-length'>${length}</p>
     <p class='movie-genre'>${movieGenre}</p>
     <div class='add-movie'>
     <i class="fa-solid fa-circle-plus watchlist-icon"></i>
     <button type='button' class='add-movie-btn id='watchlist-btn' data-watchlist="${imdbID}">watchlist</button>
     </div>
     </div>
     <p class='movie-plot'>${plot}</p>
    </div>
    </div>`

    movies.innerHTML=htmlTemplate
    
}


// mywatchlist page logic and function
navigation.addEventListener('click',toggleHandler)


function toggleHandler(){

    isnavigationClicked = !isnavigationClicked

    if(isnavigationClicked){
    document.getElementById('search-movie').style.display='none'
    title.textContent='my watchlist'
    navigation.textContent='search for movies'
    movies.innerHTML=`<div class='add-movies'>
    <h2 class='watchlist-title'>You'r watchlist is empty</h2>
    <div class='add-btn'>
    <i class="fa-solid fa-circle-plus add-icon"></i>
    <p class='link'>Let's add some movies!</p>
    </div>
    </div>`
    rendermywatchlist()

  }else{
    title.textContent = 'Find Your Film'
    navigation.textContent = 'My Watchlist'
    document.getElementById('search-movie').style.display=''
    movies.innerHTML=htmlTemplate||`<i class="fa-solid fa-film film-icon"> <p>Start exploring</p></i>`
     

  }

}

function rendermywatchlist(){
    if(watchlistItemObj.length>0)
    {
     movies.innerHTML=''
    for(let val of watchlistItemObj){
    movies.innerHTML+=`
    <div class='movie-card'>
   <img class='movie-img' src=${val.Poster} alt=${val.Title} movie poster>
    <div class='movie-details'>
    <div class='head'>
     <h2 class='movie-title'>${val.Title}</h2>
     <div class='rating'>
     <i class="fa-regular fa-star rating-icon"></i><p class='movie-rating'>${val.imdbRating}</p>
     </div>
    </div>
    <div class='movie-timestamp'>
     <p class='movie-length'>${val.Runtime}</p>
     <p class='movie-genre'>${val.Genre}</p>
     <div class='add-movie'>
    <i class="fa-solid fa-circle-minus watchlist-icon"></i>
     <button type='button' class='remove-movie-btn id='watchlist-btn' data-watchlistremove="${val.imdbID}">remove</button>
     </div>
     </div>
     <p class='movie-plot'>${val.Plot}</p>
    </div>
    </div>`
       
     }
    

    }else{
    movies.innerHTML=`<div class='add-movies'>
    <h2 class='watchlist-title'>You'r watchlist is empty</h2>
    <div class='add-btn'>
    <i class="fa-solid fa-circle-plus add-icon"></i>
    <p class='link'>Let's add some movies!</p>
    </div>
    </div>`
    }
}