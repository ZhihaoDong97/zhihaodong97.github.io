# 日常更新说明

打开 <https://app.pagescms.org/>，登录后选择 `ZhihaoDong97/zhihaodong97.github.io` 和 `main` 分支。日常维护只需编辑左侧各栏目并保存。

## 添加一篇论文

1. 点击 **论文与著作 → 新增论文**。
2. 填写标题、作者、研究主题、年份、论文类型和期刊 / 会议名称。月份明确时填写 1–12 的整数，不明确时留空。
3. 本人为第一作者（含共同一作）或通讯作者（含共同通讯）时，勾选对应选项。杂志文章选择 Journal 并勾选 Magazine；综述类文章可在其发表类型下勾选 Survey。
4. 补充卷期、页码及官方出版链接；有 arXiv 页面、公开 PDF 或代码时，再填写对应项。四类链接均可留空。
5. 保存。论文会自动进入 Publications 中对应的研究主题分组，组内按下文的类型、作者身份和发表时间规则排序；主题按钮用于筛选。

论文表单保留原有 14 项，并新增 `month`、`first_author`、`corresponding_author` 三项，共 17 项：

| 字段 | 用途 |
| --- | --- |
| `title` | 论文标题，必填 |
| `authors` | 作者列表，必填 |
| `topic` | 主要研究主题，必填 |
| `year` | 年份，必填，用于同一类型、同一作者身份优先级内的时间排序 |
| `month` | 新增月份，可选，填写 1–12 的整数；未知时留空，不默认按 1 月处理 |
| `first_author` | 新增布尔项，默认为不勾选；本人为第一作者或共同第一作者时勾选 |
| `corresponding_author` | 新增布尔项，默认为不勾选；本人为通讯作者或共同通讯作者时勾选 |
| `type` | Journal、Conference 或 Book Chapter，必填 |
| `magazine` | 布尔项，默认为不勾选，仅用于 Journal 的 Magazine 附加标签 |
| `survey` | 布尔项，默认为不勾选，为综述类文章增加 Survey 附加标签 |
| `venue` | 期刊、会议或书名，必填 |
| `details` | 卷期、页码、日期等展示文字，可留空 |
| `link` | 官方出版链接，对应 Publisher 按钮，可留空 |
| `arxiv` | arXiv 链接，对应 arXiv 按钮，可留空 |
| `pdf` | 公开 PDF 附件或链接，对应 PDF 按钮，可留空 |
| `code` | 代码仓库链接，对应 Code 按钮，可留空 |
| `hidden` | 暂不在网页中展示，默认为不勾选 |

`type` 的存储值仍为 `journal`、`conference`、`book`。Magazine 仅用于 Journal：杂志文章选择 Journal 并勾选 Magazine，显示 **Journal + Magazine**。Survey 表示文章性质，可附加于任何有效发表类型，例如 **Journal + Survey** 或 **Conference + Survey**；综述类书籍章节也可在 Book Chapter 类型下勾选 Survey。

Publications 的 **All** 保留各研究主题分组及红色主题标题，分组按 `_data/topics.yml` 中的条目顺序显示。每个主题组内依次按以下规则排序：

1. 先按发表类型：**Book Chapter → Journal → Conference**。Magazine、Survey 是附加标签，不建立额外排序类别；Journal 下的 Magazine、Survey 与其他 Journal 一起排序。
2. 同一类型内，勾选 `first_author` 或 `corresponding_author` 的论文优先于两者均未勾选的论文。两项属于同一优先级，同时勾选不会额外提前。
3. 同一类型、同一作者身份优先级内，按 `year`、`month` 从新到旧排列。同年内，月份留空的论文排在该年所有已知月份之后。
4. 以上条件相同时，按论文标题字母顺序排列，保持结果确定。

选择单个研究主题时，只显示该主题分组，并保留红色主题标题和 All 中的组内顺序。搜索会隐藏没有匹配论文的分组及其标题，同时保留其余分组的顺序和各组内论文的相对顺序；主题筛选与搜索可组合使用。

`year`、`month` 用于排序；`details` 中的日期是手动填写的展示文字。修改发表时间时，请同时核对这三项并保持一致。系统不会从新填写或修改的 `details` 自动解析月份，也不会自动改写 `details`。例如展示日期为 `June 2026` 时填写 `year: 2026`、`month: 6`；只有年份或日期尚未明确时，月份留空。

在审论文或预印本可使用已确认的预印本发布年份、月份参与排序；`details` 仍保留 `Under Review` 等真实状态，该排序日期不代表已录用或正式发表。

