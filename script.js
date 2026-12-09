// Botão Sobre
var btn = document.getElementById('toggle');
var desc = document.getElementById('desc');
if (btn && desc) {
  btn.addEventListener('click', function () {
    var open = desc.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Cards(contatos, suporte, localização)
document.querySelectorAll('.card').forEach(function (card, i) {
  var toggle = card.querySelector('.card-toggle');
  var body = card.querySelector('.card-body');
  if (!toggle || !body) return;
  body.id = body.id || 'card-body-' + i;
  toggle.setAttribute('aria-controls', body.id);
  toggle.addEventListener('click', function () {
    var open = card.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
});
