const services = [
  {
    title: "Business Requirement Analysis",
    items: ["Client workshops", "Requirement gathering", "Business process mapping", "GAP analysis"],
  },
  {
    title: "Odoo Functional Configuration",
    items: ["Module configuration", "Workflow setup", "User access rights", "Approval processes"],
  },
  {
    title: "ERP Implementation",
    items: ["System setup", "Master data configuration", "Business workflow implementation"],
  },
  {
    title: "Data Migration",
    items: ["Data migration coordination", "Master data validation", "Transaction reconciliation"],
  },
  {
    title: "Functional Testing & UAT",
    items: ["End-to-end scenario testing", "Workflow validation", "Issue tracking", "Functional validation"],
  },
  {
    title: "User Training & Support",
    items: ["Client demonstrations", "End-user training", "Post-go-live support"],
  },
];

const projects = [
  {
    number: "01",
    title: "Rigid Industries / Rigid Trading",
    category: "Manufacturing, Migration & Intercompany Operations",
    overview:
      "Functional support for Odoo 17 to Odoo 18 migration and intercompany operational workflows across manufacturing and trading entities.",
    requirements:
      "Validate historical and active sales, purchase, and manufacturing records during version migration while ensuring seamless intercompany transactions and automated order generation.",
    approach:
      "Coordinated data validation checks across migrated datasets, tested CRM activity and sales-order uploads, and validated intercompany rules for automatic sales-order and manufacturing-order generation.",
    modules: ["Sales", "Purchase", "CRM", "Manufacturing (MRP)", "Inventory"],
    responsibilities: [
      "Odoo 17 to Odoo 18 migration support",
      "Sales and purchase data validation",
      "Manufacturing order validation",
      "CRM activities and sales-order uploads",
      "Intercompany transaction testing",
      "Automatic sales-order and manufacturing-order generation",
    ],
    workflow: ["CRM Activity / SO Upload", "Intercompany Rule Trigger", "Auto Sales Order", "Auto Manufacturing Order", "Data & Order Validation"],
    screenshot: "Odoo 18 Intercompany & Migration Validation View",
  },
  {
    number: "02",
    title: "Eureka – NatureShield",
    category: "Manufacturing & Product Traceability",
    overview:
      "Functional demonstrations and traceability workflow configuration for manufacturing operations requiring strict batch, date, and pack-size tracking.",
    requirements:
      "Track manufacturing dates, expiration dates, and lot numbers across production and intercompany stock transfers, alongside SKU-level Bills of Materials (BOM) and pack-size specifications.",
    approach:
      "Configured and demonstrated lot-number traceability, manufacturing/expiration date tracking, SKU-level BOM structures, and intercompany stock transfer workflows.",
    modules: ["Manufacturing (MRP)", "Inventory", "Sales", "Purchase"],
    responsibilities: [
      "Manufacturing workflow demonstrations",
      "Manufacturing-date tracking",
      "Expiration-date tracking",
      "Lot-number traceability",
      "Intercompany stock transfers",
      "SKU-level BOM and pack-size requirements",
    ],
    workflow: ["SKU-Level BOM Setup", "Manufacturing Order & Lot Assignment", "Mfg & Expiry Date Tracking", "Intercompany Stock Transfer"],
    screenshot: "Lot Traceability & Expiration Tracking Workflow",
  },
  {
    number: "03",
    title: "Space Table",
    category: "Manufacturing & Inventory",
    overview: "Functional support for production planning, inventory control, and manufacturing workflow alignment.",
    requirements: "Streamline production planning and align inventory availability with ongoing manufacturing schedules.",
    approach: "Supported configuration and testing of manufacturing workflows and inventory tracking processes to match operational planning needs.",
    modules: ["Manufacturing (MRP)", "Inventory"],
    responsibilities: ["Production planning", "Inventory management", "Manufacturing workflow support"],
    workflow: ["Production Planning", "Material Availability Check", "Manufacturing Execution", "Inventory Update"],
    screenshot: "Production Planning & Inventory Control View",
  },
  {
    number: "04",
    title: "M/S Grace",
    category: "Trading & Inventory",
    overview: "Purchase and inventory workflow configuration for trading operations.",
    requirements: "Establish structured purchase processes and accurate inventory management across trading workflows.",
    approach: "Configured purchase workflows, vendor/product master data structures, and inventory movement rules aligned with business processes.",
    modules: ["Purchase", "Inventory"],
    responsibilities: ["Purchase workflow configuration", "Inventory management", "Business process configuration"],
    workflow: ["Purchase Requisition / PO", "Vendor Receipt", "Inventory Stock Update", "Process Validation"],
    screenshot: "Purchase & Inventory Configuration View",
  },
  {
    number: "05",
    title: "Times Fiver",
    category: "Sales & Distribution",
    overview: "Sales-order workflow configuration and inventory process optimisation for distribution operations.",
    requirements: "Improve order-to-delivery coordination and optimise inventory handling across distribution channels.",
    approach: "Configured sales-order workflows and aligned inventory picking/delivery steps to support smooth distribution operations.",
    modules: ["Sales", "Inventory"],
    responsibilities: ["Sales-order workflows", "Inventory process optimisation", "Distribution operations"],
    workflow: ["Sales Order Confirmation", "Inventory Allocation", "Delivery Order Processing", "Distribution Dispatch"],
    screenshot: "Sales Order & Distribution Workflow View",
  },
  {
    number: "06",
    title: "Hotel Essentials",
    category: "Hospitality & Procurement",
    overview: "Procurement and inventory workflow support tailored to hospitality supply operations.",
    requirements: "Support hospitality procurement cycles and maintain accurate inventory visibility for operational supplies.",
    approach: "Configured procurement workflows and inventory operations to reflect hospitality-specific purchasing and stock requirements.",
    modules: ["Purchase", "Inventory"],
    responsibilities: ["Procurement workflows", "Inventory operations", "Hospitality-related business processes"],
    workflow: ["Procurement Request", "Purchase Order Approval", "Stock Receipt", "Hospitality Inventory Tracking"],
    screenshot: "Hospitality Procurement & Stock Operations View",
  },
  {
    number: "07",
    title: "Relax India",
    category: "Post-Go-Live Support",
    overview: "End-user training and post-implementation functional support to ensure smooth daily ERP adoption.",
    requirements: "Assist operational users in adopting Odoo workflows after go-live and resolve functional queries promptly.",
    approach: "Delivered hands-on end-user training sessions and provided ongoing functional support and post-implementation assistance.",
    modules: ["Sales", "Purchase", "Inventory"],
    responsibilities: ["End-user training", "Functional support", "Post-implementation assistance"],
    workflow: ["Go-Live Transition", "End-User Training", "Functional Issue Resolution", "Ongoing Operational Support"],
    screenshot: "User Training & Post-Go-Live Support Overview",
  },
  {
    number: "08",
    title: "Manufacturing & Quality Control",
    category: "Production Workflow Optimisation",
    overview: "Detailed testing and functional troubleshooting of multi-operation manufacturing and quality control dependencies.",
    requirements: "Ensure accurate BOM and manufacturing-order execution with multi-operation quality checks, without duplicate QC records or broken operation dependencies.",
    approach: "Executed thorough BOM and MO testing, investigated and resolved duplicate QC generation issues, and validated blocked-by operation dependencies.",
    modules: ["Manufacturing (MRP)", "Quality Control", "Inventory"],
    responsibilities: [
      "BOM and manufacturing-order testing",
      "Multi-operation quality checks",
      "Duplicate QC generation investigation and resolution",
      "Blocked-by operation dependency validation",
    ],
    workflow: ["BOM & MO Creation", "Work Order Dependency Check", "Multi-Operation Quality Check", "QC Validation & Completion"],
    screenshot: "Multi-Operation QC & Dependency Validation View",
  },
];

