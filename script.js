document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".main-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header subtle state (optional visual tweak)
  const updateHeaderShadow = () => {
    if (window.scrollY > 10) {
      header?.classList.add("is-scrolled");
    } else {
      header?.classList.remove("is-scrolled");
    }
  };
  window.addEventListener("scroll", updateHeaderShadow);
  updateHeaderShadow();

  // Mobile navigation toggle
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
      navToggle.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.classList.remove("active");
      });
    });
  }

  // Scroll animations
  const animatedEls = document.querySelectorAll("[data-animate]");
  if ("IntersectionObserver" in window && animatedEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Gallery lightbox
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox?.querySelector(".lightbox-image");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");
  const lightboxBackdrop = lightbox?.querySelector(".lightbox-backdrop");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    if (lightboxImg) {
      lightboxImg.src = "";
    }
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const fullSrc = item.getAttribute("data-full");
      if (!fullSrc || !lightbox || !lightboxImg) return;
      lightboxImg.src = fullSrc;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);
  document.addEventListener("keyup", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  // Testimonials slider
  const testimonials = Array.from(
    document.querySelectorAll(".testimonial-track .testimonial")
  );
  const prevBtn = document.querySelector(".slider-btn.prev");
  const nextBtn = document.querySelector(".slider-btn.next");
  let currentTestimonial = 0;
  let sliderInterval;

  const showTestimonial = (index) => {
    if (!testimonials.length) return;
    testimonials.forEach((t, i) => {
      t.classList.toggle("is-active", i === index);
    });
  };

  const nextTestimonial = () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  };

  const prevTestimonialFn = () => {
    currentTestimonial =
      (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
  };

  if (testimonials.length) {
    showTestimonial(currentTestimonial);
    sliderInterval = window.setInterval(nextTestimonial, 9000);
  }

  nextBtn?.addEventListener("click", () => {
    nextTestimonial();
    if (sliderInterval) {
      clearInterval(sliderInterval);
      sliderInterval = window.setInterval(nextTestimonial, 9000);
    }
  });

  prevBtn?.addEventListener("click", () => {
    prevTestimonialFn();
    if (sliderInterval) {
      clearInterval(sliderInterval);
      sliderInterval = window.setInterval(nextTestimonial, 9000);
    }
  });

  // Booking form validation
  const bookingForm = document.getElementById("booking-form");
  const successMessage = document.getElementById("form-success");

  const setError = (field, message) => {
    if (!field) return;
    field.classList.add("error");
    const container = field.closest(".form-field");
    const msgEl = container?.querySelector(".error-message");
    if (msgEl) msgEl.textContent = message || "";
  };

  const clearError = (field) => {
    if (!field) return;
    field.classList.remove("error");
    const container = field.closest(".form-field");
    const msgEl = container?.querySelector(".error-message");
    if (msgEl) msgEl.textContent = "";
  };

  const validateEmail = (value) => {
    const re =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).toLowerCase());
  };

  const validatePhone = (value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 7;
  };

  const validateForm = () => {
    if (!bookingForm) return false;
    let isValid = true;

    const fullName = bookingForm.querySelector("#fullName");
    const email = bookingForm.querySelector("#email");
    const phone = bookingForm.querySelector("#phone");
    const eventType = bookingForm.querySelector("#eventType");
    const eventDate = bookingForm.querySelector("#eventDate");
    const guestCount = bookingForm.querySelector("#guestCount");
    const budgetRange = bookingForm.querySelector("#budgetRange");
    const message = bookingForm.querySelector("#message");

    // Clear previous errors
    [
      fullName,
      email,
      phone,
      eventType,
      eventDate,
      guestCount,
      budgetRange,
      message,
    ].forEach((field) => clearError(field));

    if (!fullName.value.trim()) {
      setError(fullName, "Please enter your full name.");
      isValid = false;
    }

    if (!email.value.trim()) {
      setError(email, "Please enter your email.");
      isValid = false;
    } else if (!validateEmail(email.value)) {
      setError(email, "Please enter a valid email address.");
      isValid = false;
    }

    if (!phone.value.trim()) {
      setError(phone, "Please enter your phone number.");
      isValid = false;
    } else if (!validatePhone(phone.value)) {
      setError(phone, "Please enter a valid phone number.");
      isValid = false;
    }

    if (!eventType.value) {
      setError(eventType, "Please select an event type.");
      isValid = false;
    }

    if (!eventDate.value) {
      setError(eventDate, "Please select an event date.");
      isValid = false;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(eventDate.value);
      if (chosen < today) {
        setError(eventDate, "Please choose a future date.");
        isValid = false;
      }
    }

    if (!guestCount.value || Number(guestCount.value) <= 0) {
      setError(guestCount, "Please enter the expected guest count.");
      isValid = false;
    }

    if (!budgetRange.value) {
      setError(budgetRange, "Please select a budget range.");
      isValid = false;
    }

    if (message.value && message.value.trim().length < 10) {
      setError(message, "Please share a bit more detail.");
      isValid = false;
    }

    return isValid;
  };

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      if (successMessage) {
        successMessage.textContent =
          "Thank you for your inquiry. We’ll be in touch shortly to schedule your consultation.";
      }
      bookingForm.reset();
      // Reset date min and any residual errors
      bookingForm
        .querySelectorAll("input, select, textarea")
        .forEach((field) => clearError(field));
    });

    // Optional: basic real-time validation on blur
    bookingForm
      .querySelectorAll("input, select, textarea")
      .forEach((field) => {
        field.addEventListener("blur", () => {
          if (!field.value.trim()) {
            // let submit handler show specific messages
            clearError(field);
          }
        });
      });
  }
});

