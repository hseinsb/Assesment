// Assessment application
class CompatibilityAssessment {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.currentScreen = 'intro';
        
        // Short directions for assessment
        this.directions = "How to answer (30s): Answer based on your current talking/engagement stage. If you're not speaking to anyone now, answer based on your last experience or what you expect in a partner. There are no perfect answers—this just shows where a calm conversation would help before marriage.";
        
        // Questions data (halal courtship focused)
        this.questions = [
            {
                id: 'money',
                title: 'Money expectations (principles & transparency)',
                question: 'Thinking ahead to marriage, how aligned are we on money principles (spending, saving, debt, transparency)?',
                examples: 'budgeting in general, having a savings goal, being open about income/debt',
                options: [
                    { value: 2, text: "We've spoken openly about these principles and feel broadly aligned." },
                    { value: 1, text: "We've touched on it, but nothing is clear yet." },
                    { value: 0, text: "We avoid it or we see it very differently." }
                ]
            },
            {
                id: 'time_comm',
                title: 'Communication & reliability (no co-living)',
                question: 'Right now, how reliable is our communication and planning (calls, messages, planning meetings with proper boundaries)?',
                examples: 'reasonable reply times, preferred call windows, confirming/cancelling respectfully',
                options: [
                    { value: 2, text: "We've said what works for both (how often to check in, how soon to plan) and we follow through." },
                    { value: 1, text: "Mostly fine, but expectations aren't clear." },
                    { value: 0, text: "It's inconsistent—someone often waits/chases or plans fall through." }
                ]
            },
            {
                id: 'conflict',
                title: 'Disagreement & repair (adab when it\'s tense)',
                question: 'If we misunderstand each other, what usually happens within a day?',
                examples: 'pausing to cool off, who reaches out, apology/clarification',
                options: [
                    { value: 2, text: 'We pause, then one of us reaches out to clear it up and own our part.' },
                    { value: 1, text: "We talk later when it feels better, but there's no real approach." },
                    { value: 0, text: "It lingers—silence, jabs, or we pretend it never happened." }
                ]
            },
            {
                id: 'family',
                title: 'Family role & boundaries (wali/parents, respectful involvement)',
                question: 'How do we expect parents and family to be involved, and what stays private between us?',
                examples: 'what stays between the two of us, when to seek advice, protecting privacy while keeping respect',
                options: [
                    { value: 2, text: "We act as a team, keep some matters private, and know when to ask family for advice." },
                    { value: 1, text: "It depends—we haven't drawn clear lines yet." },
                    { value: 0, text: 'Others end up steering our choices; our "we" gets blurry.' }
                ]
            },
            {
                id: 'kids',
                title: 'Children & timing (purposeful courtship)',
                question: 'Looking 1–3 years ahead, how aligned are we about children and timing (if relevant)?',
                examples: 'if/when/how many, basic view of discipline',
                options: [
                    { value: 2, text: "We're clear on if/when/how many (or why not), and it feels aligned." },
                    { value: 1, text: "We've touched it lightly—no real timeline or clarity." },
                    { value: 0, text: "We avoid it or disagree and it becomes tense." }
                ]
            },
            {
                id: 'faith',
                title: 'Faith & practice (non-negotiables with respect)',
                question: 'Week to week, how close are our religious practices and values?',
                examples: 'Praying, modesty, mixed gatherings...',
                options: [
                    { value: 2, text: "We've shared non-negotiables and we make space to honor both." },
                    { value: 1, text: "Generally aligned, but details are fuzzy in daily life." },
                    { value: 0, text: "Big differences, hiding, or judging each other's practice." }
                ]
            },
            {
                id: 'anger',
                title: 'Respect & boundaries when upset (even over text)',
                question: 'When emotions run high (in person or by text), what\'s off-limits—and is that honored?',
                examples: 'no insults/threats, no disappearing, how to cool down',
                options: [
                    { value: 2, text: 'We agreed on red lines and how to cool down; we stick to it.' },
                    { value: 1, text: "We try to be respectful, but we haven't set rules." },
                    { value: 0, text: "Lines get crossed—insults, threats, door-slamming, or disappearing." }
                ]
            }
        ];

