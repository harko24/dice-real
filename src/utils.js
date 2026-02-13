export function playSound(number) {
    const audio = new Audio(`/sounds/${number}.mp3`);
    audio.play();
}

export function sayNumber(number) {
    const msg = new SpeechSynthesisUtterance(number.toString());

    msg.lang = 'bs-BA';

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find((v) => /female/i.test(v.name)) || voices[0];

    msg.voice = femaleVoice;
    msg.rate = 1;
    msg.pitch = 1;

    window.speechSynthesis.speak(msg);
}
