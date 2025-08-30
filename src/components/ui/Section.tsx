import React from "react";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
    children: React.ReactNode;
    fullWidth?: boolean;
};

const Section: React.FC<SectionProps> = ({ children, className = "", fullWidth = false, ...rest }) => {
    return (
        <section
            className={fullWidth ? className : `container mx-auto px-4 ${className}`}
            {...rest}
        >
            {children}
        </section>
    );
};

export default Section;