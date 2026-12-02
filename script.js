let trains = JSON.parse(localStorage.getItem("trains")) || [];

const translations = {

    "en-IN": {
        Arrival: (t) => `Attention please! Train number ${t.number}, ${t.name}, is arriving at platform number ${t.platform}.`,
        Departure: (t) => `Train number ${t.number}, ${t.name}, is departing from platform number ${t.platform}.`,
        "On Platform": (t) => `Train number ${t.number}, ${t.name}, has arrived on platform number ${t.platform}.`,
        Cancelled: (t) => `Attention please! Train number ${t.number}, ${t.name}, has been cancelled.`
    },

    "te-IN": {

    Arrival: (t) =>
        `ప్రయాణికులకు గమనిక!
        రైలు నంబర్ ${numberToTelugu(t.number)},
        ${t.name},
        ప్లాట్‌ఫారం నంబర్ ${numberToTelugu(t.platform)}
        మీదకు వస్తోంది.`,

    Departure: (t) =>
        `రైలు నంబర్ ${numberToTelugu(t.number)},
        ${t.name},
        ప్లాట్‌ఫారం నంబర్ ${numberToTelugu(t.platform)}
        నుండి బయలుదేరుతోంది.`,

    "On Platform": (t) =>
        `రైలు నంబర్ ${numberToTelugu(t.number)},
        ${t.name},
        ప్లాట్‌ఫారం నంబర్ ${numberToTelugu(t.platform)}
        మీదకు చేరుకుంది.`,

    Cancelled: (t) =>
        `రైలు నంబర్ ${numberToTelugu(t.number)},
        ${t.name},
        రద్దు చేయబడింది.`
},

    "hi-IN": {
        Arrival: (t) => `कृपया ध्यान दें! ट्रेन नंबर ${t.number}, ${t.name}, प्लेटफॉर्म नंबर ${t.platform} पर आ रही है।`,
        Departure: (t) => `ट्रेन नंबर ${t.number}, ${t.name}, प्लेटफॉर्म नंबर ${t.platform} से रवाना हो रही है।`,
        "On Platform": (t) => `ट्रेन नंबर ${t.number}, ${t.name}, प्लेटफॉर्म नंबर ${t.platform} पर आ चुकी है।`,
        Cancelled: (t) => `ट्रेन नंबर ${t.number}, ${t.name}, रद्द कर दी गई है।`
    },

    "ta-IN": {
        Arrival: (t) => `பயணிகள் கவனத்திற்கு! ரயில் எண் ${t.number}, ${t.name}, நடைமேடை எண் ${t.platform} க்கு வருகிறது.`,
        Departure: (t) => `ரயில் எண் ${t.number}, ${t.name}, நடைமேடை எண் ${t.platform} இலிருந்து புறப்படுகிறது.`,
        "On Platform": (t) => `ரயில் எண் ${t.number}, ${t.name}, நடைமேடை எண் ${t.platform} வந்தடைந்தது.`,
        Cancelled: (t) => `ரயில் எண் ${t.number}, ${t.name}, ரத்து செய்யப்பட்டுள்ளது.`
    },

    "kn-IN": {
        Arrival: (t) => `ಪ್ರಯಾಣಿಕರ ಗಮನಕ್ಕೆ! ರೈಲು ಸಂಖ್ಯೆ ${t.number}, ${t.name}, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸಂಖ್ಯೆ ${t.platform} ಗೆ ಬರುತ್ತಿದೆ.`,
        Departure: (t) => `ರೈಲು ಸಂಖ್ಯೆ ${t.number}, ${t.name}, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸಂಖ್ಯೆ ${t.platform} ನಿಂದ ಹೊರಡುತ್ತಿದೆ.`,
        "On Platform": (t) => `ರೈಲು ಸಂಖ್ಯೆ ${t.number}, ${t.name}, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸಂಖ್ಯೆ ${t.platform} ಗೆ ಬಂದಿದೆ.`,
        Cancelled: (t) => `ರೈಲು ಸಂಖ್ಯೆ ${t.number}, ${t.name}, ರದ್ದಾಗಿದೆ.`
    },

    "ml-IN": {
        Arrival: (t) => `യാത്രക്കാരുടെ ശ്രദ്ധയ്ക്ക്! ട്രെയിൻ നമ്പർ ${t.number}, ${t.name}, പ്ലാറ്റ്ഫോം നമ്പർ ${t.platform} ലേക്ക് വരുന്നു.`,
        Departure: (t) => `ട്രെയിൻ നമ്പർ ${t.number}, ${t.name}, പ്ലാറ്റ്ഫോം നമ്പർ ${t.platform} ൽ നിന്ന് പുറപ്പെടുന്നു.`,
        "On Platform": (t) => `ട്രെയിൻ നമ്പർ ${t.number}, ${t.name}, പ്ലാറ്റ്ഫോം നമ്പർ ${t.platform} ൽ എത്തി.`,
        Cancelled: (t) => `ട്രെയിൻ നമ്പർ ${t.number}, ${t.name}, റദ്ദാക്കിയിരിക്കുന്നു.`
    },

    "bn-IN": {
        Arrival: (t) => `যাত্রীদের দৃষ্টি আকর্ষণ করছি! ট্রেন নম্বর ${t.number}, ${t.name}, প্ল্যাটফর্ম নম্বর ${t.platform} এ আসছে।`,
        Departure: (t) => `ট্রেন নম্বর ${t.number}, ${t.name}, প্ল্যাটফর্ম নম্বর ${t.platform} থেকে ছেড়ে যাচ্ছে।`,
        "On Platform": (t) => `ট্রেন নম্বর ${t.number}, ${t.name}, প্ল্যাটফর্ম নম্বর ${t.platform} এ পৌঁছেছে।`,
        Cancelled: (t) => `ট্রেন নম্বর ${t.number}, ${t.name}, বাতিল করা হয়েছে।`
    },

    "mr-IN": {
        Arrival: (t) => `प्रवाशांनी कृपया लक्ष द्या! गाडी क्रमांक ${t.number}, ${t.name}, प्लॅटफॉर्म क्रमांक ${t.platform} वर येत आहे.`,
        Departure: (t) => `गाडी क्रमांक ${t.number}, ${t.name}, प्लॅटफॉर्म क्रमांक ${t.platform} वरून सुटत आहे.`,
        "On Platform": (t) => `गाडी क्रमांक ${t.number}, ${t.name}, प्लॅटफॉर्म क्रमांक ${t.platform} वर आली आहे.`,
        Cancelled: (t) => `गाडी क्रमांक ${t.number}, ${t.name}, रद्द करण्यात आली आहे.`
    },

    "gu-IN": {
        Arrival: (t) => `મુસાફરો કૃપા કરીને ધ્યાન આપો! ટ્રેન નંબર ${t.number}, ${t.name}, પ્લેટફોર્મ નંબર ${t.platform} પર આવી રહી છે.`,
        Departure: (t) => `ટ્રેન નંબર ${t.number}, ${t.name}, પ્લેટફોર્મ નંબર ${t.platform} પરથી ઉપડી રહી છે.`,
        "On Platform": (t) => `ટ્રેન નંબર ${t.number}, ${t.name}, પ્લેટફોર્મ નંબર ${t.platform} પર આવી ગઈ છે.`,
        Cancelled: (t) => `ટ્રેન નંબર ${t.number}, ${t.name}, રદ કરવામાં આવી છે.`
    },

    "ur-IN": {
        Arrival: (t) => `مسافروں سے گزارش ہے! ٹرین نمبر ${t.number}, ${t.name}, پلیٹ فارم نمبر ${t.platform} پر آ رہی ہے۔`,
        Departure: (t) => `ٹرین نمبر ${t.number}, ${t.name}, پلیٹ فارم نمبر ${t.platform} سے روانہ ہو رہی ہے۔`,
        "On Platform": (t) => `ٹرین نمبر ${t.number}, ${t.name}, پلیٹ فارم نمبر ${t.platform} پر پہنچ گئی ہے۔`,
        Cancelled: (t) => `ٹرین نمبر ${t.number}, ${t.name}, منسوخ کر دی گئی ہے۔`
    }

};


