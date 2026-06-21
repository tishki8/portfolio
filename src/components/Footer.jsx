export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-links">
          <a href="mailto:tishyakirtane8@gmail.com" id="footer-email">
            tishyakirtane8@gmail.com
          </a>
          <span style={{ color: 'var(--pink-200)' }}>·</span>
          <a
            href="https://github.com/tishki8"
            target="_blank"
            rel="noopener noreferrer"
            id="footer-github"
          >
            GitHub
          </a>
        </div>

        <p className="footer-copy">
          &copy; {year} Tishya Kirtane. Built with{' '}
          <span className="heart">&hearts;</span> and React.
        </p>
      </div>
    </footer>
  );
}
