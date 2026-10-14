import html2pdf from "html2pdf.js";

export const exportPDF = () => {
  const element = document.getElementById("menu-pdf");

  const opt = {
    margin: 0.5,
    filename: "brothers-grill-menu.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2, // 🔑 nitidez
      useCORS: true, // 🔑 imágenes externas
    },
    jsPDF: {
      unit: "in",
      format: "letter", // o "a4"
      orientation: "portrait",
    },
  };

  html2pdf().set(opt).from(element).save();
};
