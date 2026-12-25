---
layout: page
---

<script setup lang="ts">
import {
  VPTeamPage,
  VPTeamPageTitle,
  VPTeamMembers,
  VPTeamPageSection
} from 'vitepress/theme'

// ===== Team member type =====
interface TeamMember {
  avatar: string
  name: string
  title?: string
  org?: string
  orgLink?: string
  desc?: string
  links?: { icon: string; link: string }[]
  sponsor?: string
  actionText?: string
}

const coreMembers: TeamMember[] = [
  {
    avatar: '/en/Introduction/image/team/312327644.jpg',
    name: 'fishw651',
    title: 'Backend Development Engineer',
    org: 'Morehouse Network',
    orgLink: 'https://www.morehouse-s.com/',
    desc: 'Core architecture, feature development, and performance optimization.',
    links: [
      { icon: 'github', link: 'https://github.com/fishw651-hub' },
      { icon: 'bilibili', link: '' }
    ]
  },
  {
    avatar: 'https://q.qlogo.cn/headimg_dl?dst_uin=1467510054&spec=640&img_type=jpg',
    name: 'Xiaoman1221',
    title: 'Operations Engineer',
    org: 'Mengshang Network',
    orgLink: 'https://bbs.ce-studio.cn/',
    desc: 'Architecture, feature testing, performance tuning, and official site operations.',
    links: [
      { icon: 'github', link: 'https://github.com/xiaoman1221' },
      { icon: 'wordpress', link: 'https://www.yhdzz.cn' }
    ]
  },
  {
    avatar: '/en/Introduction/image/team/3352641.jpg',
    name: 'achieve1254',
    title: 'Front-End Development Engineer',
    org: 'Morehouse Network',
    orgLink: 'https://www.morehouse-s.com/',
    desc: 'Core architecture, feature development, and performance optimization.',
    links: [
      { icon: 'github', link: 'https://github.com/achieve1254' },
      { icon: 'wordpress', link: 'https://hidesg.ink' }
    ]
  }
]
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>PractacuPress Development Team</template>
    <template #lead>The core developers building a high-performance, lightweight blogging system with Go and React.</template>
  </VPTeamPageTitle>

  <!-- Core developers -->
  <VPTeamPageSection>
    <template #title>Core Developers</template>
    <template #lead>The people behind the core architecture and feature implementation.</template>
    <template #members>
      <VPTeamMembers size="medium" :members="coreMembers"></VPTeamMembers>
    </template>
  </VPTeamPageSection>
</VPTeamPage>

<style>
/* Force title and organization onto separate lines */
.VPTeamMembersItem .affiliation {
  display: flex;
  flex-direction: column;
}
.VPTeamMembersItem .affiliation .at {
  display: none;
}
/* Optional: tune title font size and spacing */
.VPTeamMembersItem .title {
  font-weight: 600;
  margin-bottom: 2px;
}
.VPTeamMembersItem .org {
  font-size: 0.9em;
  color: var(--vp-c-text-3);
}
/* With three members, show at most two cards per row and center the third below */
.VPTeamMembers.medium.count-3 .container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  max-width: calc(23rem * 2 + 1.5rem);
}
.VPTeamMembers.medium.count-3 .item {
  flex: 0 1 23rem;
  min-width: 16rem;
}
</style>
