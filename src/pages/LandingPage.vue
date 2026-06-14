<template>
  <section id="home" class="hero-section">
    <v-container class="hero-container">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Technology Architect & Full-Stack Engineer</p>
          <h1>Rory Rinaldo</h1>
          <p class="hero-description">
            Designing and building scalable digital systems across web platforms, AI applications, and data-driven solutions.
          </p>

          <div class="hero-actions">
            <v-btn class="primary-action" prepend-icon="mdi-briefcase-outline" @click="scrollTo('project')">View Projects</v-btn>
            <v-btn class="secondary-action" prepend-icon="mdi-email-outline" variant="outlined" @click="scrollTo('contact')">Contact Me</v-btn>
          </div>

          <div class="hero-stats">
            <div v-for="stat in stats" :key="stat.label" class="stat-item">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
          </div>

          <div class="social-row">
            <a v-for="social in socialMedia" :key="social.id" :href="social.link" target="_blank" rel="noopener noreferrer" :aria-label="social.name">
              <v-icon :icon="social.icon" size="large"></v-icon>
            </a>
          </div>
        </div>

        <div class="hero-visual">
          <div class="avatar-frame">
            <v-img class="avatar-grid-animated" aspect-ratio="1/1" src="../assets/images/profile/avatar.png" cover oncontextmenu="return false" />
          </div>
        </div>
      </div>
    </v-container>
  </section>

  <section id="about" class="section-block">
    <v-container>
      <div class="section-heading">
        <p class="eyebrow">About</p>
        <h2>Architecting intelligent systems from concept to deployment</h2>
      </div>

      <div class="about-grid">
        <div class="profile-media">
          <v-img class="profile-image" aspect-ratio="1/1" src="../assets/images/profile/picture.png" cover oncontextmenu="return false" />
        </div>

        <div class="about-content">
          <div v-for="item in aboutItems" :key="item.title" class="about-item">
            <div class="about-icon">
              <v-icon :icon="item.icon"></v-icon>
            </div>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </v-container>
  </section>

  <section class="section-block expertise-section">
    <v-container>
      <div class="section-heading center">
        <p class="eyebrow">Expertise</p>
        <h2>My Focus Areas</h2>
      </div>

      <div class="expertise-grid">
        <div v-for="area in focusAreas" :key="area.title" class="expertise-card">
          <div class="expertise-icon">
            <v-icon :icon="area.icon"></v-icon>
          </div>
          <h3>{{ area.title }}</h3>
          <p>{{ area.text }}</p>
        </div>
      </div>
    </v-container>
  </section>

  <section id="project" class="section-block project-scroll-section">
    <v-container class="project-sticky">
      <div class="project-head project-head-centered">
        <div>
          <p class="eyebrow">Projects</p>
          <h2>Selected Projects</h2>
        </div>
        <p class="project-head-desc">
          A focused collection of independent and public projects across full-stack e-commerce, AI deployment, and analytics dashboards.
        </p>
        <v-btn class="project-section-action" prepend-icon="mdi-view-grid-outline" to="/projects">View All Projects</v-btn>
      </div>

      <div class="project-showcase">
        <article v-for="(project, index) in featuredProjects" :key="project.id" :class="['project-parallelogram', index % 2 === 0 ? 'from-right' : 'from-left']">
          <div class="project-number">{{ project.number }}</div>

          <div class="project-card-inner">
            <div class="project-media-wrap">
              <div class="project-media-align">
                <div class="project-media">
                  <v-img class="project-image" :src="project.image" :alt="project.name" cover />
                </div>
              </div>
            </div>

            <div class="project-content">
              <small>{{ project.category }}</small>
              <h3>{{ project.name }}</h3>
              <p>{{ project.description }}</p>

              <div class="project-tags">
                <span v-for="technology in project.technologies" :key="technology.id">{{ technology.tech }}</span>
              </div>
            </div>

            <div class="project-actions">
              <RouterLink class="project-detail-link" :to="`/projects/${project.slug}`">View Details</RouterLink>
              <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener noreferrer">Source Code</a>
              <a v-if="project.liveDemoUrl" :href="project.liveDemoUrl" target="_blank" rel="noopener noreferrer">Live Demo</a>
            </div>
          </div>
        </article>
      </div>
    </v-container>
  </section>

  <section id="skill" class="section-block stack-section">
    <v-container>
      <div class="section-heading center">
        <p class="eyebrow">Tech Stack</p>
        <h2>Technologies I Work With</h2>
        <p class="section-subtitle">Tools and technologies I use to design, build, integrate, and deploy full-stack applications, mobile apps, AI-powered systems, and operational dashboards.</p>
      </div>

      <div class="stack-grid">
        <div v-for="group in stackGroups" :key="group.title" :class="['stack-group', { 'stack-group-large': group.large }]">
          <h3>{{ group.title }}</h3>
          <div class="stack-tags">
            <span v-for="technology in group.technologies" :key="technology">{{ technology }}</span>
          </div>
        </div>
      </div>
    </v-container>
  </section>

  <section id="contact" class="contact-section">
    <v-container>
      <div class="contact-panel">
        <h2>Let’s build something useful.</h2>
        <p>Available for edge AI, enterprise platforms, full-stack applications, dashboards, and product interfaces that need clean execution.</p>
        <v-btn class="primary-action" size="large" prepend-icon="mdi-email-outline" href="mailto:roryrinaldo06@gmail.com">Contact Me</v-btn>
      </div>
    </v-container>
  </section>
