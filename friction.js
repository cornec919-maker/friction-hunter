// THE FRICTION HUNTER - ZERO DOLLAR VERSION
const API_KEY = "AIzaSyCQI2Fwu4aKrQJvrDhW52E2-HNWpwaRme4"; 

console.log("Friction Hunter is watching...");

// 1. WATCH FOR HESITATION
let hoverStart;
document.addEventListener('mouseover', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
        hoverStart = Date.now();
        
        // If they hover for 4 seconds, ask the AI for help
        setTimeout(() => {
            if (Date.now() - hoverStart >= 4000) {
                console.log("Friction detected! Asking Gemini...");
                askGemini(e.target);
            }
        }, 4000);
    }
});

// 2. THE AI BRAIN (GEMINI)
async function askGemini(element) {
    const prompt = `The user is hesitating on a button that says "${element.innerText}". 
    Suggest a 1-sentence psychological 'trust boost' to show under this button. 
    Keep it under 10 words.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
    
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    const data = await response.json();
    const aiText = data.candidates[0].content.parts[0].text;

    // 3. APPLY THE FIX (THE SMALL STRING)
    const tip = document.createElement('div');
    tip.innerHTML = `✨ ${aiText}`;
    tip.style = "color: #2ecc71; font-size: 12px; margin-top: 5px; font-weight: bold; animation: fadeIn 1s;";
    element.after(tip);
}