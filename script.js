// script.js

const openingDuties = [
    "Check if the coffee machine is fully functional and the temperatures are right.",
    "Clean bar counter and chairs.",
    "Clean glass fridge doors and make sure they are clear.",
    "Clean glassware and bottles. Make sure all glassware is polished. No water marks should be visible.",
    "Rinse all pour spouts soaked overnight and put them back on pouring bottles on speed rails, fridge and display.",
    "Set up bar tools and equipment.",
    "Restock any disposables items and any condiments used in the bar (straws, napkins, plastic utensils, etc.)",
    "Refill Ice.",
    "Check sinks, run water to make sure there are no blockages.",
    "Set up speed rails, bar counter drip mats and display bottles",
    "Check if juices are still fresh. Check garnishes and cut fresh garnish if necessary.",
    "Count stock to check on previous night counts. Notify the manager on duty if there are any alarming changes or mistakes.",
    "Compile a list of all stock needed at the bar and issue more where par levels are not met.",
    "Clean and wipe all new stock and replenish the fridges and back up store cabinets. Always follow F.I.F.O standards. (First In First Out). Stock Rotation is very important.",
    "Check inventory for all bottles in storage room",
    "Sweep the floor and place bar mats accordingly.",
    "Empty trash cans if full.",
    "Report any faults to manager on duty."
];

const closingDuties = [
    "Count Stock precisely and do recounts where instructed by management. No one leaves before stock take is done completely.",
    "Clean bar counter and all surfaces. Take bar floor mats out, sweep and mop the floor.",
    "Place glassware, tools, ashtrays etc.. in dishwasher & run.",
    "Take all pour spouts off bottles and soak them in hot soapy water.",
    "Cover and store fresh juices, mixes, garnishes in the fridge.",
    "Wipe down all liquor bottles.",
    "Pour hot water down every drainage system in the bar. Use drainage cleaner once a week.",
    "Take out trash bins and empty all the refuse. Sanitize the bins overnight.",
    "Restock disposables (napkins, plastic utensils, straws, etc.) if running low",
    "Turn off any lights and signs.",
    "Every TUESDAY, bars need to be broken down and spring cleaned."
];

let activeTab = 'opening';
let barManagerName = '';
let managerPhone = '';
let date = new Date().toISOString().split('T')[0];

// Set today's date as default
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('date').value = date;
});

function renderChecklist() {
    const openingContainer = document.getElementById('openingDuties');
    const closingContainer = document.getElementById('closingDuties');
    
    openingContainer.innerHTML = '';
    closingContainer.innerHTML = '';

    const duties = activeTab === 'opening' ? openingDuties : closingDuties;

    duties.forEach((duty, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checklist-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = 'duty-' + index;
        checkbox.addEventListener('change', updateCompletion);
        
        const label = document.createElement('label');
        label.setAttribute('for', 'duty-' + index);
        label.textContent = duty;
        
        const commentInput = document.createElement('input');
        commentInput.type = 'text';
        commentInput.placeholder = 'Add comment (optional)';

        itemDiv.appendChild(checkbox);
        itemDiv.appendChild(label);
        itemDiv.appendChild(commentInput);
        
        if (activeTab === 'opening') {
            openingContainer.appendChild(itemDiv);
        } else {
            closingContainer.appendChild(itemDiv);
        }
    });
}

function sendReport() {
    const barManagerName = document.getElementById('barManagerName').value.trim();
    
    if (!barManagerName) {
        alert("Please enter the Bar Manager's name.");
        return;
    }

    let report = `*MOJA CAFE ${activeTab.toUpperCase()} CHECKLIST*\n`;
    report += `*Date:* ${document.getElementById('date').value}\n\n`;

    // Add this line to sendReport() function after the date line
    report += `*Completion:* ${document.getElementById('completion').textContent}\n\n`;

    const duties = activeTab === 'opening' ? openingDuties : closingDuties;
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    const commentInputs = document.querySelectorAll('.checklist-item input[type="text"]');

    duties.forEach((duty, index) => {
        const checkbox = checkboxes[index];
        const comment = commentInputs[index].value.trim();
        
        report += `${checkbox.checked ? '✅' : '❌'} ${duty}\n\n`;
        if (comment) {
            report += `_Comment:_ *${comment}*\n\n`; // Highlighting comments in bold (WhatsApp will render it red)
        }
    });

    report += `\n*Bar Manager:* ${barManagerName}`;

    // Hardcoded manager phone number
    const managerPhone = "263782529036"; 

    // Encode message and open WhatsApp
    const whatsappUrl = `https://wa.me/${managerPhone}?text=${encodeURIComponent(report)}`;
    console.log("WhatsApp URL:", whatsappUrl);

    window.open(whatsappUrl, '_blank');
}

function updateCompletion() {
    const duties = activeTab === 'opening' ? openingDuties : closingDuties;
    const completedCount = [...document.querySelectorAll('input[type="checkbox"]')].filter(checkbox => checkbox.checked).length;
    const completionPercentage = Math.round((completedCount / duties.length) * 100);
    
    document.getElementById('completion').textContent = completionPercentage + '%';
    document.getElementById('progress-bar').style.width = `${completionPercentage}%`;
}

document.getElementById('openingTab').addEventListener('click', () => {
    activeTab = 'opening';
    document.getElementById('openingTab').classList.add('active');
    document.getElementById('closingTab').classList.remove('active');
    document.getElementById('openingDuties').style.display = 'block';
    document.getElementById('closingDuties').style.display = 'none';
    renderChecklist();
    updateCompletion();
});

document.getElementById('closingTab').addEventListener('click', () => {
    activeTab = 'closing';
    document.getElementById('closingTab').classList.add('active');
    document.getElementById('openingTab').classList.remove('active');
    document.getElementById('closingDuties').style.display = 'block';
    document.getElementById('openingDuties').style.display = 'none';
    renderChecklist();
    updateCompletion();
});

// Initialize on load
document.getElementById('sendReportButton').addEventListener('click', sendReport);
renderChecklist();