</template>

<script>
import portfolioProjects from '../data/projects';

export default {
  name: 'LandingPage',
  data() {
    return {
      stats: [
        { value: '5+', label: 'Years Experience' },
        { value: '30+', label: 'Clients' },
        { value: 'Apps', label: 'Full-Stack Delivery' },
      ],
      aboutItems: [
        {
          icon: 'mdi-code-tags',
          title: 'Application Development',
          text: 'Technology Architect and Full-Stack Engineer based in Indonesia with experience building web, mobile, dashboard, and intelligent system solutions.',
        },
        {
          icon: 'mdi-brush',
          title: 'Enterprise Interfaces',
          text: 'Comfortable shaping operational dashboards and product interfaces that balance visual clarity, user flow, and maintainable implementation.',
        },
        {
          icon: 'mdi-school-outline',
          title: 'Education',
          text: 'Graduated with a Bachelor of Applied Computer in Information Systems from Vocational College of Politeknik Caltex Riau.',
        },
        {
          icon: 'mdi-account-group-outline',
          title: 'System Execution',
          text: 'Experienced in translating business needs into architecture, application logic, integrations, and deployable software.',
        },
      ],
      focusAreas: [
        {
          icon: 'mdi-monitor-dashboard',
          title: 'Full-Stack Development',
          text: 'Web apps with modern tech stacks.',
        },
        {
          icon: 'mdi-cellphone',
          title: 'Mobile Apps',
          text: 'Cross-platform and native mobile experiences.',
        },
        {
          icon: 'mdi-brain',
          title: 'AI & Machine Learning',
          text: 'Computer vision and data-driven solutions.',
        },
        {
          icon: 'mdi-chart-box-outline',
          title: 'Dashboard & Analytics',
          text: 'Real-time dashboards and insightful data.',
        },
        {
          icon: 'mdi-database-cog-outline',
          title: 'System / Database Design',
          text: 'Scalable architecture and reliable data systems.',
        },
      ],
      stackGroups: [
        {
          title: 'Front-End',
          technologies: ['React', 'Vue', 'Tailwind CSS', 'JavaScript', 'TypeScript'],
        },
        {
          title: 'Back-End',
          technologies: ['Laravel', 'PHP', 'Node.js', 'Python', 'Flask', 'FastAPI'],
        },
        {
          title: 'Mobile',
          technologies: ['Kotlin', 'Java', 'SwiftUI', 'Firebase'],
        },
        {
          title: 'AI & Data',
          large: true,
          technologies: ['PyTorch', 'OpenCV', 'Core ML', 'MySQL', 'Firestore', 'MongoDB'],
        },
        {
          title: 'Architecture & Workflow',
          large: true,
          technologies: ['System Design', 'Database Design', 'API Integration', 'Dashboard Architecture', 'Docker', 'Git', 'Linux', 'Figma', 'Miro'],
        },
      ],
      socialMedia: [
        {
          id: 1,
          icon: 'mdi-instagram',
          name: 'Instagram',
          link: 'https://www.instagram.com/roryrinaldo',
        },
        {
          id: 2,
          icon: 'mdi-twitter',
          name: 'Twitter',
          link: 'https://twitter.com/rory_rinaldo',
        },
        {
          id: 3,
          icon: 'mdi-linkedin',
          name: 'LinkedIn',
          link: 'https://www.linkedin.com/in/roryrinaldo',
        },
        {
          id: 4,
          icon: 'mdi-github',
          name: 'GitHub',
          link: 'https://github.com/roryrinaldo',
        },
      ],
      projects: portfolioProjects,
      projectScrollHandler: null,
      projectScrollFrame: null,
    };
  },
  computed: {
    featuredProjects() {
      return this.projects.filter((project) => project.featured).slice(0, 3);
    },
  },
  mounted() {
    this.initProjectScrollShowcase();
  },
  beforeUnmount() {
    if (this.projectScrollHandler) {
      window.removeEventListener('scroll', this.projectScrollHandler);
      window.removeEventListener('resize', this.projectScrollHandler);
    }

    if (this.projectScrollFrame) {
      cancelAnimationFrame(this.projectScrollFrame);
    }
  },
  methods: {
    scrollTo(refName) {
      const element = document.getElementById(refName);
      if (!element) return;

      const navbarOffset = 72;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navbarOffset;

      window.scrollTo({
        top: Math.max(targetPosition, 0),
        behavior: 'smooth',
      });
    },
    initProjectScrollShowcase() {
      const section = document.getElementById('project');
      const cards = document.querySelectorAll('#project .project-parallelogram');
      if (!section || !cards.length) return;

      const thresholds = [0.08, 0.42, 0.74];
      const updateCards = () => {
        const sectionRect = section.getBoundingClientRect();
        const scrollRange = Math.max(section.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(-sectionRect.top / scrollRange, 0), 1);
        const mobileLayout = window.matchMedia('(max-width: 600px)').matches;

        cards.forEach((card) => {
          const cardIndex = Number(card.dataset.projectIndex || 0);
          card.classList.toggle('is-visible', mobileLayout || progress >= thresholds[cardIndex]);
        });

        this.projectScrollFrame = null;
      };

      this.projectScrollHandler = () => {
        if (this.projectScrollFrame) return;
        this.projectScrollFrame = requestAnimationFrame(updateCards);
      };

      cards.forEach((card, index) => {
        card.dataset.projectIndex = index;
      });
      updateCards();
      window.addEventListener('scroll', this.projectScrollHandler, { passive: true });
      window.addEventListener('resize', this.projectScrollHandler);
    },
  },
};
</script>

