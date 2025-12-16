import { Mentor } from "@/components/mentors";
import { Star } from "lucide-react";
import Image from "next/image";

export default function MentorCard({
  mentor: { name, title, expertise, image, rating, students },
}: {
  mentor: Mentor;
}) {
  return (
    <div className="group text-center">
      <div className="relative mb-6 inline-block">
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/50 transition-colors">
          <Image
            height={400}
            width={400}
            className="w-full h-full object-cover"
            src={image || "/placeholder.svg"}
            alt=""
          />
        </div>
        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-primary rounded-full flex items-center justify-center border-4 border-background">
          <div className="text-center">
            <div className="text-sm font-bold text-primary-foreground">
              {rating.toFixed(1)}
            </div>
            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 mx-auto" />
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
      <p className="text-primary font-semibold mb-1">{title}</p>
      <p className="text-muted-foreground text-sm mb-4">{expertise}</p>

      <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-card border border-border/50">
        <div className="">
          <p className="text-xs text-muted-foreground">Mentees</p>
          <p className="font-bold text-foreground">{students}</p>
        </div>
      </div>
    </div>
  );
}
