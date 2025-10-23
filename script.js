fetch('https://dogapi.dog/api/v2/facts?limit=5')
  .then(response => response.json())
  .then(data => {
    data.data.forEach(function(fact, i) {
      // Fill each slide (e.g., #slide-1, #slide-2, etc.)
      document.querySelector("#slide-" + (i + 1)).innerHTML = `
        <div class="fact-box">
          <h2>Dog Fact #${i + 1}</h2>
          <p>${fact.attributes.fact}</p>
        </div>
      `;
    });
  })
  .catch(error => console.error('Error fetching dog facts:', error));
