import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Calendar, Eye } from 'lucide-react';
import { useAppStore } from '../store';
import { Hero } from '../components/home/Hero';
import { Button } from '../components/common/Button';

const Home: React.FC = () => {
  const { products, news, bases } = useAppStore();

  return (
    <div>
      <Hero />

      {/* 关于我们简介 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&h=600&fit=crop"
                alt="中药材种植基地"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary rounded-2xl -z-10" />
              <div className="absolute -top-8 -left-8 bg-yellow-400 p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-dark">10+</div>
                <div className="text-gray-700">年种植经验</div>
              </div>
            </div>
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">关于我们</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                专注道地药材<br />守护新汉方中药材种植
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                我们是一家专注于道地中药材种植的农业企业，拥有多年道地药材从业经验，
                在江西省樟树市拥有多个标准化种植基地，总面积超过9000亩。
                我们坚持"道地、绿色、品质"的理念，从源头把控中药材质量。
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'GAP标准化种植基地',
                  '全程质量追溯体系',
                  '专业中药学技术团队',
                  '有机无公害种植',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button>
                了解更多 <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 产品展示 */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">产品中心</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            优质道地药材
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            精选道地药材，从种植到采收，全程质量管控
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  {product.priceHidden ? (
                    <span className="text-primary font-semibold">价格面议</span>
                  ) : (
                    <span className="text-primary font-bold text-xl">¥{product.price?.toFixed(2)}</span>
                  )}
                  <span className="text-gray-500 text-sm">查看详情 →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products">
            <Button variant="outline">
            查看全部产品 <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        </div>
      </section>

      {/* 种植基地 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">种植基地</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              道地产区 优质环境
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              在全国多个道地药材产区建立标准化种植基地
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {bases.map((base) => (
              <div key={base.id} className="group relative rounded-2xl overflow-hidden">
                <img
                  src={base.images[0]}
                  alt={base.name}
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">{base.name}</h3>
                  <p className="text-white/80 mb-4">{base.location}</p>
                  <p className="text-white/70 text-sm line-clamp-2">{base.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 资讯中心 */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">资讯中心</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              行业动态 企业新闻
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {item.createdAt.toLocaleDateString('zh-CN')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {item.views}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {item.content}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 区域 */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          开始与我们合作
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            无论您是药企、经销商还是种植户，我们都期待与您建立长期稳定的合作关系
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/cooperation">
              <Button size="lg" className="bg-white text-primary hover:bg-yellow-300">
                了解合作模式
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                立即联系
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
