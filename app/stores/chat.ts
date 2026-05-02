import { defineStore } from "pinia";

export const useChatStore = defineStore("chats", () => {
  const isStreaming = ref(false);
  const streamingContent = ref('');
  const streamingConversationId = ref<string | null>(null);
  const isGenerating = ref(false);
  const generatingJobId = ref<string | null>(null);
  const isHydrated = ref(false);

  const startStream = (conversationId: string) => {
    isStreaming.value = true;
    streamingContent.value = '';
    streamingConversationId.value = conversationId;
    saveToLocalStorage();
  };

  const appendStream = (chunk: string) => {
    streamingContent.value += chunk;
  };

  const endStream = () => {
    isStreaming.value = false;
    streamingContent.value = '';
    streamingConversationId.value = null;
    saveToLocalStorage();
  };

  const setGenerating = (jobId: string | null) => {
    isGenerating.value = jobId !== null;
    generatingJobId.value = jobId;
    saveToLocalStorage();
  };

  const reset = () => {
    isStreaming.value = false;
    streamingContent.value = '';
    streamingConversationId.value = null;
    isGenerating.value = false;
    generatingJobId.value = null;
    saveToLocalStorage();
  };
  const saveToLocalStorage = () => {
    if (import.meta.client) {
      const stateToSave: Partial<ChatState> = {
        isStreaming: isStreaming.value,
        streamingConversationId: streamingConversationId.value,
        isGenerating: isGenerating.value,
        generatingJobId: generatingJobId.value,
      };
      localStorage.setItem('chat-store', JSON.stringify(stateToSave));
    }
  };

  const hydrateFromLocalStorage = () => {
    if (import.meta.client && !isHydrated.value) {
      try {
        const saved = localStorage.getItem('chat-store');
        if (saved) {
          const parsed = JSON.parse(saved);
          isStreaming.value = parsed.isStreaming ?? false;
          streamingConversationId.value = parsed.streamingConversationId ?? null;
          isGenerating.value = parsed.isGenerating ?? false;
          generatingJobId.value = parsed.generatingJobId ?? null;
          streamingContent.value = '';
        }
        isHydrated.value = true;
      } catch (error) {
        console.error('Failed to hydrate chat store:', error);
        isHydrated.value = true;
      }
    }
  };


  if (import.meta.client) {
    hydrateFromLocalStorage();
  }

  return {
    // State
    isStreaming,
    streamingContent,
    streamingConversationId,
    isGenerating,
    generatingJobId,
    isHydrated,
    // Actions
    startStream,
    appendStream,
    endStream,
    setGenerating,
    reset,
    hydrateFromLocalStorage,
    saveToLocalStorage,
  }
})
