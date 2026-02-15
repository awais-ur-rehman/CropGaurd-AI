# CropGuard AI 🌾

**AI-powered crop disease detection for smallholder farmers. Works offline.**

CropGuard AI is a Progressive Web App (PWA) designed to help farmers in developing countries detect crop diseases using deep learning directly on their smartphones. It runs entirely client-side using ONNX Runtime Web, ensuring functionality even without an internet connection.

![CropGuard Header](public/icons/cropGuard.png) 

## 🚀 Key Features

-   **Offline-First:** Works without internet after the initial load.
-   **Client-Side AI:** Uses `onnxruntime-web` (WASM) to run a 20MB EfficientNet-B0 model directly in the browser. No server costs, low latency.
-   **16 Classes Detected:** Identifies diseases for Potato, Tomato, and Bell Pepper (plus healthy states).
-   **Region-Specific Remedies:** Provides tailored organic treatment recommendations based on the user's region (South Asia, Sub-Saharan Africa, etc.).
-   **Scan History:** Saves past scans and results locally using IndexedDB.
-   **PWA:** Installable as a native-like app on Android and iOS.

## 🛠 Tech Stack

-   **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **AI Inference:** [ONNX Runtime Web](https://onnxruntime.ai/docs/execution-providers/webassembly-execution-provider.html)
-   **State Management:** React Hooks
-   **Local Database:** IndexedDB (via custom hooks)
-   **Icons:** Lucide React

## 📦 Installation & Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/awais-ur-rehman/CropGaurd-AI.git
    cd CropGaurd-AI
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Navigate to [http://localhost:3000](http://localhost:3000)

## ☁️ Deployment on Vercel

This project is optimized for deployment on Vercel.

1.  Push your code to a GitHub repository.
2.  Import the project in Vercel.
3.  **Build Settings:**
    -   Framework Preset: **Next.js**
    -   Build Command: `npm run build` (This includes the `copy-ort-wasm` script to ensure ONNX files are present).
    -   Output Directory: `.next`

> **Note:** The `package.json` includes a custom build script (`npm run copy-ort-wasm && next build`) to automatically copy the required `onnxruntime-web` WASM text files (`.mjs`) to the `public/` directory during the build process. This is critical for the AI model to load correctly.

## 📱 PWA Features

To test PWA features locally:
1.  Run `npm run build` to generate the service worker.
2.  Run `npm start` to serve the production build.
3.  Open in Chrome and look for the "Install" icon in the address bar.

## 📄 License

This project is open-source and available under the content of the repository.

---

**Developed with ❤️ for Farmers**
