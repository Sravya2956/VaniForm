
const formSchemas = {
    bank: {
        title: {
            hi: "बैंक खाता आवेदन",
            te: "బ్యాంక్ ఖాతా దరఖాస్తు",
            en: "Bank Account Application"
        },
        fields: [
            {
                key: "fullName",
                label: {
                    hi: "पूरा नाम",
                    te: "పూర్తి పేరు",
                    en: "Full name"
                },
                question: {
                    hi: "कृपया अपना पूरा नाम बताइए।",
                    te: "దయచేసి మీ పూర్తి పేరు చెప్పండి.",
                    en: "Please tell me your full name."
                },
                required: true
            },
            {
                key: "age",
                label: {
                    hi: "उम्र",
                    te: "వయస్సు",
                    en: "Age"
                },
                question: {
                    hi: "आपकी उम्र कितनी है?",
                    te: "మీ వయస్సు ఎంత?",
                    en: "How old are you?"
                },
                required: true
            },
            {
                key: "address",
                label: {
                    hi: "पता",
                    te: "చిరునామా",
                    en: "Address"
                },
                question: {
                    hi: "आपका पूरा पता क्या है?",
                    te: "మీ పూర్తి చిరునామా ఏమిటి?",
                    en: "What is your full address?"
                },
                required: true
            },
            {
                key: "occupation",
                label: {
                    hi: "व्यवसाय",
                    te: "వృత్తి",
                    en: "Occupation"
                },
                question: {
                    hi: "आप क्या काम करते हैं?",
                    te: "మీరు ఏ పని చేస్తారు?",
                    en: "What is your occupation?"
                },
                required: true
            },
            {
                key: "annualIncome",
                label: {
                    hi: "वार्षिक आय",
                    te: "వార్షిక ఆదాయం",
                    en: "Annual income"
                },
                question: {
                    hi: "आपकी अनुमानित वार्षिक आय कितनी है?",
                    te: "మీ అంచనా వార్షిక ఆదాయం ఎంత?",
                    en: "What is your approximate annual income?"
                },
                required: true
            }
        ]
    },
    pension: {
        title: {
            hi: "सरकारी पेंशन आवेदन",
            te: "ప్రభుత్వ పెన్షన్ దరఖాస్తు",
            en: "Government Pension Application"
        },
        fields: [
            {
                key: "fullName",
                label: {
                    hi: "पूरा नाम",
                    te: "పూర్తి పేరు",
                    en: "Full name"
                },
                question: {
                    hi: "कृपया अपना पूरा नाम बताइए।",
                    te: "దయచేసి మీ పూర్తి పేరు చెప్పండి.",
                    en: "Please tell me your full name."
                },
                required: true
            },
            {
                key: "age",
                label: {
                    hi: "उम्र",
                    te: "వయస్సు",
                    en: "Age"
                },
                question: {
                    hi: "आपकी उम्र कितनी है?",
                    te: "మీ వయస్సు ఎంత?",
                    en: "How old are you?"
                },
                required: true
            },
            {
                key: "address",
                label: {
                    hi: "पता",
                    te: "చిరునామా",
                    en: "Address"
                },
                question: {
                    hi: "आपका पूरा पता क्या है?",
                    te: "మీ పూర్తి చిరునామా ఏమిటి?",
                    en: "What is your full address?"
                },
                required: true
            },
            {
                key: "bankAccount",
                label: {
                    hi: "बैंक खाता नंबर",
                    te: "బ్యాంక్ ఖాతా సంఖ్య",
                    en: "Bank account number"
                },
                question: {
                    hi: "कृपया अपना बैंक खाता नंबर बताइए।",
                    te: "దయచేసి మీ బ్యాంక్ ఖాతా సంఖ్య చెప్పండి.",
                    en: "Please tell me your bank account number."
                },
                required: true
            }
        ]
    }
};

let activeForm = null;
let currentQuestion = 0;
let collectedAnswers = {};

function currentLanguage() {
    return document.getElementById("language").value;
}

function languageText(item) {
    return item[currentLanguage()] || item.en;
}

function showQuestion() {
    const form = formSchemas[activeForm];
    const panel = document.getElementById("conversationPanel");
    const question = document.getElementById("conversationQuestion");
    const input = document.getElementById("answerInput");

    panel.style.display = "block";
    document.getElementById("conversationTitle").textContent =
        languageText(form.title);

    if (currentQuestion >= form.fields.length) {
        showFormPreview();
        return;
    }

    const field = form.fields[currentQuestion];

    question.textContent =
        (currentQuestion + 1) + ". " + languageText(field.question);

    input.value = "";
    input.placeholder = {
        hi: "अपना जवाब यहां लिखें",
        te: "మీ సమాధానాన్ని ఇక్కడ టైప్ చేయండి",
        en: "Type your answer here"
    }[currentLanguage()];

    speak(languageText(field.question));
}

