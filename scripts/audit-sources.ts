/**
 * 出典の棚卸しスクリプト
 *   pnpm audit:sources                 集計を表示
 *   pnpm audit:sources --csv out.csv   全 claim の一覧を CSV に書き出す
 *   pnpm audit:sources --md out.md     集計と要確認リストを Markdown に書き出す
 *
 * 記事・人物・作品・キャラクターのすべての claim について、分類・検証ステータス・
 * 出典の種類と信頼度（一次資料／学術資料／信頼できる二次資料／一般的な参考資料）を一覧化し、
 * 「Wikipedia など一般的な参考資料だけが根拠」「Wikipedia 経由で確認したと注記」などの
 * 要確認の claim を抽出する。内容の書き換えは行わない。
 */
import fs from "node:fs"
import { readContent } from "../lib/content/load"
import {
  sourceReliabilities,
  sourceReliability,
  type Claim,
  type Source,
} from "../lib/content/schema"

const { data } = readContent()
const sources = new Map(data.sources.map((s) => [s.id, s]))

type Row = {
  file: string
  ownerKind: string
  owner: string
  published: boolean
  claim: Claim
  sources: Source[]
}

const rows: Row[] = []
const push = (
  ownerKind: string,
  owner: { id: string; claims: Claim[]; __file?: string },
  published: boolean
) => {
  for (const claim of owner.claims)
    rows.push({
      file: owner.__file ?? owner.id,
      ownerKind,
      owner: owner.id,
      published,
      claim,
      sources: claim.sourceIds
        .map((id) => sources.get(id))
        .filter((s): s is Source => s !== undefined),
    })
}
for (const a of data.articles) push("article", a, a.status === "published")
for (const f of data.figures) push("figure", f, true)
for (const w of data.works) push("work", w, true)
for (const c of data.characters) push("character", c, true)

const SOURCED = ["fact", "scholarship", "variant"]
const WIKIPEDIA_NOTE = /wikipedia|ウィキペディア/i
const isWikipediaSource = (s: Source) =>
  /wikipedia/i.test(`${s.id} ${s.title} ${s.url}`)

/** 要確認の理由 */
const flags = (row: Row): string[] => {
  const { claim } = row
  const out: string[] = []
  const tiers = row.sources.map(sourceReliability)
  if (SOURCED.includes(claim.classification)) {
    if (row.sources.length === 0) out.push("出典なし")
    else if (tiers.every((t) => t === "general"))
      out.push("一般的な参考資料のみ")
    if (row.sources.length > 0 && !claim.sourceLocation)
      out.push("該当箇所なし")
  }
  if (row.sources.some(isWikipediaSource)) out.push("Wikipedia を出典に使用")
  if (claim.note && WIKIPEDIA_NOTE.test(claim.note))
    out.push("Wikipedia 経由で確認")
  if (claim.verificationStatus !== "verified")
    out.push(`ステータス: ${claim.verificationStatus}`)
  return out
}

const count = <T>(items: T[], key: (item: T) => string) => {
  const map = new Map<string, number>()
  for (const item of items) map.set(key(item), (map.get(key(item)) ?? 0) + 1)
  return [...map].sort((a, b) => b[1] - a[1])
}

const bestTier = (row: Row) => {
  const order = Object.keys(sourceReliabilities)
  const tiers = row.sources.map(sourceReliability)
  if (tiers.length === 0) return "（出典なし）"
  const best = tiers.sort((a, b) => order.indexOf(a) - order.indexOf(b))[0]
  return sourceReliabilities[best]
}

const lines: string[] = []
const out = (s = "") => lines.push(s)

out("# 出典の棚卸し（自動集計）")
out()
out(
  `対象：記事 ${data.articles.length}・人物 ${data.figures.length}・作品 ${data.works.length}・キャラクター ${data.characters.length} の claim ${rows.length} 件、出典 ${data.sources.length} 件`
)
out()
out("## 分類 × 検証ステータス")
out()
for (const [k, n] of count(
  rows,
  (r) => `${r.claim.classification} / ${r.claim.verificationStatus}`
))
  out(`- ${k}：${n}`)
