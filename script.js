document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos da página
    const searchInput = document.getElementById('searchInput');
    const gameModal = document.getElementById('gameModal');
    const categoryList = document.getElementById('categoryList');
    const gameCardGrid = document.getElementById('gameCardGrid');

    let allGames = [];
    let currentCategory = 'All'; // Estado para a categoria
    let currentQuickFilter = null; // Estado para o filtro rápido

    // Função para buscar e carregar os dados JSON
    async function loadGamesData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error('Falha ao carregar data.json');
            }
            allGames = await response.json();
            
            // Depois de carregar, inicializa a interface
            initializeInterface();

        } catch (error) {
            console.error('Erro ao buscar dados:', error);
            gameCardGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary);">Erro ao carregar a base de dados dos jogos.</p>';
        }
    }

    // Função para gerar todas as tags únicas e categorias
    function getUniqueTags() {
        const tagMap = new Map();
        allGames.forEach(game => {
            game.tags.forEach(tag => {
                const normalizedTag = tag.toLowerCase().trim();
                tagMap.set(normalizedTag, (tagMap.get(normalizedTag) || 0) + 1);
            });
        });
        // Retorna as tags ordenadas por frequência
        return Array.from(tagMap.keys()).sort((a, b) => tagMap.get(b) - tagMap.get(a));
    }
    
    // Mapeamento de tags para ícones (para a sidebar)
    const categoryIconMap = {
        'estratégia': 'fas fa-dice',
        'cooperativo': 'fas fa-hands-helping',
        'familiar': 'fas fa-home',
        'party game': 'fas fa-cocktail',
        'cartas': 'fas fa-clone',
        'eurogame': 'fas fa-chess-knight',
        'assimetria': 'fas fa-adjust',
        'abstrato': 'fas fa-cube',
        'tático': 'fas fa-crosshairs',
        'dedução': 'fas fa-search',
        'horror': 'fas fa-skull',
        'default': 'fas fa-puzzle-piece',
        'temático': 'fas fa-palette',
        'controle de área': 'fas fa-draw-polygon',
        '2 jogadores': 'fas fa-user-friends'
    };

    // 2. Inicializa a Sidebar de Categorias
    function initializeInterface() {
        const uniqueTags = getUniqueTags();
        const categories = [...new Set(uniqueTags.slice(0, 7))]; // Pega as 11 mais comuns como categorias principais

        // Adiciona a categoria "All" ou "Todos"
        categoryList.innerHTML = `<a href="#" class="category-item active" data-filter-tag="All">
                                      <i class="fas fa-th-large"></i> Todas
                                  </a>`;

        categories.forEach(tag => {
            const icon = categoryIconMap[tag] || categoryIconMap['default'];
            const categoryHTML = `<a href="#" class="category-item" data-filter-tag="${tag}">
                                      <i class="${icon}"></i> ${tag.charAt(0).toUpperCase() + tag.slice(1)}
                                  </a>`;
            categoryList.innerHTML += categoryHTML;
        });


        
        // Renderiza todos os jogos inicialmente
        filterAndRenderGames();

        // Adiciona event listeners após a criação dos elementos
        addFilterListeners();
    }
    
    // 3. Função para renderizar um cartão de jogo a partir do objeto
    function renderGameCard(game) {
        // Encontra o ícone apropriado para o tipo principal (primeira tag)
        const mainTag = game.tags[0].toLowerCase().trim();
        const icon = categoryIconMap[mainTag] || categoryIconMap['default'];
        
        // Tenta carregar a imagem em formatos diferentes (.webp, .jpeg, .jpg)
        const imageBaseSrc = `images/${game.id}`;
        const initialImageSrc = `${imageBaseSrc}.webp`; // Começa tentando o formato mais moderno

        // O 'onerror' vai tentar as outras extensões em cascata.
        // 1. Falha .webp -> Tenta .jpeg
        // 2. Falha .jpeg -> Tenta .jpg
        // 3. Falha .jpg -> Usa placeholder.jpg
        const errorFallbackScript = `const s=this.src; if(s.endsWith('.webp')){this.src='${imageBaseSrc}.jpeg'}else if(s.endsWith('.jpeg')){this.src='${imageBaseSrc}.jpg'}else{this.onerror=null;this.src='placeholder.jpg'}`;

        return `
            <div class="game-card" data-game-id="${game.id}">
                <div class="card-image-wrapper">
                    <img src="${initialImageSrc}" alt="${game.nome}" class="game-image" onerror="${errorFallbackScript}">
                </div>
                <div class="card-info">
                    <h4>${game.nome}</h4>
                    <p class="game-desc">${game.descricao.substring(0, 110)}...</p>
                    <div class="game-meta">
                        <span><i class="fas fa-users"></i> ${game['jogadores-min']}-${game['jogadores-max']} Jogadores </span>
                        <span><i class="fas fa-clock"></i> ${game.tempo} min</span>
                    </div>
                </div>
            </div>
        `;
    }

    // 4. Função de Filtragem e Renderização Principal
    function filterAndRenderGames(query = '') {
        const lowerQuery = query.toLowerCase().trim();

        const filteredGames = allGames.filter(game => {
            // Filtragem por busca (Nome ou Tags)
            const matchesQuery = !lowerQuery || 
                                 game.nome.toLowerCase().includes(lowerQuery) ||
                                 game.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
            
            // Filtragem por Categoria
            const matchesCategory = currentCategory === 'All' || 
                                    game.tags.some(tag => tag.toLowerCase().includes(currentCategory.toLowerCase()));

            // Filtragem por Filtro Rápido
            let matchesQuickFilter = true; // Começa como verdadeiro
            if (currentQuickFilter) {
                switch (currentQuickFilter) {
                    case '1-player':
                        matchesQuickFilter = game['jogadores-min'] === 1;
                        break;
                    case '2-players':
                        matchesQuickFilter = game['jogadores-min'] <= 2 && game['jogadores-max'] >= 2;
                        break;
                    case '3-plus-players':
                        matchesQuickFilter = game['jogadores-max'] >= 3;
                        break;
                    case 'fast-games': matchesQuickFilter = game.tempo <= 30; break;
                    case 'long-games': matchesQuickFilter = game.tempo >= 90; break;
                }
            }
            return matchesQuery && matchesCategory && matchesQuickFilter;
        });

        // Limpa e Adiciona os resultados
        gameCardGrid.innerHTML = '';
        if (filteredGames.length > 0) {
            filteredGames.forEach(game => {
                gameCardGrid.innerHTML += renderGameCard(game);
            });

            // Adiciona listeners de clique aos novos cards renderizados
            addCardClickListeners();
        } else {
            gameCardGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 30px; color: var(--text-secondary);">Nenhum jogo encontrado com os filtros atuais.</p>';
        }
    }

    // 5. Adiciona Event Listeners para a interface
    function addFilterListeners() {
        // Evento de Busca (Keyup/Enter)
        searchInput.addEventListener('input', () => {
            filterAndRenderGames(searchInput.value);
        });

        // Eventos de Filtragem por Categoria (Sidebar)
        document.querySelectorAll('[data-filter-tag]').forEach(element => {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                const tag = element.getAttribute('data-filter-tag');

                // Lógica para marcar a categoria ativa na sidebar
                if (element.closest('.sidebar-categories')) {
                    document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
                    element.classList.add('active');
                    
                    // Desativa o filtro rápido ao selecionar uma categoria
                    currentQuickFilter = null;
                    document.querySelectorAll('.quick-filter-btn').forEach(btn => btn.classList.remove('active'));

                    currentCategory = tag;
                    searchInput.value = ''; // Limpa a busca ao mudar a categoria
                }

                filterAndRenderGames(searchInput.value);
            });
        });

        // Eventos de Filtragem Rápida (Botões)
        document.querySelectorAll('.quick-filter-btn').forEach(button => {
            button.addEventListener('click', () => {
                const filterType = button.getAttribute('data-quick-filter');

                // Desativa o filtro se ele já estiver ativo
                if (button.classList.contains('active')) {
                    button.classList.remove('active');
                    currentQuickFilter = null;
                } else {
                    document.querySelectorAll('.quick-filter-btn').forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    currentQuickFilter = filterType;
                }
                filterAndRenderGames();
            });
        });
    }

    // 6. Funções para controlar o Modal
    function openModalWithGame(gameId) {
        const game = allGames.find(g => g.id === gameId);
        if (!game) return;

        const modalImage = document.getElementById('modalGameImage');
        const imageBaseSrc = `images/${game.id}`;

        // Define o manipulador de erro para tentar outras extensões
        modalImage.onerror = function() {
            const currentSrc = this.src;
            if (currentSrc.endsWith('.webp')) {
                this.src = `${imageBaseSrc}.jpeg`; // Tenta .jpeg
            } else if (currentSrc.endsWith('.jpeg')) {
                this.src = `${imageBaseSrc}.jpg`; // Tenta .jpg
            } else {
                this.onerror = null; // Desiste e usa o placeholder
                this.src = 'placeholder.jpg';
            }
        };

        // Popula o modal com os dados do jogo
        modalImage.src = `${imageBaseSrc}.webp`; // Começa tentando carregar .webp
        document.getElementById('modalGameTitle').textContent = game.nome;
        document.getElementById('modalGamePlayers').textContent = `${game['jogadores-min']}-${game['jogadores-max']} Jogadores`;
        document.getElementById('modalGameTime').textContent = game.tempo;
        document.getElementById('modalGameYear').textContent = game['ano-criacao'];
        document.getElementById('modalGameDescription').textContent = game.descricao;
        document.getElementById('modalGameLink').href = game.link;

        // Exibe o modal
        gameModal.classList.add('active');
    }

    function closeModal() {
        gameModal.classList.remove('active');
    }

    // Adiciona listeners para fechar o modal
    gameModal.querySelector('.modal-close').addEventListener('click', closeModal);
    gameModal.querySelector('.modal-backdrop').addEventListener('click', closeModal);

    // Adiciona listener para os cards
    function addCardClickListeners() {
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', () => {
                const gameId = card.getAttribute('data-game-id');
                openModalWithGame(gameId);
            });
        });
    }

    // Inicia o carregamento dos dados
    loadGamesData();
});