<style scoped>
section[id] {
  scroll-margin-top: 72px;
}

:root {
  --portfolio-bg: #080a12;
  --portfolio-surface: #10131f;
  --portfolio-surface-2: #171b2a;
  --portfolio-line: #2a3041;
  --portfolio-text: #f4f7fb;
  --portfolio-muted: #a4adbd;
  --portfolio-purple: #b45cff;
  --portfolio-teal: #45e6cf;
  --portfolio-button: #45e6cf;
  --portfolio-button-text: #06110f;
}

.hero-section {
  background: radial-gradient(circle at 80% 12%, rgba(180, 92, 255, 0.18), transparent 30%), radial-gradient(circle at 14% 22%, rgba(69, 230, 207, 0.12), transparent 28%), #080a12;
  color: #f4f7fb;
  display: flex;
  min-height: calc(100vh - 72px);
  padding: 132px 0 96px;
}

.hero-container {
  align-self: center;
  max-width: 1240px;
}

.section-block :deep(.v-container),
.contact-section :deep(.v-container) {
  max-width: 1240px;
}

.hero-grid {
  align-items: center;
  display: grid;
  gap: 72px;
  grid-template-columns: minmax(0, 1.08fr) minmax(340px, 0.92fr);
}

.hero-copy h1 {
  font-size: clamp(46px, 7vw, 92px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 0.98;
  margin: 12px 0 20px;
}

.eyebrow {
  color: #45e6cf;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.hero-description {
  color: #a4adbd;
  font-size: 1.15rem;
  line-height: 1.8;
  max-width: 640px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 30px;
}

.primary-action {
  background: #45e6cf !important;
  color: #06110f !important;
  font-weight: 800;
  min-height: 48px;
  text-transform: none;
}

.primary-action:hover {
  background: #6ff5e2 !important;
}

.secondary-action {
  border-color: rgba(180, 92, 255, 0.72) !important;
  color: #f4f7fb !important;
  font-weight: 800;
  min-height: 48px;
  text-transform: none;
}

.secondary-action:hover {
  background: rgba(180, 92, 255, 0.14) !important;
  border-color: #b45cff !important;
}

.hero-stats {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 34px;
  max-width: 620px;
}

.stat-item {
  border-left: 3px solid #45e6cf;
  padding-left: 14px;
}

.stat-item strong {
  display: block;
  font-size: 1.5rem;
  line-height: 1.1;
}

.stat-item span {
  color: #a4adbd;
  font-size: 0.84rem;
}

.social-row {
  display: flex;
  gap: 10px;
  margin-top: 28px;
}

.social-row a {
  align-items: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid #2a3041;
  border-radius: 50%;
  color: #f4f7fb;
  display: inline-flex;
  height: 42px;
  justify-content: center;
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  width: 42px;
}

.social-row a:hover {
  background: rgba(69, 230, 207, 0.12);
  border-color: #45e6cf;
  color: #45e6cf;
  transform: translateY(-2px);
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.avatar-frame {
  background: transparent;
  border: 0;
  border-radius: 28px;
  max-width: 460px;
  padding: 18px;
  width: 100%;
}

.avatar-grid-animated {
  animation: morph 8s ease-in-out infinite;
  aspect-ratio: 1 / 1;
  background: transparent;
  border: 3px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.38);
  overflow: hidden;
  width: 100%;
}

.section-block {
  background: #080a12;
  padding: 86px 0;
}

.expertise-section {
  background: #0b0e18;
}

.stack-section {
  background: #0b0e18;
}

#project.section-block {
  padding: 0;
}

