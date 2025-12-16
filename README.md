# EXIF 信息查看器

一个纯浏览器端的在线照片 EXIF 信息查看工具，支持在浏览器中直接解析和查看照片的详细元数据，无需上传到服务器，保护隐私安全。

## ✨ 功能特性

- 🔒 **隐私保护** - 所有处理在浏览器本地完成，照片不会上传到服务器
- 📸 **完整信息** - 显示相机信息、拍摄参数、镜头数据等 40+ 个 EXIF 字段
- 🎨 **复古设计** - 1960-1980 年代摄影手稿风格，简洁专业
- ⚡ **高性能** - 使用 WebAssembly 技术，解析速度快
- 📱 **响应式** - 完美适配桌面端和移动端
- 🖼️ **图片预览** - 上传后立即显示照片预览

## 🎯 主要功能

### 主要信息展示
- 文件信息：文件大小、图像尺寸、像素数
- 相机信息：制造商、型号、快门次数、固件版本
- 拍摄时间：拍摄时间、创建时间
- 曝光设置：曝光时间、快门速度、光圈值、ISO、曝光模式
- 镜头信息：焦距、镜头型号、镜头类型
- 其他设置：白平衡、闪光灯、色彩空间等

### 完整数据展示
- JSON 格式的完整 EXIF 数据
- 支持复制和查看所有元数据字段

## 🛠️ 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **EXIF 解析**: [@uswriting/exiftool](https://github.com/uswriting/exiftool) (基于 ExifTool WebAssembly)
- **代码规范**: ESLint + TypeScript ESLint

## 📦 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/exifv2.git

# 进入项目目录
cd exifv2

# 安装依赖
npm install
```

## 🚀 使用

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173` 查看应用

### 构建生产版本

```bash
npm run build
```

构建产物在 `dist` 目录

### 预览生产版本

```bash
npm run preview
```

## 📖 使用说明

1. 点击"选择照片文件"按钮
2. 选择要查看 EXIF 信息的照片文件
3. 等待解析完成，查看主要信息和完整数据
4. 点击"重置"按钮可以清除当前数据并重新选择

## 🎨 设计风格

本项目采用 1960-1980 年代摄影手稿风格设计：
- 等宽字体（Courier New）
- 粗边框设计
- 黑白配色
- 无圆角、无阴影、无渐变
- 简洁专业的排版

## ⚙️ 性能优化

- 使用 `useMemo` 缓存计算结果
- 使用 `URL.createObjectURL` 优化图片预览
- 正确清理 blob URL，避免内存泄漏
- 响应式布局优化

## 📝 支持的图片格式

支持所有 ExifTool 支持的图片格式，包括但不限于：
- JPEG / JPG
- TIFF / TIF
- RAW 格式（CR2, NEF, ARW, DNG 等）
- PNG（如果包含 EXIF 数据）
- HEIC / HEIF

## 🔍 SEO 优化

- 完整的 meta 标签配置
- Open Graph 标签支持社交媒体分享
- Twitter 卡片支持
- 移动端优化

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系。

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！
