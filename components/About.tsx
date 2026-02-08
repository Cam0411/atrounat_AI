
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Về Chúng Tôi</h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          Astronaut AI là một studio sáng tạo chuyên về sản xuất video và hình ảnh bằng công nghệ AI. Chúng tôi kết hợp nghệ thuật và trí tuệ nhân tạo để tạo ra những trải nghiệm thị giác đột phá, giúp các thương hiệu kể câu chuyện của mình một cách độc đáo và ấn tượng.
        </p>
      </div>
    </section>
  );
};

export default About;
