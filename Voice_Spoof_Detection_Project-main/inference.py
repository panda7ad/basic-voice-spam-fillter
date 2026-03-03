from transformers import Wav2Vec2Processor, Wav2Vec2ForSequenceClassification
import torch
import torchaudio

# Load pretrained model and processor from HuggingFace
processor = Wav2Vec2Processor.from_pretrained("facebook/wav2vec2-base")
model = Wav2Vec2ForSequenceClassification.from_pretrained("facebook/wav2vec2-base", num_labels=2)

# Load audio sample (replace with your file)
waveform, sample_rate = torchaudio.load("path/to/audio.wav")
if sample_rate != 16000:
    waveform = torchaudio.transforms.Resample(sample_rate, 16000)(waveform)

# Prepare input
inputs = processor(waveform.squeeze(0), sampling_rate=16000, return_tensors="pt", padding=True)

# Predict
with torch.no_grad():
    logits = model(inputs.input_values).logits

predicted_class_id = torch.argmax(logits, dim=-1).item()
print("Predicted class:", predicted_class_id)
