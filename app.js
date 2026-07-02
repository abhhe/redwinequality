// Model Parameters from training on winequality-red-dirty.csv
const MODEL = {
    intercept: 25.614680844320507,
    coefficients: {
        fixed_acidity: 0.029727501757765975,
        volatile_acidity: -1.0553590455769752,
        citric_acid: -0.1283915085386471,
        residual_sugar: 0.0053465953638508965,
        chlorides: -1.4308302760810636,
        free_so2: 0.0037398243548797394,
        total_so2: -0.0030152984238378533,
        density: -21.923561856889584,
        ph: -0.2513460922346739,
        sulphates: 0.7361589012737687,
        alcohol: 0.26386960728027353
    },
    means: {
        fixed_acidity: 8.330602572782666,
        volatile_acidity: 0.5298540393754243,
        citric_acid: 0.27268474576271184,
        residual_sugar: 2.5491204330175914,
        chlorides: 0.08736675824175823,
        free_so2: 15.956104252400548,
        total_so2: 46.73513513513514,
        density: 0.9967259797297298,
        ph: 3.311323731138546,
        sulphates: 0.6585968514715949,
        alcohol: 10.428198198198197,
        quality: 5.638456330399459
    }
};

// DOM Elements
const elements = {
    // Inputs (Sliders)
    sliderFixedAcidity: document.getElementById('input-fixed-acidity'),
    sliderVolatileAcidity: document.getElementById('input-volatile-acidity'),
    sliderCitricAcid: document.getElementById('input-citric-acid'),
    sliderPh: document.getElementById('input-ph'),
    sliderResidualSugar: document.getElementById('input-residual-sugar'),
    sliderChlorides: document.getElementById('input-chlorides'),
    sliderAlcohol: document.getElementById('input-alcohol'),
    sliderFreeSo2: document.getElementById('input-free-so2'),
    sliderTotalSo2: document.getElementById('input-total-so2'),
    sliderSulphates: document.getElementById('input-sulphates'),
    sliderDensity: document.getElementById('input-density'),

    // Inputs (Numbers)
    numFixedAcidity: document.getElementById('num-fixed-acidity'),
    numVolatileAcidity: document.getElementById('num-volatile-acidity'),
    numCitricAcid: document.getElementById('num-citric-acid'),
    numPh: document.getElementById('num-ph'),
    numResidualSugar: document.getElementById('num-residual-sugar'),
    numChlorides: document.getElementById('num-chlorides'),
    numAlcohol: document.getElementById('num-alcohol'),
    numFreeSo2: document.getElementById('num-free-so2'),
    numTotalSo2: document.getElementById('num-total-so2'),
    numSulphates: document.getElementById('num-sulphates'),
    numDensity: document.getElementById('num-density'),

    // Control buttons
    btnReset: document.getElementById('btn-reset'),
    csvRowInput: document.getElementById('csv-row-input'),
    btnParseCsv: document.getElementById('btn-parse-csv'),

    // Gauge Output Displays
    qualityValue: document.getElementById('quality-value'),
    qualityTier: document.getElementById('quality-tier'),
    gaugeFill: document.getElementById('gauge-fill-circle'),

    // Contribution bars
    barIntercept: document.getElementById('bar-intercept'),
    barAlcohol: document.getElementById('bar-alcohol'),
    barVolatileAcidity: document.getElementById('bar-volatile-acidity'),
    barSulphates: document.getElementById('bar-sulphates'),
    barChlorides: document.getElementById('bar-chlorides'),
    barDensity: document.getElementById('bar-density'),
    barOthers: document.getElementById('bar-others'),

    // Contribution texts
    valIntercept: document.getElementById('val-intercept'),
    valAlcohol: document.getElementById('val-alcohol'),
    valVolatileAcidity: document.getElementById('val-volatile-acidity'),
    valSulphates: document.getElementById('val-sulphates'),
    valChlorides: document.getElementById('val-chlorides'),
    valDensity: document.getElementById('val-density'),
    valOthers: document.getElementById('val-others'),

    // Presets
    presetButtons: document.querySelectorAll('.preset-btn')
};

