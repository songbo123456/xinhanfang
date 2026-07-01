#!/bin/bash

# 新汉方中药材官网部署脚本
# 使用方法: ./deploy.sh

set -e

echo "========================================"
echo "  新汉方中药材官网部署脚本"
echo "========================================"

PROJECT_DIR="/var/www/xinhanfang"
REPO_URL="https://github.com/songbo123456/xinhanfang.git"

# 检查是否在正确目录
if [ ! -d "$PROJECT_DIR" ]; then
    echo "创建项目目录..."
    mkdir -p $PROJECT_DIR
fi

cd $PROJECT_DIR

# 检查是否已克隆代码
if [ ! -d ".git" ]; then
    echo "克隆代码仓库..."
    git clone $REPO_URL .
else
    echo "更新代码..."
    git pull
fi

# 安装依赖
echo "安装依赖..."
npm install

# 构建项目
echo "构建生产版本..."
npm run build

# 配置 Nginx
echo "配置 Nginx..."
if [ -f "deploy/nginx.conf" ]; then
    cp deploy/nginx.conf /etc/nginx/sites-available/xinhanfang
    ln -sf /etc/nginx/sites-available/xinhanfang /etc/nginx/sites-enabled/
    
    # 删除默认配置
    rm -f /etc/nginx/sites-enabled/default
    
    # 测试配置
    nginx -t
    
    # 重启 Nginx
    systemctl restart nginx
    echo "Nginx 配置完成"
else
    echo "警告: 未找到 nginx.conf 文件"
fi

echo "========================================"
echo "  部署完成！"
echo "========================================"
echo ""
echo "下一步操作："
echo "1. 在域名服务商配置 DNS 解析:"
echo "   - A记录 @ 指向服务器IP"
echo "   - A记录 www 指向服务器IP"
echo ""
echo "2. 配置 SSL 证书:"
echo "   certbot --nginx -d xinhanfang.top -d www.xinhanfang.top"
echo ""
echo "3. 访问网站:"
echo "   http://xinhanfang.top"
echo ""