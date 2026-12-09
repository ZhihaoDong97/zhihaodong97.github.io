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
4. 左侧将出现 **个人信息、个人简介、最新动态、论文与著作、教育背景、科研经历、服务、教学与奖励**。
5. 修改后保存。内容会提交到 GitHub，自动触发网站更新；可在仓库 Actions 查看结果。

这是表单与富文本编辑后台。排版由网站模板统一处理，保存后再打开主页查看效果。

## 更新现有网站

将新版中需要更新的文件上传到原来的相同路径，提交到 `main` 分支。确认 `.github/workflows/pages.yml` 仍在仓库中；部署记录名称应为 **Build and deploy homepage**，并且对应这次上传的提交。

这一版将 Publications 改为研究主题分组，组内按年份倒序排列；主题筛选和搜索用于查找论文。原 Selected Research 区域已移除，论文原有配图、摘要等字段仍保存在源文件中。

Education 和 Research Experience 分别读取 `_data/education.yml`、`_data/research_experience.yml`。旧 `_data/experience.yml` 保留以兼容直接覆盖上传，但不再用于页面显示或后台编辑，无需手动删除。

左侧联系图标读取个人信息中的邮箱和主页链接。IEEE、ResearchGate 链接留空时，对应图标自动隐藏；填写本人准确主页网址并保存后才显示。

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
| 研究主题名称与显示顺序 | `_data/topics.yml` |
| 教育背景 | `_data/education.yml` |
| 科研经历 | `_data/research_experience.yml` |
| 服务、教学、奖励 | `_data/academic.yml` |
| 网页编辑表单配置 | `.pages.yml` |
| 页面排版 | `_layouts/home.html`、`assets/css/home.css` |

网页代码为本项目编写，布局参考 <https://grandzxw.github.io/> 的学术主页风格。个人资料来自本人提供的简历和介绍材料；保留的研究配图摘自本人介绍材料中的系统示意图。
