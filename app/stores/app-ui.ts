
import { defineStore } from "pinia";

export const useAppUiStore = defineStore('app-ui', () => {
  const sidebarOpen = ref(true);
  const activeConversationId = ref<string | null>(null);
  const activeProjectId = ref<string | null>(null);
  const searchQuery = ref("");
  const showArchived = ref(false);
  const isHydrated = ref(false);


  const setSidebarOpen = (open: boolean) => {
    sidebarOpen.value = open;
    saveToLocalStorage();
  };

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
    saveToLocalStorage();
  };


  const setActiveConversation = (id: string | null) => {
    activeConversationId.value = id;
    saveToLocalStorage();
  };

  const setActiveProject = (id: string | null) => {
    activeProjectId.value = id;
    saveToLocalStorage();
  };

  const setSearchQuery = (q: string) => {
    searchQuery.value = q;
  };

  const setShowArchived = (v: boolean) => {
    showArchived.value = v;
    saveToLocalStorage();
  };

  const resetUI = () => {
    sidebarOpen.value = true;
    activeConversationId.value = null;
    activeProjectId.value = null;
    searchQuery.value = "";
    showArchived.value = false;
    saveToLocalStorage();
  };

  const saveToLocalStorage = () => {
    if (import.meta.client) {
      const stateToSave = {
        sidebarOpen: sidebarOpen.value,
        showArchived: showArchived.value,
        // Optional: save active state juga?
        // activeConversationId: activeConversationId.value,
        // activeProjectId: activeProjectId.value,
      };
      localStorage.setItem('ui-store', JSON.stringify(stateToSave));
    }
  };

  const hydrateFromLocalStorage = () => {
    if (import.meta.client && !isHydrated.value) {
      try {
        const saved = localStorage.getItem('ui-store');
        if (saved) {
          const parsed = JSON.parse(saved);
          sidebarOpen.value = parsed.sidebarOpen ?? true;
          showArchived.value = parsed.showArchived ?? false;
          // Optional: restore active state
          // activeConversationId.value = parsed.activeConversationId ?? null;
          // activeProjectId.value = parsed.activeProjectId ?? null;
        }
        isHydrated.value = true;
      } catch (error) {
        console.error('Failed to hydrate UI store:', error);
        isHydrated.value = true;
      }
    }
  };

  if (import.meta.client) {
    hydrateFromLocalStorage();

    window.addEventListener('storage', (event) => {
      if (event.key === 'ui-store' && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          sidebarOpen.value = parsed.sidebarOpen ?? true;
          showArchived.value = parsed.showArchived ?? false;
        } catch (e) {
          console.error('Storage sync failed:', e);
        }
      }
    });
  }

  return {
    // State
    sidebarOpen,
    activeConversationId,
    activeProjectId,
    searchQuery,
    showArchived,
    isHydrated,
    // Actions
    setSidebarOpen,
    toggleSidebar,
    setActiveConversation,
    setActiveProject,
    setSearchQuery,
    setShowArchived,
    resetUI,
    hydrateFromLocalStorage,
    saveToLocalStorage,
  };
});
