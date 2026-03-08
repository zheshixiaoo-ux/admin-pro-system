const mode = import.meta.env.VITE_API_MODE;
export const isMock = mode === "mock";