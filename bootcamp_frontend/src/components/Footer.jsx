import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => (
  <footer className="bg-black text-white py-4">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Bootcamps</h3>
          <ul>
            <li><a href="#" className="hover:underline">Web Development</a></li>
            <li><a href="#" className="hover:underline">Data Science</a></li>
            <li><a href="#" className="hover:underline">AI & ML</a></li>
            <li><a href="#" className="hover:underline">Cybersecurity</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Courses</h3>
          <ul>
            <li><a href="#" className="hover:underline">React Basics</a></li>
            <li><a href="#" className="hover:underline">Advanced JavaScript</a></li>
            <li><a href="#" className="hover:underline">Python for Data Science</a></li>
            <li><a href="#" className="hover:underline">Machine Learning 101</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="text-xl hover:text-blue-500"><FaFacebook /></a>
            <a href="#" className="text-xl hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="text-xl hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="text-xl hover:text-blue-700"><FaLinkedin /></a>
          </div>
        </div>
      </div>
      <div className="mt-5 text-center text-sm">
        <p>&copy; 2025 Your Bootcamp. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
