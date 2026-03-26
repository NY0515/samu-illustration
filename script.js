/* =============================================
   Samu Illustration — メインJavaScript
   
   このファイルでは以下の機能を実装しています：
   1. ハンバーガーメニュー（モバイル用フルスクリーンメニュー）
   2. スクロール進捗バー（ページ上部の黄色いバー）
   3. トップへ戻るボタン（右下の丸いボタン）
   4. ヘッダー背景の変化（スクロール量に応じて透明度変更）
   5. スクロール時のフェードインアニメーション
   ============================================= */


/* ===========================================
   1. ハンバーガーメニュー（モバイル用）
   
   仕組み：
   - ハンバーガーボタン（3本線）をクリックすると、
     nav要素に「open」クラスを付与してフルスクリーンメニューを表示する。
   - 同時にボタンに「active」クラスを付与して、
     3本線を×印に変形するアニメーションを起動する。
   - メニュー内のリンクをクリックすると、メニューを閉じる。
   =========================================== */

// ハンバーガーボタンとナビゲーションの要素を取得
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

// ハンバーガーボタンのクリックイベント
// クリックするたびに open / active クラスをトグル（ON/OFF切替）
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');          // ナビをフルスクリーン表示/非表示
  menuToggle.classList.toggle('active'); // ボタンを×印に変形/元に戻す
});

// メニュー内のリンクをクリックしたら、メニューを閉じる
// （リンク先のセクションへスクロールした後、メニューが残らないようにする）
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');          // ナビを非表示に戻す
    menuToggle.classList.remove('active'); // ボタンを3本線に戻す
  });
});


/* ===========================================
   2. スクロール進捗バー
   
   仕組み：
   - ページ全体の高さと現在のスクロール位置から、
     スクロール進捗率（0%〜100%）を計算する。
   - その値をプログレスバーの width に設定する。
   - ページ上部 → 幅0%、ページ最下部 → 幅100%。
   =========================================== */

// プログレスバーの要素を取得
const progressBar = document.getElementById('progressBar');

// プログレスバーの幅を更新する関数
function updateProgress() {
  const scrollTop = window.scrollY;   // 現在のスクロール位置（px）

  // ドキュメント全体の高さ - 画面の高さ = スクロール可能な距離
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  // スクロール進捗率（0〜100）を計算。docHeightが0の場合（スクロール不要なページ）は0にする
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  // プログレスバーの幅を更新
  progressBar.style.width = progress + '%';
}


/* ===========================================
   3. トップへ戻るボタン
   
   仕組み：
   - 400px以上スクロールすると「visible」クラスを付与して
     ボタンをフェードインで表示する。
   - 400px未満に戻ると「visible」クラスを外して非表示にする。
   - ボタンクリック時、ページ最上部へスムーズスクロール。
   =========================================== */

// トップへ戻るボタンの要素を取得
const scrollTopBtn = document.getElementById('scrollTop');

// ボタンの表示/非表示を切り替える関数
function updateScrollTop() {
  if (window.scrollY > 400) {
    // 400px以上スクロールしたら表示
    scrollTopBtn.classList.add('visible');
  } else {
    // 400px未満に戻ったら非表示
    scrollTopBtn.classList.remove('visible');
  }
}

// ボタンクリック時：ページ最上部へスムーズスクロール
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ===========================================
   4. ヘッダー背景の透明度変更
   
   仕組み：
   - 80px以上スクロールすると背景の不透明度を上げる（.98）。
   - 80px未満では少し透明な状態を維持する（.95）。
   - これにより、コンテンツの上をスクロールしたとき
     ヘッダーが見やすくなる。
   =========================================== */

// ヘッダー要素を取得
const header = document.getElementById('header');

// ヘッダー背景を更新する関数
function updateHeader() {
  if (window.scrollY > 80) {
    // 80px以上スクロール：ほぼ不透明にする
    header.style.background = 'rgba(43, 43, 43, .98)';
  } else {
    // 80px未満：少し透明な状態
    header.style.background = 'rgba(43, 43, 43, .95)';
  }
}


/* ===========================================
   スクロールイベントの統合リスナー
   
   パフォーマンス最適化のため、3つの関数を
   1つの scroll イベントリスナーにまとめて実行する。
   { passive: true } を指定し、スクロールのパフォーマンスを
   低下させないことをブラウザに伝える。
   =========================================== */
window.addEventListener('scroll', () => {
  updateProgress();    // プログレスバー更新
  updateScrollTop();   // トップへ戻るボタン表示/非表示
  updateHeader();      // ヘッダー背景更新
}, { passive: true });


/* ===========================================
   5. スクロール時のフェードインアニメーション
   
   仕組み：
   - IntersectionObserver API を使って、
     対象要素が画面内に入ったかどうかを監視する。
   - 要素が画面内に入ると「visible」クラスを付与し、
     CSSのトランジションで「下からフワッと」現れる。
   
   監視設定：
   - threshold: 0.15 → 要素の15%が画面に入った時点で発火
   - rootMargin: '0px 0px -40px 0px' → 画面下端から40px手前で発火
     （画面ギリギリではなく、少し手前で表示が始まる）
   =========================================== */

// IntersectionObserverのインスタンスを作成
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 要素が画面内に入ったら「visible」クラスを付与
      // → CSSの .fade-in.visible のスタイルが適用されてフェードインする
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15,                        // 要素の15%が見えたら発火
  rootMargin: '0px 0px -40px 0px'         // 少し手前で発火して自然な表示に
});

// フェードインアニメーションの対象要素を全て取得し、監視を開始
// セレクタ一覧：
//   .section-title     → 各セクションの見出し
//   .profile-grid      → プロフィールのグリッド
//   .work-card         → 作品カード
//   .achievement-card  → 実績カード
//   .testimonial-card  → 感想カード
//   .pricing-card      → 料金カード
//   .flow-step         → フローステップ
//   .faq-item          → FAQ項目
//   .gform-wrapper     → お問い合わせフォーム
document.querySelectorAll(
  '.section-title, .profile-grid, .work-card, .achievement-card, .testimonial-card, .pricing-card, .flow-step, .faq-item, .gform-wrapper'
).forEach(el => {
  el.classList.add('fade-in');  // 初期状態を「非表示」にするクラスを付与
  observer.observe(el);         // IntersectionObserverで監視を開始
});


/* ===========================================
   初期化処理
   ページ読み込み完了時にプログレスバーの状態を設定する。
   （ページ途中にリロードした場合に正しい幅で表示するため）
   =========================================== */
updateProgress();
