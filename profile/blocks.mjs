// The profile is static Markdown. GitHub supplies typography, focus and theme colors.
export function project(name, repository, description) {
  return `**[${name}](https://github.com/tiny-dust/${repository})**　${description}`
}

export function contact(addresses) {
  const links = Object.entries(addresses).map(([name, email]) => `[${name}](mailto:${email})`)
  return `联系我　${links.join('　·　')}`
}
