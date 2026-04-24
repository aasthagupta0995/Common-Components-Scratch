import Button from './components/ui/Button'

const App = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="bg-slate-950 shadow-2xl border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">Professional UI Components</h1>
          <p className="text-slate-300 text-xl">Enterprise-Grade Button Component Library</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        {/* Introduction Section */}
        <section className="mb-20">
          <div className="bg-slate-800/50 rounded-xl p-10 border border-slate-700 backdrop-blur-sm">
            <h2 className="text-3xl font-bold text-white mb-4">About This Component Library</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Our custom-built button component provides a flexible and accessible solution for modern web applications. 
              Built with React, styled with Tailwind CSS, and designed with accessibility at its core.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-2xl">✓</span>
                <div>
                  <p className="font-semibold text-white">Fully Customizable</p>
                  <p className="text-slate-400 text-sm">Multiple themes and sizes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 text-2xl">✓</span>
                <div>
                  <p className="font-semibold text-white">Accessible</p>
                  <p className="text-slate-400 text-sm">WCAG compliant & responsive</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-400 text-2xl">✓</span>
                <div>
                  <p className="font-semibold text-white">Production Ready</p>
                  <p className="text-slate-400 text-sm">Best practices implemented</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Primary Buttons */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8">Primary Buttons</h3>
          <div className="bg-slate-800/30 rounded-lg p-10 border border-slate-700">
            <div className="flex flex-wrap gap-4">
              <Button theme="primary">Sign Up Now</Button>
              <Button theme="primary">Get Started</Button>
              <Button theme="primary">Explore Features</Button>
              <Button theme="primary">Try Free Trial</Button>
            </div>
          </div>
        </section>

        {/* Secondary Buttons */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8">Secondary Buttons</h3>
          <div className="bg-slate-800/30 rounded-lg p-10 border border-slate-700">
            <div className="flex flex-wrap gap-4">
              <Button theme="secondary">Learn More</Button>
              <Button theme="secondary">View Documentation</Button>
              <Button theme="secondary">See Examples</Button>
              <Button theme="secondary">Contact Support</Button>
            </div>
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8">Interactive Demo</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form Example */}
            <div className="bg-slate-800/50 rounded-lg p-8 border border-slate-700">
              <h4 className="text-xl font-semibold text-white mb-6">Newsletter Signup</h4>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 text-white placeholder-slate-400 border border-slate-600 focus:outline-none focus:border-blue-500 transition"
                />
                <Button theme="primary">Subscribe Now</Button>
              </div>
            </div>

            {/* Call-to-Action Example */}
            <div className="bg-slate-800/50 rounded-lg p-8 border border-slate-700">
              <h4 className="text-xl font-semibold text-white mb-6">Ready to Get Started?</h4>
              <p className="text-slate-300 mb-6">Join thousands of developers using our components</p>
              <div className="flex gap-4">
                <Button theme="primary">Start Free</Button>
                <Button theme="secondary">Watch Demo</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Showcase */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8">Feature Showcase</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700 hover:border-blue-500 transition">
              <h4 className="text-lg font-bold text-white mb-3">Quick Integration</h4>
              <p className="text-slate-300 mb-6">Import and use in seconds. Simple, clean API design.</p>
              <Button theme="secondary">Learn More</Button>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700 hover:border-green-500 transition">
              <h4 className="text-lg font-bold text-white mb-3">Performance First</h4>
              <p className="text-slate-300 mb-6">Optimized rendering with zero unnecessary re-renders.</p>
              <Button theme="secondary">Explore</Button>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700 hover:border-purple-500 transition">
              <h4 className="text-lg font-bold text-white mb-3">Type Safe</h4>
              <p className="text-slate-300 mb-6">Full TypeScript support for better development experience.</p>
              <Button theme="secondary">Discover</Button>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8">Choose Your Plan</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="bg-slate-800/50 rounded-lg p-8 border border-slate-700">
              <h4 className="text-xl font-bold text-white mb-2">Starter</h4>
              <p className="text-slate-400 mb-6">$0/month</p>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li>✓ Basic Components</li>
                <li>✓ Community Support</li>
                <li>✓ MIT License</li>
              </ul>
              <Button theme="secondary">Get Started</Button>
            </div>

            {/* Professional */}
            <div className="bg-gradient-to-br from-blue-900 to-slate-800 rounded-lg p-8 border-2 border-blue-500 relative">
              <div className="absolute -top-4 left-6 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">POPULAR</div>
              <h4 className="text-xl font-bold text-white mb-2">Professional</h4>
              <p className="text-slate-300 mb-6">$29/month</p>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li>✓ All Starter features</li>
                <li>✓ Advanced Components</li>
                <li>✓ Priority Support</li>
                <li>✓ Custom Themes</li>
              </ul>
              <Button theme="primary">Start Trial</Button>
            </div>

            {/* Enterprise */}
            <div className="bg-slate-800/50 rounded-lg p-8 border border-slate-700">
              <h4 className="text-xl font-bold text-white mb-2">Enterprise</h4>
              <p className="text-slate-400 mb-6">Custom Pricing</p>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li>✓ All Professional features</li>
                <li>✓ Dedicated Support</li>
                <li>✓ Custom Development</li>
                <li>✓ SLA Guarantee</li>
              </ul>
              <Button theme="secondary">Contact Sales</Button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your UI?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Join our community of developers building beautiful, accessible applications.</p>
          <div className="flex justify-center gap-4">
            <Button theme="primary">Get Started Free</Button>
            <Button theme="secondary">View Documentation</Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Components</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Docs</a></li>
                <li><a href="#" className="hover:text-white transition">Examples</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">License</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Professional UI Components. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App