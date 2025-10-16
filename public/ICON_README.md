# 图标文件说明

## 创建 PNG 图标

由于项目需要 PNG 格式的图标，请按照以下步骤创建：

### 方法 1：使用在线转换工具

1. 访问 https://www.aconvert.com/cn/image/svg-to-png/
2. 上传 `public/icon.svg`
3. 设置尺寸为 256x256
4. 下载转换后的 PNG 文件
5. 将文件重命名为 `icon.png` 并保存到 `public/` 目录

### 方法 2：使用图像编辑软件

1. 使用 Photoshop、GIMP 或其他图像编辑软件
2. 创建一个 256x256 的画布
3. 设计一个黄金主题的图标（建议使用金色和黑色）
4. 导出为 PNG 格式，保存为 `public/icon.png`

### 方法 3：使用命令行工具 (需要安装 ImageMagick)

```bash
# 安装 ImageMagick
# Windows: choco install imagemagick
# macOS: brew install imagemagick

# 转换 SVG 到 PNG
magick convert -background none -resize 256x256 public/icon.svg public/icon.png
```

## 图标设计建议

- 尺寸：256x256 像素（推荐）
- 格式：PNG
- 背景：透明或深色
- 主色调：金色 (#FFD700)
- 设计元素：可以包含金条、金币、Au 元素符号等

## 临时解决方案

如果暂时无法创建 PNG 图标，可以：

1. 下载一个临时图标：https://www.flaticon.com/free-icon/gold_3176404
2. 或者使用 Windows 默认图标（项目可以运行，但托盘图标会显示为默认样式）
