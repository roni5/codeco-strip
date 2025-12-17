import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold text-sky-500">Codeco.tech</div>
          <div className="hidden md:flex gap-8 text-gray-600">
            <a href="#" className="hover:text-sky-500 transition-colors">Explore</a>
            <a href="#" className="hover:text-sky-500 transition-colors">Destinations</a>
            <a href="#" className="hover:text-sky-500 transition-colors">About</a>
            <a href="#" className="hover:text-sky-500 transition-colors">Contact</a>
          </div>
          <button className="px-6 py-2 bg-sky-300 text-white rounded-full font-medium hover:bg-sky-400 transition-colors">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-200">

          {/* Left Side - Content */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-medium w-fit">
              ✨ New Adventures Await
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Discover the World's Hidden 		<span className="relative inline-block pb-2">
                Gems
                <Image
                  src="/img/pink-squizzle.svg"
                  alt="Codeco Logo"
                  className="absolute -bottom-2 left-0 w-full h-auto"
                  width={100}
                  height={24}
                  priority
                />
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Journey through breathtaking landscapes and create unforgettable memories.
              From tranquil forests to vibrant coastlines, your next adventure starts here.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-4 bg-sky-300 text-white rounded-full font-semibold hover:bg-sky-400 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                Start Exploring
              </button>
              <button className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-full font-semibold hover:border-sky-300 hover:text-sky-500 transition-all" style={{
                backgroundImage: "url('/img/nunny.jpg')" // REPLACE THIS URL WITH YOUR ACTUAL GRADIENT IMAGE
              }}>
                Watch Video →
              </button>
            </div>
            <div className="flex gap-8 pt-6">
              <div>
                <div className="text-3xl font-bold text-gray-900">2.5k+</div>
                <div className="text-gray-500">Destinations</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50k+</div>
                <div className="text-gray-500">Happy Travelers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">4.9★</div>
                <div className="text-gray-500">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Right Side - Image Grid */}
          <div className="w-full">
            <div className="grid grid-cols-8 grid-rows-12 gap-4 h-200">
              {/* Image 1: columns 1-2, rows 5-8 - HIDDEN ON MOBILE */}
              <div className="hidden lg:block col-span-2 row-start-5 row-end-9 bg-sky-300 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
                  alt="Mountain landscape"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="hidden lg:block col-start-3 row-span-12 pointer-events-none" />

              {/* Image 2: columns 3-5, rows 2-5 */}
              <div className="col-span-8 row-span-3 lg:col-start-3 lg:col-span-3 lg:row-start-2 lg:row-end-6 lg:row-span-auto bg-sky-200 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop"
                  alt="Nature scene"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Image 3: columns 3-5, rows 6-9 */}
              <div className="col-span-8 row-span-3 lg:col-start-3 lg:col-span-3 lg:row-start-6 lg:row-end-10 lg:row-span-auto bg-green-200 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop"
                  alt="Forest path"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="hidden lg:block col-start-6 row-span-12 pointer-events-none" />

              {/* Image 4a: columns 6-8, rows 1-4 */}
              <div className="col-span-8 row-span-3 lg:col-start-6 lg:col-span-3 lg:row-start-1 lg:row-end-5 lg:row-span-auto bg-pink-200 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=800&fit=crop"
                  alt="Sunset landscape"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Image 4b: columns 6-8, rows 5-8 - HIDDEN ON MOBILE */}
              <div className="hidden lg:block col-start-6 col-span-3 row-start-5 row-end-9 bg-pink-300 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=800&fit=crop"
                  alt="Desert landscape"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Image 4c: columns 6-8, rows 9-12 */}
              <div className="col-span-8 row-span-3 lg:col-start-6 lg:col-span-3 lg:row-start-9 lg:row-end-13 lg:row-span-auto bg-sky-300 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=800&fit=crop"
                  alt="Coastal landscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Zigzag Layout */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Why Choose Codeco.tech?</h2>
            <p className="text-xl text-gray-600">Everything you need for the perfect adventure</p>
          </div>

          {/* Feature 1 - Image Left */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
                alt="Curated destinations"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-sky-100 text-sky-600 rounded-full text-sm font-medium">
                Handpicked
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Curated Destinations</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every location is carefully selected and reviewed by our team of travel experts.
                We ensure you experience only the most breathtaking and authentic places on Earth.
              </p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-start gap-3">
                  <span className="text-sky-500 text-xl">✓</span>
                  <span className="text-gray-700">Expert-verified locations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sky-500 text-xl">✓</span>
                  <span className="text-gray-700">Local insider tips</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sky-500 text-xl">✓</span>
                  <span className="text-gray-700">Hidden gems included</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 2 - Image Right */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-4 md:order-1">
              <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                Sustainable
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Eco-Friendly Travel</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Travel responsibly with our carbon-neutral initiatives and support for local communities.
                Make a positive impact while exploring the world's most beautiful places.
              </p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">🌱</span>
                  <span className="text-gray-700">Carbon offset programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">🌱</span>
                  <span className="text-gray-700">Support local businesses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">🌱</span>
                  <span className="text-gray-700">Conservation partnerships</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl md:order-2">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop"
                alt="Eco-friendly travel"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          {/* Feature 3 - Image Left */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&h=600&fit=crop"
                alt="Community support"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-medium">
                Connected
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Join Our Community</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Connect with fellow travelers, share experiences, and get real-time advice
                from people who've been there. Our community is your travel family.
              </p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-start gap-3">
                  <span className="text-pink-500 text-xl">♥</span>
                  <span className="text-gray-700">50k+ active members</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-pink-500 text-xl">♥</span>
                  <span className="text-gray-700">24/7 travel support</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-pink-500 text-xl">♥</span>
                  <span className="text-gray-700">Exclusive member events</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Loved by Travelers</h2>
            <p className="text-xl text-gray-600">See what our community has to say</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-sky-50 rounded-2xl p-8 space-y-4">
              <div className="flex gap-1 text-sky-400 text-xl">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                "Absolutely life-changing experience! The destinations were stunning and
                the support was incredible throughout our journey."
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 bg-sky-300 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah Johnson</div>
                  <div className="text-sm text-gray-500">Travel Blogger</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-green-50 rounded-2xl p-8 space-y-4">
              <div className="flex gap-1 text-green-400 text-xl">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                "The eco-friendly approach made me feel good about my travels.
                Plus, the hidden gems we discovered were absolutely magical!"
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 bg-green-300 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Michael Chen</div>
                  <div className="text-sm text-gray-500">Photographer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-pink-50 rounded-2xl p-8 space-y-4">
              <div className="flex gap-1 text-pink-400 text-xl">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">
                "Meeting fellow travelers through the community was amazing.
                I made friends for life and memories I'll never forget!"
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 bg-pink-300 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Emma Williams</div>
                  <div className="text-sm text-gray-500">Adventure Seeker</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-sky-200 via-pink-100 to-green-100 py-24">
        <div className="max-w-4xl mx-auto px-8 text-center space-y-8">
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-gray-700">
            Join thousands of travelers exploring the world's most beautiful places
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-10 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-all hover:shadow-xl transform hover:-translate-y-0.5">
              Start Your Journey
            </button>
            <button className="px-10 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-xl transition-all">
              Browse Destinations
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="text-2xl font-bold mb-4">Codeco.tech</div>
              <p className="text-gray-400">
                Discover the world's most beautiful destinations, one adventure at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Destinations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Experiences</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© 2025 Codeco.tech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}