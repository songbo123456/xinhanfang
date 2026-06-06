import React from 'react';
import { Award, Target, Heart, Leaf, Users, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const milestones = [
    { year: '2024', title: '企业升级', description: '从个体经营升级为企业，正式成立新汉方中药材种植有限公司' },
    { year: '2024', title: '首个基地', description: '樟树市刘公庙镇种植基地建成投产' },
    { year: '2025', title: '标准化建设', description: '建立标准化种植管理体系' },
    { year: '2026', title: '扩大规模', description: '樟树市临江镇种植基地落成，种植面积突破9000亩' },
  ];

  const honors = [
    { icon: <Award className="w-10 h-10" />, title: 'GAP认证企业', desc: '国家中药材GAP认证' },
    { icon: <Leaf className="w-10 h-10" />, title: '绿色种植', desc: '有机农产品认证' },
    { icon: <Target className="w-10 h-10" />, title: '龙头企业', desc: '农业产业化重点龙头企业' },
    { icon: <Heart className="w-10 h-10" />, title: '诚信企业', desc: 'AAA级信用企业' },
  ];

  return (
    <div className="pt-24">
      {/* 页面标题 */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1530836369258-ef72a3f5cda8?w=1920&h=400&fit=crop"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">关于我们</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            二十年专注，只为一株好药材
          </p>
        </div>
      </section>

      {/* 企业简介 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">企业简介</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-8">
                传承本草文化<br />守护道地药材
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  我们是一家专注于道地中药材种植的农业企业，拥有多年道地药材从业经验，
                  在江西省樟树市拥有多个标准化种植基地，总面积超过9000亩。
                </p>
                <p>
                  我们坚持"道地、绿色、品质"的理念，从源头把控中药材质量，
                  致力于为中医药产业提供优质、安全的道地中药材原材料。
                </p>
                <p>
                  依托樟树市"中国药都"的区位优势和深厚的中医药文化底蕴，
                  我们严格按照标准化种植管理，确保每一味药材都道地纯正、品质优良。
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <img
                src="/images/去除图片LOGO (2).png"
                alt="中药材图片1"
                className="rounded-2xl shadow-lg"
              />
              <img
                src="/images/去除图片LOGO.png"
                alt="中药材图片2"
                className="rounded-2xl shadow-lg mt-12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">发展历程</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              我们的足迹
            </h2>
          </div>

          <div className="relative">
            {/* 时间线 */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-primary/20 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    idx % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="md:w-1/2" />
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 flex-shrink-0">
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="md:w-1/2">
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <span className="text-primary font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">{milestone.title}</h3>
                      <p className="text-gray-600 mt-2">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 荣誉资质 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">荣誉资质</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              我们的成就
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {honors.map((honor, idx) => (
              <div
                key={idx}
                className="text-center p-8 rounded-2xl bg-secondary hover:shadow-xl transition-shadow"
              >
                <div className="text-primary mb-6 flex justify-center">
                  {honor.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{honor.title}</h3>
                <p className="text-gray-600">{honor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 企业文化 */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 text-center text-white">
            <div>
              <h3 className="text-2xl font-bold mb-4">企业使命</h3>
              <p className="text-white/80">
                传承中医药文化，守护道地药材品质，为人类健康服务
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">核心价值观</h3>
              <p className="text-white/80">
                道地、绿色、品质、诚信、创新
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">企业愿景</h3>
              <p className="text-white/80">
                成为国内领先的道地中药材供应商
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
