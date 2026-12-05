@echo off
chcp 65001 >nul
title Gerar APK do Reino dos Dragoes
echo.
echo === Passo 1 de 5: instalando o jogo ===
call npm install --legacy-peer-deps
if errorlevel 1 goto erro
echo.
echo === Passo 2 de 5: ajustando as versoes ===
call npx expo install --fix
if errorlevel 1 goto erro
echo.
echo === Passo 3 de 5: instalando a ferramenta de build ===
call npm install -g eas-cli
if errorlevel 1 goto erro
echo.
echo === Passo 4 de 5: entrar na sua conta Expo (digite seu email e senha) ===
call eas login
if errorlevel 1 goto erro
call eas init
if errorlevel 1 goto erro
echo.
echo === Passo 5 de 5: gerando o APK na nuvem (15 a 30 minutos) ===
call eas build -p android --profile preview
if errorlevel 1 goto erro
echo.
echo PRONTO! Abra o link que apareceu acima no celular Android para baixar o APK.
pause
exit /b 0
:erro
echo.
echo DEU ERRO. Copie a mensagem vermelha acima e mande para o Claude.
pause
exit /b 1
