/**
 * The Grognard Codes — Client Interactivity & Article Reader
 */

document.addEventListener('DOMContentLoaded', () => {
  initBlogModal();
  initBlogFilters();
  initSmoothScroll();
});

// Full technical blog repository for in-page reading
const blogPosts = {
  'post-ai-agents': {
    title: "The Grognard's Approach to AI Agents: Routing, Tokens, and Pragmatic Delegation",
    category: "AI & Agents",
    date: "Sep 2026",
    readTime: "7 min read",
    content: `
      <p class="lead">In software systems engineering, resource allocation is paramount: you wouldn't provision an expensive distributed cluster to evaluate a simple regular expression, nor should you send an expensive frontier LLM to format git commits or parse directory listings. This is the foundation of agentic routing.</p>
      
      <h3>The Monolithic Prompt Trap</h3>
      <p>When developers first introduce generative AI into their workflows, they frequently fall into the monolithic prompt trap: asking a single massive frontier model to survey an unfamiliar 50,000-line repository, write implementations, generate unit tests, and diagnose build failures in one expanding context window. The consequences are well known: high token consumption, sluggish latency, context degradation, and hallucinated interfaces.</p>
      
      <h3>Bounded Scopes & Model Matching</h3>
      <p>By decomposing software engineering workflows into discrete, specialized subagents—each with explicit responsibilities, bounded toolsets, and matched model tiers—we gain predictability, rigorous verification, and radical token efficiency:</p>

      <blockquote>"The primary orchestrator owns overall architectural scope and validation. Subagents execute bounded, deterministic tasks with explicit exit criteria."</blockquote>

      <h3>Subagent Architecture Roster</h3>
      <p>Adapted from our customized fork of <code>nsEytgXm/subagents_configs</code>, the workflow organizes work into dedicated roles:</p>

      <ul>
        <li><strong><code>code-explorer</code></strong>: Fast, read-only discovery agent using low-cost inference models. Scans directory trees, maps symbol declarations, and returns decision-ready architectural findings without modifying files.</li>
        <li><strong><code>quick-implementer</code></strong>: Rapid, surgical agent designed for scoped 1- or 2-file changes, minor bug fixes, or mechanical adaptations.</li>
        <li><strong><code>implementer</code></strong>: Mid-tier model tasked with multi-file feature additions, dependency updates, and targeted unit test manifests.</li>
        <li><strong><code>code-validator</code></strong>: Read-only verification engine. Executes linters, compilers, static analyzers, and test suites to return clean pass/fail diagnostics.</li>
        <li><strong><code>code-reviewer</code></strong>: High-capability reasoning model reserved for concurrency auditing, security analysis, and public API invariant checks.</li>
        <li><strong><code>commit-pusher</code></strong>: Gated agent that stages atomic changes and generates conventional commit messages strictly upon explicit instruction.</li>
      </ul>

      <h3>Summary</h3>
      <p>Effective AI coding is not about unconstrained code generation; it is about applying standard software engineering disciplines—separation of concerns, least privilege, and deterministic verification—to generative models.</p>
    `
  },
  'post-realmwise': {
    title: "Building Realmwise: Local-First Flutter Architecture for Offline Cataloging",
    category: "Flutter & Mobile",
    date: "Aug 2026",
    readTime: "6 min read",
    content: `
      <p class="lead">Tabletop RPG collectors often manage extensive libraries: legacy boxed sets, indie rulebook zines, hardcover tomes, and out-of-print supplements. Storing catalog data within an ephemeral SaaS platform introduces unnecessary vendor lock-in and availability risks.</p>

      <h3>Local-First Principles</h3>
      <p><strong>Realmwise</strong> was built with an uncompromising local-first design: the application must remain fully functional in environments with zero network connectivity. If remote APIs are unreachable or third-party servers go offline, local search, catalog browsing, image management, and database exports remain uninterrupted.</p>

      <h3>Architecture Highlights</h3>
      <p>Realmwise is developed in Flutter, targeting Android, Windows, and Linux desktops from a single unified codebase:</p>

      <ul>
        <li><strong>Embedded SQLite Core</strong>: All catalog data resides in a local SQLite database. Databases can be created, swapped, exported, or restored directly within the application interface.</li>
        <li><strong>Crash-Recovery Snapshots</strong>: Automatic database snapshots are generated every 10 minutes during active use, protecting against unexpected OS terminations.</li>
        <li><strong>Multi-Cloud Sync Bundles</strong>: Rather than relying on a custom backend service, Realmwise produces conflict-aware catalog bundles that synchronize via Google Drive (leveraging private <code>appDataFolder</code> scopes), Microsoft OneDrive, or Dropbox.</li>
        <li><strong>Dual-Source Metadata Enrichment</strong>: Using ISBN barcode scanning, the app queries OpenLibrary for publication metadata and enriches it with RPGGeek data, giving precedence to RPGGeek's specialized gaming taxonomies (systems, settings, book classifications).</li>
      </ul>

      <h3>Desktop & Mobile Unification</h3>
      <p>Using adaptive Flutter layouts, the UI scales dynamically between single-column mobile views and multi-column desktop workspaces with native keyboard shortcuts and drag-and-drop support.</p>
    `
  },
  'post-fumbbl': {
    title: "Modernizing FumBBL: Porting a 20-Year-Old Java 8 Codebase to Java 21 & Web",
    category: "Java & Modernization",
    date: "Jul 2026",
    readTime: "8 min read",
    content: `
      <p class="lead">For over twenty years, FUMBBL has hosted competitive digital Blood Bowl matches. The underlying software—the Fantasy Football Server/Client (FFB)—relied on a battle-tested Java 8 rules engine tied to desktop Swing and AWT interfaces.</p>

      <h3>Refactoring Strategy</h3>
      <p>Modernizing a legacy system that powers continuous live matches requires careful decomposition. The core rules engine contains thousands of edge cases representing decades of tournament rules enforcement; re-implementing it from scratch would introduce unacceptable regressions.</p>

      <h3>Key Architectural Changes</h3>
      <ul>
        <li><strong><code>ffb-common</code></strong>: Extracted shared domain models, game constants, and protocol definitions.</li>
        <li><strong><code>ffb-server</code> Upgrade</strong>: Migrated to <strong>Java 21</strong> and <strong>Jetty 12</strong>. Game sequences run on a deterministic stack of <code>Step</code> classes that process command queues and broadcast state changes over WebSockets.</li>
        <li><strong>HTML5 & PixiJS Web Client</strong>: Presentation logic was separated into a browser client using PixiJS, allowing coaches to spectate and play without requiring a local JRE installation.</li>
        <li><strong>Characterization Test Harness</strong>: Automated validation suites test against the frozen Java 8 reference baseline to guarantee 100% rules parity for dice rolls, turn phases, and skill resolutions.</li>
      </ul>

      <h3>Conclusion</h3>
      <p>Legacy software represents proven business logic. Upgrading it to modern runtimes while decoupling client presentation demonstrates how historic codebases can be preserved and extended for decades to come.</p>
    `
  },
  'post-domain-gcp': {
    title: "Domain Verification & Zero-Cost Static Hosting on Google Cloud",
    category: "GCP & Cloud",
    date: "Jun 2026",
    readTime: "5 min read",
    content: `
      <p class="lead">When registering a domain such as <code>thegrognardcodes.com</code>, the primary operational requirements are verifiable ownership and reliable, low-maintenance hosting that incurs minimal or zero ongoing infrastructure costs.</p>

      <h3>Avoiding Over-Engineering</h3>
      <p>Deploying dedicated compute instances or container clusters for simple portfolio presentation and domain ownership validation incurs unnecessary cost and operational overhead ($20–$50/month in idle fees). A static architecture hosted on a global CDN offers superior performance, zero server patching, and permanent free-tier coverage.</p>

      <h3>Evaluation of GCP Hosting Options</h3>
      <ul>
        <li><strong>Firebase Hosting (Recommended)</strong>: Google Cloud's managed static CDN platform includes a permanent free tier (10 GB storage, 360 MB/day transfer), automated Let's Encrypt / Google Trust Services TLS certificates, custom domain mapping, and single-command deployments.</li>
        <li><strong>Cloud Run with Containerized Nginx</strong>: Suitable if dynamic backend execution is required in the future. Features scale-to-zero capabilities with 2 million free monthly requests.</li>
        <li><strong>Cloud Storage + External HTTPS Load Balancer</strong>: Highly scalable for large enterprise workloads, but incurs a minimum forwarding rule charge (~$18/month), making it inefficient for low-traffic sites.</li>
      </ul>

      <h3>Operational Summary</h3>
      <p>Serving static HTML/CSS/JS via Firebase Hosting on GCP eliminates server vulnerabilities, memory leaks, and runtime hosting bills—delivering a sturdy, high-availability web presence at $0.00/month.</p>
    `
  }
};

function initBlogModal() {
  const modal = document.getElementById('articleModal');
  if (!modal) return;

  const closeBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDate = document.getElementById('modalDate');
  const modalReadTime = document.getElementById('modalReadTime');
  const modalBody = document.getElementById('modalArticleBody');

  function openArticle(postId) {
    const post = blogPosts[postId];
    if (!post) return;

    modalTitle.textContent = post.title;
    modalCategory.textContent = post.category;
    modalDate.textContent = post.date;
    modalReadTime.textContent = post.readTime;
    modalBody.innerHTML = post.content;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-post-id]').forEach(elem => {
    elem.addEventListener('click', (e) => {
      e.preventDefault();
      const postId = elem.getAttribute('data-post-id');
      openArticle(postId);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function initBlogFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      blogCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}
