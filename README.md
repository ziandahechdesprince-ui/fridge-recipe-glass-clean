# Scan & Savor

Act as an expert iOS & Mobile App Developer and UI/UX Designer. 

I want to build a mobile application called "ScanFit". It is an AI-powered anti-food-waste app for the Apple ecosystem.

PROJECT OVERVIEW:

The user takes a photo of their fridge, and the app uses OpenAI's Vision API to identify ingredients and generate 3 healthy recipes.

TECH STACK & UI/UX RULES:

- Use the framework you are built for (React Native/Expo, SwiftUI, or Mobile-first React/Tailwind).

- STRICT DESIGN SYSTEM: 100% Apple iOS aesthetic. Use the "Liquid Glass" (Glassmorphism) effect heavily. This means semi-transparent backgrounds with a strong backdrop-blur (blur-md or blur-lg in Tailwind, or .ultraThinMaterial in SwiftUI).

- Corners should be rounded (radius 24). Use soft drop shadows. The background should be a subtle, elegant mesh gradient.

- Typography: Clean sans-serif (San Francisco style).

CORE FEATURES TO BUILD:

1. Home Screen:

- A beautiful glassmorphism card at the top displaying "Scans restants : 5/5".

- A massive, highly visible primary button in the center with a camera icon saying "Scanner mon frigo".

2. Camera / Upload Action:

- When the user clicks the main button, simulate a camera or file upload action. (Add a placeholder function where the OpenAI API call will happen).

3. Results Screen (Recipe Cards):

- A vertical scrollable list displaying 3 recipes.

- Each recipe must be a beautiful glassmorphism card displaying: The title, preparation time (e.g., "15 min"), difficulty, and a button to "Voir les étapes" (See steps).

4. Paywall / Premium Modal:

- A slide-up modal (sheet) that appears if the user has 0 scans left. 

- It must look extremely premium, highlighting 3 benefits (Unlimited Scans, Custom Recipes, No Ads) and offering two pricing buttons: "2,99€ / semaine" and "29,99€ / an".

INITIAL INSTRUCTIONS:

Please generate the complete boilerplate and the UI for these 3 main screens. Use mock data (dummy recipes) for the Results Screen so I can see the beautiful "Liquid Glass" design immediately. Ensure the code is clean, modular, and ready for me to plug in the OpenAI API later.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://fridge-recipe-glass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/458f6ca2-f6fe-40ae-8045-c4148aa0fdc7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
