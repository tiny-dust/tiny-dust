<!-- atlas-policy:v1 -->
<!-- spec: DESIGN.md -->
<!-- sha256: 07f48f3809d1bbe533ca1d74a190a9dcf6a25bb18b602f5fd82a13ff5a442120 -->
<!-- decision: 3d277e4fa9c9339aabffa55aade58d1a46ea4c79e379f5df6edc4cddbcb6e2cc -->
<!-- atlas-flow:3 -->
### Web 设计约束
先用 coder 和 design-atlas，读[唯一设计定稿](<DESIGN.md>)，运行 status。沿用定稿的方向、系统、主题、排版与交互，偏离时修复实现。只有用户明确要求再次重构才能更换定稿。
先检索公共组件、变体、令牌、调用、请求和测试。优先复用，能力不足先优化公共组件，确有缺口先封装和验证。通过 components、ready 后才可组装页面，禁止页面私造公共控件、视觉或请求逻辑。
交付需做真实渲染、前后看图、操作回归与 accept，报告复用、结果和未测项。check 只核对定稿。缺少技能时仍按上述顺序执行。
<!-- /atlas-policy:v1 -->
