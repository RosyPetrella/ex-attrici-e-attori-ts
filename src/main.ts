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


