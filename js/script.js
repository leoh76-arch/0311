// 공통 데이터 로드 함수
async function loadData(url) {
    try {
        const res = await fetch(url);
        if(!res.ok) throw new Error("파일 로드 실패");
        return await res.json();
    } catch (e) { return null; }
}

// 1. 메인 슬라이더 (3단 무한 루프)
loadData('json/00_mainbanner.json').then(data => {
    const track = document.getElementById('banner-track');
    if (!data) return;
    document.getElementById('total-page').textContent = data.length;
    const combinedData = [...data, ...data.slice(0, 3)];
    combinedData.forEach(item => {
        const img = document.createElement('img');
        img.src = item.main_img; img.className = 'banner-img';
        track.appendChild(img);
    });
    let idx = 0;
    function move(n) {
        idx += n;
        track.style.transition = 'transform 0.5s ease-in-out';
        track.style.transform = `translateX(-${idx * (100/3)}%)`;
        document.getElementById('current-page').textContent = (idx % data.length) + 1;
        if (idx >= data.length) {
            setTimeout(() => { track.style.transition = 'none'; idx = 0; track.style.transform = 'translateX(0)'; }, 500);
        }
    }
    document.getElementById('nextBtn').onclick = () => move(1);
    document.getElementById('prevBtn').onclick = () => move(-1);
    setInterval(() => move(1), 5000);
});

// 2. 중간 슬라이더 (자동 재생)
loadData('json/06_mid_banner.json').then(data => {
    const mTrack = document.getElementById('mid-banner-track');
    if (!data) return;
    document.getElementById('mid-total').textContent = data.length;
    data.forEach(item => {
        const img = document.createElement('img');
        img.src = item.main_img; img.className = 'mid-banner-img';
        mTrack.appendChild(img);
    });
    let mIdx = 0;
    setInterval(() => {
        mIdx = (mIdx + 1) % data.length;
        mTrack.style.transform = `translateX(-${mIdx * 100}%)`;
        document.getElementById('mid-current').textContent = mIdx + 1;
    }, 4000);
});

// 3. 카테고리 연동
loadData('json/00_categories.json').then(data => {
    const grid = document.getElementById('category-grid');
    data?.forEach(item => {
        grid.innerHTML += `<div class="category-item"><img src="${item.main_img}"><p>${item.name}</p></div>`;
    });
});

// 4. 상품 렌더링 함수
async function render(url, target) {
    const data = await loadData(url);
    const box = document.getElementById(target);
    if (!data) return;
    data.forEach(item => {
        box.innerHTML += `
            <div class="product-card">
                <img src="${item.main_img}">
                <h4>${item.name}</h4>
                <div class="price-info">
                    ${item.discount ? `<span class="discount">${item.discount}</span>` : ''}
                    <span class="sale-price">${item.price.toLocaleString()}원</span>
                </div>
                <p style="color:#e03131; font-weight:bold; font-size:13px; margin-top:5px;">${item.description || ''}</p>
            </div>`;
    });
}

// [중요] 모든 섹션 호출 (JSON 파일명과 경로를 꼭 확인하세요!)
render('json/01_banchan.json', 'special-deal');
render('json/05_today_special.json', 'today-special');
render('json/07_seasonal_fruit.json', 'seasonal-fruit');
render('json/10_popular_banchan.json', 'popular-banchan');
render('json/11_seafood.json', 'seafood-list'); // 수산물 1
render('json/12_seafood_extra.json', 'seafood-extra-list'); // 수산물 2