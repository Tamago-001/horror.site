(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  const audio = document.getElementById('ambientAudio');

  // モバイル用ナビゲーション
  menuToggle.addEventListener('click', () => {
    const opened = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.setAttribute('aria-label', opened ? 'メニューを閉じる' : 'メニューを開く');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // BGMはユーザーがボタンを押したときだけ再生する。
  // assets/ambient.mp3 がない場合も、サイト本体の操作には影響しない。
  soundToggle.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        soundToggle.setAttribute('aria-pressed', 'true');
        soundLabel.textContent = 'SOUND: ON';
      } catch (error) {
        soundLabel.textContent = 'NO AUDIO FILE';
        window.setTimeout(() => {
          if (audio.paused) soundLabel.textContent = 'SOUND: OFF';
        }, 2200);
      }
    } else {
      audio.pause();
      soundToggle.setAttribute('aria-pressed', 'false');
      soundLabel.textContent = 'SOUND: OFF';
    }
  });

  // ページ内リンクの移動時にメニュー状態を整える
  window.addEventListener('resize', () => {
    if (window.innerWidth > 650) {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
