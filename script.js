* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Poppins', sans-serif;
    background: #080817;
    color: #ffffff;
    line-height: 1.7;
    overflow-x: hidden;
}

:root {
    --purple: #a78bfa;
    --blue: #60a5fa;
    --muted: #a1a1b5;
    --card: #121225;
}

/* NAVIGATION */

header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: rgba(8, 8, 23, 0.88);
    backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255,255,255,0.07);
}

.navbar {
    max-width: 1150px;
    margin: auto;
    padding: 18px 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 27px;
    font-weight: 700;
    color: white;
    text-decoration: none;
}

.logo span,
footer h3 span {
    color: var(--purple);
}

.nav-links {
    display: flex;
    gap: 30px;
    list-style: none;
}

.nav-links a {
    text-decoration: none;
    color: #d1d1e0;
    font-size: 14px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: var(--purple);
}

/* HOME */

.home {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 140px 25px 80px;

    background:
        radial-gradient(ellipse at 50% 30%, rgba(124,58,237,0.20), transparent 50%),
        radial-gradient(ellipse at 80% 80%, rgba(37,99,235,0.13), transparent 40%),
        #080817;
}

.home-content {
    max-width: 850px;
    margin: auto;
    animation: appear 1.2s ease;
}

.welcome-badge {
    display: inline-block;
    padding: 9px 20px;
    border: 1px solid rgba(167,139,250,0.4);
    background: rgba(139,92,246,0.1);
    border-radius: 30px;
    color: var(--purple);
    font-size: 12px;
    letter-spacing: 2px;
    margin-bottom: 28px;
}

.home h1 {
    font-size: clamp(38px, 7vw, 68px);
    font-weight: 800;
    line-height: 1.25;
    margin-bottom: 20px;
}

