@echo off
title Portfolio Deniz YALCINKAYA - Serveur Local
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Demarrage du portfolio sur http://127.0.0.1:4173 ...
echo Ne fermez pas cette fenetre tant que vous naviguez sur le site.
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:4173"
call npx.cmd vite preview --port 4173 --host 127.0.0.1
pause