// Add Train

document.getElementById("trainForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let number = document.getElementById("trainNo").value.trim();
    let name = document.getElementById("trainName").value.trim();
    let arrival = document.getElementById("arrivalTime").value;
    let departure = document.getElementById("departureTime").value;
    let platform = document.getElementById("platform").value;

    if (trains.some(t => t.number === number)) {
        alert("This train number already exists!");
        return;
    }

    trains.push({
        number,
        name,
        arrival,
        departure,
        platform,
        status: "Scheduled"
    });

    saveTrains();

    this.reset();

});


// Save Data

function saveTrains() {

    localStorage.setItem("trains", JSON.stringify(trains));

    displayTrains();

}


// Display Trains

function displayTrains(search = "") {

    let list = document.getElementById("trainList");

    list.innerHTML = "";

    trains.forEach((train, index) => {

        if (
            !train.number.toLowerCase().includes(search.toLowerCase()) &&
            !train.name.toLowerCase().includes(search.toLowerCase())
        ) return;

        list.innerHTML += `
        <tr>
            <td>${escapeHTML(train.number)}</td>
            <td>${escapeHTML(train.name)}</td>
            <td>${escapeHTML(train.arrival)}</td>
            <td>${escapeHTML(train.departure)}</td>
            <td>${escapeHTML(train.platform)}</td>
            <td>${escapeHTML(train.status)}</td>

            <td>
                <button class="action-btn arrival"
                onclick="updateStatus(${index}, 'Arrival')">Arrival</button>

                <button class="action-btn departure"
                onclick="updateStatus(${index}, 'Departure')">Departure</button>

                <button class="action-btn platform-btn"
                onclick="updateStatus(${index}, 'On Platform')">On Platform</button>

                <button class="action-btn cancelled"
                onclick="updateStatus(${index}, 'Cancelled')">Cancelled</button>
            </td>

            <td>
                <button class="delete-btn"
                onclick="deleteTrain(${index})">Delete</button>
            </td>
        </tr>
        `;

    });

}


