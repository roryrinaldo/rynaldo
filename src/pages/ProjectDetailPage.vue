<template>
  <section class="project-detail-page">
    <v-container v-if="project">
      <RouterLink class="back-link" to="/projects">Back to Projects</RouterLink>

      <div class="project-detail-grid">
        <div class="project-detail-copy">
          <div class="project-detail-badges">
            <span v-if="project.featured" class="featured-badge">Featured</span>
          </div>
          <p class="eyebrow">{{ project.category }}</p>
          <h1>{{ project.title }}</h1>
          <p class="lead">{{ project.longDescription }}</p>

          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
          </div>

          <div class="project-highlights">
            <h2>Highlights</h2>
            <ul>
              <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
          </div>

          <div class="project-detail-actions">
            <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener noreferrer">Source Code</a>
            <a v-if="project.liveDemoUrl" :href="project.liveDemoUrl" target="_blank" rel="noopener noreferrer">Live Demo</a>
          </div>
        </div>

        <div class="project-detail-media">
          <v-img :src="project.image" :alt="project.title" cover />
        </div>
      </div>
    </v-container>

    <v-container v-else>
      <div class="project-not-found">
        <p class="eyebrow">Project</p>
        <h1>Project not found</h1>
        <RouterLink class="back-link" to="/projects">Back to Projects</RouterLink>
      </div>
    </v-container>
  </section>
</template>

<script>
import projects from '../data/projects';

export default {
  name: 'ProjectDetailPage',
  computed: {
    project() {
      return projects.find((project) => project.slug === this.$route.params.slug);
    },
  },
};
</script>

<style scoped>
.project-detail-page {
  background: #080a12;
  min-height: 100vh;
  padding: 132px 0 86px;
}

.project-detail-page :deep(.v-container) {
  max-width: 1240px;
}

.back-link,
.project-detail-actions a {
  color: #45e6cf;
  font-weight: 850;
  text-decoration: none;
}

.back-link:hover,
.project-detail-actions a:hover {
  color: #6ff5e2;
}

.project-detail-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.project-detail-badges span {
  background: rgba(69, 230, 207, 0.1);
  border: 1px solid rgba(69, 230, 207, 0.2);
  border-radius: 999px;
  color: #45e6cf;
  font-size: 0.76rem;
  font-weight: 850;
  padding: 7px 11px;
}

.project-detail-badges .featured-badge {
  background: rgba(180, 92, 255, 0.12);
  border-color: rgba(180, 92, 255, 0.26);
  color: #f4f7fb;
}

.project-detail-grid {
  align-items: center;
  display: grid;
  gap: 54px;
  grid-template-columns: minmax(0, 0.92fr) minmax(420px, 1.08fr);
  margin-top: 34px;
}

.eyebrow {
  color: #45e6cf;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.project-detail-copy h1,
.project-not-found h1 {
  color: #f4f7fb;
  font-size: clamp(38px, 5vw, 66px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.02;
  margin: 0 0 20px;
}

.lead {
  color: #a4adbd;
  font-size: 1.08rem;
  line-height: 1.8;
  margin: 0;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 26px;
}

.project-tags span {
  background: rgba(180, 92, 255, 0.12);
  border: 1px solid rgba(180, 92, 255, 0.2);
  border-radius: 999px;
  color: #f4f7fb;
  font-size: 0.82rem;
  font-weight: 750;
  padding: 8px 12px;
}

.project-highlights {
  margin-top: 30px;
}

.project-highlights h2 {
  color: #f4f7fb;
  font-size: 1.05rem;
  font-weight: 850;
  margin: 0 0 12px;
}

.project-highlights ul {
  color: #a4adbd;
  display: grid;
  gap: 8px;
  line-height: 1.7;
  margin: 0;
  padding-left: 20px;
}

.project-detail-actions {
  display: flex;
  gap: 18px;
  margin-top: 30px;
}

.project-detail-media {
  border: 1px solid #2a3041;
  border-radius: 24px;
  box-shadow: 0 26px 80px rgba(0, 0, 0, 0.32);
  overflow: hidden;
}

.project-detail-media :deep(.v-img) {
  aspect-ratio: 16 / 11;
}

.project-not-found {
  padding-top: 80px;
}

@media (max-width: 960px) {
  .project-detail-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .project-detail-page {
    padding: 104px 0 64px;
  }
}
</style>
