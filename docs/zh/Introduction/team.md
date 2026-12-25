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

// ===== 定义团队成员类型 =====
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
    name: '水鱼AIE',
    title: '后端开发工程师',
    org: '莫尔豪斯网络',
    orgLink: 'https://www.morehouse-s.com/',
    desc: 'Core architecture, feature development, and performance optimization.',
    links: [
      { icon: 'github', link: 'https://github.com/fishw651-hub' },
      { icon: 'bilibili', link: '' }
    ]
  },
  {
    avatar: 'https://q.qlogo.cn/headimg_dl?dst_uin=1467510054&spec=640&img_type=jpg',
    name: '小满1221',
    title: '网络运维工程师',
    org: '萌尚网络',
    orgLink: 'https://bbs.ce-studio.cn/',
    desc: 'Architecture, feature testing, performance tuning, and official site operations.',
    links: [
      { icon: 'github', link: 'https://github.com/xiaoman1221' },
      { icon: 'wordpress', link: 'https://www.yhdzz.cn' }
    ]
  },
  {
    avatar: '/en/Introduction/image/team/3352641.jpg',
    name: '阿城',
    title: '前端开发工程师',
    org: '莫尔豪斯网络',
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
    <template #title>PractacuPress 开发团队</template>
    <template #lead></template>
  </VPTeamPageTitle>

  <!-- 核心开发者分组 -->
  <VPTeamPageSection>
    <template #title>核心开发者</template>
    <template #lead>主题的核心架构与功能实现</template>
    <template #members>
      <VPTeamMembers size="medium" :members="coreMembers"></VPTeamMembers>
    </template>
  </VPTeamPageSection>
</VPTeamPage>

<style>
/* 强制 title 与 org 分行显示 */
.VPTeamMembersItem .affiliation {
  display: flex;
  flex-direction: column;
}
.VPTeamMembersItem .affiliation .at {
  display: none;
}
/* 可选：调整标题字体大小或间距 */
.VPTeamMembersItem .title {
  font-weight: 600;
  margin-bottom: 2px;
}
.VPTeamMembersItem .org {
  font-size: 0.9em;
  color: var(--vp-c-text-3);
}
/* 三人时每行最多两张卡片，第三张自动换到下一行并居中 */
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
