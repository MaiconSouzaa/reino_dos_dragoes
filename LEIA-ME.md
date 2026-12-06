# Reino dos Dragões

Jogo de celular (Android e iPhone) feito em React Native com Expo (SDK 58).

## O que tem no jogo

- **Giro** de 3 rolos (moedas, espadas, martelos, escudos, energia, ovos, dragões), apostas x1 a x5, com vibração
- **Energia** que volta sozinha (1 a cada 2 min), mesmo com o app fechado
- **Vilas**: 5 construções por vila, 6 mundos (Vale Verde, Pico Gelado, Vulcão Rubro, Reino das Nuvens, Cripta Sombria, Ilha de Cristal) e eras infinitas
- **Ataque** a vilas rivais (com escudos) e **saque** no tesouro
- **Rivais atacam você** quando fica um tempo fora; escudos protegem
- **Bichos** (4) com bônus diferentes, que sobem de nível com petiscos
- **Cartas**: 13 cartas em 3 coleções, baú grátis a cada 6 h
- **Dragões**: 6 dragões presos. Cada resgate pede fragmentos de ovo, vitórias contra guardiões e uma chave de moedas. Dragão livre dá +10% de moedas e sai em patrulha juntando tesouro por até 8 h
- **Rotina diária**: bônus de login de 7 dias, 5 missões por dia, roleta grátis a cada 8 h, bolinhas de aviso nas abas
- **Festa do Dragão**: todo sábado e domingo, moedas +50%

## Gerar o app (.apk) sem instalar Android Studio

Você precisa de um computador (Windows, Mac ou Linux) com internet e de uma conta grátis em https://expo.dev

1. Instale o Node.js LTS (versão 22.13 ou mais nova): https://nodejs.org
2. Abra o terminal dentro desta pasta e rode, um por vez:

```
npm install --legacy-peer-deps
npx expo install --fix
npm install -g eas-cli
eas login
eas init
eas build -p android --profile preview
```

3. O build roda nos servidores da Expo (leva uns 15 a 30 minutos na fila grátis). No fim, o terminal mostra um link e um QR code. Abra o link no celular Android, baixe o `.apk` e instale. O Android vai pedir para permitir "instalar de fontes desconhecidas".

O plano grátis da Expo tem um limite mensal de builds com fila de baixa prioridade. Confira o limite atual em https://expo.dev/pricing

## Testar rápido antes de gerar o .apk (opcional)

```
npx expo start
```

Isso só funciona se o app **Expo Go** da sua loja já suportar o SDK 58. Se o Expo Go reclamar de versão, ignore e gere o .apk direto como acima.

## iPhone e lojas

- **iPhone**: `eas build -p ios --profile preview` precisa de conta Apple Developer (US$ 99 por ano)
- **Google Play**: `eas build -p android --profile production` gera o `.aab`. Precisa de conta no Google Play Console (taxa única de US$ 25)

## Antes de publicar

- Troque o ícone e a tela de abertura (`icon` e `splash` no `app.json`)
- Troque `android.package` e `ios.bundleIdentifier` no `app.json` por um identificador seu
- Os desenhos hoje são emojis. Para a loja, vale trocar por artes próprias
- O progresso fica salvo só no celular. Ranking, vilas de amigos de verdade e compras dentro do app precisam de servidor

## Ajustar o equilíbrio

Tudo está em `src/game.ts`: chances do giro (`spinStart`), custo das construções (`BASE` e `cost`), tempo da energia (`REGEN_MS`), dragões (`DRAGONS`), rotina diária (`DAILY`, `STREAK`) e a festa de fim de semana (`eventBoost`).
