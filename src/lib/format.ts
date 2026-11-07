/** tel: link from a display number such as "+44 7874 042225". */
export function tel(display: string) {
  return `tel:${display.replace(/[^\d+]/g, "")}`;
}
