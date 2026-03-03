from flask import Flask, request, jsonify
from transformers import Wav2Vec2Processor, Wav2Vec2ForSequenceClassification
import torch
import torchaudio
import io

app = Flask(__name__)

processor = Wav2Vec2Processor.from_pretrained("facebook/wav2vec2-base")
model = Wav2Vec2ForSequenceClassification.from_pretrained("facebook/wav2vec2-base", num_labels=2)
model.eval()

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    audio_bytes = file.read()

    waveform, sample_rate = torchaudio.load(io.BytesIO(audio_bytes))
    if sample_rate != 16000:
        waveform = torchaudio.transforms.Resample(sample_rate, 16000)(waveform)

    inputs = processor(waveform.squeeze(0), sampling_rate=16000, return_tensors="pt", padding=True)

    with torch.no_grad():
        logits = model(inputs.input_values).logits
    predicted_id = torch.argmax(logits, dim=-1).item()
    label_map = {0: 'spoof', 1: 'real'}

    return jsonify({'predicted_label': label_map.get(predicted_id, 'unknown')})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