// Map input keys to DOM elements for easy programmatic lookup
const inputMap = {
    fixed_acidity: { slider: elements.sliderFixedAcidity, num: elements.numFixedAcidity, decimals: 1 },
    volatile_acidity: { slider: elements.sliderVolatileAcidity, num: elements.numVolatileAcidity, decimals: 2 },
    citric_acid: { slider: elements.sliderCitricAcid, num: elements.numCitricAcid, decimals: 2 },
    ph: { slider: elements.sliderPh, num: elements.numPh, decimals: 2 },
    residual_sugar: { slider: elements.sliderResidualSugar, num: elements.numResidualSugar, decimals: 1 },
    chlorides: { slider: elements.sliderChlorides, num: elements.numChlorides, decimals: 3 },
    alcohol: { slider: elements.sliderAlcohol, num: elements.numAlcohol, decimals: 1 },
    free_so2: { slider: elements.sliderFreeSo2, num: elements.numFreeSo2, decimals: 0 },
    total_so2: { slider: elements.sliderTotalSo2, num: elements.numTotalSo2, decimals: 0 },
    sulphates: { slider: elements.sliderSulphates, num: elements.numSulphates, decimals: 2 },
    density: { slider: elements.sliderDensity, num: elements.numDensity, decimals: 4 }
};

// Current App State
let previousQuality = 5.64;
let animationFrameId = null;

// Preset Wine Profiles
const PRESETS = {
    reserve: {
        fixed_acidity: 9.5,
        volatile_acidity: 0.28,
        citric_acid: 0.49,
        ph: 3.25,
        residual_sugar: 2.2,
        chlorides: 0.045,
        alcohol: 12.8,
        free_so2: 15.0,
        total_so2: 35.0,
        sulphates: 0.85,
        density: 0.9952
    },
    average: {
        fixed_acidity: MODEL.means.fixed_acidity,
        volatile_acidity: MODEL.means.volatile_acidity,
        citric_acid: MODEL.means.citric_acid,
        ph: MODEL.means.ph,
        residual_sugar: MODEL.means.residual_sugar,
        chlorides: MODEL.means.chlorides,
        alcohol: MODEL.means.alcohol,
        free_so2: MODEL.means.free_so2,
        total_so2: MODEL.means.total_so2,
        sulphates: MODEL.means.sulphates,
        density: MODEL.means.density
    },
    acrid: {
        fixed_acidity: 7.0,
        volatile_acidity: 1.10,
        citric_acid: 0.02,
        ph: 3.50,
        residual_sugar: 1.8,
        chlorides: 0.150,
        alcohol: 9.0,
        free_so2: 8.0,
        total_so2: 24.0,
        sulphates: 0.40,
        density: 0.9982
    },
    dessert: {
        fixed_acidity: 8.0,
        volatile_acidity: 0.40,
        citric_acid: 0.30,
        ph: 3.30,
        residual_sugar: 8.5,
        chlorides: 0.070,
        alcohol: 11.5,
        free_so2: 25.0,
        total_so2: 70.0,
        sulphates: 0.68,
        density: 0.9972
    }
};

// Initialize Application
function init() {
    // Setup two-way sync for all inputs
    Object.keys(inputMap).forEach(key => {
        setupInputSync(inputMap[key].slider, inputMap[key].num, inputMap[key].decimals);
    });

    // Preset buttons trigger
    elements.presetButtons.forEach(button => {
        button.addEventListener('click', () => {
            elements.presetButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const presetId = button.id.replace('preset-', '');
            applyPreset(presetId);
        });
    });

    // Reset button
    elements.btnReset.addEventListener('click', () => {
        elements.presetButtons.forEach(btn => btn.classList.remove('active'));
        document.getElementById('preset-average').classList.add('active');
        applyPreset('average');
    });

    // CSV Parse button
    elements.btnParseCsv.addEventListener('click', parseCsvRow);
    elements.csvRowInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') parseCsvRow();
    });

    // Initial predictions
    updatePredictions(true);
}

