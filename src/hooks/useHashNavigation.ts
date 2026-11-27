import { useEffect } from 'react';

export const useHashNavigation = () => {
    // We simulate useLocation's hash access by reading window.location in useEffect
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    useEffect(() => {
        if (hash) {
            setTimeout(() => {
                const id = hash.replace('#', '');
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }, [hash]);

    const scrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);

        if (element) {
            e.preventDefault();
            element.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState(null, '', `/#${id}`);
            return true;
        }
        return false;
    };

    return { scrollToHash };
};
