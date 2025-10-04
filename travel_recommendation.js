document.addEventListener("DOMContentLoaded", () => {
    const pages = document.querySelectorAll(".page");
    const resultsContainer = document.getElementById("results");
  
    // NAV LINKS
    document.getElementById("homeLink").addEventListener("click", () => showPage("home"));
    document.getElementById("aboutLink").addEventListener("click", () => showPage("about"));
    document.getElementById("contactLink").addEventListener("click", () => showPage("contact"));
  
    // SEARCH
    document.getElementById("searchBtn").addEventListener("click", searchPlaces);
    document.getElementById("clearBtn").addEventListener("click", clearResults);
  
    function showPage(pageId) {
      pages.forEach(p => p.classList.remove("active"));
      document.getElementById(pageId).classList.add("active");
    }
  
    async function searchPlaces() {
      const query = document.getElementById("searchInput").value.trim().toLowerCase();
      if (!query) return alert("Por favor, escribe una palabra clave.");
  
      try {
        const response = await fetch("travel_recommendation_api.json");
        const data = await response.json();
  
        let results = [];
  
        if (query.includes("playa")) {
          results = data.beaches;
        } else if (query.includes("templo")) {
          results = data.temples;
        } else {
          // Busca por países o ciudades
          data.countries.forEach(country => {
            if (country.name.toLowerCase().includes(query)) {
              results.push(...country.cities);
            } else {
              const cityMatch = country.cities.filter(city => city.name.toLowerCase().includes(query));
              if (cityMatch.length) results.push(...cityMatch);
            }
          });
        }
  
        displayResults(results);
      } catch (error) {
        console.error("Error al cargar los datos:", error);
      }
    }
  
    function displayResults(results) {
      resultsContainer.innerHTML = "";
  
      if (results.length === 0) {
        resultsContainer.innerHTML = "<p>No se encontraron resultados.</p>";
        return;
      }
  
      results.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <img src="${item.imageUrl}" alt="${item.name}">
          <div class="card-content">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
          </div>
        `;
        resultsContainer.appendChild(card);
      });
  
      showPage("home");
    }
  
    function clearResults() {
      document.getElementById("searchInput").value = "";
      resultsContainer.innerHTML = "";
    }
  
    // CONTACT FORM
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Gracias por tu mensaje. Te responderemos pronto.");
      e.target.reset();
    });
  });
  