// Two-way synchronization for sliders and numerical text inputs
function setupInputSync(slider, numberInput, decimals) {
    // Slider drag listener
    slider.addEventListener('input', () => {
        numberInput.value = parseFloat(slider.value).toFixed(decimals);
        deactivatePresets();
        updatePredictions();
    });

    // Number input text entry listener
    numberInput.addEventListener('change', () => {
        let val = parseFloat(numberInput.value);
        const min = parseFloat(numberInput.min);
        const max = parseFloat(numberInput.max);

        if (isNaN(val)) {
            val = parseFloat(slider.value);
        } else if (val < min) {
            val = min;
        } else if (val > max) {
            val = max;
        }

        numberInput.value = val.toFixed(decimals);
        slider.value = val;
        deactivatePresets();
        updatePredictions();
    });
}

// Apply one of the pre-set wine chemistry profiles
function applyPreset(presetId) {
    const profile = PRESETS[presetId];
    if (!profile) return;

    Object.keys(profile).forEach(key => {
        const val = profile[key];
        const decimals = inputMap[key].decimals;
        inputMap[key].slider.value = val;
        inputMap[key].num.value = val.toFixed(decimals);
    });

    updatePredictions();
}

// Deactivate active indicators on all preset buttons when user manually tweaks a slider
function deactivatePresets() {
    elements.presetButtons.forEach(btn => btn.classList.remove('active'));
}

// Run the prediction and refresh the visuals
function updatePredictions(isFirstLoad = false) {
    // Read input values
    const vals = {};
    Object.keys(inputMap).forEach(key => {
        vals[key] = parseFloat(inputMap[key].num.value);
    });

    // Calculate contributions
    const contribs = {
        intercept: MODEL.intercept,
        alcohol: vals.alcohol * MODEL.coefficients.alcohol,
        volatile_acidity: vals.volatile_acidity * MODEL.coefficients.volatile_acidity,
        sulphates: vals.sulphates * MODEL.coefficients.sulphates,
        chlorides: vals.chlorides * MODEL.coefficients.chlorides,
        density: vals.density * MODEL.coefficients.density
    };

    // "Others" contribution groups the remaining 6 lower impact variables
    const otherContrib = 
        (vals.fixed_acidity * MODEL.coefficients.fixed_acidity) +
        (vals.citric_acid * MODEL.coefficients.citric_acid) +
        (vals.residual_sugar * MODEL.coefficients.residual_sugar) +
        (vals.free_so2 * MODEL.coefficients.free_so2) +
        (vals.total_so2 * MODEL.coefficients.total_so2) +
        (vals.ph * MODEL.coefficients.ph);

    contribs.others = otherContrib;

    // Sum everything up for the final quality estimate
    const finalQuality = Object.values(contribs).reduce((a, b) => a + b, 0);

    // Update gauge and counter
    animateGauge(finalQuality, isFirstLoad ? 5.64 : previousQuality);
    previousQuality = finalQuality;

    // Update the contribution breakdown chart
    updateBreakdownBars(contribs);
}

// Animate gauge values and SVG circle offsets
function animateGauge(targetVal, startVal) {
    const duration = 400; // ms
    const startTime = performance.now();

    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing: easeOutQuad
        const easeProgress = progress * (2 - progress);
        const currentVal = startVal + (targetVal - startVal) * easeProgress;
        
        // Update display text
        elements.qualityValue.textContent = currentVal.toFixed(2);
        
        // SVG Ring stroke offset calculation
        const circumference = 314.16; // 2 * PI * 50
        const percentage = Math.max(0, Math.min(10, currentVal)) / 10;
        const offset = circumference * (1 - percentage);
        elements.gaugeFill.style.strokeDashoffset = offset;

        // Dynamic styling for gauge color based on rating thresholds
        if (currentVal >= 7.0) {
            elements.gaugeFill.style.stroke = "var(--accent-gold)";
            elements.gaugeFill.style.filter = "drop-shadow(0 0 6px var(--accent-gold-glow))";
        } else if (currentVal >= 6.0) {
            elements.gaugeFill.style.stroke = "#ff8ca3";
            elements.gaugeFill.style.filter = "drop-shadow(0 0 6px rgba(184, 46, 86, 0.3))";
        } else if (currentVal >= 5.0) {
            elements.gaugeFill.style.stroke = "var(--text-secondary)";
            elements.gaugeFill.style.filter = "none";
        } else {
            elements.gaugeFill.style.stroke = "#aeb4cd";
            elements.gaugeFill.style.filter = "none";
        }

        if (progress < 1) {
            animationFrameId = requestAnimationFrame(animate);
        }
    }

    // Assign text rating label
    updateTierBadge(targetVal);

    animationFrameId = requestAnimationFrame(animate);
}

