import { useState, useRef, useMemo } from 'react';
import { parseMetadata } from '@uswriting/exiftool';
import './App.css';

interface ExifData {
  make?: string;
  model?: string;
  shutterCount?: number | null;
  [key: string]: unknown;
}

interface InfoItem {
  label: string;
  value: unknown;
}

function App() {
  const [exifData, setExifData] = useState<ExifData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 重置状态
    setError(null);
    setExifData(null);
    setLoading(true);

    // 清理之前的预览URL
    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }

    // 使用URL.createObjectURL创建预览，性能更好
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);

    try {
      const res = await parseMetadata(file, {
        args: ['-json'],
        transform: (txt) => JSON.parse(txt)[0],
      });

      if (!res.success) {
        setError(`ExifTool WASM failed: ${res.error || 'unknown error'}`);
        setLoading(false);
        return;
      }

      const data = res.data;
      const shutterCount = data.ShutterCount ?? null;

      setExifData({
        make: data.Make,
        model: data.Model,
        shutterCount,
        data,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    // 清理预览URL，释放内存
    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setExifData(null);
    setError(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatValue = (value: unknown, label?: string): string => {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    
    const strValue = String(value);
    
    // 格式化日期时间字段
    if (label && (label.includes('时间') || label.includes('日期'))) {
      // 尝试解析EXIF日期格式：2000:01:01 00:01:07
      const dateMatch = strValue.match(/^(\d{4}):(\d{2}):(\d{2})\s+(\d{2}):(\d{2}):(\d{2})/);
      if (dateMatch) {
        const [, year, month, day, hour, minute, second] = dateMatch;
        return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
      }
    }
    
    return strValue;
  };

  const importantFields = useMemo<InfoItem[]>(() => {
    if (!exifData) return [];
    
    const important: InfoItem[] = [];
    const fullData = exifData.data as Record<string, unknown>;
    
    // 字段映射：英文字段名 -> 中文标签
    const fieldMap: Record<string, string> = {
      // 文件信息
      FileSize: '文件大小',
      ImageSize: '图像尺寸',
      ImageWidth: '图像宽度',
      ImageHeight: '图像高度',
      Megapixels: '像素数',
      FileType: '文件类型',
      MIMEType: 'MIME类型',
      
      // 相机信息
      Make: '制造商',
      Model: '型号',
      ShutterCount: '快门次数',
      SerialNumber: '序列号',
      FirmwareVersion: '固件版本',
      CanonFirmwareVersion: '固件版本',
      
      // 拍摄时间
      DateTimeOriginal: '拍摄时间',
      DateTime: '修改时间',
      CreateDate: '创建时间',
      
      // 曝光设置
      ExposureTime: '曝光时间',
      ShutterSpeed: '快门速度',
      FNumber: '光圈值',
      Aperture: '光圈',
      ISO: 'ISO感光度',
      ExposureMode: '曝光模式',
      ExposureProgram: '曝光程序',
      ExposureCompensation: '曝光补偿',
      MeteringMode: '测光模式',
      
      // 镜头信息
      FocalLength: '焦距',
      LensModel: '镜头型号',
      Lens: '镜头',
      LensType: '镜头类型',
      MaxFocalLength: '最大焦距',
      MinFocalLength: '最小焦距',
      MaxAperture: '最大光圈',
      MinAperture: '最小光圈',
      
      // 其他设置
      WhiteBalance: '白平衡',
      Flash: '闪光灯',
      FlashMode: '闪光模式',
      ColorSpace: '色彩空间',
      Orientation: '方向',
      Quality: '画质',
      PictureStyle: '照片风格',
      
      // 高级信息
      FocusMode: '对焦模式',
      AFAreaMode: '对焦区域模式',
      DriveMode: '驱动模式',
      ShootingMode: '拍摄模式',
      ImageStabilization: '防抖',
    };
    
    // 按优先级顺序提取字段
    const priorityFields = [
      // 文件信息
      'FileSize',
      'ImageSize',
      'ImageWidth',
      'ImageHeight',
      'Megapixels',
      
      // 相机信息
      'Make',
      'Model',
      'ShutterCount',
      'CanonFirmwareVersion',
      'FirmwareVersion',
      
      // 拍摄时间
      'DateTimeOriginal',
      'CreateDate',
      'DateTime',
      
      // 曝光设置
      'ExposureTime',
      'ShutterSpeed',
      'FNumber',
      'Aperture',
      'ISO',
      'ExposureMode',
      'ExposureProgram',
      'ExposureCompensation',
      'MeteringMode',
      
      // 镜头信息
      'FocalLength',
      'LensModel',
      'Lens',
      'LensType',
      'MaxFocalLength',
      'MinFocalLength',
      
      // 其他设置
      'WhiteBalance',
      'Flash',
      'FlashMode',
      'ColorSpace',
      'Orientation',
      'PictureStyle',
      
      // 高级信息
      'FocusMode',
      'AFAreaMode',
      'DriveMode',
      'ShootingMode',
      'ImageStabilization',
    ];
    
    // 处理特殊字段
    if (exifData.make) {
      important.push({ label: '制造商', value: exifData.make });
    }
    if (exifData.model) {
      important.push({ label: '型号', value: exifData.model });
    }
    if (exifData.shutterCount !== null && exifData.shutterCount !== undefined) {
      important.push({ label: '快门次数', value: exifData.shutterCount });
    }
    
    // 处理图像尺寸（优先使用ImageSize，否则组合ImageWidth和ImageHeight）
    if (fullData.ImageSize) {
      important.push({ label: '图像尺寸', value: fullData.ImageSize });
    } else if (fullData.ImageWidth && fullData.ImageHeight) {
      important.push({ 
        label: '图像尺寸', 
        value: `${fullData.ImageWidth} × ${fullData.ImageHeight}` 
      });
    }
    
    // 提取其他字段
    priorityFields.forEach((field) => {
      // 跳过已处理的字段
      if (field === 'Make' || field === 'Model' || field === 'ShutterCount' || 
          field === 'ImageSize' || field === 'ImageWidth' || field === 'ImageHeight') {
        return;
      }
      
      if (fullData[field] !== undefined && fullData[field] !== null && fullData[field] !== '') {
        const label = fieldMap[field] || field;
        important.push({ label, value: fullData[field] });
      }
    });

    return important;
  }, [exifData]);

  const jsonOutput = useMemo(() => {
    if (!exifData?.data) return '';
    return JSON.stringify(exifData.data, null, 2);
  }, [exifData]);

  return (
    <div className="app">
      <header className="header">
        <h1>EXIF 信息查看器</h1>
        <p className="subtitle">在线查看照片元数据</p>
        <a 
          href="https://github.com/ben-ben2018/exif_web" 
          target="_blank" 
          rel="noopener noreferrer"
          className="github-link"
        >
          GitHub
        </a>
      </header>

      <main className="main">
        <div className="upload-section">
          <input
            ref={fileInputRef}
            type="file"
            id="file"
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
          />
          <label htmlFor="file" className="file-label">
            选择照片文件
          </label>
          {exifData && (
            <button onClick={handleReset} className="reset-button">
              重置
            </button>
          )}
        </div>

        {loading && (
          <div className="status">
            <span>正在解析 EXIF 信息...</span>
          </div>
        )}

        {error && (
          <div className="error">
            <span>{error}</span>
          </div>
        )}

        {imagePreview && (
          <div className="preview-section">
            <img src={imagePreview} alt="预览" className="preview-image" />
          </div>
        )}

        {exifData && (
          <div className="exif-section">
            <h2 className="section-title">主要信息</h2>
            <div className="info-grid">
              {importantFields.map((item, index) => (
                <div key={index} className="info-item">
                  <span className="info-label">{item.label}</span>
                  <span className="info-value">{formatValue(item.value, item.label)}</span>
                </div>
              ))}
            </div>

            <h2 className="section-title">完整数据</h2>
            <div className="full-data">
              <pre className="json-output">
                {jsonOutput}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
