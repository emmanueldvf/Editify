export function applyEffects(baseStyle = {}, effectName) {
  let filter = "";

  switch (effectName) {
    case "bright":
      filter = "brightness(140%)";
      break;

    case "contrast":
      filter = "contrast(160%)";
      break;

    case "blur":
      filter = "blur(4px)";
      break;

    case "grayscale":
      filter = "grayscale(100%)";
      break;

    case "sepia":
      filter = "sepia(100%)";
      break;

    case "vintage":
      filter = "sepia(50%) contrast(120%) brightness(90%)";
      break;

    case "cinematic":
      filter = "contrast(125%) saturate(85%) brightness(95%)";
      break;

    case "glow":
      filter = "brightness(120%) saturate(160%)";
      break;

    case "neon":
      filter = "contrast(160%) saturate(250%)";
      break;

    case "dream":
      filter = "blur(2px) brightness(110%) saturate(120%)";
      break;

    default:
      filter = "";
  }

  return {
    ...baseStyle,
    filter
  };
}