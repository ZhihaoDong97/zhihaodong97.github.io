(() => {
  const controls = document.querySelector('.publication-controls');
  const papers = [...document.querySelectorAll('.publication')];
  const groups = [...document.querySelectorAll('.publication-topic')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#publication-search');
  let selected = 'all';
  function filter() {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    papers.forEach(paper => {
      const topic = paper.dataset.topicLabel || '';
      const haystack = `${paper.textContent} ${paper.dataset.year} ${paper.dataset.month || ''} ${topic}`.toLocaleLowerCase();
      const visible = (selected === 'all' || paper.dataset.topic === selected) && terms.every(term => haystack.includes(term));
      paper.hidden = !visible;
      if (visible) count++;
    });
    groups.forEach(group => {
      group.hidden = !group.querySelector('.publication:not([hidden])');
    });
    document.querySelector('#no-results').hidden = count > 0;
    document.querySelector('#publication-count').textContent = `${count} publication${count === 1 ? '' : 's'} shown`;
    requestAnimationFrame(updateNav);
  }
  if (controls && search) {
    controls.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      selected = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      filter();
    }));
    search.addEventListener('input', filter);
    filter();
  }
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

