"use client";

import { useState } from "react";
import { StudentInfo } from "@/lib/types";

interface Props {
  onSubmit: (info: StudentInfo) => void;
}

export default function StudentInfoForm({ onSubmit }: Props) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!nom.trim()) {
      newErrors.nom = "Le nom est obligatoire";
    }

    if (!email.trim()) {
      newErrors.email = "L'adresse e-mail est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Adresse e-mail invalide";
    }

    if (!age.trim()) {
      newErrors.age = "L'âge est obligatoire";
    } else if (isNaN(Number(age)) || Number(age) < 1 || Number(age) > 120) {
      newErrors.age = "Âge invalide";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onSubmit({ nom, email, age });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full border border-white/20">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Évaluation IT & Cybersécurité
          </h1>
          <p className="text-gray-600">
            Fondements de l&apos;IT pour la Cybersécurité
          </p>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded-r-xl">
          <p className="text-sm text-amber-800 font-semibold mb-2 flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            Instructions importantes
          </p>
          <ul className="text-xs text-amber-700 space-y-1">
            <li>• Durée: 60 minutes exactement</li>
            <li>• Mode plein écran obligatoire</li>
            <li>• Une seule tentative autorisée</li>
            <li>• Toute violation entraîne une soumission automatique</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="nom"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Nom complet *
            </label>
            <input
              type="text"
              id="nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 outline-none ${
                errors.nom
                  ? "border-red-500 bg-red-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              placeholder="Votre nom complet"
            />
            {errors.nom && (
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                <span>•</span>
                {errors.nom}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Adresse e-mail *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 outline-none ${
                errors.email
                  ? "border-red-500 bg-red-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              placeholder="votre.email@exemple.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                <span>•</span>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="age"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Âge *
            </label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 outline-none ${
                errors.age
                  ? "border-red-500 bg-red-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              placeholder="Votre âge"
              min="1"
              max="120"
            />
            {errors.age && (
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                <span>•</span>
                {errors.age}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            Commencer l&apos;évaluation
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">
          * Tous les champs sont obligatoires
        </p>
      </div>
    </div>
  );
}
