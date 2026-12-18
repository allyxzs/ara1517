
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const DISCLAIMERS: Record<string, string> = {
  en: "Educational notebook only — not legal advice and not a substitute for a lawyer, a data-protection officer or the official regulator (e.g. ANPD in Brazil). Deadlines shown are simplified planning aids; real deadlines, extensions and exemptions vary by law and case — verify with official sources.",
  pt: "Apenas caderno educacional — não é aconselhamento jurídico e não substitui advogado, encarregado de dados ou o órgão oficial (ex.: ANPD no Brasil). Os prazos são simplificações de planejamento; prazos reais, prorrogações e exceções variam conforme a lei e o caso — confirme em fontes oficiais.",
  es: "Solo un cuaderno educativo: no es asesoramiento legal ni sustituye a un abogado, un delegado de protección de datos o el regulador oficial (p. ej. la ANPD en Brasil). Los plazos son simplificaciones de planificación; los plazos reales, prórrogas y excepciones varían según la ley y el caso: verifica en fuentes oficiales.",
};
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const disclaimer = DISCLAIMERS[lang] || DISCLAIMERS.en;
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "-V" || cmd === "version") {
    console.log("ara1517 1.0.0");
  } else if (cmd === "demo") {
    console.log(JSON.stringify(demo(), null, 2));
    console.log("\n" + disclaimer);
  } else if (cmd === "notebook") {
    if (!args[1]) throw new Error("usage: ara1517 notebook <file.json>");
    const input = JSON.parse(readFileSync(args[1], "utf-8"));
    console.log(JSON.stringify(analyze(input), null, 2));
    console.log("\n" + disclaimer);
  } else if (cmd === "grafico") {
    if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log("wrote " + args[1]); }
    else process.stdout.write(graficoSvg());
  } else if (cmd === "serve") {
    serve();
  } else {
    console.error("usage: ara1517 [demo|notebook <file.json>|grafico [path]|serve|--version] [--lang en|pt|es]");
    process.exit(1);
  }
} catch (e) {
  console.error("error: " + String((e as Error).message || e));
  process.exit(1);
}
