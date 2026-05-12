# Portal Interativo de Programação — Prof. Djalma

Portal educacional estático para alunos praticarem lógica de programação, pseudolinguagem, desafios, missões, ranking local e acompanhamento de XP.

## Recursos

- Dashboard do aluno
- Perfil salvo no navegador
- Trilhas de aprendizagem
- Missões com XP
- Laboratório de pseudolinguagem
- Central de desafios
- Ranking local com LocalStorage
- Mural de avisos
- Tema claro/escuro
- Página 404 personalizada
- Arquivo `.htaccess` para hospedagem Apache/HostGator

## Estrutura

```txt
portal-interativo-prof-djalma/
├── index.html
├── 404.html
├── .htaccess
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── pseudo.js
├── data/
│   └── content.js
└── assets/
```

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "feat: cria portal interativo de programação"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/portal-interativo-prof-djalma.git
git push -u origin main
```

## Como publicar no GitHub Pages

1. Envie os arquivos para o repositório.
2. Acesse **Settings > Pages**.
3. Em **Branch**, selecione `main` e `/root`.
4. Clique em **Save**.

## Como publicar no HostGator

Envie todos os arquivos para a pasta `public_html`.

## Próximas melhorias sugeridas

- Login real com Firebase
- Painel do professor
- Banco de dados de alunos e turmas
- Ranking por turma
- Relatórios de desempenho
- Correção automática com IA
- Importação de desafios via JSON
