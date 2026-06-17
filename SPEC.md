# B79的提示词工坊 — 需求规范

## 一、核心功能
AI 图生图提示词生成工具，通过选择参数标签自动拼接提示词。

## 二、参数选择（左侧边栏）

### ① 相机设备（单选，可取消）
- iPhone 17 Pro、佳能EOS R5、富士GFX100S II、哈苏X2D
- 选中输出 → `使用XX拍摄的照片，严格保持原图设计，结构不变，保持视角不变`

### ② 时段（单选，可取消）
- 清晨、上午10点、中午12点、下午2点、下午4点、傍晚、夜晚
- 选中输出 → 选项文本本身

### ③ 地点（单选，可取消）
- 南京、成都、云南、巴西
- 选中输出 → `地点:XX`

### ④ 天气（单选，可取消）
- 自然光 → 柔和的漫射自然光
- 树影 → 太阳透过树在室内投射出斑驳模糊树影
- 阳光 → 有阳光
- 阴雨天 → 阴雨天
- 雪天 → 雪天
- 雾天 → 雾天

### ⑤ 空间氛围（多选，可取消）
- 明亮、通透、温馨、复古、科技感、自然、冷峻
- 选中多个 → 用中文逗号 "，" 拼接

### ⑥ 人物（性别 + 动作，均可取消）
- 性别：男性、女性
- 动作：动态模糊、在沙发上看书
- 选中输出 → `生成一个亚洲XX，YY`

### 默认选中
- 富士、下午2点、南京、自然光、明亮+通透、男性+动态模糊

## 三、提示词输出框
- 内容可编辑（contenteditable）
- 属性：flex:1 填满中间区域
- 多行拼接 → 全部参数用中文逗号 "，" 拼接，最后加句号 "。"

## 四、操作栏（提示词框上方）
- 📋 复制按钮（左侧）
- 抖音、小红书 圆角矩形按钮（右侧对齐）
  - 抖音 → https://v.douyin.com/17yChHQXAFM/
  - 小红书 → https://xhslink.com/m/9veGahhEshb

## 五、分镜脚本（提示词框下方，底部对齐）
- 开关：🎬 分镜脚本 按钮
- 开启后，2 列布局，9 个镜头（镜头1-9）
- 每个镜头：5 个选项（前推、上移、下移、旋转、不动）+ 自定义输入框
- 前推 → `分镜N：镜头缓慢前推`
- 不动 → `分镜N：镜头不动`（不加"缓慢"）
- 自定义输入内容 → 追加到对应分镜文本末尾
- 多个分镜用中文分号 "；" 拼接
- 关闭分镜脚本时 → 重置所有参数为默认值，恢复常规提示词生成

## 六、模板库（右侧面板）
- 宽度：130px（刚好显示文字）
- 模板：分镜动画、Su截图、穿梭动画、灯光动画、施工动画
- 点击模板 → 清空提示词框并填入对应模板文本
- 如果分镜脚本开启 → 点击模板会先关闭分镜脚本

## 七、标题栏
- 整个标题栏可拖拽移动（-webkit-app-region: drag）
- 左侧：B 图标（logo）+ "B79的提示词工坊" + v1.0.0
- 中间："B79老师: B79-Archviz" + 📋 复制（点击复制微信号 "B79-Archviz"）
- 右侧：窗口按钮（关闭🔴、最小化🟡、最大化🟢），有 onclick 控制窗口
- 没有原生窗口边框（frame: false）
- 中间和右侧的交互元素：-webkit-app-region: no-drag

## 八、底部常用工具（圆角矩形文字按钮）
- 放大（runninghub.cn）
- 菠萝包（spsc.uk）
- 风暴（fengbaoch.com）
- 知末（znzmo.com）
- 文档（feishu.cn）
- 即梦（jimeng.jianying.com）
- 商务合作：run594657902 📋 复制（内联在右侧）

## 九、布局与响应式
- 侧边栏 220px，通过分割线可拖拽调整（最小 120px，最大 380px）
- 分割线鼠标 hover 时变紫色
- 窗口 < 850px：分镜脚本变 1 列，侧边栏 180px
- 窗口 < 700px：内容区 flex-direction:column，侧边栏 180px
- 最小窗口尺寸：640×480
- 内容溢出时滚动（overflow:auto）

## 十、样式规范
- 无黑边（body margin:0 padding:0，app-window 100vw×100vh）
- 标签按钮：字体 12px，padding 5px 12px，圆角 12px，间距 gap:4px
- 参数组间距：margin-bottom:16px
- 所有选项可取消（点已选中的标签取消选择）

## 十一、桌面版
- Electron + frameless 窗口
- 主进程：main.js（含 IPC 窗口控制 + autoUpdater）
- 预加载：preload.js（expose electronAPI.copyToClipboard / minimizeWindow / maximizeWindow / closeWindow）
- 构建：pnpm build（electron-builder NSIS 安装包）
- 自动更新：electron-updater + GitHub Releases

## 十二、网页版
- index.html 直接双击打开，复制使用 navigator.clipboard.writeText

## 约束（历史踩坑）
1. Set-Content 会损坏 UTF-8 中文 → 用 Node.js + writeFileSync('utf-8')
2. String.replace(number, string) 会把 number 转成字符串搜索 → 用 slice 拼接
3. 7za -snld 在非管理员 Windows 下因为 macOS .dylib 符号链接失败 → 用 C# wrapper 替换 -snld 为 -snl-
4. 编辑器替换时注意保留对象属性后的逗号（frame: true → frame: false,）
5. Electron frame:false 需要 -webkit-app-region:drag 才能拖拽，交互元素加 no-drag
6. 分镜脚本用 margin-top:auto 保持在底部，需要父容器有弹性高度
7. Tags 单选的点击逻辑：已选中的点一下取消（classList.contains + remove），没选中的正常单选
8. 窗口缩放时 resize-handle 不能隐藏，否则无法调整
