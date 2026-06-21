import { useRef, useEffect } from 'react';

const highlights = [
  'React',
  'JavaScript',
  'Clean Code',
  'Web Apps',
  'UI Design',
  'Problem Solving',
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about">
      <div className="container reveal" ref={ref}>
        <span className="section-label section-label--purple">About</span>
        <h2 className="section-title">A little about me</h2>

        <div className="about-content">
          <div className="about-text">
            <p>
              I&rsquo;m a developer who enjoys building small, practical tools
              that solve real everyday problems. I focus on clean design and
              code that actually works.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((tag) => (
              <span className="highlight-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
