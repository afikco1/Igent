// קובע את כיוון ההודעה לפי השפה שרוב הטקסט כתוב בה.
// כך גם תשובה בעברית שמתחילה במילה באנגלית מוצגת מימין לשמאל.
export function getTextDirection(text: string): 'rtl' | 'ltr' {
  const withoutCode = text.replace(/```[\s\S]*?(```|$)/g, '').replace(/`[^`]*`/g, '')
  const hebrew = withoutCode.match(/[\u0590-\u05FF]/g)?.length ?? 0
  const latin = withoutCode.match(/[A-Za-z]/g)?.length ?? 0

  return hebrew > 0 && hebrew >= latin / 2 ? 'rtl' : 'ltr'
}
