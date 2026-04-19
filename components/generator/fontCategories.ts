// Re-export from the central font library so UI components have a single
// import surface. The library owns the data; this file owns nothing.

export {
  FONTS,
  FONT_CATEGORIES,
  TOTAL_FONT_COUNT,
  getFont,
  renderFont,
  type FontDef,
  type FontCategory,
  type FontTransform,
} from "@/lib/fontLibrary";
