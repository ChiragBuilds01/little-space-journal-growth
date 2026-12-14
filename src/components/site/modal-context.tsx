import { createContext, useContext, useState, type ReactNode } from "react";
import { ConsultationDialog } from "./ConsultationDialog";
import { JournalDialog } from "./JournalDialog";

type Which = "journal" | "consult" | null;
const Ctx = createContext<{ open: (w: Exclude<Which, null>) => void }>({ open: () => {} });

export function ModalProvider({ children }: { children: ReactNode }) {
  const [which, setWhich] = useState<Which>(null);
  return (
    <Ctx.Provider value={{ open: setWhich }}>
      {children}
      <JournalDialog open={which === "journal"} onOpenChange={(o) => setWhich(o ? "journal" : null)} />
      <ConsultationDialog open={which === "consult"} onOpenChange={(o) => setWhich(o ? "consult" : null)} />
    </Ctx.Provider>
  );
}

export const useModals = () => useContext(Ctx);