const versions = [
  { version: "Odoo 17", edition: "Community & Enterprise", note: "End-to-end ERP implementation, system configuration, data migration & UAT" },
  { version: "Odoo 18", edition: "Community & Enterprise", note: "Upgrade & migration validation, intercompany operations & MRP workflows" },
  { version: "Odoo 19", edition: "Community & Enterprise", note: "Early-access functional evaluation & regression testing" },
];

const modules = [
  { name: "Sales", desc: "Quotations, sales orders, pricing rules & order-to-cash workflows." },
  { name: "CRM", desc: "Lead pipeline, customer activities & sales-order conversion." },
  { name: "Purchase", desc: "RFQs, vendor bills, procurement rules & approval flows." },
  { name: "Inventory", desc: "Stock moves, lot/expiry traceability & intercompany transfers." },
  { name: "Manufacturing (MRP)", desc: "BOMs, manufacturing orders, work orders & production planning." },
  { name: "Quality Control", desc: "Multi-operation quality checks & dependency validation." },
  { name: "Point of Sale", desc: "Retail billing, session management & inventory sync." },
  { name: "HR", desc: "Employee records, attendance & organizational structure." },
  { name: "Payroll", desc: "Salary structures, payslip rules & payroll processing." },
  { name: "Basic Accounting", desc: "Invoicing, vendor bills, payments & transaction reconciliation." },
];

