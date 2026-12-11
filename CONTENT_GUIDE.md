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
| Semantic Communications | `semantic-communications` |
| C-V2X | `c-v2x` |
| Industrial Metaverse | `industrial-metaverse` |

主页中的主题筛选用于只查看某一类研究，搜索可进一步缩小结果范围。论文的期刊、会议或书籍章节类型仍作为独立信息保存。

主题名称、分组顺序和筛选按钮顺序由 `_data/topics.yml` 中的 `label` 与条目顺序控制，论文的 `topic` 应填写对应的 `id`。有公开展示论文的主题才会显示分组标题和筛选按钮；All 展示所有这些主题分组，选中某个主题时只显示该分组及其标题。如需增加研究主题，需要同时更新 `_data/topics.yml` 和 `.pages.yml` 中的主题选项，并保持两处的 ID 与名称对应。

Selected Research 区域已移除。旧论文中的 `featured`、`featured_order`、`image`、`image_alt`、`summary`、`venue_short` 等原字段仍保留，后台无需填写这些项；当前配置会在保存时保留未显示在表单中的字段。

作者用英文全名填写。网页会自动加粗 `Zhihao Dong`；第一作者、通讯作者选项只影响排序，不额外显示作者身份徽章。不要把在审论文写成已发表论文。

**暂不公开展示** 只隐藏网页中的条目，文件仍然存在于公开仓库中。请勿将保密材料写入此仓库。

## 添加和更新专利

专利在后台使用独立的 **专利** 栏目，每条记录保存在 `_patents/` 中。网页的 **Patents** 位于 Publications 之后，左侧导航也有对应入口；专利使用独立的状态分组、筛选按钮和搜索框，与 Publications 的研究主题筛选和搜索互不影响。

1. 点击 **专利 → 新增专利**，填写英文标题、发明人、国家 / 地区代码、专利类型和状态。
2. 发明人按官方记录的顺序填写英文全名，用逗号分隔。也支持中文或中英文混合；网页会自动加粗 `Zhihao Dong` 和 `董志浩`，不会改变发明人顺序。
3. 按官方材料分别填写申请号、申请公布号、授权公告号和专利号；没有确认的号码留空。不要把申请号当作申请公布号，也不要把授权公告号当作 `ZL` 专利号。
4. 填写已确认的申请日、申请公布日、授权公告日。只知道年月或年份时保留对应精度；未知日期留空，不补成某月某日。
5. 有适合公开的官方记录、Google Patents 页面或 PDF 时，填写对应链接或附件。需要显示中文标题或申请人／专利权人时，勾选对应选项后保存。

| 字段 | 用途 |
| --- | --- |
| `title` | 英文标题，必填，作为主页的主标题 |
| `title_zh` | 中文标题，可选；保留原始名称，默认不展示 |
| `inventors` | 发明人，必填；按官方记录顺序填写英文全名，支持中英文混合 |
| `jurisdiction` | 国家 / 地区代码，必填，默认 `CN`；可填写 `US`、`EP`、`WO` 或其他官方代码 |
| `patent_type` | 专利类型，必填：`invention`、`utility_model` 或 `design` |
| `status` | 状态，必填：已授权选 `granted`，已公布申请选 `published` |
| `application_number` | 申请号，例如 `202410375973.7` |
| `publication_number` | 申请公布号，中国发明专利通常以 `A` 结尾；未知时留空 |
| `grant_number` | 授权公告号，例如 `CN116418687B` |
| `patent_number` | 专利号，按证书填写 `ZL` 开头的号码；与授权公告号分开保存 |
| `filing_date` | 申请日；未知时留空 |
| `publication_date` | 申请公布日；未知时留空 |
| `grant_date` | 授权公告日；未知时留空 |
| `applicant` | 申请人，可选，按申请记录填写 |
| `assignee` | 专利权人，可选，按授权或权利转移记录填写，默认不展示 |
| `official_url` | 官方记录完整网址，对应 **Official Record** 文字链接，可留空 |
| `google_patents` | Google Patents 页面完整网址，对应 **Google Patents** 文字链接，可留空 |
| `pdf` | 公开 PDF，后台使用“PDF 与附件”上传或选择；对应 **PDF** 文字链接，可留空 |
| `show_chinese_title` | 是否显示非空中文标题，默认不勾选 |
| `show_assignee` | 是否显示非空申请人／专利权人：已授权优先显示专利权人，否则显示申请人；默认不勾选 |
| `hidden` | 暂不在网页展示，默认不勾选；公开仓库中的记录和附件仍可见 |

