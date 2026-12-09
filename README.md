# Zhihao Dong — Academic Homepage

个人学术主页，采用 Jekyll + GitHub Pages，使用 Pages CMS 在网页表单中更新内容。

- 主页：<https://zhihaodong97.github.io/>
- 编辑后台：<https://app.pagescms.org/>
- 内容编辑说明：[CONTENT_GUIDE.md](CONTENT_GUIDE.md)

## 首次上线

1. 将本站源文件上传到 `ZhihaoDong97/zhihaodong97.github.io` 的 `main` 分支根目录。
2. 确认根目录能看到 `index.html`、`_config.yml`、`.pages.yml`、`_data`、`_papers`、`assets` 和 `.github`。
3. 打开仓库 **Settings → Pages**，在 **Build and deployment → Source** 选择 **GitHub Actions**。
4. 打开 **Actions → Build and deploy homepage**。如果上传发生在第 3 步之前而首次部署失败，点击 **Run workflow** 重新运行。
5. 构建与部署显示绿色成功后，打开主页。

上传的是解压后的文件和文件夹，不是 ZIP 文件本身。不要把整个项目放入额外的一层文件夹；也不要上传旧版纯 HTML 网站中的 `.nojekyll`。

## 开通网页编辑

1. 打开 <https://app.pagescms.org/>，使用自己的 GitHub 账号登录。
2. 根据页面提示安装 / 授权 Pages CMS；仓库范围选择 **Only select repositories**，只选择 `zhihaodong97.github.io`。
3. 在 Pages CMS 中选择这个仓库和 `main` 分支。
4. 左侧将出现 **个人信息、个人简介、最新动态、论文与著作、教育与经历、服务、教学与奖励**。
5. 修改后保存。内容会提交到 GitHub，自动触发网站更新；可在仓库 Actions 查看结果。

这是表单与富文本编辑后台。排版由网站模板统一处理，保存后再打开主页查看效果。

## 本地预览（仅维护者需要）

需要 Ruby 和 Bundler：

```sh
bundle install
bundle exec jekyll serve
```

## 文件结构

| 内容 | 文件 |
| --- | --- |
| 姓名、学位、邮箱、照片、链接 | `_data/profile.yml` |
| 个人简介 | `_data/about.yml` |
| 最新动态 | `_data/news.yml` |
| 论文与著作 | `_papers/` 中每篇一个 Markdown 文件 |
| 教育经历 | `_data/experience.yml` |
| 服务、教学、奖励 | `_data/academic.yml` |
| 网页编辑表单配置 | `.pages.yml` |
| 页面排版 | `_layouts/home.html`、`assets/css/home.css` |

网页代码为本项目编写，布局参考 <https://grandzxw.github.io/> 的学术主页风格。个人资料来自本人提供的简历和介绍材料；研究配图摘自本人介绍材料中的系统示意图。
