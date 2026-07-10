@echo off
REM Script automatique pour générer l'APK CargoExpress sur Windows
REM Usage: scripts\build-apk.bat

echo ========================================
echo CargoExpress - Generateur d'APK Automatique
echo ========================================
echo.

REM Verifier Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Node.js n'est pas installe
    echo    Telechargez-le sur: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js installe
node -v

REM Verifier npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] npm n'est pas installe
    pause
    exit /b 1
)

echo [OK] npm installe
npm -v
echo.

REM Installer les dependances si necessaire
if not exist "node_modules\" (
    echo Installation des dependances...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERREUR] Erreur lors de l'installation des dependances
        pause
        exit /b 1
    )
    echo [OK] Dependances installees
)

REM Installer Capacitor
echo.
echo Installation de Capacitor...
call npm install @capacitor/core @capacitor/cli @capacitor/android --save

REM Backup et modification de next.config.mjs
echo.
echo Configuration de Next.js pour mobile...
copy next.config.mjs next.config.mjs.backup >nul

REM Creer le nouveau fichier de config
(
echo /** @type {import^('next'^).NextConfig} */
echo const nextConfig = {
echo   typescript: {
echo     ignoreBuildErrors: true,
echo   },
echo   images: {
echo     unoptimized: true,
echo   },
echo   output: 'export',
echo   trailingSlash: true,
echo }
echo.
echo export default nextConfig
) > next.config.mjs

echo [OK] Configuration mise a jour

REM Build l'application
echo.
echo Build de l'application Next.js...
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Erreur lors du build
    move /Y next.config.mjs.backup next.config.mjs >nul
    pause
    exit /b 1
)

echo [OK] Build termine

REM Initialiser Capacitor si necessaire
if not exist "capacitor.config.ts" (
    echo.
    echo Initialisation de Capacitor...
    call npx cap init CargoExpress com.cargoexpress.app --web-dir=out
    echo [OK] Capacitor initialise
)

REM Ajouter la plateforme Android si necessaire
if not exist "android\" (
    echo.
    echo Ajout de la plateforme Android...
    call npx cap add android
    echo [OK] Plateforme Android ajoutee
)

REM Synchroniser les fichiers
echo.
echo Synchronisation avec Android...
call npx cap sync

if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Erreur lors de la synchronisation
    pause
    exit /b 1
)

echo [OK] Synchronisation terminee

REM Restaurer le fichier original
move /Y next.config.mjs.backup next.config.mjs >nul

echo.
echo ========================================
echo PREPARATION TERMINEE !
echo ========================================
echo.
echo PROCHAINES ETAPES :
echo.
echo 1. Ouvrir Android Studio :
echo    npm run android:open
echo.
echo 2. Dans Android Studio :
echo    - Attendez que Gradle Sync se termine
echo    - Menu: Build ^> Build Bundle^(s^) / APK^(s^) ^> Build APK^(s^)
echo    - Attendez la compilation ^(2-5 minutes^)
echo.
echo 3. L'APK sera dans :
echo    android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo 4. Transferez l'APK sur votre telephone et installez-la !
echo.
echo Pour plus d'aide, consultez: GUIDE_APK_DETAILLE.md
echo.
pause
