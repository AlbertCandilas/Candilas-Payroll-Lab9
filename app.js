// 1. Select DOM elements
const payrollForm = document.getElementById('payrollForm');
const payrollTbody = document.getElementById('payrollTbody');
const clearAllBtn = document.getElementById('clearAllBtn');
const resetBtn = document.getElementById('resetBtn');

// Summary elements
const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumDed = document.getElementById('sumDed');
const sumNet = document.getElementById('sumNet');

// 2. Data State
let payrollData = [];

// 3. Main Event Listener: Form Submit
payrollForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get input values
    const name = document.getElementById('empName').value;
    const hours = parseFloat(document.getElementById('hours').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const taxRate = parseFloat(document.getElementById('tax').value);
    const otherDed = parseFloat(document.getElementById('otherDed').value);

    // Calculations
    const grossPay = hours * rate;
    const taxAmount = grossPay * (taxRate / 100);
    const netPay = grossPay - taxAmount - otherDed;

    // Create entry object
    const entry = {
        id: Date.now(),
        name,
        hours,
        rate,
        grossPay,
        taxAmount,
        otherDed,
        netPay
    };

    // Add to state and update UI
    payrollData.push(entry);
    updateUI();
    payrollForm.reset();
});

// 4. Update the Table and Summary
function updateUI() {
    // Clear current table rows
    payrollTbody.innerHTML = '';

    let totalGross = 0;
    let totalDed = 0;
    let totalNet = 0;

    payrollData.forEach((item, index) => {
        totalGross += item.grossPay;
        totalDed += (item.taxAmount + item.otherDed);
        totalNet += item.netPay;

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>**${item.name}**</td>
                <td>${item.hours.toFixed(2)}</td>
                <td>${item.rate.toFixed(2)}</td>
                <td>₱${item.grossPay.toLocaleString()}</td>
                <td>₱${item.taxAmount.toLocaleString()}</td>
                <td>₱${item.otherDed.toLocaleString()}</td>
                <td>**₱${item.netPay.toLocaleString()}**</td>
                <td>
                    <button class="btn-delete" onclick="deleteEntry(${item.id})">Delete</button>
                </td>
            </tr>
        `;
        payrollTbody.insertAdjacentHTML('beforeend', row);
    });

    // Update Summary Cards
    sumEmployees.textContent = payrollData.length;
    sumGross.textContent = `₱${totalGross.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumDed.textContent = `₱${totalDed.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumNet.textContent = `₱${totalNet.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
}

// 5. Delete Functionality
window.deleteEntry = (id) => {
    payrollData = payrollData.filter(item => item.id !== id);
    updateUI();
};

// 6. Clear All
clearAllBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to clear all payroll records?")) {
        payrollData = [];
        updateUI();
    }
});

// 7. Reset Form manually
resetBtn.addEventListener('click', () => {
    payrollForm.reset();
});