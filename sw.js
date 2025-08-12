// PWA 서비스 워커
const VERSION = 'v2';
const CACHE_NAME = `cafe-order-${VERSION}`;

// 현재 배포 스코프 기준의 BASE 경로(절대경로 하드코딩 제거)
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const urlsToCache = [
    `${BASE}/`,
    `${BASE}/index.html`,
    `${BASE}/styles.css`,
    `${BASE}/app.js`,
    `${BASE}/manifest.json`
];

// 서비스 워커 설치
self.addEventListener('install', event => {
    console.log('서비스 워커 설치 중...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('캐시가 열렸습니다');
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.log('캐시 추가 중 오류:', error);
            })
    );
    self.skipWaiting();
});

// 서비스 워커 활성화
self.addEventListener('activate', event => {
    console.log('서비스 워커 활성화 중...');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('이전 캐시 삭제:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// 네트워크 요청 가로채기
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // 캐시에서 찾으면 반환
                if (response) {
                    return response;
                }
                
                // 캐시에 없으면 네트워크에서 가져오기
                return fetch(event.request)
                    .then(response => {
                        // 유효한 응답인지 확인
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // 응답을 복제하여 캐시에 저장
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch(() => {
                        // 네트워크 오류 시 오프라인 페이지 반환
                        if (event.request.destination === 'document') {
                            return caches.match(`${BASE}/index.html`);
                        }
                    });
            })
    );
});

// 백그라운드 동기화 (선택사항)
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        console.log('백그라운드 동기화 실행');
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    try {
        // 백그라운드에서 동기화할 작업들
        console.log('백그라운드 동기화 완료');
    } catch (error) {
        console.log('백그라운드 동기화 오류:', error);
    }
}

// 푸시 알림 처리 (선택사항)
self.addEventListener('push', event => {
    console.log('푸시 알림 수신:', event);
    
    const options = {
        body: event.data ? event.data.text() : '새로운 주문이 있습니다!',
        icon: `${BASE}/icons/icon-192x192.png`,
        badge: `${BASE}/icons/icon-72x72.png`,
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: '확인하기',
                icon: `${BASE}/icons/icon-72x72.png`
            },
            {
                action: 'close',
                title: '닫기',
                icon: `${BASE}/icons/icon-72x72.png`
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('카페 주문 시스템', options)
    );
});

// 알림 클릭 처리
self.addEventListener('notificationclick', event => {
    console.log('알림 클릭됨:', event);
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow(`${BASE}/index.html`)
        );
    }
});

// 메시지 처리
self.addEventListener('message', event => {
    console.log('서비스 워커 메시지 수신:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

