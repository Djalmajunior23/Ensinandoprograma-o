const Portal = (() => {
  const KEY = 'portal_prof_djalma_v2';
  const state = JSON.parse(localStorage.getItem(KEY) || '{}');
  state.profile ??= { name: '', turma: '' };
  state.xp ??= 0;
  state.done ??= [];
  state.modules ??= 0;
  state.challenges ??= 0;

  function save(){ localStorage.setItem(KEY, JSON.stringify(state)); renderStats(); }
  function addXP(n){ state.xp += n; save(); }
  function complete(id, xp){ if(!state.done.includes(id)){ state.done.push(id); addXP(xp); } }
  function level(){ return state.xp >= 700 ? 'Avançado' : state.xp >= 300 ? 'Intermediário' : 'Iniciante'; }

  function renderStats(){
    document.getElementById('studentName').textContent = state.profile.name ? `Olá, ${state.profile.name}!` : 'Olá, estudante!';
    document.getElementById('studentClass').textContent = state.profile.turma ? `Turma: ${state.profile.turma}` : 'Cadastre seu nome para personalizar sua jornada.';
    document.getElementById('xpTotal').textContent = state.xp;
    document.getElementById('completedCount').textContent = state.done.length;
    document.getElementById('progressBar').style.width = Math.min(100, state.done.length / CONTENT.missions.length * 100) + '%';
    document.getElementById('statModules').textContent = state.modules;
    document.getElementById('statChallenges').textContent = state.challenges;
    document.getElementById('statLevel').textContent = level();
    document.getElementById('statStreak').textContent = state.done.length ? state.done.length : 1;
  }

  function renderContent(){
    tracksContainer.innerHTML = CONTENT.tracks.map((t,i)=>`<article class="track-card"><span class="tag">${t.level}</span><h3>${t.title}</h3><p>${t.desc}</p><button class="btn secondary" onclick="Portal.visitTrack(${i})">Estudar trilha +${t.xp} XP</button></article>`).join('');
    missionsContainer.innerHTML = CONTENT.missions.map(m=>`<article class="mission ${state.done.includes(m.id)?'done':''}"><div><h3>${m.title}</h3><p class="muted">${m.desc}</p></div><button class="btn primary" onclick="Portal.completeMission('${m.id}',${m.xp})">Concluir +${m.xp} XP</button></article>`).join('');
    challengesContainer.innerHTML = CONTENT.challenges.map((c,i)=>`<article class="challenge-card"><span class="tag">${c.level}</span><h3>${c.title}</h3><p>${c.desc}</p><button class="btn secondary" onclick="Portal.completeChallenge(${i})">Marcar como feito</button></article>`).join('');
    noticesContainer.innerHTML = CONTENT.notices.map(n=>`<article class="notice"><h3>${n.title}</h3><p>${n.text}</p></article>`).join('');
    renderRanking();
  }

  function renderRanking(){
    const ranking = JSON.parse(localStorage.getItem('ranking_prof_djalma') || '[]').sort((a,b)=>b.xp-a.xp);
    rankingBody.innerHTML = ranking.length ? ranking.map((r,i)=>`<tr><td>${i+1}º</td><td>${r.name}</td><td>${r.turma || '-'}</td><td>${r.xp}</td></tr>`).join('') : '<tr><td colspan="4">Nenhuma pontuação salva ainda.</td></tr>';
  }

  return {
    init(){ renderContent(); renderStats(); },
    toggleTheme(){ document.body.classList.toggle('light'); },
    openProfile(){ profileName.value = state.profile.name; profileClass.value = state.profile.turma; profileDialog.showModal(); },
    saveProfile(e){ e.preventDefault(); state.profile.name = profileName.value.trim(); state.profile.turma = profileClass.value.trim(); complete('m1',50); profileDialog.close(); renderContent(); save(); },
    visitTrack(i){ state.modules += 1; complete('m3', CONTENT.tracks[i].xp); renderContent(); },
    completeMission(id,xp){ complete(id,xp); renderContent(); },
    completeChallenge(i){ state.challenges += 1; addXP(60); alert('Desafio registrado! +60 XP'); },
    runLab(){ labOutput.textContent = interpretPseudo(labCode.value); complete('m2',80); renderContent(); },
    resetLab(){ labCode.value = 'ALGORITMO "MeuTeste"\nVAR\n   nome : CARACTERE\n\nINÍCIO\n   nome <- "Aluno SENAI"\n   ESCREVA("Olá, ", nome)\nFIM'; labOutput.textContent = 'Clique em executar para testar seu algoritmo.'; },
    saveRanking(){
      if(!state.profile.name) return this.openProfile();
      const ranking = JSON.parse(localStorage.getItem('ranking_prof_djalma') || '[]').filter(r=>r.name !== state.profile.name);
      ranking.push({ name: state.profile.name, turma: state.profile.turma, xp: state.xp });
      localStorage.setItem('ranking_prof_djalma', JSON.stringify(ranking));
      complete('m4',100); renderContent();
    }
  };
})();
document.addEventListener('DOMContentLoaded', Portal.init);
