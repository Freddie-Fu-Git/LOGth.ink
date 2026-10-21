# 隐私说明准备稿

状态：内部草稿，尚未发布。最后核对日期：2026 年 10 月 12 日。

本文件用于准备 AdSense 接入前的隐私说明。未确认事项不得直接写成公开承诺。

## 已核对的网站功能

| 功能 | 当前配置证据 | 公开说明需涵盖的内容 |
| --- | --- | --- |
| 网站托管 | 线上响应为 Vercel | 访问请求由托管服务处理；日志范围和保存期限待确认 |
| 评论 | Artalk 已启用，服务地址为 artalk.logth.ink | 评论提交字段、公开字段、通知用途、保存期限和删除联系方式待确认 |
| 访问统计 | Vercount 已启用，加载 events.vercount.one/js | 统计服务的数据处理范围及 Cookie 使用情况待核对供应商说明 |
| 主题偏好 | public/js/theme.js 使用 localStorage | 浏览器本地保存主题设置；用户可清除网站存储 |
| 语言偏好 | LanguageToggle.tsx 保存 preferred-lang | 浏览器本地保存手动选择的语言 |
| 外部字体 | cdnjs.cloudflare.com、fontsapi.zeoseven.com | 加载字体时浏览器连接外部服务 |
| 外部图片 | 文章可引用外部图片地址 | 加载图片时浏览器连接对应图片服务器 |
| 广告 | 未发现已启用的 AdSense 接入 | 当前不得描述为已在展示 Google 广告 |

Umami 配置为关闭。Google Analytics 的条件模板不证明服务已经启用。Gitalk 不是当前评论系统。

## 网站说明正文草稿

### 浏览网站

LOG & THINK 使用托管服务提供网页。访问网页时，浏览器会向托管服务和页面所引用的资源服务发送请求。

网站使用外部字体和部分外部图片。浏览器加载这些资源时，会连接相应服务。对应服务的数据处理方式需要通过其说明了解。

### 浏览器本地设置

网站在浏览器本地存储主题和语言偏好，用于保持用户选择。用户可以通过浏览器清除该网站的本地存储。清除后，网站可能恢复默认设置。

### 评论

网站使用 Artalk 评论系统。公开说明发布前，站点维护者必须确认评论字段、公开范围和联系方式。不要在评论中提交身份证件、银行信息或其他不适合公开的信息。

### 访问统计

网站已启用 Vercount 访问统计。其具体数据处理范围尚待核对，不应先承诺“不收集 IP”“不使用 Cookie”或“完全匿名”。

2026 年 10 月 12 日核对的 Vercount 官网说明提及 POST 统计请求及用户代理检测、IP 封禁、浏览器指纹识别等安全措施。该说明没有完整披露数据保存期限。公开隐私说明需保留此缺口，不能将计数服务描述为完全不处理访客数据。

## 接入广告时需补充

以下内容只有在广告实际接入后才适用。发布前需核对真实配置和适用规则。

- 说明第三方广告提供商（包括 Google）可能通过 Cookie 等技术，根据用户此前访问本网站或其他网站的情况提供广告。
- 说明 Google 广告 Cookie 的用途。
- 提供个性化广告设置和退出选项的链接。
- 如启用其他广告网络，说明实际使用的提供商及其政策链接。
- 针对需要取得同意的访问者，先确认并配置适用的同意管理方式。单独发布隐私文字不等于取得同意。

## 发布前需要站点维护者确认

1. 用于隐私请求的公开联系渠道。
2. 评论服务实际收集、公开和保留哪些数据。
3. 托管及统计服务的数据处理说明。
4. 是否启用评论邮件通知或第三方头像服务。
5. 实际启用的广告类型、提供商和同意管理方式。

Agent 不得虚构数据保存期限、删除时限或法律合规保证。Agent 不得将用户的私人邮箱自动用作公开联系地址。

## 参考与来源定位

- [Google 广告隐私说明要求](https://support.google.com/adsense/answer/1348695)
- [Google 发布商隐私披露要求](https://support.google.com/publisherpolicies/answer/10437794)
- [Vercount 官网功能与安全说明](https://www.vercount.one/)
- [Vercel 隐私说明](https://vercel.com/legal/privacy-notice)
- 本地证据：src/config.ts、src/components/base/Head.astro、src/components/posts/base/Artalk.astro、src/components/posts/base/Comment.astro、src/components/theme/LanguageToggle.tsx、public/js/theme.js。

本稿尚未完成法律审查，也未核对评论服务器和供应商后台配置。
