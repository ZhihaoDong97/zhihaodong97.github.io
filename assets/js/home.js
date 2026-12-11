(() => {
  function initFilters(sectionId, options) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const controls = section.querySelector(options.controls);
    const search = section.querySelector('input[type="search"]');
    if (!controls || !search) return;
    const items = [...section.querySelectorAll(options.item)];
    const groups = [...section.querySelectorAll(options.group)];
    const buttons = [...controls.querySelectorAll('[data-filter]')];
    const countLabel = section.querySelector('[role="status"]');
    const noResults = section.querySelector(options.noResults);
    const searchable = new Map(items.map(item => [item, options.searchText(item).toLocaleLowerCase()]));
    let selected = 'all';
    function filter() {
      guardAutomaticScroll();
      const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      items.forEach(item => {
        const visible = (selected === 'all' || item.dataset[options.category] === selected)
          && terms.every(term => searchable.get(item).includes(term));
        item.hidden = !visible;
        if (visible) count++;
      });
      groups.forEach(group => {
        group.hidden = !group.querySelector(`${options.item}:not([hidden])`);
      });
      noResults.hidden = count > 0;
      countLabel.textContent = `${count} ${options.noun}${count === 1 ? '' : 's'} shown`;
      requestAnimationFrame(updateNav);
    }
    controls.hidden = false;
    const searchControl = search.closest('.search');
    if (searchControl) searchControl.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      selected = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      filter();
    }));
    search.addEventListener('input', filter);
    filter();
  }
  const nav = [...document.querySelectorAll('.navigation a')];
  const sections = nav.map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  let requestedSection = null;
  let ticking = false;
  let automaticScroll = false;
  let scrollWatch = 0;
  let lastGeometry = pageGeometry();

  function pageGeometry() {
    const root = document.documentElement;
    return `${root.clientWidth}:${root.clientHeight}:${root.scrollHeight}`;
  }
  function guardAutomaticScroll() {
    automaticScroll = true;
    const watch = ++scrollWatch;
    let previousY = window.scrollY;
    let stillFrames = 0;
    // Watch actual movement, including no-op anchors, without a fixed timeout.
    function checkPosition() {
      if (watch !== scrollWatch) return;
      stillFrames = window.scrollY === previousY ? stillFrames + 1 : 0;
      previousY = window.scrollY;
      if (stillFrames >= 3) {
        automaticScroll = false;
        lastGeometry = pageGeometry();
        return;
      }
      requestAnimationFrame(checkPosition);
    }
    requestAnimationFrame(checkPosition);
  }

  function updateNav() {
    let current = requestedSection || sections[0];
    if (!requestedSection) {
      const root = document.documentElement;
      const maxScroll = Math.max(0, root.scrollHeight - root.clientHeight);
      let activationLine = 150;
      if (maxScroll > 0 && root.clientHeight > 0 && sections.length > 0) {
        // Near the end, move the reading line down so short final sections
        // each have a reachable scroll range, in both scrolling directions.
        const lastTopAtBottom = sections[sections.length - 1].section.getBoundingClientRect().top
          + window.scrollY - maxScroll;
        const tailSpan = Math.min(maxScroll, root.clientHeight);
        const progress = Math.min(1, Math.max(0, (window.scrollY - (maxScroll - tailSpan)) / tailSpan));
        activationLine += Math.max(0, lastTopAtBottom - activationLine) * progress;
      }
      sections.forEach(item => {
        if (item.section.getBoundingClientRect().top <= activationLine) current = item;
      });
      if (maxScroll > 0 && window.scrollY > 0 && window.scrollY >= maxScroll - 2) {
        current = sections[sections.length - 1];
      }
    }
    nav.forEach(link => link === current?.link
      ? link.setAttribute('aria-current', 'location')
      : link.removeAttribute('aria-current'));
  }
  function scheduleNavUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateNav(); });
  }
  function selectHash() {
    guardAutomaticScroll();
    requestedSection = sections.find(item => item.link.hash === window.location.hash) || null;
    updateNav();
  }
  sections.forEach(item => item.link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Keep native anchor navigation, history and reduced-motion behavior.
    // A repeated click must work even when the URL hash does not change.
    guardAutomaticScroll();
    requestedSection = item;
    updateNav();
  }));

  function releaseSelection() {
    automaticScroll = false;
    scrollWatch++;
    requestedSection = null;
    scheduleNavUpdate();
  }
  function scrollsPage(target, direction) {
    // News and the sidebar can scroll independently of the document.
    for (let node = target instanceof Element ? target : null;
      node && node !== document.body && node !== document.documentElement;
      node = node.parentElement) {
      const style = getComputedStyle(node);
      if (!/(auto|scroll|overlay)/.test(style.overflowY)) continue;
      const remaining = node.scrollHeight - node.clientHeight;
      if (remaining > 1 && (direction < 0 ? node.scrollTop > 0 : node.scrollTop < remaining - 1)) return false;
      if (style.overscrollBehaviorY === 'contain' || style.overscrollBehaviorY === 'none') return false;
    }
    return true;
  }
  window.addEventListener('wheel', event => {
    if (!event.defaultPrevented && !event.ctrlKey && event.deltaY !== 0 && scrollsPage(event.target, event.deltaY)) releaseSelection();
  }, { passive: true });

  let touchY = null;
  window.addEventListener('touchstart', event => {
    touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
  }, { passive: true });
  window.addEventListener('touchmove', event => {
    if (event.touches.length !== 1 || touchY === null) return;
    const nextY = event.touches[0].clientY;
    const direction = touchY - nextY;
    touchY = nextY;
    if (!event.defaultPrevented && direction !== 0 && scrollsPage(event.target, direction)) releaseSelection();
  }, { passive: true });
  window.addEventListener('touchend', () => { touchY = null; }, { passive: true });
  window.addEventListener('touchcancel', () => { touchY = null; }, { passive: true });

  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;
    if (event.key === ' ' && target?.closest('button, [role="button"], [role="checkbox"]')) return;
    const direction = ['ArrowUp', 'PageUp', 'Home'].includes(event.key) || (event.key === ' ' && event.shiftKey) ? -1
      : ['ArrowDown', 'PageDown', 'End', ' '].includes(event.key) ? 1 : 0;
    if (direction && scrollsPage(event.target, direction)) releaseSelection();
  });
  window.addEventListener('pointerdown', event => {
    // Native document scrollbars target the root; nested scrollbars do not.
    if (event.button === 0 && (event.target === document.documentElement || event.clientX >= document.documentElement.clientWidth)) releaseSelection();
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const geometry = pageGeometry();
    if (geometry !== lastGeometry) guardAutomaticScroll();
    else if (requestedSection && !automaticScroll) requestedSection = null;
    lastGeometry = geometry;
    scheduleNavUpdate();
  }, { passive: true });
  window.addEventListener('resize', () => {
    guardAutomaticScroll();
    scheduleNavUpdate();
  });
  window.addEventListener('hashchange', selectHash);
  window.addEventListener('popstate', selectHash);
  window.addEventListener('pageshow', selectHash);
  window.addEventListener('load', scheduleNavUpdate);
  initFilters('publications', {
    controls: '.publication-controls', item: '.publication', group: '.publication-topic',
    category: 'topic', noResults: '#no-results', noun: 'publication',
    searchText: paper => `${paper.textContent} ${paper.dataset.year} ${paper.dataset.month || ''} ${paper.dataset.topicLabel || ''}`
  });
  initFilters('patents', {
    controls: '.patent-controls', item: '.patent', group: '.patent-group',
    category: 'status', noResults: '#patent-no-results', noun: 'patent',
    searchText: patent => `${patent.textContent} ${patent.dataset.search || ''}`
  });
  selectHash();
})();
