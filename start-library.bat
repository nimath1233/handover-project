@echo off
title School Library Management System
color 0B
mode con: cols=65 lines=15

echo ========================================================
echo   📚  SCHOOL LIBRARY MANAGEMENT SYSTEM - LOCAL SERVER 📚
echo ========================================================
echo.
echo   [1/3] Preparing system environment...
echo   [2/3] Starting backend database connections...
echo.

:: Run Node server from the BACKEND folder
cd BACKEND
start /B node server.js

:: Wait for server to connect
timeout /t 3 /nobreak >nul

echo   [3/3] Opening browser window...
start http://localhost:8070

cls
echo ========================================================
echo   📚  SCHOOL LIBRARY MANAGEMENT SYSTEM - LOCAL SERVER 📚
echo ========================================================
echo.
echo    STATUS: Running successfully!
echo    URL:    http://localhost:8070
echo.
echo    ---------------------------------------------------
echo    * DO NOT CLOSE THIS WINDOW WHILE USING THE APP *
echo    * TO STOP THE SYSTEM, SIMPLY CLOSE THIS WINDOW *
echo    ---------------------------------------------------
echo.
pause >nul
