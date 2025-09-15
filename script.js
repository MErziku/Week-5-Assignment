// script.js
// ===== PART 1: VARIABLES AND CONDITIONALS =====
// DOM elements
const eligibilityBtn = document.getElementById('eligibilityBtn');
const eligibilityOutput = document.getElementById('eligibilityOutput');

// Event listener for eligibility check
eligibilityBtn.addEventListener('click', checkEligibility);

function checkEligibility() {
    // Variable declaration
    const age = parseInt(document.getElementById('ageInput').value);
    let message;
    
    // Conditional statements
    if (isNaN(age)) {
        message = "Please enter a valid age.";
    } else if (age < 18) {
        message = `At ${age} years old, you are not eligible for research participation.`;
    } else if (age >= 18 && age <= 65) {
        message = `At ${age} years old, you are eligible for research participation.`;
    } else {
        message = `At ${age} years old, you may be eligible with additional screening.`;
    }
    
    // DOM interaction
    eligibilityOutput.textContent = message;
}

// ===== PART 2: CUSTOM FUNCTIONS =====
// DOM elements
const bmiBtn = document.getElementById('bmiBtn');
const bmiOutput = document.getElementById('bmiOutput');

// Event listener for BMI calculation
bmiBtn.addEventListener('click', calculateBMI);

// Function to calculate BMI
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weightInput').value);
    const height = parseFloat(document.getElementById('heightInput').value) / 100; // convert cm to m
    
    if (isNaN(weight) || isNaN(height) || height === 0) {
        bmiOutput.textContent = "Please enter valid weight and height.";
        return;
    }
    
    const bmi = calculateBMIValue(weight, height);
    const category = categorizeBMI(bmi);
    
    bmiOutput.innerHTML = 
        `Your BMI: <strong>${bmi.toFixed(1)}</strong><br>Category: <strong>${category}</strong>`;
}

// Helper function 1: Calculate BMI value
function calculateBMIValue(weight, height) {
    return weight / (height * height);
}

// Helper function 2: Categorize BMI
function categorizeBMI(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
}

// ===== PART 3: LOOP EXAMPLES =====
// DOM elements
const tableBtn = document.getElementById('tableBtn');
const tableOutput = document.getElementById('tableOutput');

// Event listener for multiplication table
tableBtn.addEventListener('click', generateTable);

// Example 1: For loop to generate multiplication table
function generateTable() {
    const number = parseInt(document.getElementById('numberInput').value);
    
    if (isNaN(number)) {
        tableOutput.textContent = "Please enter a valid number.";
        return;
    }
    
    let tableHTML = `<h4>Multiplication Table for ${number}</h4>`;
    
    // For loop example
    for (let i = 1; i <= 10; i++) {
        tableHTML += `${number} × ${i} = ${number * i}<br>`;
    }
    
    tableOutput.innerHTML = tableHTML;
}

// Example 2: While loop (not displayed in UI but included in code)
function demonstrateWhileLoop() {
    let count = 1;
    let result = "While loop counting: ";
    
    // While loop example
    while (count <= 5) {
        result += count + " ";
        count++;
    }
    
    console.log(result); // Output to console instead of UI
}

// Call the while loop example
demonstrateWhileLoop();

// ===== PART 4: DOM INTERACTIONS =====
// DOM elements
const themeBtn = document.getElementById('themeBtn');
const clickBtn = document.getElementById('clickBtn');
const clickCountElement = document.getElementById('clickCount');

// Event listeners for DOM interactions
themeBtn.addEventListener('click', changeTheme);
clickBtn.addEventListener('click', incrementCounter);

// Example 1: Change theme color
function changeTheme() {
    const theme = document.getElementById('themeSelector').value;
    const demoSection = document.querySelector('.demo-section');
    
    // Remove existing theme classes
    demoSection.classList.remove('theme-dark', 'theme-light', 'theme-blue');
    
    // Apply selected theme
    if (theme !== 'default') {
        demoSection.classList.add(`theme-${theme}`);
    }
    
    // Show notification
    alert(`Theme changed to ${theme} mode!`);
}

// Example 2: Click counter
let clickCount = 0;
function incrementCounter() {
    clickCount++;
    clickCountElement.textContent = clickCount;
    
    // Change button text randomly for visual feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = "Clicked!";
    
    setTimeout(() => {
        button.textContent = originalText;
    }, 300);
}

// Example 3: Dynamic content update (not displayed in UI but included in code)
function updateDynamicContent() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    // Create element if it doesn't exist
    if (!document.getElementById('dynamicTime')) {
        const timeElement = document.createElement('p');
        timeElement.id = 'dynamicTime';
        timeElement.style.textAlign = 'center';
        timeElement.style.marginTop = '20px';
        document.querySelector('footer .container').appendChild(timeElement);
    }
    
    // Update content
    document.getElementById('dynamicTime').textContent = 
        `Page last updated: ${timeString}`;
}

// Update time every second
setInterval(updateDynamicContent, 1000);
updateDynamicContent(); // Initial call