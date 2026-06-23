export const generateCode = () => {
    const n = 5; // Changed to generate a five-digit code
    const fiveDigitRandomNumber =
        Math.floor(Math.random() * (9 * Math.pow(10, n - 1))) + Math.pow(10, n - 1); // Updated calculation for a five-digit number
    return fiveDigitRandomNumber;
};