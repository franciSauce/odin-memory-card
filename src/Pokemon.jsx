import axios from 'axios';

function getPokemonURLs(count = 12) {
    const maxId = 1010;
    const ids = new Set();

    while (ids.size < count) {
        ids.add(Math.floor(Math.random() * maxId) + 1);
    }

    return Array.from(ids).map((id) => `https://pokeapi.co/api/v2/pokemon/${id}`);
}

async function fetchPokemon(count = 12) {
    const urls = getPokemonURLs(count);
    const promises = urls.map((url) => axios.get(url));
    const response = await Promise.all(promises);
    return response.map((res) => res.data);
}

export default fetchPokemon;