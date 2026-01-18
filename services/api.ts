export const MovieApi_Config = {
    base_url: "https://api.themoviedb.org/3",
    api_key: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovie = async ({ query }: { query: string }) => {
    const endPoint = query
        ? `${MovieApi_Config.base_url}/search/movie?query=${encodeURIComponent(query)}`
        : `${MovieApi_Config.base_url}/discover/movie?sort_by=popularity.desc`;
    const response = await fetch(endPoint, {
        method: 'GET',
        headers: MovieApi_Config.headers,
    })

    if (!response.ok) {
        throw new Error(`Failed to fetch movie: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results;
}