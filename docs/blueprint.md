# **App Name**: NutriSafe AI

## Core Features:

- Secure User Accounts & Health Profiles: Users can register, log in (email/password, Google), and securely manage their health conditions (e.g., diabetes, allergies) and dietary preferences for personalized analysis. Health data is stored in Firestore.
- AI Food Label Scanner: Utilize AI-powered OCR (e.g., Google ML Kit/Vision API) via the camera to scan packaged food labels and accurately extract ingredients lists and nutritional information.
- Personalized Food Safety Analysis: An AI tool that processes scanned food data against a user's detailed health profile (conditions, allergies) to generate a personalized safety verdict (safe, moderate, not recommended) with clear, actionable explanations.
- Interactive Result Screen: Display analysis results with a color-coded safety status (Green, Yellow, Red), highlighting key warnings and nutritional data for immediate and easy interpretation after a scan.
- Scan History Log: Maintain a personalized, browsable history of all previously scanned food items, allowing users to revisit past analyses and detailed explanations.
- User Settings & Preferences: Provide a dedicated section for users to easily modify their registered health conditions, manage account settings, and control privacy preferences.

## Style Guidelines:

- Primary color: A clear, authoritative blue (#269ED9) that evokes trust and precision.
- Background color: An airy, subtle blue-gray (#F0F3F5) providing a clean and minimal canvas.
- Accent color: A deep, sophisticated violet-blue (#3014B8) for calls to action and emphasis, creating strong visual contrast.
- Headline and body font: 'Inter', a grotesque sans-serif for its modern, neutral, and highly readable characteristics, suitable for precise information delivery in a health application.
- Clean, vector-based icons that clearly represent health, food safety, and user actions. Implement a universally recognized green/yellow/red color system for instant safety status visual cues.
- Prioritize a prominent, centrally located scan button on the home screen to facilitate a 'one-tap scan' experience. Utilize clean, card-based UI elements for results and history to ensure readability and clear information hierarchy.
- Incorporates subtle and smooth transitions for screen navigation, responsive feedback upon successful scans, and data loading states, contributing to an overall fluid and polished user experience.