        // Domain content (updated for halal courtship)
        this.domainContent = {
            money: {
                title: 'MONEY (principles, not budgeting together now)',
                microTeaching: 'Early clarity is about principles, not detailed budgets.',
                conversationScript: 'For marriage, what feels fair—general budgeting, saving goals, and being open about income/debt?',
                greenTell: 'clear principles and openness without shame.',
                redFlag: 'secrecy, shaming, or "you should just know."'
            },
            time_comm: {
                title: 'COMMUNICATION (reliability before marriage)',
                microTeaching: 'Reliability builds safety before marriage.',
                conversationScript: 'What rhythm of messages and plan-making feels respectful—how often to check in, how soon to confirm or cancel?',
                greenTell: 'steady replies, clear plans, easy re-scheduling.',
                redFlag: 'chasing, long silences, last-minute cancellations.'
            },
            conflict: {
                title: 'CONFLICT (repair within a day)',
                microTeaching: 'Early repair sets the tone for everything.',
                conversationScript: 'If we misunderstand each other, can we pause and agree to circle back within a day to clear it up?',
                greenTell: 'quick reach-out, curiosity, apology when needed.',
                redFlag: 'ghosting, jabs, or pretending nothing happened.'
            },
            family: {
                title: 'FAMILY (wali/parents with respect)',
                microTeaching: 'You two are the team; family offers advice, not control.',
                conversationScript: 'What stays between us, and when do we involve family—so we keep privacy and respect?',
                greenTell: 'visible loyalty and "we/us" language.',
                redFlag: 'others steering your pace or choices.'
            },
            kids: {
                title: 'KIDS (name the big rock early)',
                microTeaching: 'Purposeful courtship means being honest about children/timing.',
                conversationScript: 'How do you feel about kids in the next few years—if, when, and how many?',
                greenTell: 'clear stance with room to revisit.',
                redFlag: 'panic, pressure, or total shutdown.'
            },
            faith: {
                title: 'FAITH (practice & respect)',
                microTeaching: 'Values show in weekly habits.',
                conversationScript: 'What are your non-negotiables in practice and community, and how can we honor both?',
                greenTell: 'calm clarity + mutual respect.',
                redFlag: 'control, mockery, or secrecy.'
            },
            anger: {
                title: 'ANGER (respect & safety)',
                microTeaching: 'Anger happens; disrespect shouldn\'t.',
                conversationScript: 'What\'s off-limits when upset, and how do we cool down without harming each other?',
                greenTell: 'no insults/threats, quick de-escalation.',
                redFlag: 'insults, threats, or disappearing.'
            }
        };

        // Video URLs - using your uploaded video
        this.videos = {
            green: 'compatibility-video.mp4',
            yellow: 'compatibility-video.mp4',
            red: 'compatibility-video.mp4'
        };

