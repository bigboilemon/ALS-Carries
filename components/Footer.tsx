import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="p-1.5 rounded-lg bg-primary/20">
                                <Zap className="w-5 h-5 text-primary" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">
                                ALS Carry
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            Premium carry services for Anime Last Stand. Dominate the leaderboards with our endgame team.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Services</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/services" className="hover:text-primary transition-colors">Portals</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Raids</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Challenges</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Infinite</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Refund Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} ALS Carry Service. Not affiliated with Roblox or Anime Last Stand.</p>
                </div>
            </div>
        </footer>
    );
}
