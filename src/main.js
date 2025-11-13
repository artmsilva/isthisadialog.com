/* =====================
   Main application entry point
   ===================== */
import { MemeSite } from "@components/meme-site.js";
import { SiteControls } from "@components/site-controls.js";
import { TooltipDemo } from "@components/tooltip-demo.js";
import { PopoverDemo } from "@components/popover-demo.js";
import { DialogDemo } from "@components/dialog-demo.js";
import { QuizPanel } from "@components/quiz-panel.js";

/* =====================
   Global event bridge
   ===================== */
document.addEventListener("DOMContentLoaded", () => {
  // All components are registered via their individual modules
  console.log("🎉 Educational chaos loaded successfully!");
});
