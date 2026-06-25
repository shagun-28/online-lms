import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="bg-cream">
      {/* HERO with background image */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://media.istockphoto.com/id/1358014313/photo/group-of-elementary-students-having-computer-class-with-their-teacher-in-the-classroom.jpg?s=612x612&w=0&k=20&c=3xsykmHXFa9ejL_sP2Xxiow7zdtmKvg15UxXFfgR98Q=')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forestDark/90 via-forestDark/70 to-forestDark/40" />

        <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-xl animate-fadeUp">
            <p className="font-sans text-sm tracking-widest uppercase text-amber font-semibold mb-4">
              Learn at your own pace
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-cream leading-[1.1] mb-6">
              Courses that meet you where you are.
            </h1>
            <p className="text-lg text-cream/80 mb-8 max-w-md">
              Browse courses taught by real instructors, track your progress,
              and earn certificates as you go — all in one place.
            </p>
            <div className="flex gap-4">
              <Link
                to="/courses"
                className="bg-amber text-ink px-6 py-3 rounded-full font-medium hover:bg-amber/90 transition-colors"
              >
                Browse Courses
              </Link>
              <Link
                to="/register"
                className="border-2 border-cream text-cream px-6 py-3 rounded-full font-medium hover:bg-cream/10 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-sage/50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl text-ink text-center mb-12">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Find a course', desc: 'Search and filter by topic, level, or category until you find the right fit.' },
              { title: 'Learn and practice', desc: 'Work through lessons, submit assignments, and test yourself with timed quizzes.' },
              { title: 'Earn your certificate', desc: 'Complete the course and download a certificate to mark what you\'ve learned.' },
            ].map((step, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="font-display text-3xl text-amber mb-3">{i + 1}</p>
                <h3 className="font-display text-lg text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-ink/60">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;