// NEW & IMPROVED FRICTION HUNTER
const MIDDLEMAN_URL = "https://script.google.com/macros/s/AKfycbz9xgWsGx7bvnIfiMBxMa_FwQHGQgUEpGXUB1xC5z-EQ9fcaaQCGNzy5krhoD_5MaCk/exec"; // 

document.addEventListener('mouseover', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
        let hoverStart = Date.now();
        setTimeout(() => {
            if (Date.now() - hoverStart >= 3000) { // Reduced to 3 seconds for faster testing
                askAI(e.target);
            }
        }, 3000);
    }
});

async function askAI(element) {
    const promptText = `The user is hesitating on a button that says "${element.innerText}". Provide a 5-word trust boost.`;

    const response = await fetch(MIDDLEMAN_URL, {
        method: "POST",
        body: JSON.stringify({ prompt: promptText })
    });

    const data = await response.json();
    const aiText = data.candidates[0].content.parts[0].text;

    const tip = document.createElement('div');
    tip.style = "color: #2ecc71; font-size: 11px; font-weight: bold; margin-top: 5px;";
    tip.innerHTML = `✨ ${aiText}`;
    element.after(tip);
}