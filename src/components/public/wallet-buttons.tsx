"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCircle2, Gift, Loader2, RefreshCw, TriangleAlert, Wallet } from "lucide-react";
import type { ConexionApple } from "@/lib/wallet/invite";

const savedKey = (token: string) => `lazo:billetera:${token}`;

/**
 * Invitación a guardar la tarjeta en la billetera del celular: Apple Wallet en iPhone y
 * Google Wallet en Android y escritorio (cada una solo si está configurada en el servidor).
 * Sin guardarla no le llegan los avisos de sellos, premios, promociones ni de cercanía.
 * Cuando el cliente ya tocó el botón en este celular, queda solo el botón, sin la invitación.
 * Si no hay billetera para este celular, muestra `fallback` (p. ej. instalar como app).
 */
export function WalletButtons({
  token,
  google,
  apple = false,
  conexion,
  businessName,
  color,
  emphasize = false,
  fallback = null,
}: {
  token: string;
  google: boolean;
  apple?: boolean;
  /** Si este iPhone quedó conectado con Lazo: sin eso no hay avisos ni sellos al día en Wallet. */
  conexion?: ConexionApple;
  businessName: string;
  /** Color de los íconos (el de la marca). */
  color: string;
  /** Recién inscrito: la invitación se muestra aunque ya haya tocado el botón antes. */
  emphasize?: boolean;
  fallback?: React.ReactNode;
}) {
  const [ios, setIos] = useState<boolean | null>(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    try {
      setSaved(localStorage.getItem(savedKey(token)) === "1");
    } catch {
      /* sin almacenamiento: se sigue mostrando la invitación */
    }
  }, [token]);
  if (ios === null) return null;

  const kind = ios ? (apple ? "apple" : null) : google ? "google" : null;
  if (!kind) return <>{fallback}</>;

  const markSaved = () => {
    try {
      localStorage.setItem(savedKey(token), "1");
    } catch {}
  };

  const badge =
    kind === "apple" ? (
      // Insignia oficial de Apple (guía de marca, versión es-MX): no se puede alterar su forma ni su color.
      <a href={`/card/${token}/apple-wallet`} onClick={markSaved} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/apple-wallet/agregar-a-apple-wallet-es-mx.svg" alt="Agregar a Apple Wallet" width={158} height={50} className="mx-auto h-[50px] w-auto" />
      </a>
    ) : (
      // Botón oficial de Google (guía de marca): no se puede alterar su forma ni su color.
      <a href={`/card/${token}/google-wallet`} onClick={markSaved} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/google-wallet/anadir-a-google-wallet-es419.svg" alt="Agregar a la Billetera de Google" width={378} height={50} className="mx-auto h-auto w-full max-w-[378px]" />
      </a>
    );

  if (kind === "apple" && conexion === "sin-conectar") return <SinConectar token={token} onActualizar={markSaved} />;
  if (kind === "apple" && (conexion === "comprobando" || conexion === "conectada"))
    return (
      <div className="mt-4 space-y-2">
        {badge}
        <p role="status" className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#4a4a4a] shadow-card">
          {conexion === "conectada" ? <CheckCircle2 className="size-4 text-success" aria-hidden /> : <Loader2 className="size-4 animate-spin" aria-hidden />}
          {conexion === "conectada" ? "Conectada: te llegan los avisos" : "Comprobando la conexión con tu iPhone…"}
        </p>
      </div>
    );

  if (saved && !emphasize) return <div className="mt-4">{badge}</div>;

  const wallet = kind === "apple" ? "Apple Wallet" : "la Billetera de Google";
  return (
    <section className="mt-4 rounded-2xl bg-white p-4 text-sm text-[#1a1a1a] shadow-card" aria-labelledby="billetera-titulo">
      <div className="flex items-center gap-3">
        <Wallet className="size-6 shrink-0" style={{ color }} aria-hidden />
        <h2 id="billetera-titulo" className="font-semibold">
          Guarda tu tarjeta en {wallet}
        </h2>
      </div>
      <ul className="mt-3 space-y-2 text-[#4a4a4a]">
        <li className="flex items-start gap-2">
          <Bell className="mt-0.5 size-4 shrink-0" style={{ color }} aria-hidden />
          Te avisamos en el celular cada sello que sumes y cuando tu premio esté listo.
        </li>
        <li className="flex items-start gap-2">
          <Gift className="mt-0.5 size-4 shrink-0" style={{ color }} aria-hidden />
          Recibe las promociones de {businessName} y tenla siempre a mano, sin buscar el enlace.
        </li>
      </ul>
      <div className="mt-4">{badge}</div>
    </section>
  );
}

/** El iPhone bajó la tarjeta y no se conectó: qué hacer, y un botón para traerla con los sellos al día. */
function SinConectar({ token, onActualizar }: { token: string; onActualizar: () => void }) {
  return (
    <section className="mt-4 rounded-2xl bg-white p-4 text-sm text-[#1a1a1a] shadow-card" aria-labelledby="sin-conectar-titulo">
      <div className="flex items-center gap-3">
        <TriangleAlert className="size-6 shrink-0 text-warning" aria-hidden />
        <h2 id="sin-conectar-titulo" className="font-semibold">
          Tu tarjeta aún no está conectada
        </h2>
      </div>
      <p className="mt-2 text-[#4a4a4a]">Aunque la veas en Wallet, tus sellos no se actualizan solos ahí ni te llegan los avisos. Tus sellos están guardados. Para conectarla:</p>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-[#4a4a4a]">
        <li>
          Toca el botón de abajo y después <strong className="font-semibold text-[#1a1a1a]">«Añadir»</strong>.
        </li>
        <li>En Wallet, abre la tarjeta, entra a sus detalles y enciende las actualizaciones automáticas.</li>
        <li>Si este mensaje sigue, reinicia tu iPhone y repite el primer paso.</li>
      </ol>
      <a href={`/card/${token}/apple-wallet`} onClick={onActualizar} className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1a1a1a] px-4 font-semibold text-white">
        <RefreshCw className="size-4" aria-hidden /> Actualizar mi tarjeta en Wallet
      </a>
    </section>
  );
}
