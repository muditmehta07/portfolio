const featuredProjects = [
  {
    badge: "robot sim",
    title: "ShopAssist",
    description:
      "Developed a Docker virtualized autonomous shopping cart in Python, combining ROS2, Nav2, and SLAM for 3D simulation mapping in Gazebo, with rosbridge, FastAPI connecting the robotics stack to a full-stack ReactJS shopper assistance system with an embedded local nomic-embed-text model running via Ollama.",
    meta: ["ROS2", "LangChain", "MongoDB", "Fast API", "Python", "ReactJS"],
    images: [
      {
        src: "assets/IMG_dash.png",
        alt: "ShopAssist dashboard with inventory and AI shopping assistant",
        caption: "Shopping assistant dashboard",
      },
      {
        src: "assets/IMG_gazebo.png",
        alt: "Autonomous shopping cart simulated in a Gazebo retail environment",
        caption: "Gazebo simulation",
      },
      {
        src: "assets/IMG_rviz.png",
        alt: "RViz navigation map with planned and observed robot paths",
        caption: "RViz navigation visualization",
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

  const metaMarkup = project.meta.map((item) => `<span>${item}</span>`).join("");
  const imagesMarkup = project.images
    .map(
      (image) => `
        <figure class="project-image">
          <img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async" />
          <figcaption>${image.caption}</figcaption>
        </figure>
      `
    )
    .join("");
  const linksMarkup = project.links
    .map(
      (link) =>
        `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`
    )
    .join("");

  card.innerHTML = `
    <span class="project-badge">${project.badge}</span>
    <h3 class="project-title">${project.title}</h3>
    <p>${project.description}</p>
    <div class="project-gallery">${imagesMarkup}</div>
    <div class="project-meta">${metaMarkup}</div>
    <div class="project-links">${linksMarkup}</div>
  `;

  projectGrid.appendChild(card);
});

year.textContent = new Date().getFullYear().toString();

lucide.createIcons();
