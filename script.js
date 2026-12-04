const featuredProjects = [
  {
    title: "ShopAssist",
    date: "Sept 2025 - Mar 2026",
    description:
      "Developed a Docker virtualized autonomous shopping cart in Python, combining ROS2, Nav2, and SLAM for 3D simulation mapping in Gazebo, with rosbridge, FastAPI connecting the robotics stack to a full-stack ReactJS shopper assistance system with an embedded local nomic-embed-text model running via Ollama.",
    images: [
      {
        src: "assets/IMG_dash.png",
        alt: "ShopAssist dashboard with inventory and AI shopping assistant",
      },
      {
        src: "assets/IMG_gazebo.png",
        alt: "Autonomous shopping cart simulated in a Gazebo retail environment",
      },
      {
        src: "assets/IMG_rviz.png",
        alt: "RViz navigation map with planned and observed robot paths",
      },
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/muditmehta07/ShopAssist",
      },
    ],
  },
];

const projectGrid = document.getElementById("project-grid");
const year = document.getElementById("year");

featuredProjects.forEach((project) => {
  const projectItem = document.createElement("article");
  projectItem.className = "timeline-item";

  const imagesMarkup = project.images
    .map(
      (image) => `
        <figure class="project-image">
          <img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async" />
        </figure>
      `
    )
    .join("");
  const dotsMarkup = project.images
    .map(
      (_, index) =>
        `<button class="carousel-dot" type="button" aria-label="Show screenshot ${index + 1}" aria-pressed="${index === 0}"></button>`
    )
    .join("");
  const linksMarkup = project.links
    .map(
      (link) =>
        `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`
    )
    .join("");

  projectItem.innerHTML = `
    <div class="timeline-content">
      <div class="timeline-heading">
        <h3>${project.title}<br><span class="project-description">${project.description}</span></h3>
        <span>${project.date}</span>
      </div>
      <div class="project-carousel">
        <button class="carousel-control carousel-previous" type="button" data-direction="-1" aria-label="Previous screenshot">
          <i data-lucide="chevron-left" aria-hidden="true"></i>
        </button>
        <div class="project-gallery" role="region" aria-label="${project.title} screenshots" tabindex="0">
          ${imagesMarkup}
        </div>
        <button class="carousel-control carousel-next" type="button" data-direction="1" aria-label="Next screenshot">
          <i data-lucide="chevron-right" aria-hidden="true"></i>
        </button>
      </div>
      <div class="carousel-dots" role="group" aria-label="Choose a screenshot">${dotsMarkup}</div>
      <div class="project-links">${linksMarkup}</div>
    </div>
  `;

  projectGrid.appendChild(projectItem);

  const gallery = projectItem.querySelector(".project-gallery");
  const dots = Array.from(projectItem.querySelectorAll(".carousel-dot"));
  let scrollFrame;

  const updateActiveDot = () => {
    const activeIndex = Math.round(gallery.scrollLeft / gallery.clientWidth);
    dots.forEach((dot, index) => {
      dot.setAttribute("aria-pressed", String(index === activeIndex));
    });
  };

  gallery.addEventListener("scroll", () => {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = window.requestAnimationFrame(updateActiveDot);
  });

  projectItem.querySelectorAll(".carousel-control").forEach((button) => {
    button.addEventListener("click", () => {
      const currentIndex = Math.round(gallery.scrollLeft / gallery.clientWidth);
      const direction = Number(button.dataset.direction);
      const nextIndex =
        (currentIndex + direction + project.images.length) % project.images.length;
      gallery.scrollTo({
        left: nextIndex * gallery.clientWidth,
        behavior: "smooth",
      });
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      gallery.scrollTo({
        left: index * gallery.clientWidth,
        behavior: "smooth",
      });
    });
  });
});

document.querySelectorAll(".view-more").forEach((button) => {
  button.addEventListener("click", () => {
    const description = button.closest(".experience-description");
    const expanded = description.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "View less" : "View more";
  });
});

const skillsMarquee = document.querySelector(".skills-marquee");
if (skillsMarquee) {
  const firstSkillsSet = skillsMarquee.querySelector(".skills-set");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let hovered = false;
  let focused = false;
  let pressed = false;
  let touching = false;
  let frame = 0;
  let lastTimestamp = 0;

  const animateSkills = (timestamp) => {
    frame = 0;
    if (hovered || focused || pressed || touching || reducedMotion.matches) return;

    if (lastTimestamp) {
      const elapsed = Math.min(timestamp - lastTimestamp, 50);
      const loopWidth = firstSkillsSet.getBoundingClientRect().width;
      if (loopWidth > 0) {
        skillsMarquee.scrollLeft += elapsed * 0.04;
        if (skillsMarquee.scrollLeft >= loopWidth) {
          skillsMarquee.scrollLeft %= loopWidth;
        }
      }
    }

    lastTimestamp = timestamp;
    frame = window.requestAnimationFrame(animateSkills);
  };

  const syncSkillsMotion = () => {
    if (hovered || focused || pressed || touching || reducedMotion.matches) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastTimestamp = 0;
    } else if (!frame) {
      lastTimestamp = 0;
      frame = window.requestAnimationFrame(animateSkills);
    }
  };

  const updateTouchState = (event) => {
    touching = event.touches.length > 0;
    syncSkillsMotion();
  };

  skillsMarquee.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") hovered = true;
    syncSkillsMotion();
  });
  skillsMarquee.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") hovered = false;
    syncSkillsMotion();
  });
  skillsMarquee.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") pressed = true;
    syncSkillsMotion();
  });
  window.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch") pressed = false;
    syncSkillsMotion();
  });
  window.addEventListener("pointercancel", (event) => {
    if (event.pointerType !== "touch") pressed = false;
    syncSkillsMotion();
  });
  skillsMarquee.addEventListener("touchstart", updateTouchState, { passive: true });
  skillsMarquee.addEventListener("touchend", updateTouchState, { passive: true });
  skillsMarquee.addEventListener("touchcancel", updateTouchState, { passive: true });
  skillsMarquee.addEventListener("focus", () => {
    focused = true;
    syncSkillsMotion();
  });
  skillsMarquee.addEventListener("blur", () => {
    focused = false;
    syncSkillsMotion();
  });
  reducedMotion.addEventListener("change", syncSkillsMotion);
  syncSkillsMotion();
}

year.textContent = new Date().getFullYear().toString();

lucide.createIcons();
