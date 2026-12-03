export async function loadLocations() {

    const dataDirectory = new URL(
        "../data/",
        import.meta.url
    );

    // Load the manifest
    const manifest = await fetchJson(
        new URL("index.json", dataDirectory)
    );

    // Load all location files concurrently
    const results = await Promise.all(

        manifest.files.map(file =>
            fetchJson(new URL(file, dataDirectory))
        )

    );

    // Combine all location arrays
    return results.flat();
}

async function fetchJson(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Failed to load ${url}: ${response.status}`
        );
    }

    return response.json();
}
