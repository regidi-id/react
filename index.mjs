"use client";
import { createElement as h, useEffect, useState, useId } from "react";
import { startLogin } from "@regidi-id/sdk/browser";
const labels = {
  en: ["Connecting…", "Could not connect. Try again."],
  es: ["Conectando…", "No se pudo conectar. Intenta de nuevo."],
  pt: ["Conectando…", "Não foi possível conectar. Tente novamente."],
  fr: ["Connexion…", "Échec de connexion. Réessayez."],
  it: ["Connessione…", "Connessione non riuscita. Riprova."],
  de: ["Verbinden…", "Verbindung fehlgeschlagen. Erneut versuchen."],
  hi: ["जुड़ रहा है…", "कनेक्शन विफल रहा। फिर प्रयास करें।"],
  ja: ["接続中…", "接続できません。再試行してください。"],
  ar: ["جارٍ الاتصال…", "تعذر الاتصال. حاول مرة أخرى."],
};
export function RegidiButton({
  lang = "en",
  dir,
  theme = "auto",
  className,
  unstyled,
  style,
  disabled,
  email,
  endpoint,
  onStart,
  onError,
} = {}) {
  const [status, set] = useState(""),
    id = useId(),
    locale = lang.split("-")[0].toLowerCase();
  const [loading, error] = labels[locale] ?? labels.en;
  useEffect(() => {
    const reset = () => set("");
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);
  const busy = status === "busy";
  async function click() {
    set("busy");
    try {
      if (onStart) {
        await onStart();
        set("");
      } else await startLogin({ endpoint, email });
    } catch (e) {
      set("error");
      onError?.(e);
    }
  }
  return h(
    "span",
    {
      lang,
      dir: dir ?? (locale === "ar" ? "rtl" : undefined),
      style: unstyled ? undefined : { display: "inline-grid", maxWidth: "100%" },
    },
    h(
      "button",
      {
        type: "button",
        disabled: disabled || busy,
        onClick: click,
        "aria-busy": busy,
        "aria-describedby": id,
        className,
        style: unstyled
          ? style
          : {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: ".6em",
              padding: ".65em 1.2em",
              borderRadius: "2em",
              font: "inherit",
              cursor: busy ? "wait" : disabled ? "default" : "pointer",
              border: "1px solid currentColor",
              colorScheme: theme === "auto" ? "light dark" : theme,
              color: "CanvasText",
              background: "Canvas",
              ...style,
            },
      },
      h("img", {
        alt: "",
        width: 24,
        height: 24,
        src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB4PSIxIiB5PSIxIiB3aWR0aD0iOTgiIGhlaWdodD0iOTgiIHJ4PSIyMiIgZmlsbD0iIzE4MTkxNiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMuNjUzMTc5MTkwNzUxNDQ0NiAyLjc3NDU2NjQ3Mzk4ODQzNikgc2NhbGUoMC40MzkzMDYzNTgzODE1MDI5KSI+PHBhdGggZmlsbD0iI0U4RTZEQiIgZD0iTTM0LDYxIEwzNCw2MiBMMzIsNjUgTDMyLDY3IEwzMSw2OCBMMzEsOTcgTDMyLDk3IEwzMyw5NiBMMzQsOTYgTDM1LDk1IEwzOCw5NCBMNDAsOTIgTDQzLDkxIEw0NSw4OSBMNDgsODggTDUwLDg2IEw1MSw4NiBMNTIsODUgTDUzLDg1IEw1NCw4NCBMNTUsODQgTDYwLDgxIEw2Myw4MSBMNjQsODAgTDY2LDgwIEw2Nyw3OSBMNzAsNzggTDcyLDc2IEw3Myw3NiBMNzQsNzUgTDc3LDc0IEw3OSw3MiBMODAsNzIgTDgxLDcxIEw4NCw3MCBMODYsNjggTDg3LDY4IEw4OCw2NyBMODksNjcgTDkwLDY2IEw5Myw2NSBMOTUsNjMgTDk2LDYzIEw5Nyw2MiBMOTgsNjIgTDEwMyw1OSBMMTA5LDU5IEwxMTAsNjAgTDExMSw2MCBMMTE2LDY0IEwxMTYsNjUgTDExOCw2OCBMMTE4LDc5IEwxMTksODAgTDExOCw4MSBMMTE4LDgyIEwxMTksODMgTDExOCw4NCBMMTE4LDg1IEwxMTksODYgTDExOSw5OSBMMTE4LDEwMCBMMTE4LDEwNiBMMTE5LDEwNyBMMTE5LDEwOCBMMTI0LDExMiBMMTI3LDExMyBMMTI5LDExNSBMMTMyLDExNiBMMTM0LDExOCBMMTM1LDExOCBMMTQwLDEyMSBMMTQzLDExOCBMMTQzLDQ5IEwxNDIsNDggTDE0Miw0NSBMMTQxLDQ0IEwxNDEsNDIgTDE0MCw0MSBMMTM5LDM4IEwxMzYsMzUgTDEzNiwzNCBMMTM1LDMzIEwxMzQsMzMgTDEzMSwzMCBMMTMwLDMwIEwxMjksMjkgTDEyNiwyOCBMMTI0LDI2IEwxMjMsMjYgTDExOCwyMyBMMTE2LDIzIEwxMTUsMjIgTDExMiwyMiBMMTExLDIxIEwxMDMsMjEgTDEwMiwyMiBMOTgsMjIgTDk3LDIzIEw5NSwyMyBMOTQsMjQgTDkzLDI0IEw5MiwyNSBMOTEsMjUgTDkwLDI2IEw4NywyNyBMODUsMjkgTDgyLDMwIEw4MCwzMiBMNzksMzIgTDc4LDMzIEw3NSwzNCBMNzMsMzYgTDcyLDM2IEw3MSwzNyBMNjgsMzggTDY2LDQwIEw2NSw0MCBMNjQsNDEgTDYxLDQyIEw1OSw0NCBMNTgsNDQgTDU3LDQ1IEw1Niw0NSBMNTQsNDcgTDUzLDQ3IEw1Miw0OCBMNDksNDkgTDQ3LDUxIEw0Niw1MSBMNDUsNTIgTDQyLDUzIEw0MCw1NSBMMzksNTUgTDM2LDU4IEwzNiw1OSBaIi8+PHBhdGggZmlsbD0iI0ZGNkEwMCIgZD0iTTE1Niw3MSBMMTU1LDcyIEwxNTUsMTM1IEwxNTEsMTM5IEwxNDksMTM5IEwxNDgsMTQwIEwxNDcsMTQwIEwxNDYsMTM5IEwxNDQsMTM5IEwxNDMsMTM4IEwxNDIsMTM4IEwxNDEsMTM3IEwxMzgsMTM2IEwxMzYsMTM0IEwxMzMsMTMzIEwxMzEsMTMxIEwxMjgsMTMwIEwxMjYsMTI4IEwxMjUsMTI4IEwxMjQsMTI3IEwxMjMsMTI3IEwxMjIsMTI2IEwxMTksMTI1IEwxMTcsMTIzIEwxMTYsMTIzIEwxMTUsMTIyIEwxMTQsMTIyIEwxMDksMTE5IEwxMDcsMTE5IEwxMDYsMTIwIEwxMDQsMTIwIEwxMDMsMTIxIEwxMDIsMTIxIEwxMDAsMTIzIEw5NywxMjQgTDk1LDEyNiBMOTIsMTI3IEw5MCwxMjkgTDg5LDEyOSBMODgsMTMwIEw4NSwxMzEgTDgzLDEzMyBMODAsMTM0IEw3OCwxMzcgTDc4LDEzOSBMODAsMTQxIEw4MywxNDIgTDg1LDE0NCBMODgsMTQ1IEw5MCwxNDcgTDkxLDE0NyBMOTIsMTQ4IEw5NSwxNDkgTDEwMCwxNTMgTDEwMSwxNTMgTDEwMiwxNTQgTDEwMywxNTQgTDEwNSwxNTYgTDEwNiwxNTYgTDEwNywxNTcgTDExMCwxNTggTDExNSwxNjIgTDExOCwxNjMgTDEyMCwxNjUgTDEyMywxNjYgTDEyNSwxNjggTDEyOCwxNjkgTDEzMCwxNzEgTDEzMywxNzIgTDEzNSwxNzQgTDEzNiwxNzQgTDEzOSwxNzYgTDE0MSwxNzYgTDE0MiwxNzcgTDE0NiwxNzcgTDE0NywxNzggTDE1MywxNzggTDE1NCwxNzcgTDE1OCwxNzcgTDE1OSwxNzYgTDE2MiwxNzYgTDE2MywxNzUgTDE2NiwxNzQgTDE2OCwxNzIgTDE2OSwxNzIgTDE3MCwxNzEgTDE3MywxNzAgTDE3NSwxNjggTDE3OCwxNjcgTDE4MSwxNjQgTDE4MiwxNjQgTDE4NSwxNjEgTDE4NSwxNjAgTDE4NywxNTggTDE4NywxNTcgTDE5MCwxNTIgTDE5MCwxNTAgTDE5MSwxNDkgTDE5MSwxMzkgTDE5MiwxMzggTDE5MiwxMTIgTDE5MSwxMTEgTDE5MSwxMDkgTDE5MiwxMDggTDE5MiwxMDQgTDE5MSwxMDMgTDE5MSw5OSBMMTkwLDk4IEwxOTAsOTYgTDE4OSw5NSBMMTg4LDkyIEwxODYsOTAgTDE4Niw4OSBMMTg1LDg4IEwxODQsODggTDE4MSw4NSBMMTgwLDg1IEwxNzksODQgTDE3OCw4NCBMMTc2LDgyIEwxNzUsODIgTDE3NCw4MSBMMTczLDgxIEwxNzIsODAgTDE2OSw3OSBMMTY3LDc3IEwxNjYsNzcgTDE2NSw3NiBMMTYyLDc1IEwxNjAsNzMgTDE1OSw3MyBaIi8+PHBhdGggZmlsbD0iIzNEN0JGRiIgZD0iTTU5LDk1IEw1OCw5NiBMNTYsOTYgTDU0LDk4IEw1Myw5OCBMNTIsOTkgTDQ5LDEwMCBMNDcsMTAyIEw0NCwxMDMgTDQyLDEwNSBMNDEsMTA1IEw0MCwxMDYgTDM3LDEwNyBMMzUsMTA5IEwzMiwxMTAgTDI0LDExOCBMMjQsMTE5IEwyMywxMjAgTDIzLDEyMSBMMjAsMTI2IEwyMCwxMzEgTDE5LDEzMiBMMTksMTM5IEwyMCwxNDAgTDIwLDE1MSBMMjEsMTUyIEwyMSwxNTQgTDIyLDE1NSBMMjMsMTU4IEwyNSwxNjAgTDI1LDE2MSBMMzIsMTY4IEwzNSwxNjkgTDM3LDE3MSBMNDAsMTcyIEw0MiwxNzQgTDQ1LDE3NSBMNDcsMTc3IEw0OCwxNzcgTDQ5LDE3OCBMNTAsMTc4IEw1MiwxODAgTDUzLDE4MCBMNTQsMTgxIEw1NywxODIgTDU5LDE4NCBMNjIsMTg1IEw2NCwxODcgTDY3LDE4OCBMNjksMTkwIEw3MCwxOTAgTDczLDE5MiBMNzUsMTkyIEw3NiwxOTMgTDc4LDE5MyBMNzksMTk0IEw4NiwxOTQgTDg3LDE5MyBMOTAsMTkzIEw5MSwxOTIgTDkzLDE5MiBMOTUsMTkwIEw5OCwxODkgTDEwMCwxODcgTDEwMywxODYgTDEwNSwxODQgTDEwNiwxODQgTDEwNywxODMgTDEwOCwxODMgTDExMCwxODEgTDExMywxODAgTDExNSwxNzggTDExNiwxNzggTDExNiwxNzYgTDExNSwxNzYgTDExMCwxNzIgTDEwOSwxNzIgTDEwOCwxNzEgTDEwNSwxNzAgTDEwMywxNjggTDEwMCwxNjcgTDk4LDE2NSBMOTUsMTY0IEw5MywxNjIgTDkwLDE2MSBMODgsMTU5IEw4NSwxNTggTDgzLDE1NiBMODAsMTU1IEw3OCwxNTMgTDc1LDE1MiBMNzMsMTUwIEw3MCwxNDkgTDY4LDE0NyBMNjUsMTQ2IEw2MiwxNDMgTDYyLDE0MiBMNjEsMTQxIEw2MSwxMzUgTDYyLDEzNCBMNjMsMTMxIEw2NCwxMzAgTDY1LDEzMCBMNjcsMTI4IEw3MCwxMjcgTDcyLDEyNSBMNzUsMTI0IEw3NywxMjIgTDgwLDEyMSBMODIsMTE5IEw4NSwxMTggTDg3LDExNiBMODgsMTE2IEw4OSwxMTUgTDkwLDExNSBMOTIsMTEzIEw5MywxMTMgTDk0LDExMiBMOTQsMTEwIEw5MywxMTAgTDkxLDEwOCBMODgsMTA3IEw4NiwxMDUgTDgzLDEwNCBMODEsMTAyIEw3OCwxMDEgTDc2LDk5IEw3Myw5OCBMNzEsOTYgTDY5LDk2IEw2OCw5NSBaIi8+PC9nPjwvc3ZnPg==",
      }),
      h("bdi", { dir: "ltr" }, "Regidi-ID"),
    ),
    h("span", { role: "status", id }, busy ? loading : status ? error : ""),
  );
}
