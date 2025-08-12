// QR코드 생성기
class QRGenerator {
    constructor() {
        this.currentQR = null;
        this.batchQRs = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.generateQR(); // 초기 QR코드 생성
    }

    setupEventListeners() {
        // QR코드 생성 버튼
        document.getElementById('generate-qr').addEventListener('click', () => {
            this.generateQR();
        });

        // 일괄 생성 버튼
        document.getElementById('generate-batch').addEventListener('click', () => {
            this.generateBatch();
        });

        // 인쇄 버튼
        document.getElementById('print-qr').addEventListener('click', () => {
            this.printQR();
        });

        // 설정 변경 시 자동 생성
        document.getElementById('base-url').addEventListener('input', () => {
            this.generateQR();
        });

        document.getElementById('table-number').addEventListener('input', () => {
            this.generateQR();
        });

        document.getElementById('qr-size').addEventListener('change', () => {
            this.generateQR();
        });

        document.getElementById('qr-color').addEventListener('change', () => {
            this.generateQR();
        });
    }

    generateQR() {
        const baseUrl = document.getElementById('base-url').value;
        const tableNumber = document.getElementById('table-number').value;
        const qrSize = parseInt(document.getElementById('qr-size').value);
        const qrColor = document.getElementById('qr-color').value;

        if (!baseUrl || !tableNumber) {
            this.showError('URL과 테이블 번호를 입력해주세요.');
            return;
        }

        const url = `${baseUrl}?table=${tableNumber}`;
        const qrOutput = document.getElementById('qr-output');
        const qrUrl = document.getElementById('qr-url');
        const qrTable = document.getElementById('qr-table');

        // 기존 QR코드 제거
        qrOutput.innerHTML = '';

        // QR코드 생성
        QRCode.toCanvas(qrOutput, url, {
            width: qrSize,
            color: {
                dark: qrColor,
                light: '#FFFFFF'
            },
            margin: 2
        }, (error) => {
            if (error) {
                this.showError('QR코드 생성 중 오류가 발생했습니다.');
                return;
            }

            // 정보 업데이트
            qrUrl.textContent = url;
            qrTable.textContent = tableNumber;
            this.currentQR = { url, tableNumber, qrSize, qrColor };
        });
    }

    generateBatch() {
        const baseUrl = document.getElementById('base-url').value;
        const startTable = parseInt(document.getElementById('start-table').value);
        const endTable = parseInt(document.getElementById('end-table').value);
        const qrSize = parseInt(document.getElementById('qr-size').value);
        const qrColor = document.getElementById('qr-color').value;

        if (!baseUrl || startTable > endTable) {
            this.showError('올바른 설정을 입력해주세요.');
            return;
        }

        const batchOutput = document.getElementById('batch-output');
        batchOutput.innerHTML = '';

        this.batchQRs = [];

        for (let table = startTable; table <= endTable; table++) {
            const url = `${baseUrl}?table=${table}`;
            const qrContainer = document.createElement('div');
            qrContainer.className = 'batch-item';

            const qrCanvas = document.createElement('canvas');
            const qrInfo = document.createElement('div');
            qrInfo.className = 'batch-info';
            qrInfo.innerHTML = `
                <h4>테이블 ${table}</h4>
                <p>${url}</p>
            `;

            qrContainer.appendChild(qrCanvas);
            qrContainer.appendChild(qrInfo);
            batchOutput.appendChild(qrContainer);

            // QR코드 생성
            QRCode.toCanvas(qrCanvas, url, {
                width: 80,
                color: {
                    dark: qrColor,
                    light: '#FFFFFF'
                },
                margin: 1
            }, (error) => {
                if (error) {
                    console.error(`테이블 ${table} QR코드 생성 오류:`, error);
                    return;
                }

                this.batchQRs.push({
                    url,
                    tableNumber: table,
                    canvas: qrCanvas
                });
            });
        }
    }

    printQR() {
        const printSize = document.getElementById('print-size').value;
        const printLayout = document.getElementById('print-layout').value;

        if (!this.currentQR && this.batchQRs.length === 0) {
            this.showError('인쇄할 QR코드가 없습니다.');
            return;
        }

        // 인쇄용 창 생성
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>QR코드 인쇄</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        margin: 0;
                        padding: 20px;
                        background: white;
                    }
                    .print-container {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 20px;
                        justify-content: center;
                    }
                    .qr-item {
                        text-align: center;
                        padding: 10px;
                        border: 1px solid #ccc;
                        border-radius: 8px;
                    }
                    .qr-item h3 {
                        margin: 10px 0;
                        font-size: 16px;
                    }
                    .qr-item p {
                        margin: 5px 0;
                        font-size: 12px;
                        color: #666;
                    }
                    @media print {
                        .qr-item {
                            page-break-inside: avoid;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="print-container">
        `);

        if (this.currentQR) {
            // 단일 QR코드 인쇄
            const qrCanvas = document.querySelector('#qr-output canvas');
            if (qrCanvas) {
                printWindow.document.write(`
                    <div class="qr-item">
                        <h3>테이블 ${this.currentQR.tableNumber}</h3>
                        <img src="${qrCanvas.toDataURL()}" style="width: ${this.getPrintSize(printSize)}px; height: ${this.getPrintSize(printSize)}px;">
                        <p>테이블 ${this.currentQR.tableNumber}</p>
                    </div>
                `);
            }
        } else if (this.batchQRs.length > 0) {
            // 일괄 QR코드 인쇄
            this.batchQRs.forEach(qr => {
                printWindow.document.write(`
                    <div class="qr-item">
                        <h3>테이블 ${qr.tableNumber}</h3>
                        <img src="${qr.canvas.toDataURL()}" style="width: ${this.getPrintSize(printSize)}px; height: ${this.getPrintSize(printSize)}px;">
                        <p>테이블 ${qr.tableNumber}</p>
                    </div>
                `);
            });
        }

        printWindow.document.write(`
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }

    getPrintSize(size) {
        switch (size) {
            case 'small': return 100;
            case 'medium': return 150;
            case 'large': return 200;
            default: return 150;
        }
    }

    showError(message) {
        alert(message);
    }

    // QR코드 다운로드 기능 (선택사항)
    downloadQR() {
        if (!this.currentQR) {
            this.showError('다운로드할 QR코드가 없습니다.');
            return;
        }

        const qrCanvas = document.querySelector('#qr-output canvas');
        if (qrCanvas) {
            const link = document.createElement('a');
            link.download = `table-${this.currentQR.tableNumber}-qr.png`;
            link.href = qrCanvas.toDataURL();
            link.click();
        }
    }
}

// QR코드 생성기 초기화
let qrGenerator;
document.addEventListener('DOMContentLoaded', () => {
    qrGenerator = new QRGenerator();
});

// 키보드 단축키
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        qrGenerator.generateQR();
    }
    if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        qrGenerator.generateBatch();
    }
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        qrGenerator.printQR();
    }
});

