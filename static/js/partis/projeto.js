/**
 * Projetos de estudo.
 * categoria: "estudo"  -> card completo na seção "Estudos"
 *            "inicial" -> item compacto na lista "Estudos iniciais"
 */
const ICONES = {
  html: "static/img/techs/html.svg",
  css: "static/img/techs/css.svg",
  js: "static/img/techs/js.svg",
  sass: "static/img/techs/sass.svg",
  react: "static/img/techs/reactjs.svg",
  next: "static/img/techs/next-js.svg",
  material: "static/img/techs/material.svg",
  typescript: "static/img/techs/typescript.png",
  handlebars: "static/img/handle.png",
  node: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/nodejs/nodejs.png",
  mongodb: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/mongodb/mongodb.png",
  supabase: "https://cdn.simpleicons.org/supabase",
};

const NOMES_TECH = {
  html: "HTML",
  css: "CSS",
  js: "JavaScript",
  sass: "SASS",
  react: "ReactJS",
  next: "Next.js",
  material: "Material UI",
  typescript: "TypeScript",
  handlebars: "Handlebars",
  node: "Node.js",
  mongodb: "MongoDB",
  supabase: "Supabase",
};

const dados = [
  {
    id: 11,
    categoria: "estudo",
    title: "Expense Control",
    img: "static/img/projetos/expense-control.png",
    info: "Aplicação web para organizar gastos e identificar onde o dinheiro está escapando. Login e sincronização com Supabase, categorias, forma de pagamento, controle de parcelas e painel de gargalo de gastos.",
    techs: ["html", "css", "js", "supabase"],
    link_projeto: "https://expense-control-nu.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/expense-control",
  },
  {
    id: 1,
    categoria: "estudo",
    title: "Get-Mecânico (TCC)",
    img: "static/img/projetos/get-mecanico.jpeg",
    info: "Trabalho de Conclusão de Curso. O usuário se cadastra, pesquisa mecânicos e solicita orçamentos; o mecânico se cadastra e aceita chamados de serviço.",
    techs: ["node", "typescript", "handlebars"],
    link_projeto: null,
    nota: "Projeto original hospedado no Heroku (descontinuado).",
    github: "https://github.com/AdelmoMenezes123/getmecanico/blob/master/README.md",
  },
  {
    id: 2,
    categoria: "estudo",
    title: "Z-Flix",
    img: "static/img/projetos/zflix.png",
    info: "Interface inspirada na Netflix consumindo a API do TheMovieDatabase.org. Desenvolvido a partir de uma live do canal Bonieky Lacerda.",
    techs: ["react", "css", "sass"],
    link_projeto: "https://z-flix.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/z-flix/blob/master/README.md",
  },
  {
    id: 3,
    categoria: "estudo",
    title: "Board — Tarefas",
    img: "static/img/projetos/board.png",
    info: "Lista de tarefas com login via GitHub e integração com o ambiente de desenvolvimento do PayPal.",
    techs: ["next", "sass", "js"],
    link_projeto: "https://board01.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/board01/blob/master/README.md",
  },
  {
    id: 4,
    categoria: "estudo",
    title: "Nerd-Folio",
    img: "static/img/projetos/nerdfolio.jpeg",
    info: "Bloco de notas pessoal para registrar o status de atividades recentes do mundo \"nerd\".",
    techs: ["node", "mongodb", "handlebars"],
    link_projeto: null,
    nota: "Projeto original hospedado no Heroku (descontinuado).",
    github: "https://github.com/AdelmoMenezes123/note-app/blob/master/README.md",
  },
  {
    id: 5,
    categoria: "estudo",
    title: "User Manager",
    img: "static/img/projetos/user-manager.png",
    info: "Gerenciador de usuários desenvolvido no curso de JavaScript da Hcode Treinamentos.",
    techs: ["html", "js", "css"],
    link_projeto: "https://user-manager-six.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/user-manager/blob/master/README.md",
  },
  {
    id: 6,
    categoria: "estudo",
    title: "Proffy",
    img: "static/img/projetos/proffy.png",
    info: "Desenvolvido na Next Level Week 2 (OmniStack), evento promovido pela Rocketseat.",
    techs: ["html", "css", "js"],
    link_projeto: "https://proffy-rocktseat.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/Proffy-Rocktseat/blob/master/README.md",
  },
  {
    id: 7,
    categoria: "estudo",
    title: "Move Body",
    img: "static/img/projetos/movebody2.png",
    info: "Desenvolvido na Next Level Week 4 (OmniStack), evento promovido pela Rocketseat.",
    techs: ["react", "css", "js"],
    link_projeto: "https://movebody.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/movebody/blob/master/README.md",
  },
  {
    id: 8,
    categoria: "estudo",
    title: "Calculadora VPL",
    img: "static/img/projetos/calcula-vpl.jpeg",
    info: "Trabalho da disciplina de Gestão Financeira: cálculo de Valor Presente Líquido.",
    techs: ["react", "material", "css"],
    link_projeto: "https://trabalho-calculadora-vpl.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/trabalho-calculadora-vpl/blob/master/README.md",
  },
  {
    id: 9,
    categoria: "estudo",
    title: "IMC com React",
    img: "static/img/projetos/imc-react.png",
    info: "Calculadora de IMC para praticar React.",
    techs: ["react", "material", "sass"],
    link_projeto: "https://imc-three.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/imc/blob/master/README.md",
  },
  {
    id: 10,
    categoria: "estudo",
    title: "Repous GitHub",
    img: "static/img/projetos/repous-github.png",
    info: "Projeto para praticar React e styled-components.",
    techs: ["react", "css", "js"],
    link_projeto: "https://repous-github.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/repous-github/blob/master/README.md",
  },
  {
    id: 12,
    categoria: "estudo",
    title: "DesenFlix",
    img: "static/img/projetos/desenflix.png",
    info: "Desenhos, séries, animes e filmes — projeto pessoal para praticar HTML, CSS e JavaScript.",
    techs: ["html", "css", "js"],
    link_projeto: "https://desen-flix.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/DesenFlix/blob/master/README.md",
  },
  {
    id: 13,
    categoria: "estudo",
    title: "Pizzaria",
    img: "static/img/projetos/pizza.jpeg",
    info: "Desenvolvido a partir de uma live do canal Bonieky Lacerda.",
    techs: ["html", "css", "js"],
    link_projeto: "https://pizzaria-eight.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/pizzaria/blob/master/README.md",
  },
  {
    id: 14,
    categoria: "estudo",
    title: "Template Awax",
    img: "static/img/projetos/templete-awax.png",
    info: "Reprodução de template para praticar CSS e Flexbox.",
    techs: ["html", "css", "js"],
    link_projeto: "https://templete-awax.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/templete-awax/blob/master/README.md",
  },
  {
    id: 15,
    categoria: "estudo",
    title: "Template Flexbox",
    img: "static/img/projetos/templete-flexbox.png",
    info: "Layout para praticar CSS e Flexbox.",
    techs: ["html", "css", "js"],
    link_projeto: "https://templete-flex.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/templete-flex/blob/master/README.md",
  },
  {
    id: 16,
    categoria: "estudo",
    title: "Template Get-Mecânico",
    img: "static/img/projetos/template-get-mecanico.png",
    info: "Template do Get-Mecânico, para praticar CSS e Flexbox.",
    techs: ["html", "css", "js"],
    link_projeto: "https://template-getmecanico.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/template-getmecanico/blob/master/README.md",
  },
  {
    id: 17,
    categoria: "inicial",
    title: "Jogo da Velha",
    info: "Trabalho da disciplina Processos Decisórios e Sistemas de Apoio à Decisão.",
    link_projeto: "https://jogo-da-velha-sexta.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/jogo-da-velha-sexta/blob/master/README.md",
  },
  {
    id: 18,
    categoria: "inicial",
    title: "Calculadora",
    info: "Exemplo do Curso Completo de JavaScript (Hcode Treinamentos).",
    link_projeto: "https://calculadora-plum.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/calculadora/blob/master/README.md",
  },
  {
    id: 19,
    categoria: "inicial",
    title: "Gerador de Senha",
    info: "HTML, CSS e JavaScript.",
    link_projeto: "https://gerador-de-senha-psi.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/gerador-de-senha",
  },
  {
    id: 20,
    categoria: "inicial",
    title: "Ping Pong",
    info: "HTML, CSS e JavaScript.",
    link_projeto: "https://ping-pong-topaz.vercel.app/",
    github: "https://github.com/AdelmoMenezes123/ping-pong",
  },
];

