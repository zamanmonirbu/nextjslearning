export default function Footer() {
  return (
    <footer className="bg-zinc-900 dark:bg-black p-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <h5 className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
            About
          </h5>
          <p className="text-base text-zinc-400 dark:text-zinc-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec quam lorem.
          </p>
        </div>
        <div>
          <h5 className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
            Contact
          </h5>
          <p className="text-base text-zinc-400 dark:text-zinc-300">
            <a href="mailto:info@example.com">
              info@example.com
            </a>
            <br />
            <a href="tel:+1234567890">
              +123 456 7890
            </a>
          </p>
        </div>
        <div>
          <h5 className="text-lg font-bold text-zinc-500 dark:text-zinc-100">
            Social
          </h5>
          <div className="flex items-center space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook text-2xl text-zinc-500 dark:text-zinc-100"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter text-2xl text-zinc-500 dark:text-zinc-100"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram text-2xl text-zinc-500 dark:text-zinc-100"></i>
            </a>
          </div>
        </div>
      </div>
      <p className="text-center text-base text-zinc-400 dark:text-zinc-300 mt-6">
        &copy; 2023 Example Inc. All rights reserved.
      </p>
    </footer>
  );
}