        this.init();
    }

    init() {
        this.loadState();
        this.bindEvents();
        this.showCurrentScreen();
    }

    bindEvents() {
        // Start button
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startAssessment();
        });

        // Navigation buttons
        document.getElementById('back-btn').addEventListener('click', () => {
            this.goToPreviousQuestion();
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            this.goToNextQuestion();
        });

        // Copy results button
        document.getElementById('copy-results-btn').addEventListener('click', () => {
            this.copyResults();
        });

        // Retake button
        document.getElementById('retake-btn').addEventListener('click', () => {
            this.retakeAssessment();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.currentScreen === 'questions') {
                this.handleKeyboardNavigation(e);
            }
        });
    }

    handleKeyboardNavigation(e) {
        const optionInputs = document.querySelectorAll('input[name="answer"]');
        const currentSelected = document.querySelector('input[name="answer"]:checked');
        
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            let currentIndex = -1;
            
            if (currentSelected) {
                currentIndex = Array.from(optionInputs).indexOf(currentSelected);
            }
            
            if (e.key === 'ArrowUp' && currentIndex > 0) {
                optionInputs[currentIndex - 1].checked = true;
                optionInputs[currentIndex - 1].focus();
                this.updateAnswerSelection();
            } else if (e.key === 'ArrowDown' && currentIndex < optionInputs.length - 1) {
                optionInputs[currentIndex + 1].checked = true;
                optionInputs[currentIndex + 1].focus();
                this.updateAnswerSelection();
            }
        } else if (e.key === 'Enter') {
            if (document.getElementById('next-btn').disabled === false) {
                this.goToNextQuestion();
            }
        }
    }

    loadState() {
        try {
            const saved = localStorage.getItem('compatibility-assessment');
            if (saved) {
                const state = JSON.parse(saved);
                this.currentQuestionIndex = state.currentQuestionIndex || 0;
                this.answers = state.answers || [];
                this.currentScreen = state.currentScreen || 'intro';
            }
        } catch (e) {
            // Ignore localStorage errors
        }
    }

    saveState() {
        try {
            localStorage.setItem('compatibility-assessment', JSON.stringify({
                currentQuestionIndex: this.currentQuestionIndex,
                answers: this.answers,
                currentScreen: this.currentScreen
            }));
        } catch (e) {
            // Ignore localStorage errors
        }
    }

    showCurrentScreen() {
        const screens = ['intro-screen', 'questions-screen', 'results-screen'];
        screens.forEach(screenId => {
            document.getElementById(screenId).classList.add('hidden');
        });

        document.getElementById(`${this.currentScreen}-screen`).classList.remove('hidden');

        if (this.currentScreen === 'questions') {
            this.renderCurrentQuestion();
        } else if (this.currentScreen === 'results') {
            this.renderResults();
        }
    }

    startAssessment() {
        this.currentScreen = 'questions';
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.saveState();
        this.showCurrentScreen();
    }

    renderCurrentQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
        // Update progress
        const progressPercent = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-text').textContent = `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        document.getElementById('progress-bar').style.width = `${progressPercent}%`;

        // Show directions only on Q1
        const directionsContainer = document.getElementById('directions-container');
        if (this.currentQuestionIndex === 0) {
            document.getElementById('directions-text').textContent = this.directions;
            directionsContainer.classList.remove('hidden');
        } else {
            directionsContainer.classList.add('hidden');
        }

        // Update question content with examples
        const questionTitle = document.getElementById('question-title');
        questionTitle.innerHTML = `<div class="mb-2">${question.question}</div><div class="text-sm text-gray-600 italic">Examples: ${question.examples}</div>`;

        // Render options
        const optionsContainer = document.getElementById('question-options');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionId = `option-${index}`;
            const isSelected = this.answers[this.currentQuestionIndex] === option.value;
            
            const optionDiv = document.createElement('div');
            optionDiv.className = `radio-option border rounded-lg p-4 cursor-pointer ${isSelected ? 'selected' : 'border-gray-200'}`;
            optionDiv.style.minHeight = '44px';
            
            optionDiv.innerHTML = `
                <label for="${optionId}" class="cursor-pointer flex items-start">
                    <input 
                        type="radio" 
                        id="${optionId}" 
                        name="answer" 
                        value="${option.value}"
                        class="mt-1 mr-3 focus-ring"
                        ${isSelected ? 'checked' : ''}
                    >
                    <span class="text-gray-900">${option.text}</span>
                </label>
            `;

            optionDiv.addEventListener('click', () => {
                const radio = optionDiv.querySelector('input[type="radio"]');
                radio.checked = true;
                this.updateAnswerSelection();
            });

            optionsContainer.appendChild(optionDiv);
        });

        // Update navigation buttons
        document.getElementById('back-btn').disabled = this.currentQuestionIndex === 0;
        this.updateNextButton();

        // Add ARIA live region update
        const liveRegion = document.getElementById('progress-text');
        liveRegion.setAttribute('aria-live', 'polite');
    }

    updateAnswerSelection() {
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        
        if (selectedOption) {
            this.answers[this.currentQuestionIndex] = parseInt(selectedOption.value);
            this.saveState();
            
            // Update visual selection
            document.querySelectorAll('.radio-option').forEach(option => {
                option.classList.remove('selected');
            });
            
            selectedOption.closest('.radio-option').classList.add('selected');
        }

        this.updateNextButton();
    }

    updateNextButton() {
        const hasAnswer = this.answers[this.currentQuestionIndex] !== undefined;
        document.getElementById('next-btn').disabled = !hasAnswer;
    }

    goToPreviousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.saveState();
            this.renderCurrentQuestion();
        }
    }

    goToNextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.saveState();
            this.renderCurrentQuestion();
        } else {
            // Assessment complete
            this.currentScreen = 'results';
            this.saveState();
            this.showCurrentScreen();
        }
    }

    calculateScore() {
        return this.answers.reduce((sum, answer) => sum + (answer || 0), 0);
    }

    getBand(score) {
        if (score >= 11) return 'green';
        if (score >= 7) return 'yellow';
        return 'red';
    }

    getBandText(band) {
        switch (band) {
            case 'green': return 'Strong core—tighten a few areas.';
            case 'yellow': return 'Promising—but blind spots to fix.';
            case 'red': return 'High mismatch risk—talk safely before committing.';
        }
    }

    getSubheadText(band) {
        switch (band) {
            case 'green': return 'Strong core. Keep your rhythm—tidy up the spots below.';
            case 'yellow': return 'Good potential, plus a few blind spots to fix before big decisions.';
            case 'red': return 'High risk of painful misalignment. Go slow and talk safely.';
        }
    }

    selectFocusAreas() {
        // Create array of domains with their scores
        const domainScores = this.questions.map((question, index) => ({
            id: question.id,
            score: this.answers[index] || 0,
            index: index
        }));

        // Sort by score (ascending), then by tie-break order
        const tieBreakOrder = ['money', 'conflict', 'kids', 'anger', 'family', 'faith', 'time_comm'];
        domainScores.sort((a, b) => {
            if (a.score !== b.score) {
                return a.score - b.score;
            }
            return tieBreakOrder.indexOf(a.id) - tieBreakOrder.indexOf(b.id);
        });

        // Select focus areas according to rules
        const domainsUnder2 = domainScores.filter(d => d.score < 2);
        
        if (domainsUnder2.length >= 3) {
            return domainsUnder2.slice(0, 3);
        } else if (domainsUnder2.length === 2) {
            return domainsUnder2;
        } else {
            // Show at least 2 domains
            return domainScores.slice(0, 2);
        }
    }

    renderResults() {
        const score = this.calculateScore();
        const band = this.getBand(score);
        const bandText = this.getBandText(band);
        const subheadText = this.getSubheadText(band);
        const focusAreas = this.selectFocusAreas();

        // Update headline and subhead
        document.getElementById('results-headline').textContent = `Your Compatibility Snapshot: ${bandText} (${score}/14)`;
        document.getElementById('results-subhead').textContent = subheadText;

        // Update video
        const video = document.getElementById('results-video');
        video.querySelector('source').src = this.videos[band];
        video.load();

        // Render focus areas with introduction
        const focusAreasContainer = document.getElementById('focus-areas');
        focusAreasContainer.innerHTML = '';

        // Add UX prompt above cards
        const uxPrompt = document.createElement('p');
        uxPrompt.className = 'text-gray-700 mb-6 font-medium';
        uxPrompt.textContent = 'Choose one area this week. Use the "Try saying" line. If emotions rise, pause—and return within 24 hours.';
        focusAreasContainer.appendChild(uxPrompt);
        
        // Add introduction sentence
        const intro = document.createElement('p');
        intro.className = 'text-gray-700 mb-6';
        const focusAreaNames = focusAreas.map(fa => `<strong>${fa.id}</strong>`);
        let introText = `Here's where a little clarity will save you a lot of heartache: ${focusAreaNames[0]}`;
        if (focusAreaNames.length === 2) {
            introText += ` and ${focusAreaNames[1]}.`;
        } else if (focusAreaNames.length === 3) {
            introText += `, ${focusAreaNames[1]}, and ${focusAreaNames[2]}.`;
        } else {
            introText += '.';
        }
        intro.innerHTML = introText;
        focusAreasContainer.appendChild(intro);

        focusAreas.forEach(focusArea => {
            const content = this.domainContent[focusArea.id];
            const focusCard = document.createElement('div');
            focusCard.className = 'bg-white rounded-lg shadow-sm p-6';
            
            focusCard.innerHTML = `
                <h3 class="text-lg font-semibold text-gray-900 mb-4">${content.title}</h3>
                <div class="space-y-3">
                    <div>
                        <h4 class="font-medium text-gray-700 mb-1">What this really means:</h4>
                        <p class="text-gray-600">${content.microTeaching}</p>
                    </div>
                    <div>
                        <h4 class="font-medium text-gray-700 mb-1">Try saying:</h4>
                        <p class="text-gray-600 italic">"${content.conversationScript}"</p>
                    </div>
                    <div>
                        <h4 class="font-medium text-green-700 mb-1">Healthy looks like:</h4>
                        <p class="text-gray-600">${content.greenTell}</p>
                    </div>
                    <div>
                        <h4 class="font-medium text-red-700 mb-1">Red flag looks like:</h4>
                        <p class="text-gray-600">${content.redFlag}</p>
                    </div>
                </div>
            `;
            
            focusAreasContainer.appendChild(focusCard);
        });

        // Update CTA with UTM parameters
        const params = new URLSearchParams({
            utm_source: 'ig',
            utm_medium: 'dm',
            utm_campaign: 'assessment',
            utm_content: 'results',
            score: score,
            band: band
        });
        
        document.getElementById('main-cta').href = `https://husseinsbeiti.com?${params.toString()}`;

        // Store results for copy function
        this.currentResults = {
            band: bandText,
            score: score,
            focusAreas: focusAreas.map(fa => this.domainContent[fa.id])
        };
    }

    copyResults() {
        if (!this.currentResults) return;

        const { band, score, focusAreas } = this.currentResults;
        
        let resultsText = `Your Compatibility Snapshot: ${band} (${score}/14)\n\n`;
        resultsText += `Focus Areas:\n\n`;
        
        focusAreas.forEach((area, index) => {
            resultsText += `${index + 1}. ${area.title}\n`;
            resultsText += `Script: "${area.conversationScript}"\n\n`;
        });

        // Copy to clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(resultsText).then(() => {
                this.showCopyFeedback();
            }).catch(() => {
                this.fallbackCopy(resultsText);
            });
        } else {
            this.fallbackCopy(resultsText);
        }
    }

    fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showCopyFeedback();
        } catch (err) {
            console.error('Copy failed:', err);
        }
        
        document.body.removeChild(textArea);
    }

    showCopyFeedback() {
        const button = document.getElementById('copy-results-btn');
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('bg-green-200', 'text-green-800');
        button.classList.remove('bg-gray-200', 'text-gray-700');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('bg-green-200', 'text-green-800');
            button.classList.add('bg-gray-200', 'text-gray-700');
        }, 2000);
    }

    retakeAssessment() {
        // Clear all data and start fresh
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.currentScreen = 'intro';
        this.currentResults = null;
        
        // Clear localStorage
        try {
            localStorage.removeItem('compatibility-assessment');
        } catch (e) {
            // Ignore localStorage errors
        }
        
        // Show intro screen
        this.showCurrentScreen();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CompatibilityAssessment();
});
