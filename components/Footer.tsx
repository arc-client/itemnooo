import Link from "next/link";
import { siteConfig } from "@/content/data";
import { Zap, Github, Twitter, DiscIcon as Discord } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-black py-20 mt-32">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-3 text-white mb-6">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-sm">
              <Zap className="w-5 h-5 fill-black" />
            </div>
            <span className="font-black text-2xl tracking-tighter uppercase">Yashin</span>
          </Link>
          <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="flex items-center gap-6">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href={siteConfig.links.twitter} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href={siteConfig.links.discord} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" aria-label="Discord">
              <Discord className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Product</h3>
          <ul className="flex flex-col gap-4">
            <li><Link href="/features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</Link></li>
            <li><Link href="/download" className="text-sm text-gray-400 hover:text-white transition-colors">Download</Link></li>
            <li><Link href="/faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Company</h3>
          <ul className="flex flex-col gap-4">
            <li><Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">About</Link></li>
            <li><Link href="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><a href="mailto:contact@yashin.example.com" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-600 uppercase tracking-wider">
          &copy; {new Date().getFullYear()} Yashin. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
        </p>
      </div>
    </footer>
  );
}
