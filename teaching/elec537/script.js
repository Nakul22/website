/**
 * Course Schedule Interactive Functionality
 * Handles expandable lecture details in the course schedule table
 */

document.querySelectorAll('.topic-toggle').forEach(button => {
    const row = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
        row.hidden = !row.hidden;
        button.setAttribute('aria-expanded', String(!row.hidden));
    });
});

/**
 * Apply alternating row colors to lecture rows
 * This runs when the page loads to ensure proper alternating colors
 */
function applyAlternatingColors() {
    const lectureRows = document.querySelectorAll('tbody tr.expandable-row');
    lectureRows.forEach((row, index) => {
        // Remove any existing row color classes
        row.classList.remove('row-even', 'row-odd');
        
        // Apply alternating colors based on lecture number (not DOM position)
        if (index % 2 === 0) {
            row.classList.add('row-even'); // Gray for 1st, 3rd, 5th lecture
        } else {
            row.classList.add('row-odd');  // White for 2nd, 4th, 6th lecture
        }
    });
}

// Apply alternating colors when the page loads
document.addEventListener('DOMContentLoaded', applyAlternatingColors);
