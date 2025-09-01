import { createContext, useContext, useState } from "react";

const LoadingContext = createContext();

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-[9999]">
          <div className="w-12 h-12 relative">
            <div className="absolute inset-0 rounded-full border-[3px] border-gray-300 opacity-20"></div>
            <div className="absolute inset-0 rounded-full border-[3px] border-blue-600 border-t-transparent animate-spin"></div>
          </div>
        </div>
      )}
      {children}
    </LoadingContext.Provider>
  );
};
