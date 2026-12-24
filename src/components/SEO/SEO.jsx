const BASE_URL = "https://g-cube-salon.vercel.app";

export default function SEO({
    title,
    description,
    path = "/",
    noindex = false,
}) {
    const canonicalUrl = `${BASE_URL}${path}`;

    return (
        <>
            <title>{title}</title>

            <meta name="description" content={description} />

            <meta
                name="robots"
                content={noindex ? "noindex, nofollow" : "index, follow"}
            />

            {!noindex && (
                <>
                    <link rel="canonical" href={canonicalUrl} />

                    <meta property="og:type" content="website" />
                    <meta property="og:title" content={title} />
                    <meta property="og:description" content={description} />
                    <meta property="og:url" content={canonicalUrl} />

                    <meta name="twitter:card" content="summary" />
                    <meta name="twitter:title" content={title} />
                    <meta name="twitter:description" content={description} />
                </>
            )}
        </>
    );
}