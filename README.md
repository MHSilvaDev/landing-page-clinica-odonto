<div align="center">

# 🦷 Odontologia Premium — Clínica Odontológica

**Landing page premium para clínicas odontológicas — moderna, responsiva e otimizada para conversão.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WebP](https://img.shields.io/badge/WebP-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

[🔗 Ver Demo](https://mhsilvadev.github.io/landing-page-clinica-odonto) · [📋 Funcionalidades](#-funcionalidades) · [🚀 Como usar](#-como-usar)

<br>

<img src="assets/images/print-clinica-odonto.png" alt="Odontologia Premium — Preview" width="90%" style="border-radius: 12px;" />

</div>

---

## 📖 Sobre o Projeto

Landing page desenvolvida para uma **clínica odontológica fictícia (Odontologia Premium)**, projetada para captar pacientes e agendar avaliações via formulário de contato e WhatsApp. O foco foi transmitir confiança e sofisticação — paleta teal/esmeralda associada a saúde e higiene, seções de diferenciais, depoimentos e tratamentos em destaque.

> 🧑‍💻 **100% vanilla** — HTML, CSS e JavaScript puros. Zero dependências.

---

## ✨ Funcionalidades

| Funcionalidade                         | Descrição                                                                                                  |
| :------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| 🎨 **Design premium**                  | Paleta teal/esmeralda (saúde e confiança), tipografia e espaçamento consistentes via CSS Custom Properties |
| 📱 **Totalmente responsivo**           | Layout adaptado para mobile, tablet e desktop                                                              |
| 🖼️ **Imagens otimizadas em WebP**      | Todas as imagens usam `<picture>` com `.webp` (moderno) e `.png` como fallback para navegadores antigos    |
| 📊 **Contadores animados**             | Estatísticas da clínica animam ao entrar na viewport usando IntersectionObserver                           |
| 📝 **Formulário de contato funcional** | Validação inline, máscara de telefone e feedback visual de envio (pronto para integrar a um backend real)  |
| 🍔 **Menu mobile**                     | Menu hambúrguer com fechamento via tecla Escape e clique fora                                              |
| 💬 **CTA duplo**                       | Botões de contato direto por telefone e WhatsApp na seção de CTA                                           |
| 🎭 **Scroll reveal**                   | Animações de entrada suaves conforme os elementos aparecem na viewport                                     |
| 🔍 **SEO otimizado**                   | Meta tags, Open Graph, Twitter Cards, Schema.org (`Dentist`), sitemap.xml e robots.txt                     |
| ♿ **Acessibilidade**                  | ARIA labels, `aria-label` no formulário, navegação por teclado, hierarquia de headings correta             |
| ⚡ **Performance**                     | `loading="lazy"`, `width`/`height` para evitar CLS, WebP ~90% mais leve que PNG                            |

---

## 🛠️ Tecnologias

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="40" height="40" alt="HTML5" />
      <br><strong>HTML5</strong>
      <br><sub>Semântico</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="40" height="40" alt="CSS3" />
      <br><strong>CSS3</strong>
      <br><sub>Custom Properties</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="40" height="40" alt="JavaScript" />
      <br><strong>JavaScript</strong>
      <br><sub>ES6+ vanilla</sub>
    </td>
  </tr>
</table>

### Destaques técnicos

- **`<picture>` + WebP** — imagens até 90% mais leves que os PNGs originais, com fallback automático para navegadores sem suporte a WebP
- **IntersectionObserver** — scroll reveal e contadores animados sem bibliotecas externas
- **Schema.org JSON-LD** — dados estruturados tipo `Dentist` para SEO local
- **Formulário com validação e máscara** — pronto para conectar a um serviço de envio (Formspree, EmailJS, WhatsApp API)
- **CSS Custom Properties** — paleta de cores tokenizada (escala teal 50–900)

---

## 📁 Estrutura do Projeto

```
landing-page-clinica-odonto/
├── assets/
│   └── images/            # Imagens em .webp (otimizadas) + .png (fallback)
├── index.html               # Página principal + SEO + Schema.org
├── styles.css                # Design system + todos os estilos
├── main.js                    # Interações, scroll reveal, formulário
├── robots.txt                 # Diretivas para crawlers
├── sitemap.xml                 # Mapa do site para SEO
└── README.md                   # Este arquivo
```

---

## 🚀 Como Usar

### Pré-requisitos

Nenhum! O projeto é 100% estático — basta um navegador moderno.

### Rodando localmente

```bash
# Clone o repositório
git clone https://github.com/MHSilvaDev/landing-page-clinica-odonto.git

# Entre na pasta
cd landing-page-clinica-odonto

# Abra com Live Server (VS Code) ou sirva com qualquer servidor estático
npx serve .
```

### Deploy

O projeto está pronto para deploy em qualquer plataforma de hospedagem estática:

| Plataforma       | Comando / Ação                            |
| :--------------- | :---------------------------------------- |
| **GitHub Pages** | Ative nas Settings → Pages → Branch: main |
| **Netlify**      | Drag & drop da pasta no dashboard         |
| **Vercel**       | `vercel --prod`                           |

---

## ⚠️ Aviso

Este é um **projeto de demonstração/portfólio**, com dados fictícios (endereço, telefone, avaliações). Ao usar como base para um cliente real, é necessário substituir todas as informações de contato, imagens e o `aggregateRating` do Schema.org por dados reais — evitando conteúdo estruturado com avaliações falsas, que viola as diretrizes do Google.

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👤 Autor

<div align="center">

**Márcio Henrique Silva**

Desenvolvedor Front-End

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MHSilvaDev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mhsilvadev/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5534999147815)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:marciohenriquesilva@gmail.com)

</div>

---

<div align="center">

Feito com ☕ e 🦷 por [MHSilvaDev](https://github.com/MHSilvaDev)

</div>
