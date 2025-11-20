// Simple client-side data binding using data.json
async function loadData(){
  const res = await fetch('data.json');
  const data = await res.json();
  document.getElementById('league-name').textContent = data.league.name;
  document.getElementById('total-teams').textContent = data.teams.length;
  document.getElementById('current-week').textContent = data.currentWeek;
  document.getElementById('playoff-spots').textContent = data.playoffSpots || 4;

  const teamsList = document.getElementById('teams-list');
  teamsList.innerHTML = '';
  data.teams.forEach(t => {
    const el = document.createElement('div');
    el.className = 'team-card';
    el.innerHTML = `<strong>${t.name}</strong><div style="color:var(--muted);font-size:13px">Coach: ${t.coach || 'TBD'} • OVR ${t.ovr}</div>`;
    teamsList.appendChild(el);
  });

  const scheduleList = document.getElementById('schedule-list');
  scheduleList.innerHTML = data.schedule.map(s => `<div style="padding:8px;border-bottom:1px solid rgba(255,255,255,0.03)"><strong>Week ${s.week}:</strong> ${s.home} vs ${s.away} — ${s.result || 'TBD'}</div>`).join('');

  const tbody = document.querySelector('#standings-table tbody');
  tbody.innerHTML = data.standings.map(r => `<tr><td>${r.team}</td><td>${r.w}</td><td>${r.l}</td><td>${r.t||0}</td><td>${r.pct}</td></tr>`).join('');

  const challengesOL = document.getElementById('challenges-list');
  challengesOL.innerHTML = data.challenges.map(c => `<li><strong>Week ${c.week} — ${c.title}:</strong> ${c.desc}</li>`).join('');

  document.getElementById('rules-blob').textContent = data.rules || 'League rules go here.';

  // highlights embed (example YouTube embed if present)
  const highlightEmbed = document.getElementById('highlight-embed');
  if(data.highlights && data.highlights.length){
    highlightEmbed.innerHTML = data.highlights.map(h => `<div style="margin-bottom:10px"><a href="${h.url}" target="_blank">${h.title}</a></div>`).join('');
  }else{
    highlightEmbed.innerHTML = '<p style="color:var(--muted)">No highlights yet — drop a YouTube or Twitch link!</p>';
  }
}

loadData().catch(e=>console.error(e));
