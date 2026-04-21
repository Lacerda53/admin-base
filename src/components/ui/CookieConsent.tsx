"use client";
import React, { useCallback, useEffect } from "react";
import { hasCookie, setCookie } from "cookies-next";
import { Cookie } from "@phosphor-icons/react";
import { Button } from "./button";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = React.useState(false);

  useEffect(() => {
    setShowConsent(!hasCookie("localConsent"));
  }, []);

  const acceptCookie = useCallback(() => {
    setCookie("localConsent", "true", {
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    });
    setShowConsent(false);
  }, []);

  const rejectCookie = useCallback(() => {
    setShowConsent(false);
  }, []);

  if (!showConsent) return <></>;

  return (
    <div className="fixed z-[100] inset-0 bg-slate-700 bg-opacity-70">
      <div className="fixed mx-auto max-w-4xl bottom-0 left-0 right-0 flex flex-col md:flex-row gap-6 items-center justify-between px-4 py-4 bg-gray-100 rounded-xl">
        <div className="px-4 py-2 w-full flex flex-col">
          <div className="flex items-center gap-2 text-xl text-secondary font-bold">
            <Cookie size={32} />
            <h4>Esse site usa cookies</h4>
          </div>
          <span className="text-dark text-base mt-2">
            Nós armazenamos dados temporariamente para melhorar a experiência do
            usuário. Ao aceitar você concorda com todos os cookies e garante a
            melhor experiencia no site.
          </span>
          <span className="text-pink-800 text-sm mt-2 font-semibold">
            OBS: Esses cookies não são de comer😬
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="lg" onClick={rejectCookie}>
            Recusar
          </Button>
          <Button variant="secondary" size="lg" onClick={acceptCookie}>
            Aceitar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
