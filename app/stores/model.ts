import { defineStore } from "pinia";

export const useModelStore = defineStore("model", () => {
  const selectedProvider = ref<AIProvider>('openai');
  const selectedModel = ref<AIModel | null>(
    AI_MODEL_PROVIDERS[0]?.models[0] ?? null
  );
  const activeSkill = ref<AISkill>('text');
  const isHydrated = ref(false);

  const filteredModels = computed(() => {
    const providerData = AI_MODEL_PROVIDERS.find(
      (p) => p.provider === selectedProvider.value
    );
    return providerData?.models.filter((m) => m.skill === activeSkill.value) ?? [];
  });

  const currentProviderData = computed(() => {
    return AI_MODEL_PROVIDERS.find(
      (p) => p.provider === selectedProvider.value
    );
  });

  const setProvider = (provider: AIProvider) => {
    const providerData = AI_MODEL_PROVIDERS.find(
      (p) => p.provider === provider
    );

    if (providerData) {

      const matchedModel =
        providerData.models.find((m) => m.skill === activeSkill.value) ??
        providerData.models[0] ??
        null;

      selectedProvider.value = provider;
      selectedModel.value = matchedModel;


      saveToLocalStorage();
    }
  };
  const setModel = (model: AIModel) => {
    selectedModel.value = model;
    saveToLocalStorage();
  };

  const setSkill = (skill: AISkill) => {
    const providerData = AI_MODEL_PROVIDERS.find(
      (p) => p.provider === selectedProvider.value
    );

    const matchedModel = providerData?.models.find(
      (m) => m.skill === skill
    ) ?? null;

    activeSkill.value = skill;
    selectedModel.value = matchedModel;

    if (matchedModel === null) {
      for (const provider of AI_MODEL_PROVIDERS) {
        const fallbackModel = provider.models.find((m) => m.skill === skill);
        if (fallbackModel) {
          selectedProvider.value = provider.provider;
          selectedModel.value = fallbackModel;
          break;
        }
      }
    }

    saveToLocalStorage();
  };

  const autoSelectModel = (skill: AISkill) => {
    for (const provider of AI_MODEL_PROVIDERS) {
      const model = provider.models.find((m) => m.skill === skill);
      if (model) {
        activeSkill.value = skill;
        selectedProvider.value = provider.provider;
        selectedModel.value = model;
        saveToLocalStorage();
        return;
      }
    }
  };

  const saveToLocalStorage = () => {
    if (import.meta.client) {
      const stateToSave = {
        selectedProvider: selectedProvider.value,
        selectedModel: selectedModel.value,
        activeSkill: activeSkill.value,
      };
      localStorage.setItem('model-store', JSON.stringify(stateToSave));
    }
  };
  const hydrateFromLocalStorage = () => {
    if (import.meta.client && !isHydrated.value) {
      try {
        const saved = localStorage.getItem('model-store');
        if (saved) {
          const parsed = JSON.parse(saved);
          selectedProvider.value = parsed.selectedProvider ?? 'anthropic';
          selectedModel.value = parsed.selectedModel ?? AI_MODEL_PROVIDERS[0]?.models[0] ?? null;
          activeSkill.value = parsed.activeSkill ?? 'text';
        }
        isHydrated.value = true;
      } catch (error) {
        console.error('Failed to hydrate model store:', error);
        isHydrated.value = true;
      }
    }
  };
  if (import.meta.client) {
    hydrateFromLocalStorage();

    window.addEventListener('storage', (event) => {
      if (event.key === 'model-store' && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          selectedProvider.value = parsed.selectedProvider;
          selectedModel.value = parsed.selectedModel;
          activeSkill.value = parsed.activeSkill;
        } catch (e) {
          console.error('Storage sync failed:', e);
        }
      }
    });
  }
  return {
    // State
    selectedProvider,
    selectedModel,
    activeSkill,
    isHydrated,
    // Getters
    filteredModels,
    currentProviderData,
    // Actions
    setProvider,
    setModel,
    setSkill,
    autoSelectModel,
    hydrateFromLocalStorage,
    saveToLocalStorage,
  };
})
