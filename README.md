# Antunes Mineração Ltda — Site Institucional

Site institucional oficial da **Antunes Mineração Ltda** (*Qualidade em Areia*), desenvolvido em HTML5, CSS3 e JavaScript puro (sem etapa de build), pronto para publicação gratuita como **Static Site** no [Render](https://render.com).

## Estrutura do Projeto

- `index.html` — Página institucional completa (Sobre, Segmentos, Localização, Contato e Orçamento via WhatsApp)
- `styles.css` — Identidade visual oficial (`#5B6236` e `#FFFFFF`, tipografia *Maven Pro* e *Montserrat*)
- `script.js` — Menu mobile, cópia rápida de e-mail, gerador de orçamento no WhatsApp e animações sutis
- `assets/` — Logotipos oficiais (fundo transparente oliva e branco), favicon e foto aérea tratada da planta de mineração
- `robots.txt` e `sitemap.xml` — Arquivos de SEO para `amineracao.com.br`

## Como publicar no Render (Gratuito)

1. Suba esta pasta para um repositório no **GitHub** (pode ser privado ou público).
2. No painel do **Render**, clique em **New + > Static Site**.
3. Conecte o repositório criado.
4. Configure os campos:
   - **Name:** `antunes-mineracao-site`
   - **Branch:** `main`
   - **Build Command:** *(deixe em branco)*
   - **Publish Directory:** `.`
5. Clique em **Create Static Site** — em poucos segundos o site estará no ar no link `.onrender.com`.

## Como conectar o domínio `amineracao.com.br` (Registro.br)

1. No Render, abra o Static Site criado > **Settings** > **Custom Domains**.
2. Clique em **Add Custom Domain** e adicione `amineracao.com.br` (o Render normalmente adiciona automaticamente o redirecionamento de `www.amineracao.com.br`).
3. No **Registro.br** (*Configurar Zona DNS* — sem mexer nos registros `MX`, `TXT` e `CNAME` do Google Workspace!):
   - **Domínio raiz (`amineracao.com.br`):**
     - **Tipo:** `A`
     - **Nome:** *(deixe em branco)*
     - **Dados:** `216.24.57.1` *(confirme o IP exibido no painel do Render em Custom Domains)*
   - **Com www (`www.amineracao.com.br`):**
     - **Tipo:** `CNAME`
     - **Nome:** `www`
     - **Dados:** `antunes-mineracao-site.onrender.com` *(use exatamente o endereço `.onrender.com` do seu Static Site)*
4. Clique em **Salvar alterações** no Registro.br e depois em **Verify** no Render. O certificado HTTPS (SSL) será emitido automaticamente.
