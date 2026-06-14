<template>
  <section class="projects-page">
    <v-container>
      <div class="projects-page-head">
        <p class="eyebrow">Projects</p>
        <h1>All Projects</h1>
        <p>A broader archive of independent and public works across web systems, mobile applications, AI, dashboards, and reusable templates.</p>
      </div>

      <div class="project-stats">
        <div>
          <strong>{{ projects.length }}</strong>
          <span>Projects</span>
        </div>
        <div>
          <strong>{{ availableTypes.length - 1 }}</strong>
          <span>Categories</span>
        </div>
        <div>
          <strong>Web / Mobile / AI</strong>
          <span>Dashboard / Template / Portfolio</span>
        </div>
      </div>

      <div class="project-filters" aria-label="Project filters">
        <button v-for="type in availableTypes" :key="type" :class="{ active: activeFilter === type }" type="button" @click="activeFilter = type">
          {{ type }}
        </button>
      </div>

      <div class="projects-page-grid">
        <article v-for="project in filteredProjects" :key="project.id" class="project-list-card">
          <div v-if="project.featured" class="project-list-badges">
            <span v-if="project.featured" class="featured-badge">Featured</span>
          </div>

          <small>{{ project.category }}</small>
          <h2>{{ project.title }}</h2>
          <p>{{ project.description }}</p>

          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
          </div>

          <div class="project-card-actions">
            <RouterLink class="project-page-link" :to="`/projects/${project.slug}`">View Details</RouterLink>
          </div>
        </article>
      </div>
    </v-container>
  </section>
</template>

<script>
import projects from '../data/projects';

export default {
  name: 'ProjectsPage',
  data() {
    return {
      activeFilter: 'All',
      availableTypes: ['All', 'Web', 'Mobile', 'AI', 'Dashboard', 'Template', 'Portfolio'],
      projects,
    };
  },
  computed: {
    filteredProjects() {
      if (this.activeFilter === 'All') return this.projects;

      return this.projects.filter((project) => project.type === this.activeFilter);
    },
  },
};
</script>

<style scoped>
.projects-page {
  background: #080a12;
  min-height: 100vh;
  padding: 132px 0 86px;
}

.projects-page :deep(.v-container) {
  max-width: 1240px;
}

.projects-page-head {
  margin-bottom: 28px;
  max-width: 780px;
}

.eyebrow {
  color: #45e6cf;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.projects-page-head h1 {
  color: #f4f7fb;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.02;
  margin: 0 0 14px;
}

.projects-page-head p,
.project-list-card p {
  color: #a4adbd;
  line-height: 1.7;
  margin: 0;
}

.project-stats {
  display: grid;
  gap: 14px;
  grid-template-columns: 0.7fr 0.7fr 1.4fr;
  margin-bottom: 24px;
  max-width: 820px;
}

.project-stats div {
  border-left: 3px solid #45e6cf;
  padding-left: 14px;
}

.project-stats strong {
  color: #f4f7fb;
  display: block;
  font-size: 1.18rem;
  line-height: 1.2;
}

.project-stats span {
  color: #a4adbd;
  font-size: 0.82rem;
}

.project-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.project-filters button {
  background: #10131f;
  border: 1px solid #2a3041;
  border-radius: 999px;
  color: #f4f7fb;
  cursor: pointer;
  font: inherit;
  font-size: 0.84rem;
  font-weight: 800;
  padding: 9px 14px;
}

.project-filters button.active,
.project-filters button:hover {
  background: rgba(69, 230, 207, 0.12);
  border-color: rgba(69, 230, 207, 0.54);
  color: #45e6cf;
}

.projects-page-grid {
  display: grid;
  gap: 22px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.project-list-card {
  background: linear-gradient(135deg, rgba(69, 230, 207, 0.1), rgba(180, 92, 255, 0.1)), #10131f;
  border: 1px solid #2a3041;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  min-height: 390px;
  min-width: 0;
  padding: 22px;
}

.project-list-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.project-list-badges span {
  background: rgba(69, 230, 207, 0.1);
  border: 1px solid rgba(69, 230, 207, 0.2);
  border-radius: 999px;
  color: #45e6cf;
  font-size: 0.72rem;
  font-weight: 850;
  padding: 6px 10px;
}

.project-list-badges .featured-badge {
  background: rgba(180, 92, 255, 0.12);
  border-color: rgba(180, 92, 255, 0.26);
  color: #f4f7fb;
}

.project-list-card small {
  color: #45e6cf;
  font-size: 0.72rem;
  font-weight: 850;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.project-list-card h2 {
  color: #f4f7fb;
  font-size: 1.24rem;
  font-weight: 850;
  line-height: 1.2;
  margin: 0 0 12px;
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

.project-card-actions {
  display: flex;
  gap: 16px;
  margin-top: auto;
  padding-top: 22px;
}

.project-page-link,
.project-card-actions a {
  color: #45e6cf;
  font-weight: 850;
  text-decoration: none;
}

.project-page-link:hover,
.project-card-actions a:hover {
  color: #6ff5e2;
}

@media (max-width: 960px) {
  .projects-page-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-stats {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .projects-page {
    padding: 104px 0 64px;
  }

  .projects-page-grid {
    grid-template-columns: 1fr;
  }

  .project-list-card {
    min-height: 0;
    padding: 18px;
  }
}
</style>
