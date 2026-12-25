import { defineConfig } from 'vitepress'

const repo = 'https://github.com/Morehouse-Co-Ltd/PractacuPress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Practacu Press',
  description: '基于 Go+React 语言开发，高性能与轻量并存的新一代博客系统',

  themeConfig: {
    socialLinks: [
      { icon: 'github', link: repo }
    ]
  },

  // 中英文两个语言站点：/zh/ 与 /en/
  locales: {
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '基于 Go+React 语言开发，高性能与轻量并存的新一代博客系统',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '快速开始', link: '/zh/Introduction/team' }
        ],
        sidebar: [
          {
            text: '简介',
            items: [
              { text: '关于PractacuPress', link: '/zh/Introduction/About' },
              { text: '开发团队', link: '/zh/Introduction/team' },
              { text: '更新日志', link: '/zh/Introduction/changelog' }
            ]
          }
        ]
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'A high-performance, lightweight next-generation blogging system built with Go and React',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Get Started', link: '/en/Introduction/team' }
        ],
        sidebar: [
          {
            text: 'Introduction',
            items: [
              { text: 'About PractacuPress', link: '/en/Introduction/About' },
              { text: 'Development Team', link: '/en/Introduction/team' },
              { text: 'Changelog', link: '/en/Introduction/Changelog' }
            ]
          }
        ]
      }
    }
  }
})