// Prevent HTML injection in train fields

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// Update Train Status and Announce

function updateStatus(index, status) {

    let train = trains[index];

    let language = document.getElementById("language").value;

    let message = translations[language]?.[status]?.(train);

    if (!message) {
        alert("Translation not available.");
        return;
    }

    train.status = status;

    saveTrains();

    document.getElementById("announcementText").textContent = message;

    speak(message, language);

}


// Text To Speech
function numberToTelugu(number) {

    const digits = [
        "సున్నా",
        "ఒకటి",
        "రెండు",
        "మూడు",
        "నాలుగు",
        "ఐదు",
        "ఆరు",
        "ఏడు",
        "ఎనిమిది",
        "తొమ్మిది"
    ];

    return String(number)
        .split("")
        .map(digit => digits[Number(digit)])
        .join(" ");
}

function speak(message, language) {

    let speech = new SpeechSynthesisUtterance(message);

    speech.lang = language;
    speech.rate = 0.85;
    speech.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

}

// Test Voice

document.getElementById("testVoice").addEventListener("click", function() {

    let language = document.getElementById("language").value;

    let testMessages = {
        "en-IN": "Welcome to the railway station.",
        "te-IN": "రైల్వే స్టేషన్ కు స్వాగతం.",
        "hi-IN": "रेलवे स्टेशन में आपका स्वागत है।",
        "ta-IN": "ரயில் நிலையத்திற்கு வரவேற்கிறோம்.",
        "kn-IN": "ರೈಲು ನಿಲ್ದಾಣಕ್ಕೆ ಸ್ವಾಗತ.",
        "ml-IN": "റെയിൽവേ സ്റ്റേഷനിലേക്ക് സ്വാഗതം.",
        "bn-IN": "রেলওয়ে স্টেশনে আপনাকে স্বাগতম।",
        "mr-IN": "रेल्वे स्थानकात आपले स्वागत आहे.",
        "gu-IN": "રેલવે સ્ટેશનમાં આપનું સ્વાગત છે.",
        "ur-IN": "ریلوے اسٹیشن میں خوش آمدید۔"
    };

    speak(testMessages[language], language);

});


// Stop Announcement

document.getElementById("stopVoice").addEventListener("click", function() {

    window.speechSynthesis.cancel();

});


// Search Trains

document.getElementById("searchTrain").addEventListener("input", function() {

    displayTrains(this.value);

});


// Delete Train

function deleteTrain(index) {

    if (confirm("Are you sure you want to delete this train?")) {

        trains.splice(index, 1);

        saveTrains();

    }

}
// Play Devotional Song
document.addEventListener("DOMContentLoaded", function () {

    const song = document.getElementById("devotionalSong");
    const playButton = document.getElementById("playSong");
    const stopButton = document.getElementById("stopSong");

    if (!song || !playButton || !stopButton) {
        console.error("Song elements not found in HTML");
        return;
    }

    playButton.addEventListener("click", async function () {

        try {
            song.muted = false;
            await song.play();
            console.log("Ambika song is playing");

        } catch (error) {
            console.error("Song playback error:", error);
            alert("Unable to play video. Check ambika.mp4 file.");
        }

    });

    stopButton.addEventListener("click", function () {
        song.pause();
        song.currentTime = 0;
        console.log("Song stopped");
    });

});



// Initial Display

displayTrains();