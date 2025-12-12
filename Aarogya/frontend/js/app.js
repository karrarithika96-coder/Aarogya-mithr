// App.js - Global functions and data

// Sample hospital data
const hospitals = [
    {
        name: "Government General Hospital",
        type: "Government",
        distance: "2.5 km",
        address: "123 Main Street, City"
    },
    {
        name: "City Primary Health Centre",
        type: "PHC",
        distance: "1.8 km",
        address: "456 Health Road, City"
    },
    {
        name: "Apollo Hospital",
        type: "Private",
        distance: "5.2 km",
        address: "789 Medical Avenue, City"
    },
    {
        name: "Community Health Centre",
        type: "PHC",
        distance: "3.7 km",
        address: "321 Community Lane, City"
    },
    {
        name: "District Hospital",
        type: "Government",
        distance: "8.1 km",
        address: "654 District Road, City"
    },
    {
        name: "Max Healthcare",
        type: "Private",
        distance: "6.5 km",
        address: "987 Care Boulevard, City"
    }
];

// Sample government schemes data
const schemes = [
    {
        name: "Aarogyasri",
        description: "A comprehensive health insurance scheme providing coverage for major surgeries and treatments.",
        eligibility: [
            "Below Poverty Line (BPL) families",
            "White ration card holders",
            "Annual family income less than ₹2.5 lakhs"
        ],
        documents: [
            "Aadhaar card",
            "Ration card",
            "Income certificate",
            "Family photo"
        ],
        howToApply: "Visit your nearest MeeSeva center or apply online through the Aarogyasri portal. Fill the application form and submit required documents."
    },
    {
        name: "Ayushman Bharat",
        description: "Pradhan Mantri Jan Arogya Yojana (PM-JAY) provides health coverage of ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
        eligibility: [
            "Families listed in SECC database",
            "Rural and urban poor families",
            "No age limit or family size restrictions"
        ],
        documents: [
            "Aadhaar card",
            "Ration card or any family ID",
            "Mobile number"
        ],
        howToApply: "Check eligibility on the PM-JAY website. Visit an empaneled hospital with your Aadhaar card to avail benefits. No separate enrollment needed if eligible."
    },
    {
        name: "Free PHC Services",
        description: "Primary Health Centres provide free basic healthcare services including consultations, vaccinations, and essential medicines.",
        eligibility: [
            "All citizens",
            "No income restrictions",
            "Available at all government PHCs"
        ],
        documents: [
            "Aadhaar card (optional)",
            "Any ID proof"
        ],
        howToApply: "Visit your nearest Primary Health Centre. Services are available on a walk-in basis. No prior registration required for basic services."
    },
    {
        name: "Amma Odi",
        description: "A state health scheme providing free medical services and medicines at government hospitals.",
        eligibility: [
            "All residents of the state",
            "No income restrictions"
        ],
        documents: [
            "Aadhaar card",
            "Residence proof"
        ],
        howToApply: "Visit any government hospital or PHC. Present your Aadhaar card to avail free services and medicines."
    }
];

// Sample health records
let healthRecords = [
    {
        id: 1,
        name: "Blood Test Report",
        date: "2024-01-15",
        type: "Lab Report"
    },
    {
        id: 2,
        name: "X-Ray Chest",
        date: "2024-02-20",
        type: "Scan Report"
    },
    {
        id: 3,
        name: "Prescription - Dr. Kumar",
        date: "2024-03-10",
        type: "Prescription"
    }
];

// Load hospitals on hospitals page
function loadHospitals() {
    const hospitalList = document.getElementById('hospitalList');
    if (!hospitalList) return;

    hospitalList.innerHTML = '';
    hospitals.forEach(hospital => {
        const card = document.createElement('div');
        card.className = 'hospital-card';
        card.innerHTML = `
            <h3>${hospital.name}</h3>
            <span class="hospital-type">${hospital.type}</span>
            <p class="hospital-distance">📍 ${hospital.distance} away</p>
            <p style="color: #666; margin-top: 0.5rem; font-size: 0.9rem;">${hospital.address}</p>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="viewHospitalLocation('${hospital.name}')">View Location</button>
        `;
        hospitalList.appendChild(card);
    });
}

