import aboutTeam from "@/assets/about-team.jpg";
import { Award, Heart, Globe } from "lucide-react";

const About = () => (
  <main className="min-h-screen">
    {/* Hero */}
    <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
      <img src={aboutTeam} alt="Our team" width={1280} height={720} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-background">About Us</h1>
      </div>
    </section>

    {/* Story */}
    <section className="container mx-auto px-4 py-16 md:py-24 max-w-3xl text-center">
      <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Our Story</h2>
      <p className="text-muted-foreground font-body leading-relaxed mb-6">
        Founded in 2020, LUXE was born from a simple idea: everyone deserves access to premium, 
        thoughtfully designed products without the luxury markup. We partner directly with artisans 
        and manufacturers worldwide to bring you exceptional quality at fair prices.
      </p>
      <p className="text-muted-foreground font-body leading-relaxed">
        Every product in our collection is hand-selected by our team, tested for quality, and chosen 
        for its ability to enhance your daily life. We believe that great design should be accessible, 
        sustainable, and built to last.
      </p>
    </section>

    {/* Values */}
    <section className="bg-secondary">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Award, title: "Quality First", desc: "We never compromise on materials, craftsmanship, or design. Every product passes our rigorous quality standards." },
            { icon: Heart, title: "Customer Love", desc: "Your satisfaction drives everything we do. From fast shipping to responsive support, we put you first." },
            { icon: Globe, title: "Sustainability", desc: "We're committed to ethical sourcing, eco-friendly packaging, and reducing our environmental footprint." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center p-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default About;
