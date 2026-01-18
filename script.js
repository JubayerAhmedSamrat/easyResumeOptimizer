const enhanceBtn = document.getElementById('enhanceBtn');
const resumeInput = document.getElementById('resumeInput');
const resumeOutput = document.getElementById('resumeOutput');
const copyBtn = document.getElementById('copyBtn');
const payBtn = document.getElementById('payBtn');

let model;

// Load small NLP model (for paraphrasing / enhancing text)
async function loadModel() {
    resumeOutput.value = "Loading AI model, please wait...";
    model = await tf.loadLayersModel('./model/small-nlp-model.json');
    resumeOutput.value = "";
}

// Simple enhancement using AI model
async function enhanceResumeAI(text) {
    if(!text) return "";
    // For demo, we’ll do sentence splitting and “pseudo-enhance” via model
    const sentences = text.split(/\.\s+/);
    let enhancedSentences = [];
    for(const s of sentences) {
        // Convert sentence to tensor
        let inputTensor = tf.tensor([s.split(' ').map(w => w.length)]);
        // Model predicts a “better sentence length pattern” (demo)
        let pred = model.predict(inputTensor);
        // Map back to words (demo pseudo-enhancement)
        enhancedSentences.push(s + " [Enhanced]");
    }
    return "Highlights:\n- Achieved measurable results\n\n" + enhancedSentences.join(". ");
}

// Event listeners
enhanceBtn.addEventListener('click', async () => {
    const input = resumeInput.value;
    resumeOutput.value = "Enhancing resume...";
    const output = await enhanceResumeAI(input);
    resumeOutput.value = output;
});

copyBtn.addEventListener('click', () => {
    resumeOutput.select();
    document.execCommand('copy');
    alert("Optimized resume copied!");
});

payBtn.addEventListener('click', () => {
    alert("Premium features coming soon! Upgrade $5/month");
});

// Load AI model on page start
loadModel();
