# Para a Maria Eduarda

Um site de Dia dos Namorados, feito pra abrir no iPhone dela: tem a música do Los
Hermanos, contador de tempo juntos, carta, galeria de fotos, um mural de figurinhas
(Hello Kitty, gatinhos e coelhinhos) e o convite do Rolê Gourmet.

A música **já está incluída** (`musica/ultimo-romance.mp3`), então é só publicar.

---

## Publicar no GitHub Pages

1. Crie um repositório novo em [github.com](https://github.com) (pode ser público).
2. Suba **estes arquivos**, mantendo as subpastas:
   - `index.html`, `style.css`, `script.js`
   - `foto-namoro.png` (a foto em destaque), `foto2.png`, `foto3.png`, `foto-aliancas.png`
   - `video-nos.mp4` (o nosso vídeo)
   - a pasta `musica/` (com o `ultimo-romance.mp3`)
   - a pasta `gifs/` (com as 6 figurinhas)

   > Pelo site: **Add file → Upload files**, arraste tudo e **Commit changes**.
   > Importante manter as pastas `musica/` e `gifs/` com esses nomes.
3. No repositório: **Settings → Pages**.
4. Em **Branch**, escolha **`main`** e a pasta **`/ (root)`** → **Save**.
5. Espere ~1 minuto. Vai aparecer o link:
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

---

## Mandar pra ela

Manda o link pra Maria Eduarda. Ela abre no iPhone e toca em **"abrir"**.

> O botão "abrir" existe porque o iPhone não deixa música tocar sozinha — ela só
> começa depois do toque. Peça pra ela estar **sem o modo silencioso** e com um
> pouco de **volume**.

Ideia: deixa pronto e manda de manhã, pra ser a primeira coisa que ela vê no dia.

---

## Mexer em alguma coisa

- **Trocar fotos:** substitua `foto-namoro.png` (destaque), `foto2.png`, `foto3.png`,
  `foto-aliancas.png`, mantendo os nomes. O vídeo é o `video-nos.mp4`.
- **Data do namoro (contador):** no `script.js`, na linha
  `const inicio = new Date('2025-12-13...')`.
- **Textos e a carta:** estão todos no `index.html`.
- **Figurinhas do mural:** estão na lista `figurinhas` no `script.js` e na pasta `gifs/`.
