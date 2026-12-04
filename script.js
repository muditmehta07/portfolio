const featuredProjects = [
  {
    title: "ShopAssist",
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
  const card = document.createElement("article");
  card.className = "project-card";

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

  card.innerHTML = `
    <h3 class="project-title">${project.title}</h3>
    <p>${project.description}</p>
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
  `;

  projectGrid.appendChild(card);

  const gallery = card.querySelector(".project-gallery");
  const dots = Array.from(card.querySelectorAll(".carousel-dot"));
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

  card.querySelectorAll(".carousel-control").forEach((button) => {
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

year.textContent = new Date().getFullYear().toString();

lucide.createIcons();
