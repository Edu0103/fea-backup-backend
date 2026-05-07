/*
document.addEventListener("DOMContentLoaded", async () => {
  const carouselIndicators = document.getElementById("carousel-indicators");
  const carouselImages = document.getElementById("carousel-image");

  // Configuração dinâmica da API
  let API_URL = '';
  if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
  } else {
      API_URL = window.location.origin;
  }

  try {
    const response = await fetch(`${API_URL}/carrossel`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const items = await response.json();

    // Filtra apenas itens que têm imagem em base64
    const itemsComBase64 = items.filter(item => 
      item.imagem && 
      (item.imagem.startsWith('data:image/') || 
       item.imagem.includes('base64'))
    );

    // Se não houver itens com base64, tenta buscar dos eventos
    if (itemsComBase64.length === 0) {
      console.warn('Nenhuma imagem em base64 encontrada no carrossel. Buscando de eventos...');
      
      try {
        const eventosResponse = await fetch(`${API_URL}/eventos`);
        if (eventosResponse.ok) {
          const eventos = await eventosResponse.json();
          
          // Coleta todos os carrosséis dos eventos que têm base64
          eventos.forEach(evento => {
            if (evento.carrossel && Array.isArray(evento.carrossel)) {
              evento.carrossel.forEach(item => {
                if (item.imagem && item.imagem.startsWith('data:image/')) {
                  itemsComBase64.push(item);
                }
              });
            }
          });
        }
      } catch (eventosError) {
        console.error('Erro ao buscar eventos:', eventosError);
      }
    }

    let indicatorsHTML = "";
    let imagesHTML = "";

    if (itemsComBase64.length > 0) {
      itemsComBase64.forEach((item, index) => {
        indicatorsHTML += `
          <button type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="${index}"
            class="${index === 0 ? "active" : ""}"
            ${index === 0 ? 'aria-current="true"' : ""}
            aria-label="Slide ${index + 1}">
          </button>
        `;

        imagesHTML += `
          <div class="carousel-item ${index === 0 ? "active" : ""}">
            <div class="carousel-img-container">
              <img src="${item.imagem}" 
                   class="d-block carousel-img"
                   alt="Slide ${index + 1}"
                   loading="lazy"
                   onerror="this.onerror=null;this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbm5lcjwvdGV4dD48L3N2Zz4='">
            </div>
          </div>
        `;
      });
    } else {
      // Fallback com imagens em base64 padrão
      console.log('Usando fallback com imagens padrão em base64');
      
      // Imagens de fallback em base64 (pequenas para não pesar)
      const fallbackBase64Images = [
        // Placeholder roxo em base64
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbm5lciAxPC90ZXh0Pjwvc3ZnPg==',
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTE0NzdhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbm5lciAyPC90ZXh0Pjwvc3ZnPg==',
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzYzOTYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbm5lciAzPC90ZXh0Pjwvc3ZnPg=='
      ];

      fallbackBase64Images.forEach((base64Image, index) => {
        indicatorsHTML += `
          <button type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="${index}"
            class="${index === 0 ? "active" : ""}"
            ${index === 0 ? 'aria-current="true"' : ""}
            aria-label="Slide ${index + 1}">
          </button>
        `;

        imagesHTML += `
          <div class="carousel-item ${index === 0 ? "active" : ""}">
            <div class="carousel-img-container">
              <img src="${base64Image}" 
                   class="d-block carousel-img"
                   alt="Banner ${index + 1}">
            </div>
          </div>
        `;
      });
    }

    carouselIndicators.innerHTML = indicatorsHTML;
    carouselImages.innerHTML = imagesHTML;

  } catch (error) {
    console.error("Erro ao carregar o carrossel:", error);
    
    carouselIndicators.innerHTML = '<button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>';
    carouselImages.innerHTML = `
      <div class="carousel-item active">
        <div class="carousel-img-container">
          <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWlsbD0iIzcxNDQ5MSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNGRkZGRkYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5FcnJvIGFvIGNhcnJlZ2FyIGNhcnJvc3NlbDwvdGV4dD48L3N2Zz4=" 
               class="d-block carousel-img"
               alt="Erro ao carregar carrossel">
        </div>
      </div>
    `;
  }
});*/
