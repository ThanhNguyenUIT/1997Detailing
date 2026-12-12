@echo off
title 1997 Detailing - Website
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto :nonode

if exist node_modules goto :build
echo Dang cai thu vien lan dau, vui long doi 1-3 phut...
call npm install
if errorlevel 1 goto :err

:build
echo.
echo Dang dong goi ban toi uu cua website...
call npm run build
if errorlevel 1 goto :err

echo.
echo ================================================
echo   Website dang chay tai: http://localhost:3000
echo   Dong cua so nay de tat website.
echo ================================================
start "" cmd /c "timeout /t 5 >nul & start http://localhost:3000"
call npm run start
goto :eof

:nonode
echo May chua cai Node.js. Trang tai Node.js se mo ra,
echo hay tai ban LTS, cai dat xong roi bam dup lai file nay.
start https://nodejs.org
pause
goto :eof

:err
echo.
echo Co loi xay ra. Hay chup man hinh cua so nay gui cho Claude nhe.
pause
