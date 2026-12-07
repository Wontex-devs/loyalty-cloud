import { BellOff } from "lucide-react";

/** Al sumar un sello: el iPhone del cliente no está conectado. Se dice en caja, con el cliente todavía enfrente. */
export function AvisoSinConectar() {
  return (
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning-bg p-3 text-sm text-ink">
      <BellOff className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
      <p>
        <span className="font-medium">Su iPhone no está conectado:</span> no verá este sello en Wallet ni le llegan los avisos. Pídele que abra el enlace de su tarjeta y siga los pasos.
      </p>
    </div>
  );
}
