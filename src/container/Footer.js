    // src/components/Footer.js
    import React from 'react';
    import 'bootstrap/dist/css/bootstrap.min.css';

    function Footer() {
    return (
        <footer className="bg-dark text-light py-4 mt-5">
        <div className="container">
            <div className="row align-items-center">
            {/* Left Section */}
            <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                <p className="mb-0">&copy; {new Date().getFullYear()} MyPortfolio. All Rights Reserved.</p>
            </div>

            {/* Right Section - Links */}
            <div className="col-md-6 text-center text-md-end">
                <a href="#home" className="text-light me-3 text-decoration-none hover-link">
                Home
                </a>
                <a href="#about" className="text-light me-3 text-decoration-none hover-link">
                About
                </a>
                <a href="#contact" className="text-light text-decoration-none hover-link">
                Contact
                </a>
            </div>
            </div>
        </div>

        {/* Optional small hover effect */}
        <style jsx>{`
            .hover-link:hover {
            text-decoration: underline;
            color: #0d6efd !important;
            transition: 0.3s;
            }
        `}</style>
        </footer>
    );
    }

    export default Footer;
