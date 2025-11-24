# MeepleFinds 🎲

Sua bússola para o universo dos jogos de tabuleiro! MeepleFinds é uma interface elegante e interativa para explorar, filtrar e descobrir seu próximo jogo de tabuleiro favorito. Este projeto foi desenvolvido como parte da Imersão Dev da Alura.

![Prévia do MeepleFinds](preview.png)

## 📜 Índice

- [📖 Sobre o projeto](#📖-sobre-o-projeto)
- [✨ Funcionalidades](#✨-funcionalidades)
- [🚀 Tecnologias aplicadas](#🚀-tecnologias-aplicadas)
- [🔧 Como executar](#🔧-como-executar)
- [📂 Estrutura do projeto](#📂-estrutura-do-projeto)

---

## 📖 Sobre o projeto

**MeepleFinds** nasceu da paixão por jogos de tabuleiro e da vontade de criar uma ferramenta prática e visualmente agradável para entusiastas do hobby. A aplicação funciona como uma base de conhecimento dinâmica, onde os usuários podem navegar por uma coleção de jogos, pesquisar por títulos específicos e filtrá-los com base em categorias, número de jogadores e duração.

O design foi pensado para ser moderno e intuitivo, com um tema escuro que valoriza as imagens e torna a leitura confortável. Ao clicar em um jogo, um modal exibe informações detalhadas, como descrição, ano de lançamento e um link para saber mais, proporcionando uma experiência de usuário fluida e completa.

---

## ✨ Funcionalidades

- **Listagem dinâmica:** Os jogos são carregados a partir de um arquivo `data.json`, tornando a adição de novos títulos simples e escalável.
- **Busca em tempo real:** Um campo de busca permite encontrar jogos instantaneamente pelo nome.
- **Filtros por categoria:** Navegue por categorias como "Estratégia", "Familiar", "Cooperativo", etc.
- **Filtros rápidos:** Aplique filtros com um clique para encontrar jogos para 1, 2 ou mais jogadores, além de jogos rápidos ou longos.
- **Modal de detalhes:** Um quadro exibe informações completas sobre cada jogo, incluindo imagem, descrição e um link externo.
- **Design responsivo:** A interface se adapta perfeitamente a diferentes tamanhos de tela, de desktops a dispositivos móveis.

---

## 🚀 Tecnologias aplicadas

Este projeto foi construído utilizando tecnologias web fundamentais, com foco em boas práticas e código limpo.

- **HTML5:**
  - Estrutura semântica para garantir acessibilidade e SEO.

- **CSS3:**
  - **Variáveis CSS (custom properties):** Para um tema consistente e de fácil manutenção (`--primary-color`, `--background-dark`, etc.).
  - **Flexbox e grid layout:** Utilizados para criar layouts complexos, alinhados e responsivos de forma eficiente.
  - **Design responsivo:** Media queries para adaptar a interface a diferentes dispositivos.
  - **Animações e transições:** Efeitos sutis de `hover` e animação no modal para uma experiência de usuário mais fluida.

- **JavaScript (Vanilla):**
  - **Manipulação do DOM:** Criação e atualização dinâmica de elementos HTML (cards de jogos, filtros, modal) sem a necessidade de bibliotecas externas.
  - **Fetch API:** Para carregar de forma assíncrona os dados dos jogos do arquivo `data.json`.
  - **Programação orientada a eventos:** Captura de interações do usuário (cliques, digitação) para acionar as funcionalidades de busca e filtro.
  - **ES6+:** Uso de recursos modernos do JavaScript como `async/await`, `arrow functions` e `template literals` para um código mais limpo e legível.

- **Font Awesome:**
  - Biblioteca de ícones utilizada para enriquecer a interface visualmente.

---

## 🔧 Como executar

O projeto é composto apenas por arquivos front-end e não requer um servidor complexo para ser executado.

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/meeple-finds.git
   ```

2. **Navegue até o diretório do projeto:**
   ```bash
   cd meeple-finds
   ```

3. **Abra o arquivo `index.html` no seu navegador de preferência.**

E pronto! Você já pode explorar os jogos.

---

## 📂 Estrutura do projeto

```
meeple-finds/
├── 📄 index.html      # Arquivo principal com a estrutura da página
├── 🎨 style.css       # Folha de estilos principal
├── 📊 data.json       # Banco de dados com as informações dos jogos
└── ⚙️ script.js       # Lógica de interatividade (busca, filtros, modal)
```

---

