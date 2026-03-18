const API_KEY = '14f27fd126850fe707ebe3d8a4114e31';

const apiRequests = {
    getNetflixOrignals: `/discover/tv?api_key=${API_KEY}&language=en-US&page=1&with_networks=1024`,
    getDetails: (plateform, id) => `/${plateform}/${id}?api_key=${API_KEY}&language=en-US&append_to_response=videos,recommendations,similar,credits`,
    getshows: (plateform, endpoint, page) => `/${plateform}/${endpoint}?api_key=${API_KEY}&language=en-US&page=${page}`,
    getGenres: (plateform) => `genre/${plateform}/list?api_key=${API_KEY}&language=en-US`,
    getByGenres: (plateform, genreid) => `/discover/${plateform}?api_key=${API_KEY}&language=en-US&page=1&with_genres=${genreid}`,
    getByQuery: (plateform, query) => `/search/${plateform}?api_key=${API_KEY}&language=en-US&page=1&query=${query}`,
}



export const plateforms = {
    movie: "movie",
    tv: "tv"
}
export const endpoints = {
    nowPlaying: "now_playing",
    popular: "popular",
    toprated: "top_rated",
    upcoming: "upcoming",
    airingtoday: "airing_today",
    ontheair: "on_the_air"

}
export const IMG_URL = 'https://image.tmdb.org/t/p/original'


export default apiRequests