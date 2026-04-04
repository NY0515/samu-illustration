/* ===========================================
   ハンバーガーメニュー（モバイル用）
   =========================================== */

// ハンバーガーボタンとナビゲーションの要素を取得
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

// ハンバーガーボタン押下 -> メニューを表示
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');          // ナビをフルスクリーン表示/非表示
  menuToggle.classList.toggle('active'); // ボタンを×印に変形/元に戻す
});

// メニュー内のリンク押下 -> メニューを閉じる
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');          // ナビを非表示に戻す
    menuToggle.classList.remove('active'); // ボタンを3本線に戻す
  });
});


/* ===========================================
   スクロール進捗バー
   =========================================== */

// プログレスバーの要素を取得
const progressBar = document.getElementById('progressBar');

// プログレスバーの幅を更新する関数
function updateProgress() {
  const scrollTop = window.scrollY;   // 現在のスクロール位置（px）

  // スクロール可能な距離
  // ページ全体の高さ - 今見ている画面の高さ
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  // スクロール進捗率（0〜100）を計算
  // スクロールできないページは0で固定
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  // プログレスバーの幅を更新
  progressBar.style.width = progress + '%';
}


/* ===========================================
   トップへ戻るボタン
   =========================================== */

// トップへ戻るボタンの要素を取得
const scrollTopBtn = document.getElementById('scrollTop');

// トップへ戻るボタンの表示/非表示を切り替える関数
function updateScrollTopBtn() {
  // 400px以上スクロールしたら表示
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

// トップへ戻るボタン押下 -> ページ最上部へスムーズスクロール
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ===========================================
   ヘッダー背景の透明度変更
   =========================================== */

// ヘッダー要素を取得
const header = document.getElementById('header');

/* ===========================================
   スクロールイベントの統合リスナー
   =========================================== */
window.addEventListener('scroll', () => {
  updateProgress();     // プログレスバー更新
  updateScrollTopBtn(); // トップへ戻るボタン表示/非表示
}, { passive: true });  // スクロールの標準動作を止めない処理とブラウザに伝える


/* ===========================================
   スクロール時のフェードインアニメーション
   =========================================== */

// 要素が画面に入ってきたか監視するインスタンスを生成
const observer = new IntersectionObserver((entries) => {
  // 画面に入ってきた要素に「visible」クラスを付与
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15, // 要素の15%が見えたら画面に入ってきた判定
  rootMargin: '0px 0px -40px 0px' // 画面下端から40px手前で表示を始める
});

// フェードインアニメーションの対象要素を全て取得し、監視を開始
document.querySelectorAll(
  '.section-title, .profile-grid, .work-card, .achievement-card, .voice-card, .pricing-card, .flow-step, .faq-item, .gform-wrapper'
).forEach(el => {
  el.classList.add('fade-in'); // 初期状態を「非表示」にするクラスを付与
  observer.observe(el);        // IntersectionObserverで監視を開始
});


/* ===========================================
   初期化処理
   =========================================== */
updateProgress(); // 進捗バー表示
