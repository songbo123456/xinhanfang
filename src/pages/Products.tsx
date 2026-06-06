import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Filter, Search, Heart, ChevronRight, Download, FileText } from 'lucide-react';
import { useAppStore } from '../store';
import { Button } from '../components/common/Button';

const Products: React.FC = () => {
  const { products, categories, favorites, addFavorite, removeFavorite } = useAppStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const productCategories = categories.filter(cat => cat.type === 'product');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24">
      {/* 页面标题 */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1920&h=400&fit=crop"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">产品中心</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            精选道地药材，品质保障
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* 筛选栏 */}
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            {/* 搜索 */}
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索产品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* 分类筛选 */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-6 py-3 rounded-xl transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-secondary text-gray-700 hover:bg-secondary-dark'
                }`}
              >
                全部
              </button>
              {productCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-xl transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-secondary text-gray-700 hover:bg-secondary-dark'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* 产品列表 */}
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        favorites.includes(product.id)
                          ? removeFavorite(product.id)
                          : addFavorite(product.id);
                      }}
                      className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(product.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      {product.priceHidden ? (
                        <span className="text-primary font-semibold">价格面议</span>
                      ) : (
                        <span className="text-primary font-bold text-2xl">¥{product.price?.toFixed(2)}</span>
                      )}
                    </div>
                    <Link to={`/products/${product.id}`}>
                      <Button className="w-full">
                        查看详情 <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">没有找到相关产品</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, favorites, addFavorite, removeFavorite } = useAppStore();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">产品不存在</h2>
      </div>
    );
  }

  const isFavorite = favorites.includes(product.id);

  return (
    <div className="pt-24">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* 产品图片 */}
            <div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-xl overflow-hidden bg-gray-100 cursor-pointer hover:ring-2 ring-primary"
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 产品信息 */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                {product.priceHidden ? (
                  <span className="text-3xl font-bold text-primary">价格面议</span>
                ) : (
                  <span className="text-3xl font-bold text-primary">¥{product.price?.toFixed(2)}</span>
                )}
                <button
                  onClick={() =>
                    isFavorite ? removeFavorite(product.id) : addFavorite(product.id)
                  }
                  className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-secondary transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
                    }`}
                  />
                  <span>{isFavorite ? '已收藏' : '收藏'}</span>
                </button>
              </div>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* 规格参数 */}
              <div className="bg-secondary rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-gray-900 mb-4">规格参数</h3>
                <div className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                      <span className="text-gray-600">{key}</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {product.testReportUrl && (
                <div className="mb-8">
                  <h3 className="font-bold text-gray-900 mb-4">检测报告</h3>
                  <a
                    href={product.testReportUrl}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                  >
                    <FileText className="w-5 h-5" />
                    查看检测报告
                  </a>
                </div>
              )}

              <div className="flex gap-4">
                <Button size="lg" className="flex-1">
                  咨询采购
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  联系我们
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { Products, ProductDetail };
export default Products;
