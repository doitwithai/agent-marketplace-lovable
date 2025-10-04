export function redact(text: string){
  const rules = [
    /[\w._%+-]+@[\w.-]+\.[a-zA-Z]{2,}/g, // emails
    /\b\+?\d[\d\s().-]{6,}\b/g,        // phone-like
    /https?:\/\/\S+/g,                   // urls
  ]
  let out = text
  for (const re of rules) out = out.replace(re, '[redacted]')
  return out
}
