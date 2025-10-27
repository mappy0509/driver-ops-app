// --- 1. グローバル変数 ---
let currentUserId = null;
let currentUserEmail = null;

// --- 2. ユーティリティ関数 ---

/**
 * 特定のビューを表示し、他を非表示にする
 * @param {string} viewId 表示するビューのID ('view-login', 'view-driver-dashboard', etc.)
 */
function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(section => {
        section.style.display = 'none';
    });
    const view = document.getElementById(viewId);
    if (view) {
        view.style.display = 'block';
    }
}

/**
 * トーストメッセージを表示する
 * @param {string} message - 表示するメッセージ
 * @param {string} type - 'success' (緑) または 'error' (赤)
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('message-toast');
    toast.textContent = message;
    toast.classList.remove('hidden', 'opacity-0', 'translate-y-4', 'bg-green-600', 'bg-red-600');
    
    if (type === 'success') {
        toast.classList.add('bg-green-600');
    } else {
        toast.classList.add('bg-red-600');
    }
    
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.remove('opacity-0', 'translate-y-4');
    }, 10); // 短い遅延でCSSトランジションを開始

    // 3秒後に非表示
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300); // トランジション後にhidden
    }, 3000);
}

/**
 * 日付をフォーマットする
 * @param {Date} date - フォーマットするDateオブジェクト
 */
function formatDateTime(date) {
    if (!date) return 'N/A';
    return date.toLocaleString('ja-JP', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// --- 3. ダミーの認証処理 ---

// ログインフォーム
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    currentUserEmail = document.getElementById('login-email').value;
    currentUserId = 'dummy-user-id-12345';
    
    showView('view-loading');
    
    setTimeout(() => {
        document.getElementById('user-email').textContent = currentUserEmail;
        document.getElementById('user-id-display').textContent = `UserID: ${currentUserId}`;
        showToast("ログインしました（ダミー）", 'success');
        showView('view-driver-dashboard');
    }, 500); // 0.5秒待機
});

// 新規登録フォーム
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    currentUserEmail = document.getElementById('register-email').value;
    currentUserId = 'dummy-new-user-67890';
    
    showView('view-loading');
    
    setTimeout(() => {
        document.getElementById('user-email').textContent = currentUserEmail;
        document.getElementById('user-id-display').textContent = `UserID: ${currentUserId}`;
        showToast("新規登録が完了しました（ダミー）", 'success');
        showView('view-driver-dashboard');
    }, 500); // 0.5秒待機
});

// ログアウトボタン
document.getElementById('logout-button').addEventListener('click', () => {
    currentUserId = null;
    currentUserEmail = null;
    showToast("ログアウトしました（ダミー）", 'success');
    showView('view-login');
});

// --- 4. 画面遷移のイベントリスナー ---

document.getElementById('show-register').addEventListener('click', () => showView('view-register'));
document.getElementById('show-login').addEventListener('click', () => showView('view-login'));
document.getElementById('show-admin').addEventListener('click', () => showView('view-admin-dashboard'));
document.getElementById('show-driver').addEventListener('click', () => showView('view-driver-dashboard'));

document.querySelectorAll('.back-to-driver').forEach(btn => {
    btn.addEventListener('click', () => showView('view-driver-dashboard'));
});

document.getElementById('show-tenko-start').addEventListener('click', () => {
    document.getElementById('tenko-title').textContent = '業務開始 点呼';
    document.getElementById('tenko-type').value = 'start';
    document.getElementById('tenko-form').reset();
    document.getElementById('image-preview').classList.add('hidden');
    showView('view-tenko-form');
});

document.getElementById('show-tenko-end').addEventListener('click', () => {
    document.getElementById('tenko-title').textContent = '業務終了 点呼';
    document.getElementById('tenko-type').value = 'end';
    document.getElementById('tenko-form').reset();
    document.getElementById('image-preview').classList.add('hidden');
    showView('view-tenko-form');
});

document.getElementById('show-nippo').addEventListener('click', () => {
    document.getElementById('nippo-form').reset();
    showView('view-nippo-form');
});

// 画像プレビュー
document.getElementById('tenko-image').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const preview = document.getElementById('image-preview');
            preview.src = event.target.result;
            preview.classList.remove('hidden');
        }
        reader.readAsDataURL(file);
    }
});

// --- 5. ダミーのデータ送信処理 ---

