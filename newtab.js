const t = document.getElementById('time');
function update() {
  const d = new Date();
  t.textContent =
    String(d.getHours()).padStart(2, '0') +
    ':' +
    String(d.getMinutes()).padStart(2, '0');
}
update();
setInterval(update, 1000);

const form = document.querySelector('.search');
if (form) {
  form.addEventListener('submit', () => {
    const input = form.querySelector('input[name="wd"]');
    setTimeout(() => {
      if (input) input.value = '';
    }, 0);
  });
}

const apps = [
  ['百度', 'https://www.baidu.com', 'https://www.baidu.com/favicon.ico'],
  [
    '网易云音乐',
    'https://music.163.com/favicon.ico',
    'https://music.163.com/favicon.ico',
  ],
  ['网易', 'https://www.163.com', 'https://www.163.com/favicon.ico'],
  [
    'Bilibili',
    'https://www.bilibili.com',
    'https://www.bilibili.com/favicon.ico',
  ],
  ['知乎', 'https://www.zhihu.com', 'https://www.zhihu.com/favicon.ico'],
  ['微博', 'https://weibo.com', 'https://weibo.com/favicon.ico'],
  ['淘宝', 'https://www.taobao.com', 'https://www.taobao.com/favicon.ico'],
  ['腾讯视频', 'https://v.qq.com', 'https://v.qq.com/favicon.ico'],
];

const icons = document.querySelector('.icons');
if (icons)
  icons.innerHTML = apps
    .map(
      (a, i) =>
        `<a target="_blank" href="${a[1]}" class="icon" title="${a[0]}" ${
          i < 8 ? `data-key="${i + 1}"` : ''
        }><img src="${a[2]}" alt="${a[0]}"></a>`
    )
    .join('');
