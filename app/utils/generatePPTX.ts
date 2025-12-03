import PptxGenJS from "pptxgenjs";
import { Theme, Slide } from "@/types";

export const generatePPTX = async (slides: Slide[], theme: Theme) => {
    const pptx = new PptxGenJS();
    pptx.layout = "LAYOUT_WIDE";

    slides.forEach((slide) => {
        const s = pptx.addSlide();

        if (theme.logo) {
            s.addImage({
                x: 0.25,
                y: 0.25,
                w: 3.0,
                h: 1.0,
                path: theme.logo,
            });
        }

        s.addText(slide.title, {
            x: 0.25,
            y: 1.5,
            w: 9,
            h: 1.0,
            fontSize: 24,
            bold: true,
            color: theme.colors.primary,
            align: "left",
            valign: "top",
            fit: "shrink"
        });

        s.addText(slide.content, {
            x: 0.25,
            y: 2.0, 
            w: 9,
            h: 3.5,
            fontSize: 18,
            color: theme.colors.primary,
            align: "left",
            valign: "top",
            fit: "shrink" 
        });

        s.background = { color: theme.colors.secondary };
    });

    await pptx.writeFile({ fileName: "presentation.pptx" });
  };