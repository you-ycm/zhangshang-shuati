# 掌上刷题宝

基于 uni-app 和 uniCloud（阿里云）开发的跨平台刷题与考试 App，支持 H5、微信小程序、App 三端运行。覆盖题库练习、模拟考试、自动评分、AI 问答等完整学习闭环功能。

## 技术栈
- **前端**：uni-app (Vue.js)
- **后端**：uniCloud (阿里云 Serverless)
- **数据库**：uniCloud 云数据库 (MongoDB)
- **用户认证**：uni-id
- **其他**：云函数、QQ 邮箱 SMTP（验证码）

## 核心功能
- **用户认证**：邮箱 + 验证码注册登录，使用 `uni-id` 管理用户状态
- **面试题库**：分类导航 + 题目收藏 + 关键词搜索
- **在线考试**：选择 / 判断 / 填空 / 简答四种题型，倒计时、答题卡追踪
- **自动评分**：交卷后自动计分，生成考试成绩与通过状态
- **AI 问答**：集成 AI 对话界面，拓展学习场景

## 项目结构

```text
├── pages/ # 页面文件（16个核心页面）
│ ├── index/ # 首页（倒计时、轮播图、刷题入口、签到）
│ ├── cate/ # 分类页
│ ├── search/ # 搜索页
│ ├── topiclist/ # 面试题列表
│ ├── detail/ # 题目详情
│ ├── paperlist/ # 试卷列表
│ ├── paper/ # 试卷详情
│ ├── exam/ # 考试界面（答题、倒计时、答题卡）
│ ├── result/ # 考试成绩
│ ├── register/ # 注册页
│ ├── login/ # 登录页
│ ├── mine/ # 个人中心
│ ├── collect/ # 我的收藏
│ ├── examlist/ # 历史考试
│ ├── resume/ # 简历制作
│ └── ai/ # AI 问答
├── static/ # 静态资源（图片、图标）
├── uniCloud-aliyun/ # 云函数与云数据库
│ ├── cloudfunctions/ # 8个云函数
│ └── database/ # 10张数据库表
├── components/ # 可复用组件
├── manifest.json # 项目配置文件
└── pages.json # 页面路由配置
```

## 快速开始（HBuilderX）

> 本项目使用 HBuilderX 开发，推荐直接用 HBuilderX 打开运行。

1.  **用 HBuilderX 打开项目**：启动 HBuilderX，选择「文件」->「打开」，选中项目根目录。
2.  **关联 uniCloud 服务空间**：在 `uniCloud-aliyun` 目录上右键 -> 选择「关联服务空间」。
3.  **上传云函数**：在 `cloudfunctions` 目录上右键 -> 选择「上传所有云函数」。
4.  **配置 QQ 邮箱 SMTP**：在云函数 `mailqq/index.js` 中，配置发件邮箱和授权码。
5.  **运行项目**：
    - **H5 端**：点击顶部工具栏「运行」->「运行到浏览器」。
    - **微信小程序**：点击「运行」->「运行到小程序模拟器」-> 选择微信开发者工具。
    - **App 端**：点击「运行」->「运行到 Android/iOS 设备」。

## 注意事项
- 云函数和云数据库需要关联自己的 uniCloud 服务空间才能正常使用所有功能。
- 邮箱验证码功能需要配置 QQ 邮箱的 SMTP 授权码，否则注册功能不可用。
- 微信小程序端运行需要配置微信小程序的 AppID。

## 在线演示
> H5 端在线地址：[https://static-mp-3fcea92b-764e-4793-894a-c836156b6f79.next.bspapp.com/web/index.html](https://static-mp-3fcea92b-764e-4793-894a-c836156b6f79.next.bspapp.com/web/index.html)

> 说明：因 uniCloud 服务空间为测试环境，部分依赖云函数的动态功能（登录、考试等）可能受限。前端界面与交互可正常预览。