.project-scroll-section {
  min-height: 230vh;
  overflow-x: clip;
}

.project-sticky {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - 72px);
  padding-bottom: 54px;
  padding-top: 54px;
  position: sticky;
  top: 72px;
}

.section-heading {
  margin-bottom: 36px;
  max-width: 720px;
}

.section-heading.center {
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}

.section-subtitle {
  color: #a4adbd;
  line-height: 1.75;
  margin: 14px auto 0;
  max-width: 780px;
}

.section-heading h2,
.contact-panel h2 {
  color: #f4f7fb;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.08;
  margin: 0;
}

.about-grid {
  align-items: start;
  display: grid;
  gap: 42px;
  grid-template-columns: minmax(240px, 360px) minmax(0, 1fr);
}

.profile-media {
  border: 1px solid #2a3041;
  border-radius: 24px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.22);
  overflow: hidden;
}

.profile-image {
  background: #10131f;
}

.about-content {
  display: grid;
  gap: 16px;
}

.about-item {
  align-items: flex-start;
  border-bottom: 1px solid #2a3041;
  display: grid;
  gap: 18px;
  grid-template-columns: 46px minmax(0, 1fr);
  padding: 0 0 18px;
}

.about-icon {
  align-items: center;
  background: rgba(69, 230, 207, 0.1);
  border-radius: 14px;
  color: #45e6cf;
  display: flex;
  height: 46px;
  justify-content: center;
  width: 46px;
}

.about-item h3,
.stack-group h3,
.project-content h3 {
  color: #f4f7fb;
  font-size: 1.2rem;
  font-weight: 850;
  margin: 0 0 8px;
}

