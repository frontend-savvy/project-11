import NewsletterForm from "@/components/newsletter-form";
import NewsletterHeader from "@/components/newsletter-header";

export default function Newsletter() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <NewsletterHeader />
        <NewsletterForm />
        <p className="text-xs text-muted-foreground">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
