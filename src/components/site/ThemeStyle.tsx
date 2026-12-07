import { themeFontsUrl, themeToCss, type ThemeConfig } from "@/lib/theme";

export function ThemeStyle({ theme }: { theme?: ThemeConfig | undefined }) {
  const css = themeToCss(theme);
  const fonts = themeFontsUrl(theme);
  return (
    <>
      {fonts ? <link rel="stylesheet" href={fonts} /> : null}
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
    </>
  );
}
