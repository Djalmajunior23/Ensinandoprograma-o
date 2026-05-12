const STORAGE_KEY='portal_prof_djalma_v2';
const tracks=[
  {id:'logica',icon:'💡',title:'Lógica de Programação',desc:'Sequência, raciocínio, variáveis e comandos básicos.',xp:40},
  {id:'pseudo',icon:'📋',title:'Pseudolinguagem',desc:'Escrever algoritmos em português estruturado antes do código real.',xp:40},
  {id:'csharp',icon:'🔷',title:'C# Essencial',desc:'Comparar a lógica aprendida com sintaxe C#.',xp:40},
  {id:'java',icon:'☕',title:'Java Essencial',desc:'Entender classes, main, tipos e saída de dados em Java.',xp:40}
];
const challenges=[
  {id:'d1',title:'3 linhas na saída',desc:'Crie um algoritmo que mostre pelo menos três mensagens com ESCREVA.',xp:30},
  {id:'d2',title:'Cadastro simples',desc:'Use variáveis para nome, idade e curso do aluno.',xp:30},
  {id:'d3',title:'Cálculo de média',desc:'Some três notas, calcule a média e mostre o resultado.',xp:40},
  {id:'d4',title:'Decisão com nota',desc:'Use SE/SENÃO para informar aprovado ou recuperação.',xp:50},
  {id:'d5',title:'Tabuada',desc:'Use um laço PARA para gerar uma tabuada.',xp:60},
  {id:'d6',title:'Contador',desc:'Use ENQUANTO para contar de 1 até um limite.',xp:60},
  {id:'d7',title:'Vetor de notas',desc:'Crie um vetor, some valores e calcule a média.',xp:70},
  {id:'d8',title:'Função simples',desc:'Crie uma função que receba valores e retorne um cálculo.',xp:80}
];
let state={xp:0,student:'Aluno visitante',tracks:[],challenges:[],posts:[],ranking:[]};
const $=s=>document.querySelector(s);
function load(){try{state={...state,...JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')}}catch(e){} }
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function addXp(xp){state.xp+=xp;upsertRanking();save();renderHeader();renderRanking();toast(`+${xp} XP conquistados!`)}
function level(){if(state.xp>=400)return ['Nível 5','Dev em evolução'];if(state.xp>=260)return ['Nível 4','Resolutor de problemas'];if(state.xp>=150)return ['Nível 3','Programador iniciante'];if(state.xp>=70)return ['Nível 2','Aprendiz de lógica'];return ['Nível 1','Iniciante'];}
function renderHeader(){const [n,t]=level();$('#xpTotal').textContent=state.xp;$('#levelText').textContent=`${n} · ${t}`;const total=tracks.reduce((a,b)=>a+b.xp,0)+challenges.reduce((a,b)=>a+b.xp,0);$('#progressBar').style.width=Math.min(100,(state.xp/total)*100)+'%'}
function renderTracks(){const grid=$('#trackGrid');grid.innerHTML=tracks.map(t=>`<article class="track-card ${state.tracks.includes(t.id)?'done':''}"><span class="tag">${t.icon} ${t.xp} XP</span><h3>${t.title}</h3><p>${t.desc}</p><button class="btn secondary" onclick="completeTrack('${t.id}')">${state.tracks.includes(t.id)?'Concluída':'Marcar como concluída'}</button></article>`).join('')}
function renderChallenges(){const grid=$('#challengeGrid');grid.innerHTML=challenges.map(c=>`<article class="challenge-card ${state.challenges.includes(c.id)?'done':''}"><span class="tag">🎯 ${c.xp} XP</span><h3>${c.title}</h3><p>${c.desc}</p><button class="btn ${state.challenges.includes(c.id)?'secondary':'primary'}" onclick="completeChallenge('${c.id}')">${state.challenges.includes(c.id)?'Desafio concluído':'Concluir desafio'}</button></article>`).join('')}
function completeTrack(id){if(state.tracks.includes(id))return toast('Essa trilha já foi concluída.');const t=tracks.find(x=>x.id===id);state.tracks.push(id);addXp(t.xp);renderTracks()}
function completeChallenge(id){if(state.challenges.includes(id))return toast('Esse desafio já foi concluído.');const c=challenges.find(x=>x.id===id);state.challenges.push(id);addXp(c.xp);renderChallenges()}
function upsertRanking(){const name=(state.student||'Aluno visitante').trim();const i=state.ranking.findIndex(r=>r.name===name);if(i>=0)state.ranking[i].xp=state.xp;else state.ranking.push({name,xp:state.xp});state.ranking.sort((a,b)=>b.xp-a.xp)}
function renderRanking(){const ol=$('#ranking');const data=state.ranking.length?state.ranking:[{name:state.student,xp:state.xp}];ol.innerHTML=data.slice(0,8).map(r=>`<li><strong>${escapeHtml(r.name)}</strong><br>${r.xp} XP</li>`).join('')}
function renderPosts(){const box=$('#posts');if(!state.posts.length){box.innerHTML='<div class="post"><h3>Nenhuma publicação ainda</h3><p>Seja o primeiro a registrar uma dúvida ou descoberta.</p></div>';return}box.innerHTML=state.posts.map(p=>`<article class="post"><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.text)}</p><small>${escapeHtml(p.author)} · ${p.date}</small></article>`).join('')}
function escapeHtml(str){return String(str).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
function runPseudo(){const code=$('#codeEditor').value.split('\n');const vars={};const output=[];function val(expr){expr=expr.trim();if(/^".*"$/.test(expr))return expr.slice(1,-1);if(!isNaN(expr))return Number(expr);return vars[expr]??expr}function evalExpr(expr){let safe=expr.replace(/[A-Za-zÀ-ú_]\w*/g,m=>Object.prototype.hasOwnProperty.call(vars,m)?JSON.stringify(vars[m]):m).replace(/MOD/gi,'%');try{return Function(`"use strict";return (${safe})`)()}catch(e){return val(expr)}}for(const raw of code){const line=raw.trim();if(!line||/^(ALGORITMO|VAR|INÍCIO|FIM|\/\/)/i.test(line)||/^\w+\s*:/i.test(line))continue;let m=line.match(/^(\w+)\s*<-\s*(.+)$/);if(m){vars[m[1]]=evalExpr(m[2]);continue}m=line.match(/^ESCREVA\((.*)\)$/i);if(m){const parts=m[1].match(/("[^"]*"|[^,]+)/g)||[];output.push(parts.map(p=>evalExpr(p)).join(''));continue}m=line.match(/^LEIA\((\w+)\s*:\s*(.+)\)$/i);if(m){vars[m[1]]=evalExpr(m[2]);continue}}$('#output').textContent=output.join('\n')||'Nenhuma saída encontrada. Use ESCREVA("mensagem").'}
function init(){load();renderHeader();renderTracks();renderChallenges();renderPosts();renderRanking();$('#studentName').value=state.student==='Aluno visitante'?'':state.student;$('#menuBtn').onclick=()=>$('#navLinks').classList.toggle('open');$('#saveStudent').onclick=()=>{state.student=$('#studentName').value.trim()||'Aluno visitante';upsertRanking();save();renderRanking();toast('Aluno salvo no portal.')};$('#runCode').onclick=runPseudo;$('#clearOutput').onclick=()=>$('#output').textContent='Saída limpa.';$('#loadExample').onclick=()=>{$('#codeEditor').value='ALGORITMO "Media"\nVAR\n   n1 : REAL\n   n2 : REAL\n   media : REAL\nINÍCIO\n   n1 <- 8\n   n2 <- 6\n   media <- (n1 + n2) / 2\n   ESCREVA("Média final: ", media)\nFIM';toast('Exemplo carregado.')};$('#resetProgress').onclick=()=>{if(confirm('Deseja reiniciar o progresso local?')){localStorage.removeItem(STORAGE_KEY);state={xp:0,student:'Aluno visitante',tracks:[],challenges:[],posts:[],ranking:[]};init();toast('Progresso reiniciado.')}};$('#postForm').onsubmit=e=>{e.preventDefault();state.posts.unshift({title:$('#postTitle').value,text:$('#postText').value,author:state.student,date:new Date().toLocaleString('pt-BR')});$('#postForm').reset();addXp(10);renderPosts()}}
document.addEventListener('DOMContentLoaded',init);
