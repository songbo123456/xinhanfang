# 新汉方中药材官网部署指南

## 一、服务器环境准备

### 1. 购买服务器
推荐配置：
- CPU: 2核
- 内存: 2G
- 硬盘: 40G
- 系统: Ubuntu 22.04 或 CentOS 7+

### 2. 连接服务器
```bash
ssh root@你的服务器IP
```

### 3. 安装必要软件
```bash
# 更新系统
apt update && apt upgrade -y

# 安装 Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# 安装 Nginx
apt install -y nginx

# 安装 Git
apt install -y git

# 安装 certbot（SSL证书工具）
apt install -y certbot python3-certbot-nginx
```

---

## 二、部署项目

### 方式一：手动部署

```bash
# 1. 创建项目目录
mkdir -p /var/www/xinhanfang

# 2. 克隆代码
git clone https://github.com/songbo123456/xinhanfang.git /var/www/xinhanfang

# 3. 进入项目目录
cd /var/www/xinhanfang

# 4. 安装依赖
npm install

# 5. 构建生产版本
npm run build

# 6. 复制 Nginx 配置
cp deploy/nginx.conf /etc/nginx/sites-available/xinhanfang
ln -s /etc/nginx/sites-available/xinhanfang /etc/nginx/sites-enabled/

# 7. 删除默认配置（可选）
rm /etc/nginx/sites-enabled/default

# 8. 测试 Nginx 配置
nginx -t

# 9. 重启 Nginx
systemctl restart nginx
```

### 方式二：使用部署脚本

```bash
cd /var/www/xinhanfang
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

---

## 三、配置域名解析

在域名服务商后台（购买 xinhanfang.top 的平台）配置：

| 记录类型 | 主机记录 | 记录值 |
|---------|---------|---------|
| A记录 | @ | 你的服务器IP |
| A记录 | www | 你的服务器IP |

等待 DNS 解析生效（通常几分钟到几小时）。

---

## 四、配置 SSL 证书（HTTPS）

```bash
# 自动配置 SSL 证书
certbot --nginx -d xinhanfang.top -d www.xinhanfang.top

# 测试自动续期
certbot renew --dry-run
```

配置成功后，访问 https://xinhanfang.top 即可。

---

## 五、后续维护

### 更新代码
```bash
cd /var/www/xinhanfang
git pull
npm run build
```

### 查看日志
```bash
# Nginx 日志
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 重启服务
```bash
systemctl restart nginx
```

---

## 六、常见问题

### 1. 页面刷新显示 404
确保 Nginx 配置中有 `try_files $uri $uri/ /index.html;`

### 2. 图片无法加载
检查文件路径是否正确，确保 public/images 目录下的图片已上传

### 3. SSL 证书续期
Certbot 会自动续期，也可以手动执行：
```bash
certbot renew
```