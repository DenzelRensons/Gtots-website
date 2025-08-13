document.addEventListener("DOMContentLoaded", function () {
  // Initialize photo gallery with lightgallery
  const photoGallery = document.getElementById("lightgallery");
  if (photoGallery) {
    lightGallery(photoGallery, {
      plugins: [lgZoom, lgThumbnail],
      speed: 500,
      download: false,
      getCaptionFromTitleOrAlt: false,
      subHtmlSelectorRelative: true,
    });
  }

  // Gallery tab switching
  const galleryTabs = document.querySelectorAll(".gallery-tab");
  const gallerySections = document.querySelectorAll(
    ".photo-gallery-section, .video-gallery-section"
  );

  galleryTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      // Update active tab
      galleryTabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      // Show corresponding section
      const galleryType = this.getAttribute("data-gallery");
      gallerySections.forEach((section) =>
        section.classList.remove("active-gallery")
      );
      document
        .getElementById(`${galleryType}-gallery`)
        .classList.add("active-gallery");
    });
  });

  // Photo gallery filtering
  const photoFilterButtons = document.querySelectorAll(
    ".gallery-filters .filter-btn"
  );
  const photoItems = document.querySelectorAll(".gallery-item");

  photoFilterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Update active filter button
      photoFilterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter items
      const filterValue = this.getAttribute("data-filter");
      photoItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Video gallery filtering
  const videoFilterButtons = document.querySelectorAll(
    ".video-filters .filter-btn"
  );
  const videoItems = document.querySelectorAll(".video-item");

  videoFilterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Update active filter button
      videoFilterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter items
      const filterValue = this.getAttribute("data-vfilter");
      videoItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Video modal functionality
  const videoThumbnails = document.querySelectorAll(".video-thumbnail");
  const videoModal = document.querySelector(".video-modal");
  const closeModal = document.querySelector(".close-modal");
  const videoFrame = document.getElementById("videoFrame");

  videoThumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", function () {
      const videoSrc = this.getAttribute("data-src");
      videoFrame.src = videoSrc;
      videoModal.style.display = "flex";
      document.body.style.overflow = "hidden"; // Prevent scrolling
    });
  });

  closeModal.addEventListener("click", function () {
    videoFrame.src = "";
    videoModal.style.display = "none";
    document.body.style.overflow = "auto";
  });

  window.addEventListener("click", function (e) {
    if (e.target === videoModal) {
      videoFrame.src = "";
      videoModal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });

  // Load more functionality for photos
  const loadMorePhotosBtn = document.getElementById("loadMorePhotos");
  if (loadMorePhotosBtn) {
    loadMorePhotosBtn.addEventListener("click", function () {
      // In a real implementation, this would load more items from a server
      // For demo, we'll just simulate loading more items
      const galleryContainer = document.querySelector(".gallery-container");
      const newItems = [
        {
          category: "events",
          img: "images/gallery/events/art-exhibition.jpg",
          thumb: "images/gallery/events/thumb-art-exhibition.jpg",
          title: "Art Exhibition",
          desc: "Annual student art exhibition showcasing creative works",
        },
        // More items would be added here
      ];

      // Create and append new items
      newItems.forEach((item) => {
        const newItem = document.createElement("a");
        newItem.className = `gallery-item ${item.category}`;
        newItem.href = item.img;
        newItem.setAttribute(
          "data-sub-html",
          `<h4>${item.title}</h4><p>${item.desc}</p>`
        );

        newItem.innerHTML = `
                    <img src="${item.thumb}" alt="${item.title}">
                    <div class="gallery-overlay">
                        <i class="fas fa-search-plus"></i>
                        <span class="category-label">${
                          item.category.charAt(0).toUpperCase() +
                          item.category.slice(1)
                        }</span>
                    </div>
                `;

        galleryContainer.appendChild(newItem);
      });

      // Reinitialize lightGallery with new items
      lightGallery(document.getElementById("lightgallery"), {
        plugins: [lgZoom, lgThumbnail],
        speed: 500,
        download: false,
        getCaptionFromTitleOrAlt: false,
        subHtmlSelectorRelative: true,
      });

      // Disable button if we've reached the end (simulated)
      // loadMorePhotosBtn.disabled = true;
      // loadMorePhotosBtn.textContent = 'No More Photos';
    });
  }

  // Load more functionality for videos
  const loadMoreVideosBtn = document.getElementById("loadMoreVideos");
  if (loadMoreVideosBtn) {
    loadMoreVideosBtn.addEventListener("click", function () {
      // Simulate loading more video items
      const videoContainer = document.querySelector(".video-container");
      const newVideos = [
        {
          category: "performances",
          id: "VIDEO_ID_5",
          thumb: "images/videos/thumb-drama-performance.jpg",
          title: "Drama Performance",
          desc: 'Grade 6 performance of "The Jungle Book"',
          duration: "7:45",
        },
        // More video items would be added here
      ];

      // Create and append new video items
      newVideos.forEach((video) => {
        const newVideo = document.createElement("div");
        newVideo.className = `video-item ${video.category}`;

        newVideo.innerHTML = `
                    <div class="video-thumbnail" data-src="https://www.youtube.com/embed/${video.id}">
                        <img src="${video.thumb}" alt="${video.title}">
                        <div class="play-btn">
                            <i class="fas fa-play"></i>
                        </div>
                        <div class="video-duration">${video.duration}</div>
                    </div>
                    <h3>${video.title}</h3>
                    <p>${video.desc}</p>
                `;

        videoContainer.appendChild(newVideo);
      });

      // Reattach event listeners to new video thumbnails
      document.querySelectorAll(".video-thumbnail").forEach((thumb) => {
        thumb.addEventListener("click", function () {
          const videoSrc = this.getAttribute("data-src");
          videoFrame.src = videoSrc;
          videoModal.style.display = "flex";
          document.body.style.overflow = "hidden";
        });
      });

      // Disable button if we've reached the end (simulated)
      // loadMoreVideosBtn.disabled = true;
      // loadMoreVideosBtn.textContent = 'No More Videos';
    });
  }
});
