import React, { useEffect, useState } from 'react';
import './App.css';
import GaleriaMasonry from './components/GaleriaMasonry';

// Os 9 equipamentos oficiais da Fot Cabine, na ordem combinada.
const EQUIPAMENTOS = [
  {
    nome: 'Cabine de Fotos',
    foto: '/imagens/cabine-de-fotos.jpg',
    texto:
      'A tradicional cabine fechada, personalizada no tema da festa, com tirinhas impressas na hora.',
    ideal: 'Ideal para 15 anos e aniversários',
  },
  {
    nome: 'Totem Retrô',
    foto: '/imagens/totem-retro.jpg',
    texto:
      'Charme vintage em madeira que combina com a decoração e entrega fotos impressas lindas.',
    ideal: 'Ideal para casamentos',
  },
  {
    nome: 'Totem Identità (Mega Totem)',
    foto: '/imagens/mega-totem.jpg',
    texto:
      'Totem grandão e totalmente personalizado com a identidade da sua festa ou da sua empresa.',
    ideal: 'Ideal para confraternizações',
  },
  {
    nome: 'Totem Ring Light',
    foto: '/imagens/totem-ring-light.jpg',
    texto: 'Luz perfeita no rosto e foto na hora: todo mundo sai bonito, sem esforço.',
    ideal: 'Ideal para formaturas e aniversários',
  },
  {
    nome: 'Cabine Vogue',
    foto: '/imagens/cabine-vogue.jpg',
    texto:
      'Sua festa vira capa de revista: pose de estrela e foto impressa digna de moldura.',
    ideal: 'Ideal para 15 anos',
  },
  {
    nome: 'Mobile com fotos e mensagens',
    foto: '/imagens/mobile.jpg',
    texto:
      'A gente circula pela festa fotografando os convidados e gravando mensagens para os homenageados.',
    ideal: 'Ideal para casamentos',
  },
  {
    nome: 'VideoBook',
    foto: '/imagens/videobook.jpg',
    texto:
      'Os convidados gravam depoimentos em vídeo e áudio — uma lembrança que emociona por anos.',
    ideal: 'Ideal para casamentos e 15 anos',
  },
  {
    nome: 'Plataforma 360',
    foto: '/imagens/plataforma-360.jpg',
    texto:
      'Vídeo girando em volta dos convidados, pronto para postar e fazer sucesso nas redes.',
    ideal: 'Ideal para todos os tipos de festa',
  },
  {
    nome: 'Espelho Mágico',
    foto: '/imagens/espelho-magico.jpg',
    texto:
      'Espelho interativo em tamanho real, com tapete vermelho: pose, sorria e receba sua foto.',
    ideal: 'Ideal para casamentos e 15 anos',
  },
];

// Slideshow do hero: uma foto de cada um dos 9 equipamentos oficiais,
// sem repetir equipamento nem foto, na ordem dos cartões abaixo.
const HERO_SLIDES = [
  { foto: '/imagens/foto11.jpg', alt: 'Cabine de Fotos da Fot Cabine com cortina vermelha em festa real' },
  { foto: '/imagens/foto32.jpg', alt: 'Totem Retrô de madeira da Fot Cabine em festa real' },
  { foto: '/imagens/hero-mega-totem.jpg', alt: 'Totem Identità (Mega Totem) da Fot Cabine em festa real' },
  { foto: '/imagens/galeria-ring-light-1.jpg', alt: 'Totem Ring Light da Fot Cabine sendo usado pelos convidados' },
  { foto: '/imagens/hero-cabine-vogue.jpg', alt: 'Cabine Vogue da Fot Cabine com capa de revista de 15 anos' },
  { foto: '/imagens/hero-mobile.jpg', alt: 'Mobile com fotos e mensagens da Fot Cabine circulando pela festa' },
  { foto: '/imagens/foto61.jpg', alt: 'Convidada gravando mensagem no VideoBook da Fot Cabine' },
  { foto: '/imagens/hero.jpg', alt: 'Noiva se divertindo na Plataforma 360 da Fot Cabine' },
  { foto: '/imagens/foto50.jpg', alt: 'Espelho Mágico da Fot Cabine com tapete vermelho' },
];

const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=5521992801818&text=' +
  encodeURIComponent('Olá! Gostaria de um orçamento.');

