let numCols = 0;
let numRows = 0;
let seatingChart = [];
let namesList = [];

function updateChartSize() {
    const cols = parseInt(document.getElementById("cols").value);
    const numPeople = namesList.length;
    const rows = numPeople > 0 ? Math.ceil(numPeople / cols) : 0;
    numCols = isNaN(cols) ? 0 : cols;
    numRows = rows;

    const seatingChartDiv = document.getElementById("seating-chart");
    seatingChartDiv.style.gridTemplateColumns = `repeat(${numCols}, minmax(3rem, 1fr))`;
    seatingChartDiv.style.gridTemplateRows = `repeat(${numRows}, minmax(3rem, 1fr))`;

    seatingChart = reshapeArray(namesList, numRows, numCols);
    updateChart(seatingChart);
}


/**
 * Reshape a one-dimensional array into a two-dimensional array with the specified number of rows and columns.
 * If the original array has fewer elements than rows * cols, the remaining cells will be filled with empty strings.
 *
 * @param {Array} arr - The original one-dimensional array to reshape.
 * @param {number} rows - The number of rows in the reshaped array.
 * @param {number} cols - The number of columns in the reshaped array.
 * @returns {Array} A two-dimensional array with the specified number of rows and columns.
 */
function reshapeArray(arr, rows, cols) {
    const reshaped = [];
    for (let i = 0; i < rows; i++) {
        reshaped[i] = [];
        for (let j = 0; j < cols; j++) {
            // Get the index of the next element in the original 
            // one-dimensional array based on the current row and column
            const nextElementIndex = i * cols + j;
            // Fallback to empty strings if the original array has fewer elements than the number of rows * cols
            reshaped[i][j] = nextElementIndex < arr.length ? arr[nextElementIndex] : "";
        }
    }
    return reshaped;
}


function updateChart(newSeatingChart) {
    const seatingChartDiv = document.getElementById("seating-chart");
    seatingChartDiv.innerHTML = ""; // Clear previous chart
    for (let i = 0; i < newSeatingChart.length; i++) {
        for (let j = 0; j < newSeatingChart[i].length; j++) {
            const seatDiv = document.createElement("div");
            seatDiv.className = "seat";
            seatDiv.textContent = newSeatingChart[i][j];
            seatingChartDiv.appendChild(seatDiv);
        }
    }
}


// Fisher-Yates shuffle algorithm.
function shuffleArray(array) {
    const shuffled = [...array]; // Create a copy of the original array to avoid modifying it
    // Iterate backwards through the array
    for (let i = shuffled.length - 1; i > 0; i--) {
        // Generate a random index from 0 to i
        const j = Math.floor(Math.random() * (i + 1));
        // Swap elements at indices i and j
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}


function generateSeatingChart() {
    // Get list of names from textarea, split by new lines, and filter out empty names
    const rawNames = document.getElementById("names-list").value;
    namesList = rawNames.split("\n").filter(name => name.trim() !== "");
    // Read chart size from input fields
    updateChartSize();
    shuffledNames = shuffleArray(namesList);
    chart = reshapeArray(shuffledNames, numRows, numCols);
    updateChart(chart);
}