export function applyTransition(transition) {
  switch (transition) {
    case "fade":
      return "transition-fade";

    case "crossfade":
      return "transition-crossfade";

    case "slide-left":
      return "transition-slide-left";

    case "slide-right":
      return "transition-slide-right";

    case "zoom":
      return "transition-zoom";

    case "glitch":
      return "transition-glitch";

    case "flash":
      return "transition-flash";

    case "spin":
      return "transition-spin";

    case "flip3d":
      return "transition-flip3d";

    default:
      return "";
  }
}