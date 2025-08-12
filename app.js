// PWA 주문 시스템 메인 애플리케이션
class CafeOrderApp {
    constructor() {
        console.log('CafeOrderApp 생성자 시작');
        this.currentOrder = [];
        this.cart = [];
        this.currentCategory = 'drinks';
        this.currentTab = 'all-menu';
        this.currentProduct = null;
        this.ratingData = {
            overall: 0,
            taste: 0,
            speed: 0,
            atmosphere: 0,
            feedback: ''
        };
        
        // 메뉴 데이터 (음료/푸드/상품 포함)
        this.menuData = {
            new: [
                { id: 1, name: '아이스 로스티드 마카다미아 라떼', nameEng: 'Iced Roasted Macadamia Latte', price: 6500, description: '고소한 마카다미아와 에스프레소의 조화', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop', tags: ['Best', 'New', 'Evening Event'] },
                { id: 2, name: '시그니처 프렌치 바닐라 라떼', nameEng: 'Signature French Vanilla Latte', price: 6500, description: '부드러운 바닐라와 에스프레소', image: 'https://images.unsplash.com/photo-1561043433-9265f73e685f?w=120&h=120&fit=crop', tags: ['New', 'Evening Event'] }
            ],
            recommend: [
                { id: 3, name: '아이스 플랫 화이트', nameEng: 'Iced Flat White', price: 5800, description: '부드러운 리스트레토 샷과 완벽한 양의 우유', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop', tags: ['Recommend'] },
                { id: 4, name: '아이스 밀크 카라멜 라떼', nameEng: 'Iced Milk Caramel Latte', price: 5800, description: '달콤한 카라멜과 부드러운 우유', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=120&h=120&fit=crop', tags: ['Evening Event'] }
            ],
            espresso: [
                { id: 5, name: '아메리카노', nameEng: 'Americano', price: 4500, description: '깔끔한 에스프레소', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop' },
                { id: 6, name: '카페라떼', nameEng: 'Cafe Latte', price: 5000, description: '부드러운 우유와 에스프레소', image: 'https://images.unsplash.com/photo-1561043433-9265f73e685f?w=120&h=120&fit=crop' },
                { id: 7, name: '카푸치노', nameEng: 'Cappuccino', price: 5000, description: '에스프레소와 우유 거품', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop' },
                { id: 8, name: '카페모카', nameEng: 'Cafe Mocha', price: 5500, description: '초콜릿과 에스프레소', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=120&h=120&fit=crop' },
                { id: 9, name: '바닐라라떼', nameEng: 'Vanilla Latte', price: 5500, description: '바닐라 시럽이 들어간 라떼', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop' },
                { id: 10, name: '카라멜마끼아또', nameEng: 'Caramel Macchiato', price: 5500, description: '카라멜 시럽이 들어간 라떼', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop' },
                { id: 11, name: '에스프레소', nameEng: 'Espresso', price: 3500, description: '진한 에스프레소', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop' }
            ],
            decaf: [
                { id: 12, name: '디카페인 아메리카노', nameEng: 'Decaf Americano', price: 4500, description: '디카페인 에스프레소', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop' },
                { id: 13, name: '디카페인 라떼', nameEng: 'Decaf Latte', price: 5000, description: '디카페인 에스프레소와 우유', image: 'https://images.unsplash.com/photo-1561043433-9265f73e685f?w=120&h=120&fit=crop' }
            ],
            blonde: [
                { id: 14, name: '블론드 아메리카노', nameEng: 'Blonde Americano', price: 4500, description: '블론드 에스프레소', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop' },
                { id: 15, name: '블론드 라떼', nameEng: 'Blonde Latte', price: 5000, description: '블론드 에스프레소와 우유', image: 'https://images.unsplash.com/photo-1561043433-9265f73e685f?w=120&h=120&fit=crop' }
            ],
            coldbrew: [
                { id: 16, name: '콜드브루', nameEng: 'Cold Brew', price: 5000, description: '24시간 저온 추출 커피', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop' },
                { id: 17, name: '콜드브루 라떼', nameEng: 'Cold Brew Latte', price: 5500, description: '콜드브루와 우유', image: 'https://images.unsplash.com/photo-1561043433-9265f73e685f?w=120&h=120&fit=crop' }
            ],
            food: [
                { id: 101, name: '크루아상', nameEng: 'Croissant', price: 3500, description: '버터 풍미의 바삭한 크루아상', image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&h=120&w=120' },
                { id: 102, name: '베이글 & 크림치즈', nameEng: 'Bagel & Cream Cheese', price: 4200, description: '담백한 베이글과 고소한 크림치즈', image: 'https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg?auto=compress&cs=tinysrgb&h=120&w=120' },
                { id: 103, name: '치킨 샌드위치', nameEng: 'Chicken Sandwich', price: 5800, description: '치킨과 신선한 야채가 듬뿍', image: 'https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&h=120&w=120' }
            ],
            merch: [
                { id: 201, name: '텀블러 500ml', nameEng: 'Tumbler 500ml', price: 15000, description: '보온/보냉 텀블러', image: 'https://images.pexels.com/photos/339101/pexels-photo-339101.jpeg?auto=compress&cs=tinysrgb&h=120&w=120' },
                { id: 202, name: '머그컵 350ml', nameEng: 'Mug 350ml', price: 9000, description: '감성 머그컵', image: 'https://images.pexels.com/photos/585750/pexels-photo-585750.jpeg?auto=compress&cs=tinysrgb&h=120&w=120' }
            ]
        };
        this.favorites = this.loadFavorites();
        
        this.init();
    }

    init() {
        try {
            console.log('앱 초기화 시작');
            this.setupEventListeners();
            this.loadMenu();
            this.hideLoading();
            window.__APP_READY__ = true; // 폴백 억제
            console.log('앱 초기화 완료');
        } catch (error) {
            console.error('앱 초기화 중 오류:', error);
        }
    }

    setupEventListeners() {
        try {
            console.log('이벤트 리스너 설정 시작');
            
            // 네비게이션 탭
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.addEventListener('click', (e) => {
                    this.switchTab(e.target.dataset.tab);
                });
            });

            // 카테고리 필터
            document.querySelectorAll('.category-filter').forEach(filter => {
                filter.addEventListener('click', (e) => {
                    this.switchCategory(e.target.dataset.category);
                });
            });

            // 장바구니 버튼
            const cartBtn = document.getElementById('cart-btn');
            if (cartBtn) {
                cartBtn.addEventListener('click', () => {
                    this.showCartConfirm();
                });
            }

            // 상품 상세 화면 뒤로가기
            const backToMenu = document.getElementById('back-to-menu');
            if (backToMenu) {
                backToMenu.addEventListener('click', () => {
                    this.showMainOrder();
                });
            }

            // 상품 상세 화면 장바구니 추가
            const addToCart = document.getElementById('add-to-cart');
            if (addToCart) {
                addToCart.addEventListener('click', () => {
                    this.addCurrentProductToCart();
                });
            }

            // 즐겨찾기 버튼
            const favoritesBtn = document.getElementById('favorites-btn');
            if (favoritesBtn) {
                favoritesBtn.addEventListener('click', () => {
                    this.switchTab('favorites');
                });
            }

            // 장바구니 확인 화면 뒤로가기
            const backFromCart = document.getElementById('back-from-cart');
            if (backFromCart) {
                backFromCart.addEventListener('click', () => {
                    this.showMainOrder();
                });
            }

            // 계속 쇼핑하기
            const continueShopping = document.getElementById('continue-shopping');
            if (continueShopping) {
                continueShopping.addEventListener('click', () => {
                    this.showMainOrder();
                });
            }

            // 주문 진행하기
            const proceedOrder = document.getElementById('proceed-order');
            if (proceedOrder) {
                proceedOrder.addEventListener('click', () => {
                    this.showPaymentScreen();
                });
            }

            // 결제 화면 뒤로가기
            const backToCart = document.getElementById('back-to-cart');
            if (backToCart) {
                backToCart.addEventListener('click', () => {
                    this.showCartConfirm();
                });
            }

            // 결제 방법 선택
            document.querySelectorAll('.payment-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    this.selectPaymentMethod(e.target);
                });
            });

            // 결제 진행
            const processPayment = document.getElementById('process-payment');
            if (processPayment) {
                processPayment.addEventListener('click', () => {
                    this.processPayment();
                });
            }

            // 알림 설정
            const setNotificationBtn = document.getElementById('set-notification-btn');
            if (setNotificationBtn) {
                setNotificationBtn.addEventListener('click', () => {
                    this.setNotification();
                });
            }

            // 전화번호 입력 자동 하이픈
            const phoneInput = document.getElementById('phone-number-input');
            if (phoneInput) {
                phoneInput.addEventListener('input', (e) => {
                    const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 11);
                    let formatted = onlyDigits;
                    if (onlyDigits.startsWith('02')) {
                        // 서울 국번 처리: 02-XXXX-XXXX 또는 02-XXX-XXXX
                        if (onlyDigits.length > 2 && onlyDigits.length <= 6) {
                            formatted = onlyDigits.replace(/^(\d{2})(\d{0,4})$/, '$1-$2');
                        } else if (onlyDigits.length > 6) {
                            formatted = onlyDigits.replace(/^(\d{2})(\d{4})(\d{0,4}).*$/, '$1-$2-$3');
                        }
                    } else {
                        // 휴대폰/일반: 3-4-4 패턴
                        if (onlyDigits.length > 3 && onlyDigits.length <= 7) {
                            formatted = onlyDigits.replace(/^(\d{3})(\d{0,4})$/, '$1-$2');
                        } else if (onlyDigits.length > 7) {
                            formatted = onlyDigits.replace(/^(\d{3})(\d{4})(\d{0,4}).*$/, '$1-$2-$3');
                        }
                    }
                    e.target.value = formatted;
                });
                // 모바일에서 숫자 키패드 유도
                phoneInput.setAttribute('inputmode', 'numeric');
                phoneInput.setAttribute('pattern', '[0-9-]*');
            }

            // 새 주문하기
            const newOrder = document.getElementById('new-order');
            if (newOrder) {
                newOrder.addEventListener('click', () => {
                    this.resetOrder();
                });
            }

            // 서비스 평가하기
            const rateService = document.getElementById('rate-service');
            if (rateService) {
                rateService.addEventListener('click', () => {
                    this.showRatingScreen();
                });
            }

            // 별점 평가 화면 닫기
            const closeRating = document.getElementById('close-rating');
            if (closeRating) {
                closeRating.addEventListener('click', () => {
                    this.hideRatingScreen();
                });
            }

            // 별점 선택
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('star')) {
                    this.selectStar(e.target);
                }
                if (e.target.classList.contains('category-star')) {
                    this.selectCategoryStar(e.target);
                }
            });

            // 평가 제출
            const submitRating = document.getElementById('submit-rating');
            if (submitRating) {
                submitRating.addEventListener('click', () => {
                    this.submitRating();
                });
            }

            console.log('이벤트 리스너 설정 완료');
        } catch (error) {
            console.error('이벤트 리스너 설정 중 오류:', error);
        }
    }

    switchTab(tabName) {
        try {
            console.log('탭 전환:', tabName);
            this.currentTab = tabName;
            
            // 탭 버튼 상태 업데이트
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
            if (activeTab) {
                activeTab.classList.add('active');
            }
            
            // 탭에 따른 컨텐츠 필터링
            this.filterContentByTab();
        } catch (error) {
            console.error('탭 전환 중 오류:', error);
        }
    }

    switchCategory(category) {
        try {
            console.log('카테고리 전환:', category);
            this.currentCategory = category;
            
            // 카테고리 버튼 상태 업데이트
            document.querySelectorAll('.category-filter').forEach(filter => {
                filter.classList.remove('active');
            });
            const activeFilter = document.querySelector(`[data-category="${category}"]`);
            if (activeFilter) {
                activeFilter.classList.add('active');
            }
            
            // 카테고리에 따른 컨텐츠 필터링
            this.filterContentByCategory();
        } catch (error) {
            console.error('카테고리 전환 중 오류:', error);
        }
    }

    filterContentByTab() {
        try {
            const allSections = document.querySelectorAll('.menu-section');
            allSections.forEach(section => { section.style.display = 'none'; });

            if (this.currentTab === 'all-menu') {
                ['new-section','recommend-section','espresso-section','decaf-section','blonde-section','coldbrew-section','food-section','merch-section'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.style.display = 'block';
                });
            } else if (this.currentTab === 'favorites') {
                const favSection = document.getElementById('favorites-section');
                if (favSection) favSection.style.display = 'block';
                this.renderFavorites();
            }
        } catch (error) {
            console.error('탭 필터링 중 오류:', error);
        }
    }

    filterContentByCategory() {
        try {
            const idsForDrinks = ['new-section','recommend-section','espresso-section','decaf-section','blonde-section','coldbrew-section'];
            const idsForFood = ['food-section'];
            const idsForMerch = ['merch-section'];

            ['favorites-section',...idsForDrinks,...idsForFood,...idsForMerch].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                if (this.currentCategory === 'drinks') el.style.display = idsForDrinks.includes(id) ? 'block':'none';
                if (this.currentCategory === 'food') el.style.display = idsForFood.includes(id) ? 'block':'none';
                if (this.currentCategory === 'merchandise') el.style.display = idsForMerch.includes(id) ? 'block':'none';
            });
        } catch (error) {
            console.error('카테고리 필터링 중 오류:', error);
        }
    }

    loadMenu() {
        try {
            console.log('메뉴 로딩 시작');
            
            // NEW 섹션
            this.renderMenuSection('new-items', this.menuData.new, 'coffee');
            
            // 추천 섹션
            this.renderMenuSection('recommend-items', this.menuData.recommend, 'coffee');
            
            // 에스프레소 섹션
            this.renderMenuSection('espresso-items', this.menuData.espresso, 'coffee');
            
            // 디카페인 섹션
            this.renderMenuSection('decaf-items', this.menuData.decaf, 'coffee');
            
            // 블론드 섹션
            this.renderMenuSection('blonde-items', this.menuData.blonde, 'coffee');
            
            // 콜드브루 섹션
            this.renderMenuSection('coldbrew-items', this.menuData.coldbrew, 'coffee');

            // 푸드 섹션
            this.renderMenuSection('food-items', this.menuData.food, 'food');
            // 상품 섹션
            this.renderMenuSection('merch-items', this.menuData.merch, 'product');
            
            console.log('메뉴 로딩 완료');
        } catch (error) {
            console.error('메뉴 로딩 중 오류:', error);
        }
    }

    renderMenuSection(containerId, items, type) {
        try {
            const container = document.getElementById(containerId);
            if (!container) {
                console.warn(`컨테이너를 찾을 수 없음: ${containerId}`);
                return;
            }

            container.innerHTML = items.map(item => {
                const candidates = this.buildImageCandidates(item, type);
                const first = candidates[0] || item.image;
                const dataCandidates = candidates.slice(1).join('|');
                return `
                <div class="menu-item" data-item-id="${item.id}">
                    <div class="menu-image">
                        <img src="${first}" data-alt-srcs="${dataCandidates}" alt="${item.name}">
                    </div>
                    <div class="menu-info">
                        <div class="menu-name">${item.name}</div>
                        <div class="menu-name-eng">${item.nameEng}</div>
                        <div class="menu-price">${item.price.toLocaleString()}원</div>
                    </div>
                </div>
            `;}).join('');

            // 메뉴 아이템 클릭 이벤트 추가
            container.querySelectorAll('.menu-item').forEach(item => {
                item.addEventListener('click', () => {
                    const itemId = parseInt(item.dataset.itemId);
                    this.showProductDetail(itemId);
                });
            });

            // 이미지 폴백 적용
            container.querySelectorAll('img[data-alt-srcs]').forEach(img => {
                this.applyImageFallback(img);
            });
        } catch (error) {
            console.error(`메뉴 섹션 렌더링 중 오류 (${containerId}):`, error);
        }
    }

    showProductDetail(itemId) {
        try {
            console.log('상품 상세 화면 표시:', itemId);
            
            // 모든 아이템에서 해당 상품 찾기
            let product = null;
            for (const category in this.menuData) {
                const found = this.menuData[category].find(item => item.id === itemId);
                if (found) {
                    product = found;
                    break;
                }
            }

            if (!product) {
                console.error('상품을 찾을 수 없음:', itemId);
                return;
            }

            // 상품 상세 정보 설정
            const productName = document.getElementById('product-name');
            const productNameEng = document.getElementById('product-name-eng');
            const productDescription = document.getElementById('product-description');
            const productPrice = document.getElementById('product-price');
            const productImage = document.getElementById('product-image');

            if (productName) productName.textContent = product.name;
            if (productNameEng) productNameEng.textContent = product.nameEng;
            if (productDescription) productDescription.textContent = product.description;
            if (productPrice) productPrice.textContent = `${product.price.toLocaleString()}원`;
            if (productImage) {
                const type = this.getTypeForProduct(product.id);
                const candidates = this.buildImageCandidates(product, type);
                productImage.src = candidates[0] || product.image;
                productImage.setAttribute('data-alt-srcs', candidates.slice(1).join('|'));
                this.applyImageFallback(productImage);
            }

            // 현재 상품 정보 저장
            this.currentProduct = product;

            // 즐겨찾기 토글을 위해 상세 화면에 하트 버튼 바인딩
            const likeBtn = document.querySelector('.like-btn');
            if (likeBtn) {
                likeBtn.classList.toggle('active', this.isFavorite(product.id));
                likeBtn.onclick = () => this.toggleFavorite(product);
            }

            // 화면 전환
            this.hideAllScreens();
            const productDetail = document.getElementById('product-detail');
            if (productDetail) {
                productDetail.classList.remove('hidden');
            }
        } catch (error) {
            console.error('상품 상세 화면 표시 중 오류:', error);
        }
    }

    // 섹션 타입 식별
    getTypeForProduct(productId) {
        const inFood = this.menuData.food.some(i => i.id === productId);
        if (inFood) return 'food';
        const inMerch = this.menuData.merch.some(i => i.id === productId);
        if (inMerch) return 'product';
        return 'coffee';
    }

    // 파일명 후보 생성
    buildImageCandidates(item, type) {
        const foldersByType = {
            coffee: ['커피', 'coffee', 'espresso'],
            food: ['푸드', 'food'],
            product: ['상품', 'product', 'merch']
        };
        const extensions = ['jpg','jpeg','png','webp'];
        const slug = (text) => (text || '')
            .toLowerCase()
            .replace(/[^a-z0-9가-힣]+/g, '-')
            .replace(/^-+|-+$/g, '');
        const nameSlug = slug(item.nameEng || item.name);
        const candidates = [];
        const folders = foldersByType[type] || [];
        folders.forEach(folder => {
            extensions.forEach(ext => {
                candidates.push(`./${folder}/${item.id}.${ext}`);
                if (nameSlug) candidates.push(`./${folder}/${nameSlug}.${ext}`);
            });
        });
        // 원래 지정된 이미지 URL 마지막 후보
        if (item.image) candidates.push(item.image);
        return candidates;
    }

    // 이미지 onerror로 순차 폴백
    applyImageFallback(imgEl) {
        const altList = (imgEl.getAttribute('data-alt-srcs') || '').split('|').filter(Boolean);
        if (altList.length === 0) return;
        imgEl.onerror = () => {
            const next = altList.shift();
            if (next) {
                imgEl.src = next;
                imgEl.setAttribute('data-alt-srcs', altList.join('|'));
            } else {
                imgEl.onerror = null;
            }
        };
    }

    addCurrentProductToCart() {
        try {
            if (!this.currentProduct) {
                console.error('현재 상품이 없음');
                return;
            }

            console.log('장바구니에 추가:', this.currentProduct.name);
            
            // 장바구니에 상품 추가
            const existingItem = this.cart.find(item => item.id === this.currentProduct.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cart.push({
                    ...this.currentProduct,
                    quantity: 1
                });
            }

            // 장바구니 카운트 업데이트
            this.updateCartCount();
            
            // 장바구니 확인 화면으로 이동
            this.showCartConfirm();
            
            // 성공 메시지 표시
            this.showMessage('장바구니에 추가되었습니다!');

            // 최근 주문 기록에 저장 (즐겨찾기 탭에서 함께 노출)
            this.saveRecentOrder(this.currentProduct);
        } catch (error) {
            console.error('장바구니 추가 중 오류:', error);
        }
    }

    updateCartCount() {
        try {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            const cartCounts = document.querySelectorAll('.cart-count, .cart-badge');
            
            cartCounts.forEach(count => {
                count.textContent = totalItems;
            });
        } catch (error) {
            console.error('장바구니 카운트 업데이트 중 오류:', error);
        }
    }

    // 즐겨찾기
    loadFavorites() {
        try {
            return JSON.parse(localStorage.getItem('favorites') || '[]');
        } catch { return []; }
    }
    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
    isFavorite(id) {
        return this.favorites.some(item => item.id === id);
    }
    toggleFavorite(product) {
        if (this.isFavorite(product.id)) {
            this.favorites = this.favorites.filter(p => p.id !== product.id);
            this.showMessage('즐겨찾기에서 제거되었습니다');
        } else {
            this.favorites.push(product);
            this.showMessage('즐겨찾기에 추가되었습니다');
        }
        this.saveFavorites();
        const likeBtn = document.querySelector('.like-btn');
        if (likeBtn) likeBtn.classList.toggle('active', this.isFavorite(product.id));
        if (this.currentTab === 'favorites') this.renderFavorites();
    }
    saveRecentOrder(product) {
        try {
            const recents = JSON.parse(localStorage.getItem('recentOrders') || '[]');
            const newItem = { ...product, timestamp: Date.now() };
            const next = [newItem, ...recents.filter(r => r.id !== product.id)].slice(0, 20);
            localStorage.setItem('recentOrders', JSON.stringify(next));
        } catch {}
    }
    renderFavorites() {
        const container = document.getElementById('favorites-items');
        if (!container) return;
        const recents = JSON.parse(localStorage.getItem('recentOrders') || '[]');
        const items = [...this.favorites, ...recents.filter(r => !this.isFavorite(r.id))];
        if (items.length === 0) {
            container.innerHTML = '<p style="color:#666; text-align:center; padding:16px;">즐겨찾기 또는 최근 주문이 없습니다.</p>';
            return;
        }
        container.innerHTML = items.map(item => `
            <div class="menu-item" data-item-id="${item.id}">
                <div class="menu-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="menu-info">
                    <div class="menu-name">${item.name}</div>
                    <div class="menu-name-eng">${item.nameEng || ''}</div>
                    <div class="menu-price">${item.price.toLocaleString()}원</div>
                </div>
            </div>
        `).join('');
        container.querySelectorAll('.menu-item').forEach(itemEl => {
            itemEl.addEventListener('click', () => {
                const id = parseInt(itemEl.dataset.itemId);
                this.showProductDetail(id);
            });
        });
    }

    showCartConfirm() {
        try {
            console.log('장바구니 확인 화면 표시');
            
            if (this.cart.length === 0) {
                this.showMessage('장바구니가 비어있습니다.');
                return;
            }

            // 장바구니 아이템 표시
            const cartConfirmItems = document.getElementById('cart-confirm-items');
            if (cartConfirmItems) {
                cartConfirmItems.innerHTML = this.cart.map(item => `
                    <div class="cart-confirm-item">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${item.price.toLocaleString()}원</div>
                        </div>
                        <div class="cart-item-quantity">
                            <span>수량: ${item.quantity}</span>
                        </div>
                    </div>
                `).join('');
            }

            // 총 결제 금액 표시
            const cartConfirmTotal = document.getElementById('cart-confirm-total');
            if (cartConfirmTotal) {
                cartConfirmTotal.textContent = `${this.getCartTotal().toLocaleString()}원`;
            }

            // 화면 전환
            this.hideAllScreens();
            const cartConfirm = document.getElementById('cart-confirm');
            if (cartConfirm) {
                cartConfirm.classList.remove('hidden');
            }
        } catch (error) {
            console.error('장바구니 확인 화면 표시 중 오류:', error);
        }
    }

    getCartTotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    showPaymentScreen() {
        try {
            console.log('결제 화면 표시');
            
            // 결제 아이템 표시
            const paymentItems = document.getElementById('payment-items');
            if (paymentItems) {
                paymentItems.innerHTML = this.cart.map(item => `
                    <div class="payment-item">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>${(item.price * item.quantity).toLocaleString()}원</span>
                    </div>
                `).join('');
            }

            // 총 결제 금액 표시
            const paymentTotal = document.getElementById('payment-total');
            if (paymentTotal) {
                paymentTotal.textContent = `${this.getCartTotal().toLocaleString()}원`;
            }

            // 화면 전환
            this.hideAllScreens();
            const paymentScreen = document.getElementById('payment-screen');
            if (paymentScreen) {
                paymentScreen.classList.remove('hidden');
            }
        } catch (error) {
            console.error('결제 화면 표시 중 오류:', error);
        }
    }

    selectPaymentMethod(selectedOption) {
        try {
            // 기존 선택 해제
            document.querySelectorAll('.payment-option').forEach(option => {
                option.classList.remove('selected');
            });
            
            // 선택된 옵션 표시
            selectedOption.classList.add('selected');
            
            console.log('결제 방법 선택:', selectedOption.dataset.method);
        } catch (error) {
            console.error('결제 방법 선택 중 오류:', error);
        }
    }

    processPayment() {
        try {
            console.log('결제 처리 시작');
            
            // 결제 방법 선택 확인
            const selectedMethod = document.querySelector('.payment-option.selected');
            if (!selectedMethod) {
                this.showMessage('결제 방법을 선택해주세요.');
                return;
            }

            // 결제 성공 시뮬레이션
            this.showMessage('결제가 진행 중입니다...');
            
            setTimeout(() => {
                this.showPhoneInput();
            }, 1500);
        } catch (error) {
            console.error('결제 처리 중 오류:', error);
        }
    }

    showPhoneInput() {
        try {
            console.log('전화번호 입력 화면 표시');
            
            // 화면 전환
            this.hideAllScreens();
            const phoneInput = document.getElementById('phone-input');
            if (phoneInput) {
                phoneInput.classList.remove('hidden');
            }
        } catch (error) {
            console.error('전화번호 입력 화면 표시 중 오류:', error);
        }
    }

    setNotification() {
        try {
            const phoneNumberInput = document.getElementById('phone-number-input');
            if (!phoneNumberInput) {
                this.showMessage('전화번호 입력 필드를 찾을 수 없습니다.');
                return;
            }

            const phoneNumber = phoneNumberInput.value;
            if (!phoneNumber) {
                this.showMessage('전화번호를 입력해주세요.');
                return;
            }

            // 전화번호 형식 검증
            const phoneRegex = /^01[0-9]-\d{3,4}-\d{4}$/;
            if (!phoneRegex.test(phoneNumber)) {
                this.showMessage('올바른 전화번호 형식을 입력해주세요. (예: 010-1234-5678)');
                return;
            }

            // 알림 설정 저장
            const notificationData = {
                phoneNumber,
                orderNumber: this.generateOrderNumber(),
                waitingNumber: this.generateWaitingNumber(),
                timestamp: new Date().toISOString()
            };

            const existingNotifications = JSON.parse(localStorage.getItem('notifications') || '[]');
            existingNotifications.push(notificationData);
            localStorage.setItem('notifications', JSON.stringify(existingNotifications));

            this.showMessage('알림이 설정되었습니다!');
            
            // 영수증 화면으로 이동
            setTimeout(() => {
                this.showReceipt();
            }, 1000);
        } catch (error) {
            console.error('알림 설정 중 오류:', error);
        }
    }

    generateOrderNumber() {
        return 'ORD-' + Date.now().toString().slice(-6);
    }

    generateWaitingNumber() {
        return Math.floor(Math.random() * 50) + 1;
    }

    showReceipt() {
        try {
            console.log('영수증 화면 표시');
            
            // 주문 번호 생성
            const orderNumber = this.generateOrderNumber();
            const orderNumberElement = document.getElementById('order-number');
            if (orderNumberElement) {
                orderNumberElement.textContent = orderNumber;
            }
            
            // 대기 번호 생성
            const waitingNumber = this.generateWaitingNumber();
            const waitingNumberElement = document.getElementById('waiting-number');
            if (waitingNumberElement) {
                waitingNumberElement.textContent = waitingNumber;
            }
            
            // 픽업 번호 표시
            const pickupNumberDisplay = document.getElementById('pickup-number-display');
            if (pickupNumberDisplay) {
                pickupNumberDisplay.textContent = waitingNumber;
            }
            
            // 현재 날짜 표시
            const now = new Date();
            const receiptDate = document.getElementById('receipt-date');
            if (receiptDate) {
                receiptDate.textContent = now.toLocaleDateString('ko-KR');
            }
            
            // 영수증 아이템 표시
            const receiptItems = document.getElementById('receipt-items');
            if (receiptItems) {
                receiptItems.innerHTML = this.cart.map(item => `
                    <div class="receipt-item">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>${(item.price * item.quantity).toLocaleString()}원</span>
                    </div>
                `).join('');
            }
            
            // 총 결제 금액 표시
            const receiptTotal = document.getElementById('receipt-total');
            if (receiptTotal) {
                receiptTotal.textContent = `${this.getCartTotal().toLocaleString()}원`;
            }
            
            // 화면 전환
            this.hideAllScreens();
            const receiptScreen = document.getElementById('receipt-screen');
            if (receiptScreen) {
                receiptScreen.classList.remove('hidden');
            }
            
            // 주문 정보를 로컬 스토리지에 저장 (관리자용)
            this.saveOrderToStorage(orderNumber, waitingNumber);
        } catch (error) {
            console.error('영수증 화면 표시 중 오류:', error);
        }
    }

    saveOrderToStorage(orderNumber, waitingNumber) {
        try {
            const orderData = {
                orderNumber,
                waitingNumber,
                items: this.cart,
                total: this.getCartTotal(),
                timestamp: new Date().toISOString(),
                status: 'pending'
            };

            const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            existingOrders.push(orderData);
            localStorage.setItem('orders', JSON.stringify(existingOrders));
            
            console.log('주문 정보 저장됨:', orderData);
        } catch (error) {
            console.error('주문 정보 저장 중 오류:', error);
        }
    }

    showRatingScreen() {
        try {
            console.log('별점 평가 화면 표시');
            
            // 화면 전환
            this.hideAllScreens();
            const ratingScreen = document.getElementById('rating-screen');
            if (ratingScreen) {
                ratingScreen.classList.remove('hidden');
            }
        } catch (error) {
            console.error('별점 평가 화면 표시 중 오류:', error);
        }
    }

    hideRatingScreen() {
        try {
            this.hideAllScreens();
            const receiptScreen = document.getElementById('receipt-screen');
            if (receiptScreen) {
                receiptScreen.classList.remove('hidden');
            }
        } catch (error) {
            console.error('별점 평가 화면 숨기기 중 오류:', error);
        }
    }

    selectStar(starElement) {
        try {
            const rating = parseInt(starElement.dataset.rating);
            this.ratingData.overall = rating;
            
            // 별점 표시 업데이트
            const stars = document.querySelectorAll('.star');
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.textContent = '★';
                    star.style.color = '#FFD700';
                } else {
                    star.textContent = '☆';
                    star.style.color = '#ccc';
                }
            });
            