function startConversation(formType) {
    if (!formSchemas[formType]) return;

    activeForm = formType;
    currentQuestion = 0;
    collectedAnswers = {};

    document.getElementById("conversationPanel").style.display = "block";
    document.getElementById("formPreview").innerHTML = "";
    document.getElementById("answerInput").style.display = "block";
    document.getElementById("answerButton").style.display = "inline-block";
    document.getElementById("reviewButton").style.display = "inline-block";

    showQuestion();
}

function submitAnswer() {
    if (!activeForm) return;

    const input = document.getElementById("answerInput");
    const answer = input.value.trim();

    if (!answer) {
        const message = {
            hi: "कृपया अपना जवाब बताइए।",
            te: "దయచేసి మీ సమాధానం చెప్పండి.",
            en: "Please enter your answer."
        }[currentLanguage()];

        speak(message);
        return;
    }

    const field = formSchemas[activeForm].fields[currentQuestion];

    if (field.key === "age") {
        const age = Number(answer);

        if (!Number.isInteger(age) || age < 18 || age > 120) {
            const message = {
                hi: "कृपया 18 से 120 के बीच सही उम्र बताइए।",
                te: "దయచేసి 18 నుండి 120 మధ్య సరైన వయస్సు చెప్పండి.",
                en: "Please enter a valid age between 18 and 120."
            }[currentLanguage()];

            speak(message);
            return;
        }
    }

    collectedAnswers[field.key] = answer;
    currentQuestion++;

    showQuestion();
}

function checkApplication() {
    const form = formSchemas[activeForm];

    const missingFields = [];
    const warnings = [];

    form.fields.forEach(field => {
        const answer = collectedAnswers[field.key];

        if (!answer || !String(answer).trim()) {
            missingFields.push(languageText(field.label));
        }
    });

    const age = Number(collectedAnswers.age);

    if (Number.isFinite(age) && age < 18) {
        const messages = {
            hi: "आवेदक की उम्र 18 वर्ष से कम है। बैंक के नियमों के अनुसार अभिभावक की जानकारी की आवश्यकता हो सकती है।",
            te: "దరఖాస్తుదారుడి వయస్సు 18 సంవత్సరాల కంటే తక్కువ. బ్యాంకు నిబంధనల ప్రకారం సంరక్షకుడి వివరాలు అవసరం కావచ్చు.",
            en: "The applicant is under 18. Guardian information may be required depending on the bank's rules."
        };

        warnings.push(messages[currentLanguage()]);
    }

    return {
        complete: missingFields.length === 0,
        missingFields,
        warnings
    };
}


function showFormPreview() {
    const form = formSchemas[activeForm];
    const preview = document.getElementById("formPreview");

    const language = currentLanguage();

    const texts = {
        hi: {
            heading: "आपके फॉर्म का सारांश",
            edit: "बदलें",
            review: "कृपया अपने जवाबों की जांच करें। यह अभी केवल एक ड्राफ्ट है।"
        },
        te: {
            heading: "మీ ఫారం సారాంశం",
            edit: "మార్చండి",
            review: "దయచేసి మీ సమాధానాలను పరిశీలించండి. ఇది ఇంకా డ్రాఫ్ట్ మాత్రమే."
        },
        en: {
            heading: "Your form summary",
            edit: "Edit",
            review: "Please review your answers. This is only a draft."
        }
    };

    const t = texts[language] || texts.en;

    let html = `<h3>${t.heading}</h3>`;

    form.fields.forEach((field, index) => {
        const label = languageText(field.label);
        const answer = collectedAnswers[field.key] || "";

        html += `
            <div style="padding:12px; border-bottom:1px solid #ddd;">
                <strong>${escapeHTML(label)}</strong>
                <p>${escapeHTML(answer)}</p>
                <button type="button" onclick="editAnswer(${index})">
                    ${t.edit}
                </button>
            </div>
        `;
    });
    const result = checkApplication();

if (result.missingFields.length > 0) {
    html += `
        <div style="padding:12px; background:#fff3cd; border-radius:8px;">
            <strong>Missing information:</strong>
            <p>${result.missingFields.map(escapeHTML).join(", ")}</p>
        </div>
    `;
}

if (result.warnings.length > 0) {
    result.warnings.forEach(warning => {
        html += `
            <div style="padding:12px; margin-top:10px; background:#fff3cd; border-radius:8px;">
                ${escapeHTML(warning)}
            </div>
        `;
    });
}

if (result.complete) {
    const messages = {
        hi: "सभी आवश्यक जानकारी भर दी गई है।",
        te: "అవసరమైన సమాచారం మొత్తం నమోదు చేయబడింది.",
        en: "All required information has been provided."
    };

    html += `
        <p style="color:green; font-weight:bold;">
            ${messages[currentLanguage()]}
        </p>
    `;
}

    preview.innerHTML = html;

    document.getElementById("conversationQuestion").textContent =
        t.review;

    document.getElementById("answerInput").style.display = "none";
    document.getElementById("answerButton").style.display = "none";
    document.getElementById("reviewButton").style.display = "none";

    speak(t.review);
}