// Filter hospitals
function filterHospitals() {
    const searchTerm = document.getElementById('hospitalSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.hospital-card');
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function viewHospitalLocation(hospitalName) {
    alert(`Map location for ${hospitalName} would be displayed here. In a real app, this would show the hospital on a map.`);
}

// Load schemes on schemes page
function loadSchemes() {
    const schemesList = document.getElementById('schemesList');
    if (!schemesList) return;

    schemesList.innerHTML = '';
    schemes.forEach(scheme => {
        const card = document.createElement('div');
        card.className = 'scheme-card';
        card.innerHTML = `
            <h3>${scheme.name}</h3>
            <div class="scheme-section">
                <p>${scheme.description}</p>
            </div>
            <div class="scheme-section">
                <h4>Eligibility</h4>
                <ul>
                    ${scheme.eligibility.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="scheme-section">
                <h4>Required Documents</h4>
                <ul>
                    ${scheme.documents.map(doc => `<li>${doc}</li>`).join('')}
                </ul>
            </div>
            <div class="scheme-section">
                <h4>How to Apply</h4>
                <p>${scheme.howToApply}</p>
            </div>
        `;
        schemesList.appendChild(card);
    });
}

// Load health records
function loadHealthRecords() {
    const recordsList = document.getElementById('recordsList');
    if (!recordsList) return;

    // Load from localStorage if available
    const savedRecords = localStorage.getItem('healthRecords');
    if (savedRecords) {
        healthRecords = JSON.parse(savedRecords);
    }

    recordsList.innerHTML = '';
    if (healthRecords.length === 0) {
        recordsList.innerHTML = '<div class="card text-center"><p>No health records yet. Upload your first record!</p></div>';
        return;
    }

    healthRecords.forEach(record => {
        const item = document.createElement('div');
        item.className = 'record-item';
        item.innerHTML = `
            <div class="record-info">
                <h4>${record.name}</h4>
                <p>${record.type} • ${formatDate(record.date)}</p>
            </div>
            <button class="delete-btn" onclick="deleteRecord(${record.id})">🗑️ Delete</button>
        `;
        recordsList.appendChild(item);
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // In a real app, this would upload to a server
    // For now, we'll just add it to the list
    const newRecord = {
        id: Date.now(),
        name: file.name,
        date: new Date().toISOString().split('T')[0],
        type: getFileType(file.name)
    };

    healthRecords.push(newRecord);
    localStorage.setItem('healthRecords', JSON.stringify(healthRecords));
    loadHealthRecords();
    
    alert(`File "${file.name}" uploaded successfully! (UI only - no actual upload)`);
    event.target.value = ''; // Reset input
}

function getFileType(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png'].includes(ext)) return 'Image';
    if (ext === 'pdf') return 'PDF Document';
    return 'Document';
}

function deleteRecord(id) {
    if (confirm('Are you sure you want to delete this record?')) {
        healthRecords = healthRecords.filter(record => record.id !== id);
        localStorage.setItem('healthRecords', JSON.stringify(healthRecords));
        loadHealthRecords();
    }
}

// Symptom checker functions
function updateSeverityValue(value) {
    document.getElementById('severityValue').textContent = value;
}

function clearForm() {
    document.getElementById('symptomForm').reset();
    document.getElementById('severityValue').textContent = '5';
    document.getElementById('resultContainer').classList.add('hidden');
}

function clearResults() {
    document.getElementById('resultContainer').classList.add('hidden');
    clearForm();
}

function handleSymptomSubmit(event) {
    event.preventDefault();
    
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const symptoms = document.getElementById('symptoms').value;
    const duration = document.getElementById('duration').value;
    const severity = parseInt(document.getElementById('severity').value);

    // Simple symptom analysis (in a real app, this would use AI/ML)
    const analysis = analyzeSymptoms(symptoms, age, severity, duration);
    
    // Display results
    document.getElementById('possibleIssue').textContent = analysis.possibleIssue;
    
    const suggestionsList = document.getElementById('suggestions');
    suggestionsList.innerHTML = '';
    analysis.suggestions.forEach(suggestion => {
        const li = document.createElement('li');
        li.textContent = suggestion;
        suggestionsList.appendChild(li);
    });
    
    document.getElementById('doctorAdvice').textContent = analysis.doctorAdvice;
    
    document.getElementById('resultContainer').classList.remove('hidden');
    document.getElementById('resultContainer').scrollIntoView({ behavior: 'smooth' });
}

function analyzeSymptoms(symptoms, age, severity, duration) {
    const symptomsLower = symptoms.toLowerCase();
    let possibleIssue = '';
    let suggestions = [];
    let doctorAdvice = '';

    // Simple rule-based analysis
    if (symptomsLower.includes('fever') && symptomsLower.includes('cough')) {
        possibleIssue = 'Possible viral infection or flu';
        suggestions = [
            'Rest and stay hydrated',
            'Take paracetamol for fever (as per dosage instructions)',
            'Gargle with warm salt water',
            'Monitor temperature regularly'
        ];
        if (severity >= 7 || duration === 'weeks') {
            doctorAdvice = 'Please consult a doctor immediately as symptoms are severe or persistent.';
        } else {
            doctorAdvice = 'If symptoms persist for more than 3-5 days or worsen, consult a healthcare provider.';
        }
    } else if (symptomsLower.includes('headache')) {
        possibleIssue = 'Headache';
        suggestions = [
            'Rest in a quiet, dark room',
            'Apply a cold or warm compress to your forehead',
            'Stay hydrated',
            'Consider over-the-counter pain relief if needed'
        ];
        if (severity >= 8) {
            doctorAdvice = 'Severe headaches require medical attention. Please see a doctor, especially if accompanied by vision changes or nausea.';
        } else {
            doctorAdvice = 'If headaches are frequent or interfere with daily activities, consult a healthcare provider.';
        }
    } else if (symptomsLower.includes('stomach') || symptomsLower.includes('nausea') || symptomsLower.includes('vomit')) {
        possibleIssue = 'Gastrointestinal issue';
        suggestions = [
            'Stay hydrated with clear fluids',
            'Avoid spicy, fatty, or heavy foods',
            'Eat small, frequent meals',
            'Rest and avoid strenuous activities'
        ];
        if (severity >= 7) {
            doctorAdvice = 'Severe stomach issues require immediate medical attention. Please consult a doctor.';
        } else {
            doctorAdvice = 'If symptoms persist for more than 24-48 hours or worsen, see a healthcare provider.';
        }
    } else if (symptomsLower.includes('chest') || symptomsLower.includes('breath')) {
        possibleIssue = 'Respiratory or cardiac concern';
        suggestions = [
            'Rest and avoid exertion',
            'Sit upright if having breathing difficulty',
            'Stay calm and monitor symptoms'
        ];
        doctorAdvice = 'Chest pain or breathing difficulties require immediate medical attention. Please visit an emergency room or call emergency services.';
    } else {
        possibleIssue = 'General health concern';
        suggestions = [
            'Rest and stay hydrated',
            'Monitor your symptoms',
            'Avoid activities that worsen symptoms',
            'Take note of any pattern or triggers'
        ];
        if (severity >= 7) {
            doctorAdvice = 'Given the severity of your symptoms, please consult a healthcare provider for proper evaluation.';
        } else if (duration === 'weeks') {
            doctorAdvice = 'Since symptoms have persisted for more than a week, it is advisable to see a doctor.';
        } else {
            doctorAdvice = 'If symptoms persist, worsen, or you have concerns, please consult a healthcare provider.';
        }
    }

    // Age-specific advice
    if (age < 18 || age > 65) {
        doctorAdvice += ' Given your age, it is especially important to consult a healthcare provider for proper evaluation.';
    }

    return {
        possibleIssue,
        suggestions,
        doctorAdvice
    };
}

