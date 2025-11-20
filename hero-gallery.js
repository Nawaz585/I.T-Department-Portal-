// Hero Gallery Initialization
// Creates and animates the hero background gallery

function initializeHeroGallery() {
  const galleryTrack = document.getElementById('hero-gallery-track');
  if (!galleryTrack) return;

  // Get gallery images from localStorage or use defaults
  let galleryImages = [];
  
  try {
    if (typeof PortalData !== 'undefined' && PortalData.getAll) {
      const data = PortalData.getAll();
      galleryImages = data?.home?.hero?.gallery || [];
    }
  } catch (e) {
    console.log('PortalData not available yet');
  }

  // Use default images if no gallery images found
  if (!galleryImages || galleryImages.length === 0) {
    galleryImages = [
      "assets/bg.jpg",
      "assets/culture day 2024.jpg",
      "assets/culture day 24.jpg",
      "assets/Multi cultural day 2022.jpeg",
      "assets/Culture day 2022.jpeg",
      "assets/poster exhibition.jpeg",
      "assets/24 batch.jpg",
      "assets/I T 2022.jpeg",
      "assets/Teachers day.jpg",
      "assets/dept gate.png"
    ].filter(img => img); // Filter out empty strings
  } else {
    // Filter out empty strings from loaded data
    galleryImages = galleryImages.filter(img => img && img.trim() !== '');
  }

  if (galleryImages.length === 0) {
    // Fallback to default background if no gallery images
    galleryTrack.innerHTML = `
      <div style="flex-shrink: 0; width: 100vw; height: 100%; background: url('assets/bg.jpg') center/cover no-repeat;"></div>
    `;
    return;
  }

  // Create the gallery structure with duplicates for seamless loop
  let galleryHTML = '';
  
  // First set of images
  galleryImages.forEach(imageUrl => {
    galleryHTML += `
      <div class="hero-gallery-image-wrapper" style="flex-shrink: 0; width: 100vw; height: 100%;">
        <img src="${imageUrl}" alt="Hero Gallery" class="hero-gallery-image" onerror="this.style.display='none';">
      </div>
    `;
  });

  // Duplicate set for seamless loop
  galleryImages.forEach(imageUrl => {
    galleryHTML += `
      <div class="hero-gallery-image-wrapper" style="flex-shrink: 0; width: 100vw; height: 100%;">
        <img src="${imageUrl}" alt="Hero Gallery" class="hero-gallery-image" onerror="this.style.display='none';">
      </div>
    `;
  });

  galleryTrack.innerHTML = galleryHTML;

  // Adjust animation duration based on number of images
  const totalImages = galleryImages.length * 2; // We have duplicates
  const animationDuration = Math.max(totalImages * 6, 30); // Minimum 30s, 6 seconds per image
  galleryTrack.style.animationDuration = `${animationDuration}s`;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeHeroGallery);
} else {
  initializeHeroGallery();
}

// Re-initialize when content is loaded (for admin updates)
if (typeof window !== 'undefined') {
  window.updateHeroGallery = initializeHeroGallery;
}

