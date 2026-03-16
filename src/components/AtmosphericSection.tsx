"use client";

export default function AtmosphericSection() {
  return (
    <section 
      className="relative min-h-[60vh] bg-cover bg-center"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80)'
      }}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(0, 0, 0, 0.5)' }} />
      
      <div className="absolute bottom-12 left-10 md:left-[60px] xl:left-[80px] max-w-[380px]">
        <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
          Perched above the valley, each residence offers breathtaking panoramic views that stretch 
          to the horizon. Experience the perfect balance of privacy and connection to nature, 
          where modern luxury meets timeless elegance in an unparalleled setting.
        </p>
      </div>
    </section>
  );
}
