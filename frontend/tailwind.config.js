/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#051438', // Deep Blue/Purple from screenshots
                    light: '#4B4880',
                    dark: '#1A1836',
                    gray: '#677597',
                    deep: '#0B0C7D',
                },
                secondary: {
                    DEFAULT: '#F3F4F6', // Light gray background
                },
                status: {
                    processing: '#FEF3C7', // Yellow-100
                    processingText: '#D97706', // Yellow-600
                    notArrived: '#FEE2E2', // Red-100
                    notArrivedText: '#DC2626', // Red-600
                    awaitingVitals: '#E0E7FF', // Indigo-100
                    awaitingVitalsText: '#4F46E5', // Indigo-600
                    awaitingDoctor: '#DBEAFE', // Blue-100
                    awaitingDoctorText: '#2563EB', // Blue-600
                    admitted: '#FFEDD5', // Orange-100
                    admittedText: '#EA580C', // Orange-600
                    transferred: '#F3E8FF', // Purple-100
                    transferredText: '#9333EA', // Purple-600
                    seenDoctor: '#D1FAE5', // Green-100
                    seenDoctorText: '#059669', // Green-600
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
