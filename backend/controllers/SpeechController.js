class SpeechController {

    constructor(speechService) {
        this.speechService = speechService;
    }

    async transcribe(req, res) {
        try {
            if (!req.body || req.body.length === 0) {
                return res.status(400).json({ error: "Audio file is required" });
            }
            const transcript = await this.speechService.transcribeAudio(req.body);
            res.status(200).json({ transcript });
        }
        catch (error) {
            console.log("Speech error:", error);
            res.status(500).json({ error: error.message });
        }
    }
}

export default SpeechController;