function App() {
  // Estados do formulário de orçamento
  const [nome, setNome] = useState('');
  const [dataEvento, setDataEvento] = useState('');
  const [localEvento, setLocalEvento] = useState('');
  const [tipoEvento, setTipoEvento] = useState('');
  const [numeroConvidados, setNumeroConvidados] = useState('');
  const [equipamento, setEquipamento] = useState('');
  const [mensagem, setMensagem] = useState('');

  // Mesmo fluxo de sempre: o formulário monta a mensagem com os dados do
  // evento e abre o WhatsApp da Fot Cabine. Assim a conversa já começa
  // sabendo local, tipo de evento e quantidade de convidados — e o
  // equipamento escolhido mostra se o cliente já sabe o que quer.
  const gerarMensagemWhatsApp = () => {
    const dataBr = dataEvento ? dataEvento.split('-').reverse().join('/') : '';
    const linhas = [
      'Olá! Acessei o site da Fot Cabine e gostaria de um orçamento.',
      '',
      `Nome: ${nome}`,
      `Data do evento: ${dataBr}`,
      `Local do evento: ${localEvento}`,
      `Tipo de evento: ${tipoEvento}`,
      `Número de convidados: ${numeroConvidados}`,
      `Equipamento que mais agradou: ${equipamento}`,
    ];
    if (mensagem.trim()) {
      linhas.push('', `Mensagem: ${mensagem.trim()}`);
    }
    return `https://api.whatsapp.com/send?phone=5521992801818&text=${encodeURIComponent(
      linhas.join('\n')
    )}`;
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    window.open(gerarMensagemWhatsApp(), '_blank');
  };

  // "Quero esse": leva ao formulário já com o equipamento selecionado.
  // Slideshow do hero
  const [slideAtual, setSlideAtual] = useState(0);
  const [slidePausado, setSlidePausado] = useState(false);

  // Pré-carrega as fotos do slideshow para a troca não piscar
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.foto;
    });
  }, []);

  // Troca automática a cada 3,5s; pausa no hover/toque/foco e
  // não roda para quem prefere movimento reduzido.
  useEffect(() => {
    if (slidePausado) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setSlideAtual((atual) => (atual + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slidePausado]);

  const escolherEquipamento = (nomeEquipamento) => {
    setEquipamento(nomeEquipamento);
    const secao = document.getElementById('orcamento');
    if (secao) secao.scrollIntoView({ behavior: 'smooth' });
  };

  // Galeria completa: foto10.jpg a foto65.jpg (56 fotos), mais as fotos
  // do Mega Totem (Identità), do Mobile e do Totem Ring Light,
  // espalhadas pela grade.
  const fotosLocais = [];
  for (let i = 10; i <= 65; i++) {
    fotosLocais.push({
      id: i,
      url: `/imagens/foto${i}.jpg`,
      titulo: `Foto de festa da Fot Cabine`,
      tipo: 'foto',
    });
  }
  const fotosNovasGaleria = [
    { id: 101, url: '/imagens/galeria-mega-totem-1.jpg', titulo: 'Totem Identità (Mega Totem) da Fot Cabine' },
    { id: 102, url: '/imagens/galeria-mobile-1.jpg', titulo: 'Mobile com fotos e mensagens da Fot Cabine' },
    { id: 103, url: '/imagens/galeria-ring-light-1.jpg', titulo: 'Totem Ring Light da Fot Cabine' },
    { id: 104, url: '/imagens/galeria-mega-totem-2.jpg', titulo: 'Totem Identità (Mega Totem) da Fot Cabine' },
    { id: 105, url: '/imagens/galeria-mobile-2.jpg', titulo: 'Mobile com fotos e mensagens da Fot Cabine' },
    { id: 106, url: '/imagens/galeria-ring-light-2.jpg', titulo: 'Fotos impressas do Totem Ring Light da Fot Cabine' },
    { id: 107, url: '/imagens/galeria-mega-totem-3.jpg', titulo: 'Totem Identità (Mega Totem) da Fot Cabine' },
  ];
  fotosNovasGaleria.forEach((foto, i) => {
    fotosLocais.splice(4 + i * 8, 0, { ...foto, tipo: 'foto' });
  });

  return (
    <React.Fragment>
      {/* Topo fixo */}
      <header className="topo-fixo">
        <div className="container topo">
          <a href="#inicio" aria-label="Fot Cabine — início">
            <img
              className="logo-topo"
              src="/logo-fotcabine-completa.jpg"
              alt="Logo completa da Fot Cabine"
            />
          </a>
          <nav className="nav-list">
            <a href="#equipamentos">Equipamentos</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#galeria">Galeria</a>
            <a href="#sobre">Sobre</a>
          </nav>
          <a
            className="insta"
            href="https://www.instagram.com/fotcabine/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @fotcabine
          </a>
          <a className="btn btn-topo" href="#orcamento">
            Pedir orçamento
          </a>
        </div>
      </header>

      <main id="inicio">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="selo">Agenda 2027 aberta</span>
              <h1>
                Mais que uma <span className="laranja">lembrança!</span>
              </h1>
              <p>
                Cabines, totens e equipamentos que fazem seus convidados rirem,
                posarem e levarem a foto impressa na hora. Para casamentos, 15
                anos, formaturas e confraternizações.
              </p>
              <div className="hero-botoes">
                <a className="btn btn-whats" href="#orcamento">
                  Pedir orçamento no WhatsApp
                </a>
                <a className="btn btn-vazado" href="#equipamentos">
                  Ver equipamentos
                </a>
              </div>
              <div className="prova">
                <span>
                  <b>Desde 2014</b> em festas
                </span>
                <span>
                  Atendimento da <b>Família Teixeira</b>
                </span>
                <span>
                  Foto <b>impressa na hora</b>
                </span>
              </div>
            </div>
            <div
              className="hero-foto"
              onMouseEnter={() => setSlidePausado(true)}
              onMouseLeave={() => setSlidePausado(false)}
              onTouchStart={() => setSlidePausado(true)}
              onTouchEnd={() => setSlidePausado(false)}
              onFocus={() => setSlidePausado(true)}
              onBlur={() => setSlidePausado(false)}
            >
              {HERO_SLIDES.map((slide, i) => (
                <img
                  key={slide.foto}
                  src={slide.foto}
                  alt={i === slideAtual ? slide.alt : ''}
                  aria-hidden={i !== slideAtual}
                  className={i === slideAtual ? 'slide ativo' : 'slide'}
                />
              ))}
              <div className="hero-pontinhos">
                {HERO_SLIDES.map((slide, i) => (
                  <button
                    key={slide.foto}
                    type="button"
                    className={i === slideAtual ? 'pontinho ativo' : 'pontinho'}
                    aria-label={`Ver foto ${i + 1} de ${HERO_SLIDES.length} do slideshow`}
                    aria-current={i === slideAtual}
                    onClick={() => setSlideAtual(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Equipamentos */}
        <section className="equipamentos" id="equipamentos">
          <div className="container">
            <h2>
              Nossos <span className="laranja">equipamentos</span>
            </h2>
            <p className="sub">
              São 9 jeitos de transformar sua festa em lembrança. Escolha o seu —
              ou peça ajuda no orçamento que a gente indica o ideal.
            </p>
            <div className="grade">
              {EQUIPAMENTOS.map((eq) => (
                <article className="cartao" key={eq.nome}>
                  <img
                    src={eq.foto}
                    alt={`${eq.nome} da Fot Cabine em festa real`}
                    loading="lazy"
                  />
                  <div className="texto">
                    <h3>{eq.nome}</h3>
                    <p>{eq.texto}</p>
                    <span className="ideal">{eq.ideal}</span>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => escolherEquipamento(eq.nome)}
                    >
                      Quero esse
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona">
          <div className="container">
            <h2>
              Como <span className="laranja">funciona</span>
            </h2>
            <p className="sub">Simples assim: você curte a festa, a gente cuida das fotos.</p>
            <div className="passos">
              <div className="passo">
                <div className="numero">1</div>
                <h3>Você escolhe o equipamento</h3>
                <p>
                  Conta pra gente a data, o local e o tipo da festa no orçamento.
                  A gente confirma a disponibilidade e fecha tudo com você.
                </p>
              </div>
              <div className="passo">
                <div className="numero">2</div>
                <h3>A gente monta e anima a festa</h3>
                <p>
                  Chegamos antes, montamos o equipamento personalizado no tema da
                  sua festa e nossa equipe ajuda os convidados a posar.
                </p>
              </div>
              <div className="passo">
                <div className="numero">3</div>
                <h3>Foto impressa na hora</h3>
                <p>
                  Cada convidado leva a foto impressa como lembrança — e você
                  guarda os registros de um dos dias mais felizes da sua vida.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Galeria completa existente, com lightbox */}
        <section id="galeria">
          <GaleriaMasonry midias={fotosLocais} />
        </section>

        {/* Sobre */}
        <section className="sobre" id="sobre">
          <div className="container sobre-grid">
            <div className="sobre-logo">
              <img
                src="/logo-fotcabine-completa.jpg"
                alt="Logo completa da Fot Cabine"
              />
            </div>
            <div>
              <h2>
                Prazer, somos a <span className="laranja">Família Teixeira</span>
              </h2>
              <p>
                Felipe, Isis, Miguel, Nicolas, Vinicius e Alice. Começamos em{' '}
                <b>2014</b>, com uma única cabine de fotos e muita vontade de
                aprender. Hoje são <b>9 equipamentos</b> — e os filhos já
                executam eventos sozinhos, levando o legado adiante.
              </p>
              <p>
                Em cada festa, a gente entra no tema com você: equipamento
                personalizado, equipe que anima os convidados e o compromisso de
                sempre — <b>nunca deixamos de cumprir nossos contratos</b>.
              </p>
              <p>Porque no fim, não é só uma foto. É a lembrança que fica.</p>
            </div>
          </div>
        </section>

        {/* Orçamento */}
        <section className="orcamento" id="orcamento">
          <div className="container">
            <h2>
              Peça seu <span className="laranja">orçamento</span>
            </h2>
            <p className="sub">
              Preencha rapidinho: ao enviar, o WhatsApp abre com a mensagem pronta
              e a gente já conversa sabendo os dados da sua festa.
            </p>

            <form onSubmit={handleSubmitForm}>
              <div className="campo">
                <label htmlFor="nome">Seu nome *</label>
                <input
                  id="nome"
                  type="text"
                  placeholder="Como podemos te chamar?"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>
              <div className="campo">
                <label htmlFor="data_evento">Data do evento *</label>
                <input
                  id="data_evento"
                  type="date"
                  value={dataEvento}
                  onChange={(e) => setDataEvento(e.target.value)}
                  required
                />
              </div>
              <div className="campo">
                <label htmlFor="local_evento">Local do evento (salão e bairro) *</label>
                <input
                  id="local_evento"
                  type="text"
                  placeholder="Ex.: nome do salão e bairro"
                  value={localEvento}
                  onChange={(e) => setLocalEvento(e.target.value)}
                  required
                />
              </div>
              <div className="campo">
                <label htmlFor="tipo_evento">Tipo de evento *</label>
                <select
                  id="tipo_evento"
                  value={tipoEvento}
                  onChange={(e) => setTipoEvento(e.target.value)}
                  required
                >
                  <option value="">Selecione…</option>
                  <option value="Casamento">Casamento</option>
                  <option value="15 anos">15 anos</option>
                  <option value="Formatura">Formatura</option>
                  <option value="Confraternização">Confraternização</option>
                  <option value="Aniversário">Aniversário</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>
              <div className="campo">
                <label htmlFor="numero_convidados">Número de convidados *</label>
                <input
                  id="numero_convidados"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  placeholder="Ex.: 150"
                  value={numeroConvidados}
                  onChange={(e) => setNumeroConvidados(e.target.value)}
                  required
                />
              </div>
              <div className="campo">
                <label htmlFor="equipamento">Equipamento que mais agradou *</label>
                <select
                  id="equipamento"
                  value={equipamento}
                  onChange={(e) => setEquipamento(e.target.value)}
                  required
                >
                  <option value="">Selecione…</option>
                  {EQUIPAMENTOS.map((eq) => (
                    <option key={eq.nome} value={eq.nome}>
                      {eq.nome}
                    </option>
                  ))}
                  <option value="Ainda não sei, quero ajuda para escolher">
                    Ainda não sei, quero ajuda para escolher
                  </option>
                </select>
              </div>
              <div className="campo largo">
                <label htmlFor="mensagem">Mensagem (opcional)</label>
                <textarea
                  id="mensagem"
                  rows="3"
                  placeholder="Conta pra gente como você imagina sua festa…"
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-whats btn-enviar">
                Enviar pelo WhatsApp
              </button>
              <p className="form-nota">
                Ao enviar, você é direcionado ao nosso WhatsApp com a mensagem já
                preenchida. É só apertar “enviar” por lá.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer>
        <div className="container rodape">
          <img
            src="/logo-fotcabine-completa.jpg"
            alt="Logo completa da Fot Cabine"
          />
          <div>
            <p>
              <a
                href="https://www.instagram.com/fotcabine/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram @fotcabine
              </a>
            </p>
            <p>
              WhatsApp:{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                (21) 99280-1818
              </a>
            </p>
            <p>© 2026 Fot Cabine. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp */}
      <a
        href={WHATSAPP_URL}
        className="whats-flutuante"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar a Fot Cabine no WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 28l6.6-1.4c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.6c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.7.7-3.1-.2-.3a9.5 9.5 0 0 1-1.4-5C7.3 10.2 11.2 6.3 16 6.3s8.7 3.9 8.7 8.7-3.9 9.6-8.7 9.6zm4.8-7.1c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a7.9 7.9 0 0 1-3.9-3.4c-.3-.5.3-.5.8-1.6a.6.6 0 0 0 0-.6l-.8-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.1-.2 3.9a13.6 13.6 0 0 0 5.3 4.7c2 .9 2.4.9 3.2.8.5-.1 1.6-.7 1.8-1.3.2-.7.2-1.2.1-1.3 0-.1-.2-.2-.5-.3z" />
        </svg>
      </a>
    </React.Fragment>
  );
}

export default App;
