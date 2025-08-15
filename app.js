fetch('data.json')
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById('game-list');
    data.games.forEach(game => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<span>${game.icon}</span><h3>${game.name}</h3><p>${game.subtitle}</p><p><strong>${game.minPrice}</strong></p>`;
      list.appendChild(card);
    });
  });
