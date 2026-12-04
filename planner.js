const field = id => document.getElementById(id);
const speeds = [1, 1.25, 1.5, 1.75, 2];
const speedLabel = speed => speed.toLocaleString('fr-FR') + '×';

function calculate() {
  const [duration, played, available, pause] = ['duration', 'played', 'available', 'pause'].map(id => field(id).valueAsNumber);
  if (![duration, played, available, pause].every(n => Number.isSafeInteger(n) && n >= 0) || duration === 0 || played > duration || pause > available) {
    return 'Vérifiez les minutes entières : la partie écoutée doit tenir dans le cours et la pause dans le temps disponible.';
  }
  const remaining = duration - played;
  if (remaining === 0) return 'Cours déjà terminé.';
  const listening = available - pause;
  const maximum = Number(field('maximum').value);
  const match = speeds.find(speed => speed <= maximum && remaining <= listening * speed);
  if (match !== undefined) {
    const minutes = Math.ceil(remaining / match + pause);
    return 'Réglez sur ' + speedLabel(match) + ' pour finir en ' + minutes + ' min, pause comprise (arrondi à la minute supérieure).';
  }
  const position = played + listening * maximum;
  const seconds = Math.floor((position % 1) * 60);
  const bookmark = Math.floor(position) + ' min ' + String(seconds).padStart(2, '0') + ' s';
  return 'À ' + speedLabel(maximum) + ', reprenez plus tard à ' + bookmark + ' du cours. Il manque ' + Math.ceil(remaining / maximum - listening) + ' min pour finir (arrondi supérieur).';
}
function refresh() { field('answer').textContent = calculate(); }
document.addEventListener('input', refresh);
refresh();
