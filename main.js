// js/main.js - 首页交互

// ========== 焦点图轮播 ==========
let currentSlide = 0;
let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let autoInterval;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

function nextSlide() {
    let newIndex = (currentSlide + 1) % slides.length;
    showSlide(newIndex);
}

function prevSlide() {
    let newIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(newIndex);
}

function startAutoPlay() {
    autoInterval = setInterval(nextSlide, 3000);
}

function stopAutoPlay() {
    clearInterval(autoInterval);
}

// 绑定轮播事件
if (slides.length > 0) {
    document.querySelector('.prev')?.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });
    document.querySelector('.next')?.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            let index = parseInt(dot.getAttribute('data-index'));
            showSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });
    startAutoPlay();
}

// ========== TAB选项卡 ==========
function initTabs() {
    let tabBtns = document.querySelectorAll('.tab-btn');
    let tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            tabContents[index].classList.add('active');
        });
    });
}
initTabs();

// ========== 在线咨询浮动窗 ==========
function initConsult() {
    let consultBtn = document.querySelector('.consult-btn');
    let consultWindow = document.querySelector('.consult-window');
    let closeBtn = document.querySelector('.consult-header .close');
    
    if (consultBtn && consultWindow) {
        consultBtn.addEventListener('click', () => {
            consultWindow.classList.toggle('show');
        });
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                consultWindow.classList.remove('show');
            });
        }
        // 点击其他地方关闭
        document.addEventListener('click', (e) => {
            if (!consultBtn.contains(e.target) && !consultWindow.contains(e.target)) {
                consultWindow.classList.remove('show');
            }
        });
    }
}
initConsult();

// ========== 快速搜索 ==========
function initSearch() {
    let searchBtn = document.querySelector('.search-box button');
    let searchInput = document.querySelector('.search-box input');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            let keyword = searchInput.value.trim();
            if (keyword) {
                alert(`搜索功能演示：您搜索了“${keyword}”`);
            } else {
                alert('请输入搜索关键词');
            }
        });
    }
}
initSearch();