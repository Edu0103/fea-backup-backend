/*document.addEventListener("DOMContentLoaded", async function () {
  const API_BASE_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
  const CACHE_KEY = 'calendar_cache';
  const CACHE_EXPIRY = 5 * 60 * 1000;
  
  const calendarEl = document.getElementById("calendar");
  
  let eventosFinal = [];
  let cacheData = null;
  
  function verificarAutenticacao() {
    const usuarioCorrenteJSON = sessionStorage.getItem("usuarioCorrente");
    if (!usuarioCorrenteJSON) {
      window.location.href = "/modulos/login/login.html";
      return null;
    }
    
    try {
      return JSON.parse(usuarioCorrenteJSON);
    } catch (error) {
      console.error("Erro ao analisar dados do usuário:", error);
      sessionStorage.removeItem("usuarioCorrente");
      window.location.href = "/modulos/login/login.html";
      return null;
    }
  }
  
  function gerenciarCache(action, data = null) {
    try {
      if (action === 'get') {
        const cached = localStorage.getItem(CACHE_KEY);
        if (!cached) return null;
        
        const { timestamp, eventos } = JSON.parse(cached);
        const now = Date.now();
        
        if (now - timestamp < CACHE_EXPIRY) {
          return eventos;
        } else {
          localStorage.removeItem(CACHE_KEY);
          return null;
        }
      } else if (action === 'set' && data) {
        const cacheObj = {
          timestamp: Date.now(),
          eventos: data
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObj));
        return data;
      }
    } catch (error) {
      console.warn("Erro ao gerenciar cache:", error);
      return null;
    }
  }
  
  function formatarDataParaISO(dataStr) {
    if (!dataStr) return '';
    
    if (typeof dataStr === "string") {
      if (dataStr.includes("/")) {
        const [dia, mes, ano] = dataStr.split("/");
        return `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
      } else if (dataStr.includes("-") && dataStr.length === 10) {
        return dataStr;
      }
    }
    
    return dataStr;
  }
  
  async function fetchComTratamentoErros(url, options = {}) {
    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Erro na requisição para ${url}:`, error);
      throw error;
    }
  }
  
  async function buscarEventosUsuario(usuarioId) {
    try {
      const cache = gerenciarCache('get');
      if (cache) {
        return cache;
      }
      
      const perfis = await fetchComTratamentoErros(
        `${API_BASE_URL}/perfis?usuarioId=${usuarioId}`
      );
      
      if (perfis.length === 0) {
        console.warn("Nenhum perfil encontrado para o usuário");
        return [];
      }
      
      const perfilId = perfis[0].id;
      
      const [eventosCriados, favoritosData, todosEventos] = await Promise.all([
        fetchComTratamentoErros(`${API_BASE_URL}/eventos?perfilId=${perfilId}`),
        fetchComTratamentoErros(`${API_BASE_URL}/favoritos?usuarioId=${usuarioId}`),
        fetchComTratamentoErros(`${API_BASE_URL}/eventos`)
      ]);
      
      const idsFavoritos = favoritosData.map(f => String(f.eventoId));
      const eventosFavoritos = todosEventos.filter(ev => 
        idsFavoritos.includes(String(ev.id))
      );
      
      const mapaEventos = new Map();
      eventosCriados.forEach(ev => mapaEventos.set(String(ev.id), ev));
      eventosFavoritos.forEach(ev => mapaEventos.set(String(ev.id), ev));
      
      const eventosProcessados = Array.from(mapaEventos.values()).map(ev => ({
        id: ev.id,
        title: ev.titulo || 'Evento sem título',
        start: formatarDataParaISO(ev.data),
        extendedProps: {
          descricao: ev.descricao || '',
          local: ev.local || 'Local não informado',
          horaInicio: ev.horaInicio || '',
          horaFim: ev.horaFim || '',
          preco: ev.preco || 0,
          tipo: eventosCriados.some(e => e.id === ev.id) ? 'criado' : 'favorito'
        },
        backgroundColor: eventosCriados.some(e => e.id === ev.id) 
          ? '#714491'
          : '#ff7645'
      }));
      
      gerenciarCache('set', eventosProcessados);
      
      return eventosProcessados;
      
    } catch (error) {
      console.error("Erro ao buscar eventos do usuário:", error);
      const cacheExpirado = localStorage.getItem(CACHE_KEY);
      if (cacheExpirado) {
        const { eventos } = JSON.parse(cacheExpirado);
        return eventos;
      }
      return [];
    }
  }
  
  
  function configurarCalendar(eventos) {
    if (!calendarEl) {
      console.error("Elemento do calendário não encontrado");
      return;
    }
    
    const calendar = new FullCalendar.Calendar(calendarEl, {
      initialView: "dayGridMonth",
      locale: "pt-br",
      height: "auto",
      events: eventos,
      themeSystem: "standard",
      headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,listMonth"
      },
      buttonText: {
        today: "Hoje",
        month: "Mês",
        list: "Lista"
      },
      firstDay: 0,
      navLinks: true,
      dayMaxEvents: 3,
      eventClick: function (info) {
        info.jsEvent.preventDefault();
        window.location.href = `../evento/evento.html?id=${info.event.id}`;
      },
      eventDidMount: function (info) {
        const { descricao, local, horaInicio, tipo } = info.event.extendedProps;
        const tipoTexto = tipo === 'criado' ? ' (Criado por você)' : ' (Favorito)';
        
        info.el.setAttribute('title', 
          `${info.event.title}${tipoTexto}\n${local}\n${descricao.substring(0, 100)}...`
        );
        
        const icon = tipo === 'criado' ? 'bi-pencil' : 'bi-heart';
        const iconEl = document.createElement('i');
        iconEl.className = `bi ${icon} ms-1`;
        iconEl.style.fontSize = '0.8em';
        
        const titleEl = info.el.querySelector('.fc-event-title');
        if (titleEl) {
          titleEl.appendChild(iconEl);
        }
      },
      datesSet: function (info) {
        const currentMonth = `${info.start.getFullYear()}-${(info.start.getMonth() + 1).toString().padStart(2, '0')}`;
        const cachedMonth = sessionStorage.getItem('calendar_current_month');
        
        if (cachedMonth !== currentMonth) {
          localStorage.removeItem(CACHE_KEY);
          sessionStorage.setItem('calendar_current_month', currentMonth);
        }
      }
    });
    
    calendar.render();
    
    window.recarregarCalendario = async function() {
      try {
        const usuarioCorrente = verificarAutenticacao();
        if (!usuarioCorrente) return;
        
        localStorage.removeItem(CACHE_KEY);
        const novosEventos = await buscarEventosUsuario(usuarioCorrente.id);
        
        calendar.removeAllEvents();
        calendar.addEventSource(novosEventos);
        
        console.log("Calendário recarregado com sucesso!");
      } catch (error) {
        console.error("Erro ao recarregar calendário:", error);
      }
    };
    
    return calendar;
  }
  
  function mostrarErro(mensagem) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger alert-dismissible fade show';
    errorDiv.innerHTML = `
      <strong>Erro!</strong> ${mensagem}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = calendarEl.parentElement;
    container.insertBefore(errorDiv, calendarEl);
    
    setTimeout(() => {
      if (errorDiv.parentElement) {
        errorDiv.remove();
      }
    }, 5000);
  }
  
  try {
    const usuarioCorrente = verificarAutenticacao();
    if (!usuarioCorrente) return;
    
    document.body.classList.add('loading-calendario');
    
    eventosFinal = await buscarEventosUsuario(usuarioCorrente.id);
    
    document.body.classList.remove('loading-calendario');
    
    if (eventosFinal.length === 0) {
      const mensagem = document.createElement('div');
      mensagem.className = 'text-center text-white p-4';
      mensagem.innerHTML = `
        <h4>📅 Nenhum evento encontrado</h4>
        <p class="mb-0">Você ainda não criou ou favoritou nenhum evento.</p>
        <a href="../../index.html" class="btn btn-primary mt-3">Explorar Eventos</a>
      `;
      calendarEl.appendChild(mensagem);
    } else {
      configurarCalendar(eventosFinal);
    }
    
  } catch (error) {
    console.error("Erro na inicialização do calendário:", error);
    
    document.body.classList.remove('loading-calendario');
    
    mostrarErro("Não foi possível carregar os eventos. Tente recarregar a página.");
    
    configurarCalendar([]);
  }
});*/