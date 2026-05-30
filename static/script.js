function fillExample(text) {
    const textarea = document.getElementById('text-input');
    textarea.value = text;
    document.getElementById('error-message').classList.add('hidden');
    
    // Auto-analyze when example is clicked (optional, but good UX)
    analyzeSentiment();
}

async function analyzeSentiment() {
    const textInput = document.getElementById('text-input').value.trim();
    const errorMsg = document.getElementById('error-message');
    const analyzeBtn = document.getElementById('analyze-btn');
    const btnText = analyzeBtn.querySelector('.btn-text');
    const btnLoading = analyzeBtn.querySelector('.btn-loading');
    const resultsContainer = document.getElementById('results-container');
    
    // 1. Input Validation
    if (!textInput) {
        errorMsg.classList.remove('hidden');
        return;
    }
    errorMsg.classList.add('hidden');
    
    // 2. Loading State
    analyzeBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    
    // Hide results if they were already showing to reset animations
    resultsContainer.classList.remove('results-visible');
    resultsContainer.classList.add('results-hidden');
    
    // Reset progress bars
    document.getElementById('pos-bar').style.width = '0%';
    document.getElementById('neu-bar').style.width = '0%';
    document.getElementById('neg-bar').style.width = '0%';

    try {
        // 3. API Call
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: textInput })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        
        // 4. Update UI with Results
        updateResults(data);
        
    } catch (error) {
        console.error('Error analyzing sentiment:', error);
        alert('An error occurred while analyzing the sentiment. Please try again.');
    } finally {
        // Remove loading state
        analyzeBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
    }
}

function updateResults(data) {
    const resultsContainer = document.getElementById('results-container');
    const dominantEl = document.getElementById('dominant-sentiment');
    const confidenceEl = document.getElementById('confidence-score');
    
    // Set emojis based on dominant sentiment
    let emoji = '😐';
    let color = 'var(--neu-color)';
    if (data.sentiment === 'Positive') {
        emoji = '😊';
        color = 'var(--pos-color)';
    } else if (data.sentiment === 'Negative') {
        emoji = '😞';
        color = 'var(--neg-color)';
    }
    
    dominantEl.innerHTML = `${emoji} ${data.sentiment} Sentiment`;
    dominantEl.style.color = color;
    confidenceEl.innerText = `Confidence: ${data.confidence}%`;
    
    // Update labels
    document.getElementById('pos-pct').innerText = `${data.scores.positive}%`;
    document.getElementById('neu-pct').innerText = `${data.scores.neutral}%`;
    document.getElementById('neg-pct').innerText = `${data.scores.negative}%`;
    
    // Show container
    resultsContainer.classList.remove('results-hidden');
    resultsContainer.classList.add('results-visible');
    
    // 5. Animate progress bars (slight delay allows CSS transition to trigger after display:block)
    setTimeout(() => {
        document.getElementById('pos-bar').style.width = `${data.scores.positive}%`;
        document.getElementById('neu-bar').style.width = `${data.scores.neutral}%`;
        document.getElementById('neg-bar').style.width = `${data.scores.negative}%`;
    }, 50);
}