const criarLink = (href, texto) => {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = texto;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
};

const renderEstudos = () => {
  const container = document.querySelector("#lista-estudos");
  const template = document.querySelector("#template-projeto");
  if (!container || !template) return;

  dados
    .filter((p) => p.categoria === "estudo")
    .forEach((projeto) => {
      const card = template.content.firstElementChild.cloneNode(true);

      const foto = card.querySelector(".projeto-foto");
      foto.src = projeto.img;
      foto.alt = `Captura de tela do projeto ${projeto.title}`;
      foto.loading = "lazy";

      card.querySelector(".projeto-titulo").textContent = projeto.title;
      card.querySelector(".projeto-descricao").textContent = projeto.info;
      card.querySelector(".projeto-github").href = projeto.github;
      const link = card.querySelector(".projeto-link");
      if (projeto.link_projeto) {
        link.href = projeto.link_projeto;
      } else {
        link.remove();
      }

      const nota = card.querySelector(".projeto-nota");
      if (projeto.nota) {
        nota.textContent = projeto.nota;
      } else {
        nota.remove();
      }

      const techs = card.querySelector(".projeto-techs");
      projeto.techs.forEach((chave) => {
        const img = document.createElement("img");
        img.src = ICONES[chave];
        img.alt = NOMES_TECH[chave];
        img.title = NOMES_TECH[chave];
        img.loading = "lazy";
        techs.appendChild(img);
      });

      container.appendChild(card);
    });
};

const renderEstudosIniciais = () => {
  const lista = document.querySelector("#lista-estudos-iniciais");
  if (!lista) return;

  dados
    .filter((p) => p.categoria === "inicial")
    .forEach((projeto) => {
      const li = document.createElement("li");
      const titulo = document.createElement("strong");
      titulo.textContent = projeto.title;

      const info = document.createElement("span");
      info.textContent = ` — ${projeto.info} `;

      li.append(
        titulo,
        info,
        criarLink(projeto.link_projeto, "website"),
        " · ",
        criarLink(projeto.github, "github")
      );
      lista.appendChild(li);
    });
};

renderEstudos();
renderEstudosIniciais();