.home h1 span {
    background: linear-gradient(90deg, #c4b5fd, #60a5fa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.home h2 {
    font-size: 22px;
    color: #c4b5fd;
    font-weight: 500;
    margin-bottom: 20px;
}

.home-content > p {
    max-width: 650px;
    margin: 0 auto 32px;
    color: var(--muted);
    font-size: 16px;
}

.btn {
    display: inline-block;
    padding: 13px 30px;
    border-radius: 30px;
    background: linear-gradient(90deg, #7c3aed, #3b82f6);
    color: white;
    text-decoration: none;
    transition: 0.3s;
    box-shadow: 0 5px 25px rgba(124,58,237,0.25);
}

.btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(124,58,237,0.5);
}

.btn i {
    margin-left: 8px;
}

.social-links {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin-top: 30px;
}

.social-links a {
    height: 45px;
    width: 45px;
    border: 1px solid rgba(167,139,250,0.5);
    color: var(--purple);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 19px;
    text-decoration: none;
    transition: 0.3s;
}

.social-links a:hover {
    background: var(--purple);
    color: white;
    transform: translateY(-5px);
}

.scroll-text {
    margin-top: 65px;
    color: #77778f;
    font-size: 11px;
    letter-spacing: 3px;
}

.scroll-text i {
    display: block;
    margin-top: 10px;
    color: var(--purple);
    animation: bounce 1.5s infinite;
}

/* COMMON SECTIONS */

.section {
    max-width: 1150px;
    margin: auto;
    padding: 110px 30px;
    text-align: center;
    scroll-margin-top: 70px;
}

.section-heading {
    margin-bottom: 50px;
}

.subtitle {
    color: var(--purple);
    font-size: 12px;
    letter-spacing: 3px;
    font-weight: 600;
}

.section-heading h2 {
    font-size: 40px;
    margin-top: 10px;
}

.section-heading h2 span {
    color: var(--purple);
}

.heading-line {
    width: 65px;
    height: 4px;
    margin: 15px auto;
    border-radius: 10px;
    background: linear-gradient(90deg, #a78bfa, #60a5fa);
}

/* ABOUT */

.about-card {
    max-width: 800px;
    margin: auto;
    padding: 45px;
    border-radius: 22px;
    background: linear-gradient(145deg, #17172f, #101022);
    border: 1px solid rgba(167,139,250,0.17);
    box-shadow: 0 15px 45px rgba(0,0,0,0.2);
    transition: 0.3s;
}

.about-card:hover {
    transform: translateY(-6px);
    border-color: var(--purple);
}

.about-icon {
    font-size: 42px;
    color: var(--purple);
    margin-bottom: 20px;
}

.about-card h3 {
    font-size: 24px;
    margin-bottom: 20px;
}

.about-card p {
    color: var(--muted);
    margin-bottom: 17px;
    font-size: 15px;
}

/* EDUCATION */

.education-section {
    max-width: 100%;
    background: rgba(255,255,255,0.015);
}

.education-card {
    max-width: 650px;
    margin: auto;
    padding: 45px 30px;
    border-radius: 22px;
    background: linear-gradient(145deg, #19172f, #111b35);
    border: 1px solid rgba(96,165,250,0.2);
    transition: 0.3s;
}

.education-card:hover {
    transform: translateY(-7px);
    border-color: var(--blue);
}

.card-icon {
    font-size: 38px;
    color: var(--purple);
    margin-bottom: 20px;
}

.education-label {
    display: inline-block;
    color: var(--blue);
    font-size: 11px;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

.education-card h3 {
    font-size: 25px;
    margin-bottom: 8px;
}

.education-card h4 {
    font-size: 19px;
    color: var(--purple);
    font-weight: 500;
    margin-bottom: 18px;
}

.education-card p {
    color: var(--muted);
}

/* INTERESTS */

.interest-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    max-width: 850px;
    margin: auto;
}

.interest-card {
    padding: 35px 25px;
    border-radius: 20px;
    background: var(--card);
    border: 1px solid rgba(255,255,255,0.07);
    transition: 0.3s;
}

.interest-card:hover {
    transform: translateY(-8px);
    border-color: var(--purple);
    background: #19172f;
    box-shadow: 0 10px 35px rgba(124,58,237,0.12);
}

.interest-card .card-icon {
    font-size: 32px;
}

.interest-card h3 {
    margin-bottom: 12px;
    font-size: 19px;
}

.interest-card p {
    color: var(--muted);
    font-size: 14px;
}

/* CONTACT */

.contact-section {
    max-width: 100%;
    background:
        radial-gradient(ellipse at center, rgba(124,58,237,0.13), transparent 60%),
        #0a0a1c;
}

.contact-card {
    max-width: 700px;
    margin: auto;
    padding: 45px 30px;
    border-radius: 22px;
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(167,139,250,0.2);
}

.contact-icon {
    font-size: 42px;
    color: var(--purple);
    margin-bottom: 20px;
}

.contact-card h3 {
    font-size: 25px;
    margin-bottom: 15px;
}

.contact-card p {
    color: var(--muted);
    margin-bottom: 25px;
}

.contact-socials {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
}

.contact-socials a {
    text-decoration: none;
    color: white;
    padding: 11px 22px;
    border: 1px solid rgba(167,139,250,0.4);
    border-radius: 30px;
    transition: 0.3s;
}

.contact-socials a:hover {
    background: #7c3aed;
    transform: translateY(-4px);
}

.contact-socials i {
    margin-right: 8px;
}

/* FOOTER */

footer {
    position: relative;
    text-align: center;
    padding: 40px 20px;
    background: #060611;
    border-top: 1px solid rgba(255,255,255,0.06);
}

footer h3 {
    font-size: 25px;
}

footer p {
    color: #85859c;
    font-size: 13px;
    margin-top: 8px;
}

footer .copyright {
    margin-top: 20px;
}

.back-top {
    position: absolute;
    right: 35px;
    bottom: 35px;
    color: var(--purple);
    font-size: 20px;
    text-decoration: none;
}

/* ANIMATIONS */

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes bounce {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(8px);
    }
}

/* MOBILE RESPONSIVE */

@media(max-width: 750px) {

    .navbar {
        flex-direction: column;
        gap: 12px;
    }

    .nav-links {
        gap: 15px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .nav-links a {
        font-size: 12px;
    }

    .home {
        padding-top: 170px;
    }

    .home h1 {
        font-size: 39px;
    }

    .home h2 {
        font-size: 18px;
    }

    .section {
        padding: 80px 20px;
    }

    .section-heading h2 {
        font-size: 32px;
    }

    .about-card {
        padding: 30px 22px;
    }

    .interest-container {
        grid-template-columns: 1fr;
    }

    .education-card {
        padding: 35px 20px;
    }

    .back-top {
        right: 15px;
        bottom: 15px;
    }
}
