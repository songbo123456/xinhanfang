import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Eye, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store';
import { Button } from '../components/common/Button';

const News: React.FC = () => {
  const { news, categories } = useAppStore();
  const newsCategories = categories.filter(cat => cat.type === 'news');

  return (
    <div className="pt-24">
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">资讯中心</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            了解行业动态，关注企业新闻
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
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
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {item.content}
                  </p>
                  <span className="text-primary font-medium inline-flex items-center gap-1">
                    阅读更多 <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { news } = useAppStore();
  const item = news.find(n => n.id === id);

  if (!item) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">新闻不存在</h2>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {item.title}
            </h1>
            <div className="flex items-center gap-6 text-gray-500">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {item.createdAt.toLocaleDateString('zh-CN')}
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {item.views} 次阅读
              </span>
            </div>
          </div>

          <div className="mb-10 rounded-2xl overflow-hidden">
            <img
              src={item.coverImage}
              alt={item.title}
              className="w-full h-96 object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed text-lg">
              {item.content}
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-6">
              这是新闻详情页的更多内容，完整的文章内容将在这里展示，包括详细的文字描述、图片等信息。
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-6">
              我们致力于提供最新、最准确的行业资讯和企业动态，帮助读者了解中药材行业的发展趋势。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export { News, NewsDetail };
export default News;
