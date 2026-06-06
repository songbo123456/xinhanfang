import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, Users, Sprout } from 'lucide-react';
import { Button } from '../common/Button';

export const Hero: React.FC = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: '道地药材',
      description: '精选道地药材产区，从源头把控品质',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'GAP认证',
      description: '严格按照GAP标准种植管理',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: '专业团队',
      description: '资深中药学专家团队技术支持',
    },
    {
      icon: <Sprout className="w-8 h-8" />,
      title: '绿色种植',
      description: '无公害、有机种植，生态环保',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center">
      {/* 背景图片 */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1920&h=1080&fit=crop"
          alt="中药材种植基地"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary/70 to-primary/50" />
      </div>

      {/* 内容 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-32">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm mb-6">
            中国药都   传承经典
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            新汉方中药材种植
            <span className="text-yellow-300"> 匠心种植</span>
            <br />
            传承中医药文化
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            我们专注于道地中药材种植，从种子到成药，全产业链质量管控，
            为您提供最优质的中药材原材料，守护您的健康。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <Button size="lg" className="bg-yellow-400 text-gray-900 hover:bg-yellow-300">
                查看产品
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                联系我们
              </Button>
            </Link>
          </div>
        </div>

        {/* 特色卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-colors"
          >
            <div className="text-yellow-300 mb-4 flex justify-center">
              {feature.icon}
            </div>
            <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
            <p className="text-white/70 text-sm">{feature.description}</p>
          </div>
        ))}
        </div>
      </div>

      {/* 滚动指示器 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};
