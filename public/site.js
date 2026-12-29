const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const paths = {
  github: '<path stroke="none" fill="currentColor" d="M12 .5A12 12 0 008.21 23.9c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.77-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.6 11.6 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.18a4.65 4.65 0 011.24 3.22c0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.82.58A12 12 0 0012 .5"/>',
  apple: '<path stroke="none" fill="currentColor" d="M17.1 1c.1 1.5-.6 3-1.5 4-1 1.1-2.4 1.9-3.9 1.8-.15-1.4.6-3 1.5-4 1-1 2.6-1.75 3.9-1.8ZM21 17.1c-.55 1.44-2.8 5.8-5 5.8-1.33 0-2.1-.84-3.91-.84-1.8 0-2.66.84-4 .84C5.59 22.9 2 16.76 2 12.76c0-3.76 2.23-6.21 5.5-6.21 1.7 0 3.1 1.04 4.2 1.04 1.07 0 3-1.2 4.9-1.2 1.5 0 3.33.63 4.5 2.3-3.87 2.19-3.7 6.71-.1 8.41Z"/>',
  menu:'M3 6h18M3 12h18M3 18h18', close:'M5 5l14 14M5 19L19 5',
  external:'M5 19L19 5M6 5h13v13', arrow:'M3 12h18m-8-8 8 8-8 8',
  down:'M6 9l6 6 6-6', up:'M5 11l7-7 7 7m-7-7v16', left:'M15 6l-6 6 6 6', chevron:'M9 6l6 6-6 6',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
  shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8.5 11.5l2.5 2.5 5-5',
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a8 6 0 0 1 16 0v1',
  tools:'M3 5h8m4 0h6M3 12h2m4 0h12M3 19h10m4 0h4M13 3v4M7 10v4M15 17v4',
  qrcode:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM13 13h4v4h-4zM21 13v3M13 21h3M20 19v2h1',
  stats:'M4 20v-8h3v8zM11 20V4h3v16zM18 20V9h3v11z',
  archive:'M2 4h20v5H2zM4 9v11h16V9M9 13h6',
  scan:'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M2 12h20',
  wifi:'M2 8Q12 -1 22 8M5.5 12Q12 6 18.5 12M9 16Q12 13 15 16M12 20h.01',
  folder:'M2 6a2 2 0 012-2h5l3 3h8a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2zM2 10h20',
  sliders:'M4 6h3m4 0h9M4 18h9m4 0h3M7 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 18a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
  share:'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  photo:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l5-5 4 4 5-7 4 5M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  video:'M3 5h12q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1M16 10l6-4v12l-6-4',
  audio:'M3 10v4M7.5 6v12M12 2v20M16.5 8v8M21 5v14',
  pdf:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h5',
  grid:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18'
};
function icon(name) {
  const data = paths[name];
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    (data.startsWith('<') ? data : '<path d="' + data + '"/>') + '</svg>';
}
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

function toggleNav(open) {
  $('#topbar').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
  $('#menu').setAttribute('aria-label', open ? '收起导航' : '展开导航');
  $('#menu').innerHTML = icon(open ? 'close' : 'menu');
}
$('#menu').onclick = () => toggleNav(!$('#topbar').classList.contains('open'));
document.addEventListener('click', e => {
  if ($('#topbar').classList.contains('open') && !e.composedPath().includes($('#menu'))) toggleNav(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#topbar').classList.contains('open')) {
    toggleNav(false);
    $('#menu').focus();
  }
});
const links = $$('#nav a');
function updateNav() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= 115).at(-1);
  links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
window.addEventListener('load', updateNav);

const types = { 实用: 'tools', 图片: 'photo', PDF: 'pdf', 视频: 'video', 音频: 'audio', 文件: 'folder' };
const filters = ['精选', ...Object.keys(types)];
const imagePath = key => 'images/' + key + '.webp';
const caption = t => related[t.shot] || t.title;
// Align each real screenshot to the controls or output shown inside the card.
const previewOffsets = {
  'v0.7-qrgen': 59, 'v0.7-counts': 51, 'v0.7-qrread': 40, 'v0.7-pack': 46,
  'v0.6-transfer': 16, 'v0.5-unzip': 37, 'v0.5-rename': 49, 'v0.5-scan': 60, 'v0.5-shrink': 37,
  'v0.2-compare': 54, 'v0.3-grid': 41, 'v0.3-gif': 52, 'v0.3-watermark': 39,
  'v0.4-formats': 39, 'v0.4-sounds': 44, 'v0.4-soundtrim': 41
};
function preview(t) {
  if (['PDF 合并','提取页面'].includes(t.title)) {
    const merge = t.title === 'PDF 合并';
    const pages = merge ? ['A','B','AB'] : ['1','2','3'];
    return '<span class="paper-demo" aria-hidden="true">' +
      pages.map((p,i) => (merge && i === 2 ? icon('arrow') : '') +
        '<span class="paper ' + (merge ? (i === 2 ? 'marked' : '') : (i ? 'marked' : '')) + '">' + p + '</span>').join('') +
      '</span>';
  }
  return '<span class="crop"><img loading="lazy" src="' + imagePath(t.shot) +
    '" alt="' + caption(t) + '截图" style="transform:translateY(-' + (previewOffsets[t.shot] || 41) + '%)"></span>';
}
const specialIcons = { 无线传输:'wifi', 九宫格:'grid', 二维码生成:'qrcode', 图片识码:'scan',
  字数统计:'stats', 'ZIP 打包':'archive', 文件校验:'shield' };
