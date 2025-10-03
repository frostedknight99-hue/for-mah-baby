@echo off
echo.
echo ========================================
echo   Uploading to GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Initializing git...
git init

echo Adding all files...
git add .

echo Creating commit...
git commit -m "Add love messages app with 5 daily messages"

echo Adding remote repository...
git remote add origin https://github.com/frostedknight99-hue/for-mah-baby.git

echo Pushing to GitHub...
git branch -M main
git push -u origin main --force

echo.
echo ========================================
echo   Upload Complete! 
echo ========================================
echo.
echo Your app is now on GitHub!
echo.
echo Next steps:
echo 1. Go to: https://github.com/frostedknight99-hue/for-mah-baby
echo 2. Click Settings (top right)
echo 3. Click "Pages" (left sidebar)
echo 4. Under "Source", select "main" branch
echo 5. Click "Save"
echo 6. Wait 1 minute
echo 7. Your link will be: https://frostedknight99-hue.github.io/for-mah-baby
echo.
pause
