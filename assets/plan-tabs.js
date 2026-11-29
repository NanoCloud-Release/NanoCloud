const tabs = [...document.querySelectorAll('#plans [role="tab"]')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectPlan(selectedIndex) {
  tabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    const panel = panels[index];
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) {
      panel.removeAttribute('hidden');
      panel.removeAttribute('aria-hidden');
      panel.tabIndex = 0;
    } else {
      panel.setAttribute('hidden', 'until-found');
      panel.setAttribute('aria-hidden', 'true');
      panel.removeAttribute('tabindex');
    }
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPlan(index));
  panels[index].addEventListener('beforematch', () => selectPlan(index));
  tab.addEventListener('keydown', event => {
    const nextIndex = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (typeof nextIndex !== 'number') return;
    event.preventDefault();
    selectPlan(nextIndex);
    tabs[nextIndex].focus();
  });
});
