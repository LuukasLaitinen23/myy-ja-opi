const fetchData = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<T> => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }
  const json = response.json();
  return json;
};

const getUploadError = (status: number, backendMessage = ''): string => {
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

export {fetchData, getUploadError};
