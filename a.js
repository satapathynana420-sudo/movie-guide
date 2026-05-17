const form = document.querySelector("form")
const inp = document.getElementById("inp")
const moviecont = document.querySelector(".movie-container")
const btn = document.querySelector("#btn")



const getMovieinfo = async (movie) => {
    moviecont.innerHTML = ''
   
   try {
    const sapikey = "261ac21f"
    const url = `http://www.omdbapi.com/?apikey=${sapikey}&t=${movie}`

    const res = await fetch(url)
    if (!res.ok) {
        throw new error("unable to fetch movie data")
    }




    const data = await res.json()

    showMoviedata(data)
   } catch (error) {
    alert("no movie found")
   } 

    // console.log(data)


}


const showMoviedata = (data) => {
    const { Title, imdbRating, Genre, Released, Runtime, Actors, Plot, Poster } = data

    const movieElement = document.createElement("div")
    movieElement.classList.add("movie-info")
    movieElement.innerHTML = `<h2>${Title}</h2>
                                                   <p><strong>Rating: &#11088 </strong>${imdbRating}</p>`

    const movieGenre = document.createElement("div")
    movieGenre.classList.add('m-genre')

    Genre.split(",").forEach(element => {
        const p = document.createElement('p')
        p.innerText = element
        movieGenre.appendChild(p)
    });

    movieElement.appendChild(movieGenre)

    movieElement.innerHTML += `<p><strong>Released date:</strong>${Released}</p>
                                                     <p><strong>Duration:</strong>${Runtime}</p>
                                                       <p><strong>Actors:</strong>${Actors}</p>
                                                        <p><strong>plot:</strong>${Plot}</p>`

    movieposter = document.createElement("div")
    movieposter.classList.add("movie-poster")
    movieposter.innerHTML = `<img src="${Poster}" alt="" />`

    moviecont.appendChild(movieposter)
    moviecont.appendChild(movieElement)
}




form.addEventListener('submit', (e) => {
    e.preventDefault()
    const moviename = inp.value.trim()
    if (moviename !== '') {
        getMovieinfo(moviename)
    }
    else{
        moviecont.innerHTML=`<h2>Enter movie name to get details</h2>`
    }

})