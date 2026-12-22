# Latin Whisper (large-v3-turbo), browser build

Converted for transformers.js from [Ken-Z/latin_whisper-large-v3-turbo](https://huggingface.co/Ken-Z/latin_whisper-large-v3-turbo)
(MIT licence), which is `openai/whisper-large-v3-turbo` fine-tuned on the Vox Classica corpus
([Ken-Z/Latin-Audio](https://huggingface.co/datasets/Ken-Z/Latin-Audio), CC BY 4.0).

Changes: exported to ONNX with Optimum, matrix weights quantised to 4 bits (MatMulNBits, block 32), the token
embedding to 8 bits, and the weights split into files under 90 MB. On 60 held-out Vox Classica clips the result
scores 11% word error and 2.6% character error (macrons and punctuation ignored), the same as the original model.
