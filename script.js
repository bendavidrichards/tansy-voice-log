
const micBtn = document.getElementById('micBtn');
const sendBtn = document.getElementById('sendBtn');
const textInput = document.getElementById('textInput');
const feedback = document.getElementById('feedback');
const logType = document.getElementById('logType');

// Replace with your own Make.com webhook
const WEBHOOK_URL = "https://hook.eu2.make.com/ehrjouubejgn8uxpy3btcet8j5swenj9";

let recognition;
if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-GB';

    micBtn.onclick = () => {
        recognition.start();
        feedback.textContent = "Listening...";
    };

    recognition.onresult = (event) => {
        textInput.value = event.results[0][0].transcript;
        feedback.textContent = "Speech captured. You can now edit or send.";
    };

    recognition.onerror = () => {
        feedback.textContent = "Sorry, couldn't capture speech.";
    };
} else {
    micBtn.disabled = true;
    micBtn.title = "Speech recognition not supported";
}

sendBtn.onclick = async () => {
    const text = textInput.value.trim();
    if (!text) {
        feedback.textContent = "Please enter or dictate something first.";
        return;
    }

    const payload = {
        log: logType.value,
        text: text
    };

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
            feedback.textContent = `Got it! ${text} 🌱`;
            textInput.value = "";
        } else {
            feedback.textContent = "Error sending to webhook.";
        }
    } catch (error) {
        feedback.textContent = "Network error. Please try again.";
    }
};
