import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Copy, FileDown, Link2, Loader2, Lock, Mail, Presentation } from "lucide-react";
import { Button } from "@/components/ui-kit/Button";
import { Modal } from "@/components/ui-kit/Modal";
import { type Deck } from "@/data/decks";
import { cn } from "@/lib/utils";

type Tab = "link" | "export";

export function ShareDialog({
  open,
  onClose,
  deck,
}: {
  open: boolean;
  onClose: () => void;
  deck: Deck;
}) {
  const [tab, setTab] = useState<Tab>("link");
  const [permission, setPermission] = useState("view");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  const shareUrl = `https://slidely.app/p/${deck.id.replace("deck-", "")}`;

  useEffect(() => {
    if (!open) {
      setCopied(false);
      setBusy(null);
    }
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link skopiowany");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Nie udało się skopiować", { description: "Skopiuj link ręcznie." });
    }
  };

  const simulateExport = (format: string) => {
    setBusy(format);
    window.setTimeout(() => {
      setBusy(null);
      toast.success(`Eksport ${format} gotowy (demo)`, {
        description: "W wersji demonstracyjnej plik nie jest pobierany.",
      });
    }, 1500);
  };

  return (
    <Modal open={open} onClose={onClose} className="sm:max-w-[520px]" labelledBy="share-title">
      <p className="mono-label text-white/30">Udostępnianie</p>
      <h2 id="share-title" className="mt-2 pr-10 font-display text-[24px] tracking-[-0.02em]">
        Podziel się „{deck.title}”
      </h2>

      <div className="mt-5 flex rounded-full border border-white/10 bg-white/[0.03] p-0.5">
        {(
          [
            ["link", "Link", Link2],
            ["export", "Eksport", FileDown],
          ] as [Tab, string, typeof Link2][]
        ).map(([value, label, Icon]) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] transition-colors",
              tab === value ? "bg-white/10 text-paper" : "text-white/40 hover:text-white/70",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {tab === "link" ? (
        <div className="mt-5">
          <label className="mono-label text-white/30" htmlFor="share-url">
            Link publiczny
          </label>
          <div className="mt-2 flex gap-2">
            <div className="relative flex-1">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/25" />
              <input
                id="share-url"
                readOnly
                value={shareUrl}
                className="h-10 w-full rounded-lg border border-white/10 bg-white/[0.03] pl-9 pr-3 font-mono text-[11.5px] text-white/65 outline-none"
              />
            </div>
            <Button variant="lime" className="h-10 shrink-0 gap-1.5 px-4 text-[12px]" onClick={copy}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Skopiowano" : "Kopiuj"}
            </Button>
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06]">
                  <Mail className="h-3.5 w-3.5 text-white/50" />
                </span>
                <div>
                  <p className="text-[12.5px] text-paper/85">Każdy z linkiem</p>
                  <p className="text-[11px] text-white/35">Bez logowania, bez konta</p>
                </div>
              </div>
              <div className="relative">
                <select
                  value={permission}
                  onChange={(event) => setPermission(event.target.value)}
                  aria-label="Uprawnienia"
                  className="h-8 appearance-none rounded-full border border-white/10 bg-white/[0.04] pl-3 pr-7 text-[11.5px] text-white/60 outline-none"
                >
                  <option value="view" className="bg-[#12141a]">
                    Wyświetlanie
                  </option>
                  <option value="comment" className="bg-[#12141a]">
                    Komentowanie
                  </option>
                  <option value="edit" className="bg-[#12141a]">
                    Edycja
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3 text-[11px] text-white/35">
              <Lock className="h-3 w-3" />
              Link wygasa po 30 dniach. Możesz go w każdej chwili unieważnić.
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-white/25">
            Demonstracja interfejsu — link nie prowadzi do opublikowanej prezentacji.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-2">
          {[
            {
              id: "PDF",
              title: "PDF — do wysyłki",
              description: "Zachowuje typografię i notatki mówcy.",
              icon: FileDown,
            },
            {
              id: "PPTX",
              title: "PowerPoint — do edycji",
              description: "Każdy slajd jako niezależna plansza.",
              icon: Presentation,
            },
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.05] text-white/60">
                <item.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] text-paper/90">{item.title}</p>
                <p className="text-[11px] text-white/35">{item.description}</p>
              </div>
              <Button
                variant="dark"
                size="sm"
                className="h-8 shrink-0 gap-1.5 px-3 text-[11.5px]"
                onClick={() => simulateExport(item.id)}
                disabled={busy !== null}
              >
                {busy === item.id ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <FileDown className="h-3 w-3" />
                )}
                Pobierz
              </Button>
            </div>
          ))}

          <div className="rounded-xl border border-dashed border-white/10 p-3.5">
            <p className="text-[11.5px] leading-relaxed text-white/35">
              W wersji demonstracyjnej eksport jest symulowany. W pełnej wersji plik zawiera
              wszystkie slajdy w wybranym motywie i rozmiarze 16:9.
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