.about-item p,
.expertise-card p,
.project-content p,
.contact-panel p {
  color: #a4adbd;
  line-height: 1.7;
  margin: 0;
}

.expertise-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.expertise-card {
  background: linear-gradient(135deg, rgba(69, 230, 207, 0.08), rgba(180, 92, 255, 0.08)), #10131f;
  border: 1px solid #2a3041;
  border-radius: 18px;
  min-width: 0;
  padding: 22px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.expertise-card:hover {
  border-color: rgba(69, 230, 207, 0.5);
  transform: translateY(-4px);
}

.expertise-icon {
  align-items: center;
  background: rgba(69, 230, 207, 0.1);
  border: 1px solid rgba(69, 230, 207, 0.18);
  border-radius: 14px;
  color: #45e6cf;
  display: flex;
  height: 46px;
  justify-content: center;
  margin-bottom: 18px;
  width: 46px;
}

.expertise-card h3 {
  color: #f4f7fb;
  font-size: 1rem;
  font-weight: 850;
  line-height: 1.25;
  margin: 0 0 10px;
}

.expertise-card p {
  font-size: 0.88rem;
}

.stack-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  margin: 0 auto;
  max-width: 1120px;
}

.stack-group {
  background: #10131f;
  border: 1px solid #2a3041;
  border-radius: 18px;
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  min-width: 0;
  grid-column: span 2;
  min-height: 190px;
  padding: 24px;
}

.stack-group-large {
  grid-column: span 3;
}

.stack-group h3 {
  border-bottom: 1px solid #2a3041;
  margin-bottom: 16px;
  padding-bottom: 14px;
}

.stack-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stack-tags span {
  background: rgba(180, 92, 255, 0.12);
  border: 1px solid rgba(180, 92, 255, 0.2);
  border-radius: 999px;
  color: #f4f7fb;
  font-size: 0.78rem;
  font-weight: 750;
  padding: 7px 11px;
}

.project-head {
  margin: 0 auto 28px;
  max-width: 820px;
  text-align: center;
}

.project-head h2 {
  color: #f4f7fb;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.08;
  margin: 0;
}

.project-head-desc {
  color: #a4adbd;
  line-height: 1.75;
  margin: 12px auto 0;
  max-width: 720px;
}

.project-section-action {
  background: rgba(69, 230, 207, 0.1) !important;
  border: 1px solid rgba(69, 230, 207, 0.34) !important;
  color: #45e6cf !important;
  font-weight: 850;
  margin-top: 20px;
  text-transform: none;
}

.project-section-action:hover {
  background: rgba(69, 230, 207, 0.18) !important;
}

.project-showcase {
  --project-skew: -5deg;
  --project-skew-reverse: 5deg;
  align-items: stretch;
  box-sizing: border-box;
  display: grid;
  gap: 30px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 0 auto;
  max-width: 1280px;
  overflow: visible;
  padding: 0 28px;
  position: relative;
  width: 100%;
}

.project-parallelogram {
  height: 100%;
  min-width: 0;
  opacity: 0;
  position: relative;
  transform: translateX(58px);
  transition: opacity 0.75s ease, transform 0.75s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-delay: 0s;
  z-index: 1;
}

.project-parallelogram:nth-child(2) {
  transition-delay: 0.12s;
}

.project-parallelogram:nth-child(3) {
  transition-delay: 0.24s;
}

.project-parallelogram.is-visible {
  opacity: 1;
  transform: translateX(0);
}

.project-number {
  align-items: center;
  background: rgba(8, 10, 18, 0.92);
  border: 1px solid rgba(69, 230, 207, 0.42);
  border-radius: 999px;
  color: #45e6cf;
  display: flex;
  font-size: 0.74rem;
  font-weight: 900;
  height: 38px;
  justify-content: center;
  letter-spacing: 0.08em;
  left: 26px;
  position: absolute;
  top: 16px;
  width: 38px;
  z-index: 3;
}

.project-card-inner {
  display: grid;
  gap: 20px;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 560px;
  isolation: isolate;
  padding: 32px 44px 38px;
  position: relative;
}