const faqs = [
  {
    q: "What is an Odoo Functional Consultant?",
    a: "An Odoo Functional Consultant bridges business operations and ERP technology. I work with clients to understand their workflows, perform GAP analysis, configure Odoo modules, coordinate with technical developers for customisations, and lead UAT, training, and post-go-live support.",
  },
  {
    q: "Which Odoo versions have you worked with?",
    a: "I have hands-on experience with Odoo 17 (Community & Enterprise) and Odoo 18 (Community & Enterprise), including Odoo 17 to 18 migration support, as well as functional testing exposure on Odoo 19 Community.",
  },
  {
    q: "Which Odoo modules do you specialise in?",
    a: "My core functional expertise spans Sales, CRM, Purchase, Inventory, Manufacturing (MRP), Quality Control, Point of Sale, HR, Payroll, and Basic Accounting.",
  },
  {
    q: "Do you have experience with manufacturing businesses?",
    a: "Yes. I have worked on multiple manufacturing and trading projects involving SKU-level BOMs, production planning, lot and expiration-date traceability, intercompany manufacturing/sales order generation, and multi-operation quality control.",
  },
  {
    q: "Do you handle requirement gathering and UAT?",
    a: "Yes. Conducting client requirement-gathering workshops, preparing functional documentation and SOPs, designing UAT scenarios, and performing end-to-end functional validation are central parts of my role.",
  },
  {
    q: "Are you available for ERP implementation opportunities?",
    a: "Yes, I am open to discussing ERP implementation, functional consulting, and Odoo workflow optimisation opportunities. You can reach out via email or LinkedIn.",
  },
];

// Render Services
document.getElementById("servicesGrid").innerHTML = services
  .map(
    (s) => `
  <div class="card">
    <h3 class="card-title">${s.title}</h3>
    <ul class="card-list">
      ${s.items.map((i) => `<li>${i}</li>`).join("")}
    </ul>
  </div>
`
  )
  .join("");

// Render Projects
document.getElementById("projectsGrid").innerHTML = projects
  .map(
    (p, idx) => `
  <article class="card project-card" data-index="${idx}">
    <div>
      <span class="project-num">Project ${p.number}</span>
      <h3 class="card-title" style="margin-top:6px;margin-bottom:2px;">${p.title}</h3>
      <p class="project-cat">${p.category}</p>
      <p class="body-text">${p.overview}</p>
    </div>
    <div>
      <div class="tags-wrap">
        ${p.modules.map((m) => `<span class="tag">${m}</span>`).join("")}
      </div>
      <span class="case-link">View Case Study &rarr;</span>
    </div>
  </article>
`
  )
  .join("");

// Render Versions & Modules
document.getElementById("versionsGrid").innerHTML = versions
  .map(
    (v) => `
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong style="font-size:18px;">${v.version}</strong>
      <span class="tag" style="color:var(--accent);">${v.edition}</span>
    </div>
    <p class="body-text" style="font-size:13px;">${v.note}</p>
  </div>
`
  )
  .join("");

document.getElementById("modulesGrid").innerHTML = modules
  .map(
    (m) => `
  <div class="module-card">
    <h3>${m.name}</h3>
    <p>${m.desc}</p>
  </div>
`
  )
  .join("");

