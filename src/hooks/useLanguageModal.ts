import { create } from 'zustand'

const useLanguage = create((set) => ({
    language: true,
    setLanguage: (value: boolean) => set((state: any) => ({ language: value })),
}));

export default useLanguage;