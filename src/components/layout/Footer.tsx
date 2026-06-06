import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* 公司信息 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=新汉方中药材种植logo，传统中医药风格，人参和草药元素，圆形设计，专业简洁，绿色和金色为主色调&image_size=square_hd" 
                alt="新汉方中药材种植" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">新汉方中药材种植</h3>
                <p className="text-gray-400 text-xs">道地药材 匠心种植</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              专注中药材种植二十余年，坚持道地原则，从源头把控品质，为中医药产业提供优质原材料。
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="text-lg font-semibold mb-6">快速链接</h4>
            <ul className="space-y-3">
              {[
                { label: '首页', path: '/' },
                { label: '关于我们', path: '/about' },
                { label: '种植基地', path: '/bases' },
                { label: '产品中心', path: '/products' },
                { label: '资讯中心', path: '/news' },
                { label: '联系我们', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 产品分类 */}
          <div>
            <h4 className="text-lg font-semibold mb-6">产品分类</h4>
            <ul className="space-y-3">
              {['根茎类', '花叶类', '果实类', '种子种苗', '提取物'].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to="/products"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h4 className="text-lg font-semibold mb-6">联系我们</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">江西省樟树市临江镇、刘公庙镇</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-400">18270573449</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-400">3686455360@qq.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">周一至周日 8:00 - 20:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 新汉方中药材种植有限公司. 保留所有权利.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="#" className="text-gray-500 hover:text-white transition-colors">
                隐私政策
              </Link>
              <Link to="#" className="text-gray-500 hover:text-white transition-colors">
                使用条款
              </Link>
              <Link to="#" className="text-gray-500 hover:text-white transition-colors">
                网站地图
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
