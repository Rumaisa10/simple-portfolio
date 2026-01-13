import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-xl mx-auto px-4 py-4">
        {" "}
        {/* smaller vertical padding */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-lg font-bold text-white">MySite</h2>
            <p className="mt-1 text-xs max-w-xs">
              Portfolio showcasing teaching experience and academic work.
            </p>
          </div>

          {/* Social */}
          <div>
            <div className="flex space-x-3">
              <Link href="https://github.com/yourusername" target="_blank">
                <Github className="w-5 h-5 hover:text-white transition" />
              </Link>
              <Link href="https://linkedin.com/in/yourusername" target="_blank">
                <Linkedin className="w-5 h-5 hover:text-white transition" />
              </Link>
              <Link href="https://twitter.com/yourusername" target="_blank">
                <Twitter className="w-5 h-5 hover:text-white transition" />
              </Link>
              <Link href="mailto:email@example.com">
                <Mail className="w-5 h-5 hover:text-white transition" />
              </Link>
            </div>
          </div>
        </div>
        {/* Bottom */}
        <div className="border-t border-gray-700 mt-3 pt-2 text-center text-xs">
          © {new Date().getFullYear()} MySite. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
