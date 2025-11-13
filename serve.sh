#!/bin/bash

# Simple server starter for isthisadialog.com
# Handles the CORS issue for ES modules

echo "🚀 Starting local server for isthisadialog.com..."
echo "📁 This is required for the modular version (index.html) due to CORS restrictions"
echo "💡 Alternative: Open isthisadialog.html directly for the single-file version"
echo ""

# Try different server options
if command -v python3 &> /dev/null; then
    echo "✅ Starting Python server on http://localhost:8000"
    python3 -m http.server 8000
elif command -v php &> /dev/null; then
    echo "✅ Starting PHP server on http://localhost:8000"
    php -S localhost:8000
elif command -v npx &> /dev/null; then
    echo "✅ Starting Node.js serve on http://localhost:3000"
    npx serve . -p 3000
else
    echo "❌ No suitable server found. Please install Python 3, PHP, or Node.js"
    echo "💡 Or simply open isthisadialog.html directly in your browser"
fi