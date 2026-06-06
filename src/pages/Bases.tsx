import React from 'react';
import { useAppStore } from '../store';

const Bases: React.FC = () => {
  const { bases } = useAppStore();

  return (
    <div className="pt-24">
      {/* 页面标题 */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">种植基地</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            道地产区，天然种植
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-16">
            {bases.map((base, idx) => (
              <div
                key={base.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="relative">
                  <img
                    src={base.images[0]}
                    alt={base.name}
                    className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-lg">
                    <div className="text-3xl font-bold">{base.area}</div>
                    <div>亩种植面积</div>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{base.name}</h2>
                  <p className="text-gray-500 mb-6 flex items-center gap-2">
                    <span className="text-primary">📍</span> {base.location}
                  </p>
                  <p className="text-gray-600 leading-relaxed text-lg">{base.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Bases;
