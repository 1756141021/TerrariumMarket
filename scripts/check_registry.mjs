// Fails when a pull request adds a package or a version to registry.yaml that no entry has:
// the next build of the index would drop it without a word.
//
//   node scripts/check_registry.mjs BEFORE PROPOSED BUILT

import { readFileSync } from "node:fs"

import { load } from "js-yaml"

/** Every package and version of a registry file, as `name` and `name tag`. */
function listed(path) {
  const { packages = [] } = load(readFileSync(path, "utf8")) || {}
  return new Set(
    packages.flatMap(({ name, versions = [] }) => [
      name,
      ...versions.map(({ tag }) => `${name} ${tag}`),
    ]),
  )
}

const [before, proposed, built] = process.argv.slice(2).map(listed)
const lost = [...proposed].filter((one) => !before.has(one) && !built.has(one))
for (const one of lost) {
  const [name] = one.split(" ")
  console.log(
    `::error file=registry.yaml::"${one}" is only in registry.yaml, which is made anew from entries/. Put it into entries/${name}/entry.yaml and leave registry.yaml as it is.`,
  )
}
process.exit(lost.length ? 1 : 0)
