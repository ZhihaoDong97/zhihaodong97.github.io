(() => {
  const feature = document.getElementById('selected-research');
  if (!feature) return;
  for (const label of feature.querySelectorAll('.citation-count')) {
    label.textContent = label.textContent.replace(/^\d{4,}/, (digits) =>
      Number(digits).toLocaleString('en-US')
    );
  }
  const modal = feature.querySelector('#figure-dialog');
  if (!modal || !modal.showModal) return;
  const stage = modal.querySelector('.enlarged');
  const heading = modal.querySelector('#figure-title');
  const download = modal.querySelector('.save-figure');
  const versions = [...modal.querySelectorAll('.figure-switch button')];
  const [minus, fit, plus] = modal.querySelectorAll('[data-zoom]');
  const scales = [1, 1.5, 2, 3, 4];
  let trigger,
    figure,
    level = 0,
    drag,
    moved = false;
  function sizeImage(next = level, focal) {
    if (!modal.open || !figure || !figure.naturalWidth) return;
    const old = figure.getBoundingClientRect();
    const rect = stage.getBoundingClientRect();
    const fx = focal?.clientX ?? rect.left + rect.width / 2;
    const fy = focal?.clientY ?? rect.top + rect.height / 2;
    const centerX = old.width ? (fx - old.left) / old.width : 0.5;
    const centerY = old.height ? (fy - old.top) / old.height : 0.5;
    level = Math.max(0, Math.min(scales.length - 1, next));
    const scale = scales[level];
    const aspect = figure.naturalWidth / figure.naturalHeight;
    const w = Math.floor(Math.min(rect.width, rect.height * aspect) * scale);
    figure.style.width = w + 'px';
    stage.toggleAttribute('data-zoomed', level > 0);
    minus.disabled = !level;
    plus.disabled = level === scales.length - 1;
    fit.textContent = level ? scale + '×' : 'Fit';
    stage.scrollLeft = level ? centerX * w - (fx - rect.left) : 0;
    stage.scrollTop = level ? (centerY * w) / aspect - (fy - rect.top) : 0;
  }
  function chooseVersion(mode) {
    const source = trigger.querySelector('img');
    const original = mode === 'original' && Boolean(source.dataset.original);
    modal.querySelector('.figure-switch').hidden = !source.dataset.original;
    const img = new Image();
    img.draggable = false;
    img.alt = source.alt;
    level = 0;
    moved = false;
    drag = null;
    stage.removeAttribute('data-drag');
    figure = img;
    img.addEventListener(
      'load',
      () => {
        if (img === figure) sizeImage(0);
      },
      { once: true }
    );
    img.src = original ? source.dataset.original : source.src;
    stage.replaceChildren(img);
    download.href = img.src;
    download.download = trigger.dataset.filename + (original ? '-original.png' : '.svg');
    const label = original ? 'Download PNG' : 'Download SVG';
    download.title = label;
    download.setAttribute('aria-label', label);
    download.querySelector('span').textContent = label;
    versions.forEach((b) => b.setAttribute('aria-pressed', String(b.value === mode)));
  }
  feature.querySelectorAll('.selected-figure').forEach((button) => {
    button.addEventListener('click', () => {
      trigger = button;
      heading.textContent = button.closest('article').querySelector('h3').textContent;
      modal.showModal();
      chooseVersion('web');
    });
  });
  versions.forEach((btn) =>
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') !== 'true') chooseVersion(btn.value);
    })
  );
  minus.addEventListener('click', () => sizeImage(level - 1));
  plus.addEventListener('click', () => sizeImage(level + 1));
  fit.addEventListener('click', () => sizeImage(0));
  modal.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (['+', '=', '-', '0'].includes(e.key)) {
      e.preventDefault();
      sizeImage(e.key === '0' ? 0 : level + (e.key === '-' ? -1 : 1));
    }
  });
  stage.addEventListener('pointerdown', (e) => {
    moved = false;
    if (!level || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
    stage.setPointerCapture(e.pointerId);
    stage.setAttribute('data-drag', '');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = drag.x - e.clientX,
      dy = drag.y - e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
    if (moved) {
      stage.scrollLeft = drag.left + dx;
      stage.scrollTop = drag.top + dy;
    }
  });
  stage.addEventListener('lostpointercapture', () => {
    drag = null;
    stage.removeAttribute('data-drag');
  });
  stage.addEventListener('click', (e) => {
    if (!moved && e.target === figure && !level) sizeImage(2, e);
  });
  if (window.ResizeObserver) new ResizeObserver(() => sizeImage()).observe(stage);
  else window.addEventListener('resize', () => sizeImage());
  modal.querySelector('.figure-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      modal.close();
  });
  modal.addEventListener('close', () => {
    figure = null;
    drag = null;
    stage.replaceChildren();
    download.removeAttribute('href');
    trigger?.focus({ preventScroll: true });
  });
})();
