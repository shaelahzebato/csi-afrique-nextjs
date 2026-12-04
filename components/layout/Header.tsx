"use client";

import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

import {
  BriefcaseBusiness,
  FolderKanban,
  Building2,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/expertises", label: "Nos expertises", icon: BriefcaseBusiness },
  { href: "/realisations", label: "Nos réalisations", icon: FolderKanban },
  { href: "/entreprise", label: "L'entreprise", icon: Building2 },
  { href: "/contact", label: "Contact", icon: MessageCircle },
];

function Header() {
    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(false);

    const isOpenMenu = () => {
        setIsOpen((isOpen) => !isOpen);
    }

    return (
        <>
            <header className="w-full sticky top-0 z-50 bg-white shadow-[0_3px_12px_rgba(13,34,96,0.08)]">
                <div className="w-full max-w-300 mx-auto flex items-center justify-between py-2 px-6 md:px-0">
                    <Link href="/">
                        <Image
                            src="/images/logo-csi-afrique.png"
                            alt="CSI Afrique, retour à l'accueil"
                            width={1578}
                            height={786}
                            className="w-28 md:w-40 h-auto"
                            priority
                        />
                    </Link>

                    <nav className="hidden md:flex">
                        {links.map((link) => {
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`
                                        px-6 py-2 rounded-2xl transition duration-300 ease-in-out
                                        ${
                                        isActive
                                            ? "bg-[#85430F] text-white hover:bg-[#85430F] hover:text-white"
                                            : "text-brand-orange hover:bg-brand-orange-light"
                                        }
                                    `}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <Link href="/devis" className={cn(buttonVariants(), "text-[15px] hidden md:flex")}>
                        Demander un devis
                    </Link>
                    
                    <button onClick={isOpenMenu}
                        type="button"
                        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu" className="md:hidden hover:bg-brand-orange-light hover:rounded-full ">
                        {isOpen ? ( <X className="text-brand-orange"/>) : <Menu className="text-brand-orange"/>}
                    </button>
                </div>
            </header>
            {isOpen && (
                <div className="flex flex-col gap-y-6 bg-white p-6">
                    <nav className="md:hidden flex flex-col">
                        {links.map((link) => {
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={()=> setIsOpen(false)}
                                    className={`
                                        flex items-center space-x-2 px-6 py-2 rounded-2xl transition duration-300 ease-in-out
                                        ${
                                        isActive
                                            ? "bg-[#85430F] text-white hover:bg-[#85430F] hover:text-white"
                                            : "text-brand-orange hover:bg-brand-orange-light"
                                        }
                                    `}
                                >
                                    <link.icon className="w-5 h-5" />
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                    <Link href="/devis" className={cn(buttonVariants(), "text-[15px] md:hidden")}>
                        Demander un devis
                    </Link>
                </div>
            )}
        </>
    );
}

export default Header;
