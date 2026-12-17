import { writeFileSync } from 'node:fs'
import { contact, project } from './blocks.mjs'

const sections = [
  '![tiny-dust · 一人一猫在湖边看流星](./assets/tiny-dust.png)',
  '### 你好，我是顺顺同学',
  '我用 Vue 和 TypeScript 写前端。',
  '> 我本凡尘微末，却也心向天空。<br>\n> 这就是 `tiny-dust` 的由来。',
  '### 我做的工具',
  project('Vela', 'zen', '把 AI 对话、代码编辑、终端和 Git 差异放进同一个桌面应用。'),
  project('Coder', 'coder', '让 AI 编程助手写页面前先查公共组件，写完后用浏览器验证。'),
  project('ros-msg-parser', 'ros-msg-parser', '把 ROS 消息、服务和动作定义转成带注释的 TypeScript 类型。'),
  contact({ Gmail: 'idiotic521541@gmail.com', Foxmail: 'idioticzhou@foxmail.com' }),
]

writeFileSync(new URL('../README.md', import.meta.url), sections.join('\n\n') + '\n')
