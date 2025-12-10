// 게임 데이터
const games = [
    {
        id: 1,
        title: '끝말잇기 게임',
        englishTitle: 'Word Relay',
        genre: ['Word', 'Puzzle'],
        description: '마지막 글자로 시작하는 단어를 입력하는 전통적인 끝말잇기 게임입니다.',
        url: 'https://socoms.github.io/Wordrelay/',
        thumbnail: 'wordrelay',
        icon: '🎯',
        tags: ['단어', '끝말잇기', '퍼즐']
    },
    {
        id: 2,
        title: '숫자야구 게임',
        englishTitle: 'Number Baseball',
        genre: ['Puzzle', 'Multiplayer'],
        description: '4자리 숫자를 맞추는 추리 게임입니다. 최대 4인까지 멀티플레이 가능합니다.',
        url: 'https://socoms.github.io/baseballgame/',
        thumbnail: 'baseball',
        icon: '⚾',
        tags: ['숫자', '야구', '추리', '멀티플레이']
    },
    {
        id: 3,
        title: 'Falling Dot Hunter',
        englishTitle: 'Falling Dot Hunter',
        genre: ['Action', 'Arcade'],
        description: '떨어지는 원을 클릭해서 점수를 획득하는 액션 게임. 3가지 모드와 리더보드를 지원합니다.',
        url: 'https://socoms.github.io/Falling-Dot-Hunter/',
        thumbnail: 'falling-dot',
        icon: '🎯',
        tags: ['액션', '아케이드', '리더보드']
    },
    {
        id: 4,
        title: 'Avoid Boxes',
        englishTitle: 'Avoid Boxes',
        genre: ['Action', 'Survival'],
        description: '떨어지는 박스를 피하며 생존하는 게임. 다양한 스킬과 업적 시스템이 있습니다.',
        url: 'https://socoms.github.io/Avoid-Boxes/',
        thumbnail: 'avoid-boxes',
        icon: '📦',
        tags: ['액션', '생존', '스킬', '업적']
    },
    {
        id: 5,
        title: 'Galaxy Defender',
        englishTitle: 'Galaxy Defender',
        genre: ['Shooting', 'Space'],
        description: '우주를 구하는 슈팅 게임. 업그레이드 시스템과 다양한 무기로 적을 물리치세요.',
        url: 'https://socoms.github.io/Galaxy_Defender/',
        thumbnail: 'galaxy',
        icon: '🚀',
        tags: ['슈팅', '우주', '업그레이드']
    },
    {
        id: 6,
        title: 'Jump Stickman',
        englishTitle: 'Jump Stickman',
        genre: ['Platformer', 'Action'],
        description: '발판을 밟으며 별을 수집하는 플랫포머 게임. 차징 점프와 다양한 장애물이 기다립니다.',
        url: 'https://socoms.github.io/Jump_Stickman/',
        thumbnail: 'jump-stickman',
        icon: '🏃',
        tags: ['플랫포머', '액션', '점프']
    },
    {
        id: 7,
        title: 'Life Gamble',
        englishTitle: 'Life Gamble',
        genre: ['Educational', 'Strategy'],
        description: '확률과 전략을 배우는 교육용 게임. 바카라, 블랙잭, 룰렛, 텍사스 홀덤 등 다양한 게임을 제공합니다.',
        url: 'https://socoms.github.io/LifeGamble/',
        thumbnail: 'life-gamble',
        icon: '🎰',
        tags: ['교육', '전략', '확률', '카지노']
    }
];

// DOM 요소
let gamesGrid;
let searchInput;
let filterButtons;
let sortSelect;
let gameCount;

// 필터 상태
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    renderGames();
    setupEventListeners();
    animateCards();
});

// DOM 요소 초기화
function initializeElements() {
    gamesGrid = document.querySelector('.games-grid');
    searchInput = document.querySelector('.search-box input');
    filterButtons = document.querySelectorAll('.filter-btn');
    sortSelect = document.querySelector('.sort-select');
    gameCount = document.querySelector('.game-count');
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 검색
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            filterAndRender();
        });
    }

    // 필터 버튼
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 모든 버튼에서 active 제거
            filterButtons.forEach(b => b.classList.remove('active'));
            // 클릭한 버튼에 active 추가
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterAndRender();
        });
    });

    // 정렬
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            filterAndRender();
        });
    }
}

// 게임 렌더링
function renderGames() {
    const filteredGames = getFilteredGames();
    
    if (filteredGames.length === 0) {
        gamesGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <p>검색 결과가 없습니다.</p>
                <p style="margin-top: 10px; font-size: 0.9em; color: #666;">다른 검색어나 필터를 시도해보세요.</p>
            </div>
        `;
        if (gameCount) {
            gameCount.textContent = '검색 결과: 0개';
        }
        return;
    }

    gamesGrid.innerHTML = filteredGames.map(game => `
        <div class="game-card" data-game-id="${game.id}">
            <div class="game-thumbnail ${game.thumbnail}">${game.icon}</div>
            <div class="game-info">
                <div class="game-title">${game.title}</div>
                <div>
                    ${game.genre.map(g => `<span class="game-genre">${g}</span>`).join('')}
                </div>
                <div class="game-description">${game.description}</div>
                <button class="play-button" onclick="openGame('${game.url}')">플레이하기</button>
            </div>
        </div>
    `).join('');

    // 카드 클릭 이벤트 추가
    document.querySelectorAll('.game-card').forEach(card => {
        const gameId = parseInt(card.dataset.gameId);
        const game = games.find(g => g.id === gameId);
        if (game) {
            card.addEventListener('click', (e) => {
                // 버튼 클릭이 아닌 경우에만
                if (!e.target.classList.contains('play-button')) {
                    openGame(game.url);
                }
            });
        }
    });

    // 게임 개수 업데이트
    if (gameCount) {
        gameCount.textContent = `총 ${filteredGames.length}개의 게임`;
    }

    // 애니메이션 재적용
    animateCards();
}

// 필터링 및 정렬된 게임 가져오기
function getFilteredGames() {
    let filtered = [...games];

    // 검색 필터
    if (currentSearch) {
        filtered = filtered.filter(game => 
            game.title.toLowerCase().includes(currentSearch) ||
            game.englishTitle.toLowerCase().includes(currentSearch) ||
            game.description.toLowerCase().includes(currentSearch) ||
            game.genre.some(g => g.toLowerCase().includes(currentSearch)) ||
            game.tags.some(t => t.toLowerCase().includes(currentSearch))
        );
    }

    // 장르 필터
    if (currentFilter !== 'all') {
        filtered = filtered.filter(game => 
            game.genre.some(g => g.toLowerCase() === currentFilter.toLowerCase())
        );
    }

    // 정렬
    switch (currentSort) {
        case 'title-asc':
            filtered.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'title-desc':
            filtered.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'genre-asc':
            filtered.sort((a, b) => a.genre[0].localeCompare(b.genre[0]));
            break;
        default:
            // 기본 순서 (원본 순서)
            break;
    }

    return filtered;
}

// 필터 및 렌더링
function filterAndRender() {
    // 페이드 아웃
    document.querySelectorAll('.game-card').forEach(card => {
        card.classList.add('fade-out');
    });

    // 렌더링
    setTimeout(() => {
        renderGames();
    }, 200);
}

// 게임 열기
function openGame(url) {
    window.open(url, '_blank');
}

// 카드 애니메이션
function animateCards() {
    const cards = document.querySelectorAll('.game-card:not(.hidden)');
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
        }, 10);
    });
}

// 스크롤 애니메이션 (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 페이지 로드 시 모든 카드 관찰
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.game-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

