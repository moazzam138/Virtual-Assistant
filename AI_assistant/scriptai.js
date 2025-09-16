let btn = document.querySelector("#btn");
let content = document.querySelector("#content");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let hours = day.getHours();
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir");
    } else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir");
    } else {
        speak("Good Evening Sir");
    }
}

window.addEventListener('load', () => {
   setTimeout(() => {
            wishMe();
        }, 1000); 
});

function getNews() {
    speak("Opening the latest news for you.");
    window.open("https://news.google.com/topstories?hl=en-IN&gl=IN&ceid=IN:en", "_blank");
}


let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase()); // lowercase for easier matching
};

btn.addEventListener("click", () => {
    recognition.start();
});

function takeCommand(message) {
    if (message.includes("hello max")||message.includes("hello")){
        speak("hello sir, what can I help you with?");
    }
    else if(message.includes("who are you")){
        speak("I am virtual assistant,created by Moazzam Husain");
    }
    else if (message.includes("what can you do?")) {
        speak("I can tell you the time, date, latest news, open websites, answer some basic questions and do basic calculations");
    }
    else if(message.includes("open youtube")){
        speak("opening youtube");
        window.open("https://www.youtube.com/","_blank");
    }
    else if(message.includes("open google")){
        speak("opening google");
        window.open("https://www.google.com/","_blank");
    }
    else if (message.includes("open calculator")) {
    speak("opening calculator...");
    window.open("calculator://"); // this will open my desktop apps
    } 
    else if (message.includes("open whatsapp") || message.includes("open whats app")) {
    speak("opening whatsapp...");
    window.open("whatsapp://");
    }
    else if (message.includes("time")) {
    let time = new Date().toLocaleString(undefined, {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: true   //  ensures AM/PM or 12 hours format if i give hour12:FALSE --they give 24 hours format time
    });
    speak("The time is " + time);
    }
    else if (message.includes("date")) {
    let date = new Date().toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year:"2-digit",
    });
    speak("The date is " + date);
    }

     else if (message.includes("news")) {
        getNews();
    }

    else if (message.includes("calculate")) {
    try {
        let expression = message.replace("calculate", "").trim();
        let result = eval(expression); //  simple math only
        speak(`The answer is ${result}`);
    } catch {
        speak("Sorry, I could not calculate that.");
    }
    }

    else{
        let searchtext="this is what i found on internet regarding" + message.replace("Max", "");
        speak(searchtext);
        window.open(`https://www.google.com/search?q=${message.replace("Nova","")}`,"_blank");
    }
}