// Render FAQs
const faqList = document.getElementById("faqList");
faqList.innerHTML = faqs
  .map(
    (f, i) => `
  <div class="faq-item">
    <button type="button" class="faq-question" data-faq="${i}">
      <span>${f.q}</span>
      <span>${i === 0 ? "−" : "+"}</span>
    </button>
    <div class="faq-answer ${i === 0 ? "" : "hidden"}">${f.a}</div>
  </div>
`
  )
  .join("");

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;
  const answer = btn.nextElementSibling;
  const isHidden = answer.classList.contains("hidden");
  document.querySelectorAll(".faq-answer").forEach((el) => el.classList.add("hidden"));
  document.querySelectorAll(".faq-question span:last-child").forEach((el) => (el.textContent = "+"));
  if (isHidden) {
    answer.classList.remove("hidden");
    btn.querySelector("span:last-child").textContent = "−";
  }
});

// Project Modal
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");

document.getElementById("projectsGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const p = projects[Number(card.dataset.index)];
  modalContent.innerHTML = `
    <div class="modal-header">
      <div>
        <span class="project-num">Project ${p.number} &bull; ${p.category}</span>
        <h3 style="margin:6px 0 0;font-size:24px;">${p.title}</h3>
      </div>
      <button type="button" class="modal-close" id="closeModalBtn">&times;</button>
    </div>
    <div style="margin-top:20px;display:flex;flex-direction:column;gap:18px;">
      <div>
        <p class="eyebrow" style="margin-bottom:6px;">Project Overview</p>
        <p class="body-text" style="color:var(--primary);">${p.overview}</p>
      </div>
      <div class="cards-grid-2">
        <div class="card" style="padding:16px;">
          <p class="eyebrow" style="margin-bottom:6px;">Business Requirements</p>
          <p class="body-text" style="color:var(--primary);font-size:13px;">${p.requirements}</p>
        </div>
        <div class="card" style="padding:16px;">
          <p class="eyebrow" style="margin-bottom:6px;">Functional Approach</p>
          <p class="body-text" style="color:var(--primary);font-size:13px;">${p.approach}</p>
        </div>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:8px;">Modules Involved</p>
        <div class="tags-wrap" style="margin:0;">
          ${p.modules.map((m) => `<span class="tag">${m}</span>`).join("")}
        </div>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:8px;">My Responsibilities</p>
        <ul class="bullet-grid">
          ${p.responsibilities.map((r) => `<li style="color:var(--primary);">${r}</li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:8px;">Business Workflow</p>
        <div class="workflow-box">
          ${p.workflow.map((w, idx) => `<span class="workflow-step">${w}</span>${idx < p.workflow.length - 1 ? "<span>&rarr;</span>" : ""}`).join("")}
        </div>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:8px;">Project Visual / Screenshot</p>
        <div class="screenshot-box">
          <strong>${p.screenshot}</strong><br/>
          <span>Screenshot placeholder — replace with sanitized Odoo workflow capture</span>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
  document.getElementById("closeModalBtn").onclick = () => modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Mobile Menu
const mobileBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
mobileBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
mobileMenu.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => mobileMenu.classList.add("hidden"));
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();


//Magic Wand Sparkle Trail
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (prefersReducedMotion || !hasFinePointer) return;

  const colors = ["#ffe680", "#ffd54f", "#fff8d6", "#ffb74d", "#e0c3fc"];
  let lastTime = 0;

  function spawnSparkle(x, y, burst = false) {
    const el = document.createElement("span");
    el.className = "wand-sparkle";
    const size = burst ? 4 + Math.random() * 5 : 3 + Math.random() * 4;
    const angle = Math.random() * Math.PI * 2;
    const distance = burst ? 18 + Math.random() * 28 : 8 + Math.random() * 16;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance + (burst ? 6 : 10);
    const color = colors[Math.floor(Math.random() * colors.length)];

    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.background = color;
    el.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    el.style.setProperty("--x", `${x - size / 2}px`);
    el.style.setProperty("--y", `${y - size / 2}px`);
    el.style.setProperty("--dx", `${dx}px`);
    el.style.setProperty("--dy", `${dy}px`);

    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      const now = performance.now();
      if (now - lastTime < 28) return;
      lastTime = now;
      spawnSparkle(e.clientX, e.clientY, false);
    },
    { passive: true }
  );

  window.addEventListener(
    "click",
    (e) => {
      for (let i = 0; i < 7; i++) {
        spawnSparkle(e.clientX, e.clientY, true);
      }
    },
    { passive: true }
  );
})();
