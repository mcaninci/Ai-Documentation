// Cekim plani: metin.txt'teki her cumle icin bir sahne. Claude Code bunu konuna gore yazar.
import type { SahneAdi, SahneProps } from "./sahneler";

type Plan = { sahne: SahneAdi } & Pick<SahneProps, "baslik" | "maddeler" | "medya">;

export const PLAN: Plan[] = [
  { sahne: "HookBaslik", baslik: "Saat neden yok?" },
  { sahne: "BolunmusListe", maddeler: ["Zamanı unutursun", "Daha uzun oynarsın", "Teori bu"] },
  { sahne: "Damga", baslik: "Saat yok = daha çok oyun", maddeler: ["KANITLANMADI"] },
  { sahne: "YorumCTA", baslik: "Sıradaki için takip et", maddeler: ["devam"] },
];
