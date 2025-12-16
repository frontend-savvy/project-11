import Image from "next/image";

export default function CourseImage({
  image = "",
  title = "",
}: {
  image?: string;
  title: string;
}) {
  return (
    <div className="h-40 overflow-hidden bg-muted relative">
      <Image
        fill
        src={
          image || "/placeholder.svg?height=160&width=280&query=online course"
        }
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-100"
      />
      <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
