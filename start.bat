@echo off
echo Installing dependencies...
call npm install
echo.
echo Starting the e-commerce website...
echo Open your browser and go to: http://localhost:3000
echo.
call npm start
pause
