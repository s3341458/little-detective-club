# Starlight Detectives · 星光侦探社

An illustrated mystery for eight-year-olds. The first case, *The Missing Moon Badge*, takes about 10 minutes. Explore the museum, hear three witnesses and use two clues to explain your answer.

[Play in English](https://detective.theyucheng.com/) · [中文版](https://detective.theyucheng.com/?lang=zh)

英文为默认版本，标题栏可以切换到简体中文。两个版本都可以朗读案情、线索、证词、提示和结案说明。朗读音频包含在网站内，使用 [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) 生成。

玩法借鉴儿童推理书中的现场图、证词和分步提示。故事、角色和画面均为原创。 [《真相只有一个》丛书介绍](https://www.bkydw.cn/home/book_detail/?id=2575)

## 本地运行

需要 Python 3 启动静态预览。使用 Node.js 20 或更新版本运行测试。

```sh
python3 -m http.server 8000 --directory site
node --test test/*.test.mjs
```

打开 [本地预览](http://localhost:8000)。网站无需构建，调查进度保存在当前浏览器。

## 发布

GitHub Actions 在 PR 上运行测试。Vercel 连接到本仓库，`main` 更新时构建并发布正式网站。GitHub Pages 也会从已通过测试的 `main` 或双语版发布标签 `v1.1.0` 构建。

<details>
<summary>ImageGen 插画提示词</summary>

馆景

> Use case: illustration-story. Create a single beautiful landscape illustration (3:2) for the hero of an original Chinese children's detective game, The Missing Moon Badge. Show an inviting miniature astronomy museum, at twilight. In the foreground toward the right center, an empty circular teal velvet cushion under a glass display dome on a sea-green plinth. A large friendly navy telescope at left points toward an arched window with a crescent moon in a midnight blue sky. Add a little desk lamp, a few warm wooden details, and small astronomical motifs. Look like a meticulously painted contemporary picture book, warm lamplight, soft textured gouache, defined shapes, playful handmade details, sea green and midnight blues with honey gold accents, cozy adventure and wonder, no scary atmosphere. Edge-to-edge scene with no border, no lettering, no people, no labels, no rendered interface. Keep the most recognizable elements inside the central 75% for cropping.

角色

> Use case: illustration-story. Asset type: character portrait strip for an original illustrated children's detective game. Make a wide 3:2 image with three equal-width columns, characters centered at x=16.7%, 50%, 83.3%, each independent like three adjacent yearbook pictures. Same flat pale mint cream background across all three. Head and shoulders only, no visual overlap, faces at the exact same height centered vertically, each face framed with good breathing room. Left: cheerful 8-year-old East Asian boy, short black hair, round glasses and golden yellow shirt, smiling quietly. Center: curious 8-year-old East Asian girl, black bob with one little orange hairclip, teal cardigan, warm small smile. Right: freckled 8-year-old boy with puffy copper hair, sky blue shirt, friendly grin. Highly designed painterly contemporary picture book, soft textured gouache with dark blue crisp edges, a little paper texture, gentle expressive eyes, like playing at a science museum. No writing, no individual panel outlines, no objects, no hands, no props, no symbols, no typography, no logos, no watermark.

</details>
