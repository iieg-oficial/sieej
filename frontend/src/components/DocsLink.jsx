import { DOCS_URL } from '@helpers/docsUrl';

const DocsLink = ({ className = '' }) => {
    if (!DOCS_URL) return null;

    return (
        <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Documentación (abre en otra pestaña)"
            className={`
                ${className}
                h-[40px] px-6 items-center rounded-full
                text-white text-sm font-garetbold
                hover:bg-sieej-warn transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white
            `}
        >
            Documentación
        </a>
    );
};

export default DocsLink;
