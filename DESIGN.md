# tiny-dust · 主页设计

GitHub 直接展示根目录 README.md。维护正文时编辑 `profile/readme.mjs`，再从仓库根运行 `node profile/readme.mjs`。封面由 `profile/blocks.mjs` 的 `cover()` 生成，默认播放仓库内的动画 PNG，偏好减少动态时使用同尺寸原图。

按作者要求保留湖景设计，恢复改版前的原文、打字图、访问徽章、邮箱和统计图。下方定稿中的项目列表仅作为旧组件回归样例。当前主页另测封面播放与静态回退、原文一致性、打字图和两个邮箱的焦点顺序。外部图片的可用性需要在 GitHub 上复核。

<!-- design-atlas:v1 -->
- 受众与任务：来访的前端开发者和潜在协作者，需要快速识别作者、判断项目用途并打开源码或邮件链接。
- 场景推演：原页面在个人资料中重复账号名，第三方统计卡出现错误。手机读者可能只看首屏，先展示作者与可访问的项目。
- 方案比较：A 把像素字标与落日、星尘画在一起，接简短自述和项目行。B 先列项目，末尾用几何星图署名。选择 A，原因是身份更好记，手机上避免了中英文大标题与邮箱各自折行。
- 方向：湖边仰望流星的人与猫呼应网名。视线先落在字标和天空，再到人名、项目名及用途。避免与 GitHub 自带统计、置顶仓库重复。
- 系统与主题：沿用 GitHub 原生 Markdown 明暗主题和链接色。封面使用蓝紫夜空、杏黄色落日与米色像素字，宽高比 600 比 156，不加载第三方图片。
- 排版与布局：系统无衬线，单栏正文 16px、行高 24px，小标题 20px、行高 25px。项目名加粗，介绍自然换行。窄屏整图等比缩放，不裁掉右侧人物。
- 组件复用：沿用 GitHub 标题、段落、链接及原有邮箱。原仓库仅有 README.md，新增 profile/blocks.mjs 统一输出项目与联系链接，页面文件只编排内容。
- 交互与可访问性：图片有替代文字，项目和邮箱用带下划线的原生链接，Tab 顺序与阅读顺序一致。无需自动播放或动效。
- 体验目标：360px 宽时首屏可见三个项目入口，能用键盘依次定位，图片无法加载时仍能读懂简介。
- 依据：layout-06「视觉层级」让项目名先于说明进入视线。color-22「焦点裁剪 · 保留明确主体」保留完整天际线与人物。type-28「链接标识 · 穿插在正文中」用带下划线的原生链接区分操作。
- 验收：在本地 Markdown 预览中用 360、390、1280px 检查亮暗两种模式，核对项目和联系入口。发布后复核 GitHub 个人页的实际样式与图像加载。
- 决策记录：2026-12-17 根据公开简介、项目内容与两份渲染稿选定湖景方案，保留昵称、座右铭和联系方式。
- 实测：{"schemes":["light","dark"],"styles":[{"selector":"article h3","property":"font-size","equals":"20px"},{"selector":"article p","property":"display","equals":"block"},{"selector":"article a","property":"color","equals":"rgb(9, 105, 218)","scheme":"light"},{"selector":"article a","property":"color","equals":"rgb(68, 147, 248)","scheme":"dark"}],"pairs":[{"a":"article img","b":"a[href$='/ros-msg-parser']"}],"steps":[{"action":"key","value":"Tab"},{"action":"focus","selector":"a[href$='/zen']"},{"action":"key","value":"Tab"},{"action":"focus","selector":"a[href$='/coder']"},{"action":"key","value":"Tab"},{"action":"focus","selector":"a[href$='/ros-msg-parser']"},{"action":"key","value":"Tab"},{"action":"focus","selector":"a[href^='mailto:'][href$='gmail.com']"},{"action":"key","value":"Tab"},{"action":"focus","selector":"a[href^='mailto:'][href$='foxmail.com']"}]}
<!-- /design-atlas:v1 -->

实测行用于本地预览。用 CommonMark 渲染 README.md，将正文放进 article，保留相对图片路径，按上述排版设置预览。浅色链接为 #0969da，深色为 #4493f8。GitHub 的实际页面还会插入标题锚点、图片链接与站点导航，勿在真实网站上套用预览的固定 Tab 次数。
