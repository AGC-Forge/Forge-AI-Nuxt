
export const AI_MODEL_PROVIDERS: AIModelProvider[] = [
  {
    provider: 'anthropic',
    label: 'Anthropic',
    models: [
      {
        id: 'anthropic/claude-3-haiku',
        label: 'Claude Haiku 3',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-3-sonnet',
        label: 'Claude Sonnet 3',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-3.5-sonnet',
        label: 'Claude Sonnet 3.5',
        skill: 'text'
      },
      {
        id: '~anthropic/claude-opus-latest',
        label: 'Claude Opus Latest',
        skill: 'text'
      },
      {
        id: '~anthropic/claude-sonnet-latest',
        label: 'Claude Sonnet Latest',
        skill: 'text'
      },
      {
        id: '~anthropic/claude-haiku-latest',
        label: 'Claude Haiku Latest',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.1',
        label: 'Claude Opus 4.1',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.5',
        label: 'Claude Opus 4.5',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-3-haiku',
        label: 'Claude Haiku 3',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.6-fast',
        label: 'Claude Opus 4.6 Fast',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-3.5-haiku',
        label: 'Claude Haiku 3.5',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.5',
        label: 'Claude Opus 4.5',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-sonnet-4',
        label: 'Claude Sonnet 4',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-sonnet-4.5',
        label: 'Claude Sonnet 4.5',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-haiku-4.5',
        label: 'Claude Haiku 4.5',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.6',
        label: 'Claude Opus 4.6',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-opus-4.7',
        label: 'Claude Opus 4.7',
        skill: 'text'
      },
      {
        id: 'anthropic/claude-sonnet-4.6',
        label: 'Claude Sonnet 4.6',
        skill: 'text'
      }
    ]
  },
  {
    provider: 'openai',
    label: 'OpenAI',
    models: [
      {
        id: 'openai/gpt-4-vision-preview',
        label: 'GPT-4 Vision Preview',
        skill: 'text'
      },
      {
        id: 'openai/chatgpt-4o-latest',
        label: 'Chat GPT-4o Latest',
        skill: 'text'
      },
      {
        id: 'openai/gpt-4.5-preview',
        label: 'GPT-4.5 Preview',
        skill: 'text'
      },
      {
        id: 'openai/codex-mini',
        label: 'Codex Mini',
        skill: 'text'
      },
      {
        id: 'openai/gpt-4-turbo-preview',
        label: 'GPT-4 Turbo Preview',
        skill: 'text'
      },
      {
        id: '~openai/gpt-latest',
        label: 'GPT Latest',
        skill: 'text'
      },
      {
        id: '~openai/gpt-mini-latest',
        label: 'GPT Mini Latest',
        skill: 'text'
      },
      {
        id: 'openai/gpt-audio-preview',
        label: 'GPT Audio Preview',
        skill: 'audio'
      },
      {
        id: 'openai/gpt-3.5-turbo-instruct-preview',
        label: 'GPT-3.5 Turbo Instruction Preview',
        skill: 'text'
      },
      {
        id: 'openai/o3-pro',
        label: 'O3 Pro',
        skill: 'text'
      },
      {
        id: 'openai/gpt-4',
        label: 'GPT-4',
        skill: 'text'
      },
      {
        id: 'openai/gpt-5-pro',
        label: 'GPT-5 Pro',
        skill: 'text'
      },
      {
        id: 'openai/gpt-5.4-image-2',
        label: 'GPT-5.4 Image 2',
        skill: 'image'
      },
      {
        id: 'openai/gpt-5-image-mini',
        label: 'GPT-5 Image Mini',
        skill: 'image'
      },
      {
        id: 'openai/gpt-5-image-2',
        label: 'GPT-5 Image 2',
        skill: 'image'
      },
      {
        id: 'openai/sora-2-pro',
        label: 'Sora-2 Pro',
        skill: 'video'
      },
      {
        id: 'openai/gpt-audio-mini',
        label: 'GPT Audio Mini',
        skill: 'audio'
      },
      {
        id: 'openai/gpt-4o-audio-preview',
        label: 'GPT-4o Audio Preview',
        skill: 'audio'
      },
      {
        id: 'openai/gpt-audio-preview',
        label: 'GPT Audio Preview',
        skill: 'audio'
      },
    ]
  },
  {
    provider: 'google',
    label: 'Google',
    models: [
      {
        id: 'google/gemini-2.0-flash-expperimental',
        label: 'Gemini 2.0 Flash Experimental',
        skill: 'text'
      },
      {
        id: 'google/gemini-2.5-pro-exp-03-25',
        label: 'Gemini 2.5 Pro Experimental',
        skill: 'text'
      },
      {
        id: 'google/gemini-3-pro-preview',
        label: 'Gemini 3 Pro Preview',
        skill: 'mutimodal'
      },
      {
        id: '~google/gemini-flash-latest',
        label: 'Gemini Flash Latest',
        skill: 'text'
      },
      {
        id: '~google/gemini-pro-latest',
        label: 'Gemini Pro Latest',
        skill: 'mutimodal'
      },
      {
        id: 'google/gemini-2.0-flash-lite-001',
        label: 'Gemini 2.0 Flash Lite 001',
        skill: 'text'
      },
      {
        id: 'google/gemini-2.0-flash-001',
        label: 'Gemini 2.0 Flash 001',
        skill: 'text'
      },
      {
        id: 'google/gemini-3.1-flash-lite-preview',
        label: 'Gemini 3.1 Flash Lite Preview',
        skill: 'text'
      },
      {
        id: 'google/gemini-3.1-pro-preview',
        label: 'Gemini 3.1 Pro Preview',
        skill: 'mutimodal'
      },
      {
        id: 'google/gemini-2.5-flash-lite',
        label: 'Gemini 2.5 Flash Lite',
        skill: 'text'
      },
      {
        id: "google/gemini-2.5-flash",
        label: 'Gemini 2.5 Flash',
        skill: 'text'
      },
      {
        id: 'google/gemini-3-flash-preview',
        label: 'Gemini 3 Flash Preview',
        skill: 'text'
      },
      {
        id: 'google/gemini-2.5-flash-image-preview',
        label: 'Gemini 2.5 Flash Image Preview',
        skill: 'image'
      },
      {
        id: 'google/gemini-3-pro-image-preview',
        label: 'Gemini 3 Pro Image Preview',
        skill: 'image'
      },
      {
        id: 'google/gemini-3.1-flash-image-preview',
        label: 'Gemini 3.1 Flash Image Preview',
        skill: 'image'
      },
      {
        id: 'google/gemini-2.5-flash-image-preview',
        label: 'Gemini 2.5 Flash Image Preview',
        skill: 'image'
      },
      {
        id: "google/lyria-3-clip-preview",
        label: 'Lyria 3 Clip Preview',
        skill: 'audio'
      },
      {
        id: 'google/lyria-3-pro-preview',
        label: 'Lyria 3 Pro Preview',
        skill: 'audio'
      },
      {
        id: 'google/veo-3.1',
        label: 'Veo 3.1',
        skill: 'video'
      },
      {
        id: 'google/veo-3.1-lite',
        label: 'Veo 3.1 Lite',
        skill: 'video'
      },
      {
        id: 'google/veo-3.1-fast',
        label: 'Veo 3.1 Fast',
        skill: 'video'
      },
    ]
  },
  {
    provider: 'xai',
    label: 'XAI',
    models: [
      {
        id: 'x-ai/grok-2',
        label: 'Grok-2',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-2-mini',
        label: 'Grok-2 Mini',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-3-beta',
        label: 'Grok-3 Beta',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-3-mini-beta',
        label: 'Grok-3 Mini Beta',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-3',
        label: 'Grok-3',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-3-mini',
        label: 'Grok-3 Mini',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4.20-multi-agent',
        label: 'Grok-4.20 Multi-Agent',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4.3',
        label: 'Grok-4.3',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4',
        label: 'Grok-4',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-code-fast-1',
        label: 'Grok Code Fast 1',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4-fast',
        label: 'Grok-4 Fast',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4.1-fast',
        label: 'Grok-4.1 Fast',
        skill: 'text'
      },
      {
        id: 'x-ai/grok-4.20-fast',
        label: 'Grok-4.20 Fast',
        skill: 'text'
      },
    ]
  },
  {
    provider: 'deepseek',
    label: 'Deepseek',
    models: [
      {
        id: 'deepseek/deepseek-r1',
        label: 'Deepseek R1',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-v3.2-expperimental',
        label: 'Deepseek Experimental V3.2',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-chat',
        label: 'Deepseek Chat',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-v3.1-terminus',
        label: 'Deepseek V3.1 Terminus',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-chat-v3.1',
        label: 'Deepseek Chat V3.1',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-v4-pro',
        label: 'Deepseek V4 Pro',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-v4-flash',
        label: 'Deepseek V4 Flash',
        skill: 'text'
      },
      {
        id: 'deepseek/deepseek-v3.2',
        label: 'Deepseek V3.2',
        skill: 'text'
      }
    ]
  },
  {
    provider: 'bytedance',
    label: 'Bytedance',
    models: [
      {
        id: 'bytedance/seed-1.6',
        label: 'Bytedance Seed 1.6',
        skill: 'text'
      },
      {
        id: 'bytedance/seed-2.0-mini',
        label: 'Bytedance Seed 2.0 Mini',
        skill: 'text'
      },
      {
        id: 'bytedance/seed-1.6-flash',
        label: 'Bytedance Seed 1.6 Flash',
        skill: 'text'
      },
      {
        id: 'bytedance/seed-2.0-lite',
        label: 'Bytedance Seed 2.0 Lite',
        skill: 'text'
      },
      {
        id: 'bytedance/seedream-4.5',
        label: 'Bytedance Seedream 4.5',
        skill: 'image'
      },
      {
        id: 'bytedance/seedance-1-5-pro',
        label: 'Bytedance Seedance 1.5 Pro',
        skill: 'video'
      },
      {
        id: 'bytedance/seedance-2.0-fast',
        label: 'Bytedance Seedance 2.0 Fast',
        skill: 'video'
      },
      {
        id: 'bytedance/seedance-2.0-pro',
        label: 'Bytedance Seedance 2.0 Pro',
        skill: 'video'
      }
    ]
  },
  {
    provider: 'kling',
    label: 'Kling',
    models: [
      {
        id: 'kwaivgi/kling-video-o1',
        label: 'Kling Video O1',
        skill: 'video'
      },
      {
        id: 'kwaivgi/kling-v3.0-std',
        label: 'Kling V3.0 Standard',
        skill: 'video'
      },
      {
        id: 'kwaivgi/kling-v3.0-pro',
        label: 'Kling V3.0 Pro',
        skill: 'video'
      },
    ]
  },
  {
    provider: 'qwen',
    label: 'Qwen',
    models: [
      {
        id: 'qwen/qwen3.6-plus',
        label: 'Qwen 3.6 Plus',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3.5-flash-02-23',
        label: 'Qwen 3.5 Flash',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-coder-next',
        label: 'Qwen 3 Coder Next',
        skill: 'text'
      },
      {
        id: 'qwen/qwen-2.5-7b-instruct',
        label: 'Qwen 2.5 7B Instruct',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-coder-30b-a3b-instruct',
        label: 'Qwen 3 Coder 30B A3B Instruct',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3.6-flash',
        label: 'Qwen 3.6 Flash',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3.6-max-preview',
        label: 'Qwen 3.6 Max Preview Free',
        skill: 'text'
      },
      {
        id: 'qwen/qwen-turbo',
        label: 'Qwen Turbo',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-coder-plus',
        label: 'Qwen 3 Coder Plus',
        skill: 'text'
      },
      {
        id: 'qwen/qwen-plus',
        label: 'Qwen Plus',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-max',
        label: 'Qwen 3 Max',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-max-thinking',
        label: 'Qwen 3 Max Thinking',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-coder-free',
        label: 'Qwen 3 Coder Free',
        skill: 'text'
      },
      {
        id: 'qwen/qwen3-next-80b-a3b-instruct:free',
        label: 'Qwen 3 Next 80B A3B Instruct Free',
        skill: 'text'
      }
    ]
  },
  {
    provider: "alibaba",
    label: "Alibaba",
    models: [
      {
        id: "alibaba/tongyi-deepresearch-30b-a3b",
        label: "Tongyi Deep Research 30B A3B",
        skill: "text"
      },
      {
        id: "alibaba/wan-2.6",
        label: "Wan AI: Wan 2.6",
        skill: "video"
      },
      {
        id: "alibaba/wan-2.7",
        label: "Wan AI: Wan 2.7",
        skill: "video"
      },
    ]
  },
  {
    provider: "minimax",
    label: "Minimax",
    models: [
      {
        id: "minimax/hailuo-2.3",
        label: "Minimax Hailuo 2.3",
        skill: "video"
      }
    ]
  },
  {
    provider: "openrouter",
    label: "OpenRouter",
    models: [
      {
        id: "openrouter/auto",
        label: "OpenRouter Auto",
        skill: "mutimodal"
      }
    ]
  },
  {
    provider: "sourceful",
    label: "Sourceful",
    models: [
      {
        id: "sourceful/riverflow-v2-max-preview",
        label: "Sourceful Riverflow V2 Max Preview",
        skill: "image"
      },
      {
        id: "sourceful/riverflow-v2-standard-preview",
        label: "Sourceful Riverflow V2 Standard Preview",
        skill: "image"
      },
      {
        id: "sourceful/riverflow-v2-fast-preview",
        label: "Sourceful Riverflow V2 Fast Preview",
        skill: "image"
      },
      {
        id: "sourceful/riverflow-v2-pro",
        label: "Sourceful Riverflow V2 Pro",
        skill: "image"
      },
      {
        id: "sourceful/riverflow-v2-fast",
        label: "Sourceful Riverflow V2 Fast",
        skill: "image"
      }
    ]
  },
  {
    provider: "black-forest-labs",
    label: "Black Forest Labs",
    models: [
      {
        id: "black-forest-labs/flux.2-flex",
        label: "Black Forest Labs Flux 2 Flex",
        skill: "image"
      },
      {
        id: "black-forest-labs/flux.2-klein-4b",
        label: "Black Forest Labs Flux 2 Klein 4B",
        skill: "image"
      },
      {
        id: "black-forest-labs/flux.2-max",
        label: "Black Forest Labs Flux 2 Max",
        skill: "image"
      },
      {
        id: "black-forest-labs/flux.2-pro",
        label: "Black Forest Labs Flux 2 Pro",
        skill: "image"
      },
      {
        id: "black-forest-labs/flux.2-fast",
        label: "Black Forest Labs Flux 2 Fast",
        skill: "image"
      }
    ]
  },
  {
    provider: "google-custom",
    label: "Google Custom",
    models: [
      {
        id: "google-custom/nano-banana",
        label: "Google Custom Nano Banana",
        skill: "image"
      },
      {
        id: "google-custom/gemini",
        label: "Google Custom Gemini",
        skill: "text"
      },
      {
        id: "google-custom/veo",
        label: "Google Custom VEO",
        skill: "text"
      }
    ]
  },
  {
    provider: "grok-custom",
    label: "Grok Custom",
    models: [
      {
        id: "grok-custom/grok-chat",
        label: "Grok Custom Chat",
        skill: "text"
      },
      {
        id: "grok-custom/imagine-image",
        label: "Grok Custom Imagine Image",
        skill: "mutimodal"
      }
    ]
  },
]
