import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { analyzeFridgeImage } from '@/lib/openai';

export const ScannerCamera = () => {
  const webcamRef = useRef<Webcam>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [ingredients, setIngredients] = useState<string | null>(null);

  // Étape 1 : Charger les ingrédients depuis le stockage au démarrage
  useEffect(() => {
    const saved = localStorage.getItem('lastIngredients');
    if (saved) setIngredients(saved);
  }, []);

  // Étape 2 : Sauvegarder dans le stockage quand ils changent
  useEffect(() => {
    if (ingredients) {
      localStorage.setItem('lastIngredients', ingredients);
    } else {
      localStorage.removeItem('lastIngredients');
    }
  }, [ingredients]);

  const capture = async () => {
    setIsLoading(true);
    const imageSrc = webcamRef.current?.getScreenshot();
    
    if (imageSrc) {
      try {
        const detectedIngredients = await analyzeFridgeImage(imageSrc);
        setIngredients(detectedIngredients);
      } catch (error) {
        console.error("Erreur :", error);
        alert("Erreur lors de l'analyse.");
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        className="w-full h-full object-cover"
      />

      <button 
        onClick={capture}
        disabled={isLoading}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-8 py-4 rounded-full border border-white/30 text-white font-medium disabled:opacity-50 transition-all z-20"
      >
        {isLoading ? "Analyse en cours..." : "Scanner le frigo"}
      </button>

      {ingredients && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-md">
          <div className="w-full max-w-sm p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-300">
            <h2 className="text-2xl font-bold text-white mb-4">Ingrédients détectés</h2>
            <p className="text-white/90 mb-8 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
              {ingredients}
            </p>
            <button 
              onClick={() => setIngredients(null)}
              className="w-full py-4 bg-white text-black rounded-2xl font-semibold hover:bg-white/90 transition-colors"
            >
              Scanner à nouveau
            </button>
          </div>
        </div>
      )}
    </div>
  );
};