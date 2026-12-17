import { MapPin, Mail, ArrowUp } from "lucide-react";
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo and description */}
          <div>
            <a href="/" className="mb-4 inline-flex items-center gap-2">
              <div className="rounded-xl bg-emerald-600 p-2 text-white">
                <MapPin size={22} />
              </div>

              <span className="text-xl font-bold text-gray-900">
                Geo<span className="text-emerald-600">Travel</span>
              </span>
            </a>

            <p className="max-w-xs text-sm leading-6 text-gray-500">
              აღმოაჩინე საქართველოს ულამაზესი ადგილები და დაგეგმე შენი
              დაუვიწყარი მოგზაურობა.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">ნავიგაცია</h3>

            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="/#home" className="transition hover:text-emerald-600">
                  მთავარი
                </a>
              </li>

              <li>
                <a
                  href="/#destinations"
                  className="transition hover:text-emerald-600"
                >
                  მიმართულებები
                </a>
              </li>

              <li>
                <a href="/#map" className="transition hover:text-emerald-600">
                  რუკა
                </a>
              </li>

              <li>
                <a
                  href="/#trip-planner"
                  className="transition hover:text-emerald-600"
                >
                  მოგზაურობის დაგეგმვა
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">კონტაქტი</h3>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Mail size={17} className="text-emerald-600" />
              <span>contact@geotravel.ge</span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={17} className="text-emerald-600" />
              <span>საქართველო</span>
            </div>
          </div>

          {/* Social media */}
          {/* Social media */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">გამოგვყევი</h3>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 font-bold text-gray-600 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-600"
              >
                IG
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 font-bold text-gray-600 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-600"
              >
                f
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row">
          <p className="text-center text-xs text-gray-400">
            © {currentYear} GeoTravel. ყველა უფლება დაცულია.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-emerald-600"
          >
            ზემოთ დაბრუნება
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
