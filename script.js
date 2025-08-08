// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化个人照片轮播
    initPhotoCarousel();
    
    // 初始化导航高亮
    highlightNavigationOnScroll();
    
    // 初始化经历切换标签
    initExperienceTabs();
    
    // 初始化轮播组件
    initCarousels();
    
    // 监听滚动事件，实现导航栏样式变化和导航高亮
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        highlightNavigationOnScroll();
    });
    
    // 为导航链接添加点击事件
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId);
        });
    });
});

/**
 * 处理导航栏滚动效果 - 滚动时移动到右上角
 */
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    // 当滚动超过100px时，添加scrolled类，否则移除
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

/**
 * 根据滚动位置高亮当前导航项
 */
function highlightNavigationOnScroll() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSectionId = '';
    
    // 找到当前可见的区域
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // 当滚动位置超过区域顶部200px时，认为该区域为当前区域
        if (window.scrollY >= (sectionTop - 200)) {
            currentSectionId = section.getAttribute('id');
        }
    });
    
    // 更新导航高亮状态
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSectionId) {
            link.classList.add('active');
        }
    });
}

/**
 * 平滑滚动到指定区域
 * @param {string} sectionId - 要滚动到的区域ID，带#
 */
function scrollToSection(sectionId) {
    const targetElement = document.querySelector(sectionId);
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * 从首页滚动到下一个区域（关于我）
 */
function scrollToNextSection() {
    const firstSection = document.querySelector('.section');
    if (firstSection) {
        firstSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * 初始化个人照片轮播
 */
function initPhotoCarousel() {
    let slideIndex = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const track = document.querySelector('.carousel-track');
    
    // 显示指定幻灯片
    function showSlide(index) {
        // 确保索引在有效范围内
        if (index >= slides.length) slideIndex = 0;
        if (index < 0) slideIndex = slides.length - 1;
        
        // 移动轮播轨道
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
        
        // 更新指示器状态
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === slideIndex);
        });
    }
    
    // 切换到指定幻灯片
    window.goToSlide = function(index) {
        slideIndex = index;
        showSlide(slideIndex);
    }
    
    // 切换到上一张/下一张幻灯片
    window.changeSlide = function(n) {
        slideIndex += n;
        showSlide(slideIndex);
    }
    
    // 自动轮播
    // setInterval(() => {
    //     slideIndex++;
    //     showSlide(slideIndex);
    // }, 5000);
    
    // 初始化显示第一张
    showSlide(slideIndex);
}

/**
 * 初始化经历切换标签
 */
function initExperienceTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有标签和内容的active类
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // 为当前点击的标签添加active类
            this.classList.add('active');
            
            // 显示对应的内容
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-content`).classList.add('active');
        });
    });
}

/**
 * 初始化所有轮播组件（竞赛经历和科研项目）
 */
function initCarousels() {
    // 初始化竞赛经历轮播
    initCarousel('competitions', 5000);
    
    // 初始化科研项目轮播
    initCarousel('projects', 5000);
}

/**
 * 初始化单个轮播组件
 * @param {string} target - 轮播容器的标识
 * @param {number} interval - 自动轮播间隔时间(毫秒)
 */
function initCarousel(target, interval) {
    const container = document.querySelector(`.${target}-carousel`);
    if (!container) return;
    
    const track = container.querySelector('.carousel-track');
    const items = container.querySelectorAll('.carousel-item');
    const prevBtn = container.querySelector('.carousel-control.prev');
    const nextBtn = container.querySelector('.carousel-control.next');
    const indicatorsContainer = container.querySelector('.carousel-indicators');
    
    let currentIndex = 0;
    let slideWidth = 100; // 百分比
    let timer;
    
    // 创建轮播指示器
    createIndicators();
    
    // 初始化轮播位置
    updateCarouselPosition();
    
    // 开始自动轮播
    startAutoSlide();
    
    // 前一张按钮点击事件
    prevBtn.addEventListener('click', function() {
        stopAutoSlide();
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarouselPosition();
        startAutoSlide();
    });
    
    // 后一张按钮点击事件
    nextBtn.addEventListener('click', function() {
        stopAutoSlide();
        currentIndex = (currentIndex + 1) % items.length;
        updateCarouselPosition();
        startAutoSlide();
    });
    
    // 指示器点击事件
    function handleIndicatorClick(index) {
        stopAutoSlide();
        currentIndex = index;
        updateCarouselPosition();
        startAutoSlide();
    }
    
    // 创建轮播指示器
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        
        items.forEach((item, index) => {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            if (index === currentIndex) {
                indicator.classList.add('active');
            }
            
            indicator.addEventListener('click', () => handleIndicatorClick(index));
            indicatorsContainer.appendChild(indicator);
        });
    }
    
    // 更新轮播位置
    function updateCarouselPosition() {
        // 移动轮播轨道
        track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        
        // 更新指示器状态
        const indicators = indicatorsContainer.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    // 开始自动轮播
    function startAutoSlide() {
        timer = setInterval(() => {
            currentIndex = (currentIndex + 1) % items.length;
            updateCarouselPosition();
        }, interval);
    }
    
    // 停止自动轮播
    function stopAutoSlide() {
        clearInterval(timer);
    }
    
    // 鼠标悬停时停止自动轮播，离开时继续
    container.addEventListener('mouseenter', stopAutoSlide);
    container.addEventListener('mouseleave', startAutoSlide);
}

/**
 * 将网页打印为PDF文件
 */
function printToPDF() {
    // 使用浏览器的打印功能，用户可以在打印设置中选择"保存为PDF"
    window.print();
}
