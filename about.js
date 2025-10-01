document.addEventListener('DOMContentLoaded', () => {
  const about = {
    history: "Lesotho was founded by King Moshoeshoe I.",
    culture: "Basotho blankets and the mokorotlo hat are important.",
    attractions: ["Maletsunyane Falls","Sani Pass","Highlands hiking"],
    extra: "Support local craft markets and learn a few Sesotho words!"
  };

  // render content
  const container = document.getElementById('Content');
  if (container) {
    container.innerHTML = `
      <p>${about.history}</p>
      <p>${about.culture}</p>
      <ul>${about.attractions.map(a => `<li>${a}</li>`).join('')}</ul>
      <div id="extra" style="display:none;"><p>${about.extra}</p></div>
    `;
  }

  // toggle button
  const btn = document.getElementById('More');
  const extra = document.getElementById('extra');
  if (btn && extra) {
    btn.type = 'button'; // ensure not a submit
    btn.addEventListener('click', () => {
      const showing = extra.style.display !== 'none';
      extra.style.display = showing ? 'none' : 'block';
      btn.textContent = showing ? 'Show More' : 'Show Less';
    });
  }

  // random fun fact
  const facts = [
    "Lesotho is fully above 1000m altitude.",
    "The mokorotlo hat is a national symbol.",
    "Basotho blankets are worn daily."
  ];
  const ff = document.getElementById('Fact');
  if (ff) ff.textContent = facts[Math.floor(Math.random()*facts.length)];
});
// End of about.js