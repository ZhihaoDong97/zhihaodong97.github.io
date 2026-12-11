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
    buttons.forEach(button => button.addEventListener('click', () => {
      selected = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      filter();
    }));
    search.addEventListener('input', filter);
    filter();
  }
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
  const nav = [...document.querySelectorAll('.navigation a')];
  function updateNav() {
    let current = nav[0];
    nav.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section && section.getBoundingClientRect().top <= 150) current = link;
    });
    nav.forEach(link => link === current ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { updateNav(); ticking = false; }); }
  }, {passive:true});
  updateNav();
})();

