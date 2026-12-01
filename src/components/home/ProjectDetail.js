import Image from "next/image";

export default function ProjectDetail({ project }) {
  if (!project) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="w-full h-full px-6 py-10 bg-zinc-200 rounded-2xl inset-shadow-xs  " >
        <Image
        className="w-full h-full rounded-2xl shadow-2xl"
          src={project.docs[0]}
          width={1000}
          height={1000}
          alt="Project thumbnail"
          
        />
      </div>
      <div>
        <h2 className="text-2xl font-bold">{project.title}</h2>
        <p className="font-light text-sm">{project.subtitle}</p>
         </div>
    </div>
  );
}
