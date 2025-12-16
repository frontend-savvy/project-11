import { Mail } from "lucide-react";

export default function NewsletterHeader() {
  return (
    <>
      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
        <Mail className="w-6 h-6 text-primary" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Stay Updated
      </h2>
      <p className="text-lg text-muted-foreground">
        {" "}
        Get exclusive tips, new course launches, and special offers delivered to
        your inbox.
      </p>
    </>
  );
}