function editAnswer(index) {
    currentQuestion = index;

    const field = formSchemas[activeForm].fields[index];

    document.getElementById("answerInput").style.display = "block";
    document.getElementById("answerButton").style.display = "inline-block";
    document.getElementById("reviewButton").style.display = "inline-block";

    document.getElementById("answerInput").value =
        collectedAnswers[field.key] || "";

    document.getElementById("formPreview").innerHTML = "";

    showQuestion();
}

function updateConversationLanguage() {
    updateConversationButtons();

    if (!activeForm) return;

    const form = formSchemas[activeForm];

    if (currentQuestion < form.fields.length) {
        const field = form.fields[currentQuestion];
        const question = languageText(field.question);

        document.getElementById("conversationQuestion").textContent =
            (currentQuestion + 1) + ". " + question;

        speak(question);
    } else {
        showFormPreview();
    }
}
document.getElementById("language").addEventListener(
    "change",
    updateConversationLanguage
);
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

document.getElementById("answerButton").addEventListener(
    "click",
    submitAnswer
);

document.getElementById("answerInput").addEventListener(
    "keydown",
    event => {
        if (event.key === "Enter") submitAnswer();
    }
);

document.getElementById("reviewButton").addEventListener(
    "click",
    showFormPreview
);

// Called by the existing microphone and simulated test controls.
window.handleVaniFormInput = 
function findCorrectionField(text) {
    const value = text.toLowerCase();

    const keywords = {
        fullName: [
            "name", "नाम", "పేరు"
        ],
        age: [
            "age", "उम्र", "आयु", "వయస్సు"
        ],
        address: [
            "address", "पता", "చిరునామా"
        ],
        occupation: [
            "occupation", "job", "काम", "व्यवसाय",
            "వృత్తి", "పని"
        ],
        annualIncome: [
            "income", "salary", "आय", "कमाई",
            "ఆదాయం", "జీతం"
        ]
    };

    for (const fieldKey in keywords) {
        if (keywords[fieldKey].some(word => value.includes(word))) {
            return formSchemas[activeForm].fields.findIndex(
                field => field.key === fieldKey
            );
        }
    }

    return -1;
}

window.handleVaniFormInput = function(text) {
    if (!activeForm) {
        processRequest(text);
        return;
    }

    const value = text.toLowerCase();

    const correctionWords = [
        "change", "correct", "edit", "wrong",
        "बदल", "गलत", "सुधार",
        "మార్చ", "తప్పు", "సరిచేయ"
    ];

    const isCorrection = correctionWords.some(
        word => value.includes(word)
    );

    if (isCorrection) {
        const fieldIndex = findCorrectionField(text);

        if (fieldIndex !== -1) {
            currentQuestion = fieldIndex;

            const messages = {
                hi: "ठीक है। कृपया सही जानकारी बताइए।",
                te: "సరే. దయచేసి సరైన సమాచారాన్ని చెప్పండి.",
                en: "Okay. Please provide the correct information."
            };

            speak(messages[currentLanguage()] || messages.en);
            showQuestion();
            return;
        }

        const messages = {
            hi: "कृपया बताइए कि कौन सी जानकारी बदलनी है।",
            te: "ఏ సమాచారాన్ని మార్చాలో దయచేసి చెప్పండి.",
            en: "Please tell me which information you want to change."
        };

        speak(messages[currentLanguage()] || messages.en);
        return;
    }

    document.getElementById("answerInput").value = text;
    submitAnswer();
};
