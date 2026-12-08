const fetchData = async (url, options = {}) => {
    const response = await fetch(url, options);
    // luetaan vastaus aina, myös virheissä
    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
        const backendMessage = json.error?.message || json.message || '';
        console.error('Pyyntö epäonnistui:', response.status, json);
        throw new Error(backendMessage || `Error ${response.status}`);
    }
    return json;
};
const getUploadError = (status, backendMessage = '') => {
    const msg = backendMessage.toLowerCase();
    if (status === 401 || status === 403) {
        return 'Istuntosi on vanhentunut. Kirjaudu sisään uudelleen.';
    }
    if (msg.includes('unsupported image format') || msg.includes('file type')) {
        return 'Kuvatiedoston muotoa ei tueta. Käytä JPG- tai PNG-kuvaa.';
    }
    if (status === 413 || msg.includes('file too large')) {
        return 'Kuvatiedosto on liian suuri. Valitse pienempi kuva.';
    }
    if (status === 400 || msg.includes('missing') || msg.includes('required')) {
        return 'Tarkista, että kaikki tähdellä merkityt kentät on täytetty oikein.';
    }
    if (status >= 500) {
        return 'Palvelimella tapahtui odottamaton virhe. Yritä hetken kuluttua uudelleen.';
    }
    return 'Tuotteen lisääminen epäonnistui. Yritä uudelleen.';
};
export { fetchData, getUploadError };
