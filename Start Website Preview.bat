@echo off
title Website Preview - keep this window open
cd /d "%~dp0"
echo.
echo  Starting your website preview...
echo  Keep this window open while you browse the site.
echo  Close this window to stop the preview.
echo.
start /b cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:5173"
npm run dev
