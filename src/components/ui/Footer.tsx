import { contactData } from "@/data/contact";

export default function Footer() {
    return (
        <footer className="border-t border-gold/20 py-8">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-text-muted text-sm">WillzNation © {new Date().getFullYear()}</p>
                <div className="flex gap-6">
                    {contactData.socials.map((social, index) => (
                        <a className="text-text-muted hover:text-gold transition-colors text-sm" key={index} href={social.url}>{social.name}</a>
                    ))}
                </div>
            </div>
        </footer>
    )
}