            // 평가 텍스트 업데이트
            const ratingTexts = ['별점을 선택해주세요', '매우 나쁨', '나쁨', '보통', '좋음', '매우 좋음'];
            const ratingText = document.getElementById('rating-text');
            if (ratingText && ratingTexts[rating]) {
                ratingText.textContent = ratingTexts[rating];
            }
            
        } catch (error) {
            console.error('별점 선택 중 오류:', error);
        }
    }

    selectCategoryStar(starElement) {
        try {
            const category = starElement.dataset.category;
            const rating = parseInt(starElement.dataset.rating);
            this.ratingData[category] = rating;
            
            // 카테고리별 별점 표시 업데이트
            const categoryStars = document.querySelectorAll(`[data-category="${category}"]`);
            categoryStars.forEach((star, index) => {
                if (index < rating) {
                    star.textContent = '★';
                    star.style.color = '#FFD700';
                } else {
                    star.textContent = '☆';
                    star.style.color = '#ccc';
                }
            });
            
        } catch (error) {
            console.error('카테고리 별점 선택 중 오류:', error);
        }
    }

    submitRating() {
        try {
            // 피드백 텍스트 저장
            const feedbackText = document.getElementById('feedback-text');
            if (feedbackText) {
                this.ratingData.feedback = feedbackText.value;
            }
            
            // 평가 데이터 저장
            const ratingData = {
                ...this.ratingData,
                timestamp: new Date().toISOString(),
                orderNumber: document.getElementById('order-number')?.textContent || 'Unknown'
            };

            const existingRatings = JSON.parse(localStorage.getItem('ratings') || '[]');
            existingRatings.push(ratingData);
            localStorage.setItem('ratings', JSON.stringify(existingRatings));
            
            console.log('평가 제출됨:', ratingData);
            
            this.showMessage('평가가 제출되었습니다. 감사합니다!');
            
            // 영수증 화면으로 돌아가기
            setTimeout(() => {
                this.hideRatingScreen();
            }, 1500);
            
        } catch (error) {
            console.error('평가 제출 중 오류:', error);
        }
    }

    resetOrder() {
        try {
            console.log('주문 초기화');
            this.cart = [];
            this.currentOrder = [];
            this.ratingData = {
                overall: 0,
                taste: 0,
                speed: 0,
                atmosphere: 0,
                feedback: ''
            };
            this.updateCartCount();
            this.showMainOrder();
        } catch (error) {
            console.error('주문 초기화 중 오류:', error);
        }
    }

    showMainOrder() {
        try {
            this.hideAllScreens();
            const mainOrder = document.getElementById('main-order');
            if (mainOrder) {
                mainOrder.classList.remove('hidden');
            }
        } catch (error) {
            console.error('메인 주문 화면 표시 중 오류:', error);
        }
    }

    hideAllScreens() {
        try {
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.add('hidden');
            });
        } catch (error) {
            console.error('화면 숨기기 중 오류:', error);
        }
    }

    hideLoading() {
        try {
            console.log('로딩 화면 숨기기');
            const loading = document.getElementById('loading');
            const mainOrder = document.getElementById('main-order');
            
            if (loading && mainOrder) {
                loading.classList.add('hidden');
                mainOrder.classList.remove('hidden');
                console.log('메인 주문 화면 표시됨');
            }
        } catch (error) {
            console.error('로딩 화면 숨기기 중 오류:', error);
        }
    }

    showMessage(message) {
        try {
            // 기존 메시지 제거
            const existingMessage = document.querySelector('.message-toast');
            if (existingMessage) {
                existingMessage.remove();
            }

            // 새 메시지 생성
            const messageElement = document.createElement('div');
            messageElement.className = 'message-toast';
            messageElement.textContent = message;
            messageElement.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 16px 24px;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 500;
                z-index: 10000;
                animation: fadeInOut 2s ease-in-out;
            `;

            // 애니메이션 스타일 추가
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                    20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                }
            `;
            document.head.appendChild(style);

            document.body.appendChild(messageElement);

            // 2초 후 메시지 제거
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 2000);
        } catch (error) {
            console.error('메시지 표시 중 오류:', error);
        }
    }
}

// DOM이 로드된 후 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('DOM 로드됨, 앱 초기화 시작');
        new CafeOrderApp();
    } catch (error) {
        console.error('앱 초기화 중 오류:', error);
    }
});

// 서비스 워커 등록
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW 등록 성공:', registration);
                // 새 SW가 대기 상태가 되면 즉시 활성화 요청 후 페이지 새로고침
                if (registration.waiting) {
                    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                }
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (!newWorker) return;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            newWorker.postMessage({ type: 'SKIP_WAITING' });
                        }
                    });
                });
                navigator.serviceWorker.addEventListener('controllerchange', () => {
                    window.location.reload();
                });
            })
            .catch(registrationError => {
                console.log('SW 등록 실패:', registrationError);
            });
    });
}
