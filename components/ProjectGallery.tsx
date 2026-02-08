
import React from 'react';

const projects = [
  {
    id: 1,
    category: 'Thời trang Cưỡi ngựa',
    title: 'Thần thái & Quyền lực',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-3.jpg',
  },
  {
    id: 2,
    category: 'Chân dung',
    title: 'Vẻ đẹp Cổ điển',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-11.jpg',
  },
  {
    id: 3,
    category: 'Chân dung',
    title: 'Ánh nhìn Sắc sảo',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-2.jpg',
  },
  {
    id: 4,
    category: 'Thời trang Cưỡi ngựa',
    title: 'Phong thái Tự do',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-7.jpg',
  },
  {
    id: 5,
    category: 'Nghệ thuật',
    title: 'Sự gắn kết',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-1.jpg',
  },
  {
    id: 6,
    category: 'Thời trang Cưỡi ngựa',
    title: 'Tĩnh tại Uy nghi',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-5.jpg',
  },
  {
    id: 7,
    category: 'Chân dung',
    title: 'Tập trung tuyệt đối',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-10.jpg',
  },
  {
    id: 8,
    category: 'Nghệ thuật',
    title: 'Dáng đứng Kiêu hãnh',
    image: 'https://ik.imagekit.io/39wvgoqre/Lark20260208-115533/20260208-115533.412-8.jpg',
  },
];

const ProjectCard: React.FC<{ project: typeof projects[0] }> = ({ project }) => (
  <a href="#" className="group block transition-transform duration-300 hover:-translate-y-2">
    <div className="overflow-hidden rounded-xl bg-slate-800/60 backdrop-blur-lg border border-slate-700/50 shadow-lg shadow-black/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-sky-900/40 group-hover:border-slate-600">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-80 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
      />
    </div>
    <div className="mt-4">
      <p className="text-sm tracking-widest text-sky-400 uppercase">{project.category}</p>
      <h3 className="text-xl font-bold mt-1 text-gray-100">{project.title}</h3>
    </div>
  </a>
);

const ProjectGallery: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Dự Án Khác</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
                Chúng tôi thuê dệt những câu chuyện từ những hình ảnh.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;