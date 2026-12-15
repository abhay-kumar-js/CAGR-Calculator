# CAGR Calculator

A modern, responsive CAGR (Compound Annual Growth Rate) Calculator built with React.js and Tailwind CSS. Calculate annualized investment returns by entering your initial investment, final investment value, and investment duration in years or months.

## Live Demo

[View Live Calculator](https://cagrcalculator-alpha.vercel.app/)

## Features

- Calculate Compound Annual Growth Rate (CAGR).
- Supports investment duration in years and months.
- Calculate total investment returns.
- Calculate profit or loss.
- Animated calculation results.
- Smooth animations using GSAP.
- Reset functionality.
- Responsive design for desktop, tablet, and mobile.
- Input validation and error handling.
- Indian Rupee (INR) currency formatting.

## Technologies Used

- React.js – Component-based UI development.
- Vite – Fast development and build tooling.
- Tailwind CSS – Utility-first styling.
- GSAP – Smooth animations.
- JavaScript (ES6+) – Calculation logic and functionality.
- Three.js – Installed for potential future 3D enhancements.

## CAGR Formula

CAGR is calculated using the following formula:

CAGR = [(Ending Value / Beginning Value) ^ (1 / Number of Years) - 1] × 100

### Example

| Parameter | Value |
|---|---:|
| Initial Investment | ₹1,00,000 |
| Final Investment | ₹2,00,000 |
| Duration | 5 Years |
| CAGR | 14.87% |

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd cagr-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

## Project Structure

```text
cagr-calculator/
├── public/
├── src/
│   ├── components/
│   │   ├── AnimatedNumber.jsx
│   │   ├── Calculator.jsx
│   │   ├── CalculatorForm.jsx
│   │   └── ResultCard.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Deployment

This project is deployed using **Vercel**.

To deploy your own version:

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Click Deploy.

## Future Improvements

- Interactive investment growth charts.
- Year-by-year investment breakdown.
- Additional investment calculators.
- Export calculation results as PDF.
- 3D visualizations using Three.js.

## Author

**Abhay Kumar**

Web Developer | React.js | JavaScript | Shopify

---

If you find this project useful, consider giving it a ⭐ on GitHub.
