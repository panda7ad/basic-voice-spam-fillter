// Global function for "Coming Soon" features
function showComingSoon(feature) {
    alert(`${feature} feature is coming soon! This is a demo version.`);
}

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // --- SHARED FUNCTION ---
    const showMessage = (type, text) => {
        const messageBox = document.getElementById('message-box');
        if (messageBox) {
            messageBox.className = `message ${type}`;
            messageBox.textContent = text;
        }
    };

    // --- LOGIN PAGE LOGIC ---
    if (path.includes('login.html')) {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                showMessage('info', 'Logging in...');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            });
        }
    }

    // --- DASHBOARD PAGE LOGIC ---
    if (path.includes('dashboard.html')) {
        // --- Session check and Logout ---
        const userEmailEl = document.getElementById('user-email');
        const logoutButton = document.getElementById('logout-button');

        if(userEmailEl) userEmailEl.textContent = 'User'; // Set default user

        if(logoutButton) {
            logoutButton.addEventListener('click', () => {
                window.location.href = 'login.html';
            });
        }

        // --- Voice Spoofing Logic ---
        const analyzeButton = document.getElementById('analyze-button');
        const loader = document.getElementById('loader');
        const placeholder = document.querySelector('.placeholder');
        const resultContent = document.getElementById('result-content');
        
        // State variables to track if files are selected
        let isAnalysisFileSelected = false;
        let isSampleFileSelected = false;

        // Reusable function to set up file upload functionality
        const setupFileUpload = (inputId, buttonId, fileNameId, fileInfoId) => {
            const fileInput = document.getElementById(inputId);
            const uploadButton = document.getElementById(buttonId);
            const fileNameElement = document.getElementById(fileNameId);
            const fileInfoElement = document.getElementById(fileInfoId);

            if (!fileInput || !uploadButton || !fileNameElement || !fileInfoElement) {
                console.error(`Missing one or more elements for ${inputId}`);
                return false; // Return false indicating setup failed
            }

            // When the visible button is clicked, trigger the hidden file input
            uploadButton.addEventListener('click', () => fileInput.click());

            // When a file is chosen in the hidden input
            fileInput.addEventListener('change', () => {
                if (fileInput.files.length > 0) {
                    const file = fileInput.files[0];
                    fileNameElement.textContent = `✅ ${file.name}`;
                    fileInfoElement.classList.add('has-file');
                    
                    // Return true indicating a file was successfully selected
                    return true; 
                }
                return false;
            });

            return true; // Return true indicating setup was successful
        };

        // Setup the "Analysis File" upload
        const analysisInput = document.getElementById('analysis-file-input');
        if (analysisInput) {
            setupFileUpload('analysis-file-input', 'analysis-upload-btn', 'analysis-file-name', 'analysis-file-info');
            analysisInput.addEventListener('change', () => {
                isAnalysisFileSelected = analysisInput.files.length > 0;
                checkIfReady();
            });
        }
        
        // Setup the "Sample File" upload
        const sampleInput = document.getElementById('sample-file-input');
        if (sampleInput) {
            setupFileUpload('sample-file-input', 'sample-upload-btn', 'sample-file-name', 'sample-file-info');
            sampleInput.addEventListener('change', () => {
                isSampleFileSelected = sampleInput.files.length > 0;
                checkIfReady();
            });
        }

        // Function to enable/disable the analyze button
        function checkIfReady() {
            if (!analyzeButton) return;
            
            if (isAnalysisFileSelected && isSampleFileSelected) {
                analyzeButton.disabled = false;
                analyzeButton.textContent = '🚀 Start Voice Analysis';
            } else {
                analyzeButton.disabled = true;
                analyzeButton.textContent = '📁 Upload both files to start';
            }
        }

        // Add click listener to the analyze button
        if (analyzeButton) {
            analyzeButton.addEventListener('click', () => {
                if (!isAnalysisFileSelected || !isSampleFileSelected) {
                    alert('Please upload both an analysis file and a sample file.');
                    return;
                }
                
                placeholder.classList.add('hidden');
                resultContent.classList.add('hidden');
                loader.classList.remove('hidden');

                 // --- Mock analysis simulation ---
                 setTimeout(() => {
                     const isSpoofed = Math.random() < 0.5;
                     const confidence = (Math.random() * (99.8 - 85.0) + 85.0).toFixed(2);
                     
                     // Main prediction
                     const predictionText = document.getElementById('prediction-text');
                     const scoreText = document.getElementById('score-text');
                     predictionText.textContent = isSpoofed ? 'Spoofed' : 'Genuine';
                     predictionText.className = isSpoofed ? 'spoofed' : 'genuine';
                     scoreText.textContent = `${confidence}%`;
                     
                     // Threat level
                     const threatLevelText = document.getElementById('threat-level-text');
                     if (isSpoofed) {
                         threatLevelText.textContent = 'HIGH';
                         threatLevelText.className = 'high';
                     } else {
                         threatLevelText.textContent = 'LOW';
                         threatLevelText.className = 'low';
                     }
                     
                     // Analysis breakdown - make one check fail if spoofed
                     const replayIcon = document.getElementById('replay-icon');
                     const replayStatus = document.getElementById('replay-status');
                     const synthesisIcon = document.getElementById('synthesis-icon');
                     const synthesisStatus = document.getElementById('synthesis-status');
                     const conversionIcon = document.getElementById('conversion-icon');
                     const conversionStatus = document.getElementById('conversion-status');
                     
                     if (isSpoofed) {
                         // Make synthesis check fail for spoofed audio
                         synthesisIcon.textContent = '❌';
                         synthesisStatus.textContent = 'Failed (AI signature detected)';
                         synthesisStatus.className = 'failed';
                         
                         // Keep others as passed
                         replayIcon.textContent = '✅';
                         replayStatus.textContent = 'Passed';
                         replayStatus.className = 'passed';
                         conversionIcon.textContent = '✅';
                         conversionStatus.textContent = 'Passed';
                         conversionStatus.className = 'passed';
                     } else {
                         // All checks pass for genuine audio
                         replayIcon.textContent = '✅';
                         replayStatus.textContent = 'Passed';
                         replayStatus.className = 'passed';
                         synthesisIcon.textContent = '✅';
                         synthesisStatus.textContent = 'Passed';
                         synthesisStatus.className = 'passed';
                         conversionIcon.textContent = '✅';
                         conversionStatus.textContent = 'Passed';
                         conversionStatus.className = 'passed';
                     }
                     
                     // Audio file properties - generate random realistic values
                     document.getElementById('analysis-time').textContent = `${(Math.random() * 3 + 1.5).toFixed(1)} seconds`;
                     document.getElementById('audio-duration').textContent = `${(Math.random() * 10 + 3).toFixed(1)} seconds`;
                     document.getElementById('snr').textContent = `${Math.floor(Math.random() * 20 + 15)} dB`;
                     document.getElementById('sample-rate').textContent = `${Math.random() < 0.5 ? '44.1' : '48.0'} kHz`;
                     
                     loader.classList.add('hidden');
                     resultContent.classList.remove('hidden');
                 }, 2500);
            });
        }
        
        // Initialize button state on page load
        checkIfReady();
    }
});