import { ArrowRight, MapPin } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-6 pt-16 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full text-sm mb-6">
            <MapPin size={16} />
            აღმოაჩინე საქართველო
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            შენი შემდეგი
            <span className="block text-emerald-600">მოგზაურობა</span>
            აქ იწყება.
          </h1>

          <p className="mt-6 text-gray-500 text-lg leading-8 max-w-lg">
            აღმოაჩინე საქართველოს ულამაზესი ადგილები, დაგეგმე დაუვიწყარი
            მოგზაურობა და შეაგროვე ახალი შთაბეჭდილებები.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-7 py-4 rounded-xl hover:bg-emerald-700 transition"
            >
              ადგილების აღმოჩენა
              <ArrowRight size={19} />
            </a>

            <a
              href="#about"
              className="px-7 py-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
            >
              გაიგე მეტი
            </a>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200"
            alt="საქართველოს ბუნების შთაგონებით შექმნილი სამოგზაურო ფოტო"
            className="w-full h-105 object-cover rounded-3xl"
          />

          <div className="absolute bottom-5 left-5 bg-white px-5 py-4 rounded-2xl shadow-lg">
            <p className="text-xs text-gray-500">აღმოაჩინე</p>
            <p className="font-bold text-lg">საქართველოს ბუნება</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
