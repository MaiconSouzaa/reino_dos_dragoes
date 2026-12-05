#!/usr/bin/env bash
# Gera o APK do Reino dos Dragões na nuvem (Mac ou Linux). Use: bash gerar-apk.sh
set -e
trap 'echo; echo "DEU ERRO. Copie a mensagem acima e mande para o Claude."' ERR

echo "=== Passo 1 de 5: instalando o jogo ==="
npm install --legacy-peer-deps
echo "=== Passo 2 de 5: ajustando as versões ==="
npx expo install --fix
echo "=== Passo 3 de 5: instalando a ferramenta de build ==="
npm install -g eas-cli
echo "=== Passo 4 de 5: entrar na sua conta Expo ==="
eas login
eas init
echo "=== Passo 5 de 5: gerando o APK na nuvem (15 a 30 minutos) ==="
eas build -p android --profile preview
echo "PRONTO! Abra o link acima no celular Android para baixar o APK."
