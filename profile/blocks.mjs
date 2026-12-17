// The profile is static Markdown. GitHub supplies typography, focus and theme colors.
export function project(name, repository, description) {
  return `**[${name}](https://github.com/tiny-dust/${repository})**　${description}`
}

export function contact(addresses) {
  const links = Object.entries(addresses).map(([name, email]) => `[${name}](mailto:${email})`)
  return `联系我　${links.join('　·　')}`
}

export function cover() {
  return `<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/tiny-dust.png">
  <img src="./assets/tiny-dust-motion.png" alt="tiny-dust · 一人一猫在湖边看流星" width="100%">
</picture>`
}
