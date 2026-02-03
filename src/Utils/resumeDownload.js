/**
 * Secure resume download utility with tracking
 */
export const downloadResume = async () => {
  try {
    console.log("Starting resume download...");

    // Dynamically import the resume PDF (bundled with app)
    const resumeModule =
      await import("../assets/documents/devendran-frontend-engineer-resume.pdf");
    const resumeUrl = resumeModule.default;

    console.log("Resume URL:", resumeUrl);

    // Fetch the PDF file
    const response = await fetch(resumeUrl);

    if (!response.ok) {
      throw new Error(`Failed to fetch resume: ${response.status}`);
    }

    // Convert to blob
    const pdfBlob = await response.blob();

    // Create download link
    const url = window.URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;

    // Generate filename with date
    const today = new Date();
    const dateString = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, "0")}-${today.getDate().toString().padStart(2, "0")}`;
    const filename = `Devendran-Frontend-Engineer-Resume-${dateString}.pdf`;

    link.download = filename;

    // Trigger download
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Track successful download
    trackDownloadEvent();

    console.log("Resume downloaded successfully:", filename);
    return { success: true, filename };
  } catch (error) {
    console.error("Error downloading resume:", error);

    // Fallback: Try direct download from public folder
    try {
      console.log("Trying fallback download...");
      const fallbackLink = document.createElement("a");
      fallbackLink.href = "/resume-fallback.pdf";
      fallbackLink.download = "Devendran-Resume.pdf";
      fallbackLink.target = "_blank";
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);

      trackDownloadEvent(true); // Track as fallback
      return {
        success: true,
        filename: "Devendran-Resume.pdf",
        fallback: true,
      };
    } catch (fallbackError) {
      console.error("Fallback also failed:", fallbackError);
      return { success: false, error: error.message };
    }
  }
};

/**
 * Track download events (optional analytics)
 */
const trackDownloadEvent = (isFallback = false) => {
  // Google Analytics 4 (if configured)
  if (window.gtag) {
    window.gtag("event", "resume_download", {
      event_category: "engagement",
      event_label: isFallback ? "fallback_download" : "secure_download",
      value: 1,
    });
  }

  // Console logging for debugging
  const eventData = {
    type: "resume_download",
    timestamp: new Date().toISOString(),
    method: isFallback ? "fallback" : "secure",
    userAgent: navigator.userAgent,
    referrer: document.referrer,
  };

  console.log("📥 Resume Download Event:", eventData);

  // Store in localStorage for analytics (optional)
  try {
    const downloads = JSON.parse(
      localStorage.getItem("resumeDownloads") || "[]",
    );
    downloads.push(eventData);
    localStorage.setItem(
      "resumeDownloads",
      JSON.stringify(downloads.slice(-50)),
    ); // Keep last 50
  } catch (e) {
    console.log("Could not store download analytics\nError:\n", e);
  }

  // Custom event for other tracking
  window.dispatchEvent(
    new CustomEvent("resumeDownloaded", { detail: eventData }),
  );
};

/**
 * Get download statistics (optional)
 */
export const getDownloadStats = () => {
  try {
    const downloads = JSON.parse(
      localStorage.getItem("resumeDownloads") || "[]",
    );
    return {
      total: downloads.length,
      recent: downloads.slice(-10),
      today: downloads.filter(
        (d) =>
          new Date(d.timestamp).toDateString() === new Date().toDateString(),
      ).length,
    };
  } catch {
    return { total: 0, recent: [], today: 0 };
  }
};

/**
 * Check if resume exists and is accessible
 */
export const checkResumeAvailability = async () => {
  try {
    const resumeModule =
      await import("../assets/documents/devendran-frontend-engineer-resume.pdf");
    const response = await fetch(resumeModule.default);
    return response.ok;
    // eslint-disable-next-line no-unused-vars
  } catch (error) {
    return false;
  }
};
