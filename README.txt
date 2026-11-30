QUEENSTYLE 100-DESIGN PRODUCTS PAGE

Copy these files into your existing project folder (Queen_style\Queen_style):
- products.html -> project root
- css\products.css -> existing css folder
- js\products.js -> existing js folder

PowerShell commands (run from the project root after extracting this ZIP):
Copy-Item .\Queenstyle_100_Designs\products.html .\products.html -Force
New-Item -ItemType Directory -Force .\css, .\js | Out-Null
Copy-Item .\Queenstyle_100_Designs\css\products.css .\css\products.css -Force
Copy-Item .\Queenstyle_100_Designs\js\products.js .\js\products.js -Force
Start-Process .\products.html

This is a front-end catalogue with 100 distinct illustrated shoe concepts. The artwork is generated as SVG by JavaScript, not product photography or manufactured-product proof. Product names/prices are demo placeholders. No stock, size selector, cart, payment or order system is connected yet.
