import { defineConfig } from 'vitepress'
import { vitepressDemoPlugin } from 'vitepress-demo-plugin';
import path from 'path'
import fs from 'fs'

function generateSidebarConfig() {
  const items: any = []
  const srcPath = path.join(__dirname, '../../src')
  fs.readdirSync(srcPath).forEach(component => {
    const stat = fs.statSync(path.join(srcPath, component))
    if (stat.isDirectory() && fs.existsSync(path.join(srcPath, component, '_demo', 'index.md'))) {
      items.push({ text: component, link: `/${component}/_demo/` })
    }
  })
  return items
}

const items = generateSidebarConfig()

export default defineConfig({
  title: '公共组件库',
  description: '基于antd封住的公共组件库',
  outDir: '../dist-docs',
  srcDir: '../src',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: items[0].link },
    ],
    sidebar: [
      {
        text: 'Components',
        collapsed: false,
        items: items
      }
    ],
     outline: {
      level: [2, 3], // 指定大纲显示的标题层级范围，从 h2 到 h3
      label: ' ' // 自定义大纲标题
    }
  },
  markdown: {
    config(md) {
      md.use(vitepressDemoPlugin);
    },
  },

})