.project-card-inner::before {
  background: linear-gradient(135deg, rgba(69, 230, 207, 0.12), rgba(180, 92, 255, 0.12)), #10131f;
  border: 1px solid #2a3041;
  box-shadow: 0 18px 54px rgba(0, 0, 0, 0.28);
  content: '';
  inset: 0 14px;
  pointer-events: none;
  position: absolute;
  transform: skewX(var(--project-skew));
  transform-origin: center;
  z-index: -1;
}

.project-card-inner > * {
  position: relative;
  z-index: 1;
}

.project-media-wrap {
  align-items: center;
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
  padding-inline: 0;
  width: 100%;
}

.project-media-align {
  margin-inline: auto;
  transform: translateX(18px);
  width: min(82%, 315px);
}

.project-media {
  aspect-ratio: 16 / 10;
  background: #080a12;
  border: 1px solid rgba(69, 230, 207, 0.18);
  min-height: 0;
  overflow: hidden;
  position: relative;
  transform: skewX(var(--project-skew));
  transform-origin: center;
  width: 100%;
}

.project-media::after {
  background: linear-gradient(135deg, rgba(69, 230, 207, 0.18), rgba(180, 92, 255, 0.16));
  content: '';
  inset: 0;
  pointer-events: none;
  position: absolute;
}

.project-image {
  display: block;
  filter: saturate(0.9) contrast(1.04);
  height: 100%;
  min-height: 0;
  object-fit: cover;
  object-position: 56% center;
  transform: skewX(var(--project-skew-reverse));
  transform-origin: center;
  width: 100%;
}

.project-content {
  align-content: start;
  display: grid;
  min-width: 0;
}

.project-content small {
  color: #45e6cf;
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 850;
  letter-spacing: 0.08em;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.project-content h3 {
  font-size: 1.24rem;
  line-height: 1.2;
}

.project-content p {
  display: -webkit-box;
  font-size: 0.95rem;
  line-height: 1.65;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  overflow: hidden;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 18px;
}

.project-tags span {
  background: rgba(180, 92, 255, 0.12);
  border: 1px solid rgba(180, 92, 255, 0.2);
  border-radius: 999px;
  color: #f4f7fb;
  font-size: 0.76rem;
  font-weight: 750;
  padding: 6px 10px;
}

.project-actions {
  align-items: flex-end;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: flex-end;
  min-width: 120px;
}

.project-actions a,
.project-detail-link {
  color: #45e6cf;
  font-weight: 850;
  text-decoration: none;
  white-space: nowrap;
}

.project-actions a:hover,
.project-detail-link:hover {
  color: #6ff5e2;
}

.contact-section {
  background: #080a12;
  padding: 74px 0;
}

.contact-panel {
  align-items: center;
  background: linear-gradient(135deg, rgba(69, 230, 207, 0.14), rgba(180, 92, 255, 0.16)), #10131f;
  border: 1px solid #2a3041;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  justify-content: center;
  overflow: hidden;
  padding: 56px 32px;
  position: relative;
  text-align: center;
}

.contact-panel::before {
  background: radial-gradient(circle, rgba(69, 230, 207, 0.28), transparent 68%);
  content: '';
  height: 260px;
  position: absolute;
  right: -90px;
  top: -120px;
  width: 260px;
}

.contact-panel h2,
.contact-panel p {
  color: #f4f7fb;
  position: relative;
  z-index: 1;
}

.contact-panel .primary-action {
  position: relative;
  z-index: 1;
}

.contact-panel p {
  max-width: 620px;
}

@keyframes morph {
  0% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }

  50% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }

  100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
}

@media (max-width: 960px) {
  .hero-grid,
  .about-grid {
    grid-template-columns: 1fr;
  }

  .hero-section {
    padding-top: 96px;
  }

  .hero-visual {
    order: -1;
  }

  .avatar-frame {
    max-width: 340px;
  }

  .expertise-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stack-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 760px;
  }

  .stack-group,
  .stack-group-large {
    grid-column: auto;
  }

  .project-showcase {
    gap: 24px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-card-inner {
    height: 520px;
    padding: 28px 34px 32px;
  }

  .project-media-align {
    transform: translateX(12px);
    width: min(84%, 310px);
  }

  .project-actions {
    align-items: flex-start;
    flex-direction: row;
    justify-content: flex-start;
  }
}

