async function getPokeData() {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=5');
    const data = await response.json();

    // Fetch details for each Pokémon to get their sprite images
    const pokemonDetails = await Promise.all(
      data.results.map(poke => fetch(poke.url).then(res => res.json()))
    );

    console.log(pokemonDetails); // Make sure Pokémon’s full data is visible

    displayPokeData(pokemonDetails);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// Display Pokémon images in slideshow divs
function displayPokeData(pokemonList) {
  const slides = document.querySelectorAll('.slides > div');

  pokemonList.forEach((poke, i) => {
    if (slides[i]) {
      const img = document.createElement('img');
      img.src = poke.sprites.front_default;
      img.alt = poke.name;
      img.style.width = '150px';
      slides[i].innerHTML = `<h3>${poke.name}</h3>`;
      slides[i].appendChild(img);
    }
  });
}

getPokeData();