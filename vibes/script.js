const buttons = document.querySelectorAll('.bar button');
const cols = document.getElementById('cols');
const parts = cols.querySelectorAll('.col');

function setFilter(f) {
  buttons.forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.f === f));
  });
  parts.forEach(function (p) {
    p.hidden = f !== 'both' && p.dataset.k !== f;
  });
  cols.classList.toggle('one', f !== 'both');
}

buttons.forEach(function (b) {
  b.addEventListener('click', function () {
    setFilter(b.dataset.f);
  });
});