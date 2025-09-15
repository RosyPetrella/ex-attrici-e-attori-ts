//milestone 1

type Person = {
  readonly id: number,
  readonly name: string,
  birthYear: number,
  deathYear?: number,
  bio: string,
  image: string
}

//milestone 2
type ActressNationality = {
  | 'American'
  | 'British'
  | 'Australian'
  | 'Israeli-America'
  | 'South African'
  | 'French'
  | 'Indian'
  | 'Israeli'
  | 'Spanish'
  | 'South Korean'
  | 'Chinese'
}

type Actress = Person & {
  most_famous_movie: [string, string, string],
  awards: string,
  nationality: ActressNationality
}

//Mileastone 3
function isActress(dati : unknown): dati is Actress{
  return(
    typeof dati === 'object' && dati !== null &&
    'id' in dati && typeof dati.id === 'number' &&
    'name' in dati && typeof dati.name === 'string' &&
    'birthYear' in dati && typeof dati.birthYear === 'number' &&
    'deathYear' in dati && typeof dati.deathYear === 'number' &&
    'bio' in dati && typeof dati.bio === 'string' &&
    'image' in dati && typeof dati.image === 'string' &&
    'most_famous_movie' in dati && 
    dati.most_famous_movie instanceof Array &&
    dati.most_famous_movie.length === 3 &&
    dati.most_famous_movie.every(m => typeof m == 'string') &&
    'awards'in dati && typeof dati.awards === 'string' &&
    'nationality' in dati && typeof dati.nationality === 'string' &&
  )
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const res = await fetch(`http://localhost:3333/actresses/${id}`);
    const dati: unknown = await res.json();

    if (!isActress(dati)) {
      throw new Error('Formato non valido');
    }

    return dati;
  } catch (err) {
    if (err instanceof Error) {
      console.error('Errore durante il recupero', err);
    } else {
      console.error('Errore sconosciuto', err);
    }
    return null;
  }
}

//milestone 5
async function getAllActresses(): Promise<Actress[]> {
  try {
    const res = await fetch(`http://localhost:3333/actresses`);
    if(!res.ok){
      throw new Error(`${res.status} : ${res.statusText}`)
      
    }
    const dati: unknown = await res.json();
    if(!(dati instanceof Array)) {
      throw new Error('non è un array')
    }
    const attriciValide = dati.filter(isActress)
    return attriciValide
  } catch (error) {
    if (error instanceof Error) {
      console.error('Errore durante il recupero', error);
    } else {
      console.error('Errore sconosciuto', error);
    }
    return [];
  }
}

//Milestone 5
async function getActress(ids: number[]): Promise<(Actress | null)[]> {
  try {
    const promises = ids.map( id => getActress(id));
    const actresses = await Promise.all(promises);
    return actresses
  } catch (err) {
    if (err instanceof Error) {
      console.error('Errore durante il recupero', err);
    } else {
      console.error('Errore sconosciuto', err);
    }
    return [];
  }
}
