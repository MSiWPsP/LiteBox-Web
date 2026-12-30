import { cp, mkdir, readFile, rm, writeFile, readdir } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";

const read = file => readFile("public/" + file, "utf8");
const [html, css, data, app] = await Promise.all(["index.html", "style.css", "catalog.js", "site.js"].map(read));
const {catalog, featured, related} = runInNewContext(data + "\n;({catalog, featured, related})");
assert(catalog.length > 0);
assert(html.includes('href="privacy.html"'));
const policy = await read('privacy.html');
assert(policy.includes('隐私与权限') && policy.includes('最近删除'));
assert(html.includes('<strong>' + catalog.length + '</strong>已实现工具'));
assert(html.includes('查看全部 ' + catalog.length + ' 款工具'));
assert(html.includes(catalog.length + ' 款实用工具'));
const version = html.match(/class="update"[^>]*>.*?<b>(v[\d.]+)<\/b>/)?.[1];
assert(version && html.includes('<strong>' + version + '</strong>当前版本'));
assert(html.includes('class="current"><label>' + version.slice(0, version.lastIndexOf('.')) + '</label>'));
const names = new Set(catalog.map(t => t.title));
assert.equal(names.size, catalog.length);
for (const name of featured) assert(names.has(name), name);
const shots = new Set(await readdir("public/images"));
for (const tool of catalog) {
  assert.equal(tool.steps.length, 3, tool.title);
  assert(tool.steps.every(s => s.trim()));
  assert(shots.has(tool.shot + ".webp"), tool.shot);
  assert(["图片","视频","音频","PDF","文件","实用"].includes(tool.category));
}
for (const [,key] of html.matchAll(/data-(?:shot|preview)="([^"]+)"/g)) assert(shots.has(key + ".webp"), key);
for (const key of Object.keys(related)) assert(shots.has(key + ".webp"));
for (const [,path] of (html + css).matchAll(/(?:src="|href="|url\()(images\/[^")]+)/g)) {
  assert(shots.has(path.slice(7)), path);
}
for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="' + id + '"'),id);
assert(html.includes('href="https://github.com/MSiWPsP"'));
new Function(data + "\n" + app);

await rm("dist", {force:true, recursive:true});
await mkdir("dist");
await cp("public","dist",{recursive:true});
await writeFile("dist/.nojekyll","");
console.log("Validated " + catalog.length + " tools. Built dist/");
