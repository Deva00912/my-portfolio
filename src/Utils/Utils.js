// Utility function to handle smooth scrolling with header offset
export const scrollToSection = (sectionId) => {
  const header = document.querySelector(".header");
  const section = document.getElementById(sectionId);

  if (section) {
    const headerHeight = header ? header.offsetHeight : 100;
    const sectionTop = section.offsetTop - headerHeight - 20;

    window.scrollTo({
      top: sectionTop,
      behavior: "smooth",
    });
  }
};

// Update navigation to use this function
export const setupSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    });
  });
};

export const downloadResume = async () => {
  try {
    // Import resume (bundled with app)
    const resume =
      await import("../assets/documents/devendran-frontend-engineer-resume.pdf");

    // Create download link
    const response = await fetch(resume.default);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    // Create download link
    const link = document.createElement("a");
    link.href = url;
    link.download = `Devendran-Frontend-Engineer-Resume-${new Date().toISOString().slice(0, 10)}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Track download (optional)
    trackDownloadEvent();

    return true;
  } catch (error) {
    console.error("Error downloading resume:", error);
    return false;
  }
};

// Optional tracking function
const trackDownloadEvent = () => {
  // Google Analytics (if using)
  if (window.gtag) {
    window.gtag("event", "resume_download", {
      event_category: "engagement",
      event_label: "Portfolio Resume Download",
    });
  }

  // Console log for debugging
  console.log("Resume downloaded at:", new Date().toLocaleString());
};
