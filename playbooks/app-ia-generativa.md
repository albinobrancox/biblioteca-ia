# Playbook: app com IA generativa (imagem/áudio)

Objetivo: produto que gera ou transforma imagem, áudio ou vídeo com modelos abertos.

## Stack principal
- Imagem: [ComfyUI](https://github.com/Comfy-Org/ComfyUI) (GPL-3.0 no app) com [FLUX.1 schnell](https://github.com/black-forest-labs/flux) (Apache-2.0 nos pesos schnell) ou [Diffusers](https://github.com/huggingface/diffusers) (Apache-2.0 na lib).
- Áudio: [Whisper](https://github.com/openai/whisper) (MIT) transcrição; [Kokoro](https://github.com/hexgrad/kokoro) (Apache-2.0) ou [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) (Apache-2.0) voz.
- Pós-processamento: [rembg](https://github.com/danielgatis/rembg) (MIT), [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (BSD-3), [GFPGAN](https://github.com/TencentARC/GFPGAN) (Apache-2.0).
- Vídeo: [Wan 2.1/2.2](https://github.com/Wan-Video/Wan2.1) (Apache-2.0).
- Interface: [shadcn/ui](https://ui.shadcn.com/) (MIT) + fila de jobs com progresso visível.

## Alternativa de estilo diferente
Sem GPU própria: API hospedada de provedor (REA — termos e direitos de saída variam; leia antes). Curinga: [InvokeAI](https://github.com/invoke-ai/InvokeAI) (Apache-2.0) como UI pronta. Atenção: pesos de FLUX dev, SD3.5, Hunyuan e MusicGen têm licenças restritivas (REA no catálogo).

## Passos
1. Confira a licença dos pesos exatos, não só do código.
2. Protótipo local com 1 modelo; meça tempo/custo por geração.
3. Fila + cache + limites por usuário antes de abrir.
4. Moderação de entrada/saída e registro de prompts conforme o caso.
