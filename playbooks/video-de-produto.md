# Playbook: vídeo de produto

Objetivo: vídeo curto de divulgação/demo, gerado por código ou editado com IA.

## Stack principal
- Geração por código: [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0) ou [Revideo](https://github.com/redotvideo/revideo) (MIT). Pipeline completo dirigido por agente: [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) (AGPL-3.0).
- Montagem: [MoviePy](https://github.com/Zulko/moviepy) (MIT) + [FFmpeg](https://ffmpeg.org/) (LGPL/GPL conforme build).
- Voz/legenda: [Kokoro](https://github.com/hexgrad/kokoro) (Apache-2.0) para TTS; [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT) para transcrição/legenda.
- Animação leve: [Lottie](https://github.com/airbnb/lottie-web) (MIT no player; conferir licença de cada animação).
- Música/efeitos: [Freesound](https://freesound.org/) (licença por som — prefira CC0) ou trilha gerada local com [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) (MIT, código e pesos).

## Alternativa de estilo diferente
Motion graphics explicativo: [Motion Canvas](https://motioncanvas.io/) (MIT) ou [Manim](https://www.manim.community/) (MIT). Curinga: [OpenCut](https://github.com/OpenCut-app/OpenCut) (MIT) para edição manual rápida. Remotion é forte, mas é REA (licença própria, não OSS): só com os termos dele.

## Passos
1. Roteiro de 30–60s: problema, produto, prova, chamada.
2. Gere cenas por código (reprodutível) em vez de editar na mão.
3. Voz + legenda queimada; confira direitos de música/imagem.
4. Exporte 16:9 e 9:16; revise os primeiros 3 segundos.
