# CronoTimer

**Seu tempo, suas regras.** Cronômetro e timer web responsivo com display no formato `yy:dd:hh:mm:ss:ms`, controles dinâmicos por estado e histórico de marcadores. Desenvolvido com HTML, CSS e JavaScript puro.

## Funcionalidades

### Cronômetro (`index.html`)
- Contagem progressiva com exibição em `yy:dd:hh:mm:ss:ms` (anos, dias, horas, minutos, segundos e milissegundos).
- Controles que mudam conforme o estado do cronômetro:
  - **Inicial:** exibe apenas `INICIAR`.
  - **Em execução:** exibe `PAUSAR`, `ZERAR` e o botão de **marcar** (ícone de bandeira).
  - **Pausado:** exibe `RETOMAR`, `ZERAR` e o botão de **marcar**.
- Registro de marcadores no **Histórico de Marcadores** no formato `yy:dd:hh:mm:ss.ms`.
- Botão `ZERAR` reinicia o visor, o tempo acumulado e limpa o histórico.

### Timer (`timer.html`)
- Página com interface para definição de tempo (`00:00:00:00:00:00`), botão `CONFIRMAR`, visor e área de histórico *(interface pronta; lógica de contagem regressiva em desenvolvimento)*.

### Interface
- Tema escuro com destaque em azul (`#0078d4`).
- Layout responsivo para desktop, tablet (`<= 1024px`) e mobile (`<= 768px`).
- Rodapé com links sociais (GitHub, LinkedIn e Instagram) com ícones em PNG transparente.

## Tecnologias

- **HTML5**
- **CSS3** (Flexbox, variáveis CSS e Media Queries)
- **JavaScript** (Vanilla JS / DOM)

## Estrutura do Projeto

```text
Crono_Timer/
├── index.html          # Página do cronômetro
├── timer.html          # Página do timer
├── main.js             # Arquivo inicial/rascunho
├── src/
│   ├── css/
│   │   ├── reset.css   # Reset de estilos
│   │   └── style.css   # Estilos e responsividade
│   ├── img/
│   │   ├── github.png
│   │   ├── instagram.png
│   │   └── linkedin.png
│   └── js/
│       ├── timer.js    # Lógica principal do cronômetro
│       └── utils.js    # Funções auxiliares (estrutura inicial)
└── README.md
```

## Como Executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/T4vinh0h/Crono_Timer.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd Crono_Timer
   ```
3. Abra o `index.html` com um servidor local (ex.: extensão **Live Server** no VS Code), já que `index.html` e `timer.html` referenciam `/src/css/style.css` a partir da raiz do servidor.

## Próximos Passos

- [ ] Implementar a lógica de contagem regressiva na página **Timer** (`timer.html`).
- [ ] Persistir históricos anteriores (ex.: `localStorage`).
- [ ] Revisar caminhos relativos de CSS/JS para funcionar também sem servidor local.
- [ ] Limpar/organizar os arquivos de rascunho (`main.js` e `src/js/utils.js`).

## Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## Autor

**Otávio Santos (TavDevZ)**
- GitHub: [@T4vinh0h](https://github.com/T4vinh0h)
- LinkedIn: [Otávio Azevedo dos Santos](https://www.linkedin.com/in/ot%C3%A1vio-azevedo-dos-santos-18a79a38b/)
- Instagram: [@ot4vio_azs4._](https://instagram.com/ot4vio_azs4._/)