// 点呼フォーム送信
document.getElementById('tenko-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const imageFile = document.getElementById('tenko-image').files[0];
    
    if (!imageFile) {
        showToast("写真を選択してください。", 'error');
        return;
    }

    showView('view-loading'); // アップロード中にローディング表示

    setTimeout(() => {
        showToast("点呼データを送信しました（ダミー）", 'success');
        showView('view-driver-dashboard');
    }, 1000); // 1秒待機
});

// 日報フォーム送信
document.getElementById('nippo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showView('view-loading');

    setTimeout(() => {
        showToast("日報を送信しました（ダミー）", 'success');
        showView('view-driver-dashboard');
    }, 1000); // 1秒待機
});

// --- 6. 管理者ダッシュボード用 ダミーデータ生成 ---

function populateDummyData() {
    const tenkoListEl = document.getElementById('tenko-list');
    const nippoListEl = document.getElementById('nippo-list');

    // ダミー点呼データ
    const dummyTenko = [
        { type: 'start', userEmail: 'driver.tanaka@example.com', userId: 'dummy-user-1', date: new Date(Date.now() - 3600000 * 1), imageUrl: 'https://placehold.co/600x400/0000FF/FFFFFF?text=Checker+OK' },
        { type: 'end', userEmail: 'driver.tanaka@example.com', userId: 'dummy-user-1', date: new Date(Date.now() - 3600000 * 0.5), imageUrl: 'https://placehold.co/600x400/FFA500/FFFFFF?text=Checker+OK' },
        { type: 'start', userEmail: 'suzuki@example.jp', userId: 'dummy-user-2', date: new Date(Date.now() - 3600000 * 1.5), imageUrl: 'https://placehold.co/600x400/0000FF/FFFFFF?text=Checker+OK' }
    ];

    if (tenkoListEl) {
        tenkoListEl.innerHTML = ''; // クリア
        dummyTenko.forEach(data => {
            const tenkoType = data.type === 'start' ? '業務開始' : '業務終了';
            const tenkoColor = data.type === 'start' ? 'bg-blue-50' : 'bg-orange-50';
            
            tenkoListEl.innerHTML += `
                <div class="border ${tenkoColor} p-3 rounded-xl shadow-sm">
                    <p class="text-sm font-medium text-gray-800">${formatDateTime(data.date)}</p>
                    <p class="text-xs text-gray-600">${data.userEmail} (ID: ${data.userId.substring(0, 8)}...)</p>
                    <p class="font-semibold ${data.type === 'start' ? 'text-indigo-700' : 'text-orange-700'}">${tenkoType}</p>
                    <a href="${data.imageUrl}" target="_blank" class="text-indigo-600 hover:underline text-sm"><i class="fas fa-image mr-1"></i>写真を確認 (ダミー)</a>
                </div>
            `;
        });
    }

    // ダミー日報データ
    const dummyNippo = [
        { userEmail: 'driver.tanaka@example.com', userId: 'dummy-user-1', date: new Date(Date.now() - 3600000 * 0.4), mileage: 135, packages: 92, breakTime: 1.0, notes: 'Aルート完了。' },
        { userEmail: 'suzuki@example.jp', userId: 'dummy-user-2', date: new Date(Date.now() - 3600000 * 1.2), mileage: 158, packages: 110, breakTime: 1.5, notes: 'Bルート完了、帰着遅れ。' }
    ];

    if (nippoListEl) {
        nippoListEl.innerHTML = ''; // クリア
        dummyNippo.forEach(data => {
            nippoListEl.innerHTML += `
                <div class="border bg-emerald-50 p-3 rounded-xl shadow-sm">
                    <p class="text-sm font-medium text-gray-800">${formatDateTime(data.date)}</p>
                    <p class="text-xs text-gray-600">${data.userEmail} (ID: ${data.userId.substring(0, 8)}...)</p>
                    <ul class="text-sm text-gray-700 mt-1 list-disc list-inside ml-4">
                        <li>走行距離: ${data.mileage} km</li>
                        <li>荷物個数: ${data.packages} 個</li>
                        <li>休憩時間: ${data.breakTime} 時間</li>
                        ${data.notes ? `<li>備考: ${data.notes}</li>` : ''}
                    </ul>
                </div>
            `;
        });
    }
}

// --- 7. アプリケーションの起動 ---

// 最初にドライバーダッシュボードを表示
showView('view-driver-dashboard'); 

// 管理者画面用のダミーデータを準備
populateDummyData();