function toolIcon(t) {
  return specialIcons[t.title] || types[t.category];
}
function card(t, mini) {
  const symbol = toolIcon(t);
  const start = '<button data-id="' + t.id + '" class="' + (mini ? 'item ' : 'card ') + symbol + '">' +
    '<span class="badge">' + icon(symbol) + '</span>';
  if (mini) return start + t.title + icon('chevron') + '</button>';
  return start + '<span class="launch">' + icon('external') + '</span><strong>' + t.title +
    '</strong><span class="desc">' + t.description + '</span>' +
    preview(t) + '</button>';
}
let selection, results, series, index;
$('#filters').innerHTML = filters.map(name => '<button>' + name + '</button>').join('');
function select(category) {
  $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b.textContent === category));
  selection = category === '精选' ? featured.map(name => catalog.find(t => t.title === name))
    : catalog.filter(t => t.category === category);
  // Match the app's second entry point without duplicating the tool in search.
  if (category === '文件') selection.push(catalog.find(t => t.title === 'ZIP 打包'));
  $('#cards').innerHTML = selection.map((t,i) => card(t, i >= 4)).join('');
}
$$('#filters button').forEach(b => b.onclick = () => select(b.textContent));
$$('[data-category]').forEach(b => b.onclick = () => {
  select(b.dataset.category);
  location.hash = 'features';
  $('#features').scrollIntoView();
});
select('精选');

const aliases = {
  '图片压缩':'瘦身 缩小 JPG', '文字识别':'扫描 提取文字', '二维码生成':'QR 扫码',
  '图片识码':'QR 扫码', '文件校验':'SHA256 哈希', '无线传输':'WiFi',
  'ZIP 打包':'文件 压缩 归档', 'ZIP 解压':'压缩包', '文本整理':'重复行 空行'
};
function search() {
  const terms = $('#query').value.trim().toLowerCase().split(/\s+/);
  results = catalog.filter(t => {
    const content = [t.title, t.category, t.description, aliases[t.title]].join(' ').toLowerCase();
    return terms.every(term => content.includes(term));
  });
  $('#matches').innerHTML = results.map(t => card(t, true)).join('');
  $('#noResults').hidden = results.length > 0;
}
$('#query').oninput = search;
$('#allTools').onclick = () => {
  const opening = $('#catalog').hidden;
  $('#catalog').hidden = !opening;
  $('#allTools').setAttribute('aria-expanded', opening);
  $('#allTools').innerHTML = (opening ? '收起工具列表' : '查看全部 ' + catalog.length + ' 款工具') + icon('down');
  if (opening) {
    $('#query').value = '';
    search();
    $('#query').focus({preventScroll:true});
    $('#allTools').scrollIntoView({block:'start'});
  }
};

function showTool(i) {
  index = (i + series.length) % series.length;
  const t = series[index];
  $('#detailTag').textContent = t.category + '工具';
  $('#detailTitle').textContent = t.title;
  $('#detailText').textContent = t.description;
  $('#instructions').innerHTML = t.steps.map(step => '<li>' + step + '</li>').join('');
  $('#browserShots').hidden = t.title !== '无线传输';
  $('#detailArt').className = toolIcon(t);
  $('#detailArt').innerHTML = '<button data-shot="' + t.shot + '"><img src="' + imagePath(t.shot) +
    '" alt="' + caption(t) + '截图"><span>' + (related[t.shot] ? '相关界面 · ' + caption(t) + ' · ' : '') + '点击放大</span></button>';
  $('.pager').hidden = series.length < 2;
  $('#counter').textContent = (index+1) + ' / ' + series.length;
  if (!$('#detail').open) $('#detail').showModal();
  $('#detail').scrollTop = 0;
}
$('#next').onclick = () => showTool(index + 1);
$('#prev').onclick = () => showTool(index - 1);
document.addEventListener('click', event => {
  const tool = event.target.closest('[data-id]');
  const shot = event.target.closest('[data-shot]');
  if (tool) {
    series = tool.closest('#matches') ? results : selection;
    showTool(series.findIndex(t => t.id === Number(tool.dataset.id)));
  } else if (shot) {
    $('#large').src = imagePath(shot.dataset.shot);
    $('#large').alt = shot.querySelector('img')?.alt || shot.textContent;
    $('#viewer').showModal();
  } else if (event.target.closest('[data-close]') || event.target.matches('dialog')) {
    event.target.closest('dialog').close();
  }
});

const modes = $$('#libraryModes button');
const previewButton = $('#libraryPreview');
modes.forEach(button => button.onclick = () => {
  modes.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const key = button.dataset.preview;
  const image = previewButton.querySelector('img');
  previewButton.dataset.shot = key;
  image.alt = button.textContent;
  image.src = imagePath(key);
  $('#libraryTip').textContent = button.dataset.tip;
});