@media (max-width: 600px) {
  .hero-section,
  .section-block,
  .contact-section {
    padding-bottom: 56px;
    padding-top: 72px;
  }

  .hero-section {
    min-height: calc(100vh - 72px);
    padding-bottom: 34px;
    padding-top: 34px;
  }

  .hero-grid {
    gap: 18px;
  }

  .hero-copy h1 {
    font-size: 2.55rem;
    line-height: 1;
    margin: 8px 0 12px;
  }

  .eyebrow {
    font-size: 0.68rem;
    margin-bottom: 6px;
  }

  .hero-description {
    font-size: 0.98rem;
    line-height: 1.55;
  }

  .avatar-frame {
    max-width: 230px;
    padding: 8px;
  }

  .hero-actions {
    gap: 10px;
    margin-top: 18px;
  }

  .hero-actions .v-btn {
    min-height: 42px;
  }

  .contact-panel {
    align-items: stretch;
    flex-direction: column;
  }

  .hero-stats {
    gap: 8px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 18px;
  }

  .stat-item {
    border-left-width: 2px;
    padding-left: 7px;
  }

  .stat-item strong {
    font-size: 1rem;
  }

  .stat-item span {
    font-size: 0.62rem;
    line-height: 1.25;
  }

  .social-row {
    gap: 8px;
    margin-top: 18px;
  }

  .social-row a {
    height: 38px;
    width: 38px;
  }

  .expertise-grid {
    grid-template-columns: 1fr;
  }

  .expertise-card {
    padding: 18px;
  }

  .stack-grid {
    gap: 14px;
    grid-template-columns: 1fr;
  }

  .stack-group {
    border-radius: 16px;
    padding: 18px;
  }

  .stack-tags span {
    font-size: 0.74rem;
  }

  .about-item {
    grid-template-columns: 40px minmax(0, 1fr);
  }

  .project-head {
    margin-bottom: 34px;
  }

  .project-head-desc {
    font-size: 0.92rem;
    line-height: 1.65;
  }

  .project-showcase {
    gap: 22px;
    grid-template-columns: 1fr;
    overflow: hidden;
  }

  .project-scroll-section {
    min-height: auto;
  }

  .project-sticky {
    min-height: 0;
    padding-bottom: 0;
    padding-top: 0;
    position: static;
  }

  .project-parallelogram,
  .project-parallelogram.from-left,
  .project-parallelogram.from-right {
    transform: translateY(28px);
  }

  .project-parallelogram.is-visible {
    transform: translateY(0);
  }

  .project-number {
    font-size: 0.7rem;
    height: 36px;
    left: 16px;
    top: 14px;
    width: 36px;
  }

  .project-card-inner {
    border-radius: 18px;
    clip-path: none;
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    height: auto;
    min-height: 0;
    padding: 22px;
  }

  .project-card-inner::before {
    border-radius: 18px;
    inset: 0;
    transform: none;
  }

  .project-media-wrap {
    margin-bottom: 0;
  }

  .project-media-align {
    transform: translateX(4px);
    width: 88%;
  }

  .project-media {
    aspect-ratio: 16 / 10;
    border-radius: 14px;
    clip-path: polygon(6% 0, 100% 0, 94% 100%, 0 100%);
    min-height: 0;
    transform: none;
  }

  .project-image {
    min-height: 0;
    object-position: center;
    transform: none;
    width: 100%;
  }

  .project-content h3 {
    font-size: 1.08rem;
  }

  .project-content p {
    font-size: 0.92rem;
    line-height: 1.65;
  }

  .project-tags {
    gap: 7px;
    margin-top: 16px;
  }

  .project-tags span {
    font-size: 0.72rem;
    padding: 6px 10px;
  }

  .contact-panel {
    padding: 28px;
  }
}
</style>
