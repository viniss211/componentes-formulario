/*
  Script responsável por carregar as informações das aulas a partir do
  arquivo JSON e renderizá-las no componente personalizado. Este
  código segue o passo 4 do roteiro e adiciona melhorias do passo 5:
  a cor do elemento `.lable-nota` passa a depender dinamicamente do
  valor da nota【480005671080589†screenshot】.
*/
class AulasComponent extends HTMLElement {
  constructor() {
    super();
    // Cria um shadow DOM em modo 'open' para encapsular estilos
    this.attachShadow({ mode: 'open' });
    // Dia da semana a ser exibido (ter = terça-feira)
    this.hoje = 'ter';
  }

  connectedCallback() {
    this.loadData();
  }

  async loadData() {
    try {
      const response = await fetch('aulas.json');
      const aulas = await response.json();
      this.render(aulas);
    } catch (error) {
      console.error('Erro ao carregar os dados das aulas', error);
    }
  }

  render(aulas) {
    // Filtra as aulas para o dia definido em this.hoje
    const aulasDia = aulas.filter(a => a.data === this.hoje);

    // Inclui a folha de estilos no shadowRoot
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'styles_componente.css';
    this.shadowRoot.appendChild(link);

    // Constrói o HTML dinamicamente
    this.shadowRoot.innerHTML += `
      <div>
        ${aulasDia.map(a => {
          // Mostra ou oculta o rótulo de prova conforme a chave prova_alert
          const provaDisplay = a.prova_alert ? '' : 'display: none;';
          // Converte a nota para número (substituindo vírgula por ponto se necessário)
          const notaValor = parseFloat(String(a.nota).replace(',', '.'));
          // Determina a cor para a nota seguindo as regras:
          // <6 vermelho, >=6 && <8 laranja, >=8 verde【480005671080589†screenshot】
          let corNota;
          if (isNaN(notaValor)) {
            corNota = '#126ae2'; // cor padrão
          } else if (notaValor < 6) {
            corNota = '#e53935'; // vermelho
          } else if (notaValor < 8) {
            corNota = '#fb8c00'; // laranja
          } else {
            corNota = '#43a047'; // verde
          }
          return `
            <div class="comp-aula">
              <div class="lable-prova p_lable" style="${provaDisplay}">PROVA: <b>${a.prova}</b></div>
              <div class="titulo_aula">${a.disciplina}</div>
              <p class="p_lable">Local e horário: <b>${a.local} - ${a.horario}</b></p>
              <div class="lables">
                <div class="lable-frequencia p_lable">FALTAS: <b>${a.frequencia}</b></div>
                <div class="lable-nota p_lable" style="background-color: ${corNota};">CR: <b>${a.nota}</b></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
}

// Registra o elemento personalizado
customElements.define('aulas-component', AulasComponent);