三类日期均使用字符串，格式为 `YYYY-MM-DD`、`YYYY-MM` 或 `YYYY`。直接编辑 Markdown 的 YAML 时请写成带引号的形式，例如 `grant_date: "2026-02-13"`、`publication_date: "2024-03"`、`filing_date: "2024"`；未知时写 `""` 或留空。日期字段没有默认日期，不能用申请日冒充公布日或授权公告日，也不能用通知书的发文日补齐其他日期。

Patents 顶部提供 **All**、**Granted Patents**、**Published Applications** 筛选按钮和 **Search patents** 搜索框。All 先显示 Granted Patents，再显示 Published Applications，两组均保留红色标题；选择单一状态时保留对应红色标题及原有组内顺序。只有包含公开展示记录的状态才显示筛选按钮和分组。搜索支持英文或中文标题、发明人、号码以及网页显示的日期，不区分英文大小写；多个搜索词以空格分隔时须同时匹配。状态筛选和搜索可组合使用；没有匹配条目的分组及其标题自动隐藏，全部无匹配时显示 **No matching patents.**。清空搜索并选择 All 即可恢复完整列表；不会改变 Publications 的筛选或搜索状态。所有专利均设置为隐藏时，整个 Patents 板块及其导航入口一并隐藏。

每组按对应日期的年份、月份从新到旧排序，年月相同则按英文标题字母顺序排列。排序不区分发明人位置或作者身份。已授权记录优先使用 `grant_date`，已公布申请优先使用 `publication_date`；对应日期缺失时，仅回退到 `filing_date`，并明确标为 **Filed**。同年内未知月份排在已知月份之后，完全没有可用日期的记录排在组末。页面按已知精度显示年月或年份，不把未知月份当作 1 月。

专利信息行统一精简为 **Chinese Invention Patent · No. 号码 · 日期状态 月份 年份**。已授权记录优先显示 `grant_number`，缺失时依次使用 `patent_number`、`application_number`；已公布申请优先显示 `publication_number`，缺失时使用 `application_number`。号码前统一显示 **No.**，但后台各号码字段仍分别保存，不改变其含义。日期状态按记录和可用日期显示 **Granted**、**Published** 或 **Filed**；是否已授权由分组和日期状态说明，类型文字不再追加 Application。

现有四项记录保留已确认的信息：

| 记录 | 状态 | 已确认的关键日期 |
| --- | --- | --- |
| `CN114554457B` | Granted | 授权公告日 `2024-09-06` |
| `CN116090576B` | Granted | 授权公告日 `2025-07-22` |
| `CN116418687B` | Granted | 授权公告日 `2026-02-13` |
| 申请号 `202410375973.7` | Published | 申请日 `2024-03-29`；申请公布日 `2024-07-30`；申请公布号尚未补齐 |

第四项“终端协同中继辅助的多维资源联合优化方法、系统及存储介质”归入 Published Applications。当前记录已补充 `publication_date: "2024-07-30"`，网页显示 **Chinese Invention Patent · No. 202410375973.7 · Published July 2024**。其中 `202410375973.7` 仍是申请号；确认申请公布号后，将其填入 `publication_number`，网页会自动优先展示该号码，不要覆盖原申请号。

已公布申请获得授权时，**编辑原有条目**：将 `status` 从 `published` 改为 `granted`，填写已确认的 `grant_number`、`patent_number`、`grant_date` 和 `assignee`，并按需更新官方记录、Google Patents 或 PDF。保留原申请号、申请日、已确认的申请公布号和申请公布日。保存后该条目自动移入 Granted Patents，无需新增重复记录；尚未确认的授权字段继续留空。

网页仅显示已填写的 **Official Record / Google Patents / PDF** 文字链接。PDF 可在后台上传或选择；使用外部公开 PDF 时，可直接在该专利 Markdown 文件的 `pdf` 字段中填写完整网址。中文标题和申请人／专利权人仅在对应开关开启且字段非空时显示。**暂不公开展示** 只隐藏网站上的条目，公开 GitHub 仓库中的 Markdown、附件和历史版本仍可见，请只上传适合公开的材料。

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
- **学术服务**：使用富文本修改，可新增标题和列表。
- **教学经历**：在“服务、教学与奖励”中填写教学身份、学校和课程列表。每门课程分别填写起止年月（如 `2020.03–2024.07`）、课程名称和课程层级（如 `Undergraduate course`）。
- **荣誉奖励**：逐条填写获奖年月（如 `2022.05`）、奖项名称和授奖单位，按希望展示的顺序排列。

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
