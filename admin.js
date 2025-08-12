// 매장 관리 시스템
class AdminApp {
    constructor() {
        this.orders = [];
        this.notifications = [];
        this.selectedOrder = null;
        this.refreshInterval = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadData();
        this.startAutoRefresh();
        this.updateDashboard();
    }

    setupEventListeners() {
        // 새로고침 버튼
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.loadData();
            this.updateDashboard();
        });

        // 초기화 버튼
        document.getElementById('clear-btn').addEventListener('click', () => {
            if (confirm('모든 데이터를 초기화하시겠습니까?')) {
                this.clearAllData();
            }
        });

        // 알림 보내기 버튼
        document.getElementById('send-notification').addEventListener('click', () => {
            this.sendNotification();
        });

        // 알림 주문 선택
        document.getElementById('notification-order').addEventListener('change', (e) => {
            this.selectedOrder = e.target.value;
        });

        // 모달 이벤트
        document.getElementById('complete-order').addEventListener('click', () => {
            this.completeOrder();
        });

        document.getElementById('cancel-completion').addEventListener('click', () => {
            this.hideModal();
        });
    }

    loadData() {
        // 로컬스토리지에서 주문 데이터 로드
        this.orders = JSON.parse(localStorage.getItem('storeOrders') || '[]');
        this.notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        
        // 주문 상태 업데이트
        this.orders.forEach(order => {
            if (!order.status) {
                order.status = 'pending';
            }
            if (!order.waitingTime) {
                order.waitingTime = this.calculateWaitingTime(order.timestamp);
            }
        });
    }

    startAutoRefresh() {
        // 5초마다 자동 새로고침
        this.refreshInterval = setInterval(() => {
            this.loadData();
            this.updateDashboard();
        }, 5000);
    }

    updateDashboard() {
        this.updateStatusCards();
        this.updateQueueList();
        this.updateOrderList();
        this.updateNotificationList();
        this.updateNotificationSelect();
    }

    updateStatusCards() {
        const totalOrders = this.orders.length;
        const pendingOrders = this.orders.filter(order => order.status === 'pending').length;
        const completedOrders = this.orders.filter(order => order.status === 'completed').length;
        const totalRevenue = this.orders.reduce((sum, order) => sum + order.total, 0);

        document.getElementById('total-orders').textContent = totalOrders;
        document.getElementById('pending-orders').textContent = pendingOrders;
        document.getElementById('completed-orders').textContent = completedOrders;
        document.getElementById('total-revenue').textContent = `${totalRevenue.toLocaleString()}원`;
    }

    updateQueueList() {
        const queueList = document.getElementById('queue-list');
        const pendingOrders = this.orders.filter(order => order.status !== 'completed');
        
        if (pendingOrders.length === 0) {
            queueList.innerHTML = '<div class="queue-item"><span colspan="6" style="text-align: center; color: #666;">대기 중인 주문이 없습니다</span></div>';
            return;
        }

        queueList.innerHTML = pendingOrders.map(order => {
            const waitingTime = this.calculateWaitingTime(order.timestamp);
            const statusClass = this.getStatusClass(order.status);
            const statusText = this.getStatusText(order.status);
            
            return `
                <div class="queue-item">
                    <div class="queue-number">${order.waitingNumber}</div>
                    <div class="queue-table">테이블 ${order.tableNumber}</div>
                    <div class="queue-items">${this.getOrderSummary(order.items)}</div>
                    <div class="queue-time">${waitingTime}</div>
                    <div class="queue-status ${statusClass}">${statusText}</div>
                    <div class="queue-actions">
                        ${order.status === 'pending' ? 
                            `<button class="action-btn prepare-btn" onclick="adminApp.prepareOrder('${order.orderNumber}')">준비</button>` : 
                            `<button class="action-btn complete-btn" onclick="adminApp.showCompletionModal('${order.orderNumber}')">완료</button>`
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    updateOrderList() {
        const orderList = document.getElementById('order-list');
        
        if (this.orders.length === 0) {
            orderList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">주문 내역이 없습니다</p>';
            return;
        }

        orderList.innerHTML = this.orders.map(order => {
            const paymentClass = this.getPaymentClass(order.paymentMethod);
            const paymentText = this.getPaymentText(order.paymentMethod);
            const orderTime = new Date(order.timestamp).toLocaleString('ko-KR');
            
            return `
                <div class="order-card">
                    <div class="order-header">
                        <div class="order-info">
                            <span class="order-number">주문번호: ${order.orderNumber}</span>
                            <span class="order-time">${orderTime}</span>
                        </div>
                        <span class="order-payment ${paymentClass}">${paymentText}</span>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <span>${item.name} x${item.quantity}</span>
                                <span>${(item.price * item.quantity).toLocaleString()}원</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-total">
                        <span>총 금액</span>
                        <span>${order.total.toLocaleString()}원</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateNotificationList() {
        const notificationList = document.getElementById('notification-list');
        
        if (this.notifications.length === 0) {
            notificationList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">알림 내역이 없습니다</p>';
            return;
        }

        notificationList.innerHTML = this.notifications.map(notification => {
            const notificationTime = new Date(notification.timestamp).toLocaleString('ko-KR');
            const status = notification.sent ? 'sent' : 'pending';
            const statusText = notification.sent ? '전송됨' : '대기 중';
            
            return `
                <div class="notification-item">
                    <div class="notification-info">
                        <span class="notification-phone">${notification.phoneNumber}</span>
                        <span class="notification-time">${notificationTime}</span>
                    </div>
                    <span class="notification-status status-${status}">${statusText}</span>
                </div>
            `;
        }).join('');
    }

    updateNotificationSelect() {
        const select = document.getElementById('notification-order');
        const pendingOrders = this.orders.filter(order => order.status === 'preparing');
        
        select.innerHTML = '<option value="">알림을 보낼 주문 선택</option>' +
            pendingOrders.map(order => 
                `<option value="${order.orderNumber}">주문번호: ${order.orderNumber} (테이블 ${order.tableNumber})</option>`
            ).join('');
    }

    calculateWaitingTime(timestamp) {
        const now = new Date();
        const orderTime = new Date(timestamp);
        const diffMs = now - orderTime;
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return '방금 전';
        if (diffMins < 60) return `${diffMins}분 전`;
        
        const diffHours = Math.floor(diffMins / 60);
        return `${diffHours}시간 ${diffMins % 60}분 전`;
    }

    getStatusClass(status) {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'preparing': return 'status-preparing';
            case 'ready': return 'status-ready';
            default: return 'status-pending';
        }
    }

    getStatusText(status) {
        switch (status) {
            case 'pending': return '대기 중';
            case 'preparing': return '준비 중';
            case 'ready': return '준비 완료';
            default: return '대기 중';
        }
    }

    getPaymentClass(method) {
        switch (method) {
            case 'kakao': return 'payment-kakao';
            case 'card': return 'payment-card';
            case 'cash': return 'payment-cash';
            default: return 'payment-card';
        }
    }

    getPaymentText(method) {
        switch (method) {
            case 'kakao': return '카카오페이';
            case 'card': return '신용카드';
            case 'cash': return '현금';
            default: return '신용카드';
        }
    }

    getOrderSummary(items) {
        if (items.length === 0) return '주문 없음';
        if (items.length === 1) return items[0].name;
        return `${items[0].name} 외 ${items.length - 1}개`;
    }

    prepareOrder(orderNumber) {
        const order = this.orders.find(o => o.orderNumber === orderNumber);
        if (order) {
            order.status = 'preparing';
            this.saveOrders();
            this.updateDashboard();
        }
    }

    showCompletionModal(orderNumber) {
        const order = this.orders.find(o => o.orderNumber === orderNumber);
        if (order) {
            document.getElementById('modal-order-number').textContent = order.orderNumber;
            document.getElementById('modal-waiting-number').textContent = order.waitingNumber;
            document.getElementById('modal-table-number').textContent = order.tableNumber;
            document.getElementById('completion-modal').classList.remove('hidden');
        }
    }

    completeOrder() {
        const orderNumber = document.getElementById('modal-order-number').textContent;
        const order = this.orders.find(o => o.orderNumber === orderNumber);
        
        if (order) {
            order.status = 'completed';
            this.saveOrders();
            this.updateDashboard();
            this.hideModal();
            
            // 완료 알림 표시
            alert(`주문번호 ${orderNumber}가 완료되었습니다!`);
        }
    }

    hideModal() {
        document.getElementById('completion-modal').classList.add('hidden');
    }

    async sendNotification() {
        if (!this.selectedOrder) {
            alert('알림을 보낼 주문을 선택해주세요.');
            return;
        }

        const order = this.orders.find(o => o.orderNumber === this.selectedOrder);
        const notification = this.notifications.find(n => n.orderNumber === this.selectedOrder);
        
        if (!order || !notification) {
            alert('알림 정보를 찾을 수 없습니다.');
            return;
        }

        try {
            // 실제로는 카카오톡 API를 사용하지만, 여기서는 시뮬레이션
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // 알림 상태 업데이트
            notification.sent = true;
            notification.sentTime = new Date().toISOString();
            
            this.saveNotifications();
            this.updateDashboard();
            
            alert(`주문번호 ${order.orderNumber}의 준비완료 알림이 전송되었습니다!`);
            
        } catch (error) {
            alert('알림 전송 중 오류가 발생했습니다. 다시 시도해주세요.');
        }
    }

    clearAllData() {
        localStorage.removeItem('storeOrders');
        localStorage.removeItem('notifications');
        this.orders = [];
        this.notifications = [];
        this.updateDashboard();
        alert('모든 데이터가 초기화되었습니다.');
    }

    saveOrders() {
        localStorage.setItem('storeOrders', JSON.stringify(this.orders));
    }

    saveNotifications() {
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
    }
}

// 관리자 앱 초기화
let adminApp;
document.addEventListener('DOMContentLoaded', () => {
    adminApp = new AdminApp();
});

// 페이지 언로드 시 자동 새로고침 중지
window.addEventListener('beforeunload', () => {
    if (adminApp && adminApp.refreshInterval) {
        clearInterval(adminApp.refreshInterval);
    }
});

