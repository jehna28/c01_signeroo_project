// talk to deepgram to transcribe audio files
class SpeechService {
    constructor(deepgramApiKey) {
        this.deepgramApiKey = deepgramApiKey;
    }

    async transcribeAudio(audioBuffer) {
        const response = await fetch(
            "https://api.deepgram.com/v1/listen?model=nova-3&smart_format=true",
            {
                method: "POST",
                headers: {
                    'Authorization': `Token ${this.deepgramApiKey}`,
                    "Content-Type": "audio/webm"
                },
                body: audioBuffer
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.log("Deepgram API error:", errorText);
            throw new Error("Deepgram API fail");
        }
        const result = await response.json();
        return result.results.channels[0].alternatives[0].transcript;
    }
}

export default SpeechService;