// Assign descriptive tags and styles to the quality rating
function updateTierBadge(val) {
    elements.qualityTier.className = 'badge';
    
    if (val >= 7.0) {
        elements.qualityTier.classList.add('badge-premium');
        elements.qualityTier.textContent = 'Premium Reserve (Excellent)';
    } else if (val >= 6.0) {
        elements.qualityTier.classList.add('badge-good');
        elements.qualityTier.textContent = 'Fine Red Wine (Good)';
    } else if (val >= 5.0) {
        elements.qualityTier.classList.add('badge-average');
        elements.qualityTier.textContent = 'Standard Table Wine';
    } else {
        elements.qualityTier.classList.add('badge-poor');
        elements.qualityTier.textContent = 'Substandard / Acrid';
    }
}

// Draw positive or negative impact indicators relative to intercept
function updateBreakdownBars(contribs) {
    // Find the maximum impact value for scaling
    const absValues = Object.values(contribs).map(val => Math.abs(val));
    const maxVal = Math.max(...absValues, 1);

    const drawBar = (barElem, textElem, value) => {
        const percentage = Math.min((Math.abs(value) / maxVal) * 100, 100);
        barElem.style.width = `${percentage}%`;

        const sign = value >= 0 ? '+' : '-';
        textElem.textContent = `${sign}${Math.abs(value).toFixed(2)}`;

        if (value >= 0) {
            barElem.className = 'breakdown-bar positive';
            textElem.className = 'breakdown-val positive-val';
        } else {
            barElem.className = 'breakdown-bar negative';
            textElem.className = 'breakdown-val negative-val';
        }
    };

    drawBar(elements.barIntercept, elements.valIntercept, contribs.intercept);
    drawBar(elements.barAlcohol, elements.valAlcohol, contribs.alcohol);
    drawBar(elements.barVolatileAcidity, elements.valVolatileAcidity, contribs.volatile_acidity);
    drawBar(elements.barSulphates, elements.valSulphates, contribs.sulphates);
    drawBar(elements.barChlorides, elements.valChlorides, contribs.chlorides);
    drawBar(elements.barDensity, elements.valDensity, contribs.density);
    drawBar(elements.barOthers, elements.valOthers, contribs.others);
}

// Parse comma-separated row input
function parseCsvRow() {
    const raw = elements.csvRowInput.value.trim();
    if (!raw) return;

    // Support comma-separated strings
    const parts = raw.split(',').map(p => p.trim());
    if (parts.length < 11) {
        alert("Incomplete CSV row. Please provide at least 11 comma-separated parameters representing the features.");
        return;
    }

    const cleanFloats = [];
    const keys = [
        'fixed_acidity', 'volatile_acidity', 'citric_acid', 'residual_sugar', 
        'chlorides', 'free_so2', 'total_so2', 'density', 'ph', 'sulphates', 'alcohol'
    ];

    // Attempt parsing
    for (let i = 0; i < 11; i++) {
        // Run cleaning locally in JS (extract numbers)
        const p = parts[i];
        let cleaned = p.replace(/[^0-9.-]/g, '');
        let val = parseFloat(cleaned);
        
        if (isNaN(val)) {
            // Default to mean if completely corrupt
            val = MODEL.means[keys[i]];
        }
        
        // Clamp parameters inside valid input ranges
        const min = parseFloat(inputMap[keys[i]].num.min);
        const max = parseFloat(inputMap[keys[i]].num.max);
        if (val < min) val = min;
        if (val > max) val = max;
        
        cleanFloats.push(val);
    }

    // Set values to fields
    keys.forEach((key, idx) => {
        const val = cleanFloats[idx];
        const decimals = inputMap[key].decimals;
        inputMap[key].slider.value = val;
        inputMap[key].num.value = val.toFixed(decimals);
    });

    deactivatePresets();
    updatePredictions();
    
    // Smooth scroll to results
    elements.qualityValue.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Load Application
document.addEventListener('DOMContentLoaded', init);
