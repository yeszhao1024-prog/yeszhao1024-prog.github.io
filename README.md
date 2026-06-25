# hi，zoe：happy birthday 小熊照片音乐网站模板（5张照片版）

## 页面效果

- 小熊位于页面中间主视觉位置，尺寸较大
- 去掉上一版的框中框
- 两行文字字体、字号、粗细完全统一
- 文字两行：第一行左移，第二行做信件式缩进
  - hi，zoe：
  - happy birthday~
- 播放按钮较小，旁边保留动态波形图标
- 5 张照片布局：第 1 张为主图，第 2-5 张为普通照片卡片
- 小熊图片已处理为透明背景 PNG

## 替换照片

把你的 5 张照片放到：

```text
assets/photos/
```

建议命名为：

```text
photo1.jpg
photo2.jpg
photo3.jpg
photo4.jpg
photo5.jpg
```

然后打开 `index.html`，把：

```html
assets/photos/photo1.svg
assets/photos/photo2.svg
assets/photos/photo3.svg
assets/photos/photo4.svg
assets/photos/photo5.svg
```

改成：

```html
assets/photos/photo1.jpg
assets/photos/photo2.jpg
assets/photos/photo3.jpg
assets/photos/photo4.jpg
assets/photos/photo5.jpg
```

## 替换音乐

把你的 MP3 文件放到：

```text
assets/music/
```

并命名为：

```text
bgm.mp3
```

## 修改文字

打开 `index.html`，修改：

```html
<p>hi，zoe：</p>
<p>happy birthday~</p>
```

## 发布到 GitHub Pages

上传本文件夹下所有内容到 GitHub 仓库，确保 `index.html` 位于仓库根目录。
然后进入 Settings > Pages，选择 main 分支和 /root 发布。


## 本版调整

- `happy birthday~` 固定为单行展示。
- 两行文字字号统一缩小，仍保持字体、字号、粗细一致。