官方出版链接填写正式出版页面的完整网址，如 IEEE Xplore 或 DOI 链接，按钮统一使用 **Publisher**。arXiv 建议填写 `https://arxiv.org/abs/...` 形式的摘要页网址。填写了哪些链接，就显示对应的 **Publisher / arXiv / PDF / Code** 按钮；留空的按钮不显示。

点击论文标题时，依次使用 **Publisher → arXiv → PDF** 中第一个非空链接。三者都为空时，标题显示为普通文字；Code 仍通过独立按钮访问。

PDF 附件可在后台上传或选择；若要使用外部 PDF 网址，可直接在对应论文 Markdown 文件的 `pdf` 字段中填写完整链接。

每篇论文选择一个主要研究主题：

| 研究主题 `label` | 对应 `id` |
| --- | --- |
| Surveys & Tutorials | `surveys-tutorials` |
| Federated Learning | `federated-learning` |
| Semantic & Token Communications | `semantic-token` |
| C-V2X | `c-v2x` |
| Industrial Metaverse | `industrial-metaverse` |

主页中的主题筛选用于只查看某一类研究，搜索可进一步缩小结果范围。论文的期刊、会议或书籍章节类型仍作为独立信息保存。

主题名称、分组顺序和筛选按钮顺序由 `_data/topics.yml` 中的 `label` 与条目顺序控制，论文的 `topic` 应填写对应的 `id`。有公开展示论文的主题才会显示分组标题和筛选按钮；All 展示所有这些主题分组，选中某个主题时只显示该分组及其标题。如需增加研究主题，需要同时更新 `_data/topics.yml` 和 `.pages.yml` 中的主题选项，并保持两处的 ID 与名称对应。

Selected Research 区域已移除。旧论文中的 `featured`、`featured_order`、`image`、`image_alt`、`summary`、`venue_short` 等原字段仍保留，后台无需填写这些项；当前配置会在保存时保留未显示在表单中的字段。

作者用英文全名填写。网页会自动加粗 `Zhihao Dong`；第一作者、通讯作者选项只影响排序，不额外显示作者身份徽章。不要把在审论文写成已发表论文。

**暂不公开展示** 只隐藏网页中的条目，文件仍然存在于公开仓库中。请勿将保密材料写入此仓库。

## 修改简介和个人信息

- **个人简介** 支持段落、加粗、链接和列表。
- **个人信息** 可修改邮箱、学校 / 单位、学位，以及 Google Scholar、GitHub、IEEE、ResearchGate 主页链接。
- 主页链接填写本人页面的完整网址。某项链接留空时，左侧对应图标自动隐藏；填写并保存后才显示。邮箱图标使用所填邮箱生成邮件链接。
- 更换照片后保存即可；建议使用清晰的正面照片。
- **公开版简历 PDF** 为可选项，留空时网站不显示 CV 链接。现有原始简历没有随网站公开上传。

## 添加动态

在 **最新动态** 中新增一项，填写日期和一句简短正文，并将新条目放在列表最前面。日期可写 `2026.12` 或 `2026`。例如 `One paper at IEEE VTC Spring 2026.`；只写已确认的事实，日期精度不明确时保留年份即可。

主页的动态区域为固定高度，内容超过可见范围时可以滚动。为保持整洁，每条尽量用短句表达，避免长段落；在手机窄屏上可自然换行。

## 更新经历、服务和奖励

- **教育背景**：维护博士、硕士和本科学位，按希望的顺序排列。
- **科研经历**：维护访问、博后或其他科研任职。港科大访问经历在这里单独显示，不在教育背景中重复列出。
- **服务、教学与奖励**：使用富文本修改，可新增标题和列表。

旧 `_data/experience.yml` 已停用。它保留在项目中以方便覆盖上传，日常维护使用新的“教育背景”和“科研经历”栏目即可。

## 保存后还没看到变化

如果通过上传更新包覆盖仓库，请保留原目录结构，将包内文件放到仓库根目录对应位置，不要再套一层文件夹。保留现有 `_papers`、`assets/images`、`assets/files` 中未被替换的文件与已上传附件，不要先清空目录；上传时也要包含 `.pages.yml` 等配置文件。

1. 打开 GitHub 仓库的 **Actions**，检查最新的 **Build and deploy homepage** 是否成功。
2. 等待部署完成，再刷新主页；必要时按 Ctrl + F5。
3. 如果构建失败，打开失败的运行记录，保留完整错误信息后再修复。

## 想恢复误改内容

每次保存都会留下 GitHub 版本记录。可以打开对应文件的 **History** 查看旧版本；需要时将旧内容复制回当前文件并保存。也可以通过 GitHub 的提交记录恢复修改。

## 想改版式

字号、颜色和间距在 `assets/css/home.css`；栏目布局在 `_layouts/home.html`。这些通常在集中改版时修改，日常更新无需改动。
