# Reino da Sorte Online
Jogo casual em navegador com cena 3D Three.js, economia local e salas multiplayer via Socket.IO.

## Publicar no Render
1. No painel do Render, escolha **New > Blueprint**.
2. Conecte o repositório `MaiconSouzaa/reino_dos_dragoes`.
3. Selecione a branch `reino-da-sorte-online` e o arquivo `reino-da-sorte-online/render.yaml`.
4. O Render criará o serviço e mostrará o endereço público `https://...`.

## APK
A branch inclui um workflow GitHub Actions. Abra Actions > Gerar APK Android > Run workflow. O arquivo `app-debug.apk` aparecerá como artefato `reino-da-sorte-apk`.

O APK é uma versão WebView que carrega o jogo localmente. Para multiplayer, publique o servidor e configure o endereço do servidor no campo Multiplayer dentro do jogo.

Observação: a versão multiplayer atual compartilha presença e avisos de ataques/invasões; progresso e moedas continuam locais no dispositivo.