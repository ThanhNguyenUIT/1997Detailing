@echo off
title Day code len GitHub - 1997Detailing
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 goto :nogit

if not exist .git call git init

rem Co dinh tai khoan cho RIENG repo nay, khong dung tai khoan Git khac tren may
call git config user.name "ThanhNguyenUIT"
call git config user.email "ThanhNguyenUIT@users.noreply.github.com"
call git config credential.https://github.com.useHttpPath true

echo Dang luu thay doi...
call git add -A
call git commit -m "Website 1997 Detailing & Accessories (Next.js toi uu)"
call git branch -M main

git remote remove origin >nul 2>nul
call git remote add origin https://ThanhNguyenUIT@github.com/ThanhNguyenUIT/1997Detailing.git

echo.
echo Dang day len GitHub. Neu co cua so dang nhap GitHub hien ra, hay dang nhap DUNG tai khoan ThanhNguyenUIT.
call git push -u origin main
if not errorlevel 1 goto :ok

echo Repo tren GitHub da co san file, dang gop lai roi day len lan nua...
call git pull origin main --allow-unrelated-histories --no-edit -X ours
if errorlevel 1 goto :err
call git push -u origin main
if errorlevel 1 goto :err

:ok
echo.
echo ================================================
echo   XONG! Xem tai: https://github.com/ThanhNguyenUIT/1997Detailing
echo ================================================
start https://github.com/ThanhNguyenUIT/1997Detailing
pause
goto :eof

:nogit
echo May chua cai Git. Trang tai Git se mo ra, cai xong roi bam dup lai file nay.
start https://git-scm.com/download/win
pause
goto :eof

:err
echo.
echo Co loi xay ra. Hay chup man hinh cua so nay gui cho Claude nhe.
pause