out()
out("## 出典付きの主張（fact / scholarship / variant）の最良の根拠")
out()
for (const [k, n] of count(
  rows.filter((r) => SOURCED.includes(r.claim.classification)),
  bestTier
))
  out(`- ${k}：${n}`)
out()
out("## 出典の種類と信頼度")
out()
for (const [k, n] of count(
  data.sources,
  (s) => `${s.type} → ${sourceReliabilities[sourceReliability(s)]}`
))
  out(`- ${k}：${n}`)
out()
out("## 要確認の理由（件数）")
out()
for (const [k, n] of count(
  rows.flatMap((r) => flags(r).map((f) => ({ f }))),
  (x) => x.f
))
  out(`- ${k}：${n}`)
out()

const important = rows.filter(
  (r) =>
    SOURCED.includes(r.claim.classification) &&
    r.claim.verificationStatus === "verified" &&
    flags(r).some((f) =>
      ["一般的な参考資料のみ", "Wikipedia 経由で確認", "出典なし"].includes(f)
    )
)
out(
  "## 要確認：Wikipedia 経由で確認した verified の fact / scholarship / variant"
)
out()
out(
  "原資料を確認して verified のままにするか、partially_verified に見直す必要がある主張。"
)
out()
if (important.length === 0) out("（なし）")
for (const r of important)
  out(
    `- \`${r.file}\` ${r.claim.id}（${r.claim.classification}）：${r.claim.text.slice(0, 60)}…`
  )
out()

const byFile = count(
  rows.filter(
    (r) =>
      !SOURCED.includes(r.claim.classification) &&
      r.claim.verificationStatus === "verified" &&
      r.claim.note !== undefined &&
      WIKIPEDIA_NOTE.test(r.claim.note)
  ),
  (r) => r.file
)
out(
  "## 要確認：Wikipedia 経由で確認した verified の creative / editorial（ファイル別）"
)
out()
out(
  "作品の設定（creative）を作品本編や公式資料ではなく Wikipedia で確認しているもの。作品・公式資料で確認するか、partially_verified に見直す。"
)
out()
out(
  `合計 ${byFile.reduce((n, [, c]) => n + c, 0)} 件 / ${byFile.length} ファイル`
)
out()
for (const [file, n] of byFile) out(`- \`${file}\`：${n}`)
out()

const md = lines.join("\n")
const arg = (name: string) => {
  const i = process.argv.indexOf(name)
  return i >= 0 ? process.argv[i + 1] : undefined
}

const csvPath = arg("--csv")
if (csvPath) {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
  const header = [
    "file",
    "owner_kind",
    "owner",
    "published",
    "claim_id",
    "classification",
    "verification_status",
    "source_ids",
    "source_types",
    "source_reliability",
    "source_location",
    "source_urls",
    "flags",
    "text",
    "note",
  ]
  const body = rows.map((r) =>
    [
      r.file,
      r.ownerKind,
      r.owner,
      String(r.published),
      r.claim.id,
      r.claim.classification,
      r.claim.verificationStatus,
      r.claim.sourceIds.join(" "),
      r.sources.map((s) => s.type).join(" "),
      r.sources.map(sourceReliability).join(" "),
      r.claim.sourceLocation ?? "",
      r.sources
        .map((s) => s.url)
        .filter(Boolean)
        .join(" "),
      flags(r).join(" / "),
      r.claim.text,
      r.claim.note ?? "",
    ]
      .map(esc)
      .join(",")
  )
  fs.writeFileSync(csvPath, [header.join(","), ...body].join("\n") + "\n")
  console.log(`CSV を書き出しました: ${csvPath}（${rows.length} 件）`)
}

const mdPath = arg("--md")
if (mdPath) {
  fs.writeFileSync(mdPath, md + "\n")
  console.log(`Markdown を書き出しました: ${mdPath}`)
}
if (!csvPath && !mdPath) console.log(md)
