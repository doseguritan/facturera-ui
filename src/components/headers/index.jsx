import { useMemo, useState } from "react";
import Logo from "../../assets/images/logo.png";
import '../../assets/stylesheets/page-header.css';
import GBLogo from "../../assets/images/flags/GB.png";
import SVSELogo from "../../assets/images/flags/SE.png";
const flags = {
    'sv-SE': {
        text: "Svenska",
        flag: SVSELogo
    },
    'en': {
        text: "English",
        flag: GBLogo,
    },
}
const PageHeader = () => {
    const [lang, setLang] = useState('en'); // en or sv-SE
    const [showLangOpts, setShowLangOpts] = useState(false);
    const currentLang = useMemo(() => flags[lang] , [lang]);
    
    return <nav className="page-header">
        <section className="header-section">
            <a href="/">
                <img src={Logo} />
            </a>
            <div>
                <div className="links">
                    <a href="/">Home</a>
                    <a href="/">Order</a>
                    <a href="/">Our Customers</a>
                    <a href="/">About Us</a>
                    <a href="/">Contact Us</a>
                </div>
                <div className="language-selector" onClick={() => setShowLangOpts(!showLangOpts)}>
                    {currentLang?.text} <img src={currentLang?.flag} />
                    <div className="lang-options" style={{ display: showLangOpts ? 'block' : 'none' }}>
                        {Object.entries(flags).map(([code, { text, flag }]) => {
                            return <div key={code} onClick={() => { setLang(code); setShowLangOpts(false); }}>
                                <div>{text}</div> <img src={flag} />
                            </div>
                        })}
                    </div>
                </div>
            </div>
        </section>
    </nav>
}
export default PageHeader;